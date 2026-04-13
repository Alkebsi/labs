(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode(':root{--leva-colors-elevation1: #292d39;--leva-colors-elevation2: #181c20;--leva-colors-elevation3: #373c4b;--leva-colors-accent1: #0066dc;--leva-colors-accent2: #007bff;--leva-colors-accent3: #3c93ff;--leva-colors-highlight1: #535760;--leva-colors-highlight2: #8c92a4;--leva-colors-highlight3: #fefefe;--leva-colors-rootText: #79787d;--leva-colors-vivid1: #ffcc00;--leva-colors-folderWidgetColor: var(--leva-colors-highlight2);--leva-colors-folderTextColor: var(--leva-colors-highlight3);--leva-colors-toolTipBackground: var(--leva-colors-highlight3);--leva-colors-toolTipText: var(--leva-colors-elevation2);--leva-radii-xs: 2px;--leva-radii-sm: 3px;--leva-radii-lg: 10px;--leva-borderWidths-root: 0px;--leva-borderWidths-input: 1px;--leva-borderWidths-focus: 1px;--leva-borderWidths-hover: 1px;--leva-borderWidths-active: 1px;--leva-borderWidths-folder: 1px;--leva-space-xs: 3px;--leva-space-sm: 6px;--leva-space-md: 10px;--leva-space-rowGap: 7px;--leva-space-colGap: 7px;--leva-fonts-mono: ui-monospace, SFMono-Regular, Menlo, "Roboto Mono", monospace;--leva-fonts-sans: system-ui, sans-serif;--leva-fontSizes-root: 11px;--leva-fontSizes-toolTip: var(--leva-fontSizes-root);--leva-fontWeights-label: normal;--leva-fontWeights-folder: normal;--leva-fontWeights-button: normal;--leva-sizes-rootWidth: 280px;--leva-sizes-controlWidth: 160px;--leva-sizes-numberInputMinWidth: 38px;--leva-sizes-scrubberWidth: 8px;--leva-sizes-scrubberHeight: 16px;--leva-sizes-rowHeight: 24px;--leva-sizes-folderTitleHeight: 20px;--leva-sizes-checkboxSize: 16px;--leva-sizes-joystickWidth: 100px;--leva-sizes-joystickHeight: 100px;--leva-sizes-colorPickerWidth: var(--leva-sizes-controlWidth);--leva-sizes-colorPickerHeight: 100px;--leva-sizes-imagePreviewWidth: var(--leva-sizes-controlWidth);--leva-sizes-imagePreviewHeight: 100px;--leva-sizes-monitorHeight: 60px;--leva-sizes-titleBarHeight: 39px;--leva-shadows-level1: 0 0 9px 0 #00000088;--leva-shadows-level2: 0 4px 14px #00000033}.leva__header{display:flex;align-items:stretch;justify-content:space-between;height:var(--leva-sizes-titleBarHeight)}.leva__header--mode-grab{cursor:grab}.leva__icons{display:flex;align-items:center;justify-content:center;width:40px;-webkit-user-select:none;user-select:none;cursor:pointer}.leva__icons>svg>*{fill:var(--leva-colors-highlight1);transition:fill .25s}.leva__icons:hover>svg>*{fill:var(--leva-colors-highlight3)}.leva__icons--grab-icon{cursor:grab;flex:1 1 0%}.leva__icons--dropdown-icon>svg{transition:transform .35s}.leva__search{display:flex;align-items:center;position:relative;width:100%;height:0px;overflow:hidden;transition:height .25s;color:var(--leva-colors-highlight3);padding-left:var(--leva-space-md)}#leva__search-input{outline:none;font-weight:inherit;color:inherit;font-family:inherit;border:none;appearance:none;flex:1 1 0%;position:relative;height:30px;width:100%;background-color:transparent;font-size:10px;border-radius:var(--leva-radii-root)}#leva__search-input::placeholder{color:var(--leva-colors-highlight2)}.leva__base{--leva--titleBarHeight: var(--leva-sizes-titleBarHeight);display:block;box-sizing:border-box;font-family:var(--leva-fonts-mono);font-size:var(--leva-fontSizes-root);color:var(--leva-colors-rootText);background-color:var(--leva-colors-elevation1)}.leva__base--flat-false{border-radius:var(--leva-radii-lg);box-shadow:var(--leva-shadows-level1)}.leva__base--fill-false{position:fixed;top:10px;right:10px;z-index:1000;width:var(--leva-sizes-rootWidth)}.leva__base *{box-sizing:border-box}.leva__content-container{position:relative;background-color:var(--leva-colors-elevation2);border-radius:var(--leva-radii-lg);overflow:auto;max-height:calc(100vh - 20px - var(--leva--titleBarHeight));transition:height .3s}.leva__content{position:relative;display:grid;grid-template-columns:100%;row-gap:var(--leva-space-rowGap);padding:var(--leva-space-md) 0;opacity:1;transition:opacity .25s}.leva__row-container{padding-left:var(--leva-space-md);padding-right:var(--leva-space-md);opacity:1}.leva__row{position:relative;display:grid;z-index:100;row-gap:var(--leva-space-rowGap);grid-template-rows:minmax(var(--leva-sizes-rowHeight),max-content);align-items:center;grid-template-columns:auto var(--leva-sizes-controlWidth);column-gap:var(--leva-space-colGap);color:var(--leva-colors-highlight2)}.leva__label-container{display:flex;align-items:center;height:100%;position:relative;overflow:hidden}.leva__label{font-weight:var(--leva-fontWeights-label);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.leva__control{display:flex;align-items:center;position:relative;border-radius:var(--leva-radii-sm);overflow:hidden;color:inherit;height:var(--leva-sizes-rowHeight);background-color:var(--leva-colors-elevation3)}.leva__input{appearance:none;outline:none;font-size:inherit;font-weight:inherit;color:inherit;font-family:inherit;border:none;background-color:transparent;padding:0 var(--leva-space-sm);width:0px;min-width:0px;flex:1 1 0%;height:100%;overflow-clip-margin:0px!important;overflow:clip!important}.leva__input::selection{background-color:var(--leva-colors-accent2)}.leva__control:hover{box-shadow:inset 0 0 0 var(--leva-borderWidths-hover) var(--leva-colors-accent1)}.leva__control:focus-within{box-shadow:inset 0 0 0 var(--leva-borderWidths-hover) var(--leva-colors-accent2)}.leva__folder{--leva-colors-folderWidgetColor: #8c92a4;--leva-colors-folderTextColor: #fefefe;padding-left:var(--leva-space-md);padding-right:var(--leva-space-md);color:var(--leva-colors-folderTextColor);-webkit-user-select:none;user-select:none;cursor:pointer;font-weight:var(--leva-fontWeights-folder)}.leva__folder:not(:first-of-type){padding-top:var(--leva-space-sm);margin-top:var(--leva-space-md);border-top:var(--leva-borderWidths-folder) solid var(--leva-colors-elevation1)}.leva__folder:hover>.leva__folder-header>svg{opacity:1}.leva__folder:hover>.leva__folder-content:after{opacity:.6}.leva__folder-header{display:flex;align-items:center;color:var(--leva-colors-folderTextColor);-webkit-user-select:none;user-select:none;cursor:pointer;height:var(--leva-sizes-folderTitleHeight);font-weight:var(--leva-fontWeights-folder)}.leva__folder-header>svg{width:9px;margin-left:-4px;margin-right:4px;cursor:pointer;fill:var(--leva-colors-folderWidgetColor);opacity:.6;transition:opacity .2s}.leva__folder-content{padding:0;position:relative}.leva__folder-content:after{content:"";position:absolute;left:0;top:0;width:var(--leva-borderWidths-folder);height:100%;background-color:var(--leva-colors-folderWidgetColor);opacity:.4;transform:translate(-50%);transition:opacity .2s}.leva__folder-content .leva__row-container{padding-right:0}.leva__row--button{grid-template-columns:none;column-gap:none}.leva__input--button{color:var(--leva-colors-highlight3);background-color:var(--leva-colors-accent2);cursor:pointer}.leva__input--button:hover{box-shadow:inset 0 0 0 var(--leva-borderWidths-hover) var(--leva-colors-accent3)}.leva__input--checkbox{display:none}.leva__control--checkbox-parent{background:transparent}.leva__control--checkbox-parent:hover,.leva__control--checkbox-parent:focus-within{box-shadow:none}.leva__input--checkbox-label{position:relative;display:flex;align-items:center;justify-content:center;-webkit-user-select:none;user-select:none;cursor:pointer;height:var(--leva-sizes-checkboxSize);width:var(--leva-sizes-checkboxSize);background-color:var(--leva-colors-elevation3);border-radius:var(--leva-radii-sm)}.leva__input--checkbox-label:hover{box-shadow:inset 0 0 0 var(--leva-borderWidths-hover) var(--leva-colors-accent1)}.leva__input--checkbox-label>svg{display:none;width:90%;height:90%;stroke:var(--leva-colors-highlight3)}.leva__input--checkbox:checked+.leva__input--checkbox-label>svg{display:block}.leva__input--checkbox:checked+.leva__input--checkbox-label{background-color:var(--leva-colors-accent2)}.leva__control--color-parent{position:relative;display:grid;grid-template-columns:var(--leva-sizes-rowHeight) auto;column-gap:var(--leva-space-colGap);align-items:center;background:transparent}.leva__control--color-parent:hover,.leva__control--color-parent:focus-within{box-shadow:none}.leva__input--fake-color{width:100%;height:100%;padding:0;margin:0;border-radius:var(--leva-radii-sm);cursor:pointer}.leva__input--color-picker{position:absolute;top:0;left:0;opacity:0}.leva__input--select{position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;color:#000}.leva__input--title{display:flex;align-items:center;width:100%;height:var(--leva-sizes-rowHeight);background-color:var(--leva-colors-elevation3);border-radius:var(--leva-radii-sm);padding:0 var(--leva-space-sm);cursor:pointer}.leva__control--select-parent:hover,.leva__control--select-parent:focus-within{box-shadow:none}.leva__control--select-parent svg{position:absolute;top:50%;right:var(--leva-space-md);fill:currentcolor;pointer-events:none;transform:scale(.8) translateY(-50%)}.leva__input::-webkit-outer-spin-button,.leva__input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.leva__input--number,.leva__input--slider{appearance:textfield;-moz-appearance:textfield;text-align:right;padding-left:0}.leva__control--slider-parent{position:relative;display:grid;grid-template-columns:auto var(--leva-sizes-numberInputMinWidth);column-gap:var(--leva-space-colGap);align-items:center;background:transparent}.leva__control--slider-parent:hover,.leva__control--slider-parent:focus-within{box-shadow:none}.leva__slider{-webkit-user-drag:none;-webkit-user-select:none;user-select:none;--percent: 0%;--raw-x: 0;position:relative;display:flex;align-items:center;height:100%;cursor:pointer;touch-action:none}.leva__slider:active{cursor:ew-resize}.leva__slider--track{position:relative;width:100%;height:2px;border-radius:var(--leva-radii-xs);background-color:var(--leva-colors-elevation1)}.leva__slider--progress{left:0;right:calc(100% - var(--percent));position:absolute;height:100%;background-color:var(--leva-colors-accent2)}.leva__slider--thumb{-webkit-user-drag:none;-webkit-user-select:none;user-select:none;left:calc(var(--percent) - (var(--raw-x) * 8px));position:absolute;width:var(--leva-sizes-scrubberWidth);height:var(--leva-sizes-scrubberHeight);border-radius:var(--leva-radii-xs);box-shadow:0 0 0 2px var(--leva-colors-elevation2);background-color:var(--leva-colors-accent2);cursor:pointer;will-change:left}.leva__number--stepper{-webkit-user-drag:none;-webkit-user-select:none;user-select:none;height:100%;display:flex;align-items:center;justify-content:center;position:relative;padding:0 var(--leva-space-xs);font-size:.8em;touch-action:none;cursor:ew-resize;margin-right:calc(var(--leva-space-xs) * -1);text-transform:uppercase;opacity:.3}.leva__number--stepper:hover{opacity:1}.leva__number--stepper-dragging{background-color:var(--leva-colors-accent2)}')),document.head.appendChild(e)}}catch(o){console.error("vite-plugin-css-injected-by-js",o)}})();
const G = (
  /* html */
  `
  <svg width="12" height="8" viewBox="0 0 9 5" xmlns="http://www.w3.org/2000/svg" tyle="transform: rotate(0deg);">
    <path d="M3.8 4.4c.4.3 1 .3 1.4 0L8 1.7A1 1 0 007.4 0H1.6a1 1 0 00-.7 1.7l3 2.7z"></path>
  </svg>
`
), J = (
  /* html */
  `
  <svg width="20" height="10" viewBox="0 0 28 14" xmlns="http://www.w3.org/2000/svg">
    <circle cx="2" cy="2" r="2"></circle>
    <circle cx="14" cy="2" r="2"></circle>
    <circle cx="26" cy="2" r="2"></circle>
    <circle cx="2" cy="12" r="2"></circle>
    <circle cx="14" cy="12" r="2"></circle>
    <circle cx="26" cy="12" r="2"></circle>
  </svg>
`
), Q = (
  /* html */
  `
  <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 0 20 20">
    <path d="M9 9a2 2 0 114 0 2 2 0 01-4 0z"></path>
    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a4 4 0 00-3.446 6.032l-2.261 2.26a1 1 0 101.414 1.415l2.261-2.261A4 4 0 1011 5z" clip-rule="evenodd"></path>
  </svg>
`
), Z = (
  /* html */
  `
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
  </svg>
`
), A = {
  downArrow: G,
  grab: J,
  search: Q,
  checkbox: Z
};
class S {
  elementContainer = document.createElement("div");
  element = document.createElement("div");
  labelContainer = document.createElement("div");
  label = document.createElement("label");
  control = document.createElement("div");
  constructor(e, t) {
    const n = t, i = String(n.key);
    this.elementContainer.className = "leva__row-container", this.element.className = "leva__row", this.labelContainer.className = "leva__label-container", this.label.className = "leva__label", this.control.className = "leva__control", this.label.textContent = i, this.label.htmlFor = i, this.labelContainer.appendChild(this.label), this.element.append(this.labelContainer, this.control), this.elementContainer.appendChild(this.element), e.appendChild(this.elementContainer);
  }
}
const U = (s) => {
  if (!isFinite(s) || s === 0) return 0;
  const e = String(s), t = e.match(/e-(\d+)$/);
  return t ? parseInt(t[1], 10) : e.indexOf(".") >= 0 ? e.split(".")[1].replace(/0+$/, "").length : 0;
}, $ = (s, e) => {
  const t = U(e);
  return e > 0 && e < 1 && t === 1 || s < 0 ? 1 : 2;
}, X = (s, e) => {
  if (!isFinite(s) || !isFinite(e) || e === 0) return s;
  const t = Math.round(s / e) * e, n = U(e);
  return Number(t.toFixed(n));
}, I = (s) => s === void 0 ? 0.01 : s;
class ee {
  constructor(e, t) {
    const n = t.minValue !== void 0 && t.maxValue !== void 0, i = document.createElement("input");
    i.className = "leva__input", i.value = String(t.get()), i.autocomplete = "off", i.spellcheck = !1;
    const o = t;
    i.name = String(o.key), i.id = String(o.key);
    const a = () => {
      i.type = "number", n ? i.classList.add("leva__input--slider") : i.classList.add("leva__input--number"), t.minValue !== void 0 && (i.min = String(t.minValue)), t.maxValue !== void 0 && (i.max = String(t.maxValue)), i.step = String(I(t.stepValue));
    };
    a(), i.oninput = () => {
      t.set(Number(i.value));
    };
    const r = document.createElement("div");
    r.className = "leva__slider";
    const l = document.createElement("div");
    l.className = "leva__slider--track";
    const h = document.createElement("div");
    h.className = "leva__slider--progress";
    const m = document.createElement("div");
    m.className = "leva__slider--thumb", l.append(h), r.append(l, m);
    const c = document.createElement("div");
    c.className = "leva__number--stepper", c.innerHTML = "V";
    const g = new S(e, t);
    if (n) {
      g.control.classList.add("leva__control--slider-parent");
      const u = g.control.cloneNode();
      u.classList.replace(
        "leva__control--slider-parent",
        "leva__control--secondary-number"
      ), u.appendChild(i), g.control.append(r, u);
    } else
      g.control.classList.add("leva__control--number-parent"), g.control.append(c, i);
    o.onOptionsChange(a), o.onOptionsChange(() => {
      g.label.textContent = o.getName() || String(o.key);
    }), c.onpointerdown = () => {
      c.requestPointerLock(), c.classList.add("leva__number--stepper-dragging");
      const u = 0.1;
      let _ = 0;
      const v = (E) => {
        const b = I(t.stepValue), L = Number(t.get()), M = E.shiftKey ? 0.1 : 1, V = u * M;
        _ += E.movementX * V;
        const C = _ * b, k = X(L + C, b);
        k !== L && (t.set(k), _ = 0);
      }, w = () => {
        document.exitPointerLock(), c.classList.remove("leva__number--stepper-dragging"), document.removeEventListener("pointermove", v), document.removeEventListener("pointerup", w);
      };
      document.addEventListener("pointermove", v), document.addEventListener("pointerup", w);
    };
    const d = () => {
      document.pointerLockElement !== c && c.classList.remove("leva__number--stepper-dragging");
    };
    document.addEventListener("pointerlockchange", d);
    const p = (u, _) => {
      const v = _.getBoundingClientRect(), w = 5, E = v.width - w * 2, b = (L) => {
        const M = L.clientX - v.left - w, V = Math.min(Math.max(M / E, 0), 1), C = t.minValue ?? 0, k = t.maxValue ?? 1, H = I(t.stepValue), q = C + V * (k - C), T = H > 0 ? X(q, H) : q;
        t.set(T);
        const W = k - C === 0 ? 0 : (T - C) / (k - C), j = Math.min(Math.max(W, 0), 1);
        _.style.setProperty("--percent", `${j * 100}%`), _.style.setProperty("--raw-x", `${j}`);
        const Y = $(Number(T), H);
        i.value = Number(T).toFixed(Y);
      };
      _.setPointerCapture(u.pointerId), b(u), _.onpointermove = b, _.onpointerup = () => {
        _.releasePointerCapture(u.pointerId), _.onpointermove = null, _.onpointerup = null;
      };
    }, f = (u) => p(u, r);
    r.addEventListener("pointerdown", f);
    const x = t, y = x.destroy.bind(x);
    x.destroy = () => {
      r.removeEventListener("pointerdown", f), r.onpointermove = null, r.onpointerup = null, c.onpointerdown = null, document.removeEventListener("pointerlockchange", d), y();
    };
    const F = () => {
      const u = Number(t.get());
      if (!n) {
        const M = t.stepValue ?? 0.01, V = u < 0 ? 2 : $(u, M);
        i.value = u.toFixed(V);
        return;
      }
      const _ = t.minValue ?? 0, v = t.maxValue ?? 1, w = I(t.stepValue), E = v - _ === 0 ? 0 : (u - _) / (v - _), b = Math.min(Math.max(E, 0), 1);
      r.style.setProperty("--percent", `${b * 100}%`), r.style.setProperty("--raw-x", `${b}`);
      const L = $(u, w);
      i.value = u.toFixed(L);
    };
    t.onChange(F), F();
  }
}
function B(s) {
  return Math.min(1, Math.max(0, s));
}
function z(s) {
  return Number.isFinite(s.r) && Number.isFinite(s.g) && Number.isFinite(s.b);
}
function P(s) {
  return Math.round(B(s) * 255).toString(16).padStart(2, "0");
}
function D(s) {
  return "#" + P(s.r) + P(s.g) + P(s.b);
}
function te(s) {
  if (s = s.trim().replace("#", ""), !/^([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(s))
    return null;
  s.length === 3 && (s = s.split("").map((i) => i + i).join(""));
  const e = parseInt(s.slice(0, 2), 16) / 255, t = parseInt(s.slice(2, 4), 16) / 255, n = parseInt(s.slice(4, 6), 16) / 255;
  return { r: e, g: t, b: n };
}
function ne(s) {
  if (!Number.isFinite(s)) return null;
  const e = (s >> 16 & 255) / 255, t = (s >> 8 & 255) / 255, n = (s & 255) / 255;
  return { r: e, g: t, b: n };
}
function ie(s) {
  const e = s.match(/\d+(\.\d+)?/g);
  if (!e || e.length < 3) return null;
  const [t, n, i] = e.map(Number);
  return [t, n, i].some((o) => !Number.isFinite(o)) ? null : {
    r: B(t > 1 ? t / 255 : t),
    g: B(n > 1 ? n / 255 : n),
    b: B(i > 1 ? i / 255 : i)
  };
}
function O(s, e) {
  if (typeof s == "string") {
    const i = s.startsWith("#") ? te(s) : ie(s);
    return !i || !z(i) ? null : {
      normalized: i,
      kind: "string",
      max: 255
    };
  }
  if (typeof s == "number") {
    const i = ne(s);
    return i ? {
      normalized: i,
      kind: "number",
      max: 255
    } : null;
  }
  if (Array.isArray(s)) {
    if (s.length < 3) return null;
    const i = s.some((a) => a > 1) ? 255 : 1, o = {
      r: s[0] / i,
      g: s[1] / i,
      b: s[2] / i
    };
    return z(o) ? {
      normalized: o,
      kind: "array",
      max: i
    } : null;
  }
  const t = Object.values(s).some((i) => i > 1) ? 255 : 1, n = {
    r: s.r / t,
    g: s.g / t,
    b: s.b / t
  };
  return z(n) ? {
    normalized: n,
    kind: "object",
    max: t
  } : null;
}
function se(s, e, t, n) {
  const i = {
    r: B(e.r) * n,
    g: e.g * n,
    b: e.b * n
  };
  switch (t) {
    case "string":
      return D(e);
    case "number":
      return (Math.round(i.r) & 255) << 16 | (Math.round(i.g) & 255) << 8 | Math.round(i.b) & 255;
    case "array":
      return s[0] = i.r, s[1] = i.g, s[2] = i.b, s;
    case "object":
      return s.r = i.r, s.g = i.g, s.b = i.b, s;
  }
}
class oe {
  constructor(e, t) {
    const n = t, i = String(n.key), o = document.createElement("input"), a = document.createElement("input");
    o.type = "text", a.type = "color", o.className = "leva__input leva__input--color-text", a.className = "leva__input leva__input--color-picker", o.name = i, o.id = i, a.name = i, a.id = i + "_picker", o.autocomplete = "off", o.spellcheck = !1;
    const r = document.createElement("div");
    r.className = "leva__input leva__input--fake-color", r.onclick = () => {
      a.click();
    };
    const l = new S(e, t);
    l.control.classList.add("leva__control--color-parent");
    const h = l.control.cloneNode();
    h.classList.replace(
      "leva__control--color-parent",
      "leva__control--color-text"
    ), h.appendChild(o), l.control.append(a, r, h);
    const m = () => {
      const c = D(t.normalized);
      o.value !== c && (o.value = c), a.value !== c && (a.value = c), r.style.setProperty("background", a.value);
    };
    m(), a.oninput = () => {
      const c = O(a.value);
      c && t.setNormalized(c.normalized);
    }, o.onchange = () => {
      const c = O(o.value);
      if (!c) {
        o.value = D(t.normalized);
        return;
      }
      t.setNormalized(c.normalized);
    }, t.onChange(() => {
      t.refreshFromValue(), m();
    }), n.onOptionsChange(() => {
      l.label.textContent = n.getName() || i;
    });
  }
}
class ae {
  constructor(e, t) {
    const n = document.createElement("input");
    n.type = "checkbox";
    const i = t;
    n.className = "leva__input", n.classList.toggle("leva__input--checkbox"), n.name = String(i.key), n.id = String(i.key);
    const o = document.createElement("label");
    o.className = "leva__input--checkbox-label", o.innerHTML = A.checkbox, n.checked = !!t.get(), n.oninput = () => {
      t.set(n.checked);
    };
    const a = new S(e, t);
    a.control.classList.add("leva__control--checkbox-parent"), a.control.append(n), o.htmlFor = String(i.key), a.control.append(o), i.onOptionsChange(() => {
      a.label.textContent = i.getName() || String(i.key);
    });
  }
}
class re {
  constructor(e, t) {
    const n = document.createElement("input");
    n.className = "leva__input", n.classList.add("leva__input--text"), n.value = String(t.get()), n.autocomplete = "off", n.spellcheck = !1, n.oninput = () => {
      t.set(n.value);
    };
    const i = new S(e, t), o = t;
    n.name = String(o.key), n.id = String(o.key), i.control.append(n), o.onOptionsChange(() => {
      i.label.textContent = o.getName() || String(o.key);
    });
  }
}
class N {
  object;
  key;
  listeners = /* @__PURE__ */ new Set();
  optionListeners = /* @__PURE__ */ new Set();
  nameValue;
  constructor(e, t) {
    this.object = e, this.key = t;
  }
  get() {
    return this.object[this.key];
  }
  set(e) {
    this.object[this.key] = e, this.emit(e);
  }
  onChange(e) {
    return this.listeners.add(e), this;
  }
  name(e) {
    return this.nameValue = e, this.emitOptions(), this;
  }
  getName() {
    return this.nameValue;
  }
  emit(e) {
    this.listeners.forEach((t) => t(e));
  }
  onOptionsChange(e) {
    this.optionListeners.add(e);
  }
  emitOptions() {
    this.optionListeners.forEach((e) => e());
  }
  destroy() {
    this.listeners.clear(), this.optionListeners.clear();
  }
  listen() {
    const e = () => {
      this.refresh(), requestAnimationFrame(e);
    };
    e();
  }
  refresh() {
    this.emit(this.get());
  }
}
class ce extends N {
  options;
  setOptions(e) {
    return this.options = e, this.emitOptions(), this;
  }
}
class le {
  constructor(e, t) {
    const n = document.createElement("select");
    n.className = "leva__input", n.classList.add("leva__input--select");
    const i = t, o = String(i.key);
    n.name = o, n.id = o;
    const a = document.createElement("div");
    a.className = "leva__input--title";
    const r = new S(e, t);
    r.control.classList.add("leva__control--select-parent");
    const l = document.createElement("div");
    l.setAttribute("aria-hidden", "true"), l.innerHTML = A.downArrow, r.control.append(n, a, l);
    let h = [];
    const m = (d) => d ? Array.isArray(d) ? d.map((p) => ({
      label: String(p),
      value: p
    })) : Object.entries(d).map(([p, f]) => ({
      label: p,
      value: f
    })) : [], c = () => {
      n.innerHTML = "", h = m(t.options);
      for (const d of h) {
        const p = document.createElement("option");
        p.textContent = d.label, p.value = d.label, n.appendChild(p);
      }
      g();
    }, g = () => {
      const d = t.get(), p = h.find((f) => f.value === d);
      p && n.value !== p.label && (n.value = p.label), a.innerHTML = n.options[n.options.selectedIndex].value;
    };
    n.onchange = () => {
      const d = n.value, p = h.find((f) => f.label === d);
      p && t.set(p.value), a.innerHTML = n.options[n.options.selectedIndex].value;
    }, c(), i.onOptionsChange(c), i.onOptionsChange(() => {
      r.label.textContent = i.getName() || o;
    });
  }
}
class he extends N {
  trigger() {
    const e = this.object[this.key];
    typeof e == "function" && e.call(this.object);
  }
}
class de {
  constructor(e, t) {
    const n = document.createElement("input");
    n.className = "leva__input", n.classList.add("leva__input--button"), n.type = "button";
    const i = t, o = String(i.key);
    n.value = o, n.name = o, n.id = o;
    const a = new S(e, t);
    a.control.append(n), a.labelContainer.remove(), a.element.classList.add("leva__row--button"), n.disabled || (n.onclick = () => {
      t.trigger();
    });
  }
}
class ue extends N {
  minValue;
  maxValue;
  stepValue;
  set(e) {
    let t = Number(e);
    this.minValue !== void 0 && (t = Math.max(this.minValue, t)), this.maxValue !== void 0 && (t = Math.min(this.maxValue, t)), super.set(t);
  }
  min(e) {
    return this.minValue = e, this.emitOptions(), this;
  }
  max(e) {
    return this.maxValue = e, this.emitOptions(), this;
  }
  step(e) {
    return this.stepValue = e, this.emitOptions(), this;
  }
}
class me extends N {
  set(e) {
    super.set(e);
  }
}
class pe extends N {
  set(e) {
    super.set(!!e);
  }
}
class _e extends N {
  normalized;
  kind;
  max;
  constructor(e, t) {
    super(e, t);
    const n = O(this.get());
    if (!n) {
      this.normalized = { r: 0, g: 0, b: 0 }, this.kind = "string", this.max = 255;
      return;
    }
    this.normalized = n.normalized, this.kind = n.kind, this.max = n.max;
  }
  setNormalized(e) {
    this.normalized = e;
    const t = se(
      this.get(),
      e,
      this.kind,
      this.max
    );
    this.set(t);
  }
  refreshFromValue() {
    const e = O(this.get());
    e && (this.normalized = e.normalized, this.kind = e.kind, this.max = e.max);
  }
}
class K {
  container;
  controllers = [];
  isOpen = !0;
  constructor(e) {
    this.container = e;
  }
  add(e, t, n, i, o) {
    const a = e[t];
    if (n && typeof n == "object") {
      const r = new ce(e, t);
      return r.setOptions(n), new le(this.container, r), r;
    }
    switch (typeof a) {
      case "number": {
        const r = new ue(e, t);
        return r.minValue = n, r.maxValue = i, r.stepValue = o, new ee(this.container, r), this.controllers.push(r), r;
      }
      case "boolean": {
        const r = new pe(e, t);
        return new ae(this.container, r), this.controllers.push(r), r;
      }
      case "string": {
        const r = new me(e, t);
        return new re(this.container, r), this.controllers.push(r), r;
      }
      case "function": {
        const r = new he(e, t);
        return this.controllers.push(r), new de(this.container, r), r;
      }
      default:
        throw new Error(`failed to add ${a} from ${e}.`);
    }
  }
  addColor(e, t) {
    const n = new _e(e, t);
    return this.controllers.push(n), new oe(this.container, n), n;
  }
  close() {
    this.isOpen = !1;
  }
  update() {
    this.controllers.forEach((e) => e.refresh());
  }
  destroy() {
    this.controllers.forEach((e) => e.destroy()), this.container.remove();
  }
}
class R extends K {
  wrapper;
  content;
  _heightAnim;
  _iconAnim;
  constructor(e, t) {
    const n = document.createElement("div");
    n.className = "leva__folder";
    const i = document.createElement("div");
    i.className = "leva__folder-header";
    const o = document.createElement("div");
    o.textContent = t, i.innerHTML = A.downArrow, i.append(o);
    const a = document.createElement("div");
    a.className = "leva__content", a.classList.add("leva__folder-content"), n.appendChild(i), n.appendChild(a), e.appendChild(n), super(a), this.wrapper = n, this.content = a, i.onclick = () => this._toggle();
  }
  addFolder(e) {
    return new R(this.container, e);
  }
  _toggle(e) {
    const t = this.isOpen, n = e ? !1 : !t;
    this.isOpen = n;
    const i = this.content, o = this.wrapper.querySelector(".leva__folder-header")?.firstElementChild, a = i.getBoundingClientRect().height, r = window.getComputedStyle(i).opacity;
    let l = t ? 0 : -90;
    if (o) {
      const m = window.getComputedStyle(o).transform;
      if (m && m !== "none") {
        const c = m.split("(")[1].split(")")[0].split(",");
        l = Math.round(
          Math.atan2(parseFloat(c[1]), parseFloat(c[0])) * (180 / Math.PI)
        );
      }
    }
    if (i.getAnimations().forEach((h) => h.cancel()), this._iconAnim?.cancel(), this.isOpen) {
      i.style.display = "", i.style.overflow = "hidden";
      const h = i.scrollHeight;
      this._heightAnim = i.animate(
        [{ height: `${a}px` }, { height: `${h}px` }],
        { duration: e ? 0.1 : 350, easing: "ease", fill: "forwards" }
      ), i.animate([{ opacity: r }, { opacity: 1 }], {
        duration: e ? 0.1 : 350,
        delay: e ? 0 : 200,
        easing: "ease-out",
        fill: "both"
      }), this._heightAnim.onfinish = () => {
        this.isOpen && (i.style.height = "auto", i.style.overflow = "");
      }, o && (this._iconAnim = o.animate(
        [
          { transform: `rotate(${l}deg)` },
          { transform: "rotate(0deg)" }
        ],
        { duration: e ? 0.1 : 350, easing: "ease", fill: "forwards" }
      ));
    } else
      i.style.overflow = "hidden", this._heightAnim = i.animate(
        [
          { height: `${a}px`, opacity: r },
          { height: "0px", opacity: 0 }
        ],
        { duration: e ? 0.1 : 350, easing: "ease", fill: "forwards" }
      ), this._heightAnim.onfinish = () => {
        this.isOpen || (i.style.display = "none", i.style.height = "", i.style.opacity = "0"), i.style.overflow = "", this._heightAnim?.cancel();
      }, o && (this._iconAnim = o.animate(
        [
          { transform: `rotate(${l}deg)` },
          { transform: "rotate(-90deg)" }
        ],
        { duration: e ? 0.1 : 350, easing: "ease", fill: "forwards" }
      ));
  }
  close() {
    this._toggle(!0);
  }
  destroy() {
    super.destroy(), this.wrapper.remove();
  }
}
class ge extends K {
  folders = [];
  leva = document.createElement("div");
  _contentContainer = document.createElement("div");
  _heightAnim;
  _opacityAnim;
  _iconAnim;
  _searchAnim;
  _searchDebounce = 120;
  _searchDebounceId;
  _rowCache = [];
  _observer;
  _cacheRebuildId;
  _cacheDebounce = 50;
  _searchInput;
  _dropdownBtn = document.createElement("div");
  _grabBtn = document.createElement("div");
  _searchBtn = document.createElement("div");
  _search = document.createElement("div");
  _isSearchOpen = !1;
  constructor(e = document.body) {
    const t = document.createElement("div");
    t.id = "leva__root";
    const n = document.createElement("div");
    n.className = "leva__content", super(n), this._contentContainer.className = "leva__content-container", this._contentContainer.appendChild(n), this._createHeader(), this._createSearchBar(), this.leva.className = "leva__base", this.leva.classList.add("leva__base--fill-false"), this.leva.classList.add("leva__base--flat-false"), this.leva.appendChild(this._contentContainer), requestAnimationFrame(() => {
      this._contentContainer.style.setProperty("height", "auto");
    }), t.appendChild(this.leva), e.appendChild(t), this._manageDrag();
  }
  _createSearchBar() {
    this._search.className = "leva__search";
    const e = document.createElement("input");
    e.name = "leva__search-input", e.id = "leva__search-input", e.placeholder = "[Open filter with CMD+SHIFT+L]", this._searchInput = e, this._search.append(e), e.oninput = () => {
      window.clearTimeout(this._searchDebounceId), this._searchDebounceId = window.setTimeout(() => {
        const t = String(e.value || "").trim().toLowerCase(), n = this._rowCache;
        if (t === "") {
          n.forEach((a) => a.container.style.display = ""), this._contentContainer.querySelectorAll(".leva-folder").forEach((a) => a.style.display = ""), this._adjustContainerHeight(!0);
          return;
        }
        n.forEach((o) => {
          const r = (o.labelEl?.textContent || o.labelText || "").toLowerCase().includes(t);
          o.container.style.display = r ? "" : "none";
        }), Array.from(
          this._contentContainer.querySelectorAll(".leva-folder")
        ).forEach((o) => {
          const a = o.querySelector(".leva-folder-content");
          if (!a) return;
          const r = !!a.querySelector(
            '.leva__row-container:not([style*="display: none"])'
          ), l = !!a.querySelector(
            '.leva-folder:not([style*="display: none"])'
          );
          o.style.display = r || l ? "" : "none";
        }), this._adjustContainerHeight(!0);
      }, this._searchDebounce);
    }, this.leva.appendChild(this._search);
  }
  _manageDrag() {
    const e = this._grabBtn;
    e.style.touchAction = "none", e.style.cursor = "grab", e.addEventListener("pointerdown", (t) => {
      if (t.isPrimary === !1) return;
      t.preventDefault();
      const n = this.leva;
      if (!n) return;
      const i = n.getBoundingClientRect();
      n.style.position = "fixed", n.style.left = `${i.left}px`, n.style.top = `${i.top}px`, n.style.margin = "0";
      const o = t.clientX, a = t.clientY, r = i.left, l = i.top, h = i.width, m = i.height;
      try {
        e.setPointerCapture(t.pointerId);
      } catch {
      }
      let c = 0, g = 0, d = null;
      const p = () => {
        d = null, n.style.transform = `translate3d(${c}px, ${g}px, 0)`;
      }, f = (y) => {
        y.isPrimary !== !1 && (c = y.clientX - o, g = y.clientY - a, d == null && (d = requestAnimationFrame(p)));
      }, x = (y) => {
        if (y.isPrimary === !1) return;
        try {
          e.releasePointerCapture(y.pointerId);
        } catch {
        }
        d != null && (cancelAnimationFrame(d), d = null);
        const F = Math.round(r + c), u = Math.round(l + g), _ = Math.max(window.innerWidth - h, 0), v = Math.max(window.innerHeight - m, 0);
        n.style.transform = "", n.style.left = `${Math.min(Math.max(F, 0), _)}px`, n.style.top = `${Math.min(Math.max(u, 0), v)}px`, e.style.cursor = "grab", document.removeEventListener("pointermove", f), document.removeEventListener("pointerup", x);
      };
      document.addEventListener("pointermove", f), document.addEventListener("pointerup", x), e.style.cursor = "grabbing";
    });
  }
  _createHeader() {
    const e = document.createElement("div");
    e.className = "leva__header", e.classList.add("leva__header--mode-grab"), this._dropdownBtn.className = "leva__icons", this._dropdownBtn.classList.add("leva__icons--dropdown-icon"), this._dropdownBtn.classList.add("leva__icons--active-true"), this._dropdownBtn.innerHTML = A.downArrow, e.appendChild(this._dropdownBtn), this._grabBtn.className = "leva__icons", this._grabBtn.classList.add("leva__icons--grab-icon"), this._grabBtn.classList.add("leva__icons--active-true"), this._grabBtn.innerHTML = A.grab, e.appendChild(this._grabBtn), this._searchBtn.className = "leva__icons", this._searchBtn.classList.add("leva__icons--search-icon"), this._searchBtn.classList.add("leva__icons--active-true"), this._searchBtn.innerHTML = A.search, e.appendChild(this._searchBtn), this.leva.appendChild(e), this._headerInteractivity(), this._buildRowCache(), this._observer = new MutationObserver(() => {
      window.clearTimeout(this._cacheRebuildId), this._cacheRebuildId = window.setTimeout(
        () => this._buildRowCache(),
        this._cacheDebounce
      );
    }), this._observer.observe(this.container, {
      childList: !0,
      subtree: !0,
      characterData: !0
    }), document.addEventListener("keydown", (t) => {
      const n = (t.key || "").toLowerCase();
      (t.ctrlKey || t.metaKey) && t.shiftKey && n === "l" && (t.preventDefault(), this._openSearchAndFocus());
    });
  }
  _openSearchAndFocus() {
    this._isSearchOpen || this._searchBtn.click(), requestAnimationFrame(() => {
      this._searchInput?.focus(), this._searchInput?.select?.();
    });
  }
  _toggleContentState = (e) => {
    const t = this._contentContainer.firstElementChild, n = this._dropdownBtn.firstElementChild, i = this._contentContainer.getBoundingClientRect().height, o = window.getComputedStyle(t).opacity, a = window.getComputedStyle(n).transform;
    let r = this.isOpen ? 0 : -90;
    if (a && a !== "none") {
      const m = a.split("(")[1].split(")")[0].split(",");
      r = Math.round(
        Math.atan2(parseFloat(m[1]), parseFloat(m[0])) * (180 / Math.PI)
      );
    }
    this._heightAnim?.cancel(), this._opacityAnim?.cancel(), this._iconAnim?.cancel();
    const l = () => {
      const m = t.scrollHeight;
      this._contentContainer.style.overflow = "hidden", this._heightAnim = this._contentContainer.animate(
        [{ height: `${i}px` }, { height: `${m}px` }],
        { duration: e ? 0.1 : 350, easing: "ease", fill: "forwards" }
      ), this._opacityAnim = t.animate(
        [{ opacity: o }, { opacity: 1 }],
        {
          duration: e ? 0.1 : 350,
          delay: 200,
          easing: "ease-out",
          fill: "both"
        }
      ), this._iconAnim = n.animate(
        [
          { transform: `rotate(${r}deg)` },
          { transform: "rotate(0deg)" }
        ],
        { duration: e ? 0.1 : 350, easing: "ease", fill: "forwards" }
      ), this._heightAnim.onfinish = () => {
        this._contentContainer.style.height = "auto", this._contentContainer.style.overflow = "", this._heightAnim?.cancel();
      }, this.isOpen = !0;
    }, h = () => {
      this._contentContainer.style.overflow = "hidden", this._heightAnim = this._contentContainer.animate(
        [{ height: `${i}px` }, { height: "0px" }],
        {
          duration: e ? 0.1 : 350,
          easing: "ease",
          fill: "forwards"
        }
      ), this._opacityAnim = t.animate(
        [{ opacity: o }, { opacity: 0 }],
        {
          duration: e ? 0 : 250,
          delay: 0,
          easing: "ease-in",
          fill: "forwards"
        }
      ), this._iconAnim = n.animate(
        [
          { transform: `rotate(${r}deg)` },
          { transform: "rotate(-90deg)" }
        ],
        { duration: e ? 0.1 : 350, easing: "ease", fill: "forwards" }
      ), this._heightAnim.onfinish = () => {
        this._contentContainer.style.height = "0px", this._contentContainer.style.overflow = "", this._heightAnim?.cancel();
      }, this.isOpen = !1;
    };
    e || this.isOpen ? h() : l();
  };
  _headerInteractivity() {
    this._dropdownBtn.onclick = () => {
      this._toggleContentState();
    }, this._searchBtn.onclick = () => {
      const e = this._search.getBoundingClientRect().height;
      this._searchAnim?.cancel();
      const t = this._isSearchOpen ? 0 : 30;
      this._search.style.overflow = "hidden", this._searchAnim = this._search.animate(
        [{ height: `${e}px` }, { height: `${t}px` }],
        {
          duration: 350,
          easing: "ease",
          fill: "forwards"
        }
      ), this._searchAnim.onfinish = () => {
        this._search.style.height = `${t}px`, this._search.style.overflow = "";
      }, this._isSearchOpen = !this._isSearchOpen;
    };
  }
  // Adjust the main content container height to match internal content
  _adjustContainerHeight(e = !1) {
    if (!this.isOpen) return;
    const t = this._contentContainer.firstElementChild;
    if (!t) return;
    const n = this._contentContainer.clientHeight || 0;
    getComputedStyle(this._contentContainer).height === "auto" && (this._contentContainer.style.height = `${n}px`);
    const i = t.scrollHeight;
    if (n === i) {
      this._contentContainer.style.height = "auto";
      return;
    }
    this._heightAnim?.cancel(), this._heightAnim = this._contentContainer.animate(
      [{ height: `${n}px` }, { height: `${i}px` }],
      { duration: e ? 350 : 0, easing: "ease" }
    ), this._heightAnim.onfinish = () => {
      this._contentContainer.style.height = "auto", this._heightAnim?.cancel();
    };
  }
  _buildRowCache() {
    const e = Array.from(
      this.container.querySelectorAll(".leva__row-container")
    );
    this._rowCache = e.map((t) => {
      const n = t.querySelector(
        ".leva__label"
      );
      return {
        container: t,
        labelEl: n,
        labelText: String(n?.textContent || "")
      };
    });
  }
  close() {
    this._toggleContentState(!0);
  }
  addFolder(e) {
    return new R(this.container, e);
  }
}
export {
  ge as default
};
//# sourceMappingURL=leva-vanilla.js.map
