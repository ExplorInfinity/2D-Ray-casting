import Ray from './ray.js';
import { degToRad, radToDeg } from './utils.js';
import Vec2 from './vector/vec2.js'; 

export default class Particle {
    constructor(x=0, y=0) {
        this.pos = new Vec2(x, y);
        this.rays = [];

        this.#createRays();
    }

    addMouseController(element) {
        element.addEventListener("mousemove", e => {
            this.pos.update(e.offsetX, e.offsetY);
        });
    }

    #createRays() {
        for(let angle = 0; angle < 360; angle += 1) {
            this.rays.push(new Ray(this.pos, degToRad(angle)));
        }
    }

    update() {

    }

    castRays(context, lines, { rayOpacity=1 }={}) {
        context.save();
        context.globalAlpha = rayOpacity;
        for(const ray of this.rays) {
            let closestPt = null;
            let closestOffest = Infinity;
            for(const line of lines) {
                const pt = ray.intersectionWithLine(line);
                if (pt && closestOffest > pt.offset) {
                    closestOffest = pt.offset;
                    closestPt = pt;
                }
            }

            if(!closestPt) continue;

            context.beginPath();
            context.moveTo(ray.pos.x, ray.pos.y);
            context.lineTo(closestPt.x, closestPt.y);
            context.stroke();
        }
        context.restore();
    }

    draw(context, { size=5, rayOpacity=1 }={}) {
        // context.save();
        // context.globalAlpha = rayOpacity;
        // for(const ray of this.rays) {
        //     ray.draw(context);
        // }
        // context.restore();

        context.beginPath();
        context.arc(this.pos.x, this.pos.y, size, 0, 2 * Math.PI);
        context.fill();
    }
}