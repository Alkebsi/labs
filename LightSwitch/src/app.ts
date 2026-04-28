import Sizes from './utils/sizes';
import Timer from './utils/timer';
import Camera from './config/camera';
import Renderer from './config/renderer';
import Scene from './config/scene';
import Core from './core/index';
// import GUI from './utils/gui';
import Loader from './utils/loader';

export default class App {
  private static _instance: App;

  public canvas!: HTMLCanvasElement;
  public sizes!: Sizes;
  public timer!: Timer;
  public scene!: Scene;
  public camera!: Camera;
  public renderer!: Renderer;
  public loader!: Loader;
  public core!: Core;
  // public debug!: GUI;

  constructor(canvas?: HTMLCanvasElement) {
    if (App._instance) return App._instance;
    App._instance = this;

    // Setup
    this.canvas = canvas!;
    // this.debug = new GUI();
    this.sizes = new Sizes();
    this.timer = new Timer();
    this.scene = new Scene();
    this.camera = new Camera();
    this.renderer = new Renderer();
    this.loader = new Loader();
    this.core = new Core();

    this.renderer.init();

    // Events
    addEventListener('resize', () => {
      this._resize();
    });

    requestAnimationFrame(() => {
      this._update();
    });
  }

  private _resize() {
    this.camera.resize();
    this.renderer.resize();
    this.sizes.resize();
  }

  private _update() {
    this.camera.update();
    this.core.update();
    this.renderer.update();
    this.timer.update();

    requestAnimationFrame(() => {
      this._update();
    });
  }
}
