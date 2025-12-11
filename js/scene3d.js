import { map } from "./utils.js";

export default class Scene3D {
    constructor(canvas, width, height, scene) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
        this.width = width;
        this.height = height;
        this.#setCanvasSize();

        this.scene = scene;

        this.partitionWidth = 0;
        this.sceneWidthSq = width * width;
        this.scenePartitions = [];

        this.rotationSpeed = 0.01;
        this.mouseSensitivity = 0.25;
        this.locked = false;
    }

    addMouseController(canvas) {
        canvas.addEventListener("dblclick", async () => {
            if(document.pointerLockElement === this.canvas) {
                document.exitPointerLock();
            } else {
                await this.canvas.requestPointerLock();
            }
        });

        document.addEventListener("pointerlockchange", () => {
            this.locked = document.pointerLockElement === this.canvas;
        });

        window.addEventListener("mousemove", e => {
            if(e.movementX === 0 || !this.locked) return;
            this.scene.particle.rotate(this.rotationSpeed * e.movementX * this.mouseSensitivity);
        });
    }

    updateMouseSensitivity(v) {
        this.mouseSensitivity = v;
    }

    #setCanvasSize() {
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    update() {
        this.scenePartitions = this.scene.castedRaysIntPoints.map(pt => pt?.offset ?? 0);
        this.partitionWidth = this.width / this.scenePartitions.length;
    }

    draw() {
        const { context, sceneWidthSq, partitionWidth: w } = this;
        
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.save();

        for(let i = 0; i < this.scenePartitions.length; i++) {
            const b = map(this.scenePartitions[i] * this.scenePartitions[i], 0, sceneWidthSq, 100, 0);
            const h = map(this.scenePartitions[i], 0, this.width, this.height, 0)
            context.fillStyle = `hsl(0, 0%, ${b}%)`;
            context.fillRect(i * w, (this.height - h) / 2, w + 1, h);
        }

        context.restore();
    }
}