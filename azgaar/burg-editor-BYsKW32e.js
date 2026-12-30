import{B as e,i as t}from"./node-utils-C6c-U09T.js";import{t as n}from"./controllers-DcUC90yF.js";import{n as r}from"./named-places-CEk54etH.js";import{A as i,An as a,Ct as o,Ht as s,St as c,Yn as l,j as u,kt as ee,nt as te,v as d,xn as f}from"./options-model-g1quuUeT.js";import{r as ne}from"./prosperity-BKfe9dMh.js";import{t as re}from"./burg-preview-CqckWHJY.js";import{t as p}from"./lore-DKl2672s.js";import{lt as m,pt as ie,t as h}from"./layers-BfH8EJ-D.js";import{t as g}from"./dialog-BGHaf-ct.js";import{S as ae,_ as oe,b as se,f as ce,v as _,y as le}from"./app-qdxBEmce.js";import{M as ue,N as de,i as v}from"./economy-view-C500Zfqm.js";import{t as et}from"./camera-8e9lhl30.js";import{t as tt}from"./map-pointer-Cf6zH0Xs.js";import{t as y}from"./status-line-2RqaakxJ.js";import{t as b}from"./toasts-BWfgyVDa.js";import{u as nt}from"./common-utils-9bBtbVSY.js";import{O as rt,T as x,f as S,i as C,r as w}from"./index-GMZ7MzOX.js";var T={k:1,x:0,y:0};function E({k:e,x:t,y:n},r){return{k:e,x:x(t,r.width*(1-e),0),y:x(n,r.height*(1-e),0)}}function D(e,t,n,r,i=32){let a=x(e.k*n,1,Math.max(1,i)),o=a/e.k;return E({k:a,x:t.x-(t.x-e.x)*o,y:t.y-(t.y-e.y)*o},r)}var O=0,k={...T},A=32,j=1,M=0,N=null,P;function it(){g.destroy(`burgEditor`);let e=`<div id="burgEditor" class="dialog" data-burg-id="${O}">
      <style>
        #burgBody > div > div { padding: 0.1em; }
        #burgBody div.label { display: inline-block; width: 6.5em; }
        #burgBody select,
        #burgBody input { width: 9em; }
        #burgEditor .burgFeature { padding: 1px; }
        #burgPreviewObject > iframe { position: absolute; border: none; pointer-events: none; transform-origin: 0 0; }
        #burgEditor .burgFeature.inactive { color: #ddd }
        #burgEditor .burgFeature.inactive:hover { color: #abaaaa }
      </style>
      <div id="burgBody" style="padding-bottom: 0.3em">
        <div style="display: flex; align-items: center; gap: 1em">
          <div style="flex-shrink: 0; width: 12em">
            <div id="burgProvinceAndState" style="font-weight: bold; text-align: center; margin-bottom: 0.5em"></div>
            <svg data-tip="${w(C(`Burg emblem`),C(`Click to edit`))}" class="pointer" viewBox="0 0 200 200" width="13em" height="13em">
              <use id="burgEmblem"></use>
            </svg>
          </div>
          <div style="display: grid; grid-template-columns: 100%; grid-auto-rows: minmax(1.6em, auto); width: 19em">
            <div style="display: flex; white-space: nowrap">
              <span id="burgName" style="margin-right: 0.3em; font-weight: bold"></span>
              <span id="burgMeaning" style="color: #666; margin-right: 0.3em; overflow: hidden; text-overflow: ellipsis"></span>
              ${le(`burgNameEdit`)}
            </div>
            <div data-tip="${C(`Select burg group. Groups defines burg icon, label size and style`)}">
              <div class="label">${C(`Group`)}:</div>
              <select id="burgGroup"></select>
              <span id="burgGroupConfigure" data-tip="${C(`Configure burg groups`)}" class="icon-cog pointer"></span>
            </div>
            <div data-tip="${C(`Select burg type. Type slightly affects emblem generation`)}">
              <div class="label">${C(`Type`)}:</div>
              <select id="burgType">
                <option value="Generic">${C(`Generic`)}</option>
                <option value="River">${C(`River`)}</option>
                <option value="Lake">${C(`Lake`)}</option>
                <option value="Naval">${C(`Naval`)}</option>
                <option value="Nomadic">${C(`Nomadic`)}</option>
                <option value="Hunting">${C(`Hunting`)}</option>
                <option value="Highland">${C(`Highland`)}</option>
              </select>
            </div>
            <div data-tip="${C(`Select dominant culture`)}">
              <div class="label">${C(`Culture`)}:</div>
              <select id="burgCulture"></select>
            </div>
            <div data-tip="${C(`Set burg population`)}">
              <div class="label">${C(`Population`)}:</div>
              <input id="burgPopulation" type="number" min="0" step="1" />
            </div>
            <div style="white-space: nowrap">
              <div class="label">${C(`Climate`)}:</div>
              <span id="burgClimate"></span>
              <span
                id="burgTemperatureGraph"
                data-tip="${C(`Show temperature graph for the burg`)}"
                class="icon-temperature-high pointer"
                style="margin-left: 0.2em"
              ></span>
            </div>
            <div data-tip="${C(`Burg height above mean sea level`)}">
              <div class="label">${C(`Elevation`)}:</div>
              <span id="burgElevation"></span> ${C(`above sea level`)}
            </div>
            <div>
              <div class="label">${C(`Features`,{context:`burg`})}:</div>
              <span
                id="burgCapital"
                data-tip="${w(C(`Shows whether the burg is a state capital`),C(`Click to toggle`))}"
                data-feature="capital"
                class="burgFeature icon-star pointer"
              ></span>
              <span
                id="burgPort"
                data-tip="${w(C(`Shows whether the burg is a port`),C(`Click to toggle`))}"
                data-feature="port"
                class="burgFeature icon-anchor pointer"
              ></span>
              <span
                id="burgCitadel"
                data-tip="${w(C(`Shows whether the burg has a citadel (castle)`),C(`Click to toggle`))}"
                data-feature="citadel"
                class="burgFeature icon-chess-rook pointer"
                style="font-size: 1.1em"
              ></span>
              <span
                id="burgWalls"
                data-tip="${w(C(`Shows whether the burg is walled`),C(`Click to toggle`))}"
                data-feature="walls"
                class="burgFeature icon-fort-awesome pointer"
              ></span>
              <span
                id="burgPlaza"
                data-tip="${w(C(`Shows whether the burg is a trade center (market center)`),C(`Click to toggle`))}"
                data-feature="plaza"
                class="burgFeature icon-store pointer"
                style="font-size: 1em"
              ></span>
              <span
                id="burgTemple"
                data-tip="${w(C(`Shows whether the burg is a religious center`),C(`Click to toggle`))}"
                data-feature="temple"
                class="burgFeature icon-chess-bishop pointer"
                style="font-size: 1.1em; margin-left: 3px"
              ></span>
              <span
                id="burgShanty"
                data-tip="${w(C(`Shows whether the burg has a shanty town`),C(`Click to toggle`))}"
                data-feature="shanty"
                class="burgFeature icon-campground pointer"
                style="font-size: 1em"
              ></span>
            </div>
            <div id="burgDevelopmentLine" data-tip="${C(`Development of the burg's land, 0–100, and its era: what it can make`)}">
              <div class="label">${C(`Development`)}:</div>
              <span id="burgDevelopment"></span>
            </div>
            <div id="burgProsperityLine">
              <div class="label">${C(`Prosperity`)}:</div>
              <span id="burgProsperity"></span>
            </div>
            <div data-tip="${w(v.wealth(),v.product())}">
              <div class="label">${C(`Wealth`)}:</div>
              <span id="burgWealth"></span>
              <span id="burgWealthEconomy" data-tip="${v.open()}" class="icon-chart-bar pointer" style="margin-left: 0.3em"></span>
            </div>
            <div data-tip="${C(`Burg tags (comma-separated)`)}">
              <div class="label"><label for="burgTags">${C(`Tags`)}:</label></div>
              <input
                id="burgTags"
                placeholder="${C(`Tags`)}"
                autocorrect="off"
                spellcheck="false"
              />
            </div>
          </div>
        </div>
        <div id="burgPreviewSection" data-tip="${C(`Burg map preview: scroll to zoom, drag to pan`)}" style="display: flex; flex-direction: column">
          <div style="display: flex; justify-content: space-between">
            <span>${C(`Burg preview`)}:</span>
            <div style="display: flex; gap: 0.5em">
              <i id="burgPreviewReset" data-tip="${C(`Reset preview zoom`)}" class="icon-ccw pointer"></i>
              <i id="burgLinkOpen" data-tip="${C(`Open burg map in a new tab`)}" class="icon-link-ext pointer"></i>
            </div>
          </div>
          <div
            id="burgPreviewObject"
            style="overflow: hidden; position: relative; touch-action: none; height: 320px; max-width: 60vw; max-height: 60vh"
          ></div>
        </div>
      </div>
      <div id="burgBottom">
        <button id="burgStyleShow" data-tip="${C(`Show`)}" class="icon-brush"></button>
        <div id="burgStyleSection" style="display: none">
          <button id="burgStyleHide" data-tip="${C(`Hide`)}" class="icon-brush"></button>
          <button
            id="burgEditLabelStyle"
            data-tip="${C(`Edit label style for burg group in Style Editor`)}"
            class="icon-font"
          ></button>
          <button
            id="burgEditGroupStyle"
            data-tip="${C(`Edit icon and anchor style for the burg group in Style Editor`)}"
            class="icon-dot-circled"
          ></button>
        </div>
        <button id="burgEditLabel" data-tip="${C(`Edit this burg label`)}" class="icon-font"></button>
        <button id="burgEditEmblem" data-tip="${C(`Edit Emblem`)}" class="icon-shield-alt"></button>
        <button id="burgSetPreviewLink" data-tip="${C(`Set custom burg map URL`)}" class="icon-map-o"></button>
        <button id="burgLocate" data-tip="${C(`Zoom map and center view in the burg`)}" class="icon-target"></button>
        <button
          id="burgEconomyButton"
          data-tip="${v.open()}"
          class="icon-chart-bar"
        ></button>
        <button
          id="burgRelocate"
          data-tip="${C(`Relocate burg. Click on map to move the burg`)}"
          class="icon-map-pin"
        ></button>
        ${se(`burglLegend`,C(`Edit free text notes (legend)`))}
        <button id="burgAtlasPage" data-tip="${C(`Export Atlas page`)}" class="icon-print"></button>
        <button id="burgLock" class="icon-lock-open" data-lock-tip></button>
        <button
          id="burgRemove"
          data-tip="${C(`Remove`)}"
          data-shortcut="Delete"
          class="icon-trash fastDelete"
        ></button>
      </div>
    </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`burgNameEdit`).addEventListener(`click`,at),t(`burgGroup`).addEventListener(`change`,ot),t(`burgGroupConfigure`).addEventListener(`click`,or),t(`burgType`).addEventListener(`change`,st),t(`burgCulture`).addEventListener(`change`,ct),t(`burgPopulation`).addEventListener(`change`,lt),t(`burgWealthEconomy`).addEventListener(`click`,Q),t(`burgTags`).addEventListener(`change`,ut),t(`burgBody`).querySelectorAll(`.burgFeature`).forEach(e=>void e.addEventListener(`click`,dt)),t(`burgLinkOpen`).addEventListener(`click`,er),t(`burgPreviewReset`).addEventListener(`click`,sn),t(`burgPreviewObject`).addEventListener(`wheel`,cn,{passive:!1}),t(`burgPreviewObject`).addEventListener(`dblclick`,ln),t(`burgPreviewObject`).addEventListener(`pointerdown`,un),t(`burgStyleShow`).addEventListener(`click`,tn),t(`burgStyleHide`).addEventListener(`click`,nn),t(`burgEditLabelStyle`).addEventListener(`click`,rn),t(`burgEditGroupStyle`).addEventListener(`click`,on),t(`burgEmblem`).addEventListener(`click`,q),t(`burgSetPreviewLink`).addEventListener(`click`,tr),t(`burgEditEmblem`).addEventListener(`click`,q),t(`burgLocate`).addEventListener(`click`,nr),t(`burgEditLabel`).addEventListener(`click`,an),t(`burgRelocate`).addEventListener(`click`,Y),t(`burglLegend`).addEventListener(`click`,ir),t(`burgAtlasPage`).addEventListener(`click`,()=>void n.AtlasExporter.open(`burg`,O)),t(`burgLock`).addEventListener(`click`,en),t(`burgRemove`).addEventListener(`click`,ar),t(`burgTemperatureGraph`).addEventListener(`click`,Z),t(`burgEconomyButton`).addEventListener(`click`,Q)}function F(){let e=t(`burgGroup`);e.options.length=0;for(let{name:t}of options.map.burgs.groups)e.options.add(new Option(t,t))}function I(){let e=O,n=pack.burgs[e],r=pack.cells.province[n.cell],i=r?`${pack.provinces[r].fullName}, `:``,a=pack.states[n.state].fullName||pack.states[n.state].name;t(`burgProvinceAndState`).textContent=i+a,L(n),t(`burgGroup`).value=n.group,t(`burgType`).value=n.type||`Generic`,t(`burgPopulation`).value=String(d.getPeople(n)),t(`burgWealth`).innerHTML=`🟡 ${rt(n.population>0?(n.product||0)/n.population:0,2)}`,t(`burgTags`).value=f.format(n.tags);let o=t(`burgCulture`);o.options.length=0,pack.cultures.filter(e=>!e.removed).forEach(e=>void o.options.add(new Option(e.name,String(e.i),!1,e.i===n.culture))),X(),t(`burgElevation`).innerHTML=s(pack.cells.h[n.cell]),t(`burgCapital`).classList.toggle(`inactive`,!n.capital),t(`burgPort`).classList.toggle(`inactive`,!n.port),t(`burgCitadel`).classList.toggle(`inactive`,!n.citadel),t(`burgWalls`).classList.toggle(`inactive`,!n.walls),t(`burgPlaza`).classList.toggle(`inactive`,!n.plaza),t(`burgTemple`).classList.toggle(`inactive`,!n.temple),t(`burgShanty`).classList.toggle(`inactive`,!n.shanty);let c=ne.getBurg(n.i);t(`burgProsperity`).innerHTML=c?de(c.prosperity):`—`,t(`burgProsperityLine`).dataset.tip=c?ue(c.prosperity):v.noData();let l=pack.cells.development?.[n.cell];t(`burgDevelopment`).textContent=l===void 0?`—`:te.describe(l),z();let u=`burgCOA${e}`;ie.trigger(u,n.coa),t(`burgEmblem`).setAttribute(`href`,`#${u}`),K()}function L(e){t(`burgName`).textContent=e.name;let n=e.meaning&&(e.meaning.pattern!==`proper`||e.meaning.gloss)?u.gloss(e.meaning):``,r=t(`burgMeaning`);r.hidden=!n,r.textContent=`(${n})`,r.dataset.tip=C(`Meaning`)}function at(){let e=pack.burgs[O];n.NameEditor.openPlace(`burg`,e.i,{owner:`burgEditor`,onApply:()=>{$(),h.draw(`labels`)}})}function ot(){let e=O,t=pack.burgs[e],n=t.group;d.changeGroup(t,this.value),K(),h.draw(`burgIcons`,`labels`);let r=i.regrouped(t,n);if(!r)return void g.close(oe);ae(t.name,r.name,()=>{d.setName(t.i,r),O===t.i&&$(),h.draw(`labels`)})}function st(){let e=O;d.setType(e,this.value)}function ct(){let e=pack.burgs[O],{base:t}=pack.cultures[e.culture];d.setCulture(e.i,+this.value),K(),r([{type:`burg`,id:e.i}],t,()=>{O===e.i&&$(),h.draw(`labels`)})}function lt(){let e=t(`burgPopulation`).valueAsNumber;Number.isFinite(e)&&e>=0&&d.setPopulation(O,e),K()}function ut(){let e=pack.burgs[O];if(!e)return;let n=t(`burgTags`);f.set(e,n.value),n.value=f.format(e.tags)}function dt(){let e=O,t=pack.burgs[e],n=this.dataset.feature,r=Number(this.classList.contains(`inactive`));if(n===`plaza`&&!r){let t=pack.markets?.find(t=>t.centerBurgId===e);if(t){{let e=t;g.confirm({title:C(`Remove`),message:`${C(`This burg is the center of the market “{{market}}”. Remove the market?`,{market:l.getName(e)})}<br>${C(`This action cannot be reverted`)}`,confirm:C(`Remove`),onConfirm:()=>{l.removeMarket(e.i),_(),h.draw(`markets`,`goods`,`trade`),I()}})}return}}n===`port`?function(e){R(()=>d.setPort(e,!pack.burgs[e].port))&&h.draw(`burgIcons`)}(e):n===`capital`?function(e){pack.burgs[e].capital?b(C(`To change capital please assign a capital status to another burg of this state`),`error`):R(()=>d.setCapital(e))&&h.draw(`burgIcons`,`labels`)}(e):d.setBuilding(e,n,!!r),this.classList.toggle(`inactive`,!t[n]),K()}function R(e){try{return e(),!0}catch(e){return b(S(e),`error`),!1}}function en(){let e=O;d.setLocked(e,!pack.burgs[e].lock),z()}function z(){let e=O;pack.burgs[e].lock?(t(`burgLock`).classList.remove(`icon-lock-open`),t(`burgLock`).classList.add(`icon-lock`)):(t(`burgLock`).classList.remove(`icon-lock`),t(`burgLock`).classList.add(`icon-lock-open`))}function tn(){document.querySelectorAll(`#burgBottom > button`).forEach(e=>{e.style.display=`none`}),t(`burgStyleSection`).style.display=`inline-block`}function nn(){document.querySelectorAll(`#burgBottom > button`).forEach(e=>{e.style.display=`inline-block`}),t(`burgStyleSection`).style.display=`none`}function rn(){let e=pack.burgs[O];g.closeAll(`.stable`),n.StyleEditor.open(`labels`,e.label?.group||e.group)}function an(){let e=O;g.close(`burgEditor`),n.LabelsEditor.open(`burg`,e)}function on(){let e=pack.burgs[O];g.closeAll(`.stable`),n.StyleEditor.open(`burgIcons`,e.group)}function B(){let e=t(`burgPreviewObject`);return{width:e.clientWidth,height:e.clientHeight}}function V(){let e=t(`burgPreviewObject`),n=e.querySelector(`iframe`);if(!n)return;let{k:r,x:i,y:a}=k;n.style.transform=`translate(${i}px, ${a}px) scale(${r/j})`,n.style.left=`0`,n.style.top=`0`,e.style.cursor=r>1?`grab`:`default`,clearTimeout(M),N?.generator?.canvas||(M=window.setTimeout(H,200))}function H(){if(N?.generator?.canvas)return;let e=t(`burgPreviewObject`).querySelector(`iframe`);if(!e)return;let{k:n,x:r,y:i}=k;j=n,e.style.width=`${n*100}%`,e.style.height=`${n*100}%`,e.style.transform=`none`,e.style.left=`${r}px`,e.style.top=`${i}px`}function sn(){let e=N?.generator?.resetMessage,n=t(`burgPreviewObject`).querySelector(`iframe`);e?n?.contentWindow?.postMessage(e,new URL(N.frame).origin):U()}function U(){k={...T},clearTimeout(M),N?.generator?.canvas?V():H(),t(`burgPreviewObject`).style.cursor=`default`}function W(e){let n=t(`burgPreviewObject`).getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}}function cn(e){e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002));k=D(k,W(e),t,B(),A),V()}function ln(e){k=D(k,W(e),2,B(),A),V()}function un(e){if(k.k<=1)return;e.preventDefault();let n=t(`burgPreviewObject`);n.setPointerCapture(e.pointerId),n.style.cursor=`grabbing`;let r={x:e.clientX,y:e.clientY},i=e=>{let t=e;k=function(e,t,n,r){return E({k:e.k,x:e.x+t,y:e.y+n},r)}(k,t.clientX-r.x,t.clientY-r.y,B()),r={x:t.clientX,y:t.clientY},V()},a=()=>{n.removeEventListener(`pointermove`,i),n.removeEventListener(`pointerup`,a),n.removeEventListener(`pointercancel`,a),n.style.cursor=`grab`};n.addEventListener(`pointermove`,i),n.addEventListener(`pointerup`,a),n.addEventListener(`pointercancel`,a)}var G=0;function dn(){if(!G){let e=document.createElement(`canvas`).getContext(`webgl`);G=e?e.getParameter(e.MAX_TEXTURE_SIZE):4096}return G}async function K(){if(!O)return;let e=re.get(pack.burgs[O]);P=e;let n=await e;if(e!==P)return;N=n,t(`burgPreviewSection`).style.display=n?`block`:`none`;let r=t(`burgPreviewObject`);if(!n)return r.replaceChildren();if(r.querySelector(`iframe`)?.getAttribute(`src`)===n.frame)return;let i=document.createElement(`iframe`);if(i.setAttribute(`sandbox`,`allow-scripts allow-same-origin`),i.src=n.frame,n.generator?.resetMessage&&(i.style.pointerEvents=`auto`),r.replaceChildren(i),n.generator?.canvas){let e=Math.max(1,Math.min(4,function(){let{width:e,height:t}=B(),n=Math.max(e,t,1);return dn()/2/(devicePixelRatio*n)}()));j=e,i.style.width=`${e*100}%`,i.style.height=`${e*100}%`,A=Math.min(32,e*2.5)}else j=1,A=32;U()}async function er(){let e=await P;e&&nt(e.link)}async function tr(){let e=O,t=await P;O===e&&g.prompt(C(`Provide custom URL to the burg map. It can be a link to a generator or just an image. Leave empty to use the default map preview`),{default:t?.link??``,required:!1},t=>{try{d.setLink(e,String(t??``))}catch(e){b(S(e),`error`)}K()})}function q(){let e=O,t=pack.burgs[e];n.EmblemsEditor.open(`burg`,`burgCOA${e}`,t)}function nr(){let e=O,t=pack.burgs[e];et.zoomTo(t.x,t.y,8,2e3)}var J=!1;function Y(){t(`burgRelocate`).classList.toggle(`pressed`),t(`burgRelocate`).classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,rr),y.pin(`burgRelocate`,C(`Click on map to relocate burg. Hold Shift for continuous move`)),h.isOn(`cells`)||(h.show(`cells`),J=!0)):(y.unpin(`burgRelocate`),ce(),J&&=(h.hide(`cells`),!1))}function rr(e){let[t,n]=tt(e);R(()=>d.move(O,t,n))&&(h.draw(`burgIcons`,`labels`,`routes`,`goods`,`markets`,`trade`),K(),e.shiftKey===!1&&Y())}function ir(){n.NotesEditor.open({type:`burg`,id:O})}function X(){let e=pack.burgs[O];if(!e||e.removed)return;let{cell:n}=e,r=c.getClass(n),i=o.getDay(p.getDay()).temp[pack.cells.g[n]],{month:s,day:l}=options.map.lore.calendar,u=t(`burgClimate`);u.textContent=`${c.getShortName(r)}, ${ee(i)}`,u.parentElement.dataset.tip=w(c.getLabel(r),`${C(`Temperature`)}, ${l} ${a.monthName(s)}`)}function Z(){let e=O;n.TemperatureGraph.open(e)}function Q(){let e=O;n.BurgEconomyOverview.open(e)}function ar(){let e=O;pack.burgs[e].capital?g.message({message:`${w(C(`You cannot remove the capital`),C(`You must change the state capital first`))}`,title:C(`Remove`)}):pack.markets?.some(t=>t.centerBurgId===e)?g.message({message:`${C(`You cannot remove a market center burg. Please remove the market first`)}`,title:C(`Remove`)}):g.confirm({title:C(`Remove`),message:`${C(`Are you sure you want to remove the burg?`)}<br>${C(`This action cannot be reverted`)}`,confirm:C(`Remove`),onConfirm:()=>{d.remove(e),_(),m(`burg`,e),h.draw(`burgIcons`,`labels`,`goods`,`trade`),g.close(`burgEditor`)}})}function or(){n.BurgGroupEditor.open()}function sr(){clearTimeout(M),t(`burgRelocate`).classList.contains(`pressed`)&&Y(),O=0,P=void 0,N=null,g.destroy(`burgEditor`)}function $(){O&&(L(pack.burgs[O]),K())}var cr={open:function(e){options.app.mode||(g.closeAll(`.stable`),h.show(`burgIcons`,`labels`),O=+e,it(),t(`burgEditor`).dataset.entity=`burg:${O}`,F(),g.open(`burgEditor`,{title:C(`Edit Burg`),onClose:sr,onRefresh:X,position:{my:`left top`,at:`left+10 top+10`,of:`svg`}}),I())},refreshName:$};export{cr as BurgEditor};