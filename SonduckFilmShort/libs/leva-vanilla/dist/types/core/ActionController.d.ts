import Controller from './Controller';
export default class ActionController<O extends object, K extends keyof O> extends Controller<O, K> {
    trigger(): void;
}
//# sourceMappingURL=ActionController.d.ts.map