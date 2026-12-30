import{B as e,a as t,f as n,i as r}from"./node-utils-C6c-U09T.js";import{t as i}from"./controllers-DcUC90yF.js";import{Ar as a,Nt as o,Pr as s,Pt as c,_r as l,gr as u,xn as d}from"./options-model-g1quuUeT.js";import{B as f,H as p,f as m,o as ee,s as te,x as ne}from"./app-qdxBEmce.js";import{Bt as re,n as ie,t as h}from"./layers-BfH8EJ-D.js";import{t as ae}from"./drag-D0_6nXWx.js";import{t as g}from"./csv-bLe8LWIh.js";import{a as _,i as oe,o as se,r as ce,t as v}from"./dialog-BGHaf-ct.js";import{t as y}from"./highlighting-DHSH80VR.js";import{t as b}from"./state-BSYQvKgg.js";import{n as le}from"./highlight-BtqIHuy5.js";import{t as ue}from"./map-pointer-Cf6zH0Xs.js";import{t as x}from"./status-line-2RqaakxJ.js";import{t as S}from"./toasts-BWfgyVDa.js";import{r as C,v as de}from"./common-utils-9bBtbVSY.js";import{O as w,f as T,h as E,i as D,k as O,r as k}from"./index-GMZ7MzOX.js";var A=`religionsEditor`,j=[`Id`,`Name`,`Color`,`Type`,`Form`,`Supreme Deity`,`Culture`,`Area`,`Cells`,`Believers`,`Origins`,`Potential`,`Expansionism`,`Tags`],et=`Religions`,M={my:`right top`,at:`right-10 top+10`,of:`svg`},N,P=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:D(`Religion`),width:`14em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`type`,label:D(`Type`),width:`7.5em`,defaultSort:`asc`,sortBy:e=>e.type||``,sortType:`alpha`},{key:`form`,label:D(`Form`),width:`7em`,mobileHidden:!0,sortBy:e=>e.form||``,sortType:`alpha`},{key:`deity`,label:D(`Deity`),width:`14em`,mobileHidden:!0,sortBy:e=>e.deity||``,sortType:`alpha`},{key:`area`,label:D(`Area`),width:`7em`,mobileHidden:!0,sortBy:e=>e.area||0},{key:`population`,label:D(`Population`),width:`6em`,sortBy:e=>(e.rural||0)*options.map.units.population.scale+(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate},{key:`expansion`,label:D(`Expansion`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.expansion||``,sortType:`alpha`},{key:`expansionism`,label:D(`Expansionism`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.expansionism||0},{key:`tags`,label:D(`Tags`),width:`10em`,hidden:!0,sortBy:e=>d.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],F=oe({dialogId:A,getData:()=>te(A,function(){let e=N?.search?.toLowerCase().trim(),t=pack.religions.filter(e=>!e.removed&&!(e.i&&!e.cells&&!N.showExtinct));return e?t.filter(t=>d.matches(e,t.name,t.tags,[t.deity,t.form,t.type])):t}(),P),onUpdate:function(e){let t=` ${c()}`,n=``,i=0,a=0;for(let t of e.all)i+=o(t.area??0),a+=w((t.rural??0)*options.map.units.population.scale+(t.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate);for(let r of e.rows){let e=o(r.area??0),i=(r.rural??0)*options.map.units.population.scale,a=(r.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,s=w(i+a),c=k(D(`Believers: {{total}}; Rural areas: {{rural}}; Urban areas: {{urban}}`,{total:O(s),rural:O(i),urban:O(a)}),D(`Click to change`));r.i?n+=`<div
      class="states"
      data-id=${r.i}
      data-name="${r.name}"
      data-color="${r.color}"
      data-area=${e}
      data-population=${s}
      data-type="${r.type}"
      data-form="${r.form}"
      data-deity="${r.deity||``}"
      data-expansion="${r.expansion}"
      data-expansionism="${r.expansionism}"
    >
      <fill-box fill="${r.color}" data-col="color"></fill-box>
      <input data-tip="${k(D(`Name`),D(`Click and type to change`))}" class="religionName"
        value="${r.name}" autocorrect="off" spellcheck="false" data-col="name" />
      <select data-tip="${D(`Religion type`)}" class="religionType" data-col="type">
        ${V(r.type)}
      </select>
      <input data-tip="${D(`Religion form`)}" class="religionForm"
        value="${r.form}" autocorrect="off" spellcheck="false" data-col="form" />
      <div data-col="deity">
        <span data-tip="${D(`Click to re-generate supreme deity`)}" class="icon-arrows-cw pointer"></span>
        <input data-tip="${D(`Religion supreme deity`)}" class="religionDeity"
          value="${r.deity||``}" autocorrect="off" spellcheck="false" />
      </div>
      <div data-col="area">
        <span data-tip="${D(`Religion area`)}" style="padding-right: 4px" class="icon-map-o"></span>
        <div data-tip="${D(`Religion area`)}" class="religionArea">${O(e)+t}</div>
      </div>
      <div data-col="population">
        <span data-tip="${c}" class="icon-male"></span>
        <div data-tip="${c}" class="religionPopulation pointer">${O(s)}</div>
      </div>
      ${tt(r)}
      <div data-col="tags">
        <input
          data-tip="${D(`Tags (comma-separated)`)}"
          class="religionTags"
          value="${d.format(r.tags)}"
          placeholder="${D(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      ${ne(D(`Edit free text notes (legend)`))}
      <span data-col="locate" data-tip="${D(`Locate on map`)}" class="icon-target"></span>
      <span data-col="lock" data-tip="${D(`Lock`)}" class="icon-lock${r.lock?``:`-open`}"></span>
      <span data-col="remove" data-tip="${D(`Remove`)}" class="icon-trash-empty"></span>
    </div>`:n+=`<div
        class="states"
        data-id="${r.i}"
        data-name="${r.name}"
        data-color=""
        data-area="${e}"
        data-population="${s}"
        data-type=""
        data-form=""
        data-deity=""
        data-expansion=""
        data-expansionism=""
      >
        <svg width="9" height="9" class="placeholder" data-col="color"></svg>
        <input data-tip="${k(D(`Name`),D(`Click and type to change`))}" class="religionName italic"
          value="${r.name}" autocorrect="off" spellcheck="false" data-col="name" />
        <select data-tip="${D(`Religion type`)}" class="religionType placeholder" data-col="type">
          ${V(r.type)}
        </select>
        <input data-tip="${D(`Religion form`)}" class="religionForm placeholder" value="" autocorrect="off" spellcheck="false" data-col="form" />
        <div data-col="deity">
          <span class="icon-arrows-cw placeholder"></span>
          <input class="religionDeity placeholder" value="" autocorrect="off" spellcheck="false" />
        </div>
        <div data-col="area">
          <span data-tip="${D(`Religion area`)}" style="padding-right: 4px" class="icon-map-o"></span>
          <div data-tip="${D(`Religion area`)}" class="religionArea">${O(e)+t}</div>
        </div>
        <div data-col="population">
          <span data-tip="${c}" class="icon-male"></span>
          <div data-tip="${c}" class="religionPopulation pointer">${O(s)}</div>
        </div>
        <div data-col="expansion">
          <span class="icon-resize-full-alt placeholder"></span>
          <span class="religionExtent placeholder">n/a</span>
        </div>
        <div data-col="expansionism">
          <span class="icon-resize-full placeholder"></span>
          <input class="religionExpantion placeholder" disabled type="number" value="0" />
        </div>
        <div data-col="tags"></div>
        <div data-col="note"></div>
        <div data-col="locate"></div>
        <div data-col="lock"></div>
        <div data-col="remove"></div>
      </div>`}let s=r(`religionsBody`);s.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),s.insertAdjacentHTML(`beforeend`,n);let l=pack.religions.filter(e=>e.i&&!e.removed);r(`religionsOrganized`).innerHTML=String(l.filter(e=>e.type===`Organized`).length),r(`religionsHeresies`).innerHTML=String(l.filter(e=>e.type===`Heresy`).length),r(`religionsCults`).innerHTML=String(l.filter(e=>e.type===`Cult`).length),r(`religionsFolk`).innerHTML=String(l.filter(e=>e.type===`Folk`).length),r(`religionsFooterArea`).innerHTML=O(i)+t,r(`religionsFooterPopulation`).innerHTML=O(a),r(`religionsFooterArea`).dataset.area=String(i),r(`religionsFooterPopulation`).dataset.population=String(a),se(r(`religionsFooter`),e,F.goto),r(`religionsBody`).querySelectorAll(`:scope > .states`).forEach(e=>{e.addEventListener(`mouseenter`,U),e.addEventListener(`mouseleave`,W)}),r(`religionsBody`).querySelectorAll(`fill-box`).forEach(e=>void e.addEventListener(`click`,nt)),r(`religionsBody`).querySelectorAll(`div > input.religionName`).forEach(e=>void e.addEventListener(`input`,rt)),r(`religionsBody`).querySelectorAll(`div > select.religionType`).forEach(e=>void e.addEventListener(`change`,it)),r(`religionsBody`).querySelectorAll(`div > input.religionForm`).forEach(e=>void e.addEventListener(`input`,at)),r(`religionsBody`).querySelectorAll(`div > input.religionDeity`).forEach(e=>void e.addEventListener(`input`,G)),r(`religionsBody`).querySelectorAll(`div > span.icon-arrows-cw`).forEach(e=>void e.addEventListener(`click`,st)),r(`religionsBody`).querySelectorAll(`div > div.religionPopulation`).forEach(e=>void e.addEventListener(`click`,ct)),r(`religionsBody`).querySelectorAll(`div > select.religionExtent`).forEach(e=>void e.addEventListener(`change`,lt)),r(`religionsBody`).querySelectorAll(`div > input.religionExpantion`).forEach(e=>void e.addEventListener(`change`,ut)),r(`religionsBody`).querySelectorAll(`div > input.religionTags`).forEach(e=>void e.addEventListener(`change`,ot)),r(`religionsBody`).querySelectorAll(`div > span.icon-trash-empty`).forEach(e=>void e.addEventListener(`click`,dt)),r(`religionsBody`).querySelectorAll(`div > span.icon-book`).forEach(e=>void e.addEventListener(`click`,un)),r(`religionsBody`).querySelectorAll(`div > span.icon-target`).forEach(e=>void e.addEventListener(`click`,dn)),r(`religionsBody`).querySelectorAll(`div > span.icon-lock`).forEach(e=>void e.addEventListener(`click`,Z)),r(`religionsBody`).querySelectorAll(`div > span.icon-lock-open`).forEach(e=>void e.addEventListener(`click`,Z)),r(`religionsBody`).dataset.type===`percentage`&&(r(`religionsBody`).dataset.type=`absolute`,q()),v.update(A,{width:`fit-content`,position:M})}});function I(){options.app.mode||(N=b.get(A,`filters`,()=>({showExtinct:!1,search:``})),v.closeAll(`#${A}, .stable`),h.show(`religions`),h.hide(`states`,`biomes`),h.hide(`cultures`,`provinces`),R(),B(),K(),F.reset(),v.open(A,{title:D(`Religions Editor`),width:`fit-content`,onClose:er,position:M,onRefresh:z}))}function L(){N.search=r(`religionsSearch`).value,b.set(A,`filters`,N),F.reset()}function R(){v.destroy(`religionsEditor`);let e=`<div id="religionsEditor" class="dialog stable editorDialog">
    <style>
      #religionsEditor .totalLine > div {
        margin-left: 12px;
      }

      #religionsEditor .states .icon-resize-full-alt {
        padding-right: 2px;
      }
    </style>
    <div id="religionsBody" class="table" data-type="absolute">${_({dialogId:A,columns:P})}</div>
    <div id="religionsFilters" data-tip="${D(`Apply a filter`)}" class="editorFilters">
      <label for="religionsSearch" data-tip="${D(`Filter by name, deity, form, type, or tag`)}">
        ${D(`Search`)}: <input id="religionsSearch" type="search" />
      </label>
    </div>

    <div id="religionsFooter" class="totalLine">
      <div data-tip="${D(`Total number of organized religions`)}">
        ${D(`Organized`,{context:`count`})}:&nbsp;<span id="religionsOrganized">0</span>
      </div>
      <div data-tip="${D(`Total number of heresies`)}">
        ${D(`Heresies`)}:&nbsp;<span id="religionsHeresies">0</span>
      </div>
      <div data-tip="${D(`Total number of cults`)}">
        ${D(`Cults`)}:&nbsp;<span id="religionsCults">0</span>
      </div>
      <div data-tip="${D(`Total number of folk religions`)}">
        ${D(`Folk`,{context:`count`})}:&nbsp;<span id="religionsFolk">0</span>
      </div>
      <div data-tip="${D(`Total land area`)}" data-col="area">
        ${D(`Land area`)}:&nbsp;<span id="religionsFooterArea">0</span>
      </div>
      <div data-tip="${D(`Total number of believers (population)`)}" data-col="population">
        ${D(`Believers`)}:&nbsp;<span id="religionsFooterPopulation">0</span>
      </div>
    </div>

    <div id="religionsBottom" class="editorToolbar">
      <button id="religionsEditorRefresh" data-tip="${D(`Refresh`)}" class="icon-cw"></button>
      <button id="religionsEditStyle" data-tip="${D(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="religionsLegend" data-tip="${D(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="religionsPercentage" data-tip="${D(`Toggle percentage / absolute values views`)}" class="icon-percent"></button>
      <button id="religionsHeirarchy" data-tip="${D(`Religions tree`)}" class="icon-sitemap"></button>
      <button id="religionsExtinct" data-tip="${D(`Show/hide extinct religions (religions without cells)`)}" class="icon-eye-off"></button>

      <button id="religionsManually" data-tip="${D(`Manually re-assign religions`)}" class="icon-brush"></button>
      <button id="religionsAdd" data-tip="${k(D(`Add`),D(`Hold Shift to add multiple`))}" class="icon-plus"></button>
      <button id="religionsExport" data-tip="${D(`Save data as a CSV file`)}" class="icon-download"></button>
      <button id="religionsImport" data-tip="${D(`Upload data from a CSV file`)}" class="icon-upload"></button>
      <button id="religionsRecalculate" data-tip="${D(`Recalculate religions based on current values of growth-related attributes`)}" class="icon-retweet"></button>
      <span
        data-tip="${D(`Allow religion center, extent, and expansionism changes to take an immediate effect`)}"
        class="editorToolbarPanel"
      >
        ${p(`religionsAutoChange`,`<i>${D(`auto-apply changes`)}</i>`)}
      </span>
    </div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),Y();let t=r(`religionsSearch`);t.value=N.search??``,t.addEventListener(`input`,L),ee(A,F.reset),y(A,({cellId:e})=>pack.cells.religion[e]),r(`religionsEditorRefresh`).addEventListener(`click`,z),ce({dialogId:A,columns:P,onUpdate:()=>v.update(A,{width:`fit-content`,position:M})}),r(`religionsEditStyle`).addEventListener(`click`,()=>void i.StyleEditor.open(`religions`)),r(`religionsLegend`).addEventListener(`click`,nn),r(`religionsPercentage`).addEventListener(`click`,q),r(`religionsHeirarchy`).addEventListener(`click`,J),r(`religionsExtinct`).addEventListener(`click`,rn),r(`religionsManually`).addEventListener(`click`,an),r(`religionsAdd`).addEventListener(`click`,sn),r(`religionsExport`).addEventListener(`click`,ln),r(`religionsImport`).addEventListener(`click`,()=>g.pick(nr)),r(`religionsRecalculate`).addEventListener(`click`,()=>Q(!0))}function z(){B(),F.refresh()}function B(){let{cells:e,religions:t,burgs:n}=pack;t.forEach(e=>{e.cells=e.area=e.rural=e.urban=0});for(let r of e.i){if(e.h[r]<20)continue;let i=e.religion[r];t[i].cells+=1,t[i].area+=e.area[r],t[i].rural+=e.pop[r];let a=e.burg[r];a&&(t[i].urban+=n[a].population)}}function V(e){let t=``;return[`Folk`,`Organized`,`Cult`,`Heresy`].forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${l[n]??n}</option>`}),t}function tt(e){if(e.type===`Folk`){let e=D(`Folk religions are not competitive and do not expand. Initially they cover all cells of their parent culture, but get ousted by organized religions when they expand`);return`
      <div data-col="expansion">
        <span data-tip="${e}" class="icon-resize-full-alt"></span>
        <span data-tip="${e}" class="religionExtent">${D(`culture`)}</span>
      </div>
      <div data-col="expansionism">
        <span data-tip="${e}" class="icon-resize-full"></span>
        <input data-tip="${e}" class="religionExpantion" disabled type="number" value='0' />
      </div>`}return`
    <div data-col="expansion">
      <span data-tip="${D(`Potential religion extent`)}" class="icon-resize-full-alt"></span>
      <select data-tip="${D(`Potential religion extent`)}" class="religionExtent">
        ${function(e){let t=``;return[`global`,`state`,`culture`].forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${u[n]??n}</option>`}),t}(e.expansion)}
      </select>
    </div>
    <div data-col="expansionism">
      <span data-tip="${k(D(`Religion expansionism`),D(`Defines competitive size`))}" class="icon-resize-full"></span>
      <input
        data-tip="${k(D(`Religion expansionism`),D(`Defines competitive size`),D(`Click to change, then click Recalculate to apply`))}"
        class="religionExpantion"
        type="number"
        min="0"
        max="99"
        step=".1"
        value=${e.expansionism}
      />
    </div>`}var H=e=>Number(`data`in e?e.id:e.target?.dataset.id),U=C(t=>{let i=H(t),a=r(`religionsBody`).querySelector(`div[data-id='${i}']`);if(a&&a.classList.add(`active`),!h.isOn(`religions`)||options.app.mode)return;let o=n().duration(2e3).ease(re);e(h.get(`religions`).find()).select(`#religion${i}`).raise().transition(o).attr(`stroke-width`,2.5).attr(`stroke`,`#d0240f`),e(h.get(`controls`).find()).select(`#religionsCenter${i}`).raise().transition(o).attr(`r`,`6em`).attr(`stroke`,`#d0240f`)},200);function W(t){let n=H(t),i=r(`religionsBody`).querySelector(`div[data-id='${n}']`);i&&i.classList.remove(`active`),e(h.get(`religions`).find()).select(`#religion${n}`).transition().attr(`stroke-width`,null).attr(`stroke`,null),e(h.get(`controls`).find()).select(`#religionsCenter${n}`).transition().attr(`r`,`4em`).attr(`stroke`,null)}function nt(){let t=this.getAttribute(`fill`)||`#ffffff`,n=+this.parentNode.dataset.id;i.ColorPicker.open(t,t=>{this.fill=t,pack.religions[n].color=t,e(h.get(`religions`).find()).select(`#religion${n}`).attr(`fill`,t),e(h.get(`controls`).find()).select(`#religionsCenter${n}`).attr(`fill`,t)})}function rt(){let e=+this.parentNode.dataset.id;this.parentNode.dataset.name=this.value,this.value.trim()&&f.rename(e,this.value)}function it(){let e=+this.parentNode.dataset.id;this.parentNode.dataset.type=this.value,f.setType(e,this.value)}function at(){let e=+this.parentNode.dataset.id;this.parentNode.dataset.form=this.value,this.value.trim()&&f.setForm(e,this.value)}function G(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.deity=this.value,f.setDeity(t,this.value)}function ot(){let e=this.closest(`.states`),t=Number(e.dataset.id),n=pack.religions[t];n&&(d.set(n,this.value),this.value=d.format(n.tags),N.search&&F.refresh())}function st(){let e=this.closest(`.states`),t=+e.dataset.id,n=pack.religions[t].culture,r=f.getDeityName(n)??``;e.dataset.deity=r,pack.religions[t].deity=r,this.nextElementSibling.value=r}function ct(){let e=+this.closest(`.states`).dataset.id,t=pack.religions[e];if(!t.cells){S(D(`No cells, cannot change population`),`error`);return}let n=w((t.rural??0)*options.map.units.population.scale),i=w((t.urban??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),a=n+i,o=e=>Number(e).toLocaleString(),s=pack.burgs.filter(t=>!t.removed&&pack.cells.religion[t.cell]===e);v.message({message:`<div>
    <i>${D(`All population of religion territory is considered believers of this religion. It means believers number change will directly affect population`)}</i>
    <div style="margin: 0.5em 0">
      ${D(`Rural`)}: <input type="number" min="0" step="1" id="ruralPop" value=${n} style="width:6em" />
      ${D(`Urban`)}: <input type="number" min="0" step="1" id="urbanPop" value=${i} style="width:6em"
        ${s.length?``:`disabled`} />
    </div>
    <div>${D(`Total population`)}: ${o(a)} ⇒ <span id="totalPop">${o(a)}</span>
      (<span id="totalPopPerc">100</span>%)
    </div>
  </div>`,title:D(`Change believers number`),width:`24em`,buttons:[{label:D(`Apply`),onClick:()=>{m()}},{label:D(`Cancel`)}]});let c=r(`ruralPop`),l=r(`urbanPop`),u=r(`totalPop`),d=r(`totalPopPerc`),p=()=>{let e=c.valueAsNumber+l.valueAsNumber;Number.isNaN(e)||(u.innerHTML=o(e),d.innerHTML=String(w(e/a*100)))};c.oninput=()=>p(),l.oninput=()=>p();function m(){try{f.setPopulation(e,+c.value||0,+l.value||0)}catch(e){S(T(e),`error`);return}h.draw(`population`),z()}}function lt(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.expansion=this.value,f.setExpansion(t,this.value),Q()}function ut(){let e=this.closest(`.states`),t=+e.dataset.id;e.dataset.expansionism=this.value,+this.value>=0&&+this.value<=99&&(f.setExpansionism(t,+this.value),Q())}function dt(){if(options.app.mode)return;let e=+this.closest(`.states`).dataset.id;v.confirm({title:D(`Remove`),message:`${D(`Are you sure you want to remove the religion?`)}<br>${D(`This action cannot be reverted`)}`,confirm:D(`Remove`),onConfirm:()=>en(e)})}function en(t){e(h.get(`religions`).find()).select(`#religion${t}`).remove(),e(h.get(`religions`).find()).select(`#religion-gap${t}`).remove(),e(h.get(`controls`).find()).select(`#religionsCenter${t}`).remove(),f.remove(t),z()}function K(){let t=e(h.get(`controls`).find());t.select(`#religionCenters`).remove();let n=t.append(`g`).attr(`id`,`religionCenters`).attr(`stroke`,`#444444`).html(`<style>
    #religionCenters {
      font-size: var(--px);
      stroke-width: calc(1.5 * var(--px));
      cursor: move;
    }
    </style>`),r=pack.religions.filter(e=>e.i&&e.center&&!e.removed);N.showExtinct||(r=r.filter(e=>(e.cells??0)>0)),n.selectAll(`circle`).data(r).enter().append(`circle`).attr(`id`,e=>`religionsCenter${e.i}`).attr(`data-id`,e=>e.i).attr(`r`,`4em`).attr(`fill`,e=>e.color).attr(`cx`,e=>pack.cells.p[e.center][0]).attr(`cy`,e=>pack.cells.p[e.center][1]).attr(`data-tip`,e=>D(`{{religion}}. Drag to move the religion center`,{religion:e.name})).on(`mouseenter`,U).on(`mouseleave`,W).call(ae().on(`start`,tn))}function tn(e){let t=Number(this.dataset.id),n=E(this.getAttribute(`transform`)),r=+n[0]-e.x,i=+n[1]-e.y,o=C(function(e){let{x:n,y:o}=e;this.setAttribute(`transform`,`translate(${r+n},${i+o})`);let s=a.findCell(n,o);if(!(s==null||pack.cells.h[s]<20)){try{f.moveCenter(t,n,o)}catch(e){S(T(e),`error`);return}Q()}},50);e.on(`drag`,o)}function nn(){ie.toggle(et,()=>pack.religions.filter(e=>e.i&&!e.removed&&e.area).sort((e,t)=>(t.area??0)-(e.area??0)).map(e=>[e.i,e.color,e.name]),D(`No religions to show`))}function q(){if(r(`religionsBody`).dataset.type===`absolute`){r(`religionsBody`).dataset.type=`percentage`;let e=+r(`religionsFooterArea`).dataset.area,t=+r(`religionsFooterPopulation`).dataset.population;r(`religionsBody`).querySelectorAll(`:scope > .states`).forEach(n=>{let{area:r,population:i}=n.dataset;n.querySelector(`.religionArea`).textContent=`${w(+r/e*100)}%`,n.querySelector(`.religionPopulation`).textContent=`${w(+i/t*100)}%`})}else r(`religionsBody`).dataset.type=`absolute`,F.refresh()}async function J(){options.app.mode||i.HierarchyTree.open({type:`religions`,data:pack.religions,onNodeEnter:U,onNodeLeave:W,getDescription:e=>{let{name:t,type:n,form:r,rural:i,urban:a}=e,o=()=>t.includes(n)||r.includes(n)?``:n===`Folk`?D(`Folk religion`):n===`Organized`?D(`Organized religion`):l[n]??n,s=(i??0)*options.map.units.population.scale+(a??0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,c=s>0?D(`{{- population}} people`,{population:O(w(s))}):D(`Extinct`);return k(...[t,o(),r===n?``:r,c].filter(Boolean))},getShape:({type:e})=>{if(e===`Folk`)return`circle`;if(e===`Organized`)return`square`;if(e===`Cult`)return`hexagon`;if(e===`Heresy`)return`diamond`}})}function rn(){N.showExtinct=!N.showExtinct,b.set(A,`filters`,N),Y(),F.reset(),K()}function Y(){r(`religionsBody`).dataset.extinct=N.showExtinct?`show`:`hide`,r(`religionsExtinct`).classList.toggle(`active`,N.showExtinct)}function an(){h.show(`religions`),i.PaintEditor.open({title:D(`Paint Religions`),parentDialogId:A,onClose:I,items:pack.religions.filter(e=>!e.removed).map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`})),dontOverrideControl:!0,getValue:e=>pack.cells.religion[e],filterCell:e=>s(e,pack),onApply:on})}function on(e){for(let[t,n]of de(e))f.setCells(t,n);e.size&&(h.draw(`religions`),t(A)&&z(),K())}function sn(){this.classList.contains(`pressed`)?X():(options.app.mode=`addReligion`,this.classList.add(`pressed`),x.pin(`religionAdd`,D(`Click on the map to add a new religion`)),e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,cn),r(`religionsBody`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function X(){options.app.mode=null,m(),x.unpin(`religionAdd`),r(`religionsBody`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=r(`religionsAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}function cn(e){let[t,n]=ue(e);try{f.add(t,n)}catch(e){S(T(e),`error`);return}e.shiftKey===!1&&X(),h.draw(`religions`),z(),K()}function ln(){let{scale:e,urbanization:t}=options.map.units.population,n=j.map(e=>e===`Area`?`Area ${c(`2`)}`:e),r=F.view().all.map(n=>[n.i,n.name,n.color,n.type,n.form,n.deity,n.i?pack.cultures[n.culture]?.name:``,o(n.area??0),n.cells,w((n.rural??0)*e+(n.urban??0)*e*t.rate),$(n),n.expansion,n.i?n.expansionism:``,d.format(n.tags)]);g.download(`Religions`,n,r)}function un(){let e=+this.closest(`.states`).dataset.id;i.NotesEditor.open({type:`religion`,id:e})}function dn(){let t=+this.closest(`.states`).dataset.id,n=e(h.get(`religions`).find()).select(`#religion${t}`).node();n&&le(n,4)}function Z(){if(options.app.mode)return;let e=+this.closest(`.states`).dataset.id,t=this.classList;f.setLocked(e,!pack.religions[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`)}function Q(e){(e||r(`religionsAutoChange`).checked)&&(f.recalculate(),h.draw(`religions`),z(),K())}function er(){e(h.get(`controls`).find()).select(`#religionCenters`).remove(),options.app.mode===`addReligion`&&X(),i.ColorPicker.close(),v.destroy(`religionsEditor`)}var $=e=>(e.origins??[]).filter(e=>!!e).map(e=>pack.religions[e].name).join(`, `),tr=e=>e.split(`,`).map(e=>e.trim()).filter(Boolean);async function nr(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>pack.religions[e]?.removed?void 0:pack.religions[e],a=[`Name`,`Type`,`Form`,`Supreme Deity`,`Potential`,`Tags`],o=pack.religions.filter(e=>!e.removed),s=new Map(o.map(e=>[e.i,$(e)])),c=new Map(o.map(e=>[e.name,e.i])),l=e=>c.get(e)??g.byName(pack.religions,e).i;await i.CsvUpload.update(e,j,{find:r,units:[`Area`],text:a},(e,i)=>{let a=r(e);i.apply(`Name`,t=>f.rename(e,t),a.name),i.apply(`Color`,t=>f.recolor(e,t),a.color),i.apply(`Type`,t=>f.setType(e,t),a.type),i.apply(`Form`,t=>f.setForm(e,t),a.form),i.apply(`Supreme Deity`,t=>f.setDeity(e,t),a.deity),i.apply(`Potential`,t=>f.setExpansion(e,t),a.expansion),i.apply(`Expansionism`,t=>f.setExpansionism(e,+t),a.expansionism),i.assign(`Origins`,t=>f.setOrigins(e,t?tr(t).map(l):[0]),s.get(e)),i.assign(`Tags`,e=>d.set(a,e),d.format(a.tags)),i.population([(a.rural??0)*t,(a.urban??0)*t*n.rate],(t,n)=>f.setPopulation(e,t,n),[`Believers`])})&&(h.draw(`religions`),z())}var rr={open:I,showHierarchy:J};export{rr as ReligionsEditor};