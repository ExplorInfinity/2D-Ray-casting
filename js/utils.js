export function degToRad(angle) {
    return angle / 180 * Math.PI;
}

export function radToDeg(angle) {
    return angle / Math.PI * 180;
}

export function randInt(start, end) {
    return start + Math.floor(Math.random() * (end - start));
}

export function lerp(a, b, t) {
    return a*(1-t) + b*t;
}

export function invLerp(a, b, v) {
    return (v - a) / (b - a);
}

export function map(v, a, b, c, d) {
    return lerp(c, d, invLerp(a, b, v));
}