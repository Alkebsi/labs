import {
  Scene,
  SRGBColorSpace,
  WebGPURenderer,
  RenderPipeline,
  ACESFilmicToneMapping,
} from 'three/webgpu';
import { mix, pass, toneMapping, uniform } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import App from '../app';

export default class Renderer {
  private _app: App;
  private _canvas: HTMLCanvasElement;
  private _sizes: any;
  private _scene: Scene;
  private _camera: any;
  private _pipeline!: RenderPipeline;
  private _tmIntensity = uniform(1.0);

  public instance!: WebGPURenderer;

  constructor() {
    this._app = new App();
    this._canvas = this._app.canvas;
    this._sizes = this._app.sizes;
    this._scene = this._app.scene.instance;
    this._camera = this._app.camera;

    this._setInstance();
  }

  private _setInstance() {
    this.instance = new WebGPURenderer({
      canvas: this._canvas,
      antialias: true,
      powerPreference: 'high-performance',
      forceWebGL: true,
      alpha: true,
    });

    this.instance.outputColorSpace = SRGBColorSpace;
    this.instance.setSize(this._sizes.width, this._sizes.height);
    this.instance.setPixelRatio(Math.min(this._sizes.pixelRatio, 2));
  }

  public async init() {
    await this.instance.init();
    this._setPipeline();
  }

  private _setPipeline() {
    this._pipeline = new RenderPipeline(this.instance);
    const scenePass = pass(this._scene, this._camera.instance);
    const sceneColor = scenePass.getTextureNode();

    const bloomPass = bloom(sceneColor, 0.8, 0.3, 0.8);
    const combined = sceneColor.add(bloomPass);

    const mapped = toneMapping(ACESFilmicToneMapping, 0.5, combined);

    this._pipeline.outputNode = mix(combined, mapped, this._tmIntensity);
  }

  public setToneMapping(active: boolean) {
    this._tmIntensity.value = active ? 1.0 : 0.0;
  }

  public resize() {
    this.instance.setSize(this._sizes.width, this._sizes.height);
    this.instance.setPixelRatio(Math.min(this._sizes.pixelRatio, 2));
  }

  public update() {
    if (this._pipeline) {
      this._pipeline.render();
    }
  }
}
