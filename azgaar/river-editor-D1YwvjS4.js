import{B as e,a as t,i as n,o as r}from"./node-utils-C6c-U09T.js";import{t as i}from"./controllers-DcUC90yF.js";import{Ar as a,C as o,xn as s}from"./options-model-g1quuUeT.js";import{F as c,I as l,t as u}from"./layers-BfH8EJ-D.js";import{t as d}from"./dialog-BGHaf-ct.js";import{t as f}from"./drag-D0_6nXWx.js";import{b as p,y as m}from"./app-qdxBEmce.js";import{n as h,t as g}from"./control-points-CGm-vt0d.js";import{t as _}from"./status-line-2RqaakxJ.js";import{t as v}from"./toasts-BWfgyVDa.js";import{s as y}from"./common-utils-9bBtbVSY.js";import{O as b,f as x,i as S,r as C}from"./index-GMZ7MzOX.js";var w,T=!1;function E(){d.destroy(`riverEditor`);let e=`<div id="riverEditor" class="dialog">
    <style>
      #riverBody > div { padding: 0.1em; }
      #riverBody div.label,
      #riverBody input,
      #riverBody select { display: inline-block; width: 7em; }
      #riverBody div.label { line-height: 1.65em; }
    </style>
    <div id="riverBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${S(`Name`)}:</div>
        <span id="riverName"></span>
        ${m(`riverNameEdit`)}
      </div>
      <div data-tip="${S(`Type to change river type (e.g. fork, creek, river, brook, stream)`)}">
        <div class="label">${S(`Type`)}:</div>
        <input id="riverType" autocorrect="off" spellcheck="false" />
      </div>
      <div data-tip="${C(S(`Rendering group: the svg group the river is drawn in`),S(`Does not affect generation`))}">
        <div class="label">${S(`Group`)}:</div>
        <select id="riverGroup"></select>
        <span id="riverGroupEdit" data-tip="${S(`Edit river groups`)}" class="icon-pencil pointer"></span>
      </div>
      <div data-tip="${S(`River tags (comma-separated)`)}">
        <div class="label">${S(`Tags`)}:</div>
        <input
          id="riverTags"
          placeholder="${S(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${S(`Select parent river`)}">
        <div class="label">${S(`Mainstem`)}:</div>
        <select id="riverMainstem"></select>
      </div>
      <div data-tip="${S(`River drainage basin (watershed)`)}">
        <div class="label">${S(`Basin`)}:</div>
        <span id="riverBasin"></span>
      </div>
      <div data-tip="${S(`River discharge (flux power)`)}">
        <div class="label">${S(`Discharge`)}:</div>
        <span id="riverDischarge"></span>
      </div>
      <div data-tip="${S(`River length in selected units`)}">
        <div class="label">${S(`Length`)}:</div>
        <span id="riverLength"></span>
      </div>
      <div data-tip="${S(`River mouth width in selected units`)}">
        <div class="label">${S(`Mouth width`)}:</div>
        <span id="riverWidth"></span>
      </div>
      <div data-tip="${S(`River source additional width. Default value is 0`)}">
        <div class="label">${S(`Source width`)}:</div>
        <input id="riverSourceWidth" type="number" min="0" max="3" step=".01" />
      </div>
      <div data-tip="${S(`River width multiplier. Default value is 1`)}">
        <div class="label">${S(`Width modifier`)}:</div>
        <input id="riverWidthFactor" type="number" min=".1" max="4" step=".1" />
      </div>
    </div>
    <div id="riverBottom">
      <button id="riverCreateSelectingCells" data-tip="${S(`Create a new river selecting river cells`)}" class="icon-map-pin"></button>
      <button id="riverEditStyle" data-tip="${S(`Edit style in Style Editor`)}" class="icon-brush"></button>
      <button id="riverElevationProfile" data-tip="${S(`Elevation profile`)}" class="icon-chart-area"></button>
      ${p(`riverLegend`,S(`Edit free text notes (legend)`))}
      <button id="riverLock" class="icon-lock-open" data-lock-tip></button>
      <button id="riverRemove" data-tip="${S(`Remove`)}" data-shortcut="Delete" class="icon-trash fastDelete"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`riverCreateSelectingCells`).addEventListener(`click`,D),n(`riverEditStyle`).addEventListener(`click`,O),n(`riverElevationProfile`).addEventListener(`click`,Y),n(`riverLegend`).addEventListener(`click`,X),n(`riverLock`).addEventListener(`click`,j),n(`riverRemove`).addEventListener(`click`,Z),n(`riverNameEdit`).addEventListener(`click`,G),n(`riverType`).addEventListener(`input`,H),n(`riverGroup`).addEventListener(`change`,U),n(`riverGroupEdit`).addEventListener(`click`,()=>void i.RiverGroupsEditor.open()),n(`riverTags`).addEventListener(`change`,W),n(`riverMainstem`).addEventListener(`change`,K),n(`riverSourceWidth`).addEventListener(`input`,q),n(`riverWidthFactor`).addEventListener(`input`,J)}function D(){i.RiverCreator.open()}function O(){i.StyleEditor.open(`rivers`,k().group)}function k(){let e=+w.attr(`id`).slice(5);return pack.rivers.find(t=>t.i===e)}function A(){let e=k();n(`riverName`).textContent=e.name,n(`riverType`).value=e.type;let t=n(`riverGroup`);t.options.length=0;for(let n of Object.keys(styles.rivers.groups))t.options.add(new Option(n,n,!1,n===e.group));n(`riverTags`).value=s.format(e.tags),M(e);let r=n(`riverMainstem`);r.options.length=0;let i=e.parent||e.i;pack.rivers.slice().sort((e,t)=>e.name>t.name?1:-1).forEach(e=>{let t=new Option(e.name,String(e.i),!1,e.i===i);r.options.add(t)}),n(`riverBasin`).textContent=pack.rivers.find(t=>t.i===e.basin).name,n(`riverDischarge`).textContent=`${e.discharge} m³/s`,n(`riverSourceWidth`).value=String(e.sourceWidth),n(`riverWidthFactor`).value=String(e.widthFactor),N(e),o.updateWidth(e),P(e)}function j(){let e=k();o.setLocked(e.i,!e.lock),M(e)}function M(e){n(`riverLock`).className=e.lock?`icon-lock`:`icon-lock-open`}function N(e){e.length=b(w.node().getTotalLength()/2,2);let t=`${b(e.length*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;n(`riverLength`).textContent=t}function P(e){let t=`${b(e.width*options.map.units.distance.scale,3)} ${options.map.units.distance.unit}`;n(`riverWidth`).textContent=t}function F(t){e(`#controlPoints`).selectAll(`circle`).data(t).join(`circle`).attr(`cx`,e=>e[0]).attr(`cy`,e=>e[1]).call(f().on(`start`,L)).on(`click`,V)}function I(t){let n=[...new Set(t)].filter(e=>pack.cells.i[e]);e(`#controlCells`).selectAll(`polygon`).data(n).join(`polygon`).attr(`points`,e=>String(a.getPolygon(e)))}function L(t){let n=k();t.on(`drag`,function(t){let{x:r,y:i}=t;this.setAttribute(`cx`,String(r)),this.setAttribute(`cy`,String(i)),e(this).datum([b(r,1),b(i,1)]),z(),I(n.cells)}),t.on(`end`,R)}function R(){z();let e=k();o.syncCells(e),c(e)}function z(){let n=k();n.points=e(`#controlPoints`).selectAll(`circle`).data(),n.cells=n.points.map(([e,t])=>a.findCell(e,t)),c(n),N(n),u.draw(`labels`),t(`elevationProfile`)&&Y()}function B(t){let[n,i]=r(t,this),a=[b(n,1),b(i,1)],o=k();o.points||=e(`#controlPoints`).selectAll(`circle`).data();let s=y(o.points,a,2);o.points.splice(s,0,a),F(o.points),R()}function V(){if(k().cells.length<=2)return void v(S(`A path needs at least two points.`),`error`);this.remove(),R();let{cells:e}=k();I(e)}function H(){this.value.trim()&&(o.setType(k().i,this.value),u.draw(`labels`))}function U(){let e=k();o.setGroup(e.i,this.value),c(e)}function W(){let e=k();e&&(s.set(e,this.value),this.value=s.format(e.tags))}function G(){let e=k();i.NameEditor.openPlace(`river`,e.i,{owner:`riverEditor`,onApply:e=>{n(`riverName`).textContent=e,u.draw(`labels`)}})}function K(){let e=k();try{o.setParent(e.i,+this.value)}catch(t){v(x(t),`error`),this.value=String(e.parent||e.i);return}n(`riverBasin`).textContent=pack.rivers.find(t=>t.i===e.basin).name}function q(){let e=k();o.setWidth(e.i,Math.max(0,+this.value||0),e.widthFactor),P(e),z()}function J(){let e=k();o.setWidth(e.i,e.sourceWidth??0,Math.max(0,+this.value||0)),P(e),z()}function Y(){let t=e(`#controlPoints`).selectAll(`circle`).data().map(([e,t])=>a.findCell(e,t)),n=k(),r=b(n.length*options.map.units.distance.scale);i.ElevationProfile.open(t,r,!0)}function X(){i.NotesEditor.open({type:`river`,id:k().i})}function Z(){d.confirm({title:S(`Remove`),message:S(`Are you sure you want to remove the river? All tributaries will be auto-removed`),confirm:S(`Remove`),width:`22em`,onConfirm:()=>{let e=+w.attr(`id`).slice(5);o.remove(e),d.close(`riverEditor`),u.draw(`rivers`,`labels`)}})}function Q(){e(`#controlPoints`).remove(),e(`#controlCells`).remove(),w.on(`click`,null),l(null),_.unpin(`riverEditor`),T&&u.hide(`cells`),T=!1,d.destroy(`riverEditor`),w=null}var $={open:function(r){if(options.app.mode||t(`riverEditor`)&&r===w.attr(`id`))return;d.closeAll(`.stable`),u.show(`rivers`),T=!u.isOn(`cells`),u.show(`cells`),l(Number(r.slice(5))),w=e(`#${r}`).on(`click`,B),_.pin(`riverEditor`,C(S(`Drag control points to change the river course`),S(`Click on point to remove it`),S(`Click on river to add additional control point`),S(`For major changes please create a new river instead`))),g(),h(),E(),n(`riverEditor`).dataset.entity=`river:${Number(r.slice(5))}`,A();let{cells:i,points:a}=k();F(o.getRiverPoints(i,a??null)),I(i),d.open(`riverEditor`,{title:S(`Edit River`),position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:Q})}};export{$ as RiverEditor};