import{t as e}from"./controllers-DcUC90yF.js";import{A as t,Gn as n,Mi as r,Mn as i,N as a,Ni as o,Nn as s,Pi as c,at as l,it as u,j as d,ji as ee,jn as f,n as p,pr as m,rt as h}from"./options-model-g1quuUeT.js";import{r as g}from"./name-concepts-ROsB-IeO.js";import{n as _}from"./viewport-CaSi_67N.js";import{n as te}from"./file-name-B95gRTjS.js";import{t as v}from"./dialog-BGHaf-ct.js";import{t as y}from"./toasts-BWfgyVDa.js";import{b,p as ne}from"./common-utils-9bBtbVSY.js";import{r as re}from"./local-db-By_UYKT0.js";import{O as x,d as ie,i as S,p as C}from"./index-GMZ7MzOX.js";import{a as w,i as T}from"./node-utils-C6c-U09T.js";import{t as ae}from"./namesbase-file-C9ty4HgH.js";var E=`green`,D=`#b36b00`,O=`#b20000`;function k(e){return e<30?{label:S(`not enough`),color:O,tip:S(`Namesbase contains < 30 names - not enough to generate reasonable data`)}:e<100?{label:S(`low`),color:D,tip:S(`Namesbase contains < 100 names - not enough to generate good names`)}:e<=400?{label:S(`good`),color:E,tip:S(`Namesbase contains a reasonable number of samples`)}:{label:S(`overmuch`),color:D,tip:S(`Namesbase contains > 400 names. That is too much, try to reduce it to ~300 names`)}}var A={open:function(e,t){let n=t.map(e=>e.toLowerCase()),i=n.map(({length:e})=>e),a=x(r(Object.values(l.chainOf(n)),e=>e.length)??0),s=(e,t=`, `)=>C(e.join(t))||S(`none`),u=b(n.join(``).match(/[\u0080-￿]/gu)??[]),d=n.flatMap(e=>e.match(/[^\w\s]|(.)(?=\1)/g)??[]),f=b(d).filter(e=>d.filter(t=>t===e).length>3),p=b(n.filter((e,t)=>n.indexOf(e)!==t)),m=l.mineEndings(n).slice(0,10),h=(r(n,e=>+e.includes(` `))??0)*100,g=({label:e,color:t,tip:n})=>`<span data-tip="${n}" style="color: ${t}">(${e})</span>`,_=[[S(`Namesbase length`),`${n.length} ${g(k(n.length))}`,``],[S(`Namesbase variety`),`${a} ${g(a<15?{label:S(`low`),color:O,tip:S(`Namesbase average variety < 15 - generated names will be too repetitive`)}:a<30?{label:S(`mean`),color:D,tip:S(`Namesbase average variety < 30 - names can be too repetitive`)}:{label:S(`good`),color:E,tip:S(`Namesbase variety is good`)})}`,S(`Average number of generation variants for each key in the chain`)],[S(`Length`),`${o(i)}–${c(i)}`,``],[S(`Mean name length`),x(r(i)??0,1),``],[S(`Median name length`),ee(i)??0,``],[S(`Multi-word names`),`${x(h,1)}%`,``],[S(`Non-basic chars`),s(u,``),S(`Characters outside of Basic Latin have bad font support`)],[S(`Doubled chars`),s(f,``),S(`Characters that are frequently (more than 3 times) doubled`)],[S(`Duplicates`),s(p),``],[S(`Common endings`),s(m.map(e=>`-${e}`)),``]].map(([e,t,n])=>`<div data-tip="${n}">${e}:</div><div data-tip="${n}">${t}</div>`);v.message({id:`namesbaseAnalysis`,title:e,message:`<div style="display: grid; grid-template-columns: auto 1fr; gap: 0.3em 1em; max-width: 26em">${_.join(``)}</div>`,width:`auto`})},judgeLength:k},j=`namesbaseEditor`,oe=3,M={names:{label:S(`Names`),render:function(){return`<div class="namesbaseLists">${Object.keys(se).map(e=>{let t=`<select data-field="mode">
        <option value="chain">${S(`Generated`)}</option>
        <option value="pick">${S(`Picked`)}</option>
      </select>`;return`<div data-list="${e}">
        <div class="listHead">
          <b>${se[e]}</b> <span data-count></span>
          <span>
            ${t}
            <input data-field="min" type="number" min="1" max="100" data-tip="${S(`Min name length`)}" />
            – <input data-field="max" type="number" min="1" max="100" data-tip="${S(`Max name length`)}" />
          </span>
        </div>
        <textarea data-field="names" autocorrect="off" spellcheck="false" data-tip="${S(`Names data: a comma separated list of source names used for names generation`)}"></textarea>
      </div>`}).join(``)}</div>`},onRender:st,onChange:function(e){let t=z(),n=e.closest(`[data-list]`),r=n.dataset.list,i=q(t,r),a=e.dataset.field;if(a===`names`){let n=e.value.split(/[,\n]/).map(e=>e.trim()).filter(Boolean);r===`places`&&n.length<oe?y(S(`The names data provided is too short or incorrect`),`error`):J(t,r,n.length?{...i,names:n}:void 0)}else if(i&&a===`mode`)J(t,r,{...i,mode:e.value});else if(i){let e=Y(t,r),a=ct(n,e),o=a?.every((t,n)=>t===e[n]);if(a&&a[0]>a[1])y(S(`Minimal length cannot be greater than maximal`),`error`);else{let{length:e,...n}=i;J(t,r,a&&!o?{...n,length:a}:n)}}st()}},lexicon:{label:S(`Lexicon`),render:function(e){let t=[[`all`,S(`All`)],[`written`,S(`Written`)],[`unwritten`,S(`Not written`)],...Object.entries(N)],n=Object.keys(N).map(e=>`<h4 data-kind="${e}">${N[e]}</h4>${g(e).map(r).join(``)}`);return`<div id="namesbaseLexicon">
      <div id="namesbaseFilter">
        <input id="namesbaseSearch" type="search" placeholder="${S(`Search`)}" />
        <select id="namesbaseShown">
          ${t.map(([e,t])=>`<option value="${e}" ${e===R?`selected`:``}>${t}</option>`).join(``)}
        </select>
        <span id="namesbaseCoverage" class="muted" data-tip="${S(`Grey forms are inherited or generated`)}">${lt(e)}</span>
      </div>
      <div id="namesbaseConcepts">${n.join(``)}</div>
    </div>`;function r(t){return`<label data-concept="${t}">
        <span>${t}</span>
        <input class="notation" data-field="forms" value="${C(s.formatFormants(e.lexicon?.[t]))}"
          placeholder="${C(s.formatFormants(a.standInForms(e,t)))}" data-tip="${C(ut(e,t))}"
          autocorrect="off" autocapitalize="off" spellcheck="false" />
        <i data-example data-concept="${t}"></i>
      </label>`}},onRender:dt,onChange:function(e){let t=z(),n=e.closest(`[data-concept]`).dataset.concept,r=s.parseFormants(e.value);t.lexicon={...t.lexicon,[n]:r},r.length||delete t.lexicon[n],Object.keys(t.lexicon).length||delete t.lexicon,e.value=s.formatFormants(r),e.dataset.tip=ut(t,n),T(`namesbaseCoverage`).textContent=lt(t)}},patterns:{label:S(`Patterns`),render:function(e){let n={...e,patterns:{},settled:void 0},r=m.map(([t,r])=>`<h4>${t}</h4>${r.map(([t,r])=>{let{weight:i,templates:o}=e.patterns?.[t]??{},c=`<input data-field="weight" data-pattern="${t}" type="number" min="0" value="${i??``}"
          placeholder="${a.patternWeight(n,t)}" data-tip="${S(`Weight`)}" />`;return`<span data-tip="${r}">${t}</span>
        ${t===`proper`||t===`description`?`<span></span>`:c}
        <input class="notation" data-field="templates" data-pattern="${t}" value="${C(s.formatTemplates(o))}"
          placeholder="${C(s.formatTemplates(a.templatesOf(n,t)))}" autocorrect="off" spellcheck="false"
          data-tip="${S(`Templates, commas between`)}" />
        <i data-example data-pattern="${t}"></i>`}).join(``)}`),i=e=>e===void 0?``:Math.round(e*100);return`<div class="namesbasePatterns">${r.join(``)}</div>
    <div class="namesbaseShares">
      <span>${S(`Name length`)}:</span>
      <span>
        <input data-field="min" type="number" min="1" max="100" value="${e.length[0]}" data-tip="${S(`Min name length`)}" />
        – <input data-field="max" type="number" min="1" max="100" value="${e.length[1]}" data-tip="${S(`Max name length`)}" />
      </span>
      <span>${S(`Names ending in the burg's group`)}:</span>
      <span><input data-field="settled" type="number" min="0" max="100" value="${i(e.settled)}" placeholder="${i(t.settledShare(n))}" /> %</span>
      <span data-tip="${S(`Empty: by the sizes of the two lists`)}">${S(`Founders who are women`)}:</span>
      <span><input data-field="female" type="number" min="0" max="100" value="${i(e.patterns?.[`owner-generic`]?.female)}" placeholder="${i(f.femaleFounders(n))}" /> %</span>
    </div>`},onChange:function(e){let t=z(),{field:n,pattern:r}=e.dataset,i=e.value===``?void 0:Math.max(Math.round(+e.value),0),a=i===void 0?void 0:Math.min(i,100),o=a===void 0?void 0:a/100;if(n===`min`||n===`max`){let e=ct(T(`namesbasePane`),t.length)??t.length;e[0]>e[1]?y(S(`Minimal length cannot be greater than maximal`),`error`):t.length=e;for(let[e,n]of[`min`,`max`].entries())Z(n,String(t.length[e]))}else if(n===`settled`)t.settled=o,o===void 0&&delete t.settled,e.value=String(a??``);else if(n===`female`)X(t,`owner-generic`,{female:o}),e.value=String(a??``);else if(n===`weight`)X(t,r,{weight:i}),e.value=String(i??``);else{let n=s.parseTemplates(e.value);X(t,r,{templates:n.length?n:void 0}),e.value=s.formatTemplates(n)}}},rules:{label:S(`Rules`),render:function(e){let t=a.grammarOf({...e,grammar:void 0}),n=f.joiningOf({...e,joining:void 0}).join(`, `);return`<div id="namesbaseRulesPane">
      <h4 data-tip="${S(`Regex rewrites, applied in order`)}">${S(`Sound rules`)}</h4>
      <h4 data-tip="${S(`Noun classes, endings and form rules`)}">${S(`Grammar`)}</h4>
      <textarea class="notation" data-field="rules" autocorrect="off" spellcheck="false">${C(s.formatRules(e.rules))}</textarea>
      <textarea class="notation" data-field="grammar" autocorrect="off" spellcheck="false" placeholder="${C(s.formatGrammar(t))}">${C(s.formatGrammar(e.grammar))}</textarea>
      <div>
        <label data-tip="${S(`Populate with letters that can be used twice in a row (geminates)`)}">${S(`Doubled letters`)}:
          <input data-field="doubled" class="notation" style="width: 10em" value="${C(i.getDoubles(e))}" autocorrect="off" spellcheck="false" /></label>
        <label data-tip="${S(`Words that stay lowercase between others, commas between: -sur- only between dashes, d' cut short before the next word`)}">${S(`Joining words`)}:
          <input data-field="joining" class="notation" style="width: 14em" value="${C(e.joining?.join(`, `)??``)}" placeholder="${C(n)}" autocorrect="off" spellcheck="false" /></label>
        <label data-tip="${S(`Put + where parts join`)}">${S(`Try a name`)}:
          <input id="namesbaseTry" class="notation" style="width: 12em" placeholder="novo+gorod" autocorrect="off" spellcheck="false" />
          <b id="namesbaseTried"></b></label>
      </div>
    </div>`},onChange:function(e){let t=z(),{field:n}=e.dataset;if(n===`rules`){let n=s.parseRules(e.value),r=n.filter(({match:e})=>!ie(e,`gu`)).map(({match:e})=>e);r.length&&y(S(`Rules that are no valid regex are skipped: {{rules}}`,{rules:r.join(`, `)}),`error`),t.rules=n,Z(`doubled`,i.getDoubles(t))}else if(n===`grammar`)t.grammar=s.parseGrammar(e.value),t.grammar||delete t.grammar;else if(n===`joining`){let n=e.value.split(`,`).flatMap(e=>e.trim().toLowerCase()||[]);n.length?t.joining=n:delete t.joining}else i.setDoubles(t,e.value),Z(`rules`,s.formatRules(t.rules));Q()}}},se={places:S(`Places`),waters:S(`Rivers and lakes`),male:S(`Male names`),female:S(`Female names`)},N={settlement:S(`Settlements`),generic:S(`Places`),modifier:S(`Modifiers`),numeral:S(`Numerals`),land:S(`Lands`)},P=``,F=!1,I=0,L=`names`,R=`all`;function ce(){P=``,v.destroy(j)}var z=()=>f.find(P),B=()=>!F&&f.isShipped(z()),le=`<style>
  #namesbaseLayout { display: flex; flex-direction: column; gap: 0.4em; height: 100%; width: auto; }
  #namesbaseHead { display: grid; grid-template-columns: auto 12em auto 12em 1fr; gap: 0.3em 0.5em; align-items: center; flex-shrink: 0; }
  #namesbaseHead > input, #namesbaseHead > select { width: 100%; }
  #namesbaseHead > #namesbaseDescription { grid-column: 2 / -1; }
  #namesbaseLock { display: flex; flex-wrap: wrap; gap: 0.3em 0.6em; align-items: center; flex-shrink: 0; }
  #namesbaseLock[hidden] { display: none; }
  #namesbaseCultures { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: italic; color: #666; }
  #namesbaseMain { display: grid; grid-template-columns: 1fr 18em; gap: 0.8em; flex: 1; min-height: 0; }
  #namesbaseWork { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
  #namesbaseTabs { flex-shrink: 0; border-bottom: 0; gap: 2px; }
  #namesbaseTabs > button { padding: 0.4em; transition: none; }
  #namesbaseTabs > button:not(.active, :hover) { background: #e3dee3; color: #333; }
  #namesbasePane { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding-top: 0.4em; }
  #namesbasePane textarea { resize: none; line-height: 1.4; }
  #namesbasePane .notation { font-family: var(--monospace); font-size: 0.95em; }
  #namesbasePane input[type="number"] { width: 3.6em; }
  #namesbasePane h4 { margin: 0; font-size: 1em; }
  #namesbasePane .muted, #namesbaseSamples i { color: #666; }
  #namesbaseSide { display: flex; flex-direction: column; min-height: 0; padding-left: 0.8em; border-left: 1px solid #ccc; }
  #namesbaseSideHead { display: flex; justify-content: space-between; padding: 0.4em; margin-bottom: 0.4em; background: #e3dee3; }
  #namesbaseSamples { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; line-height: 1.5; padding-right: 0.3em; user-select: text; }
  #namesbaseSamples h4 { margin: 0.5em 0 0; font-size: 1em; }
  #namesbaseSamples h4:first-child { margin-top: 0; }
  #namesbaseSamples .named { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 0.6em; }
  #namesbaseFooter { display: flex; gap: 3px; flex-shrink: 0; }
  .namesbaseLists { display: grid; grid-template: 1fr 1fr 1fr / 3fr 2fr; gap: 0.5em 0.8em; height: 100%; }
  .namesbaseLists > div { display: flex; flex-direction: column; min-height: 4.5em; }
  .namesbaseLists > div:first-child { grid-row: 1 / -1; }
  .namesbaseLists textarea { flex: 1; min-height: 0; }
  .namesbaseLists .listHead { display: flex; flex-wrap: wrap; align-items: center; gap: 0.1em 0.4em; margin-bottom: 0.2em; }
  .namesbaseLists .listHead > span:last-child { margin-left: auto; white-space: nowrap; }
  #namesbaseLexicon { display: flex; flex-direction: column; height: 100%; }
  #namesbaseFilter { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4em; margin-bottom: 0.4em; }
  #namesbaseFilter > input { flex: 0 1 12em; min-width: 6em; }
  #namesbaseFilter > span { margin-left: auto; }
  #namesbaseConcepts { flex: 1; min-height: 8em; overflow-y: auto; scrollbar-width: thin; }
  #namesbaseConcepts > label { display: grid; grid-template-columns: 6.5em 1fr 10em; gap: 0.5em; align-items: center; margin-bottom: 2px; }
  #namesbaseConcepts > [hidden] { display: none; }
  #namesbaseConcepts > h4 { position: sticky; top: 0; padding: 0.2em 0; background: #f3f4f7; }
  .namesbasePatterns { display: grid; grid-template-columns: 9em 3.6em minmax(0, 1fr) 12em; gap: 2px 0.5em; align-items: center; }
  .namesbasePatterns > input.notation { width: 100%; min-width: 0; }
  .namesbasePatterns > h4 { grid-column: 1 / -1; margin-top: 0.5em !important; }
  .namesbaseShares { display: grid; grid-template-columns: auto 1fr; gap: 0.3em 0.8em; align-items: center; margin-top: 1em; }
  #namesbaseRulesPane { display: grid; grid-template: auto 1fr auto / 1fr 1fr; gap: 0.3em 0.8em; height: 100%; }
  #namesbaseRulesPane > div:last-child { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 0.3em 1.2em; }
  #namesbaseRulesPane textarea { min-height: 8em; white-space: pre; }
  #namesbaseConcepts i, .namesbasePatterns i { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (max-width: 700px) {
    #namesbaseMain { grid-template-columns: 1fr; grid-template-rows: 1fr 9em; }
    #namesbaseSide { padding: 0.3em 0 0; border-left: 0; border-top: 1px solid #ccc; }
    #namesbaseHead { grid-template-columns: auto 1fr; }
    #namesbaseHead > #namesbaseCultures { grid-column: 1 / -1; }
    .namesbaseLists { grid-template: none / 1fr; height: auto; }
    .namesbaseLists > div:first-child { grid-row: auto; }
    .namesbaseLists textarea { min-height: 6em; }
    #namesbaseConcepts > label { grid-template-columns: 5.5em 1fr; }
    #namesbaseConcepts > label > i { grid-column: 2; }
    .namesbasePatterns { grid-template-columns: 8em 3.6em minmax(0, 1fr); }
    .namesbasePatterns > i { grid-column: 3; }
    #namesbaseRulesPane { display: flex; flex-direction: column; }
  }
</style>`;function ue(t){v.destroy(j);let n=Object.entries(M).map(([e,{label:t}])=>`<button class="options" data-tab="${e}">${t}</button>`),r=`<div id="${j}" class="dialog stable">
      ${le}
      <div id="namesbaseLayout" data-no-clipped-tip>
        <div id="namesbaseHead">
          <b>${S(`Name`)}:</b>
          <input id="namesbaseName" autocorrect="off" spellcheck="false" />
          <b>${S(`Extends`)}:</b>
          <select id="namesbaseExtends" data-tip="${S(`Fills in what this base lacks`)}"></select>
          <div id="namesbaseCultures"></div>
          <b>${S(`Description`)}:</b>
          <input id="namesbaseDescription" autocorrect="off" spellcheck="false" />
        </div>
        <div id="namesbaseLock">
          <span>${S(`A built-in namesbase is improved with each app update`)}</span>
          <button id="namesbaseEditCopy">${S(`Edit a copy`)}</button>
          <button id="namesbaseEditAnyway">${S(`Edit anyway`)}</button>
        </div>
        <div id="namesbaseMain">
          <div id="namesbaseWork">
            <div id="namesbaseTabs" class="tab">${n.join(``)}</div>
            <div id="namesbasePane"></div>
          </div>
          <div id="namesbaseSide">
            <div id="namesbaseSideHead"><b>${S(`Examples`)}</b><span id="namesbaseRoll" data-tip="${S(`Examples. Click to re-generate`)}" class="icon-shuffle pointer"></span></div>
            <div id="namesbaseSamples"></div>
          </div>
        </div>
        <div id="namesbaseFooter">
          <button id="namesbaseAnalyze" data-tip="${S(`Analyze namesbase to get a validity and quality overview`)}" class="icon-flask"></button>
          <button id="namesbaseCopy" data-tip="${S(`Duplicate`)}" class="icon-clone"></button>
          <button id="namesbaseDownload" data-tip="${S(`Download`)}" class="icon-download"></button>
          <button id="namesbaseReset" data-tip="${S(`Restore default namesbase`)}" class="icon-retweet"></button>
          <button id="namesbaseOverview" data-tip="${S(`Namesbases Overview`)}" class="icon-list-bullet"></button>
          <button id="namesbaseWiki" data-tip="${S(`Open the wiki page`)}" class="icon-info"></button>
        </div>
      </div>
    </div>`;T(`dialogs`).insertAdjacentHTML(`beforeend`,r),T(`namesbaseName`).addEventListener(`change`,rt),T(`namesbaseExtends`).addEventListener(`change`,at),T(`namesbaseDescription`).addEventListener(`change`,it),T(`namesbaseTabs`).addEventListener(`click`,de),T(`namesbasePane`).addEventListener(`change`,et),T(`namesbasePane`).addEventListener(`input`,tt),T(`namesbaseRoll`).addEventListener(`click`,nt),T(`namesbaseAnalyze`).addEventListener(`click`,()=>A.open(z().name,z().places.names)),T(`namesbaseCopy`).addEventListener(`click`,$),T(`namesbaseEditCopy`).addEventListener(`click`,$),T(`namesbaseEditAnyway`).addEventListener(`click`,en),T(`namesbaseDownload`).addEventListener(`click`,tn),T(`namesbaseReset`).addEventListener(`click`,nn),T(`namesbaseOverview`).addEventListener(`click`,()=>void e.NamesbasesOverview.open()),T(`namesbaseWiki`).addEventListener(`click`,()=>ne(`Names`)),V(t)}function V(e){T(`namesbaseName`).value=e.name,T(`namesbaseDescription`).value=e.description??``;let t=f.sorted(f.all.filter(({id:t})=>t!==e.id)),n=T(`namesbaseExtends`);n.replaceChildren(new Option(S(`none`),``),...t.map(({id:e,name:t})=>new Option(t,e))),n.value=e.extends??``;let r=pack.cultures.filter(t=>!t.removed&&t.base===e.id),i=T(`namesbaseCultures`);i.textContent=`${S(`Cultures`)}: ${r.map(({name:e})=>e).join(`, `)||S(`none`)}`,i.dataset.tip=i.textContent,T(`namesbaseLock`).hidden=!B(),H(),G()}function de({target:e}){let{tab:t}=e.dataset;t&&(L=t,H())}function H(){for(let e of T(`namesbaseTabs`).querySelectorAll(`[data-tab]`))e.classList.toggle(`active`,e.dataset.tab===L);let{render:e,onRender:t}=M[L],n=T(`namesbasePane`);n.innerHTML=e(z()),n.scrollTop=0,t?.(),function(){let e=B(),t=T(j).querySelectorAll(`#namesbaseName, #namesbaseDescription, #namesbaseExtends, #namesbasePane [data-field]`);for(let n of t)n instanceof HTMLSelectElement?(e||n.id)&&(n.disabled=e):n.readOnly=e}(),K()}function et({target:e}){let t=e;t.dataset.field&&(f.edit(P),M[L].onChange(t),U())}function tt({target:e}){let{id:t}=e;t===`namesbaseSearch`||t===`namesbaseShown`?dt():t===`namesbaseTry`&&Q()}function U(){f.dropUnchanged(P),p.save(),G(),K(),w(`namesbasesOverview`)&&e.NamesbasesOverview.refresh()}var W=(e,t)=>n(`${P}|${I}|${e}`,t);function G(){let e=z(),n=(e,t,n)=>Array.from({length:e},(e,r)=>W(`${t}${r}`,n)),r=({name:e,meaning:t})=>`<div class="named"><span>${C(e)}</span><i>${t.pattern===`proper`?``:C(d.gloss(t))}</i></div>`,i=e=>()=>C(e()),a=[[S(`Burgs`),n(9,`burg`,()=>r(t.sample(e))).join(``)],[S(`Lands`),n(4,`land`,()=>r(t.sampleLand(e))).join(``)],[S(`Rivers and lakes`),n(5,`water`,i(()=>h.getWater(e.id))).join(`, `)],[S(`Personal names`),n(5,`person`,i(()=>h.getPerson(e.id))).join(`, `)],[S(`Names without meaning`),n(5,`plain`,i(()=>h.getBase(e.id))).join(`, `)]];T(`namesbaseSamples`).innerHTML=a.map(([e,t])=>`<h4>${e}</h4>${t}`).join(``),T(`namesbaseReset`).disabled=!f.isChanged(e)}function nt(){I++,G(),K()}function K(){let e=z();for(let n of T(`namesbasePane`).querySelectorAll(`[data-example]`)){if(n.closest(`[hidden]`))continue;let{concept:r,pattern:i}=n.dataset,{name:a,meaning:o}=W(`${r}|${i}`,()=>t.sample(e,{concept:r,pattern:i}));n.textContent=a,n.dataset.tip=`${a}: ${d.gloss(o)}`}}function rt(){let e=f.edit(P);e.name=this.value=this.value.trim()||e.name,U()}function it(){let e=f.edit(P);e.description=this.value.trim(),e.description||delete e.description,U()}async function at(){let e=f.edit(P);this.value?e.extends=this.value:delete e.extends,await f.load([e.id]),w(j)&&(H(),U())}function q(e,t){return t===`places`||t===`waters`?e[t]:e.people?.[t]}function J(e,t,n){t===`places`?e.places=n:t===`waters`?e.waters=n:e.people={...e.people,[t]:n},e.waters||delete e.waters,e.people?.male||delete e.people?.male,e.people?.female||delete e.people?.female,e.people&&!Object.keys(e.people).length&&delete e.people}function Y(e,t){return t===`male`||t===`female`?u:t===`waters`?f.placeLength(e):e.length}function ot(e,t){if(t===`places`)return``;let n=t!==`waters`;if(n&&e.people)return``;let r={...e,waters:void 0,people:void 0},i=f.lineage(r).find(e=>n?e.people:e.waters);return i?S(`Taken from {{- base}}`,{base:i.name}):S(`Place names stand in`)}function st(){let e=z();for(let t of T(`namesbasePane`).querySelectorAll(`[data-list]`)){let n=t.dataset.list,r=q(e,n),[i,a]=Y(e,n);for(let o of t.querySelectorAll(`[data-field]`)){let{field:t}=o.dataset;o.value=t===`names`?r?.names.join(`, `)??``:t===`mode`?r?.mode??`chain`:String(r?.length?.[t===`min`?0:1]??``),o instanceof HTMLTextAreaElement?o.placeholder=ot(e,n):o.disabled=!r,o instanceof HTMLInputElement&&(o.placeholder=String(t===`min`?i:a))}let o=t.querySelector(`[data-count]`),s=r&&r.mode!==`pick`?A.judgeLength(r.names.length):void 0;o.textContent=String(r?.names.length??0),o.style.color=s?.color??`#666`,o.dataset.tip=s?.tip??``}}function ct(e,t){let[n,r]=[`min`,`max`].map(t=>e.querySelector(`[data-field="${t}"]`).value);return n||r?[+(n||t[0]),+(r||t[1])]:void 0}function lt(e){let t=Object.keys(N).flatMap(g).length;return S(`Concepts written: {{written}} of {{all}}`,{written:a.writtenConcepts(e).size,all:t})}function ut(e,t){let n=a.derivedForms(e,t,e.lexicon?.[t]??[]);return n.length?S(`Made by the grammar: {{- forms}}`,{forms:s.formatFormants(n)}):``}function dt(){let e=z(),t=T(`namesbaseSearch`).value.trim().toLowerCase();R=T(`namesbaseShown`).value;let n=a.writtenConcepts(e),r=T(`namesbaseConcepts`);for(let e of Object.keys(N)){let i=!1;for(let a of g(e)){let o=r.querySelector(`label[data-concept="${a}"]`),s=o.querySelector(`input`).value;o.hidden=R!==`all`&&R!==e&&R!==(n.has(a)?`written`:`unwritten`)||!`${a} ${s}`.toLowerCase().includes(t),i||=!o.hidden}r.querySelector(`h4[data-kind="${e}"]`).hidden=!i}K()}function X(e,t,n){let r=Object.entries({...e.patterns?.[t],...n}).filter(([,e])=>e!==void 0),{[t]:i,...a}=e.patterns??{};e.patterns=r.length?{...e.patterns,[t]:Object.fromEntries(r)}:a,Object.keys(e.patterns).length||delete e.patterns}function Z(e,t){T(`namesbasePane`).querySelector(`[data-field="${e}"]`).value=t}function Q(){let e=z(),t=T(`namesbaseTry`).value.trim().toLowerCase(),n=t=>t.length<=e.length[1],r=f.rulesOf(e),a=r.map(()=>0),o=t.includes(`+`)?i.join(t,r,{rolls:a,fits:n}):i.apply(t,r);T(`namesbaseTried`).textContent=f.capitalize(o,e)}function $(){let e=z(),t=f.copy(e,`${e.name} copy`);P=t.id,V(t),U(),T(`namesbaseName`).select()}function en(){v.confirm({title:S(`Edit anyway`),message:S(`Your version will replace the built-in one and get no updates until restored`),confirm:S(`Edit anyway`),onConfirm:()=>{w(j)&&(F=!0,V(z()))}})}function tn(){let e=z();re(ae.format([e]),`${te(`Namesbase ${e.name}`)}.json`,`application/json`)}function nn(){v.confirm({title:S(`Restore default data`),message:S(`Are you sure you want to restore default namesbase?`),confirm:S(`Restore`),onConfirm:async()=>{let e=P;await f.reset(e),p.save(),P===e&&(f.isChanged(z())?y(S(`Cannot load a namesbase`),`error`):(F=!1,V(z()),U()))}})}var rn={open:async function(e){if(options.app.mode)return;let t=f.all[e];if(!t)return;await f.load([t.id]);let n=f.find(t.id);n?(v.closeAll(`#${j}, .stable`),w(j)?.querySelector(`:focus`)?.blur(),P=n.id,F=!1,ue(n),v.open(j,{title:S(`Namesbase Editor`),resizable:!0,width:Math.min(_.width*.94,960),height:Math.min(_.height*.75,640),position:{my:`center`,at:`center`,of:`svg`},onClose:ce})):y(S(`Namesbase {{base}} is not defined`,{base:t.name}),`error`)}};export{rn as NamesbaseEditor};