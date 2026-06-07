/* =============================================
   TERRA — LUXURY REAL ESTATE
   Three.js 3D Scenes + All Interactions
   ============================================= */

'use strict';

// ──────────────────────────────────────────────
// LOADER
// ──────────────────────────────────────────────
(function initLoader() {
  const progress = document.querySelector('.loader-progress');
  let p = 0;
  const interval = setInterval(() => {
    p += Math.random() * 15;
    if (p >= 100) { p = 100; clearInterval(interval); }
    progress.style.width = p + '%';
    if (p === 100) {
      setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        initAll();
      }, 500);
    }
  }, 120);
})();

function initAll() {
  initCursor();
  initNavbar();
  initHeroCanvas();
  initPropertyCanvases();
  initGlobeCanvas();
  initAboutCanvas();
  initContactCanvas();
  initFilterButtons();
  initTestimonials();
  initScrollReveal();
  initCounters();
  initContactForm();
  initHamburger();
}

// ──────────────────────────────────────────────
// CURSOR
// ──────────────────────────────────────────────
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let fx = 0, fy = 0, mx = 0, my = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  (function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(animateFollower);
  })();
}

// ──────────────────────────────────────────────
// NAVBAR
// ──────────────────────────────────────────────
function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

function initHamburger() {
  const btn = document.querySelector('.hamburger');
  const menu = document.querySelector('.mobile-menu');
  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => menu.classList.remove('open'));
  });
}

// ──────────────────────────────────────────────
// HERO CANVAS — Floating 3D city skyline particles
// ──────────────────────────────────────────────
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.offsetWidth || window.innerWidth, canvas.offsetHeight || window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 200);
  camera.position.set(0, 0, 60);

  // Ambient light
  scene.add(new THREE.AmbientLight(0x111111, 2));
  const dirLight = new THREE.DirectionalLight(0xc9a84c, 3);
  dirLight.position.set(10, 20, 10);
  scene.add(dirLight);
  const pointLight = new THREE.PointLight(0xc9a84c, 2, 80);
  pointLight.position.set(-20, 10, 20);
  scene.add(pointLight);

  // Buildings
  const buildings = [];
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xc9a84c, metalness: 0.8, roughness: 0.3 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.6, roughness: 0.4 });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, metalness: 0.5, roughness: 0.5, wireframe: true });

  const buildingData = [
    { x: -35, h: 25, w: 5, d: 5, mat: darkMat },
    { x: -27, h: 40, w: 6, d: 6, mat: goldMat },
    { x: -19, h: 18, w: 4, d: 4, mat: wireMat },
    { x: -11, h: 50, w: 7, d: 7, mat: darkMat },
    { x: -2,  h: 35, w: 5, d: 5, mat: goldMat },
    { x:  7,  h: 60, w: 8, d: 8, mat: darkMat },
    { x: 16,  h: 28, w: 5, d: 5, mat: wireMat },
    { x: 24,  h: 45, w: 6, d: 6, mat: goldMat },
    { x: 32,  h: 20, w: 4, d: 4, mat: darkMat },
    { x: 40,  h: 38, w: 5, d: 5, mat: darkMat },
  ];

  buildingData.forEach(b => {
    const geo = new THREE.BoxGeometry(b.w, b.h, b.d);
    const mesh = new THREE.Mesh(geo, b.mat);
    mesh.position.set(b.x, -30 + b.h / 2, -10 + Math.random() * 5);
    mesh.rotation.y = Math.random() * 0.3 - 0.15;
    scene.add(mesh);
    buildings.push({ mesh, baseY: mesh.position.y, speed: 0.3 + Math.random() * 0.3 });
  });

  // Particle stars
  const starGeo = new THREE.BufferGeometry();
  const starCount = 2000;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3]     = (Math.random() - 0.5) * 200;
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 200;
    starPositions[i * 3 + 2] = (Math.random() - 0.5) * 200;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xc9a84c, size: 0.15, transparent: true, opacity: 0.6 });
  scene.add(new THREE.Points(starGeo, starMat));

  // Floating rings
  const ringMat = new THREE.MeshStandardMaterial({ color: 0xc9a84c, metalness: 1, roughness: 0.2, wireframe: true });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(12, 0.2, 8, 60), ringMat);
  ring1.position.set(20, 5, -20);
  scene.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(8, 0.15, 8, 40), ringMat);
  ring2.position.set(-18, 8, -15);
  scene.add(ring2);

  // Ground grid
  const gridHelper = new THREE.GridHelper(200, 30, 0x1a1a1a, 0x111111);
  gridHelper.position.y = -30;
  scene.add(gridHelper);

  // Mouse parallax
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.01;

    camera.position.x += (mouseX * 8 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY * 3 - camera.position.y) * 0.02;
    camera.lookAt(0, -10, 0);

    buildings.forEach(b => {
      b.mesh.position.y = b.baseY + Math.sin(t * b.speed) * 0.5;
    });

    ring1.rotation.x = t * 0.4;
    ring1.rotation.z = t * 0.2;
    ring2.rotation.y = t * 0.5;
    ring2.rotation.x = t * 0.3;

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
}

// ──────────────────────────────────────────────
// PROPERTY CARD CANVASES — mini 3D building per card
// ──────────────────────────────────────────────
function initPropertyCanvases() {
  const canvases = document.querySelectorAll('.prop-canvas');
  canvases.forEach(canvas => {
    const shape = canvas.dataset.shape;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x111111, 1);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(5, 4, 8);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0x222222, 2));
    const dl = new THREE.DirectionalLight(0xc9a84c, 3);
    dl.position.set(5, 10, 5);
    scene.add(dl);
    const pl = new THREE.PointLight(0x4444ff, 1, 30);
    pl.position.set(-5, 5, 5);
    scene.add(pl);

    const group = new THREE.Group();
    scene.add(group);

    const configs = {
      villa:       buildVilla,
      penthouse:   buildPenthouse,
      estate:      buildEstate,
      villa2:      buildVilla2,
      penthouse2:  buildPenthouse2,
      estate2:     buildEstate2,
    };
    (configs[shape] || buildVilla)(group);

    // Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshStandardMaterial({ color: 0x0d0d0d, metalness: 0.3, roughness: 0.8 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    scene.add(ground);

    // Resize to fill card
    function resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    new ResizeObserver(resize).observe(canvas);

    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      t += 0.008;
      group.rotation.y = t * 0.5;
      renderer.render(scene, camera);
    }
    animate();
  });
}

function goldMeshMat() { return new THREE.MeshStandardMaterial({ color: 0xc9a84c, metalness: 0.7, roughness: 0.3 }); }
function darkMeshMat() { return new THREE.MeshStandardMaterial({ color: 0x1a1a2e, metalness: 0.5, roughness: 0.4 }); }
function glassMat() { return new THREE.MeshStandardMaterial({ color: 0x4488aa, metalness: 0.2, roughness: 0.1, transparent: true, opacity: 0.6 }); }

function buildVilla(group) {
  // Main body
  group.add(makeMesh(new THREE.BoxGeometry(3, 1.5, 2.5), darkMeshMat(), 0, 0.75, 0));
  // Roof
  const rGeo = new THREE.ConeGeometry(2.3, 1.2, 4);
  const roof = new THREE.Mesh(rGeo, goldMeshMat());
  roof.position.set(0, 1.9, 0); roof.rotation.y = Math.PI / 4;
  group.add(roof);
  // Windows
  [-1, 0.2, 1.1].forEach(x => group.add(makeMesh(new THREE.BoxGeometry(0.5, 0.5, 0.1), glassMat(), x, 0.9, 1.26)));
  // Door
  group.add(makeMesh(new THREE.BoxGeometry(0.6, 0.8, 0.1), darkMeshMat(), 0, 0.4, 1.26));
  // Pillars
  [-1, 1].forEach(x => group.add(makeMesh(new THREE.CylinderGeometry(0.1, 0.1, 1.5, 8), goldMeshMat(), x, 0.75, 1.2)));
}

function buildPenthouse(group) {
  // Stack of floors
  [0,1,2,3].forEach(i => {
    const w = 3 - i * 0.25;
    group.add(makeMesh(new THREE.BoxGeometry(w, 0.8, w), i % 2 === 0 ? darkMeshMat() : goldMeshMat(), 0, i * 0.8 + 0.4, 0));
  });
  // Rooftop
  group.add(makeMesh(new THREE.BoxGeometry(1.2, 0.3, 1.2), goldMeshMat(), 0, 3.55, 0));
  // Antenna
  group.add(makeMesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 6), goldMeshMat(), 0, 4.2, 0));
  // Glass walls
  [-1.25, 1.25].forEach(x => group.add(makeMesh(new THREE.BoxGeometry(0.1, 0.7, 2.5), glassMat(), x, 0.4, 0)));
}

function buildEstate(group) {
  // Main mansion
  group.add(makeMesh(new THREE.BoxGeometry(4, 2, 3), darkMeshMat(), 0, 1, 0));
  // Center tower
  group.add(makeMesh(new THREE.BoxGeometry(1.2, 1.5, 1.2), darkMeshMat(), 0, 2.75, 0));
  // Pyramid top
  const rGeo = new THREE.ConeGeometry(0.9, 1, 4);
  const roof = new THREE.Mesh(rGeo, goldMeshMat());
  roof.position.set(0, 4, 0); roof.rotation.y = Math.PI / 4;
  group.add(roof);
  // Wings
  [-2.5, 2.5].forEach(x => group.add(makeMesh(new THREE.BoxGeometry(1.2, 1.5, 2), darkMeshMat(), x, 0.75, 0)));
  // Windows
  [-1.5, -0.5, 0.5, 1.5].forEach(x => group.add(makeMesh(new THREE.BoxGeometry(0.4, 0.6, 0.1), glassMat(), x, 1.2, 1.51)));
  // Pillars
  [-1.5, -0.5, 0.5, 1.5].forEach(x => group.add(makeMesh(new THREE.CylinderGeometry(0.08, 0.08, 2, 8), goldMeshMat(), x, 1, 1.5)));
}

function buildVilla2(group) {
  // L-shaped modern villa
  group.add(makeMesh(new THREE.BoxGeometry(3.5, 1, 2), darkMeshMat(), 0.3, 0.5, 0));
  group.add(makeMesh(new THREE.BoxGeometry(1.5, 1.8, 2), darkMeshMat(), -1.3, 0.9, 0));
  // Flat roof strips
  group.add(makeMesh(new THREE.BoxGeometry(3.7, 0.15, 2.2), goldMeshMat(), 0.2, 1.07, 0));
  group.add(makeMesh(new THREE.BoxGeometry(1.7, 0.15, 2.2), goldMeshMat(), -1.3, 1.87, 0));
  // Glass front
  group.add(makeMesh(new THREE.BoxGeometry(2, 0.8, 0.1), glassMat(), 0.8, 0.55, 1.01));
  group.add(makeMesh(new THREE.BoxGeometry(1.3, 1.5, 0.1), glassMat(), -1.3, 0.9, 1.01));
}

function buildPenthouse2(group) {
  // Thin tall tower
  group.add(makeMesh(new THREE.BoxGeometry(2, 3.5, 2), darkMeshMat(), 0, 1.75, 0));
  // Glass band
  group.add(makeMesh(new THREE.BoxGeometry(2.1, 0.5, 2.1), glassMat(), 0, 3.25, 0));
  // Crown
  group.add(makeMesh(new THREE.BoxGeometry(2.4, 0.2, 2.4), goldMeshMat(), 0, 3.6, 0));
  // Side fins
  [-1.1, 1.1].forEach(x => group.add(makeMesh(new THREE.BoxGeometry(0.1, 2, 0.5), goldMeshMat(), x, 2, 0.8)));
  // Base podium
  group.add(makeMesh(new THREE.BoxGeometry(3, 0.4, 3), goldMeshMat(), 0, 0.2, 0));
}

function buildEstate2(group) {
  // Grand symmetrical manor
  group.add(makeMesh(new THREE.BoxGeometry(5, 2.5, 3), darkMeshMat(), 0, 1.25, 0));
  // Gabled roof
  const roofGeo = new THREE.CylinderGeometry(0.1, 2.8, 1.5, 4, 1, false);
  const roofMesh = new THREE.Mesh(roofGeo, goldMeshMat());
  roofMesh.position.set(0, 3.25, 0); roofMesh.rotation.y = Math.PI / 4;
  group.add(roofMesh);
  // Corner turrets
  [[-2, 0.8], [2, 0.8], [-2, -0.8], [2, -0.8]].forEach(([x, z]) => {
    group.add(makeMesh(new THREE.CylinderGeometry(0.4, 0.4, 2.8, 8), darkMeshMat(), x, 1.4, z));
    const tCone = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.8, 8), goldMeshMat());
    tCone.position.set(x, 3, z);
    group.add(tCone);
  });
  // Arched windows
  [-1.5, 0, 1.5].forEach(x => group.add(makeMesh(new THREE.BoxGeometry(0.5, 0.9, 0.1), glassMat(), x, 1.4, 1.51)));
}

function makeMesh(geo, mat, x, y, z) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  return mesh;
}

// ──────────────────────────────────────────────
// GLOBE CANVAS — rotating Earth-like sphere
// ──────────────────────────────────────────────
function initGlobeCanvas() {
  const canvas = document.getElementById('globe-canvas');
  if (!canvas) return;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(400, 400);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 5;

  scene.add(new THREE.AmbientLight(0x111111, 1));
  const sun = new THREE.DirectionalLight(0xc9a84c, 4);
  sun.position.set(5, 5, 5);
  scene.add(sun);

  // Globe core
  const globeGeo = new THREE.SphereGeometry(2, 64, 64);
  const globeMat = new THREE.MeshStandardMaterial({
    color: 0x0a1628,
    metalness: 0.3,
    roughness: 0.6,
    wireframe: false,
  });
  const globe = new THREE.Mesh(globeGeo, globeMat);
  scene.add(globe);

  // Wireframe overlay
  const wireGeo = new THREE.SphereGeometry(2.01, 24, 24);
  const wireMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c, wireframe: true, transparent: true, opacity: 0.1 });
  scene.add(new THREE.Mesh(wireGeo, wireMat));

  // Atmosphere glow
  const atmGeo = new THREE.SphereGeometry(2.2, 32, 32);
  const atmMat = new THREE.MeshStandardMaterial({
    color: 0x2244aa,
    transparent: true,
    opacity: 0.12,
    side: THREE.FrontSide,
  });
  scene.add(new THREE.Mesh(atmGeo, atmMat));

  // Property location dots
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c });
  const dotPositions = [
    { lat: 34, lon: -118 }, { lat: 40.7, lon: -74 }, { lat: 51.5, lon: -0.1 },
    { lat: 35.7, lon: 139.7 }, { lat: -33.9, lon: 151.2 }, { lat: 48.8, lon: 2.3 },
    { lat: 25.2, lon: 55.3 }, { lat: 1.3, lon: 103.8 }, { lat: 28.6, lon: 77.2 },
    { lat: 55.7, lon: 37.6 }, { lat: 19.4, lon: -99.1 }, { lat: -23.5, lon: -46.6 },
  ];
  dotPositions.forEach(({ lat, lon }) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), dotMat);
    dot.position.set(
      -(2.05 * Math.sin(phi) * Math.cos(theta)),
      2.05 * Math.cos(phi),
      2.05 * Math.sin(phi) * Math.sin(theta)
    );
    scene.add(dot);
  });

  // Orbit ring
  const orbitGeo = new THREE.TorusGeometry(2.6, 0.01, 4, 100);
  const orbitMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c, transparent: true, opacity: 0.4 });
  const orbit = new THREE.Mesh(orbitGeo, orbitMat);
  orbit.rotation.x = Math.PI / 2;
  scene.add(orbit);

  // Satellite dot
  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  scene.add(sat);

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.005;
    globe.rotation.y += 0.003;
    sat.position.set(2.6 * Math.cos(t * 1.5), 0, 2.6 * Math.sin(t * 1.5));
    renderer.render(scene, camera);
  }
  animate();
}

// ──────────────────────────────────────────────
// ABOUT CANVAS — crystalline diamond shape
// ──────────────────────────────────────────────
function initAboutCanvas() {
  const canvas = document.getElementById('about-canvas');
  if (!canvas) return;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  function resize() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  scene.add(new THREE.AmbientLight(0x222222, 2));
  const dl = new THREE.DirectionalLight(0xc9a84c, 5);
  dl.position.set(5, 10, 5);
  scene.add(dl);
  const dl2 = new THREE.DirectionalLight(0x4466ff, 2);
  dl2.position.set(-5, -5, 5);
  scene.add(dl2);

  // Diamond / gem
  const diamondGeo = new THREE.OctahedronGeometry(2.5, 1);
  const diamondMat = new THREE.MeshStandardMaterial({
    color: 0xc9a84c,
    metalness: 1,
    roughness: 0.05,
    envMapIntensity: 1,
  });
  const diamond = new THREE.Mesh(diamondGeo, diamondMat);
  scene.add(diamond);

  // Wireframe overlay
  const wDiamond = new THREE.Mesh(
    new THREE.OctahedronGeometry(2.55, 1),
    new THREE.MeshBasicMaterial({ color: 0xffd700, wireframe: true, transparent: true, opacity: 0.3 })
  );
  scene.add(wDiamond);

  // Orbiting rings
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c, transparent: true, opacity: 0.5 });
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(4, 0.03, 8, 60), ringMat);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.02, 8, 60), ringMat);
  r2.rotation.x = Math.PI / 3;
  const r3 = new THREE.Mesh(new THREE.TorusGeometry(5, 0.02, 8, 60), new THREE.MeshBasicMaterial({ color: 0xc9a84c, transparent: true, opacity: 0.2 }));
  r3.rotation.y = Math.PI / 4;
  scene.add(r1, r2, r3);

  // Floating small diamonds
  const smallDiamonds = [];
  for (let i = 0; i < 8; i++) {
    const sd = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.15 + Math.random() * 0.2, 0),
      new THREE.MeshStandardMaterial({ color: 0xc9a84c, metalness: 0.9, roughness: 0.1 })
    );
    const angle = (i / 8) * Math.PI * 2;
    const radius = 4 + Math.random() * 2;
    sd.position.set(Math.cos(angle) * radius, (Math.random() - 0.5) * 3, Math.sin(angle) * radius);
    scene.add(sd);
    smallDiamonds.push({ mesh: sd, angle, radius, speed: 0.3 + Math.random() * 0.4, yAmp: Math.random() * 0.5 });
  }

  resize();
  new ResizeObserver(resize).observe(canvas);

  let t = 0, mouseX = 0, mouseY = 0;
  const canvas2 = canvas;
  canvas2.addEventListener('mousemove', e => {
    mouseX = (e.offsetX / canvas2.clientWidth - 0.5) * 2;
    mouseY = (e.offsetY / canvas2.clientHeight - 0.5) * 2;
  });

  function animate() {
    requestAnimationFrame(animate);
    t += 0.01;
    diamond.rotation.y = t * 0.5 + mouseX * 0.5;
    diamond.rotation.x = Math.sin(t * 0.3) * 0.2 + mouseY * 0.3;
    wDiamond.rotation.y = diamond.rotation.y;
    wDiamond.rotation.x = diamond.rotation.x;
    r1.rotation.z = t * 0.3;
    r2.rotation.z = -t * 0.2;
    r3.rotation.y = t * 0.1;
    smallDiamonds.forEach(sd => {
      sd.angle += sd.speed * 0.005;
      sd.mesh.position.x = Math.cos(sd.angle) * sd.radius;
      sd.mesh.position.z = Math.sin(sd.angle) * sd.radius;
      sd.mesh.position.y += Math.sin(t * sd.speed) * 0.005;
      sd.mesh.rotation.y += 0.02;
    });
    renderer.render(scene, camera);
  }
  animate();
}

// ──────────────────────────────────────────────
// CONTACT CANVAS — abstract 3D house wireframe
// ──────────────────────────────────────────────
function initContactCanvas() {
  const canvas = document.getElementById('contact-canvas');
  if (!canvas) return;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  function resize() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(4, 4, 8);
  camera.lookAt(0, 1, 0);

  scene.add(new THREE.AmbientLight(0x111111, 2));
  const dl = new THREE.DirectionalLight(0xc9a84c, 4);
  dl.position.set(8, 12, 8);
  scene.add(dl);

  const wMat = new THREE.MeshBasicMaterial({ color: 0xc9a84c, wireframe: true });
  const sMat = new THREE.MeshStandardMaterial({ color: 0xc9a84c, metalness: 0.8, roughness: 0.2 });
  const dMat = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, metalness: 0.5, roughness: 0.5 });

  // House body wire
  const houseWire = new THREE.Mesh(new THREE.BoxGeometry(3, 2, 2.5), wMat);
  houseWire.position.y = 1;
  scene.add(houseWire);

  // House solid
  const houseSolid = new THREE.Mesh(new THREE.BoxGeometry(2.95, 1.95, 2.45), dMat);
  houseSolid.position.y = 1;
  scene.add(houseSolid);

  // Roof
  const roofGeo = new THREE.ConeGeometry(2.3, 1.5, 4);
  const roof = new THREE.Mesh(roofGeo, sMat);
  roof.position.y = 2.75; roof.rotation.y = Math.PI / 4;
  scene.add(roof);

  const roofWire = new THREE.Mesh(new THREE.ConeGeometry(2.35, 1.55, 4), wMat);
  roofWire.position.y = 2.75; roofWire.rotation.y = Math.PI / 4;
  scene.add(roofWire);

  // Chimney
  scene.add(makeMesh(new THREE.BoxGeometry(0.4, 0.8, 0.4), sMat, 0.8, 3.4, 0));

  // Floating particles around house
  const particles = [];
  for (let i = 0; i < 60; i++) {
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 4, 4),
      new THREE.MeshBasicMaterial({ color: 0xc9a84c, transparent: true, opacity: 0.5 + Math.random() * 0.5 })
    );
    const r = 4 + Math.random() * 3;
    const a = Math.random() * Math.PI * 2;
    p.position.set(Math.cos(a) * r, Math.random() * 5, Math.sin(a) * r);
    scene.add(p);
    particles.push({ mesh: p, angle: a, radius: r, speed: 0.3 + Math.random() * 0.5, ySpeed: 0.2 + Math.random() * 0.4 });
  }

  resize();
  new ResizeObserver(resize).observe(canvas);

  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.008;
    houseWire.rotation.y = Math.sin(t * 0.3) * 0.15;
    houseSolid.rotation.y = houseWire.rotation.y;
    roof.rotation.y = Math.PI / 4 + houseWire.rotation.y;
    roofWire.rotation.y = roof.rotation.y;
    particles.forEach(p => {
      p.angle += p.speed * 0.005;
      p.mesh.position.x = Math.cos(p.angle) * p.radius;
      p.mesh.position.z = Math.sin(p.angle) * p.radius;
      p.mesh.position.y += Math.sin(t * p.ySpeed) * 0.003;
    });
    renderer.render(scene, camera);
  }
  animate();
}

// ──────────────────────────────────────────────
// FILTER BUTTONS
// ──────────────────────────────────────────────
function initFilterButtons() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.property-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.type === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// ──────────────────────────────────────────────
// TESTIMONIALS SLIDER
// ──────────────────────────────────────────────
function initTestimonials() {
  const track = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('testimonial-dots');
  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  const total = Math.ceil(cards.length / 2);

  // Create dots
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }

  function goTo(idx) {
    current = idx;
    track.style.transform = `translateX(calc(-${current * 50}% - ${current}rem))`;
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  // Auto-advance
  setInterval(() => goTo((current + 1) % total), 5000);

  // Drag support
  let startX = 0;
  track.addEventListener('mousedown', e => { startX = e.clientX; });
  track.addEventListener('mouseup', e => {
    const diff = startX - e.clientX;
    if (diff > 50) goTo(Math.min(current + 1, total - 1));
    if (diff < -50) goTo(Math.max(current - 1, 0));
  });
}

// ──────────────────────────────────────────────
// SCROLL REVEAL
// ──────────────────────────────────────────────
function initScrollReveal() {
  const revealTargets = document.querySelectorAll(
    '.property-card, .section-header, .about-content, .globe-content, .value-item, .testimonial-card, .contact-right, .g-stat'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  revealTargets.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────────
// COUNTER ANIMATION
// ──────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.target;
        let current = 0;
        const step = target / 80;
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          el.textContent = Math.floor(current).toLocaleString();
        }, 20);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ──────────────────────────────────────────────
// CONTACT FORM
// ──────────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.disabled = false;
      success.classList.add('show');
      form.reset();
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1800);
  });
}
