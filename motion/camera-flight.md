# Camera flight between docked stations, lit by the real sun

What: one 3D camera follows the page. Each section that owns a scene object is a station with one camera framing; while the section is read the camera is docked (still, object framed in the right-hand columns, text on the left), and only while the next section's top climbs the screen does the camera fly along a spline to the next framing. The scene is lit from the real position of the sun, so the page shows the hour. Built on a portfolio, 2026-12-05/06 ("Orbital", Earth, ring, shell, transfer arc, Moon, earthrise). Host, tiers and fallbacks: `webgl-scene-host.md`.

Use when the sections are places in one world (a product's parts, a journey, stages of a process) and the flight explains how they connect. Not for a page whose sections are unrelated; not with smooth-scroll libraries (native scroll drives it). Slop trap: a camera that moves all the time (nothing is ever readable), a flight bound 1:1 to scroll with no dock, an object that drifts under the text. References opened (sci-fi interfaces and awarded WebGL portfolios): Turion pins one orbit diagram and adds a layer per chapter, Lusion shrinks its hero canvas into a card on scroll; none of the studied sites flies one camera between docked framings, which is what this adds.

## The scroll mapping (dock, then transit)

Rule: docked at the station whose section holds the 40% line of the viewport; transit runs 0 to 1 while the next section's top moves from 100% to 40% of the viewport, so the flight is over before the next heading reaches reading height.

```ts
export type StationEntry = { id: StationId; anchor: HTMLElement | null; top: number; bottom: number };
export type PageLayout = { stations: StationEntry[]; bands: { top: number; bottom: number }[] };
const isStation = (value: string | undefined): value is StationId => STATION_ORDER.some((id) => id === value);

// Document offsets; recollected by a ResizeObserver on body and every station, and after each route change.
export function collectLayout(): PageLayout {
    const y = window.scrollY;
    const stations = [...document.querySelectorAll<HTMLElement>("[data-station]")].flatMap((el) => {
        const id = el.dataset.station;
        if (!isStation(id)) return [];
        const r = el.getBoundingClientRect();
        return [{ id, anchor: el.querySelector<HTMLElement>("[data-station-anchor]"), top: r.top + y, bottom: r.bottom + y }];
    });
    const bands = [...document.querySelectorAll<HTMLElement>("[data-band]")].map((el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top + y, bottom: r.bottom + y };
    });
    return { stations, bands };
}

export function sampleScroll({ stations, bands }: PageLayout, y: number, vh: number) {
    const line = y + vh * 0.4;
    let index = 0;
    stations.forEach((s, i) => { if (i > 0 && s.top <= line) index = i; });
    const next = stations[index + 1];
    const transit = next ? Math.min(1, Math.max(0, (y + vh - next.top) / (vh * 0.6))) : 0;
    const covered = bands.some((b) => b.top <= y + 1 && b.bottom >= y + vh - 1); // opaque band: skip the render
    return { index, transit, covered };
}
```

The spline parameter is `g = key(from) + (key(to) - key(from)) * smoothstep(transit)`, where `key` is the station's place in the camera order; a page that skips stations (a case page with only one) still flies the right way.

## Moving the camera toward g

- Default: damped, `g += (target - g) * (1 - 0.88 ** (dt * 60))`, snapped under `1e-3`.
- Anchor jump (a link to `#parcours`, Home, End: one frame moves the scroll by more than a viewport): one or two stations away, fly 600 ms with ease-out-expo `1 - 2 ** (-10 t)` from the current `g`; three or more, snap. A long flight through five worlds is a wait, not a transition.
- Route change: hold the camera while the view transition runs (`document.activeViewTransition.finished`), recollect the layout on the next frame, then fly 900 ms to the new page's first station.
- `still` (pause button), reduced motion and poster capture set `g = target` directly.

## The rig: one framing per station

Each station is written as intent, not as coordinates: the object (centre and radius), the direction it is seen from, the share of the viewport height its radius covers, and where its centre lands on screen.

```ts
// Distance at which a sphere of `radius` covers `size` of the viewport height. Narrow aspects shrink the box.
function fitDistance(radius: number, size: number, aspect: number, narrow: boolean): number {
    const fitted = narrow ? size : size * Math.min(1, aspect / 1.6);
    return radius / Math.sin(Math.atan(2 * fitted * Math.tan(MathUtils.degToRad(FOV / 2))));
}
// pose.position = target + view * fitDistance(...); the positions feed one spline:
const curve = new CatmullRomCurve3(poses.map((p) => p.position), false, "centripetal");
```

- Centripetal Catmull-Rom: no loops or overshoot between unevenly spaced keyframes. Target, up vector and screen point are lerped per segment; the position comes from the curve.
- The spline may cut through a planet: push the sampled position back out of each body (`offset.setLength(radius * 1.15)` when inside).
- Near plane follows the closest surface (`clamp(distance * 0.5, 0.002, 0.5)`), or a camera just above the Moon clips its own foreground.

## Landing the object off-centre: lens shift

Turning the camera to put the object at 76% of the width would show it from the side and skew the planet. Shift the lens instead: the camera looks straight at the object and the projection moves the image.

```ts
camera.lookAt(pose.target);
camera.updateProjectionMatrix();
// A point on the view axis lands at NDC (-m[8], -m[9]): place it at screen fractions (sx, sy), y down.
camera.projectionMatrix.elements[8] = 1 - 2 * pose.sx;
camera.projectionMatrix.elements[9] = 2 * pose.sy - 1;
camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
```

Where a section has a sticky cover or figure (`[data-station-anchor]`), read its centre every frame and use it as `(sx, sy)`, clamped to the right-hand box (`sx` 0.72 to 0.80, `sy` 0.2 to 0.8): the ring sits on the project cover as it scrolls. Pointer drift on the full tier: rotate the offset 1.5 degrees at most around up and right, damped like `g`.

## The real sun and Moon

Low-precision Astronomical Almanac formulas (NOAA's solar calculator), about 0.01 degree, no dependency, pure so they run on the server for the poster choice and in the shader setup:

```ts
const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;
const mod = (v: number, by: number): number => ((v % by) + by) % by;

function sunPosition(date: Date) {
    const n = date.getTime() / DAY_MS + 2440587.5 - 2451545.0; // days since J2000
    const L = mod(280.46 + 0.9856474 * n, 360);
    const g = mod(357.528 + 0.9856003 * n, 360) * RAD;
    const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
    const eps = (23.439 - 0.0000004 * n) * RAD;
    const rightAscension = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda)) / RAD;
    const declination = Math.asin(Math.sin(eps) * Math.sin(lambda)) / RAD;
    return { declination, rightAscension, gmst: mod(280.46061837 + 360.98564736629 * n, 360) };
}
export function sunElevation(date: Date, lat: number, lon: number): number {
    const { declination: d, rightAscension, gmst } = sunPosition(date);
    const h = (gmst + lon - rightAscension) * RAD;
    const s = Math.sin(lat * RAD) * Math.sin(d * RAD) + Math.cos(lat * RAD) * Math.cos(d * RAD) * Math.cos(h);
    return Math.asin(Math.max(-1, Math.min(1, s))) / RAD;
}
export function subsolarPoint(date: Date) {
    const { declination, rightAscension, gmst } = sunPosition(date);
    return { lat: declination, lon: mod(rightAscension - gmst + 180, 360) - 180 };
}
export const isNight = (elevation: number): boolean => elevation < -0.833; // upper limb, refraction
export function moonPhase(date: Date) {
    const age = mod((date.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / DAY_MS, 29.530588); // mean new moon epoch
    const elongation = (age / 29.530588) * 360;
    return { age, fraction: (1 - Math.cos(elongation * RAD)) / 2, waxing: age < 29.530588 / 2 };
}
```

Uses on the build, each tied to a visible fact: the Earth shader lights from `geoDirection(subsolarPoint(now))`; the server picks the day or night poster from `sunElevation` at the owner's city; a readout prints the sun's elevation over that city in degrees; the Earth view turns toward the sun (at most 1.25 rad off the city's meridian) so at night a lit crescent still shows; the Moon station looks along the Earth line so the lit fraction on screen matches the "lit at N %" readout. Pin the formulas with a few unit tests (equinox noon elevation, a known full moon). Rebuild the rig when the hour changes, not every frame.

## Failed first, fixed

- The Earth-to-Moon arc, seen end-on from the earthrise camera, collapsed into one stray vertical line: hide a line object at stations that look along it.
- "Earth cropped by the right edge" and "radius at most 0.30 of the viewport height, centre x 0.72 to 0.80" cannot both hold at 16:9 (the disc ends at 0.97 of the width): crop only on phones, where the object fills the top 56svh alone.
- The first posters held the Next dev overlay: capture mode hides `nextjs-portal`.
- Transit was never filmed frame by frame: `frames.mjs` slowed CSS only. Use `--rate 1 --every 40`.
