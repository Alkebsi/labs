export type RGBObject = {
    r: number;
    g: number;
    b: number;
};
export type RGBArray = [number, number, number];
export type ColorValue = string | number | RGBObject | RGBArray;
export type NormalizedRGB = {
    r: number;
    g: number;
    b: number;
};
type ColorKind = 'string' | 'number' | 'object' | 'array';
export interface ParsedColor {
    normalized: NormalizedRGB;
    kind: ColorKind;
    max: number;
}
export declare function normalizedToHex(c: NormalizedRGB): string;
export declare function parseColor(value: ColorValue, explicitMax?: number): ParsedColor | null;
export declare function applyColor(target: ColorValue, normalized: NormalizedRGB, kind: ParsedColor['kind'], max: number): ColorValue;
export {};
//# sourceMappingURL=color.d.ts.map