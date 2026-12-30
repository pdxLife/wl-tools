import{B as e,i as t}from"./node-utils-C6c-U09T.js";import{An as n,Ci as r,Ct as i,Hi as a,Ni as o,Pi as s,St as c,Yt as l,Zt as u,kt as d}from"./options-model-g1quuUeT.js";import{C as f,h as p}from"./color-utils-CgffuQww.js";import{n as m,r as h,t as g}from"./axis-D0rCqbQh.js";import{t as _}from"./lore-DKl2672s.js";import{t as v}from"./band-BVD46371.js";import{t as ee}from"./monotone-4D6p_VSX.js";import{t as y}from"./dialog-BGHaf-ct.js";import{t as b}from"./hover-tooltip-BRtLMJe3.js";import{O as x,i as S}from"./index-GMZ7MzOX.js";var C=`temperatureGraph`,w={top:12,right:56,bottom:26,left:52},T=260,E={day:`#d7301f`,mean:`orange`,night:`#2b3f9e`,rain:`#a3c1ea`};function D(O){let k=pack.burgs[O],A=pack.cells.g[k.cell],{temperature:j,precipitation:M}=i.getMonths(A),N=i.getDailyRanges(A),P=j.map((e,t)=>e+N[t]/2),F=j.map((e,t)=>e-N[t]/2),I={temp:grid.cells.temp[A],prec:grid.cells.prec[A]},L=u(I.temp),R=j.map((e,t)=>n.monthName(t+1,void 0,!0)),z=c.getClass(k.cell),{name:B,color:V}=a[z],H=Math.min(560,window.innerWidth-160);y.destroy(C),t(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${C}" class="dialog">
      <style>
        #${C} svg { display: block; }
        #${C} .grid { pointer-events: none; }
        #${C} .grid line { stroke: #999; stroke-opacity: 0.35; shape-rendering: crispEdges; }
        #${C} .grid path { stroke-width: 0; }
        #${C} .info, #${C} .keys {
          display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.2em 1.4em;
          width: 0; min-width: 100%; box-sizing: border-box; padding: 0 ${w.right}px 0 ${w.left}px;
        }
        #${C} .info { justify-content: space-between; margin: 0.3em 0; }
        #${C} .keys { justify-content: center; margin: 0.4em 0 0.2em; }
        #${C} .keys, #${C} .muted { font-size: 0.9em; color: #666; }
        #${C} i { display: inline-block; margin-right: 0.3em; vertical-align: middle; }
        #${C} i.box { width: 0.8em; height: 0.8em; }
        #${C} i.line { width: 1.4em; height: 3px; border-radius: 2px; }
      </style>
      <div class="info">
        <span><i class="box" style="background: ${V}"></i><b>${B}</b> <span class="muted">${z}</span></span>
        <span class="muted">${S(`Average yearly temperature is like in {{place}}`,{place:L})}</span>
      </div>
      <div class="info">
        <span>${S(`Annual mean temperature`)}: <b>${d(I.temp)}</b></span>
        <span>${S(`Annual mean precipitation`)}: <b>${l(I.prec)}</b></span>
      </div>
      <svg width="${H+w.left+w.right}" height="${T+w.top+w.bottom}"></svg>
      <div class="keys">
        <span><i class="line" style="background: ${E.day}"></i>${S(`Day temperature`)}</span>
        <span><i class="line" style="background: ${E.mean}"></i>${S(`Mean temperature`)}</span>
        <span><i class="line" style="background: ${E.night}"></i>${S(`Night temperature`)}</span>
        <span><i class="box" style="background: ${E.rain}"></i>${S(`Precipitation`)}</span>
      </div>
    </div>`);let U=v().domain(R.map((e,t)=>t)).range([0,H]).padding(.25),W=Math.min(0,Math.floor(o(F)/5)*5),G=Math.max(W+10,Math.ceil(s(P)/5)*5),K=f(W,G+1,5),q=p().domain([W,G]).range([T,0]),J=p().domain([0,Math.max(50,s(M)*1.1)]).range([T,0]).nice(5),Y=e=>U(e)+U.bandwidth()/2,X=e(`#${C} svg`).append(`g`).attr(`transform`,`translate(${w.left}, ${w.top})`);X.append(`g`).attr(`fill`,E.rain).selectAll(`rect`).data(M).join(`rect`).attr(`x`,(e,t)=>U(t)).attr(`y`,e=>J(e)).attr(`width`,U.bandwidth()).attr(`height`,e=>T-J(e)).each(function(t,r){e(this).on(`mousemove`,()=>{b.show(`${S(`Precipitation`)}, ${n.monthName(r+1)}: ${x(t)} mm`,this)})}),X.append(`g`).attr(`class`,`grid`).call(m(q).tickValues(K).tickSize(-H).tickFormat(()=>``)),W<0&&X.append(`line`).attr(`x2`,H).attr(`y1`,q(0)).attr(`y2`,q(0)).attr(`stroke`,`gray`);let Z=r().curve(ee).x((e,t)=>Y(t)).y(e=>q(e)),Q=(t,r,i)=>{X.append(`path`).attr(`d`,Z(t)).attr(`fill`,`none`).attr(`stroke`,r).attr(`stroke-width`,2.5),X.append(`g`).attr(`fill`,r).selectAll(`circle`).data(t).join(`circle`).attr(`cx`,(e,t)=>Y(t)).attr(`cy`,e=>q(e)).attr(`r`,3.5).each(function(t,r){e(this).on(`mousemove`,()=>{let e={month:n.monthName(r+1),temp:d(t)};b.show(i(e),this)})})};Q(F,E.night,e=>S(`Average night temperature in {{month}}: {{temp}}`,e)),Q(j,E.mean,e=>S(`Average mean temperature in {{month}}: {{temp}}`,e)),Q(P,E.day,e=>S(`Average day temperature in {{month}}: {{temp}}`,e));let $=x((_.getDay()+.5)/365*H,1);X.append(`line`).attr(`x1`,$).attr(`x2`,$).attr(`y2`,T).attr(`stroke`,`#444`).attr(`stroke-dasharray`,`3 3`),X.append(`g`).attr(`transform`,`translate(0, ${T})`).call(g(U).tickFormat(e=>R[e]).tickSizeOuter(0)),X.append(`g`).call(m(q).tickValues(K).tickFormat(e=>d(+e))),X.append(`g`).attr(`transform`,`translate(${H}, 0)`).call(h(J).ticks(5).tickFormat(e=>`${e} mm`)),y.open(C,{title:S(`Climate of {{- burg}}`,{burg:k.name}),resizable:!1,position:{my:`center`,at:`center`,of:`svg`},onRefresh:()=>{pack.burgs[O]&&!pack.burgs[O].removed&&D(O)}})}var O={open:D};export{O as TemperatureGraph};