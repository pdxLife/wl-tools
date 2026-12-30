import{a as e,i as t}from"./node-utils-C6c-U09T.js";import{t as n}from"./controllers-DcUC90yF.js";import{I as r,in as i,jt as a,ki as o,or as s,ut as c}from"./options-model-g1quuUeT.js";import{n as l,t as u}from"./military-generator-DMKKKrqo.js";import{a as d,l as f}from"./prosperity-BKfe9dMh.js";import{Q as p,dt as m}from"./layers-BfH8EJ-D.js";import{D as h}from"./app-qdxBEmce.js";import{t as g}from"./dialog-BGHaf-ct.js";import{n as _}from"./limitation-picker-CZ_Snn2X.js";import{B as v,O as y,d as b,h as x,i as S,u as C}from"./economy-view-C500Zfqm.js";import{O as w,T,i as E,p as D,r as O}from"./index-GMZ7MzOX.js";var k=`
  #stateBudgetForm { width: auto; max-height: 70vh; overflow: auto; margin: 0.2em 0 0.4em }
  #stateBudgetForm table { width: 100%; border-collapse: collapse; table-layout: fixed }
  #stateBudgetForm td, #stateBudgetForm th { padding: 0.15em 0; vertical-align: middle; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
  #stateBudgetForm th { text-align: left; border-bottom: 1px solid var(--dark-solid); padding-top: 0.7em }
  #stateBudgetForm tbody:first-child th { padding-top: 0 }
  #stateBudgetForm th.actions, #stateBudgetForm td.amount { text-align: right }
  #stateBudgetForm td.amount { font-variant-numeric: tabular-nums }
  #stateBudgetForm td.amount input { width: 100%; text-align: right }
  #stateBudgetForm input[type="number"] { width: 4em; margin: 0 }
  #stateBudgetForm button { font-size: 0.9em; padding: 0 0.4em; }
  #stateBudgetForm button::before { margin-right: 0.2em; }
  #stateBudgetForm .muted { color: #666 }
  #stateBudgetForm tr.total td { font-weight: bold; border-top: 1px solid #ccc }
  #stateBudgetForm tr.minor td { color: #666; }
  #stateBudgetForm input[type="range"] { appearance: none; width: 100%; height: 0.7em; margin: 0; padding: 0; border: 0; border-radius: 2px; vertical-align: middle }
  #stateBudgetForm input[type="range"]::-webkit-slider-thumb { appearance: none; width: 0.6em; height: 1.2em; border-radius: 2px; background: var(--light-solid); border: 1px solid var(--dark-solid); cursor: pointer }
  #stateBudgetForm input[type="range"]::-moz-range-thumb { width: 0.5em; height: 1.1em; border-radius: 2px; background: var(--light-solid); border: 1px solid var(--dark-solid); cursor: pointer }
  #stateBudgetForm input[type="range"]::-moz-range-track { background: transparent }
  #stateBudgetForm select { width: 100%; margin: 0 }
  #stateBudgetForm .scroll { max-height: 13em; overflow-y: auto }
  #stateBudgetForm .pick { width: 100%; white-space: nowrap; overflow: hidden; padding: 0 0.2em }
  #stateBudgetForm .pick svg { vertical-align: middle; margin: -0.2em 0 }
  #stateBudgetForm tr.columns th { border: 0; padding: 0.3em 0 0; font-weight: normal; color: #666 }
  #stateBudgetForm #stateTariffRules td { padding: 0.1em 0.2em 0.1em 0 }
  #stateBudgetForm #stateTariffRules input.rate { width: 3.2em }
`,A=`stateBudgetEditor`,j=0,M,N;function P(){g.close(`limitationPicker`);let e=pack.states[j],n=l.getBudget(j);N={budget:{...e.economy.budget},rules:J(e.economy.tariffs),adjustments:[...e.economy.adjustments],collected:n.salesTax+n.tariffs+n.pollTax+n.marketFees},t(`stateBudgetForm`).innerHTML=R(e),y(t(`stateAdjustments`),N.adjustments,S.adjustments(),e=>{N.adjustments=e,z()}),z(),U()}function F(){let i=pack.states[j],a=e=>t(e).valueAsNumber,o=T(a(`stateSalesTax`)/100,0,1),s=Math.max(0,a(`statePollTax`)),c=Math.max(0,a(`stateMarketFee`));r.setTaxes(j,Number.isFinite(o)?o:i.economy.salesTax,Number.isFinite(s)?s:i.economy.pollTax),Number.isFinite(c)&&r.setMarketFee(j,c);let{corruption:l,...u}=N.budget;r.setCorruption(j,l),r.setBudget(j,u),r.setTariffs(j,N.rules),r.setAdjustments(j,N.adjustments),e(`statesOverview`)&&n.StatesOverview.refresh(),M?.(),P(),h.openEconomyRegeneration([`production`])}function I(){g.destroy(`limitationPicker`),g.destroy(A),j=0,M=void 0,N=null}var L=(e,t=``,n=``)=>`<td class="amount ${t}" data-tip="${n}">${a(e)}</td>`;function R(e){let{salesTax:t,tariffs:n,pollTax:r,pollTaxOwed:a,marketFees:o,markets:c}=l.getBudget(e.i),{budget:p}=e.economy,m=(e,t,n=1,r=100)=>`<td><input id="${e}" type="number" min="0" max="${r}" step="${n}" value="${t}"/>%</td>`,h=(e,t,n,r)=>`<tr class="${e===`corruption`?`minor`:``}"><td data-tip="${n}">${t}</td>
      <td><input class="share" data-key="${e}" type="range" min="0" max="100" step="1" value="${r}"/></td>
      <td><input class="share" data-key="${e}" type="number" min="0" max="100" step="1" value="${r}"/>%</td>
      <td class="amount negative" data-amount="${e}"></td></tr>`,g=(e,t,n)=>`<tr><td colspan="3" data-tip="${n}">${e}</td><td class="amount" data-tip="${n}">${t}</td></tr>`,_=e=>`${w(e*100)}%`,v=w(f.ofState(e,e.economy.collected)),y=w(f.getStateTendency(e));return`<table><colgroup><col style="width: 8.5em"/><col/><col style="width: 5.2em"/><col style="width: 6.5em"/></colgroup>
      <tbody>
        <tr><th colspan="4" data-tip="${E(`State taxes. Changes apply on regeneration`)}">${E(`Revenue`)}</th></tr>
        <tr><td>${E(`Sales Tax`)}</td><td></td>${m(`stateSalesTax`,w(e.economy.salesTax*100,2),.5)}${L(t,`positive`)}</tr>
        <tr><td>${E(`Poll Tax`)}</td><td></td><td><input id="statePollTax" type="number" min="0" max="10" step="0.01" value="${e.economy.pollTax}"/></td>${L(r,`positive`,a?S.collected(r,a):``)}</tr>
        <tr><td data-tip="${E(`Paid a day by each market centered in the state, from its margin`)}">${E(`Market License`)}</td><td class="muted">${E(`Markets: {{markets}}`,{markets:c})}</td><td><input id="stateMarketFee" type="number" min="0" step="1" value="${e.economy.marketFee||0}"/></td>${L(o,`positive`)}</tr>
        <tr><td>${E(`Import Tariffs`)}</td><td></td><td></td>${L(n,`positive`)}</tr>
        <tr><td colspan="4" id="stateAdjustments"></td></tr>
        <tr class="total"><td colspan="3">${E(`Collected`)}</td><td id="stateCollected" class="amount"></td></tr>
      </tbody>
      <tbody id="stateBudget">
        <tr><th colspan="3" data-tip="${S.budget()}">${E(`Expenses`)}</th><th class="actions"><button id="stateBudgetReset" type="button" class="icon-arrows-cw" data-tip="${E(`Reset the budget to the state's defaults`)}">${E(`Reset`)}</button></th></tr>
        ${i.map(e=>h(e,s[e],S.expenseTip(e),p[e])).join(``)}
        <tr class="total"><td data-tip="${S.stateTreasury()}">${E(`Day Balance`)}</td><td></td><td id="stateBudgetBalance"></td><td id="stateDayBalance"></td></tr>
        ${h(`corruption`,E(`Corruption`),S.corruption(),p.corruption)}
      </tbody>
      <tbody>
        <tr><th colspan="4" data-tip="${E(`What the state's expenses achieved in the last run`)}">${E(`Effects`)}</th></tr>
        ${g(E(`Army upkeep`),_(u.getUpkeep(e.i)),S.upkeep())}
        ${g(E(`Corruption curbed`),`${y}% → ${v}%`,S.expenseTip(`administration`))}
        ${g(E(`Infrastructure served`),_(d.getProvision(e,`infrastructure`)),S.expenseTip(`infrastructure`))}
        ${g(E(`Court and clergy served`),_(d.getProvision(e,`court`)),S.expenseTip(`court`))}
      </tbody>
    </table>
    <table>${B}
      <tbody>
        <tr><th colspan="2" data-tip="${E(`Specific rules override general ones`)}">${E(`Tariffs and Embargoes`)}</th><th class="actions" colspan="3"><button id="stateTariffReset" type="button" class="icon-arrows-cw" data-tip="${E(`Reset tariffs based on current diplomatic relations`)}">${E(`Reset`)}</button> <button id="stateTariffAdd" type="button" class="icon-plus" data-tip="${E(`Add tariff or embargo rule`)}">${E(`Add`)}</button></th></tr>
        <tr class="columns"><th>${E(`States`)}</th><th>${E(`Goods`)}</th><th>${E(`Policy`)}</th><th>${E(`Rate`)}</th><th></th></tr>
      </tbody>
    </table>
    <div class="scroll"><table>${B}<tbody id="stateTariffRules"></tbody></table></div>`}function z(){let e=pack.states[j],{economy:n}=e,r=d.atLastRun(e),s=r.economy.budget.corruption,c=s?f.ofState(r,n.collected)/s:1;for(let e of t(`stateBudget`).querySelectorAll(`input.share`)){let t=e.dataset.key;e.value=String(N.budget[t]),e.type===`range`&&(e.style.background=b(N.budget[t],t===`corruption`?100:N.budget.corruption*c))}let l=100-o(i.map(e=>N.budget[e])),u=t(`stateBudgetBalance`);u.innerHTML=`<span class="${v(l)}">${l}%</span>`;let p=w(N.collected+o(N.adjustments,e=>e.value),2),{spent:m,pocketed:h,treasury:g}=d.estimate(e,N.budget,p),_={...m,corruption:h};for(let e of t(`stateBudget`).querySelectorAll(`[data-amount]`))e.innerHTML=a(-_[e.dataset.amount]);t(`stateCollected`).innerHTML=a(p);let y=t(`stateDayBalance`);y.className=`amount ${v(g)}`,y.innerHTML=a(g),u.dataset.tip=y.dataset.tip=l<0&&g<0?E(`Expenses exceed what the state collects, so it runs into debt`):S.stateTreasury()}var B=`<colgroup><col/><col/><col style="width: 6em"/><col style="width: 4.6em"/><col style="width: 1.2em"/></colgroup>`,V=4;function H(e,t){let n=t=>(e===`states`?pack.states[t]?.name:c.get(t)?.name)||String(t),r=t=>{if(e===`states`)return m(t);let n=c.get(t);return n?`<svg width="1.2em" height="1.2em">${p(n)}</svg>`:``},i=!Array.isArray(t),a=i?E(`All`):t.map(n).join(`, `)||E(`None`),o=i?E(`All`):t.slice(0,V).map(r).join(``)+(t.length>V?` +${t.length-V}`:``);return`<button type="button" class="pick ${e}" data-tip="${O(D(a),E(`Click to select`))}">${o||E(`None`)}</button>`}function U(){t(`stateTariffRules`).innerHTML=N.rules.map((e,t)=>{let n=e.rate===`embargo`,r=w((e.rate===`embargo`?.1:e.rate)*100,2);return`<tr data-index="${t}">
          <td>${H(`states`,e.states)}</td>
          <td>${H(`goods`,e.goods)}</td>
          <td><select class="policy"><option value="tariff" ${n?``:`selected`}>${E(`Tariff`)}</option><option value="embargo" ${n?`selected`:``}>${E(`Embargo`)}</option></select></td>
          <td>${n?``:`<input class="rate" type="number" min="0" max="1000" step="1" value="${r}" data-tip="${E(`Import tariff rate`)}"/>%`}</td>
          <td><span class="icon-trash-empty pointer remove" data-tip="${E(`Remove rule`)}"></span></td></tr>`}).join(``)||`<tr><td colspan="5" class="muted"><i>${E(`None`)}</i></td></tr>`}var W=e=>e.closest(`#stateTariffRules tr[data-index]`);function G(e){let t=e.target;t.matches(`#stateBudget input.share`)&&(N.budget[t.dataset.key]=T(Math.round(t.valueAsNumber||0),0,100),z())}function K(e){let t=W(e.target),n=t&&N.rules[+t.dataset.index];if(!n)return;let r=t.querySelector(`input.rate`)?.valueAsNumber;n.rate=t.querySelector(`select.policy`).value===`embargo`?`embargo`:T(Number.isFinite(r)?w(r/100,4):.1,0,10),U()}function q(e){let t=e.target,n=pack.states[j];if(t.closest(`#stateBudgetReset`))N.budget={...r.defineExpenses(n),corruption:r.defineCorruption(n)},z();else if(t.closest(`#stateTariffAdd`))N.rules.push({states:`all`,goods:`all`,rate:.1}),U();else if(t.closest(`#stateTariffReset`))g.close(`limitationPicker`),N.rules=J(r.defineTariffs(n)),U();else{let e=W(t),n=e&&N.rules[+e.dataset.index];if(!n)return;t.classList.contains(`remove`)?(g.close(`limitationPicker`),N.rules.splice(+e.dataset.index,1),U()):t.classList.contains(`states`)?X(n):t.classList.contains(`goods`)&&function(e){_({title:E(`Select Goods`),heading:E(`Goods`),items:options.map.goods,allowed:Array.isArray(e.goods)?e.goods:[],badge:e=>`<svg width="1.4em" height="1.4em" style="vertical-align: middle">${p(e)}</svg>`,onApply:t=>{e.goods=t.length?t:`all`,U()}})}(n)}}var J=e=>(e??[]).map(e=>({...e,states:Y(e.states),goods:Y(e.goods)})),Y=e=>Array.isArray(e)?[...e]:`all`;function X(e){_({title:E(`Select States`),heading:E(`States`),items:pack.states.filter(e=>e.i!==j),allowed:Array.isArray(e.states)?e.states:[],badge:e=>`<span style="color:${D(e.color??``)}">⬤</span>${m(e.i)}`,onApply:t=>{e.states=t.length?t:`all`,U()}})}var Z={open:function(e,n){let r=pack.states[e];e&&r&&!r.removed&&(j=e,M=n,g.destroy(A),t(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${A}" class="dialog"><style>${k}</style><div id="stateBudgetForm"></div></div>`),function(){let e=t(`stateBudgetForm`);e.addEventListener(`input`,G),e.addEventListener(`change`,K),e.addEventListener(`click`,q)}(),P(),g.open(A,{title:E(`Budget: {{- state}}`,{state:r.name}),width:`32em`,position:{my:`center`,at:`center`,of:`svg`},footer:x(`stateTaxesWiki`),buttons:[{label:E(`Apply`),tip:E(`Set the changes`),onClick:F},{label:E(`Close`),onClick:()=>g.close(A)}],onClose:I}),C(`stateTaxesWiki`))}};export{Z as StateBudgetEditor};