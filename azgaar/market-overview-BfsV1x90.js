import{B as e,a as t,i as n}from"./node-utils-C6c-U09T.js";import{t as r}from"./controllers-DcUC90yF.js";import{Ar as i,Yn as a,g as o,jt as s,ut as c}from"./options-model-g1quuUeT.js";import{o as l}from"./prosperity-BKfe9dMh.js";import{Q as u,pt as d,t as f}from"./layers-BfH8EJ-D.js";import{t as p}from"./csv-bLe8LWIh.js";import{a as m,i as h,o as g,r as _,t as v}from"./dialog-BGHaf-ct.js";import{b as y,f as b,o as x,s as S}from"./app-qdxBEmce.js";import{h as C,u as w}from"./economy-view-C500Zfqm.js";import{t as T}from"./map-pointer-Cf6zH0Xs.js";import{t as E}from"./status-line-2RqaakxJ.js";import{t as D}from"./toasts-BWfgyVDa.js";import{O,i as k,p as A,r as j}from"./index-GMZ7MzOX.js";var M=0,N=`marketOverview`,P={my:`right top`,at:`right-10 top+10`,of:`svg`},F=[{key:`icon`,width:`1.8em`,permanent:!0},{key:`good`,label:k(`Good`),width:`8em`,permanent:!0,sortBy:e=>e.good,sortType:`alpha`},{key:`stock`,label:k(`Stock`),width:`6em`,sortBy:e=>e.stock,defaultSort:`desc`},{key:`price`,label:k(`Price`),width:`6em`,sortBy:e=>e.price},{key:`actions`,width:`1.4em`,permanent:!0}],I=h({dialogId:N,getData:function(){let e=a.get(M);if(!e)return D(j(k(`Invalid market`),k(`The selected market does not exist`)),`error`),[];let t=pack.burgs[e.centerBurgId];if(!t||t.removed)return D(j(k(`Invalid market`),k(`The selected market has no center burg`)),`error`),[];let n=Object.entries(e.goods).flatMap(([e,t])=>{let n=c.get(+e);return n?[{goodId:+e,good:n.name,stock:t.stock,price:t.price}]:[]});return S(N,n,F)},onUpdate:function(e){let t=a.get(M);if(!t)return;let r=e.rows.map(e=>{let t=c.get(e.goodId);return`<div class="states marketGood"
      data-good="${A(t.name)}"
      data-stock="${O(e.stock,2)}"
      data-price="${O(e.price,2)}">
      <svg data-col="icon" data-tip="${k(`Good icon`)}" width="1.6em" height="1.6em" class="goodIcon">
        ${u(t)}
      </svg>
      <div data-col="good" data-tip="${k(`Name`)}" class="goodName">${A(t.name)}</div>
      <div data-col="stock" data-tip="${k(`Good stock`)}" class="marketGoodStock">${O(e.stock,2)}</div>
      <div data-col="price" data-tip="${H(e.price,t.value)}" class="marketGoodPrice pointer" data-good-id="${t.i}">${s(e.price)}</div>
    </div>`});n(`marketOverviewGoodsBody`).innerHTML=r.join(``)||k(`No goods available`);let i=pack.burgs[t.centerBurgId],o=pack.states[i?.state||0],l=`stateCOA${o.i}`;o&&d.trigger(l,o.coa),n(`marketOverviewInfo`).innerHTML=`<svg class="coaIcon" viewBox="0 0 200 200"><use href="#${l}"></use></svg><b>${k(`Owner`)}:</b> ${A(o.fullName||o.name)}`;let f=pack.burgs.filter(e=>e.i&&!e.removed&&pack.cells.market[e.cell]===t.i),p=e.all.reduce((e,t)=>e+t.stock,0);n(`marketOverviewSummary`).innerHTML=`
    <div style="margin-left:5px">${k(`Cells`)}: ${pack.cells.market.reduce((e,n)=>e+ +(n===t.i),0)}</div>
    <div style="margin-left:12px">${k(`Burgs`)}: ${f.length}</div>
    <div data-col="stock" style="margin-left:12px">${k(`Stock`)}: ${O(p,2)}</div>
    <div data-tip="${k(`It buys this much below its prices and sells this much above; a dear market license raises it`)}" style="margin-left:12px">${k(`Market margin`)}: ${O(a.getMarginRate(t)*100,1)}%</div>`,g(n(`marketOverviewSummary`),e,I.goto),v.update(N,{width:`fit-content`,position:P})}});function L(){v.destroy(N);let e=`<div id="${N}" class="dialog stable editorDialog">
        <div id="marketOverviewNameLine" style="display: flex; align-items: center; margin-bottom: 0.4em">
        <div class="label">${k(`Name`)}:</div>
        <input
          id="marketOverviewName"
          data-tip="${k(`Market name. Clear to reset`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 11em; margin-left: 0.3em;"
        />
        <span
          id="marketOverviewNameReset"
          data-tip="${k(`Reset to the default name (center burg name)`)}"
          class="icon-ccw pointer"
          style="margin-left: 0.3em"
        ></span>
      </div>
      <div id="marketOverviewInfo" style="margin-bottom: 0.3em"></div>
      ${m({dialogId:N,columns:F})}
      <div id="marketOverviewGoodsBody" class="table" style="max-height:40em"></div>
      <div id="marketOverviewSummary" class="totalLine"></div>
      <div id="marketOverviewBottom">
        <button id="marketOverviewRefresh" data-tip="${k(`Refresh`)}" class="icon-cw"></button>
        <button id="marketOverviewOpenDeals" data-tip="${k(`View market deals`)}" class="icon-list-bullet"></button>
        ${y(`marketOverviewLegend`,k(`Edit free text notes (legend)`))}
        <button
          id="marketOverviewRelocate"
          data-tip="${k(`Relocate the market: click a burg`)}"
          class="icon-map-pin"
        ></button>
        <button id="marketOverviewExport" data-tip="${k(`Save data as a CSV file`)}" class="icon-download"></button>
        ${C(`marketOverviewWiki`)}
      </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),x(N,I.reset),_({dialogId:N,columns:F,onUpdate:()=>v.update(N,{width:`fit-content`,position:P})}),n(`marketOverviewRefresh`).addEventListener(`click`,I.refresh),w(`marketOverviewWiki`),n(`marketOverviewExport`).addEventListener(`click`,G),n(`marketOverviewOpenDeals`).addEventListener(`click`,()=>r.MarketDealsOverview.open(M)),n(`marketOverviewRelocate`).addEventListener(`click`,U),n(`marketOverviewLegend`).addEventListener(`click`,z),n(`marketOverviewGoodsBody`).addEventListener(`click`,e=>{let t=e.target.closest(`.marketGoodPrice`)?.dataset.goodId;t&&r.ComparePrices.open(+t,`#${N}`)}),n(`marketOverviewName`).addEventListener(`input`,B),n(`marketOverviewNameReset`).addEventListener(`click`,V)}function R(e){let t=n(`marketOverviewName`);t.value=e.name||``,t.placeholder=pack.burgs[e.centerBurgId]?.name||`Market ${e.i}`}function z(){r.NotesEditor.open({type:`market`,id:M})}function B(){let e=a.get(M);e&&(a.rename(e.i,this.value),v.update(`marketOverview`,{title:k(`Market Stock: {{- market}}`,{market:a.getName(e)})}))}function V(){let e=a.get(M);e&&(a.rename(e.i,``),n(`marketOverviewName`).value=``,v.update(`marketOverview`,{title:k(`Market Stock: {{- market}}`,{market:a.getName(e)})}))}var H=(e,t)=>j(`${k(`Market price`)}: ${s(e)}`,`${k(`Base good price`)}: ${s(t)}`,k(`Click to compare prices across markets`));function U(){let t=n(`marketOverviewRelocate`);t.classList.toggle(`pressed`),t.classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,W),E.pin(`marketRelocate`,k(`Click on a burg on the map to relocate the market center`))):(E.unpin(`marketRelocate`),b())}function W(e){let t=a.get(M);if(!t)return;let[n,r]=T(e),o=i.findCell(n,r);if(o===void 0)return;let s=pack.cells.burg[o],c=pack.burgs[s];!s||!c||c.removed?D(k(`No valid burg in this cell. Click on a cell with a burg`),`error`):s===t.centerBurgId?D(k(`This burg is already a market center`),`error`):pack.markets.some(e=>e.centerBurgId===s)?D(k(`This burg is already a center of another market`),`error`):a.relocateMarket(M,s)&&(U(),f.draw(`markets`),R(t),v.update(`marketOverview`,{title:k(`Market Stock: {{- market}}`,{market:a.getName(t)})}),I.refresh())}function G(){let e=a.get(M);if(!e)return;let t=Object.entries(e.goods).flatMap(([t,n])=>{let r=c.get(Number(t));if(!r)return[];let i=O(l.customerBuyPrice(e,n.price),2),a=O(l.customerSellPrice(e,n.price),2);return[[r.name,O(n.stock,2),i,a]]});p.download(`Market`,[`Good`,`Stock`,`Buy Price`,`Sell Price`],t)}function K(){n(`marketOverviewRelocate`).classList.contains(`pressed`)&&U(),v.destroy(N),M=0}var q={open:function(e){if(o.retry(`goods`),options.app.mode)return;let n=a.get(e);n?(M=e,v.closeAll(`#${N}, .stable`),t(`marketOverviewRelocate`)?.classList.contains(`pressed`)&&U(),L(),I.reset(),R(n),v.open(N,{title:k(`Market Stock: {{- market}}`,{market:a.getName(n)}),width:`auto`,onClose:K,position:P,onRefresh:I.refresh})):D(j(k(`Invalid market`),k(`The selected market does not exist`)),`error`)}};export{q as MarketOverview};