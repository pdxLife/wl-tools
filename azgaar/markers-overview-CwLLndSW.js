import{t as e}from"./controllers-DcUC90yF.js";import{g as t,xn as n}from"./options-model-g1quuUeT.js";import{R as r,f as i,o as a,s as o}from"./app-qdxBEmce.js";import{S as s,t as c}from"./layers-BfH8EJ-D.js";import{t as l}from"./csv-bLe8LWIh.js";import{a as u,i as d,o as f,r as p,t as m}from"./dialog-BGHaf-ct.js";import{t as h}from"./state-BSYQvKgg.js";import{t as g}from"./camera-8e9lhl30.js";import{n as _,t as v}from"./highlight-BtqIHuy5.js";import{t as y}from"./status-line-2RqaakxJ.js";import{a as b,o as x}from"./common-utils-9bBtbVSY.js";import{i as S,p as C,r as w}from"./index-GMZ7MzOX.js";import{a as T,i as E}from"./node-utils-C6c-U09T.js";var D=`markersOverview`,O=[`Id`,`Type`,`Icon`,`Name`,`Note`,`State`,`Culture`,`X`,`Y`,`Latitude`,`Longitude`,`Tags`],k={my:`right top`,at:`right-10 top+10`,of:`svg`},A,j=[{key:`name`,label:S(`Marker`),width:`18em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`type`,label:S(`Type`),width:`10em`,sortBy:e=>e.type||``,sortType:`alpha`},{key:`tags`,label:S(`Tags`),width:`10em`,hidden:!0,sortBy:e=>n.format(e.tags),sortType:`alpha`},{key:`pin`,label:S(`Pin`),width:`1.4em`},{key:`lock`,label:S(`Lock`),width:`1.4em`},{key:`edit`,width:`1.4em`},{key:`locate`,width:`1.4em`},{key:`remove`,width:`1.4em`,permanent:!0}],M=d({dialogId:D,getData:function(){let e=[...pack.markers],t=A.search.toLowerCase().trim();if(t&&(e=e.filter(e=>n.matches(t,e.name,e.tags,[e.type]))),A.state!==``){let t=+A.state;e=e.filter(e=>pack.cells.state[e.cell]===t)}if(A.culture!==``){let t=+A.culture;e=e.filter(e=>pack.cells.culture[e.cell]===t)}A.type!==``&&(e=e.filter(e=>e.type===A.type));let r=!!t||A.state!==``||A.culture!==``||A.type!==``;return function(e,t){let n=t?e.map(e=>e.i):null,r=n?n.join(`,`):``;r!==U&&(U=r,s.setFilter(n))}(e,r),o(D,e,j)},onUpdate:function(e){let r=e.rows.map(({i:e,type:r,icon:i,iconFill:a,iconStroke:o,name:s,pinned:c,lock:l,tags:u})=>`
        <div class="states" data-id=${e} data-name="${C(s||``)}" data-type="${r}">
          <div data-col="name" data-tip="${S(`Marker name`)}">${C(s||``)}</div>
          <div data-col="type">
            <span data-tip="${S(`Marker icon`)}" style="display: inline-flex; width: 1.2em">${t.html(i,{fill:a,stroke:o})}</span>
            <span data-tip="${S(`Marker type`)}">${r}</span>
          </div>
          <div data-col="tags">
            <input
              data-tip="${S(`Tags (comma-separated)`)}"
              class="markerTags"
              value="${n.format(u)}"
              placeholder="${S(`Tags`)}"
              autocorrect="off"
              spellcheck="false"
            />
          </div>
          <span data-col="pin" data-tip="${S(`Pin marker (display only pinned markers)`)}" class="icon-pin ${c?``:`inactive`} pointer"></span>
          <span data-col="lock" class="locks pointer ${l?`icon-lock`:`icon-lock-open inactive`}" data-lock-tip></span>
          <span data-col="edit" data-tip="${S(`Edit Marker`)}" class="icon-pencil"></span>
          <span data-col="locate" data-tip="${S(`Locate on map`)}" class="icon-target"></span>
          <span data-col="remove" data-tip="${S(`Remove`)}" class="icon-trash-empty"></span>
        </div>`).join(``),i=E(`markersBody`);i.innerHTML=r,i.querySelectorAll(`input.markerTags`).forEach(e=>void e.addEventListener(`change`,H)),E(`markersFooterNumber`).textContent=String(e.all.length),E(`markersFooterTotal`).textContent=String(pack.markers.length),f(E(`markersFooter`),e,M.goto),m.update(D,{position:k})}});function N(){m.destroy(D);let t=`
    <div id="${D}" class="dialog stable editorDialog">
      <style>
        #${D} #markerTypeSelectorWrapper { position: relative }
        #${D} #markerTypeSelectMenu { display: none }
        #${D} #markerTypeSelectMenu.visible {
          display: block;
          position: absolute;
          height: 250px;
          width: 170px;
          overflow-y: scroll;
          bottom: 100%;
          left: 0;
          background: white;
        }
        #${D} #markerTypeSelectMenu > button { display: block; width: 100%; border: 1px solid #ddd; margin-bottom: 1px }
        #${D} #markerTypeSelectMenu > button:hover { background: #ccc }
      </style>
      ${u({dialogId:D,columns:j})}
      <div id="markersBody" class="table"></div>
      <div id="markersFilters" style="width: 100%; display:flex; gap:.2em; padding:0.5em 0; flex-direction:column; font-size:smaller">
        <select id="markersFilterState" data-tip="${S(`Show only markers located in the selected state`)}"></select>
        <select id="markersFilterCulture" data-tip="${S(`Show only markers located in the selected culture`)}"></select>
        <select id="markersFilterType" data-tip="${S(`Show only markers of the selected type`)}"></select>
        <label for="markersSearch" data-tip="${S(`Filter by name, type, or tag`)}">${S(`Search`)}: <input id="markersSearch" type="search" /></label>
      </div>
      <div id="markersFooter" class="totalLine">
        <div data-tip="${S(`Markers number`)}">
          ${S(`Markers`)}: ${S(`{{- shown}} of {{- total}}`,{shown:`<span id="markersFooterNumber">0</span>`,total:`<span id="markersFooterTotal">0</span>`})}
        </div>
      </div>
      <div id="markersBottom">
        <button id="markersOverviewRefresh" data-tip="${S(`Refresh`)}" class="icon-cw"></button>
        <button id="markersRegenerate" data-tip="${S(`Regenerate unlocked markers`)}" class="icon-shuffle"></button>
        <span id="markerTypeSelectorWrapper">
          <button id="markerTypeSelector" data-tip="${S(`Select marker type for newly added markers.`)}" style="font-size: 0.7em">❓</button>
          <div id="markerTypeSelectMenu"></div>
        </span>
        <button
          id="markersAddFromOverview"
          data-tip="${w(S(`Add`),S(`Hold Shift to add multiple`))}"
          class="icon-plus"
        ></button>
        <button id="markersGenerationConfig" data-tip="${S(`Config markers generation options`)}" class="icon-cog"></button>
        <button id="markersRemoveAll" data-tip="${S(`Remove all unlocked markers`)}" class="icon-trash"></button>
        <button id="markersExport" data-tip="${S(`Save data as a CSV file`)}" class="icon-download"></button>
        <button id="markersImport" data-tip="${S(`Upload data from a CSV file`)}" class="icon-upload"></button>
      </div>
  </div>`;E(`dialogs`).insertAdjacentHTML(`beforeend`,t),E(`${D}Header`).querySelector(`[data-col="pin"]`).innerHTML=`<span id="markersInverPin" style="color:#6e5e66" data-tip="${S(`Click to invert pin state for all markers`)}" class="icon-pin pointer"></span>`,E(`${D}Header`).querySelector(`[data-col="lock"]`).innerHTML=`<span id="markersInverLock" style="color:#6e5e66" data-tip="${S(`Click to invert lock state for all markers`)}" class="icon-lock pointer"></span>`,a(D,M.reset),p({dialogId:D,columns:j,onUpdate:()=>m.update(D,{position:k})}),E(`markersBody`).addEventListener(`click`,B),E(`markersInverPin`).addEventListener(`click`,W),E(`markersInverLock`).addEventListener(`click`,G),E(`markersOverviewRefresh`).addEventListener(`click`,M.refresh),E(`markersRegenerate`).addEventListener(`click`,L),E(`markerTypeSelector`).addEventListener(`click`,J),E(`markersAddFromOverview`).addEventListener(`click`,()=>void e.MarkerCreator.toggle()),E(`markersGenerationConfig`).addEventListener(`click`,()=>void e.MarkersSettings.open()),E(`markersRemoveAll`).addEventListener(`click`,Y),E(`markersExport`).addEventListener(`click`,Z),E(`markersImport`).addEventListener(`click`,()=>l.pick(Q)),E(`markersSearch`).addEventListener(`input`,V),E(`markersFilterState`).addEventListener(`change`,V),E(`markersFilterCulture`).addEventListener(`change`,V),E(`markersFilterType`).addEventListener(`change`,V),R(),F()}function P(e,t,n,r=``){e.innerHTML=``,e.add(new Option(t,``));for(let{value:t,label:r}of n)e.add(new Option(r,t));let i=r&&n.some(e=>e.value===r)?r:``;return e.value=i,i}function F(){let e=pack.states.filter(e=>!e.removed).map(e=>({value:String(e.i),label:e.fullName||e.name}));A.state=P(E(`markersFilterState`),S(`All states`),e,A.state);let t=pack.cultures.filter(e=>!e.removed).map(e=>({value:String(e.i),label:e.name}));A.culture=P(E(`markersFilterCulture`),S(`All cultures`),t,A.culture);let n=[...new Set(pack.markers.map(e=>e.type))].sort().map(e=>({value:e,label:e}));A.type=P(E(`markersFilterType`),S(`All types`),n,A.type),E(`markersSearch`).value=A.search,h.set(D,`filters`,A)}function I(){T(`addMarker`)?.classList.remove(`pressed`),T(`markerAdd`)?.classList.remove(`pressed`),i(),y.unpin(`placement`),m.destroy(D)}function L(){r.regenerate(),c.draw(`markers`),F(),M.refresh()}function R(){let n=E(`markerTypeSelectMenu`);n.innerHTML=``,[{type:`empty`,icon:t.glyph(`❓`)},...r.getConfig()].forEach(({icon:t,type:r})=>{let i=document.createElement(`button`);i.innerHTML=`${z(t)} ${r}`,n.appendChild(i),i.addEventListener(`click`,()=>{E(`markerTypeSelector`).innerHTML=z(t),E(`addedMarkerType`).value=r,E(`markersAddFromOverview`).classList.contains(`pressed`)||e.MarkerCreator.toggle(),J()})})}function z(e){return`<span style="display: inline-flex; font-size: 1.2em; vertical-align: middle">${t.html(e)}</span>`}function B(e){let t=e.target,n=+t.closest(`.states`).dataset.id;if(t.classList.contains(`icon-pencil`))return void K(n);if(t.classList.contains(`icon-target`))return void q(n);if(t.classList.contains(`icon-pin`))return void function(e,t){let n=pack.markers.find(e=>e.i===t);n&&(r.setPinned(t,!n.pinned),e.classList.toggle(`inactive`),c.draw(`markers`))}(t,n);if(t.classList.contains(`locks`))return void function(e,t){let n=pack.markers.find(e=>e.i===t);n&&(r.setLocked(t,!n.lock),e.className=n.lock?`locks pointer icon-lock`:`locks pointer icon-lock-open inactive`)}(t,n);if(t.classList.contains(`icon-trash-empty`))return void function(e){m.confirm({title:S(`Remove`),message:w(S(`Are you sure you want to remove this marker?`),S(`This action cannot be reverted`)),confirm:S(`Remove`),onConfirm:()=>function(e){pack.markers=pack.markers.filter(t=>t.i!==e),s.redraw(),M.refresh()}(e)})}(n)}function V(){A.search=E(`markersSearch`).value,A.state=E(`markersFilterState`).value,A.culture=E(`markersFilterCulture`).value,A.type=E(`markersFilterType`).value,h.set(D,`filters`,A),M.reset()}function H(){let e=this.closest(`.states`),t=Number(e.dataset.id),r=pack.markers.find(e=>e.i===t);r&&(n.set(r,this.value),this.value=n.format(r.tags),A.search&&M.refresh())}var U=``;function W(){for(let e of pack.markers)r.setPinned(e.i,!e.pinned);c.draw(`markers`),M.refresh()}function G(){for(let e of pack.markers)r.setLocked(e.i,!e.lock);M.refresh()}function K(t){let n=pack.markers.find(e=>e.i===t);if(!n)return;let{x:r,y:i}=n;g.zoomTo(r,i,8,2e3),e.MarkersEditor.open(t)}function q(e){let t=pack.markers.find(t=>t.i===e);if(!t)return;let{x:n,y:r}=t;g.zoomTo(n,r,8,2e3);let i=c.findElement(`marker${e}`);i?_(i):v({x:n-15,y:r-15,width:30,height:30})}function J(){E(`markerTypeSelectMenu`).classList.toggle(`visible`)}function Y(){m.confirm({title:S(`Remove all markers`),message:w(S(`Are you sure you want to remove all non-locked markers?`),S(`This action cannot be reverted`)),confirm:S(`Remove all`),onConfirm:X})}function X(){pack.markers=pack.markers.filter(({lock:e})=>e),s.redraw(),M.refresh()}function Z(){let{coordinates:e}=options.map.geography,r=pack.markers.map(r=>{let{i,type:a,icon:o,x:s,y:c,cell:l}=r,u=pack.states[pack.cells.state[l]],d=pack.cultures[pack.cells.culture[l]];return[i,a,t.glyphText(o)??o,r.name,r.note,u?u.fullName||u.name:``,d?.name,s,c,b(c,e,options.map.graph.height,2),x(s,e,options.map.graph.width,2),n.format(r.tags)]});l.download(`Markers`,O,r)}async function Q(t){let i=e=>pack.markers.find(t=>t.i===e);await e.CsvUpload.update(t,O,{find:i,text:[`Type`,`Name`,`Tags`]},(e,t)=>{let a=i(e);t.apply(`Name`,e=>r.rename(a.i,e),a.name),t.apply(`Type`,e=>r.setType(a.i,e),a.type),t.assign(`Tags`,e=>n.set(a,e),n.format(a.tags))})&&(c.draw(`markers`),M.refresh())}var $={open:function(){options.app.mode||(A=h.get(D,`filters`,()=>({search:``,state:``,culture:``,type:``})),m.closeAll(`#${D}, .stable`),c.show(`markers`),N(),M.reset(),m.open(D,{title:S(`Markers Overview`),onClose:I,position:k,onRefresh:M.refresh}))},exportCsv:Z};export{$ as MarkersOverview};