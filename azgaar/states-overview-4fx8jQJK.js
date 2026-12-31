import{B as e,a as t,i as n}from"./node-utils-C6c-U09T.js";import{t as r}from"./controllers-DcUC90yF.js";import{Ar as i,I as a,Nt as o,Pi as s,Pr as c,Pt as l,in as u,ir as d,j as f,nt as p,or as m,v as h,xn as g}from"./options-model-g1quuUeT.js";import{n as _}from"./military-generator-DMKKKrqo.js";import{l as v}from"./prosperity-BKfe9dMh.js";import{n as y}from"./stability-BCilGR6i.js";import{c as b,lt as x,n as S,pt as ee,s as C,st as w,t as T}from"./layers-BfH8EJ-D.js";import{t as E}from"./csv-bLe8LWIh.js";import{t as te}from"./stratify-DjbTggTI.js";import{t as ne}from"./pack-DLFA4uMu.js";import{t as D}from"./development-view-BqTjg-2n.js";import{a as re,i as ie,o as ae,r as oe,t as O}from"./dialog-BGHaf-ct.js";import{C as se,H as k,f as ce,o as le,s as ue,v as de,x as et}from"./app-qdxBEmce.js";import{t as tt}from"./highlighting-DHSH80VR.js";import{t as nt}from"./state-BSYQvKgg.js";import{F as A,M as rt,c as it,i as j,l as at,s as ot,x as st}from"./economy-view-C500Zfqm.js";import{t as ct}from"./annex-mode-C6dG6yf8.js";import{t as lt}from"./camera-8e9lhl30.js";import{i as ut,n as dt}from"./highlight-BtqIHuy5.js";import{t as en}from"./map-pointer-Cf6zH0Xs.js";import{t as tn}from"./status-line-2RqaakxJ.js";import{t as M}from"./toasts-BWfgyVDa.js";import{v as nn}from"./common-utils-9bBtbVSY.js";import{O as N,f as rn,i as P,k as F,p as an,r as I}from"./index-GMZ7MzOX.js";var L=`statesOverview`,R={my:`right top`,at:`right-10 top+10`,of:`svg`},z,B=[],V=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:P(`State`),width:`7em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`emblem`,width:`1.4em`},{key:`form`,label:P(`Form`),width:`8em`,mobileHidden:!0,sortBy:e=>e.i&&e.formName||``,sortType:`alpha`},{key:`capital`,label:P(`Capital`),width:`10em`,sortBy:e=>e.i&&pack.burgs[e.capital]?.name||``,sortType:`alpha`},{key:`culture`,label:P(`Culture`),width:`6em`,mobileHidden:!0,sortBy:e=>e.i&&pack.cultures[e.culture]?.name||``,sortType:`alpha`},{key:`burgs`,label:P(`Burgs`),width:`5em`,mobileHidden:!0,sortBy:e=>e.burgs||0},{key:`cells`,label:P(`Cells`),width:`5em`,hidden:!0,mobileHidden:!0,sortBy:e=>e.cells||0},{key:`area`,label:P(`Area`),width:`7em`,mobileHidden:!0,defaultSort:`desc`,sortBy:e=>o(e.area||0)},{key:`population`,label:P(`Population`),width:`6em`,sortBy:e=>N((e.rural||0)*options.map.units.population.scale+(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate)},{key:`treasury`,label:P(`Balance`),width:`6em`,hidden:!0,mobileHidden:!0,tip:I(j.stateTreasury(),j.openValue()),sortBy:e=>e.economy.treasury||0},{key:`burden`,label:P(`Tax burden`),width:`6em`,hidden:!0,mobileHidden:!0,tip:I(P(`Tax burden: the taxes' share of the product`),j.openValue()),sortBy:e=>{let t=e.i?_.ofState(e.i):null;return t?.product?t.taxes/t.product*100:-1}},{key:`corruption`,label:P(`Corruption`),width:`6em`,hidden:!0,mobileHidden:!0,tip:I(j.corruption(),j.openValue()),sortBy:e=>e.i?v.ofState(e,e.economy.collected):0},...u.map(e=>({key:e,label:m[e],width:`6em`,hidden:!0,mobileHidden:!0,tip:I(j.expenseTip(e),j.openValue()),sortBy:t=>t.i?t.economy.budget[e]:-1})),{key:`prosperity`,label:P(`Prosperity`),width:`6em`,mobileHidden:!0,tip:I(j.prosperity(),j.openValue()),sortBy:e=>_.ofState(e.i)?.prosperity??-1},{key:`stability`,label:P(`Stability`),width:`6em`,mobileHidden:!0,tip:I(j.stability(),P(`Click a value to open the stability overview`)),sortBy:e=>y.get(e.i)?.stability??-1},{key:`product`,label:P(`Product`),width:`6em`,hidden:!0,mobileHidden:!0,tip:I(j.stateProduct(),j.openValue()),sortBy:e=>_.ofState(e.i)?.product??0},{key:`wealth`,label:P(`Wealth`),width:`6em`,hidden:!0,mobileHidden:!0,tip:I(j.wealth(),j.openValue()),sortBy:e=>_.ofState(e.i)?.wealth??0},{key:`development`,label:P(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:P(`Development: the people's average technology, 0–100, and its era`),sortBy:e=>B[e.i]??-1},{key:`type`,label:P(`Type`),width:`5em`,hidden:!0,sortBy:e=>e.i&&e.type||``,sortType:`alpha`},{key:`expansionism`,label:P(`Expansion`),width:`5em`,hidden:!0,sortBy:e=>e.i&&e.expansionism||0},{key:`tags`,label:P(`Tags`),width:`10em`,hidden:!0,sortBy:e=>g.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`focus`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],H=`Id.State.Meaning.Full Name.Form.Color.Capital.Culture.Type.Expansionism.Cells.Burgs.Area.Total Population.Rural Population.Urban Population.Provinces.Neighbors.Sales Tax.Poll Tax.Market License.Adjustments.Court.Administration.Infrastructure.Military.Corruption.Treasury.Tags`.split(`.`),U=ie({dialogId:L,getData:()=>(B=p.getAverages(pack.cells.state),ue(L,function(){let e=z?.search,t=pack.states.filter(e=>!e.removed);return e?t.filter(t=>t.i?g.matches(e,t.name,t.tags,[t.fullName]):g.matches(e,t.name)):t}(),V)),onUpdate:function(t){let r=l(),i=0,a=0,s=0;for(let e of t.all){i+=o(e.area||0);let t=(e.rural||0)*options.map.units.population.scale,n=(e.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate;a+=N(t+n),s+=e.burgs||0}let c=``;for(let n of t.rows){let t=o(n.area||0),i=(n.rural||0)*options.map.units.population.scale,a=(n.urban||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate,s=N(i+a),l=I(`${P(`Total population`)}: ${F(s)}`,`${P(`Rural population`)}: ${F(i)}`,`${P(`Urban population`)}: ${F(a)}`),d=e(`#deftemp`).select(`#fog #focusState${n.i}`).size(),f=I(j.stateTreasury(),P(`Sales tax: {{rate}}%`,{rate:N((n.economy.salesTax||0)*100,1)}),P(`Poll tax: {{rate}} a head`,{rate:N(n.economy.pollTax||0,2)}),P(`Market license: {{fee}}`,{fee:N(n.economy.marketFee||0,2)}),P(`Corruption: {{rate}}%`,{rate:N(v.ofState(n,n.economy.collected))}),j.open()),p=n.i?_.ofState(n.i):null,m=y.get(n.i),h=n.economy.budget,b=n.i?null:_.ofState(0);if(!n.i){c+=`<div
        class="states"
        data-id=${n.i}
        data-name="${n.name}"
        data-cells=${n.cells}
        data-area=${t}
        data-population=${s}
        data-burgs=${n.burgs}
        data-treasury="0"
        data-prosperity="${b?.prosperity??``}"
        data-product="${b?.product??``}"
        data-wealth="${b?.wealth??``}"
        data-color=""
        data-form=""
        data-capital=""
        data-culture=""
        data-type=""
        data-expansionism=""
        data-tags=""
      >
        <svg width="1em" height="1em" class="placeholder" data-col="color"></svg>
        <input data-tip="${I(P(`Neutral lands name`),P(`Click to change`))}" class="stateName name pointer italic" value="${n.name}" readonly data-col="name" />
        <svg class="coaIcon placeholder" viewBox="0 0 200 200" data-col="emblem"></svg>
        <input class="stateForm placeholder" value="none" data-col="form" />
        <div data-col="capital">
          <span class="icon-star-empty placeholder"></span>
          <div class="stateCapital placeholder"></div>
        </div>
        <div class="placeholder" data-col="culture"></div>
        <div data-col="burgs">
          <span data-tip="${P(`Click to overview neutral burgs`)}" class="icon-dot-circled pointer" style="padding-right: 1px"></span>
          <div data-tip="${P(`Number of burgs`)}" class="stateBurgs">${n.burgs}</div>
        </div>
        <div data-col="cells">
          <span data-tip="${P(`Number of cells`)}" class="icon-check-empty"></span>
          <div data-tip="${P(`Number of cells`)}" class="stateCells">${n.cells}</div>
        </div>
        <div data-col="area">
          <span data-tip="${P(`Neutral lands area`)}" style="padding-right: 4px" class="icon-map-o"></span>
          <div data-tip="${P(`Neutral lands area`)}" class="stateArea">${F(t)} ${r}</div>
        </div>
        <div data-col="population">
          <span data-tip="${l}" class="icon-male"></span>
          <div data-tip="${l}" class="statePopulation">${F(s)}</div>
        </div>
        <div data-tip="${P(`Neutrals collect no taxes`)}" class="stateTreasury placeholder" data-col="treasury"></div>
        <div data-tip="${P(`Neutrals collect no taxes`)}" class="placeholder" data-col="burden"></div>
        <div data-tip="${P(`Neutrals collect no taxes`)}" class="placeholder" data-col="corruption"></div>
        ${u.map(e=>`<div data-tip="${P(`Neutrals collect no taxes`)}" class="placeholder" data-col="${e}"></div>`).join(``)}
        ${n.cells||n.burgs?`<div data-tip="${I(j.prosperity(),j.open())}" class="stateEconomy stateProsperity pointer" data-col="prosperity">${b?.prosperity==null?`—`:A(b.prosperity)}</div>
        <div data-tip="${P(`Neutral lands have no government`)}" class="placeholder" data-col="stability"></div>
        <div data-tip="${I(j.stateProduct(),j.open())}" class="stateEconomy stateProduct pointer" data-col="product">🟡 ${F(b?.product??0)}</div>
        <div data-tip="${I(j.wealth(),j.open())}" class="stateEconomy stateWealth pointer" data-col="wealth">🟡 ${N(b?.wealth??0,2)}</div>`:`<div class="stateProsperity placeholder" data-col="prosperity"></div>
        <div class="placeholder" data-col="stability"></div>
        <div class="stateProduct placeholder" data-col="product"></div>
        <div class="stateWealth placeholder" data-col="wealth"></div>`}
        <div class=${B[0]?``:`placeholder`} data-tip="${D(B[0])}" data-col="development">${B[0]?N(B[0]):``}</div>
        <select class="cultureType placeholder" data-col="type">${K(0)}</select>
        <div data-col="expansionism">
          <span class="icon-resize-full placeholder"></span>
          <input class="statePower placeholder" type="number" value="0" />
        </div>
        <div data-col="tags" class="placeholder"></div>
        <div data-col="note"></div>
        <div data-col="locate"></div>
        <div data-col="focus"></div>
        <div data-col="lock"></div>
        <div data-col="remove"></div>
      </div>`;continue}let x=pack.burgs[n.capital].name;ee.trigger(`stateCOA${n.i}`,n.coa);let S=p?.product?p.taxes/p.product*100:null,C=B[n.i];c+=`<div
      class="states"
      data-id=${n.i}
      data-name="${n.name}"
      data-form="${n.formName||``}"
      data-capital="${x}"
      data-color="${n.color}"
      data-cells=${n.cells}
      data-area=${t}
      data-population=${s}
      data-burgs=${n.burgs}
      data-treasury="${n.economy.treasury}"
      data-prosperity="${p?.prosperity??``}"
      data-product="${p?.product??``}"
      data-wealth="${p?.wealth??``}"
      data-culture=${pack.cultures[n.culture].name}
      data-type=${n.type}
      data-expansionism=${n.expansionism}
      data-tags="${g.format(n.tags)}"
    >
      <fill-box fill="${n.color}" data-col="color"></fill-box>
      <input data-tip="${I(P(`Name`),P(`Click to edit`))}" class="stateName name pointer" value="${n.name}" readonly data-col="name" />
      <svg data-tip="${P(`Edit Emblem`)}" class="coaIcon pointer" viewBox="0 0 200 200" data-col="emblem"><use href="#stateCOA${n.i}"></use></svg>
      <input data-tip="${I(P(`Form name`),P(`Click to edit`))}" class="stateForm name pointer" value="${n.formName||``}" readonly data-col="form" />
      <div data-col="capital">
        <span data-tip="${I(P(`State capital`),P(`Click to zoom`))}" class="icon-star-empty pointer"></span>
        <div data-tip="${P(`Capital name`)}" class="stateCapital">${an(x??``)}</div>
      </div>
      <div data-tip="${P(`Dominant culture`)}" class="stateCulture" data-col="culture">${an(pack.cultures[n.culture].name)}</div>
      <div data-col="burgs">
        <span data-tip="${P(`Click to overview state burgs`)}" style="padding-right: 1px" class="icon-dot-circled pointer"></span>
        <div data-tip="${P(`Number of burgs`)}" class="stateBurgs">${n.burgs}</div>
      </div>
      <div data-col="cells">
        <span data-tip="${P(`Number of cells`)}" class="icon-check-empty"></span>
        <div data-tip="${P(`Number of cells`)}" class="stateCells">${n.cells}</div>
      </div>
      <div data-col="area">
        <span data-tip="${P(`State area`)}" style="padding-right: 4px" class="icon-map-o"></span>
        <div data-tip="${P(`State area`)}" class="stateArea">${F(t)} ${r}</div>
      </div>
      <div data-col="population">
        <span data-tip="${l}" class="icon-male"></span>
        <div data-tip="${l}" class="statePopulation">${F(s)}</div>
      </div>
      <div data-tip="${f}" class="stateTreasury stateEconomy pointer" data-col="treasury">🟡 ${F(n.economy.treasury)}</div>
      <div data-tip="${I(P(`Tax burden: the taxes' share of the product`),j.open())}" class="stateEconomy pointer" data-col="burden">${S===null?`—`:`${N(S,1)}%`}</div>
      <div data-tip="${I(j.corruption(),P(`Before administration: {{rate}}%`,{rate:N(v.getStateTendency(n))}),j.open())}" class="stateEconomy pointer" data-col="corruption">${N(v.ofState(n,n.economy.collected))}%</div>
      ${u.map(e=>`<div data-tip="${I(j.expenseTip(e),j.open())}" class="stateEconomy pointer" data-col="${e}">${h[e]}%</div>`).join(``)}
      <div data-tip="${p?.prosperity==null?j.noData():I(rt(p.prosperity),j.open())}" class="stateEconomy stateProsperity pointer" data-col="prosperity">${p?.prosperity==null?`—`:A(p.prosperity)}</div>
      <div data-tip="${m?I(j.stability(),P(`Click to open the stability overview`)):j.noData()}" class="stateStability pointer" data-col="stability">${m?`${N(m.stability*100)}%`:`—`}</div>
      <div data-tip="${I(j.stateProduct(),j.open())}" class="stateEconomy stateProduct pointer" data-col="product">🟡 ${F(p?.product??0)}</div>
      <div data-tip="${I(j.wealth(),j.open())}" class="stateEconomy stateWealth pointer" data-col="wealth">🟡 ${N(p?.wealth??0,2)}</div>
      <div class=${C?``:`placeholder`} data-tip="${D(C??0)}" data-col="development">${C?N(C):``}</div>
      <select data-tip="${I(P(`State type`),P(`Defines growth model`),P(`Click to change`))}" class="cultureType" data-col="type">${K(n.type)}</select>
      <div data-col="expansionism">
        <span data-tip="${P(`State expansionism`)}" class="icon-resize-full"></span>
        <input data-tip="${P(`Expansionism (defines competitive size). Change to re-calculate states based on new value`)}"
          class="statePower" type="number" min="0" max="99" step=".1" value=${n.expansionism} />
      </div>
      <div data-col="tags">
        <input data-tip="${I(P(`State tags`),P(`Comma-separated list of tags`))}" class="stateTags" placeholder="${P(`none`)}" value="${g.format(n.tags)}" />
      </div>
      ${et(P(`Edit free text notes (legend)`))}
      <span data-col="locate" data-tip="${P(`Locate on map`)}" class="icon-target"></span>
      <span data-col="focus" data-tip="${P(`Toggle state focus`)}" class="icon-pin ${d?``:` inactive`}"></span>
      <span data-col="lock" data-tip="${P(`Lock`)}" class="icon-lock${n.lock?``:`-open`}"></span>
      <span data-col="remove" data-tip="${P(`Remove`)}" class="icon-trash-empty"></span>
    </div>`}let d=n(`statesBodySection`);d.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),d.insertAdjacentHTML(`beforeend`,c);let f=pack.states.filter(e=>e.i&&!e.removed).length,p=t.all.filter(e=>e.i&&!e.removed).length;n(`statesFooterStates`).innerHTML=p===f?String(f):P(`{{shown}} of {{total}}`,{shown:p,total:f}),n(`statesFooterBurgs`).innerHTML=String(s),n(`statesFooterArea`).innerHTML=F(i)+r,n(`statesFooterArea`).dataset.area=String(i),n(`statesFooterPopulation`).innerHTML=F(a),n(`statesFooterPopulation`).dataset.population=String(a);let m=t.all.filter(e=>e.i&&!e.removed),h=m.reduce((e,t)=>e+(t.economy.treasury||0),0);n(`statesFooterTreasury`).innerHTML=`🟡 ${F(m.length?h/m.length:0)}`;let b=m.flatMap(e=>{let t=_.ofState(e.i);return t?.prosperity==null?[]:[{people:t.people,prosperity:t.prosperity}]}),x=b.reduce((e,t)=>e+t.people,0);n(`statesFooterProsperity`).innerHTML=x?A(b.reduce((e,t)=>e+t.people*t.prosperity,0)/x):`—`,ae(n(`statesFooter`),t,U.goto),n(`statesBodySection`).querySelectorAll(`:scope > .states`).forEach(e=>{e.addEventListener(`mouseenter`,q),e.addEventListener(`mouseleave`,J)}),n(`statesBodySection`).dataset.type===`percentage`&&(n(`statesBodySection`).dataset.type=`absolute`,dn()),O.update(L,{width:`fit-content`,position:R})}});function W(){options.app.mode||(z=nt.get(L,`filters`,()=>({search:``})),O.closeAll(`#${L}, .stable`),T.show(`states`,`borders`),T.hide(`cultures`,`biomes`,`religions`),on(),a.collectStatistics(),U.reset(),O.open(L,{title:P(`States Overview`),resizable:!1,position:R,onClose:cn,onRefresh:G}))}function on(){O.destroy(L);let t=`<div id="${L}" class="dialog stable editorDialog">
    <div id="statesBodySection" class="table" data-type="absolute">
      ${re({dialogId:L,columns:V})}
    </div>

    <div id="statesFilters" class="editorFilters">
      <label for="statesSearch" data-tip="${P(`Filter by name or tag`)}">${P(`Search`)}: <input id="statesSearch" type="search" autocomplete="off" /></label>
    </div>

    <div id="statesFooter" class="totalLine">
      <div data-tip="${P(`States number`)}" style="margin-left: 5px">${P(`States`)}:&nbsp;<span id="statesFooterStates">0</span></div>
      <div data-tip="${P(`Number of burgs`)}" style="margin-left: 12px" data-col="burgs">${P(`Burgs`)}:&nbsp;<span id="statesFooterBurgs">0</span></div>
      <div data-tip="${P(`Total land area`)}" style="margin-left: 12px" data-col="area">${P(`Land area`)}:&nbsp;<span id="statesFooterArea">0</span></div>
      <div data-tip="${P(`Total population`)}" style="margin-left: 12px" data-col="population">${P(`Population`)}:&nbsp;<span id="statesFooterPopulation">0</span></div>
      <div data-tip="${j.stateTreasury()}" style="margin-left: 12px" data-col="treasury">${P(`Avg balance`)}:&nbsp;<span id="statesFooterTreasury">0</span></div>
      <div data-tip="${j.prosperity()}" style="margin-left: 12px" data-col="prosperity">${P(`Avg prosperity`)}:&nbsp;<span id="statesFooterProsperity">—</span></div>
    </div>

    <div id="statesBottom" class="editorToolbar">
      <button id="statesOverviewRefresh" data-tip="${P(`Refresh`)}" class="icon-cw"></button>
      <button id="statesEditStyle" data-tip="${P(`Edit style in Style Editor`)}" class="icon-adjust"></button>
      <button id="statesLegend" data-tip="${P(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="statesPercentage" data-tip="${P(`Toggle percentage / absolute values views`)}" class="icon-percent"></button>
      <button id="statesChart" data-tip="${P(`States bubble chart`)}" class="icon-chart-area"></button>

      <button id="statesRegenerate" data-tip="${P(`Show`)}" class="icon-cog-alt"></button>
      <div id="statesRegenerateButtons" style="display: none">
        <button id="statesRegenerateBack" data-tip="${P(`Hide`)}" class="icon-cog-alt"></button>
        <button id="statesRandomize" data-tip="${P(`Randomize states Expansion value and re-calculate states and provinces`)}" class="icon-shuffle"></button>
        <button id="statesRecalculate" data-tip="${P(`Recalculate states based on current values of growth-related attributes`)}" class="icon-retweet"></button>
        <div data-tip="${P(`Allow states neutral distance, expansion and type changes to take an immediate effect`)}" style="display: inline-block">
          ${k(`statesAutoChange`,`<i>${P(`auto-apply changes`)}</i>`)}
        </div>
        <div data-tip="${P(`Allow system to change state labels when states data is change`)}" style="display: inline-block">
          ${k(`adjustLabels`,`<i>${P(`auto-change labels`)}</i>`)}
        </div>
      </div>

      <button id="statesManually" data-tip="${P(`Manually re-assign states`)}" class="icon-brush"></button>

      <button id="statesAdd" data-tip="${I(P(`Add`),P(`Hold Shift to add multiple`))}" class="icon-plus"></button>
      <button id="statesMerge" data-tip="${P(`Merge several states into one`)}" class="icon-layer-group"></button>
      <button id="statesAnnex" data-tip="${I(P(`Annex states: click the annexing state, then the states it absorbs`),P(`Hold Shift to keep annexing`))}" class="icon-crown"></button>
      <button id="statesExport" data-tip="${P(`Save data as a CSV file`)}" class="icon-download"></button>
      <button id="statesImport" data-tip="${P(`Upload data from a CSV file`)}" class="icon-upload"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,t),n(`statesSearch`).value=z.search,le(L,U.reset),tt(L,({cellId:e})=>pack.cells.h[e]<20?void 0:pack.cells.state[e]),oe({dialogId:L,columns:V,onUpdate:()=>O.update(L,{width:`fit-content`,position:R})}),n(`statesSearch`).addEventListener(`input`,sn),n(`statesOverviewRefresh`).addEventListener(`click`,G),n(`statesEditStyle`).addEventListener(`click`,()=>void r.StyleEditor.open(`states`)),n(`statesLegend`).addEventListener(`click`,un),n(`statesPercentage`).addEventListener(`click`,dn),n(`statesChart`).addEventListener(`click`,Y),n(`statesRegenerate`).addEventListener(`click`,er),n(`statesRegenerateBack`).addEventListener(`click`,nr),n(`statesRecalculate`).addEventListener(`click`,()=>X(!0)),n(`statesRandomize`).addEventListener(`click`,tr),n(`statesManually`).addEventListener(`click`,rr),n(`statesAdd`).addEventListener(`click`,ar),n(`statesMerge`).addEventListener(`click`,sr),n(`statesAnnex`).addEventListener(`click`,lr.toggle),n(`statesExport`).addEventListener(`click`,dr),n(`statesImport`).addEventListener(`click`,()=>E.pick(ei)),n(`statesBodySection`).addEventListener(`click`,t=>{let n=t.target,i=n.classList,o=n.closest(`.states`);if(!o)return;let s=Number(o.dataset.id);n.tagName===`FILL-BOX`?function(e){let t=e.getAttribute(`fill`)||`#ffffff`,n=+e.closest(`.states`).dataset.id;r.ColorPicker.open(t,t=>{e.fill=t,pack.states[n].color=t,T.draw(`states`),T.draw(`military`),$()})}(n):i.contains(`name`)&&!s?r.NameEditor.openPlace(`state`,0,{owner:L,onApply:G}):i.contains(`coaIcon`)?r.EmblemsEditor.open(`state`,`stateCOA${s}`,pack.states[s]):i.contains(`icon-star-empty`)?function(e){let t=pack.states[e].capital,{x:n,y:r}=pack.burgs[t];lt.zoomTo(n,r,8,2e3)}(s):i.contains(`icon-dot-circled`)?r.BurgsOverview.open({stateId:s}):n.closest(`.stateEconomy`)?r.EconomyOverview.open(`state`,s):n.closest(`.stateStability`)?r.StabilityOverview.open(s):i.contains(`icon-book`)?r.NotesEditor.open({type:`state`,id:s}):i.contains(`icon-pin`)?ln(s,i):i.contains(`icon-target`)?dt(e(T.get(`states`).find()).select(`#state${s}`).node(),4):i.contains(`icon-trash-empty`)?r.StateEditor.remove(s):i.contains(`icon-lock`)||i.contains(`icon-lock-open`)?function(e,t){a.setLocked(e,!pack.states[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`),$()}(s,i):s&&!n.closest(`input:not([readonly]), select, [data-col='tags']`)&&r.StateEditor.open(s)}),n(`statesBodySection`).addEventListener(`change`,e=>{let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let i=+r.dataset.id;n.contains(`cultureType`)?function(e,t,n){a.setType(e,n),t.dataset.type=n,X()}(i,r,t.value):n.contains(`statePower`)?function(e,t,n){let r=Number(n);r>=0&&r<=99&&(a.setExpansionism(e,r),t.dataset.expansionism=n,X())}(i,r,t.value):n.contains(`stateTags`)&&function(e,t,n){let r=pack.states[e];r&&(g.set(r,n.value),n.value=g.format(r.tags),t.dataset.tags=g.format(r.tags),z.search&&U.refresh(),$())}(i,r,t)})}function sn(e){z.search=e.target.value,nt.set(L,`filters`,z),U.reset()}function cn(){options.app.mode===`addState`&&Z(),lr.exit(),r.ColorPicker.close(),e(T.get(`controls`).find()).selectAll(`.highlight`).remove(),B=[]}function G(){a.collectStatistics(),O.isOpen(L)&&U.refresh()}function K(e){let t=``;return[`Generic`,`River`,`Lake`,`Naval`,`Nomadic`,`Hunting`,`Highland`].forEach(n=>{t+=`<option ${e===n?`selected`:``} value="${n}">${d[n]??n}</option>`}),t}function q(t){if(!T.isOn(`states`)||e(`#deftemp`).select(`#fog path`).size())return;let n=Number(t.target.dataset.id);!options.app.mode&&n&&ut(e(T.get(`states`).find()).select(`#state${n}`).attr(`d`))}function J(){e(T.get(`controls`).find()).selectAll(`.highlight`).each(function(){e(this).transition().duration(1e3).attr(`opacity`,0).remove()})}function ln(t,n){if(options.app.mode)return;let r=e(T.get(`states`).find(document,`statesBody`)).select(`#state${t}`).attr(`d`),i=`focusState${t}`;n.contains(`inactive`)?C(i,r):b(i),n.toggle(`inactive`),$()}function un(){S.toggle(`States`,()=>pack.states.filter(e=>e.i&&!e.removed&&e.cells).sort((e,t)=>(t.area??0)-(e.area??0)).map(e=>[e.i,e.color??``,e.name]),P(`No states to show`))}function dn(){if(n(`statesBodySection`).dataset.type===`absolute`){n(`statesBodySection`).dataset.type=`percentage`;let e=+n(`statesFooterBurgs`).textContent,t=+n(`statesFooterArea`).dataset.area,r=+n(`statesFooterPopulation`).dataset.population,i=pack.states.reduce((e,t)=>e+(t.i&&!t.removed?Math.abs(t.economy.treasury||0):0),0),a=_.getWorld(),o=pack.states.reduce((e,t)=>e+(t.i&&!t.removed&&t.cells||0),0);n(`statesBodySection`).querySelectorAll(`:scope > .states`).forEach(n=>{let{burgs:s,area:c,population:l,treasury:u,cells:d}=n.dataset;n.querySelector(`.stateBurgs`).textContent=`${N(+s/e*100)}%`,n.querySelector(`.stateCells`).textContent=`${N(+d/o*100)}%`,n.querySelector(`.stateArea`).textContent=`${N(+c/t*100)}%`,n.querySelector(`.statePopulation`).textContent=`${N(+l/r*100)}%`,n.querySelector(`.stateTreasury`).textContent=`${N(+u/(i||1)*100,2)}%`;let{prosperity:f,product:p,wealth:m}=n.dataset,h=(e,t)=>e&&t?`${N(+e/t*100,1)}%`:`—`,g=e=>n.querySelector(e);g(`.stateProduct`)&&(g(`.stateProduct`).textContent=h(p,a?.product)),g(`.stateWealth`)&&(g(`.stateWealth`).textContent=h(m,a?.wealth)),g(`.stateProsperity`)&&(g(`.stateProsperity`).textContent=h(f,a?.prosperity))})}else n(`statesBodySection`).dataset.type=`absolute`,U.refresh()}function Y(){let r=pack.states.filter(e=>!e.removed);if(r.length<2){M(P(`No states to show`),`error`);return}let i=te().id(e=>String(e.i)).parentId(e=>e.i?`0`:null)(r).sum(e=>e.area??0).sort((e,t)=>t.value-e.value),a=150+200*n(`uiSize`).valueAsNumber,c={top:0,right:-50,bottom:0,left:-50},u=a-c.left-c.right,d=a-c.top-c.bottom,f=ne().size([u,d]).padding(3),p=document.createElement(`div`);p.innerHTML=`<style>
    #statesTree { font-family: "Almendra SC" }
    #statesTree text { pointer-events: none; user-select: none; stroke: none }
    #statesTree circle { filter: url(#dropShadow05); stroke: #666666; stroke-width: 1 }
    #statesTree circle.selected { stroke: #c13119; stroke-width: 2 }
  </style>
  <select id="statesTreeType" style="display:block; margin-left:13px; font-size:11px">
    <option value="area" selected>${P(`Area`)}</option>
    <option value="population">${P(`Total population`)}</option>
    <option value="rural">${P(`Rural population`)}</option>
    <option value="urban">${P(`Urban population`)}</option>
    <option value="burgs">${P(`Number of burgs`)}</option>
  </select><div id='statesInfo' style="text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px">&#8205;</div>`;let m=e(p).insert(`svg`,`#statesInfo`).attr(`id`,`statesTree`).attr(`width`,a).attr(`height`,a).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).append(`g`).attr(`transform`,`translate(-50, 0)`);p.querySelector(`#statesTreeType`).addEventListener(`change`,function(){let e=this.value===`area`?e=>e.area??0:this.value===`rural`?e=>e.rural??0:this.value===`urban`?e=>e.urban??0:this.value===`burgs`?e=>e.burgs??0:e=>(e.rural??0)+(e.urban??0);i.sum(e),h.data(f(i).leaves()),h.transition().duration(1500).attr(`transform`,e=>`translate(${e.x},${e.y})`),h.select(`circle`).transition().duration(1500).attr(`r`,e=>e.r),h.select(`text`).transition().duration(1500).style(`font-size`,e=>`${N(e.r**.97*4/_(e.data.name),2)}px`)});let h=m.selectAll(`g`).data(f(i).leaves()).enter().append(`g`).attr(`transform`,e=>`translate(${e.x},${e.y})`).attr(`data-id`,e=>e.data.i).on(`mouseenter`,(e,t)=>v(e,t)).on(`mouseleave`,r=>function(r){J(),t(`statesInfo`)&&(n(`statesInfo`).innerHTML=`&#8205;`,e(r.target).select(`circle`).classed(`selected`,!1))}(r));h.append(`circle`).attr(`fill`,e=>e.data.color??null).attr(`r`,e=>e.r);let g=/(?=[A-Z][^A-Z])/g,_=e=>(s(e.split(g).map(e=>e.length))??0)+1;h.append(`text`).attr(`text-rendering`,`optimizeSpeed`).style(`font-size`,e=>`${N(e.r**.97*4/_(e.data.name),2)}px`).selectAll(`tspan`).data(e=>e.data.name.split(g)).join(`tspan`).attr(`x`,0).text(e=>e).attr(`dy`,(e,t,n)=>`${t?1:(n.length-1)/-2}em`);function v(t,r){e(t.target).select(`circle`).classed(`selected`,!0);let i=r.data.fullName,a=`${o(r.data.area)} ${l()}`,s=N(r.data.rural*options.map.units.population.scale),c=N(r.data.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),u=n(`statesTreeType`).value,d=u===`area`?`${P(`Area`)}: ${a}`:u===`rural`?`${P(`Rural population`)}: ${F(s)}`:u===`urban`?`${P(`Urban population`)}: ${F(c)}`:u===`burgs`?P(`Burgs number: {{burgs}}`,{burgs:r.data.burgs}):`${P(`Population`)}: ${F(s+c)}`;n(`statesInfo`).innerHTML=`${i}. ${d}`,q(t)}O.message({message:p,title:P(`States bubble chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]})}function er(){n(`statesBottom`).querySelectorAll(`:scope > button`).forEach(e=>{e.style.display=`none`}),n(`statesRegenerateButtons`).style.display=`block`}function X(e){if(!e&&!n(`statesAutoChange`).checked)return void $();if(a.recalculate(),T.draw(`states`,`borders`,`provinces`,`goods`,`emblems`),n(`adjustLabels`).checked){for(let e of pack.states)e.label&&(e.label.pathPoints=void 0);T.draw(`labels`)}G(),$()}function tr(){pack.states.forEach(e=>{if(!e.i||e.removed)return;let t=N(Math.random()*4+1,1);e.expansionism=t;let r=n(`statesBodySection`).querySelector(`div.states[data-id='${e.i}'] input.statePower`);r&&(r.value=String(t))}),X(!0)}function nr(){n(`statesBottom`).querySelectorAll(`:scope > button`).forEach(e=>{e.style.display=`inline-block`}),n(`statesRegenerateButtons`).style.display=`none`}function rr(){T.show(`states`);let e=n(`adjustLabels`).checked;r.PaintEditor.open({title:P(`Paint States`),parentDialogId:L,onClose:W,items:pack.states.filter(e=>!e.removed).map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`,lock:!!e.lock})),dontOverrideControl:!0,getValue:e=>pack.cells.state[e],filterCell:(e,t)=>c(e,pack)&&e!==pack.states[t].center,onApply:t=>ir(t,e)})}function ir(e,n){if(!e.size)return;let r=new Set;for(let[t,n]of nn(e)){for(let e of n)r.add(pack.cells.state[e]).add(t);a.setCells(t,n)}if(T.draw(`states`,`borders`,`provinces`,`emblems`),n){for(let e of r)delete pack.states[e].label;T.draw(`labels`)}t(L)&&G()}function ar(){this.classList.contains(`pressed`)?Z():(options.app.mode=`addState`,this.classList.add(`pressed`),tn.pin(`stateAdd`,P(`Click on the map to create a new capital or promote an existing burg`)),e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,or),n(`statesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function or(e){let[t,n]=en(e),r=i.findCell(t,n),o=pack.cells.burg[r],s=pack.cells.province[r],c;try{c=a.add(t,n)}catch(e){M(rn(e),`error`);return}e.shiftKey===!1&&Z(),o||w(`burg`,pack.states[c].capital),w(`state`,c),s&&w(`province`,s),T.hide(`provinces`),T.draw(`burgIcons`,`labels`,`routes`,`states`,`borders`),U.refresh()}function Z(){options.app.mode=null,ce(),tn.unpin(`stateAdd`),n(`statesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=n(`statesAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}var Q=e=>`<svg class="coaIcon" viewBox="0 0 200 200"><use href="#stateCOA${e}"></use></svg>`;function sr(){let t=pack.states.filter(e=>e.i&&!e.removed).map(e=>`
      <div data-id="${e.i}" style="cursor:default">
        <input type="radio" name="rulingState" value="${e.i}" />
        ${k(`selectState${e.i}`,`<fill-box fill="${e.color}" disabled></fill-box>${Q(e.i)}${e.fullName}`,`name="statesToMerge" value="${e.i}"`)}
      </div>
    `).join(``);O.message({id:`mergeStates`,message:`
    <form id='mergeStatesForm' style="overflow: hidden; display: flex; flex-direction: column; gap: 1em;">
      <style>
        #mergeStatesForm div[data-id].hovered { background-image: linear-gradient(to right, #dedede 100%, #f2f2f2 50%, #fcfcfc 0%) }
      </style>
      <p style="margin:0">
        ${P(`Check the checkbox next to each state you want to merge. Use the radio button to pick the ruling state that will absorb all others (its name, color, and capital will be kept). Hover over a row to highlight the state on the map.`)}
      </p>
      <main style='display: grid; grid-template-columns: 1fr 1fr; gap: .3em;'>
        ${t}
      </main>
    </form>
  `,width:600,title:P(`Merge states`),onClose:J,buttons:[{label:P(`Merge`),onClick:()=>{let e=new FormData(n(`mergeStatesForm`)),t=Number(e.get(`rulingState`));if(!t)return M(P(`Please select a state to merge into`),`error`),!1;let r=e.getAll(`statesToMerge`).map(Number).filter(e=>e!==t);return r.length?(cr(r,t,()=>O.close(`mergeStates`)),!1):(M(P(`Please select several states to merge`),`error`),!1)}},{label:P(`Cancel`)}]}),n(`mergeStatesForm`).querySelectorAll(`div[data-id]`).forEach(e=>{e.addEventListener(`mouseenter`,r),e.addEventListener(`mouseleave`,J)}),tt(`mergeStates`,({cellId:e})=>pack.cells.state[e]);function r(t){if(!T.isOn(`states`))return;let n=Number(t.currentTarget.dataset.id);if(!n)return;let r=e(T.get(`states`).find()).select(`#state${n}`).attr(`d`);r&&(J(),ut(r))}}function cr(e,t,r){let i=pack.states[t],a=`${Q(i.i)}${i.name}`;O.confirm({title:P(`Merge states`),message:`
      <p>${P(`The following states will be removed`)}: ${e.map(e=>`${Q(e)}${pack.states[e].name}`).join(`, `)}.</p>
      <p>${P(`Removed states data (burgs, provinces, regiments) will be assigned to {{- ruler}}.`,{ruler:a})}</p>
      <label style="display: flex; align-items: center"><input id="mergeStatesAsProvinces" class="checkbox native" type="checkbox"> ${P(`Keep each removed state as a province of {{- ruler}}, replacing its own provinces`,{ruler:a})}</label>
      <p>${I(P(`Are you sure you want to merge states?`),P(`This action cannot be reverted`))}</p>`,confirm:P(`Merge`),onConfirm:()=>{ur(e,t,n(`mergeStatesAsProvinces`).checked),r?.()}})}var lr=ct({buttonId:`statesAnnex`,bodySectionId:`statesBodySection`,tips:{start:I(P(`Click the state that annexes, then the states it absorbs`),P(`Hold Shift to keep annexing`)),pickLand:P(`Click on a land cell to pick a state`),nothingHere:P(`There is no state here`),annexing:e=>I(P(`Annexing into {{state}}`,{state:e}),P(`Click the states to annex`),P(`Hold Shift to keep annexing`)),isParent:e=>P(`{{state}} is the annexing state`,{state:e})},ownerOf:e=>pack.cells.state[e],colorOf:e=>pack.states[e].color??`#999999`,nameOf:e=>pack.states[e].name,commit:(e,t)=>cr(t,e)});function ur(t,n,r=!1){for(let e of t)x(`state`,e);a.merge(n,t,r),de(),b(),e(T.get(`controls`).find()).selectAll(`.highlight`).remove(),T.draw(`states`,`borders`,`burgIcons`,`labels`,`provinces`,`military`,`emblems`),r&&T.show(`provinces`),se()}function dr(){let{scale:e,urbanization:t}=options.map.units.population,n=[...H,...ot].map(e=>e===`Area`?`Area ${l(`2`)}`:e),r=U.view().all.map(n=>{let r=Math.round((n.rural||0)*e),i=Math.round((n.urban||0)*e*t.rate),a=(n.neighbors||[]).filter(e=>e&&!pack.states[e]?.removed);return[n.i,n.name,n.i&&n.meaning?f.write(n.meaning):``,n.i&&n.fullName||``,n.i&&n.formName||``,n.i&&n.color||``,n.i&&pack.burgs[n.capital].name||``,n.i?pack.cultures[n.culture].name:``,n.i?n.type:``,n.i?n.expansionism:``,n.cells||0,n.burgs||0,o(n.area||0),r+i,r,i,n.i?(n.provinces||[]).filter(e=>!pack.provinces[e]?.removed).length:``,n.i?a.map(e=>pack.states[e].name).join(`;`):``,n.i?n.economy.salesTax||0:``,n.i?n.economy.pollTax||0:``,n.i?n.economy.marketFee||0:``,n.i?at(n.economy.adjustments):``,...u.map(e=>n.i?n.economy.budget[e]:``),n.i?n.economy.budget.corruption||0:``,n.i?n.economy.treasury||0:``,n.i?(n.tags||[]).join(`;`):``,...st(n.i)]});E.download(`States`,n,r)}async function ei(e){let{scale:t,urbanization:n}=options.map.units.population,i=e=>pack.states[e]?.removed?void 0:pack.states[e];await r.CsvUpload.update(e,[...H,...ot],{find:i,units:[`Area`],text:[`State`,`Meaning`,`Full Name`,`Form`,`Tags`]},(e,r)=>{let o=i(e),s=o.fullName;if(e){r.apply(`Culture`,t=>a.setCulture(e,E.byName(pack.cultures,t).i),pack.cultures[o.culture]?.name),r.named(`State`,`state`,o),r.apply(`Form`,t=>a.setForm(e,t),o.formName),r.apply(`Full Name`,t=>a.setFullName(e,t),s),r.apply(`Color`,t=>a.recolor(e,t),o.color),r.apply(`Capital`,t=>h.setCapital(E.byName(pack.burgs,t,t=>t.state===e).i),pack.burgs[o.capital]?.name),r.apply(`Type`,t=>a.setType(e,t),o.type),r.apply(`Expansionism`,t=>a.setExpansionism(e,+t),o.expansionism),r.apply(`Sales Tax`,t=>a.setTaxes(e,+t,o.economy.pollTax||0),o.economy.salesTax||0),r.apply(`Poll Tax`,t=>a.setTaxes(e,o.economy.salesTax||0,+t),o.economy.pollTax||0),r.apply(`Market License`,t=>a.setMarketFee(e,+t),o.economy.marketFee||0);let t=o.economy.budget,n={court:`Court`,administration:`Administration`,infrastructure:`Infrastructure`,military:`Military`};for(let i of u)r.apply(n[i],t=>a.setBudget(e,{[i]:+t}),t[i]);r.apply(`Corruption`,t=>a.setCorruption(e,+t),o.economy.budget.corruption||0),r.assign(`Adjustments`,t=>a.setAdjustments(e,it(t)),at(o.economy.adjustments)),r.assign(`Tags`,t=>a.setTags(e,t),(o.tags??[]).join(`;`))}else{r.apply(`State`,t=>a.rename(e,t),o.name);for(let e of[`Meaning`,`Full Name`,`Form`,`Color`,`Capital`,`Culture`,`Type`,`Expansionism`,`Sales Tax`,`Poll Tax`,`Market License`,`Adjustments`,`Court`,`Administration`,`Infrastructure`,`Military`,`Corruption`,`Tags`])r.apply(e,()=>{throw Error(P(`Neutral lands have no government`))})}r.population([Math.round((o.rural||0)*t),Math.round((o.urban||0)*t*n.rate)],(t,n)=>a.setPopulation(e,t,n))})&&(T.draw(`states`,`borders`,`burgIcons`,`labels`,`provinces`,`military`,`emblems`,`population`),G(),$())}var $=()=>O.refresh(`stateEditor`),ti={open:W,showChart:Y,refresh:G};export{ti as StatesOverview};