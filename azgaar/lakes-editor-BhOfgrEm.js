import{B as e,i as t}from"./node-utils-C6c-U09T.js";import{t as n}from"./controllers-DcUC90yF.js";import{E as r,Ht as i,Mi as a,Ni as o,Nt as s,Pt as c,sr as l,w as u,xn as d}from"./options-model-g1quuUeT.js";import{t as f}from"./styles-0VWegqzC.js";import{t as p}from"./layers-BfH8EJ-D.js";import{t as m}from"./dialog-BGHaf-ct.js";import{b as h,y as g}from"./app-qdxBEmce.js";import{t as _}from"./toasts-BWfgyVDa.js";import{i as v,k as y,r as b}from"./index-GMZ7MzOX.js";var x;function S(){m.destroy(`lakeEditor`);let e=`<div id="lakeEditor" class="dialog">
    <style>
      #lakeBody > div { padding: 0.1em; }
      #lakeBody div.label { display: inline-block; width: 7em; line-height: 1.65em; }
      #lakeBody input { display: inline-block; width: 7em; }
      #lakeBody select { min-width: 7em; }
    </style>
    <div id="lakeBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${v(`Name`)}:</div>
        <span id="lakeName"></span>
        ${g(`lakeNameEdit`)}
      </div>
      <div data-tip="${v(`Lake subtype. Generators read it: burgs cannot port on dry, frozen or lava lakes`)}">
        <div class="label">${v(`Subtype`)}:</div>
        <select id="lakeSubtype" data-tip="${v(`Select lake subtype`)}">
          ${r.map(e=>`<option value="${e}">${l[e]??e}</option>`).join(``)}
        </select>
      </div>
      <div data-tip="${b(v(`Rendering group: the svg group the lake is drawn in`),v(`Does not affect generation`))}">
        <div class="label" style="width: 4.8em">${v(`Group`)}:</div>
        <span id="lakeGroupRemove" data-tip="${v(`Remove`)}" class="icon-trash-empty pointer"></span>
        <span id="lakeGroupAdd" data-tip="${v(`Create a new group for the lake`)}" class="icon-plus pointer"></span>
        <select id="lakeGroup" data-tip="${v(`Select lake rendering group`)}"></select>
        <input id="lakeGroupName" placeholder="${v(`Group name`)}" data-tip="${v(`Provide a name for the new group`)}" style="display: none" />
        <span id="lakeEditStyle" data-tip="${v(`Edit style in Style Editor`)}" class="icon-brush pointer"></span>
      </div>
      <div data-tip="${v(`Lake tags (comma-separated)`)}">
        <div class="label" style="width: 4.8em">${v(`Tags`)}:</div>
        <input
          id="lakeTags"
          placeholder="${v(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${v(`Lake area in selected units`)}">
        <div class="label">${v(`Area`)}:</div>
        <span id="lakeArea"></span>
      </div>
      <div data-tip="${v(`Lake shore length in selected units`)}">
        <div class="label">${v(`Shore length`)}:</div>
        <span id="lakeShoreLength"></span>
      </div>
      <div data-tip="${v(`Lake elevation in selected units`)}">
        <div class="label">${v(`Elevation`)}:</div>
        <span id="lakeElevation"></span>
      </div>
      <div data-tip="${v(`Lake average depth in selected units`)}">
        <div class="label">${v(`Average depth`)}:</div>
        <span id="lakeAverageDepth"></span>
      </div>
      <div data-tip="${v(`Lake maximum depth in selected units`)}">
        <div class="label">${v(`Max depth`)}:</div>
        <span id="lakeMaxDepth"></span>
      </div>
      <div data-tip="${v(`Lake water supply. If supply > evaporation and there is an outlet, the lake water is fresh. If supply is very low, the lake becomes dry`)}">
        <div class="label">${v(`Supply`)}:</div>
        <span id="lakeFlux"></span>
      </div>
      <div data-tip="${v(`Evaporation from lake surface. If evaporation > supply, the lake water is saline. If difference is high, the lake becomes dry`)}">
        <div class="label">${v(`Evaporation`)}:</div>
        <span id="lakeEvaporation"></span>
      </div>
      <div data-tip="${v(`Number of lake inlet rivers`)}">
        <div class="label">${v(`Inlets`)}:</div>
        <span id="lakeInlets"></span>
      </div>
      <div data-tip="${v(`Lake outlet river`)}">
        <div class="label">${v(`Outlet`)}:</div>
        <span id="lakeOutlet"></span>
      </div>
    </div>
    <div id="lakeBottom">
      ${h(`lakeLegend`,v(`Edit free text notes (legend)`))}
    </div>
  </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`lakeNameEdit`).addEventListener(`click`,T),t(`lakeSubtype`).addEventListener(`change`,E),t(`lakeGroup`).addEventListener(`change`,A),t(`lakeGroupAdd`).addEventListener(`click`,j),t(`lakeGroupName`).addEventListener(`change`,M),t(`lakeGroupRemove`).addEventListener(`click`,N),t(`lakeEditStyle`).addEventListener(`click`,P),t(`lakeTags`).addEventListener(`change`,F),t(`lakeLegend`).addEventListener(`click`,I)}function C(){let e=+x.attr(`data-f`);return pack.features.find(t=>t.i===e)}function w(){let{cells:e,vertices:n,rivers:r}=pack,l=C();t(`lakeName`).textContent=l.name,t(`lakeSubtype`).value=l.subtype||`freshwater`,t(`lakeTags`).value=d.format(l.tags),t(`lakeArea`).textContent=`${y(s(l.area))} ${c()}`;let u=function(e){for(var t=-1,n=e.length,r=e[n-1],i,a,o=r[0],s=r[1],c=0;++t<n;)i=o,a=s,r=e[t],o=r[0],s=r[1],i-=o,a-=s,c+=Math.hypot(i,a);return c}(l.vertices.map(e=>n.p[e]));t(`lakeShoreLength`).textContent=`${y(u*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;let f=Array.from(e.i.filter(t=>e.f[t]===l.i)).map(t=>e.h[t]);t(`lakeElevation`).textContent=i(l.height),t(`lakeAverageDepth`).textContent=i(a(f)??0,!0),t(`lakeMaxDepth`).textContent=i(o(f)??0,!0),t(`lakeFlux`).textContent=String(l.flux),t(`lakeEvaporation`).textContent=String(l.evaporation);let p=l.inlets?.map(e=>r.find(t=>t.i===e)?.name),m=l.outlet?r.find(e=>e.i===l.outlet)?.name:`no`,h=t(`lakeInlets`);h.textContent=p?String(p.length):`no`,h.title=p?p.join(`, `):``,t(`lakeOutlet`).textContent=m??`no`}function T(){n.NameEditor.openPlace(`feature`,C().i,{owner:`lakeEditor`,onApply:e=>{t(`lakeName`).textContent=e}})}function E(){u.setSubtype(C().i,this.value)}var D=e=>e in f.defaults.lakes.groups,O=e=>pack.features.filter(t=>t?.type===`lake`&&t.group===e);function k(){let e=C().group,n=t(`lakeGroup`);n.options.length=0;for(let t of Object.keys(styles.lakes.groups))n.options.add(new Option(t,t,!1,t===e))}function A(){C().group=this.value,p.draw(`lakes`)}function j(){let e=t(`lakeGroupName`),n=t(`lakeGroup`);e.style.display===`none`?(e.style.display=`inline-block`,e.focus(),n.style.display=`none`):(e.style.display=`none`,n.style.display=`inline-block`)}function M(){if(!this.value){_(v(`Invalid group name`),`error`);return}let e=this.value.toLowerCase().replace(/ /g,`_`).replace(/[^\w\s]/gi,``);if(Object.hasOwn(styles.lakes.groups,e)){_(v(`Element with this name already exists. Provide a unique name`),`error`);return}if(Number.isFinite(+e.charAt(0))){_(v(`Group name should start with a letter`),`error`);return}let n=C(),r=n.group,i=styles.lakes.groups,a=t(`lakeGroup`);if(!D(r)&&O(r).length===1){let t=Object.entries(i);for(let[e]of t)delete i[e];for(let[n,a]of t)i[n===r?e:n]=a;a.selectedOptions[0].remove()}else i[e]=structuredClone(i[r]||i.freshwater);a.options.add(new Option(e,e,!1,!0)),n.group=e,p.draw(`lakes`),j(),t(`lakeGroupName`).value=``}function N(){let e=C().group;if(D(e)){_(v(`This is one of the default groups, it cannot be removed`),`error`);return}let n=O(e).length;m.confirm({title:v(`Remove`),message:b(v(`Are you sure you want to remove the group?`),v(`All lakes of the group ({{lakes}}) will be turned into Freshwater`,{lakes:n})),confirm:v(`Remove`),onConfirm:()=>{for(let t of O(e))t.group=`freshwater`;delete styles.lakes.groups[e],p.draw(`lakes`),t(`lakeGroup`).selectedOptions[0].remove(),t(`lakeGroup`).value=`freshwater`}})}function P(){n.StyleEditor.open(`lakes`,C().group)}function F(){let e=C();e&&(d.set(e,this.value),this.value=d.format(e.tags))}function I(){n.NotesEditor.open({type:`feature`,id:C().i})}function L(){m.destroy(`lakeEditor`),x=null}var R={open:function(t){options.app.mode||(m.closeAll(`.stable`),p.hide(`cells`),S(),x=e(t),w(),k(),m.open(`lakeEditor`,{title:v(`Edit Lake`),position:{my:`center top+20`,at:`top`,of:`svg`},onClose:L}))}};export{R as LakesEditor};