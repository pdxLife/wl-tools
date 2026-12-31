import{E as e,O as t,a as n,i as r,k as i}from"./node-utils-C6c-U09T.js";import{F as a}from"./app-qdxBEmce.js";import{t as o}from"./dialog-BGHaf-ct.js";import{c as s}from"./color-utils-CgffuQww.js";import{T as c,i as l}from"./index-GMZ7MzOX.js";var u=`colorPicker`,d=Array.from({length:12},(e,n)=>t(n*30,.7,.7).formatHex()),f=[0,1,2,3,4,5,6,8,9,11].map(e=>`hatch${e}`),p={size:{min:25,max:1e3,unit:`%`},angle:{min:0,max:180,unit:`°`}},m=[`hex`,`rgb`,`hsl`],h=`hex`,g=window.EyeDropper,_=`
  #${u} { padding: .6em; }
  #${u} > div { width: auto; }
  #${u} button { margin: 0; }
  #${u} svg { pointer-events: none; }
  #${u} .area { position: relative; height: 12em; border: 1px solid #9b9b9b; cursor: crosshair; touch-action: none;
    background: linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, var(--hue)); }
  #${u} .handle { position: absolute; width: .7em; height: .7em; margin: -.45em; border: 1px solid #fff; outline: 1px solid #000; pointer-events: none; }
  #${u} .controls, #${u} .fields { display: flex; align-items: center; gap: .4em; margin-top: .6em; }
  #${u} .controls button svg { display: block; width: 1em; height: 1em; fill: currentColor; }
  #${u} .preview { flex: none; width: 1.75em; height: 1.75em; box-sizing: border-box; border: 1px solid #9b9b9b; }
  #${u} .hue { flex: 1; min-width: 0; height: .8em; border: 1px solid #9b9b9b;
    background: linear-gradient(to right, #f00, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00); }
  #${u} .inputs { display: flex; flex: 1; gap: .4em; }
  #${u} .inputs label { display: grid; flex: 1; min-width: 0; }
  #${u} .inputs label > * { grid-area: 1 / 1; }
  #${u} .inputs input { width: 100%; padding: .2em 2.2em .2em .4em; -moz-appearance: textfield; }
  #${u} .inputs input::-webkit-inner-spin-button, #${u} .inputs input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  #${u} .inputs span { align-self: center; justify-self: end; padding-right: .5em; font-size: .9em; opacity: .6; pointer-events: none; }
  #${u} .swatches { display: grid; grid-template-columns: repeat(12, 1fr); gap: .3em; margin-top: .6em; padding-top: .6em; border-top: 1px solid #0000001a; }
  #${u} .swatch { aspect-ratio: 1; padding: 0; border: 1px solid #9b9b9b; background: none; }
  #${u} .swatch:hover { border-color: #000; }
  #${u} .swatch.selected { outline: 2px solid var(--dark-solid); outline-offset: 1px; }
  #${u} .swatches:not(.expanded) .extra { display: none; }
  #${u} .expand { padding: 0; }
  #${u} .swatches svg, #${u} .preview svg { display: block; width: 100%; height: 100%; }
  #${u} .patterns { position: absolute; }
  #${u} .option { display: grid; grid-column: 1 / -1; grid-template-columns: 5em 1fr 1em; align-items: center; gap: .4em; }
  #${u} .option slider-input { display: flex; gap: .4em; }
  #${u} .option input[type=range] { flex: 1; min-width: 0; }
  #${u} .option input[type=number] { width: 4.5em; }
  #${u} .hatches .swatch:not([data-hatch=""]) svg { background: var(--background, none); }
  #${u} .background { display: flex; align-items: center; gap: .4em; }
  #${u} .background input { width: 3em; height: 1.5em; padding: 0; }
`,v=`<svg viewBox="0 0 16 16"><path d="M13.4 2.6a2 2 0 0 0-2.8 0L8.9 4.3 8.2 3.6 7.1 4.7l.7.7L2.5 10.7V13.5h2.8l5.3-5.3.7.7 1.1-1.1-.7-.7 1.7-1.7a2 2 0 0 0 0-2.8ZM4.7 12H4v-.7l5-5 .7.7Z"/></svg>`;function y(){o.close(u)}function b(e){let t=a.bases(),n=t.map(e=>a.recolor(e,`picker-${e.id}`,{color:`currentColor`}).outerHTML).join(``),r=(t,n)=>{let{min:r,max:i,unit:a}=p[t];return`<label class="option extra">${n}
      <slider-input data-option="${t}" min="${r}" max="${i}" step="1" value="${e[t]}"></slider-input><span>${a}</span>
    </label>`},i=(e,t,n,r=!1)=>`<button class="swatch${r?` extra`:``}" ${e} data-tip="${n}"><svg><rect width="100%" height="100%" fill="${t}" /></svg></button>`,o=d.map(e=>i(`data-color="${e}"`,e,l(`Click to fill with the color`))),s=e=>i(`data-hatch="${e}"`,`url(#picker-${e})`,l(`Click to fill with the hatching {{hatching}}`,{hatching:e}),!f.includes(e)),c=t.map(({id:e})=>e).filter(e=>!f.includes(e));return`<div id="${u}" class="dialog">
    <style>${_}</style>
    <svg class="patterns" width="0" height="0"><defs>${n}<pattern id="picker-current" /></defs></svg>
    <div class="area" data-tip="${l(`Drag to set saturation and brightness`)}"><div class="handle"></div></div>
    <div class="controls">
      <button class="eyedropper" data-tip="${l(`Pick a color from the screen`)}">${v}</button>
      <span class="preview" data-tip="${l(`Current fill`)}"><svg><rect width="100%" height="100%" /></svg></span>
      <input class="hue" type="range" min="0" max="360" step="1" data-tip="${l(`Set hue`)}" />
      <button class="random icon-shuffle" data-tip="${l(`Pick a random color`)}"></button>
    </div>
    <div class="fields">
      <div class="inputs"></div>
      <button class="format icon-resize-vertical" data-tip="${l(`Switch color format`)}"></button>
    </div>
    <div class="swatches">${o.join(``)}</div>
    <div class="swatches hatches">
      ${i(`data-hatch=""`,``,l(`Click to fill with the color`))}${f.map(s).join(``)}
      <button class="expand"></button>${c.map(s).join(``)}
      ${r(`size`,l(`Tile size`))}${r(`angle`,l(`Rotation`))}
      <div class="option extra">${l(`Background`)}
        <span class="background">
          <input type="color" data-tip="${l(`Click to change`)}" /><button class="icon-cancel" data-tip="${l(`Clear`)}"></button>
        </span>
      </div>
    </div>
  </div>`}function x(e,n){if(h===`hex`)return[{label:`HEX`,value:e}];if(h===`rgb`){let{r:t,g:n,b:r}=i(e);return[{label:`R`,value:t,max:255},{label:`G`,value:n,max:255},{label:`B`,value:r,max:255}]}let{s:r,l:a}=t(e);return[{label:`H`,value:Math.round(n),max:360},{label:`S`,value:Math.round((r||0)*100),max:100},{label:`L`,value:Math.round(a*100),max:100}]}function S({label:e,value:t,max:n}){return`<label><input ${n?`type="number" min="0" max="${n}"`:`type="text" maxlength="7"`} value="${t}" spellcheck="false" autocomplete="off" /><span>${e}</span></label>`}function C(e){if(h===`hex`)return/^#?([\da-f]{3}|[\da-f]{6})$/i.test(e[0])?w(`#${e[0].replace(`#`,``)}`):``;let n=e.map(Number),r=h===`rgb`?[255,255,255]:[360,100,100];if(e.some(e=>e===``)||n.some((e,t)=>!(e>=0&&e<=r[t])))return``;let[a,o,s]=n;return h===`rgb`?i(a,o,s).formatHex():t(a,o/100,s/100).formatHex()}function w(t){return e(t)?.formatHex()||``}function T(e,t,n){let r=r=>{let i=(r+e/60)%6;return(n-n*t*Math.max(0,Math.min(i,4-i,1)))*255};return i(r(5),r(3),r(1)).formatHex()}function E(e){let{r:t,g:n,b:r}=i(e),[a,o,s]=[t/255,n/255,r/255],c=Math.max(a,o,s),l=c-Math.min(a,o,s);return{h:(l?c===a?((o-s)/l+6)%6:c===o?(s-a)/l+2:(a-o)/l+4:NaN)*60,s:c?l/c:0,v:c}}var D={open:function(e,t){y();let i=a.parse(e),_=i?.hatch??``,v={size:i?.size??100,angle:i?.angle??0},D={color:i?.color||w(e)||d[0],background:i?.background??``},{h:O,s:k,v:A}=E(D.color);Number.isNaN(O)&&(O=0),r(`dialogs`).insertAdjacentHTML(`beforeend`,b(v));let j=r(u),M=e=>j.querySelector(e),[N,P,F,I,L,R,z,B,V,H]=[M(`.area`),M(`.handle`),M(`.hue`),M(`.preview rect`),M(`.inputs`),M(`.patterns`),M(`[data-hatch=""] rect`),M(`.hatches`),M(`.background input`),M(`.background button`)],U=(e=!0)=>{let t=T(O,k,A);N.style.setProperty(`--hue`,T(O,1,1)),Object.assign(P.style,{left:`${k*100}%`,top:`${(1-A)*100}%`,background:t}),F.value=String(Math.round(O)),R.style.color=D.color,B.style.setProperty(`--background`,D.background||`none`);let r=_&&n(_),i=r&&a.recolor(r,`picker-current`,{...D,...v});i&&M(`#picker-current`).replaceWith(i),I.setAttribute(`fill`,i?`url(#picker-current)`:D.color),z.setAttribute(`fill`,D.color);for(let e of B.querySelectorAll(`.option input`))e.disabled=!_;if(V.value=D.background||`#ffffff`,H.disabled=!_||!D.background,e){let e=L.querySelectorAll(`input`);x(t,O).forEach((t,n)=>{e[n].value=String(t.value)})}for(let e of j.querySelectorAll(`[data-color]`))e.classList.toggle(`selected`,e.dataset.color===t);for(let e of j.querySelectorAll(`[data-hatch]`))e.classList.toggle(`selected`,e.dataset.hatch===_)},W=(e=!0)=>{D.color=T(O,k,A);let n=_?a.fill({hatch:_,...D,...v}):D.color;U(e),a.ensure(n),t(n)},G=(e,t=!0)=>{let n=E(e);Number.isNaN(n.h)||(O=n.h),[k,A]=[n.s,n.v],W(t)};V.addEventListener(`input`,()=>{D.background=V.value,W()}),H.addEventListener(`click`,()=>{D.background=``,W()});let K=e=>{let{left:t,top:n,width:r,height:i}=N.getBoundingClientRect();k=c((e.clientX-t)/r,0,1),A=1-c((e.clientY-n)/i,0,1),W()};N.addEventListener(`pointerdown`,e=>{N.setPointerCapture(e.pointerId),K(e)}),N.addEventListener(`pointermove`,e=>{N.hasPointerCapture(e.pointerId)&&K(e)}),F.addEventListener(`input`,()=>{O=F.valueAsNumber,W()});for(let e of j.querySelectorAll(`.option slider-input`)){let t=e.dataset.option,{min:n,max:r}=p[t];e.addEventListener(`input`,i=>{let a=Math.round(e.valueAsNumber);i.target===e&&a>=n&&a<=r&&(v[t]=a,W())}),e.addEventListener(`change`,()=>{e.value=String(v[t])})}L.addEventListener(`input`,()=>{let e=Array.from(L.querySelectorAll(`input`),e=>e.value.trim()),t=C(e);t&&(G(t,!1),h===`hsl`&&(O=Number(e[0])%360,U(!1)))}),L.addEventListener(`change`,()=>U());let q=()=>{L.innerHTML=x(T(O,k,A),O).map(S).join(``)};M(`.format`).addEventListener(`click`,()=>{h=m[(m.indexOf(h)+1)%m.length],q()}),M(`.random`).addEventListener(`click`,()=>G(s()));let J=M(`.eyedropper`);g?J.addEventListener(`click`,async()=>{let e=await new g().open().then(e=>w(e.sRGBHex)).catch(()=>``);e&&j.isConnected&&G(e)}):J.remove(),j.addEventListener(`click`,e=>{let t=e.target.closest(`.swatch`);t?.dataset.color?G(t.dataset.color):t?.dataset.hatch!==void 0&&(_=t.dataset.hatch,W())});let Y=M(`.expand`),X=e=>{B.classList.toggle(`expanded`,e),Y.className=`expand ${e?`icon-up-open`:`icon-down-open`}`,Y.dataset.tip=l(e?`Show only the basic hatchings`:`Show all hatchings`)};Y.addEventListener(`click`,()=>X(!B.classList.contains(`expanded`))),X(!!_&&(!f.includes(_)||v.size!==100||!!v.angle||!!D.background)),q(),U(),o.open(u,{title:l(`Color Picker`),width:`26em`,position:{my:`center`,at:`center`,of:`svg`},onClose:()=>a.sync()})},close:y};export{D as ColorPicker};