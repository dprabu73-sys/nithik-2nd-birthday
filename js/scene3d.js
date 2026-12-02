/* =========================================================
   Nithik's 2nd Birthday — Three.js Enchanted 3D World Engine
   Builds the full 3D Royal Jungle Birthday Stage, Illuminated
   Marquee "2", Rotating Golden Crown, 3 Spatial 3D Photo
   Galleries, Glossy Poppable Balloons, Handcrafted 3D 2-Tier
   Safari Birthday Cake with Fiery Flame, Aerial 3D Fireworks,
   Tumbling Confetti, and Precision-Aligned Movie Camera!
   ========================================================= */
(function () {
  const TOTAL_DURATION = 75;

  const CHAPTERS = [
    {
      index: 0,
      start: 0,
      end: 15,
      jumpTime: 1.0,
      kicker: 'CHAPTER I • GRAND REVEAL',
      title: 'The Little Prince Turns Two',
      text: 'Welcome to Nithik Prabu’s enchanted royal jungle celebration beneath the golden starlight.',
      hint: '🎈 Tap any floating balloon to pop it • Drag anywhere to orbit in 3D'
    },
    {
      index: 1,
      start: 15,
      end: 31,
      jumpTime: 22.0,
      kicker: 'CHAPTER II • PRECIOUS BEGINNINGS',
      title: 'From Tiny Miracle to Brightest Smile',
      text: 'Two unforgettable years of sleepy newborn cuddles, curious eyes, first rides, and endless giggles.',
      hint: '🖼️ Click any glowing golden frame to inspect the full memory photo'
    },
    {
      index: 2,
      start: 31,
      end: 47,
      jumpTime: 39.0,
      kicker: 'CHAPTER III • HEART OF OUR HOME',
      title: 'Wrapped in Endless Family Love',
      text: 'Surrounded by the warmest hugs from Appa, Amma, Big Sister, and everyone who treasures you.',
      hint: '🎬 Click the floating Cinema Medallion below the gallery to watch Nithik’s live clips!'
    },
    {
      index: 3,
      start: 47,
      end: 62,
      jumpTime: 54.5,
      kicker: 'CHAPTER IV • GROWING SO BRIGHT',
      title: 'Our Little Prince & Rockstar',
      text: 'Royal bow-tie charm, cool sunglasses swag, and fearless tiny footsteps exploring the world.',
      hint: '🖼️ Click any photo frame to inspect • Drag to admire from any angle'
    },
    {
      index: 4,
      start: 62,
      end: 75,
      jumpTime: 70.0,
      kicker: 'CHAPTER V • BIRTHDAY WISH FINALE',
      title: 'Make a Wish, Nithik Prabu!',
      text: 'Tap the birthday cake, press Space, or blow into your mic to blow out the glowing "2" candle!',
      hint: ''
    }
  ];

  // Precision-aligned camera track across all 5 distinct sanctuaries
  const CAMERA_KEYFRAMES = [
    // Chapter 1: Grand Stage centered reveal & subtle regal arc
    { t: 0,    pos: [0.0, 4.4, 13.6],    look: [0.0, 2.55, 0.0] },
    { t: 5,    pos: [-2.6, 3.9, 12.2],   look: [0.0, 2.55, 0.0] },
    { t: 11,   pos: [2.6, 3.9, 12.2],    look: [0.0, 2.55, 0.0] },
    { t: 14.5, pos: [-3.5, 4.0, 10.2],   look: [-7.0, 2.8, -1.0] },

    // Chapter 2: Left Sanctuary — Tiny Miracle (Arc around x = -27, z = -2, facing +X)
    { t: 16.5, pos: [-14.2, 3.35, 3.0],  look: [-27.2, 2.95, 1.2] },
    { t: 22.0, pos: [-13.2, 3.35, -2.0], look: [-27.8, 2.95, -2.0] },
    { t: 29.0, pos: [-14.2, 3.35, -6.5], look: [-27.2, 2.95, -4.8] },

    // Chapter 3: Back-Center Sanctuary — Family Love (Arc around x = 0, z = -29, facing +Z)
    { t: 33.0, pos: [-4.2, 3.45, -16.0], look: [-2.5, 2.95, -29.2] },
    { t: 39.0, pos: [0.0, 3.45, -14.8],  look: [0.0, 2.90, -29.2] },
    { t: 45.0, pos: [4.2, 3.45, -16.0],  look: [2.5, 2.95, -29.2] },

    // Chapter 4: Right Sanctuary — Little Rockstar (Arc around x = +27, z = -2, facing -X)
    { t: 49.0, pos: [14.2, 3.35, -6.5],  look: [27.2, 2.95, -4.8] },
    { t: 54.5, pos: [13.2, 3.35, -2.0],  look: [27.8, 2.95, -2.0] },
    { t: 60.5, pos: [14.2, 3.35, 3.0],   look: [27.2, 2.95, 1.2] },

    // Chapter 5: Swoop directly in front of the 3D Cake with generous sky headroom for flame & fireworks!
    { t: 65.5, pos: [3.2, 3.55, 10.2],   look: [0.0, 2.45, 3.4] },
    { t: 70.0, pos: [0.0, 3.25, 9.05],   look: [0.0, 2.48, 3.4] },
    { t: 75.0, pos: [-0.7, 3.25, 8.95],  look: [0.0, 2.48, 3.3] }
  ];

  function smoothstep(x) {
    const t = Math.max(0, Math.min(1, x));
    return t * t * (3 - 2 * t);
  }

  function createGlowTexture(innerColor, midColor, outerColor, size = 128) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, innerColor);
    g.addColorStop(0.36, midColor);
    g.addColorStop(1, outerColor);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createWoodStageTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const cx = 256, cy = 256;

    const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 256);
    grad.addColorStop(0, '#c78a47');
    grad.addColorStop(0.65, '#9d6229');
    grad.addColorStop(1, '#6f4116');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(58, 28, 6, 0.24)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 224, 155, 0.14)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 40; i++) {
      const y = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + (Math.random() - 0.5) * 14, 340, y + (Math.random() - 0.5) * 14, 512, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 215, 110, 0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 224, 0, Math.PI * 2);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createSafariCakeTexture() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 360;
    const ctx = c.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 0, 360);
    bg.addColorStop(0, '#fffcf2');
    bg.addColorStop(0.55, '#fbf1da');
    bg.addColorStop(1, '#f0deb9');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 360);

    ctx.strokeStyle = '#e8b339';
    ctx.lineWidth = 5;
    for (let x = 0; x < 1024; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 42);
      ctx.quadraticCurveTo(x + 64, 96, x + 128, 42);
      ctx.stroke();
      ctx.fillStyle = '#f5c34b';
      ctx.beginPath();
      ctx.arc(x + 64, 72, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let x = 20; x < 1024; x += 68) {
      ctx.save();
      ctx.translate(x, 345);
      ctx.fillStyle = '#2b7d4f';
      ctx.beginPath();
      ctx.ellipse(-18, -45, 18, 52, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3ca168';
      ctx.beginPath();
      ctx.ellipse(18, -38, 16, 46, 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e5c3a';
      ctx.beginPath();
      ctx.ellipse(0, -58, 13, 44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = 0; i < 4; i++) {
      const cx = 128 + i * 256;
      ctx.fillStyle = 'rgba(245, 195, 75, 0.16)';
      ctx.beginPath();
      ctx.arc(cx, 195, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#df9e26';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.fillStyle = '#c87316';
      for (let a = 0; a < 10; a++) {
        const ang = (a / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(ang) * 30, 192 + Math.sin(ang) * 30, 13, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#f8c963';
      ctx.beginPath();
      ctx.arc(cx, 192, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - 19, 170, 9, 0, Math.PI * 2);
      ctx.arc(cx + 19, 170, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2d1a08';
      ctx.beginPath();
      ctx.arc(cx - 9, 188, 3.5, 0, Math.PI * 2);
      ctx.arc(cx + 9, 188, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8b3e0d';
      ctx.beginPath();
      ctx.ellipse(cx, 197, 5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#5c2808';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, 200, 8, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }

  // Crisp engraved navy & gold title plaque with ZERO text truncation!
  function createPlaqueTexture(title, chapterTag) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 112;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#08142e';
    ctx.fillRect(0, 0, 512, 112);

    ctx.strokeStyle = '#f0bc46';
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, 502, 102);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff4c8';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText(title, 256, 54, 472);

    ctx.fillStyle = '#f0bc46';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText(chapterTag, 256, 88, 472);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createNumberTwoShape(scale = 1) {
    const s = new THREE.Shape();
    const x = (v) => v * scale;
    const y = (v) => v * scale;

    s.moveTo(x(-0.92), y(-1.35));
    s.lineTo(x(0.96), y(-1.35));
    s.lineTo(x(0.96), y(-0.88));
    s.lineTo(x(-0.18), y(-0.88));
    s.bezierCurveTo(x(0.32), y(-0.42), x(0.94), y(0.05), x(0.94), y(0.68));
    s.bezierCurveTo(x(0.94), y(1.25), x(0.48), y(1.52), x(-0.02), y(1.52));
    s.bezierCurveTo(x(-0.56), y(1.52), x(-0.96), y(1.18), x(-0.96), y(0.66));
    s.lineTo(x(-0.46), y(0.62));
    s.bezierCurveTo(x(-0.44), y(0.92), x(-0.24), y(1.06), x(-0.02), y(1.06));
    s.bezierCurveTo(x(0.24), y(1.06), x(0.42), y(0.90), x(0.42), y(0.64));
    s.bezierCurveTo(x(0.42), y(0.22), x(-0.35), y(-0.32), x(-0.92), y(-0.92));
    s.closePath();

    return s;
  }

  function createStarShape(outerR, innerR) {
    const shape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    }
    shape.closePath();
    return shape;
  }

  function createJungleLeaf(length, width, colorHex) {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(width, length * 0.42, 0, length);
    shape.quadraticCurveTo(-width, length * 0.42, 0, 0);

    const geom = new THREE.ShapeGeometry(shape, 10);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const ly = pos.getY(i);
      const t = ly / length;
      pos.setZ(i, -Math.sin(t * Math.PI * 0.85) * length * 0.22);
    }
    geom.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.48,
      metalness: 0.08,
      side: THREE.DoubleSide
    });
    return new THREE.Mesh(geom, mat);
  }

  class BirthdayWorld3D {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.callbacks = callbacks || {};

      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.clock = new THREE.Clock();
      this.elapsed = 0;

      this.isCardOpen = false;
      this.isPlayingMovie = false;
      this.movieTime = 0;
      this.currentChapter = 0;

      this.orbitYaw = 0;
      this.orbitPitch = 0;
      this.orbitZoom = 0;
      this.targetOrbitYaw = 0;
      this.targetOrbitPitch = 0;
      this.targetOrbitZoom = 0;
      this.camCurrentPos = new THREE.Vector3(0, 4.4, 13.8);
      this.camCurrentLook = new THREE.Vector3(0, 2.55, 0.0);

      this.isDragging = false;
      this.dragMoved = false;
      this.pointerDownPos = { x: 0, y: 0 };
      this.pointerNDC = new THREE.Vector2(-99, -99);
      this.raycaster = new THREE.Raycaster();

      this.interactiveFrames = [];
      this.balloons = [];
      this.marqueeBulbs = [];
      this.hangingStars = [];
      this.leaves = [];
      this.fireworkSystems = [];
      this.confettiPieces = [];
      this.smokePuffs = [];
      this.candleLit = true;
      this.cakeHitTargets = [];
      this.videoPortalMesh = null;

      this.initRendererAndScene();
      this.buildAtmosphere();
      this.buildGrandStage();
      this.buildMemoryGalleries();
      this.buildBirthdayCake();
      this.buildFloatingBalloons();
      this.bindEvents();
      this.animate();
    }

    initRendererAndScene() {
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x050b1b);
      this.scene.fog = new THREE.FogExp2(0x050b1b, 0.021);

      this.camera = new THREE.PerspectiveCamera(48, this.width / this.height, 0.1, 150);
      this.camera.position.copy(this.camCurrentPos);

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true
      });
      this.renderer.setSize(this.width, this.height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;

      this.goldGlowTex = createGlowTexture('rgba(255,250,220,1)', 'rgba(255,204,88,0.52)', 'rgba(255,170,30,0)');
      this.blueGlowTex = createGlowTexture('rgba(220,240,255,1)', 'rgba(70,145,255,0.45)', 'rgba(20,70,200,0)');
      this.flameGlowTex = createGlowTexture('rgba(255,255,220,1)', 'rgba(255,140,20,0.82)', 'rgba(255,60,0,0)');

      // Balanced luxury midnight lighting
      const hemi = new THREE.HemisphereLight(0x6e9be0, 0x261a0e, 0.72);
      this.scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xffe1a6, 1.32);
      keyLight.position.set(7, 13, 10);
      this.scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x4b94ff, 0.68);
      rimLight.position.set(-10, 9, -12);
      this.scene.add(rimLight);

      const stageWarmLight = new THREE.PointLight(0xffbe55, 2.2, 22, 1.6);
      stageWarmLight.position.set(0, 4.4, 2.2);
      this.scene.add(stageWarmLight);

      // Dedicated gallery warm lights at each sanctuary
      const p2Light = new THREE.PointLight(0xffd27d, 1.8, 26, 1.4);
      p2Light.position.set(-18, 5.5, -2);
      this.scene.add(p2Light);

      const p3Light = new THREE.PointLight(0xffd68a, 1.8, 28, 1.4);
      p3Light.position.set(0, 5.5, -21);
      this.scene.add(p3Light);

      const p4Light = new THREE.PointLight(0xffd27d, 1.8, 26, 1.4);
      p4Light.position.set(18, 5.5, -2);
      this.scene.add(p4Light);
    }

    buildAtmosphere() {
      // Deep midnight velvet floor melting seamlessly into twilight fog
      const floorGeo = new THREE.CircleGeometry(75, 64);
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0x040b1a,
        roughness: 0.68,
        metalness: 0.16
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = 0;
      this.scene.add(floor);

      // Soft warm golden light pools under each sanctuary
      const poolSpots = [
        [0, 0.5, 17, 0.25],
        [-22, -2, 16, 0.16],
        [0, -25, 18, 0.18],
        [22, -2, 16, 0.16]
      ];
      poolSpots.forEach(([px, pz, sz, op]) => {
        const pool = new THREE.Mesh(
          new THREE.PlaneGeometry(sz, sz),
          new THREE.MeshBasicMaterial({
            map: this.goldGlowTex,
            transparent: true,
            opacity: op,
            depthWrite: false,
            blending: THREE.AdditiveBlending
          })
        );
        pool.rotation.x = -Math.PI / 2;
        pool.position.set(px, 0.02, pz);
        this.scene.add(pool);
      });

      // Starlight dome particles (1,600 twinkling stars)
      const starCount = 1600;
      const starPositions = new Float32Array(starCount * 3);
      const starColors = new Float32Array(starCount * 3);
      const palette = [
        new THREE.Color(0xfff4d2),
        new THREE.Color(0xffcf6b),
        new THREE.Color(0xa9cdff),
        new THREE.Color(0xffffff)
      ];
      for (let i = 0; i < starCount; i++) {
        const radius = 34 + Math.random() * 52;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI * 0.48;
        starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = 2.0 + radius * Math.cos(phi);
        starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 8;

        const col = palette[Math.floor(Math.random() * palette.length)];
        starColors[i * 3] = col.r;
        starColors[i * 3 + 1] = col.g;
        starColors[i * 3 + 2] = col.b;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
      starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
      const starMat = new THREE.PointsMaterial({
        size: 0.56,
        map: this.goldGlowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      this.starField = new THREE.Points(starGeo, starMat);
      this.scene.add(this.starField);

      // 200 drifting golden fireflies spanning all 4 sanctuaries
      const ffCount = 200;
      this.fireflySeeds = [];
      const ffPos = new Float32Array(ffCount * 3);
      for (let i = 0; i < ffCount; i++) {
        const bx = (Math.random() - 0.5) * 60;
        const by = 0.8 + Math.random() * 8.0;
        const bz = (Math.random() - 0.5) * 44 - 10;
        this.fireflySeeds.push({
          bx, by, bz,
          sx: 0.35 + Math.random() * 0.6,
          sy: 0.45 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2
        });
        ffPos[i * 3] = bx;
        ffPos[i * 3 + 1] = by;
        ffPos[i * 3 + 2] = bz;
      }
      const ffGeo = new THREE.BufferGeometry();
      ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
      const ffMat = new THREE.PointsMaterial({
        size: 0.38,
        map: this.goldGlowTex,
        color: 0xffdf85,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      this.fireflies = new THREE.Points(ffGeo, ffMat);
      this.scene.add(this.fireflies);
    }

    buildGrandStage() {
      const stageGroup = new THREE.Group();
      this.scene.add(stageGroup);

      // 1. Illuminated circular wooden stage podium
      const woodTex = createWoodStageTexture();
      const stageMat = new THREE.MeshStandardMaterial({
        map: woodTex,
        roughness: 0.42,
        metalness: 0.16
      });
      const goldTrimMat = new THREE.MeshStandardMaterial({
        color: 0xf0ba43,
        roughness: 0.25,
        metalness: 0.82
      });

      const podiumBase = new THREE.Mesh(new THREE.CylinderGeometry(4.75, 4.98, 0.56, 64), stageMat);
      podiumBase.position.y = 0.28;
      stageGroup.add(podiumBase);

      const topGoldRing = new THREE.Mesh(new THREE.TorusGeometry(4.76, 0.065, 16, 72), goldTrimMat);
      topGoldRing.rotation.x = Math.PI / 2;
      topGoldRing.position.y = 0.56;
      stageGroup.add(topGoldRing);

      const bottomGoldRing = new THREE.Mesh(new THREE.TorusGeometry(4.96, 0.07, 16, 72), goldTrimMat);
      bottomGoldRing.rotation.x = Math.PI / 2;
      bottomGoldRing.position.y = 0.06;
      stageGroup.add(bottomGoldRing);

      // 30 warm incandescent marquee bulbs ringing the stage
      const bulbGeo = new THREE.SphereGeometry(0.085, 12, 12);
      for (let i = 0; i < 30; i++) {
        const ang = (i / 30) * Math.PI * 2;
        const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff0be }));
        bulb.position.set(Math.cos(ang) * 4.88, 0.30, Math.sin(ang) * 4.88);
        stageGroup.add(bulb);

        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.goldGlowTex,
          color: 0xffc652,
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }));
        glow.scale.set(0.52, 0.52, 1);
        bulb.add(glow);
        this.marqueeBulbs.push({ mesh: bulb, glow, phase: i * 0.45 });
      }

      // 2. Illuminated Fairy-Light Archway behind the stage
      const archRadius = 5.5;
      const archCenterY = 0.7;
      const archZ = -1.95;
      const archMesh = new THREE.Mesh(new THREE.TorusGeometry(archRadius, 0.14, 16, 64, Math.PI), goldTrimMat);
      archMesh.position.set(0, archCenterY, archZ);
      stageGroup.add(archMesh);

      for (let i = 1; i < 33; i++) {
        const a = (i / 33) * Math.PI;
        const bx = Math.cos(a) * archRadius;
        const by = archCenterY + Math.sin(a) * archRadius;
        const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff5d4 }));
        bulb.position.set(bx, by, archZ + 0.13);
        stageGroup.add(bulb);

        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.goldGlowTex,
          color: 0xffcf63,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }));
        glow.scale.set(0.62, 0.62, 1);
        bulb.add(glow);
        this.marqueeBulbs.push({ mesh: bulb, glow, phase: i * 0.32 + 2.0 });
      }

      // Dangling golden 3D stars from the archway
      const starGeo = new THREE.ExtrudeGeometry(createStarShape(0.24, 0.11), {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2
      });
      starGeo.center();
      const starGoldMat = new THREE.MeshStandardMaterial({
        color: 0xffdf7a,
        emissive: 0xd98a12,
        emissiveIntensity: 0.55,
        metalness: 0.75,
        roughness: 0.22
      });

      const hangAngles = [0.22, 0.30, 0.38, 0.46, 0.54, 0.62, 0.70, 0.78];
      hangAngles.forEach((frac, idx) => {
        const a = frac * Math.PI;
        const ax = Math.cos(a) * (archRadius - 0.06);
        const ay = archCenterY + Math.sin(a) * (archRadius - 0.06);
        const dropLen = 0.65 + (idx % 3) * 0.42;

        const pivot = new THREE.Group();
        pivot.position.set(ax, ay, archZ + 0.05);

        const stringMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, dropLen, 6),
          new THREE.MeshBasicMaterial({ color: 0xffdf8a, transparent: true, opacity: 0.65 })
        );
        stringMesh.position.y = -dropLen / 2;
        pivot.add(stringMesh);

        const starMesh = new THREE.Mesh(starGeo, starGoldMat);
        starMesh.position.y = -dropLen;
        pivot.add(starMesh);

        const sglow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.goldGlowTex,
          color: 0xffe184,
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }));
        sglow.scale.set(0.85, 0.85, 1);
        starMesh.add(sglow);

        stageGroup.add(pivot);
        this.hangingStars.push({ pivot, starMesh, phase: idx * 0.9 });
      });

      // 3. Lush 3D Enchanted Jungle Botanical Clusters flanking the Arch
      const leafColors = [0x1c633d, 0x267d4d, 0x359660, 0x164a2e];
      [-1, 1].forEach((side) => {
        const cluster = new THREE.Group();
        cluster.position.set(side * 5.05, 1.35, archZ + 0.25);
        for (let i = 0; i < 9; i++) {
          const leaf = createJungleLeaf(1.45 + (i % 3) * 0.45, 0.42 + (i % 2) * 0.14, leafColors[i % leafColors.length]);
          leaf.rotation.z = side * (0.25 + i * 0.18) + (Math.random() - 0.5) * 0.22;
          leaf.rotation.y = side * (0.4 + (i % 3) * 0.28);
          leaf.position.set(0, (i - 3) * 0.34, (i % 2) * 0.2);
          cluster.add(leaf);
          this.leaves.push({ mesh: leaf, baseZ: leaf.rotation.z, phase: i * 0.7 + side });
        }
        stageGroup.add(cluster);
      });

      // 4. Sculpted 3D Glowing Marquee "2" + Unobstructed Rotating Golden Royal Crown!
      const twoGroup = new THREE.Group();
      twoGroup.position.set(-2.05, 2.38, -0.35);
      twoGroup.rotation.y = 0.20;

      const twoShape = createNumberTwoShape(1.18);
      const twoGeo = new THREE.ExtrudeGeometry(twoShape, {
        depth: 0.38,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.055,
        bevelSegments: 4
      });
      twoGeo.center();

      const twoMetalMat = new THREE.MeshStandardMaterial({
        color: 0xf4b636,
        emissive: 0x804200,
        emissiveIntensity: 0.40,
        metalness: 0.72,
        roughness: 0.24
      });
      const twoMesh = new THREE.Mesh(twoGeo, twoMetalMat);
      twoGroup.add(twoMesh);

      const twoBulbCoords = [
        [-0.78, 0.82], [-0.46, 1.24], [0.02, 1.38], [0.54, 1.20], [0.76, 0.72],
        [0.54, 0.24], [0.14, -0.18], [-0.28, -0.58], [-0.72, -1.04],
        [-0.30, -1.16], [0.16, -1.16], [0.64, -1.16]
      ];
      const tinyBulbGeo = new THREE.SphereGeometry(0.088, 12, 12);
      twoBulbCoords.forEach(([bx, by], idx) => {
        const b = new THREE.Mesh(tinyBulbGeo, new THREE.MeshBasicMaterial({ color: 0xfff8dc }));
        b.position.set(bx, by, 0.26);
        twoGroup.add(b);
        const gl = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.goldGlowTex,
          color: 0xffcb57,
          transparent: true,
          opacity: 0.78,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }));
        gl.scale.set(0.56, 0.56, 1);
        b.add(gl);
        this.marqueeBulbs.push({ mesh: b, glow: gl, phase: idx * 0.4 + 4.0 });
      });

      this.crownGroup = this.createRoyalCrown();
      this.crownGroup.position.set(0.02, 2.22, 0.04);
      twoGroup.add(this.crownGroup);
      stageGroup.add(twoGroup);

      // 5. Hero Centerpiece 3D Portrait
      const memories = window.NITHIK_MEMORIES || [];
      const heroData = memories.find((m) => m.id === 'hero');
      if (heroData) {
        const heroFrame = this.createFramedPhoto(heroData, 3.05, 3.54, true);
        heroFrame.position.set(1.68, 2.55, -0.25);
        heroFrame.rotation.y = -0.18;
        stageGroup.add(heroFrame);
      }

      // 6. Luxury Wrapped 3D Gift Boxes flanking the podium
      const giftSpecs = [
        { pos: [-3.45, 0.56, 1.35], size: [0.85, 0.72, 0.85], boxCol: 0xfff4dd, ribCol: 0xf0b42e, ry: 0.35 },
        { pos: [-2.65, 0.56, 2.08], size: [0.58, 0.52, 0.58], boxCol: 0x1e5dc2, ribCol: 0xffd56b, ry: -0.4 },
        { pos: [3.35, 0.56, 1.45],  size: [0.88, 0.76, 0.88], boxCol: 0xfff4dd, ribCol: 0xf0b42e, ry: -0.32 },
        { pos: [2.58, 0.56, 2.22],  size: [0.56, 0.48, 0.56], boxCol: 0xd99b26, ribCol: 0xfff5d6, ry: 0.48 }
      ];
      giftSpecs.forEach((g) => {
        const box = this.createGiftBox(g.size[0], g.size[1], g.size[2], g.boxCol, g.ribCol);
        box.position.set(g.pos[0], g.pos[1] + g.size[1] / 2, g.pos[2]);
        box.rotation.y = g.ry;
        stageGroup.add(box);
      });
    }

    createRoyalCrown() {
      const grp = new THREE.Group();
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffd152,
        emissive: 0x704100,
        emissiveIntensity: 0.34,
        metalness: 0.86,
        roughness: 0.18
      });

      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.52, 0.25, 32, 1, false), goldMat);
      grp.add(band);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.048, 12, 32), goldMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = -0.1;
      grp.add(rim);

      const jewelColors = [0x3082ff, 0xff4b6e, 0x35d68a];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const peak = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.55, 4), goldMat);
        peak.position.set(Math.cos(a) * 0.48, 0.31, Math.sin(a) * 0.48);
        peak.rotation.z = -Math.cos(a) * 0.18;
        peak.rotation.x = Math.sin(a) * 0.18;
        grp.add(peak);

        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff5cf }));
        tip.position.set(Math.cos(a) * 0.54, 0.60, Math.sin(a) * 0.54);
        grp.add(tip);

        const gem = new THREE.Mesh(
          new THREE.SphereGeometry(0.058, 10, 10),
          new THREE.MeshStandardMaterial({
            color: jewelColors[i % jewelColors.length],
            emissive: jewelColors[i % jewelColors.length],
            emissiveIntensity: 0.6,
            roughness: 0.15
          })
        );
        gem.position.set(Math.cos(a) * 0.57, 0.0, Math.sin(a) * 0.57);
        grp.add(gem);
      }
      return grp;
    }

    createGiftBox(w, h, d, boxCol, ribCol) {
      const grp = new THREE.Group();
      const boxMat = new THREE.MeshStandardMaterial({ color: boxCol, roughness: 0.38, metalness: 0.12 });
      const ribMat = new THREE.MeshStandardMaterial({ color: ribCol, roughness: 0.25, metalness: 0.65 });

      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxMat));
      const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, h * 0.18, d + 0.05), boxMat);
      lid.position.y = h * 0.45;
      grp.add(lid);

      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.07, h + 0.04, d * 0.17), ribMat));
      grp.add(new THREE.Mesh(new THREE.BoxGeometry(w * 0.17, h + 0.04, d + 0.07), ribMat));

      const bowLoopGeo = new THREE.TorusGeometry(w * 0.16, 0.035, 10, 20);
      [-1, 1].forEach((s) => {
        const loop = new THREE.Mesh(bowLoopGeo, ribMat);
        loop.position.set(s * w * 0.14, h * 0.60, 0);
        loop.rotation.y = s * 0.45;
        loop.rotation.x = 0.5;
        grp.add(loop);
      });
      return grp;
    }

    createFramedPhoto(memory, frameW, frameH, isHero = false) {
      const grp = new THREE.Group();
      const loader = new THREE.TextureLoader();
      const tex = loader.load(memory.src, (loaded) => {
        loaded.encoding = THREE.sRGBEncoding;
        const imgAspect = memory.aspect || (loaded.image.width / loaded.image.height);
        const boxAspect = frameW / frameH;
        if (imgAspect > boxAspect) {
          const rx = boxAspect / imgAspect;
          loaded.repeat.set(rx, 1);
          loaded.offset.set((1 - rx) * 0.5, 0);
        } else {
          const ry = imgAspect / boxAspect;
          loaded.repeat.set(1, ry);
          loaded.offset.set(0, (1 - ry) * 0.64);
        }
        loaded.needsUpdate = true;
      });
      tex.encoding = THREE.sRGBEncoding;

      const goldFrameMat = new THREE.MeshStandardMaterial({
        color: 0xf4c048,
        emissive: 0x5c3700,
        emissiveIntensity: 0.24,
        metalness: 0.82,
        roughness: 0.22
      });
      const velvetBackMat = new THREE.MeshStandardMaterial({
        color: 0x0b1a3b,
        roughness: 0.65,
        metalness: 0.2
      });
      const matMat = new THREE.MeshStandardMaterial({
        color: 0xfff7e6,
        roughness: 0.72
      });

      const border = isHero ? 0.16 : 0.12;
      const depth = isHero ? 0.16 : 0.12;

      const outer = new THREE.Mesh(
        new THREE.BoxGeometry(frameW + border * 2, frameH + border * 2, depth),
        [goldFrameMat, goldFrameMat, goldFrameMat, goldFrameMat, goldFrameMat, velvetBackMat]
      );
      grp.add(outer);

      const innerMat = new THREE.Mesh(new THREE.PlaneGeometry(frameW + 0.08, frameH + 0.08), matMat);
      innerMat.position.z = depth / 2 + 0.005;
      grp.add(innerMat);

      const photoPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(frameW, frameH),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      photoPlane.position.z = depth / 2 + 0.012;
      photoPlane.userData = { type: 'photo', memory };
      grp.add(photoPlane);

      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.goldGlowTex,
        color: 0xffca5a,
        transparent: true,
        opacity: isHero ? 0.42 : 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      halo.scale.set(frameW * 1.85, frameH * 1.7, 1);
      halo.position.z = -0.15;
      grp.add(halo);

      if (!isHero) {
        const tagMap = {
          2: '✦ TAP TO OPEN MEMORY ✦',
          3: '✦ FAMILY TREASURE ✦',
          4: '✦ LITTLE ROCKSTAR ✦'
        };
        const plaqueTex = createPlaqueTexture(memory.title, tagMap[memory.chapter] || '✦ MEMORY ✦');
        const plaque = new THREE.Mesh(
          new THREE.PlaneGeometry(frameW + 0.18, 0.52),
          new THREE.MeshBasicMaterial({ map: plaqueTex })
        );
        plaque.position.set(0, -(frameH / 2 + border + 0.34), depth / 2 + 0.01);
        plaque.userData = { type: 'photo', memory };
        grp.add(plaque);
      }

      this.interactiveFrames.push({
        group: grp,
        hitMesh: photoPlane,
        memory,
        baseY: 0,
        phase: Math.random() * Math.PI * 2,
        isHero
      });

      return grp;
    }

    buildMemoryGalleries() {
      const memories = window.NITHIK_MEMORIES || [];
      const byChapter = {
        2: memories.filter((m) => m.chapter === 2),
        3: memories.filter((m) => m.chapter === 3),
        4: memories.filter((m) => m.chapter === 4)
      };

      const getDims = (m) => {
        if (m.aspect > 1.15) return [2.35, 1.82];
        return [1.85, 2.35];
      };

      // PAVILION 2 (Left Sanctuary: Tiny Miracle, curved arc facing +X toward x = -13.2)
      const p2Origin = new THREE.Vector3(-21.2, 0, -2.0);
      byChapter[2].forEach((mem, i) => {
        const frac = i / Math.max(1, byChapter[2].length - 1);
        // Angle centered at PI (pointing -X), sweeping +-0.34*PI -> z from +5.7 to -9.7
        const angle = Math.PI * 0.68 + frac * (Math.PI * 0.64);
        const rad = 7.4;
        const [fw, fh] = getDims(mem);
        const frame = this.createFramedPhoto(mem, fw, fh, false);
        const fx = p2Origin.x + Math.cos(angle) * rad;
        const fz = p2Origin.z + Math.sin(angle) * rad;
        const fy = 3.55 + (i % 2 === 0 ? 0.25 : -0.15);
        frame.position.set(fx, fy, fz);
        frame.lookAt(-13.2, fy - 0.1, -2.0);
        this.scene.add(frame);
        this.interactiveFrames[this.interactiveFrames.length - 1].baseY = fy;
      });

      // PAVILION 3 (Back-Center Sanctuary: Family Love, curved arc facing +Z toward z = -14.8)
      const p3Origin = new THREE.Vector3(0, 0, -22.2);
      byChapter[3].forEach((mem, i) => {
        const frac = i / Math.max(1, byChapter[3].length - 1);
        const angle = -Math.PI * 0.80 + frac * (Math.PI * 0.60);
        const rad = 8.4;
        const [fw, fh] = getDims(mem);
        const frame = this.createFramedPhoto(mem, fw, fh, false);
        const fx = p3Origin.x + Math.cos(angle) * rad;
        const fz = p3Origin.z + Math.sin(angle) * rad;
        const fy = 3.85 + Math.sin(frac * Math.PI) * 0.45;
        frame.position.set(fx, fy, fz);
        frame.lookAt(0, fy - 0.1, -14.8);
        this.scene.add(frame);
        this.interactiveFrames[this.interactiveFrames.length - 1].baseY = fy;
      });

      // Glowing interactive 3D "Watch Live Videos" Cinema Medallion centered below Pavilion 3!
      this.buildVideoPortalMedallion(0, 1.85, -26.8);

      // PAVILION 4 (Right Sanctuary: Little Rockstar, curved arc facing -X toward x = +13.2)
      const p4Origin = new THREE.Vector3(21.2, 0, -2.0);
      byChapter[4].forEach((mem, i) => {
        const frac = i / Math.max(1, byChapter[4].length - 1);
        const angle = -Math.PI * 0.32 + frac * (Math.PI * 0.64);
        const rad = 7.4;
        const [fw, fh] = getDims(mem);
        const frame = this.createFramedPhoto(mem, fw, fh, false);
        const fx = p4Origin.x + Math.cos(angle) * rad;
        const fz = p4Origin.z + Math.sin(angle) * rad;
        const fy = 3.55 + (i % 2 === 0 ? 0.25 : -0.15);
        frame.position.set(fx, fy, fz);
        frame.lookAt(13.2, fy - 0.1, -2.0);
        this.scene.add(frame);
        this.interactiveFrames[this.interactiveFrames.length - 1].baseY = fy;
      });
    }

    buildVideoPortalMedallion(x, y, z) {
      const grp = new THREE.Group();
      grp.position.set(x, y, z);

      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 170;
      const ctx = c.getContext('2d');
      const grd = ctx.createLinearGradient(0, 0, 512, 170);
      grd.addColorStop(0, '#183873');
      grd.addColorStop(1, '#0a1838');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, 512, 170);

      ctx.strokeStyle = '#f5c34b';
      ctx.lineWidth = 8;
      ctx.strokeRect(6, 6, 500, 158);

      ctx.fillStyle = '#f5c34b';
      ctx.beginPath();
      ctx.arc(80, 85, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0a1838';
      ctx.beginPath();
      ctx.moveTo(69, 64);
      ctx.lineTo(103, 85);
      ctx.lineTo(69, 106);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#fff5cf';
      ctx.font = 'bold 32px Georgia, serif';
      ctx.fillText('Watch Nithik’s', 142, 76);
      ctx.fillStyle = '#f5c34b';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('2 Live Video Clips 🎬', 142, 118);

      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 1.12, 0.14),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      board.userData = { type: 'video-portal' };
      grp.add(board);

      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.goldGlowTex,
        color: 0xffd26b,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      glow.scale.set(4.8, 2.3, 1);
      glow.position.z = -0.1;
      grp.add(glow);

      this.scene.add(grp);
      this.videoPortalMesh = board;
      this.videoPortalGroup = grp;
    }

    buildBirthdayCake() {
      const cakeRoot = new THREE.Group();
      cakeRoot.position.set(0.0, 0.56, 3.62);
      this.scene.add(cakeRoot);
      this.cakeRoot = cakeRoot;

      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf4bf42,
        metalness: 0.85,
        roughness: 0.2
      });
      const creamMat = new THREE.MeshStandardMaterial({
        color: 0xfff8ea,
        roughness: 0.45,
        metalness: 0.04
      });
      const frostingDripMat = new THREE.MeshStandardMaterial({
        color: 0xf9d16b,
        roughness: 0.28,
        metalness: 0.35
      });

      const pedFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 0.18, 32), goldMat);
      pedFoot.position.y = 0.09;
      cakeRoot.add(pedFoot);

      const pedStem = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.62, 24), goldMat);
      pedStem.position.y = 0.48;
      cakeRoot.add(pedStem);

      const pedPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.18, 0.12, 48), goldMat);
      pedPlate.position.y = 0.84;
      cakeRoot.add(pedPlate);

      const cakeBoard = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.06, 48), creamMat);
      cakeBoard.position.y = 0.93;
      cakeRoot.add(cakeBoard);

      this.cakeTurntable = new THREE.Group();
      this.cakeTurntable.position.y = 0.96;
      cakeRoot.add(this.cakeTurntable);

      const safariTex = createSafariCakeTexture();
      const tier1Mat = new THREE.MeshStandardMaterial({
        map: safariTex,
        roughness: 0.46,
        metalness: 0.05
      });
      const tier1 = new THREE.Mesh(
        new THREE.CylinderGeometry(1.02, 1.04, 0.74, 48),
        [tier1Mat, creamMat, creamMat]
      );
      tier1.position.y = 0.37;
      tier1.userData = { type: 'cake' };
      this.cakeTurntable.add(tier1);
      this.cakeHitTargets.push(tier1);

      const pearlGeo = new THREE.SphereGeometry(0.065, 10, 10);
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        const p = new THREE.Mesh(pearlGeo, goldMat);
        p.position.set(Math.cos(a) * 1.05, 0.06, Math.sin(a) * 1.05);
        this.cakeTurntable.add(p);
      }

      const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.70, 0.58, 48), creamMat);
      tier2.position.y = 0.74 + 0.29;
      tier2.userData = { type: 'cake' };
      this.cakeTurntable.add(tier2);
      this.cakeHitTargets.push(tier2);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.695, 0.695, 0.06, 48), frostingDripMat);
      cap.position.y = 1.32;
      this.cakeTurntable.add(cap);

      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const dripH = 0.14 + (i % 3) * 0.08;
        const drip = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, dripH, 6, 8), frostingDripMat);
        drip.position.set(Math.cos(a) * 0.69, 1.28 - dripH * 0.45, Math.sin(a) * 0.69);
        this.cakeTurntable.add(drip);
      }

      const puffGeo = new THREE.SphereGeometry(0.075, 10, 10);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const puff = new THREE.Mesh(puffGeo, creamMat);
        puff.scale.set(1, 0.85, 1);
        puff.position.set(Math.cos(a) * 0.58, 1.37, Math.sin(a) * 0.58);
        this.cakeTurntable.add(puff);
      }

      // Cute 3D Golden Lion Cub Medallion
      const lionGrp = new THREE.Group();
      lionGrp.position.set(0, 1.02, 0.71);
      const maneMat = new THREE.MeshStandardMaterial({ color: 0xc97316, roughness: 0.55 });
      const faceMat = new THREE.MeshStandardMaterial({ color: 0xf9cc65, roughness: 0.45 });
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), maneMat);
        tuft.position.set(Math.cos(a) * 0.16, Math.sin(a) * 0.16, -0.02);
        lionGrp.add(tuft);
      }
      const lionFace = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), faceMat);
      lionFace.scale.set(1, 1, 0.48);
      lionGrp.add(lionFace);
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0x221205 });
      [-0.045, 0.045].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), eyeMat);
        eye.position.set(ex, 0.025, 0.062);
        lionGrp.add(eye);
      });
      this.cakeTurntable.add(lionGrp);

      // Sculpted 3D Metallic Gold Numeral "2" Candle
      const candleShape = createNumberTwoShape(0.24);
      const candleGeo = new THREE.ExtrudeGeometry(candleShape, {
        depth: 0.10,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.018,
        bevelSegments: 3
      });
      candleGeo.center();
      const candleMesh = new THREE.Mesh(candleGeo, new THREE.MeshStandardMaterial({
        color: 0xffe07d,
        emissive: 0x8a5200,
        emissiveIntensity: 0.35,
        metalness: 0.65,
        roughness: 0.25
      }));
      candleMesh.position.set(0, 1.74, 0);
      candleMesh.userData = { type: 'cake' };
      this.cakeTurntable.add(candleMesh);
      this.cakeHitTargets.push(candleMesh);

      const wick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 0.12, 8),
        new THREE.MeshBasicMaterial({ color: 0x261a10 })
      );
      wick.position.set(0, 2.13, 0);
      this.cakeTurntable.add(wick);

      // Vivid, Radiant Multi-Layered Animated 3D Flame!
      this.flameGroup = new THREE.Group();
      this.flameGroup.position.set(0, 2.30, 0);

      // Deep fiery orange outer aura tear
      const outerFlame = new THREE.Mesh(
        new THREE.SphereGeometry(0.115, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xff6200, transparent: true, opacity: 0.85 })
      );
      outerFlame.scale.set(0.76, 1.95, 0.76);
      this.flameGroup.add(outerFlame);

      // Warm golden-amber mid flame
      const midFlame = new THREE.Mesh(
        new THREE.SphereGeometry(0.082, 14, 14),
        new THREE.MeshBasicMaterial({ color: 0xffc824 })
      );
      midFlame.scale.set(0.7, 1.65, 0.7);
      midFlame.position.y = -0.025;
      this.flameGroup.add(midFlame);

      // Pure white-hot core
      const innerFlame = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      innerFlame.scale.set(0.65, 1.35, 0.65);
      innerFlame.position.y = -0.055;
      this.flameGroup.add(innerFlame);

      // Luminous warm orange-gold radial halo glow sprite
      const flameHalo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.flameGlowTex,
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      flameHalo.scale.set(1.75, 1.95, 1);
      flameHalo.position.y = 0.03;
      this.flameGroup.add(flameHalo);
      this.flameHalo = flameHalo;

      this.candleLight = new THREE.PointLight(0xff9c2a, 3.0, 10.5, 1.5);
      this.candleLight.position.set(0, 0.14, 0.25);
      this.flameGroup.add(this.candleLight);

      this.cakeTurntable.add(this.flameGroup);
    }

    buildFloatingBalloons() {
      // TRUE smooth rounded spherical-teardrop party balloon via proper cos/sin LatheGeometry!
      const pts = [];
      const segs = 28;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs; // 0 = bottom knot, 1 = rounded top dome
        const theta = t * Math.PI;
        // Slightly fuller top dome, gently tapered graceful teardrop lower half
        const taper = 0.80 + 0.24 * Math.pow(t, 0.65);
        const r = Math.sin(theta) * 0.48 * taper;
        const y = -Math.cos(theta) * 0.56 - (1 - t) * 0.11;
        pts.push(new THREE.Vector2(Math.max(0.004, r), y));
      }
      const balloonGeo = new THREE.LatheGeometry(pts, 32);
      balloonGeo.computeVertexNormals();
      const knotGeo = new THREE.ConeGeometry(0.055, 0.095, 12);

      const colors = [
        0x1d63d6, // royal sapphire blue
        0xf4be3c, // champagne gold
        0xfcf6e8, // pearl ivory
        0x3684f2, // bright sky blue
        0xe5a422  // rich gold
      ];

      // Tastefully framing the outer flanks & sanctuaries (NEVER blocking the Marquee "2" or Crown!)
      const placements = [
        [-5.6, 3.8, 0.8],  [-6.2, 5.4, -0.8], [-4.8, 5.6, 1.6],
        [5.6, 3.8, 0.8],   [6.2, 5.4, -0.8],  [4.8, 5.6, 1.6],
        [-3.9, 6.6, -2.2], [3.9, 6.6, -2.2],
        [-22.0, 6.2, 4.8], [-22.5, 6.4, -8.5],
        [-7.5, 6.6, -24.5],[7.5, 6.6, -24.5],
        [22.0, 6.2, 4.8],  [22.5, 6.4, -8.5]
      ];

      placements.forEach((p, idx) => {
        const col = colors[idx % colors.length];
        const isGold = col === 0xf4be3c || col === 0xe5a422;
        const mat = new THREE.MeshStandardMaterial({
          color: col,
          roughness: isGold ? 0.16 : 0.20,
          metalness: isGold ? 0.78 : 0.14
        });

        const grp = new THREE.Group();
        const body = new THREE.Mesh(balloonGeo, mat);
        body.userData = { type: 'balloon', balloonIndex: idx };
        grp.add(body);

        const knot = new THREE.Mesh(knotGeo, mat);
        knot.position.y = -0.68;
        grp.add(knot);

        const string = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, 1.9, 6),
          new THREE.MeshBasicMaterial({ color: 0xffe8b0, transparent: true, opacity: 0.55 })
        );
        string.position.y = -1.64;
        grp.add(string);

        grp.position.set(p[0], p[1], p[2]);
        const s = 0.88 + (idx % 3) * 0.12;
        grp.scale.setScalar(s);
        this.scene.add(grp);

        this.balloons.push({
          group: grp,
          hitMesh: body,
          basePos: new THREE.Vector3(p[0], p[1], p[2]),
          color: col,
          phase: idx * 0.85,
          popped: false,
          respawnAt: 0
        });
      });
    }

    // =========================================================
    // SPECIAL EFFECTS: POP BALLOON, BLOW CANDLE, FIREWORKS, CONFETTI
    // =========================================================
    popBalloon(index) {
      const b = this.balloons[index];
      if (!b || b.popped) return;
      b.popped = true;
      b.group.visible = false;
      b.respawnAt = this.elapsed + 11;

      const worldPos = new THREE.Vector3();
      b.group.getWorldPosition(worldPos);
      this.spawnMiniBurst(worldPos, b.color, 42);
      if (this.callbacks.onBalloonPop) this.callbacks.onBalloonPop();
    }

    spawnMiniBurst(origin, colorHex, count = 42) {
      const positions = new Float32Array(count * 3);
      const velocities = [];
      for (let i = 0; i < count; i++) {
        positions[i * 3] = origin.x;
        positions[i * 3 + 1] = origin.y;
        positions[i * 3 + 2] = origin.z;
        const speed = 1.6 + Math.random() * 3.8;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        velocities.push(new THREE.Vector3(
          speed * Math.sin(phi) * Math.cos(theta),
          speed * Math.cos(phi) + 1.2,
          speed * Math.sin(phi) * Math.sin(theta)
        ));
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.34,
        map: this.goldGlowTex,
        color: colorHex,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const pts = new THREE.Points(geo, mat);
      this.scene.add(pts);
      this.fireworkSystems.push({ points: pts, velocities, age: 0, life: 1.45, gravity: 4.5 });
    }

    launchFireworkShow(burstCount = 8) {
      const palette = [0xffd24c, 0x459bff, 0xfff3c4, 0xff6b8b, 0x4df0a6, 0xffa630];
      for (let k = 0; k < burstCount; k++) {
        setTimeout(() => {
          // Burst directly across the starry sky right behind the Stage & Cake so they shine unmissably!
          const cx = (Math.random() - 0.5) * 9.5;
          const cy = 3.6 + Math.random() * 2.8;
          const cz = -2.2 + (Math.random() - 0.5) * 4.5;
          const col = palette[Math.floor(Math.random() * palette.length)];
          this.spawnFireworkBurst(new THREE.Vector3(cx, cy, cz), col, 130);
          if (this.callbacks.onFireworkSound) this.callbacks.onFireworkSound();
        }, k * 300);
      }
    }

    spawnFireworkBurst(origin, colorHex, count = 130) {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const velocities = [];
      const baseCol = new THREE.Color(colorHex);
      const warmWhite = new THREE.Color(0xfff7dc);

      for (let i = 0; i < count; i++) {
        positions[i * 3] = origin.x;
        positions[i * 3 + 1] = origin.y;
        positions[i * 3 + 2] = origin.z;

        const speed = 2.2 + Math.random() * 4.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        velocities.push(new THREE.Vector3(
          speed * Math.sin(phi) * Math.cos(theta),
          speed * Math.cos(phi),
          speed * Math.sin(phi) * Math.sin(theta)
        ));

        const c = i % 3 === 0 ? warmWhite : baseCol;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.55,
        map: this.goldGlowTex,
        vertexColors: true,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const pts = new THREE.Points(geo, mat);
      this.scene.add(pts);
      this.fireworkSystems.push({ points: pts, velocities, age: 0, life: 2.5, gravity: 2.1 });
    }

    spawnConfettiShower(count = 220) {
      const palette = [0xffd24c, 0x2b76e8, 0xfff4d1, 0xff6e89, 0x45d48a];
      const geo = new THREE.PlaneGeometry(0.14, 0.24);
      for (let i = 0; i < count; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: palette[i % palette.length],
          side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(
          (Math.random() - 0.5) * 11,
          5.5 + Math.random() * 5.5,
          1.5 + (Math.random() - 0.5) * 7.5
        );
        mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        this.scene.add(mesh);
        this.confettiPieces.push({
          mesh,
          vy: -(0.9 + Math.random() * 1.4),
          vx: (Math.random() - 0.5) * 0.8,
          vz: (Math.random() - 0.5) * 0.8,
          rx: (Math.random() - 0.5) * 6,
          ry: (Math.random() - 0.5) * 6,
          age: 0,
          life: 6.5 + Math.random() * 2.5
        });
      }
    }

    blowOutCandle() {
      if (!this.candleLit) return false;
      this.candleLit = false;
      this.flameGroup.visible = false;

      const tipWorld = new THREE.Vector3();
      this.flameGroup.getWorldPosition(tipWorld);
      for (let i = 0; i < 16; i++) {
        const puff = new THREE.Sprite(new THREE.SpriteMaterial({
          map: this.blueGlowTex,
          color: 0xdce7ff,
          transparent: true,
          opacity: 0.55,
          depthWrite: false
        }));
        puff.position.copy(tipWorld);
        puff.scale.set(0.20, 0.20, 1);
        this.scene.add(puff);
        this.smokePuffs.push({
          sprite: puff,
          delay: i * 0.07,
          age: 0,
          vx: (Math.random() - 0.5) * 0.22,
          vy: 0.65 + Math.random() * 0.35
        });
      }

      this.launchFireworkShow(9);
      this.spawnConfettiShower(240);
      return true;
    }

    relightCandle() {
      this.candleLit = true;
      this.flameGroup.visible = true;
    }

    // =========================================================
    // TIMELINE & CAMERA CHOREOGRAPHY
    // =========================================================
    openCard(autoPlayMovie) {
      this.isCardOpen = true;
      this.isPlayingMovie = !!autoPlayMovie;
      this.movieTime = 0;
      this.resetOrbit();
      this.spawnConfettiShower(130);
    }

    closeCard() {
      this.isCardOpen = false;
      this.isPlayingMovie = false;
    }

    setPlaying(playing) {
      this.isPlayingMovie = playing;
      if (playing && this.movieTime >= TOTAL_DURATION - 0.3) {
        this.movieTime = 0;
      }
    }

    seekToTime(sec) {
      this.movieTime = Math.max(0, Math.min(TOTAL_DURATION, sec));
      this.resetOrbit();
      this.checkChapterChange();
    }

    jumpToChapter(chapterIdx) {
      const ch = CHAPTERS[chapterIdx];
      if (!ch) return;
      this.movieTime = ch.jumpTime;
      this.resetOrbit();
      this.checkChapterChange(true);
    }

    resetOrbit() {
      this.targetOrbitYaw = 0;
      this.targetOrbitPitch = 0;
      this.targetOrbitZoom = 0;
    }

    checkChapterChange(force = false) {
      let found = 0;
      for (let i = 0; i < CHAPTERS.length; i++) {
        if (this.movieTime >= CHAPTERS[i].start) found = i;
      }
      if (force || found !== this.currentChapter) {
        this.currentChapter = found;
        if (this.callbacks.onChapterChange) {
          this.callbacks.onChapterChange(CHAPTERS[found]);
        }
      }
    }

    sampleCameraTrack(t) {
      let k0 = CAMERA_KEYFRAMES[0];
      let k1 = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
      for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
        if (t >= CAMERA_KEYFRAMES[i].t && t <= CAMERA_KEYFRAMES[i + 1].t) {
          k0 = CAMERA_KEYFRAMES[i];
          k1 = CAMERA_KEYFRAMES[i + 1];
          break;
        }
      }
      const span = Math.max(0.001, k1.t - k0.t);
      const alpha = smoothstep((t - k0.t) / span);

      const pos = new THREE.Vector3(
        THREE.MathUtils.lerp(k0.pos[0], k1.pos[0], alpha),
        THREE.MathUtils.lerp(k0.pos[1], k1.pos[1], alpha),
        THREE.MathUtils.lerp(k0.pos[2], k1.pos[2], alpha)
      );
      const look = new THREE.Vector3(
        THREE.MathUtils.lerp(k0.look[0], k1.look[0], alpha),
        THREE.MathUtils.lerp(k0.look[1], k1.look[1], alpha),
        THREE.MathUtils.lerp(k0.look[2], k1.look[2], alpha)
      );
      return { pos, look };
    }

    // =========================================================
    // POINTER / TOUCH ORBIT & RAYCAST INTERACTION
    // =========================================================
    bindEvents() {
      window.addEventListener('resize', () => {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.camera.aspect = this.width / this.height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.width, this.height);
      });

      const onPointerDown = (e) => {
        if (!this.isCardOpen) return;
        this.isDragging = true;
        this.dragMoved = false;
        const pt = e.touches ? e.touches[0] : e;
        this.pointerDownPos = { x: pt.clientX, y: pt.clientY };
        this.lastPointer = { x: pt.clientX, y: pt.clientY };
      };

      const onPointerMove = (e) => {
        const pt = e.touches ? e.touches[0] : e;
        this.pointerNDC.x = (pt.clientX / this.width) * 2 - 1;
        this.pointerNDC.y = -(pt.clientY / this.height) * 2 + 1;

        if (!this.isDragging || !this.isCardOpen) return;
        const dx = pt.clientX - this.lastPointer.x;
        const dy = pt.clientY - this.lastPointer.y;
        this.lastPointer = { x: pt.clientX, y: pt.clientY };

        if (Math.hypot(pt.clientX - this.pointerDownPos.x, pt.clientY - this.pointerDownPos.y) > 5) {
          this.dragMoved = true;
        }
        this.targetOrbitYaw -= dx * 0.0055;
        this.targetOrbitPitch = Math.max(-0.42, Math.min(0.55, this.targetOrbitPitch + dy * 0.0042));
      };

      const onPointerUp = (e) => {
        if (!this.isCardOpen) return;
        const wasClick = this.isDragging && !this.dragMoved;
        this.isDragging = false;
        if (wasClick) {
          const pt = e.changedTouches ? e.changedTouches[0] : e;
          this.handleCanvasClick(pt.clientX, pt.clientY);
        }
      };

      this.canvas.addEventListener('mousedown', onPointerDown);
      window.addEventListener('mousemove', onPointerMove);
      window.addEventListener('mouseup', onPointerUp);

      this.canvas.addEventListener('touchstart', onPointerDown, { passive: true });
      window.addEventListener('touchmove', onPointerMove, { passive: true });
      window.addEventListener('touchend', onPointerUp);

      this.canvas.addEventListener('wheel', (e) => {
        if (!this.isCardOpen) return;
        this.targetOrbitZoom = Math.max(-3.0, Math.min(4.2, this.targetOrbitZoom + e.deltaY * 0.0035));
      }, { passive: true });
    }

    handleCanvasClick(clientX, clientY) {
      const ndc = new THREE.Vector2(
        (clientX / this.width) * 2 - 1,
        -(clientY / this.height) * 2 + 1
      );
      this.raycaster.setFromCamera(ndc, this.camera);

      const activeBalloonMeshes = this.balloons.filter((b) => !b.popped).map((b) => b.hitMesh);
      const bHits = this.raycaster.intersectObjects(activeBalloonMeshes, false);
      if (bHits.length > 0) {
        this.popBalloon(bHits[0].object.userData.balloonIndex);
        return;
      }

      const cHits = this.raycaster.intersectObjects(this.cakeHitTargets, false);
      if (cHits.length > 0) {
        if (this.callbacks.onCakeClick) this.callbacks.onCakeClick();
        return;
      }

      if (this.videoPortalMesh) {
        const vHits = this.raycaster.intersectObject(this.videoPortalMesh, false);
        if (vHits.length > 0) {
          if (this.callbacks.onVideoPortalClick) this.callbacks.onVideoPortalClick();
          return;
        }
      }

      const frameMeshes = this.interactiveFrames.map((f) => f.hitMesh);
      const fHits = this.raycaster.intersectObjects(frameMeshes, false);
      if (fHits.length > 0) {
        const mem = fHits[0].object.userData.memory;
        if (mem && this.callbacks.onPhotoClick) {
          this.callbacks.onPhotoClick(mem);
        }
      }
    }

    // =========================================================
    // MAIN 60FPS ANIMATION LOOP
    // =========================================================
    animate() {
      requestAnimationFrame(() => this.animate());
      const dt = Math.min(this.clock.getDelta(), 0.05);
      this.elapsed += dt;

      if (this.isCardOpen && this.isPlayingMovie) {
        this.movieTime += dt;
        if (this.movieTime >= TOTAL_DURATION) {
          this.movieTime = TOTAL_DURATION;
          this.isPlayingMovie = false;
          if (this.callbacks.onMovieEnd) this.callbacks.onMovieEnd();
        }
        this.checkChapterChange();
        if (this.callbacks.onTimeUpdate) {
          this.callbacks.onTimeUpdate(this.movieTime, TOTAL_DURATION);
        }
      }

      let desiredPos, desiredLook;
      if (!this.isCardOpen) {
        const ang = this.elapsed * 0.14;
        desiredPos = new THREE.Vector3(Math.sin(ang) * 4.5, 4.3 + Math.sin(this.elapsed * 0.4) * 0.35, 13.8);
        desiredLook = new THREE.Vector3(0, 2.55, 0.0);
      } else {
        const track = this.sampleCameraTrack(this.movieTime);
        desiredLook = track.look;

        this.orbitYaw += (this.targetOrbitYaw - this.orbitYaw) * Math.min(1, dt * 6);
        this.orbitPitch += (this.targetOrbitPitch - this.orbitPitch) * Math.min(1, dt * 6);
        this.orbitZoom += (this.targetOrbitZoom - this.orbitZoom) * Math.min(1, dt * 6);

        const offset = track.pos.clone().sub(desiredLook);
        const spherical = new THREE.Spherical().setFromVector3(offset);
        spherical.theta += this.orbitYaw;
        spherical.phi = Math.max(0.35, Math.min(Math.PI * 0.48, spherical.phi + this.orbitPitch));
        spherical.radius = Math.max(3.2, Math.min(20.0, spherical.radius + this.orbitZoom));
        desiredPos = desiredLook.clone().add(new THREE.Vector3().setFromSpherical(spherical));
      }

      const camLerp = Math.min(1, dt * 3.8);
      this.camCurrentPos.lerp(desiredPos, camLerp);
      this.camCurrentLook.lerp(desiredLook, camLerp);
      this.camera.position.copy(this.camCurrentPos);
      this.camera.lookAt(this.camCurrentLook);

      if (this.crownGroup) {
        this.crownGroup.rotation.y = this.elapsed * 0.65;
        this.crownGroup.position.y = 2.24 + Math.sin(this.elapsed * 2.1) * 0.08;
      }

      this.marqueeBulbs.forEach((b) => {
        const pulse = 0.62 + 0.38 * Math.sin(this.elapsed * 3.0 + b.phase);
        b.glow.material.opacity = 0.35 + pulse * 0.55;
        const s = 0.46 + pulse * 0.22;
        b.glow.scale.set(s, s, 1);
      });

      this.hangingStars.forEach((hs) => {
        hs.pivot.rotation.z = Math.sin(this.elapsed * 1.3 + hs.phase) * 0.09;
        hs.starMesh.rotation.y = this.elapsed * 0.8 + hs.phase;
      });
      this.leaves.forEach((lf) => {
        lf.mesh.rotation.z = lf.baseZ + Math.sin(this.elapsed * 1.1 + lf.phase) * 0.04;
      });

      this.interactiveFrames.forEach((f) => {
        if (!f.isHero) {
          f.group.position.y = f.baseY + Math.sin(this.elapsed * 1.15 + f.phase) * 0.11;
        }
      });

      if (this.videoPortalGroup) {
        this.videoPortalGroup.position.y = 1.85 + Math.sin(this.elapsed * 1.6) * 0.09;
      }

      if (this.cakeTurntable) {
        this.cakeTurntable.rotation.y = Math.sin(this.elapsed * 0.38) * 0.36;
      }
      if (this.candleLit && this.flameGroup) {
        const flick = Math.sin(this.elapsed * 19.0) * 0.07 + Math.cos(this.elapsed * 31.0) * 0.05;
        this.flameGroup.scale.set(1 + flick * 0.5, 1 + flick, 1 + flick * 0.5);
        this.flameGroup.rotation.z = Math.sin(this.elapsed * 11.0) * 0.08;
        this.candleLight.intensity = 2.8 + flick * 4.0;
      }

      this.balloons.forEach((b) => {
        if (b.popped) {
          if (this.elapsed >= b.respawnAt) {
            b.popped = false;
            b.group.visible = true;
            b.group.position.y = 0.2;
          }
          return;
        }
        const targetY = b.basePos.y + Math.sin(this.elapsed * 1.2 + b.phase) * 0.34;
        b.group.position.y += (targetY - b.group.position.y) * Math.min(1, dt * 2.5);
        b.group.position.x = b.basePos.x + Math.cos(this.elapsed * 0.8 + b.phase) * 0.16;
        b.group.rotation.z = Math.sin(this.elapsed * 1.0 + b.phase) * 0.08;
      });

      if (this.fireflies) {
        const pos = this.fireflies.geometry.attributes.position;
        for (let i = 0; i < this.fireflySeeds.length; i++) {
          const s = this.fireflySeeds[i];
          pos.setXYZ(
            i,
            s.bx + Math.sin(this.elapsed * s.sx + s.phase) * 0.9,
            s.by + Math.cos(this.elapsed * s.sy + s.phase) * 0.55,
            s.bz + Math.cos(this.elapsed * s.sx * 0.8 + s.phase) * 0.9
          );
        }
        pos.needsUpdate = true;
      }

      for (let i = this.fireworkSystems.length - 1; i >= 0; i--) {
        const fw = this.fireworkSystems[i];
        fw.age += dt;
        if (fw.age >= fw.life) {
          this.scene.remove(fw.points);
          fw.points.geometry.dispose();
          fw.points.material.dispose();
          this.fireworkSystems.splice(i, 1);
          continue;
        }
        const pos = fw.points.geometry.attributes.position;
        const drag = Math.pow(0.965, dt * 60);
        for (let j = 0; j < fw.velocities.length; j++) {
          const v = fw.velocities[j];
          v.multiplyScalar(drag);
          v.y -= fw.gravity * dt;
          pos.setXYZ(
            j,
            pos.getX(j) + v.x * dt,
            pos.getY(j) + v.y * dt,
            pos.getZ(j) + v.z * dt
          );
        }
        pos.needsUpdate = true;
        fw.points.material.opacity = Math.max(0, 1 - Math.pow(fw.age / fw.life, 1.4));
      }

      for (let i = this.confettiPieces.length - 1; i >= 0; i--) {
        const cf = this.confettiPieces[i];
        cf.age += dt;
        if (cf.age >= cf.life || cf.mesh.position.y < 0.05) {
          this.scene.remove(cf.mesh);
          cf.mesh.material.dispose();
          this.confettiPieces.splice(i, 1);
          continue;
        }
        cf.mesh.position.x += (cf.vx + Math.sin(this.elapsed * 3 + i) * 0.35) * dt;
        cf.mesh.position.y += cf.vy * dt;
        cf.mesh.position.z += cf.vz * dt;
        cf.mesh.rotation.x += cf.rx * dt;
        cf.mesh.rotation.y += cf.ry * dt;
      }

      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const sp = this.smokePuffs[i];
        sp.age += dt;
        if (sp.age < sp.delay) {
          sp.sprite.visible = false;
          continue;
        }
        sp.sprite.visible = true;
        const localAge = sp.age - sp.delay;
        if (localAge > 2.2) {
          this.scene.remove(sp.sprite);
          sp.sprite.material.dispose();
          this.smokePuffs.splice(i, 1);
          continue;
        }
        sp.sprite.position.x += (sp.vx + Math.sin(localAge * 4) * 0.14) * dt;
        sp.sprite.position.y += sp.vy * dt;
        const sc = 0.20 + localAge * 0.35;
        sp.sprite.scale.set(sc, sc, 1);
        sp.sprite.material.opacity = Math.max(0, 0.5 * (1 - localAge / 2.2));
      }

      if (this.starField) {
        this.starField.rotation.y = this.elapsed * 0.012;
      }

      this.renderer.render(this.scene, this.camera);
    }
  }

  window.BirthdayWorld3D = BirthdayWorld3D;
  window.BIRTHDAY_CHAPTERS = CHAPTERS;
  window.BIRTHDAY_TOTAL_DURATION = TOTAL_DURATION;
})();
