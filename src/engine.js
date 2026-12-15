import * as T from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { makeLandscape, disposeLandscape, animateLandscape, worlds } from './worlds.js';

const qualityScale = { eco: 0.75, standard: 1, high: 1.5, ultra: 2 };
const embeddedBytes = (id) =>
  Uint8Array.from(atob(document.getElementById(id).textContent.trim()), (character) =>
    character.charCodeAt(0),
  ).buffer;

export class MausOrbitVisualEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.quality = 'standard';
    this.paused = false;
    this.inView = true;
    this.motion = matchMedia('(prefers-reduced-motion: reduce)');
    this.enabled = true;
    this.time = 0;
    this.animation = null;
    this.renderer = null;
    this.setWorld('galaxy');
    this.previews = new Map();
    this.previewTextures = new Map();
    this.onResize = () => this.resize();
    this.onVisibility = () => this.sync();
    this.onContextLost = (event) => {
      event.preventDefault();
      this.canvas.dataset.renderer = 'static';
      this.sync();
    };
    this.onContextRestored = () => {
      this.canvas.dataset.renderer = 'webgl2';
      this.sync();
    };
    window.addEventListener('resize', this.onResize);
    document.addEventListener('visibilitychange', this.onVisibility);
    this.motion.addEventListener('change', this.onVisibility);
    this.canvas.addEventListener('webglcontextlost', this.onContextLost);
    this.canvas.addEventListener('webglcontextrestored', this.onContextRestored);

    const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
    if (!context) return;
    this.renderer = new T.WebGLRenderer({ canvas, context });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.scene = new T.Scene();
    this.camera = new T.PerspectiveCamera(54, 1, 0.1, 135);
    this.scene.add(new T.HemisphereLight(0xcbe9ff, 0x5b4558, 1.6));
    const key = new T.DirectionalLight(0xffe6c8, 2.5);
    key.position.set(-5, 10, 4);
    this.scene.add(key);

    const panorama = new HDRLoader().parse(embeddedBytes('world-panorama'));
    const environment = new T.DataTexture(
      panorama.data,
      panorama.width,
      panorama.height,
      T.RGBAFormat,
      panorama.type,
    );
    environment.mapping = T.EquirectangularReflectionMapping;
    environment.flipY = true;
    environment.needsUpdate = true;
    this.scene.environment = environment;
    this.scene.environmentIntensity = 0.6;
    this.previewSphere = new T.Mesh(
      new T.SphereGeometry(64, 64, 40),
      new T.MeshBasicMaterial({ side: T.BackSide }),
    );
    this.previewSphere.position.set(0, 0, -32);
    this.previewSphere.renderOrder = -1;
    this.scene.add(this.previewSphere);
    this.scene.backgroundBlurriness = 0.18;
    this.scene.backgroundIntensity = 0.55;
    this.canvas.dataset.renderer = 'webgl2';
    this.setWorld(this.worldId);
    this.resize();
    this.observer = new IntersectionObserver(([entry]) => {
      this.inView = entry.isIntersecting;
      this.sync();
    });
    this.observer.observe(canvas);

    new GLTFLoader().parse(
      embeddedBytes('world-model'),
      '',
      ({ scene }) => {
        this.model = scene;
        scene.position.set(-2.8, 0.8, -8);
        this.scene.add(scene);
        this.canvas.dataset.model = 'loaded';
        this.draw();
      },
      () => {
        this.canvas.dataset.model = 'failed';
      },
    );
  }

  setWorld(id) {
    if (!Object.hasOwn(worlds, id)) return;
    this.worldId = id;
    this.canvas.dataset.world = id;
    this.canvas.dataset.renderer ||= 'static';
    if (!this.scene) return;
    if (this.landscape) {
      this.scene.remove(this.landscape);
      disposeLandscape(this.landscape);
    }
    this.landscape = makeLandscape(id);
    this.scene.add(this.landscape);
    this.scene.fog = new T.FogExp2(worlds[id].sky, id === 'ocean' ? 0.055 : 0.024);
    this.scene.background = null;
    this.setPreviewTexture(id);
    this.draw();
  }

  setPreviewTexture(id) {
    if (!this.scene) return;
    if (!this.previewTextures.has(id)) {
      const image = new Image();
      image.src = this.previewUrl(id);
      const texture = new T.Texture(image);
      texture.colorSpace = T.SRGBColorSpace;
      image.onload = () => {
        texture.needsUpdate = true;
        this.canvas.dataset.previewReady = 'ready';
        this.draw();
      };
      this.previewTextures.set(id, texture);
    }
    this.previewSphere.material.map = this.previewTextures.get(id);
    this.previewSphere.material.needsUpdate = true;
  }

  previewUrl(id) {
    if (!this.previews.has(id)) {
      const bytes = embeddedBytes(`preview-${id}`);
      const blob = new Blob([bytes], { type: 'image/webp' });
      this.previews.set(id, URL.createObjectURL(blob));
    }
    return this.previews.get(id);
  }

  setQuality(quality) {
    if (!Object.hasOwn(qualityScale, quality)) return;
    this.quality = quality;
    this.resize();
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    this.sync();
  }

  setPaused(paused) {
    this.paused = paused;
    this.sync();
  }

  resize() {
    if (!this.renderer) return;
    const width = Math.max(1, this.canvas.clientWidth);
    const height = Math.max(1, this.canvas.clientHeight);
    this.renderer.setPixelRatio(
      Math.min(devicePixelRatio, qualityScale[this.quality], 1920 / width, 1080 / height),
    );
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.sync();
  }

  draw() {
    if (
      !this.renderer ||
      !this.enabled ||
      document.hidden ||
      this.canvas.dataset.renderer !== 'webgl2'
    )
      return;
    const time = this.motion.matches ? 0 : this.time;
    const depth = 11 - (1 - Math.cos(time * 0.24)) * 3.4;
    this.camera.position.set(Math.sin(time * 0.24) * 0.7, 2.15, depth);
    this.previewSphere.position.set(this.camera.position.x, this.camera.position.y, depth - 32);
    this.previewSphere.rotation.y = Math.PI + Math.sin(time * 0.08) * 0.018;
    animateLandscape(this.landscape, time, this.motion.matches);
    this.camera.lookAt(0, -0.2, depth - 20);
    if (this.model) this.model.rotation.y = time * 0.35;
    this.renderer.render(this.scene, this.camera);
  }

  sync() {
    cancelAnimationFrame(this.animation);
    this.animation = null;
    this.draw();
    if (
      !this.renderer ||
      !this.enabled ||
      !this.inView ||
      this.paused ||
      this.motion.matches ||
      document.hidden ||
      this.canvas.dataset.renderer !== 'webgl2'
    )
      return;
    let previous = performance.now();
    const frame = (now) => {
      this.time += Math.min((now - previous) / 1000, 0.05);
      previous = now;
      this.draw();
      this.animation = requestAnimationFrame(frame);
    };
    this.animation = requestAnimationFrame(frame);
  }
}
