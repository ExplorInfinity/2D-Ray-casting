import { map } from "./utils.js";

export default class Scene3D {
    constructor(canvas, width, height, scene) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
        this.width = width;
        this.height = height;
        this.#setCanvasSize();

        this.scene = scene;

        this.partitions = [];
    }

    #setCanvasSize() {
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    update() {

    }

    draw() {
        const { context } = this;
        const { castedRaysIntPoints } = this.scene;
        
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.save();
        this.partitions = castedRaysIntPoints.map(pt => pt?.offset ?? 0);
        const w = this.width / this.partitions.length;
        const sceneWidthSq = this.width * this.width;
        for(let i = 0; i < this.partitions.length; i++) {
            const b = map(this.partitions[i] * this.partitions[i], 0, sceneWidthSq, 255, 0);
            const h = map(this.partitions[i], 0, this.width, this.height, 0)
            context.fillStyle = `rgb(${b}, ${b}, ${b})`;
            context.fillRect(i * w, (this.height - h) / 2, w + 1, h);
        }
        context.restore();
    }
}