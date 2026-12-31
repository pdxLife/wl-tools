import{B as e,a as t,f as n,i as r}from"./node-utils-C6c-U09T.js";import{t as i}from"./controllers-DcUC90yF.js";import{n as a}from"./named-places-CEk54etH.js";import{A as o,Ar as s,Dr as c,Nt as l,Pr as u,Pt as d,et as f,ir as p,jn as m,nt as h,ot as g,rt as ee,v as te,xn as _,yr as ne}from"./options-model-g1quuUeT.js";import{Bt as re,n as ie,pt as ae,t as v}from"./layers-BfH8EJ-D.js";import{t as oe}from"./drag-D0_6nXWx.js";import{t as y}from"./csv-bLe8LWIh.js";import{n as b}from"./development-view-BqTjg-2n.js";import{a as se,i as ce,o as le,r as ue,s as de,t as x}from"./dialog-BGHaf-ct.js";import{H as et,f as tt,o as nt,s as rt,x as it}from"./app-qdxBEmce.js";import{t as at}from"./highlighting-DHSH80VR.js";import{t as S}from"./state-BSYQvKgg.js";import{n as ot}from"./highlight-BtqIHuy5.js";import{t as st}from"./map-pointer-Cf6zH0Xs.js";import{t as C}from"./status-line-2RqaakxJ.js";import{t as w}from"./toasts-BWfgyVDa.js";import{r as T,v as ct}from"./common-utils-9bBtbVSY.js";import{O as E,f as D,h as lt,i as O,k,r as A}from"./index-GMZ7MzOX.js";var j=`culturesEditor`;function M(e){let t=F[e.i],n=h.ofCulture(e),r=[O(`Heartland: {{level}}, {{era}}`,{level:E(n),era:b(n)}),t===void 0?``:O(`People's average: {{level}}, {{era}}`,{level:E(t),era:b(t)})];return e.i?`<div data-col="development">
    <input data-tip="${A(O(`Development at the culture's center, 1–100`),...r,O(`Regenerate development in the Development Editor to apply`))}" class="cultureDevelopment" type="number" min="1" max="100" step="1" value="${e.development??33}" />
  </div>`:t===void 0?`<div class="placeholder" data-col="development"></div>`:`<div data-tip="${A(...r)}" data-col="development">${E(t)}</div>`}var ut=`Cultures`,N={my:`right top`,at:`right-10 top+10`,of:`svg`},P,F=[],I=[`Id`,`Name`,`Ancestry`,`Color`,`Cells`,`Expansionism`,`Development`,`Type`,`Area`,`Population`,`Namesbase`,`Emblems Shape`,`Origins`,`Tags`],L=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:O(`Culture`),width:`10em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`ancestry`,label:O(`Ancestry`),width:`7.5em`,mobileHidden:!0,sortBy:e=>e.ancestry||``,sortType:`alpha`},{key:`type`,label:O(`Type`),width:`7.5em`,mobileHidden:!0,sortBy:e=>e.type||``,sortType:`alpha`},{key:`base`,label:O(`Namesbase`),width:`9em`,mobileHidden:!0,sortBy:e=>m.all.find(({id:t})=>t===e.base)?.name??``,sortType:`alpha`},{key:`cells`,label:O(`Cells`),width:`5em`,hidden:!0,sortBy:e=>e.cells||0},{key:`expansionism`,label:O(`Expansion`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.expansionism||0},{key:`area`,label:O(`Area`),width:`7em`,mobileHidden:!0,sortBy:e=>e.area||0},{key:`population`,label:O(`Population`),width:`6em`,defaultSort:`desc`,sortBy:e=>(e.rural||0)*options.map.units.population.scale+(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate},{key:`development`,label:O(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:O(`Development at the culture's center, 1–100; the heartland and the people's average in the tip`),sortBy:e=>e.i?e.development??33:F[0]??-1},{key:`emblems`,label:O(`Emblems`),width:`7em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.shield||``,sortType:`alpha`},{key:`tags`,label:O(`Tags`),width:`9em`,hidden:!0,sortBy:e=>_.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],R=ce({dialogId:j,getData:()=>(F=h.getAverages(pack.cells.culture),rt(j,function(){let e=P?.search?.toLowerCase().trim(),t=pack.cultures.filter(e=>!e.removed);return e?t.filter(t=>_.matches(e,t.name,t.tags,[t.ancestry,t.type])):t}(),L)),onUpdate:function(e){let t=d(),n=``,i=0,a=0;for(let t of e.all)i+=l(t.area??0),a+=E((t.rural??0)*options.map.units.population.scale+(t.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate);for(let r of e.rows){let e=l(r.area??0),i=(r.rural??0)*options.map.units.population.scale,a=(r.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,o=E(i+a),s=A(`${O(`Total population`)}: ${k(o)}`,`${O(`Rural population`)}: ${k(i)}`,`${O(`Urban population`)}: ${k(a)}`,O(`Click to edit`));r.i?n+=`<div
        class="states"
        data-id="${r.i}"
        data-name="${r.name}"
        data-ancestry="${r.ancestry||``}"
        data-color="${r.color}"
        data-cells="${r.cells}"
        data-area="${e}"
        data-population="${o}"
        data-base="${r.base}"
        data-type="${r.type}"
        data-expansionism="${r.expansionism}"
        data-emblems="${r.shield}"
      >
        <fill-box fill="${r.color}" data-col="color"></fill-box>
        <div data-col="name">
          <input data-tip="${A(O(`Name`),O(`Click and type to change`))}" class="cultureName"
            value="${r.name}" autocorrect="off" spellcheck="false" />
          <span data-tip="${O(`Regenerate culture name`)}" class="icon-cw hiddenIcon" style="visibility: hidden"></span>
        </div>
        <div data-col="ancestry">
          <input data-tip="${A(O(`Ancestry`),O(`Culture ancestry or race`),O(`Click and type to change`))}" class="cultureAncestry"
            value="${r.ancestry||``}" autocorrect="off" spellcheck="false" />
        </div>
        <select data-tip="${A(O(`Culture type`),O(`Defines growth model`),O(`Click to change`))}"
          class="cultureType" data-col="type">${H(r.type)}</select>
        <div data-col="base">
          <span data-tip="${O(`Click to re-generate names for burgs with this culture assigned`)}" class="icon-arrows-cw"></span>
          <select data-tip="${A(O(`Culture namesbase`),O(`Click to change`),O(`Click on arrows to re-generate names`))}"
            class="cultureBase">${U(r.base)}</select>
        </div>
        <div data-col="cells">
          <span data-tip="${O(`Number of cells`)}" class="icon-check-empty"></span>
          <div data-tip="${O(`Number of cells`)}" class="cultureCells">${r.cells}</div>
        </div>
        <div data-col="expansionism">
          <span data-tip="${A(O(`Culture expansionism`),O(`Defines competitive size`))}" class="icon-resize-full"></span>
          <input
            data-tip="${A(O(`Culture expansionism`),O(`Defines competitive size`),O(`Click to change, then click Recalculate to apply`))}"
            class="cultureExpan"
            type="number"
            min="0"
            max="99"
            step=".1"
            value=${r.expansionism}
          />
        </div>
        <div data-col="area">
          <span data-tip="${O(`Culture area`)}" class="icon-map-o"></span>
          <div data-tip="${O(`Culture area`)}" class="cultureArea">${k(e)} ${t}</div>
        </div>
        <div data-col="population">
          <span data-tip="${s}" class="icon-male"></span>
          <div data-tip="${s}" class="culturePopulation pointer">${k(o)}</div>
        </div>
        ${M(r)}
        <div data-col="emblems">${W(g.isDiversiform,r.shield)}</div>
        <div data-col="tags">
          <input data-tip="${A(O(`Culture tags`),O(`Click and type to change`))}" class="cultureTags"
            value="${_.format(r.tags)}" autocorrect="off" spellcheck="false" />
        </div>
        ${it(O(`Edit free text notes (legend)`))}
        <span data-col="locate" data-tip="${O(`Locate on map`)}" class="icon-target"></span>
        <span data-col="lock" data-tip="${O(`Lock`)}" class="icon-lock${r.lock?``:`-open`}"></span>
        <span data-col="remove" data-tip="${O(`Remove`)}" class="icon-trash-empty"></span>
      </div>`:n+=`<div
          class="states"
          data-id="${r.i}"
          data-name="${r.name}"
          data-color=""
          data-cells="${r.cells}"
          data-area="${e}"
          data-population="${o}"
          data-base="${r.base}"
          data-type=""
          data-expansionism=""
          data-emblems="${r.shield}"
        >
          <svg width="11" height="11" class="placeholder" data-col="color"></svg>
          <div data-col="name">
            <input data-tip="${A(O(`Neutral culture name`),O(`Click and type to change`))}" class="cultureName italic"
              value="${r.name}" autocorrect="off" spellcheck="false" />
            <span class="icon-cw placeholder"></span>
          </div>
          <div data-col="ancestry"></div>
          <select class="cultureType placeholder" data-col="type">${H(r.type)}</select>
          <div data-col="base">
            <span data-tip="${O(`Click to re-generate names for burgs with this culture assigned`)}" class="icon-arrows-cw"></span>
            <select data-tip="${A(O(`Culture namesbase`),O(`Click to change`),O(`Click on arrows to re-generate names`))}"
              class="cultureBase">${U(r.base)}</select>
          </div>
          <div data-col="cells">
            <span data-tip="${O(`Number of cells`)}" class="icon-check-empty"></span>
            <div data-tip="${O(`Number of cells`)}" class="cultureCells">${r.cells}</div>
          </div>
          <div data-col="expansionism">
            <span class="icon-resize-full placeholder"></span>
            <input class="cultureExpan placeholder" type="number" />
          </div>
          <div data-col="area">
            <span data-tip="${O(`Culture area`)}" class="icon-map-o"></span>
            <div data-tip="${O(`Culture area`)}" class="cultureArea">${k(e)} ${t}</div>
          </div>
          <div data-col="population">
            <span data-tip="${s}" class="icon-male"></span>
            <div data-tip="${s}" class="culturePopulation pointer">${k(o)}</div>
          </div>
          ${M(r)}
          <div data-col="emblems">${W(g.isDiversiform,r.shield)}</div>
          <div data-col="tags"></div>
          <div data-col="note"></div>
          <div data-col="locate"></div>
          <div data-col="lock"></div>
          <div data-col="remove"></div>
        </div>`}let o=r(`culturesBody`);o.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),o.insertAdjacentHTML(`beforeend`,n),r(`culturesFooterCultures`).innerHTML=String(pack.cultures.filter(e=>e.i&&!e.removed).length),r(`culturesFooterCells`).innerHTML=String(pack.cells.h.filter(e=>e>=20).length),r(`culturesFooterArea`).innerHTML=`${k(i)} ${t}`,r(`culturesFooterPopulation`).innerHTML=k(a),r(`culturesFooterArea`).dataset.area=String(i),r(`culturesFooterPopulation`).dataset.population=String(a),le(r(`culturesFooter`),e,R.goto),r(`culturesBody`).querySelectorAll(`:scope > div.states`).forEach(e=>{e.addEventListener(`mouseenter`,q),e.addEventListener(`mouseleave`,J)}),r(`culturesBody`).querySelectorAll(`fill-box`).forEach(e=>void e.addEventListener(`click`,tn)),r(`culturesBody`).querySelectorAll(`div > input.cultureName`).forEach(e=>void e.addEventListener(`input`,nn)),r(`culturesBody`).querySelectorAll(`div > input.cultureAncestry`).forEach(e=>void e.addEventListener(`input`,rn)),r(`culturesBody`).querySelectorAll(`div > input.cultureTags`).forEach(e=>void e.addEventListener(`change`,an)),r(`culturesBody`).querySelectorAll(`div > span.icon-cw`).forEach(e=>void e.addEventListener(`click`,on)),r(`culturesBody`).querySelectorAll(`div > input.cultureExpan`).forEach(e=>void e.addEventListener(`change`,sn)),r(`culturesBody`).querySelectorAll(`div > input.cultureDevelopment`).forEach(e=>void e.addEventListener(`change`,cn)),r(`culturesBody`).querySelectorAll(`div > select.cultureType`).forEach(e=>void e.addEventListener(`change`,ln)),r(`culturesBody`).querySelectorAll(`div > select.cultureBase`).forEach(e=>void e.addEventListener(`change`,un)),r(`culturesBody`).querySelectorAll(`div > select.cultureEmblems`).forEach(e=>void e.addEventListener(`change`,dn)),r(`culturesBody`).querySelectorAll(`div > div.culturePopulation`).forEach(e=>void e.addEventListener(`click`,er)),r(`culturesBody`).querySelectorAll(`div > span.icon-arrows-cw`).forEach(e=>void e.addEventListener(`click`,tr)),r(`culturesBody`).querySelectorAll(`div > span.icon-book`).forEach(e=>void e.addEventListener(`click`,rr)),r(`culturesBody`).querySelectorAll(`div > span.icon-target`).forEach(e=>void e.addEventListener(`click`,ir)),r(`culturesBody`).querySelectorAll(`div > span.icon-trash-empty`).forEach(e=>void e.addEventListener(`click`,ar)),r(`culturesBody`).querySelectorAll(`div > span.icon-lock`).forEach(e=>void e.addEventListener(`click`,$)),r(`culturesBody`).querySelectorAll(`div > span.icon-lock-open`).forEach(e=>void e.addEventListener(`click`,$)),de(j,g.isDiversiform?[]:[`emblems`]),r(`culturesBody`).dataset.type===`percentage`&&(r(`culturesBody`).dataset.type=`absolute`,X()),x.update(j,{width:`fit-content`,position:N})}});function z(){options.app.mode||(P=S.get(j,`filters`,()=>({search:``})),x.closeAll(`#${j}, .stable`),v.show(`cultures`),v.hide(`states`,`biomes`),v.hide(`religions`,`provinces`),en(),V(),Y(),R.reset(),x.open(j,{title:O(`Cultures Editor`),width:`fit-content`,onClose:ni,position:N,onRefresh:B}))}function dt(){P.search=r(`culturesSearch`).value,S.set(j,`filters`,P),R.reset()}function en(){let e=pack.cultures.some(e=>e.i&&!e.removed&&!!e.ancestry?.trim()),t=L.find(e=>e.key===`ancestry`);t&&(t.hidden=!e),x.destroy(`culturesEditor`);let n=`<div id="culturesEditor" class="dialog stable editorDialog">
    <style>
      #culturesEditor .totalLine > div {
        margin-left: 12px;
      }
    </style>
    <div id="culturesBody" class="table" data-type="absolute">${se({dialogId:j,columns:L})}</div>
    <div id="culturesFilters" data-tip="${O(`Apply a filter`)}" class="editorFilters">
      <label for="culturesSearch" data-tip="${O(`Filter by name, ancestry, type, or tag`)}">
        ${O(`Search`)}: <input id="culturesSearch" type="search" />
      </label>
    </div>

    <div id="culturesFooter" class="totalLine">
      <div data-tip="${O(`Cultures number`)}">${O(`Cultures`)}:&nbsp;<span id="culturesFooterCultures">0</span></div>
      <div data-tip="${O(`Number of land cells`)}" data-col="cells">${O(`Cells`)}:&nbsp;<span id="culturesFooterCells">0</span></div>
      <div data-tip="${O(`Total land area`)}" data-col="area">${O(`Land area`)}:&nbsp;<span id="culturesFooterArea">0</span></div>
      <div data-tip="${O(`Total population`)}" data-col="population">${O(`Population`)}:&nbsp;<span id="culturesFooterPopulation">0</span></div>
    </div>

    <div id="culturesBottom" class="editorToolbar">
      <button id="culturesEditorRefresh" data-tip="${O(`Refresh`)}" class="icon-cw"></button>
      <button id="culturesEditStyle" data-tip="${O(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="culturesLegend" data-tip="${O(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="culturesPercentage" data-tip="${O(`Toggle percentage / absolute values views`)}" class="icon-percent"></button>
      <button id="culturesHeirarchy" data-tip="${O(`Cultures tree`)}" class="icon-sitemap"></button>
      <button id="culturesManually" data-tip="${O(`Manually re-assign cultures`)}" class="icon-brush"></button>
      <button id="culturesEditNamesBase" data-tip="${O(`Edit a database used for names generation`)}" class="icon-font"></button>
      <button id="culturesAdd" data-tip="${A(O(`Add`),O(`Hold Shift to add multiple`))}" class="icon-plus"></button>
      <button id="culturesExport" data-tip="${O(`Save data as a CSV file`)}" class="icon-download"></button>
      <button id="culturesImport" data-tip="${O(`Upload data from a CSV file`)}" class="icon-upload"></button>
      <button id="culturesRecalculate" data-tip="${O(`Recalculate cultures based on current values of growth-related attributes`)}" class="icon-retweet"></button>
      <span
        data-tip="${O(`Allow culture centers, expansion and type changes to take an immediate effect`)}"
        class="editorToolbarPanel"
        style="display: inline-flex"
      >
        ${et(`culturesAutoChange`,`<i>${O(`auto-apply changes`)}</i>`)}
      </span>
    </div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,n),r(`culturesSearch`).value=P.search,r(`culturesSearch`).addEventListener(`input`,dt),nt(j,R.reset),at(j,({cellId:e})=>pack.cells.culture[e]),r(`culturesEditorRefresh`).addEventListener(`click`,B),ue({dialogId:j,columns:L,onUpdate:()=>x.update(j,{width:`fit-content`,position:N})}),r(`culturesEditStyle`).addEventListener(`click`,()=>void i.StyleEditor.open(`cultures`)),r(`culturesLegend`).addEventListener(`click`,sr),r(`culturesPercentage`).addEventListener(`click`,X),r(`culturesHeirarchy`).addEventListener(`click`,cr),r(`culturesRecalculate`).addEventListener(`click`,()=>Z(!0)),r(`culturesManually`).addEventListener(`click`,lr),r(`culturesEditNamesBase`).addEventListener(`click`,()=>i.NamesbasesOverview.open()),r(`culturesAdd`).addEventListener(`click`,dr),r(`culturesExport`).addEventListener(`click`,ti),r(`culturesImport`).addEventListener(`click`,()=>y.pick(ii))}function B(){V(),R.refresh(),Y()}function V(){let{cells:e,cultures:t,burgs:n}=pack;t.forEach(e=>{e.cells=e.area=e.rural=e.urban=0});for(let r of e.i){if(e.h[r]<20)continue;let i=e.culture[r];t[i].cells+=1,t[i].area+=e.area[r],t[i].rural+=e.pop[r];let a=e.burg[r];a&&(t[i].urban+=n[a].population)}}function H(e){let t=``;return c.forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${p[n]??n}</option>`}),t}function U(e){let t=``;for(let{id:n,name:r}of m.sorted(m.all))t+=`<option ${e===n?`selected`:``} value="${n}">${r}</option>`;return m.has(e)||(t+=`<option selected value="${e}">${O(`removed`)}</option>`),t}function W(e,t){if(!e)return``;let n=Object.keys(g.shields.types).flatMap(e=>Object.keys(g.shields[e])).map(e=>`<option ${e===t?`selected`:``} value="${e}">${ne[e]??e}</option>`);return`<select data-tip="${A(O(`Emblem shape associated with culture`),O(`Click to change`))}" class="cultureEmblems">${n}</select>`}var G=e=>Number(`data`in e?e.id:e.target?.dataset.id),K=e=>`data`in e&&e.data.shadow?e.data.name:null,q=T(t=>{if(!v.isOn(`cultures`)||options.app.mode)return;let r=n().duration(2e3).ease(re),i=K(t);if(i!==null){let t=pack.cultures.filter(e=>e.i&&!e.removed&&e.ancestry?.trim()===i);for(let n of t)e(v.get(`cultures`).find()).select(`#culture${n.i}`).raise().transition(r).attr(`stroke-width`,2.5).attr(`stroke`,`#d0240f`),e(v.get(`controls`).find()).select(`#cultureCenter${n.i}`).raise().transition(r).attr(`r`,`6em`).attr(`stroke`,`#d0240f`);return}let a=G(t);e(v.get(`cultures`).find()).select(`#culture${a}`).raise().transition(r).attr(`stroke-width`,2.5).attr(`stroke`,`#d0240f`),e(v.get(`controls`).find()).select(`#cultureCenter${a}`).raise().transition(r).attr(`r`,`6em`).attr(`stroke`,`#d0240f`)},200);function J(t){if(!v.isOn(`cultures`))return;let n=K(t);if(n!==null){let t=pack.cultures.filter(e=>e.i&&!e.removed&&e.ancestry?.trim()===n);for(let n of t)e(v.get(`cultures`).find()).select(`#culture${n.i}`).transition().attr(`stroke-width`,null).attr(`stroke`,null),e(v.get(`controls`).find()).select(`#cultureCenter${n.i}`).transition().attr(`r`,`4em`).attr(`stroke`,null);return}let r=G(t);e(v.get(`cultures`).find()).select(`#culture${r}`).transition().attr(`stroke-width`,null).attr(`stroke`,null),e(v.get(`controls`).find()).select(`#cultureCenter${r}`).transition().attr(`r`,`4em`).attr(`stroke`,null)}function tn(){let t=this.getAttribute(`fill`)||`#ffffff`,n=+this.parentNode.dataset.id;i.ColorPicker.open(t,t=>{this.fill=t,pack.cultures[n].color=t,e(v.get(`cultures`).find()).select(`#culture${n}`).attr(`fill`,t),e(v.get(`controls`).find()).select(`#cultureCenter${n}`).attr(`fill`,t)})}function nn(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.name=this.value,this.value.trim()&&f.rename(t,this.value)}function rn(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.ancestry=this.value.trim(),f.setAncestry(t,this.value)}function an(){let e=+this.closest(`.states`).dataset.id;_.set(pack.cultures[e],this.value),this.value=_.format(pack.cultures[e].tags),P.search&&R.refresh()}function on(){let e=+this.closest(`.states`).dataset.id;if(!m.has(pack.cultures[e].base)){w(O(`Namesbase is not defined, please select a valid namesbase`),`error`);return}let t=ee.getPeople(pack.cultures[e].base);this.parentNode.querySelector(`input.cultureName`).value=t,f.rename(e,t)}function sn(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.expansionism=this.value,+this.value>=0&&+this.value<=99&&(f.setExpansionism(t,+this.value),Z())}function cn(){let e=pack.cultures[+this.closest(`.states`).dataset.id],t=Math.round(+this.value);t>=1&&t<=100&&f.setDevelopment(e.i,t),this.value=String(e.development??33)}function ln(){let e=+this.parentNode.dataset.id;this.parentNode.dataset.type=this.value;let t=this.value;pack.cultures[e].type=t,Z()}async function un(){let e=this.closest(`.states`),t=+e.dataset.id,n=e.dataset.base;f.setBase(t,this.value),await m.loadUsed(),e.dataset.base=this.value,a(o.placesOf(t),n,()=>v.draw(`labels`))}function dn(){let e=this.closest(`.states`),n=+e.dataset.id;f.setEmblemShape(n,this.value),e.dataset.emblems=pack.cultures[n].shield;let r=(e,n)=>{let r=t(e);r&&n&&(r.remove(),ae.trigger(e,n))};for(let e of pack.states)e.i&&e.culture===n&&r(`stateCOA${e.i}`,e.coa);for(let e of pack.provinces)e.i&&pack.cells.culture[e.center]===n&&r(`provinceCOA${e.i}`,e.coa);for(let e of pack.burgs)e?.i&&e.culture===n&&r(`burgCOA${e.i}`,e.coa)}function er(){let e=+this.closest(`.states`).dataset.id,t=pack.cultures[e];if(!t.cells){w(O(`No cells, cannot change population`),`error`);return}let n=E((t.rural??0)*options.map.units.population.scale),i=E((t.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),a=n+i,o=e=>Number(e).toLocaleString(),s=pack.burgs.filter(t=>!t.removed&&t.culture===e);x.message({message:`<div>
    <i>${O(`Change population of all cells assigned to the culture`)}</i>
    <div style="margin: 0.5em 0">
      ${O(`Rural`)}: <input type="number" min="0" step="1" id="ruralPop" value=${n} style="width:6em" />
      ${O(`Urban`)}: <input type="number" min="0" step="1" id="urbanPop" value=${i} style="width:6em"
        ${s.length?``:`disabled`} />
    </div>
    <div>${O(`Total population`)}: ${o(a)} ⇒ <span id="totalPop">${o(a)}</span>
      (<span id="totalPopPerc">100</span>%)
    </div>
  </div>`,title:O(`Change culture population`),width:`24em`,buttons:[{label:O(`Apply`),onClick:()=>{try{f.setPopulation(e,+c.value||0,+l.value||0)}catch(e){return w(D(e),`error`),!1}v.draw(`population`),B()}},{label:O(`Cancel`)}]});let c=r(`ruralPop`),l=r(`urbanPop`),u=r(`totalPop`),d=r(`totalPopPerc`),p=()=>{let e=c.valueAsNumber+l.valueAsNumber;Number.isNaN(e)||(u.innerHTML=o(e),d.innerHTML=String(E(e/a*100)))};c.oninput=()=>p(),l.oninput=()=>p()}function tr(){let e=+this.closest(`.states`).dataset.id;if(!m.has(pack.cultures[e].base)){w(O(`Namesbase is not defined, please select a valid namesbase`),`error`);return}let t=pack.burgs.filter(t=>t.i&&t.culture===e&&!t.removed&&!t.lock);te.regenerateNames(t),v.draw(`labels`),w(O(`Burg names regenerated: {{burgs}}`,{burgs:t.length}),`success`)}function nr(t){e(v.get(`cultures`).find()).select(`#culture${t}`).remove(),e(v.get(`controls`).find()).select(`#cultureCenter${t}`).remove(),f.remove(t),B()}function rr(){let e=+this.closest(`.states`).dataset.id;i.NotesEditor.open({type:`culture`,id:e})}function ir(){let t=+this.closest(`.states`).dataset.id;ot(e(v.get(`cultures`).find()).select(`#culture${t}`).node(),4)}function ar(){if(options.app.mode)return;let e=+this.closest(`.states`).dataset.id;x.confirm({title:O(`Remove`),message:`${O(`Are you sure you want to remove the culture?`)}<br>${O(`This action cannot be reverted`)}`,confirm:O(`Remove`),onConfirm:()=>nr(e)})}function Y(){let t=O(`Drag to move the culture center (ancestral home)`),n=e(v.get(`controls`).find());n.select(`#cultureCenters`).remove();let i=n.append(`g`).attr(`id`,`cultureCenters`).attr(`stroke`,`#444444`).html(`<style>
    #cultureCenters {
      font-size: var(--px);
      stroke-width: calc(1.5 * var(--px));
      cursor: move;
    }
    </style>`),a=pack.cultures.filter(e=>e.i&&!e.removed);i.selectAll(`circle`).data(a).enter().append(`circle`).attr(`id`,e=>`cultureCenter${e.i}`).attr(`data-id`,e=>e.i).attr(`r`,`4em`).attr(`fill`,e=>e.color??null).attr(`cx`,e=>pack.cells.p[e.center][0]).attr(`cy`,e=>pack.cells.p[e.center][1]).attr(`data-tip`,t).on(`mouseenter`,(e,t)=>{r(`culturesBody`).querySelector(`div[data-id='${t.i}']`)?.classList.add(`selected`),q(e)}).on(`mouseleave`,(e,t)=>{r(`culturesBody`).querySelector(`div[data-id='${t.i}']`)?.classList.remove(`selected`),J(e)}).call(oe().on(`start`,or))}function or(e){let t=+this.id.slice(13),n=lt(this.getAttribute(`transform`)),r=+n[0]-e.x,i=+n[1]-e.y,a=T(function(e){let{x:n,y:a}=e;this.setAttribute(`transform`,`translate(${r+n},${i+a})`);let o=s.findCell(n,a);if(!(o==null||pack.cells.h[o]<20)){try{f.moveCenter(t,n,a)}catch(e){w(D(e),`error`);return}Z()}},50);e.on(`drag`,a)}function sr(){ie.toggle(ut,()=>pack.cultures.filter(e=>e.i&&!e.removed&&e.cells).sort((e,t)=>(t.area??0)-(e.area??0)).map(e=>[e.i,e.color??``,e.name]),O(`No cultures to show`))}function X(){if(r(`culturesBody`).dataset.type===`absolute`){r(`culturesBody`).dataset.type=`percentage`;let e=+r(`culturesFooterCells`).textContent,t=+r(`culturesFooterArea`).dataset.area,n=+r(`culturesFooterPopulation`).dataset.population;r(`culturesBody`).querySelectorAll(`:scope > div.states`).forEach(r=>{let{cells:i,area:a,population:o}=r.dataset;r.querySelector(`.cultureCells`).textContent=`${E(+i/e*100)}%`,r.querySelector(`.cultureArea`).textContent=`${E(+a/t*100)}%`,r.querySelector(`.culturePopulation`).textContent=`${E(+o/n*100)}%`})}else r(`culturesBody`).dataset.type=`absolute`,R.refresh()}async function cr(){options.app.mode||i.HierarchyTree.open({type:`cultures`,data:pack.cultures,onNodeEnter:q,onNodeLeave:J,getDescription:e=>{if(e.shadow)return O(`{{- ancestry}} ancestry`,{ancestry:e.name});let{name:t,type:n,rural:r,urban:i}=e,a=(r??0)*options.map.units.population.scale+(i??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,o=a>0?O(`{{- population}} people`,{population:k(E(a))}):O(`Extinct`);return A(O(`{{- culture}} culture`,{culture:t}),p[n]??n,o)},getShape:({type:e,shadow:t})=>{if(t||e===`Generic`)return`circle`;if(e===`River`)return`diamond`;if(e===`Lake`)return`hexagon`;if(e===`Naval`)return`square`;if(e===`Highland`)return`concave`;if(e===`Nomadic`)return`octagon`;if(e===`Hunting`)return`pentagon`}})}function Z(e){(e||r(`culturesAutoChange`).checked)&&(f.recalculate(),v.draw(`cultures`),B())}function lr(){v.show(`cultures`),i.PaintEditor.open({title:O(`Paint Cultures`),parentDialogId:j,onClose:z,items:pack.cultures.filter(e=>!e.removed).map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`,lock:!!e.lock})),dontOverrideControl:!0,getValue:e=>pack.cells.culture[e],filterCell:e=>u(e,pack),onApply:ur})}function ur(e){for(let[t,n]of ct(e))f.setCells(t,n);e.size&&(v.draw(`cultures`),t(j)&&B())}function dr(){this.classList.contains(`pressed`)?Q():(options.app.mode=`addCulture`,this.classList.add(`pressed`),C.pin(`cultureAdd`,O(`Click on the map to add a new culture`)),e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,ei),r(`culturesBody`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function Q(){options.app.mode=null,tt(),C.unpin(`cultureAdd`),r(`culturesBody`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=r(`culturesAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}async function ei(e){let[t,n]=st(e);try{f.add(t,n)}catch(e){w(D(e),`error`);return}e.shiftKey===!1&&Q(),await m.loadUsed(),Y(),R.refresh()}function ti(){let e=d(`2`),t=I.map(t=>t===`Area`?`Area ${e}`:t),n=R.view().all.map(e=>{let t=l(e.area??0),n=E((e.rural??0)*options.map.units.population.scale+(e.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),r=m.all.find(({id:t})=>t===e.base)?.name??``,i=(e.origins??[]).filter(e=>!!e).map(e=>pack.cultures[e].name);return[e.i,e.name,e.i&&e.ancestry||``,e.i&&e.color||``,e.cells||0,e.i?e.expansionism||0:``,e.i?e.development??33:``,e.i?e.type:``,t,n,r,e.shield,i.join(`, `),_.format(e.tags)]});y.download(`Cultures`,t,n)}function ni(){e(v.get(`controls`).find()).select(`#cultureCenters`).remove(),options.app.mode===`addCulture`&&Q(),F=[],x.destroy(`culturesEditor`)}var ri=e=>(e.origins??[]).filter(e=>!!e).map(e=>pack.cultures[e].name).join(`, `);async function ii(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>pack.cultures[e]?.removed?void 0:pack.cultures[e],a=pack.cultures.filter(e=>!e.removed),o=new Map(a.map(e=>[e.i,ri(e)])),s=new Map(a.map(e=>[e.name,e.i])),c=e=>s.get(e)??y.byName(pack.cultures,e).i;await i.CsvUpload.update(e,I,{find:r,units:[`Area`],text:[`Name`,`Ancestry`,`Tags`]},(e,i)=>{let a=r(e);i.apply(`Name`,t=>f.rename(e,t),a.name),i.apply(`Ancestry`,t=>f.setAncestry(e,t),a.ancestry),i.apply(`Color`,t=>f.recolor(e,t),a.color),i.apply(`Expansionism`,t=>f.setExpansionism(e,+t),a.expansionism),i.apply(`Development`,t=>f.setDevelopment(e,+t),a.development),i.apply(`Type`,t=>f.setType(e,t),a.type),i.apply(`Namesbase`,t=>f.setBase(e,y.byName(m.all,t).id),m.all.find(({id:e})=>e===a.base)?.name),i.apply(`Emblems Shape`,t=>f.setEmblemShape(e,t),a.shield),i.assign(`Origins`,t=>f.setOrigins(e,t?t.split(`,`).map(e=>c(e.trim())):[0]),o.get(e)),i.assign(`Tags`,e=>_.set(a,e),_.format(a.tags)),i.population([(a.rural??0)*t,(a.urban??0)*t*n.rate],(t,n)=>f.setPopulation(e,t,n),[`Population`])})&&(await m.loadUsed(),v.draw(`cultures`,`emblems`),B())}function $(){if(options.app.mode)return;let e=+this.closest(`.states`).dataset.id,t=this.classList;f.setLocked(e,!pack.cultures[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`)}var ai={open:z,showHierarchy:cr};export{ai as CulturesEditor};