/**
 * Decide how many decimals to show in a numeric input for readability.
 * - if step is in (0,1) and has exactly 1 significant decimal -> 1 decimal
 * - else if value < 0 -> 1 decimal
 * - otherwise -> 2 decimals
 */
export declare const displayDecimals: (v: number, s: number) => 1 | 2;
/**
 * Round a value to the nearest multiple of `step` and trim to the
 * step's significant decimal places to avoid floating-point artifacts.
 */
export declare const roundToStep: (value: number, step: number) => number;
/**
 * Return an explicit step value, defaulting to 0.01 when undefined.
 */
export declare const getStep: (s?: number) => number;
//# sourceMappingURL=math.d.ts.map