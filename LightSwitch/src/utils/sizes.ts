export default class Sizes {
  public width: number = window.innerWidth;
  public height: number = window.innerHeight;
  public pixelRatio: number = window.devicePixelRatio;

  constructor() {
    this.resize();

    window.addEventListener('resize', () => {
      this.resize();
    });
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.pixelRatio = window.devicePixelRatio;
  }
}
