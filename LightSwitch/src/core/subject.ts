import {
  AdditiveBlending,
  Group,
  LinearFilter,
  LinearMipMapLinearFilter,
  Mesh,
  MeshBasicMaterial,
  MeshBasicNodeMaterial,
  MultiplyBlending,
  NearestFilter,
  PlaneGeometry,
  SRGBColorSpace,
} from 'three/webgpu';
import App from '../app';
import {
  offFragment,
  onFragment,
  erFragment,
  suFragment,
  textsTexture,
  stateUniform,
} from '../shaders/text';
import { circlesFragment, circlesTexture } from '../shaders/circles';
import { shadowsFragment, shadowsTexture } from '../shaders/shadows';
import gsap from 'gsap';

export default class Subject {
  private _app = new App();
  private _scene = this._app.scene.instance;
  private _loader = this._app.loader;
  private _renderer = this._app.renderer;
  private _lineXPos = 1.37;
  private _switchGroup: Group | null = null;
  private _shadowA: Mesh | null = null;
  private _shadowB: Mesh | null = null;
  private _lightA: Mesh | null = null;
  private _lightB: Mesh | null = null;

  state = false;

  private _switchMaterial: MeshBasicMaterial;
  private _switchLightTexture = this._loader.textureLoader.load(
    './textures/switch.webp'
  );
  private _switchDarkTexture = this._loader.textureLoader.load(
    './textures/dark_switch.webp'
  );

  private _groundMaterial: MeshBasicMaterial;
  private _groundLightTexture = this._loader.textureLoader.load(
    './textures/ground.webp'
  );
  private _groundDarkTexture = this._loader.textureLoader.load(
    './textures/dark_ground.webp'
  );

  constructor() {
    this._renderer.setToneMapping(false);
    this._setModel();
    this._setTextures();
    this._setInteractiveLine();

    this._switchLightTexture.flipY = false;
    this._switchLightTexture.colorSpace = SRGBColorSpace;
    this._switchDarkTexture.flipY = false;
    this._switchDarkTexture.colorSpace = SRGBColorSpace;

    this._groundLightTexture.flipY = false;
    this._groundLightTexture.colorSpace = SRGBColorSpace;
    this._groundLightTexture.minFilter = LinearMipMapLinearFilter;
    this._groundLightTexture.magFilter = LinearFilter;

    this._groundDarkTexture.flipY = false;
    this._groundDarkTexture.colorSpace = SRGBColorSpace;
    this._groundDarkTexture.minFilter = LinearMipMapLinearFilter;
    this._groundDarkTexture.magFilter = LinearFilter;

    shadowsTexture.value = this._switchLightTexture;

    this._switchMaterial = new MeshBasicMaterial({
      map: this._switchLightTexture,
      color: 'white',
    });
    this._groundMaterial = new MeshBasicMaterial({
      map: this._groundLightTexture,
      color: 'white',
      dithering: true,
    });

    window.addEventListener('click', () => {
      this.state = !this.state;
      this._animate();
    });
  }

  private _animate() {
    if (this._switchGroup) {
      gsap.to(this._switchGroup.rotation, {
        x: this.state ? 0.266 : 0,
        duration: 1,
        ease: 'power2.in',
        overwrite: true,
        onComplete: () => {
          this._switchMaterial.map = this.state
            ? this._switchDarkTexture
            : this._switchLightTexture;
          this._groundMaterial.map = this.state
            ? this._groundDarkTexture
            : this._groundLightTexture;

          this._renderer.setToneMapping(this.state);

          stateUniform.value = Number(!this.state);

          if (this._shadowA) this._shadowA.visible = !this.state;
          if (this._shadowB) this._shadowB.visible = !this.state;
          if (this._lightA) this._lightA.visible = this.state;
          if (this._lightB) this._lightB.visible = this.state;
        },
      });
    }

    const common = { duration: 1, ease: 'power2.in', overwrite: true };

    if (this._shadowA) {
      gsap.to(this._shadowA.rotation, { y: this.state ? -0.48 : 0, ...common });
    }
    if (this._shadowB) {
      gsap.to(this._shadowB.rotation, { y: this.state ? 0 : 0.35, ...common });
      gsap.to(this._shadowB.position, { z: this.state ? 0 : 0.45, ...common });
    }
    if (this._lightA) {
      const s = this.state ? 0.5 : 1;
      gsap.to(this._lightA.scale, { x: s, y: s, z: s, ...common });
    }
    if (this._lightB) {
      const s = this.state ? 1 : 0.5;
      gsap.to(this._lightB.scale, { x: s, y: s, z: s, ...common });
    }
  }

  private _setTextures() {
    this._loader.textureLoader.load('./textures/text.webp', (data) => {
      data.minFilter = LinearMipMapLinearFilter;
      data.magFilter = LinearFilter;
      textsTexture.value = data;
    });
    this._loader.textureLoader.load('./textures/circles.webp', (data) => {
      data.minFilter = NearestFilter;
      circlesTexture.value = data;
    });
  }

  private _setModel() {
    const shadowsMaterial = new MeshBasicNodeMaterial({
      colorNode: shadowsFragment,
      transparent: true,
      depthWrite: false,
      blending: MultiplyBlending,
      premultipliedAlpha: true,
    });

    this._loader.gltfLoader.load('./models/scene.glb', (data) => {
      data.scene.traverse((obj) => {
        if (!(obj instanceof Mesh)) return;

        switch (obj.name) {
          case 'ground':
            obj.material = this._groundMaterial;
            const su = new Mesh(
              new PlaneGeometry(),
              new MeshBasicNodeMaterial({
                colorNode: suFragment,
                transparent: true,
                depthWrite: false,
              })
            );
            su.position.set(this._lineXPos - 0.05, 0, 2.2);
            su.rotation.set(-Math.PI * 0.5, 0, 0);
            su.scale.setScalar(0.6);
            su.renderOrder = 1;

            const er = new Mesh(
              new PlaneGeometry(),
              new MeshBasicNodeMaterial({
                colorNode: erFragment,
                transparent: true,
                depthWrite: false,
              })
            );
            er.position.set(this._lineXPos, -0.01, -2.4);
            er.rotation.set(-Math.PI * 0.5, 0, 0);
            er.scale.setScalar(0.6);
            er.renderOrder = 1;

            this._scene.add(obj.clone(), su, er);
            break;

          case 'switch':
            const on = new Mesh(
              new PlaneGeometry(),
              new MeshBasicNodeMaterial({
                colorNode: onFragment,
                transparent: true,
              })
            );
            on.position.set(0, 0.462, 1.7);
            on.rotation.set(-(Math.PI * 0.5) - 0.265, 0, 0);
            on.scale.setScalar(0.9);

            const off = new Mesh(
              new PlaneGeometry(),
              new MeshBasicNodeMaterial({
                colorNode: offFragment,
                transparent: true,
              })
            );
            off.position.set(0, 0.01, -1.7);
            off.rotation.set(-Math.PI * 0.5, 0, 0);
            off.scale.setScalar(0.9);

            obj.material = this._switchMaterial;
            this._switchGroup = new Group();
            this._switchGroup.add(obj.clone(), on, off);
            this._switchGroup.renderOrder = 4;
            this._scene.add(this._switchGroup);
            break;

          case 'shadow_a':
            this._shadowA = obj.clone();
            this._shadowA.material = shadowsMaterial;
            this._shadowA.renderOrder = 2;
            this._scene.add(this._shadowA);
            break;

          case 'shadow_b':
            this._shadowB = obj.clone();
            this._shadowB.position.set(this._shadowB.position.x, -0.001, 0.45);
            this._shadowB.rotation.y = 0.35;
            this._shadowB.material = shadowsMaterial;
            this._shadowB.renderOrder = 2;
            this._scene.add(this._shadowB);
            break;

          case 'light_a':
            this._lightA = obj.clone();
            this._lightA.position.y = -0.005;
            this._lightA.renderOrder = 2;
            this._lightA.material = new MeshBasicMaterial({
              map: this._switchDarkTexture,
              depthWrite: false,
              blending: AdditiveBlending,
            });
            this._lightA.visible = false;
            this._scene.add(this._lightA);
            break;

          case 'light_b':
            this._lightB = obj.clone();
            this._lightB.renderOrder = 2;
            this._lightB.material = new MeshBasicMaterial({
              map: this._switchDarkTexture,
              depthWrite: false,
              blending: AdditiveBlending,
            });
            this._lightB.visible = false;
            this._scene.add(this._lightB);
            break;
        }
      });
    });
  }

  private _setInteractiveLine() {
    const geoScale = 0.07;
    const geo = new PlaneGeometry();
    geo.rotateX(-Math.PI * 0.5);
    geo.scale(geoScale, geoScale, geoScale);
    geo.translate(this._lineXPos, -0.001, -2);
    const mat = new MeshBasicNodeMaterial({
      colorNode: circlesFragment,
      transparent: true,
      depthWrite: false,
    });

    for (let i = 0; i < 19; i++) {
      const mesh = new Mesh(geo, mat);
      mesh.position.z = i * 0.21;
      mesh.renderOrder = 1;
      this._scene.add(mesh);
    }
  }

  public update() {}
}
