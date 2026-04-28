import { TextureLoader } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export default class Loader {
  gltfLoader = new GLTFLoader();
  textureLoader = new TextureLoader();

  constructor() {}
}
