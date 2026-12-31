import{B as e,V as t,a as n,i as r}from"./node-utils-C6c-U09T.js";import{Fr as i,Hi as a,Ht as o,Mi as s,Ni as c,Nt as l,Pi as u,Pt as d,St as f,Ui as p,Yn as m,Yt as h,jt as g,ki as _,kt as v,ut as y,zi as b}from"./options-model-g1quuUeT.js";import{h as x}from"./color-utils-CgffuQww.js";import{i as S,n as C}from"./axis-D0rCqbQh.js";import{u as w}from"./prosperity-BKfe9dMh.js";import{t as T}from"./production-generator-6SHDQgU8.js";import{t as E}from"./band-BVD46371.js";import{t as D}from"./map-history-CUo0IvVS.js";import{t as O}from"./csv-bLe8LWIh.js";import{n as k}from"./file-name-B95gRTjS.js";import{t as A}from"./dialog-BGHaf-ct.js";import{t as j}from"./toasts-BWfgyVDa.js";import{r as M}from"./local-db-By_UYKT0.js";import{O as N,i as P,k as F}from"./index-GMZ7MzOX.js";var I={states:{label:P(`State`),getId:e=>pack.cells.state[e],getName:Q(`states`),getColors:$(`states`),landOnly:!0},cultures:{label:P(`Culture`),getId:e=>pack.cells.culture[e],getName:Q(`cultures`),getColors:$(`cultures`),landOnly:!0},religions:{label:P(`Religion`),getId:e=>pack.cells.religion[e],getName:Q(`religions`),getColors:$(`religions`),landOnly:!0},provinces:{label:P(`Province`),getId:e=>pack.cells.province[e],getName:Q(`provinces`),getColors:$(`provinces`),landOnly:!0},biomes:{label:P(`Biome`),getId:e=>pack.cells.biome[e],getName:function(e){return options.map.biomes[+e]?.name||J},getColors:function(){return Object.fromEntries(options.map.biomes.map(({name:e,color:t})=>[e,t]))},landOnly:!1},koppen:{label:P(`Köppen`),getId:e=>p.indexOf(f.getClass(e))+1,getName:function(e){return f.getLabel(p[e-1])},getColors:function(){return Object.fromEntries(p.map(e=>[f.getLabel(e),a[e].color]))},landOnly:!0},markets:{label:P(`Market`),getId:e=>pack.cells.market[e],getName:se,getColors:function(){return Object.fromEntries((pack.markets||[]).map(e=>[se(e.i),e.color||q]))},landOnly:!1},goods:{label:P(`Good`),requires:`good`,getId:(e,t)=>t.good,getName:function(e){return y.get(+e)?.name||J},getColors:function(){return Object.fromEntries(options.map.goods.map(e=>[e.name||J,e.color||q]))},landOnly:!1}},L={total_population:{label:P(`Total population`),quantize:e=>le(e)+ue(e),aggregate:e=>N(_(e)),formatTicks:e=>F(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},urban_population:{label:P(`Urban population`),quantize:le,aggregate:e=>N(_(e)),formatTicks:e=>F(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},rural_population:{label:P(`Rural population`),quantize:ue,aggregate:e=>N(_(e)),formatTicks:e=>F(e),stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},area:{label:P(`Land area`),quantize:e=>l(pack.cells.area[e]),aggregate:e=>N(_(e)),formatTicks:e=>`${F(e)} ${d()}`,stringify:e=>`${e.toLocaleString()} ${d()}`,stackable:!0,landOnly:!0},cells:{label:P(`Cells`),hint:P(`Number of land cells`),quantize:()=>1,aggregate:e=>_(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},burgs_number:{label:P(`Burgs`),hint:P(`Number of burgs`),quantize:e=>+!!pack.cells.burg[e],aggregate:e=>_(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},average_elevation:{label:P(`Average elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>s(e),formatTicks:e=>o(e),stringify:e=>o(e),stackable:!1,landOnly:!1},max_elevation:{label:P(`Maximum mean elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>u(e),formatTicks:e=>o(e),stringify:e=>o(e),stackable:!1,landOnly:!1},min_elevation:{label:P(`Minimum mean elevation`),quantize:e=>pack.cells.h[e],aggregate:e=>c(e),formatTicks:e=>o(e),stringify:e=>o(e),stackable:!1,landOnly:!1},average_temperature:{label:P(`Annual mean temperature`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>s(e),formatTicks:e=>v(e),stringify:e=>v(e),stackable:!1,landOnly:!1},max_temperature:{label:P(`Annual max temperature`),hint:P(`Highest mean temperature of the year`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>u(e),formatTicks:e=>v(e),stringify:e=>v(e),stackable:!1,landOnly:!1},min_temperature:{label:P(`Annual min temperature`),hint:P(`Lowest mean temperature of the year`),quantize:e=>grid.cells.temp[pack.cells.g[e]],aggregate:e=>c(e),formatTicks:e=>v(e),stringify:e=>v(e),stackable:!1,landOnly:!1},average_precipitation:{label:P(`Annual mean precipitation`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>N(s(e)),formatTicks:e=>h(N(e)),stringify:e=>h(N(e)),stackable:!1,landOnly:!0},max_precipitation:{label:P(`Annual max precipitation`),hint:P(`Highest mean precipitation of the year`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>N(u(e)),formatTicks:e=>h(N(e)),stringify:e=>h(N(e)),stackable:!1,landOnly:!0},min_precipitation:{label:P(`Annual min precipitation`),hint:P(`Lowest mean precipitation of the year`),quantize:e=>grid.cells.prec[pack.cells.g[e]],aggregate:e=>N(c(e)),formatTicks:e=>h(N(e)),stringify:e=>h(N(e)),stackable:!1,landOnly:!0},coastal_cells:{label:P(`Number of coastal cells`),quantize:e=>+(pack.cells.t[e]===1),aggregate:e=>_(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},river_cells:{label:P(`Number of river cells`),quantize:e=>+!!pack.cells.r[e],aggregate:e=>_(e),formatTicks:e=>e,stringify:e=>e.toLocaleString(),stackable:!0,landOnly:!0},production_value:{label:P(`Production value`),hint:P(`Worth of produced goods`),provides:[`good`],prepare:()=>({rural:w.getRural()}),getContributions:(e,{rural:t})=>{let n=ce(e,t),r=[];for(let[e,t]of Object.entries(n)){let n=y.get(+e);n&&r.push({good:+e,value:t*n.value})}return r},aggregate:e=>N(_(e)),formatTicks:e=>F(e),stringify:e=>g(e),stackable:!0,landOnly:!0},production_units:{label:P(`Production volume`),hint:P(`Units of goods produced`),provides:[`good`],prepare:()=>({rural:w.getRural()}),getContributions:(e,{rural:t})=>{let n=ce(e,t),r=[];for(let[e,t]of Object.entries(n))r.push({good:+e,value:t});return r},aggregate:e=>N(_(e)),formatTicks:e=>F(e),stringify:e=>`${e.toLocaleString()} units`,stackable:!0,landOnly:!0},burgs_profit:{label:P(`Burgs profit`),hint:P(`Burgs profit from trade and manufacturing`),quantize:e=>{let t=pack.cells.burg[e];return t&&pack.burgs[t].product||0},aggregate:e=>N(_(e)),formatTicks:e=>F(e),stringify:e=>g(e),stackable:!0,landOnly:!0}},ee={stackedBar:{normalize:!1},normalizedStackedBar:{normalize:!0,formatX:e=>`${N(e*100)}%`}},R=[],z;function B(){A.destroy(`chartsOverview`);let e=Object.entries(I).map(([e,{label:t}])=>[e,t]),t=Object.entries(L).map(([e,{label:t}])=>[e,t]),i=([e,t])=>`<option value="${e}">${t}</option>`,a=e=>e.map(i).join(``),o=`<div id="chartsOverview" class="dialog stable">
    <form id="chartsOverview__form">
      <div>
        <button data-tip="${P(`Add`)}" type="submit">${P(`Plot`)}</button>

        <select data-tip="${P(`Select entity (y axis)`)}" id="chartsOverview__entitiesSelect">
          ${a(e)}
        </select>

        <label for="chartsOverview__plotBySelect" data-tip="${P(`Select metric to plot (x axis)`)}">
          <span>${P(`by`)}</span>
          <select id="chartsOverview__plotBySelect">
            ${a(t)}
          </select>
          <i id="chartsOverview__plotByInfo" class="icon-info-circled" style="display: none"></i>
        </label>

        <label for="chartsOverview__groupBySelect" data-tip="${P(`Select entity to group by. If you don't need grouping, set it the same as the entity`)}">
          <span>${P(`grouped by`)}</span>
          <select id="chartsOverview__groupBySelect">
            ${a(e)}
          </select>
        </label>

        <label data-tip="${P(`Sorting type`)}" for="chartsOverview__sortingSelect">
          <span>${P(`sorted`)}</span>
          <select id="chartsOverview__sortingSelect">
            <option value="value">${P(`by value`)}</option>
            <option value="name">${P(`by name`)}</option>
            <option value="natural">${P(`naturally`)}</option>
          </select>
        </label>
      </div>

      <div>
        <label data-tip="${P(`Select chart type`)}" for="chartsOverview__chartType">
          <span>${P(`Type`)}</span>
          <select id="chartsOverview__chartType">
            <option value="stackedBar" selected>${P(`Stacked Bar`)}</option>
            <option value="normalizedStackedBar">${P(`Normalized Bar`)}</option>
          </select>
        </label>

        <label data-tip="${P(`Select group sorting (x axis)`)}" for="chartsOverview__groupSortingSelect">
          <span>${P(`Group sorting`)}</span>
          <select id="chartsOverview__groupSortingSelect">
            <option value="value">${P(`by value`)}</option>
            <option value="name">${P(`by name`)}</option>
            <option value="natural">${P(`naturally`)}</option>
          </select>
        </label>

        <label data-tip="${P(`Exclude zero element from the results (id 0, e.g. the neutral state)`)}" for="chartsOverview__excludeNeutral">
          <input id="chartsOverview__excludeNeutral" type="checkbox" class="native" />
          <span>${P(`Exclude neutral`)}</span>
        </label>

        <label data-tip="${P(`Show the charts in 1, 2, 3 or 4 columns`)}" for="chartsOverview__viewColumns" style="margin-left: auto">
          <span>${P(`Columns`)}</span>
          <select id="chartsOverview__viewColumns">
            <option value="1" selected>1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </label>
      </div>
    </form>

    <section id="chartsOverview__charts"></section>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,o),r(`chartsOverview__entitiesSelect`).value=`states`,r(`chartsOverview__plotBySelect`).value=`total_population`,r(`chartsOverview__groupBySelect`).value=`cultures`,r(`chartsOverview__form`).addEventListener(`submit`,U),r(`chartsOverview__viewColumns`).addEventListener(`change`,G),r(`chartsOverview__plotBySelect`).addEventListener(`change`,()=>{V(),H()}),r(`chartsOverview__entitiesSelect`).addEventListener(`change`,H),r(`chartsOverview__groupBySelect`).addEventListener(`change`,H),n(`chartsOverviewStyle`)?.remove();let s=document.createElement(`style`);s.id=`chartsOverviewStyle`,s.textContent=`
    #chartsOverview {
      max-width: 90vw !important;
      max-height: 90vh !important;
      overflow: hidden;
      display: grid;
      grid-template-rows: auto 1fr;
    }

    #chartsOverview__form {
      display: grid;
      gap: 0.5em;
      font-size: 1.1em;
      margin: 0.3em 0 0.6em;
    }

    #chartsOverview__form > div {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.3em 0.8em;
    }

    #chartsOverview__form label {
      display: inline-flex;
      align-items: center;
      gap: 0.4em;
    }

    #chartsOverview__charts {
      overflow: auto;
      scroll-behavior: smooth;
      display: grid;
    }

    #chartsOverview__charts figure {
      margin: 0;
      padding: 0.6em 0 1em;
      border-top: 1px solid rgba(128, 128, 128, 0.4);
    }

    #chartsOverview__charts figcaption {
      font-size: 1.2em;
      margin: 0 1% 0.4em 4%;
      display: grid;
      align-items: center;
      grid-template-columns: 1fr auto;
    }

    #chartsOverview__plotByInfo {
      cursor: help;
      opacity: 0.6;
    }
  `,document.head.appendChild(s)}function V(){let e=r(`chartsOverview__plotBySelect`).value,t=r(`chartsOverview__plotByInfo`),{hint:n}=L[e];n?(t.dataset.tip=n,t.style.display=``):t.style.display=`none`}function H(){let e=r(`chartsOverview__entitiesSelect`).value,t=r(`chartsOverview__plotBySelect`).value,n=r(`chartsOverview__groupBySelect`).value===e||!L[t].stackable;r(`chartsOverview__groupSortingSelect`).disabled=n}function U(e){e&&e.preventDefault();let t=r(`chartsOverview__entitiesSelect`).value,n=r(`chartsOverview__plotBySelect`).value,i=r(`chartsOverview__groupBySelect`).value,a=r(`chartsOverview__sortingSelect`).value,o=r(`chartsOverview__groupSortingSelect`).value,s=r(`chartsOverview__chartType`).value,c=r(`chartsOverview__excludeNeutral`).checked,{label:l,stackable:u,provides:d=[]}=L[n],f=[t,i].find(e=>{let t=I[e].requires;return t?!d.includes(t):!1});if(f){j(P(`{{plot}} cannot be broken down by {{group}}`,{plot:l,group:I[f].label.toLowerCase()}),`error`);return}!u&&i!==t&&(j(P(`Grouping is not supported for {{plot}}`,{plot:n}),`warn`),i=t);let p={id:Date.now(),entity:t,plotBy:n,groupBy:i,sorting:a,groupSorting:o,type:s,excludeNeutral:c};R.push(p),W(p),K()}function W({id:e,entity:t,plotBy:n,groupBy:a,sorting:o,groupSorting:s,type:c,excludeNeutral:l}){let{label:u,stringify:d,quantize:f,getContributions:p,prepare:m,aggregate:h,formatTicks:g,landOnly:_}=L[n],v=a===t,{label:y,getName:b,getId:x,landOnly:S}=I[t],{label:C,getName:w,getId:T,getColors:E}=I[a],D=m?m():void 0,O=p?e=>p(e,D):e=>[{value:f(e)}],k=v?P(`{{- metric}} by {{- entity}}`,{metric:u,entity:y}):P(`{{- metric}} by {{- entity}}, grouped by {{- group}}`,{metric:u,entity:y,group:C}),A=(e,t,n,r)=>{let i=`${y}: ${e}`,a=v?``:`${C}: ${t}`,o=`${u}: ${d(n)}`;return v||(o+=` (${N(r*100)}%)`),[i,a,o].filter(Boolean)},j={},M=new Set;for(let e of pack.cells.i)if(!((S||_)&&i(e,pack)))for(let t of O(e)){let n=x(e,t),r=T(e,t);if(l&&(n===0||r===0))continue;let{value:i}=t;j[n]?j[n][r]?j[n][r].push(i):j[n][r]=[i]:j[n]={[r]:[i]},M.add(r)}let F=Object.entries(j).flatMap(([e,t])=>{let n=b(e);return Object.entries(t).map(([e,t])=>{let r=w(e),i=h(t);return{name:n,group:r,value:i}})}),R=[...M].sort((e,t)=>e-t).map(w),{sortedData:z,entities:B,legendGroups:V,segments:H}=de(F,o,s,ee[c].normalize,R),U=E(),{formatX:W=g}=ee[c];ne(e,z,te({entities:B,legendGroups:V,segments:H},{colors:U,tooltip:A,formatX:W}),k),r(`chartsOverview__charts`).lastElementChild?.scrollIntoView()}function te({entities:n,legendGroups:r,segments:i},{colors:a,tooltip:o,formatX:s}){let c=Z(n),l=oe(r,Y-c-15),u={top:30,right:15,bottom:l*20+10,left:c},d=[u.left,Y-u.right],f=n.length*25+u.top+u.bottom,p=[f-u.bottom,u.top],m=i.flatMap(e=>[e.x0,e.x1]),h=m.length?b(m):[0,0],g=x(h,d),_=E(n,p).paddingInner(ie),v=S(g).ticks(Y/80,null),y=C(_).tickSizeOuter(0),w=e(t(`svg`).call(document.documentElement)).attr(`version`,`1.1`).attr(`xmlns`,`http://www.w3.org/2000/svg`).attr(`viewBox`,`0 0 ${Y} ${f}`).attr(`style`,`max-width: 100%; height: auto; height: intrinsic;`);w.append(`g`).attr(`transform`,`translate(0,${u.top})`).call(v).call(e=>e.select(`.domain`).remove()).call(e=>e.selectAll(`text`).text(e=>s(e))).call(e=>e.selectAll(`.tick line`).clone().attr(`y2`,f-u.top-u.bottom).attr(`stroke-opacity`,.1)),w.append(`g`).attr(`stroke`,`#666`).attr(`stroke-width`,.5).selectAll(`rect`).data(i).join(`rect`).attr(`fill`,e=>a[e.group]).attr(`x`,e=>Math.min(g(e.x0),g(e.x1))).attr(`y`,e=>_(e.name)).attr(`width`,e=>Math.abs(g(e.x0)-g(e.x1))).attr(`height`,_.bandwidth()).attr(`data-tip`,e=>o(e.name,e.group,e.value,e.share).join(`. `)),w.append(`g`).attr(`transform`,`translate(${g(0)},0)`).call(y);let T=Math.ceil(r.length/Math.max(1,l)),D=Y/(T+.5),O=(e,t)=>t%T*D,k=(e,t)=>O(e,t)+X,A=(e,t)=>Math.floor(t/T)*20,j=w.append(`g`).attr(`stroke`,`#666`).attr(`stroke-width`,.5).attr(`dominant-baseline`,`central`).attr(`transform`,`translate(${u.left},${f-u.bottom+15})`);return j.selectAll(`circle`).data(r).join(`rect`).attr(`x`,O).attr(`y`,A).attr(`width`,10).attr(`height`,10).attr(`transform`,`translate(-5, -5)`).attr(`fill`,e=>a[e]),j.selectAll(`text`).data(r).join(`text`).attr(`x`,k).attr(`y`,A).text(e=>e),w.node()}function ne(e,t,n,i){let a=r(`chartsOverview__charts`),o=document.createElement(`figure`),s=document.createElement(`figcaption`),c=a.childElementCount+1;s.innerHTML=`
    <div>
      <strong>${P(`Figure {{number}}`,{number:c})}</strong>. ${i}
    </div>
    <div>
      <button data-tip="${P(`Download the chart data as a CSV file`)}" class="icon-download"></button>
      <button data-tip="${P(`Download the chart as a PNG image`)}" class="icon-export"></button>
      <button data-tip="${P(`Download the chart in SVG format (vector, opens in a browser or Inkscape)`)}" class="icon-chart-bar"></button>
      <button data-tip="${P(`Remove`)}" class="icon-trash"></button>
    </div>
  `,o.appendChild(s),o.appendChild(n),a.appendChild(o),o.querySelector(`button.icon-download`)?.addEventListener(`click`,()=>{let e=t.map(({name:e,group:t,value:n})=>[e,t,n]);O.download(i,[`Name`,`Group`,`Value`],e)}),o.querySelector(`button.icon-export`)?.addEventListener(`click`,()=>{let{width:e,height:t}=n.viewBox.baseVal,r=n.cloneNode(!0);r.setAttribute(`width`,String(e)),r.setAttribute(`height`,String(t));let a=new XMLSerializer().serializeToString(r),o=URL.createObjectURL(new Blob([a],{type:`image/svg+xml;charset=utf-8`})),s=new Image;s.onload=()=>{let n=document.createElement(`canvas`);n.width=e*2,n.height=t*2;let r=n.getContext(`2d`);r&&(r.fillStyle=`#fff`,r.fillRect(0,0,n.width,n.height),r.drawImage(s,0,0,n.width,n.height),n.toBlob(e=>e&&M(e,`${k(i)}.png`,`image/png`))),URL.revokeObjectURL(o)},s.src=o}),o.querySelector(`button.icon-chart-bar`)?.addEventListener(`click`,()=>{let e=`${k(i)}.svg`,t=n.cloneNode(!0);for(let e of t.querySelectorAll(`[data-tip]`)){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`title`);t.textContent=e.getAttribute(`data-tip`),e.append(t)}M(t.outerHTML,e)}),o.querySelector(`button.icon-trash`)?.addEventListener(`click`,()=>{o.remove(),R=R.filter(t=>t.id!==e),K()})}function G(){let e=r(`chartsOverview__viewColumns`).value,t=r(`chartsOverview__charts`);t.style.gridTemplateColumns=`repeat(${e}, 1fr)`,K()}function K(){A.update(`chartsOverview`,{position:{my:`center`,at:`center`,of:`svg`}})}function re(){A.destroy(`chartsOverview`),n(`chartsOverviewStyle`)?.remove()}var q=`#ccc`,J=`no`,Y=800,ie=.2,ae=7,X=10;function Z(e){return(u(e.map(e=>e.length))||0)*ae}function oe(e,t){if(!e.length)return 0;let n=X+Z(e),r=Math.max(1,Math.floor(t/n));return Math.ceil(e.length/r)}function Q(e){return t=>pack[e][+t]?.name||J}function $(e){return()=>Object.fromEntries(pack[e].map(e=>[e.name||J,e.color||q]))}function se(e){let t=m.get(+e);return t?t.name||pack.burgs[t.centerBurgId]?.name||`Market ${t.i}`:J}function ce(e,t){let n={...t[e]},r=pack.cells.burg[e];if(r){let e=T.getBurgProduction(pack.burgs[r]);for(let[t,r]of Object.entries(e))n[+t]=(n[+t]||0)+r}return n}function le(e){let t=pack.cells.burg[e];return t?(pack.burgs[t].population||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate:0}function ue(e){return pack.cells.pop[e]*options.map.units.population.scale}function de(e,t,n,r,i){let a=new Map,o=new Map,s={},c={};if(i)for(let e of i)o.has(e)||o.set(e,o.size);for(let{name:t,group:n,value:r}of e)a.has(t)||a.set(t,a.size),o.has(n)||o.set(n,o.size),s[t]=(s[t]||0)+r,c[n]=(c[n]||0)+r;let l=(e,n)=>t===`name`?n.localeCompare(e):t===`value`?s[e]-s[n]||n.localeCompare(e):(a.get(e)??0)-(a.get(n)??0),u=(e,t)=>n===`name`?e.localeCompare(t):n===`value`?c[t]-c[e]||e.localeCompare(t):(o.get(e)??0)-(o.get(t)??0),d=(e,t)=>n===`value`&&(Math.abs(t.value)-Math.abs(e.value)||t.value-e.value)||u(e.group,t.group),f=[...e].sort((e,t)=>e.name===t.name?d(e,t):l(e.name,t.name)),p=[...a.keys()].sort(l),m=[...new Set(e.map(e=>e.group))].sort(u),h=new Map;for(let e of f){let t=h.get(e.name);t?t.push(e):h.set(e.name,[e])}let g=[];for(let e of p){let t=h.get(e);if(!t)continue;let n=_(t,e=>e.value),i=r?_(t,e=>Math.abs(e.value)):1,a=0,o=0;for(let e of t){if(e.value===0||r&&i===0)continue;let t=r?e.value/i:e.value,s=t>0?a:o+t,c=t>0?a+t:o;t>0?a=c:o=s;let l=n?e.value/n:0;g.push({...e,x0:s,x1:c,share:l})}}return{sortedData:f,entities:p,legendGroups:m,segments:g}}var et={open:function(){if(options.app.mode)return;B(),G(),V(),H(),A.closeAll(`#chartsOverview, .stable`);let e=D.at(-1)?.created;if(z!==e&&(R=[],z=e),!R.length)U();else for(let e of R)W(e);A.open(`chartsOverview`,{resizable:!0,title:P(`Data Charts`),width:`60vw`,height:`auto`,position:{my:`center`,at:`center`,of:`svg`},onClose:re})}};export{et as ChartsOverview};