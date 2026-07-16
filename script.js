import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const container = document.getElementById("canvas-container");

if (!container) {
  console.error("Canvas container not found!");
}

const width = container.clientWidth || 500;
const height = container.clientHeight || 500;

const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);

camera.position.set(0, 0, 6);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
});

renderer.setSize(width, height);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setClearColor(0x000000, 0);
container.appendChild(renderer.domElement);

console.log("Canvas size:", width, "x", height);

const ambientLight = new THREE.AmbientLight(0xffffff, 2);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

let bottle = null;

const loader = new GLTFLoader();

loader.load(
  "./assets/models/bottle.glb",

  function (gltf) {
    bottle = gltf.scene;

    bottle.scale.set(0.12, 0.12, 0.12);

    bottle.position.set(0, 0, 0);

    bottle.rotation.set(0, Math.PI, 0);

    const box = new THREE.Box3().setFromObject(bottle);
    const center = box.getCenter(new THREE.Vector3());
    bottle.position.sub(center.multiplyScalar(1.5));

    scene.add(bottle);

    console.log("Bottle Loaded Successfully", bottle);
  },

  function (xhr) {
    if (xhr.total) {
      console.log(Math.round((xhr.loaded / xhr.total) * 100) + "% Loaded");
    }
  },

  function (error) {
    console.error("Error loading bottle:", error);
  },
);

let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", (event) => {
  mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  if (bottle) {
    const time = clock.getElapsedTime();

    bottle.rotation.y = Math.PI + mouseX * 0.35;
    bottle.rotation.x = -0.12 + mouseY * 0.08;
  }

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = container.clientWidth / container.clientHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(container.clientWidth, container.clientHeight);
});
