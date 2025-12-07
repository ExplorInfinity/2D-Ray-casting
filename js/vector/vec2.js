export default class Vec2 {
    static add(v1, v2) {
        return new Vec2(v1.x + v2.x, v1.y + v2.y);
    }

    static sub(v1, v2) {
        return new Vec2(v1.x - v2.x, v1.y - v2.y);
    }

    static mul(v, s) {
        return new Vec2(v.x * s, v.y * s);
    }

    static angle(v) {
        return Math.atan2(v.y, v.x);
    }

    static fromAngle(rad) {
        return new Vec2(Math.cos(rad), Math.sin(rad));
    }

    static rotate(v, rad) {
        const sin = Math.sin(rad), cos = Math.cos(rad);
        return new Vec2(v.x * cos - v.y * sin, v.y * cos + v.x * sin);
    }

    static normal(v) {
        return new Vec2(-v.y, v.x);
    }

    constructor(x=0, y=0) {
        this.x = x;
        this.y = y;
    }

    copy() {
        return new Vec2(this.x, this.y);
    }

    set(x, y) {
        this.x = x;
        this.y = y;
        return this;
    }

    update(x, y) {
        this.x = x;
        this.y = y;
        return this;
    }

    mag() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    magSq() {
        return this.x * this.x + this.y * this.y;
    }

    add(x, y) {
        this.x += x;
        this.y += y;
        return this;
    }

    sub(x, y) {
        this.x -= x;
        this.y -= y;
        return this;
    }

    mul(s) {
        this.x *= s;
        this.y *= s;
        return this;
    }

    scale(s) {
        this.x *= s;
        this.y *= s;
        return this;
    }

    angle() {
        return Math.atan2(this.y, this.x);
    }

    rotate(rad) {
        const sin = Math.sin(rad), cos = Math.cos(rad);
        return this.update(this.x * cos - this.y * sin, this.y * cos + this.x * sin);
    }

    normalize() {
        const mag = this.mag();
        if (mag < 0.000001) {
            throw new Error("Cannot normalize zero vector!")
        }
        return this.mul(1 / mag);
    }

    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    cross(v) {
        return this.x * v.y - this.y * v.x;
    }
}