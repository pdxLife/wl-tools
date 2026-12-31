import{B as e,a as t,f as n,i as r}from"./node-utils-C6c-U09T.js";import{t as i}from"./controllers-DcUC90yF.js";import{Ba as a,Hi as o,I as s,Nt as c,Pr as l,Pt as u,ki as d,n as f,st as p,tt as m,za as h}from"./options-model-g1quuUeT.js";import{a as g,i as _,n as v,o as y,r as b,t as x}from"./dialog-BGHaf-ct.js";import{t as S}from"./koppen-picker-oxuaocbn.js";import{n as C}from"./limitation-picker-CZ_Snn2X.js";import{O as w,i as T,k as E,p as D,r as O}from"./index-GMZ7MzOX.js";import{t as ee}from"./relief-pool-editor-BUh1pt5a.js";import{i as k,t as te}from"./relief-previews-ECDuSZTv.js";import{Bt as ne,n as re,t as A}from"./layers-BfH8EJ-D.js";import{t as j}from"./csv-bLe8LWIh.js";import{o as ie,s as ae,x as M}from"./app-qdxBEmce.js";import{t as N}from"./highlighting-DHSH80VR.js";import{t as P}from"./toasts-BWfgyVDa.js";import{u as oe,v as se}from"./common-utils-9bBtbVSY.js";import{c as ce}from"./color-utils-CgffuQww.js";var F=`biomeRulesEditor`,I={my:`center`,at:`center`,of:`svg`},L=[{key:`biome`,label:T(`Biome`),width:`15em`,permanent:!0},{key:`koppen`,label:T(`Köppen`),width:`21em`,tip:T(`Köppen classes the biome is given`),permanent:!0},{key:`height`,label:T(`Height`),width:`7em`,tip:T(`Height range, 20 (sea level) to 100`)},{key:`temp`,label:T(`Temperature`),width:`7em`,tip:T(`Temperature range in °C`)},{key:`prec`,label:T(`Precipitation`),width:`9em`,tip:T(`Precipitation range in mm a year`)},{key:`water`,label:T(`Water`),width:`10em`,tip:T(`Water the cell touches, any of the picked`)},{key:`actions`,width:`2.6em`,permanent:!0}],R={ocean:{name:T(`Ocean`),color:`#466eab`},lake:{name:T(`Lake`),color:`#a6c1fd`},river:{name:T(`River`),color:`#5d97bb`}},z=`
  #${F} .states { align-items: start; }
  #${F} .states:not([data-rule="0"]) { margin-top: calc(-.1em - 1px); border-top-color: transparent; } /* a biome's rules read as one block */
  #${F} .states [data-col] input { width: 3em; text-align: center; -moz-appearance: textfield; }
  #${F} .states [data-col] input::-webkit-inner-spin-button { display: none; }
  #${F} .states [data-col] input::placeholder { opacity: .35; }
  #${F} .states [data-col="prec"] input { width: 4em; }
  #${F} .states [data-col="actions"] { gap: .2em; }
  #${F} .biomeKoppen { flex-wrap: wrap; gap: 0 .7em; white-space: normal; cursor: pointer; }
  #${F} .biomeKoppen > span { display: inline-flex; align-items: center; gap: .25em; }
  #${F} .biomeKoppen > i, #${F} .biomeWater > i { opacity: .5; }
  #${F} .biomeWater { white-space: normal; cursor: pointer; }
`,B=new class{draft=null;open(e){x.destroy(F),r(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${F}" class="dialog editorDialog">
        <style>${z}</style>
        ${g({dialogId:F,columns:L})}
        <div id="${F}Body" class="table"></div>
        <div class="totalLine">
          <div style="margin-left: 4px">${T(`Land takes the biome of the rule that asks the most of those it meets, the later one of equals; else {{- biome}}`,{biome:D(options.map.biomes[p.getUnclaimed(!1)].name)})}</div>
        </div>
        <div class="editorToolbar">
          <button id="${F}Apply" data-tip="${O(T(`Re-define biomes of all cells by the rules`),T(`Painted biomes are replaced`))}" class="icon-check"></button>
          <button id="${F}Restore" data-tip="${T(`Restore default data`)}" class="icon-history"></button>
        </div>
      </div>`),b({dialogId:F,columns:L,onUpdate:()=>x.update(F,{width:`fit-content`,position:I})});let t=r(`${F}Body`);t.addEventListener(`change`,this.change),t.addEventListener(`click`,this.click),r(`${F}Apply`).addEventListener(`click`,e),r(`${F}Restore`).addEventListener(`click`,this.restore),this.render(),x.open(F,{title:T(`Biome Rules`),width:`fit-content`,position:I,onClose:()=>{this.draft=null,x.destroy(F)}})}render(){let e=T(`An empty bound is open`),t=T(`Click to change`),n=(e,t,n=``)=>[0,1].map(r=>`<input type="number" data-field="${e}.${r}" value="${t[e]?.[r]??``}" step="1" placeholder="${T(`Any`)}" ${n} />`).join(`–`);r(`${F}Body`).innerHTML=options.map.biomes.filter(e=>!e.removed).flatMap(({i:r,name:i,color:a,rules:s=[]})=>{let c=this.draft===r||!s.length?[...s,{}]:s;return c.map((l,u)=>{let d=u<s.length,f=l.koppen?.map(e=>{let{name:n,color:r}=o[e];return`<span data-tip="${O(`${e}: ${n}`,t)}"><fill-box fill="${r}" size=".8em" disabled></fill-box>${e}</span>`}).join(``),m=d||s.length?`<i>${T(`Any`)}</i>`:`—`,h=d||s.length?L[1].tip:T(`The biome has no rules: it is only painted`),g=`<fill-box fill="${a}" size=".9em" disabled></fill-box><span>${D(i)}</span>`;return`<div class="states" data-id="${r}" data-rule="${u}">
            <div data-col="biome">${u?``:g}</div>
            <div data-col="koppen" class="biomeKoppen" data-tip="${O(h,t)}">${f??m}</div>
            <div data-col="height" data-tip="${O(L[2].tip,e)}">${n(`height`,l,`min="${p.is(r,`water`)?0:20}" max="100"`)}</div>
            <div data-col="temp" data-tip="${O(L[3].tip,e)}">${n(`temp`,l)}</div>
            <div data-col="prec" data-tip="${O(L[4].tip,e)}">${n(`prec`,l,`min="0"`)}</div>
            <div data-col="water" class="biomeWater" data-tip="${O(L[5].tip,t)}">${l.water?.map(e=>R[e].name).join(`, `)??m}</div>
            <div data-col="actions">
              ${d?`<span class="icon-trash-empty pointer" data-tip="${T(`Remove rule`)}"></span>`:``}
              ${u===c.length-1&&d?`<span class="icon-plus pointer" data-tip="${T(`Add one more rule: the biome is given the land of any of its rules`)}"></span>`:``}
            </div>
          </div>`})}).join(``)}set(e,t){let{biomeId:n,index:r}=this.getLine(e),i=structuredClone(options.map.biomes[n].rules??[]);i[r]??={},t(i[r]),p.setRules(n,i),this.draft=null,this.render()}getLine(e){return{biomeId:v(e),index:Number(e.closest(`.states`)?.dataset.rule)}}change=e=>{let t=e.target,[n,r]=(t.dataset.field??``).split(`.`);r&&this.set(t,e=>{let i=Number(r),a=[...e[n]??[null,null]];a[i]=t.value===``?null:Math.round(Number(t.value));let[o,s]=a;o!==null&&s!==null&&o>s&&(a[1-i]=a[i]),e[n]=a})};click=e=>{let t=e.target;t.closest(`.biomeKoppen`)?this.pickClasses(t):t.closest(`.biomeWater`)?this.pickWater(t):t.closest(`.icon-plus`)?this.addLine(v(t)):t.closest(`.icon-trash-empty`)&&this.removeRule(t)};pickClasses(e){let{biomeId:t,index:n}=this.getLine(e),{name:r,rules:i}=options.map.biomes[t];S({title:T(`Limit rule`),heading:`${r}: ${T(`Köppen classes the biome is given`)}`,allowed:i?.[n]?.koppen,exact:!0,onApply:e=>this.setPicked(t,n,t=>{t.koppen=e})})}pickWater(e){let{biomeId:t,index:n}=this.getLine(e),{name:r,rules:i}=options.map.biomes[t];C({title:T(`Limit rule`),heading:`${r}: ${L[5].tip}`,items:a.map((e,t)=>({i:t+1,...R[e]})),allowed:i?.[n]?.water?.map(e=>a.indexOf(e)+1),exact:!0,onApply:e=>this.setPicked(t,n,t=>{t.water=a.filter((t,n)=>e.includes(n+1))})})}setPicked(e,t,n){let i=r(`${F}Body`).querySelector(`[data-id="${e}"][data-rule="${t}"]`);i&&this.set(i,n)}addLine(e){this.draft=e,this.render()}removeRule(e){let{biomeId:t,index:n}=this.getLine(e);p.setRules(t,options.map.biomes[t].rules?.toSpliced(n,1)??null),this.draft=null,this.render()}restore=()=>{p.restoreRules(),this.draft=null,this.render()}},V=`biomesEditor`,H=[`Id`,`Biome`,`Color`,`Types`,`Habitability`,`Development`,`Cells`,`Area`,`Population`],U=`Biomes`,W={my:`right top`,at:`right-10 top+10`,of:`svg`},G=[],K=[{key:`name`,label:T(`Biome`),width:`15em`,permanent:!0,sortBy:e=>e.name,sortType:`alpha`},{key:`types`,label:T(`Types`),width:`8em`,tip:T(`What the biome is to those who live, travel and fight there. A water biome is given to cells under the sea level`),sortBy:e=>e.types?.join()??``,sortType:`alpha`},{key:`habitability`,label:T(`Habitability`),width:`6.5em`,sortBy:e=>e.habitability},{key:`development`,label:T(`Development`),width:`7em`,hidden:!0,tip:T(`What the biome adds to its people's development, in points`),sortBy:e=>e.development??0},{key:`relief`,label:T(`Relief`),width:`6.5em`,sortBy:e=>e.iconsDensity},{key:`cells`,label:T(`Cells`),width:`5em`,sortBy:e=>G[e.i]?.cells??0,defaultSort:`desc`},{key:`area`,label:T(`Area`),width:`7em`,mobileHidden:!0,sortBy:e=>G[e.i]?.area??0},{key:`population`,label:T(`Population`),width:`6.2em`,mobileHidden:!0,sortBy:e=>{let t=G[e.i];return t?t.rural+t.urban:0}},{key:`note`,width:`1.1em`},{key:`wiki`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],q=_({dialogId:V,getData:()=>ae(V,options.map.biomes.filter(e=>!e.removed),K),onUpdate:e=>de(e,G)});function J(){options.app.mode||(x.closeAll(`#${V}, .stable`),A.show(`biomes`),A.hide(`states`,`cultures`),A.hide(`religions`,`provinces`),le(),G=X(),q.reset(),x.open(V,{title:T(`Biomes Editor`),onClose:en,position:W,onRefresh:Y}))}function le(){x.destroy(V);let e=`<div id="${V}" class="dialog stable editorDialog">
      <style>
        #${V} .biomeRelief { display: inline-flex; align-items: center; gap: 0.15em; font-size: 1.2em; }
        #${V} .biomeRelief svg { width: 1em; height: 1em; overflow: visible; pointer-events: none; }
        #${V} .biomeRelief small { font-size: 0.6em; opacity: 0.7; }
      </style>
      ${g({dialogId:V,columns:K})}
      <div id="biomesBody" class="table" data-type="absolute"></div>
      <div id="biomesFooter" class="totalLine">
        <div data-tip="${T(`Number of land biomes`)}" style="margin-left: 12px">
          ${T(`Biomes`)}:&nbsp;<span id="biomesFooterBiomes">0</span>
        </div>
        <div data-col="cells" data-tip="${T(`Number of land cells`)}" style="margin-left: 12px">
          ${T(`Cells`)}:&nbsp;<span id="biomesFooterCells">0</span>
        </div>
        <div data-col="area" data-tip="${T(`Total land area`)}" style="margin-left: 12px">
          ${T(`Land area`)}:&nbsp;<span id="biomesFooterArea">0</span>
        </div>
        <div data-col="population" data-tip="${T(`Total population`)}" style="margin-left: 12px">
          ${T(`Population`)}:&nbsp;<span id="biomesFooterPopulation">0</span>
        </div>
      </div>
      <div id="biomesBottom">
        <button id="biomesEditorRefresh" data-tip="${T(`Refresh`)}" class="icon-cw"></button>
        <button id="biomesEditStyle" data-tip="${T(`Edit style in Style Editor`)}" class="icon-adjust"></button>
        <button id="biomesLegend" data-tip="${T(`Toggle Legend box`)}" class="icon-list-bullet"></button>
        <button
          id="biomesPercentage"
          data-tip="${T(`Toggle percentage / absolute values views`)}"
          class="icon-percent"
        ></button>
        <button
          id="biomesManually"
          data-tip="${T(`Manually re-assign biomes to not follow the rules`)}"
          class="icon-brush"
        ></button>
        <button id="biomesRulesOpen" data-tip="${T(`Biome Rules`)}" class="icon-layer-group"></button>
        <button id="biomesReliefRules" data-tip="${T(`Edit the relief rules: hills, mountains and other relief placed by elevation`)}" class="icon-mountain"></button>
        <button id="biomesAdd" data-tip="${T(`Add`)}" class="icon-plus"></button>
        <button
          id="biomesRestore"
          data-tip="${T(`Restore the default biomes and rules, and re-define biomes by them`)}"
          class="icon-history"
        ></button>
        <button
          id="biomesExport"
          data-tip="${T(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
        <button id="biomesImport" data-tip="${T(`Upload data from a CSV file`)}" class="icon-upload"></button>
      </div>
    </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),b({dialogId:V,columns:K,onUpdate:()=>x.update(V,{width:`fit-content`,position:W})}),r(`biomesEditorRefresh`).addEventListener(`click`,Y),r(`biomesEditStyle`).addEventListener(`click`,()=>void i.StyleEditor.open(`biomes`)),r(`biomesLegend`).addEventListener(`click`,at),r(`biomesPercentage`).addEventListener(`click`,Z),r(`biomesManually`).addEventListener(`click`,ct),r(`biomesRestore`).addEventListener(`click`,ut),r(`biomesReliefRules`).addEventListener(`click`,()=>void i.ReliefRulesEditor.open()),r(`biomesRulesOpen`).addEventListener(`click`,()=>B.open(dt)),r(`biomesAdd`).addEventListener(`click`,ot),r(`biomesExport`).addEventListener(`click`,Q),r(`biomesImport`).addEventListener(`click`,()=>j.pick(tn)),ie(V,q.reset),N(V,({cellId:e})=>e===void 0?void 0:pack.cells.biome[e]),r(`biomesBody`).addEventListener(`click`,e=>{let t=e.target,n=t.classList;t.tagName===`FILL-BOX`?function(e){let t=e.getAttribute(`fill`),n=+e.closest(`.biomes`).dataset.id;i.ColorPicker.open(t,t=>{e.fill=t,options.map.biomes[n].color=t,f.save(),A.draw(`biomes`)})}(t):n.contains(`icon-book`)?function(e){let t=+(e.closest(`.biomes`)?.dataset.id||0);i.NotesEditor.open({type:`biome`,id:t})}(t):n.contains(`icon-info-circled`)?function(e){let t=e.closest(`.biomes`)?.dataset.name;t===`Custom`||!t?P(T(`Please fill in the biome name`),`error`):oe(`https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(t)}`)}(t):n.contains(`icon-trash-empty`)?st(t):t.closest(`.biomeRelief`)?function(e){let t=Number(e.closest(`.biomes`).dataset.id);ee.open({biome:t,onApply:Y})}(t):t.closest(`.biomeTypes`)&&tt(t)}),r(`biomesBody`).addEventListener(`change`,e=>{let t=e.target,n=t.classList;n.contains(`biomeName`)?function(e){let t=e.closest(`.biomes`),n=+t.dataset.id;e.value.trim()?(p.rename(n,e.value),t.dataset.name=options.map.biomes[n].name):e.value=options.map.biomes[n].name}(t):n.contains(`biomeHabitability`)?it(t):n.contains(`biomeDevelopment`)&&function(e){let t=options.map.biomes[+e.closest(`.biomes`).dataset.id],n=Math.round(+e.value);n>=-50&&n<=50&&p.setDevelopment(t.i,n),e.value=String(t.development??0)}(t)})}function Y(){G=X(),q.refresh()}function ue(e=pack,t=options.map.biomes){let{cells:n}=e,r=t.map(()=>({cells:0,area:0,rural:0,urban:0}));for(let t of n.i){let i=r[n.biome[t]];i.cells++,i.area+=n.area[t],i.rural+=n.pop[t];let a=n.burg[t]?e.burgs[n.burg[t]]:null;a&&(i.urban+=a.population??0)}return r}function X(){return ue(pack)}function de(e,t){let n=` ${u()}`,i=``,a=0,o=0;for(let r of e.rows){let{i:e,name:a,color:o,habitability:s}=r,{cells:l,area:u,rural:d,urban:f}=t[e],m=c(u),h=d*options.map.units.population.scale,g=f*options.map.units.population.scale*options.map.units.population.urbanization.rate,_=w(h+g),v=O(`${T(`Total population`)}: ${E(_)}`,`${T(`Rural population`)}: ${E(h)}`,`${T(`Urban population`)}: ${E(g)}`);i+=`
      <div
        class="states biomes"
        data-id="${e}"
        data-name="${a}"
        ${p.is(e,`water`)?`data-water`:``}
        data-habitability="${s}"
        data-cells=${l}
        data-area=${m}
        data-population=${_}
        data-color=${o}
      >
        <div data-col="name">
          <fill-box fill="${o}"></fill-box>
          <input data-tip="${O(T(`Name`),T(`Click and type to change`))}" class="biomeName" value="${a}" autocorrect="off" spellcheck="false" />
        </div>
        <div data-col="types" class="biomeTypes pointer" data-tip="${T(`Click to change`)}">${r.types?.join(`, `)??`<span style="color: #999999">${T(`none`)}</span>`}</div>
        <div data-col="habitability" class="hide">
          <span data-tip="${T(`Biome habitability percent`)}">%</span>
          <input data-tip="${O(T(`Biome habitability percent`),T(`Click and type to change`))}" type="number" min="0" max="9999" class="biomeHabitability" value=${s} style="width: 4em; -moz-appearance: textfield" />
        </div>
        <div data-col="development" class="hide">
          <input data-tip="${O(T(`What the biome adds to its people's development, in points, negative for harsh lands`),T(`Regenerate development in the Development Editor to apply`))}" type="number" min="-50" max="50" step="1" class="biomeDevelopment" value=${r.development??0} />
        </div>
        <div data-col="relief" class="hide">${et(r)}</div>
        <div data-col="cells" class="hide"><span data-tip="${T(`Number of cells`)}" class="icon-check-empty"></span><span data-tip="${T(`Number of cells`)}" class="biomeCells">${l}</span></div>
        <div data-col="area" class="hide"><span data-tip="${T(`Biome area`)}" class="icon-map-o" style="padding-right: 2px"></span><span data-tip="${T(`Biome area`)}" class="biomeArea">${E(m)+n}</span></div>
        <div data-col="population" class="hide"><span data-tip="${v}" class="icon-male"></span><span data-tip="${v}" class="biomePopulation">${E(_)}</span></div>
        ${M(T(`Edit free text notes (legend)`))}
        <span data-col="wiki" data-tip="${T(`Open Wikipedia article about the biome`)}" class="icon-info-circled pointer"></span>
        <span data-col="remove" ${l?``:`data-tip="${T(`Remove`)}" class="icon-trash-empty"`}></span>
      </div>
    `}let s=r(`biomesBody`);s.innerHTML=i,te(s,styles.relief.options.set);let l=e.all.filter(e=>!p.is(e.i,`water`));for(let e of l){let n=t[e.i];a+=c(n.area),o+=w(n.rural*options.map.units.population.scale+n.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate)}let f=c(d(pack.cells.area));r(`biomesFooterBiomes`).innerHTML=String(l.length),r(`biomesFooterCells`).innerHTML=String(pack.cells.h.filter(e=>e>=20).length);let m=r(`biomesFooterArea`);m.innerHTML=E(a)+n,r(`biomesFooterPopulation`).innerHTML=E(o),m.dataset.area=String(a),m.dataset.mapArea=String(f),r(`biomesFooterPopulation`).dataset.population=String(o),y(r(`biomesFooter`),e,q.goto),s.querySelectorAll(`div.biomes`).forEach(e=>{e.addEventListener(`mouseenter`,nt)}),s.querySelectorAll(`div.biomes`).forEach(e=>{e.addEventListener(`mouseleave`,rt)}),s.dataset.type===`percentage`&&(s.dataset.type=`absolute`,Z()),x.update(V,{width:`fit-content`,position:W})}function et({icons:e,iconsDensity:t}){return k(e,t,`biomeRelief`)}function tt(e){let t=options.map.biomes[Number(e.closest(`.biomes`).dataset.id)];C({title:T(`Types`),heading:t.name,items:h.map((e,t)=>({i:t+1,name:e})),allowed:t.types?.map(e=>h.indexOf(e)+1),exact:!0,badge:()=>``,onApply:e=>{try{p.setTypes(t.i,e.map(e=>h[e-1]))}catch{P(T(`The land and the water each need a biome`),`error`);return}A.draw(`biomes`),Y()}})}function nt(t){let r=+t.target.dataset.id,i=n().duration(2e3).ease(ne);e(A.get(`biomes`).find()).select(`:scope > #biome${r}`).raise().transition(i).attr(`stroke-width`,2).attr(`stroke`,`#cd4c11`)}function rt(t){let n=+t.target.dataset.id,r=options.map.biomes[n].color;e(A.get(`biomes`).find()).select(`:scope > #biome${n}`).transition().attr(`stroke-width`,.7).attr(`stroke`,r)}function it(e){let t=e.closest(`.biomes`),n=+t.dataset.id;Number.isNaN(+e.value)||+e.value<0||+e.value>9999?(e.value=String(options.map.biomes[n].habitability),P(T(`Please provide a valid number in range 0-9999`),`error`)):(p.setHabitability(n,+e.value),t.dataset.habitability=e.value,$(),Y())}function at(){re.toggle(U,()=>{let e=X();return options.map.biomes.filter(({i:t})=>e[t].cells).sort((t,n)=>e[n.i].area-e[t.i].area).map(({i:e,color:t,name:n})=>[e,t,n])},T(`No biomes to show`))}function Z(){let e=r(`biomesBody`);if(e.dataset.type===`absolute`){e.dataset.type=`percentage`;let t=+r(`biomesFooterCells`).innerHTML,n=r(`biomesFooterArea`),i=+n.dataset.area,a=+n.dataset.mapArea,o=+r(`biomesFooterPopulation`).dataset.population;e.querySelectorAll(`:scope > div:not([data-water])`).forEach(e=>{e.querySelector(`.biomeCells`).innerHTML=`${w(+e.dataset.cells/t*100)}%`,e.querySelector(`.biomeArea`).innerHTML=`${w(+e.dataset.area/i*100)}%`,e.querySelector(`.biomePopulation`).innerHTML=`${w(+e.dataset.population/o*100)}%`}),n.innerHTML=`${w(i/a*100)}%`}else e.dataset.type=`absolute`,q.refresh()}function ot(){try{p.add(`Custom`,ce(),50)}catch{P(T(`Maximum number of biomes reached (255), data cleansing is required`),`error`);return}G=X(),q.refresh()}function st(e){let t=+e.closest(`.biomes`).dataset.id;try{p.remove(t)}catch{return}G=X(),q.refresh()}function Q(){let e=options.map.units.area.unit===`square`?`${options.map.units.distance.unit}2`:options.map.units.area.unit,{scale:t,urbanization:n}=options.map.units.population,r=X(),i=options.map.biomes.filter(e=>!e.removed).map(e=>{let{cells:i,area:a,rural:o,urban:s}=r[e.i],l=w(o*t+s*t*n.rate);return[e.i,e.name,e.color,e.types?.join(` `)??``,`${e.habitability}%`,e.development??0,i,c(a),l]});j.download(`Biomes`,H.map(t=>t===`Area`?`Area ${e}`:t),i)}function ct(){A.show(`biomes`),i.PaintEditor.open({title:T(`Paint Biomes`),parentDialogId:V,onClose:J,items:options.map.biomes.filter(e=>!e.removed&&!p.is(e.i,`water`)).map(e=>({id:e.i,name:e.name,color:e.color})),getValue:e=>pack.cells.biome[e],filterCell:e=>l(e,pack),onApply:lt})}function lt(e){for(let[t,n]of se(e))p.setCells(t,n);e.size&&(A.draw(`biomes`),t(V)&&Y())}function ut(){p.restore(),A.draw(`biomes`),$(),Y()}function dt(){p.define(),A.draw(`biomes`),$(),t(V)&&Y()}function en(){G=[],x.destroy(`biomesEditor`),x.close(`biomeRulesEditor`)}function $(){m.regenerate(),s.collectStatistics(),A.draw(`population`,`goods`)}async function tn(e){let t=e=>options.map.biomes[e]&&!options.map.biomes[e].removed?options.map.biomes[e]:void 0;await i.CsvUpload.update(e,H,{find:t,units:[`Area`],text:[`Biome`]},(e,n)=>{let r=t(e);n.apply(`Biome`,e=>p.rename(r.i,e),r.name),n.apply(`Color`,e=>p.recolor(r.i,e),r.color),n.apply(`Types`,e=>p.setTypes(r.i,e.split(` `).filter(Boolean)),r.types?.join(` `)??``),n.apply(`Habitability`,e=>p.setHabitability(r.i,Number.parseFloat(e)),`${r.habitability}%`),n.apply(`Development`,e=>p.setDevelopment(r.i,+e),r.development??0)})&&(A.draw(`biomes`),Y())}var nn={open:J,exportCsv:Q};export{nn as BiomesEditor};