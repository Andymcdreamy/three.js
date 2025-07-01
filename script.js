import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/jsm/controls/OrbitControls.js';

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30; // Adjusted camera position to better view the initial setup

// Renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040); // Soft white light
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1, 1000); // White light, intensity 1, distance 1000
pointLight.position.set(0, 0, 0); // Positioned at the center (Sun's position)
scene.add(pointLight);

// Sun
const sunGeometry = new THREE.SphereGeometry(5, 32, 32); // Radius 5
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 }); // Yellow
const sunMesh = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sunMesh);

// Planets data: name, color, radius, orbitalRadius, orbitalSpeed (arbitrary units)
const planetsData = [
    { name: 'Mercury', color: 0xaaaaaa, radius: 0.5, orbitalRadius: 8, orbitalSpeed: 0.020 },
    { name: 'Venus', color: 0xffe4b5, radius: 0.9, orbitalRadius: 11, orbitalSpeed: 0.015 },
    { name: 'Earth', color: 0x0077be, radius: 1, orbitalRadius: 15, orbitalSpeed: 0.010 },
    { name: 'Mars', color: 0xff4500, radius: 0.7, orbitalRadius: 20, orbitalSpeed: 0.008 }
];

const planetMeshes = []; // To store planet meshes for animation

planetsData.forEach(planetData => {
    const planetGeometry = new THREE.SphereGeometry(planetData.radius, 32, 32);
    const planetMaterial = new THREE.MeshStandardMaterial({ color: planetData.color }); // Using MeshStandardMaterial for better lighting interaction
    const planetMesh = new THREE.Mesh(planetGeometry, planetMaterial);

    // Initial position (will be updated in animation loop for orbit)
    planetMesh.position.x = planetData.orbitalRadius;
    scene.add(planetMesh);

    // Store for animation
    planetMeshes.push({
        mesh: planetMesh,
        orbitalRadius: planetData.orbitalRadius,
        orbitalSpeed: planetData.orbitalSpeed,
        angle: Math.random() * Math.PI * 2 // Random starting angle
    });
});


// Basic animation loop to render the scene
function animate() {
    requestAnimationFrame(animate);

    // Animate planets: Orbits and Rotation
    planetMeshes.forEach(planet => {
        // Orbit
        planet.angle += planet.orbitalSpeed;
        planet.mesh.position.x = Math.cos(planet.angle) * planet.orbitalRadius;
        planet.mesh.position.z = Math.sin(planet.angle) * planet.orbitalRadius;

        // Rotation (around Y axis)
        planet.mesh.rotation.y += 0.005; // All planets rotate at the same arbitrary speed for now
    });

    // Sun rotation (optional, but adds a bit of dynamism)
    sunMesh.rotation.y += 0.001;

    controls.update(); // Required if controls.enableDamping or controls.autoRotate are set to true

    renderer.render(scene, camera);
}

// OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // an animation loop is required when either damping or auto-rotation are enabled
controls.dampingFactor = 0.05;
controls.screenSpacePanning = false;
controls.minDistance = 10;
controls.maxDistance = 100;
// controls.maxPolarAngle = Math.PI / 2; // Prevents camera from going below the ground plane

animate();

console.log("Three.js scene, camera, and renderer initialized. Lighting added. OrbitControls active.");
