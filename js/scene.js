import Line from "./line.js";
import { randInt } from "./utils.js";

export default class Scene {
    constructor(canvas, width, height, particle, { addCanvasBoundaries=true }={}) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
        this.width = width;
        this.height = height;
        this.#setCanvasSize();

        this.particle = particle;

        this.lines = addCanvasBoundaries ? [
            new Line(0, 0, canvas.width, 0), 
            new Line(canvas.width, 0, canvas.width, canvas.height), 
            new Line(0, 0, 0, canvas.height), 
            new Line(0, canvas.height, canvas.width, canvas.height) 
        ] : [];

        this.castedRaysIntPoints = [];

        this.context.fillStyle = this.context.strokeStyle = "white";
    }

    #setCanvasSize() {
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    addRandomLines(lines=5) {
        for (let i = 0; i < lines; i++) {
            this.lines.push(new Line(
                randInt(0, canvas.width), randInt(0, canvas.height), 
                randInt(0, canvas.width), randInt(0, canvas.height)
            ));
        }
    }

    updateFOV(fov) {
        this.particle.updateFOV(fov);
    }

    update() {
        this.castedRaysIntPoints = [];
        this.particle.castRays(this.lines, this.castedRaysIntPoints);
    }

    #drawCastedRays({ rayOpacity=1 }={}) {
        const { context, castedRaysIntPoints } = this;
        const { rays } = this.particle;
        context.save();
        context.globalAlpha = rayOpacity;
        for(let i = 0; i < rays.length; i++) {
            if(!castedRaysIntPoints[i]) continue;
            context.beginPath();
            context.moveTo(rays[i].pos.x, rays[i].pos.y);
            context.lineTo(castedRaysIntPoints[i].x, castedRaysIntPoints[i].y);
            context.stroke();
        }
        context.restore();
    }

    draw() {
        const { context, particle } = this;
        context.clearRect(0, 0, canvas.width, canvas.height);

        for (const line of this.lines) line.draw(context);

        particle.update();
        this.#drawCastedRays({ rayOpacity: 0.2 });
        particle.draw(context, { size: 5 });
    }
}