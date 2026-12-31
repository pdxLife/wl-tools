import{B as e,E as t,a as n,f as r,i,n as a}from"./node-utils-C6c-U09T.js";import{t as o}from"./controllers-DcUC90yF.js";import{n as s}from"./military-generator-DMKKKrqo.js";import{l as c}from"./prosperity-BKfe9dMh.js";import{Nt as l,Pr as u,Pt as d,j as f,nt as p,xn as m,z as h}from"./options-model-g1quuUeT.js";import{n as g}from"./stability-BCilGR6i.js";import{Bt as _,c as v,ct as y,lt as b,pt as x,s as S,st as ee,t as C}from"./layers-BfH8EJ-D.js";import{t as w}from"./csv-bLe8LWIh.js";import{H as te,T as ne,f as re,o as ie,s as ae,t as oe,v as se,x as ce,y as le}from"./app-qdxBEmce.js";import{t as ue}from"./development-view-BqTjg-2n.js";import{a as de,i as et,o as tt,r as nt,t as T}from"./dialog-BGHaf-ct.js";import{t as rt}from"./highlighting-DHSH80VR.js";import{t as E}from"./state-BSYQvKgg.js";import{F as it,M as at,a as ot,b as st,i as D}from"./economy-view-C500Zfqm.js";import{t as ct}from"./annex-mode-C6dG6yf8.js";import{t as lt}from"./camera-8e9lhl30.js";import{i as ut,n as dt}from"./highlight-BtqIHuy5.js";import{t as en}from"./map-pointer-Cf6zH0Xs.js";import{t as O}from"./status-line-2RqaakxJ.js";import{t as k}from"./toasts-BWfgyVDa.js";import{b as A,v as tn}from"./common-utils-9bBtbVSY.js";import{c as nn,v as rn}from"./color-utils-CgffuQww.js";import{O as j,f as M,i as N,k as P,r as F}from"./index-GMZ7MzOX.js";import{r as an,t as on}from"./stratify-DjbTggTI.js";import{n as I,t as L}from"./constant-CUk6ox2a.js";function sn(e){e.x0=Math.round(e.x0),e.y0=Math.round(e.y0),e.x1=Math.round(e.x1),e.y1=Math.round(e.y1)}function cn(e,t,n,r,i){for(var a=e.children,o,s=-1,c=a.length,l=e.value&&(r-t)/e.value;++s<c;)o=a[s],o.y0=n,o.y1=i,o.x0=t,o.x1=t+=o.value*l}function ln(e,t,n,r,i){for(var a=e.children,o,s=-1,c=a.length,l=e.value&&(i-n)/e.value;++s<c;)o=a[s],o.x0=t,o.x1=r,o.y0=n,o.y1=n+=o.value*l}function un(e,t,n,r,i,a){for(var o=[],s=t.children,c,l,u=0,d=0,f=s.length,p,m,h=t.value,g,_,v,y,b,x,S;u<f;){p=i-n,m=a-r;do g=s[d++].value;while(!g&&d<f);for(_=v=g,x=Math.max(m/p,p/m)/(h*e),S=g*g*x,b=Math.max(v/S,S/_);d<f;++d){if(g+=l=s[d].value,l<_&&(_=l),l>v&&(v=l),S=g*g*x,(y=Math.max(v/S,S/_))>b){g-=l;break}b=y}o.push(c={value:g,dice:p<m,children:s.slice(u,d)}),c.dice?cn(c,n,r,i,h?r+=m*g/h:a):ln(c,n,r,h?n+=p*g/h:i,a),h-=g,u=d}return o}var dn=(function e(t){function n(e,n,r,i,a){un(t,e,n,r,i,a)}return n.ratio=function(t){return e((t=+t)>1?t:1)},n})((1+Math.sqrt(5))/2);function er(){var e=dn,t=!1,n=1,r=1,i=[0],a=L,o=L,s=L,c=L,l=L;function u(e){return e.x0=e.y0=0,e.x1=n,e.y1=r,e.eachBefore(d),i=[0],t&&e.eachBefore(sn),e}function d(t){var n=i[t.depth],r=t.x0+n,u=t.y0+n,d=t.x1-n,f=t.y1-n;d<r&&(r=d=(r+d)/2),f<u&&(u=f=(u+f)/2),t.x0=r,t.y0=u,t.x1=d,t.y1=f,t.children&&(n=i[t.depth+1]=a(t)/2,r+=l(t)-n,u+=o(t)-n,d-=s(t)-n,f-=c(t)-n,d<r&&(r=d=(r+d)/2),f<u&&(u=f=(u+f)/2),e(t,r,u,d,f))}return u.round=function(e){return arguments.length?(t=!!e,u):t},u.size=function(e){return arguments.length?(n=+e[0],r=+e[1],u):[n,r]},u.tile=function(t){return arguments.length?(e=an(t),u):e},u.padding=function(e){return arguments.length?u.paddingInner(e).paddingOuter(e):u.paddingInner()},u.paddingInner=function(e){return arguments.length?(a=typeof e==`function`?e:I(+e),u):a},u.paddingOuter=function(e){return arguments.length?u.paddingTop(e).paddingRight(e).paddingBottom(e).paddingLeft(e):u.paddingTop()},u.paddingTop=function(e){return arguments.length?(o=typeof e==`function`?e:I(+e),u):o},u.paddingRight=function(e){return arguments.length?(s=typeof e==`function`?e:I(+e),u):s},u.paddingBottom=function(e){return arguments.length?(c=typeof e==`function`?e:I(+e),u):c},u.paddingLeft=function(e){return arguments.length?(l=typeof e==`function`?e:I(+e),u):l},u}var R=`provincesEditor`,z={my:`right top`,at:`right-10 top+10`,of:`svg`},B,V=[],H=[`Id`,`Province`,`Meaning`,`Full Name`,`Form`,`State`,`Color`,`Capital`,`Area`,`Total Population`,`Rural Population`,`Urban Population`,`Burgs`,`Tags`],U=e=>l(e.area);function tr(e,t=g.getProvince(e.i)?.province){let n=pack.states[e.state];return t&&n?c.ofProvince(n,t,n.economy.collected):null}function nr(e){let t=s.ofProvince(e.i)?.prosperity,n=t==null?`<div data-tip="${D.noData()}" class="placeholder" data-col="prosperity"></div>`:`<div data-tip="${F(at(t),N(`Click to open the province's economy`))}" class="provinceEconomy pointer" data-col="prosperity">${it(t)}</div>`,r=g.getProvince(e.i),i=r?tr(e,r.province):null;return!r||i===null?`${n}<div data-tip="${D.noData()}" class="placeholder" data-col="corruption"></div><div class="placeholder" data-col="stability"></div>`:`${n}
      <div data-tip="${F(D.corruption(),N(`Click to open the province's economy`))}" class="provinceEconomy pointer" data-col="corruption">${j(i)}%</div>
      <div data-tip="${F(D.stability(),N(`Click to open the stability overview`))}" class="provinceStability pointer" data-col="stability">${j(r.stability*100)}%</div>`}var W=e=>j(e.rural*options.map.units.population.scale+e.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),G=[{key:`color`,width:`1.2em`,permanent:!0},{key:`name`,label:N(`Province`),width:`7em`,permanent:!0,sortBy:e=>e.name||``,sortType:`alpha`},{key:`emblem`,width:`1.4em`},{key:`form`,label:N(`Form`),width:`7em`,mobileHidden:!0,sortBy:e=>e.formName||``,sortType:`alpha`},{key:`capital`,label:N(`Capital`),width:`7em`,sortBy:e=>e.burg&&pack.burgs[e.burg]?.name||``,sortType:`alpha`},{key:`state`,label:N(`State`),width:`7em`,permanent:!0,sortBy:e=>pack.states[e.state]?.name||``,sortType:`alpha`},{key:`burgs`,label:N(`Burgs`),width:`5em`,mobileHidden:!0,sortBy:e=>e.burgs?.length||0},{key:`area`,label:N(`Area`),width:`7em`,mobileHidden:!0,defaultSort:`desc`,sortBy:U},{key:`population`,label:N(`Population`),width:`6em`,sortBy:W},{key:`prosperity`,label:N(`Prosperity`),width:`6em`,mobileHidden:!0,tip:F(D.prosperity(),N(`Click a value to open the province's economy`)),sortBy:e=>s.ofProvince(e.i)?.prosperity??-1},{key:`corruption`,label:N(`Corruption`),width:`6em`,hidden:!0,tip:D.corruption(),sortBy:e=>tr(e)??-1},{key:`stability`,label:N(`Stability`),width:`6em`,mobileHidden:!0,tip:F(D.stability(),N(`Click a value to open the stability overview`)),sortBy:e=>g.getProvince(e.i)?.stability??-1},{key:`development`,label:N(`Development`),width:`7.5em`,hidden:!0,mobileHidden:!0,tip:N(`Development: the people's average technology, 0–100, and its era`),sortBy:e=>V[e.i]??-1},{key:`tags`,label:N(`Tags`),width:`10em`,hidden:!0,sortBy:e=>m.format(e.tags),sortType:`alpha`},{key:`note`,width:`1.1em`},{key:`atlas`,width:`1.1em`},{key:`independence`,width:`1.1em`},{key:`locate`,width:`1.1em`},{key:`focus`,width:`1.1em`},{key:`lock`,width:`1.1em`},{key:`remove`,width:`1.4em`,permanent:!0}],K=et({dialogId:R,getData:Y,onUpdate:function(t){let n=i(`provincesBodySection`),r=` ${d()}`,a=t.all.reduce((e,t)=>({area:e.area+U(t),population:e.population+W(t),burgs:e.burgs+t.burgs.length}),{area:0,population:0,burgs:0}),o=n.dataset.type===`percentage`,s=t.rows.map(t=>{let n=U(t),i=t.rural*options.map.units.population.scale,s=t.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate,c=W(t),l=F(`${N(`Total population`)}: ${P(c)}`,`${N(`Rural population`)}: ${P(i)}`,`${N(`Urban population`)}: ${P(s)}`),u=pack.states[t.state].name,d=t.burg&&t.burg!==pack.states[t.state].capital,f=e(`#deftemp`).select(`#fog #focusProvince${t.i}`).size();return x.trigger(`provinceCOA${t.i}`,t.coa),`<div class="states" data-id=${t.i}>
      <fill-box data-col="color" fill="${t.color}"></fill-box>
      <input data-col="name" data-tip="${F(N(`Name`),N(`Click to change`))}" class="name pointer" value="${t.name}" readonly />
      <svg data-col="emblem" data-tip="${N(`Edit Emblem`)}" class="coaIcon pointer" viewBox="0 0 200 200"><use href="#provinceCOA${t.i}"></use></svg>
      <input data-col="form" data-tip="${F(N(`Form name`),N(`Click to change`))}" class="name pointer" value="${t.formName}" readonly />
      <div data-col="capital">
        <span data-tip="${F(N(`Province capital`),N(`Click to zoom`))}" class="icon-star-empty pointer ${t.burg?``:`placeholder`}"></span>
        <select data-tip="${F(N(`Province capital`),N(`Click to select from burgs within the state`),N(`No capital means the province is governed from the state capital`))}" class="cultureBase ${t.burgs.length?``:`placeholder`}">${t.burgs.length?function(e,t){let n=``;return e.forEach(e=>{n+=`<option ${e===t?`selected`:``} value="${e}">${pack.burgs[e].name}</option>`}),n}(t.burgs,t.burg):``}</select>
      </div>
      <input data-col="state" data-tip="${N(`Province owner`)}" class="provinceOwner" value="${u}" disabled>
      <div data-col="burgs">
        <span data-tip="${N(`Click to overview province burgs`)}" class="icon-dot-circled pointer"></span>
        <span data-tip="${N(`Number of burgs`)}" class="provinceBurgs">${o?`${j(a.burgs?t.burgs.length/a.burgs*100:0)}%`:t.burgs.length}</span>
      </div>
      <div data-col="area">
        <span data-tip="${N(`Province area`)}" class="icon-map-o" style="padding-right: 4px"></span>
        <span data-tip="${N(`Province area`)}" class="biomeArea">${o?`${j(a.area?n/a.area*100:0)}%`:P(n)+r}</span>
      </div>
      <div data-col="population">
        <span data-tip="${l}" class="icon-male"></span>
        <span data-tip="${l}" class="culturePopulation">${o?`${j(a.population?c/a.population*100:0)}%`:P(c)}</span>
      </div>
      ${nr(t)}
      ${V[t.i]===void 0?`<div class="placeholder" data-col="development"></div>`:`<div data-tip="${ue(V[t.i])}" data-col="development">${j(V[t.i])}</div>`}
      <div data-col="tags">
        <input
          data-tip="${N(`Tags (comma-separated)`)}"
          class="provinceTags"
          value="${m.format(t.tags)}"
          placeholder="${N(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      ${ce(N(`Edit free text notes (legend)`))}
      <span data-col="atlas" data-tip="${N(`Export Atlas page`)}" class="icon-print pointer"></span>
      <span data-col="independence" data-tip="${N(`Declare province independence (turn non-capital province with burgs into a new state)`)}" class="icon-flag-empty ${d?``:`placeholder`}"></span>
      <span data-col="locate" data-tip="${N(`Locate on map`)}" class="icon-target"></span>
      <span data-col="focus" data-tip="${N(`Toggle province focus`)}" class="icon-pin ${f?``:` inactive`}"></span>
      <span data-col="lock" data-tip="${N(`Lock`)}" class="icon-lock${t.lock?``:`-open`}"></span>
      <span data-col="remove" data-tip="${N(`Remove`)}" class="icon-trash-empty"></span>
    </div>`}).join(``);n.querySelectorAll(`:scope > .states`).forEach(e=>{e.remove()}),n.insertAdjacentHTML(`beforeend`,s),i(`provincesFooterNumber`).innerHTML=String(t.all.length),i(`provincesFooterBurgs`).innerHTML=String(a.burgs),i(`provincesFooterArea`).innerHTML=t.all.length?P(a.area/t.all.length)+r:`0${r}`,i(`provincesFooterPopulation`).innerHTML=t.all.length?P(a.population/t.all.length):`0`,i(`provincesFooterArea`).dataset.area=String(a.area),i(`provincesFooterPopulation`).dataset.population=String(a.population),tt(i(`provincesFooter`),t,K.goto),n.querySelectorAll(`div.states`).forEach(e=>{e.addEventListener(`mouseenter`,lr),e.addEventListener(`mouseleave`,X)}),n.querySelectorAll(`input.provinceTags`).forEach(e=>{e.addEventListener(`change`,cr)}),T.update(R,{width:`fit-content`,position:z})}});function rr(){options.app.mode||(B=E.get(R,`filters`,()=>({stateId:1,search:``})),T.closeAll(`#provincesEditor, .stable`),C.show(`provinces`,`borders`),C.hide(`states`,`cultures`),ar(),q(),T.open(`provincesEditor`,{title:N(`Provinces Editor`),width:`fit-content`,onClose:sa,position:z,onRefresh:q}))}function ir(){B.search=i(`provincesSearch`).value,E.set(R,`filters`,B),K.reset()}function ar(){T.destroy(`provincesEditor`);let t=`<div id="provincesEditor" class="dialog stable editorDialog">
      <div id="provincesBodySection" class="table" data-type="absolute">
        ${de({dialogId:R,columns:G})}
      </div>
      <div id="provincesFilters" data-tip="${N(`Apply a filter`)}" class="editorFilters">
        <label for="provincesSearch" data-tip="${N(`Filter by name, form, capital, state, or tag`)}">
          ${N(`Search`)}: <input id="provincesSearch" type="search" />
        </label>
      </div>
      <div id="provincesFooter" class="totalLine">
        <div data-tip="${N(`Provinces displayed`)}" style="margin-left: 4px">
          ${N(`Provinces`)}:&nbsp;<span id="provincesFooterNumber">0</span>
        </div>
        <div data-tip="${N(`Number of burgs`)}" style="margin-left: 12px" data-col="burgs">
          ${N(`Burgs`)}:&nbsp;<span id="provincesFooterBurgs">0</span>
        </div>
        <div data-tip="${N(`Average area`)}" style="margin-left: 14px" data-col="area">
          ${N(`Mean area`)}:&nbsp;<span id="provincesFooterArea">0</span>
        </div>
        <div data-tip="${N(`Average population`)}" style="margin-left: 14px" data-col="population">
          ${N(`Mean population`)}:&nbsp;<span id="provincesFooterPopulation">0</span>
        </div>
      </div>
      <div id="provincesBottom" class="editorToolbar">
        <button id="provincesEditorRefresh" data-tip="${N(`Refresh`)}" class="icon-cw"></button>
        <button id="provincesEditStyle" data-tip="${N(`Edit style in Style Editor`)}" class="icon-adjust"></button>
        <button
          id="provincesRecolor"
          data-tip="${N(`Recolor listed provinces based on state color`)}"
          class="icon-paint-roller"
        ></button>
        <button
          id="provincesPercentage"
          data-tip="${N(`Toggle percentage / absolute values views`)}"
          class="icon-percent"
        ></button>
        <button id="provincesChart" data-tip="${N(`Provinces chart`)}" class="icon-chart-area"></button>
        <button
          id="regenerateProvinceNames"
          data-tip="${N(`Regenerate province names based on assigned culture`)}"
          class="icon-retweet"
        ></button>
        <button
          id="provincesExport"
          data-tip="${N(`Save data as a CSV file`)}"
          class="icon-download"
        ></button>
        <button id="provincesImport" data-tip="${N(`Upload data from a CSV file`)}" class="icon-upload"></button>
        <button id="provincesManually" data-tip="${N(`Manually re-assign provinces`)}" class="icon-brush"></button>
        <button
          id="provincesRelease"
          data-tip="${N(`Release all provinces. It will make all provinces with burgs independent`)}"
          class="icon-flag"
        ></button>
        <button
          id="provincesAdd"
          data-tip="${F(N(`Add`),N(`Hold Shift to add multiple`))}"
          class="icon-plus"
        ></button>
        <button id="provincesMerge" data-tip="${N(`Merge several provinces into one`)}" class="icon-layer-group"></button>
        <button
          id="provincesAnnex"
          data-tip="${F(N(`Annex provinces: click the annexing province, then the provinces of the same state it absorbs`),N(`Hold Shift to keep annexing`))}"
          class="icon-crown"
        ></button>
        <button
          id="provincesRemoveAll"
          data-tip="${F(N(`Remove all provinces`),N(`States will remain as they are`))}"
          class="icon-trash"
        ></button>
        <span>${N(`State`)}: </span>
        <select id="provincesFilterState"></select>
      </div>
    </div>`;i(`dialogs`).insertAdjacentHTML(`beforeend`,t);let n=i(`provincesSearch`);n.value=B.search??``,n.addEventListener(`input`,ir),ie(R,K.reset),nt({dialogId:R,columns:G,onUpdate:()=>T.update(R,{width:`fit-content`,position:z})}),rt(`provincesEditor`,({cellId:e})=>pack.cells.province[e]),i(`provincesEditorRefresh`).addEventListener(`click`,q),i(`provincesEditStyle`).addEventListener(`click`,()=>void o.StyleEditor.open(`provinces`)),i(`provincesFilterState`).addEventListener(`change`,e=>{B.stateId=+e.target.value,E.set(R,`filters`,B),K.reset()}),i(`provincesPercentage`).addEventListener(`click`,li),i(`provincesChart`).addEventListener(`click`,ui),i(`regenerateProvinceNames`).addEventListener(`click`,or),i(`provincesExport`).addEventListener(`click`,aa),i(`provincesImport`).addEventListener(`click`,()=>w.pick(eo)),i(`provincesRemoveAll`).addEventListener(`click`,oa),i(`provincesManually`).addEventListener(`click`,ea),i(`provincesRelease`).addEventListener(`click`,di),i(`provincesAdd`).addEventListener(`click`,na),i(`provincesMerge`).addEventListener(`click`,ca),i(`provincesAnnex`).addEventListener(`click`,$.toggle),i(`provincesRecolor`).addEventListener(`click`,ia),i(`provincesBodySection`).addEventListener(`click`,t=>{if(options.app.mode)return;let n=t.target,r=n.classList,i=n.closest(`.states`);if(!i)return;let a=+i.dataset.id,s=pack.provinces[a].state;n.tagName===`FILL-BOX`?function(e){let t=e.getAttribute(`fill`),n=+e.closest(`.states`).dataset.id;o.ColorPicker.open(t,t=>{e.fill=t,pack.provinces[n].color=t,C.draw(`provinces`)})}(n):n.dataset.col===`form`?ii(a):r.contains(`name`)?ri(a):r.contains(`coaIcon`)?o.EmblemsEditor.open(`province`,`provinceCOA${a}`,pack.provinces[a]):r.contains(`icon-star-empty`)?function(e){let t=pack.provinces[e].burg,{x:n,y:r}=pack.burgs[t];lt.zoomTo(n,r,8,2e3)}(a):r.contains(`icon-flag-empty`)?ur(a):r.contains(`icon-dot-circled`)?o.BurgsOverview.open({stateId:s}):r.contains(`culturePopulation`)?ti(a):r.contains(`provinceStability`)?o.StabilityOverview.open(s):r.contains(`provinceEconomy`)?o.EconomyOverview.open(`province`,a):r.contains(`icon-target`)?dt(e(C.get(`provinces`).find()).select(`#province${a}`).node(),8):r.contains(`icon-pin`)?function(t,n){let r=e(C.get(`provinces`).find()).select(`#province${t}`).attr(`d`),i=`focusProvince${t}`;n.contains(`inactive`)?S(i,r):v(i),n.toggle(`inactive`)}(a,r):n.dataset.col===`atlas`?o.AtlasExporter.open(`province`,a):r.contains(`icon-book`)?o.NotesEditor.open({type:`province`,id:a}):r.contains(`icon-trash-empty`)?ni(a):(r.contains(`icon-lock`)||r.contains(`icon-lock-open`))&&function(e,t){h.setLocked(e,!pack.provinces[e].lock),t.toggle(`icon-lock-open`),t.toggle(`icon-lock`)}(a,r)}),i(`provincesBodySection`).addEventListener(`change`,e=>{let t=e.target,n=t.classList,r=t.closest(`.states`);if(!r)return;let i=+r.dataset.id;n.contains(`cultureBase`)&&function(e,t,n){h.setCapital(e,+n),t.dataset.capital=pack.burgs[+n].name}(i,r,t.value)})}function q(){J(),sr(),K.reset()}function or(){h.regenerateNames(Y().filter(({lock:e})=>!e)),K.refresh(),C.draw(`labels`)}function J(){let{cells:e,provinces:t,burgs:n}=pack;t.forEach(e=>{e.i&&!e.removed&&(e.area=e.rural=e.urban=0,e.burgs=[],e.burg&&!n[e.burg]||n[e.burg]?.removed)&&(e.burg=0)});for(let r of e.i){let i=e.province[r];i&&(t[i].area+=e.area[r],t[i].rural+=e.pop[r],e.burg[r]&&(t[i].urban+=n[e.burg[r]].population??0,t[i].burgs.push(e.burg[r])))}t.forEach(e=>{e.i&&!e.removed&&!e.burg&&e.burgs.length&&(e.burg=e.burgs[0])})}function sr(){let e=i(`provincesFilterState`);B.stateId!==-1&&!pack.states.some(e=>e.i===B.stateId&&!e.removed)&&(B.stateId=-1),e.options.length=0,e.options.add(new Option(N(`All`),`-1`,!1,B.stateId===-1)),pack.states.filter(e=>e.i&&!e.removed).sort((e,t)=>e.name>t.name?1:-1).forEach(t=>{e.options.add(new Option(t.name,String(t.i),!1,t.i===B.stateId))}),E.set(R,`filters`,B)}function Y(){V=p.getAverages(pack.cells.province);let e=pack.provinces.filter(e=>e.i&&!e.removed),t=B.stateId===-1?e:e.filter(e=>e.state===B.stateId),n=B?.search?.toLowerCase().trim();return n&&(t=t.filter(e=>{let t=e.burg?pack.burgs[e.burg]?.name:``,r=pack.states[e.state]?.name;return m.matches(n,e.name,e.tags,[e.formName,t,r])})),ae(R,t,G)}function cr(){let e=this.closest(`.states`),t=Number(e.dataset.id),n=pack.provinces[t];n&&(m.set(n,this.value),this.value=m.format(n.tags),B.search&&K.refresh())}function lr(t){let n=+t.target.dataset.id,a=i(`provincesBodySection`).querySelector(`div[data-id='${n}']`);if(a&&a.classList.add(`active`),!C.isOn(`provinces`)||options.app.mode)return;let o=r().duration(2e3).ease(_);e(C.get(`provinces`).find()).select(`#province${n}`).raise().transition(o).attr(`stroke-width`,2.5).attr(`stroke`,`#d0240f`)}function X(t){let n=(t?.target)?.dataset?.id,r=n?+n:null;if(r){let e=i(`provincesBodySection`).querySelector(`div[data-id='${r}']`);e&&e.classList.remove(`active`)}!C.isOn(`provinces`)||!r||e(C.get(`provinces`).find()).select(`#province${r}`).transition().attr(`stroke-width`,null).attr(`stroke`,null),e(C.get(`controls`).find()).selectAll(`.highlight`).remove()}function ur(e){T.confirm({title:N(`Declare independence`),message:`${N(`Are you sure you want to declare province independence?`)}<br>${N(`It will turn province into a new state`)}`,confirm:N(`Declare`),onConfirm:()=>{let t=dr(e);if(!t)return;let[n,r]=t;ei([n],[r])}})}function dr(e){let t=pack.provinces[e].state;try{let n=h.declareIndependence(e);return b(`province`,e),[t,n]}catch(e){k(M(e),`error`)}}function ei(e,t){let n=A([...e,...t]);C.hide(`provinces`),C.show(`states`,`borders`),C.draw(`burgIcons`,`labels`),y(n.map(e=>[`state`,e])),v(),T.closeAll(),o.StatesOverview.open()}function ti(e){let t=pack.provinces[e];if(!pack.cells.i.filter(t=>pack.cells.province[t]===e).length){k(N(`No cells, cannot change population`),`error`);return}let n=j(t.rural*options.map.units.population.scale),r=j(t.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),a=n+r,o=e=>Number(e).toLocaleString();T.message({message:` ${N(`Rural`)}: <input type="number" min="0" step="1" id="ruralPop" value=${n} style="width:6em" /> ${N(`Urban`)}:
    <input type="number" min="0" step="1" id="urbanPop" value=${r} style="width:6em" ${t.burgs.length?``:`disabled`} />
    <p>${N(`Total population`)}: ${o(a)} ⇒ <span id="totalPop">${o(a)}</span> (<span id="totalPopPerc">100</span>%)</p>`,title:N(`Change province population`),width:`24em`,buttons:[{label:N(`Apply`),onClick:()=>{u()}},{label:N(`Cancel`)}]});let s=i(`ruralPop`),c=i(`urbanPop`),l=()=>{let e=s.valueAsNumber+c.valueAsNumber;Number.isNaN(e)||(i(`totalPop`).innerHTML=o(e),i(`totalPopPerc`).innerHTML=String(j(e/a*100)))};s.oninput=()=>l(),c.oninput=()=>l();function u(){try{h.setPopulation(e,+s.value||0,+c.value||0)}catch(e){k(M(e),`error`);return}C.draw(`population`),q()}}function ni(t){T.confirm({title:N(`Remove`),message:`${N(`Are you sure you want to remove the province?`)}<br>${N(`This action cannot be reverted`)}`,confirm:N(`Remove`),onConfirm:()=>{h.remove(t),se(),v(`focusProvince${t}`),b(`province`,t);let n=e(C.get(`provinces`).find()).select(`#provincesBody`);n.select(`#province${t}`).remove(),n.select(`#province-gap${t}`).remove(),C.draw(`borders`),C.draw(`labels`),q()}})}function ri(e){let t=pack.provinces[e];o.NameEditor.openPlace(`province`,e,{owner:R,full:{name:t.fullName,edit:()=>ii(e)},onApply:()=>{C.draw(`provinces`),C.draw(`labels`),q()}})}function ii(e){ai();let t=pack.provinces[e];i(`provinceFormEditor`).dataset.province=String(e),i(`provinceFormEditorName`).textContent=t.name,i(`provinceFormEditorNameEdit`).addEventListener(`click`,()=>{ci(t),T.close(`provinceFormEditor`),ri(e)}),a(i(`provinceFormEditorSelect`),t.formName),i(`provinceFormEditorFull`).value=t.fullName,T.open(`provinceFormEditor`,{title:N(`Form and full name`),buttons:[{label:N(`Apply`),onClick:()=>{ci(t),T.close(`provinceFormEditor`)}},{label:N(`Cancel`),onClick:()=>T.close(`provinceFormEditor`)}],position:{my:`center`,at:`center`,of:`svg`}})}function ai(){T.destroy(`provinceFormEditor`);let e=`<div id="provinceFormEditor" class="dialog" data-province="0">
      <style>
        #provinceFormEditor div.label { display: inline-block; width: 5.5em; padding: 0.3em 0; }
      </style>
      <div>
        <div class="label">${N(`Short name`)}:</div>
        <span id="provinceFormEditorName"></span>
        ${le(`provinceFormEditorNameEdit`)}
      </div>
      <div data-tip="${N(`Select form name`)}">
        <div data-tip="${N(`Form name`)}" class="label">${N(`Form name`)}:</div>
        <select id="provinceFormEditorSelect" style="display: inline-block; width: 11em; height: 1.645em">
          <option value="">${N(`blank`)}</option>
          <option value="Area">${N(`Area`)}</option>
          <option value="Autonomy">${N(`Autonomy`)}</option>
          <option value="Barony">${N(`Barony`)}</option>
          <option value="Canton">${N(`Canton`)}</option>
          <option value="Captaincy">${N(`Captaincy`)}</option>
          <option value="Chiefdom">${N(`Chiefdom`)}</option>
          <option value="Clan">${N(`Clan`)}</option>
          <option value="Colony">${N(`Colony`)}</option>
          <option value="Council">${N(`Council`)}</option>
          <option value="County">${N(`County`)}</option>
          <option value="Deanery">${N(`Deanery`)}</option>
          <option value="Department">${N(`Department`)}</option>
          <option value="Dependency">${N(`Dependency`)}</option>
          <option value="Diaconate">${N(`Diaconate`)}</option>
          <option value="District">${N(`District`)}</option>
          <option value="Earldom">${N(`Earldom`)}</option>
          <option value="Governorate">${N(`Governorate`)}</option>
          <option value="Island">${N(`Island`)}</option>
          <option value="Islands">${N(`Islands`)}</option>
          <option value="Land">${N(`Land`)}</option>
          <option value="Landgrave">${N(`Landgrave`)}</option>
          <option value="Mandate">${N(`Mandate`)}</option>
          <option value="Margrave">${N(`Margrave`)}</option>
          <option value="Municipality">${N(`Municipality`)}</option>
          <option value="Occupation zone">${N(`Occupation zone`)}</option>
          <option value="Parish">${N(`Parish`)}</option>
          <option value="Prefecture">${N(`Prefecture`)}</option>
          <option value="Province">${N(`Province`)}</option>
          <option value="Region">${N(`Region`)}</option>
          <option value="Republic">${N(`Republic`)}</option>
          <option value="Reservation">${N(`Reservation`)}</option>
          <option value="Seneschalty">${N(`Seneschalty`)}</option>
          <option value="Shire">${N(`Shire`)}</option>
          <option value="State">${N(`State`)}</option>
          <option value="Territory">${N(`Territory`)}</option>
          <option value="Tribe">${N(`Tribe`)}</option>
        </select>
        <input
          id="provinceFormEditorCustom"
          placeholder="${N(`Enter custom form name`)}"
          data-tip="${N(`Create custom province form name`)}"
          style="display: none; width: 11em"
        />
        <span
          id="provinceFormEditorAdd"
          data-tip="${N(`Click to add custom province form name to the list`)}"
          class="icon-plus pointer"
        ></span>
      </div>
      <div>
        <div data-tip="${N(`Full name`)}" class="label">${N(`Full name`)}:</div>
        <input
          id="provinceFormEditorFull"
          data-tip="${N(`Type to change the full name`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 11em"
        />
        ${ne(`provinceFormEditorFullSpeak`)}
        <span
          id="provinceFormEditorFullRegenerate"
          data-tip="${N(`Click to re-generate full name`)}"
          class="icon-arrows-cw pointer"
        ></span>
      </div>
    </div>`;i(`dialogs`).insertAdjacentHTML(`beforeend`,e),i(`provinceFormEditorAdd`).addEventListener(`click`,oi),i(`provinceFormEditorFullRegenerate`).addEventListener(`click`,si),i(`provinceFormEditorFullSpeak`).addEventListener(`click`,()=>oe(i(`provinceFormEditorFull`).value))}function oi(){let e=i(`provinceFormEditorCustom`),t=i(`provinceFormEditorSelect`),n=e.value,r=e.style.display===`inline-block`;e.style.display=r?`none`:`inline-block`,t.style.display=r?`inline-block`:`none`,r&&a(t,n)}function si(){let{name:e}=pack.provinces[+i(`provinceFormEditor`).dataset.province],t=i(`provinceFormEditorSelect`).value;i(`provinceFormEditorFull`).value=t?`${e} ${t}`:e}function ci(e){let t=i(`provinceFormEditorSelect`).value,n=i(`provinceFormEditorFull`).value.trim();t!==(e.formName??``)&&h.setForm(e.i,t),n&&n!==e.fullName&&h.setFullName(e.i,n),C.draw(`provinces`),C.draw(`labels`),q()}function li(){let e=i(`provincesBodySection`);e.dataset.type=e.dataset.type===`absolute`?`percentage`:`absolute`,K.refresh()}function ui(){J();let r=e=>!e.i||e.removed||e.color?.[0]!==`#`?`#666`:String(t(e.color).darker()),a=pack.states.map(e=>({id:e.i,state:e.i?0:null,color:r(e)})),o=pack.provinces.filter(e=>e.i&&!e.removed).map(e=>({id:e.i+a.length-1,i:e.i,state:e.state,color:e.color,name:e.name,fullName:e.fullName,area:e.area,urban:e.urban,rural:e.rural})),s=[...a,...o],c=on().id(e=>String(e.id)).parentId(e=>e.state==null?null:String(e.state))(s).sum(e=>e.area??0),u=+i(`uiSize`).value,f=300+300*u,p=90+90*u,m={top:10,right:10,bottom:0,left:10},h=f-m.left-m.right,g=p-m.top-m.bottom,_=er().size([h,g]).padding(2),v=document.createElement(`div`);v.innerHTML=`<style>
    #provincesTree text { pointer-events: none; user-select: none; stroke: none; font-size: 11px }
    #provincesTree .selected { stroke: #c13119; stroke-width: 2 }
  </style>
  <select id="provincesTreeType" style="display:block; margin-left:13px; font-size:11px">
    <option value="area" selected>${N(`Area`)}</option>
    <option value="population">${N(`Total population`)}</option>
    <option value="rural">${N(`Rural population`)}</option>
    <option value="urban">${N(`Urban population`)}</option>
  </select><div id='provinceInfo' style="text-align: center; font-family: var(--sans-serif); font-style: italic; font-size: 12px">&#8205;</div>`;let y=e(v).insert(`svg`,`#provinceInfo`).attr(`id`,`provincesTree`).attr(`width`,f).attr(`height`,p).attr(`font-size`,`10px`).append(`g`).attr(`transform`,`translate(10, 0)`);v.querySelector(`#provincesTreeType`).addEventListener(`change`,function(){let e=this.value===`area`?e=>e.area??0:this.value===`rural`?e=>e.rural??0:this.value===`urban`?e=>e.urban??0:e=>(e.rural??0)+(e.urban??0);c.sum(e),b.data(_(c).leaves()),b.select(`rect`).transition().duration(1500).attr(`x`,e=>e.x0).attr(`y`,e=>e.y0).attr(`width`,e=>e.x1-e.x0).attr(`height`,e=>e.y1-e.y0),b.select(`text`).transition().duration(1500).attr(`x`,e=>e.x0).attr(`y`,e=>e.y0),setTimeout(S,2e3)});let b=y.selectAll(`g`).data(_(c).leaves()).enter().append(`g`).attr(`data-id`,e=>e.data.i??null).on(`mouseenter`,(e,t)=>x(e,t)).on(`mouseleave`,t=>function(t){X(t),n(`provinceInfo`)&&(i(`provinceInfo`).innerHTML=`&#8205;`,e(t.currentTarget).select(`rect`).classed(`selected`,!1))}(t));function x(t,n){e(t.currentTarget).select(`rect`).classed(`selected`,!0);let r=n.data.fullName,a=pack.states[n.data.state].fullName,o=`${l(n.data.area)} ${d()}`,s=j(n.data.rural*options.map.units.population.scale),c=j(n.data.urban*options.map.units.population.scale*options.map.units.population.urbanization.rate),u=i(`provincesTreeType`).value,f=u===`area`?`${N(`Area`)}: ${o}`:u===`rural`?`${N(`Rural population`)}: ${P(s)}`:u===`urban`?`${N(`Urban population`)}: ${P(c)}`:`${N(`Population`)}: ${P(s+c)}`;i(`provinceInfo`).innerHTML=`${r}. ${a}. ${f}`,lr(t)}b.append(`rect`).attr(`stroke`,e=>e.parent.data.color??null).attr(`stroke-width`,1).attr(`fill`,e=>e.data.color??null).attr(`x`,e=>e.x0).attr(`y`,e=>e.y0).attr(`width`,e=>e.x1-e.x0).attr(`height`,e=>e.y1-e.y0),b.append(`text`).attr(`text-rendering`,`optimizeSpeed`).attr(`dx`,`.2em`).attr(`dy`,`1em`).attr(`x`,e=>e.x0).attr(`y`,e=>e.y0);function S(){b.select(`text`).each(function(e){this.innerHTML=e.data.name??``;let t=this.getBBox();t.y+t.height>e.y1+1&&(this.innerHTML=``);for(let n=0;n<15&&t.width>0&&t.x+t.width>e.x1;n++){if(this.innerHTML.length<3){this.innerHTML=``;break}this.innerHTML=`${this.innerHTML.slice(0,-2)}…`,t=this.getBBox()}})}T.message({message:v,title:N(`Provinces chart`),width:`fit-content`,position:{my:`left bottom`,at:`left+10 bottom-10`,of:`svg`},buttons:[]}),S()}function di(){T.confirm({title:N(`Release provinces`),message:`${N(`Are you sure you want to release all provinces?`)}<br>${N(`It will turn all separable provinces into independent states.`)}<br>${N(`Capital province and provinces without any burgs will state as they are`)}`,confirm:N(`Release`),onConfirm:()=>{let e=[],t=[];Y().forEach(n=>{if(!n.burg||n.burg===pack.states[n.state].capital||n.burgs.some(e=>pack.burgs[e].capital))return;let r=dr(n.i);r&&(e.push(r[0]),t.push(r[1]))}),ei(A(e),t)}})}function ea(){C.show(`provinces`,`borders`),o.PaintEditor.open({title:N(`Paint Provinces`),parentDialogId:R,onClose:rr,items:Y().map(e=>({id:e.i,name:e.name,color:e.color||`#ffffff`})),getValue:e=>pack.cells.province[e],filterCell:(e,t,n)=>!u(e,pack)||!pack.cells.state[e]||pack.cells.state[e]!==pack.provinces[n].state?!1:!t||e!==pack.provinces[t].center||(k(N(`Province center cannot be assigned to a different region. Please remove the province first`),`error`),!1),dontOverrideControl:!0,onApply:ta})}function ta(e){for(let[t,n]of tn(e))h.setCells(t,n);C.draw(`borders`,`provinces`),C.draw(`labels`),n(R)&&q()}function na(){this.classList.contains(`pressed`)?Z():(options.app.mode=`addProvince`,this.classList.add(`pressed`),O.pin(`provinceAdd`,N(`Click on the map to place a new province center`)),e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,ra),i(`provincesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.pointerEvents=`none`}))}function ra(e){let[t,n]=en(e),r;try{r=h.add(t,n)}catch(e){k(M(e),`error`);return}e.shiftKey===!1&&Z(),ee(`province`,r),C.draw(`borders`,`provinces`,`labels`),J(),B.stateId=pack.provinces[r].state,E.set(R,`filters`,B),i(`provincesFilterState`).value=String(B.stateId),K.reset()}function Z(){options.app.mode=null,re(),O.unpin(`provinceAdd`),i(`provincesBodySection`).querySelectorAll(`div > input, select, span, svg`).forEach(e=>{e.style.removeProperty(`pointer-events`)});let e=i(`provincesAdd`);e.classList.contains(`pressed`)&&e.classList.remove(`pressed`)}function ia(){let e=B.stateId;pack.provinces.forEach(n=>{if(!n||n.removed||e!==-1&&n.state!==e)return;let r=pack.states[n.state].color,i=nn();n.color=r[0]===`#`?t(rn(r,i)(.2)).hex():i}),C.draw(`provinces`),K.refresh()}function aa(){let e=options.map.units.area.unit===`square`?`${options.map.units.distance.unit}2`:options.map.units.area.unit,{scale:t,urbanization:n}=options.map.units.population,r=[...H,...ot].map(t=>t===`Area`?`Area ${e}`:t),i=Y().map(e=>[e.i,e.name,e.meaning?f.write(e.meaning):``,e.fullName,e.formName,pack.states[e.state].name,e.color,e.burg?pack.burgs[e.burg].name:``,U(e),W(e),Math.round(e.rural*t),Math.round(e.urban*t*n.rate),e.burgs.length,m.format(e.tags),...st(e.i)]);w.download(`Provinces`,r,i)}function oa(){T.confirm({title:N(`Remove all provinces`),message:`${N(`Are you sure you want to remove all provinces?`)}<br>${N(`This action cannot be reverted`)}`,confirm:N(`Remove`),onConfirm:()=>{pack.provinces.forEach(e=>{e.i&&b(`province`,e.i)}),pack.provinces=[0],pack.cells.province=new Uint16Array(pack.cells.i.length),pack.states.forEach(e=>{e.provinces=[]}),v(),C.draw(`borders`),e(C.get(`provinces`).find()).select(`#provincesBody`).remove(),C.hide(`provinces`),C.draw(`labels`),K.reset()}})}function sa(){options.app.mode===`addProvince`&&Z(),$.exit(),o.ColorPicker.close(),V=[],T.destroy(`provincesEditor`)}function ca(){let e=B.stateId;if(e===-1){T.message({message:N(`Please select a specific state from the filter to merge provinces within that state.`),title:N(`Merge Provinces`)});return}let t=pack.provinces.filter(t=>t.i&&!t.removed&&t.state===e);if(t.length<2){T.message({message:N(`Not enough provinces in the selected state to merge.`),title:N(`Merge Provinces`)});return}let n=t.map(e=>`
    <div data-id="${e.i}" data-tip="${e.fullName||e.name}" style="cursor:default">
      <input type="radio" name="rulingProvince" value="${e.i}" />
      ${te(`selectProvince${e.i}`,`<fill-box fill="${e.color}" disabled></fill-box>${Q(e.i)}${e.name}`,`name="provincesToMerge" value="${e.i}"`)}
    </div>
  `).join(``);T.message({id:`mergeProvinces`,message:`
    <form id='mergeProvincesForm' style="overflow: hidden; display: flex; flex-direction: column; gap: 1em;">
      <p style="margin:0">
        ${N(`Check the checkbox next to each province you want to merge. Use the radio button to pick the primary province that will absorb all others. Hover over a row to highlight the province on the map.`)}
      </p>
      <main style='display: grid; grid-template-columns: 1fr 1fr; gap: .3em;'>
        ${n}
      </main>
    </form>
  `,width:600,title:N(`Merge Provinces`),onClose:()=>X(),buttons:[{label:N(`Merge`),onClick:()=>{let e=new FormData(i(`mergeProvincesForm`)),t=Number(e.get(`rulingProvince`));if(!t)return k(N(`Please select a province to merge into`),`error`),!1;let n=e.getAll(`provincesToMerge`).map(Number).filter(e=>e!==t);return n.length?(la(n,t,()=>T.close(`mergeProvinces`)),!1):(k(N(`Please select several provinces to merge`),`error`),!1)}},{label:N(`Cancel`)}]}),i(`mergeProvincesForm`).querySelectorAll(`div[data-id]`).forEach(e=>{e.addEventListener(`mouseenter`,ua),e.addEventListener(`mouseleave`,X)})}var Q=e=>`<svg class="coaIcon" viewBox="0 0 200 200"><use href="#provinceCOA${e}"></use></svg>`;function la(t,n,r){T.confirm({title:N(`Merge Provinces`),message:`
      <p>${N(`The following provinces will be removed`)}: ${t.map(e=>`${Q(e)}${pack.provinces[e].name}`).join(`, `)}.</p>
      <p>${N(`Removed provinces data (burgs and cells) will be assigned to {{- province}}.`,{province:`${Q(n)}${pack.provinces[n].name}`})}</p>
      <p>${F(N(`Are you sure you want to merge provinces?`),N(`This action cannot be reverted`))}</p>`,confirm:N(`Merge`),onConfirm:()=>{(function(t,n){for(let e of t)e!==n&&da(e);h.merge(n,t),J(),C.draw(`provinces`,`borders`,`labels`),v(),e(C.get(`controls`).find()).selectAll(`.highlight`).remove(),q()})(t,n),r?.()}})}var $=ct({buttonId:`provincesAnnex`,bodySectionId:`provincesBodySection`,tips:{start:F(N(`Click the province that annexes, then the provinces it absorbs`),N(`Hold Shift to keep annexing`)),pickLand:N(`Click on a land cell to pick a province`),nothingHere:N(`There is no province here`),annexing:e=>F(N(`Annexing into {{province}}`,{province:e}),N(`Click the provinces to annex`),N(`Hold Shift to keep annexing`)),isParent:e=>N(`{{province}} is the annexing province`,{province:e})},ownerOf:e=>pack.cells.province[e],colorOf:e=>pack.provinces[e].color,nameOf:e=>pack.provinces[e].name,rejectReason:(e,t)=>pack.provinces[t].state===pack.provinces[e].state?void 0:N(`{{province}} belongs to another state. Merge states first, or pick a province of {{state}}`,{province:pack.provinces[t].name,state:pack.states[pack.provinces[e].state].name}),commit:(e,t)=>la(t,e)});function ua(t){if(!C.isOn(`provinces`))return;let n=+t.currentTarget.dataset.id;if(!n)return;let r=e(C.get(`provinces`).find()).select(`#province${n}`).attr(`d`);r&&(X(t),ut(r))}function da(e){v(`focusProvince${e}`),b(`province`,e)}async function eo(e){let{scale:t,urbanization:n}=options.map.units.population,r=e=>{let t=pack.provinces[e];return e&&t&&!t.removed?t:void 0},i=[`Province`,`Meaning`,`Full Name`,`Form`,`Tags`];await o.CsvUpload.update(e,[...H,...ot],{find:r,units:[`Area`],text:i},(e,i)=>{let a=r(e),o=a.fullName;i.named(`Province`,`province`,a),i.apply(`Form`,t=>h.setForm(e,t),a.formName),i.apply(`Full Name`,t=>h.setFullName(e,t),o),i.apply(`Color`,t=>h.recolor(e,t),a.color),i.apply(`State`,t=>h.setState(e,w.byName(pack.states,t).i),pack.states[a.state].name);let s=t=>pack.cells.province[t.cell]===e;i.apply(`Capital`,t=>h.setCapital(e,w.byName(pack.burgs,t,s).i),pack.burgs[a.burg]?.name),i.assign(`Tags`,e=>m.set(a,e),m.format(a.tags)),i.population([(a.rural??0)*t,(a.urban??0)*t*n.rate],(t,n)=>h.setPopulation(e,t,n))})&&(C.draw(`states`,`provinces`,`borders`,`burgIcons`,`labels`,`emblems`,`population`),q())}var to={open:rr,showChart:ui};export{to as ProvincesEditor};