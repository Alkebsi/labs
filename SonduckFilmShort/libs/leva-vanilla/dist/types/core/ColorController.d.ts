import Controller from './Controller';
import { type NormalizedRGB, type ParsedColor } from '../utils/color';
export default class ColorController<O extends object, K extends keyof O> extends Controller<O, K> {
    normalized: NormalizedRGB;
    kind: ParsedColor['kind'];
    max: number;
    constructor(object: O, key: K);
    setNormalized(normalized: NormalizedRGB): void;
    refreshFromValue(): void;
}
//# sourceMappingURL=ColorController.d.ts.map