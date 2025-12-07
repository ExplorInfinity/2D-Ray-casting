import Line from "./js/line.js";
import Particle from "./js/particle.js";
import { randInt } from "./js/utils.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext('2d');

canvas.width = canvas.height = 700;

const lines = [
    new Line(0, 0, canvas.width, 0), 
    new Line(canvas.width, 0, canvas.width, canvas.height), 
    new Line(0, 0, 0, canvas.height), 
    new Line(0, canvas.height, canvas.width, canvas.height) 
];
for (let i = 0; i < 5; i++) {
    lines.push(new Line(randInt(0, canvas.width), randInt(0, canvas.height), randInt(0, canvas.width), randInt(0, canvas.height)));
}

const particle = new Particle(randInt(0, canvas.width), randInt(0, canvas.height));
particle.addMouseController(canvas);
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const line of lines) {
        line.draw(ctx);
    }

    particle.update();
    particle.castRays(ctx, lines, { rayOpacity: 0.2 });
    particle.draw(ctx, { size: 10, rayOpacity: 0.5 });
    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);