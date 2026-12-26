import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Authentic stepped IHS lower flange with subtle side retention ears */
function createIhsFlangeShape(w, h, r) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const tabW = 0.24;
  const tabOut = 0.14;

  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  // Right retention wing
  s.lineTo(hw, -tabW);
  s.lineTo(hw + tabOut, -tabW + 0.05);
  s.lineTo(hw + tabOut, tabW - 0.05);
  s.lineTo(hw, tabW);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  // Left retention wing
  s.lineTo(-hw, tabW);
  s.lineTo(-hw - tabOut, tabW - 0.05);
  s.lineTo(-hw - tabOut, -tabW + 0.05);
  s.lineTo(-hw, -tabW);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function createExtrudedGeometry(shape, depth, bevel = 0.028) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 12,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

/** High-res photorealistic brushed nickel-plated copper IHS lid with real bump + roughness */
function makeNickelIhsTextures() {
  const size = 2048;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext("2d");

  // Realistic subtle warm-cool nickel metallic tone
  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, "#E7ECF2");
  baseGrad.addColorStop(0.32, "#D2D9E2");
  baseGrad.addColorStop(0.55, "#C5CDD7");
  baseGrad.addColorStop(0.82, "#D7DEE7");
  baseGrad.addColorStop(1, "#ECEFF3");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  rctx.fillStyle = "#484848"; // crisp metallic roughness ~0.28
  rctx.fillRect(0, 0, size, size);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, size, size);

  // Fine anisotropic CNC brushed grain + micro-variation
  for (let y = 0; y < size; y += 2) {
    const streak = Math.random();
    const alpha = 0.015 + streak * 0.05;
    ctx.fillStyle =
      streak > 0.5
        ? `rgba(255,255,255,${alpha})`
        : `rgba(55,65,81,${alpha * 0.72})`;
    ctx.fillRect(0, y, size, 1.5);

    const rv = Math.floor(58 + streak * 36);
    rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rctx.fillRect(0, y, size, 1.5);

    const bv = Math.floor(118 + streak * 22);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, y, size, 1.5);
  }

  // Subtle radial machining sheen inside the bevel
  const radial = ctx.createRadialGradient(size * 0.36, size * 0.3, 80, size * 0.5, size * 0.5, size * 0.72);
  radial.addColorStop(0, "rgba(255,255,255,0.22)");
  radial.addColorStop(0.6, "rgba(255,255,255,0)");
  radial.addColorStop(1, "rgba(30,41,59,0.14)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, size, size);

  // Crisp subtle recessed perimeter border line
  ctx.strokeStyle = "rgba(100,116,139,0.24)";
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 72, size - 144, size - 144);

  // Authentic laser-etched matte slate NAEMCON branding (recessed into bump + matte rough)
  const drawMark = (targetCtx, mainFill, subFill) => {
    targetCtx.textAlign = "center";
    targetCtx.textBaseline = "middle";
    targetCtx.fillStyle = mainFill;
    targetCtx.font = "600 184px Inter, 'Helvetica Neue', Arial, sans-serif";
    targetCtx.fillText("NAEMCON", size / 2, size / 2 - 44);

    targetCtx.fillStyle = subFill;
    targetCtx.font = "500 56px 'IBM Plex Mono', Consolas, monospace";
    targetCtx.fillText("SEMICONDUCTORS", size / 2, size / 2 + 102);

    // Subtle corner alignment micro-tick
    targetCtx.fillStyle = subFill;
    targetCtx.beginPath();
    targetCtx.moveTo(118, 118);
    targetCtx.lineTo(176, 118);
    targetCtx.lineTo(118, 176);
    targetCtx.closePath();
    targetCtx.fill();
  };

  drawMark(ctx, "rgba(42, 54, 70, 0.88)", "rgba(66, 80, 98, 0.76)");
  drawMark(rctx, "#CBCBCB", "#B8B8B8"); // matte laser-etched finish
  drawMark(bctx, "#4A4A4A", "#585858"); // recessed micro-depth

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const roughMap = new THREE.CanvasTexture(roughCanvas);
  roughMap.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 8;

  return { colorMap, roughMap, bumpMap };
}

/** Realistic dark teal-green ABF fiberglass PCB substrate with copper traces & gold pads */
function makePcbTextures() {
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "#154355");
  grad.addColorStop(0.5, "#0D2F3E");
  grad.addColorStop(1, "#081F2A");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine fiberglass diagonal weave
  ctx.strokeStyle = "rgba(180,220,240,0.04)";
  ctx.lineWidth = 1;
  for (let i = 0; i < size; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  // Dense copper fan-out differential routing lines
  ctx.strokeStyle = "rgba(86, 152, 178, 0.36)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 28; i++) {
    const p = 110 + i * 29;
    ctx.beginPath();
    ctx.moveTo(p, 24);
    ctx.lineTo(p, 145);
    ctx.lineTo(512 + (p - 512) * 0.56, 265);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(p, size - 24);
    ctx.lineTo(p, size - 145);
    ctx.lineTo(512 + (p - 512) * 0.56, size - 265);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(24, p);
    ctx.lineTo(145, p);
    ctx.lineTo(265, 512 + (p - 512) * 0.56);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(size - 24, p);
    ctx.lineTo(size - 145, p);
    ctx.lineTo(size - 265, 512 + (p - 512) * 0.56);
    ctx.stroke();
  }

  // Gold edge contact pad double-rows
  ctx.fillStyle = "#D6B668";
  for (let row = 0; row < 2; row++) {
    const off = 28 + row * 19;
    for (let i = 0; i < 12; i++) {
      const t = 148 + i * 21;
      ctx.fillRect(t, off, 11, 9);
      ctx.fillRect(size - t - 11, size - off - 9, 11, 9);
      ctx.fillRect(off, size - t - 11, 9, 11);
      ctx.fillRect(size - off - 9, t, 9, 11);
    }
  }

  // Dark matte underfill cavity directly around the silicon die
  ctx.fillStyle = "#06151E";
  ctx.fillRect(216, 216, size - 432, size - 432);
  ctx.strokeStyle = "rgba(214, 182, 104, 0.5)";
  ctx.lineWidth = 3;
  ctx.strokeRect(216, 216, size - 432, size - 432);

  // Pin-1 gold corner marker triangle
  ctx.fillStyle = "#E5C97E";
  ctx.beginPath();
  ctx.arc(54, 54, 14, 0, Math.PI * 2);
  ctx.fill();

  const colorMap = new THREE.CanvasTexture(c);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  // Layered copper/FR4 fiberglass side strata texture for PCB thickness walls
  const edgeC = document.createElement("canvas");
  edgeC.width = 256;
  edgeC.height = 64;
  const ectx = edgeC.getContext("2d");
  ectx.fillStyle = "#163542";
  ectx.fillRect(0, 0, 256, 64);
  const strata = [8, 18, 28, 38, 48, 56];
  strata.forEach((sy, idx) => {
    ectx.fillStyle = idx % 2 === 0 ? "#9C844A" : "#0D242E";
    ectx.fillRect(0, sy, 256, idx % 2 === 0 ? 3 : 4);
  });
  // Gold edge castellations/vias
  ectx.fillStyle = "#C7A65B";
  for (let x = 8; x < 256; x += 12) {
    ectx.fillRect(x, 6, 4, 52);
  }
  const edgeMap = new THREE.CanvasTexture(edgeC);
  edgeMap.colorSpace = THREE.SRGBColorSpace;
  edgeMap.wrapS = THREE.RepeatWrapping;
  edgeMap.repeat.set(2, 1);

  return { colorMap, edgeMap };
}

/** Soft realistic studio contact shadow texture */
function makeSoftShadowTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 20, size / 2, size / 2, size * 0.48);
  g.addColorStop(0, "rgba(11, 25, 41, 0.34)");
  g.addColorStop(0.45, "rgba(11, 25, 41, 0.16)");
  g.addColorStop(0.75, "rgba(11, 25, 41, 0.05)");
  g.addColorStop(1, "rgba(11, 25, 41, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

/** Fine copper-gold RDL interposer texture */
function makeRdlTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#172738";
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "rgba(214, 182, 104, 0.72)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 24; i++) {
    const p = 16 + i * 21;
    ctx.beginPath();
    ctx.moveTo(p, 10);
    ctx.lineTo(p, size - 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, p);
    ctx.lineTo(size - 10, p);
    ctx.stroke();
  }
  ctx.fillStyle = "#0E1A26";
  ctx.fillRect(96, 96, size - 192, size - 192);
  ctx.strokeStyle = "#C5A35C";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(96, 96, size - 192, size - 192);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function Processor3D({ progressRef, pointerRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.035);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 1.25;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 45);
    camera.position.set(0, 2.95, 7.1);
    camera.lookAt(0, 0.85, 0);

    // High-contrast studio lighting for realistic metal & silicon reflections
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc8d3e0, 0.65));

    const key = new THREE.DirectionalLight(0xfffcf5, 2.6);
    key.position.set(-4.8, 8.5, 4.6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 22;
    const d = 4.6;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0004;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xd9e8ff, 1.35);
    rim.position.set(5.4, 4.2, -4.4);
    scene.add(rim);

    const bounce = new THREE.DirectionalLight(0xf1f5f9, 0.55);
    bounce.position.set(0, -3, 5);
    scene.add(bounce);

    // Load real macro semiconductor photographs for authentic silicon die & BGA underside
    const loader = new THREE.TextureLoader();
    const realDieTex = loader.load("/images/hero-die.jpg");
    realDieTex.colorSpace = THREE.SRGBColorSpace;
    realDieTex.anisotropy = 8;

    const realBgaTex = loader.load("/images/package-bga.jpg");
    realBgaTex.colorSpace = THREE.SRGBColorSpace;
    realBgaTex.anisotropy = 4;

    // Soft studio contact shadow plane directly beneath the processor
    const shadowTex = makeSoftShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 7.2),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.78;
    scene.add(shadowPlane);

    const root = new THREE.Group();
    root.rotation.y = Math.PI / 4;
    scene.add(root);

    // Procedural PBR textures
    const { colorMap: lidColor, roughMap: lidRough, bumpMap: lidBump } =
      makeNickelIhsTextures();
    const { colorMap: pcbColor, edgeMap: pcbEdge } = makePcbTextures();
    const rdlTex = makeRdlTexture();

    // Physically plausible materials
    const nickelMat = new THREE.MeshStandardMaterial({
      color: 0xd0d7e1,
      metalness: 0.94,
      roughness: 0.24,
    });
    const lidFaceMat = new THREE.MeshStandardMaterial({
      map: lidColor,
      roughnessMap: lidRough,
      bumpMap: lidBump,
      bumpScale: 0.008,
      metalness: 0.9,
      roughness: 0.94,
    });
    const epoxyMat = new THREE.MeshStandardMaterial({
      color: 0x16191e,
      metalness: 0.05,
      roughness: 0.85,
    });
    const pcbSideMat = new THREE.MeshStandardMaterial({
      map: pcbEdge,
      metalness: 0.55,
      roughness: 0.45,
    });
    const pcbTopMat = new THREE.MeshStandardMaterial({
      map: pcbColor,
      metalness: 0.35,
      roughness: 0.38,
    });
    const bgaBottomMat = new THREE.MeshStandardMaterial({
      map: realBgaTex,
      metalness: 0.72,
      roughness: 0.3,
    });
    const realDieMat = new THREE.MeshStandardMaterial({
      map: realDieTex,
      metalness: 0.88,
      roughness: 0.14,
    });
    const siliconEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.95,
      roughness: 0.18,
    });
    const rdlMat = new THREE.MeshStandardMaterial({
      map: rdlTex,
      metalness: 0.82,
      roughness: 0.28,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xdab458,
      metalness: 0.96,
      roughness: 0.2,
    });
    const mlccBodyMat = new THREE.MeshStandardMaterial({
      color: 0x8b6742,
      metalness: 0.08,
      roughness: 0.52,
    });
    const tinCapMat = new THREE.MeshStandardMaterial({
      color: 0xdbe2ea,
      metalness: 0.92,
      roughness: 0.22,
    });

    // 1. Gold BGA Solder Ball Grid (14 x 14 = 196 real metallic spheres)
    const bgaGroup = new THREE.Group();
    const ballGeo = new THREE.SphereGeometry(0.056, 12, 10);
    const gridN = 14;
    const bgaInst = new THREE.InstancedMesh(ballGeo, goldMat, gridN * gridN);
    const dummy = new THREE.Object3D();
    let bi = 0;
    for (let r = 0; r < gridN; r++) {
      for (let c = 0; c < gridN; c++) {
        dummy.position.set(
          -1.52 + (c / (gridN - 1)) * 3.04,
          0,
          -1.52 + (r / (gridN - 1)) * 3.04
        );
        dummy.updateMatrix();
        bgaInst.setMatrixAt(bi++, dummy.matrix);
      }
    }
    bgaGroup.add(bgaInst);
    root.add(bgaGroup);

    // 2. Multi-Layer ABF PCB Substrate + Real 3D MLCC Capacitors
    const subGroup = new THREE.Group();
    const subGeo = createExtrudedGeometry(
      roundedRectShape(3.58, 3.58, 0.1),
      0.11,
      0.02
    );
    const subMesh = new THREE.Mesh(subGeo, pcbSideMat);
    subMesh.castShadow = true;
    subMesh.receiveShadow = true;
    subGroup.add(subMesh);

    const subTop = new THREE.Mesh(
      new THREE.PlaneGeometry(3.52, 3.52),
      pcbTopMat
    );
    subTop.rotation.x = -Math.PI / 2;
    subTop.position.y = 0.077;
    subTop.receiveShadow = true;
    subGroup.add(subTop);

    const subBot = new THREE.Mesh(
      new THREE.PlaneGeometry(3.48, 3.48),
      bgaBottomMat
    );
    subBot.rotation.x = Math.PI / 2;
    subBot.position.y = -0.077;
    subGroup.add(subBot);

    // Real 3D SMD MLCC decoupling capacitors along all 4 PCB margins (ceramic body + silver end-caps)
    const capPositions = [];
    for (let i = 0; i < 10; i++) {
      const t = -1.15 + i * 0.255;
      capPositions.push({ x: t, z: -1.59, rotY: 0 });
      capPositions.push({ x: t, z: 1.59, rotY: 0 });
      capPositions.push({ x: -1.59, z: t, rotY: Math.PI / 2 });
      capPositions.push({ x: 1.59, z: t, rotY: Math.PI / 2 });
    }
    const bodyGeo = new THREE.BoxGeometry(0.068, 0.036, 0.042);
    const termGeo = new THREE.BoxGeometry(0.022, 0.038, 0.044);
    const bodyInst = new THREE.InstancedMesh(bodyGeo, mlccBodyMat, capPositions.length);
    const termInst = new THREE.InstancedMesh(termGeo, tinCapMat, capPositions.length * 2);
    capPositions.forEach((p, idx) => {
      dummy.position.set(p.x, 0.095, p.z);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.updateMatrix();
      bodyInst.setMatrixAt(idx, dummy.matrix);

      const dx = Math.cos(p.rotY) * 0.034;
      const dz = -Math.sin(p.rotY) * 0.034;
      dummy.position.set(p.x - dx, 0.095, p.z - dz);
      dummy.updateMatrix();
      termInst.setMatrixAt(idx * 2, dummy.matrix);

      dummy.position.set(p.x + dx, 0.095, p.z + dz);
      dummy.updateMatrix();
      termInst.setMatrixAt(idx * 2 + 1, dummy.matrix);
    });
    subGroup.add(bodyInst);
    subGroup.add(termInst);
    root.add(subGroup);

    // 3. Copper RDL Interposer
    const rdlGroup = new THREE.Group();
    const rdlGeo = createExtrudedGeometry(
      roundedRectShape(2.26, 2.26, 0.06),
      0.036,
      0.012
    );
    const rdlMesh = new THREE.Mesh(rdlGeo, rdlMat);
    rdlMesh.castShadow = true;
    rdlMesh.receiveShadow = true;
    rdlGroup.add(rdlMesh);
    root.add(rdlGroup);

    // 4. Bare Silicon Die (textured with REAL macro silicon die photograph!)
    const dieGroup = new THREE.Group();
    const dieGeo = createExtrudedGeometry(
      roundedRectShape(1.94, 1.94, 0.04),
      0.065,
      0.016
    );
    const dieMesh = new THREE.Mesh(dieGeo, siliconEdgeMat);
    dieMesh.castShadow = true;
    dieMesh.receiveShadow = true;
    dieGroup.add(dieMesh);

    const dieTop = new THREE.Mesh(
      new THREE.PlaneGeometry(1.88, 1.88),
      realDieMat
    );
    dieTop.rotation.x = -Math.PI / 2;
    dieTop.position.y = 0.05;
    dieGroup.add(dieTop);
    root.add(dieGroup);

    // 5. Authentic Machined Brushed Nickel-Plated Copper IHS Lid (epoxy seal + flange wings + crown)
    const lidGroup = new THREE.Group();

    // Matte black thermal silicone adhesive gasket seated under the flange
    const gasketGeo = createExtrudedGeometry(
      createIhsFlangeShape(2.9, 2.9, 0.14),
      0.024,
      0.008
    );
    const gasket = new THREE.Mesh(gasketGeo, epoxyMat);
    gasket.position.y = -0.042;
    lidGroup.add(gasket);

    // Machined lower flange with retention wings
    const flangeGeo = createExtrudedGeometry(
      createIhsFlangeShape(2.88, 2.88, 0.16),
      0.065,
      0.024
    );
    const flange = new THREE.Mesh(flangeGeo, nickelMat);
    flange.castShadow = true;
    flange.receiveShadow = true;
    lidGroup.add(flange);

    // Raised brushed-metal crown
    const capGeo = createExtrudedGeometry(
      roundedRectShape(2.44, 2.44, 0.14),
      0.115,
      0.036
    );
    const cap = new THREE.Mesh(capGeo, nickelMat);
    cap.position.y = 0.095;
    cap.castShadow = true;
    cap.receiveShadow = true;
    lidGroup.add(cap);

    // Laser-etched anisotropic brushed top surface
    const lidFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.38, 2.38),
      lidFaceMat
    );
    lidFace.rotation.x = -Math.PI / 2;
    lidFace.position.y = 0.19;
    lidGroup.add(lidFace);
    root.add(lidGroup);

    const resize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    let rafId = 0;
    let smoothP = 0;
    let smoothMx = 0;
    let smoothMy = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const targetP = progressRef?.current ?? 0;
      const ptr = pointerRef?.current ?? { x: 0, y: 0 };

      smoothP += (targetP - smoothP) * 0.088;
      smoothMx += (ptr.x - smoothMx) * 0.065;
      smoothMy += (ptr.y - smoothMy) * 0.065;

      const floatY = Math.sin(t * 1.05) * 0.018 * (1 - smoothP * 0.6);
      root.position.y = -0.22 + smoothP * 0.24 + floatY;
      root.rotation.y = Math.PI / 4 + smoothP * 0.2 + smoothMx * 0.13;
      root.rotation.x = smoothMy * 0.055;

      // Vertical de-lidding separation curve
      bgaGroup.position.y = -0.11 - smoothP * 0.36;
      subGroup.position.y = -smoothP * 0.04;
      rdlGroup.position.y = 0.05 + smoothP * 0.32;
      dieGroup.position.y = 0.075 + smoothP * 0.72;
      lidGroup.position.y = 0.12 + smoothP * 1.48;

      // Soft studio contact shadow responds realistically to height
      const shadowScale = 1 + smoothP * 0.14;
      shadowPlane.scale.set(shadowScale, shadowScale, 1);
      shadowPlane.material.opacity = 1 - smoothP * 0.28;

      // Camera frames the closed processor cleanly below the headline at p=0,
      // and pulls gently back/down to showcase all 5 vertically separated real layers at p=1
      const camY = 3.0 - smoothP * 0.48;
      const camZ = 7.05 + smoothP * 1.65;
      const lookY = 0.92 - smoothP * 0.38;
      camera.position.set(smoothMx * 0.34, camY, camZ);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      [lidColor, lidRough, lidBump, pcbColor, pcbEdge, rdlTex, realDieTex, realBgaTex, shadowTex].forEach(
        (tex) => tex.dispose()
      );
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef, pointerRef]);

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
}
