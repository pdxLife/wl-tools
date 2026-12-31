import{B as e,a as t,i as n}from"./node-utils-C6c-U09T.js";import{t as r}from"./controllers-DcUC90yF.js";import{Ar as i,g as a,ki as o,xn as s}from"./options-model-g1quuUeT.js";import{t as c}from"./military-generator-DMKKKrqo.js";import{R as l,t as u}from"./layers-BfH8EJ-D.js";import{t as d}from"./csv-bLe8LWIh.js";import{D as f,f as p,o as m,s as h}from"./app-qdxBEmce.js";import{a as g,i as _,o as v,r as y,t as b}from"./dialog-BGHaf-ct.js";import{t as x}from"./state-BSYQvKgg.js";import{t as S}from"./map-pointer-Cf6zH0Xs.js";import{t as C}from"./status-line-2RqaakxJ.js";import{t as w}from"./toasts-BWfgyVDa.js";import{a as T,o as E,y as D}from"./common-utils-9bBtbVSY.js";import{i as O,k,r as A,u as j}from"./index-GMZ7MzOX.js";var M=`regimentsOverview`,N={my:`right top`,at:`right-10 top+10`,of:`svg`},P,F=[],I=_({dialogId:M,getData:function(){let e=[],t=P.search.toLowerCase().trim();for(let n of pack.states)if(n.i&&!n.removed&&n.military?.length&&(P.stateId===-1||n.i===P.stateId))for(let r of n.military)(!t||s.matches(t,r.name,r.tags,[n.name||``]))&&e.push({state:n,regiment:r});return h(M,e,F)},onUpdate:function(e){let t=n(`regimentsBody`),r=t.dataset.type===`percentage`,i=Object.fromEntries(options.map.military.units.map(t=>[t.name,o(e.all.map(e=>e.regiment.u[t.name]||0))])),l=o(e.all.map(e=>e.regiment.a)),u=o(e.all.map(e=>c.getRegimentPower(e.regiment))),d=(e,t)=>`${Math.round(t?e/t*100:0)}%`,f=e.rows.map(({state:e,regiment:t})=>{let n=options.map.military.units.map(e=>{let n=t.u[e.name]||0;return`<div data-col="${z(e.name)}" data-tip="${O(`{{unit}} units number`,{unit:j(e.name)})}">${r?d(n,i[e.name]):c.getTroops(n)}</div>`}).join(``),o=`<span data-col="emblem" data-tip="${O(`Regiment's emblem`)}">${a.html(t.icon??``)}</span>`;return`<div class="states" data-id="${t.i}" data-s="${e.i}">
        <fill-box data-col="color" data-tip="${e.fullName}" fill="${e.color}" disabled></fill-box>
        <input data-col="state" data-tip="${e.fullName}" value="${e.name}" readonly />
        ${o}
        <input data-col="name" data-tip="${O(`Name`)}" value="${t.name}" readonly />
        ${n}
        <div data-col="total" data-tip="${O(`Total military personnel (not considering crew)`)}" style="font-weight:bold">${r?d(t.a,l):c.getTroops(t.a)}</div>
        <div data-col="power" data-tip="${O(`Military power as the forces fight: units number multiplied by unit power and by upkeep`)}">${r?d(c.getRegimentPower(t),u):k(c.getTroops(c.getRegimentPower(t)))}</div>
        <div data-col="tags">
          <input
            data-tip="${O(`Regiment tags (comma-separated)`)}"
            class="regimentTags"
            value="${s.format(t.tags)}"
            placeholder="${O(`Tags`)}"
            autocorrect="off"
            spellcheck="false"
          />
        </div>
        <span data-col="visibility" data-tip="${O(`Toggle visibility`)}" class="regimentVisibility pointer ${t.hidden?`icon-eye-off`:`icon-eye`}"></span>
        <span data-col="edit" data-tip="${O(`Edit Regiment`)}" data-edit-regiment="regiment${e.i}-${t.i}" class="icon-pencil pointer"></span>
      </div>`}).join(``);t.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),t.insertAdjacentHTML(`beforeend`,f);let p=n(`regimentsFooter`);p.innerHTML=`<div style="margin-left:4px">${O(`Regiments`)}:&nbsp;${e.all.length}</div>
    ${options.map.military.units.map(e=>`<div data-col="${z(e.name)}" style="margin-left:12px">${j(e.name)}:&nbsp;${k(c.getTroops(i[e.name]))}</div>`).join(``)}
    <div data-col="total" style="margin-left:12px">${O(`Total`)}:&nbsp;${k(c.getTroops(l))}</div>
    <div data-col="power" style="margin-left:12px">${O(`Power`)}:&nbsp;${k(c.getTroops(u))}</div>`,v(p,e,I.goto),t.querySelectorAll(`:scope > .states`).forEach(e=>{e.addEventListener(`mouseenter`,W),e.addEventListener(`mouseleave`,G)}),t.querySelectorAll(`.regimentTags`).forEach(e=>{e.addEventListener(`change`,H)}),b.update(M,{width:`fit-content`,position:N})}});function L(){F=B(),b.destroy(`regimentsOverview`);let e=`<div id="${M}" class="dialog stable editorDialog">
      <style>
        #regimentsBody div.states > div { width: 5em }
      </style>
      <div id="regimentsBody" class="table" data-type="absolute">
        ${g({dialogId:M,columns:F})}
      </div>
      <div id="regimentsFilters" class="editorFilters">
        <label for="regimentsSearch" data-tip="${O(`Filter by name, state, or tag`)}">
          ${O(`Search`)}: <input id="regimentsSearch" type="search" />
        </label>
        <label for="regimentsFilter" data-tip="${O(`Select state`)}">
          ${O(`State`)}: <select id="regimentsFilter"></select>
        </label>
      </div>
      <div id="regimentsFooter" class="totalLine"></div>
      <div id="regimentsBottom" class="editorToolbar">
        <button id="regimentsOverviewRefresh" data-tip="${O(`Refresh`)}" class="icon-cw"></button>
        <button
          id="regimentsPercentage"
          data-tip="${O(`Toggle percentage / absolute values views`)}"
          class="icon-percent"
        ></button>
        <button id="regimentsAddNew" data-tip="${O(`Add`)}" class="icon-user-plus"></button>
        <button
          id="regimentsRecalculate"
          data-tip="${O(`Recalculate military forces of the selected state, or of all states`)}"
          class="icon-retweet"
        ></button>
        <button
          id="regimentsExport"
          data-tip="${O(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
      </div>
    </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`regimentsSearch`).value=P.search,m(M,I.reset),y({dialogId:M,columns:F,onUpdate:()=>b.update(M,{width:`fit-content`,position:N})});let t=n(`regimentsBody`);n(`regimentsOverviewRefresh`).addEventListener(`click`,V),n(`regimentsPercentage`).addEventListener(`click`,K),n(`regimentsAddNew`).addEventListener(`click`,q),n(`regimentsRecalculate`).addEventListener(`click`,Y),n(`regimentsExport`).addEventListener(`click`,X),n(`regimentsSearch`).addEventListener(`input`,e=>{P.search=e.target.value,x.set(M,`filters`,P),I.reset()}),n(`regimentsFilter`).addEventListener(`change`,e=>{P.stateId=+e.target.value,x.set(M,`filters`,P),I.reset()}),t.addEventListener(`click`,async e=>{let t=e.target.closest(`.regimentVisibility`);if(t){let e=t.closest(`.states`),n=+e.dataset.s,r=+e.dataset.id,i=pack.states[n]?.military?.find(e=>e.i===r);i&&(i.hidden=!i.hidden,t.className=`regimentVisibility pointer ${i.hidden?`icon-eye-off`:`icon-eye`}`,u.draw(`military`));return}let n=e.target.closest(`[data-edit-regiment]`);n&&r.RegimentEditor.open(`#${n.dataset.editRegiment}`)})}function R(){n(`regimentsAddNew`).classList.contains(`pressed`)&&q(),b.destroy(`regimentsOverview`)}var z=e=>`unit:${e}`;function B(){let e=options.map.military.units.map(e=>({key:z(e.name),label:j(e.name.replace(/_/g,` `)),width:`5em`,mobileHidden:!0,tip:A(O(`{{unit}} units number`,{unit:e.name}),O(`Click to sort`)),sortBy:t=>t.regiment.u[e.name]||0}));return[{key:`color`,width:`1.2em`,permanent:!0},{key:`state`,label:O(`State`),width:`7em`,permanent:!0,sortBy:e=>e.state.name||``,sortType:`alpha`},{key:`emblem`,width:`1.2em`},{key:`name`,label:O(`Name`),width:`15em`,permanent:!0,sortBy:e=>e.regiment.name||``,sortType:`alpha`},...e,{key:`total`,label:O(`Total`),width:`5em`,defaultSort:`desc`,sortBy:e=>e.regiment.a,tip:A(O(`Total military personnel (not considering crew)`),O(`Click to sort`))},{key:`power`,label:O(`Power`),width:`5em`,sortBy:e=>c.getRegimentPower(e.regiment),tip:A(O(`Military power as the forces fight: units number multiplied by unit power and by upkeep`),O(`Click to sort`))},{key:`tags`,label:O(`Tags`),width:`10em`,hidden:!0,sortBy:e=>s.format(e.regiment.tags),sortType:`alpha`},{key:`visibility`,width:`1.4em`,sortBy:e=>+!!e.regiment.hidden,tip:O(`Toggle visibility`)},{key:`edit`,width:`1.4em`,permanent:!0}]}function V(){U(),I.refresh()}function H(){let e=this.closest(`.states`),t=Number(e.dataset.s),n=Number(e.dataset.id),r=pack.states[t]?.military?.find(e=>e.i===n);r&&(s.set(r,this.value),this.value=s.format(r.tags),P.search&&I.refresh())}function U(){P.stateId!==-1&&!pack.states.some(e=>e.i===P.stateId&&!e.removed)&&(P.stateId=-1);let e=n(`regimentsFilter`);e.options.length=0,e.options.add(new Option(O(`All`),`-1`,!1,P.stateId===-1)),pack.states.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(t=>{e.options.add(new Option(t.name,String(t.i),!1,t.i===P.stateId))}),x.set(M,`filters`,P)}function W(t){let n=t.target,r=+n.dataset.s,i=+n.dataset.id;!options.app.mode&&r&&e(u.get(`military`).find()).select(`:scope > g > g#regiment${r}-${i}`).transition().duration(2e3).style(`fill`,`#ff0000`)}function G(t){let n=t.target,r=+n.dataset.s,i=+n.dataset.id;e(u.get(`military`).find()).select(`:scope > g > g#regiment${r}-${i}`).transition().duration(1e3).style(`fill`,null)}function K(){let e=n(`regimentsBody`);e.dataset.type=e.dataset.type===`absolute`?`percentage`:`absolute`,I.refresh()}function q(){let r=n(`regimentsAddNew`);r.classList.toggle(`pressed`),r.classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,J),C.pin(`regimentAdd`,O(`Click on map to create new regiment or fleet`)),t(`regimentAdd`)?.classList.add(`pressed`)):(C.unpin(`regimentAdd`),p(),V(),t(`regimentAdd`)?.classList.remove(`pressed`))}function J(e){let t=P.stateId;if(t===-1){w(O(`Please select state from the list`),`error`);return}let n=S(e),r=i.findCell(n[0],n[1]);if(r===void 0)return;let o=pack.cells.p[r][0],s=pack.cells.p[r][1],u=pack.states[t].military,d={a:0,cell:r,i:u.length?D(u).i+1:0,n:+(pack.cells.h[r]<20),u:{},x:o,y:s,bx:o,by:s,state:t,icon:a.glyph(`🛡️`),name:``,tags:[],t:0,s:0,type:``};d.name=c.getName(d,u),u.push(d),c.generateNote(d,pack.states[t]),l(d,t),q()}function Y(){f.openMilitaryRegeneration({stateId:P.stateId===-1?void 0:P.stateId})}function X(){let e=options.map.military.units.map(e=>e.name),{coordinates:t}=options.map.geography,{width:n,height:r}=options.map.graph,i=[`State`,`Id`,`Icon`,`Name`,...e.map(e=>j(e)),`Total`,`Power`,`Tags`,`X`,`Y`,`Latitude`,`Longitude`,`Base X`,`Base Y`,`Base Latitude`,`Base Longitude`],o=pack.states.filter(e=>e.i&&!e.removed).flatMap(i=>(i.military??[]).map(o=>[i.name,o.i,a.glyphText(o.icon??``)??o.icon,o.name,...e.map(e=>c.getTroops(o.u[e])),c.getTroops(o.a),c.getTroops(c.getRegimentPower(o)),s.format(o.tags),o.x,o.y,T(o.y,t,r,2),E(o.x,t,n,2),o.bx,o.by,T(o.by,t,r,2),E(o.bx,t,n,2)]));d.download(`Regiments`,i,o)}var Z={open:function(e){options.app.mode||(P=x.get(M,`filters`,()=>({stateId:-1,search:``})),P.search??=``,P.stateId??=-1,b.closeAll(`.stable`),u.show(`military`),e!==void 0&&(P.stateId=e),L(),U(),I.reset(),b.open(`regimentsOverview`,{title:O(`Regiments Overview`),width:`fit-content`,onClose:R,position:N,onRefresh:V}))},exportCsv:X};export{Z as RegimentsOverview};