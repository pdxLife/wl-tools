import{B as e,a as t,i as n,o as r}from"./node-utils-C6c-U09T.js";import{t as i}from"./controllers-DcUC90yF.js";import{Ar as a,b as o,xn as s}from"./options-model-g1quuUeT.js";import{M as c,j as l,t as u}from"./layers-BfH8EJ-D.js";import{t as d}from"./dialog-BGHaf-ct.js";import{t as f}from"./drag-D0_6nXWx.js";import{b as p,y as m}from"./app-qdxBEmce.js";import{n as h,t as g}from"./control-points-CGm-vt0d.js";import{t as _}from"./status-line-2RqaakxJ.js";import{t as v}from"./toasts-BWfgyVDa.js";import{s as y}from"./common-utils-9bBtbVSY.js";import{O as b,i as x,r as S}from"./index-GMZ7MzOX.js";var C,w=!1;function T(){d.destroy(`routeEditor`);let e=`<div id="routeEditor" class="dialog">
    <style>
      #routeBody > div { padding: 0.1em; }
      #routeBody div.label { display: inline-block; width: 7em; line-height: 1.65em; }
      #routeBody input,
      #routeBody select { display: inline-block; width: 10em; }
    </style>
    <div id="routeBody" style="padding-bottom: 0.3em">
      <div>
        <div class="label">${x(`Name`)}:</div>
        <span id="routeName"></span>
        ${m(`routeNameEdit`)}
      </div>
      <div data-tip="${x(`Select route group`)}">
        <div class="label">${x(`Group`)}:</div>
        <select id="routeGroup"></select>
        <span id="routeGroupEdit" data-tip="${x(`Edit route groups`)}" class="icon-pencil pointer"></span>
        <span id="routeEditStyle" data-tip="${x(`Edit style`)}" class="icon-brush pointer"></span>
      </div>
      <div data-tip="${x(`Route tags (comma-separated)`)}">
        <div class="label">${x(`Tags`)}:</div>
        <input
          id="routeTags"
          placeholder="${x(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${x(`Route length in selected units`)}">
        <div class="label">${x(`Length`)}:</div>
        <span id="routeLength"></span>
      </div>
    </div>
    <div id="routeBottom">
      <button id="routeCreateSelectingCells" data-tip="${x(`Create a new route selecting route cells`)}" class="icon-map-pin"></button>
      <button id="routeJoin" data-tip="${x(`Click to join the route to another route that starts or ends at the same cell`)}" class="icon-link"></button>
      <button id="routeSplit" data-tip="${x(`Click on a control point to split the route there`)}" class="icon-unlink"></button>
      <button id="routeElevationProfile" data-tip="${x(`Elevation profile`)}" class="icon-chart-area"></button>
      ${p(`routeLegend`,x(`Edit free text notes (legend)`))}
      <button id="routeLock" class="icon-lock-open" data-lock-tip></button>
      <button id="routeRemove" data-tip="${x(`Remove`)}" data-shortcut="Delete" class="icon-trash fastDelete"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`routeCreateSelectingCells`).addEventListener(`click`,L),n(`routeSplit`).addEventListener(`click`,R),n(`routeJoin`).addEventListener(`click`,I),n(`routeElevationProfile`).addEventListener(`click`,U),n(`routeLegend`).addEventListener(`click`,W),n(`routeLock`).addEventListener(`click`,K),n(`routeRemove`).addEventListener(`click`,J),n(`routeNameEdit`).addEventListener(`click`,B),n(`routeGroup`).addEventListener(`input`,V),n(`routeTags`).addEventListener(`change`,H),n(`routeGroupEdit`).addEventListener(`click`,E),n(`routeEditStyle`).addEventListener(`click`,G)}function E(){i.RouteGroupsEditor.open()}function D(){let e=+C.attr(`id`).slice(5);return pack.routes.find(t=>t.i===e)}function O(e){e.name=e.name||o.generateName(e)||`Unnamed route segment`,n(`routeName`).textContent=e.name,n(`routeTags`).value=s.format(e.tags);let t=n(`routeGroup`);t.options.length=0;for(let n of Object.keys(styles.routes.groups))t.options.add(new Option(n,n,!1,n===e.group));k(e);let r=e.points.some(([e,t,n])=>pack.cells.h[n]<20);n(`routeElevationProfile`).style.display=r?`none`:`inline-block`}function k(e){e.length=o.getLength(e.i),n(`routeLength`).textContent=`${b(e.length*options.map.units.distance.scale)} ${options.map.units.distance.unit}`}function A(t){e(`#controlPoints`).selectAll(`circle`).data(t).join(`circle`).attr(`cx`,e=>e[0]).attr(`cy`,e=>e[1]).call(f().on(`start`,M)).on(`click`,F)}function j(t){e(`#controlCells`).selectAll(`polygon`).data(t).join(`polygon`).attr(`points`,e=>String(a.getPolygon(e[2])))}function M(t){let n=D(),r=n.points.indexOf(t.subject);t.on(`drag`,function(t){this.setAttribute(`cx`,String(t.x)),this.setAttribute(`cy`,String(t.y));let i=b(t.x,2),o=b(t.y,2),s=a.findCell(i,o);n.points[r]=[i,o,s],e(this).datum(n.points[r]),N(n),j(n.points)}),t.on(`end`,z)}function N(e){l(e),k(e),t(`elevationProfile`)&&U(),u.draw(`labels`)}function P(e){let t=D(),[n,i]=r(e,this),o=a.findCell(n,i),s=[b(n,2),b(i,2),o],c=y(t.points,s,2);t.points.splice(c,0,s),j(t.points),A(t.points),N(t),z()}function F(){let t=e(this),r=t.datum(),i=D();if(i.points.length<3)return;let a=i.points.indexOf(r);n(`routeSplit`).classList.contains(`pressed`)?function(){if(a<1||a>i.points.length-2)return void v(x(`A route cannot be split at its end point`),`error`);let e=o.split(i.i,a);A(i.points),j(i.points),N(i),l(pack.routes.find(t=>t.i===e)),u.draw(`goods`,`trade`),n(`routeSplit`).classList.remove(`pressed`)}():(t.remove(),i.points=i.points.filter(e=>e!==r),j(i.points),N(i),z())}function I(){let e=D(),t=e.points.at(0)[2],n=e.points.at(-1)[2],r=pack.routes.filter(r=>r.i===e.i||r.group!==e.group?!1:r.points.at(0)[2]===n||r.points.at(-1)[2]===t||r.points.at(0)[2]===t||r.points.at(-1)[2]===n);if(r.length){let t=r.map(e=>{e.name=e.name||o.generateName(e)||`Unnamed route segment`,e.length=e.length||o.getLength(e.i);let t=`${b(e.length*options.map.units.distance.scale)} ${options.map.units.distance.unit}`;return`<option value="${e.i}">${e.name} (${t})</option>`}),n=d.message({message:`<div>${x(`Route to join with`)}:
        <select>${t.join(``)}</select>
      </div>`,title:x(`Join routes`),width:`fit-content`,position:{my:`left top`,at:`left+10 top+150`,of:`#map`},buttons:[{label:x(`Cancel`)},{label:x(`Join`),onClick:()=>{let t=+n.querySelector(`select`).value,r=pack.routes.find(e=>e.i===t);(function(e,t){o.join(e.i,t.i),u.draw(`routes`,`goods`,`trade`),d.refresh(`routesOverview`),A(e.points),N(e),j(e.points)})(e,r),v(x(`Routes joined`),`success`)}}]})}else v(x(`No routes to join with. Route must start or end at current route's start or end cell`),`error`)}function L(){let e=D();i.RouteCreator.open(e.group)}function R(){this.classList.toggle(`pressed`)}function z(){o.relink(),u.draw(`goods`,`trade`)}function B(){let e=D();i.NameEditor.open({entity:`route:${e.i}`,owner:`routeEditor`,name:e.name??``,baseId:pack.cultures[pack.cells.culture[e.points[0][2]]]?.base,proper:()=>o.generateName(e)||`Unnamed route segment`,onApply:({name:t})=>{o.rename(e.i,t),n(`routeName`).textContent=t,u.draw(`labels`)}})}function V(){let t=D();o.setGroup(t.i,this.value),l(t),C=e(`#route${t.i}`).on(`click`,P),u.draw(`trade`)}function H(){let e=D();e&&(s.set(e,this.value),this.value=s.format(e.tags))}function U(){let e=D(),t=b(e.length*options.map.units.distance.scale);i.ElevationProfile.open(e.points.map(e=>e[2]),t,!1)}function W(){i.NotesEditor.open({type:`route`,id:D().i})}function G(){let{group:e}=D();i.StyleEditor.open(`routes`,e)}function K(){let e=D();o.setLocked(e.i,!e.lock),q()}function q(){D().lock?(n(`routeLock`).classList.remove(`icon-lock-open`),n(`routeLock`).classList.add(`icon-lock`)):(n(`routeLock`).classList.remove(`icon-lock`),n(`routeLock`).classList.add(`icon-lock-open`))}function J(){d.confirm({title:x(`Remove`),message:`${x(`Are you sure you want to remove the route?`)}<br>${x(`This action cannot be reverted`)}`,confirm:x(`Remove`),onConfirm:()=>{o.remove(D().i),d.close(`routeEditor`),u.draw(`routes`,`labels`,`goods`,`trade`),d.refresh(`routesOverview`)}})}function Y(){e(`#controlPoints`).remove(),e(`#controlCells`).remove(),C.on(`click`,null),c(null),_.unpin(`routeEditor`),w&&u.hide(`cells`),w=!1,d.destroy(`routeEditor`),C=null}var X={open:function(n){if(!options.app.mode&&!(t(`routeEditor`)&&n===C.attr(`id`))){d.closeAll(`.stable`),u.show(`routes`),w=!u.isOn(`cells`),u.show(`cells`),c(Number(n.slice(5))),C=e(`#${n}`).on(`click`,P),_.pin(`routeEditor`,S(x(`Drag control points to change the route`),x(`Click on point to remove it`),x(`Click on the route to add additional control point`),x(`For major changes please create a new route instead`))),g(),h(),T();{let e=D();O(e),A(e.points),j(e.points),q()}d.open(`routeEditor`,{title:x(`Edit Route`),position:{my:`left top`,at:`left+10 top+10`,of:`#map`},onClose:Y})}}};export{X as RouteEditor};