import{B as e,a as t,i as n}from"./node-utils-C6c-U09T.js";import{IconPicker as r}from"./icon-picker-BHfEZDiU.js";import{n as i,t as a}from"./pictures-D-mSaCqm.js";import{t as o}from"./tinctures-CEJsRLZ2.js";import{t as s}from"./drag-D0_6nXWx.js";import{g as c,m as l,ot as u,pa as d,sa as f,ua as p}from"./options-model-g1quuUeT.js";import{ft as m,pt as h,st as g,t as ee,xt as _}from"./layers-BfH8EJ-D.js";import{cloneEmblem as te,emblemURL as ne,loadEmblemIcons as v}from"./emblem-image-QLq0zLvY.js";import{n as y}from"./file-name-B95gRTjS.js";import{t as b}from"./dialog-BGHaf-ct.js";import{r as re}from"./highlight-BtqIHuy5.js";import{t as ie}from"./status-line-2RqaakxJ.js";import{t as x}from"./toasts-BWfgyVDa.js";import{u as ae}from"./common-utils-9bBtbVSY.js";import{r as oe}from"./local-db-By_UYKT0.js";import{O as se,T as S,f as C,i as w,p as T,u as E}from"./index-GMZ7MzOX.js";import{t as D}from"./drawability-C45tSdan.js";var ce=p({type:f(`armoria:coa`),version:f(1),session:d(),coa:i.schema,svg:d()}),le=class{sessions=new Map;start(e,t,n,r=new URL(i.GUI).origin){for(let[e,n]of this.sessions)n.key===t&&this.sessions.delete(e);let a=crypto.randomUUID();return this.sessions.set(a,{target:e,key:t,map:n,origin:r}),a}receive(e,t){let n=ce.safeParse(e.data);if(!n.success)return null;let{session:r,coa:i,svg:a}=n.data,o=this.sessions.get(r);return!o||e.origin!==o.origin||o.map!==t?null:{target:o.target,coa:i,svg:a}}},O=w(`Size of this emblem, 0 hides it. Change a whole category in Menu ⭢ Style ⭢ Emblems`),ue=`
  #emblemEditor { padding: .5em .7em .6em; }
  #emblemEditor > div { width: auto; }
  #emblemEditor .preview { width: 12em; height: 12em; margin: 0 auto .2em; }
  #emblemEditor .preview svg { width: 100%; height: 100%; overflow: visible; }
  #emblemArmiger { display: block; margin-bottom: .5em; text-align: center; }
  #emblemEditor .fields { display: grid; grid-template-columns: 6.4em minmax(0, 1fr); align-items: center; gap: .3em .4em; }
  #emblemEditor .fields .row { display: contents; }
  #emblemEditor .fields .row.hidden { display: none; }
  #emblemEditor .tincture { display: flex; align-items: center; gap: .35em; }
  #emblemEditor .tincture select { flex: 1; min-width: 0; }
  #emblemEditor .swatch { flex: none; width: 1.1em; height: 1.1em; border: 1px solid #0006; border-radius: 2px; }
  #emblemEditor .fields label { white-space: nowrap; padding: .15em .35em; border-radius: 3px; transition: background-color .3s ease-out; }
  #emblemEditor .fields label.active { background-color: #54ca7733; font-weight: bold; }
  #emblemEditor .fields select { width: 100%; min-width: 0; margin: 0; }
  #emblemEditor .fields hr { grid-column: 1 / -1; width: 100%; margin: .2em 0; border: 0; border-top: 1px solid #0000001f; }
  #emblemEditor .size { display: flex; align-items: center; gap: .4em; }
  #emblemEditor .size input[type="range"] { flex: 1; min-width: 0; margin: 0; }
  #emblemEditor .size input[type="number"] { width: 3.8em; margin: 0; }
  #emblemEditor .armoria { margin-top: .6em; }
  #emblemEditor .armoria button { width: 100%; margin: 0; padding: .4em; font-weight: bold; }
  #emblemEditor .armoria p { margin: .3em 0 0; font-size: .85em; opacity: .75; text-align: center; }
  #emblemEditor .toolbar { display: grid; grid-template-columns: repeat(7, 1fr); gap: .25em; margin-top: .7em; }
  #emblemEditor .control { display: flex; align-items: center; gap: .3em; margin-top: .4em; }
  #emblemEditor .control.hidden { display: none; }
  #emblemEditor .control input[type="text"] { flex: 1; min-width: 0; margin: 0; }
  #emblemEditor .control input[type="number"] { width: 4.6em; margin: 0; }
  #emblemEditor .control button { margin: 0; }
  #emblemEditor #emblemDownloadControl button { flex: 1; }
  #emblemEditor #emblemPasteControl { flex-direction: column; align-items: stretch; }
  #emblemPaste { box-sizing: border-box; width: 100%; height: 18em; margin: 0; resize: vertical; font: .85em/1.3 monospace; white-space: pre; tab-size: 2; }
`,k,A,j,M,N=new le,P=i.GUI;function F(e,t,n,r){if(!options.app.mode){if(!t&&r)et(r);else{if(!e||!t||!n?.coa)return;k=e,A=t,j=n}de(),sn(),M?.(),M=m(sn),I(),b.open(`emblemEditor`,{title:w(`Edit Emblem`),resizable:!0,width:`22em`,height:`auto`,position:{my:`left top`,at:`left+10 top+10`,of:`svg`},onClose:cn})}}function de(){b.destroy(`emblemEditor`);let e=`<div id="emblemEditor" class="dialog stable">
      <style>${ue}</style>
      <div class="preview"><svg viewBox="0 0 200 200"><use id="emblemImage"></use></svg></div>
      <b id="emblemArmiger"></b>
      <div class="fields">
        <label for="emblemStates" data-tip="${w(`Select state`)}">${w(`State`)}</label>
        <select id="emblemStates" data-tip="${w(`Select state`)}"></select>
        <label for="emblemProvinces" data-tip="${w(`Select province in state`)}">${w(`Province`)}</label>
        <select id="emblemProvinces" data-tip="${w(`Select province in state`)}"></select>
        <label for="emblemBurgs" data-tip="${w(`Select burg in province or state`)}">${w(`Burg`)}</label>
        <select id="emblemBurgs" data-tip="${w(`Select burg in province or state`)}"></select>
        <hr />
        <div id="emblemShapeRow" class="row">
        <label for="emblemShapeSelector" data-tip="${w(`Select shape of the emblem`)}">${w(`Shape`)}</label>
          <select id="emblemShapeSelector" data-tip="${w(`Select shape of the emblem`)}">
            <option value="">${w(`None`)}</option>
            <optgroup label="${w(`Basic`)}">
              <option value="heater">${w(`Heater`)}</option>
              <option value="spanish">${w(`Spanish`)}</option>
              <option value="french">${w(`French`)}</option>
            </optgroup>
            <optgroup label="${w(`Regional`)}">
              <option value="horsehead">${w(`Horsehead`)}</option>
              <option value="horsehead2">${w(`Horsehead Edgy`)}</option>
              <option value="polish">${w(`Polish`)}</option>
              <option value="hessen">${w(`Hessen`)}</option>
              <option value="swiss">${w(`Swiss`)}</option>
            </optgroup>
            <optgroup label="${w(`Historical`)}">
              <option value="boeotian">${w(`Boeotian`)}</option>
              <option value="roman">${w(`Roman`)}</option>
              <option value="kite">${w(`Kite`)}</option>
              <option value="oldFrench">${w(`Old French`)}</option>
              <option value="renaissance">${w(`Renaissance`)}</option>
              <option value="baroque">${w(`Baroque`)}</option>
            </optgroup>
            <optgroup label="${w(`Specific`)}">
              <option value="targe">${w(`Targe`)}</option>
              <option value="targe2">${w(`Targe`)} 2</option>
              <option value="pavise">${w(`Pavise`)}</option>
              <option value="wedged">${w(`Wedged`)}</option>
              <option value="embowed">${w(`Embowed`)}</option>
            </optgroup>
            <optgroup label="${w(`Banner`)}">
              <option value="flag">${w(`Flag`)}</option>
              <option value="pennon">${w(`Pennon`)}</option>
              <option value="guidon">${w(`Guidon`)}</option>
              <option value="banner">${w(`Banner`)}</option>
              <option value="dovetail">${w(`Dovetail`)}</option>
              <option value="gonfalon">${w(`Gonfalon`)}</option>
              <option value="pennant">${w(`Pennant`)}</option>
            </optgroup>
            <optgroup label="${w(`Simple`)}">
              <option value="round">${w(`Round`)}</option>
              <option value="oval">${w(`Oval`)}</option>
              <option value="vesicaPiscis">${w(`Vesica Piscis`)}</option>
              <option value="square">${w(`Square`)}</option>
              <option value="diamond">${w(`Diamond`)}</option>
              <option value="hexagon">${w(`Hexagon`)}</option>
            </optgroup>
            <optgroup label="${w(`Fantasy`)}">
              <option value="fantasy1">${w(`Fantasy`)} 1</option>
              <option value="fantasy2">${w(`Fantasy`)} 2</option>
              <option value="fantasy3">${w(`Fantasy`)} 3</option>
              <option value="fantasy4">${w(`Fantasy`)} 4</option>
              <option value="fantasy5">${w(`Fantasy`)} 5</option>
            </optgroup>
            <optgroup label="${w(`Middle Earth`)}">
              <option value="noldor">${w(`Noldor`)}</option>
              <option value="gondor">${w(`Gondor`)}</option>
              <option value="easterling">${w(`Easterling`)}</option>
              <option value="erebor">${w(`Erebor`)}</option>
              <option value="ironHills">${w(`Iron Hills`)}</option>
              <option value="urukHai">${w(`UrukHai`)}</option>
              <option value="moriaOrc">${w(`Moria Orc`)}</option>
            </optgroup>
          </select>
        </div>
        <div id="emblemFieldRow" class="row">
          <label for="emblemField" data-tip="${w(`Tincture of the field`)}">${w(`Field`)}</label>
          <div class="tincture"><span class="swatch"></span><select id="emblemField"></select></div>
        </div>
        <div id="emblemChargeRows" class="row">
          <label for="emblemChargeTincture" data-tip="${w(`Tincture of the main charge. A raster picture keeps its own colours`)}">${w(`Charge`)}</label>
          <div class="tincture"><span class="swatch"></span><select id="emblemChargeTincture"></select></div>
          <label for="emblemChargeSizeNumber" data-tip="${w(`Size of the main charge`)}">${w(`Charge size`)}</label>
          <div class="size" data-tip="${w(`Size of the main charge`)}">
            <input id="emblemChargeSizeSlider" type="range" min=".2" max="3" step=".05" />
            <input id="emblemChargeSizeNumber" type="number" min=".2" max="3" step=".05" />
          </div>
        </div>
        <label for="emblemSizeNumber" data-tip="${O}">${w(`Map size`,{context:`emblem`})}</label>
        <div class="size" data-tip="${O}">
          <input id="emblemSizeSlider" type="range" min="0" max="5" step=".1" />
          <input id="emblemSizeNumber" type="number" min="0" max="5" step=".1" />
        </div>
      </div>
      <div class="armoria">
        <button id="emblemsArmoria" type="button" data-tip="${w(`Open the emblem in Armoria, the heraldry editor: your changes show on the map as you make them`)}"><span class="icon-font"></span> ${w(`Edit in Armoria`)}</button>
      </div>
      <div class="toolbar">
        <button id="emblemsPaste" data-tip="${w(`Edit the COA string by hand, or paste an Armoria edit link, API link or COA string`)}" class="icon-pencil"></button>
        <button id="emblemsCharge" data-tip="${w(`Set the charge: choose, link or upload a picture to place on the field`)}" class="icon-chess-knight"></button>
        <button id="emblemsUpload" data-tip="${w(`Replace the whole emblem with a picture: choose, link or upload an image, such as a ready coat of arms`)}" class="icon-shield-alt"></button>
        <button id="emblemsDownload" data-tip="${w(`Download the emblem as an image`)}" class="icon-download"></button>
        <button id="emblemsGallery" data-tip="${w(`Download all emblems as an HTML gallery (open it in a browser; preparing takes a while)`)}" class="icon-layer-group"></button>
        <button id="emblemsRegenerate" data-tip="${w(`Regenerate the emblem`)}" class="icon-shuffle"></button>
        <button id="emblemsFocus" data-tip="${w(`Show the area or place of the emblem`)}" class="icon-target"></button>
      </div>
      <div id="emblemPasteControl" class="control hidden">
        <textarea id="emblemPaste" spellcheck="false" placeholder="${w(`Armoria link or COA string`)}" data-tip="${w(`The emblem's COA string: edit it, or replace it with an Armoria link or COA string, then Apply`)}"></textarea>
        <button id="emblemPasteApply" type="button" data-tip="${w(`Apply the pasted emblem`)} (Ctrl+Enter)">${w(`Apply`)}</button>
      </div>
      <div id="emblemDownloadControl" class="control hidden">
        <input id="emblemsDownloadSize" data-tip="${w(`Image size in pixels`)}" type="number" value="500" step="100" min="100" max="10000" />
        <span>px</span>
        <button id="emblemsDownloadSVG" data-tip="${w(`Scalable vector image: best quality, opens in a browser or Inkscape`)}">SVG</button>
        <button id="emblemsDownloadPNG" data-tip="${w(`Lossless raster image with a transparent background`)}">PNG</button>
        <button id="emblemsDownloadJPG" data-tip="${w(`Compressed raster image on a white background`)}">JPG</button>
      </div>
    </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`emblemStates`).oninput=tt,n(`emblemProvinces`).oninput=nt,n(`emblemBurgs`).oninput=rt,n(`emblemShapeSelector`).oninput=it,n(`emblemField`).oninput=at,n(`emblemChargeTincture`).oninput=ot,n(`emblemChargeSizeSlider`).oninput=B,n(`emblemChargeSizeNumber`).oninput=B,n(`emblemSizeSlider`).oninput=W,n(`emblemSizeNumber`).oninput=W,n(`emblemsRegenerate`).onclick=ct,n(`emblemsArmoria`).onclick=lt,n(`emblemsCharge`).onclick=()=>en(`charge`),n(`emblemsUpload`).onclick=()=>en(`whole`),n(`emblemsPaste`).onclick=()=>Y(`emblemPasteControl`),n(`emblemPasteApply`).onclick=()=>void q();let t=n(`emblemPaste`);t.onkeydown=e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&q()},t.onpaste=()=>setTimeout(K),t.onchange=K,n(`emblemsDownload`).onclick=()=>Y(`emblemDownloadControl`),n(`emblemsDownloadSVG`).onclick=()=>X(`svg`),n(`emblemsDownloadPNG`).onclick=()=>X(`png`),n(`emblemsDownloadJPG`).onclick=()=>X(`jpeg`),n(`emblemsGallery`).onclick=nn,n(`emblemsFocus`).onclick=st}function et(e){let t=e.parentNode,n=t.dataset.group===`burgEmblems`?`burg`:t.dataset.group===`provinceEmblems`?`province`:`state`,r=+e.dataset.i,i=Q(n,r);if(!i)throw Error(`Cannot edit ${n} emblem ${r}`);k=n,A=`${k}COA${r}`,j=i}function I(){let e=k,t=j,r=n(`emblemStates`),i=n(`emblemProvinces`),a=n(`emblemBurgs`),o=0,s=0,c=0;for(let[t,n]of[[r,`state`],[i,`province`],[a,`burg`]])t.previousElementSibling?.classList.toggle(`active`,e===n);e===`state`?o=t.i:e===`province`?(s=t.i,o=pack.states[t.state].i):(c=t.i,s=pack.cells.province[t.cell]?pack.provinces[pack.cells.province[t.cell]].i:0,o=t.state??0);let l=pack.burgs.filter(e=>e.i&&!e.removed&&e.coa);r.options.length=0,l.filter(e=>!e.state).length&&r.options.add(new Option(pack.states[0].name,`0`,!1,!o)),pack.states.filter(e=>e.i&&!e.removed).forEach(e=>{r.options.add(new Option(e.name,String(e.i),!1,e.i===o))}),i.options.length=0,i.options.add(new Option(``,`0`,!1,!s)),pack.provinces.filter(e=>!e.removed&&e.state===o).forEach(e=>{i.options.add(new Option(e.name,String(e.i),!1,e.i===s))}),a.options.length=0,a.options.add(new Option(``,`0`,!1,!c)),l.filter(e=>s?pack.cells.province[e.cell]===s:e.state===o).forEach(e=>{a.options.add(new Option(e.capital?`👑 ${e.name}`:e.name,String(e.i),!1,e.i===c))}),a.options[0].disabled=!0,h.trigger(A,t.coa),L()}function L(){let e=j;if(!e.coa)return;n(`emblemImage`).setAttribute(`href`,`#${A}`);let t=e.fullName||e.name;k===`burg`&&(t=w(`Burg of {{- burg}}`,{burg:t})),n(`emblemArmiger`).textContent=t??``;let r=n(`emblemShapeSelector`);r.value=e.coa.shield??(`icon`in e.coa?``:`heater`);let i=e.coa,a=z(),o=!!a&&!u.chargeIcon(a.charge)&&!!c.kind(a.charge);n(`emblemShapeRow`).classList.toggle(`hidden`,!o&&!(`icon`in i)),n(`emblemFieldRow`).classList.toggle(`hidden`,!o),n(`emblemChargeRows`).classList.toggle(`hidden`,!o),o&&!(`icon`in i)&&U(`emblemField`,i.t1),o&&a&&(U(`emblemChargeTincture`,a.t),n(`emblemChargeSizeSlider`).value=String(a.size??1),n(`emblemChargeSizeNumber`).value=String(a.size??1));let s=n(`emblemPaste`);if(document.activeElement!==s){let e=G(i);s.value=e?JSON.stringify(e,null,2):``}let l=e.coa.size??1;n(`emblemSizeSlider`).value=String(l),n(`emblemSizeNumber`).value=String(l)}function tt(){let e=+n(`emblemStates`).value;if(e){if(!$(`state`,e))return}else{let e=pack.burgs.filter(e=>e.i&&!e.removed&&!e.state);if(!e.length||!$(`burg`,e[0].i))return}I()}function nt(){let e=+n(`emblemProvinces`).value;if(e){if(!$(`province`,e))return}else if(!$(`state`,+n(`emblemStates`).value))return;I()}function rt(){$(`burg`,+n(`emblemBurgs`).value)&&I()}function it(){let e=n(`emblemShapeSelector`),r=e.value,i=j.coa;if(r)`icon`in i?j.coa=R(i.icon,r,i):i.shield=r;else if(!(`icon`in i)){let t=i.charges?.[0]&&u.chargeArt(i.charges[0].charge);if(!t){e.value=i.shield??`heater`,x(w(`Only an emblem with a charge can show it without a shield`),`warn`);return}j.coa={icon:t,...u.placement(i)}}J(i),t(A)?.remove(),h.trigger(A,j.coa),g(k,j.i),L()}function R(e,t,n){return{t1:`argent`,shield:t,charges:[{charge:u.chargeOf(e),t:`gules`,p:`e`,size:1.5}],...u.placement(n)}}function z(){let e=j.coa;return`icon`in e?void 0:e.charges?.[0]}function at(){let e=j.coa;`icon`in e||(e.t1=n(`emblemField`).value,V())}function ot(){let e=z();e&&(e.t=n(`emblemChargeTincture`).value,V())}function B(e){let t=z(),n=+e.currentTarget.value;t&&n>0&&(t.size=n,V())}function V(){h.trigger(A,j.coa),L()}var H=[[w(`Metals`),o.metals],[w(`Colours`),o.colours],[w(`Stains`),o.stains]];function U(e,t){let r=n(e);r.innerHTML=(H.some(([,e])=>t in e)?``:`<option value="${T(t)}">${T(function(e){let[t,n,r]=e.split(`-`);return r?`${E(t.replace(`semy_of_`,`semy of `).replace(/([a-z])([A-Z])/g,`$1 $2`).toLowerCase())}: ${n} and ${r}`:e}(t))}</option>`)+H.map(([e,t])=>`<optgroup label="${e}">${Object.keys(t).map(e=>`<option value="${e}">${E(e)}</option>`).join(``)}</optgroup>`).join(``),r.value=t,r.previousElementSibling.style.background=function(e){let[,t,n]=e.split(`-`);return n?`repeating-linear-gradient(45deg, ${_[t]??t} 0 3px, ${_[n]??n} 3px 6px)`:_[e]??e}(t)}function st(){re(k,j)}function W(e){let t=S(+e.currentTarget.value||0,0,5);n(`emblemSizeSlider`).value=String(t),n(`emblemSizeNumber`).value=String(t);let{x:r,y:i}=j.coa;u.place(`${k}:${j.i}`,r??null,i??null,t),g(k,j.i)}function ct(){let e=j.coa;u.regenerateOne(`${k}:${j.i}`),J(e),h.trigger(A,j.coa),g(k,j.i),L()}function G(e){if(`icon`in e)return i.pictureCoa(l.get(e.icon));let{size:t,x:n,y:r,...a}=e;return a}function lt(){let e=G(j.coa)??{t1:`sable`};e.charges?.some(({charge:e})=>!u.chargeIcon(e)&&c.kind(e))&&x(w(`Armoria cannot show pictures from the icon library: those charges are missing there`),`warn`);let t=N.start({type:k,id:j.i,entity:j,queue:Promise.resolve()},`${k}:${j.i}`,options.map,new URL(P).origin),n=new URL(P);n.searchParams.set(`coa`,JSON.stringify(e)),n.searchParams.set(`from`,`FMG`),n.searchParams.set(`session`,t),n.searchParams.set(`returnOrigin`,location.origin),ae(n.href)}function K(){let e=n(`emblemPaste`);try{e.value=JSON.stringify(i.parse(e.value),null,2)}catch{}}async function q(){try{let e=n(`emblemPaste`).value;await ut(k,j.i,i.parse(e))}catch(e){x(C(e),`error`)}}async function ut(e,t,n,r){let o=Q(e,t);if(!o)return;let s=options.map,d=o.coa;if(D(n))o.coa={...n,...u.placement(d)};else{if(!r)throw Error(w(`This COA uses art FMG cannot draw`));let t=function(e){if(`icon`in e&&i.pictureCoa(l.get(e.icon)))return Object.values(c.uses(e.icon)).reduce((e,t)=>e+(t??0),0)===1?e.icon:void 0}(d),f=t??l.newId(),p=new File([r],`armoria.svg`,{type:`image/svg+xml`}),m=await a.fromFile(p,f,`emblem`);if(options.map!==s||Q(e,o.i)!==o)return;t?l.update(t,{...m,coa:n}):l.add({id:f,...m,coa:n}),o.coa={icon:f,...u.placement(o.coa)},t||x(w(`This COA uses art FMG cannot draw`),`warn`)}J(d),dt(e,t)&&(h.trigger(A,o.coa),L()),g(e,t)}function J(e){`icon`in e&&i.pictureCoa(l.get(e.icon))&&(Object.keys(c.uses(e.icon)).length||l.remove(e.icon))}function dt(e,t){return b.isOpen(`emblemEditor`)&&k===e&&j.i===t}window.addEventListener(`message`,e=>{let t=N.receive(e,options.map);if(!t)return;let n=t.target;n.queue=n.queue.then(async()=>{Q(n.type,n.id)===n.entity&&await ut(n.type,n.id,t.coa,t.svg)}).catch(e=>x(C(e),`error`))});function en(e){let t=j,n=k,a=A,o=options.map,s=t.coa,c=`icon`in s?``:s.charges?.[0]?u.chargeArt(s.charges[0].charge)??``:``;r.open({current:`icon`in s?s.icon:e===`charge`?c:``,preferCustom:!0,profile:`emblem`,onPick:r=>{if(!r||options.map!==o||Q(n,t.i)!==t)return;let s=t.coa,c=i.pictureCoa(l.get(r));if(c&&D(c))t.coa={...c,...u.placement(s)},J({icon:r});else if(e===`whole`||c)t.coa={icon:r,...u.placement(s)};else if(`icon`in s){let e=s.shield??u.getShield(t.culture??0,t.state);t.coa=R(r,e,s)}else{let e=u.chargeOf(r);s.charges?.length?s.charges[0]={...s.charges[0],charge:e}:s.charges=[{charge:e,t:/^(argent|or)$/.test(s.t1)?`gules`:`or`,p:`e`,size:1.5}]}J(s),h.trigger(a,t.coa),g(n,t.i),dt(n,t.i)&&L()}})}function Y(e){for(let[t,r]of Object.entries({emblemPasteControl:`emblemsPaste`,emblemDownloadControl:`emblemsDownload`})){let i=t===e&&n(t).classList.contains(`hidden`);if(n(t).classList.toggle(`hidden`,!i),n(r).classList.toggle(`pressed`,i),!i)continue;let a=n(t).querySelector(`input, textarea`);a instanceof HTMLTextAreaElement&&a.setSelectionRange(0,0),a?.focus()}}async function X(e){await h.trigger(A,j.coa);let t=n(A);await v([t]);let r=+n(`emblemsDownloadSize`).value,i=await ne(t,r,e!==`svg`),a=document.createElement(`a`);a.download=`${y(`Emblem ${j.fullName||j.name}`)}.${e}`,e===`svg`?function(e,t){t.href=e,t.click()}(i,a):tn(e,i,a,r),Y(`emblemDownloadControl`)}function tn(e,t,n,r){let i=document.createElement(`canvas`),a=i.getContext(`2d`);i.width=r,i.height=r;let o=new Image;o.src=t,o.onload=()=>{e===`jpeg`&&(a.fillStyle=`#fff`,a.fillRect(0,0,i.width,i.height)),a.drawImage(o,0,0,i.width,i.height);let t=i.toDataURL(`image/${e}`,.92);n.href=t,n.click(),window.setTimeout(()=>window.URL.revokeObjectURL(t),6e3)}}function Z(e,t){return new XMLSerializer().serializeToString(te(e,t))}async function nn(){let e=y(`Emblems Gallery`),r=pack.states.filter(e=>e.i&&!e.removed&&e.coa),i=pack.provinces.filter(e=>e.i&&!e.removed&&e.coa),a=pack.burgs.filter(e=>e.i&&!e.removed&&e.coa);await rn(r,i,a),await v([...document.querySelectorAll(`#coas > svg`)]);let o=`<a href="javascript:history.back()">${w(`Go Back`)}</a>`,s=`<div><h2>${w(`States`)}</h2>${r.map(e=>{let t=n(`stateCOA${e.i}`);return`<figure id="state_${e.i}"><a href="#provinces_${e.i}"><figcaption>${e.fullName}</figcaption>${Z(t,200)}</a></figure>`}).join(``)}</div>`,c=r.map(e=>{let t=i.filter(t=>t.state===e.i),r=t.map(e=>{let t=n(`provinceCOA${e.i}`);return`<figure id="province_${e.i}"><a href="#burgs_${e.i}"><figcaption>${e.fullName}</figcaption>${Z(t,200)}</a></figure>`}).join(``);return t.length?`<div id="provinces_${e.i}">${o}<h2>${e.fullName} provinces</h2>${r}</div>`:``}).join(``),l=r.map(e=>{let n=a.filter(t=>t.state===e.i),r=i.filter(t=>t.state===e.i).map(e=>{let r=n.filter(t=>pack.cells.province[t.cell]===e.i),i=r.map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``);return r.length?`<div id="burgs_${e.i}">${o}<h2>${e.fullName} burgs</h2>${i}</div>`:``}).join(``),s=n.filter(e=>!pack.cells.province[e.cell]).map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``);return s&&(r+=`<div><h2>${e.fullName} burgs under direct control</h2>${s}</div>`),r}).join(``),u=a.filter(e=>!e.state),d=u.length?`<div><h2>${w(`Independent burgs`)}</h2>${u.map(e=>{let n=t(`burgCOA${e.i}`);return n?`<figure id="burg_${e.i}"><figcaption>${e.name}</figcaption>${Z(n,200)}</figure>`:``}).join(``)}</div>`:``,f=`<a href="https://azgaar.github.io/Fantasy-Map-Generator" target="_blank">${w(`Azgaar's Fantasy Map Generator`)}</a>`,p=`<a target="_blank" href="https://github.com/Azgaar/Armoria#license">${w(`the license`)}</a>`,m=`<!DOCTYPE html>
    <html>
      <head>
        <title>${w(`{{map}} Emblems Gallery`,{map:options.map.lore.name})}</title>
      </head>
      <style type="text/css">
        body { margin: 0; padding: 1em; font-family: serif; }
        h1, h2 { font-family: "Forum"; }
        div { width: 100%; max-width: 1018px; margin: 0 auto; border-bottom: 1px solid #ddd; }
        figure { margin: 0 0 2em; display: inline-block; transition: 0.2s; }
        figure:hover { background-color: #f6f6f6; }
        figcaption { text-align: center; margin: 0.4em 0; width: 200px; font-family: "Overlock SC"; }
        address { width: 100%; max-width: 1018px; margin: 0 auto; }
        a { color: black; }
        figure > a { text-decoration: none; }
        div > a { float: right; font-family: var(--monospace); margin-top: 0.8em; }
      </style>
      <link href="https://fonts.googleapis.com/css2?family=Forum&family=Overlock+SC" rel="stylesheet" />
      <body>
        <div><h1>${w(`{{map}} Emblems Gallery`,{map:options.map.lore.name})}</h1></div>
        ${s} ${c} ${l} ${d}
        <address>${w(`Generated by {{- generator}}. The tool is free, but images may be copyrighted, see {{- license}}`,{generator:f,license:p})}</address>
      </body>
    </html>`;oe(m,`${e}.html`,`text/plain`)}async function rn(e,t,n){ie.pin(`emblemsDownload`,w(`Preparing for download...`),`warn`);let r=e.map(e=>h.trigger(`stateCOA${e.i}`,e.coa)),i=t.map(e=>h.trigger(`provinceCOA${e.i}`,e.coa)),a=n.map(e=>h.trigger(`burgCOA${e.i}`,e.coa)),o=[...r,...i,...a];await Promise.allSettled(o),ie.unpin(`emblemsDownload`)}function an(e){let t=Number(this.getAttribute(`x`))-e.x,n=Number(this.getAttribute(`y`))-e.y;e.on(`drag`,function(e){this.setAttribute(`x`,String(t+e.x)),this.setAttribute(`y`,String(n+e.y))}),e.on(`end`,function(e){let r=Number(this.parentNode.getAttribute(`font-size`))*Number.parseFloat(this.getAttribute(`width`)||`1`)/2,i=on(this.parentElement?.dataset.group),a=Number(this.dataset.i),o=i&&Number.isInteger(a)?Q(i,a):void 0;if(!i||!o)return;let{width:s,height:c}=options.map.graph,l=S(se(t+e.x+r,2),0,s),d=S(se(n+e.y+r,2),0,c);u.place(`${i}:${a}`,l,d,o.coa.size??null),g(i,a)})}function on(e){if(e===`burgEmblems`)return`burg`;if(e===`provinceEmblems`)return`province`;if(e===`stateEmblems`)return`state`}function Q(e,t){let n=e===`burg`?pack.burgs[t]:e===`province`?pack.provinces[t]:pack.states[t];return n?.coa?n:void 0}function $(e,t){let n=Q(e,t);return n?(k=e,A=`${e}COA${t}`,j=n,!0):!1}function sn(){e(ee.get(`emblems`).find()).selectAll(`use`).call(s().on(`drag`,an)).classed(`draggable`,!0)}function cn(){M?.(),M=void 0,e(ee.get(`emblems`).find()).selectAll(`use`).on(`.drag`,null).attr(`class`,null),j=null,b.destroy(`emblemEditor`)}var ln={open:F,openDefault:async function(){let e=pack.states.find(e=>e.i&&!e.removed&&e.coa),t=pack.burgs.find(e=>e.i&&!e.removed&&e.coa),n=e?`state`:`burg`,r=e??t;if(!r?.coa){x(w(`No emblems to edit, please generate states and burgs first`),`error`);return}let i=`${n}COA${r.i}`;await h.trigger(i,r.coa),F(n,i,r)}};export{ln as EmblemsEditor};