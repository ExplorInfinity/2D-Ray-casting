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

const fovInput = document.getElementById("fov");
const fovNumberInput = document.getElementById("fovValue");
fovInput.value = fovNumberInput.value = scene.particle.fov;
for (const node of [fovInput, fovNumberInput]) {
    node.addEventListener("input", e => {
        scene.updateFOV(Number(e.target.value));
        fovInput.value = fovNumberInput.value = e.target.value;
    });
}

const sensitivityInput = document.getElementById("sensitivity");
const sensitivityNumberInput = document.getElementById("sensitivityValue");
sensitivityInput.value = sensitivityNumberInput.value = scene3d.mouseSensitivity;
for (const node of [sensitivityInput, sensitivityNumberInput]) {
    node.addEventListener("input", e => {
        scene3d.updateMouseSensitivity(Number(e.target.value));
        sensitivityInput.value = sensitivityNumberInput.value = e.target.value;
    });
}

particle.addKeyboardControls();
// particle.addMouseController(canvas);
scene.addRandomLines();
scene3d.addMouseController(canvas3dImage);

function animate() {
    scene.update();
    scene3d.update();

    scene.draw();
    scene3d.draw();

    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);