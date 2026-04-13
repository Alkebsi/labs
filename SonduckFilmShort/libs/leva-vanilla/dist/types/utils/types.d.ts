import type Controller from '../core/Controller';
export type KeysOfType<T, V> = {
    [P in keyof T]: T[P] extends V ? P : never;
}[keyof T];
export type ActionKeys<T> = KeysOfType<T, (...args: unknown[]) => unknown>;
export interface ControllerInternals<O extends object, K extends keyof O> {
    onOptionsChange(fn: () => void): void;
    getName(): string | undefined;
    key: K;
}
export declare function internalsOf<O extends object, K extends keyof O>(controller: Controller<O, K>): ControllerInternals<O, K>;
//# sourceMappingURL=types.d.ts.map