import '../styles/index.css';
import GUIContainer from './GUIContainer';
import Folder from './Folder';
export default class GUI extends GUIContainer {
    protected folders: Folder[];
    protected leva: HTMLDivElement;
    private _contentContainer;
    private _heightAnim?;
    private _opacityAnim?;
    private _iconAnim?;
    private _searchAnim?;
    private _searchDebounce;
    private _searchDebounceId?;
    private _rowCache;
    private _observer?;
    private _cacheRebuildId?;
    private _cacheDebounce;
    private _searchInput?;
    private _dropdownBtn;
    private _grabBtn;
    private _searchBtn;
    private _search;
    private _isSearchOpen;
    constructor(parent?: HTMLElement);
    private _createSearchBar;
    private _manageDrag;
    private _createHeader;
    private _openSearchAndFocus;
    private _toggleContentState;
    private _headerInteractivity;
    private _adjustContainerHeight;
    private _buildRowCache;
    close(): void;
    addFolder(name: string): Folder;
}
//# sourceMappingURL=GUI.d.ts.map