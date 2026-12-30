import{B as e,a as t,i as n}from"./node-utils-C6c-U09T.js";import{t as r}from"./controllers-DcUC90yF.js";import{Ht as i,Yn as a,Zt as o,j as s,kt as c,v as l,xn as u}from"./options-model-g1quuUeT.js";import{r as d}from"./prosperity-BKfe9dMh.js";import{t as f}from"./burg-preview-CqckWHJY.js";import{lt as p,t as m}from"./layers-BfH8EJ-D.js";import{t as h}from"./stratify-DjbTggTI.js";import{t as g}from"./pack-DLFA4uMu.js";import{t as _}from"./csv-bLe8LWIh.js";import{t as ee}from"./development-view-BqTjg-2n.js";import{a as v,i as y,o as te,r as ne,t as b}from"./dialog-BGHaf-ct.js";import{o as re,s as ie,v as x}from"./app-qdxBEmce.js";import{t as ae}from"./highlighting-DHSH80VR.js";import{t as S}from"./state-BSYQvKgg.js";import{F as C,M as oe,_ as se,c as ce,i as w,l as T,n as E,y as le}from"./economy-view-C500Zfqm.js";import{t as D}from"./hover-tooltip-BRtLMJe3.js";import{t as O}from"./camera-8e9lhl30.js";import{t as k}from"./toasts-BWfgyVDa.js";import{a as ue,o as A}from"./common-utils-9bBtbVSY.js";import{O as j,i as M,k as N,r as P}from"./index-GMZ7MzOX.js";var F=`burgsOverview`,I=`Id.Burg.Meaning.Province.Province Full Name.State.State Full Name.Culture.Religion.Group.Type.Population.Market.Product.Wealth.Prosperity.Balance.Adjustments.X.Y.Latitude.Longitude.Elevation.Temperature.Temperature likeness.Capital.Port.Citadel.Walls.Plaza.Temple.Shanty Town.Emblem.Preview link.Tags`.split(`.`),L={my:`right top`,at:`right-10 top+10`,of:`svg`},R,z=[{key:`locate`,width:`0.8em`,permanent:!0},{key:`name`,label:M(`Burg`),width:`8em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`province`,label:M(`Province`),width:`8em`,hidden:!0,mobileHidden:!0,sortType:`alpha`,sortBy:e=>{let t=pack.cells.province[e.cell];return t&&pack.provinces[t]?.name||``}},{key:`state`,label:M(`State`),width:`7em`,sortBy:e=>pack.states[e.state]?.name||``,sortType:`alpha`},{key:`culture`,label:M(`Culture`),width:`7em`,mobileHidden:!0,sortBy:e=>pack.cultures[e.culture]?.name||``,sortType:`alpha`},{key:`group`,label:M(`Group`),width:`7em`,mobileHidden:!0,sortBy:e=>e.group||``,sortType:`alpha`},{key:`population`,label:M(`Population`),width:`7em`,defaultSort:`desc`,sortBy:e=>e.population*options.map.units.population.scale*options.map.units.population.urbanization.rate},{key:`grossproduct`,label:M(`Product`),width:`6.5em`,hidden:!0,mobileHidden:!0,sortBy:e=>j(e.product||0,2)},{key:`prosperity`,label:M(`Prosperity`),width:`6.5em`,mobileHidden:!0,tip:P(w.prosperity(),w.openValue()),sortBy:e=>d.getBurg(e.i)?.prosperity??-1},{key:`development`,label:M(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:M(`Development of the burg's land, 0–100, and its era`),sortBy:e=>pack.cells.development?.[e.cell]??-1},{key:`productpercapita`,label:M(`Wealth`),width:`6.5em`,mobileHidden:!0,tip:P(w.wealth(),w.openValue()),sortBy:e=>j(e.population>0?(e.product||0)/e.population:0,2)},{key:`treasury`,label:M(`Balance`),width:`6.5em`,hidden:!0,mobileHidden:!0,sortBy:e=>j(e.treasury||0,2)},{key:`capital`,label:M(`Capital`),icon:`icon-star-empty`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!e.capital},{key:`port`,label:M(`Port`),icon:`icon-anchor`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!e.port},{key:`market`,label:M(`Market`),icon:`icon-store`,width:`2.2em`,mobileHidden:!0,sortBy:e=>+!!q(e)},{key:`tags`,label:M(`Tags`),width:`10em`,hidden:!0,sortBy:e=>u.format(e.tags),sortType:`alpha`},{key:`edit`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],B=y({dialogId:F,getData:()=>ie(F,K(),z),onUpdate:function(e){let t=n(`burgsBody`),i=pack.burgs.filter(e=>e.i&&!e.removed).length;t.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()});let o=``,s=0,c=0,l=0,f=0,p=0,m=0;for(let t of e.all){let e=t.population*options.map.units.population.scale*options.map.units.population.urbanization.rate,n=j(t.product||0,2),r=j(t.population>0?(t.product||0)/t.population:0,2),i=j(t.treasury||0,2);s+=e,c+=n,l+=r,f+=i;let a=d.getBurg(t.i);a&&(p+=a.prosperity,m++)}let h=w.treasury(),g=w.open();for(let t of e.rows){let e=t.population*options.map.units.population.scale*options.map.units.population.urbanization.rate,n=j(t.product||0,2),r=j(t.population>0?(t.product||0)/t.population:0,2),i=j(t.treasury||0,2),s=d.getBurg(t.i),c=q(t),l=pack.states[t.state].name,f=pack.cells.province[t.cell],p=f?pack.provinces[f].name:``,m=pack.cultures[t.culture].name;o+=`<div
        class="states"
        data-id=${t.i}
        data-name="${t.name}"
        data-state="${l}"
        data-province="${p}"
        data-culture="${m}"
        data-group="${t.group}"
        data-population=${e}
        data-grossproduct=${n}
        data-productpercapita=${r}
        data-prosperity="${s?j(s.prosperity*100):``}"
        data-treasury=${i}
      >
        <span data-tip="${M(`Click to zoom`)}" class="icon-dot-circled pointer" data-col="locate"></span>
        <input data-tip="${M(`Name`)}" class="burgName" value="${t.name}" data-col="name" disabled />
        <input data-tip="${M(`Burg province`)}" value="${p}" data-col="province" disabled />
        <input data-tip="${M(`Burg state`)}" value="${l}" data-col="state" disabled />
        <input data-tip="${M(`Dominant culture`)}" value="${m}" data-col="culture" disabled />
        <input data-tip="${M(`Burg group`)}" value="${t.group}" data-col="group" disabled />
        <div data-col="population">
          <span data-tip="${M(`Burg population`)}" class="icon-male"></span>
          <input data-tip="${M(`Burg population`)}" value=${N(e)} disabled />
        </div>
        <div data-col="grossproduct" class="burgEconomy pointer" data-tip="${P(w.product(),g)}">
          <span>🟡</span>
          <input class="pointer" value=${n} readonly />
        </div>
        <div data-col="prosperity" class="burgEconomy pointer" data-tip="${s?P(oe(s.prosperity),g):w.noData()}">
          ${s?C(s.prosperity):`—`}
        </div>
        ${pack.cells.development?`<div data-tip="${ee(pack.cells.development[t.cell])}" data-col="development">${pack.cells.development[t.cell]}</div>`:`<div class="placeholder" data-col="development"></div>`}
        <div data-col="productpercapita" class="burgEconomy pointer" data-tip="${P(w.wealth(),g)}">
          <span>🟡</span>
          <input class="pointer" value=${r} readonly />
        </div>
        <div data-col="treasury" class="burgEconomy pointer" data-tip="${P(h,g)}">
          <span>🟡</span>
          <input class="pointer" value=${i} readonly />
        </div>
        <span data-col="capital"
          data-tip="${t.capital?M(`This burg is a state capital`):M(`This burg is NOT a state capital`)}"
          class="icon-star-empty${t.capital?``:` inactive`}"></span>
        <span data-col="port" data-tip="${t.port?M(`This burg is a port`):M(`This burg is NOT a port`)}"
          class="icon-anchor${t.port?``:` inactive`}"></span>
        <span data-col="market"
          data-tip="${c?M(`Center of the {{market}} market. Click to open`,{market:a.getName(c)}):M(`This burg is NOT a market center`)}"
          class="icon-store${c?` pointer`:` inactive`}" data-market="${c?.i??``}"></span>
        <div data-col="tags">
          <input
            data-tip="${M(`Tags (comma-separated)`)}"
            class="burgTags"
            value="${u.format(t.tags)}"
            placeholder="${M(`Tags`)}"
            autocorrect="off"
            spellcheck="false"
          />
        </div>
        <span data-col="edit" data-tip="${M(`Edit Burg`)}" class="icon-pencil"></span>
        <span data-col="lock" class="locks pointer ${t.lock?`icon-lock`:`icon-lock-open inactive`}" data-lock-tip></span>
        <span data-col="remove" data-tip="${M(`Remove`)}" class="icon-trash-empty"></span>
      </div>`}t.insertAdjacentHTML(`beforeend`,o),n(`burgsFooterBurgs`).innerHTML=M(`{{shown}} of {{total}}`,{shown:e.all.length,total:i}),n(`burgsFooterPopulation`).innerHTML=e.all.length?N(s/e.all.length):`0`,n(`burgsFooterGrossProduct`).innerHTML=e.all.length?String(j(c/e.all.length,2)):`0`,n(`burgsFooterProductPerCapita`).innerHTML=e.all.length?String(j(l/e.all.length,2)):`0`,n(`burgsFooterTreasury`).innerHTML=e.all.length?String(j(f/e.all.length,2)):`0`,n(`burgsFooterProsperity`).innerHTML=m?C(p/m):`—`,te(n(`burgsFooter`),e,B.goto),t.querySelectorAll(`div.states`).forEach(e=>void e.addEventListener(`mouseenter`,e=>J(e))),t.querySelectorAll(`div.states`).forEach(e=>void e.addEventListener(`mouseleave`,()=>Y())),t.querySelectorAll(`div > span.icon-dot-circled`).forEach(e=>void e.addEventListener(`click`,et)),t.querySelectorAll(`div > span.locks`).forEach(e=>void e.addEventListener(`click`,tt)),t.querySelectorAll(`div > span.icon-pencil`).forEach(e=>void e.addEventListener(`click`,nt)),t.querySelectorAll(`.burgEconomy`).forEach(e=>{e.addEventListener(`click`,()=>r.BurgEconomyOverview.open(+e.closest(`.states`).dataset.id))}),t.querySelectorAll(`span.icon-store[data-market]`).forEach(e=>{e.dataset.market&&e.addEventListener(`click`,()=>r.MarketOverview.open(+e.dataset.market))}),t.querySelectorAll(`div > input.burgTags`).forEach(e=>void e.addEventListener(`change`,de)),t.querySelectorAll(`div > span.icon-trash-empty`).forEach(e=>void e.addEventListener(`click`,rt))}});function V(){b.destroy(`burgsOverview`);let e=`<div id="burgsOverview" class="dialog stable editorDialog">
      <div id="burgsBody" class="table">${v({dialogId:F,columns:z})}</div>
      <div id="burgsFilters" data-tip="${M(`Apply a filter`)}" class="editorFilters">
        <label for="burgsSearch" data-tip="${M(`Filter by name, province, state, culture, group, or tag`)}"
          >${M(`Search`)}: <input id="burgsSearch" type="search"
        /></label>
        <label for="burgsFilterState"
          >${M(`State`)}:
          <select id="burgsFilterState"></select
        ></label>
        <label for="burgsFilterCulture"
          >${M(`Culture`)}:
          <select id="burgsFilterCulture"></select
        ></label>
      </div>
      <div id="burgsFooter" class="totalLine">
        <div data-tip="${M(`Burgs displayed`)}" style="margin-left: 5px">
          ${M(`Burgs`)}:&nbsp;<span id="burgsFooterBurgs">${M(`{{shown}} of {{total}}`,{shown:0,total:0})}</span>
        </div>
        <div data-tip="${M(`Average population`)}" style="margin-left: 12px" data-col="population">
          ${M(`Avg population`)}:&nbsp;<span id="burgsFooterPopulation" style="line-height: 1.4em">0</span>
        </div>
        <div data-tip="${w.prosperity()}" style="margin-left: 12px" data-col="prosperity">
          ${M(`Avg prosperity`)}:&nbsp;<span id="burgsFooterProsperity">0</span>
        </div>
        <div data-tip="${w.product()}" style="margin-left: 12px" data-col="grossproduct">
          ${M(`Avg product`)}:&nbsp;<span id="burgsFooterGrossProduct">0</span> 🟡
        </div>
        <div data-tip="${w.wealth()}" style="margin-left: 12px" data-col="productpercapita">
          ${M(`Avg wealth`)}:&nbsp;<span id="burgsFooterProductPerCapita">0</span> 🟡
        </div>
        <div data-tip="${w.treasury()}" style="margin-left: 12px" data-col="treasury">
          ${M(`Avg balance`)}:&nbsp;<span id="burgsFooterTreasury">0</span> 🟡
        </div>
      </div>
      <div id="burgsBottom" class="editorToolbar">
        <button id="burgsOverviewRefresh" data-tip="${M(`Refresh`)}" class="icon-cw"></button>
        <button id="burgsGroupsEditorButton" data-tip="${M(`Edit burg groups`)}" class="icon-cog"></button>
        <button id="burgsChart" data-tip="${M(`Burgs bubble chart`)}" class="icon-chart-area"></button>
        <button
          id="regenerateBurgNames"
          data-tip="${M(`Regenerate burg names based on assigned culture`)}"
          class="icon-retweet"
        ></button>
        <button id="addNewBurg" data-tip="${P(M(`Add`),M(`Hold Shift to add multiple`))}" class="icon-plus"></button>
        <button
          id="burgsExport"
          data-tip="${M(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
        <button id="burgsImport" data-tip="${M(`Upload data from a CSV file`)}" class="icon-upload"></button>
        <button id="burgsLockAll" data-tip="${M(`Lock or unlock all burgs`)}" class="icon-lock"></button>
        <button
          id="burgsRemoveAll"
          data-tip="${M(`Remove all unlocked burgs except for capitals. To remove a capital remove its state first`)}"
          class="icon-trash"
        ></button>
      </div>
    </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`burgsSearch`).value=R.search,re(F,B.reset),ae(F,({target:e,cellId:t})=>{let n=pack.cells.burg[t];if(n)return n;let r=e.closest(`[data-layer=labels] [data-label-type='burg'][data-id], [data-layer=burgIcons] [data-id]`);return r?Number(r.dataset.id):void 0}),ne({dialogId:F,columns:z,onUpdate:()=>b.update(F,{width:`fit-content`,position:L})}),n(`burgsOverviewRefresh`).addEventListener(`click`,U),n(`burgsGroupsEditorButton`).addEventListener(`click`,()=>r.BurgGroupEditor.open()),n(`burgsChart`).addEventListener(`click`,Z),n(`burgsFilterState`).addEventListener(`change`,G),n(`burgsFilterCulture`).addEventListener(`change`,G),n(`burgsSearch`).addEventListener(`input`,G),n(`regenerateBurgNames`).addEventListener(`click`,it),n(`addNewBurg`).addEventListener(`click`,()=>void r.BurgCreator.toggle()),n(`burgsExport`).addEventListener(`click`,$),n(`burgsImport`).addEventListener(`click`,()=>_.pick(ct)),n(`burgsLockAll`).addEventListener(`click`,ot),n(`burgsRemoveAll`).addEventListener(`click`,at)}function H(){t(`addBurgTool`)?.classList.contains(`pressed`)&&r.BurgCreator.stop(),b.destroy(`burgsOverview`)}function U(){W(),B.reset()}function W(){let e=n(`burgsFilterState`);new Set(pack.states.filter(e=>!e.removed).map(e=>e.i)).has(R.stateId)||(R.stateId=-1),e.options.length=0,e.options.add(new Option(M(`All`),`-1`,!1,R.stateId===-1)),e.options.add(new Option(pack.states[0].name,`0`,!1,R.stateId===0)),pack.states.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(t=>void e.options.add(new Option(t.name,String(t.i),!1,t.i===R.stateId)));let t=n(`burgsFilterCulture`);new Set(pack.cultures.filter(e=>!e.removed).map(e=>e.i)).has(R.cultureId)||(R.cultureId=-1),t.options.length=0,t.options.add(new Option(M(`All`),`-1`,!1,R.cultureId===-1)),t.options.add(new Option(pack.cultures[0].name,`0`,!1,R.cultureId===0)),pack.cultures.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(e=>void t.options.add(new Option(e.name,String(e.i),!1,e.i===R.cultureId))),S.set(F,`filters`,R)}function G(){R.search=n(`burgsSearch`).value,R.stateId=+n(`burgsFilterState`).value,R.cultureId=+n(`burgsFilterCulture`).value,S.set(F,`filters`,R),B.reset()}function K(){let e=R.search.toLowerCase().trim(),t=pack.burgs.filter(e=>e.i&&!e.removed);return e&&(t=t.filter(t=>{let n=pack.states[t.state]?.name||``,r=pack.cells.province[t.cell],i=r&&pack.provinces[r]?.name||``,a=pack.cultures[t.culture]?.name||``;return u.matches(e,t.name,t.tags,[n,i,a,t.group])})),R.stateId!==-1&&(t=t.filter(e=>e.state===R.stateId)),R.cultureId!==-1&&(t=t.filter(e=>e.culture===R.cultureId)),t}function q(e){return pack.markets.find(t=>t.centerBurgId===e.i)}function de(){let e=this.closest(`.states`),t=Number(e.dataset.id),n=pack.burgs[t];n&&(u.set(n,this.value),this.value=u.format(n.tags),R.search&&B.refresh())}function J(t){let n=+t.target.dataset.id,r=e(m.get(`labels`).find()).select(`[data-label-type='burg'][data-id='${n}']`);r.size()&&r.classed(`drag`,!0)}function Y(){e(m.get(`labels`).find()).selectAll(`text[data-label-type='burg'].drag`).classed(`drag`,!1)}function et(){let e=+this.closest(`.states`).dataset.id,{x:t,y:n}=pack.burgs[e];O.zoomTo(t,n,8,2e3)}function tt(){let e=+this.closest(`.states`).dataset.id;l.setLocked(e,!pack.burgs[e].lock),this.classList.contains(`icon-lock`)?(this.classList.remove(`icon-lock`),this.classList.add(`icon-lock-open`),this.classList.add(`inactive`)):(this.classList.remove(`icon-lock-open`),this.classList.add(`icon-lock`),this.classList.remove(`inactive`))}function nt(){let e=+this.closest(`.states`).dataset.id;r.BurgEditor.open(e)}function rt(){let e=+this.closest(`.states`).dataset.id;pack.burgs[e].capital?k(P(M(`You cannot remove the capital`),M(`You must change the state capital first`)),`error`):pack.markets?.some(t=>t.centerBurgId===e)?k(M(`You cannot remove a market center burg. Please remove the market first`),`error`):b.confirm({title:M(`Remove`),message:`${M(`Are you sure you want to remove the burg?`)}<br>${M(`This action cannot be reverted`)}`,confirm:M(`Remove`),onConfirm:()=>{l.remove(e),x(),p(`burg`,e),B.refresh(),m.draw(`burgIcons`,`labels`,`goods`,`trade`)}})}function it(){l.regenerateNames(K().filter(({lock:e})=>!e)),B.refresh(),m.draw(`labels`)}var X=(e,t)=>h().id(e=>String(e.id)).parentId(e=>{let n=t(e);return n==null?n:String(n)})(e).sum(e=>e.population??0).sort((e,t)=>t.value-e.value);function Z(){let t=pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,state:e.i?0:null,color:t,name:n}}),r=pack.burgs.filter(e=>e.i&&!e.removed).map(e=>{let n=e.i+t.length-1,r=e.population,i=e.capital,a=pack.cells.province[e.cell],o=a?a+t.length-1:e.state;return{id:n,i:e.i,state:e.state,culture:e.culture,province:a,parent:o,name:e.name,population:r,capital:i,x:e.x,y:e.y}}),i=[...t,...r];if(i.length<2){k(M(`No burgs to show`),`error`);return}let a=X(i,e=>e.state),o=n(`uiSize`).valueAsNumber,s=150+200*o,c=150+200*o,l={top:0,right:-50,bottom:-10,left:-50},u=s-l.left-l.right,d=c-l.top-l.bottom,f=g().size([u,d]).padding(3),p=document.createElement(`div`);p.innerHTML=`<select id="burgsTreeType" style="display:block; margin-left:13px; font-size:11px">
      <option value="states" selected>${M(`Group by state`)}</option>
      <option value="cultures">${M(`Group by culture`)}</option>
      <option value="parent">${M(`Group by province and state`)}</option>
      <option value="provinces">${M(`Group by province`)}</option>
    </select><div id='burgsInfo' style='text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px'>&#8205;</div>`;let m=e(p).insert(`svg`,`#burgsInfo`).attr(`id`,`burgsTree`).attr(`width`,s).attr(`height`,c-10).attr(`stroke-width`,2).append(`g`).attr(`transform`,`translate(-50, -10)`);p.querySelector(`#burgsTreeType`).addEventListener(`change`,function(){let e=()=>pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,state:e.i?0:null,color:t,name:n}}),t=()=>pack.cultures.map(e=>{let t=e.color?e.color:`#ccc`;return{id:e.i,culture:e.i?0:null,color:t,name:e.name}}),n=()=>{let e=pack.states.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i,parent:e.i?0:null,color:t,name:n}}),t=pack.provinces.filter(e=>e.i&&!e.removed).map(t=>({id:t.i+e.length-1,parent:t.state,color:t.color,name:t.fullName}));return[...e,...t]},i=()=>pack.provinces.map(e=>{let t=e.color?e.color:`#ccc`,n=e.fullName?e.fullName:e.name;return{id:e.i?e.i:0,province:e.i?0:null,color:t,name:n}}),a=e=>{if(this.value===`states`)return e.state;if(this.value===`cultures`)return e.culture;if(this.value===`parent`)return e.parent;if(this.value===`provinces`)return e.province},o={states:e,cultures:t,parent:n,provinces:i}[this.value]();r.forEach(e=>{e.id=e.i+o.length-1});let s=X([...o,...r],a);h.data(f(s).leaves()).transition().duration(2e3).attr(`data-id`,e=>e.data.i??null).attr(`fill`,e=>e.parent.data.color).attr(`cx`,e=>e.x).attr(`cy`,e=>e.y).attr(`r`,e=>e.r)});let h=m.selectAll(`circle`).data(f(a).leaves()).join(`circle`).attr(`data-id`,e=>e.data.i??null).attr(`r`,e=>e.r).attr(`fill`,e=>e.parent.data.color).attr(`cx`,e=>e.x).attr(`cy`,e=>e.y).on(`mouseenter`,(t,r)=>function(t,r){e(t.target).transition().duration(1500).attr(`stroke`,`#c13119`);let i=r.data.name,a=r.parent.data.name,o=N(r.value*options.map.units.population.scale*options.map.units.population.urbanization.rate);n(`burgsInfo`).innerHTML=`${i}. ${a}. ${M(`Population`)}: ${o}`,J(t),D.show(M(`Click to zoom`),t.target)}(t,r)).on(`mouseleave`,t=>function(t){Y(),n(`burgsInfo`)&&(n(`burgsInfo`).innerHTML=`&#8205;`,e(t.target).transition().attr(`stroke`,null),D.hide(t.target))}(t)).on(`click`,(e,t)=>O.zoomTo(t.data.x,t.data.y,8,2e3));b.message({message:p,title:M(`Burgs bubble chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]})}async function Q(){let e=new Map;for(let t of pack.burgs.filter(e=>e?.i&&!e.removed))e.set(t.i,(await f.get(t))?.link);return e}async function $(){let e=await Q(),{coordinates:t}=options.map.geography,{scale:n,urbanization:r}=options.map.units.population,l=le(),f=[...I,...E].map(e=>e===`Elevation`?`Elevation (${options.map.units.height.unit})`:e),p=pack.burgs.filter(e=>e.i&&!e.removed).map(f=>{let p=pack.provinces[pack.cells.province[f.cell]],m=grid.cells.temp[pack.cells.g[f.cell]],h=a.ofBurg(f);return[f.i,f.name,f.meaning?s.write(f.meaning):``,p?.i?p.name:``,p?.i?p.fullName:``,pack.states[f.state].name,pack.states[f.state].fullName,pack.cultures[f.culture].name,pack.religions[pack.cells.religion[f.cell]].name,f.group,f.type,j(f.population*n*r.rate),h?a.getName(h):``,j(f.product||0,2),j(f.population>0?(f.product||0)/f.population:0,2),d.getBurg(f.i)?j(d.getBurg(f.i).prosperity*100):``,j(f.treasury||0,2),T(f.adjustments),f.x,f.y,ue(f.y,t,options.map.graph.height,2),A(f.x,t,options.map.graph.width,2),parseInt(i(pack.cells.h[f.cell]),10),c(m),o(m),f.capital?`capital`:``,f.port?`port`:``,f.citadel?`citadel`:``,f.walls?`walls`:``,f.plaza?`plaza`:``,f.temple?`temple`:``,f.shanty?`shanty town`:``,f.coa?JSON.stringify(f.coa).replace(/"/g,``).replace(/,/g,`;`):``,e.get(f.i),u.format(f.tags),...se(f,l)]});_.download(`Burgs`,f,p)}function at(){let e=()=>pack.burgs.filter(e=>e.i&&!e.removed&&!(e.capital||e.lock)&&!pack.markets?.some(t=>t.centerBurgId===e.i));b.confirm({title:M(`Remove burgs ({{burgs}})`,{burgs:e().length}),message:`${M(`Are you sure you want to remove all unlocked burgs except for capitals and market centers?`)}<br><i>${M(`To remove a capital you have to remove its state first`)}</i>`,confirm:M(`Remove`),onConfirm:()=>{for(let t of e())l.remove(t.i),p(`burg`,t.i);x(),B.refresh(),m.draw(`burgIcons`,`labels`,`goods`,`trade`)}})}function ot(){let e=pack.burgs.filter(e=>e.i&&!e.removed),t=e.every(e=>e.lock);for(let n of e)l.setLocked(n.i,!t);B.refresh(),n(`burgsLockAll`).className=t?`icon-lock`:`icon-lock-open`}var st=[[`Citadel`,`citadel`],[`Walls`,`walls`],[`Plaza`,`plaza`],[`Temple`,`temple`],[`Shanty Town`,`shanty`]];async function ct(e){let{scale:t,urbanization:n}=options.map.units.population,i=e=>e&&pack.burgs[e]&&!pack.burgs[e].removed?pack.burgs[e]:void 0,a=pack.burgs.filter(e=>e?.i&&!e.removed),o=new Set(a.filter(e=>e.capital).map(e=>e.i)),s=await Q();await r.CsvUpload.update(e,[...I,...E],{find:i,units:[`Elevation`],text:[`Burg`,`Meaning`,`Tags`]},(e,r)=>{let a=i(e);r.apply(`Culture`,t=>l.setCulture(e,_.byName(pack.cultures,t).i),pack.cultures[a.culture]?.name),r.named(`Burg`,`burg`,a),r.apply(`Group`,t=>l.setGroup(e,t),a.group),r.apply(`Type`,t=>l.setType(e,t),a.type),r.apply(`Population`,t=>l.setPopulation(e,+t),j(a.population*t*n.rate)),r.assign(`Adjustments`,t=>l.setAdjustments(e,ce(t)),T(a.adjustments)),r.apply(`Capital`,()=>l.setCapital(e),o.has(e)?`capital`:``),r.assign(`Port`,t=>l.setPort(e,!!t),a.port?`port`:``);for(let[t,n]of st)r.assign(t,t=>l.setBuilding(e,n,!!t),a[n]?t.toLowerCase():``);r.apply(`Preview link`,t=>l.setLink(e,t),s.get(e)),r.assign(`Tags`,e=>u.set(a,e),u.format(a.tags))})&&(m.draw(`burgIcons`,`labels`,`emblems`,`population`),U())}var lt={open:function(e={}){options.app.mode||(R=S.get(F,`filters`,()=>({search:``,stateId:-1,cultureId:-1})),b.closeAll(`#${F}, .stable`),m.show(`burgIcons`,`labels`),e.stateId!=null&&(R.stateId=e.stateId),e.cultureId!=null&&(R.cultureId=e.cultureId),V(),W(),function(){let e=pack.burgs.every(({lock:e,i:t,removed:n})=>e||!t||n);n(`burgsLockAll`).className=e?`icon-lock-open`:`icon-lock`}(),B.reset(),b.open(F,{title:M(`Burgs Overview`),onClose:H,width:`fit-content`,position:L,onRefresh:U}))},showChart:Z,exportCsv:$};export{lt as BurgsOverview};