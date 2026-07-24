/* ==========================================================================
   Madushan Prabod Kumara - 3D Portfolio JavaScript Engine
   Three.js WebGL Scene, Interactive Controls, Scroll Transformations & UI Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Three.js Scene Setup ---
  const canvas = document.querySelector('#webgl-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 1, 6.5);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // --- 2. Lighting Rig ---
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambientLight);

  // Key Light (Indigo/Purple Tint)
  const keyLight = new THREE.DirectionalLight(0x6366f1, 2.8);
  keyLight.position.set(4, 6, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  scene.add(keyLight);

  // Fill Light (Warm Blue/Cyan Tint)
  const fillLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
  fillLight.position.set(-4, 3, -2);
  scene.add(fillLight);

  // Rim Light (Top Neon Highlight)
  const rimLight = new THREE.PointLight(0xa855f7, 2.5, 12);
  rimLight.position.set(0, 4.5, -2.5);
  scene.add(rimLight);

  // --- 3. Ambient Particle Starfield System ---
  const particleCount = 200;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorPalette = [
    new THREE.Color(0x6366f1),
    new THREE.Color(0x38bdf8),
    new THREE.Color(0xa855f7),
    new THREE.Color(0xffffff)
  ];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;

    const chosenColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i * 3] = chosenColor.r;
    colors[i * 3 + 1] = chosenColor.g;
    colors[i * 3 + 2] = chosenColor.b;
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.05,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });

  const starfield = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(starfield);

  // --- 4. 3D Character Container Group ---
  const characterGroup = new THREE.Group();
  characterGroup.position.set(1.6, -0.7, 0); // Initial position for Hero
  scene.add(characterGroup);

  // --- 5. High-Detail Professional Male Software Developer Avatar Engine ---
  let holoRings = [];
  let orbitOrbs = [];
  let laptopGlowMat = null;

  function createProfessionalMaleAvatar() {
    const avatarGroup = new THREE.Group();

    // High-Quality Realistic Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xd29a74,
      roughness: 0.55,
      metalness: 0.05
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.8,
      metalness: 0.1
    });

    const blazerMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Dark Navy Professional Blazer
      roughness: 0.4,
      metalness: 0.15
    });

    const shirtMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, // Crisp White Dress Shirt
      roughness: 0.5,
      metalness: 0.05
    });

    const tieMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1, // Indigo Accent Tie
      roughness: 0.3,
      metalness: 0.2
    });

    const trouserMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // Tailored Trousers
      roughness: 0.5,
      metalness: 0.1
    });

    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Polished Leather Shoes
      roughness: 0.2,
      metalness: 0.4
    });

    const glassesFrameMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.1,
      metalness: 0.8
    });

    const glassesLensMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.55,
      roughness: 0.1
    });

    const chromeWatchMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.1,
      metalness: 0.95
    });

    laptopGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.8,
      roughness: 0.2
    });

    const wireframeHoloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });

    // --- Levitation Pedestal Base ---
    const baseGeom = new THREE.CylinderGeometry(0.75, 0.85, 0.08, 32);
    const base = new THREE.Mesh(baseGeom, blazerMat);
    base.position.y = 0.04;
    avatarGroup.add(base);

    const baseRingGeom = new THREE.TorusGeometry(0.78, 0.02, 16, 64);
    const baseRing = new THREE.Mesh(baseRingGeom, tieMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.08;
    avatarGroup.add(baseRing);

    // --- Tailored Shoes & Legs ---
    const shoeLeftGeom = new THREE.BoxGeometry(0.14, 0.08, 0.28);
    const shoeLeft = new THREE.Mesh(shoeLeftGeom, shoeMat);
    shoeLeft.position.set(-0.2, 0.1, 0.04);
    shoeLeft.castShadow = true;
    avatarGroup.add(shoeLeft);

    const shoeRight = new THREE.Mesh(shoeLeftGeom, shoeMat);
    shoeRight.position.set(0.2, 0.1, 0.04);
    shoeRight.castShadow = true;
    avatarGroup.add(shoeRight);

    const trouserLegGeom = new THREE.CylinderGeometry(0.09, 0.08, 0.85, 16);
    const leftLeg = new THREE.Mesh(trouserLegGeom, trouserMat);
    leftLeg.position.set(-0.2, 0.55, 0);
    leftLeg.castShadow = true;
    avatarGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(trouserLegGeom, trouserMat);
    rightLeg.position.set(0.2, 0.55, 0);
    rightLeg.castShadow = true;
    avatarGroup.add(rightLeg);

    // --- Torso (White Dress Shirt & Professional Blazer) ---
    const shirtTorsoGeom = new THREE.CylinderGeometry(0.32, 0.26, 0.85, 16);
    const shirtTorso = new THREE.Mesh(shirtTorsoGeom, shirtMat);
    shirtTorso.position.y = 1.38;
    avatarGroup.add(shirtTorso);

    // Professional Blazer Jacket Overlap
    const blazerGeom = new THREE.BoxGeometry(0.62, 0.82, 0.36);
    const blazer = new THREE.Mesh(blazerGeom, blazerMat);
    blazer.position.set(0, 1.38, 0);
    blazer.castShadow = true;
    avatarGroup.add(blazer);

    // Shirt Collar
    const collarGeom = new THREE.CylinderGeometry(0.14, 0.16, 0.1, 16);
    const collar = new THREE.Mesh(collarGeom, shirtMat);
    collar.position.set(0, 1.82, 0);
    avatarGroup.add(collar);

    // Indigo Tie
    const tieGeom = new THREE.BoxGeometry(0.08, 0.5, 0.03);
    const tie = new THREE.Mesh(tieGeom, tieMat);
    tie.position.set(0, 1.52, 0.19);
    avatarGroup.add(tie);

    // Lapels (Blazer Front Cutout Details)
    const lapelGeom = new THREE.BoxGeometry(0.12, 0.45, 0.04);
    const leftLapel = new THREE.Mesh(lapelGeom, blazerMat);
    leftLapel.position.set(-0.14, 1.58, 0.18);
    leftLapel.rotation.z = -0.15;
    avatarGroup.add(leftLapel);

    const rightLapel = new THREE.Mesh(lapelGeom, blazerMat);
    rightLapel.position.set(0.14, 1.58, 0.18);
    rightLapel.rotation.z = 0.15;
    avatarGroup.add(rightLapel);

    // --- Head, Face & Hair ---
    const neckGeom = new THREE.CylinderGeometry(0.1, 0.11, 0.16, 16);
    const neck = new THREE.Mesh(neckGeom, skinMat);
    neck.position.y = 1.92;
    avatarGroup.add(neck);

    const headGeom = new THREE.SphereGeometry(0.24, 24, 24);
    headGeom.scale(0.92, 1.15, 0.98);
    const head = new THREE.Mesh(headGeom, skinMat);
    head.position.y = 2.22;
    head.castShadow = true;
    avatarGroup.add(head);

    // Professional Hair Style (Modern Fade Top)
    const hairTopGeom = new THREE.SphereGeometry(0.25, 24, 16);
    hairTopGeom.scale(0.96, 0.7, 1.02);
    const hairTop = new THREE.Mesh(hairTopGeom, hairMat);
    hairTop.position.set(0, 2.38, -0.02);
    avatarGroup.add(hairTop);

    // Ears
    const earGeom = new THREE.SphereGeometry(0.05, 12, 12);
    earGeom.scale(0.4, 0.8, 0.6);
    const leftEar = new THREE.Mesh(earGeom, skinMat);
    leftEar.position.set(-0.23, 2.22, 0);
    avatarGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeom, skinMat);
    rightEar.position.set(0.23, 2.22, 0);
    avatarGroup.add(rightEar);

    // Developer Glasses
    const glassFrameGeom = new THREE.BoxGeometry(0.38, 0.08, 0.04);
    const glassFrame = new THREE.Mesh(glassFrameGeom, glassesFrameMat);
    glassFrame.position.set(0, 2.24, 0.22);
    avatarGroup.add(glassFrame);

    const lensGeom = new THREE.BoxGeometry(0.14, 0.065, 0.02);
    const leftLens = new THREE.Mesh(lensGeom, glassesLensMat);
    leftLens.position.set(-0.1, 2.24, 0.23);
    avatarGroup.add(leftLens);

    const rightLens = new THREE.Mesh(lensGeom, glassesLensMat);
    rightLens.position.set(0.1, 2.24, 0.23);
    avatarGroup.add(rightLens);

    // --- Arms, Hands & Wristwatch ---
    const armGeom = new THREE.CylinderGeometry(0.08, 0.07, 0.65, 16);
    const leftArm = new THREE.Mesh(armGeom, blazerMat);
    leftArm.position.set(-0.46, 1.35, 0.05);
    leftArm.rotation.z = 0.25;
    leftArm.rotation.x = -0.3; // Holding tablet/laptop posture
    avatarGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeom, blazerMat);
    rightArm.position.set(0.46, 1.35, 0.05);
    rightArm.rotation.z = -0.25;
    rightArm.rotation.x = -0.3;
    avatarGroup.add(rightArm);

    // Hands
    const handGeom = new THREE.SphereGeometry(0.07, 16, 16);
    const leftHand = new THREE.Mesh(handGeom, skinMat);
    leftHand.position.set(-0.35, 1.05, 0.22);
    avatarGroup.add(leftHand);

    const rightHand = new THREE.Mesh(handGeom, skinMat);
    rightHand.position.set(0.35, 1.05, 0.22);
    avatarGroup.add(rightHand);

    // Wristwatch on Left Arm
    const watchGeom = new THREE.CylinderGeometry(0.075, 0.075, 0.04, 16);
    const watch = new THREE.Mesh(watchGeom, chromeWatchMat);
    watch.position.set(-0.37, 1.12, 0.18);
    watch.rotation.z = Math.PI / 2;
    avatarGroup.add(watch);

    // --- Professional Holographic Developer Laptop / Tablet ---
    const laptopBaseGeom = new THREE.BoxGeometry(0.48, 0.02, 0.32);
    const laptopBase = new THREE.Mesh(laptopBaseGeom, chromeWatchMat);
    laptopBase.position.set(0, 1.04, 0.3);
    laptopBase.rotation.x = 0.15;
    avatarGroup.add(laptopBase);

    const laptopScreenGeom = new THREE.BoxGeometry(0.48, 0.32, 0.015);
    const laptopScreen = new THREE.Mesh(laptopScreenGeom, laptopGlowMat);
    laptopScreen.position.set(0, 1.2, 0.44);
    laptopScreen.rotation.x = -0.25;
    avatarGroup.add(laptopScreen);

    // --- Orbiting Code Data Nodes ---
    for (let i = 0; i < 3; i++) {
      const orbGeom = new THREE.BoxGeometry(0.08, 0.08, 0.08);
      const orbMat = (i % 2 === 0) ? laptopGlowMat : tieMat;
      const orb = new THREE.Mesh(orbGeom, orbMat);
      avatarGroup.add(orb);
      orbitOrbs.push({
        mesh: orb,
        radius: 1.0 + i * 0.25,
        speed: 1.0 + i * 0.4,
        angleOffset: (i * Math.PI * 2) / 3
      });
    }

    // Holographic Ambient Halo Ring
    const haloGeom = new THREE.TorusGeometry(0.9, 0.012, 16, 64);
    const halo = new THREE.Mesh(haloGeom, wireframeHoloMat);
    halo.position.y = 1.35;
    halo.rotation.x = Math.PI / 2.5;
    avatarGroup.add(halo);
    holoRings.push(halo);

    return avatarGroup;
  }

  // --- 6. 3D Interactive VR Developer Avatar WebGL Engine ---
  const textureLoader = new THREE.TextureLoader();
  
  // Load background-removed transparent avatar + 3D normal map
  const avatarTexture = textureLoader.load('./avatar_transparent.webp');
  const avatarNormalMap = textureLoader.load('./avatar_normal.png');

  // Configure texture filtering for sharp, anti-aliased 3D rendering
  avatarTexture.minFilter = THREE.LinearFilter;
  avatarTexture.magFilter = THREE.LinearFilter;

  function create3DVRCharacterAvatar() {
    const container = new THREE.Group();

    // 3D Avatar Textured Billboard Mesh with Normal Mapping
    const aspect = 3561 / 4433; // Bounding box aspect ratio of processed character
    const planeHeight = 2.4;
    const planeWidth = planeHeight * aspect;

    const planeGeometry = new THREE.PlaneGeometry(planeWidth, planeHeight, 32, 32);

    const avatarMaterial = new THREE.MeshStandardMaterial({
      map: avatarTexture,
      normalMap: avatarNormalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      transparent: true,
      alphaTest: 0.05,
      roughness: 0.35,
      metalness: 0.15,
      side: THREE.DoubleSide
    });

    const avatarMesh = new THREE.Mesh(planeGeometry, avatarMaterial);
    avatarMesh.position.y = 1.1;
    avatarMesh.castShadow = true;
    avatarMesh.receiveShadow = true;
    container.add(avatarMesh);

    // Glowing Holographic Levitation Pedestal Base
    const baseGeom = new THREE.CylinderGeometry(0.75, 0.85, 0.06, 32);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.3,
      metalness: 0.8
    });
    const base = new THREE.Mesh(baseGeom, baseMat);
    base.position.y = -0.05;
    container.add(base);

    // Outer Neon Ring
    const ringGeom = new THREE.TorusGeometry(0.82, 0.02, 16, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
      roughness: 0.1
    });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.02;
    container.add(ring);

    // Orbiting Holographic Rings around Character
    const haloGeom = new THREE.TorusGeometry(1.0, 0.01, 16, 64);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const halo = new THREE.Mesh(haloGeom, haloMat);
    halo.position.y = 1.1;
    halo.rotation.x = Math.PI / 2.3;
    container.add(halo);
    holoRings.push(halo);

    // Orbiting Data Orbs
    for (let i = 0; i < 3; i++) {
      const orbGeom = new THREE.SphereGeometry(0.05, 16, 16);
      const orbMat = new THREE.MeshStandardMaterial({
        color: (i % 2 === 0) ? 0x38bdf8 : 0xa855f7,
        emissive: (i % 2 === 0) ? 0x38bdf8 : 0xa855f7,
        emissiveIntensity: 0.8
      });
      const orb = new THREE.Mesh(orbGeom, orbMat);
      container.add(orb);
      orbitOrbs.push({
        mesh: orb,
        radius: 0.95 + i * 0.2,
        speed: 1.2 + i * 0.4,
        angleOffset: (i * Math.PI * 2) / 3
      });
    }

    return container;
  }

  // Add 3D VR Character Avatar to Main Scene
  const mainAvatar = create3DVRCharacterAvatar();
  characterGroup.add(mainAvatar);

  // --- 7. Scroll Progress & Mouse Tracking ---
  let scrollProgress = 0;
  let targetScrollProgress = 0;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0) {
      targetScrollProgress = window.scrollY / maxScroll;
    }

    // Nav Bar Scrolled Glass Effect
    const nav = document.querySelector('nav');
    if (nav) {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    // Back to Top button
    const backToTopBtn = document.querySelector('#backToTop');
    if (backToTopBtn) {
      if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  });

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  // --- 8. Animation & Render Loop ---
  const clock = new THREE.Clock();

  function animate() {
    const elapsedTime = clock.getElapsedTime();

    // Lerp scroll progression for ultra-smooth movement
    scrollProgress += (targetScrollProgress - scrollProgress) * 0.05;

    // Starfield gentle rotation
    starfield.rotation.y = elapsedTime * 0.02;
    starfield.rotation.x = elapsedTime * 0.01;

    // --- Timeline Transform Interpolation Across All 8 Sections ---
    // Section landmarks:
    // 0: #hero (Right, X = 1.8)
    // 1: #about (Left, X = -2.1, rotY = 180°)
    // 2: #journey (Right, X = 1.8)
    // 3: #skills (Left, X = -2.1, rotY = 180°)
    // 4: #projects (Right, X = 1.8)
    // 5: #research (Left, X = -2.1, rotY = 180°)
    // 6: #certs (Right, X = 1.8)
    // 7: #contact (Center Close-up, X = 0, Z = 1.8)

    const sectionConfigs = [
      { x: 1.4, y: -0.65, z: 0.2, rotY: 0 },            // Hero (Right)
      { x: -1.35, y: -0.55, z: 0.4, rotY: Math.PI },   // About (Left, 180° Rotated)
      { x: 1.4, y: -0.65, z: 0.2, rotY: 0 },            // Journey (Right)
      { x: -1.35, y: -0.55, z: 0.4, rotY: Math.PI },   // Skills (Left, 180° Rotated)
      { x: 1.4, y: -0.65, z: 0.2, rotY: 0 },            // Projects/Work (Right)
      { x: -1.35, y: -0.55, z: 0.4, rotY: Math.PI },   // Research (Left, 180° Rotated)
      { x: 1.4, y: -0.65, z: 0.2, rotY: 0 },            // Certs (Right)
      { x: 0.0, y: -0.4, z: 1.8, rotY: 0 }             // Contact (Center Close-up)
    ];

    const scaledProgress = Math.min(6.999, Math.max(0, scrollProgress * 7));
    const secIndex = Math.floor(scaledProgress);
    const p = scaledProgress - secIndex;

    const fromCfg = sectionConfigs[secIndex];
    const toCfg = sectionConfigs[secIndex + 1];

    let targetX = THREE.MathUtils.lerp(fromCfg.x, toCfg.x, p);
    let targetY = THREE.MathUtils.lerp(fromCfg.y, toCfg.y, p);
    let targetZ = THREE.MathUtils.lerp(fromCfg.z, toCfg.z, p);
    let targetRotY = THREE.MathUtils.lerp(fromCfg.rotY, toCfg.rotY, p);

    // Apply smooth position lerp
    characterGroup.position.x += (targetX - characterGroup.position.x) * 0.05;
    characterGroup.position.z += (targetZ - characterGroup.position.z) * 0.05;

    // Idle Floating Movement
    const floatOffset = Math.sin(elapsedTime * 1.5) * 0.06;
    characterGroup.position.y = targetY + floatOffset;

    // Animate Holographic Code Halo Ring
    if (holoRings.length >= 1) {
      holoRings[0].rotation.z = elapsedTime * 0.3;
      holoRings[0].rotation.y = elapsedTime * 0.25;
    }

    // Animate Orbiting Data Orbs around Avatar
    orbitOrbs.forEach(orb => {
      const angle = elapsedTime * orb.speed + orb.angleOffset;
      orb.mesh.position.x = Math.cos(angle) * orb.radius;
      orb.mesh.position.z = Math.sin(angle) * orb.radius;
      orb.mesh.position.y = 1.1 + Math.sin(elapsedTime * 2 + orb.angleOffset) * 0.15;
    });

    // Rotation lerp + Mouse tilt tracking
    characterGroup.rotation.y += (targetRotY + mouseX * 0.25 - characterGroup.rotation.y) * 0.05;
    characterGroup.rotation.x = mouseY * 0.15;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();

  // --- 9. UI Logic & Interactions ---

  // Project Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          item.style.display = 'flex';
          setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'translateY(0)'; }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(10px)';
          setTimeout(() => { item.style.display = 'none'; }, 200);
        }
      });
    });
  });

  // Copy to Clipboard Utility
  window.copyToClipboard = function(text, label) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`Copied ${label} to clipboard!`);
    }).catch(() => {
      showToast(`Failed to copy ${label}`);
    });
  };

  // Toast Notification System
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✨</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Active Section IntersectionObserver Navigation Highlighting
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -40% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-links');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // Formspree Asynchronous Submission Handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Send Message 🚀';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending... ⏳</span>';
      }

      const formData = new FormData(contactForm);

      try {
        const response = await fetch('https://formspree.io/f/mojgkobq', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          showToast('Thank you! Your message has been sent successfully. 🚀');
          contactForm.reset();
        } else {
          const data = await response.json();
          if (data && data.errors) {
            showToast(data.errors.map(err => err.message).join(', '));
          } else {
            showToast('Oops! There was a problem submitting your message.');
          }
        }
      } catch (error) {
        showToast('Network error! Please check your connection.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }

  // Back to Top Handler
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
