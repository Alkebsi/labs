import type Controller from '../../core/Controller';
export default class Row<O extends object, K extends keyof O> {
    elementContainer: HTMLDivElement;
    element: HTMLDivElement;
    labelContainer: HTMLDivElement;
    label: HTMLLabelElement;
    control: HTMLDivElement;
    constructor(container: HTMLElement, controller: Controller<O, K>);
}
//# sourceMappingURL=Row.d.ts.map