import * as THREE from "three";

export type ParticleFieldOptions = {
  particleCount?: number;
  colors?: string[];
};

const DEFAULT_COLORS = ["#FF8C42", "#FFFFFF", "#3B82F6"];

/** Generates a soft radial-glow sprite so particles read as dreamy bokeh, not hard squares. */
function createGlowTexture(): THREE.Texture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.65)");
  gradient.addColorStop(0.55, "rgba(255,255,255,0.18)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Encapsulates the entire Three.js lifecycle for the cinematic
 * floating-particle hero backdrop. Kept outside React so we have
 * full control over requestAnimationFrame + disposal.
 */
export class ParticleField {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private points: THREE.Points;
  private geometry: THREE.BufferGeometry;
  private material: THREE.PointsMaterial;
  private glowTexture: THREE.Texture;
  private velocities: Float32Array;
  private rafId: number | null = null;
  private container: HTMLElement;
  private mouseX = 0;
  private mouseY = 0;
  private targetRotX = 0;
  private targetRotY = 0;
  private resizeObserver: ResizeObserver;
  private isDisposed = false;
  private reducedMotion: boolean;

  constructor(container: HTMLElement, options: ParticleFieldOptions = {}) {
    this.container = container;
    const particleCount = options.particleCount ?? 420;
    const colors = options.colors ?? DEFAULT_COLORS;

    this.reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // ---- Scene & camera ----
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    this.camera.position.z = 60;

    // ---- Renderer ----
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.setClearColor(0x000000, 0);
    container.appendChild(this.renderer.domElement);

    // ---- Particle geometry ----
    this.geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    this.velocities = new Float32Array(particleCount * 3);

    const colorObjs = colors.map((c) => new THREE.Color(c));

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 140;
      positions[i3 + 1] = (Math.random() - 0.5) * 90;
      positions[i3 + 2] = (Math.random() - 0.5) * 80;

      this.velocities[i3] = (Math.random() - 0.5) * 0.008;
      this.velocities[i3 + 1] = Math.random() * 0.012 + 0.004;
      this.velocities[i3 + 2] = (Math.random() - 0.5) * 0.006;

      const color = colorObjs[Math.floor(Math.random() * colorObjs.length)];
      particleColors[i3] = color.r;
      particleColors[i3 + 1] = color.g;
      particleColors[i3 + 2] = color.b;

      sizes[i] = Math.random() * 3.2 + 0.8;
    }

    this.geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));
    this.geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    // ---- Material: additive blending + soft glow sprite for dreamy bokeh ----
    this.glowTexture = createGlowTexture();
    this.material = new THREE.PointsMaterial({
      size: 2.6,
      map: this.glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      alphaTest: 0.01,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.scene.add(this.points);

    // ---- Mouse parallax ----
    this.onMouseMove = this.onMouseMove.bind(this);
    window.addEventListener("mousemove", this.onMouseMove, { passive: true });

    // ---- Resize handling ----
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    this.animate = this.animate.bind(this);
    if (!this.reducedMotion) {
      this.rafId = requestAnimationFrame(this.animate);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private onMouseMove(e: MouseEvent) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.mouseX = (e.clientX / w) * 2 - 1;
    this.mouseY = (e.clientY / h) * 2 - 1;
  }

  private handleResize() {
    if (this.isDisposed) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width === 0 || height === 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private animate() {
    if (this.isDisposed) return;

    const positions = this.geometry.attributes.position.array as Float32Array;
    const count = positions.length / 3;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] += this.velocities[i3];
      positions[i3 + 1] += this.velocities[i3 + 1];
      positions[i3 + 2] += this.velocities[i3 + 2];

      // Wrap particles that drift past the viewport bounds
      if (positions[i3 + 1] > 50) {
        positions[i3 + 1] = -50;
      }
      if (positions[i3] > 75) positions[i3] = -75;
      if (positions[i3] < -75) positions[i3] = 75;
    }
    this.geometry.attributes.position.needsUpdate = true;

    // Smooth parallax via lerp toward mouse target
    this.targetRotY += (this.mouseX * 0.15 - this.targetRotY) * 0.04;
    this.targetRotX += (this.mouseY * 0.1 - this.targetRotX) * 0.04;
    this.points.rotation.y = this.targetRotY * 0.3;
    this.points.rotation.x = this.targetRotX * 0.2;
    this.camera.position.x += (this.mouseX * 4 - this.camera.position.x) * 0.02;
    this.camera.position.y += (-this.mouseY * 3 - this.camera.position.y) * 0.02;
    this.camera.lookAt(0, 0, 0);

    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(this.animate);
  }

  /** Fully releases GPU resources, listeners, and DOM nodes. */
  dispose() {
    this.isDisposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener("mousemove", this.onMouseMove);
    this.resizeObserver.disconnect();

    this.geometry.dispose();
    this.material.dispose();
    this.glowTexture.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
