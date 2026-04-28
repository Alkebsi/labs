import GUI from 'leva-vanilla';

export default class Debug {
  public ui: GUI | null = null;

  constructor() {
    this.ui = new GUI();
    this.ui.close();
  }
}
