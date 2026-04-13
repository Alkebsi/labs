import {
  PerspectiveCamera,
  Group,
  WebGPURenderer,
  SRGBColorSpace,
  Mesh,
  PlaneGeometry,
  MeshBasicNodeMaterial,
  InstancedMesh,
  DoubleSide,
  Matrix4,
  Vector3,
  Quaternion,
  Euler,
  Scene,
} from 'three/webgpu';
import GUI from 'leva-vanilla';
import Stats from 'stats-gl';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  floatingCirFragmentShader,
  mainCirFragmentShader,
  starsFragmentShader,
} from './shaders/index.js';

/**
 * Core Utilities
 */
class Sizes {
  constructor() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.pixelRatio = Math.min(window.devicePixelRatio, 2);
    this.gyro = { x: 0, y: 0 };
    this.mouseLocation = { x: 0, y: 0 };
    this.mouseParallaxSensitivity = 0.5;

    window.addEventListener('deviceorientation', (event) => {
      if (event.gamma) this.gyro.x = event.gamma / 90;
    });

    window.addEventListener('mousemove', (event) => {
      this.mouseLocation.x = (event.clientX / this.width) * 2 - 1;
      this.mouseLocation.y = (-event.clientY / this.height) * 2 + 1;
    });

    requestAnimationFrame(() => {
      this.resize();
    });
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.pixelRatio = Math.min(window.devicePixelRatio, 2);

    const leva = document.querySelector('#leva__root');
    const stats = document.querySelector('.stats-panel');
    if (window.innerWidth < 470) {
      leva.style.setProperty('display', 'none');
      stats.style.setProperty('display', 'none');
    } else {
      leva.style.setProperty('display', 'block');
      stats.style.setProperty('display', 'block');
    }
  }

  isMobile() {
    return /Android|Mobi|iPhone|iPad/i.test(navigator.userAgent);
  }
}

class Interval {
  constructor() {
    this.start = Date.now();
    this.current = this.start;
    this.delta = 16;
    this.elapse = 0;
  }

  update() {
    const currentTime = Date.now();
    this.delta = currentTime - this.current;
    this.current = currentTime;
    this.elapse = this.current - this.start;
  }
}

class Tests {
  constructor() {
    this.active = true;
    if (this.active) {
      this.stats = new Stats({
        trackGPU: true,
        horizontal: true,
        minimal: true,
      });
      this.stats.dom.style.top = 'auto';
      this.stats.dom.style.bottom = '48px';
      this.stats.dom.className = 'stats-panel';
      document.body.append(this.stats.dom);

      this.gui = new GUI();
      this.gui.close();
    }
  }
}

/**
 * Camera & Rendering
 */
class Camera {
  constructor() {
    this.app = App.getInstance();
    this.scene = this.app.scene;
    this.tests = this.app.tests;
    this.sizes = this.app.sizes;
    this.canvas = this.app.canvas;
    this.stopParallax = false;

    this.setInstance();
    if (this.tests.active) {
      this.setOrbitControls();
      this.setTests();
    }
  }

  setInstance() {
    this.instanceGroup = new Group();
    this.instance = new PerspectiveCamera(
      45,
      this.sizes.width / this.sizes.height,
      0.1,
      100
    );
    this.instance.position.set(0, 0, 3.5);
    this.instanceGroup.add(this.instance);
    this.scene.add(this.instanceGroup);
  }

  setOrbitControls() {
    this.controls = new OrbitControls(this.instance, this.canvas);
    this.controls.enabled = false;
    this.controls.enableDamping = true;
  }

  setTests() {
    if (!this.tests.gui) return;
    const cameraTests = this.tests.gui.addFolder('Camera');
    cameraTests
      .add(this.sizes, 'mouseParallaxSensitivity', 0, 1, 0.01)
      .name('Parallax Sensitivity');
    const parallaxCheckbox = cameraTests.add(this, 'stopParallax');
    if (this.controls) {
      cameraTests
        .add(this.controls, 'enabled')
        .name('OrbitControls')
        .onChange((v) => (this.stopParallax = v));
    }
  }

  resize() {
    this.instance.aspect = this.sizes.width / this.sizes.height;
    this.instance.updateProjectionMatrix();
  }

  update() {
    if (!this.stopParallax) {
      const targetX = this.sizes.isMobile()
        ? this.sizes.gyro.x
        : this.sizes.mouseLocation.x * this.sizes.mouseParallaxSensitivity;
      const targetY = this.sizes.isMobile()
        ? 0
        : this.sizes.mouseLocation.y * this.sizes.mouseParallaxSensitivity;

      this.instanceGroup.position.x +=
        (targetX - this.instanceGroup.position.x) * 0.07;
      this.instanceGroup.position.y +=
        (targetY - this.instanceGroup.position.y) * 0.07;
    } else {
      this.instanceGroup.position.set(0, 0, 0);
    }

    if (this.tests.active && this.controls?.enabled) this.controls.update();
    else this.instance.lookAt(0, 0, 0);
  }
}

class Renderer {
  constructor() {
    this.app = App.getInstance();
    this.sizes = this.app.sizes;
    this.camera = this.app.camera;
    this.canvas = this.app.canvas;
    this.scene = this.app.scene;
    this.tests = this.app.tests;
    this.params = { clearColor: '#e6e6e6' };
    this.setInstance();
    if (this.tests.active) this.setTests();
  }

  setInstance() {
    this.instance = new WebGPURenderer({
      canvas: this.canvas,
      antialias: true,
    });
    this.instance.outputColorSpace = SRGBColorSpace;
    this.instance.setClearColor(this.params.clearColor);
    this.instance.setSize(this.sizes.width, this.sizes.height);
    this.instance.setPixelRatio(this.sizes.pixelRatio);
  }

  resize() {
    this.instance.setSize(this.sizes.width, this.sizes.height);
    this.instance.setPixelRatio(this.sizes.pixelRatio);
  }

  update() {
    this.instance.render(this.scene, this.camera.instance);
  }

  setTests() {
    this.tests.gui
      ?.addFolder('Renderer')
      .addColor(this.params, 'clearColor')
      .onChange((v) => this.instance.setClearColor(v));
  }
}

/**
 * Scene Objects
 */
class Subject {
  constructor() {
    this.app = App.getInstance();
    this.scene = this.app.scene;
    this.interval = this.app.interval;

    this.setInstance();
  }

  setInstance() {
    this.instance = new Group();
    this.mainCircle = new Mesh(
      new PlaneGeometry(),
      new MeshBasicNodeMaterial({
        colorNode: mainCirFragmentShader,
        transparent: true,
        alphaTest: 0.01,
      })
    );

    const count = 44;
    this.floatingCircles = new InstancedMesh(
      new PlaneGeometry(0.6, 0.6),
      new MeshBasicNodeMaterial({
        colorNode: floatingCirFragmentShader,
        transparent: true,
        side: DoubleSide,
        alphaTest: 0.001,
      }),
      count
    );

    const matrix = new Matrix4();
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      matrix.compose(
        new Vector3(Math.cos(angle) * 0.8, 0, Math.sin(angle) * 0.8),
        new Quaternion().setFromEuler(
          new Euler(0, (i / count) * -Math.PI * 2, 0)
        ),
        new Vector3(1, 1, 1)
      );
      this.floatingCircles.setMatrixAt(i, matrix);
    }

    this.floatingCirclesGroup = new Group();
    this.floatingCirclesGroup.add(this.floatingCircles);
    this.floatingCirclesGroup.rotation.set(0, -Math.PI / 5, -Math.PI / 3.5);
    this.instance.add(this.mainCircle, this.floatingCirclesGroup);
    this.instance.position.set(0, 0.05, 0);
    this.scene.add(this.instance);
  }

  update() {
    this.floatingCircles.rotation.y = -this.interval.elapse * 0.0004;
  }
}

class Particles {
  constructor() {
    this.app = App.getInstance();
    this.setInstance();
  }

  setInstance() {
    const params = {
      count: 30,
      maxSize: 0.5,
      minSize: 0.05,
      distance: 3,
      geometry: new PlaneGeometry(),
      material: new MeshBasicNodeMaterial({
        colorNode: starsFragmentShader,
        transparent: true,
        side: DoubleSide,
        depthTest: false,
        depthWrite: false,
      }),
    };

    this.instance = new InstancedMesh(
      params.geometry,
      params.material,
      params.count
    );
    const positions = [];
    const matrix = new Matrix4();

    for (let i = 0; i < params.count; i++) {
      const position = new Vector3();
      const scaleValue =
        Math.random() * (params.maxSize - params.minSize) + params.minSize;
      let valid = false;
      let attempts = 0;

      while (!valid && attempts < 100) {
        position.set(
          (Math.random() - 0.5) * params.distance,
          (Math.random() - 0.5) * params.distance,
          -2
        );
        valid = true;
        for (const p of positions) {
          const minAllowedDist = (scaleValue + p.size) * 0.6;
          if (position.distanceTo(p.pos) < minAllowedDist) {
            valid = false;
            break;
          }
        }
        attempts++;
      }

      positions.push({ pos: position.clone(), size: scaleValue });
      matrix.compose(
        position,
        new Quaternion(),
        new Vector3(scaleValue, scaleValue, scaleValue)
      );
      this.instance.setMatrixAt(i, matrix);
    }

    this.app.camera.instance.add(this.instance);
  }
}

/**
 * App Main
 */
export default class App {
  static instance = null;

  constructor(canvas) {
    if (App.instance) return App.instance;
    App.instance = this;
    if (!canvas) throw new Error('Canvas required');

    this.canvas = canvas;
    this.sizes = new Sizes();
    this.interval = new Interval();
    this.tests = new Tests();
    this.scene = new Scene();
    this.camera = new Camera();
    this.renderer = new Renderer();
    this.subject = new Subject();
    this.particles = new Particles();

    window.addEventListener('resize', () => this.resize());
    this.renderer.instance.setAnimationLoop(() => this.update());
  }

  static getInstance() {
    if (!App.instance) throw new Error('App not initialized');
    return App.instance;
  }

  resize() {
    this.sizes.resize();
    this.camera.resize();
    this.renderer.resize();
  }

  update() {
    this.interval.update();
    this.camera.update();
    this.renderer.update();
    this.subject.update();
    if (this.tests.active) this.tests.stats.update();
  }
}

const canvasElement = document.getElementById('demo');
if (canvasElement) new App(canvasElement);
