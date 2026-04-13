import Controller from './Controller';
export default class NumericController<O extends object, K extends keyof O> extends Controller<O, K> {
    minValue?: number;
    maxValue?: number;
    stepValue?: number;
    set(value: O[K]): void;
    min(value: number): this;
    max(value: number): this;
    step(value: number): this;
}
//# sourceMappingURL=NumericController.d.ts.map