import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const smoothstep = (edge0, edge1, x) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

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

/** Authentic stepped IHS lower flange with subtle side retention wings */
function createIhsFlangeShape(w, h, r) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const tabW = 0.24;
  const tabOut = 0.14;

  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, -tabW);
  s.lineTo(hw + tabOut, -tabW + 0.05);
  s.lineTo(hw + tabOut, tabW - 0.05);
  s.lineTo(hw, tabW);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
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

/** Deterministic PRNG so brushed metal & fallback die look identical across frames */
function createRng(seedInit = 1337) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Paint laser-etched brushed nickel-plated copper IHS lid canvases */
function paintIhsCanvases(colorCanvas, roughCanvas, bumpCanvas) {
  const size = colorCanvas.width;
  const ctx = colorCanvas.getContext("2d");
  const rctx = roughCanvas.getContext("2d");
  const bctx = bumpCanvas.getContext("2d");
  const rand = createRng(4207);

  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, "#434E5C");
  baseGrad.addColorStop(0.32, "#2A3340");
  baseGrad.addColorStop(0.55, "#1C232D");
  baseGrad.addColorStop(0.82, "#2F3947");
  baseGrad.addColorStop(1, "#4A5564");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  rctx.fillStyle = "#525252";
  rctx.fillRect(0, 0, size, size);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const streak = rand();
    const alpha = 0.02 + streak * 0.055;
    ctx.fillStyle =
      streak > 0.5
        ? `rgba(226,232,240,${alpha})`
        : `rgba(2,6,23,${alpha * 0.95})`;
    ctx.fillRect(0, y, size, 1.5);

    const rv = Math.floor(62 + streak * 38);
    rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rctx.fillRect(0, y, size, 1.5);

    const bv = Math.floor(118 + streak * 22);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, y, size, 1.5);
  }

  const radial = ctx.createRadialGradient(
    size * 0.36,
    size * 0.3,
    80,
    size * 0.5,
    size * 0.5,
    size * 0.72
  );
  radial.addColorStop(0, "rgba(255,255,255,0.16)");
  radial.addColorStop(0.6, "rgba(255,255,255,0)");
  radial.addColorStop(1, "rgba(0,0,0,0.32)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "rgba(203,213,225,0.22)";
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 72, size - 144, size - 144);

  const drawMark = (targetCtx, mainFill, subFill, accentFill) => {
    targetCtx.textAlign = "center";
    targetCtx.textBaseline = "middle";
    targetCtx.fillStyle = mainFill;
    targetCtx.font = "600 184px Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    targetCtx.fillText("NAEMCON", size / 2, size / 2 - 44);

    targetCtx.fillStyle = subFill;
    targetCtx.font = "500 56px 'IBM Plex Mono', Consolas, ui-monospace, monospace";
    targetCtx.fillText("SEMICONDUCTORS", size / 2, size / 2 + 102);

    targetCtx.fillStyle = accentFill;
    targetCtx.beginPath();
    targetCtx.moveTo(118, 118);
    targetCtx.lineTo(176, 118);
    targetCtx.lineTo(118, 176);
    targetCtx.closePath();
    targetCtx.fill();
  };

  drawMark(ctx, "rgba(241, 245, 249, 0.92)", "rgba(218, 180, 88, 0.9)", "rgba(218, 180, 88, 0.9)");
  drawMark(rctx, "#C2C2C2", "#B0B0B0", "#B0B0B0");
  drawMark(bctx, "#4A4A4A", "#585858", "#585858");
}

function makeNickelIhsTextures() {
  const size = 2048;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;

  paintIhsCanvases(colorCanvas, roughCanvas, bumpCanvas);

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const roughMap = new THREE.CanvasTexture(roughCanvas);
  roughMap.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 8;

  const refresh = () => {
    paintIhsCanvases(colorCanvas, roughCanvas, bumpCanvas);
    colorMap.needsUpdate = true;
    roughMap.needsUpdate = true;
    bumpMap.needsUpdate = true;
  };

  return { colorMap, roughMap, bumpMap, refresh };
}

/** Realistic metallic-graphite Thermal Interface Material (TIM) pad texture */
function makeTimTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const rand = createRng(9123);

  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, "#4B5563");
  g.addColorStop(0.5, "#222933");
  g.addColorStop(1, "#374151");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Micro-honeycomb thermal matrix impression
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1 + rand() * 3.5;
    ctx.fillStyle =
      rand() > 0.5 ? "rgba(226,232,240,0.12)" : "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle recessed metallic border
  ctx.strokeStyle = "rgba(148,163,184,0.35)";
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, size - 36, size - 36);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Immediate crisp procedural silicon die fallback so frame 1 is never blank */
function makeFallbackDieTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, "#1C2A3B");
  bg.addColorStop(0.5, "#28394E");
  bg.addColorStop(1, "#121D2B");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Die floorplan blocks
  ctx.fillStyle = "#3A4E66";
  ctx.fillRect(36, 36, 200, 190);
  ctx.fillRect(256, 36, 220, 190);
  ctx.fillStyle = "#2E4054";
  ctx.fillRect(36, 246, 280, 190);
  ctx.fillStyle = "#485E78";
  ctx.fillRect(336, 246, 140, 190);

  // Fine gold bond-pad ring
  ctx.strokeStyle = "rgba(218,180,88,0.85)";
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, size - 28, size - 28);
  ctx.fillStyle = "#DAB458";
  for (let i = 34; i < size - 34; i += 20) {
    ctx.fillRect(i, 6, 8, 8);
    ctx.fillRect(i, size - 14, 8, 8);
    ctx.fillRect(6, i, 8, 8);
    ctx.fillRect(size - 14, i, 8, 8);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Immediate procedural BGA underside fallback */
function makeFallbackBgaUndersideTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#0B2432";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#C9A858";
  const step = 32;
  for (let y = 32; y < size - 16; y += step) {
    for (let x = 32; x < size - 16; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Realistic dark teal-green ABF fiberglass PCB substrate with copper traces & gold pads */
function makePcbTextures() {
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "#1E2936");
  grad.addColorStop(0.5, "#111722");
  grad.addColorStop(1, "#080C12");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "rgba(148,163,184,0.06)";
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

  ctx.strokeStyle = "rgba(180, 152, 92, 0.34)";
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

  ctx.fillStyle = "#06151E";
  ctx.fillRect(216, 216, size - 432, size - 432);
  ctx.strokeStyle = "rgba(214, 182, 104, 0.55)";
  ctx.lineWidth = 3;
  ctx.strokeRect(216, 216, size - 432, size - 432);

  ctx.fillStyle = "#E5C97E";
  ctx.beginPath();
  ctx.arc(54, 54, 14, 0, Math.PI * 2);
  ctx.fill();

  const colorMap = new THREE.CanvasTexture(c);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const edgeC = document.createElement("canvas");
  edgeC.width = 256;
  edgeC.height = 64;
  const ectx = edgeC.getContext("2d");
  ectx.fillStyle = "#121720";
  ectx.fillRect(0, 0, 256, 64);
  [8, 18, 28, 38, 48, 56].forEach((sy, idx) => {
    ectx.fillStyle = idx % 2 === 0 ? "#B5944D" : "#090C11";
    ectx.fillRect(0, sy, 256, idx % 2 === 0 ? 3 : 4);
  });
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

function makeSoftShadowTexture() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    24,
    size / 2,
    size / 2,
    size * 0.48
  );
  g.addColorStop(0, "rgba(11, 25, 41, 0.32)");
  g.addColorStop(0.45, "rgba(11, 25, 41, 0.14)");
  g.addColorStop(0.75, "rgba(11, 25, 41, 0.04)");
  g.addColorStop(1, "rgba(11, 25, 41, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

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

export function Processor3D({
  progressRef,
  pointerRef,
  staticProgress = null,
  onFrameUpdate,
  onContextError,
}) {
  const mountRef = useRef(null);
  const onFrameRef = useRef(onFrameUpdate);
  const onErrorRef = useRef(onContextError);

  useEffect(() => {
    onFrameRef.current = onFrameUpdate;
  }, [onFrameUpdate]);

  useEffect(() => {
    onErrorRef.current = onContextError;
  }, [onContextError]);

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
      onErrorRef.current?.();
      return undefined;
    }

    let disposed = false;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.035);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.95;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 45);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xc8d3e0, 0.72));

    const key = new THREE.DirectionalLight(0xfffcf5, 2.5);
    key.position.set(-4.8, 8.5, 4.6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 22;
    const d = 4.8;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0004;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xd9e8ff, 1.3);
    rim.position.set(5.4, 4.2, -4.4);
    scene.add(rim);

    const bounce = new THREE.DirectionalLight(0xf1f5f9, 0.58);
    bounce.position.set(0, -3, 5);
    scene.add(bounce);

    // Build synchronous procedural textures first — zero blank/pop-in frame on mount
    const {
      colorMap: lidColor,
      roughMap: lidRough,
      bumpMap: lidBump,
      refresh: refreshIhs,
    } = makeNickelIhsTextures();
    const timTex = makeTimTexture();
    const fallbackDieTex = makeFallbackDieTexture();
    const fallbackBgaTex = makeFallbackBgaUndersideTexture();
    const { colorMap: pcbColor, edgeMap: pcbEdge } = makePcbTextures();
    const rdlTex = makeRdlTexture();
    const shadowTex = makeSoftShadowTexture();

    const loadedTextures = [];

    // Grounded soft studio contact shadow plane directly beneath the assembled package
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 7.2),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.44;
    scene.add(shadowPlane);

    const root = new THREE.Group();
    root.rotation.y = Math.PI / 4;
    scene.add(root);

    // Physically based materials (dark gunmetal black-nickel IHS + obsidian PCB + gold BGA)
    const nickelMat = new THREE.MeshStandardMaterial({
      color: 0x353f4e,
      metalness: 0.92,
      roughness: 0.28,
    });
    const lidFaceMat = new THREE.MeshStandardMaterial({
      map: lidColor,
      roughnessMap: lidRough,
      bumpMap: lidBump,
      bumpScale: 0.009,
      metalness: 0.88,
      roughness: 0.92,
    });
    const epoxyMat = new THREE.MeshStandardMaterial({
      color: 0x0b0e13,
      metalness: 0.06,
      roughness: 0.88,
    });
    const timMat = new THREE.MeshStandardMaterial({
      map: timTex,
      metalness: 0.72,
      roughness: 0.38,
    });
    const timEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x202731,
      metalness: 0.68,
      roughness: 0.42,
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
      map: fallbackBgaTex,
      metalness: 0.72,
      roughness: 0.3,
    });
    const realDieMat = new THREE.MeshStandardMaterial({
      map: fallbackDieTex,
      metalness: 0.86,
      roughness: 0.16,
    });
    const siliconEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x0d1219,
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

    // 1. Gold BGA Solder Ball Interconnect Array (14 × 14 = 196 spheres)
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

    // 2. Multi-Layer ABF Package Substrate + Integrated RDL & MLCC Capacitors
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

    // Integrated copper RDL interposer seated flush in the substrate die cavity
    const rdlGeo = createExtrudedGeometry(
      roundedRectShape(2.24, 2.24, 0.05),
      0.024,
      0.008
    );
    const rdlMesh = new THREE.Mesh(rdlGeo, rdlMat);
    rdlMesh.position.y = 0.089;
    rdlMesh.receiveShadow = true;
    subGroup.add(rdlMesh);

    // SMD MLCC decoupling capacitors along all 4 substrate margins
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

    // 3. Bare Silicon Die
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

    // 4. Thermal Interface Material (TIM) Layer
    const timGroup = new THREE.Group();
    const timGeo = createExtrudedGeometry(
      roundedRectShape(1.82, 1.82, 0.06),
      0.022,
      0.008
    );
    const timBody = new THREE.Mesh(timGeo, timEdgeMat);
    timBody.castShadow = true;
    timBody.receiveShadow = true;
    timGroup.add(timBody);

    const timTop = new THREE.Mesh(
      new THREE.PlaneGeometry(1.76, 1.76),
      timMat
    );
    timTop.rotation.x = -Math.PI / 2;
    timTop.position.y = 0.021;
    timGroup.add(timTop);
    root.add(timGroup);

    // 5. Machined Brushed Nickel-Plated Copper Integrated Heat Spreader (IHS)
    const lidGroup = new THREE.Group();
    const gasketGeo = createExtrudedGeometry(
      createIhsFlangeShape(2.9, 2.9, 0.14),
      0.024,
      0.008
    );
    const gasket = new THREE.Mesh(gasketGeo, epoxyMat);
    gasket.position.y = -0.042;
    lidGroup.add(gasket);

    const flangeGeo = createExtrudedGeometry(
      createIhsFlangeShape(2.88, 2.88, 0.16),
      0.065,
      0.024
    );
    const flange = new THREE.Mesh(flangeGeo, nickelMat);
    flange.castShadow = true;
    flange.receiveShadow = true;
    lidGroup.add(flange);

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

    const lidFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.38, 2.38),
      lidFaceMat
    );
    lidFace.rotation.x = -Math.PI / 2;
    lidFace.position.y = 0.19;
    lidGroup.add(lidFace);
    root.add(lidGroup);

    // True left/right diamond corner anchors at ~45°–54° Y rotation so leader lines
    // extend cleanly outward without ever crossing the semiconductor body
    const anchors = {
      ihs: new THREE.Vector3(-1.38, 0.08, -1.38), // left side corner of IHS flange
      tim: new THREE.Vector3(0.87, 0.01, 0.87), // right side corner of TIM pad
      die: new THREE.Vector3(-0.93, 0.03, -0.93), // left side corner of Silicon Die
      substrate: new THREE.Vector3(1.74, 0.01, 1.74), // right side corner of ABF Substrate
      bga: new THREE.Vector3(-1.55, 0, -1.55), // left outer corner of BGA Ball Array
    };
    const worldVec = new THREE.Vector3();

    const applySceneState = (p, mx, my, timeSec) => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      const isNarrow = w < 768;

      // Staged progression (pure deterministic function of p — forward & reverse seamless)
      const transition = smoothstep(0.06, 0.34, p);
      const explode = smoothstep(0.24, 0.68, p);

      const floatY = Math.sin(timeSec * 1.0) * 0.015 * (1 - transition * 0.8);
      const baseScale = isNarrow ? Math.min(0.84, Math.max(0.58, w / 520)) : 1.0;
      const activeScale = baseScale * (1 - explode * (isNarrow ? 0.1 : 0.07));
      root.scale.setScalar(activeScale);

      // Keep chip grounded and centered cleanly below headline in Stage 1,
      // then smoothly rise into center frame during Stage 2–4
      root.position.y = -0.18 - transition * 0.02 + explode * 0.12 + floatY;
      root.rotation.y = Math.PI / 4 + transition * 0.08 + explode * 0.08 + mx * 0.09;
      root.rotation.x = my * 0.04;

      // Physical Y-axis layer separation (preserves alignment & perspective)
      bgaGroup.position.y = -0.13 - explode * 0.68;
      subGroup.position.y = -0.005 - explode * 0.24;
      dieGroup.position.y = 0.072 + explode * 0.26;
      timGroup.position.y = 0.108 + explode * 0.72;
      lidGroup.position.y = 0.128 + explode * 1.2;

      // Contact shadow responds naturally to assembly height
      shadowPlane.position.y = -0.32 - explode * 0.74;
      const shadowScale = 1 + explode * 0.12;
      shadowPlane.scale.set(shadowScale, shadowScale, 1);
      shadowPlane.material.opacity = 1 - explode * 0.32;

      // Camera frames the closed processor below the headline at p=0,
      // then eases smoothly back to showcase the full exploded vertical stack & side callouts
      const isMedium = !isNarrow && w < 1200;
      const camY = (isNarrow ? 3.25 : 2.9) - transition * 0.32 - explode * 0.36;
      const camZ =
        (isNarrow ? 8.3 : 7.05) +
        transition * 0.55 +
        explode * (isNarrow ? 2.85 : isMedium ? 3.6 : 2.6);
      const lookY = (isNarrow ? 0.72 : 0.88) - transition * 0.56 - explode * (isNarrow ? 0.2 : 0.02);

      camera.position.set(mx * 0.24, camY, camZ);
      camera.lookAt(0, lookY, 0);
      camera.updateMatrixWorld();

      renderer.render(scene, camera);

      if (onFrameRef.current) {
        const groupMap = {
          ihs: lidGroup,
          tim: timGroup,
          die: dieGroup,
          substrate: subGroup,
          bga: bgaGroup,
        };
        const points = {};
        Object.entries(groupMap).forEach(([key, group]) => {
          group.updateWorldMatrix(true, false);
          worldVec.copy(anchors[key]).applyMatrix4(group.matrixWorld);
          worldVec.project(camera);
          points[key] = {
            x: (worldVec.x * 0.5 + 0.5) * w,
            y: (-worldVec.y * 0.5 + 0.5) * h,
          };
        });
        onFrameRef.current(p, explode, points, w, h);
      }
    };

    const resize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const targetP = staticProgress !== null ? staticProgress : (progressRef?.current ?? 0);
      applySceneState(targetP, 0, 0, 0);
    };
    resize();

    // Seamlessly upgrade die & BGA textures once decoded from public/images
    const loader = new THREE.TextureLoader();
    const upgradeTexture = (url, material, anisotropy) => {
      loader.load(
        url,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = anisotropy;
          material.map = tex;
          material.needsUpdate = true;
          loadedTextures.push(tex);
          if (staticProgress !== null) {
            applySceneState(staticProgress, 0, 0, 0);
          }
        },
        undefined,
        () => {
          // Keep clean procedural fallback on error
        }
      );
    };
    upgradeTexture("/images/hero-die.jpg", realDieMat, 8);
    upgradeTexture("/images/package-bga.jpg", bgaBottomMat, 4);

    // Refresh laser-etched IHS text cleanly once webfonts finish loading
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        refreshIhs();
        if (staticProgress !== null) {
          applySceneState(staticProgress, 0, 0, 0);
        }
      });
    }

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    if (staticProgress === null) {
      let smoothP = progressRef?.current ?? 0;
      let smoothMx = 0;
      let smoothMy = 0;
      const clock = new THREE.Clock();

      const animate = () => {
        if (disposed) return;
        rafId = window.requestAnimationFrame(animate);
        if (!isVisible) return;

        const t = clock.getElapsedTime();
        const targetP = progressRef?.current ?? 0;
        const ptr = pointerRef?.current ?? { x: 0, y: 0 };

        const dp = targetP - smoothP;
        smoothP = Math.abs(dp) < 0.0004 ? targetP : smoothP + dp * 0.14;
        smoothMx += (ptr.x - smoothMx) * 0.08;
        smoothMy += (ptr.y - smoothMy) * 0.08;

        applySceneState(smoothP, smoothMx, smoothMy, t);
      };
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      disposed = true;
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
      [
        lidColor,
        lidRough,
        lidBump,
        timTex,
        fallbackDieTex,
        fallbackBgaTex,
        pcbColor,
        pcbEdge,
        rdlTex,
        shadowTex,
        ...loadedTextures,
      ].forEach((tex) => tex.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef, pointerRef, staticProgress]);

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
}
