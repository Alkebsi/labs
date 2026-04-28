export default class Timer {
  private _start: number = Date.now();
  public current: number = this._start;
  public elapsed: number = 0;
  public delta: number = 16;

  update() {
    const currentTime = Date.now();
    this.delta = currentTime - this.current;
    this.current = currentTime;
    this.elapsed = this.current - this._start;
  }
}
