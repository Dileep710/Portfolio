import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sounds } from './AudioEffects';
import { MousePointer, SkipForward } from 'lucide-react';

export default function DeviceOpeningScene({ onTransitionComplete }) {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);

  const animState = useRef({
    clicked: false,
    startTime: 0,
    hoverAmount: 0,
    camZ: 5.5,
    completed: false
  });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. SCENE & CAMERA
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04060d, 0.04);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    // OPTIMIZED DEFAULT ZOOM LEVEL MATCHING IMAGE 2 FRAMING
    const initialCamZ = width / height < 1 ? 6.2 : (width / height < 1.6 ? 5.6 : 5.0);
    camera.position.set(0, 0, initialCamZ);
    animState.current.camZ = initialCamZ;
    scene.add(camera);

    // 2. ULTRA HD WebGL RENDERER (Full Native Pixel Ratio for Retina/4K Crispness)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio || 2);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // 3. LIGHTING SYSTEM (Polished front view studio lighting)
    const ambientLight = new THREE.AmbientLight(0x22304a, 2.0);
    scene.add(ambientLight);

    // Main Front Directional Light
    const mainLight = new THREE.DirectionalLight(0xffffff, 3.8);
    mainLight.position.set(2, 5, 5);
    scene.add(mainLight);

    // Blue Specular Highlight Light
    const blueHighlightLight = new THREE.DirectionalLight(0x38bdf8, 3.0);
    blueHighlightLight.position.set(-5, 3, 4);
    scene.add(blueHighlightLight);

    // Cyan Specular Rim Light
    const rimLight = new THREE.PointLight(0x00f0ff, 4.0, 12);
    rimLight.position.set(0, -4, 3);
    scene.add(rimLight);

    // 4. REALISTIC METALLIC BLUE SMARTPHONE MODEL (Straight-on Front View + Perfect Rounded Bezel)
    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    const phoneWidth = 1.76;
    const phoneHeight = 3.56;
    const phoneDepth = 0.16;
    const cornerRadius = 0.28;

    // Outer Chassis Shape - Rounded Corners
    const bodyShape = new THREE.Shape();
    const bx = -phoneWidth / 2;
    const by = -phoneHeight / 2;
    const bw = phoneWidth;
    const bh = phoneHeight;

    bodyShape.moveTo(bx + cornerRadius, by);
    bodyShape.lineTo(bx + bw - cornerRadius, by);
    bodyShape.quadraticCurveTo(bx + bw, by, bx + bw, by + cornerRadius);
    bodyShape.lineTo(bx + bw, by + bh - cornerRadius);
    bodyShape.quadraticCurveTo(bx + bw, by + bh, bx + bw - cornerRadius, by + bh);
    bodyShape.lineTo(bx + cornerRadius, by + bh);
    bodyShape.quadraticCurveTo(bx, by + bh, bx, by + bh - cornerRadius);
    bodyShape.lineTo(bx, by + cornerRadius);
    bodyShape.quadraticCurveTo(bx, by, bx + cornerRadius, by);

    const extrudeSettings = {
      depth: phoneDepth,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02
    };

    const bodyGeometry = new THREE.ExtrudeGeometry(bodyShape, extrudeSettings);
    bodyGeometry.center();

    // Metallic Titanium Blue Material
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8, // Metallic Blue
      metalness: 0.90,
      roughness: 0.18,
      envMapIntensity: 2.8
    });

    const phoneBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
    phoneGroup.add(phoneBody);

    // FRONT SCREEN MESH WITH PERFECT MATCHING ROUNDED CORNERS (ShapeGeometry - ZERO CORNER OVERLAP!)
    const bezelWidth = 0.04;
    const sw = phoneWidth - bezelWidth * 2;
    const sh = phoneHeight - bezelWidth * 2;
    const sr = cornerRadius - bezelWidth;

    const screenShape = new THREE.Shape();
    const sx = -sw / 2;
    const sy = -sh / 2;

    screenShape.moveTo(sx + sr, sy);
    screenShape.lineTo(sx + sw - sr, sy);
    screenShape.quadraticCurveTo(sx + sw, sy, sx + sw, sy + sr);
    screenShape.lineTo(sx + sw, sy + sh - sr);
    screenShape.quadraticCurveTo(sx + sw, sy + sh, sx + sw - sr, sy + sh);
    screenShape.lineTo(sx + sr, sy + sh);
    screenShape.quadraticCurveTo(sx, sy + sh, sx, sy + sh - sr);
    screenShape.lineTo(sx, sy + sr);
    screenShape.quadraticCurveTo(sx, sy, sx + sr, sy);

    const screenGeo = new THREE.ShapeGeometry(screenShape);

    // FIX UV MAPPING: Map ShapeGeometry position bounding box explicitly to [0,1] UV space
    const posAttr = screenGeo.attributes.position;
    const uvs = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      uvs[i * 2] = (x - sx) / sw;
      uvs[i * 2 + 1] = (y - sy) / sh;
    }
    screenGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    // ULTRA HD 4K CANVAS (2048 x 4096 SUPER-SAMPLING FOR RAZOR-SHARP TEXT & ZERO PIXELATION)
    const canvasScreen = document.createElement('canvas');
    canvasScreen.width = 2048;
    canvasScreen.height = 4096;
    const ctx = canvasScreen.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const screenTexture = new THREE.CanvasTexture(canvasScreen);
    screenTexture.minFilter = THREE.LinearMipmapLinearFilter;
    screenTexture.magFilter = THREE.LinearFilter;
    screenTexture.generateMipmaps = true;
    screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 16;

    const screenMaterial = new THREE.MeshBasicMaterial({
      map: screenTexture,
      transparent: false,
      depthTest: true
    });

    const phoneScreen = new THREE.Mesh(screenGeo, screenMaterial);
    phoneScreen.position.z = phoneDepth / 2 + 0.022; // Sits perfectly inside metallic bezel!
    phoneScreen.renderOrder = 10;
    phoneGroup.add(phoneScreen);

    // CENTERED HOLE-PUNCH CAMERA LENS (Top Center of Display)
    const punchLensGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.03, 24);
    const punchLensMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const punchCamera = new THREE.Mesh(punchLensGeo, punchLensMat);
    punchCamera.rotation.x = Math.PI / 2;
    punchCamera.position.set(0, sh / 2 - 0.14, phoneDepth / 2 + 0.025);
    punchCamera.renderOrder = 12;
    phoneGroup.add(punchCamera);

    // Rear Camera Bump Module (Blue Metallic Triple Lens Setup)
    const bumpShape = new THREE.Shape();
    const bumpR = 0.12;
    const camBumpW = 0.65;
    const camBumpH = 0.65;
    const bmx = -camBumpW / 2;
    const bmy = -camBumpH / 2;

    bumpShape.moveTo(bmx + bumpR, bmy);
    bumpShape.lineTo(bmx + camBumpW - bumpR, bmy);
    bumpShape.quadraticCurveTo(bmx + camBumpW, bmy, bmx + camBumpW, bmy + bumpR);
    bumpShape.lineTo(bmx + camBumpW, bmy + camBumpH - bumpR);
    bumpShape.quadraticCurveTo(bmx + camBumpW, bmy + camBumpH, bmx + camBumpW - bumpR, bmy + camBumpH);
    bumpShape.lineTo(bmx + bumpR, bmy + camBumpH);
    bumpShape.quadraticCurveTo(bmx, bmy + camBumpH, bmx, bmy + camBumpH - bumpR);
    bumpShape.lineTo(bmx, bmy + bumpR);
    bumpShape.quadraticCurveTo(bmx, bmy, bmx + bumpR, bmy);

    const bumpGeo = new THREE.ExtrudeGeometry(bumpShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.015,
      bevelThickness: 0.015
    });
    bumpGeo.center();

    const bumpMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      metalness: 0.92,
      roughness: 0.15
    });
    const camBump = new THREE.Mesh(bumpGeo, bumpMat);
    camBump.position.set(-0.35, 1.05, -phoneDepth / 2 - 0.02);
    phoneGroup.add(camBump);

    // Triple Camera Lenses
    const lensCoords = [
      { x: -0.45, y: 1.2 },
      { x: -0.45, y: 0.9 },
      { x: -0.22, y: 1.05 }
    ];

    lensCoords.forEach(pos => {
      const lensRingGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 24);
      const lensRingMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.95, roughness: 0.1 });
      const ring = new THREE.Mesh(lensRingGeo, lensRingMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(pos.x, pos.y, -phoneDepth / 2 - 0.05);
      phoneGroup.add(ring);
    });

    // Background Particle Starfield (Pushed strictly BEHIND phone z = -2.5 to -8.5)
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 14;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      particlePositions[i * 3 + 2] = -2.5 - Math.random() * 6.0; // Strictly BEHIND the 3D phone!
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.035,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 5. PHONE DISPLAY CANVAS DRAWING (EXACT MATCH TO RIGHT-SIDE REFERENCE IMAGE - ULTRA HD 4K)
    const renderScreenCanvas = (time) => {
      ctx.clearRect(0, 0, 2048, 4096);
      ctx.save();
      ctx.scale(2, 2); // 2x Super-Sampling: All 1024x2048 canvas coordinates render at 4K crispness!

      // RESET GLOBAL SHADOW STATE TO PREVENT FRAME-TO-FRAME SHADOW BLEEDING
      ctx.shadowBlur = 0;
      ctx.shadowColor = 'transparent';

      // REAL TIME CLOCK & DATE
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const realTimeStr = `${hours}:${minutes}`;

      const dateOptions = { weekday: 'long', month: 'long', day: 'numeric' };
      const realDateStr = now.toLocaleDateString('en-US', dateOptions);

      // Helper function for 100% cross-browser isolated rounded rectangle path
      const drawRoundRect = (x, y, w, h, r) => {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
      };

      // 1. PITCH BLACK & DARK EMERALD GREEN AURA BACKGROUND (MATCHING RIGHT IMAGE EXCLUSIVELY)
      ctx.fillStyle = '#020508';
      ctx.fillRect(0, 0, 1024, 2048);

      // Dark Emerald Glow in Center (Behind Clock & Card)
      const pulse = Math.sin(time * 2.0) * 0.10 + 0.90;
      const glowGrad = ctx.createRadialGradient(512, 950, 50, 512, 950, 650);
      glowGrad.addColorStop(0, `rgba(13, 148, 136, ${0.32 * pulse})`);
      glowGrad.addColorStop(0.5, `rgba(6, 78, 71, ${0.16 * pulse})`);
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, 1024, 2048);

      // 2. SAMSUNG ONE UI TOP STATUS BAR
      ctx.save();
      // Time on Top Left (REAL TIME)
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 36px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(realTimeStr, 80, 115);

      // Right Status Indicators (5G, WiFi, Battery Pill)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.font = '700 28px sans-serif';
      ctx.fillText('5G', 720, 112);

      // WiFi Icon representation
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(810, 105, 12, Math.PI * 1.25, Math.PI * 1.75);
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Battery Pill (98%) - Cement Gray 25% + Black 75% (#1e2228)
      ctx.fillStyle = '#121417';
      drawRoundRect(865, 85, 100, 40, 20);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner 98% Battery Level Pill - Cement Gray 25% + Black 75%
      ctx.fillStyle = '#282c34';
      drawRoundRect(870, 90, 70, 30, 15);
      ctx.fill();

      // Crisp White Battery Text
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 22px sans-serif';
      ctx.fillText('98%', 888, 113);
      ctx.restore();

      ctx.save();
      ctx.textAlign = 'center';

      // 3. GIANT SAMSUNG ONE UI CLOCK WIDGET (REAL TIME)
      ctx.fillStyle = '#ffffff';
      ctx.font = '300 170px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(realTimeStr, 512, 430);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = '500 38px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(realDateStr, 512, 510);

      // 4. ELEGANT SAMSUNG GLASSMORPHIC PROFILE CARD WIDGET
      const cardY = 640;
      const cardW = 860;
      const cardH = 460;
      const cardX = 512 - cardW / 2;

      // Card Background (Dark Translucent Glass Container)
      ctx.fillStyle = 'rgba(4, 18, 20, 0.75)';
      drawRoundRect(cardX, cardY, cardW, cardH, 44);
      ctx.fill();
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.35)';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Header Tag
      ctx.fillStyle = '#2dd4bf';
      ctx.font = '700 24px "Courier New", monospace';
      ctx.fillText('SAMSUNG GALAXY ONE UI 6.1', 512, cardY + 70);

      // User Name (DILEEP - CLEAN TYPEWRITER EFFECT WITHOUT CURSOR LINE)
      const fullName = "DILEEP";
      const cycleDuration = 4.2; // 4.2 seconds total cycle (typing + 2.5s hold)
      const cycleTime = time % cycleDuration;
      const charDelay = 0.20; // 0.2s per letter
      const visibleChars = Math.min(Math.floor(cycleTime / charDelay), fullName.length);
      const typedName = fullName.substring(0, visibleChars);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 68px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(typedName, 512, cardY + 160);

      // Subtitle
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = '600 32px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText('Software Developer', 512, cardY + 215);

      // Divider Line inside Card
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 2;
      ctx.moveTo(cardX + 50, cardY + 250);
      ctx.lineTo(cardX + cardW - 50, cardY + 250);
      ctx.stroke();

      // 1. TOP INNER PILL BOX INSIDE CARD (PURE SOLID JET BLACK #000000 FILL + WHITE BORDER #ffffff)
      const pillW = 480;
      const pillH = 75;
      const pillX = 512 - pillW / 2;
      const pillY = cardY + 300;

      ctx.fillStyle = '#000000';
      ctx.shadowBlur = 0;
      drawRoundRect(pillX, pillY, pillW, pillH, 38);
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Text inside Inner Pill Box (PURE WHITE TEXT)
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 26px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText('● SYSTEM READY & ACTIVE', 512, pillY + 46);

      // 2. BOTTOM UNLOCK BUTTON PILL (PURE SOLID JET BLACK #000000 FILL + WHITE BORDER #ffffff)
      const btnY = 1380;
      const btnW = 820;
      const btnH = 160;
      const btnX = 512 - btnW / 2;

      // Pure Black Fill
      ctx.fillStyle = '#000000';
      ctx.shadowBlur = 0;
      drawRoundRect(btnX, btnY, btnW, btnH, 80);
      ctx.fill();

      // Pure White Border Stroke
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.shadowBlur = 0;
      ctx.shadowColor = 'transparent';
      ctx.stroke();

      // Button Text with Lock Icon (CRISP PURE WHITE TEXT)
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 42px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      const btnLabel = animState.current.clicked ? 'OPENING PORTFOLIO...' : 'TAP TO VIEW PORTFOLIO';
      ctx.fillText(btnLabel, 512, btnY + 98);

      // Swipe / Tap Hint Text
      ctx.fillStyle = 'rgba(255, 255, 255, 0.70)';
      ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText('Tap screen or button to enter workspace', 512, 1610);

      // 6. SAMSUNG GESTURE HOME BAR AT BOTTOM
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      drawRoundRect(362, 1970, 300, 12, 6);
      ctx.fill();

      ctx.restore(); // restore top status bar
      ctx.restore(); // restore 2x scaled canvas transform

      screenTexture.needsUpdate = true;
    };

    // 6. RAYCASTING FOR INTERACTION
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const getIntersect = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      return raycaster.intersectObjects(phoneGroup.children, true);
    };

    const handlePointerMove = (e) => {
      if (animState.current.clicked) return;
      const intersects = getIntersect(e);
      if (intersects.length > 0) {
        setIsHovered(true);
        container.style.cursor = 'pointer';
        animState.current.hoverAmount = 1;
      } else {
        setIsHovered(false);
        container.style.cursor = 'default';
        animState.current.hoverAmount = 0;
      }
    };

    const triggerClickTransition = () => {
      if (animState.current.clicked) return;
      animState.current.clicked = true;
      animState.current.startTime = performance.now();
      setIsClicked(true);

      sounds.playDeviceActivate();
      setTimeout(() => sounds.playCameraSwoosh(), 700);
    };

    const handlePointerDown = (e) => {
      const intersects = getIntersect(e);
      if (intersects.length > 0 || animState.current.hoverAmount > 0) {
        triggerClickTransition();
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);

    // 7. ANIMATION LOOP (Straight-on Front View + Gentle Vertical Float)
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      renderScreenCanvas(elapsedTime);

      particleSystem.rotation.y = elapsedTime * 0.015;

      if (!animState.current.clicked) {
        // STRAIGHT-ON FRONT VIEW WITH GENTLE VERTICAL FLOAT ("second image la irukura madhiri front view venum")
        const floatY = Math.sin(elapsedTime * 1.5) * 0.08;
        phoneGroup.position.y = floatY;
        phoneGroup.position.x = 0;

        // Perfectly straight front view facing camera (Zero side tilt!)
        const hoverBonusX = (mouse.y * 0.04) * animState.current.hoverAmount;
        const hoverBonusY = (mouse.x * 0.06) * animState.current.hoverAmount;

        phoneGroup.rotation.x = THREE.MathUtils.lerp(phoneGroup.rotation.x, hoverBonusX, 0.08);
        phoneGroup.rotation.y = THREE.MathUtils.lerp(phoneGroup.rotation.y, hoverBonusY, 0.08);
        phoneGroup.rotation.z = 0;

      } else {
        // CLICKED CINEMATIC TRANSITION SEQUENCE (~ 2.8s)
        const t = (performance.now() - animState.current.startTime) / 1000;
        const totalDuration = 2.8;

        const progressRatio = Math.min(t / totalDuration, 1.0);
        setProgressPercent(Math.floor(progressRatio * 100));

        const arcProgress = Math.min(t / 1.2, 1.0);
        const arcX = Math.sin(arcProgress * Math.PI * 1.2) * 0.6;

        const rotStart = 0.5;
        const rotEnd = 1.8;
        let rotProgress = 0;
        if (t > rotStart) {
          rotProgress = Math.min((t - rotStart) / (rotEnd - rotStart), 1.0);
        }
        const easeRot = rotProgress < 0.5
          ? 4 * rotProgress * rotProgress * rotProgress
          : 1 - Math.pow(-2 * rotProgress + 2, 3) / 2;

        const targetRotZ = easeRot * (Math.PI / 2);
        const targetRotY = Math.sin(easeRot * Math.PI) * 0.40;
        const targetRotX = Math.sin(easeRot * Math.PI) * 0.20;

        phoneGroup.position.x = arcX;
        phoneGroup.rotation.z = THREE.MathUtils.lerp(phoneGroup.rotation.z, targetRotZ, 0.12);
        phoneGroup.rotation.y = THREE.MathUtils.lerp(phoneGroup.rotation.y, targetRotY, 0.12);
        phoneGroup.rotation.x = THREE.MathUtils.lerp(phoneGroup.rotation.x, targetRotX, 0.12);

        const zoomStart = 1.0;
        const zoomEnd = 2.7;
        if (t > zoomStart) {
          const zoomProgress = Math.min((t - zoomStart) / (zoomEnd - zoomStart), 1.0);
          const easeZoom = Math.pow(zoomProgress, 2.8);

          camera.position.z = THREE.MathUtils.lerp(5.5, 0.42, easeZoom);
          camera.position.x = THREE.MathUtils.lerp(camera.position.x, phoneGroup.position.x, 0.1);
          camera.position.y = THREE.MathUtils.lerp(camera.position.y, phoneGroup.position.y, 0.1);
        }

        if (t >= 2.7 && !animState.current.completed) {
          animState.current.completed = true;
          if (onTransitionComplete) {
            onTransitionComplete();
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(window.devicePixelRatio || 2);

      const newCamZ = w / h < 1 ? 6.2 : (w / h < 1.6 ? 5.6 : 5.0);
      animState.current.camZ = newCamZ;
      if (!animState.current.clicked) {
        camera.position.z = newCamZ;
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-[#04060d] overflow-hidden select-none font-sans">
      
      {/* Deep Dark Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#0f182c] via-[#060914] to-[#020307] pointer-events-none" />

      {/* 3D WebGL Canvas */}
      <div ref={containerRef} className="absolute inset-0 z-10 w-full h-full" />

      {/* CLEAN MINIMAL OVERLAY */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 md:p-10 text-white/80">
        
        {/* Top Header */}
        <div className="flex justify-between items-start font-mono text-xs">
          <div className="flex items-center gap-2.5 bg-black/50 border border-blue-500/30 px-4 py-2 rounded-full backdrop-blur-md">
            <span className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-pulse shadow-[0_0_8px_#60a5fa]" />
            <span className="text-white font-bold tracking-wider">DILEEP PRASANTH // PORTFOLIO</span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-blue-300/80 bg-black/50 border border-blue-500/30 px-4 py-2 rounded-full backdrop-blur-md">
            <span>INTERACTIVE PORTFOLIO ENGINE</span>
          </div>
        </div>

        {/* Bottom Bar & Quick Action */}
        <div className="flex justify-between items-center z-30 pointer-events-auto">
          <div className="text-left bg-black/50 border border-blue-500/30 px-4 py-2.5 rounded-xl backdrop-blur-md">
            <p className="font-mono text-xs text-blue-400 font-bold flex items-center gap-2">
              <MousePointer className="w-4 h-4 text-blue-400 animate-bounce" />
              {isClicked ? "LAUNCHING EXPERIENCE..." : "DIGITAL PORTFOLIO EXPERIENCE"}
            </p>
            <p className="text-xs text-white/50 mt-0.5">
              Tap the phone screen or button to view portfolio
            </p>
          </div>
        </div>

      </div>

      {/* Screen Takeover Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 z-40 transition-opacity duration-700 pointer-events-none ${
          isClicked && progressPercent > 82 ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
