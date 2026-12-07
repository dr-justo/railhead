import {
  EXTENT,
  groundAt,
  HIGHEST_KM,
  HIGHEST_M,
  indexAt,
  pointAt,
  PROFILE,
  RELIEF,
  TOTAL_KM,
  X,
  Y,
} from "@/lib/line";

export interface MapStation {
  km: number;
  label: string;
  /** 1 is always named on the map, 2 only once the map is close enough. */
  tier: 1 | 2;
  side?: "left" | "right" | "above" | "below";
}

export interface MapPlace {
  label: string;
  /** Fractions of the map. */
  x: number;
  y: number;
  kind: "water" | "land";
}

export interface MapTarget {
  km: number;
  /** 1 shows the whole line; larger moves in on the railhead. */
  zoom: number;
  /** Name only the stations the railhead has passed, or all of them. */
  reveal: "passed" | "all";
}

const PAPER = "#f0e8d6";
const INK = "#1f1b16";
const RAIL = "#a33a22";
const WATER = "#4d6a69";
const PROFILE_HEIGHT = 58;
/** The profile is drawn against this height, a little above the highest ground on the line. */
const PROFILE_TOP_M = 2800;

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

export function createMapView(options: {
  canvas: HTMLCanvasElement;
  image: HTMLImageElement;
  stations: MapStation[];
  places: MapPlace[];
  ends: [string, string];
}) {
  const { canvas, image, stations, places, ends } = options;
  const context = canvas.getContext("2d")!;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = getComputedStyle(document.documentElement);
  const labelFont = root.getPropertyValue("--font-barlow") || "sans-serif";
  const textFont = root.getPropertyValue("--font-newsreader") || "serif";
  const placed = stations.map((s) => ({ ...s, at: pointAt(s.km) }));

  let width = 0;
  let height = 0;
  let target: MapTarget = { km: 0, zoom: 1, reveal: "passed" };
  // The camera: the point of the map at the middle of the view, in relief pixels, and the scale.
  let camera: { x: number; y: number; k: number } | null = null;
  let frame = 0;
  let last = 0;

  /** The scale at which the whole line fits the part of the view the profile leaves free. */
  function fit() {
    const w = (EXTENT.east - EXTENT.west) * RELIEF.width;
    const h = (EXTENT.south - EXTENT.north) * RELIEF.height;
    // Room at the sides for the names of the two ends of the line.
    const margin = width < 560 ? 1.4 : 1.34;
    return Math.min(width / (w * margin), (height - PROFILE_HEIGHT - 40) / (h * 1.16));
  }

  function aim() {
    const follow = smooth((target.zoom - 1) / 0.6);
    const [rx, ry] = pointAt(target.km);
    const mx = (EXTENT.west + EXTENT.east) / 2;
    const my = (EXTENT.north + EXTENT.south) / 2;
    return {
      x: (mx + (rx - mx) * follow) * RELIEF.width,
      y: (my + (ry - my) * follow) * RELIEF.height,
      k: fit() * target.zoom,
    };
  }

  function draw() {
    if (!camera || !width) return;
    const { k } = camera;
    // The middle of the part of the view above the profile.
    const cx = width / 2;
    const cy = (height - PROFILE_HEIGHT - 16) / 2;
    const ox = cx - camera.x * k;
    const oy = cy - camera.y * k;
    image.style.transform = `translate3d(${ox}px, ${oy}px, 0) scale(${k})`;

    const sx = (fx: number) => ox + fx * RELIEF.width * k;
    const sy = (fy: number) => oy + fy * RELIEF.height * k;
    const ratio = canvas.width / width;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.lineJoin = context.lineCap = "round";

    const km = target.km;
    const here = pointAt(km);
    const split = indexAt(km);

    // The line still to be built: the surveyors' pegs, ahead of the rails.
    if (km < TOTAL_KM) {
      context.beginPath();
      context.moveTo(sx(here[0]), sy(here[1]));
      for (let i = split + 1; i < X.length; i++) context.lineTo(sx(X[i]), sy(Y[i]));
      context.setLineDash([1.5, 5]);
      context.lineWidth = 1.4;
      context.strokeStyle = "rgba(31, 27, 22, 0.55)";
      context.stroke();
      context.setLineDash([]);
    }

    // The rails laid so far.
    if (km > 0) {
      context.beginPath();
      context.moveTo(sx(X[0]), sy(Y[0]));
      for (let i = 1; i <= split; i++) context.lineTo(sx(X[i]), sy(Y[i]));
      context.lineTo(sx(here[0]), sy(here[1]));
      context.lineWidth = 5.5;
      context.strokeStyle = PAPER;
      context.stroke();
      context.lineWidth = 2.6;
      context.strokeStyle = RAIL;
      context.stroke();
    }

    for (const place of places) {
      context.font = `italic 400 ${place.kind === "water" ? 15 : 13}px ${textFont}`;
      context.letterSpacing = "0.12em";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = place.kind === "water" ? WATER : "rgba(31, 27, 22, 0.5)";
      context.fillText(place.label, sx(place.x), sy(place.y));
    }

    const close = k / fit() >= 1.7;
    context.font = `600 11.5px ${labelFont}`;
    context.letterSpacing = "0.09em";
    context.textBaseline = "middle";
    for (const station of placed) {
      const passed = station.km <= km + 0.05;
      const terminus = station.km === 0 || station.km >= TOTAL_KM - 0.05;
      const named = (target.reveal === "all" || passed || terminus) && (station.tier === 1 || close);
      if (!named && !(station.tier === 1 || close)) continue;
      const x = sx(station.at[0]);
      const y = sy(station.at[1]);
      if (x < -80 || x > width + 80 || y < -20 || y > height + 20) continue;
      context.beginPath();
      context.arc(x, y, station.tier === 1 ? 3.6 : 2.8, 0, Math.PI * 2);
      context.fillStyle = passed ? PAPER : "rgba(240, 232, 214, 0.7)";
      context.fill();
      context.lineWidth = 1.4;
      context.strokeStyle = passed ? INK : "rgba(31, 27, 22, 0.45)";
      context.stroke();
      if (!named) continue;
      const side = station.side ?? "right";
      const text = station.label.toUpperCase();
      context.textAlign = side === "left" ? "right" : side === "right" ? "left" : "center";
      const tx = x + (side === "left" ? -8 : side === "right" ? 8 : 0);
      const ty = y + (side === "above" ? -11 : side === "below" ? 12 : 0.5);
      context.lineWidth = 3.5;
      context.strokeStyle = "rgba(240, 232, 214, 0.92)";
      context.strokeText(text, tx, ty);
      context.fillStyle = passed ? INK : "rgba(31, 27, 22, 0.6)";
      context.fillText(text, tx, ty);
    }

    // The railhead: where the last rail lies.
    if (km > 0 && km < TOTAL_KM) {
      const x = sx(here[0]);
      const y = sy(here[1]);
      context.beginPath();
      context.arc(x, y, 9, 0, Math.PI * 2);
      context.fillStyle = "rgba(163, 58, 34, 0.18)";
      context.fill();
      context.beginPath();
      context.arc(x, y, 4.5, 0, Math.PI * 2);
      context.fillStyle = RAIL;
      context.fill();
      context.lineWidth = 1.6;
      context.strokeStyle = PAPER;
      context.stroke();
    }

    drawProfile(km);
  }

  /** The height of the line above the sea, coast on the left and lake on the right. */
  function drawProfile(km: number) {
    const pad = width < 560 ? 14 : 22;
    const left = pad;
    const right = width - pad;
    const base = height - 24;
    const top = base - PROFILE_HEIGHT;
    const px = (i: number) => left + (i / (PROFILE.length - 1)) * (right - left);
    const py = (m: number) => base - (Math.max(0, m) / PROFILE_TOP_M) * PROFILE_HEIGHT;

    const fade = context.createLinearGradient(0, top - 48, 0, height);
    fade.addColorStop(0, "rgba(240, 232, 214, 0)");
    fade.addColorStop(0.36, "rgba(240, 232, 214, 0.94)");
    fade.addColorStop(1, PAPER);
    context.fillStyle = fade;
    context.fillRect(0, top - 48, width, height - top + 48);

    const trace = (to: number) => {
      context.beginPath();
      context.moveTo(left, base);
      const end = Math.min(PROFILE.length - 1, Math.floor(to));
      for (let i = 0; i <= end; i += 2) context.lineTo(px(i), py(PROFILE[i]));
      context.lineTo(px(to), py(groundAt(km)));
      context.lineTo(px(to), base);
      context.closePath();
    };
    trace(PROFILE.length - 1);
    context.fillStyle = "rgba(31, 27, 22, 0.08)";
    context.fill();
    context.lineWidth = 1;
    context.strokeStyle = "rgba(31, 27, 22, 0.4)";
    context.stroke();

    const at = (km / TOTAL_KM) * (PROFILE.length - 1);
    if (km > 0) {
      trace(at);
      context.fillStyle = "rgba(163, 58, 34, 0.3)";
      context.fill();
      context.lineWidth = 1.4;
      context.strokeStyle = RAIL;
      context.stroke();
      context.beginPath();
      context.arc(px(at), py(groundAt(km)), 3.2, 0, Math.PI * 2);
      context.fillStyle = RAIL;
      context.fill();
    }

    context.font = `600 10px ${labelFont}`;
    context.letterSpacing = "0.1em";
    context.textBaseline = "middle";
    context.fillStyle = "rgba(31, 27, 22, 0.72)";
    context.textAlign = "left";
    context.fillText(ends[0].toUpperCase(), left, base + 12);
    context.textAlign = "right";
    context.fillText(ends[1].toUpperCase(), right, base + 12);
    context.textAlign = "center";
    const peak = px((HIGHEST_KM / TOTAL_KM) * (PROFILE.length - 1));
    context.fillText(`${HIGHEST_M.toLocaleString("en-GB")} M`, peak, py(HIGHEST_M) - 9);
  }

  function tick(now: number) {
    frame = 0;
    const goal = aim();
    const dt = Math.min(64, now - last || 16);
    last = now;
    if (!camera || still.matches) {
      camera = goal;
    } else {
      const a = 1 - Math.exp(-dt / 150);
      camera.x += (goal.x - camera.x) * a;
      camera.y += (goal.y - camera.y) * a;
      camera.k += (goal.k - camera.k) * a;
      const settled =
        Math.abs(goal.x - camera.x) * camera.k < 0.3 &&
        Math.abs(goal.y - camera.y) * camera.k < 0.3 &&
        Math.abs(goal.k - camera.k) / goal.k < 0.001;
      if (settled) camera = goal;
      else request();
    }
    draw();
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    width = box.width;
    height = box.height;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    camera = null;
    request();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  // Labels drawn before the fonts arrive would be in a fallback face.
  void document.fonts.ready.then(request);

  return {
    set(next: MapTarget) {
      target = next;
      request();
    },
    destroy() {
      observer.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}

export type MapView = ReturnType<typeof createMapView>;
