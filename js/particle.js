import Ray from './ray.js';
import { degToRad } from './utils.js';
import Vec2 from './vector/vec2.js'; 

export default class Particle {
    constructor(x=0, y=0, fov=60) {
        this.pos = new Vec2(x, y);
        this.fov = fov;

        this.rotationSpeed = 0.01;

        this.rays = [];
        this.#createRays();
    }

    addKeyboardControls() {
        this.pressedKeys = new Set();
        window.addEventListener("keydown", e => this.pressedKeys.add(e.key.toLowerCase()));
        window.addEventListener("keyup", e => this.pressedKeys.delete(e.key.toLowerCase()));
    }

    addMouseController(canvas) {
        canvas.addEventListener("mousemove", e => {
            this.pos.update(e.offsetX, e.offsetY);
        });
    }

    #createRays() {
        for(let angle = -this.fov / 2; angle < this.fov / 2; angle += 0.5) {
            this.rays.push(new Ray(this.pos, degToRad(angle)));
        }
    }

    rotate(angle) {
        for(const ray of this.rays) {
            ray.rotate(angle);
        }
    }

    update() {
        if(this.pressedKeys.has("a")) this.rotate(-this.rotationSpeed);
        else if(this.pressedKeys.has("d")) this.rotate(this.rotationSpeed);
    }

    castRays(lines, closestPts) {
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

            closestPts.push(closestPt);
        }
    }

    drawRays(context, { rayOpacity=1 }={}) {
        context.save();
        context.globalAlpha = rayOpacity;
        for(const ray of this.rays) {
            ray.draw(context);
        }
        context.restore();
    }

    draw(context, { size=5 }={}) {
        context.beginPath();
        context.arc(this.pos.x, this.pos.y, size, 0, 2 * Math.PI);
        context.fill();
    }
}