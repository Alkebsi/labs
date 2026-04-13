import GUIContainer from './GUIContainer';
export default class Folder extends GUIContainer {
    private wrapper;
    private content;
    private _heightAnim?;
    private _iconAnim?;
    constructor(parent: HTMLElement, name: string);
    addFolder(name: string): Folder;
    private _toggle;
    close(): void;
    destroy(): void;
}
//# sourceMappingURL=Folder.d.ts.map