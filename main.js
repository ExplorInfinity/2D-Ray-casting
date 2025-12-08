import Particle from "./js/particle.js";
import Scene from "./js/scene.js";
import Scene3D from "./js/scene3d.js";
import { randInt } from "./js/utils.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext('2d');
const canvas3dImage = document.getElementById("3dImage");
const ctx3Image = canvas3dImage.getContext('2d');

const particle = new Particle(
    randInt(0, canvas.width), 
    randInt(0, canvas.height)
);
const scene = new Scene(canvas, 700, 700, particle);
const scene3d = new Scene3D(canvas3dImage, 700, 700, scene);

particle.addKeyboardControls();
// particle.addMouseController(canvas);
scene.addRandomLines();
scene3d.addMouseController();

function animate() {
    scene.update();
    scene3d.update();

    scene.draw();
    scene3d.draw();

    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);