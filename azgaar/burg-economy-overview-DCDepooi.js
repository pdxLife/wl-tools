import{Yn as e,ar as t,dt as n,ft as r,g as i,jt as a,qn as o,ut as s,v as c}from"./options-model-g1quuUeT.js";import{i as l,n as u,r as d,t as f}from"./production-generator-6SHDQgU8.js";import{r as p}from"./prosperity-BKfe9dMh.js";import{Q as m}from"./layers-BfH8EJ-D.js";import{t as h}from"./csv-bLe8LWIh.js";import{t as g}from"./development-view-BqTjg-2n.js";import{t as _}from"./dialog-BGHaf-ct.js";import{B as v,C as y,D as b,H as x,L as ee,M as te,N as ne,O as S,P as re,R as C,U as ie,V as ae,f as oe,g as se,h as ce,i as w,p as T,t as E,u as le,v as ue,y as de}from"./economy-view-C500Zfqm.js";import{t as et}from"./camera-8e9lhl30.js";import{t as D}from"./toasts-BWfgyVDa.js";import{O,i as k,p as A,r as j}from"./index-GMZ7MzOX.js";import{i as M}from"./node-utils-C6c-U09T.js";var N=0,P=`burgEconomyOverview`,F=`burgEconomyDialog`,I={my:`right top`,at:`right-10 top+10`,of:`svg`},L=e=>s.get(e.goodId)?.name??``,R=t=>{let n=e.get(t.marketId);return n?e.getName(n):``};function z(){_.destroy(P);let e=`<div id="${P}" class="dialog stable ${F}">
      ${T(F)}
      <style>
        #${P} > div { width: auto }
        #${P}Stats { margin-bottom: 0.85em; line-height: 1.6em }
        #${P}Stats > div > span { margin-right: 0.6em }
        #${P}Stats .oneLine { white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
        #${P}Treasury { width: 7em; margin-left: 0.2em }
        #${P}Body { max-height: 35vh }
        #${P} .columns { margin-bottom: 0.6em }
        #${P} .columns h4 { margin-top: 0.3em }
        #${P} .row { line-height: 1.6 }
        #${P} .row.plain .right { font-variant-numeric: tabular-nums }
        #${P} .row.need { grid-template-columns: minmax(0, 8.5em) minmax(1em, 1fr) minmax(7.5em, max-content) 3em; white-space: nowrap }
        #${P} .adjustments .head { grid-template-columns: 1fr 6em; line-height: 1.6 }
        #${P} .adjustments .head > span:last-child { text-align: right; font-variant-numeric: tabular-nums }
        #${P} .productionGood { display: inline-flex; align-items: center; gap: 0.2em; vertical-align: middle }
        #${P} table { width: 100%; table-layout: fixed; border-collapse: collapse; line-height: 1 }
        #${P} thead th { position: sticky; top: 0; background: #eee }
        #${P} tbody tr { border-bottom: 1px solid #f0f0f0 }
        #${P} th, #${P} td { padding: 0.4em 0.5em; vertical-align: top; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
        #${P} .right { text-align: right }
        #${P} tr[data-expandable] { cursor: pointer }
        #${P} .historyDetails td { padding: 0.3em 0.5em 0.8em; line-height: 1.4; white-space: normal }
        #${P} .historyDetails ul { margin: 0.2em 0 0 1.1em; padding: 0 }
        #${P} .typeBadge { margin-left: 4px; border-radius: 3px; padding: 0 0.4em; font-size: 0.8em; font-weight: bold; line-height: 1.35 }
        ${Object.entries(E).map(([e,[t,n]])=>`#${P} .typeBadge.${e} { background: ${t}; color: ${n} }`).join(`
`)}
        #${P} .sources { border-collapse: collapse; margin: 0.3em 0; width: auto; table-layout: auto }
        #${P} .sources td, #${P} .sources th { padding: 0.1em 0.5em; border: 0 }
        #${P} .sources .chosen { font-weight: bold; background: #eef6ee }
      </style>
      <div id="${P}Stats"></div>
      <div id="${P}Body" class="table"></div>
      <div id="${P}Totals" class="totalLine"></div>
      <div id="${P}Bottom">
        <button id="${P}Refresh" data-tip="${k(`Refresh`)}" class="icon-cw"></button>
        <button id="${P}Export" data-tip="${k(`Save data as a CSV file`)}" class="icon-download"></button>
        ${ce(`${P}Wiki`)}
      </div>
  </div>`;M(`dialogs`).insertAdjacentHTML(`beforeend`,e),M(`${P}Refresh`).addEventListener(`click`,q),le(`${P}Wiki`),M(`${P}Export`).addEventListener(`click`,nn),M(`${P}Body`).addEventListener(`click`,B)}function B(t){let n=t.target,r=n.closest(`[data-zoom-market]`);if(r){let t=pack.burgs[e.get(Number(r.dataset.zoomMarket))?.centerBurgId??0];t?.i&&et.zoomTo(t.x,t.y,8,2e3);return}let i=n.closest(`tr[data-expandable]`),a=i?.nextElementSibling;i&&a&&(a.hidden=!a.hidden,i.querySelector(`.icon-right-open, .icon-down-open`).className=a.hidden?`icon-right-open`:`icon-down-open`)}function V(){let e=pack.burgs[N];return e?.production?l.get(e.i)?.map(nt)??tt(e):[]}function tt(e){let t=e.production??[],n=pack.deals.filter(([t])=>t===e.i),r=t=>t===pack.cells.good[e.cell],i=([,,,,e,t])=>e*t,a=(e,t)=>i(t)-i(e),c=e=>n.filter(([,,,t])=>t===e).toSorted(a).map(([,t,n,,r,i,a,o,s])=>W(n,t,e,{units:r,price:i,tax:a,tariff:o,carriage:s})),l=new Set([...n.filter(([,,,e])=>e===o.input).map(([,,e])=>e),...t.map(([e])=>e)]),u=e=>{let t=s.get(e)?.recipes??[],n=t.filter(e=>Object.keys(e).every(e=>l.has(+e)));return(n.length?n:t).map(e=>Object.keys(e).map(e=>A(s.get(+e)?.name??``)).join(` ${k(`and`)} `)).join(` / `)};return[...t.filter(([e])=>r(e)).map(([e,t])=>H(e,t)),...c(o.input),...t.filter(([e])=>!r(e)).toSorted((e,t)=>t[1]-e[1]).map(([e,t])=>({...U(e,t),goodTip:k(`Manufacturing from {{- inputs}}`,{inputs:u(e)})})),...c(o.sale),...c(o.kept),...c(o.demand)]}function nt(e){if(u(e))return it(e);if(d(e)){let t=W(e.goodId,e.market,e.kind,e);return e.sources?{...t,details:ot(e.market,e.sources)}:t}let t=`${k(`Workers`)}: ${e.workers}. `;if(!e.recipe.length)return{...H(e.goodId,e.units),details:`${t}${G(e.candidates)}`};let n=e.recipe.map(e=>`${O(e.units,2)} ${K(e.goodId)}`).join(` ${k(`and`)} `),r=e.modifier??1,i=r===1?``:`. ${k(`Production multiplier`)}: x${O(r,2)}`,a=e.specialization?`. ${k(`Division of labor bonus`)}: x${e.specialization}`:``;return{...U(e.goodId,e.units),details:`${t}${k(`Manufacturing from {{- inputs}}`,{inputs:n})}${i}${a}${G(e.candidates)}`}}var H=(e,t)=>({type:`LOCAL`,goodId:e,units:t,tax:0,tariff:0,carriage:0,details:``}),U=(e,t)=>({type:`MFG`,goodId:e,units:t,tax:0,tariff:0,carriage:0,details:``});function W(e,t,n,r){if(n===o.kept)return rt(e,r.units,r.units*r.price);let i=n===o.sale,{units:a}=r,{goodsPrice:s,carriage:c,tax:l,tariff:u,value:d,formula:f}=ee(r,i);return{type:i?`SELL`:`BUY`,goodId:e,units:a,kind:n,price:s,marketId:t,tax:l,tariff:u,carriage:c,income:i?d:-d,formula:f,details:``}}var rt=(e,t,n=0)=>({type:`KEEP`,goodId:e,units:t,kind:o.kept,tax:0,tariff:0,carriage:0,...n&&{income:-n},details:``});function G(e){if(!e.length)return``;let t=e=>`<b class="positive">${k(`score {{score}}`,{score:O(e,2)})}</b>`,n=e.toSorted((e,t)=>t.score-e.score).map(e=>{let n=s.get(e.goodId)?.name??``,r=e.ingredients.map(t=>`${O(t.amount*e.units,2)} ${K(t.goodId)}`).join(`, `),i=e.isPreparation?` (${k(`prep for {{- good}}`,{good:K(e.goalGoodId??-1)})})`:``,o=O(e.workersNeeded||1,2),c=e.isPreparation?`${k(`goal sell`)} ${a((e.gainPerWorker||0)*o)} ÷ ${k(`workers`)} ${o} × ${k(`units`)} ${O(e.units,2)}`:`${k(`sell`)} ${a(e.sellPrice)} - ${k(`cost`)} ${a(e.ingredientCost)}`,l=r?` ${k(`Ingredients`)}: ${r}`:` ${k(`Gathered from the deposit`)}`;return`<li><b>${A(n)}</b>${i}: ${c} = ${t(e.score)}.${l}</li>`}),r=k(`highest score among feasible options ({{options}})`,{options:e.length});return`<div><b>${k(`Decision basis`)}:</b> ${r}:</div><ul>${n.join(``)}</ul>`}function K(e){let t=s.get(e);return t?`<svg width="14" height="14" style="margin: -6px 2px -4px 0">${m(t)}</svg>`:``}function q(){let e=pack.burgs[N];if(!e||e.removed)return;dt(e);let t=x(),n=V(),r=n.some(e=>e.details),i=n.map(e=>st(e,r));ct(n),M(`${P}Body`).innerHTML=i.length?`<table>
        <colgroup>
          ${r?`<col style="width: 2%" />`:``}
          <col style="width: ${r?22:24}%" />
          <col style="width: 13%" />
          <col style="width: 13%" />
          <col style="width: 10%" />
          <col style="width: 9%" />
          <col style="width: 9%" />
          <col style="width: 8%" />
          <col style="width: 12%" />
        </colgroup>
        <thead>
          <tr>
            ${r?`<th></th>`:``}
            <th>${k(`Good`)}</th>
            <th>${k(`Market`)}</th>
            <th class="right" data-tip="${t.net}">${k(`Net`)}</th>
            <th class="right" data-tip="${t.carriage}">${k(`Carriage`)}</th>
            <th class="right" data-tip="${t.tax}">${k(`Tax`)}</th>
            <th class="right" data-tip="${t.tariff}">${k(`Tariff`)}</th>
            <th class="right" data-tip="${t.units}">${k(`Units`)}</th>
            <th class="right" data-tip="${t.income}">${k(`Revenue`)}</th>
          </tr>
        </thead>
        <tbody>${i.join(``)}</tbody>
      </table>`:`<i>${k(`No production actions recorded`)}</i>`}var it=({category:e,shortage:i,options:a})=>{let o=r[e];return{type:`NEED`,goodId:-1,units:i,tax:0,tariff:0,carriage:0,label:`${n[o]} ${t[o]}`,details:at(a)}},J=t=>{let n=e.get(t);return n?e.getName(n):`—`};function at(e){if(!e.length)return`<i>${k(`No good that covers it is for sale anywhere`)}</i>`;let t=pack.cells.market[pack.burgs[N]?.cell],n=e.slice(0,10).map(({goodId:e,coverage:n,costPerCoverage:r,market:i,kept:o})=>{let c=o?k(`kept from its own sales`):i===t?k(`from its own market`):k(`from {{- market}}`,{market:J(i)}),l=n===1?``:` (${k(`{{coverage}} per unit`,{coverage:O(n,2)})})`;return`<li>${K(e)}${A(s.get(e)?.name??``)}: ${a(r)} ${k(`per covered need`)}${l}, ${c}</li>`}),r=e.length>10?`<li>${k(`and {{count}} more`,{count:e.length-10})}</li>`:``;return`<div>${k(`Goods that could cover the need`)}:</div><ul>${n.join(``)}${r}</ul>`}function ot(e,t){let n=pack.cells.market[pack.burgs[N]?.cell],r=k(e===n?`Bought at its own market`:`Bought from the cheapest other market`),i=t.filter(e=>!e.excluded),o=i.slice(0,6),s=i.find(t=>t.market===e);s&&!o.includes(s)&&o.push(s);let c=e=>{let t=A(J(e));return e===n?`${t} (${k(`own`)})`:t},l=o.map(t=>`<tr${t.market===e?` class="chosen"`:``}>
      <td>${c(t.market)}</td>
      <td class="right">${t.stock}</td>
      <td class="right">${a(t.price)}</td>
      <td class="right">${a(t.tax)}</td>
      <td class="right">${C(t.tariff,t.isImport)}</td>
      <td class="right">${a(t.carriage)}</td>
      <td class="right">${a(t.buyPrice)}</td>
    </tr>`),u=e=>t.filter(t=>t.excluded===e).length,[d,f,p]=[u(`stock`),u(`route`),u(`embargo`)],m=[d&&k(`{{count}} have none`,{count:d}),f&&k(`{{count}} have no route to the burg`,{count:f}),p&&k(`{{count}} are under embargo`,{count:p})].filter(Boolean);return`<div>${r}.</div>
    <table class="sources">
      <thead><tr><th>${k(`Market`)}</th><th class="right">${k(`Stock`)}</th><th class="right">${k(`Price`)}</th><th class="right">${k(`Tax`)}</th><th class="right">${k(`Tariff`)}</th><th class="right">${k(`Carriage`)}</th><th class="right">${k(`At the door`)}</th></tr></thead>
      <tbody>${l.join(``)}</tbody>
    </table>
    ${m.length?`<div>${k(`Other markets`)}: ${m.join(`, `)}</div>`:``}`}var Y={LOCAL:()=>k(`Local`).toUpperCase(),BUY:()=>k(`BUY`),MFG:()=>k(`MFG`),SELL:()=>k(`sell`).toUpperCase(),KEEP:()=>k(`Keep`).toUpperCase(),NEED:()=>k(`Need`).toUpperCase()};function st(e,i){if(e.label)return function(e,t){let n=k(`A need the burg covered. Expand for options`),r=`<span class="typeBadge ${e.type.toLowerCase()}">${Y[e.type]()}</span>`;return`<tr${e.details?` data-expandable`:``}>
      ${t?`<td>${e.details?`<span class="icon-right-open"></span>`:``}</td>`:``}
      <td data-tip="${n}">${e.label}${r}</td>
      <td></td><td></td><td></td><td></td><td></td>
      <td class="right">${O(e.units,2)}</td>
      <td></td>
    </tr>${e.details?`<tr class="historyDetails" hidden><td></td><td colspan="8">${e.details}</td></tr>`:``}`}(e,i);let c=s.get(e.goodId);if(!c)return``;let l=[k(`Sale to local market`),k(`Purchase for production`),k(`Purchase for demand`),k(`Produced locally and kept to cover the burg's demand`)],u=e.kind===void 0?e.type===`MFG`?k(`Manufacturing step`):k(`Gathered from the burg's deposit by its workers`):l[e.kind],d=e.kind===o.demand||e.kind===o.kept?function(e,i){return r.flatMap(r=>{let a=e.demandCoverage?.[r]||0;return a?`${n[r]} ${t[r]} ${O(i*a,2)}`:[]}).join(`, `)}(c,e.units):``,f=d?j(u,k(`Covers demand: {{- demand}}`,{demand:d})):u,p=`<span class="typeBadge ${e.type.toLowerCase()}">${Y[e.type]()}</span>`,m=e.type===`SELL`,h=e.price!==void 0,g=e.income===void 0?``:a(e.income),_=h?X(e):void 0,y=_&&ae({...ut(e),good:c,..._}),x=(e,t)=>`<td class="right"${t?` data-tip="${t}"`:``}>${e}</td>`;return`<tr${e.details?` data-expandable`:``}>
      ${i?`<td>${e.details?`<span class="icon-right-open"></span>`:``}</td>`:``}
      <td data-tip="${e.goodTip??f}">${K(e.goodId)}${A(c.name)}${p}</td>
      <td>${lt(e)}</td>
      ${x(h?b(e.price,m):``,y?.net)}
      ${x(h?b(e.carriage,!1)||a(0):``,y?.carriage)}
      ${x(b(e.tax,!1),y?.tax)}
      ${x(_?C(e.tariff,_.isImport):``,y?.tariff)}
      ${x(String(O(e.units,2)),y?.units)}
      <td class="right ${v(e.income??0)}" data-tip="${y?.income??``}">${g}</td>
    </tr>${e.details?`<tr class="historyDetails" hidden><td></td><td colspan="8">${e.details}</td></tr>`:``}`}function ct(e){let t=t=>e.reduce((e,n)=>e+t(n),0),n=-t(e=>e.type===`BUY`?e.income??0:0),r=t(e=>e.type===`SELL`||e.type===`KEEP`?e.income??0:0),i=r-n,o=(e,t,n)=>`<div style="margin-left: 12px" data-tip="${t}">${e}: ${n}</div>`;M(`${P}Totals`).innerHTML=[o(k(`Purchases`),k(`Paid for goods bought, carriage and taxes included`),b(n,!1)||a(0)),o(k(`Sales`),k(`Got for goods sold, carriage and sales tax taken off`),b(r,!0)||a(0)),o(k(`Carriage`),k(`Carriage paid in all`),a(O(t(e=>e.carriage*e.units),2))),o(k(`Tax`),k(`Sales tax paid in all`),a(O(t(e=>e.tax*e.units),2))),o(k(`Tariff`),k(`Import tariffs paid in all`),a(O(t(e=>e.tariff*e.units),2))),o(k(`Revenue`),x().income,`<span class="${v(i)}">${a(O(i,2))}</span>`)].join(``)}function lt(t){let{marketId:n}=t,r=e.get(n);if(!r)return``;let i=e.getName(r),{decimas:a,isImport:o}=X(t),s=oe(a);return`<span class="pointer" data-zoom-market="${n}" data-tip="${o?j(k(`Import from {{market}}`,{market:i}),s,k(`Click to zoom`)):j(s,k(`Click to zoom`))}">${A(i)}</span>`}var X=({goodId:e,marketId:t=0,kind:n=o.sale,carriage:r,tariff:i})=>y(N,t,e,n,r,i),ut=({units:e,price:t,carriage:n,tax:r,tariff:i,formula:a})=>({units:e,net:t??0,carriage:n,tax:r,tariff:i,formula:a??``});function dt(t){let n=t.population||0,r=f.getTurnOrder(pack.burgs.filter(e=>e.i&&!e.removed)),i=e.ofBurg(t),o=p.getConsumption(t.i),{covered:s,targets:u}=ue(t),d=p.getBurg(t.i),m=Math.max(0,t.product||0),h=n>0?m/n:0,{scale:_,urbanization:v}=options.map.units.population,y=O(n*_*v.rate),b=pack.cells.development[t.cell];M(`${P}Stats`).innerHTML=`
    <div>
      <span><b>${k(`Population`)}:</b> ${y}</span>
      <span data-tip="${g(b)}"><b>${k(`Development`)}:</b> ${b}</span>
      ${l.get(t.i)?`<span><b>${k(`Order`)}:</b> ${k(`{{rank}} of {{total}}`,{rank:r.indexOf(t)+1,total:r.length})}</span>`:``}
      <span><b>${k(`Market`)}:</b> ${i?A(e.getName(i)):``}</span>
      <span data-tip="${w.product()}"><b>${k(`Product`)}:</b> <span class="positive">${a(m)}</span></span>
      <span data-tip="${w.wealth()}"><b>${k(`Wealth`)}:</b> <span class="positive">${a(h)}</span></span>
    </div>
    <div data-tip="${k(`Production: goods the burg made today, units a day`)}"><b>${k(`Production`)}:</b> ${$(t.production??[])||k(`None`)}</div>
    <div data-tip="${k(`Consumption: goods the people bought or kept`)}"><b>${k(`Consumption`)}:</b> ${$(o.flatMap((e,t)=>e?[[t,e]]:[]))||k(`None`)}</div>
    ${d?`<div class="oneLine" data-tip="${te(d.prosperity)}"><b>${k(`Prosperity`)}:</b> ${ne(d.prosperity)}, ${re(d)}</div>`:``}
    <div class="columns">
      <div>${en(t)}</div>
      ${tn(s,u)}
    </div>`,S(M(`${P}Adjustments`),t.adjustments??[],j(w.burgAdjustments(),k(`They take effect when production is regenerated`)),e=>c.setAdjustments(t.i,e),Z)}var Z=e=>{let t=O(e,2);return t>0?`+${t}`:t<0?`−${-t}`:`0`};function en(t){let n=e.ofBurg(t),r=n?.centerBurgId===t.i,{ingredients:i,sales:a,consumption:o,pollTax:s,license:c,margin:l}=se(t,de()),u=t.treasury||0,d=(e,t,n,r=n!==0)=>r?`<div class="row plain" data-tip="${t}"><span class="name">${e}</span><span class="right ${n?v(n):``}">${Z(n)}</span></div>`:``,f=r?j(w.treasury(),k(`As its market's center, it also takes the market margin`)):w.treasury();return`<h4><span>${k(`Revenue and expenses`)}</span><span>🟡</span></h4>
    ${d(k(`Ingredients`),k(`Paid for goods bought to make others`),i)}
    ${d(k(`Sales`),k(`Got for goods sold, carriage and sales tax taken off`),a,!0)}
    ${d(k(`Consumption`),k(`Paid for goods the people bought`),o)}
    ${d(k(`Poll Tax`),k(`Poll tax: {{rate}} a head`,{rate:pack.states[t.state||0]?.economy.pollTax||0}),s)}
    ${d(k(`Market License`),k(`The license its state charges a market's center a day`),c)}
    ${r?d(k(`Market Margin`),k(`Market margin: {{rate}}% of every trade at its market`,{rate:O(e.getMarginRate(n)*100,1)}),l,!0):``}
    <div id="${P}Adjustments"></div>
    <div class="total">${d(k(`Day Balance`),f,u,!0)}</div>`}function tn(e,i){let a=r.map((r,a)=>{let o=O(i[a]||0,2),s=O(Math.min(e[a]||0,o),2),c=O(Math.max(0,(e[a]||0)-o),2),l=o?s/o:1,u=`${t[r]}: ${k(`{{covered}} of {{target}} needed`,{covered:s,target:o})}${c?`, ${k(`{{wants}} more as wants`,{wants:c})}`:``}`,d=l>=1?`#6a9a3a`:`#d98a32`,f=`<div class="bar"><div style="width: ${l*100}%; background: ${d}"></div></div>`;return`<div class="row need" data-tip="${u}">
        <span class="name">${n[r]} ${t[r]}</span>
        ${f}
        <span class="right ${l<1?`negative`:``}">${s} / ${o}</span>
        <span class="right positive">${c?`+${c}`:``}</span>
      </div>`});return`<div>
      <h4 class="row need" data-tip="${k(`Demand: needs covered, plus wants`)}">
        <span>${k(`Demands`)}</span><span></span>
        <span class="right muted">${k(`covered / needed`)}</span>
        <span class="right muted" data-tip="${k(`Bought beyond the need: wants raise prosperity`)}">${k(`wants`)}</span>
      </h4>
      ${a.join(``)}
    </div>`}var Q=8;function $(e){let t=e.flatMap(([e,t])=>{let n=s.get(e);return n?[{good:n,amount:O(t,2)}]:[]}).sort((e,t)=>t.amount*t.good.value-e.amount*e.good.value),n=({good:e,amount:t})=>k(`{{good}}: {{amount}} {{unit}} per day`,{good:e.name,amount:t,unit:ie(t,e.unit)}),r=t.slice(0,Q).map(e=>`<span class="productionGood" data-tip="${n(e)}"><svg width="1.6em" height="1.6em">${m(e.good)}</svg>${e.amount}</span>`).join(` `),i=t.slice(Q);return i.length?`${r} +${k(`{{count}} more`,{count:i.length})}`:r}function nn(){let e=e=>O(e,2)?O(e,2):``,t=V().map(t=>[L(t),t.type,R(t),t.price===void 0?``:O(t.price,2),e(t.carriage),e(t.tax),e(t.tariff),O(t.units,2),t.income===void 0?``:O(t.income,2)]),n=pack.burgs[N]?.name??N;h.download(`Production_${n}`,[`Good`,`Type`,`Market`,`Net Unit Price`,`Carriage`,`Tax`,`Tariff`,`Units`,`Revenue`],t)}var rn={open:function(t){if(i.retry(`goods`),options.app.mode)return;let n=pack.burgs[t];!n||n.removed?D(k(`Invalid burg. The selected burg does not exist or was removed.`),`error`):e.ofBurg(n)?n.production?(N=t,z(),q(),_.open(P,{title:k(`Burg Economy: {{- burg}}`,{burg:n.name}),width:`min(56em, calc(100vw - 20px))`,maxHeight:window.innerHeight-20,resizable:!0,onClose:()=>{N=0,_.destroy(P)},position:I})):D(k(`No production data for this burg.`),`error`):D(j(k(`No market`),k(`This burg is not connected to any market`)),`error`)}};export{rn as BurgEconomyOverview};