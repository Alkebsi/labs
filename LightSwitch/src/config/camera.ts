import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import App from '../app';
import { Group, PerspectiveCamera, Scene } from 'three/webgpu';

export default class Camera {
  private _app: App;
  private _scene: Scene;
  private _sizes: any;
  private _canvas: HTMLCanvasElement;
  private _portrait = false;

  public instance!: PerspectiveCamera;
  public controls!: OrbitControls;
  public instanceGroup = new Group();

  constructor() {
    this._app = new App();
    this._scene = this._app.scene.instance;
    this._sizes = this._app.sizes;
    this._canvas = this._app.canvas;
    this._portrait = this._sizes.width > this._sizes.height;

    this._setInstance();
    this._setOrbitControls();
  }

  private _setInstance() {
    this.instance = new PerspectiveCamera(
      this._portrait ? 35 : 50,
      this._sizes.width / this._sizes.height,
      0.1,
      100
    );
    this.instance.position.set(6, 6, 6);
    this.instanceGroup.add(this.instance);
    this._scene.add(this.instanceGroup);
  }

  private _setOrbitControls() {
    this.controls = new OrbitControls(this.instance, this._canvas);
    this.controls.enableDamping = true;
    this.controls.enableZoom = false;
    this.controls.enablePan = false;
    this.controls.rotateSpeed = 0.5;

    requestAnimationFrame(() => {
      this.controls.maxPolarAngle = this._portrait ? 0.95 : 0.8;
      this.controls.minPolarAngle = this._portrait ? 0.95 : 0.8;
    });
  }

  public resize() {
    this._portrait = this._sizes.width > this._sizes.height;
    this.instance.aspect = this._sizes.width / this._sizes.height;
    this.instance.fov = this._portrait ? 35 : 50;
    this.controls.maxPolarAngle = this._portrait ? 0.95 : 0.8;
    this.controls.minPolarAngle = this._portrait ? 0.95 : 0.8;
    this.instance.updateProjectionMatrix();
  }

  public update() {
    this.controls.update();
  }
}
