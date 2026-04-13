import type { SelectOptions } from '../core/SelectController';
import NumericController from '../core/NumericController';
import ValueController from '../core/ValueController';
import type Controller from '../core/Controller';
import ActionController from '../core/ActionController';
import SelectController from '../core/SelectController';
import ColorController from '../core/ColorController';
import type { KeysOfType, ActionKeys } from '../utils/types';
import type { ColorValue } from '../utils/color';
type BaseController = {
    refresh: () => void;
    destroy: () => void;
};
export default class GUIContainer {
    protected container: HTMLElement;
    protected controllers: BaseController[];
    protected isOpen: boolean;
    constructor(container: HTMLElement);
    add<O extends object, K extends keyof O>(object: O, key: K): O[K] extends string ? ValueController<O, K> : O[K] extends (...args: unknown[]) => unknown ? ActionController<O, Extract<K, ActionKeys<O>>> : O[K] extends number ? NumericController<O, K> : Controller<O, K>;
    add<O extends object, K extends keyof O>(object: O, key: K & (O[K] extends number ? K : never), min?: number, max?: number, step?: number): NumericController<O, K>;
    add<O extends object, K extends keyof O>(object: O, key: K, options: SelectOptions<O[K]>): SelectController<O, K>;
    addColor<O extends object, K extends KeysOfType<O, ColorValue>>(object: O, key: K): ColorController<O, K>;
    close(): void;
    update(): void;
    destroy(): void;
}
export {};
//# sourceMappingURL=GUIContainer.d.ts.map