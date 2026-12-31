import{B as e,i as t}from"./node-utils-C6c-U09T.js";import{t as n}from"./controllers-DcUC90yF.js";import{Ar as r,Di as i,g as a,jr as o,kr as s,oi as c}from"./options-model-g1quuUeT.js";import{C as l}from"./color-utils-CgffuQww.js";import{t as u,x as d}from"./layers-BfH8EJ-D.js";import{n as f,t as p}from"./brush-circle-BBu1G_Ih.js";import{t as m}from"./drag-D0_6nXWx.js";import{t as h}from"./dialog-BGHaf-ct.js";import{n as g,t as _}from"./map-pointer-Cf6zH0Xs.js";import{f as v}from"./app-qdxBEmce.js";import{t as y}from"./status-line-2RqaakxJ.js";import{t as b}from"./toasts-BWfgyVDa.js";import{t as x}from"./brush-utils-B5xtY9tr.js";import{O as S,i as C}from"./index-GMZ7MzOX.js";import{a as w,t as T}from"./relief-previews-ECDuSZTv.js";var E=null,D=0,O=()=>`<option value="">${C(`Default (style)`)}</option>`+s.sets.map(e=>`<option value="${e}">${c[e]}</option>`).join(``),k=e=>s.types.flatMap(({type:t,label:n,variants:r})=>l(1,r+1).map(r=>{let i=s.symbolId({type:t,variant:r},e);return w(i,` data-type="${t}" data-variant="${r}" data-symbol="${i}" data-tip="${C(`Select {{icon}}`,{icon:n})}"`)})).join(``),A=()=>t(`reliefEditorSet`).value||styles.relief.options.set;function j(e){let n=e.dataset.type;if(!n)return null;let r=t(`reliefEditorSet`).value;return s.ref(n,Number(e.dataset.variant)||1,r||void 0)}function M(e,t){return!t||`type`in e&&s.symbolId(e,styles.relief.options.set)===t}function N(){h.destroy(`reliefEditor`);let e={Size:`${C(`Size`)}:`,Radius:`${C(`Radius`)}:`,Spacing:`${C(`Spacing`)}:`},r=(t,n,r,i,a,o=!1)=>`
    <div id="relief${t}Div" class="reliefRow" data-tip="${n}"${o?` hidden`:``}>
      <div class="reliefEditorLabel">${e[t]}</div>
      <input id="relief${t}" type="range" min="${r}" max="${i}" value="${a}" />
      <input id="relief${t}Number" type="number" min="${r}" value="${a}" />
    </div>`,i=`<div id="reliefEditor" class="dialog">
    <style>
      #reliefEditor { display: flex; flex-direction: column; gap: 4px; }
      #reliefEditor > div { width: auto; }
      #reliefEditor [hidden] { display: none !important; }
      #reliefEditor .reliefRow { display: flex; align-items: center; gap: 4px; }
      #reliefEditor .reliefEditorLabel { flex: none; width: 4em; font-style: italic; }
      #reliefEditor .reliefRow input[type="range"] { flex: 1; min-width: 0; }
      #reliefEditor .reliefRow input[type="number"] { flex: none; width: 4em; }
      #reliefEditor .reliefSet { display: flex; align-items: center; gap: 4px; margin-left: auto; min-width: 0; }
      #reliefEditor .reliefSet .reliefEditorLabel { width: auto; }
      #reliefEditorSet { min-width: 0; }
      #reliefIconsDiv { display: grid; grid-template-columns: repeat(auto-fill, minmax(36px, 1fr)); gap: 3px; }
      #reliefSetIcons { display: contents; }
      #reliefIconsSeletionAny { text-anchor: middle; dominant-baseline: central; font-size: 12px; }
      #reliefBottom { margin: 6px 0 0 6px; }
      #reliefIconsDiv svg {
        box-sizing: border-box;
        width: 100%;
        height: auto;
        aspect-ratio: 1;
        padding: 3px;
        background-color: #e7e6e4;
        border: 1px solid #a9a9a9;
        border-radius: 2px;
        cursor: pointer;
      }
      #reliefIconsDiv svg:hover { border-color: #5c5c5c; background-color: #eef6fb; }
      #reliefIconsDiv svg.pressed { border-color: #b3352c; background-color: #f2f2f2; }
    </style>
    <div id="reliefTools" class="reliefRow">
      <div class="reliefEditorLabel">${C(`Mode`)}:</div>
      <button id="reliefIndividual" data-tip="${C(`Edit individual selected icon`)}" class="icon-info pressed"></button>
      <button id="reliefBulkAdd" data-tip="${C(`Place icons in a bulk`)}" class="icon-brush"></button>
      <button id="reliefBulkRemove" data-tip="${C(`Remove icons in a bulk`)}" class="icon-eraser"></button>
      <label class="reliefSet" data-tip="${C(`Relief set the icons are drawn in: the style's, or one pinned for the icon`)}">
        <span class="reliefEditorLabel">${C(`Set`)}:</span>
        <select id="reliefEditorSet">${O()}</select>
      </label>
    </div>
    ${r(`Size`,C(`Set icon size for individual icon or for bulk placement`),2,50,5)}
    ${r(`Radius`,C(`Set brush radius for icons placement on deletion`),1,100,15,!0)}
    ${r(`Spacing`,C(`Set spacing between relief icons`),2,20,5,!0)}
    <div id="reliefIconsDiv" data-tip="${C(`Select icon`)}">
      <div id="reliefSetIcons"></div>
      <svg id="reliefIconsSeletionAny" hidden viewBox="0 0 40 40" data-tip="${C(`Select any type of icons`)}"><text x="20" y="20">${C(`Any`)}</text></svg>
    </div>
    <div id="reliefBottom">
      <button id="reliefEditStyle" data-tip="${C(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="reliefEditRules" data-tip="${C(`Edit the relief rules: hills, mountains and other relief placed by elevation`)}" class="icon-mountain"></button>
      <button id="reliefPickIcon" data-tip="${C(`Select own your own relief icon`)}" class="icon-plus"></button>
      <button id="reliefCopy" data-tip="${C(`Copy selected relief icon`)}" class="icon-clone"></button>
      <button id="reliefMoveFront" data-tip="${C(`Move selected relief icon to front`)}" class="icon-level-up"></button>
      <button id="reliefMoveBack" data-tip="${C(`Move selected relief icon back`)}" class="icon-level-down"></button>
      <button
        id="reliefRemove"
        data-tip="${C(`Remove selected relief icon or icon type`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>
  </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,i);for(let e of document.querySelectorAll(`#reliefEditor .reliefRow input[type=range]`)){let n=t(`${e.id}Number`);e.addEventListener(`input`,()=>n.value=e.value),n.addEventListener(`input`,()=>e.value=n.value)}t(`reliefIndividual`).addEventListener(`click`,R),t(`reliefBulkAdd`).addEventListener(`click`,z),t(`reliefBulkRemove`).addEventListener(`click`,H),t(`reliefSize`).addEventListener(`input`,W),t(`reliefSizeNumber`).addEventListener(`input`,W),t(`reliefEditorSet`).addEventListener(`change`,G),t(`reliefIconsDiv`).addEventListener(`click`,e=>{let t=e.target.closest(`svg`);t&&q.call(t)}),t(`reliefEditStyle`).addEventListener(`click`,()=>void n.StyleEditor.open(`relief`)),t(`reliefEditRules`).addEventListener(`click`,()=>void n.ReliefRulesEditor.open()),t(`reliefPickIcon`).addEventListener(`click`,J),t(`reliefCopy`).addEventListener(`click`,X),t(`reliefMoveFront`).addEventListener(`click`,()=>Z(`front`)),t(`reliefMoveBack`).addEventListener(`click`,()=>Z(`back`)),t(`reliefRemove`).addEventListener(`click`,Q)}function P(e){let t=$(g(e.sourceEvent));if(!t)return;let[n,r]=_(e),i=t.x-n,a=t.y-r;e.on(`drag`,e=>{let[n,r]=_(e);t.x=S(i+n,2),t.y=S(a+r,2),d.redraw()})}function F(e){let n=t(`reliefIconsDiv`);if(n.querySelectorAll(`svg.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),!E)return;let r=s.symbolId(E,e);n.querySelector(`svg[data-symbol="${r}"]`)?.classList.add(`pressed`)}function I(){if(!E)return;let e=S(E.s*styles.relief.options.size);t(`reliefSize`).value=t(`reliefSizeNumber`).value=String(e)}function L(e){t(`reliefSizeDiv`).hidden=!e.size,t(`reliefRadiusDiv`).hidden=!e.radius,t(`reliefSpacingDiv`).hidden=!e.spacing,t(`reliefIconsSeletionAny`).toggleAttribute(`hidden`,!e.any)}function R(){t(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),t(`reliefIndividual`).classList.add(`pressed`),L({size:!0,radius:!1,spacing:!1,any:!1}),f(),I(),v(),e(`#viewbox`).call(m().filter(e=>!e.ctrlKey&&!e.button&&$(g(e))!==null).on(`start`,P)),y.unpin(`reliefBrush`)}function z(){t(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),t(`reliefBulkAdd`).classList.add(`pressed`),L({size:!0,radius:!0,spacing:!0,any:!1});let n=t(`reliefIconsDiv`);n.querySelector(`svg.pressed`)?.id===`reliefIconsSeletionAny`&&(t(`reliefIconsSeletionAny`).classList.remove(`pressed`),n.querySelector(`svg[data-type]`)?.classList.add(`pressed`)),e(`#viewbox`).style(`cursor`,`crosshair`).call(m().on(`start`,V)).on(`touchmove mousemove`,B),y.pin(`reliefBrush`,C(`Drag to place relief icons within radius`))}function B(e){let n=_(e),r=+t(`reliefRadiusNumber`).value;p(n[0],n[1],r)}function V(e){let n=t(`reliefIconsDiv`).querySelector(`svg.pressed`),a=n&&j(n);if(!a){b(C(`Select icon`),`error`);return}let o=+t(`reliefRadiusNumber`).value,c=+t(`reliefSpacingNumber`).value,u=+t(`reliefSizeNumber`).value,f=styles.relief.options.size,m=i(pack.relief.map(({x:e,y:t,s:n})=>[e+n/2,t+n/2])),h=x(o/2,(e,t)=>{l(Math.ceil(o/10)).forEach(()=>{let n=Math.PI*2*Math.random(),i=o*Math.random(),l=e+i*Math.cos(n),d=t+i*Math.sin(n);if(m.find(l,d,c)||pack.cells.h[r.findCell(l,d)]<20)return;let p=S(u/f/2*(Math.random()*.4+.8),2);m.add([l,d]),s.insert({...a,x:S(l-p,2),y:S(d-p,2),s:S(p*2,2)})})}),[g,v]=_(e),y=!1;e.on(`drag`,function(e){let[t,n]=_(e);p(t,n,o),y||(y=!0,h.moveTo(g,v)),h.moveTo(t,n),d.redraw()})}function H(){t(`reliefTools`).querySelectorAll(`button.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),t(`reliefBulkRemove`).classList.add(`pressed`),L({size:!1,radius:!0,spacing:!1,any:!0}),e(`#viewbox`).style(`cursor`,`crosshair`).call(m().on(`start`,U)).on(`touchmove mousemove`,B),y.pin(`reliefBrush`,C(`Drag to remove relief icons in radius`))}function U(e){let n=t(`reliefIconsDiv`).querySelector(`svg.pressed`);if(!n){b(C(`Select icon`),`error`);return}let r=+t(`reliefRadiusNumber`).value,a=n.dataset.symbol,s=i();for(let e of pack.relief)M(e,a)&&s.add([e.x+e.s/2,e.y+e.s/2,e]);let c=x(r/2,(e,t)=>{let n=o(e,t,r,s);if(!n.length)return;let i=new Set(n.map(e=>e[2]));for(let e of n)s.remove(e);pack.relief=pack.relief.filter(e=>!i.has(e)),E&&i.has(E)&&(E=null),d.redraw()}),[l,u]=_(e),f=!1;e.on(`drag`,function(e){let[t,n]=_(e);p(t,n,r),f||(f=!0,c.moveTo(l,u)),c.moveTo(t,n)})}function W(){if(!E||!t(`reliefIndividual`).classList.contains(`pressed`))return;let e=+t(`reliefSizeNumber`).value/styles.relief.options.size,n=(e-E.s)/2;E.s=e,E.x=S(E.x-n,2),E.y=S(E.y-n,2),d.redraw()}function G(){if(E&&`type`in E&&t(`reliefIndividual`).classList.contains(`pressed`)){let e=t(`reliefEditorSet`).value;e?E.set=e:delete E.set,d.redraw()}K()}async function K(){let e=++D,n=t(`reliefSetIcons`);n.replaceChildren();let r=A();try{if(await a.retry(s.iconSetId(r)),e!==D||!n.isConnected)return;n.innerHTML=k(r),F(r),await T(n,r)}catch{}}function q(){if(!this.classList.contains(`pressed`)&&(t(`reliefIconsDiv`).querySelectorAll(`svg.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),this.classList.add(`pressed`),t(`reliefIndividual`).classList.contains(`pressed`)&&E)){let e=j(this);if(!e)return;Y({...e,x:E.x,y:E.y,s:E.s})}}function J(){if(!E)return void b(C(`Please select a relief icon on the map`),`error`);let e=E;n.IconPicker.open({current:`icon`in e?e.icon:``,live:!0,onPick:t=>{if(!E)return;let{x:n,y:r,s:i}=e;Y(t?{icon:t,x:n,y:r,s:i}:e),F(A())}})}function Y(e){let t=pack.relief.indexOf(E);t>=0&&(pack.relief[t]=e),E=e,d.redraw()}function X(){if(!E)return;let{x:e,y:t}=E;do e-=3,t-=3;while(pack.relief.some(n=>n.x===e&&n.y===t));let n={...E,x:e,y:t};pack.relief.push(n),E=n,d.redraw()}function Z(e){if(!E)return;let t=pack.relief.indexOf(E);t<0||(pack.relief.splice(t,1),e===`front`?pack.relief.push(E):pack.relief.unshift(E),d.redraw())}function Q(){let e=t(`reliefTools`).querySelector(`button.pressed`)?.id===`reliefIndividual`,n=t(`reliefIconsDiv`).querySelector(`svg.pressed`)?.dataset.symbol,r=e?new Set(E?[E]:[]):new Set(pack.relief.filter(e=>M(e,n))),i=e?C(`Are you sure you want to remove the icon?`):n?C(`Are you sure you want to remove all {{icon}} icons ({{icons}})?`,{icon:n,icons:r.size}):C(`Are you sure you want to remove all icons ({{icons}})?`,{icons:r.size});h.confirm({title:C(`Remove`),message:i,confirm:C(`Remove`),onConfirm:()=>{pack.relief=pack.relief.filter(e=>!r.has(e)),E=null,d.redraw(),h.close(`reliefEditor`)}})}function $(e){let t=e?.closest(`[data-layer=relief] > use`)?.dataset.id;return t&&d.getIcon(t)||null}function ee(){D++,u.get(`relief`).find()?.classList.remove(`draggable`),E=null,f(),v(),y.unpin(`reliefBrush`),h.destroy(`reliefEditor`)}var te={open:function(e){options.app.mode||(h.closeAll(`.stable`),u.show(`relief`),E=$(e),u.get(`relief`).getEl().classList.add(`draggable`),N(),R(),t(`reliefEditorSet`).value=E&&`set`in E&&E.set||``,K(),I(),h.open(`reliefEditor`,{title:C(`Edit Relief Icons`),width:`27em`,position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:ee}))}};export{te as ReliefEditor};