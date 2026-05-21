import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160/build/three.module.js';

import gsap from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js';

import { ScrollTrigger } from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js';

gsap.registerPlugin(ScrollTrigger);


// ======================================
// ESCENA
// ======================================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x050505);


// ======================================
// CÁMARA
// ======================================

const camera = new THREE.PerspectiveCamera(

    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000

);

camera.position.set(0, 1, 10);


// ======================================
// RENDERER
// ======================================

const renderer = new THREE.WebGLRenderer({

    canvas: document.querySelector('#bg'),

    antialias:true,

    alpha:true

});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(window.devicePixelRatio);


// ======================================
// MATERIALES
// ======================================

const fabricMaterial = new THREE.MeshPhysicalMaterial({

    color:0x3a3a3a,

    metalness:0.25,

    roughness:0.75,

    clearcoat:0.4

});


const neonMaterial = new THREE.MeshPhysicalMaterial({

    color:0x8b5cf6,

    emissive:0x8b5cf6,

    emissiveIntensity:2,

    metalness:1,

    roughness:0.1,

    clearcoat:1

});


// ======================================
// CAMISETA
// ======================================

const shirt = new THREE.Group();


// CUERPO

const body = new THREE.Mesh(

    new THREE.BoxGeometry(4,5,1.2),

    fabricMaterial

);

shirt.add(body);


// MANGAS

const sleeveGeometry = new THREE.BoxGeometry(

    1.5,
    2,
    1.2

);

const leftSleeve = new THREE.Mesh(

    sleeveGeometry,
    fabricMaterial

);

leftSleeve.rotation.z = 0.4;

leftSleeve.position.set(-2.5,1.2,0);

shirt.add(leftSleeve);


const rightSleeve = new THREE.Mesh(

    sleeveGeometry,
    fabricMaterial

);

rightSleeve.rotation.z = -0.4;

rightSleeve.position.set(2.5,1.2,0);

shirt.add(rightSleeve);


// LOGO

const logo = new THREE.Mesh(

    new THREE.TorusGeometry(0.7,0.08,32,100),

    neonMaterial

);

logo.position.set(0,0.5,0.7);

shirt.add(logo);


// LETRA U

const uLeft = new THREE.Mesh(

    new THREE.BoxGeometry(0.15,1,0.1),

    neonMaterial

);

uLeft.position.set(-0.3,0.5,0.8);

shirt.add(uLeft);


const uRight = new THREE.Mesh(

    new THREE.BoxGeometry(0.15,1,0.1),

    neonMaterial

);

uRight.position.set(0.3,0.5,0.8);

shirt.add(uRight);


const uBottom = new THREE.Mesh(

    new THREE.BoxGeometry(0.6,0.15,0.1),

    neonMaterial

);

uBottom.position.set(0,0,0.8);

shirt.add(uBottom);


scene.add(shirt);


// ======================================
// LUCES
// ======================================

const ambientLight = new THREE.AmbientLight(

    0xffffff,
    0.7

);

scene.add(ambientLight);


const directionalLight = new THREE.DirectionalLight(

    0xffffff,
    2

);

directionalLight.position.set(5,10,7);

scene.add(directionalLight);


const purpleLight = new THREE.PointLight(

    0x8b5cf6,
    35,
    25

);

purpleLight.position.set(-5,2,5);

scene.add(purpleLight);


const purpleLight2 = new THREE.PointLight(

    0x8b5cf6,
    35,
    25

);

purpleLight2.position.set(5,2,5);

scene.add(purpleLight2);


// ======================================
// PARTÍCULAS
// ======================================

const particlesGeometry = new THREE.BufferGeometry();

const particlesCount = 3000;

const posArray = new Float32Array(

    particlesCount * 3

);

for(let i = 0; i < particlesCount * 3; i++){

    posArray[i] = (Math.random() - 0.5) * 30;

}

particlesGeometry.setAttribute(

    'position',

    new THREE.BufferAttribute(posArray,3)

);

const particlesMaterial = new THREE.PointsMaterial({

    size:0.015,

    color:0xffffff

});

const particlesMesh = new THREE.Points(

    particlesGeometry,

    particlesMaterial

);

scene.add(particlesMesh);


// ======================================
// GSAP HERO
// ======================================

gsap.from('.hero .content',{

    opacity:0,

    y:100,

    duration:1.5,

    ease:'power3.out'

});


// ======================================
// SCROLL SECTIONS
// ======================================

gsap.utils.toArray('.section').forEach((section)=>{

    const content = section.querySelector('.content');

    if(content){

        gsap.from(content,{

            opacity:0,

            y:80,

            duration:1,

            scrollTrigger:{

                trigger:section,

                start:'top 70%',

                end:'bottom 30%',

                toggleActions:'play none none reverse'

            }

        });

    }

});


// ======================================
// CAMARA
// ======================================

gsap.to(camera.position,{

    z:5,

    y:1.5,

    scrollTrigger:{

        trigger:'.about',

        start:'top center',

        end:'bottom center',

        scrub:true

    }

});


// ======================================
// CAMISETA
// ======================================

gsap.to(shirt.rotation,{

    y:Math.PI * 2,

    scrollTrigger:{

        trigger:'.collection',

        start:'top center',

        end:'bottom center',

        scrub:true

    }

});


// ======================================
// LUCES
// ======================================

gsap.to(directionalLight.position,{

    x:-3,

    y:5,

    z:2,

    scrollTrigger:{

        trigger:'.collection',

        start:'top center',

        end:'bottom center',

        scrub:true

    }

});


// ======================================
// ANIMATE
// ======================================

function animate(){

    requestAnimationFrame(animate);

    logo.rotation.z += 0.02;

    particlesMesh.rotation.y += 0.0005;

    shirt.position.y = Math.sin(

        Date.now() * 0.002

    ) * 0.3;

    renderer.render(scene,camera);

}

animate();


// ======================================
// RESPONSIVE
// ======================================

window.addEventListener('resize',()=>{

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(

        window.innerWidth,

        window.innerHeight

    );

});

// ======================================
// MODAL DE COMPRA
// ======================================

const modal = document.getElementById('paymentModal');

const buyButtons = document.querySelectorAll('.buy-btn');

const closeBtn = document.querySelector('.close');


// ABRIR MODAL

buyButtons.forEach(button => {

    button.addEventListener('click', () => {

        modal.style.display = 'flex';

    });

});


// CERRAR MODAL

closeBtn.addEventListener('click', () => {

    modal.style.display = 'none';

});


// CERRAR FUERA

window.addEventListener('click', (e) => {

    if(e.target === modal){

        modal.style.display = 'none';

    }

});

// ======================================
// PAGO EXITOSO
// ======================================

const paymentForm = document.getElementById('paymentForm');

const successMessage = document.getElementById('successMessage');


paymentForm.addEventListener('submit', (e) => {

    e.preventDefault();

    successMessage.style.display = 'block';

});
