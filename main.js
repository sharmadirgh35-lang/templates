/* ═══════════════════════════════════════════════════
   NexaAI — main.js
   Three.js 3D Hero + All Interactions
═══════════════════════════════════════════════════ */

/* ── Custom Cursor ── */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateCursor() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .feature-card, .pricing-card, .faq-question').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});


/* ── Navbar scroll ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});


/* ── Hamburger ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});


/* ── Scroll Reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal, .scroll-reveal').forEach(el => revealObserver.observe(el));


/* ── FAQ Accordion ── */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      openItem.classList.remove('open');
      openItem.querySelector('.faq-answer').style.maxHeight = '0';
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});


/* ── Pricing Toggle ── */
const monthlyBtn = document.getElementById('monthlyBtn');
const annualBtn  = document.getElementById('annualBtn');

function setPricing(mode) {
  document.querySelectorAll('.price-amount[data-monthly]').forEach(el => {
    el.textContent = mode === 'annual' ? el.dataset.annual : el.dataset.monthly;
  });
  monthlyBtn.classList.toggle('active', mode === 'monthly');
  annualBtn.classList.toggle('active', mode === 'annual');
}

monthlyBtn.addEventListener('click', () => setPricing('monthly'));
annualBtn.addEventListener('click',  () => setPricing('annual'));


/* ── Contact Form ── */
function handleFormSubmit(e) {
  e.preventDefault();
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
  e.target.reset();
}


/* ══════════════════════════════
   THREE.JS 3D HERO
══════════════════════════════ */
(function initThreeHero() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
  camera.position.set(0, 0, 8);

  /* ── Lighting ── */
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);

  const tealLight = new THREE.PointLight(0x00f5c4, 3, 20);
  tealLight.position.set(-4, 3, 4);
  scene.add(tealLight);

  const purpleLight = new THREE.PointLight(0x7b5ea7, 3, 20);
  purpleLight.position.set(4, -2, 3);
  scene.add(purpleLight);

  const blueLight = new THREE.PointLight(0x00c9ff, 1.5, 15);
  blueLight.position.set(0, 5, 2);
  scene.add(blueLight);

  /* ── Material factory ── */
  const wireMat = (color) => new THREE.MeshBasicMaterial({
    color,
    wireframe: true,
    transparent: true,
    opacity: 0.18,
  });
  const solidMat = (color1, color2) => new THREE.MeshPhongMaterial({
    color: color1,
    emissive: color2,
    emissiveIntensity: 0.3,
    shininess: 80,
    transparent: true,
    opacity: 0.85,
  });

  /* ── Central icosahedron ── */
  const icoGeo = new THREE.IcosahedronGeometry(1.5, 1);
  const icoMesh = new THREE.Mesh(icoGeo, solidMat(0x00f5c4, 0x004f40));
  icoMesh.position.set(3.5, 0.2, 0);
  scene.add(icoMesh);

  const icoWire = new THREE.Mesh(icoGeo, wireMat(0x00f5c4));
  icoWire.position.copy(icoMesh.position);
  icoWire.scale.setScalar(1.04);
  scene.add(icoWire);

  /* ── Torus ── */
  const torusGeo = new THREE.TorusGeometry(1.0, 0.28, 16, 64);
  const torusMesh = new THREE.Mesh(torusGeo, solidMat(0x7b5ea7, 0x2a1a4a));
  torusMesh.position.set(-3.5, -0.5, 0.5);
  scene.add(torusMesh);

  /* ── Octahedron ── */
  const octaGeo = new THREE.OctahedronGeometry(0.9, 0);
  const octaMesh = new THREE.Mesh(octaGeo, solidMat(0x00c9ff, 0x003d55));
  octaMesh.position.set(-2, 2.5, -1);
  scene.add(octaMesh);

  const octaWire = new THREE.Mesh(octaGeo, wireMat(0x00c9ff));
  octaWire.position.copy(octaMesh.position);
  octaWire.scale.setScalar(1.05);
  scene.add(octaWire);

  /* ── Tetrahedron ── */
  const tetraGeo = new THREE.TetrahedronGeometry(0.65, 0);
  const tetraMesh = new THREE.Mesh(tetraGeo, solidMat(0xff4d94, 0x4a001f));
  tetraMesh.position.set(2.8, -2.2, 0.5);
  scene.add(tetraMesh);

  /* ── Floating particles ── */
  const particleCount = 160;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(particleCount * 3);
  const pSizes = new Float32Array(particleCount);
  const pColors = new Float32Array(particleCount * 3);
  const tealC = new THREE.Color(0x00f5c4);
  const purpleC = new THREE.Color(0x7b5ea7);
  const blueC = new THREE.Color(0x00c9ff);
  const colorPalette = [tealC, purpleC, blueC];

  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3]     = (Math.random() - 0.5) * 20;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    pSizes[i] = Math.random() * 2.5 + 0.5;
    const c = colorPalette[Math.floor(Math.random() * 3)];
    pColors[i * 3] = c.r; pColors[i * 3 + 1] = c.g; pColors[i * 3 + 2] = c.b;
  }

  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('size',     new THREE.BufferAttribute(pSizes, 1));
  pGeo.setAttribute('color',    new THREE.BufferAttribute(pColors, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.05,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  /* ── Connecting lines ── */
  const lineGroup = new THREE.Group();
  const lineMat = new THREE.LineBasicMaterial({ color: 0x00f5c4, transparent: true, opacity: 0.08 });
  const meshPositions = [icoMesh.position, torusMesh.position, octaMesh.position, tetraMesh.position];
  for (let i = 0; i < meshPositions.length; i++) {
    for (let j = i + 1; j < meshPositions.length; j++) {
      const lGeo = new THREE.BufferGeometry().setFromPoints([meshPositions[i], meshPositions[j]]);
      lineGroup.add(new THREE.Line(lGeo, lineMat));
    }
  }
  scene.add(lineGroup);

  /* ── Mouse parallax ── */
  let targetRotX = 0, targetRotY = 0;
  let currentRotX = 0, currentRotY = 0;

  document.addEventListener('mousemove', (e) => {
    targetRotY = ((e.clientX / window.innerWidth) - 0.5) * 0.4;
    targetRotX = ((e.clientY / window.innerHeight) - 0.5) * 0.2;
  });

  /* ── Resize ── */
  window.addEventListener('resize', () => {
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });

  /* ── Animation loop ── */
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth camera parallax
    currentRotX += (targetRotX - currentRotX) * 0.05;
    currentRotY += (targetRotY - currentRotY) * 0.05;
    camera.rotation.x = currentRotX;
    camera.rotation.y = currentRotY;

    // Rotate objects
    icoMesh.rotation.x = t * 0.22;
    icoMesh.rotation.y = t * 0.35;
    icoWire.rotation.copy(icoMesh.rotation);

    torusMesh.rotation.x = t * 0.3 + 1.2;
    torusMesh.rotation.y = t * 0.18;

    octaMesh.rotation.x = t * 0.4;
    octaMesh.rotation.z = t * 0.25;
    octaWire.rotation.copy(octaMesh.rotation);

    tetraMesh.rotation.y = t * 0.5;
    tetraMesh.rotation.x = t * 0.3;

    // Floating motion
    icoMesh.position.y  = 0.2  + Math.sin(t * 0.5) * 0.3;
    torusMesh.position.y = -0.5 + Math.sin(t * 0.4 + 1) * 0.25;
    octaMesh.position.y  = 2.5  + Math.sin(t * 0.6 + 2) * 0.2;
    tetraMesh.position.y = -2.2 + Math.sin(t * 0.55 + 3) * 0.2;

    // Pulsing lights
    tealLight.intensity   = 3 + Math.sin(t * 1.5) * 0.8;
    purpleLight.intensity = 3 + Math.sin(t * 1.2 + 1) * 0.8;

    // Drift particles
    particles.rotation.y = t * 0.01;
    particles.rotation.x = t * 0.005;

    renderer.render(scene, camera);
  }
  animate();
})();


/* ── Parallax on scroll ── */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const heroBgGrid  = document.querySelector('.hero-bg-grid');
  if (heroContent) heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
  if (heroBgGrid)  heroBgGrid.style.transform  = `translateY(${scrollY * 0.08}px)`;
});


/* ── Smooth active nav link highlight ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + entry.target.id
          ? 'var(--teal)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));


/* ── Card tilt on hover ── */
document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotY =  ((x - cx) / cx) * 6;
    const rotX = -((y - cy) / cy) * 4;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


/* ── Animate numbers on scroll ── */
function animateCounter(el, target, duration = 1600) {
  let start = 0;
  const isDecimal = String(target).includes('.');
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = isDecimal ? start.toFixed(1) : Math.floor(start).toLocaleString();
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => statsObserver.observe(el));
