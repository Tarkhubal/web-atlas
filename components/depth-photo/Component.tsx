"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./component.module.css";

type DepthPhotoProps = {
    src: string;
    /** Greyscale map of the same photo, same aspect ratio, white = near. */
    depth: string;
    alt: string;
    /** object-position as fractions [x, y]: keeps the subject in frame at narrow widths. */
    position?: [number, number];
    /** Largest move of the nearest pixel, as a share of the width. */
    shift?: number;
    /** How far the near parts grow toward the viewer (0.1 to 0.28). */
    zoom?: number;
    /** Point the zoom grows from, as fractions of the box: the subject's base. */
    anchor?: [number, number];
    priority?: boolean;
    className?: string;
};

const VERT = `#version 300 es
in vec2 p; out vec2 uv;
void main() { uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

// Backward mapping: find the source point drawn at p. A point at depth d lands at
// anchor + (s - anchor) * (1 + zoom * d) + shift * d, d relative to the focus plane.
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_tex, u_depth;
uniform vec2 u_res, u_img, u_pos, u_shift, u_anchor;
uniform float u_focus, u_zoom;
in vec2 uv; out vec4 o;
vec2 fit(vec2 q) {
    float ia = u_img.x / u_img.y, ca = u_res.x / u_res.y;
    vec2 t = q;
    if (ca > ia) { float v = ia / ca; t.y = u_pos.y * (1.0 - v) + q.y * v; }
    else { float v = ca / ia; t.x = u_pos.x * (1.0 - v) + q.x * v; }
    return t;
}
void main() {
    vec2 p = vec2(uv.x, 1.0 - uv.y);
    vec2 k = u_shift / u_res, s = p;
    for (int i = 0; i < 12; i++) {
        float d = texture(u_depth, fit(s)).r - u_focus;
        s = u_anchor + (p - k * d - u_anchor) / (1.0 + u_zoom * d);
    }
    o = vec4(texture(u_tex, clamp(fit(s), 0.0005, 0.9995)).rgb, 1.0);
}`;

function load(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const image = new window.Image();
        image.crossOrigin = "anonymous";
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error(`depth-photo: cannot load ${url}`));
        image.src = url;
    });
}

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("depth-photo: no shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(shader) ?? "depth-photo: shader failed");
    }
    return shader;
}

function texture(gl: WebGL2RenderingContext, unit: number, image: TexImageSource, mips: boolean): void {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    if (mips) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

/**
 * A photo that turns with the pointer: every pixel moves by its depth. The <img> is the page and stays visible
 * without script, on touch, with reduced motion and without WebGL 2; the canvas draws on top of it only after the
 * first frame, and at rest it matches the image pixel for pixel.
 */
export function DepthPhoto({
    src,
    depth,
    alt,
    position = [0.5, 0.5],
    shift = 0.05,
    zoom = 0.14,
    anchor = [0.5, 0.95],
    priority = false,
    className,
}: DepthPhotoProps) {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [posX, posY] = position;
    const [anchorX, anchorY] = anchor;

    useEffect(() => {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        if (!wrap || !canvas) return;
        const live =
            matchMedia("(hover: hover) and (pointer: fine)").matches &&
            matchMedia("(prefers-reduced-motion: no-preference)").matches;
        if (!live) return;
        const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
        if (!gl) return;

        let stopped = false;
        let frame = 0;
        let visible = true;
        const cleanups: Array<() => void> = [];

        const start = async () => {
            const [photo, map] = await Promise.all([load(src), load(depth)]);
            if (stopped) return;
            const program = gl.createProgram();
            gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
            gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAG));
            gl.linkProgram(program);
            gl.useProgram(program);
            gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
            const attribute = gl.getAttribLocation(program, "p");
            gl.enableVertexAttribArray(attribute);
            gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
            texture(gl, 0, photo, true);
            texture(gl, 1, map, false);
            const at = (name: string) => gl.getUniformLocation(program, name);
            gl.uniform1i(at("u_tex"), 0);
            gl.uniform1i(at("u_depth"), 1);
            gl.uniform2f(at("u_img"), photo.naturalWidth, photo.naturalHeight);
            gl.uniform2f(at("u_pos"), posX, posY);
            gl.uniform2f(at("u_anchor"), anchorX, anchorY);
            gl.uniform1f(at("u_focus"), 0.1);
            gl.uniform1f(at("u_zoom"), 0);

            const draw = (x: number, y: number) => {
                const w = wrap.clientWidth;
                gl.viewport(0, 0, canvas.width, canvas.height);
                gl.uniform2f(at("u_res"), w, wrap.clientHeight);
                gl.uniform2f(at("u_shift"), -x * shift * w, -y * shift * w * 0.4);
                gl.uniform1f(at("u_zoom"), zoom * Math.min(1, Math.hypot(x, y) * 2));
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            };
            const resize = () => {
                const dpr = Math.min(2, window.devicePixelRatio || 1);
                canvas.width = Math.max(1, Math.round(wrap.clientWidth * dpr));
                canvas.height = Math.max(1, Math.round(wrap.clientHeight * dpr));
                draw(pointer.x, pointer.y);
            };

            // x, y in -1..1 across the box; the target follows the pointer, the value trails it like a hand
            const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
            const onMove = (event: PointerEvent) => {
                const box = wrap.getBoundingClientRect();
                const inside =
                    event.clientX >= box.left && event.clientX <= box.right &&
                    event.clientY >= box.top && event.clientY <= box.bottom;
                pointer.tx = inside ? ((event.clientX - box.left) / box.width - 0.5) * 2 : 0;
                pointer.ty = inside ? ((event.clientY - box.top) / box.height - 0.5) * 2 : 0;
            };
            window.addEventListener("pointermove", onMove);
            cleanups.push(() => window.removeEventListener("pointermove", onMove));

            const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
            observer.observe(wrap);
            const resizer = new ResizeObserver(() => requestAnimationFrame(resize));
            resizer.observe(wrap);
            cleanups.push(() => { observer.disconnect(); resizer.disconnect(); });

            resize();
            wrap.dataset.live = "";
            let last = performance.now();
            const tick = (now: number) => {
                const k = 1 - Math.exp(-Math.min(0.05, (now - last) / 1000) * 9);
                last = now;
                const dx = pointer.tx - pointer.x;
                const dy = pointer.ty - pointer.y;
                if (visible && (Math.abs(dx) > 0.0005 || Math.abs(dy) > 0.0005)) {
                    pointer.x += dx * k;
                    pointer.y += dy * k;
                    draw(pointer.x, pointer.y);
                }
                frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        };

        start().catch(() => { /* the plain image stays */ });
        return () => {
            stopped = true;
            cancelAnimationFrame(frame);
            cleanups.forEach((fn) => fn());
            gl.getExtension("WEBGL_lose_context")?.loseContext();
            delete wrap.dataset.live;
        };
    }, [src, depth, posX, posY, anchorX, anchorY, shift, zoom]);

    return (
        <div ref={wrapRef} className={className ? `${styles.wrap} ${className}` : styles.wrap}>
            <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                priority={priority}
                style={{ objectFit: "cover", objectPosition: `${posX * 100}% ${posY * 100}%` }}
            />
            <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        </div>
    );
}
