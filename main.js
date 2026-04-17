// Import Three.js
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';


// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xaec6cf);
scene.fog = new THREE.Fog(0xaec6cf, 10, 50);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 10);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Lighting
const light = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(light);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(10, 10, 10);
directionalLight.castShadow = true;
scene.add(directionalLight);

const spotLight = new THREE.SpotLight(0xffffff, 0.8);
spotLight.position.set(5, 10, 5);
spotLight.castShadow = true;
//scene.add(spotLight);

// Texture loader
const textureLoader = new THREE.TextureLoader();
const photoTexture = textureLoader.load('/caitlyn.jpg');
const woodTexture = textureLoader.load('/wood.jpg');
const woodTexture1 = textureLoader.load('/wood1.jpg');
const woodTexture2 = textureLoader.load('/wood2.jpg');
const woodTexture3 = textureLoader.load('/wood3.jpg');
const wallMaterial = textureLoader.load('/gray.jpg');
const furnitureMaterial = new THREE.MeshLambertMaterial({ color: 0x2e2b2b });
const bedMaterial = textureLoader.load('/bed.jpg');
const pillowMaterial = textureLoader.load('/carpet.jpg');
const frameMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
const carpetMaterial = textureLoader.load('/carpet.jpg');
const bookMaterial = textureLoader.load('/book.jpg');
const grassMaterial = textureLoader.load('/grass.jpg');
const posterMaterial1 = textureLoader.load('/8mile.jpg');
const posterMaterial2 = textureLoader.load('/atlantic.jpg');
const posterMaterial3 = textureLoader.load('/pale.jpg');
const posterMaterial4 = textureLoader.load('/fletcher.jpg');

// Room
const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshLambertMaterial({ map: woodTexture3 }));
floor.rotation.x = -Math.PI / 2;
floor.position.y = 0.01;
floor.receiveShadow = true;
scene.add(floor);

const walls = [
    { position: [0, 2.5, -5], rotation: [0, 0, 0] },
    { position: [0, 2.5, 5], rotation: [0, Math.PI, 0] },
    { position: [-5, 2.5, 0], rotation: [0, Math.PI / 2, 0] },
    { position: [5, 2.5, 0], rotation: [0, -Math.PI / 2, 0] },
];

walls.forEach(w => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), new THREE.MeshLambertMaterial({ map: wallMaterial}));
    wall.position.set(...w.position);
    wall.rotation.set(...w.rotation);
    wall.receiveShadow = true;
    scene.add(wall);
});

// Door
const doorFrameShape = new THREE.Shape();

doorFrameShape.moveTo(-1.1, -1.6); 
doorFrameShape.lineTo(1.1, -1.6); 
doorFrameShape.lineTo(1.1, 1.6);  
doorFrameShape.lineTo(-1.1, 1.6); 
doorFrameShape.lineTo(-1.1, -1.6); 

const doorHole = new THREE.Path();
doorHole.moveTo(-0.9, -1.4); 
doorHole.lineTo(0.9, -1.4);  
doorHole.lineTo(0.9, 1.4);   
doorHole.lineTo(-0.9, 1.4);  
doorHole.lineTo(-0.9, -1.4); 
doorFrameShape.holes.push(doorHole);

const doorFrameGeometry = new THREE.ExtrudeGeometry(doorFrameShape, { depth: 0.1, bevelEnabled: false });
const doorFrameMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
const doorFrameMesh = new THREE.Mesh(doorFrameGeometry, doorFrameMaterial);
doorFrameMesh.position.set(1, 1.6, 0); 
scene.add(doorFrameMesh);

const door = new THREE.Mesh(new THREE.BoxGeometry(2, 3, 0.12), new THREE.MeshLambertMaterial({ map: woodTexture1 }));
door.position.set(1, 1.6, 0.05);
door.castShadow = true;

const doorGroup = new THREE.Group();
doorGroup.add(door);
doorGroup.add(doorFrameMesh);
doorGroup.position.set(-1, 0, 4.99);
scene.add(doorGroup);

let doorOpen = false;
document.addEventListener('keydown', (event) => {
    if (event.key === 'o') {
        doorOpen = !doorOpen;
    }
});

// Knob
const knobMaterial = new THREE.MeshLambertMaterial({ color: 0x036454F }); 
const knobGeometry = new THREE.SphereGeometry(0.1, 32, 32); 
const doorKnob = new THREE.Mesh(knobGeometry, knobMaterial);

doorKnob.position.set(0.85, 0, 0.08); 
door.add(doorKnob);

const doorKnob2 = new THREE.Mesh(knobGeometry, knobMaterial);

doorKnob2.position.set(0.85, 0, -0.08); 
door.add(doorKnob2);

// Window
const windowGlass = new THREE.Mesh(
    new THREE.BoxGeometry(3, 2, 0.08),
    new THREE.MeshLambertMaterial({ color: 0x87ceeb, opacity: 0.7, transparent: true })
);
windowGlass.position.set(0, 2.5, -4.99);
windowGlass.receiveShadow = true;
scene.add(windowGlass);

const windowFrameShape = new THREE.Shape();

windowFrameShape.moveTo(-1.6, -1.1);
windowFrameShape.lineTo(1.6, -1.1);
windowFrameShape.lineTo(1.6, 1.1);
windowFrameShape.lineTo(-1.6, 1.1);
windowFrameShape.lineTo(-1.6, -1.1);

const windowHole = new THREE.Path();
windowHole.moveTo(-1.4, -0.9);
windowHole.lineTo(1.4, -0.9);
windowHole.lineTo(1.4, 0.9);
windowHole.lineTo(-1.4, 0.9);
windowHole.lineTo(-1.4, -0.9);
windowFrameShape.holes.push(windowHole);

const windowFrameGeometry = new THREE.ExtrudeGeometry(windowFrameShape, {
    depth: 0.1,
    bevelEnabled: false,
});
const windowFrame = new THREE.Mesh(windowFrameGeometry, frameMaterial);
windowFrame.position.set(0, 2.5, -4.99);
scene.add(windowFrame);

const crossThickness = 0.1;
const crossVertical = new THREE.Mesh(
    new THREE.BoxGeometry(crossThickness, 2, 0.1),
    frameMaterial
);
crossVertical.position.set(0, 2.5, -4.94); 
scene.add(crossVertical);

const crossHorizontal = new THREE.Mesh(
    new THREE.BoxGeometry(3, crossThickness, 0.1),
    frameMaterial
);
crossHorizontal.position.set(0, 2.5, -4.94); 
scene.add(crossHorizontal);

// Bed
const bedBase = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.5, 4.5), furnitureMaterial);
bedBase.position.set(-3.6, 0.25, 2.6);
bedBase.castShadow = true;
scene.add(bedBase);

const mattress = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.3, 4.2), new THREE.MeshLambertMaterial({ map: bedMaterial }));
mattress.position.set(-3.6, 0.6, 2.6);
mattress.castShadow = true;
scene.add(mattress);

// Pillow
const pillowGeometry = new THREE.BoxGeometry(1.7, 0.25, 1); 
const pillow = new THREE.Mesh(pillowGeometry, new THREE.MeshLambertMaterial({ map: pillowMaterial }));

pillow.position.set(-3.65, 0.8, 4); 
pillow.castShadow = true; 
pillow.receiveShadow = true; 
scene.add(pillow);

// Lamp
const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 0.3, 32), furnitureMaterial);
lampBase.position.set(-4.5, 1.7, -1.8); 
scene.add(lampBase);

const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 32), furnitureMaterial);
lampPole.position.set(-4.5, 2.1, -1.8); 
scene.add(lampPole);

const lampHead = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.25, 0.3, 32),furnitureMaterial);
lampHead.position.set(-4.4, 2.5, -1.95); 
lampHead.rotation.z = Math.PI / 3.5;
lampHead.rotation.y = Math.PI / 3.5;
scene.add(lampHead);

const cylinder = new THREE.Mesh(new THREE.CylinderGeometry( 0.08, 0.08, 0.3, 32 ) , furnitureMaterial ); 
cylinder.position.set(-4.5, 2.6, -1.8);
cylinder.rotation.z = Math.PI / 3.5;
cylinder.rotation.y = Math.PI / 3.5;
scene.add( cylinder );

const lampLight = new THREE.SpotLight(0xfff7b2, 10); 
lampLight.position.set(-4.4, 2.5, -1.95); 
lampLight.angle = Math.PI / 6; 
lampLight.penumbra = 0.2; 
lampLight.decay = 2; 
lampLight.distance = 5; 
lampLight.castShadow = true; 
scene.add(lampLight);

const lightTarget = new THREE.Object3D();
lightTarget.position.set(-4, 1.7, -2.3); 
scene.add(lightTarget);
lampLight.target = lightTarget;

const zarowka = new THREE.Mesh(new THREE.CapsuleGeometry( 0.12, 0.02, 4, 20 ),new THREE.MeshStandardMaterial({ emissive: 0xffffff, emissiveIntensity: 2, color: 0xffffff })); 
zarowka.position.set(-4.35, 2.4, -1.99);
scene.add(zarowka);

// Photo frame
const frame = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.7, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x8B4513 }) 
);
frame.position.set(-4.4, 1.9, -4.2); 
frame.rotation.y = Math.PI / 4; 
frame.rotation.x = -Math.PI / 30;
scene.add(frame);

// Photo
const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.6), 
    new THREE.MeshBasicMaterial({ map: photoTexture }) 
);
photo.position.set(-4.37, 1.9, -4.18); 
photo.rotation.y = Math.PI / 4; 
photo.rotation.x = -Math.PI / 30;
scene.add(photo);

// Desktop
const deskGroup = new THREE.Group();

const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.1, 2), new THREE.MeshLambertMaterial({ map: woodTexture })); 
deskTop.position.set(0, 1.5, 0); 
deskGroup.add(deskTop); 

const legHeight = 1.5;
const legWidth = 0.1;
const legDepth = 0.1;

const leg1 = new THREE.Mesh(new THREE.BoxGeometry(legWidth, legHeight, legDepth), furnitureMaterial);
leg1.position.set(-1.5, 0.75, -0.8);
deskGroup.add(leg1);

const leg2 = new THREE.Mesh(new THREE.BoxGeometry(legWidth, legHeight, legDepth), furnitureMaterial);
leg2.position.set(1.5, 0.75, -0.8);
deskGroup.add(leg2);

const leg3 = new THREE.Mesh(new THREE.BoxGeometry(legWidth, legHeight, legDepth), furnitureMaterial);
leg3.position.set(-1.5, 0.75, 0.8);
deskGroup.add(leg3);

const leg4 = new THREE.Mesh(new THREE.BoxGeometry(legWidth, legHeight, legDepth), furnitureMaterial);
leg4.position.set(1.5, 0.75, 0.8);
deskGroup.add(leg4);

deskGroup.rotation.y = Math.PI / 2;
deskGroup.position.set(-4,0,-3)
scene.add(deskGroup);

// Chair
const chairGroup = new THREE.Group();

const seat = new THREE.Mesh(new THREE.BoxGeometry(1, 0.1, 1), new THREE.MeshLambertMaterial({ map: woodTexture }));
seat.position.set(1.5, 1, 2.8); 
chairGroup.add(seat);

const chairLegHeight = 1;
const chairLegWidth = 0.1;
const chairLegDepth = 0.1;

const chairLeg1 = new THREE.Mesh(new THREE.BoxGeometry(chairLegWidth, chairLegHeight, chairLegDepth), furnitureMaterial);
chairLeg1.position.set(1.1, 0.5, 2.4);
chairGroup.add(chairLeg1);

const chairLeg2 = new THREE.Mesh(new THREE.BoxGeometry(chairLegWidth, chairLegHeight, chairLegDepth), furnitureMaterial);
chairLeg2.position.set(1.9, 0.5, 2.4);
chairGroup.add(chairLeg2);

const chairLeg3 = new THREE.Mesh(new THREE.BoxGeometry(chairLegWidth, chairLegHeight, chairLegDepth), furnitureMaterial);
chairLeg3.position.set(1.1, 0.5, 3.2);
chairGroup.add(chairLeg3);

const chairLeg4 = new THREE.Mesh(new THREE.BoxGeometry(chairLegWidth, chairLegHeight, chairLegDepth), furnitureMaterial);
chairLeg4.position.set(1.9, 0.5, 3.2);
chairGroup.add(chairLeg4);

const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, 0.1), new THREE.MeshLambertMaterial({ map: woodTexture }));
backrest.position.set(1.5, 1.6, 3.2); 
chairGroup.add(backrest);
chairGroup.position.set(-5.5 ,0, -3.5)
chairGroup.rotation.y = Math.PI / 4;
scene.add(chairGroup);

// Wardrobe
const wardrobe = new THREE.Mesh(new THREE.BoxGeometry(4, 4, 1.5),new THREE.MeshLambertMaterial({ map: woodTexture }));
wardrobe.position.set(4.2, 2, 2);
wardrobe.rotation.y = Math.PI / 2;
wardrobe.castShadow = true;
scene.add(wardrobe);

const wardrobeDoorGroup = new THREE.Group();
const leftDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 3.8, 0.05),
    new THREE.MeshLambertMaterial({ map: woodTexture2 })
);
leftDoor.position.set(-1, 0, -0.76); 
leftDoor.castShadow = true;
wardrobeDoorGroup.add(leftDoor);

const rightDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 3.8, 0.05),
    new THREE.MeshLambertMaterial({ map: woodTexture2 })
);
rightDoor.position.set(1, 0, -0.76); 
rightDoor.castShadow = true;
wardrobeDoorGroup.add(rightDoor);

const handleMaterial = new THREE.MeshLambertMaterial({ color: 0x036454F }); 

const leftHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.4, 32),
    handleMaterial
);
leftHandle.rotation.z = Math.PI / 2;
leftHandle.position.set(-0.5, 0, -0.8); 
wardrobeDoorGroup.add(leftHandle);

const rightHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.4, 32),
    handleMaterial
);
rightHandle.rotation.z = Math.PI / 2;
rightHandle.position.set(0.5, 0, -0.8);
wardrobeDoorGroup.add(rightHandle);

wardrobeDoorGroup.position.set(4.2, 2, 2); 
wardrobeDoorGroup.rotation.y = Math.PI / 2; 
scene.add(wardrobeDoorGroup);

// Bookshelf
const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.2, 4), new THREE.MeshLambertMaterial({ map: woodTexture }));
shelf.position.set(-4.6, 3, 2);
shelf.castShadow = true;
scene.add(shelf);

const books = [
    { position: [-4.6, 3.5, 2.8] },
    { position: [-4.6, 3.5, 3.1] },
    { position: [-4.6, 3.5, 3.4] },
    { position: [-4.6, 3.5, 2.5] },
    { position: [-4.6, 3.5, 2.2] },
    { position: [-4.6, 3.5, 1.9] },
    { position: [-4.6, 3.5, 1.6] },
    { position: [-4.6, 3.5, 1.3] },
    { position: [-4.6, 3.5, 0.9] }
];

books.forEach((b, index) => {
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 0.2), new THREE.MeshLambertMaterial({ map: bookMaterial }));
    book.position.set(...b.position);
    book.castShadow = true;
    
    if (index === 8) {
        book.rotation.x = Math.PI / 6; 
    }
    scene.add(book);
});

// Pot
const potGeometry = new THREE.CylinderGeometry(0.3, 0.4, 0.5, 32);
const potMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 }); 
const pot = new THREE.Mesh(potGeometry, potMaterial);
pot.position.set(4.4, 0.9, -4.4); 
pot.rotation.x = Math.PI;
scene.add(pot);

const soilGeometry = new THREE.CylinderGeometry(0.28, 0.38, 0.2, 32);
const soilMaterial = new THREE.MeshLambertMaterial({ color: 0x654321 }); 
const soil = new THREE.Mesh(soilGeometry, soilMaterial);
soil.position.set(4.4, 1.1, -4.4);
soil.rotation.x = Math.PI ;
scene.add(soil);

// Flower
const stemGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1, 32);
const stemMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 }); 
const stem = new THREE.Mesh(stemGeometry, stemMaterial);
stem.position.set(4.4, 1.1, -4.4);
scene.add(stem);

const petalGeometry = new THREE.SphereGeometry(0.15, 16, 16);
const petalMaterial = new THREE.MeshLambertMaterial({ color: 0xFF6347 }); 
const petals = [];

for (let i = 0; i < 6; i++) {
    const petal = new THREE.Mesh(petalGeometry, petalMaterial);
    const angle = (i / 6) * Math.PI * 2;
    petal.position.set(
        4.4 + Math.cos(angle) * 0.2,
        1.7,
        -4.4 + Math.sin(angle) * 0.2
    );
    petals.push(petal);
    scene.add(petal);
}

const flowerCenterGeometry = new THREE.SphereGeometry(0.1, 16, 16);
const flowerCenterMaterial = new THREE.MeshLambertMaterial({ color: 0xFFD700 }); 
const flowerCenter = new THREE.Mesh(flowerCenterGeometry, flowerCenterMaterial);
flowerCenter.position.set(4.4, 1.7, -4.4);
scene.add(flowerCenter);

// Table
const tableGroup = new THREE.Group();

const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.1, 1.2), 
    new THREE.MeshLambertMaterial({ map: woodTexture })
);
tableTop.position.set(0, 0.6, 0); 
tableGroup.add(tableTop);

const tableLegHeight = 0.6; 
const tableLegWidth = 0.1; 
const tableLegDepth = 0.1; 

const tableLeg1 = new THREE.Mesh(
    new THREE.BoxGeometry(tableLegWidth, tableLegHeight, tableLegDepth),
    furnitureMaterial
);
tableLeg1.position.set(-0.55, 0.3, -0.55); 
tableGroup.add(tableLeg1);

const tableLeg2 = new THREE.Mesh(
    new THREE.BoxGeometry(tableLegWidth, tableLegHeight, tableLegDepth),
    furnitureMaterial
);
tableLeg2.position.set(0.55, 0.3, -0.55); 
tableGroup.add(tableLeg2);

const tableLeg3 = new THREE.Mesh(
    new THREE.BoxGeometry(tableLegWidth, tableLegHeight, tableLegDepth),
    furnitureMaterial
);
tableLeg3.position.set(-0.55, 0.3, 0.55); 
tableGroup.add(tableLeg3);

const tableLeg4 = new THREE.Mesh(
    new THREE.BoxGeometry(tableLegWidth, tableLegHeight, tableLegDepth),
    furnitureMaterial
);
tableLeg4.position.set(0.55, 0.3, 0.55); 
tableGroup.add(tableLeg4);

tableGroup.position.set(4.4, 0, -4.4); 
scene.add(tableGroup);

// Carpet
const carpet = new THREE.Mesh(new THREE.BoxGeometry(4, 0.02, 6), new THREE.MeshLambertMaterial({ map: carpetMaterial }));
carpet.position.set(0, 0.05, 0); 
scene.add(carpet);

// Posters
const postergeometry = new THREE.PlaneGeometry(1, 1.8);
const poster1 = new THREE.Mesh(postergeometry, new THREE.MeshLambertMaterial({ map: posterMaterial1 }));
poster1.position.set(-3, 3, -4.8); 
scene.add(poster1);

const poster2 = new THREE.Mesh(postergeometry, new THREE.MeshLambertMaterial({ map: posterMaterial2 }));
poster2.position.set(4.8, 3, -3.5); 
poster2.rotation.y = -Math.PI /2;
scene.add(poster2);

const poster3 = new THREE.Mesh(postergeometry, new THREE.MeshLambertMaterial({ map: posterMaterial3 }));
poster3.position.set(4.8, 2.5, -1.5); 
poster3.rotation.y = -Math.PI / 2;
scene.add(poster3);

const poster4 = new THREE.Mesh(postergeometry, new THREE.MeshLambertMaterial({ map: posterMaterial4 }));
poster4.position.set(-4.8, 3.5, -2.7); 
poster4.rotation.y = Math.PI / 2;
scene.add(poster4);

// Ladowanie tekstury equirectangularnej
textureLoader.load('http://localhost:5173/test.jpg', (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.background = texture; 
});

const geometry = new THREE.PlaneGeometry(100, 100); 
const plane = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ map: grassMaterial }));
plane.rotation.x = - Math.PI / 2; 
scene.add(plane);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    const targetRotation = doorOpen ? Math.PI / 2 : 0;
    doorGroup.rotation.y += (targetRotation - doorGroup.rotation.y) * 0.1;

    if (camera.position.y <0.1){
        camera.position.y = 0.1;
    }
    controls.update();
    renderer.render(scene, camera);
}

// Responsive resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
