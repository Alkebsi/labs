import Subject from './subject';

export default class Core {
  public subject: Subject;

  constructor() {
    this.subject = new Subject();
  }

  public update() {
    this.subject.update();
  }
}
