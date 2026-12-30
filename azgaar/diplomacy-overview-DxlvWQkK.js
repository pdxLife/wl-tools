import{B as e,a as t,g as n,i as r}from"./node-utils-C6c-U09T.js";import{t as i}from"./controllers-DcUC90yF.js";import{Ar as a,I as o,ln as s,sn as c}from"./options-model-g1quuUeT.js";import{pt as l,t as u}from"./layers-BfH8EJ-D.js";import{n as d,t as f}from"./diplomacy-D6kVYhU8.js";import{t as p}from"./csv-bLe8LWIh.js";import{a as m,i as h,o as g,r as _,t as v}from"./dialog-BGHaf-ct.js";import{C as y,f as b,o as x,s as S}from"./app-qdxBEmce.js";import{t as C}from"./highlighting-DHSH80VR.js";import{t as w}from"./map-pointer-Cf6zH0Xs.js";import{t as T}from"./status-line-2RqaakxJ.js";import{t as E}from"./toasts-BWfgyVDa.js";import{i as D}from"./index-GMZ7MzOX.js";var O=`diplomacyOverview`,k={my:`right top`,at:`right-10 top+10`,of:`svg`},A=[{key:`name`,label:D(`State`),width:`15em`,permanent:!0,sortBy:e=>e.fullName||e.name,sortType:`alpha`},{key:`relations`,label:D(`Relations`),width:`7.5em`,permanent:!0,sortBy:e=>e.diplomacy?.[M]??``,sortType:`alpha`},{key:`actions`,width:`1.4em`,permanent:!0}],j=h({dialogId:O,getData:()=>S(O,pack.states.filter(e=>e.i&&!e.removed&&e.i!==M),A),onUpdate:function(e){let t=r(`diplomacyBodySection`),n=pack.states,i=M,a=n[i].name;l.trigger(`stateCOA${i}`,n[i].coa);let o=`<div class="states Self" data-id=${i} data-tip="${D(`List below shows relations to {{state}}`,{state:a})}">
    <div data-col="name"><svg class="coaIcon" viewBox="0 0 200 200"><use href="#stateCOA${i}"></use></svg><span>${n[i].fullName}</span></div>
    <div data-col="relations"></div>
  </div>`;for(let t of e.rows){let e=t.diplomacy?.[i]??`x`,n=s(e)?e:`Invalid`,r=c[n],u=r?.color??`#a9a9a9`,d=r?.label??D(`Invalid`),f=r?r.describe(t.name,a):D(`{{subject}} has an invalid relation to {{object}}`,{subject:t.name,object:a}),p=D(`{{- relation}}. Click to see relations to {{state}}`,{relation:f,state:t.name}),m=t.fullName.length<23?t.fullName:t.name;l.trigger(`stateCOA${t.i}`,t.coa),o+=`<div class="states" data-id=${t.i} data-name="${m}" data-relations="${n}" style="cursor: pointer">
      <div data-col="name" data-tip="${p}"><svg class="coaIcon" viewBox="0 0 200 200"><use href="#stateCOA${t.i}"></use></svg><span>${m}</span></div>
      <div data-col="relations" data-tip="${f}">
        <fill-box fill="${u}" size=".9em"></fill-box>
        ${d}
      </div>
    </div>`}t.innerHTML=o,t.querySelectorAll(`div.states`).forEach(e=>{e.addEventListener(`mouseenter`,R)}),t.querySelectorAll(`div.states`).forEach(e=>{e.addEventListener(`mouseleave`,z)}),r(`diplomacyFooterStates`).textContent=String(e.all.length+1),g(r(`diplomacyFooter`),e,j.goto),v.update(O,{width:`fit-content`,position:k})}}),M=0,N=()=>!!t(`diplomacyEditor`);function P(){v.destroy(O);let e=`<div id="${O}" class="dialog stable editorDialog">
      ${m({dialogId:O,columns:A})}
      <div id="diplomacyBodySection" class="table"></div>
      <div id="diplomacyFooter" class="totalLine"><div>${D(`States`)}: <span id="diplomacyFooterStates">0</span></div></div>
      <div id="diplomacyBottom" class="editorToolbar">
        <button id="diplomacyOverviewRefresh" data-tip="${D(`Refresh`)}" class="icon-cw"></button>
        <button
          id="diplomacyEditRelations"
          data-tip="${D(`Change relations: click or drag over states on the map`)}"
          class="icon-brush"
        ></button>
        <button id="diplomacyRegenerate" data-tip="${D(`Regenerate diplomatical relations`)}" class="icon-retweet"></button>
        <button id="diplomacyHistory" data-tip="${D(`Chronicle`)}" class="icon-hourglass-1"></button>
        <button id="diplomacyShowMatrix" data-tip="${D(`Show relations matrix`)}" class="icon-list-bullet"></button>
        <button
          id="diplomacyExport"
          data-tip="${D(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
      </div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),x(O,j.reset),C(O,({cellId:e})=>pack.cells.state[e]),_({dialogId:O,columns:A,onUpdate:()=>v.update(O,{width:`fit-content`,position:k})}),r(`diplomacyOverviewRefresh`).addEventListener(`click`,F),r(`diplomacyRegenerate`).addEventListener(`click`,H),r(`diplomacyShowMatrix`).addEventListener(`click`,U),r(`diplomacyHistory`).addEventListener(`click`,()=>void i.Chronicle.open()),r(`diplomacyEditRelations`).addEventListener(`click`,L),r(`diplomacyExport`).addEventListener(`click`,G),r(`diplomacyBodySection`).addEventListener(`click`,e=>{let t=e.target.closest(`.states`);t&&!t.classList.contains(`Self`)&&V(+t.dataset.id)})}function F(){j.reset(),u.show(`states`),d(M),t(`diplomacyMatrix`)&&U()}function I(){e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,B)}function L(){i.DiplomacyEditor.open(M,{onSelect:V,onClose:()=>{t(O)&&(I(),F())}})}function R(t){if(!u.isOn(`states`))return;let r=+t.target.dataset.id;if(options.app.mode||!r)return;let i=e(u.get(`states`).find()).select(`#state${r}`).attr(`d`),a=e(u.get(`controls`).find()).append(`path`).attr(`class`,`highlight`).attr(`d`,i).attr(`fill`,`none`).attr(`stroke`,`red`).attr(`stroke-width`,1).attr(`opacity`,1).attr(`filter`,`url(#blur1)`),o=a.node().getTotalLength(),s=(o+5e3)/2,c=n(`0,${o}`,`${o},${o}`);a.transition().duration(s).attrTween(`stroke-dasharray`,()=>e=>c(e))}function z(){e(u.get(`controls`).find()).selectAll(`.highlight`).each(function(){e(this).transition().duration(1e3).attr(`opacity`,0).remove()})}function B(e){let[t,n]=w(e),r=a.findCell(t,n),i=r===void 0?0:pack.cells.state[r];pack.states[i]&&!pack.states[i].removed&&V(i)}function V(e){e&&e!==M&&(M=e,F(),N()&&i.DiplomacyEditor.open(e))}function H(){v.confirm({title:D(`Regenerate relations`),message:`${D(`Are you sure you want to regenerate relations of all states?`)}<br>${D(`This action cannot be reverted`)}`,confirm:D(`Regenerate`),onConfirm:async()=>{N()&&await i.DiplomacyEditor.close(),o.generateDiplomacy(),F(),y()}})}function U(){v.destroy(`diplomacyMatrix`),r(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="diplomacyMatrix" class="dialog">
      <style>
        #diplomacyMatrixBody::-webkit-scrollbar { width: 6px; height: 6px; background-color: transparent }
        #diplomacyMatrixBody::-webkit-scrollbar-thumb { background-color: #aaa; border-radius: 6px }
        #diplomacyMatrixBody::-webkit-scrollbar-thumb:hover { background: #666 }
        #diplomacyMatrixBody > table { text-align: center; border-collapse: collapse; font-size: smaller }
        #diplomacyMatrixBody > table th,
        #diplomacyMatrixBody > table td { border: 1px solid var(--dark-solid); height: 2em; padding: 0.2em; position: relative }
        #diplomacyMatrixBody > table th { background-color: #302a2a; color: #ffffff }
        #diplomacyMatrixBody > table td:hover { outline: 2px solid var(--dark-solid); outline-offset: -1px; z-index: 1 }
        #diplomacyMatrixBody > table td.Ally { background-color: #73ec73; color: #000000 }
        #diplomacyMatrixBody > table td.Friendly { background-color: #d4f8aa }
        #diplomacyMatrixBody > table td.Neutral { background-color: #d8d9d3 }
        #diplomacyMatrixBody > table td.Suspicion { background-color: #eeafaa }
        #diplomacyMatrixBody > table td.Enemy { background-color: #ffa39c; color: #af0d23 }
        #diplomacyMatrixBody > table td.Unknown { background-color: #c1bfbf }
        #diplomacyMatrixBody > table td.Rival { background-color: #bd845c }
        #diplomacyMatrixBody > table td.Vassal { background-color: #87cefa }
        #diplomacyMatrixBody > table td.Suzerain { background-color: #8f8fe1 }
        #diplomacyMatrixBody > table td.x { background-color: #d4ca94 }
      </style>
      <div id="diplomacyMatrixBody" style="max-height: 80vh; max-width: 85vw; scrollbar-width: thin; overflow: auto"></div>
    </div>`);let e=pack.states.filter(e=>e.i&&!e.removed),t=r(`diplomacyMatrixBody`),n=`<table><thead><tr><th data-tip='&#8205;'></th>`;n+=`${e.map(e=>`<th data-tip="${D(`Relations to {{state}}`,{state:e.fullName})}">${e.name}</th>`).join(``)}</tr>`,n+=`<tbody>`,e.forEach(t=>{n+=`<tr data-id=${t.i}><th data-tip="${D(`Relations of {{state}}`,{state:t.fullName})}">${t.name}</th>${e.map(e=>{if(t.i===e.i)return`<td class="x">x</td>`;let n=t.diplomacy?.[e.i]??`x`;if(!s(n))return`<td data-tip="${D(`Invalid relation`)}" class="Unknown">${D(`Invalid`)}</td>`;let{describe:r,label:i}=c[n];return`<td data-tip="${r(t.fullName,e.fullName)}" class="${n}">${i}</td>`}).join(``)}</tr>`}),n+=`</tbody></table>`,t.innerHTML=n,v.open(`diplomacyMatrix`,{title:D(`Relations matrix`),position:{my:`center`,at:`center`,of:`svg`},onClose:W,buttons:[]})}function W(){v.destroy(`diplomacyMatrix`)}function G(){let e=pack.states.filter(e=>e.i&&!e.removed),t=e.map(e=>e.i),n=e.map(e=>[e.name,...e.diplomacy.filter((e,n)=>t.includes(n))]);p.download(`Relations`,[``,...e.map(e=>e.name)],n)}function K(){N()&&i.DiplomacyEditor.close(),b(),T.unpin(`diplomacy`);let t=r(`diplomacyBodySection`).querySelector(`div.Self`);t&&t.classList.remove(`Self`),e(u.get(`controls`).find()).selectAll(`.highlight`).remove(),f(),u.draw(`states`),v.destroy(O)}var q={open:function(e){options.app.mode||(e&&(M=e),pack.states.filter(e=>e.i&&!e.removed).length<2?E(D(`There should be at least 2 states to edit the diplomacy`),`error`):(M&&pack.states[M]&&!pack.states[M].removed||(M=pack.states.find(e=>e.i&&!e.removed).i),v.closeAll(`#${O}, .stable`),u.show(`states`,`borders`),u.hide(`provinces`,`cultures`,`biomes`,`religions`),P(),F(),I(),v.open(O,{title:D(`Diplomacy Overview`),width:`fit-content`,onClose:K,position:k,onRefresh:F})))},exportCsv:G};export{q as DiplomacyOverview};