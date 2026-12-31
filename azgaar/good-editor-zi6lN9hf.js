import{t as e}from"./controllers-DcUC90yF.js";import{Dr as t,Hi as n,It as r,Lt as i,Ui as a,ar as o,dt as s,ft as c,g as l,ir as u,n as d,qt as f,ut as p,xn as m}from"./options-model-g1quuUeT.js";import{$ as h,t as g}from"./layers-BfH8EJ-D.js";import{C as _,D as v}from"./app-qdxBEmce.js";import{n as y}from"./development-view-BqTjg-2n.js";import{t as b}from"./dialog-BGHaf-ct.js";import{h as x,u as S}from"./economy-view-C500Zfqm.js";import{t as C}from"./toasts-BWfgyVDa.js";import{v as w}from"./common-utils-9bBtbVSY.js";import{c as T}from"./color-utils-CgffuQww.js";import{O as E,i as D,p as O,r as k,u as A}from"./index-GMZ7MzOX.js";import{a as j,i as M}from"./node-utils-C6c-U09T.js";import{interpretDistribution as N}from"./goods-distribution-editor-Dhf2t_PV.js";var P=`1 = ${D(`no effect`)}, 0 = ${D(`fully suppressed`)}`,F={cultureType:D(`Culture type`),culture:D(`Culture`),state:D(`State`),religion:D(`Religion`),koppen:D(`Köppen`),biome:D(`Biome`),zone:D(`Zone`)};function I(e,t){return e===`cultureType`?u[t]??t:e===`culture`?pack.cultures[+t]?.name??`Culture ${t}`:e===`state`?pack.states[+t]?.name??`State ${t}`:e===`religion`?pack.religions[+t]?.name??`Religion ${t}`:e===`biome`?options.map.biomes[+t]?.name??`Biome ${t}`:e===`zone`?pack.zones.find(e=>e.i===+t)?.name??`Zone ${t}`:t}var L=e=>`<fill-box fill="${O(e)}" size=".8em" disabled></fill-box>`,R=e=>`<span class="ge-koppen" data-tip="${U(e)}">${L(n[e].color)} ${e}</span>`;function z(e){let t=I(`biome`,e);return`<span class="ge-biome">${L(options.map.biomes[+e]?.color??``)} ${O(t)}</span>`}function B(e,t,n=``,r=` `){return e.size?`<div class="ge-values">${Array.from(w(e)).sort(([e],[t])=>t-e).map(([e,i])=>`<b>${n}${e}</b><div>${i.map(t).join(r)}</div>`).join(``)}</div>`:D(`None`)}function V(e,r,i){let o,s;switch(e){case`cultureType`:o=t.map(e=>({id:e,name:u[e]??e})),s=F.cultureType;break;case`culture`:o=pack.cultures.filter(e=>e.i&&!e.removed).map(e=>({id:String(e.i),name:e.name,color:e.color})),s=F.culture;break;case`state`:o=pack.states.filter(e=>e.i&&!e.removed).map(e=>({id:String(e.i),name:e.fullName||e.name,color:e.color})),s=F.state;break;case`religion`:o=pack.religions.filter(e=>e.i&&!e.removed).map(e=>({id:String(e.i),name:e.name,color:e.color})),s=F.religion;break;case`koppen`:o=a.map(e=>({id:e,name:U(e),color:n[e].color})),s=F.koppen;break;case`biome`:o=options.map.biomes.filter(e=>!e.removed).map(e=>({id:String(e.i),name:e.name,color:e.color})),s=F.biome;break;case`zone`:o=pack.zones.map(e=>({id:String(e.i),name:e.name,color:e.color})),s=F.zone}o.sort((e,t)=>e.name.localeCompare(t.name));let c=o.map(e=>{let t=r[e.id]??1;return`<fill-box fill="${e.color||T()}" size="1em" disabled data-tip="${O(e.name)}"></fill-box><span>${O(e.name)}</span><input type="number" class="mPopupInput" data-id="${e.id}" min="0" step="0.1" style="width:5em;" value="${t}" />`}),l=document.createElement(`div`);l.innerHTML=`<div style="max-height:320px; overflow-y:auto; padding:.2em;">${c.length?`<div style="display:grid; grid-template-columns:auto 1fr 5em; gap:.3em .5em; align-items:center;">${c.join(``)}</div>`:`<div style="color:#777; font-style:italic;">${D(`No options available`)}</div>`}</div>`,b.message({id:`goodMultipliers`,message:l,title:D(`{{- dimension}} multipliers`,{dimension:s}),width:`22em`,buttons:[{label:D(`Cancel`)},{label:D(`Apply`),onClick:()=>{let e=Array.from(l.querySelectorAll(`.mPopupInput`)),t={};for(let n of e){let e=n.dataset.id,r=Number(n.value);Number.isFinite(r)&&r>=0&&r!==1&&(t[e]=r)}i(t)}}]})}function H(e,t){let n=c.map(t=>{let n=e[t]??0;return`<span>${s[t]} ${A(o[t])}</span><input type="number" class="dcPopupInput" data-cat="${t}" min="0" step="0.05" style="width:5em;" value="${n}" />`}).join(``),r=document.createElement(`div`);r.innerHTML=`<div style="display:grid;grid-template-columns:1fr 5em;gap:.3em .5em;align-items:center;padding:.2em;">${n}</div>`,b.message({id:`goodDemandCoverage`,message:r,title:D(`Demand Coverage`),width:`18em`,buttons:[{label:D(`Cancel`)},{label:D(`Apply`),onClick:()=>{let e={};r.querySelectorAll(`.dcPopupInput`).forEach(t=>{let n=t.dataset.cat,r=Number(t.value);Number.isFinite(r)&&r>0&&(e[n]=r)}),t(e)}}]})}var U=e=>`${e}: ${n[e].name}`;function W(e,t){let r=a.map(t=>{let r=e[t]??0;return`${L(n[t].color)}<span>${U(t)}</span><input type="number" class="bpPopupInput" data-id="${t}" min="0" step="0.01" style="width:5em;" value="${r}" />`}).join(``),i=document.createElement(`div`);i.innerHTML=`<div style="max-height:320px;overflow-y:auto;padding:.2em;"><div style="display:grid;grid-template-columns:auto 1fr 5em;gap:.3em .5em;align-items:center;">${r}</div></div>`,b.message({id:`goodRuralProduction`,message:i,title:D(`Rural production`),width:`22em`,buttons:[{label:D(`Cancel`)},{label:D(`Apply`),onClick:()=>{let e={};i.querySelectorAll(`.bpPopupInput`).forEach(t=>{let n=Number(t.value);Number.isFinite(n)&&n>0&&(e[t.dataset.id]=n)}),t(e)}}]})}var G={open:function(t,n){let u={...t?.demandCoverage||{}},w={...t?.koppenOutput||{}},T=()=>{let e=c.map(e=>[e,u[e]??0]).filter(([,e])=>e>0);return e.length?e.map(([e,t])=>`${s[e]} ${A(o[e])}: ${t}`).join(`, `):D(`None`)},L=()=>{let e=a.filter(e=>(w[e]??0)>0);return B(new Map(e.map(e=>[e,w[e]])),R)},U={cultureType:{...t?.multipliers?.cultureType??{}},culture:{...t?.multipliers?.culture??{}},state:{...t?.multipliers?.state??{}},religion:{...t?.multipliers?.religion??{}},koppen:{...t?.multipliers?.koppen??{}},biome:{...t?.multipliers?.biome??{}},zone:{...t?.multipliers?.zone??{}}},G=e=>{let t=U[e]??{},n=Object.entries(t).filter(([,e])=>e!==1),r=new Map(n.map(([e,t])=>[e,E(t,2)]));return e===`koppen`?B(r,e=>R(e),`×`):e===`biome`?B(r,z,`×`):B(r,t=>O(I(e,t)),`×`,`, `)},K=(e,t)=>`
      <label class="ge-top" data-tip="${k(D(`Production multiplier by {{dimension}}`,{dimension:t.toLowerCase()}),P)}">${t}</label>
      <span id="mSummary_${e}" class="ge-summary">${G(e)}</span>
      <button class="mEdit icon-pencil ge-edit ge-top" data-dim="${e}" data-tip="${D(`Edit {{dimension}} multipliers`,{dimension:t})}"></button>`,q=structuredClone(t?.recipes??[]),J=t?.icon||`goods-unknown`,Y=t?.distribution??``,X;(function(){b.destroy(`goodEditor`),M(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="goodEditor" class="dialog">
    <style>
      .ge                 { display:flex; width:auto !important; flex-direction:column; gap:10px; max-height:72vh; overflow-y:auto; padding-right:2px; }
      .ge-section-title   { display:flex; align-items:center; justify-content:space-between; min-height:1.6em; font-weight:bold; text-transform:uppercase; font-size:.8em; letter-spacing:.06em; margin-bottom:6px; padding-bottom:3px; border-bottom:1px solid #666; }
      .ge-grid            { display:grid; grid-template-columns:9.5em minmax(0, 1fr) 1.8em; column-gap:.5em; row-gap:.35em; align-items:center; }
      .ge-grid > *        { min-width:0; }
      .ge-grid > label    { color:#555; }
      .ge-grid > .ge-top  { align-self:start; }
      .ge-field           { width:100%; box-sizing:border-box; }
      input.ge-num        { width:5em; }
      .ge-inline          { display:flex; flex-wrap:wrap; align-items:center; gap:.4em; }
      .ge-badge           { width:2em; height:2em; flex-shrink:0; }
      .ge-color           { width:2.4em; height:1.4em; padding:0; border:none; }
      .ge-edit            { justify-self:end; }
      .ge-summary         { line-height:1.35; }
      .ge-values          { display:grid; grid-template-columns:auto 1fr; gap:.15em .7em; }
      .ge-koppen          { display:inline-block; width:3.3em; } /* the codes line up in columns */
      .ge-biome           { display:inline-block; margin-right:.5em; }
      .ge-dist            { color:#555; line-height:1.35; }
      .ge-note            { color:#777; font-style:italic; font-size:.9em; }
      .ge-error           { color:#b20000; min-height:1.2em; }
      .ge-recipe-list     { display:flex; flex-direction:column; gap:.45em; }
      .ge-recipe          { border:1px solid #ccc; border-radius:3px; }
      .ge-recipe-head     { display:flex; align-items:center; justify-content:space-between; padding:.2em .3em; }
      .ge-recipe-actions  { display:flex; gap:.3em; }
      .ge-recipe-ings     { display:flex; flex-direction:column; gap:.2em; padding:.3em .4em; }
      .ge-recipe-ing      { display:grid; grid-template-columns:1fr 5em 1.5em; gap:.25em; align-items:center; }
    </style>

    <div class="ge">
      <div>
        <div class="ge-section-title">${D(`General`)}</div>
        <div class="ge-grid">
          <label for="newGoodName">${D(`Name`)}*</label>
          <input id="newGoodName" class="ge-field" value="${O(t?.name||``)}" />
          <span></span>

          <label for="newGoodTags">${D(`Tags`)}</label>
          <input id="newGoodTags" class="ge-field" value="${m.format(t?.tags)}" placeholder="${D(`comma separated`)}" />
          <span></span>

          <label for="newGoodIconEdit">${D(`Icon`)}*</label>
          <span class="ge-inline">
            <svg class="ge-badge">
              <circle id="newGoodIconCircle" cx="50%" cy="50%" r="42%" fill="${t?.color||`#ff5959`}" stroke="${p.getStroke(t?.color||`#ff5959`)}"/>
              <use id="newGoodIconPreview" href="${O(l.href(J))}" x="10%" y="10%" width="80%" height="80%"${h()}/>
            </svg>
            <input id="newGoodColor" class="ge-color" type="color" data-tip="${D(`Color`)}" value="${t?.color||`#ff5959`}" />
          </span>
          <button id="newGoodIconEdit" type="button" class="icon-pencil ge-edit" data-tip="${D(`Select the good's icon`)}"></button>

          <label for="newGoodValue" data-tip="${D(`Price of one unit in {{money}}, the price markets start from`,{money:f()})}">${D(`Base Price`)}*</label>
          <span class="ge-inline"><input id="newGoodValue" class="ge-num" type="number" min="0" step="1" value="${t?.value??1}" /> 🟡</span>
          <span></span>

          <label for="newGoodCarriage" data-tip="${D(`Carriage: price of one unit per decima ({{distance}})`,{distance:i(r())})}">${D(`Carriage Price`)}*</label>
          <span class="ge-inline"><input id="newGoodCarriage" class="ge-num" type="number" min="0" step="0.1" value="${t?.carriage??.5}" /> 🟡</span>
          <span></span>

          <label for="newGoodDevelopment" data-tip="${D(`The least development, 0–100, a land needs to produce the good; 0 for none`)}">${D(`Development`)}</label>
          <span class="ge-inline"><input id="newGoodDevelopment" class="ge-num" type="number" min="0" max="100" step="1" value="${t?.development??0}" /> <span id="newGoodEra">${O(y(t?.development??0))}</span></span>
          <span></span>

          <label for="newGoodUnit">${D(`Unit`)}</label>
          <input id="newGoodUnit" class="ge-field" placeholder="${D(`e.g. wagon, barrel`)}" value="${O(t?.unit||``)}" />
          <span></span>

          <label class="ge-top" data-tip="${D(`Needs one unit covers. Click the pencil to edit`)}">${D(`Demand Coverage`)}</label>
          <span id="demandCoverageSummary" class="ge-summary">${T()}</span>
          <button class="dcEdit icon-pencil ge-edit ge-top" data-tip="${D(`Edit demand coverage`)}"></button>
        </div>
      </div>

      <div>
        <div class="ge-section-title">${D(`Raw Production`)}</div>
        <div class="ge-grid">
          <label class="ge-top" data-tip="${D(`For raw resources: sets the baseline production per Köppen class`)}">${D(`Rural production`)}</label>
          <span id="koppenProductionSummary" class="ge-summary">${L()}</span>
          <button class="bpEdit icon-pencil ge-edit ge-top" data-tip="${D(`Click to change`)}"></button>

          <label class="ge-top" data-tip="${D(`Where the raw good is produced`)}">${D(`Deposit distribution`)}</label>
          <div id="newGoodDistribution" class="ge-dist" data-tip="${O(Y)}">${O(N(Y))}</div>
          <button id="newGoodDistributionEditor" class="icon-pencil ge-edit ge-top" data-tip="${D(`Open the Distribution visual editor`)}"></button>

          <label data-tip="${D(`Deposits placed on the map, minimum to maximum`)}">${D(`Deposits`)}</label>
          <span class="ge-inline">
            <input id="newGoodDepositsMin" class="ge-num" type="number" min="0" step="1" value="${t?.deposits?.[0]??1}" />
            –
            <input id="newGoodDepositsMax" class="ge-num" type="number" min="0" step="1" value="${t?.deposits?.[1]??2}" />
            ${D(`on the map`)}
          </span>
          <span></span>

          <label for="newGoodDepositYield" data-tip="${D(`Multiplier on each deposit's output: below 1 for poorer deposits, above 1 for richer`)}">${D(`Deposit yield`)}</label>
          <span class="ge-inline"><input id="newGoodDepositYield" class="ge-num" type="number" min="0" step="0.1" value="${t?.depositYield??1}" /> ×</span>
          <span></span>

          <label for="newGoodClustering" data-tip="${D(`Chance a deposit lands beside the previous one: 0 scatters deposits, 1 keeps them in one patch`)}">${D(`Clustering`)}</label>
          <input id="newGoodClustering" class="ge-num" type="number" min="0" max="1" step="0.1" value="${t?.clustering??.5}" />
          <span></span>
        </div>
        <div id="newGoodRawNote" class="ge-note"></div>
      </div>

      <div>
        <div class="ge-section-title">
          <span data-tip="${D(`Ingredients to make the good`)}">${D(`Recipes`)}</span>
          <button id="newGoodAddRecipe" class="icon-plus" data-tip="${D(`Add`)}"></button>
        </div>
        <div id="newGoodRecipeList" class="ge-recipe-list"></div>
        <div id="newGoodRecipeNote" class="ge-note"></div>
      </div>

      <div>
        <div class="ge-section-title">
          <span data-tip="${k(D(`Per-dimension production multipliers`),P)}">${D(`Multipliers`)}</span>
        </div>
        <div class="ge-grid">
          ${K(`cultureType`,F.cultureType)}
          ${K(`culture`,F.culture)}
          ${K(`state`,F.state)}
          ${K(`religion`,F.religion)}
          ${K(`koppen`,F.koppen)}
          ${K(`biome`,F.biome)}
          ${K(`zone`,F.zone)}
        </div>
      </div>

      <div id="newGoodError" class="ge-error"></div>
    </div>
  </div>`),X=M(`goodEditor`);let n=M(`newGoodRecipeList`),o=options.map.goods[0]?.i??0,s=[...options.map.goods].sort((e,t)=>e.name.localeCompare(t.name)),c=()=>!Object.values(w).some(e=>(e??0)>0)&&!Y,d=()=>{let e=c(),t=q.length===0,n=j(`newGoodRecipeNote`);if(!n)return;n.textContent=D(`This good is raw-only: gathered from the environment.`),n.style.display=t&&!e?``:`none`;let r=M(`newGoodRawNote`);r.textContent=D(`This good is manufactured-only: made from recipes in burgs.`),r.style.display=e&&!t?``:`none`},g=()=>{n.innerHTML=q.map((e,t)=>`
          <div class="recipeOption ge-recipe" data-recipe-index="${t}" >
            <div class="ge-recipe-head">
              <span>${D(`Recipe {{number}}`,{number:t+1})}</span>
              <div class="ge-recipe-actions">
                <span class="recipeAddIngredient icon-plus pointer" data-recipe-index="${t}" data-tip="${D(`Add`)}"></span>
                <span class="recipeRemoveOption icon-trash-empty pointer" data-recipe-index="${t}" data-tip="${D(`Remove`)}"></span>
              </div>
            </div>
            <div class="recipeIngredients ge-recipe-ings">
              ${Object.entries(e).map(([e,n],r)=>`
                    <div class="ge-recipe-ing" data-recipe-index="${t}" data-ingredient-index="${r}">
                      <select class="recipeGoodSelect" data-recipe-index="${t}" data-ingredient-index="${r}">${s.map(t=>`<option value="${t.i}" ${t.i===Number(e)?`selected`:``}>${O(t.name)}</option>`).join(``)}</select>
                      <input class="recipeAmountInput" data-recipe-index="${t}" data-ingredient-index="${r}" type="number" min="1" step="1" value="${n}" />
                      <span class="recipeRemoveIngredient icon-trash-empty pointer" data-recipe-index="${t}" data-ingredient-index="${r}" data-tip="${D(`Remove`)}" />
                    </div>`).join(``)}
            </div>
          </div>
        `).join(``),n.querySelectorAll(`.recipeGoodSelect`).forEach(e=>{e.onchange=()=>{let t=+e.value,n=+e.dataset.recipeIndex,r=+e.dataset.ingredientIndex,i=q[n],a=Number(Object.keys(i)[r]),o=i[a];delete i[a],i[t]=o,g()}}),n.querySelectorAll(`.recipeAmountInput`).forEach(e=>{e.onchange=()=>{let t=+e.dataset.recipeIndex,n=+e.dataset.ingredientIndex,r=q[t],i=Number(Object.keys(r)[n]);r[i]=+e.value}}),n.querySelectorAll(`.recipeAddIngredient`).forEach(e=>{e.onclick=n=>{n.preventDefault();let r=+e.dataset.recipeIndex,i=q[r],a=s.find(e=>!(e.i in i)&&e.i!==t?.i);a&&(i[a.i]=1,g())}}),n.querySelectorAll(`.recipeRemoveIngredient`).forEach(e=>{e.onclick=t=>{t.preventDefault();let n=+e.dataset.recipeIndex,r=+e.dataset.ingredientIndex,i=q[n];if(Object.keys(i).length>1){let e=Number(Object.keys(i)[r]);delete i[e],g()}}}),n.querySelectorAll(`.recipeRemoveOption`).forEach(e=>{e.onclick=t=>{t.preventDefault();let n=+e.dataset.recipeIndex;q.splice(n,1),g()}}),d()};g(),X.querySelectorAll(`.mEdit`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.dim;V(t,U[t]??{},e=>{U[t]=e;let n=j(`mSummary_${t}`);n&&(n.innerHTML=G(t))})})}),X.querySelector(`.dcEdit`).addEventListener(`click`,()=>{H({...u},e=>{Object.keys(u).forEach(e=>void delete u[e]),Object.assign(u,e);let t=j(`demandCoverageSummary`);t&&(t.textContent=T())})}),X.querySelector(`.bpEdit`).addEventListener(`click`,()=>{W({...w},e=>{for(let e of a)delete w[e];Object.assign(w,e);let t=j(`koppenProductionSummary`);t&&(t.innerHTML=L()),d()})}),M(`newGoodAddRecipe`).addEventListener(`click`,e=>{e.preventDefault(),q.push({[o]:1}),g()}),M(`newGoodDistributionEditor`).addEventListener(`click`,()=>{e.DistributionEditor.open(e=>{Y=e.trim();let t=M(`newGoodDistribution`);t.textContent=N(Y),t.dataset.tip=Y,d()},Y)});let _=e=>{J=e,M(`newGoodIconPreview`).setAttribute(`href`,l.href(e))};M(`newGoodIconEdit`).onclick=()=>e.IconPicker.open({current:J,onPick:_});let v=M(`newGoodColor`);v.oninput=()=>{let e=M(`newGoodIconCircle`);e.setAttribute(`fill`,v.value),e.setAttribute(`stroke`,p.getStroke(v.value))};let x=M(`newGoodDevelopment`);x.oninput=()=>{M(`newGoodEra`).textContent=y(+x.value)}})(),l.retry(p.iconSet.id),b.open(`goodEditor`,{width:`36em`,title:D(t?`Edit good`:`Add`),footer:x(`goodEditorWiki`),buttons:[{label:D(`Cancel`),onClick:()=>{b.close(`goodEditor`)}},{label:D(t?`Apply`:`Add`),onClick:()=>{let e=[],r=M(`newGoodName`).value.trim(),i=M(`newGoodTags`).value.trim(),a=m.parse(i),o=+M(`newGoodValue`).value,s=+M(`newGoodCarriage`).value,c=+M(`newGoodDevelopment`).value,l=[+M(`newGoodDepositsMin`).value,+M(`newGoodDepositsMax`).value],f=+M(`newGoodDepositYield`).value,h=+M(`newGoodClustering`).value,y=M(`newGoodUnit`).value.trim(),x=M(`newGoodColor`).value;if(r||e.push(D(`Name is required`)),(!Number.isFinite(o)||o<0)&&e.push(D(`Value must be a valid non-negative number`)),(!Number.isFinite(s)||s<0)&&e.push(D(`Carriage price must be a valid non-negative number`)),(!Number.isInteger(c)||c<0||c>100)&&e.push(D(`Development must be a whole number from 0 to 100`)),(l.some(e=>!Number.isFinite(e)||e<0)||l[0]>l[1])&&e.push(D(`Deposits must be a range of non-negative numbers, the minimum first`)),(!Number.isFinite(f)||f<0)&&e.push(D(`Deposit yield must be a valid non-negative number`)),(!Number.isFinite(h)||h<0||h>1)&&e.push(D(`Clustering must be a number from 0 to 1`)),Y)try{let e=p.getMethods(),t=`{${Object.keys(e).join(`, `)}}`;Function(t,`return ${Y}`)(e)}catch(t){e.push(D(`Distribution function is invalid: {{- error}}`,{error:t.message||String(t)}))}for(let t of q){for(let[n,r]of Object.entries(t)){let t=Number(n),i=p.get(t);i||e.push(D(`Recipe references unknown good id: {{- id}}`,{id:t}));let a=Number(r);(Number.isNaN(a)||!Number.isFinite(a)||a<=0)&&e.push(D(`Invalid recipe amount for good {{- good}}`,{good:i?.name}))}Object.keys(t).length||e.push(D(`Each recipe must have at least one ingredient`))}if(M(`newGoodError`).textContent=e.join(`. `),e.length)return;function S(){let e={};for(let[t,n]of Object.entries(U)){let r=Object.fromEntries(Object.entries(n??{}).filter(([,e])=>e!==void 0&&e!==1));Object.keys(r).length&&(e[t]=r)}return Object.keys(e).length?e:void 0}if(t){let e=t.i,n=Y!==(t.distribution??``)||String(Y?l:void 0)!==String(t.deposits)||h!==(t.clustering??.5);p.rename(e,r),p.setTags(e,a),p.setIcon(e,J),p.recolor(e,x),p.setPrice(e,o),p.setCarriage(e,s),p.setDevelopment(e,c),p.setUnit(e,y),p.setProduction(e,{deposits:Y?l:null,depositYield:Y&&f!==1?f:null,clustering:Y&&h!==.5?h:null,demandCoverage:u,multipliers:S()??null,koppenOutput:Object.keys(w).length?w:null,recipes:q.length?q:null}),t.distribution=Y||void 0,p.sync(),n&&p.regeneratePlacement(t.i),g.draw(`markets`,`goods`,`trade`),_()}else{let e={i:(()=>{let e=new Set(options.map.military.units.flatMap(e=>e.goods??[])),t=options.map.goods.at(-1)?.i??1;for(;p.get(t)||e.has(t);)t++;return t})(),name:r,tags:a,icon:J,color:x,value:o,carriage:s,development:c||void 0,deposits:Y?l:void 0,depositYield:Y&&f!==1?f:void 0,clustering:Y&&h!==.5?h:void 0,unit:y,demandCoverage:u,multipliers:S(),distribution:Y||void 0,koppenOutput:Object.keys(w).length?w:void 0,recipes:q.length?q:void 0};d.set(({map:t})=>t.goods.push(e)),p.regeneratePlacement(e.i)}C(D(t?`Good is updated`:`Good is added`),`success`),n?.(),b.close(`goodEditor`),t&&v.openEconomyRegeneration([`production`])}}]}),S(`goodEditorWiki`)}};export{G as GoodEditor};