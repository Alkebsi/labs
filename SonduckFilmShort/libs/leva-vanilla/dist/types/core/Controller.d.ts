export default class Controller<O extends object, K extends keyof O> {
    protected object: O;
    protected key: K;
    protected listeners: Set<(value: O[K]) => void>;
    protected optionListeners: Set<() => void>;
    protected nameValue?: string;
    constructor(object: O, key: K);
    get(): O[K];
    set(value: O[K]): void;
    onChange(fn: (value: O[K]) => void): this;
    name(name: string): this;
    protected getName(): string | undefined;
    protected emit(value: O[K]): void;
    protected onOptionsChange(fn: () => void): void;
    protected emitOptions(): void;
    destroy(): void;
    listen(): void;
    refresh(): void;
}
//# sourceMappingURL=Controller.d.ts.map