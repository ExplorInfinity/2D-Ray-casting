import Vec2 from "./vector/vec2.js";
import { lerp } from "./utils.js";

export default class Ray {
    constructor(pos, angle) {
        this.pos = pos;
        this.dir = Vec2.fromAngle(angle);
    }

    intersectionWithLine(line) {
        const [x1, x2] = [line.start.x, line.end.x];
        const [y1, y2] = [line.start.y, line.end.y];
        const [a1, a2] = [this.pos.x, this.pos.x + this.dir.x];
        const [b1, b2] = [this.pos.y, this.pos.y + this.dir.y];

        const bottom = (y2-y1)*(a2-a1) - (b2-b1)*(x2-x1);
        const eps = 0.000001;
        if(Math.abs(bottom) < eps) return null;

        const tTop = (x1-a2)*(b2-b1) - (y1-b2)*(a2-a1);
        const uTop = (b1-y1)*(x2-x1) - (a1-x1)*(y2-y1);
        
        const t = tTop / bottom;
        const u = uTop / bottom;
        if(t < 0 || t > 1 || u < 0) return null;

        return {
            x: lerp(x1, x2, t),
            y: lerp(y1, y2, t),
            offset: u
        };
    }

    rotate(angle) {
        this.dir.rotate(angle);
    }

    drawIntersectionWithLine(context, line) {
        const point = this.intersectionWithLine(line);
        if(!point) return;

        context.beginPath();
        context.moveTo(this.pos.x, this.pos.y);
        context.lineTo(point.x, point.y);
        context.stroke();
        // context.arc(point.x, point.y, 5, 0, 2 * Math.PI);
        // context.fill();
    }

    draw(context) {
        this.dir.drawFrom(context, this.pos);
    }
}