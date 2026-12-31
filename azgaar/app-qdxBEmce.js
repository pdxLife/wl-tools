import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{A as t,An as n,Ar as r,Bn as i,Bt as a,C as o,Ca as s,Ci as c,Ct as l,Di as u,Ea as d,Er as f,Fa as p,Fn as m,Fr as h,Ft as g,G as _,Gi as v,Hn as y,I as b,Ia as ee,In as te,Jn as ne,Ln as x,Ma as re,Mi as ie,Ni as ae,Nr as oe,O as se,Pa as ce,Pi as le,Pn as S,Ra as ue,Rn as de,St as fe,Ta as pe,Ui as me,Un as C,Vn as he,Vt as ge,Wi as _e,Wn as w,Xn as et,Y as tt,Yn as nt,_ as rt,_n as T,a as it,b as E,bn as at,c as ot,dn as st,et as ct,g as lt,ga as ut,gn as dt,jn as ft,k as pt,ki as mt,kr as ht,kt as gt,l as _t,m as en,mn as tn,n as D,nn as O,nt as nn,o as rn,ot as an,qn as on,r as sn,rn as cn,rt as k,sr as ln,st as un,t as dn,tn as fn,tt as pn,u as mn,un as hn,ut as A,v as gn,va as _n,vn as er,vr as tr,w as j,wa as nr,xa as rr,xn as ir,y as ar,ya as or,yi as sr,yn as cr,z as lr}from"./options-model-g1quuUeT.js";import{t as M}from"./controllers-DcUC90yF.js";import{D as ur,E as dr,O as N,T as fr,a as pr,c as mr,f as hr,g as gr,i as P,k as _r,l as ei,n as ti,p as F,r as I,s as ni,u as ri,x as L,y as ii}from"./index-GMZ7MzOX.js";import{Ft as ai,It as oi,J as si,Lt as ci,Nt as li,Pt as ui,Q as di,_ as fi,c as pi,et as mi,i as hi,l as gi,n as _i,ot as ea,pt as ta,r as na,rt as ra,t as R,u as ia}from"./layers-BfH8EJ-D.js";import{_ as aa,c as oa,d as sa,l as z,n as ca,r as la,y as ua}from"./common-utils-9bBtbVSY.js";import{B,O as V,a as H,c as da,i as U,n as fa,t as pa}from"./node-utils-C6c-U09T.js";import{n as ma,t as ha}from"./map-history-CUo0IvVS.js";import{c as ga,t as W}from"./dialog-BGHaf-ct.js";import{t as _a}from"./drag-D0_6nXWx.js";import{t as G}from"./toasts-BWfgyVDa.js";import{a as eo,c as to,i as no,n as ro,r as io,s as ao,t as K}from"./services-BzIJTRAR.js";import{i as oo,n as so,o as co,r as lo,t as uo}from"./canvas-TNp5hEwk.js";import{t as fo}from"./status-line-2RqaakxJ.js";import{n as po,t as mo}from"./environment-BDBII_BV.js";import{t as ho}from"./added-labels-BImgw74O.js";import{t as go}from"./measurers-generator-Cy9HsZ5B.js";import{i as _o,t as es}from"./production-generator-6SHDQgU8.js";import{a as ts,c as ns,l as rs,o as is,r as as,s as os,u as ss}from"./prosperity-BKfe9dMh.js";import{t as cs}from"./graph-override-kEtpyD-V.js";import{n as ls,t as us}from"./heightmap-generator-BABUQZ_L.js";import{t as ds}from"./ice-generator-ClPPqG_U.js";import{n as q,t as fs}from"./logger-mqc6L8RD.js";import{i as ps}from"./notices-D9Mlby4i.js";import{n as ms,t as hs}from"./military-generator-DMKKKrqo.js";import{n as gs}from"./stability-BCilGR6i.js";import{c as _s,l as ec,n as tc,r as nc,s as rc,t as ic}from"./color-utils-CgffuQww.js";import{t as ac}from"./journeys-generator-BPywiMQR.js";import{t as oc}from"./lore-DKl2672s.js";import{t as sc}from"./notes-CzqxQOjD.js";import{n as cc}from"./viewport-CaSi_67N.js";import{i as lc,o as uc}from"./fonts-u-aiu2Vo.js";import{i as dc,s as fc}from"./style-presets-BmP_EC8u.js";import{t as pc}from"./platform-Db4jp0cE.js";import{t as J}from"./camera-8e9lhl30.js";import{n as mc,t as hc}from"./map-pointer-Cf6zH0Xs.js";import{r as gc}from"./development-overlay-CtVQ0-H8.js";import{t as _c}from"./development-view-BqTjg-2n.js";import{n as el}from"./hover-tooltip-BRtLMJe3.js";import{r as tl}from"./highlight-BtqIHuy5.js";import{i as nl,n as rl}from"./local-db-By_UYKT0.js";import{t as il}from"./state-BSYQvKgg.js";import{o as al}from"./draw-heightmap-D6JxLIIg.js";import{t as ol}from"./map-restoration-DPkRPsfJ.js";import{t as sl}from"./styles-0VWegqzC.js";import{t as cl}from"./style-writer-3OFItYNH.js";import{n as ll}from"./file-name-B95gRTjS.js";globalThis.grid={},globalThis.pack={};function ul(e,t){this._basis=new sr(e),this._beta=t}ul.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],i=t[0],a=e[n]-r,o=t[n]-i,s=-1,c;++s<=n;)c=s/n,this._basis.point(this._beta*e[s]+(1-this._beta)*(r+c*a),this._beta*t[s]+(1-this._beta)*(i+c*o));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};var dl=(function e(t){function n(e){return t===1?new sr(e):new ul(e,t)}return n.beta=function(t){return e(+t)},n})(.85);globalThis.options=D.getDefaultOptions();var fl=new Map([[`texture`,{label:P(`Texture`),shortcut:`KeyX`}],[`heightmap`,{label:P(`Heightmap`),shortcut:`KeyH`}],[`lakes`,{label:P(`Lakes`),shortcut:`KeyQ`}],[`koppen`,{label:P(`Köppen`)}],[`biomes`,{label:P(`Biomes`),shortcut:`KeyB`}],[`cells`,{label:P(`Cells`),shortcut:`KeyE`}],[`grid`,{label:P(`Grid`),shortcut:`Semicolon`,hint:`; (${P(`semicolon`)})`}],[`coordinates`,{label:P(`Coordinates`),shortcut:`KeyO`}],[`compass`,{label:P(`Compass`)}],[`rivers`,{label:P(`Rivers`),shortcut:`KeyV`}],[`relief`,{label:P(`Relief`),shortcut:`KeyF`}],[`religions`,{label:P(`Religions`),shortcut:`KeyR`}],[`cultures`,{label:P(`Cultures`),shortcut:`KeyC`}],[`states`,{label:P(`States`),shortcut:`KeyS`}],[`provinces`,{label:P(`Provinces`),shortcut:`KeyP`}],[`zones`,{label:P(`Zones`),shortcut:`KeyZ`}],[`borders`,{label:P(`Borders`),shortcut:`KeyD`}],[`routes`,{label:P(`Routes`),shortcut:`KeyU`}],[`ice`,{label:P(`Ice`),shortcut:`KeyJ`}],[`goods`,{label:P(`Goods`),shortcut:`KeyG`}],[`markets`,{label:P(`Markets`)}],[`trade`,{label:P(`Trade`),shortcut:`Backquote`,hint:`\` (${P(`backtick`)})`}],[`temperature`,{label:P(`Temperature`),shortcut:`KeyT`}],[`precipitation`,{label:P(`Precipitation`),shortcut:`KeyA`}],[`winds`,{label:P(`Winds`),shortcut:`KeyW`}],[`currents`,{label:P(`Currents`)}],[`population`,{label:P(`Population`),shortcut:`KeyN`}],[`emblems`,{label:P(`Emblems`),shortcut:`KeyY`}],[`burgIcons`,{label:P(`Icons`),shortcut:`KeyI`}],[`labels`,{label:P(`Labels`),shortcut:`KeyL`}],[`military`,{label:P(`Military`),shortcut:`KeyM`}],[`markers`,{label:P(`Markers`),shortcut:`KeyK`}],[`journeys`,{label:P(`Journeys`)}],[`rulers`,{label:P(`Rulers`),shortcut:`Equal`,hint:`= (${P(`equal sign`)})`}],[`scaleBar`,{label:P(`Scale Bar`),shortcut:`Slash`,hint:`/ (${P(`slash sign`)})`}],[`vignette`,{label:P(`Vignette`),shortcut:`BracketLeft`,hint:`[ (${P(`left square bracket`)})`}],[`frame`,{label:P(`Frame`)}]]),pl={coastline:P(`Coastline`),controls:P(`Controls`),fogging:P(`Fogging`),landmass:P(`Landmass`),legend:P(`Legend`),ocean:P(`Ocean`)};function ml(e){return e===`map`?P(`Map`):fl.get(e)?.label??pl[e]??e.charAt(0).toUpperCase()+e.slice(1)}function hl({label:e,shortcut:t}){let n=t?.startsWith(`Key`)?t.slice(3).toLowerCase():``,r=n?e.toLowerCase().indexOf(n):-1;return r<0?e:`${e.slice(0,r)}<u>${e[r]}</u>${e.slice(r+1)}`}var gl={political:P(`Political map`),cultural:P(`Cultural map`),religions:P(`Religions map`),provinces:P(`Provinces map`),heightmap:P(`Heightmap`),physical:P(`Physical map`),koppen:`${P(`Climate`)}: ${P(`Köppen classes`)}`,biomes:`${P(`Climate`)}: ${P(`Biomes`)}`,temperature:`${P(`Climate`)}: ${P(`Temperature`)}`,precipitation:`${P(`Climate`)}: ${P(`Precipitation`)}`,winds:`${P(`Climate`)}: ${P(`Winds`)}`,currents:`${P(`Climate`)}: ${P(`Currents`)}`,poi:P(`Places of interest`),goods:P(`Goods and production`),trade:P(`Trade map`),military:P(`Military map`),emblems:P(`Emblems`),landmass:P(`Pure landmass`)},_l=e=>[...fl].find(([,t])=>t.shortcut===e)?.[0],eu=`
  <div class="head">
    <p data-tip="${P(`Select a map layers preset`)}">${P(`Layers preset`)}:</p>
    <select data-tip="${P(`Select a map layers preset`)}" id="layersPreset">
      ${Object.entries(gl).map(([e,t])=>`<option value="${e}">${t}</option>`).join(``)}
      <option hidden value="custom">${P(`Custom (not saved)`)}</option>
    </select>
    <button
      id="savePresetButton"
      data-tip="${P(`Click to save displayed layers as a new preset`)}"
      class="icon-plus sideButton"
      style="display: none"
    ></button>
    <button
      id="removePresetButton"
      data-tip="${P(`Remove`)}"
      class="icon-minus sideButton"
      style="display: none"
    ></button>
    <button id="layersOrderButton" data-tip="${P(`Change the layer order`)}" class="icon-sort-alt-down sideButton"></button>
  </div>
  <div data-tip="${I(P(`Click to toggle the layer`),P(`Ctrl + click to edit layer style`))}" id="mapLayers"></div>
  <div class="tip">${P(`Click to toggle the layer`)}. ${P(`Ctrl + click to edit layer style`)}</div>
  <div id="viewMode" data-tip="${P(`Set view mode`)}">
    <p>${P(`View mode`)}:</p>
    <button data-tip="${P(`Standard view mode for editing the map`)}" id="viewStandard" class="pressed">
      ${P(`Standard`)}
    </button>
    <button
      data-tip="${I(P(`Map presentation in 3D scene`),P(`Works best for heightmap`),P(`Cannot be used for editing`))}"
      id="viewMesh"
    >
      ${P(`3D scene`)}
    </button>
    <button data-tip="${I(P(`Project map on globe`),P(`Cannot be used for editing`))}" id="viewGlobe">${P(`Globe`)}</button>
  </div>
`;U(`layersContent`).innerHTML=eu;function tu(){U(`mapLayers`).replaceChildren(...R.all.flatMap(e=>{let t=fl.get(e.id);if(!t)return[];let n=document.createElement(`button`);return n.dataset.layerId=e.id,n.dataset.tip=I(P(`Toggle {{- layer}}`,{layer:t.label}),P(`Ctrl + click to edit layer style`)),t.shortcut&&(n.dataset.shortcut=t.hint??t.shortcut.replace(`Key`,``)),n.innerHTML=hl(t),n.classList.toggle(`buttonoff`,!R.isOn(e.id)),[n]}))}U(`mapLayers`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.layerId;if(t&&R.has(t)){if(oa(e)&&!options.map.viewOnly)return void M.StyleEditor.open(t);R.toggle(t)}}),U(`layersOrderButton`).addEventListener(`click`,()=>void M.LayersOrder.open()),R.subscribe(tu),R.subscribe(()=>ci.renderNow());var nu;R.subscribe(()=>{H(`canvas3d`)&&(clearTimeout(nu),nu=window.setTimeout(()=>void M.View3d.update(),400))}),tu();var ru=`
  <div class="head">
    <p data-tip="${P(`Select a style preset. State labels may required regeneration if font is changed`)}">${P(`Preset`)}:</p>
    <button type="button" id="stylePreset" data-tip="${P(`Click to select a style preset`)}"></button>
    <button id="addStyleButton" data-tip="${P(`Click to save current style as a new preset`)}" class="icon-plus sideButton"></button>
  </div>
  <div class="head">
    <p data-tip="${P(`Select an element to edit its style`)}">${P(`Element`)}:</p>
    <select data-tip="${P(`Select an element to edit its style`)}" id="styleElementSelect"></select>
    <button id="styleElementTreeButton" data-tip="${P(`Browse all elements and their groups`)}" class="icon-sitemap sideButton"></button>
  </div>
  <div class="head group-row" style="display: none">
    <p data-tip="${P(`Select element group`)}">${P(`Group`)}:</p>
    <select data-tip="${P(`Select element group`)}" id="styleGroupSelect"></select>
  </div>
  <div id="styleForm"></div>
`;U(`styleContent`).innerHTML=ru;var iu=document.createElement(`style`);iu.textContent=`
  :root {
    --style-card-fill: rgba(255, 255, 255, .1);
    --style-card-head: rgba(255, 255, 255, .2);
    --style-group-line: rgba(0, 0, 0, .15);
  }
  #stylePreset { flex: 1 1 auto; min-width: 0; height: 1.6em; margin: 0; padding: 0 .3em; font-size: smaller; display: flex; align-items: center; gap: .4em; background: #fff; color: #000; border: .5px solid #dbdfe6; border-top-color: #abadb3; border-radius: .5px; text-transform: capitalize; cursor: pointer; }
  #stylePreset > span { flex: 1 1 auto; min-width: 0; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #stylePreset::after { content: "▾"; opacity: .6; }
  #styleContent { flex-direction: column; }
  #styleContent > .head + .head { margin-top: 0; }
  #styleForm { min-height: 0; margin: .1em -12px 0; padding: 0 12px; overflow: hidden auto; scrollbar-width: thin; }
  #styleForm .banner { color: darkred; font-weight: 700; margin: .3em 0; }
  #styleForm .banner a { cursor: pointer; text-decoration: underline; }
  #styleForm .pick { margin: 0; flex: 1 1 0; display: flex; align-items: center; gap: .4em; padding: 0.1em .4em; background: #ffffff; font-size: smaller; }
  #styleForm .pick::after { content: "▾"; margin-left: auto; opacity: .6; }
  #styleForm .pick > svg { flex: none; width: 1.4em; height: 1.4em; overflow: visible; }
  #styleForm .reset { flex: none; visibility: hidden; border: 0; background: none; box-shadow: none; color: var(--dark-solid); padding: 0 .2em; margin: 0; cursor: pointer; }
  #styleForm .changed .reset { visibility: visible; }
  #styleForm .reset.blank { visibility: hidden; }
  #styleForm details[data-section] > summary:has(> .gate.changed) { box-shadow: inset 3px 0 0 var(--dark-solid); }
  #styleForm summary > .preview { display: flex; height: 1.6em; } /* reserved, so every header is the same height */
  #styleForm summary > .preview > .sample { font-size: 1.25em; line-height: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #styleForm summary > .preview > .chip { flex: none; width: 3em; height: 1.6em; overflow: visible; }
  #styleForm summary > .preview > .ramp { flex: none; width: 2.6em; height: .9em; border: 1px solid #333; border-radius: 3px; }
  #styleForm summary > .preview > .tex { flex: none; width: 1.8em; height: 1.5em; border: 1px solid #333; border-radius: 3px; background-size: cover; background-position: center; }
  #styleForm summary > .preview > .icon { flex: none; display: flex; }
  #styleForm summary > .preview > .icon > svg { width: 1.5em; height: 1.5em; overflow: visible; }
  #styleForm summary > .preview > .off { opacity: .45; }
`,document.head.append(iu),pa(`checkbox`,`
  input[type="checkbox"].native {
    accent-color: var(--header);
    cursor: pointer;
  }

  input[type="checkbox"]:not(.native) {
    display: none;
  }

  .checkbox,
  .checkbox-label {
    cursor: pointer;
  }

  .checkbox + .checkbox-label:before {
    content: "";
    display: inline-block;
    vertical-align: bottom;
    width: 0.6em;
    height: 0.6em;
    padding: 0.2em;
    margin-right: 0.2em;
    border: 1px solid darkgrey;
    border-radius: 15%;
    background: white;
    font-family: var(--monospace);
  }

  .checkbox:checked + .checkbox-label:before,
  .checkbox:indeterminate + .checkbox-label:before {
    line-height: 0.8em;
    font-weight: bold;
    content: "✓";
    color: #333333;
  }

  .checkbox:indeterminate + .checkbox-label:before {
    content: "–";
  }
`);function au(e,t,n=``,r=``){return`<input id="${e}" class="checkbox" type="checkbox" ${n} /> <label for="${e}" class="checkbox-label" ${r}>${t}</label>`}var ou=`
  <p>${P(`Heightmap customization tools`)}:</p>
  <div id="customizeTools">
    <button data-tip="${P(`Display brushes panel`)}" id="paintBrushes">${P(`Paint Brushes`)}</button>
    <button data-tip="${P(`Template Editor`)}" id="applyTemplate" style="display: none">${P(`Template Editor`)}</button>
    <button data-tip="${P(`Image Converter`)}" id="convertImage" style="display: none">${P(`Image Converter`)}</button>
    <button data-tip="${P(`Render heightmap data as a small monochrome image`)}" id="heightmapPreview">${P(`Preview`)}</button>
    <button data-tip="${P(`Preview the heightmap in a 3D scene`)}" id="heightmap3DView">${P(`3D scene`)}</button>
  </div>
  <p>${P(`Options`)}:</p>
  <div id="customizeOptions">
    <div data-tip="${P(`Heightmap edit mode`)}">${P(`Edit mode`)}: <span id="heightmapEditMode"></span></div>
    <div data-tip="${P(`Render cells below sea level (with a height less than 20)`)}">
      ${au(`renderOcean`,P(`Render ocean cells`))}
    </div>
    <div data-tip="${P(`Show where water flows: arrows point downhill, hatching marks depressions that get filled, blue hatching marks the ones deep enough to become lakes`)}">
      ${au(`showDrainage`,P(`Show drainage`))}
    </div>
    <div
      id="allowErosionBox"
      data-tip="${P(`Regenerate rivers and allow water flow to change heights and form new lakes. Recommended`)}"
    >
      ${au(`allowErosion`,P(`Allow water erosion`))}
    </div>
    <div
      data-tip="${P(`Maximum number of iterations to fill depressions. Increase if rivers end without reaching a lake or the sea`)}"
    >
      <div>${P(`Maximum depression filling iterations`)}:</div>
      <input
        id="resolveDepressionsStepsInput"
        data-option="resolveDepressionsSteps"
        type="range"
        min="0"
        max="500"
        value="250"
      />
      <input
        id="resolveDepressionsStepsOutput"
        data-option="resolveDepressionsSteps"
        type="number"
        min="0"
        max="1000"
        value="250"
      />
    </div>
    <div data-tip="${P(`Depression depth needed to form a new lake. Increase to reduce the number of generated lakes`)}">
      <div>${P(`Depression depth threshold`)}:</div>
      <input
        id="lakeElevationLimitInput"
        data-option="lakeElevationLimit"
        type="range"
        min="0"
        max="80"
        value="20"
      />
      <input
        id="lakeElevationLimitOutput"
        data-option="lakeElevationLimit"
        type="number"
        min="0"
        max="80"
        value="20"
      />
    </div>
  </div>
  <p>${P(`Statistics`)}:</p>
  <div>
    <span>${P(`Land cells`)}: </span><span id="landmassCounter">0</span>
    <span style="margin-left: 0.9em">${P(`Mean height`)}: </span><span id="landmassAverage">0</span>
  </div>
  <p>${P(`Cell info`)}:</p>
  <div>
    <span>${P(`Coord`)}: </span><span id="heightmapInfoX"></span>/<span id="heightmapInfoY"></span><br />
    <span>${P(`Cell`)}: </span><span id="heightmapInfoCell"></span><br />
    <span>${P(`Height`)}: </span><span id="heightmapInfoHeight"></span>
  </div>
`;U(`heightmapMenu`).innerHTML=ou;var su=(e,t,n)=>B(`#${e}`).transition().duration(n).style(`opacity`,String(t));function cu(){su(`loading`,0,3e3).on(`end`,()=>{U(`loading`).hidden=!0}),su(`optionsContainer`,1,2e3),su(`statusLine`,1,3e3)}var lu=e(f());function uu(e){if(e)options.map.seed=e;else{let e=!ha.length,t=new URL(window.location.href).searchParams.get(`seed`);if(e&&t){let e=new URL(window.location.href).searchParams.get(`from`)===`MFCG`&&t.length===13;options.map.seed=e?t.slice(0,-4):t}else options.map.seed=de()}Math.random=(0,lu.default)(options.map.seed)}function du(){let e=U(`seedInput`).value;e===options.map.seed?G(P(`The current map already has this seed`),`error`):t0({seed:e})}function fu(){let e=ha.map((e,t)=>{let n=new Date(e.created).toLocaleTimeString(),r=`<i data-tip="${P(`Click to generate a map with this seed`)}" data-index="${t}" class="icon-history optionsSeedRestore"></i>`;return`<li>${P(`Seed: {{seed}} {{- restore}}. Size: {{width}}x{{height}}. Template: {{template}}. Created: {{created}}`,{seed:e.seed,restore:r,width:e.width,height:e.height,template:e.template,created:n})}</li>`}),t=W.message({title:P(`Seed history`),id:`seedHistory`,message:`<style>
        #seedHistory .optionsSeedRestore { font-size: 12px; cursor: pointer; margin-right: 2px; }
        #seedHistory .optionsSeedRestore:hover { color: blue; }
      </style>
      <ol style="margin: 0; padding-left: 1.5em">${e.join(``)}</ol>`});for(let e of t.querySelectorAll(`.optionsSeedRestore`))e.addEventListener(`click`,()=>pu(Number(e.dataset.index)))}function pu(e){let{seed:t,width:n,height:r,template:i,templatePinned:a}=ha[e];D.set(e=>e.generation.template=i),a?O.set(`template`,i):O.has(`template`)&&O.clear(`template`),t0({seed:t,width:n,height:r})}function mu(){R.init(),gu(),window.addEventListener(`resize`,_u),window.addEventListener(`vite:preloadError`,ed),td(),function(){let e=H(`assistantBubble`);e&&e.addEventListener(`click`,()=>M.Assistant.toggle())}(),!po()&&!mo()&&(window.onbeforeunload=()=>P(`Are you sure you want to navigate away?`)),mo()&&(H(`getAppButton`)?.remove(),H(`saveToDropboxButton`)?.remove(),H(`loadFromDropbox`)?.remove())}var hu=[[`#optionsTrigger`,null,P(`Click to show the Menu`)],[`#regenerate`,P(`New Map!`),P(`Click to generate a new map`)],[`#options .drag-trigger`,null,P(`Drag to move the Menu`)],[`#optionsHide`,null,P(`Click to hide the Menu`)],[`#layersTab`,P(`Layers`),P(`Click to change map layers`)],[`#styleTab`,P(`Style`),P(`Click to open style editor`)],[`#optionsTab`,P(`Options`),P(`Click to change generation and UI options`)],[`#toolsTab`,P(`Tools`),P(`Click to open tools menu`)],[`#aboutTab`,P(`About`),P(`Click to see Generator info`)],[`#newMapButton`,P(`New Map`),P(`Generate a new map based on options`)],[`#exportButton`,P(`Export`),P(`Select format to download image or export map data`)],[`#saveButton`,P(`Save`),P(`Save fully-functional map file`)],[`#loadButton`,P(`Load`),P(`Load fully-functional map (.map or .gz formats)`)],[`#zoomReset`,P(`Zoom Out`,{context:`button`}),P(`Reset map zoom`)],[`#searchButton`,P(`Search`,{context:`button`}),P(`Search map and commands`)],[`#heightmapFinalize > div`,null,P(`Drag to move the pane`)],[`#finalizeHeightmap`,P(`Exit Customization`),P(`Finalize the heightmap and exit the edit mode`)],[`#assistantBubble`,null,P(`Azgaar Assistant`)]];function gu(){for(let[e,t,n]of hu){let r=document.querySelector(e);r&&(t!==null&&(r.textContent=t),n!==null&&(r.dataset.tip=n))}H(`assistantBubble`)?.setAttribute(`aria-label`,P(`Azgaar Assistant`)),localStorage.getItem(`fmg-disable-click-arrow-tooltip`)||fo.pin(`firstVisit`,P(`Click the arrow button for options. Zoom in to see the map in details`));let e=H(`loading-text`)?.firstChild;e&&(e.textContent=P(`Loading`).toUpperCase())}function _u(){D.set(e=>{O.rolls(`mapWidth`)&&window.innerWidth>0&&(e.generation.graph.width=window.innerWidth),O.rolls(`mapHeight`)&&window.innerHeight>0&&(e.generation.graph.height=window.innerHeight)}),lo()}function ed(){navigator.onLine?W.confirm({title:P(`New version released`),message:`${P(`This part of the app failed to load because a new version was released while the page was open.`)}<br>${I(P(`Reload the page to get the new version`),P(`If you have unsaved changes, save the map first`))}`,confirm:P(`Reload`),cancel:P(`Not now`),onConfirm:()=>{window.onbeforeunload=null,location.reload()}}):W.message({title:P(`You are offline`),message:P(`This part of the app was not downloaded before the connection was lost. Reconnect and try again`)})}function td(){U(`statusLine`).insertAdjacentHTML(`afterend`,`<div
      id="mapOverlay"
      style="display: none; position: absolute; inset: 0; align-items: center; justify-content: center; z-index: 10; pointer-events: none; text-align: center; background: rgba(0, 0, 0, 0.5); font-size: 2.4em; color: #fff5da; text-shadow: 0px 1px 4px #4c3a35"
    >${P(`Drop a map file to open`)}</div>`);let e=()=>U(`mapOverlay`);document.addEventListener(`dragover`,t=>{t.stopPropagation(),t.preventDefault(),e().style.display=`flex`}),document.addEventListener(`dragleave`,()=>{e().style.display=`none`}),document.addEventListener(`drop`,t=>{t.stopPropagation(),t.preventDefault();let n=e();n.style.display=`none`;let r=t.dataTransfer?.items;if(r?.length!==1)return;let i=r[0].getAsFile();if(i){if(!i.name.endsWith(`.map`)&&!i.name.endsWith(`.gz`))return W.message({title:P(`Invalid file format`),message:P(`Please upload a map file (.map or .gz formats) you have previously downloaded`)});n.style.display=`flex`,n.innerHTML=`${P(`Uploading`)}<span>.</span><span>.</span><span>.</span>`,W.closeAll(),K.Load.uploadMap(i,()=>{n.style.display=`none`,n.innerHTML=P(`Drop a map file to open`)})}})}var nd=class{name;steps;constructor(e,t){this.name=e,this.steps=t}async run(e){q.group(this.name),q.time(this.name);let t=performance.now();ps();try{for(let t of this.steps){q.time(t.id);let n=performance.now();try{let n=t.run(e);n instanceof Promise&&await m(n)}catch(e){let n=hr(e);throw Error(`${this.name} failed at step "${t.id}": ${n}`,{cause:e})}finally{q.timeEnd(t.id),performance.measure(t.id,{start:n,detail:this.name})}}}finally{q.timeEnd(this.name),performance.measure(this.name,{start:t}),q.groupEnd()}}},rd=new class{config;constructor(){this.config={invasion:{quantity:2,generate:e=>this.addInvasion(e)},rebels:{quantity:1.5,generate:e=>this.addRebels(e)},proselytism:{quantity:1.6,generate:e=>this.addProselytism(e)},crusade:{quantity:1.6,generate:e=>this.addCrusade(e)},disease:{quantity:1.4,generate:e=>this.addDisease(e)},disaster:{quantity:1,generate:e=>this.addDisaster(e)},eruption:{quantity:1,generate:e=>this.addEruption(e)},avalanche:{quantity:.8,generate:e=>this.addAvalanche(e)},fault:{quantity:1,generate:e=>this.addFault(e)},flood:{quantity:1,generate:e=>this.addFlood(e)},tsunami:{quantity:1,generate:e=>this.addTsunami(e)},famine:{quantity:1,generate:e=>this.addFamine(e)}}}rename(e,t){this.living(e).name=nr(t)}recolor(e,t){this.living(e).color=ec(t)}setType(e,t){this.living(e).type=nr(t)}setHidden(e,t){let n=this.living(e);t?n.hidden=!0:delete n.hidden}setImpassable(e,t){let n=this.living(e);t?n.impassable=!0:delete n.impassable}add(e,t,n){let r=pack.zones.length?Math.max(...pack.zones.map(e=>e.i))+1:0,i={i:r,name:nr(e),type:nr(t),color:`url(#hatch${r%42})`,cells:[],tags:[]};return pack.zones.push(i),this.setCells(r,n),r}setCells(e,t){let n=pack.cells.i.length;if(!Array.isArray(t)||!t.length||t.some(e=>!Number.isInteger(e)||e<0||e>=n))throw Error(`The cells must be a non-empty list of cell ids from 0 to ${n-1}`);this.living(e).cells=[...new Set(t)]}setPopulation(e,t,n){let r=new Set(this.living(e).cells);pn.setArea(pn.landCells(e=>r.has(e)),pn.burgIds(e=>r.has(e.cell)),t,n)}remove(e){this.living(e),pack.zones=pack.zones.filter(t=>t.i!==e)}living(e){let t=pack.zones.find(({i:t})=>t===e);if(!t)throw Error(`Zone ${e} does not exist`);return t}regenerate(e=1){this.generate(e),A.remapEntityMultipliers(`zone`,new Map)}generate(e=1){let t=new Uint8Array(pack.cells.i.length);pack.zones=[],Object.values(this.config).forEach(n=>{let r=n.quantity*e,i=x(r,r/2,0,100);for(;i--;)n.generate(t)});for(let e of pack.zones)e&&(e.tags??=[],e.cells=[...new Set(e.cells)])}addInvasion(e){let{cells:t,states:n}=pack,r=tn.list({type:`war`,ongoing:!0}).filter(e=>e.defenders.length);if(!r.length)return;let{attackers:a,defenders:o,name:s}=y(r),[c,l]=[a[0],o[0]],u=t.i.filter(n=>e[n]||t.state[n]!==l?!1:t.c[n].some(e=>t.state[e]===c)),d=i(u,u.map(e=>(t.prosperity?.[e]||0)**2));if(d===void 0)return;let f=[],p=[d],m=C(5,30);for(;p.length;){let n=S(.4)?p.shift():p.pop();if(f.push(n),f.length>=m)break;t.c[n].forEach(n=>{e[n]||t.state[n]===l&&(e[n]=1,p.push(n))})}let h=w({Invasion:5,Occupation:4,Conquest:3,Incursion:2,Intervention:2,Assault:1,Foray:1,Intrusion:1,Irruption:1,Offensive:1,Pillaging:1,Plunder:1,Raid:1,Skirmishes:1}),g=`${T(n[c].name)} ${h}`,_=`Troops of ${n[c].name} have crossed into ${n[l].name} in the ${s}. They raid, besiege and hold the land here, the richest along the border, and its people flee before them.`;pack.zones.push({i:pack.zones.length,name:g,note:_,type:`Invasion`,cells:f,color:`url(#hatch1)`})}addRebels(e){let{cells:t,states:n}=pack,r=(e=.5)=>(1-e)**2,a=n.filter(e=>e.i&&!e.removed&&e.neighbors?.some(Boolean)),o=i(a,a.map(e=>r(gs.get(e.i)?.stability)));if(!o)return;let s=y(o.neighbors.filter(e=>e&&!n[e].removed));if(!s)return;let c=gs.getProvinces(o.i).filter(e=>e.province.people),l=c.length?i(c,c.map(e=>r(e.stability))):void 0,u=l?.province,d=e=>t.state[e]===o.i&&(!u||rs.ofCell(e)===u),f=e=>t.c[e].some(e=>t.state[e]===s),p=[],m=[],h=t.i.filter(e=>d(e)&&f(e)),g=h.length?y(h):void 0,_=u?.burg?.cell,v=g??(u&&(_!==void 0&&d(_)?_:t.i.find(d)));v!==void 0&&m.push(v);let b=C(10,30);for(;m.length;){let n=m.shift();if(p.push(n),p.length>=b)break;t.c[n].forEach(t=>{e[t]||d(t)&&(e[t]=1,g===void 0||t%4==0||f(t))&&m.push(t)})}let ee=l?.parts,te=!!ee&&ee.burden<=-.1&&Object.values(ee).every(e=>e>=ee.burden),ne=w(te?{"Tax Revolt":3,"Tax Rebels":2,"Tithe Riots":1,"Peasant Revolt":1}:{Rebels:5,Insurrection:2,Mutineers:1,Insurgents:1,Rebellion:1,Renegades:1,Revolters:1,Revolutionaries:1,Rioters:1,Separatists:1,Secessionists:1,Conspiracy:1}),x=u?.id?pack.provinces[u.id]:void 0,re=te?x??o:g!==void 0||!x?n[s]:x,ie=`${T(re.name)} ${ne}`,ae=x?.name??o.name,oe=ee&&this.getUnrestCause(ee),se=te?`Crushed by the taxes of ${o.name}, the people of ${ae} refuse to pay and have taken up arms against the tax collectors.`:g===void 0?`${ae} has risen against the rule of ${o.name}${oe?`. ${oe}`:``}.`:`People of ${o.name} along the border with ${n[s].name} have taken up arms against their rulers, backed by their neighbor${oe?`. ${oe}`:``}.`;pack.zones.push({i:pack.zones.length,name:ie,note:se,type:`Rebels`,cells:p,color:`url(#hatch3)`})}addProselytism(e){let{cells:t,religions:n}=pack,r=n.filter(e=>e.i&&!e.removed&&e.type===`Organized`),i=y(r);if(!i)return;let a=t.i.filter(e=>t.h[e]>=20&&t.pop[e]&&t.religion[e]!==i.i&&t.c[e].some(e=>t.religion[e]===i.i)),o=y(a);if(o===void 0)return;let s=t.religion[o],c=[],l=[o],u=C(10,30);for(;l.length;){let n=l.shift();if(c.push(n),c.length>=u)break;t.c[n].forEach(n=>{e[n]||t.religion[n]===s&&(t.h[n]<20||!t.pop[n]||(e[n]=1,l.push(n)))})}let d=`${T(i.name.split(` `)[0])} Proselytism`,f=`Missionaries of ${i.name} preach among the followers of ${n[s]?.name||`other faiths`} here, winning converts village by village.`;pack.zones.push({i:pack.zones.length,name:d,note:f,type:`Proselytism`,cells:c,color:`url(#hatch6)`})}addCrusade(e){let{cells:t,religions:n}=pack,r=n.filter(e=>!e.removed&&e.type===`Heresy`);if(!r.length)return;let i=y(r),a=t.i.filter(n=>!e[n]&&t.religion[n]===i.i);if(!a.length)return;for(let t of a)e[t]=1;let o=`${T(i.name.split(` `)[0])} Crusade`,s=`${i.name} is condemned as heresy. Crusaders march against its followers wherever they live, burning their shrines.`;pack.zones.push({i:pack.zones.length,name:o,note:s,type:`Crusade`,cells:Array.from(a),color:`url(#hatch6)`})}addDisease(e){let{cells:t,burgs:n}=pack,r=n.filter(t=>!e[t.cell]&&t.i&&!t.removed),a=i(r,this.getBurgTrade(r).map((e,t)=>Math.sqrt(e)*(r[t].port?2:1)));if(!a)return;let o=[],s=[],c=C(20,40),u=new et;for(u.push({e:a.cell,p:0},0);u.length;){let n=u.pop();(t.burg[n.e]||t.pop[n.e])&&o.push(n.e),e[n.e]=1,t.c[n.e].forEach(e=>{let t=E.getRoute(n.e,e)?5:100,r=n.p+t;r>c||(!s[e]||r<s[e])&&(s[e]=r,u.push({e,p:r},r))})}let d=this.getDiseaseName(`color`),f=this.getDiseaseName(`animal`),p=this.getDiseaseName(`adjective`),m=w({color:2,animal:1,adjective:1}),h=m===`color`?d:m===`animal`?f:p,{temperature:g,precipitation:_}=l.getMonths(t.g[a.cell]),v=L(ie(g)??0,10,25),y=1-L(Math.min(...g),-5,10),b=L(mt(_),400,1500),ee={Fever:3+4*v*b,Plague:3,Cough:1+4*y,Flu:1+3*y,Pox:2,Cholera:1+3*v*b,Typhoid:1+2*v,Leprosy:1,Smallpox:2-b,Pestilence:1,Malaria:4*v*b,Dropsy:1},te=`${h} ${i(Object.keys(ee),Object.values(ee))}`,ne=a.port?`the port of ${a.name}, brought by ships`:`the market of ${a.name}`,x=`An outbreak of ${te.toLowerCase()} that began in ${ne}. Merchants and travelers carry it along the roads.`;pack.zones.push({i:pack.zones.length,name:te,note:x,type:`Disease`,cells:o,color:`url(#hatch12)`})}getUnrestCause(e){let t={remoteness:`The capital is far away, and its rule is weak here`,diversity:`Its people are strangers to the ruling culture`,corruption:`Corrupt officials have turned the people against their rulers`,army:`The army goes unpaid and does not keep order`},[n,r]=Object.entries(e).filter(([e])=>e in t).reduce((e,t)=>t[1]<e[1]?t:e,[``,0]);return r<=-.05?t[n]:void 0}getBurgTrade(e){let t=[];for(let[e,,,n,r,i]of pack.deals)n!==on.kept&&(t[e]=(t[e]||0)+r*i);return e.map(e=>t[e.i]||0)}addFamine(e){let{cells:t,states:n}=pack;if(!t.prosperity)return;let r=(n,r)=>!e[n]&&t.pop[n]>0&&t.prosperity[n]>0&&t.prosperity[n]<=r,a=t.i.filter(e=>r(e,20)),o=i(a,a.map(e=>(21-t.prosperity[e])**2));if(o===void 0)return;let s=[],c=[o];e[o]=1;let l=C(10,40);for(;c.length&&s.length<l;){let n=c.shift();s.push(n);for(let i of t.c[n])r(i,30)&&(e[i]=1,c.push(i))}if(s.length<3)return;let u=n[t.state[o]],d=u?.i?u.name:k.getCulture(t.culture[o]),f=w({Famine:5,Hunger:2,Dearth:1,Starvation:1});pack.zones.push({i:pack.zones.length,name:`${T(d)} ${f}`,note:`The poorest countryside of ${d}. The harvest has failed, and its people have no money to buy grain from the markets, so they go hungry.`,type:`Famine`,cells:s,color:`url(#hatch10)`})}getDiseaseName(e){return y(e===`color`?[`Amber`,`Azure`,`Black`,`Blue`,`Brown`,`Crimson`,`Emerald`,`Golden`,`Green`,`Grey`,`Orange`,`Pink`,`Purple`,`Red`,`Ruby`,`Scarlet`,`Silver`,`Violet`,`White`,`Yellow`]:e===`animal`?[`Ape`,`Bear`,`Bird`,`Boar`,`Cat`,`Cow`,`Deer`,`Dog`,`Fox`,`Goat`,`Horse`,`Lion`,`Pig`,`Rat`,`Raven`,`Sheep`,`Spider`,`Tiger`,`Viper`,`Wolf`,`Worm`,`Wyrm`]:[`Blind`,`Bloody`,`Brutal`,`Burning`,`Deadly`,`Fatal`,`Furious`,`Great`,`Grim`,`Horrible`,`Invisible`,`Lethal`,`Loud`,`Mortal`,`Savage`,`Severe`,`Silent`,`Unknown`,`Venomous`,`Vicious`])}addDisaster(e){let{cells:t,burgs:n}=pack,r=e=>{let[n,r]=t.p[e],{temperature:i,precipitation:a}=l.getMonths(t.g[e]),{fronts:o,hurricanes:s}=l.getStorms(n,r),{force:c}=l.getWind(n,r,null),u=Math.max(...i),d=a[i.indexOf(u)],f=mt(a),p=Math.max(50,20*(ie(i)??0)+140),m=L(u,10,18),h=L(u,16,24),g=L(u,8,15)*(1-L(u,20,27)),_=1-L(d,10,50),v=L(d,40,120),y=L(c,3,5),b=1-L(t.h[e],30,45),ee=L(f,200,500);return{Drought:3*(L(f/p,.3,.7)*(1-L(f/p,1,2)))*m,Storms:3*L(o,2,6)*y,Hurricane:10*L(s,1,3)*y,Tornadoes:2*L(o,1,3)*y*h*v*b,Wildfires:h*_*ee,Blight:g*v,Earthquake:.2}},a=n.filter(t=>t.i&&!t.removed&&!e[t.cell]).flatMap(e=>Object.entries(r(e.cell)).map(([t,n])=>({burg:e,type:t,risk:n})));if(!a.length)return;let o=a.map(({risk:e})=>e),{burg:s,type:c,risk:u}=i(a,o);e[s.cell]=1;let d=[],f=[],p=C(5,25),m=new et;for(m.push({e:s.cell,p:0},0);m.length;){let n=m.pop();(t.burg[n.e]||t.pop[n.e])&&d.push(n.e),e[n.e]=1,t.c[n.e].forEach(e=>{let t=C(1,10),i=n.p+t;i>p||r(e)[c]<u/3||(!f[e]||i<f[e])&&(f[e]=i,m.push({e,p:i},i))})}let h=`${T(s.name)} ${c}`,g={Drought:`No rain has fallen around ${s.name} for months. Wells run dry and the crops wither in the fields.`,Storms:`Storms batter ${s.name} and the land around, flattening crops and tearing off roofs.`,Hurricane:`A hurricane has come from the warm sea over ${s.name}, flooding the land and leaving few roofs standing.`,Tornadoes:`Tornadoes have torn through the land around ${s.name}, leaving a trail of wrecked farms.`,Wildfires:`Wildfires burn around ${s.name}, and smoke hangs over the burnt fields and woods.`,Blight:`A blight rots the crops around ${s.name}, and the harvest is lost.`,Earthquake:`An earthquake has struck ${s.name} and the land around, toppling houses and blocking roads.`};pack.zones.push({i:pack.zones.length,name:h,note:g[c],type:`Disaster`,cells:d,color:`url(#hatch5)`})}addEruption(e){let{cells:t,markers:n}=pack,r=y(n.filter(t=>t.type===`volcanoes`&&!e[t.cell]));if(!r)return;e[r.cell]=1,r.note&&=r.note.replace(/^(Dormant|Active) volcano/,`Erupting volcano`);let i=r.name?`${r.name.replace(` Volcano`,``)} Eruption`:`Volcano Eruption`,a=[],o=[r.cell],s=C(10,30);for(;o.length;){let n=S(.5)?o.shift():o.pop();if(a.push(n),a.length>=s)break;t.c[n].forEach(n=>{e[n]||t.h[n]<20||(e[n]=1,o.push(n))})}pack.zones.push({i:pack.zones.length,name:i,note:`${r.name||`The volcano`} is erupting. Ash and lava cover the land around it, and people flee its slopes.`,type:`Eruption`,cells:a,color:`url(#hatch7)`})}addAvalanche(e){let{cells:t}=pack,n=e=>Math.min(...l.getMonths(t.g[e]).temperature)<0,r=t.i.filter(r=>!e[r]&&E.isConnected(r)&&t.h[r]>=70&&n(r));if(!r.length)return;let i=y(r);e[i]=1;let a=[],o=[i],s=C(3,15);for(;o.length;){let n=S(.3)?o.shift():o.pop();if(a.push(n),a.length>=s)break;t.c[n].forEach(n=>{e[n]||t.h[n]<65||(e[n]=1,o.push(n))})}let c=`${T(k.getCultureShort(t.culture[i]))} Avalanche`;pack.zones.push({i:pack.zones.length,name:c,note:`Avalanches have buried the mountain road here. The pass is closed until the snow is cleared.`,type:`Avalanche`,cells:a,color:`url(#hatch5)`})}addFault(e){let t=pack.cells,n=t.i.filter(n=>!e[n]&&t.h[n]>50&&t.h[n]<70);if(!n.length)return;let r=y(n);e[r]=1;let i=[],a=[r],o=C(3,15);for(;a.length;){let n=a.pop();if(t.h[n]>=20&&i.push(n),i.length>=o)break;t.c[n].forEach(n=>{e[n]||t.r[n]||(e[n]=1,a.push(n))})}let s=`${T(k.getCultureShort(t.culture[r]))} Fault`;pack.zones.push({i:pack.zones.length,name:s,note:`A fault line where the ground cracks and shakes with frequent tremors. Few dare to build here.`,type:`Fault`,cells:i,color:`url(#hatch2)`})}addFlood(e){let t=pack.cells,n=ie(t.fl.filter(Boolean))??0,r=e=>t.r[e]&&t.fl[e]>=n,a=t.i.filter(n=>!e[n]&&t.h[n]<50&&t.burg[n]&&r(n)),o=e=>Math.max(...l.getMonths(t.g[e]).precipitation),s=i(a,a.map(e=>t.fl[e]*o(e)));if(s===void 0)return;e[s]=1;let c=t.r[s],u=[],d=[s],f=C(5,30);for(;d.length&&u.length<f;){let n=d.shift();if(u.push(n),r(n))for(let i of t.c[n])e[i]||t.h[i]<20||t.h[i]>=50||!r(i)&&t.h[i]>t.h[n]+3||(e[i]=1,d.push(i))}let p=pack.burgs[t.burg[s]].name,m=`${T(p)} Flood`,h=pack.rivers.find(e=>e.i===c);pack.zones.push({i:pack.zones.length,name:m,note:`The ${h?`${h.name} ${h.type.toLowerCase()}`:`river`} has burst its banks at ${p}, flooding the streets and the fields along it.`,type:`Flood`,cells:u,color:`url(#hatch13)`})}addTsunami(e){let{cells:t,features:n}=pack,r=t.i.filter(r=>!e[r]&&t.t[r]===-1&&n[t.f[r]].type!==`lake`);if(!r.length)return;let i=y(r);e[i]=1;let a=[],o=[i],s=C(10,30);for(;o.length;){let n=o.shift();if(t.t[n]===1&&a.push(n),a.length>=s)break;t.c[n].forEach(n=>{e[n]||t.t[n]>2||pack.features[t.f[n]].type!==`lake`&&(e[n]=1,o.push(n))})}let c=`${T(k.getCultureShort(t.culture[i]))} Tsunami`;pack.zones.push({i:pack.zones.length,name:c,note:`A great wave from the sea has struck this coast, wrecking harbors and drowning the villages along the shore.`,type:`Tsunami`,cells:a,color:`url(#hatch13)`})}},id=[`Folk`,`Organized`,`Cult`,`Heresy`],ad=[`global`,`state`,`culture`],od={Number:1,Being:3,Adjective:5,"Color + Animal":5,"Adjective + Animal":5,"Adjective + Being":5,"Adjective + Genitive":1,"Color + Being":3,"Color + Genitive":3,"Being + of + Genitive":2,"Being + of the + Genitive":1,"Animal + of + Genitive":1,"Adjective + Being + of + Genitive":2,"Adjective + Animal + of + Genitive":2},sd=[];for(let e in od)for(let t=0;t<od[e];t++)sd.push(e);var Y={number:[`One`,`Two`,`Three`,`Four`,`Five`,`Six`,`Seven`,`Eight`,`Nine`,`Ten`,`Eleven`,`Twelve`],being:`Ancestor.Ancient.Avatar.Brother.Champion.Chief.Council.Creator.Deity.Divine One.Elder.Enlightened Being.Father.Forebear.Forefather.Giver.God.Goddess.Guardian.Guide.Hierarch.Lady.Lord.Maker.Master.Mother.Numen.Oracle.Overlord.Protector.Reaper.Ruler.Sage.Seer.Sister.Spirit.Supreme Being.Transcendent.Virgin`.split(`.`),animal:`Antelope.Ape.Badger.Basilisk.Bear.Beaver.Bison.Boar.Buffalo.Camel.Cat.Centaur.Cerberus.Chimera.Cobra.Cockatrice.Crane.Crocodile.Crow.Cyclope.Deer.Dog.Direwolf.Drake.Dragon.Eagle.Elephant.Elk.Falcon.Fox.Goat.Goose.Gorgon.Gryphon.Hare.Hawk.Heron.Hippogriff.Horse.Hound.Hyena.Ibis.Jackal.Jaguar.Kitsune.Kraken.Lark.Leopard.Lion.Manticore.Mantis.Marten.Minotaur.Moose.Mule.Narwhal.Owl.Ox.Panther.Pegasus.Phoenix.Python.Rat.Raven.Roc.Rook.Scorpion.Serpent.Shark.Sheep.Snake.Sphinx.Spider.Swan.Tiger.Turtle.Unicorn.Viper.Vulture.Walrus.Wolf.Wolverine.Worm.Wyvern.Yeti`.split(`.`),adjective:`Aggressive.Almighty.Ancient.Beautiful.Benevolent.Big.Blind.Blond.Bloody.Brave.Broken.Brutal.Burning.Calm.Celestial.Cheerful.Crazy.Cruel.Dead.Deadly.Devastating.Distant.Disturbing.Divine.Dying.Eternal.Ethernal.Empyreal.Enigmatic.Enlightened.Evil.Explicit.Fair.Far.Fat.Fatal.Favorable.Flying.Friendly.Frozen.Giant.Good.Grateful.Great.Happy.High.Holy.Honest.Huge.Hungry.Illustrious.Immutable.Ineffable.Infallible.Inherent.Last.Latter.Lost.Loud.Lucky.Mad.Magical.Main.Major.Marine.Mythical.Mystical.Naval.New.Noble.Old.Otherworldly.Patient.Peaceful.Pregnant.Prime.Proud.Pure.Radiant.Resplendent.Sacred.Sacrosanct.Sad.Scary.Secret.Selected.Serene.Severe.Silent.Sleeping.Slumbering.Sovereign.Strong.Sunny.Superior.Supernatural.Sustainable.Transcendent.Transcendental.Troubled.Unearthly.Unfathomable.Unhappy.Unknown.Unseen.Waking.Wild.Wise.Worried.Young`.split(`.`),genitive:`Cold.Day.Death.Doom.Fate.Fire.Fog.Frost.Gates.Heaven.Home.Ice.Justice.Life.Light.Lightning.Love.Nature.Night.Pain.Snow.Springs.Summer.Thunder.Time.Victory.War.Winter`.split(`.`),theGenitive:[`Abyss`,`Blood`,`Dawn`,`Earth`,`East`,`Eclipse`,`Fall`,`Harvest`,`Moon`,`North`,`Peak`,`Rainbow`,`Sea`,`Sky`,`South`,`Stars`,`Storm`,`Sun`,`Tree`,`Underworld`,`West`,`Wild`,`Word`,`World`],color:`Amber.Black.Blue.Bright.Bronze.Brown.Coral.Crimson.Dark.Emerald.Golden.Green.Grey.Indigo.Lavender.Light.Magenta.Maroon.Orange.Pink.Plum.Purple.Red.Ruby.Sapphire.Teal.Turquoise.White.Yellow`.split(`.`)},cd={Folk:{Shamanism:4,Animism:4,Polytheism:4,"Ancestor Worship":2,"Nature Worship":1,Totemism:1},Organized:{Polytheism:7,Monotheism:7,Dualism:3,Syncretism:2,Pantheism:2,"Non-theism":2,Philosophical:1,Ethical:1,Deism:1,Henotheism:1},Cult:{Cult:5,"Dark Cult":5,Sect:1},Heresy:{Heresy:1}},ld={Shamanism:{"Culture + type":1},Animism:{"Culture + type":1},Polytheism:{"Random + type":4,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":6,"Culture + type":4,"Type + of the + meaning":2},"Ancestor Worship":{"Culture + type":1},"Nature Worship":{"Culture + type":1},Totemism:{"Culture + type":1},Monotheism:{"Random + type":2,"Random + ism":1,"Supreme + ism":6,"Faith of + Supreme":6,"Place + ism":1,"Culture + ism":1,"Place + ian + type":4,"Culture + type":3},Dualism:{"Random + type":3,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":3},Syncretism:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":2},Pantheism:{"Random + type":3,"Random + ism":1,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4,"Type + of the + meaning":2},"Non-theism":{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Philosophical:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Ethical:{"Random + type":3,"Random + ism":2,"Place + ism":1,"Culture + ism":3,"Place + ian + type":4,"Culture + type":5},Deism:{"Random + type":2,"Random + ism":1,"Supreme + ism":3,"Faith of + Supreme":3,"Place + ism":1,"Culture + ism":2,"Place + ian + type":5,"Culture + type":4},Henotheism:{"Random + type":2,"Random + ism":1,"Supreme + ism":2,"Faith of + Supreme":2,"Place + ism":1,"Culture + ism":2,"Place + ian + type":6,"Culture + type":4,"Type + of the + meaning":2},Cult:{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":2},"Dark Cult":{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":3},Sect:{"Burg + ian + type":2,"Random + ian + type":1,"Type + of the + meaning":2},Heresy:{"Burg + ian + type":3,"Random + ism":3,"Random + ian + type":2,"Type + of the + meaning":1}},ud={Shamanism:{Beliefs:3,Shamanism:1,Druidism:1,Spirits:1},Animism:{Spirits:3,Beliefs:1},Polytheism:{Pantheon:3,Deities:2,Gods:1},"Ancestor Worship":{Beliefs:1,Forefathers:2,Ancestors:2},"Nature Worship":{Beliefs:3,Druids:1,Spirits:1},Totemism:{Beliefs:2,Totems:2,Idols:1},Monotheism:{Religion:2,Church:3,Faith:1,Creed:1,Commandments:1},Dualism:{Religion:3,Faith:1},Syncretism:{Faith:2,Religion:2,Beliefs:1},Pantheism:{Religion:1,Faith:1},"Non-theism":{Beliefs:3,Spirits:1},Philosophical:{Philosophy:3,Doctrine:2,School:1,Way:1},Ethical:{Ethics:2,Doctrine:2,Path:2,Way:2,Precepts:1},Deism:{Faith:2,Religion:1,Church:1,Creed:1},Henotheism:{Faith:2,Religion:1,Gods:1,Pantheon:1},Cult:{Cult:4,Sect:2,Arcanum:1,Order:1,Worship:1,Mysticism:1},"Dark Cult":{Cult:2,Blasphemy:1,Circle:1,Coven:1,Idols:1,Occultism:1},Sect:{Sect:4,Society:1,Brotherhood:1,Circle:1,Way:1},Heresy:{Heresy:3,Sect:2,Apostates:1,Brotherhood:1,Circle:1,Dissent:1,Dissenters:1,Iconoclasm:1,Schism:1,Society:1}},dd={Folk:()=>0,Organized:()=>x(5,3,.1,10,1),Cult:()=>x(.5,.5,.1,5,1),Heresy:()=>x(1,.5,.1,5,1)};function fd(e){let t=pack.cultures[e]?.ancestry?.trim();return t?new Set(pack.cultures.filter(e=>e.i&&!e.removed&&e.ancestry?.trim()===t).map(e=>e.i)):new Set([e])}var pd=new class{regenerate(){let e=pack.religions?.filter(e=>e.i&&e.lock&&!e.removed)??[];this.generate(),A.remapEntityMultipliers(`religion`,new Map([[0,0],...e.map(e=>[e.i,e.i])]))}generate(){let e=pack.religions?.filter(e=>e.i&&e.lock&&!e.removed)||[],t=this.generateFolkReligions(),n=this.generateOrganizedReligions(options.generation.religions.limit,e),r=this.specifyReligions([...t,...n]),i=this.combineReligions(r,e),a=this.expandReligions(i),o=this.defineOrigins(a,i),s=this.generateHeresies(o,a),c=[...o,...s];for(let e of c)e&&(e.tags=e.tags??[]);this.expandHeresies(c,a,s),pack.religions=c,pack.cells.religion=a,this.checkCenters()}generateFolkReligions(){let e=pack.cultures.filter(e=>e.i&&!e.removed),t=[],n=new Map;for(let r of e){let e=r.ancestry?.trim();if(e){let t=n.get(e);t?t.push(r):n.set(e,[r])}else t.push({type:`Folk`,form:w(cd.Folk),culture:r.i,center:r.center})}for(let e of n.values()){let n=e[0];t.push({type:`Folk`,form:w(cd.Folk),culture:n.i,center:n.center})}return t}generateOrganizedReligions(e,t){let n=pack.cells,r=e-t.filter(({type:e})=>e===`Organized`||e===`Cult`).length;if(r<1)return[];let i=function(){let e=pack.burgs.filter(e=>e.i&&!e.removed);return e.length>=r?e.sort((e,t)=>t.population-e.population).map(e=>e.cell):n.i.filter(e=>n.s[e]>2).sort((e,t)=>n.s[t]-n.s[e])}(),a=function(){let a=[],o=u();for(let{center:e}of t)o.add(n.p[e]);let s=(options.map.graph.width+options.map.graph.height)/2/e;for(let e of i){let[t,i]=n.p[e];if(o.find(t,i,s)===void 0&&(a.push(e),o.add([t,i]),a.length===r))return a}return q.warn(`Placed only ${a.length} of ${r} religions`),a}(),o=Math.floor(C(1,4)/10*a.length),s=a.length-o,c=e=>e<s?`Organized`:`Cult`;return a.map((e,t)=>{let r=c(t);return{type:r,form:w(cd[r]),culture:n.culture[e],center:e}})}specifyReligions(e){let{cells:t,cultures:n}=pack;return e.map(({type:e,form:i,culture:a,center:o})=>{let s=this.getDeityName(a),c=i===`Non-theism`||i===`Animism`?null:s??null,l=t.state[o],[u,d]=this.generateReligionName(e,i,s,o);d===`state`&&!l&&(d=`global`);let f=dd[e](),p=r(n[a],e);return{name:u,type:e,form:i,culture:a,center:o,deity:c,expansion:d,expansionism:f,color:p}});function r(e,t){return e.i?t===`Folk`?e.color:t===`Heresy`?rc(e.color,.35,.2):t===`Cult`?rc(e.color,.5,0):rc(e.color,.25,.4):_s()}}combineReligions(e,t){let n=[{name:`No religion`,i:0}],{lockedReligionQueue:r,reservedOriginIds:i,highestReservedIndex:a,codes:o,numberLockedFolk:s}=function(){let e=t.map(e=>({...e})).sort((e,t)=>e.i-t.i),n=new Set(t.map(e=>e.i)),r=new Set(t.flatMap(e=>e.origins??[]).filter(e=>e>0&&!n.has(e)));return{lockedReligionQueue:e,reservedOriginIds:r,highestReservedIndex:Math.max(...n,...r,0),codes:t.length>0?t.map(e=>e.code):[],numberLockedFolk:t.filter(({type:e})=>e===`Folk`).length}}(),c=Math.max(a+1,e.length+t.length+i.size+1-s);for(let a=1,s=0;a<c;a=n.length)if(a===r[0]?.i){let e=r.shift();n.push(e)}else if(i.has(a))n.push({i:a,type:`Folk`,culture:0,name:`Removed religion`,removed:!0});else if(s<e.length){let r=e[s];if(s++,r.type===`Folk`&&t.some(({type:e,culture:t})=>{if(e!==`Folk`)return!1;if(t===r.culture)return!0;let n=pack.cultures[r.culture]?.ancestry?.trim(),i=pack.cultures[t]?.ancestry?.trim();return!!(n&&i&&n===i)}))continue;let i=l(r),c=dt(i,o);o.push(c),n.push({...r,i:a,name:i,code:c})}else n.push({i:a,type:`Folk`,culture:0,name:`Removed religion`,removed:!0});return n;function l({name:n,type:r,culture:i}){if(r!==`Folk`)return n;let a=fd(i);return(e.some(({type:e,culture:t,expansion:n})=>a.has(t)&&e===`Organized`&&n===`culture`)||t.some(({type:e,culture:t,expansion:n})=>a.has(t)&&e===`Organized`&&n===`culture`))&&n.slice(0,3)!==`Old`?`Old ${n}`:n}}defineOrigins(e,t){let n={Organized:{clusterSize:100,maxReligions:2},Cult:{clusterSize:50,maxReligions:3}},r=[...t];for(let i of t){let{i:t,type:a,culture:o,expansion:s,center:c}=i;if(t===0){r[t]={...i,origins:null};continue}if(i.lock||a===`Heresy`)continue;if(a===`Folk`){r[t]={...i,origins:[0]};continue}let l=fd(o),u=r.find(({culture:e,type:t})=>t===`Folk`&&l.has(e));if(u&&o&&s===`culture`&&te(2)(c)){r[t]={...i,origins:[u.i]};continue}let{clusterSize:d,maxReligions:f}=n[a],p=u?.i||0,m=this.getReligionsInRadius(pack.cells.c,c,e,t,d,f,p,r);r[t]={...i,origins:m}}return r}generateHeresies(e,t){let n=e.filter(e=>e.type===`Organized`&&!e.lock&&!e.removed&&(e.expansionism??0)>=3);if(!n.length)return[];let r=new Set(n.map(e=>e.i)),i=new Map;for(let e of pack.cells.i){let n=t[e];if(!r.has(n)||!pack.cells.c[e].some(e=>t[e]!==n))continue;let a=i.get(n)??[];a.push(e),i.set(n,a)}let a=new Set(e.filter(e=>!e.removed).map(e=>e.center)),o=e.map(e=>e.code),s=[];for(let t of n){let n=(i.get(t.i)??[]).filter(e=>!a.has(e)),r=x(0,1,0,3);for(let i=0;i<r&&n.length;i++){let r=C(0,n.length-1),i=n.splice(r,1)[0],c=this.createHeresy(t,i,e.length+s.length,o);a.add(i),o.push(c.code),s.push(c)}}return s}createHeresy(e,t,n,r){let[i,a]=this.generateReligionName(`Heresy`,`Heresy`,e.deity??``,t);return{i:n,name:i,color:rc(e.color,.4,.2),culture:pack.cells.culture[t],type:`Heresy`,form:e.form,deity:e.deity,expansion:a,expansionism:dd.Heresy(),center:t,cells:0,area:0,rural:0,urban:0,origins:[e.i],code:dt(i,r),tags:[]}}getReligionsInRadius(e,t,n,r,i,a,o,s){let c=new Set,l=[t],u={};for(let t=0;l.length&&t<i;t++){let t=l.shift();u[t]=!0;for(let i of e[t]){if(u[i])continue;u[i]=!0;let e=n[i];if(e&&e<r&&!this.wouldCreateOriginCycle(r,e,s)&&c.add(e),c.size>=a)return[...c];l.push(i)}}return c.size?[...c]:this.wouldCreateOriginCycle(r,o,s)?[0]:[o]}wouldCreateOriginCycle(e,t,n){let r=[t],i=new Set;for(;r.length;){let t=r.shift();if(t===e)return!0;t&&!i.has(t)&&(i.add(t),r.push(...(n[t]?.origins??[]).filter(e=>e!==null)))}return!1}getMaxExpansionCost(){let e=Math.sqrt(1e4/options.map.graph.points);return pack.cells.i.length/20*e*options.generation.cultures.growthRate}expandReligions(e){let{cells:t}=pack,n=this.spreadFolkReligions(e),r=new et,i=[],a=this.getMaxExpansionCost();e.filter(e=>e.i&&!e.lock&&e.type!==`Folk`&&e.type!==`Heresy`&&!e.removed).forEach(e=>{n[e.center]=e.i,r.push({e:e.center,p:0,r:e.i,s:t.state[e.center]},0),i[e.center]=1});let o=new Map(e.map(e=>[e.i,e]));for(;r.length;){let{e,p:s,r:c,s:l}=r.pop(),{culture:u,expansion:d,expansionism:f}=o.get(c);t.c[e].forEach(p=>{if(d===`culture`&&u!==t.culture[p]||d===`state`&&l!==t.state[p]||o.get(n[p])?.lock)return;let m=u===t.culture[p]?0:10,h=l===t.state[p]?0:10,g=this.getPassageCost(e,p),_=m+h+g,v=s+10+_/Math.max(f,.1);v>a||(!i[p]||v<i[p])&&(t.culture[p]&&(n[p]=c),i[p]=v,r.push({e:p,p:v,r:c,s:l},v))})}return n}expandHeresies(e,t,n){if(!n.length)return;let{cells:r}=pack,i=new et,a=[],o=this.getMaxExpansionCost(),s=new Map(e.map(e=>[e.i,e]));for(let e of n){let n=e.origins?.[0];n&&s.get(n)?.type===`Organized`&&(s.get(t[e.center])?.lock||(t[e.center]=e.i,i.push({e:e.center,p:0,r:e.i,b:n},0),a[e.center]=1))}for(;i.length;){let{e,p:n,r:c,b:l}=i.pop(),u=s.get(c);for(let d of r.c[e]){if(s.get(t[d])?.lock)continue;let f=t[d]===l?0:2e3,p=this.getPassageCost(e,d),m=n+10+(f+p)/Math.max(u.expansionism,.1);m>o||(!a[d]||m<a[d])&&(r.culture[d]&&(t[d]=c),a[d]=m,i.push({e:d,p:m,r:c,b:l},m))}}}normalizeHeresiesForExpansion(e,t){let n=new Map(e.map(e=>[e.i,e])),r=e.filter(e=>e.type===`Organized`&&!e.lock&&!e.removed);return e.filter(e=>e.type===`Heresy`&&!e.lock&&!e.removed).flatMap(i=>{let a=n.get(t[i.center]),o=[...(i.origins??[]).map(e=>n.get(e)),a,...r],s=new Set,c=o.find(t=>!t||s.has(t.i)?!1:(s.add(t.i),t.type===`Organized`&&!t.lock&&!t.removed&&!this.wouldCreateOriginCycle(i.i,t.i,e)));if(!c){i.removed=!0,i.origins=[0],i.cells=0,i.area=0,i.rural=0,i.urban=0;for(let t of e){if(t.lock||!t.origins?.includes(i.i))continue;let e=t.origins.filter(e=>e!==i.i);t.origins=e.length?e:[0]}return[]}return i.origins=[c.i],i.form=c.form,i.deity=c.deity,[i]})}getPassageCost(e,t){let n=E.getRoute(e,t);if(h(e,pack))return n?50:500;let r=options.map.biomes[pack.cells.biome[t]].cost;return n?n.group===`roads`?1:r/3:r}spreadFolkReligions(e){let t=pack.cells,n=t.religion&&!0,r=new Uint16Array(t.i.length),i=e.filter(e=>e.type===`Folk`&&!e.removed),a=new Map;for(let e of i)a.set(e.culture,e.i);for(let e of i){let t=pack.cultures[e.culture]?.ancestry?.trim();if(t)for(let n of pack.cultures)n.i&&!n.removed&&n.ancestry?.trim()===t&&(a.has(n.i)||a.set(n.i,e.i))}for(let i of t.i){let o=n&&t.religion[i]||0;if(o&&e[o]?.lock&&!e[o]?.removed){r[i]=o;continue}let s=t.culture[i];r[i]=a.get(s)||0}return r}checkCenters(){let e=pack.cells;pack.religions.forEach(t=>{if(!t.i||e.religion[t.center]===t.i)return;let n=e.i.find(n=>e.religion[n]===t.i),r=pack.cultures[t.culture]?.center;n===void 0?t.type===`Folk`&&r&&(t.center=r):t.center=n})}recalculate(){let e=this.expandReligions(pack.religions),t=this.normalizeHeresiesForExpansion(pack.religions,e);this.expandHeresies(pack.religions,e,t),pack.cells.religion=e,this.checkCenters()}rename(e,t){let n=pack.religions[e];if(!n||n.removed)throw Error(`Religion ${e} does not exist`);n.name=nr(t),n.code=dt(n.name,pack.religions.flatMap(e=>e!==n&&e.code?[e.code]:[]))}recolor(e,t){this.living(e).color=ec(t)}setDeity(e,t){this.living(e).deity=String(t??``).trim()||null}setType(e,t){this.living(e).type=pe(t,id,`The type`)}setForm(e,t){this.living(e).form=nr(t)}setExpansion(e,t){this.living(e).expansion=pe(t,ad,`The expansion`)}setExpansionism(e,t){if(typeof t!=`number`||!(t>=0&&t<=99))throw Error(`The expansionism must be a number from 0 to 99`);this.living(e).expansionism=t}remove(e){let t=this.living(e);if(!e)throw Error(`No religion cannot be removed`);pack.cells.religion.forEach((t,n)=>{t===e&&(pack.cells.religion[n]=0)}),t.removed=!0;for(let t of pack.religions)t.i&&!t.removed&&t.origins&&(t.origins=t.origins.filter(t=>t!==e),t.origins.length||(t.origins=[0]))}setPopulation(e,t,n){this.living(e);let{cells:r}=pack;pn.setArea(pn.landCells(t=>r.religion[t]===e),pn.burgIds(t=>r.religion[t.cell]===e),t,n)}setLocked(e,t){let n=this.living(e);t?n.lock=!0:delete n.lock}setOrigins(e,t){this.living(e).origins=d(pack.religions,e,t)}setCode(e,t){this.living(e).code=s(t)}moveCenter(e,t,n){let i=this.living(e);if(!e)throw Error(`Lands without religion have no center`);let a=r.requireCell(t,n);if(pack.cells.h[a]<20)throw Error(`A religion center cannot be placed in the water`);let o=pack.religions.find(e=>e.i&&!e.removed&&e!==i&&e.center===a);if(o)throw Error(`Cell ${a} is already the center of religion ${o.i}`);i.center=a}setCells(e,t){this.living(e);let{cells:n}=pack;if(!Array.isArray(t)||!t.length)throw Error(`Name at least one cell`);for(let e of t){if(!Number.isInteger(e)||e<0||e>=n.i.length)throw Error(`Cell ${e} does not exist`);if(n.h[e]<20)throw Error(`Cell ${e} is water; religions hold land only`)}for(let r of t)n.religion[r]=e}living(e){let t=pack.religions[e];if(!t||t.removed)throw Error(`Religion ${e} does not exist`);return t}add(e,t){let{cells:n,cultures:i,religions:a}=pack,o=r.requireCell(e,t);if(n.h[o]<20)throw Error(`A religion center cannot be placed in the water`);if(a.some(e=>e.i&&!e.removed&&e.center===o))throw Error(`Cell ${o} is already a religion center`);let s=n.religion[o],c=a.length,l=n.culture[o],u=fd(l),d=l!==0&&!a.some(({type:e,culture:t,removed:n})=>e===`Folk`&&u.has(t)&&!n),f=a[s],p=d?`Folk`:a[s].type===`Organized`?w({Organized:4,Cult:1,Heresy:2}):w({Organized:5,Cult:2}),m=a.map(e=>e.code);if(p===`Heresy`)return a.push(this.createHeresy(f,o,c,m)),n.religion[o]=c,c;let h=d?i[l].color:rc(f.color,.3,0),g=w(cd[p]),_=g===`Non-theism`||g===`Animism`?null:this.getDeityName(l)??null,[v,y]=this.generateReligionName(p,g,_??``,o),b=dt(v,m),ee=this.getReligionsInRadius(n.c,o,n.religion,c,25,3,0,a),te=p===`Folk`?[0]:ee;return a.push({i:c,name:v,color:h,culture:l,type:p,form:g,deity:_,expansion:y,expansionism:dd[p](),center:o,cells:0,area:0,rural:0,urban:0,origins:te,code:b,tags:[]}),n.religion[o]=c,c}getDeityName(e){if(e===void 0){q.error(`Please define a culture`);return}let t=this.generateMeaning();return`${k.getCultureDeity(e)}, The ${t}`}generateReligionName(e,n,r,i){let{cells:a,cultures:o,burgs:s,states:c}=pack,l=()=>k.getCulturePerson(a.culture[i]),u=w(ud[n]),d=r.split(/[ ,]+/)[0],f=o[a.culture[i]],p=f?.ancestry?.trim(),m=e===`Folk`&&p||f?.name,h=e=>{let n=a.burg[i],r=a.state[i],o=n?t.nameOf(s[n]):r?c[r].name:l(),u=at(o.split(/[ ,]+/)[0]).replace(/-$/,``);return e?T(u):u},g=w(ld[n]||ld[e]);return e===`Folk`&&p?g===`Culture + ism`?[`${at(p)}ism`,`culture`]:[`${p} ${u}`,`culture`]:g===`Random + type`?[`${l()} ${u}`,`global`]:g===`Random + ism`?[`${at(l())}ism`,`global`]:g===`Supreme + ism`&&r?[`${at(d)}ism`,`global`]:g===`Faith of + Supreme`&&r?[`${y([`Faith`,`Way`,`Path`,`Word`,`Witnesses`])} of ${d}`,`global`]:g===`Place + ism`?[`${h()}ism`,`state`]:g===`Culture + ism`?[`${at(m)}ism`,`culture`]:g===`Place + ian + type`?[`${h(!0)} ${u}`,`state`]:g===`Culture + type`?[`${m} ${u}`,`culture`]:g===`Burg + ian + type`?[`${h(!0)} ${u}`,`global`]:g===`Random + ian + type`?[`${T(l())} ${u}`,`global`]:g===`Type + of the + meaning`?[`${u} of the ${this.generateMeaning()}`,`global`]:[`${at(l())}ism`,`global`]}generateMeaning(){let e=y(sd);return e===`Number`?y(Y.number):e===`Being`?y(Y.being):e===`Adjective`?y(Y.adjective):e===`Color + Animal`?`${y(Y.color)} ${y(Y.animal)}`:e===`Adjective + Animal`?`${y(Y.adjective)} ${y(Y.animal)}`:e===`Adjective + Being`?`${y(Y.adjective)} ${y(Y.being)}`:e===`Adjective + Genitive`?`${y(Y.adjective)} ${y(Y.genitive)}`:e===`Color + Being`?`${y(Y.color)} ${y(Y.being)}`:e===`Color + Genitive`?`${y(Y.color)} ${y(Y.genitive)}`:e===`Being + of + Genitive`?`${y(Y.being)} of ${y(Y.genitive)}`:e===`Being + of the + Genitive`?`${y(Y.being)} of the ${y(Y.theGenitive)}`:e===`Animal + of + Genitive`?`${y(Y.animal)} of ${y(Y.genitive)}`:e===`Adjective + Being + of + Genitive`?`${y(Y.adjective)} ${y(Y.being)} of ${y(Y.genitive)}`:e===`Adjective + Animal + of + Genitive`?`${y(Y.adjective)} ${y(Y.animal)} of ${y(Y.genitive)}`:(q.error(`Unknown generation approach`),y(Y.being))}},md=[`bubble`,`pin`,`square`,`squarish`,`diamond`,`hex`,`hexy`,`shieldy`,`shield`,`pentagon`,`heptagon`,`circle`,`no`],hd={Af:[`Apes`,`Jaguars`,`Panthers`,`Snakes`,`Spiders`,`Parrots`],Am:[`Apes`,`Elephants`,`Leopards`,`Tigers`,`Parrots`,`Mantises`],Aw:[`Antelopes`,`Buffalo`,`Elephants`,`Lions`,`Hyenas`,`Cranes`,`Zebras`],BWh:[`Camels`,`Antelopes`,`Jackals`,`Hyenas`,`Scorpions`,`Locusts`],BWk:[`Camels`,`Goats`,`Wolves`,`Foxes`,`Eagles`,`Falcons`],BSh:[`Antelopes`,`Buffalo`,`Elephants`,`Lions`,`Hyenas`,`Cranes`,`Zebras`],BSk:[`Bisons`,`Horses`,`Deer`,`Hares`,`Geese`,`Larks`,`Wolves`],C:[`Deer`,`Boars`,`Badgers`,`Foxes`,`Crows`,`Rooks`,`Bears`,`Wolves`],D:[`Elk`,`Deer`,`Bears`,`Beavers`,`Owls`,`Ravens`],subarctic:[`Elk`,`Moose`,`Wolves`,`Wolverines`,`Martens`,`Bears`,`Ravens`],ET:[`Reindeer`,`Musk oxen`,`Wolves`,`Foxes`,`Geese`,`Hares`,`Owls`]},gd=[`Herons`,`Cranes`,`Ibises`,`Geese`,`Crocodiles`,`Frogs`];function _d(e){return _e.includes(e)?hd.subarctic:hd[e]??hd[e[0]]}var ef={"Healing Spring":5,"Purifying Well":2,"Enchanted Reservoir":1,"Creek of Luck":1,"Fountain of Youth":1,"Wisdom Spring":1,"Spring of Life":1,"Spring of Youth":1,"Healing Stream":1},tf={stone:10,wooden:1,lengthy:2,formidable:2,rickety:1,beaten:1,weathered:1},nf=[`Dark`,`Light`,`Bright`,`Golden`,`White`,`Black`,`Red`,`Pink`,`Purple`,`Blue`,`Green`,`Yellow`,`Amber`,`Orange`,`Brown`,`Grey`],rf=`Antelope.Ape.Badger.Bear.Beaver.Bison.Boar.Buffalo.Cat.Crane.Crocodile.Crow.Deer.Dog.Eagle.Elk.Fox.Goat.Goose.Hare.Hawk.Heron.Horse.Hyena.Ibis.Jackal.Jaguar.Lark.Leopard.Lion.Mantis.Marten.Moose.Mule.Narwhal.Owl.Panther.Rat.Raven.Rook.Scorpion.Shark.Sheep.Snake.Spider.Swan.Tiger.Turtle.Wolf.Wolverine.Camel.Falcon.Hound.Ox`.split(`.`),af=`New.Good.High.Old.Great.Big.Major.Happy.Main.Huge.Far.Beautiful.Fair.Prime.Ancient.Golden.Proud.Lucky.Fat.Honest.Giant.Distant.Friendly.Loud.Hungry.Magical.Superior.Peaceful.Frozen.Divine.Favorable.Brave.Sunny.Flying`.split(`.`),of=[`Boiled`,`Grilled`,`Roasted`,`Spit-roasted`,`Stewed`,`Stuffed`,`Jugged`,`Mashed`,`Baked`,`Braised`,`Poached`,`Marinated`,`Pickled`,`Smoked`,`Dried`,`Dry-aged`,`Corned`,`Fried`,`Pan-fried`,`Deep-fried`,`Dressed`,`Steamed`,`Cured`,`Syrupped`,`Flame-Broiled`],sf={Cattle:[`beef`,`veal`],Sheep:[`lamb`,`mutton`],Game:[`hare`,`rabbit`,`hart`,`deer`,`antlers`,`bear`,`buffalo`,`badger`,`beaver`,`boar`,`pheasant`],Fish:[`carp`,`bass`,`pike`,`catfish`,`sturgeon`,`escallop`,`eel`],Whales:[`whale`,`seal`],Camels:[`camel`],Grain:[`bread`,`pie`,`cake`,`pottage`,`pudding`,`pasta`],Olives:[`olives`],Dates:[`dates`],Cheese:[`cheese`]},cf=[`pork`,`bacon`,`chicken`,`goose`,`duck`,`pigeon`,`chevon`,`eggs`,`onions`,`carrot`,`potato`,`beet`,`garlic`,`cabbage`,`spinach`,`peas`,`beans`,`pumpkin`,`apples`,`pears`,`rat tails`,`pig ears`],lf=[`rice`,`chickpea`,`eggplant`,`zucchini`,`pepper`,`tomatoes`,`melon`,`oranges`,`mango`],uf=[`hot`,`cold`,`fire`,`ice`,`smoky`,`misty`,`shiny`,`sweet`,`bitter`,`salty`,`sour`,`sparkling`,`smelly`],df={Wine:[`wine`,`brandy`],Beer:[`beer`,`ale`],Liquor:[`gin`,`whisky`,`rum`,`vodka`,`tequila`,`absinthe`,`liquor`,`spirits`],Grain:[`kvass`],Honey:[`mead`,`nectar`],Sugarcane:[`rum`],Tea:[`tea`],Cattle:[`milk`],Horses:[`kumis`]},ff=[`water`,`cider`,`juice`,`sap`],pf=[`A gorgeous waterfall flows here.`,`The rapids of an exceptionally beautiful waterfall.`,`An impressive waterfall has cut through the land.`,`The cascades of a stunning waterfall.`,`A river drops down from a great height forming a wondrous waterfall.`,`A breathtaking waterfall cuts through the landscape.`],mf=[`Locals`,`Elders`,`Inscriptions`,`Tipplers`,`Legends`,`Whispers`,`Rumors`,`Journeying folk`,`Tales`],hf=[`great`,`big`,`huge`,`prime`,`golden`,`proud`,`lucky`,`fat`,`giant`,`hungry`,`magical`,`superior`,`terrifying`,`horrifying`,`feared`],gf=[`Ogre`,`Troll`,`Cyclops`,`Giant`,`Monster`,`Beast`,`Dragon`,`Undead`,`Ghoul`,`Vampire`,`Hag`,`Banshee`,`Bearded Devil`,`Roc`,`Hydra`,`Warg`],_f=[`steals cattle at night`,`prefers eating children`,`doesn't mind human flesh`,`keeps the region at bay`,`eats kids whole`,`abducts young women`,`terrorizes the region`,`harasses travelers in the area`,`snatches people from homes`,`attacks anyone who dares to approach its lair`,`attacks unsuspecting victims`],ep=`Apes.Badgers.Bears.Beavers.Bisons.Boars.Cats.Crows.Dogs.Foxes.Hares.Hawks.Hyenas.Jackals.Jaguars.Leopards.Lions.Owls.Panthers.Rats.Ravens.Rooks.Scorpions.Sharks.Snakes.Spiders.Tigers.Wolfs.Wolverines.Falcons`.split(`.`),tp={brigands:4,bandits:3,robbers:1,highwaymen:1},np=[`Statue`,`Obelisk`,`Monument`,`Column`,`Monolith`,`Pillar`,`Megalith`,`Stele`,`Runestone`,`Sculpture`,`Effigy`,`Idol`],rp={cypriot:`𐠁𐠂𐠃𐠄𐠅𐠈𐠊𐠋𐠌𐠍𐠎𐠏𐠐𐠑𐠒𐠓𐠔𐠕𐠖𐠗𐠘𐠙𐠚𐠛𐠜𐠝𐠞𐠟𐠠𐠡𐠢𐠣𐠤𐠥𐠦𐠧𐠨𐠩𐠪𐠫𐠬𐠭𐠮𐠯𐠰𐠱𐠲𐠳𐠴𐠵𐠷𐠸𐠼𐠿      `,geez:`ሀለሐመሠረሰቀበተኀነአከወዐዘየደገጠጰጸፀፈፐ   `,coptic:`ⲲⲴⲶⲸⲺⲼⲾⳀⳁⳂⳃⳄⳆⳈⳊⳌⳎⳐⳒⳔⳖⳘⳚⳜⳞⳠⳢⳤ⳥⳧⳩⳪ⳫⳬⳭⳲ⳹⳾   `,tibetan:`ༀ༁༂༃༄༅༆༇༈༉༊་༌༐༑༒༓༔༕༖༗༘༙༚༛༜༠༡༢༣༤༥༦༧༨༩༪༫༬༭༮༯༰༱༲༳༴༵༶༷༸༹༺༻༼༽༾༿`,mongolian:`᠀᠐᠑᠒ᠠᠡᠦᠧᠨᠩᠪᠭᠮᠯᠰᠱᠲᠳᠵᠻᠼᠽᠾᠿᡀᡁᡆᡍᡎᡏᡐᡑᡒᡓᡔᡕᡖᡗᡙᡜᡝᡞᡟᡠᡡᡭᡮᡯᡰᡱᡲᡳᡴᢀᢁᢂᢋᢏᢐᢑᢒᢓᢛᢜᢞᢟᢠᢡᢢᢤᢥᢦ`},ip=[`City`,`Town`,`Settlement`,`Pyramid`,`Fort`,`Stronghold`,`Temple`,`Sacred site`,`Mausoleum`,`Outpost`,`Fortification`,`Fortress`,`Castle`],ap={Library:3,Archive:1,Collection:1},op=[`Fantastical`,`Wondrous`,`Incomprehensible`,`Magical`,`Extraordinary`,`Unmissable`,`World-famous`,`Breathtaking`],sp=[`Joust`,`Competition`,`Melee`,`Tournament`,`Contest`],cp=[`cunning`,`might`,`speed`,`the greats`,`acumen`,`brutality`],lp=[`gala`,`dance`,`performance`,`ball`,`soiree`,`jamboree`,`exhibition`,`carnival`,`festival`,`jubilee`,`celebration`,`gathering`,`fete`],up=[`great and the good`,`nobility`,`local elders`,`foreign dignitaries`,`spiritual leaders`,`suspected revolutionaries`],dp=[`Entrancing`,`Diaphanous`,`Illusory`,`Distant`,`Peculiar`],fp={Cave:10,Cavern:8,Chasm:6,Ravine:6,Fracture:5,Grotto:4,Pit:4,Sinkhole:2,Hole:2},pp={"a good spot to hid treasure":5,"the home of strange monsters":5,"totally empty":4,"endlessly deep and unexplored":4,"completely flooded":2,"slowly filling with lava":1},mp=[`Demonic`,`Interdimensional`,`Abyssal`,`Cosmic`,`Cataclysmic`,`Subterranean`,`Ancient`],hp=[`all known nearby beings to flee in terror`,`cracks in reality itself to form`,`swarms of foes to spill forth`,`nearby plants to wither and decay`,`an emmissary to step through with an all-powerful relic`],gp={Necropolis:5,Crypt:2,Tomb:2,Graveyard:1,Cemetery:2,Mausoleum:1,Sepulchre:1},_p=[`A foreboding necropolis shrouded in perpetual darkness, where eerie whispers echo through the winding corridors and spectral guardians stand watch over the tombs of long-forgotten souls.`,`A towering necropolis adorned with macabre sculptures and guarded by formidable undead sentinels. Its ancient halls house the remains of fallen heroes, entombed alongside their cherished relics.`,`This ethereal necropolis seems suspended between the realms of the living and the dead. Wisps of mist dance around the tombstones, while haunting melodies linger in the air, commemorating the departed.`,`Rising from the desolate landscape, this sinister necropolis is a testament to necromantic power. Its skeletal spires cast ominous shadows, concealing forbidden knowledge and arcane secrets.`,`An eerie necropolis where nature intertwines with death. Overgrown tombstones are entwined by thorny vines, and mournful spirits wander among the fading petals of once-vibrant flowers.`,`A labyrinthine necropolis where each step echoes with haunting murmurs. The walls are adorned with ancient runes, and restless spirits guide or hinder those who dare to delve into its depths.`,`This cursed necropolis is veiled in perpetual twilight, perpetuating a sense of impending doom. Dark enchantments shroud the tombs, and the moans of anguished souls resound through its crumbling halls.`,`A sprawling necropolis built within a labyrinthine network of catacombs. Its halls are lined with countless alcoves, each housing the remains of the departed, while the distant sound of rattling bones fills the air.`,`A desolate necropolis where an eerie stillness reigns. Time seems frozen amidst the decaying mausoleums, and the silence is broken only by the whispers of the wind and the rustle of tattered banners.`,`A foreboding necropolis perched atop a jagged cliff, overlooking a desolate wasteland. Its towering walls harbor restless spirits, and the imposing gates bear the marks of countless battles and ancient curses.`],em=[{subject:`Bandits`,verb:`have set an ambush`},{subject:`Wild beasts`,verb:`have been sighted`},{subject:`A lone traveler`,verb:`was seen wandering`},{subject:`Cultists`,verb:`gather in secret`},{subject:`A pilgrim`,verb:`walks the road`},{subject:`Refugees`,verb:`have made camp`},{subject:`Smugglers`,verb:`move under cover of night`},{subject:`A hermit`,verb:`dwells alone`},{subject:`Mercenaries`,verb:`ride through`},{subject:`Poachers`,verb:`have been active`}];function tm(e){return e?ri(e.replaceAll(`-`,` `)):`Marker`}var nm=new Set([`volcanoes`,`hot-springs`,`battlefields`,`dungeons`,`hill-monsters`,`sacred-forests`,`sacred-pineries`,`sacred-palm-groves`,`statues`,`ruins`,`migration`,`mirage`,`caves`,`rifts`,`disturbed-burials`,`necropolises`,`encounters`]),rm=(e,t)=>n=>{if(typeof n!=`number`||!(n>=e&&n<=t))throw Error(`Expected a number from ${e} to ${t}`);return n},im={size:rm(1,500),px:rm(1,50),dx:rm(0,100),dy:rm(0,100),pin:e=>pe(e,md,`The pin`),fill:ec,stroke:ec,iconFill:ec,iconStroke:ec},am=new class{configuration;occupied=[];tradeIndex;tradeSource=null;get config(){return this.configuration??=this.getDefaultConfig(),this.configuration}set config(e){this.configuration=e}getConfig(){return this.config}setConfig(e){this.config=e}generate(){this.resetConfig(),pack.markers=[],this.occupied=[],this.generateTypes()}regenerate(){this.occupied=[],pack.markers=pack.markers.filter(({lock:e,cell:t})=>e?(this.occupied[t]=!0,!0):!1),this.generateTypes()}add(e){let t=this.config.find(t=>t.type===e.type);if(t){let{icon:n,type:r,dx:i,dy:a,px:o,size:s,pin:c,fill:l,stroke:u}=t;return e=this.addMarker({icon:n,type:r,dx:i,dy:a,px:o,size:s,pin:c,fill:l,stroke:u},e),t.add(e,e.cell),e}let n=ua(pack.markers)?.i+1||0,r={...e,i:n,name:e.name||tm(e.type),tags:e.tags??[]};return pack.markers.push(r),this.occupied[e.cell]=!0,r}rename(e,t){let n=pack.markers.find(t=>t.i===e);if(!n)throw Error(`Marker ${e} does not exist`);n.name=nr(t)}setIcon(e,t){this.living(e).icon=lt.reference(t)}setType(e,t){this.living(e).type=nr(t)}setHidden(e,t){let n=this.living(e);t?n.hidden=!0:delete n.hidden}move(e,t,n){let i=this.living(e),a=r.requireCell(t,n);Object.assign(i,{x:N(t,1),y:N(n,1),cell:a})}setPinned(e,t){let n=this.living(e);t?n.pinned=!0:delete n.pinned}setLocked(e,t){let n=this.living(e);t?n.lock=!0:delete n.lock}setAppearance(e,t){let n=this.living(e);if(typeof t!=`object`||!t)throw Error(`The appearance must be an object`);let r={};for(let[e,n]of Object.entries(t)){if(!(e in im))throw Error(`Unknown marker appearance ${e}; known: ${Object.keys(im).join(`, `)}`);r[e]=n===null?null:im[e](n)}for(let[e,t]of Object.entries(r))t===null?delete n[e]:Object.assign(n,{[e]:t})}living(e){let t=pack.markers.find(t=>t.i===e);if(!t)throw Error(`Marker ${e} does not exist`);return t}place(e,t,n,i={}){if(typeof i!=`object`||!i||Array.isArray(i))throw Error(`The marker details must be an object: { name, note, icon }`);let a=Object.keys(i).find(e=>![`name`,`note`,`icon`].includes(e));if(a)throw Error(`Unknown marker detail ${a}; known: name, note, icon`);let{name:o,note:s,icon:c}=i,l=r.requireCell(e,t),u={x:N(e,2),y:N(t,2),cell:l,type:nr(n)},d=this.config.some(e=>e.type===u.type);if(!d&&!s)throw Error(`Marker type ${u.type} generates no legend; give the marker a note`);o!==void 0&&(u.name=nr(o)),c===void 0?d||(u.icon=lt.glyph(`❓`)):u.icon=lt.reference(c);let f=this.add(u);return u.name&&(f.name=u.name),s&&sc.write(`marker:${f.i}`,s),f.i}remove(e){this.living(e),pack.markers=pack.markers.filter(t=>t.i!==e)}listParty({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.burg[t])}addParty(e,t){pack.markers.some(t=>t.type===`party`&&t.i!==e.i&&t.note)||(e.name=`The Party`,e.note=`Current location of the adventuring party.`)}getDefaultConfig(){let e=options.map.cultures.set.includes(`Fantasy`);return[{type:`volcanoes`,icon:`🌋`,dx:52,px:13,min:10,each:500,multiplier:1,list:this.listVolcanoes.bind(this),add:this.addVolcano.bind(this)},{type:`hot-springs`,icon:`♨️`,dy:52,min:30,each:1200,multiplier:1,list:this.listHotSprings.bind(this),add:this.addHotSpring.bind(this)},{type:`water-sources`,icon:`💧`,min:1,each:1e3,multiplier:1,list:this.listWaterSources.bind(this),add:this.addWaterSource.bind(this)},{type:`guild-halls`,icon:`🏛️`,min:1,each:1,multiplier:1,list:this.listGuildHalls.bind(this),add:this.addGuildHall.bind(this)},{type:`mines`,icon:`⛏️`,dx:48,px:13,min:1,each:6,multiplier:1,list:this.listMines.bind(this),weight:this.weighMines.bind(this),add:this.addMine.bind(this)},{type:`bridges`,icon:`🌉`,px:14,min:1,each:5,multiplier:1,list:this.listBridges.bind(this),weight:e=>Math.sqrt(this.trade.burgTrade[pack.cells.burg[e]]||0),add:this.addBridge.bind(this)},{type:`merchant-houses`,icon:`⚖️`,min:3,each:8,multiplier:1,list:this.listMerchantHouses.bind(this),weight:e=>Math.max(0,this.trade.margin[pack.cells.market?.[e]]||0),add:this.addMerchantHouse.bind(this)},{type:`inns`,icon:`🍻`,px:14,min:1,each:10,multiplier:1,list:this.listInns.bind(this),weight:this.weighInns.bind(this),add:this.addInn.bind(this)},{type:`lighthouses`,icon:`🚨`,px:14,min:1,each:2,multiplier:1,list:this.listLighthouses.bind(this),add:this.addLighthouse.bind(this)},{type:`waterfalls`,icon:`💦`,dy:54,px:16,min:1,each:5,multiplier:1,list:this.listWaterfalls.bind(this),add:this.addWaterfall.bind(this)},{type:`battlefields`,icon:`⚔️`,dy:52,min:50,each:700,multiplier:1,list:this.listBattlefields.bind(this),add:this.addBattlefield.bind(this)},{type:`dungeons`,icon:`🗝️`,dy:51,px:13,min:30,each:200,multiplier:1,list:this.listDungeons.bind(this),add:this.addDungeon.bind(this)},{type:`lake-monsters`,icon:`🐉`,dy:48,min:2,each:10,multiplier:1,list:this.listLakeMonsters.bind(this),add:this.addLakeMonster.bind(this)},{type:`sea-monsters`,icon:`🦑`,min:50,each:700,multiplier:1,list:this.listSeaMonsters.bind(this),add:this.addSeaMonster.bind(this)},{type:`hill-monsters`,icon:`👹`,dy:54,px:13,min:30,each:600,multiplier:1,list:this.listHillMonsters.bind(this),add:this.addHillMonster.bind(this)},{type:`sacred-mountains`,icon:`🗻`,dy:48,min:1,each:5,multiplier:1,list:this.listSacredMountains.bind(this),add:this.addSacredMountain.bind(this)},{type:`sacred-forests`,icon:`🌳`,min:30,each:1e3,multiplier:1,list:this.listSacredForests.bind(this),add:this.addSacredForest.bind(this)},{type:`sacred-pineries`,icon:`🌲`,px:13,min:30,each:800,multiplier:1,list:this.listSacredPineries.bind(this),add:this.addSacredPinery.bind(this)},{type:`sacred-palm-groves`,icon:`🌴`,px:13,min:1,each:100,multiplier:1,list:this.listSacredPalmGroves.bind(this),add:this.addSacredPalmGrove.bind(this)},{type:`brigands`,icon:`💰`,px:13,min:50,each:100,multiplier:1,list:this.listBrigands.bind(this),weight:this.weighBrigands.bind(this),add:this.addBrigands.bind(this)},{type:`pirates`,icon:`🏴‍☠️`,dx:51,min:40,each:400,multiplier:1,list:this.listPirates.bind(this),weight:this.weighPirates.bind(this),add:this.addPirates.bind(this)},{type:`statues`,icon:`🗿`,min:80,each:1200,multiplier:1,list:this.listStatues.bind(this),add:this.addStatue.bind(this)},{type:`ruins`,icon:`🏺`,min:80,each:1200,multiplier:1,list:this.listRuins.bind(this),add:this.addRuins.bind(this)},{type:`libraries`,icon:`📚`,min:10,each:1200,multiplier:1,list:this.listLibraries.bind(this),add:this.addLibrary.bind(this)},{type:`circuses`,icon:`🎪`,min:80,each:1e3,multiplier:1,list:this.listCircuses.bind(this),add:this.addCircus.bind(this)},{type:`jousts`,icon:`🤺`,dx:48,min:5,each:500,multiplier:1,list:this.listJousts.bind(this),add:this.addJoust.bind(this)},{type:`fairs`,icon:`🎠`,min:50,each:1e3,multiplier:1,list:this.listFairs.bind(this),weight:this.weighFairs.bind(this),add:this.addFair.bind(this)},{type:`customs-houses`,icon:`🛃`,min:1,each:3,multiplier:1,list:this.listCustomsHouses.bind(this),weight:this.weighCustomsHouses.bind(this),add:this.addCustomsHouse.bind(this)},{type:`canoes`,icon:`🛶`,min:500,each:2e3,multiplier:1,list:this.listCanoes.bind(this),add:this.addCanoe.bind(this)},{type:`migration`,icon:`🐗`,min:20,each:1e3,multiplier:1,list:this.listMigrations.bind(this),add:this.addMigration.bind(this)},{type:`dances`,icon:`💃🏽`,min:50,each:1e3,multiplier:1,list:this.listDances.bind(this),add:this.addDances.bind(this)},{type:`mirage`,icon:`꩜`,min:10,each:600,multiplier:1,list:this.listMirage.bind(this),add:this.addMirage.bind(this)},{type:`caves`,icon:`🦇`,min:60,each:1e3,multiplier:1,list:this.listCaves.bind(this),add:this.addCave.bind(this)},{type:`portals`,icon:`🌀`,px:14,min:16,each:8,multiplier:+e,list:this.listPortals.bind(this),add:this.addPortal.bind(this)},{type:`rifts`,icon:`🎆`,min:5,each:3e3,multiplier:+e,list:this.listRifts.bind(this),add:this.addRift.bind(this)},{type:`disturbed-burials`,icon:`💀`,min:20,each:3e3,multiplier:+e,list:this.listDisturbedBurial.bind(this),add:this.addDisturbedBurial.bind(this)},{type:`necropolises`,icon:`🪦`,min:20,each:1e3,multiplier:1,list:this.listNecropolis.bind(this),add:this.addNecropolis.bind(this)},{type:`encounters`,icon:`🧙`,min:10,each:600,multiplier:1,list:this.listEncounters.bind(this),add:this.addEncounter.bind(this)},{type:`party`,icon:`🚩`,size:46,pin:`pin`,fill:`#ffffff`,stroke:`#d4351c`,min:1,each:2**53-1,multiplier:1,list:this.listParty.bind(this),add:this.addParty.bind(this)}].map(e=>({...e,icon:lt.glyph(e.icon)}))}resetConfig(){this.config=this.getDefaultConfig()}generateTypes(){this.config.forEach(({type:e,icon:t,dx:n,dy:r,px:i,size:a,pin:o,fill:s,stroke:c,min:l,each:u,multiplier:d,list:f,weight:p,add:m})=>{if(d===0)return;let h=Array.from(f(pack)),g=p&&h.map(p),_=nm.has(e)?options.map.graph.points/1e4:1,v=this.getQuantity(h,l,u*_,d);for(;v&&h.length;){let[l]=g?this.extractWeighted(h,g):this.extractAnyElement(h),u=this.addMarker({icon:t,type:e,dx:n,dy:r,px:i,size:a,pin:o,fill:s,stroke:c},{cell:l});u&&(m(u,l),v--)}}),this.occupied=[]}getQuantity(e,t,n,r){if(!e.length||e.length<t/r)return 0;let i=Math.ceil(e.length/n*r);return Math.min(e.length,i)}extractAnyElement(e){let t=Math.floor(Math.random()*e.length);return e.splice(t,1)}extractWeighted(e,t){let n=t.reduce((e,t)=>e+t,0),r=Math.random(),i=Math.floor(r*e.length);if(n){let e=r*n-t[0];for(i=0;e>=0&&i<t.length-1;)e-=t[++i]}return t.splice(i,1),e.splice(i,1)}get trade(){return this.tradeIndex&&this.tradeSource===pack.deals||(this.tradeIndex=this.indexTrade(),this.tradeSource=pack.deals),this.tradeIndex}indexTrade(){let{burgs:e,markets:t}=pack,n=[],r=[],i=[],a=[],o=new Map;for(let t of pack.deals??[]){let[s,c,l,u,d,f,,p]=t;if(u===on.kept||(n[c]=(n[c]||0)+d*f,a[s]=(a[s]||0)+d*f,r[c]=(r[c]||0)+ne.getMargin(t),i[s]??=new Set,i[s].add(l),!p))continue;let m=this.getStatePair(e[s]?.state||0,nt.getState(nt.get(c)));o.set(m,(o.get(m)||0)+p)}for(let{i:e,rural:i}of t??[])i&&(n[e]=(n[e]||0)+i.earned+i.spent,r[e]=(r[e]||0)+(i.margin||0));return{volume:n,margin:r,goods:i.map(e=>e.size),burgTrade:a,tariffs:o,guilds:this.indexGuilds()}}indexGuilds(){let e=[],t=[],n=new Map,r=[],i=[];for(let a of pack.burgs)if(a.i&&!a.removed)for(let[o,s]of a.production??[]){let c=A.get(o);if(!c?.recipes?.length)continue;let l=(a.state||0)*65536+o;e[o]=(e[o]||0)+s,t[o]=(t[o]||0)+1,n.set(l,(n.get(l)||0)+s),r[a.i]=(r[a.i]||0)+s*c.value,i.push({burg:a,good:c,units:s,stateKey:l})}let a=new Map;for(let{burg:o,good:s,units:c,stateKey:l}of i){let i=c*s.value;if(i<15||i/r[o.i]<.25)continue;let u=c/e[s.i]*Math.sqrt(t[s.i]*(c/n.get(l)));u<.75||u<=(a.get(o.i)?.renown??0)||a.set(o.i,{good:s,renown:u})}return a}getStatePair(e,t){return e<t?e*65536+t:t*65536+e}getMarketTrade(e){return Math.sqrt(this.trade.volume[pack.cells.market?.[e]]||0)}addMarker(e,t){let{cell:n}=t;if(n===void 0)return;let r=ua(pack.markers)?.i+1||0,[i,a]=this.getMarkerCoordinates(n),o=t.type??e.type,s={...e,x:i,y:a,...t,cell:n,i:r,name:t.name||tm(o),tags:t.tags??[]};return pack.markers.push(s),this.occupied[n]=!0,s}getMarkerCoordinates(e){let{cells:t,burgs:n}=pack,r=t.burg[e];if(r){let{x:e,y:t}=n[r];return[e,t]}return t.p[e]}listVolcanoes({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=70)}addVolcano(e,t){let{cells:n}=pack,r=k.getCulture(n.culture[t]),i=S(.3)?`Mount ${r}`:S(.7)?`${r} Volcano`:r,o=S(.6)?`Dormant`:S(.4)?`Active`:`Erupting`;e.name=i,e.note=`${o} volcano. Height: ${a(n.p[t],pack,grid)}.`}listHotSprings({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>50&&e.culture[t])}addHotSpring(e,t){let{cells:n}=pack,r=k.getCulture(n.culture[t]),i=gt(x(35,15,20,100)),a=S(.3)?`Hot Springs of ${r}`:S(.7)?`${r} Hot Springs`:r,o=`A geothermal springs with naturally heated water that provide relaxation and medicinal benefits. Average temperature is ${i}.`;e.name=a,e.note=o}listWaterSources({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>30&&e.r[t])}addWaterSource(e,t){let{cells:n}=pack,r=w(ef);e.name=`${k.getCulture(n.culture[t])} ${r}`,e.note=`This legendary water source is whispered about in ancient tales and believed to possess mystical properties. The spring emanates crystal-clear water, shimmering with an otherworldly iridescence that sparkles even in the dimmest light.`}getMinedGood(e){let t=A.get(pack.cells.good[e]);if(t?.tags.some(e=>e===`ore`||e===`mineral`))return pack.burgs[pack.cells.burg[e]]?.production?.some(([e])=>e===t.i)?t:void 0}getMarketGoods(e){let t=pack.cells.market?.[e],n=nt.get(t);if(!n)return new Set;let r=Object.keys(n.goods).filter(e=>n.goods[+e].stock>0).map(Number);for(let[,e,n]of pack.deals??[])e===t&&r.push(n);return new Set(r.map(e=>A.get(e)?.name).filter(e=>e!==void 0))}getDeposit(e){let t=A.get(pack.cells.good[e]);if(pack.cells.burg[e]&&t?.tags.some(e=>e===`ore`||e===`mineral`))return t}listMines({cells:e}){return e.i.filter(e=>!this.occupied[e]&&this.getDeposit(e))}weighMines(e){let t=this.getDeposit(e);return t?t.value**2*(t.tags.includes(`luxury`)?4:1):0}addMine(e,t){let{cells:n}=pack,r=this.getMinedGood(t),i=(r??this.getDeposit(t))?.name.toLowerCase()??`ore`,a=pack.burgs[n.burg[t]];if(!a?.i)return;if(!r&&pack.deals?.length){e.name=`${a.name} — old ${i} mine`,e.note=`The ${i} mine by ${a.name} is played out. Its shafts stand empty, and the miners have long gone to work the fields.`;return}let o=N(a.population*options.map.units.population.scale*options.map.units.population.urbanization.rate);e.name=`${a.name} — ${i} mining town`,e.note=`${a.name} is a mining town of ${o} people just nearby the ${i} mine.`}listBridges({cells:e,burgs:t}){let n=ie(e.fl.filter(e=>e));return e.i.filter(r=>!this.occupied[r]&&e.burg[r]&&e.t[r]!==1&&t[e.burg[r]].population>20&&e.r[r]&&e.fl[r]>n)}addBridge(e,t){let{cells:n}=pack,r=pack.burgs[n.burg[t]],i=pack.rivers.find(e=>e.i===pack.cells.r[t]),a=i?`${i.name} ${i.type}`:`river`,o=i&&S(.2)?`${i.name} Bridge`:`${r.name} Bridge`,s=`A ${w(tf)} bridge spans over the ${a} at ${r.name}. Carts and pack trains cross it from dawn to dusk, bound for the market.`;e.name=o,e.note=s}listInns({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]>5&&E.isCrossroad(t))}weighInns(e){return this.getMarketTrade(e)}addInn(e,t){let n=S(.3)?`inn`:`tavern`,r=S(.7),i=y(rf),a=r?S(.6)?`${y(nf)} ${i}`:`${y(af)} ${i}`:`${y(af)} ${ri(n)}`,o=this.getMarketGoods(t),s=e=>Object.entries(e).flatMap(([e,t])=>o.has(e)?t:[]),c=(e,t)=>e.length&&S(.7)?y(e):y(t),l=grid.cells.temp[pack.cells.g[t]]>=18?[...cf,...lf]:cf,u=s(sf),d=[...l,...u].includes(i.toLowerCase()),f=r&&d&&S(.5)?i:c(u,l),p=`A big and famous roadside ${n}. Delicious ${`${y(of)} ${f}`.toLowerCase()} with ${`${S(.5)?y(uf):y(nf)} ${c(s(df),ff)}`.toLowerCase()} is served here.`;e.name=`The ${a}`,e.note=p}listLighthouses({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.harbor[t]>6&&e.c[t].some(t=>e.h[t]<20&&E.isConnected(t)))}addLighthouse(e,t){let{cells:n}=pack,r=n.burg[t]?pack.burgs[n.burg[t]].name:k.getCulture(n.culture[t]);e.name=`${T(r)} Lighthouse`,e.note=`A lighthouse to serve as a beacon for ships in the open sea.`}listWaterfalls({cells:e}){return e.i.filter(t=>e.r[t]&&!this.occupied[t]&&e.h[t]>=50&&e.c[t].some(t=>e.h[t]<40&&e.r[t]))}addWaterfall(e,t){let{cells:n}=pack,r=n.burg[t]?pack.burgs[n.burg[t]].name:k.getCulture(n.culture[t]);e.name=`${T(r)} Waterfall`,e.note=y(pf)}listBattlefields({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.state[t]&&e.pop[t]>2&&e.h[t]<50&&e.h[t]>25)}addBattlefield(e,t){let{cells:r,states:i}=pack,a=options.map.lore.calendar.year,o=y(tn.list({type:`war`,state:i[r.state[t]].i})),[s,c]=o?tn.yearsOf(o):[a-100,a-1],l=C(1,12),u=n.format(n.write({year:C(s,c),month:l,day:C(1,28)}),`long`,`en`),d=`${k.getCulture(r.culture[t])} Battlefield`,f=`A historical battle${o?` of the ${o.name}`:``}. \r
Date: ${u}.`;e.name=d,e.note=f}listDungeons({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]&&e.pop[t]<3)}addDungeon(e,t){let n=`${options.map.seed}${t}`,r=`<div>Undiscovered dungeon. See <a href="https://watabou.github.io/one-page-dungeon/?seed=${n}" target="_blank">One page dungeon</a></div><iframe style="pointer-events: none;" src="https://watabou.github.io/one-page-dungeon/?seed=${n}" sandbox="allow-scripts allow-same-origin"></iframe>`;e.name=`Dungeon`,e.note=r}listLakeMonsters({features:e}){return e.filter(e=>e.type===`lake`&&e.subtype===`freshwater`&&!this.occupied[e.firstCell]).map(e=>e.firstCell)}addLakeMonster(e,t){let n=pack.features[pack.cells.f[t]];if(n.type!==`lake`)return;let r=`${n.name} Monster`,i=x(10,5,5,100),a=`${y(mf)} say a relic monster of ${i} ${options.map.units.height.unit} long inhabits ${n.name} Lake. Truth or lie, folks are afraid to fish in the lake.`;e.name=r,e.note=a}listSeaMonsters({cells:e,features:t}){return e.i.filter(n=>!this.occupied[n]&&e.h[n]<20&&E.isConnected(n)&&t[e.f[n]].type===`ocean`)}addSeaMonster(e,t){let n=`${k.getCultureShort(0)} Monster`,r=`Old sailors tell stories of a gigantic sea monster inhabiting these dangerous waters. Rumors say it can be ${x(25,10,10,100)} ${options.map.units.height.unit} long.`;e.name=n,e.note=r}listHillMonsters({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=50&&e.pop[t])}addHillMonster(e,t){let{cells:n}=pack,r=y(gf),i=k.getCulture(n.culture[t]),a=`${i} ${r}`,o=`${y(mf)} speak of a ${y(hf)} ${r} who inhabits ${i} hills and ${y(_f)}.`;e.name=a,e.note=o}listSacredMountains({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=70&&e.c[t].some(t=>e.culture[t])&&e.c[t].every(t=>e.h[t]<60))}addSacredMountain(e,t){let{cells:n,religions:r}=pack,i=n.c[t].map(e=>n.culture[e]).find(e=>e),o=n.religion[t]||n.c[t].map(e=>n.religion[e]).find(e=>e),s=`${k.getCulture(i)} Mountain`,c=a(n.p[t],pack,grid),l=`A sacred mountain${o?` of ${r[o].name}`:``}. Height: ${c}.`;e.name=s,e.note=l}listSacredForests({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&un.is(e.biome[t],`forest`)&&fe.is(t,`C`,`D`)&&!fe.is(t,..._e))}addSacredForest(e,t){let{cells:n,religions:r}=pack,i=n.culture[t],a=n.religion[t],o=`${k.getCulture(i)} Forest`,s=`A forest sacred to local ${r[a].name}.`;e.name=o,e.note=s}listSacredPineries({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&un.is(e.biome[t],`forest`)&&fe.is(t,..._e))}addSacredPinery(e,t){let{cells:n,religions:r}=pack,i=n.culture[t],a=n.religion[t],o=`${k.getCulture(i)} Pinery`,s=`A pinery sacred to local ${r[a].name}.`;e.name=o,e.note=s}listSacredPalmGroves({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.religion[t]&&e.pop[t]>1&&fe.is(t,`BWh`)&&E.isConnected(t))}addSacredPalmGrove(e,t){let{cells:n,religions:r}=pack,i=n.culture[t],a=n.religion[t],o=`${k.getCulture(i)} Palm Grove`,s=`A palm grove sacred to local ${r[a].name}.`;e.name=o,e.note=s}listBrigands({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&E.hasRoad(t))}weighBrigands(e){return this.getMarketTrade(e)*(1.2-(pack.cells.prosperity?.[e]||0)/100)}addBrigands(e,t){let{cells:n}=pack,r=n.culture[t],i=n.biome[t],a=((e,t)=>e>=70?`highlander`:un.is(t,`desert`)?`desert`:un.is(t,`nomadic`)?`mounted`:un.is(t,`forest`)?`forest`:un.is(t,`wetland`)?`swamp`:`angry`)(n.h[t],i),o=`${k.getCulture(r)} ${y(ep)}`,s=`A gang of ${a} ${w(tp)}.`;e.name=o,e.note=s}listPirates({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]<20&&E.isConnected(t))}weighPirates(e){let{cells:t}=pack,n=0;for(let r of new Set(Object.values(t.routes[e]??{}))){let e=E.byId(r)?.points;e?.length&&(n=Math.max(n,this.getMarketTrade(e[0][2])+this.getMarketTrade(ua(e)[2])))}return n}addPirates(e,t){e.name=`Pirates`,e.note=`Pirate ships have been spotted in these waters.`}listStatues({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.h[t]<40)}addStatue(e,t){let{cells:n}=pack,r=n.culture[t],i=y(np),a=`${k.getCulture(r)} ${i}`,o=rp[y(Object.keys(rp))],s=Array(C(40,100)).fill(null).map(()=>y(o.split(``))).join(``),c=`An ancient ${i.toLowerCase()}. It has an inscription, but no one can translate it:
        <div style="font-size: 1.8em; line-break: anywhere;">${s}</div>`;e.name=a,e.note=c}listRuins({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.h[t]>=20&&e.h[t]<60)}addRuins(e,t){let n=y(ip),r=`Ruined ${n}`,i=`Ruins of an ancient ${n.toLowerCase()}. Untold riches may lie within.`;e.name=r,e.note=i}listLibraries({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.burg[t]&&e.pop[t]>10)}addLibrary(e,t){let{cells:n}=pack,r=w(ap);e.name=`${k.getCulture(n.culture[t])} ${r}`,e.note=`A vast collection of knowledge, including many rare and ancient tomes.`}listCircuses({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.culture[t]&&e.h[t]>=20&&E.isConnected(t))}addCircus(e,t){let n=y(op),r=`Travelling ${n} Circus`,i=`Roll up, roll up, this ${n.toLowerCase()} circus is here for a limited time only.`;e.name=r,e.note=i}listJousts({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population>20)}addJoust(e,t){let{cells:n,burgs:r}=pack;if(!n.burg[t])return;let i=r[n.burg[t]].name,a=y(sp),o=y(cp),s=`${i} ${a}`,c=`Warriors from around the land gather for a ${a.toLowerCase()} of ${o} in ${i}, with fame, fortune and favour on offer to the victor.`;e.name=s,e.note=c}listFairs({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population<20&&t[e.burg[n]].population>5)}weighFairs(e){return this.trade.goods[pack.cells.burg[e]]||0}addFair(e,t){let{cells:n,burgs:r}=pack;if(!n.burg[t])return;let i=r[n.burg[t]],a=i.name,o=(i.production??[]).toSorted((e,t)=>t[1]-e[1]).map(([e])=>A.get(e)?.name.toLowerCase()).filter(e=>e!==void 0),s=[...new Set(o)].slice(0,3),c=s.length?`offering local ${cr(s)} alongside foreign goods and services`:`with all manner of local and foreign goods and services on offer`,l=`${a} Fair`,u=`A fair is being held in ${a}, ${c}.`;e.name=l,e.note=u}getCustomsBorder(e){let{cells:t}=pack,n=t.state[e],r;for(let[i,a]of Object.entries(t.routes[e]??{})){let e=t.state[+i];if(!n||!e||e===n||E.byId(a)?.group!==`roads`)continue;let o=this.trade.tariffs.get(this.getStatePair(n,e))||0;o>(r?.tariffs??0)&&(r={state:e,tariffs:o})}return r}listCustomsHouses({cells:e}){let t=new Map;for(let n of e.i){if(this.occupied[n]||!e.routes[n])continue;let r=this.getCustomsBorder(n),i=r&&this.getStatePair(e.state[n],r.state);i!==void 0&&!t.has(i)&&t.set(i,n)}return[...t.values()]}weighCustomsHouses(e){return this.getCustomsBorder(e)?.tariffs??0}addCustomsHouse(e,t){let{cells:n,states:r}=pack,i=r[n.state[t]],a=this.getCustomsBorder(t),o=a?` from ${r[a.state].name}`:``;e.name=`${n.burg[t]?pack.burgs[n.burg[t]].name:k.getCulture(n.culture[t])} Customs House`,e.note=`A customs house of ${i?.name||`the state`} on the road${o}. Carts queue at its barrier while the wardens weigh their loads and collect the tariffs.`}listGuildHalls({cells:e}){return e.i.filter(t=>!this.occupied[t]&&this.trade.guilds.has(e.burg[t]))}addGuildHall(e,t){let n=pack.burgs[pack.cells.burg[t]],r=n&&this.trade.guilds.get(n.i);if(!r){e.name=n?.i?`${n.name} Guild Hall`:`Guild Hall`,e.note=`The hall of a craft guild that keeps the secrets of its trade.`;return}let i=r.good.name.toLowerCase();e.name=`${n.name} ${ri(i)} Guild`;let a=this.getMinedGood(t),o=a&&r.good.recipes?.some(e=>a.i in e)?`, worked from the ${a.name.toLowerCase()} of its own mines`:``;e.note=`${n.name} is famed for its ${i}${o}. The guild hall of its makers keeps the secrets of the craft, and its masters set the price far beyond the town.`}listMerchantHouses({cells:e,burgs:t}){return(pack.markets??[]).map(e=>t[e.centerBurgId]?.cell).filter(t=>t!==void 0&&!this.occupied[t]&&e.burg[t]>0)}addMerchantHouse(e,t){let{cells:n,burgs:r}=pack,i=r[n.burg[t]],a=n.market?.[t],o=this.trade.margin[a]||0,s=(pack.markets??[]).filter(({i:e})=>(this.trade.margin[e]||0)>o).length?`one of the richest`:`the richest`;e.name=`House of ${k.getCulturePerson(n.culture[t])}`,e.note=`A merchant family of ${i?.name||`the town`}, ${s} in the land. Its factors buy and sell across the whole market, and a share of every deal ends in its coffers.`}listCanoes({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.r[t])}addCanoe(e,t){let n=pack.rivers.find(e=>e.i===pack.cells.r[t]),r=`A small location along the ${n?`${n.name} ${n.type}`:`river`} to launch boats from sits here, along with a weary looking owner, willing to sell passage along the river.`;e.name=`Minor Jetty`,e.note=r}getMigrants(e){return un.is(pack.cells.biome[e],`wetland`)?gd:_d(fe.getClass(e))}listMigrations({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]<=2&&this.getMigrants(t))}addMigration(e,t){let n=y(this.getMigrants(t)??[`Birds`]),r=`${n} migration`,i=`A huge group of ${n.toLowerCase()} are migrating, whether part of their annual routine, or something more extraordinary.`;e.name=r,e.note=i}listDances({cells:e,burgs:t}){return e.i.filter(n=>!this.occupied[n]&&e.burg[n]&&t[e.burg[n]].population>15)}addDances(e,t){let{cells:n,burgs:r}=pack,i=r[n.burg[t]].name,a=y(lp),o=`${i} ${a}`,s=`A ${a} has been organised at ${i} as a chance to gather the ${y(up)} of the area together to be merry, make alliances and scheme around the crisis.`;e.name=o,e.note=s}listMirage({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&fe.is(t,`BWh`))}addMirage(e,t){let n=y(dp),r=`${n} mirage`,i=`This ${n.toLowerCase()} mirage has been luring travellers out of their way for eons.`;e.name=r,e.note=i}listCaves({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=50&&e.pop[t])}addCave(e,t){let{cells:n}=pack,r=w(fp),i=k.getCulture(n.culture[t]);fe.is(t,`EF`)&&(r=`Glacial ${r}`);let a=`${i} ${r}`,o=`The ${a}. Locals claim that it is ${w(pp)}.`;e.name=a,e.note=o}listPortals({burgs:e}){return e.slice(1,Math.ceil(e.length/10)+1).filter(({cell:e,removed:t})=>!t&&!this.occupied[e]).map(e=>e.cell)}addPortal(e,t){let{cells:n,burgs:r}=pack;n.burg[t]&&(e.name=`${r[n.burg[t]].name} Portal`,e.note=`An element of the magic portal system connecting major cities. The portals were installed centuries ago, but still work fine.`)}listRifts({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.pop[t]<=3&&options.map.biomes[e.biome[t]].habitability)}addRift(e,t){let n=y(mp),r=`${n} Rift`,i=`A rumoured ${n.toLowerCase()} rift in this area is causing ${y(hp)}.`;e.name=r,e.note=i}listDisturbedBurial({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]>2)}addDisturbedBurial(e,t){e.name=`Disturbed Burial`,e.note=`A burial site has been disturbed in this area, causing the dead to rise and attack the living.`}listNecropolis({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]<2)}addNecropolis(e,t){let{cells:n}=pack,r=`${k.getCulture(n.culture[t])} ${w(gp)}`,i=y(_p);e.name=r,e.note=i}listEncounters({cells:e}){return e.i.filter(t=>!this.occupied[t]&&e.h[t]>=20&&e.pop[t]>1)}addEncounter(e,t){if(typeof navigator>`u`||navigator.onLine!==!1){let n=`<div>You have encountered a character.</div><iframe src="https://deorum.vercel.app/encounter/${t}" width="375" height="600" sandbox="allow-scripts allow-same-origin allow-popups"></iframe>`;e.name=`Random encounter`,e.note=n;return}let{cells:n}=pack,r=k.getCulture(n.culture[t]),i=(options.map.biomes[n.biome[t]]?.name||`wilderness`).toLowerCase(),{subject:a,verb:o}=y(em),s=`${a} of ${r}`,c=`${a} ${o} in the ${i} of ${r} lands.`;e.name=s,e.note=c}},om=new nd(`Generation Pipeline`,[{id:`grid`,run:({graph:e})=>cn.prepare(e)},{id:`heightmap`,run:()=>us.generate()},{id:`markupGrid`,run:()=>j.markupGrid()},{id:`depressionLakes`,run:()=>cn.addDeepDepressionLakes()},{id:`nearSeaLakes`,run:()=>cn.openNearSeaLakes()},{id:`mapSize`,run:()=>mn.generate()},{id:`winds`,run:()=>l.rollWinds()},{id:`climate`,run:()=>l.generate()},{id:`clearPack`,run:()=>r.clear()},{id:`clearGraphOverride`,run:()=>cs.clear()},{id:`regraph`,run:()=>r.generate()},{id:`markupPack`,run:()=>j.markupPack()},{id:`defaultRuler`,run:()=>go.createDefaultRuler()},{id:`rivers`,run:()=>o.generate()},{id:`biomes`,run:()=>un.generate()},{id:`featureGroups`,run:()=>j.defineGroups()},{id:`ice`,run:()=>ds.generate()},{id:`goods`,run:()=>A.generate()},{id:`rankCells`,run:()=>pn.rankCells()},{id:`cultures`,run:()=>ct.generate()},{id:`culturesExpand`,run:()=>ct.expand()},{id:`nameBases`,run:()=>ft.loadUsed()},{id:`cultureNames`,run:()=>ct.defineNames()},{id:`lore`,run:()=>oc.generate()},{id:`riversSpecify`,run:()=>o.specify()},{id:`featureNames`,run:()=>j.defineNames()},{id:`burgs`,run:()=>gn.generate()},{id:`states`,run:()=>b.generate()},{id:`routes`,run:()=>E.generate()},{id:`development`,run:()=>nn.generate()},{id:`religions`,run:()=>pd.generate()},{id:`burgsSpecify`,run:()=>gn.specify()},{id:`routeNames`,run:()=>E.defineNames()},{id:`stateStatistics`,run:()=>b.collectStatistics()},{id:`stateForms`,run:()=>b.defineStateForms()},{id:`provinces`,run:()=>lr.generate()},{id:`provincePoles`,run:()=>lr.getPoles()},{id:`markets`,run:()=>nt.generate()},{id:`production`,run:()=>es.produce()},{id:`taxes`,run:()=>ns.collect()},{id:`military`,run:()=>hs.generate()},{id:`markers`,run:()=>am.generate()},{id:`zones`,run:()=>rd.generate()},{id:`addedLabels`,run:()=>ho.initiate()},{id:`journeys`,run:()=>ac.generate()},{id:`legends`,run:()=>na.initiate()}]),sm=new nd(`Erase Heightmap`,[{id:`markupGrid`,run:()=>j.markupGrid()},{id:`depressionLakes`,run:({erosion:e})=>e&&cn.addDeepDepressionLakes()},{id:`nearSeaLakes`,run:({erosion:e})=>e&&cn.openNearSeaLakes()},{id:`climate`,run:()=>l.generate()},{id:`regraph`,run:()=>r.generate()},{id:`markupPack`,run:()=>j.markupPack()},{id:`rivers`,run:({erosion:e})=>o.generate(e)},{id:`biomes`,run:()=>un.define()},{id:`featureGroups`,run:()=>j.defineGroups()},{id:`ice`,run:()=>ds.generate()},{id:`goods`,run:()=>A.generate()},{id:`rankCells`,run:()=>pn.rankCells()},{id:`cultures`,run:()=>ct.generate()},{id:`culturesExpand`,run:()=>ct.expand()},{id:`nameBases`,run:()=>ft.loadUsed()},{id:`cultureNames`,run:()=>ct.defineNames()},{id:`riversSpecify`,run:()=>o.specify()},{id:`featureNames`,run:()=>j.defineNames()},{id:`burgs`,run:()=>gn.generate()},{id:`states`,run:()=>b.generate()},{id:`routes`,run:()=>E.generate()},{id:`development`,run:()=>nn.generate()},{id:`religions`,run:()=>pd.generate()},{id:`burgsSpecify`,run:()=>gn.specify()},{id:`routeNames`,run:()=>E.defineNames()},{id:`stateStatistics`,run:()=>b.collectStatistics()},{id:`stateForms`,run:()=>b.defineStateForms()},{id:`provinces`,run:()=>lr.generate()},{id:`provincePoles`,run:()=>lr.getPoles()},{id:`markets`,run:()=>nt.generate()},{id:`production`,run:()=>es.produce()},{id:`taxes`,run:()=>ns.collect()},{id:`military`,run:()=>hs.generate()},{id:`markers`,run:()=>am.generate()},{id:`zones`,run:()=>rd.generate()}]);function cm(){l.generate();let e=new Uint8Array(pack.cells.h);o.generate(!0,o.getLocked()),o.specify(),pack.cells.h=new Float32Array(e),un.define(),j.defineGroups(),j.defineNames()}var lm=/^hatch\d+$/,um=`#000000`,dm=100,fm=0,pm=`http://www.w3.org/2000/svg`,mm=new class{fill({hatch:e,color:t=um,background:n=``,angle:r=fm,size:i=dm}){return`url(#${e}${(n?[t,n]:t===um?[]:[t]).map(e=>`-${e.slice(1)}`).join(``)}${r===fm?``:`-r${r}`}${i===dm?``:`-s${i}`})`}bases(){return this.#e().filter(({id:e})=>lm.test(e))}parse(e){let t=e.match(tc);if(!t)return null;let[,n,r,i,a,o]=t;return{hatch:n,color:r?`#${r}`:um,background:i?`#${i}`:``,angle:a?+a:fm,size:o?+o:dm}}recolor(e,t,{color:n,background:r=``,angle:i=fm,size:a=dm}){let o=e.cloneNode(!0);o.id=t;for(let e of o.querySelectorAll(`*`))e.style.stroke&&(e.style.stroke=n),e.style.fill&&(e.style.fill=n);if(r){let t=document.createElementNS(pm,`rect`);for(let n of[`width`,`height`])t.setAttribute(n,e.getAttribute(n));t.setAttribute(`fill`,r),o.prepend(t)}let s=[i!==fm&&`rotate(${i})`,e.getAttribute(`patternTransform`),a!==dm&&`scale(${a/dm})`].filter(Boolean);return s.length&&o.setAttribute(`patternTransform`,s.join(` `)),o}ensure(e){let t=this.parse(e);if(!t)return;let n=e.slice(5,-1),r=H(t.hatch);r&&!H(n)&&r.parentElement.append(this.recolor(r,n,t))}sync(){let e=new Set(hm());for(let t of e)this.ensure(t);for(let t of this.#e())!lm.test(t.id)&&!e.has(`url(#${t.id})`)&&t.remove()}#e(){return Array.from(document.querySelectorAll(`#defs-hatching > pattern`))}};function hm(){let{cultures:e,states:t,religions:n,provinces:r,zones:i,markets:a,legends:o}=pack;return[...[options.map.biomes,e,t,n,r,i,a].flat().map(e=>e?.color),...o.flatMap(({items:e})=>e.map(e=>e[1]))].filter(e=>typeof e==`string`)}function gm(){R.eraseAll();for(let e of U(`deftemp`).querySelectorAll(`path, clipPath, svg`))e.remove();si(),U(`coas`).innerHTML=``,pi(),oi.releaseAll()}var _m=`fmg-help-token`,eh=`fmg-help-signin-pending`,th=`#token=`,nh=()=>localStorage.getItem(_m),rh=e=>localStorage.setItem(_m,e),ih=()=>localStorage.removeItem(_m);function ah(){if(!location.hash.startsWith(th))return;let e=sessionStorage.getItem(eh)===`1`;sessionStorage.removeItem(eh),e&&rh(location.hash.slice(7)),history.replaceState(null,``,location.pathname+location.search)}function oh(e){sessionStorage.setItem(eh,`1`),location.assign(e)}var sh=/^(chrome|moz|safari-web)-extension:/,ch=/ResizeObserver loop|dynamically imported module|Importing a module script failed|^Script error\.?$/i,lh=new Set,uh=``;function dh(e,t){let n=e instanceof Error?e:Error(String(e)),r=(n.cause===void 0?[n]:[n,n.cause]).map(e=>e instanceof Error&&e.stack||String(e)).join(`
Caused by: `).replace(/\b(https?|file):\/\/[^\s)]*\//g,``),i=[r,`FMG ${uh}`,navigator.userAgent].join(`
`),a=z(`https://github.com/Azgaar/Fantasy-Map-Generator/issues`,`GitHub`);W.message({id:`errorDialog`,title:P(`Error`),width:`28em`,message:`${t?`<p>${t}</p>`:``}
      ${P(`If the issue persists, please copy the message below and report it on {{- github}}.`,{github:a})}
      <p id="errorBox" style="white-space: pre-wrap">${F(r)}</p>`,buttons:[{label:P(`Copy`),onClick:()=>(navigator.clipboard?.writeText(i).then(()=>G(P(`Copied to clipboard`),`success`)),!1)},{label:P(`Close`)}]})}function fh(e){if(e instanceof DOMException&&e.name===`AbortError`)return;let t=e instanceof Error?e.message:String(e);!t||ch.test(t)||sh.test(e instanceof Error?e.stack??``:``)||lh.has(t)||(lh.add(t),dh(e,P(`Something went wrong. The last action may not have finished`)))}function ph(e){if(sh.test(e))return!1;try{return new URL(e).origin===location.origin}catch{return!1}}var mh=6e4;function hh(){let e=Date.now();setInterval(async function(){let t=options.app.autosave.interval;if(t&&!options.map.viewOnly&&!((Date.now()-e)/mh<t)){if(options.app.mode)return G(P(`Autosave: map cannot be saved in edit mode`),`warn`);try{G(P(`Autosave: saving map...`),`warn`),await K.Save.writeToStorage(await K.Save.prepareMapData(),`auto`),G(P(`Autosave: map is saved`),`success`)}catch(e){q.error(e),dh(e,P(`Autosave failed: {{error}}`,{error:hr(e)}))}finally{e=Date.now()}}},mh/2),eg()}var gh,_h=!1;function eg(){if(!options.app.autosave.remind)return;let e=[P(`Please don't forget to save the project to desktop from time to time`),P(`Please remember to save the map to your desktop`),P(`Saving will ensure your data won't be lost in case of issues`),P(`Safety is number one priority. Please save the map`),P(`Don't forget to save your map on a regular basis!`),P(`Just a gentle reminder for you to save the map`),P(`Please don't forget to save your progress (saving to desktop is the best option)`),P(`Don't want to get reminded about need to save? Press CTRL+Q`)];gh=setInterval(()=>{options.app.mode||G(y(e),`warn`)},15*mh),_h=!0}function tg(){_h?(G(P(`Save reminder is turned off. Press CTRL+Q again to re-initiate`),`warn`),clearInterval(gh),D.set(e=>e.app.autosave.remind=!1),_h=!1):(G(P(`Save reminder is turned on. Press CTRL+Q to turn off`),`warn`),D.set(e=>e.app.autosave.remind=!0),eg())}var ng={toggleTexture:`texture`,toggleHeight:`heightmap`,toggleLakes:`lakes`,toggleBiomes:`biomes`,toggleCells:`cells`,toggleGrid:`grid`,toggleCoordinates:`coordinates`,toggleCompass:`compass`,toggleRivers:`rivers`,toggleRelief:`relief`,toggleReligions:`religions`,toggleCultures:`cultures`,toggleStates:`states`,toggleProvinces:`provinces`,toggleZones:`zones`,toggleBorders:`borders`,toggleRoutes:`routes`,toggleTemperature:`temperature`,toggleIce:`ice`,toggleGoods:`goods`,toggleMarketsLayer:`markets`,toggleTrade:`trade`,togglePrecipitation:`precipitation`,togglePopulation:`population`,toggleEmblems:`emblems`,toggleBurgIcons:`burgIcons`,toggleLabels:`labels`,toggleMilitary:`military`,toggleMarkers:`markers`,toggleRulers:`rulers`,toggleScaleBar:`scaleBar`,toggleVignette:`vignette`},rg={1:[`BWh`],2:[`BWk`],3:[`Aw`,`BSh`],4:[`BSk`],5:[`Am`,`Aw`,`Cwa`],6:[`Csa`,`Csb`,`Cwb`,`Cfa`,`Cfb`,`Dsa`,`Dsb`,`Dwa`,`Dwb`,`Dfa`,`Dfb`],7:[`Af`,`Am`],8:[`Cfb`,`Cfc`],9:[`Csc`,`Cwc`,`Cfc`,`Dsc`,`Dsd`,`Dwc`,`Dwd`,`Dfc`,`Dfd`],10:[`ET`],11:[`EF`]},ig=[`uiSize`,`tooltipSize`,`transparency`,`themeColor`,`speakerVoice`,`azgaarAssistant`,`viewportRedraw`,`shapeRendering`,`onloadBehavior`,`emblemShape`,`autosaveInterval`,`pngResolution`,`tileCols`,`tileRows`,`tileScale`,`noReminder`,`trade-animation`,`military`,`burg-groups`,`options-labels`,`options-transports`,`coastline-settings`],ag=`mapWidth.mapHeight.points.template.resolveDepressionsSteps.lakeElevationLimit.cultures.culturesSet.statesNumber.provincesRatio.religionsNumber.manors.sizeVariety.growthRate.mapName.year.era.seed.mapSize.latitude.longitude.temperatureEquator.temperatureNorthPole.temperatureSouthPole.prec.distanceScale.distanceUnit.heightUnit.heightExponent.areaUnit.temperatureScale.populationRate.urbanization.urbanDensity.winds.presetStyle`.split(`.`),og=[...ig,...ag],sg=new class{updateStored(e){let t=this.adoptOwnKeys();if(!t&&!ao(e,`1.164.0`).isOlder)return;let n=t&&!ao(e,`1.152.0`).isOlder?`1.151.0`:e,r=e=>ao(n,e).isOlder,i=sn(t??{},ei()),{map:a}=i;this.isRecord(a)&&(this.updateMap(a,n),r(`1.154.0`)&&this.adoptUnitImages(a),r(`1.155.0`)&&delete a.viewOnly),localStorage.setItem(mr,JSON.stringify(i))}updateMap(e,t){let n=e=>ao(t,e).isOlder,{climate:r,lore:i,labels:a,military:o,burgs:s,graph:c,goods:l,coastline:u}=e;if(n(`1.4.0`)){let e={naval:`🌊`,ranged:`🏹`,mounted:`🐴`,machinery:`💣`,armored:`🐢`,aviation:`🦅`,magical:`🔮`};for(let t of this.toRecords(o?.units))t.icon||=e[t.type]??`⚔️`,t.power===void 0&&t.attack===void 0&&(t.power=t.crew)}if(n(`1.144.0`))for(let e of this.toRecords(a?.groups)){let t=e.layerDependency;typeof t==`string`&&Object.hasOwn(ng,t)&&(e.layerDependency=ng[t])}if(n(`1.152.0`)){for(let e of this.toRecords(s?.groups))for(let t of[`states`,`cultures`,`religions`]){let n=e[t];typeof n==`string`&&(e[t]=n.split(`,`).filter(e=>e.trim()).map(Number))}for(let{zoom:e}of this.toRecords(a?.groups))if(this.isRecord(e))for(let t of[`min`,`max`])e[t]<0&&(e[t]=0)}if(n(`1.154.0`)&&(a&&delete a.resizeOnZoom,e.relief??={rules:ht.getDefaultRules()}),n(`1.155.0`)&&c&&(c.sampling??=`square`,c.jitter??=.9),n(`1.159.0`)&&o&&Array.isArray(o.units)&&(o.units=o.units.map(e=>this.splitUnitPower(e))),n(`1.163.0`)){if(r){let e=r.winds;Array.isArray(e)&&e.length===6&&e.every(e=>typeof e==`number`)&&(r.winds=[75,45,15,-15,-45,-75].map((t,n)=>({latitude:t,direction:(e[n]%360+360)%360}))),r.monsoons??=null,r.gyres??=null,r.anomalies??=[]}i?.calendar&&(i.calendar.month??=7,i.calendar.day??=15);for(let e of[...this.toRecords(o?.units),...this.toRecords(s?.groups)]){let t=this.toKoppen(e.biomes);t.length&&(e.koppen=t),delete e.biomes}for(let e of this.toRecords(l)){let t=ee.find(({name:t})=>t===e.name);e.biomeOutput&&(e.koppenOutput=t?t.koppenOutput:this.toKoppenRecord(e.biomeOutput)),delete e.biomeOutput,e.multipliers?.biome&&(e.multipliers.koppen=this.toKoppenRecord(e.multipliers.biome)),delete e.multipliers?.biome,typeof e.distribution==`string`&&/\bbiome\(/.test(e.distribution)&&(e.distribution=t?.distribution??e.distribution.replace(/\bbiome\(([^)]*)\)/g,(e,t)=>`koppen(${v(this.toKoppen(t)).map(e=>`"${e}"`).join(`, `)})`))}}n(`1.163.2`)&&this.isRecord(u)&&(u.curve??=`default`)}adoptOwnKeys(){if(!og.some(e=>localStorage.getItem(e)!==null))return null;q.warn(`Adopting the options kept before v1.152.0`);let e={},t=(t,n)=>{let r=t.split(`.`),i=e;for(let e of r.slice(0,-1))i[e]??={},i=i[e];i[r.at(-1)]=n},n=e=>localStorage.getItem(e)||null,r=(e,r)=>{let i=n(e);if(i===null)return;let a=Number(i);Number.isFinite(a)&&t(r,a)},i=(e,r)=>{let i=n(e);i!==null&&t(r,i)},a=(e,t)=>{let r=n(e);if(r!==null)try{t(JSON.parse(r))}catch{q.warn(`Old "${e}" is not valid JSON, dropped`)}};r(`uiSize`,`app.ui.size`),r(`tooltipSize`,`app.ui.tooltipSize`),r(`transparency`,`app.ui.transparency`),i(`themeColor`,`app.ui.themeColor`),i(`speakerVoice`,`app.ui.speakerVoice`),i(`azgaarAssistant`,`app.ui.assistant`),i(`shapeRendering`,`app.performance.shapeRendering`),i(`viewportRedraw`,`app.performance.viewportRedraw`),i(`onloadBehavior`,`app.onLoad`),i(`emblemShape`,`app.emblems.shape`),r(`autosaveInterval`,`app.autosave.interval`),r(`pngResolution`,`app.export.pngResolution`),r(`tileCols`,`app.export.tiles.cols`),r(`tileRows`,`app.export.tiles.rows`),r(`tileScale`,`app.export.tiles.scale`),n(`noReminder`)&&t(`app.autosave.remind`,!1),a(`trade-animation`,e=>t(`app.trade.animation`,e)),a(`military`,e=>t(`map.military.units`,e)),a(`burg-groups`,e=>t(`map.burgs.groups`,e)),a(`options-labels`,e=>t(`map.labels.groups`,e?.groups)),a(`options-transports`,e=>t(`map.transports`,e)),a(`coastline-settings`,e=>t(`map.coastline`,{...pt.getDefaultSettings(),...e}));for(let e of og)localStorage.removeItem(e);return e}splitUnitPower(e){if(!e||typeof e!=`object`||!(`power`in e))return e;let{power:t,...n}=e;if(`attack`in n)return n;let r=ot(),i=r.find(({type:e})=>e===n.type)??r.find(({type:e})=>e===`melee`),{attack:a,defense:o,speed:s,range:c,morale:l}=i,u=Math.max(Number(t)||0,0)/_t(i);return{...n,attack:N(a*u,2),defense:N(o*u,2),speed:s,range:c,morale:l}}toKoppenRecord(e){let t={};for(let[n,r]of Object.entries(e))for(let e of this.toKoppen(n))t[e]=Math.max(t[e]??r,r);return t}toKoppen(e){let t=new Set(String(e??``).split(`,`).flatMap(e=>rg[+e]??[]));return me.filter(e=>t.has(e))}adoptUnitImages(e){let t=Array.isArray(e.customIcons)?e.customIcons:[],n=this.toRecords(e.military?.units).filter(e=>typeof e.icon==`string`);fc.adoptLegacyIconSlots(n,e=>{let n=en.newId();return t.push({...e,id:n}),n}),t.length&&(e.customIcons=t)}toRecords(e){return Array.isArray(e)?e.filter(e=>this.isRecord(e)):[]}isRecord(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}};function cg(e){let t=t=>{let n=Number(e.get(t));return Number.isFinite(n)&&n>0?n:void 0};return{width:t(`width`),height:t(`height`)}}var lg={};pa(`assistant-bubble`,`
  body.view-only #assistantBubble {
    display: none !important;
  }

  #assistantBubble {
    position: fixed;
    right: 16px;
    bottom: 64px; /* clear of the scale bar in the corner */
    width: 40px;
    height: 40px;
    padding: 0;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 50%;
    background: var(--light-solid);
    cursor: pointer;
    user-select: none;
    box-shadow:
      0 1px 1px -1px rgb(0 0 0 / 13%),
      0 2px 5px -2px rgb(0 0 0 / 18%);
    animation: assistantBubbleIn 0.3s cubic-bezier(0.14, 0, 0, 1) backwards;
    z-index: 99;
  }

  #assistantBubble:focus-visible {
    outline: 2px solid var(--dark-solid);
    outline-offset: 3px;
  }

  /* the badge alone squishes under the press, the circle stays put, as the launcher did */
  #assistantBubble > .assistantBubbleBadge {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 18px;
    border-radius: 7px;
    background: #0d0b0c; /* fallback for browsers without color-mix */
    background: color-mix(in srgb, var(--dark-solid) 40%, #000000);
    color: var(--light-solid); /* the glyphs read as holes cut in the badge */
    font-size: 13px;
    line-height: 1;
    transition: transform 0.25s cubic-bezier(0.14, 0, 0, 1);
  }

  #assistantBubble:active > .assistantBubbleBadge {
    transform: scale(0.75);
  }

  /* both glyphs sit on top of each other: the question mark morphs into the rounded square
     under the pointer, and stays there while the dialog is open */
  #assistantBubble .icon-help,
  #assistantBubble .assistantBubbleMinimize {
    position: absolute;
    transition:
      opacity 0.2s ease-out,
      transform 0.25s cubic-bezier(0.14, 0, 0, 1);
  }

  #assistantBubble .icon-help {
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  #assistantBubble .assistantBubbleMinimize {
    inset: 0;
    width: 9px;
    height: 8px;
    margin: auto;
    border: 2px solid currentcolor;
    border-radius: 3px;
    opacity: 0;
    transform: scale(0.6);
  }

  #assistantBubble:hover .icon-help,
  #assistantBubble.open .icon-help {
    opacity: 0;
    transform: scale(0.6);
  }

  #assistantBubble:hover .assistantBubbleMinimize,
  #assistantBubble.open .assistantBubbleMinimize {
    opacity: 1;
    transform: none;
  }

  @keyframes assistantBubbleIn {
    from {
      opacity: 0;
      transform: scale(0.85);
    }

    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    #assistantBubble,
    #assistantBubble > .assistantBubbleBadge,
    #assistantBubble .icon-help,
    #assistantBubble .assistantBubbleMinimize {
      animation: none;
      transition: none;
    }
  }
`);function ug(e=options.app.ui.assistant===`show`){let t=H(`assistantBubble`);t&&(t.style.display=e?`flex`:`none`)}function dg(e){let t=H(`assistantBubble`);t?.classList.toggle(`open`,e),t?.setAttribute(`aria-expanded`,String(e))}function fg(e,t){return`<button id="${e}" data-tip="${t}" class="icon-book"></button>`}function pg(e){return`<span data-col="note" data-tip="${e}" class="icon-book pointer"></span>`}function mg(e){return`<span id="${e}" data-tip="${I(P(`Speak the name`),P(`You can change voice and language in options`))}" class="speaker" style="font-size: 0.9em; cursor: pointer">🔊</span>`}function hg(e){return`<span id="${e}" data-tip="${P(`Rename`)}" class="icon-pencil pointer"></span>`}var gg=`renameOffer`;function _g(e,t,n){W.confirm({id:gg,title:P(`Rename`),message:P(`Rename {{from}} to {{to}}?`,{from:e,to:t}),confirm:P(`Rename`),onConfirm:n})}function e_(){let e=ps();e.length&&W.message({id:`generationReports`,message:e.join(`<br><br>`)})}function t_(){let e=document.querySelectorAll(`.burgEconomyDialog, .economyOverviewDialog, .stabilityDialog, [id^='stateEconomy'][id$='Table'], #marketOverview, #marketDeals, #tradeDetails, #stateBudgetEditor, #limitationPicker`);for(let{id:t}of e)W.close(t)}function n_(){W.refresh()}var r_=/(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-/]))?/,i_=()=>new URL(window.location.href).searchParams;async function a_(){let e=i_(),t=cg(e),n=e.get(`maplink`);if(n){if(q.warn(`Load map from URL`),r_.test(n)){await K.Load.loadMapFromURL(n,!0);return}K.Load.showUploadErrorMessage(P(`Map link is not a valid URL`),n)}if(e.get(`seed`))q.warn(`Generate map for seed`,e.get(`seed`)),await o_(t);else{if(options.app.onLoad===`lastSaved`)try{let e=await K.BrowserSaves.latest(),t=e&&await K.BrowserSaves.read(e.id);if(t){q.warn(`Loading last stored map`),await K.Load.uploadMap(t);return}}catch(e){q.error(e)}q.warn(`Generate random map`),await o_(t)}}async function o_(e){await dc.applyOnLoad();let t=await lg.generate(e);lg.applyLayersPreset(),uo(),await R.loadIcons(),R.drawAll(),t&&ma(),lo(),J.reset(0),s_(),ug(),t&&e_()}function s_(){let e=i_();if(lg.applyURLLayers(e),e.get(`from`)===`MFCG`&&document.referrer){let t=e.get(`seed`)??``;if(t.length===13)e.set(`burg`,t.slice(-4));else{c_(e);return}}let t=e.get(`scale`),n=e.get(`cell`),r=e.get(`burg`);if(!t&&!n&&!r)return;let i=+(t??0)||8;if(n){let[e,t]=pack.cells.p[+n];J.zoomTo(e,t,i,1600)}else if(r){let e=Number.isNaN(+r)?pack.burgs.find(e=>e.name===r):pack.burgs[+r];e&&J.zoomTo(e.x,e.y,i,1600)}else J.zoomTo(+(e.get(`x`)??0)||options.map.graph.width/2,+(e.get(`y`)??0)||options.map.graph.height/2,i,1600)}function c_(e){let{cells:t}=pack,n=pack.burgs;if(n.length<2)return void q.error(`Cannot select a burg for MFCG`);let r=+(e.get(`size`)??0),i=+(e.get(`coast`)??0),a=+(e.get(`port`)??0),o=+(e.get(`river`)??0),s=(e,r,i)=>r&&i?n.filter(e=>e.port&&t.r[e.cell]):!r&&e&&i?n.filter(e=>!e.port&&t.t[e.cell]===1&&t.r[e.cell]):!e&&!i?n.filter(e=>t.t[e.cell]!==1&&!t.r[e.cell]):!e&&i?n.filter(e=>t.t[e.cell]!==1&&t.r[e.cell]):e&&i?n.filter(e=>t.t[e.cell]===1&&t.r[e.cell]):[],c=s(i,a,o);c.length||(c=s(i,!a,!o)),c.length||(c=s(!i,0,!o)),c.length||(c=[n[1]]);let l=e=>Math.abs((e.population??0)-r),u=ls(c,(e,t)=>l(e)-l(t)),d=u===void 0?0:c[u].i;if(!d)return void q.error(`Cannot select a burg for MFCG`);let f=n[d];for(let[e,t]of new URL(document.referrer).searchParams)e===`name`?f.name=t:e===`size`?f.population=+t:e===`seed`?f.MFCG=t:e===`shantytown`?f.shanty=+t:f[e]=+t;let p=e.get(`name`);p&&p!==`null`&&(f.name=p);let m=B(R.get(`labels`).find()).select(`[data-label-type='burg'][data-id='${d}']`);m.empty()||m.text(f.name??``).classed(`drag`,!0).on(`mouseover`,function(){B(this).classed(`drag`,!1),m.on(`mouseover`,null)}),J.zoomTo(f.x,f.y,8,1600),G(P(`Here stands the glorious city of {{burg}}`,{burg:f.name}),`success`)}function l_(){let e=!document.querySelectorAll(`i.icon-lock`).length,t=`?seed=${U(`seedInput`).value}&width=${options.map.graph.width}&height=${options.map.graph.height}${e?`&options=default`:``}`;navigator.clipboard.writeText(location.host+location.pathname+t).then(()=>G(P(`Map URL is copied to clipboard`),`success`)).catch(e=>G(P(`Could not copy URL: {{error}}`,{error:String(e)}),`error`))}var u_=[[`[data-layer=burgIcons], [data-layer=goods] > [data-group=goodsBurgs]`,`data-id`,`burg`],[`[data-layer=emblems] > [data-group=burgEmblems]`,`data-i`,`burg`],[`[data-layer=emblems] > [data-group=provinceEmblems]`,`data-i`,`province`],[`[data-layer=emblems] > [data-group=stateEmblems]`,`data-i`,`state`],[`[data-layer=goods] > [data-group=goodsIcons]`,`data-i`,`good`],[`[data-layer=ice]`,`data-id`,`ice`],[`[data-layer=relief]`,`data-id`,`relief`],[`[data-layer=lakes], [data-layer=coastline]`,`data-f`,`feature`]];function d_(e){for(let t=e;t&&t.id!==`viewbox`&&t.id!==`map`;t=t.parentElement){let e=t.getAttribute(`data-label-type`),n=e===`added`?`addedLabel`:e,r=t.getAttribute(`data-id`);if(n&&r!==null&&hn.includes(n)){let e=st.parseKey(`${n}:${r}`);if(e)return e}for(let[e,n,r]of u_){let i=t.getAttribute(n),a=i!==null&&t.closest(e)?st.parseKey(`${r}:${i}`):void 0;if(a)return a}let i=t.parentElement?.dataset.layer===`rulers`?t.parentElement:null;if(i)return{type:`measurer`,id:Array.from(i.children).indexOf(t)};let a=st.resolveElement(t.id);if(a)return a}}pa(`notes`,`
  #notes {
    display: none;
    position: fixed;
    width: 28vw;
    right: 1vw;
    top: 1vw;
    font-size: 1.2em;
    border: 1px solid #5e4fa2;
    background: rgba(255, 250, 228, 0.7);
    box-shadow: 2px 2px 5px -3px #3a2804;
  }

  @media screen and (max-width: 600px) {
    #notes {
      width: 50vw;
    }
  }

  #notesHeader {
    font-weight: bold;
    font-size: 1.3em;
    padding: 16px 0 4px 12px;
    border-bottom: 1px solid #5e4fa2;
  }

  #notesBody {
    padding: 14px 12px;
    max-height: 80vh;
    overflow: auto;
  }

  #notesBody > iframe {
    user-select: none;
  }

  #notesBody p {
    margin: 4px;
  }
`);var f_=null;function p_(e){if(H(`notesEditor`))return;let t=d_(mc(e)),n=t&&st.key(t),r=t&&sc.get(t);if(t&&r){if(f_===n)return;f_=n??null;let e=H(`notes`);e&&(e.style.display=`block`);let i=H(`notesHeader`);i&&(i.textContent=st.getName(t));let a=H(`notesBody`);a&&(a.innerHTML=r);return}if(options.app.notesPinned||H(`markerEditor`)||e.shiftKey)return;let i=H(`notes`);i&&(i.style.display=`none`);let a=H(`notesHeader`);a&&(a.innerHTML=``);let o=H(`notesBody`);o&&(o.innerHTML=``),f_=null}function m_(e,t,n,r){let i=mc(t)??t.target,a=!!i.closest(`#viewbox`),o=i.closest(`#viewbox [data-layer]`)?.dataset.layer??``,s=el(i)||(a?h_({group:o,target:i,event:t,cellId:n})??i1(e,n,r):``);fo.readout(s||``)}function X(e,t=P(`Click to edit`)){return options.map.viewOnly?e||void 0:e?I(e,t):t}function h_({group:e,target:t,event:n,cellId:r}){let i=t.parentNode,a=t.closest(`[data-label-type='burg'][data-id], [data-layer=burgIcons] [data-id]`);if(a){let e=Number(a.dataset.id),t=pack.burgs[e];if(!t)return X();let n=_r((t.population||0)*options.map.units.population.scale*options.map.units.population.urbanization.rate),r={burg:t.name,group:t.group,population:n},i=t.port?P(`{{burg}} {{group}} port`,r):P(`{{burg}} {{group}}`,r);return X(I(i,`${P(`Population`)}: ${n}`))}let o=t.closest(`[data-layer=labels] [data-label-type]`);if(o)return X(F(function(e){let t=e.querySelectorAll(`tspan`);return(t.length?Array.from(t,e=>e.textContent??``).join(` `):e.textContent??``).replaceAll(`|`,` `).trim()}(o)));if(e===`military`)return X(F(t.closest(`[data-layer=military] > g > g`)?.dataset.name??``));if(e===`emblems`&&t.tagName===`use`)return g_(t,i,n);if(e===`rivers`){let e=d_(t);return X(F(e?st.getName(e):``))}if(e===`routes`){let e=d_(t);if(e&&st.get(e)){let t=st.getName(e);return X(t?F(t):void 0)}}else{if(e===`relief`||e===`ice`)return X();if(e===`markers`)return X(void 0,P(`Click to edit the Marker. Hold Shift to not close the assosiated note`));if(e===`rulers`)return H(`measurersEditor`)?P(`Drag the measurer or its points to edit`):P(`Measurers Editor`);if(e===`markets`)return __(t)??``;if(e===`goods`)return r1(t,r)??``;if(e===`lakes`&&pack.cells.h[r]<20){let e=pack.features[Number(t.dataset.f)],n=e?.name?[F(e.name)]:[],r=e?.subtype||`lake`;return X(I(...n,ln[r]??r))}if(e===`zones`){let e=Number(t.closest(`[data-layer=zones] > *`)?.dataset.id);return pack.zones.find(t=>t.i===e)?.name}if(e===`journeys`){let e=t.id?.match(/^segment(\d+)_(\d+)$/);if(e){let t=pack.journeys?.find(t=>t.i===+e[1]),n=t?.segments?.find(t=>t.i===+e[2]);if(t&&n){let e=F(`${t.name}: ${n.name}`);return X(n.note?I(e,`“${F(n.note)}”`):e)}}return X()}}}function g_(e,t,n){let[r,i]=t.dataset.group===`burgEmblems`?[pack.burgs,`burg`]:t.dataset.group===`provinceEmblems`?[pack.provinces,`province`]:[pack.states,`state`],a=r[Number(e.dataset.i)];n.shiftKey&&tl(i,a),B(e).raise(),B(t).raise();let o=`fullName`in a&&a.fullName||a.name,s=P(i===`burg`?`{{name}} burg emblem`:i===`province`?`{{name}} province emblem`:`{{name}} state emblem`,{name:o});return X(I(s,P(`Hold Shift to show associated area or place`)))}function __(e){let t=e.closest(`[data-id]`);if(!t)return;let n=nt.get(Number(t.dataset.id));if(n)return X(P(`{{burg}} market`,{burg:nt.getName(n)}),P(`Click to view`))}function e1(e,t=(e,t)=>`${t}`){return[...e].flatMap(([e,t])=>{let n=A.get(+e);return n&&t>0&&A.isDisplayed(n)?[{good:n,units:t,worth:t*n.value}]:[]}).sort((e,t)=>t.worth-e.worth).map(({good:e,units:n,worth:r})=>({good:e,worth:r,badge:t1(e,t(e,n))}))}function t1(e,t){return`<svg width="1.2em" height="1.2em" style="vertical-align: middle; margin: 0 0.1em 0 0.3em">${di(e)}</svg>${t}`}function n1(e,t){let n=e.dataset.cells?.split(`,`).map(Number)??[],r=Math.min(Math.max(0,n.indexOf(t)),n.length-2),i=n.length>1?mi.get(n[r],n[r+1]):void 0;if(!i)return;let a=e1(i.goods,(e,t)=>{let n=N(t,+(t<10));return e.unit?n===1?`${n} ${e.unit}`:`${n} ${e.unit}s`:`${n}`}),o=a.slice(0,5).map(({badge:e})=>e);a.length>5&&o.push(`…`);let s=o.join(` `);return i.water?P(`By water a day: {{- goods}}`,{goods:s}):P(`By land a day: {{- goods}}`,{goods:s})}function r1(e,t){if(e.closest(`[data-layer=goods] > [data-group=goodsTraffic]`))return n1(e,t);let n=e.closest(`[data-layer=goods] > [data-group=goodsIcons] [data-i]`);if(n){let e=A.get(Number(n.dataset.i));if(!e)return;let t=Number(n.dataset.cell),r=ss.ofCell(t)[e.i]||0,i=P(`Deposit production: {{- production}}`,{production:t1(e,`${r}`)}),a=nn.ofCell(t);return r||!e.development||a>=e.development?i:I(i,P(`Needs development {{required}}, here {{level}}`,{required:e.development,level:a}))}if(e.closest(`[data-layer=goods] > [data-group=goodsCells]`)){let e=e1(Object.entries(ss.ofCell(t))).map(({badge:e})=>e).join(` `);return P(`Cell rural production: {{- production}}`,{production:e})}if(e.closest(`[data-layer=goods] > [data-group=goodsBurgs]`)){let t=e.closest(`[data-id]`),n=t&&pack.burgs[Number(t.dataset.id)];if(!n||n.removed)return;B(t).raise();let r=e.closest(`[data-goods]`)?.dataset.goods?.split(`,`).map(Number),i=e1(Object.entries(es.getBurgProduction(n))),a=i.reduce((e,{worth:t})=>e+t,0)||1,o=i.filter(({good:e})=>!r||r.includes(e.i)).map(({badge:e,worth:t})=>{let n=t/a*100;return`${e} (${n<1?`<1`:N(n)}%)`}).join(` `);return X(P(`{{burg}} urban production: {{- production}}`,{burg:n.name,production:o}),P(`Click to view`))}}function i1(e,t,n){let[r,i]=e,a=pack.cells.h[t]>=20,o=R.isOn(`currents`)&&!a&&ea.getCurrent(r,i),s=[R.isOn(`winds`)&&`${P(`Wind`)}, ${ea.getPeriod()}: ${ea.getWind(r,i)}`,R.isOn(`winds`)&&styles.winds.options.shading&&ea.getWindZones(r,i,t).join(`, `),o&&`${o} (${ea.getPeriod()})`,a1(e,t,n,a)].filter(e=>!!e);return s.length?I(...s):``}function a1(e,t,n,r){let{cells:i}=pack;if(R.isOn(`precipitation`)&&r)return ea.getMonth()?`${P(`Precipitation`)}, ${ea.getPeriod()}: ${N(ea.getCell(n).prec*100/12)} mm`:P(`Annual Precipitation: {{value}}`,{value:ge(t,pack,grid)});if(R.isOn(`population`))return function(e){let[t,n]=g(e,pack);return P(`Cell population: {{total}}; Rural: {{rural}}; Urban: {{urban}}`,{total:_r(t+n),rural:_r(t),urban:_r(n)})}(t);if(R.isOn(`temperature`))return`${P(`Temperature`)}, ${ea.getPeriod()}: ${gt(ea.getCell(n).temp)}`;if(gc()&&i.development?.[t])return _c(i.development[t]);if(R.isOn(`koppen`)&&r)return`${P(`Climate`)}: ${fe.getLabel(fe.getClass(t))}`;if(R.isOn(`biomes`)&&r){let e=i.biome[t];return`${P(`Biome`)}: ${F(options.map.biomes[e].name)}`}if(R.isOn(`religions`)&&i.religion[t]){let e=i.religion[t],n=pack.religions[e],r=n.name;return n.type===`Cult`?`${P(`Cult`)}: ${F(r)}`:n.type===`Heresy`?`${P(`Heresy`)}: ${F(r)}`:n.type===`Folk`?`${P(`Folk religion`)}: ${F(r)}`:`${P(`Organized religion`)}: ${F(r)}`}if(i.state[t]&&(R.isOn(`provinces`)||R.isOn(`states`))){let e=i.state[t],n=i.province[t];return(n?`${pack.provinces[n].fullName}, `:``)+pack.states[e].fullName}if(R.isOn(`cultures`)&&i.culture[t]){let e=i.culture[t],n=pack.cultures[e],r=n?.ancestry?.trim(),a=r?`${n.name} (${r})`:n?.name||``;return`${P(`Culture`)}: ${F(a)}`}if(R.isOn(`cells`))return`${P(`Cell`)}: ${t} (${P(`Grid`)}: ${n})`;if(R.isOn(`heightmap`))return`${P(`Height`)}: ${a(e,pack,grid)}`}var o1=la(function(e){if(!pack.cells?.province)return;let t=hc(e),n=r.findCell(t[0],t[1]);n!==void 0&&(p_(e),m_(t,e,n,cn.findCell(t[0],t[1])))},100);function s1(){J.attach(),window.addEventListener(`map:framed`,oo),B(`#viewbox`).style(`cursor`,`default`).on(`.drag`,null).on(`click`,m1).on(`contextmenu`,h1).on(`touchmove mousemove`,o1),B(R.get(`legend`).getEl()).on(`pointerover`,()=>fo.readout(I(P(`Drag to change the position`),P(`Click to hide the legend box`)))).on(`pointerout`,()=>fo.readout(``)).on(`click`,c1).call(_a().on(`start`,li)),B(R.get(`scaleBar`).find()).on(`pointerover`,()=>fo.readout(P(`Units Editor`))).on(`pointerout`,()=>fo.readout(``)).on(`click`,()=>M.UnitsEditor.open()),B(R.get(`frame`).getChild(`title`)).on(`pointerover`,()=>fo.readout(P(`Frame`))).on(`pointerout`,()=>fo.readout(``)).on(`click`,()=>M.StyleEditor.open(`frame`))}function c1(e){let t=ai(e)?.dataset.legend;t&&_i.hide(t)}var l1={ice:e=>M.IceEditor.open(e),relief:e=>M.ReliefEditor.open(e),goodsCells:()=>M.GoodsEditor.open(),goodsTraffic:()=>M.GoodsEditor.open()},u1={emblems:e=>M.EmblemsEditor.open(void 0,void 0,void 0,e),routes:e=>M.RouteEditor.open(e.id),rivers:e=>M.RiverEditor.open(e.id),journeys:(e,t)=>M.JourneyEditor.open(Number(t.id.replace(`journey`,``))),markers:e=>M.MarkersEditor.open(void 0,e),rulers:()=>M.MeasurersEditor.open(),goodsIcons:()=>M.GoodsEditor.open(),goodsBurgs:(e,t)=>M.BurgEconomyOverview.open(Number(t.dataset.id)),lakes:e=>M.LakesEditor.open(e),trade:(e,t)=>M.TradeDetails.open(B(t).datum()),markets:(e,t)=>{e.classList.contains(`pin`)&&M.MarketOverview.open(Number(t.dataset.id))}},d1={burgIcons:e=>M.BurgEditor.open(Number(e.dataset.id)),markers:e=>M.MarkersEditor.open(void 0,e),rulers:()=>M.MeasurersEditor.open()};function f1(e){if(e.dataset.layer)return e.dataset.layer;let t=e.parentElement?.dataset.layer,n=e.dataset.group;return t&&R.has(t)&&R.get(t).children.some(e=>e.id===n)&&n?n:``}function p1(e){let t=e,n=t.parentElement,r=n?.parentElement,i=r?.parentElement,a=i?.parentElement;if(!n||!r||!i||!a)return!1;let o=t.closest(`[data-layer=labels] text[data-label-type]`);if(o){let e=Number(o.dataset.id),t=o.dataset.labelType,n=H(`${t}Editor`)?.dataset.entity===`${t}:${e}`;return t===`burg`&&!n?M.BurgEditor.open(e):t===`state`&&!n?M.StateEditor.open(e):M.LabelsEditor.open(t,e),!0}let s=t.closest(`[data-layer=military] > g > g`);if(s)return M.RegimentEditor.open(`#${s.id}`),!0;let c=l1[f1(n)]||u1[f1(r)]||d1[f1(i)];return c?.(t,n),!!c}function m1(e){let t=mc(e);t&&!options.map.viewOnly&&p1(t)}function h1(e){e.shiftKey||options.app.mode||options.map.viewOnly||(e.preventDefault(),M.ContextMenu.open(e))}async function g1(){if(ah(),pc(),function(e){uh=e,window.addEventListener(`error`,e=>{(!e.filename||ph(e.filename))&&fh(e.error??e.message)}),window.addEventListener(`unhandledrejection`,e=>fh(e.reason))}(no),mu(),lc(),sg.updateStored(io),D.restore(),await D.fromIndexedDB(),cy(),d2(),cc.resize(options.map.graph.width,options.map.graph.height),s1(),!(!location.hostname&&(W.message({title:P(`Loading error`),width:`28em`,message:P(`Fantasy Map Generator cannot run serverless. Follow the {{- instructions}} on how you can easily run a local web-server`,{instructions:`<a href="https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Run-FMG-locally" target="_blank">${P(`instructions`)}</a>`})}),1)))try{await a_()}finally{cu()}hh()}async function _1(e){try{let{seed:t,graph:n,width:r,height:i,points:a,jitter:o}=e||{};return D.setGraphSize(r,i),uu(t),D.randomize(),lt.syncCustom(),n&&(a!==void 0&&(options.map.graph.points=a),o!==void 0&&(options.map.graph.jitter=o),options.map.graph.sampling=n.sampling),await om.run({graph:n}),mm.sync(),D.persist(),cy(),J.settle(),!0}catch(e){return q.error(e),fo.clear(),W.message({message:`${P(`An error has occurred on map generation. Please retry.`)}<br>${P(`If error is critical, clear the stored data and try again.`)}
      <p id="errorBox">${sa(e)}</p>`,title:P(`Generation error`),width:`32em`,buttons:[{label:P(`Cleanup data`),onClick:()=>(eo(),!1)},{label:P(`Regenerate`),onClick:()=>{e0(`generation error`)}},{label:P(`Ignore`)}]}),!1}}var e0=la(async e=>{let t=typeof e==`string`?e:`user request`;q.warn(`Generate new random map: ${t}`);let n=p(options.generation.graph.density)>1e4;n&&(U(`loading`).hidden=!1,su(`loading`,1,200),su(`optionsContainer`,0,100),su(`statusLine`,0,200)),W.closeAll(`#worldEditor, #options3d`,{minimized:!0}),options.app.mode=null,await ft.loadAll(),J.reset(1e3),gm();let r=await _1(typeof e==`string`?void 0:e);uo(),await R.loadIcons(),R.drawAll(),r&&ma(),ra()&&M.View3d.redraw(),H(`worldEditor`)?.offsetParent&&M.WorldEditor.open(),lo(),n&&cu(),fo.clear(),r&&e_()},250);function t0(e){if(options.app.mode){G(P(`New map cannot be generated when edit mode is active, please exit the mode and retry`),`error`);return}let t=ha.at(-1);(t?(Date.now()-t.registeredAt)/6e4:0)<1?e0(e):W.confirm({title:P(`Generate New Map`),message:`${P(`Are you sure you want to generate a new map?`)}<br>${P(`All unsaved changes made to the current map will be lost`)}`,confirm:P(`Generate`),onConfirm:()=>{W.closeAll(),e0(e)}})}var n0=`advancedOptions`,r0={default:{label:P(`Default`),sampling:`square`,jitter:ut},organicHexes:{label:P(`Organic hexes`),sampling:`hexPointy`,jitter:.5},pointyHexBoard:{label:P(`Hex board (pointy)`),sampling:`hexPointy`,jitter:0},flatHexBoard:{label:P(`Hex board (flat)`),sampling:`hexFlat`,jitter:0},squareBoard:{label:P(`Square board`),sampling:`square`,jitter:0},isometricBoard:{label:P(`Isometric board`),sampling:`diamond`,jitter:0}};function i0({sampling:e,jitter:t}){return Object.entries(r0).find(([,n])=>n.sampling===e&&n.jitter===t)?.[0]??`custom`}var a0=({label:e,tip:t,control:n,icon:r=``})=>`
  <tr data-tip="${t}">
    <td>${r}</td>
    <td>${e}</td>
    <td>${n}</td>
  </tr>`,o0=(...e)=>`<div class="inline">${e.join(``)}</div>`,s0=e=>`<i data-locked="0" id="lock_${e}" class="icon-lock-open"></i>`,c0=(e,t)=>`<slider-input id="${e}" data-option="${e}" ${t}></slider-input>`,l0=(e,t,n=!1)=>`<option value="${e}" ${n?`disabled`:``}>${t}</option>`,u0=()=>Object.entries(r0).map(([e,{label:t}])=>l0(e,t)).join(``)+l0(`custom`,P(`Custom`),!0),d0=()=>[a0({label:P(`Map size`),tip:P(`Coordinate extent of the next map, fixed for its life. The Viewport size in Options is only how much of it you see. For full-globe maps use aspect ratio 2:1`),icon:`<i data-tip="${P(`Reset to default`)}" id="restoreDefaultMapSize" class="icon-ccw"></i>`,control:o0(`<input id="mapWidthInput" data-option="mapWidth" type="number" min="240" />`,`<span>x</span>`,`<input id="mapHeightInput" data-option="mapHeight" type="number" min="135" />`)}),a0({label:P(`Lattice`),tip:P(`Ready-made sampling and jitter pairs. Regular boards need jitter 0`),control:`<select id="graphPreset" data-option="graphPreset">${u0()}</select>`}),a0({label:P(`Sampling`),tip:P(`The lattice the map cells are built on. Square with high jitter is the classic natural look`),control:`<select id="sampling" data-option="sampling">${or.map(e=>l0(e,tr[e])).join(``)}</select>`}),a0({label:P(`Jitter`),tip:P(`How far cell centers move off the lattice. 0 keeps perfectly regular cells, higher values look more natural`),control:c0(`jitter`,`min="0" max="${_n}" step="0.05"`)}),a0({label:P(`Provinces ratio`),tip:P(`Set what share of eligible burgs in each state will become province centers. Higher values create more provinces`),icon:s0(`provincesRatio`),control:c0(`provincesRatio`,`min="0" max="100"`)}),a0({label:P(`Size variety`),tip:P(`Define how much states and cultures can vary in size. Defines expansionism value`),icon:s0(`sizeVariety`),control:c0(`sizeVariety`,`min="0" max="10" step=".1"`)}),a0({label:P(`Growth rate`),tip:P(`Set the growth rate of states and cultures. Determines how much land stays neutral`),icon:s0(`growthRate`),control:c0(`growthRate`,`min=".1" max="2" step=".1"`)})].join(``),f0=()=>[a0({label:P(`Autosave interval`),tip:P(`Set autosave interval in minutes. Set 0 to disable autosave. Map is saved to browser memory`),control:c0(`autosaveInterval`,`min="0" max="60" step="1"`)}),a0({label:P(`On load`),tip:P(`Set what Generator should do on load`),control:`
        <select id="onloadBehavior" data-option="onloadBehavior">
          ${l0(`random`,P(`Generate random map`))}
          ${l0(`lastSaved`,P(`Open last saved map`))}
        </select>`}),a0({label:P(`Speaker voice`),tip:P(`Select speech synthesis voice to pronounce generated names`),control:o0(`<select id="speakerVoice" data-option="speakerVoice"></select>`,`<span id="speakerTest" data-tip="${P(`Click to test the voice`)}" style="cursor: pointer">🔊</span>`)}),a0({label:P(`Emblem shape`),tip:P(`Select emblem shape. Can be changed individually in the Emblem Editor`),control:o0(`<select id="emblemShape" data-option="emblemShape">${h0.map(([e,t])=>`<optgroup label="${e}">${t.map(([e,t])=>l0(e,t)).join(``)}</optgroup>`).join(``)}</select>`,`<svg viewBox="0 0 200 210" style="width: 1.5em; height: 1.5em; margin: -0.4em 0.1em; fill: #fff; stroke: #000; stroke-width: 5px"><path id="emblemShapeImage" /></svg>`)})].join(``),p0={economy:{label:P(`Economy`),tip:P(`The Economy Overview shows every step of the burg's run: what it weighed before making each good, every market it could have bought from with the price at its door, and the goods that could cover each need. Recorded from the next production run, about three times slower`)},battle:{label:P(`Battles`),tip:P(`The battle plan shows what the simulation sees: the grid the troops move on and what each node is to them, the walls and gates, where every battalion is going and what it is at, and the state of the battle`)},temperature:{label:P(`Temperature`),tip:P(`Log sea temperatures by latitude to the console when the climate is generated`)},cloud:{label:P(`Cloud storage`),tip:P(`Log cloud storage responses to the console`)}},m0=()=>fs.map(e=>a0({label:p0[e].label,tip:p0[e].tip,control:au(`debug_${e}`,``,`data-debug="${e}"`)})).join(``),h0=[[P(`Diversiform`),[[`culture`,P(`Culture-specific`)],[`random`,P(`Culture-random`)],[`state`,P(`State-specific`)]]],[P(`Basic`),[[`heater`,P(`Heater`)],[`spanish`,P(`Spanish`)],[`french`,P(`French`)]]],[P(`Regional`),[[`horsehead`,P(`Horsehead`)],[`horsehead2`,P(`Horsehead Edgy`)],[`polish`,P(`Polish`)],[`hessen`,P(`Hessen`)],[`swiss`,P(`Swiss`)]]],[P(`Historical`),[[`boeotian`,P(`Boeotian`)],[`roman`,P(`Roman`)],[`kite`,P(`Kite`)],[`oldFrench`,P(`Old French`)],[`renaissance`,P(`Renaissance`)],[`baroque`,P(`Baroque`)]]],[P(`Specific`),[[`targe`,P(`Targe`)],[`targe2`,`${P(`Targe`)} 2`],[`pavise`,P(`Pavise`)],[`wedged`,P(`Wedged`)],[`embowed`,P(`Embowed`)]]],[P(`Banner`),[[`flag`,P(`Flag`)],[`pennon`,P(`Pennon`)],[`guidon`,P(`Guidon`)],[`banner`,P(`Banner`)],[`dovetail`,P(`Dovetail`)],[`gonfalon`,P(`Gonfalon`)],[`pennant`,P(`Pennant`)]]],[P(`Simple`),[[`round`,P(`Round`)],[`oval`,P(`Oval`)],[`vesicaPiscis`,P(`Vesica Piscis`)],[`square`,P(`Square`)],[`diamond`,P(`Diamond`)],[`hexagon`,P(`Hexagon`)]]],[P(`Fantasy`),[1,2,3,4,5].map(e=>[`fantasy${e}`,`${P(`Fantasy`)} ${e}`])],[P(`Middle Earth`),[[`noldor`,P(`Noldor`)],[`gondor`,P(`Gondor`)],[`easterling`,P(`Easterling`)],[`erebor`,P(`Erebor`)],[`ironHills`,P(`Iron Hills`)],[`urukHai`,P(`UrukHai`)],[`moriaOrc`,P(`Moria Orc`)]]]],g0={open:function(){W.closeAll(`#${n0}, .stable`),W.open(n0,{title:P(`Advanced Options`),width:`auto`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},buttons:[{label:P(`New Map`),onClick:()=>t0()}],persistent:!0})}},_0={quality:{shapeRendering:`geometricPrecision`,stateHalos:!0,viewportRedraw:`continuous`},balance:{shapeRendering:`optimizeSpeed`,stateHalos:!1,viewportRedraw:`continuous`},speed:{shapeRendering:`optimizeSpeed`,stateHalos:!1,viewportRedraw:`settled`}},ev=new class{listeners=new Set;get preset(){let e=options.app.performance,t=Object.keys(e);return Object.entries(_0).find(([,n])=>t.every(t=>n[t]===e[t]))?.[0]??`custom`}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setPreset(e){Object.hasOwn(_0,e)&&this.change(t=>t.app.performance={..._0[e]})}set(e,t){this.change(n=>n.app.performance[e]=t)}apply(){let{shapeRendering:e,stateHalos:t}=options.app.performance,n=H(`viewbox`);n&&n.style.shapeRendering!==e&&(n.style.shapeRendering=e,gi.redraw());let r=R.get(`states`).find(document,`statesHalo`);r&&(r.style.display=t?``:`none`,t&&pack.cells&&!r.childElementCount&&R.draw(`states`))}change(e){D.set(e),this.apply();for(let e of this.listeners)e()}},tv=`performanceSettings`,nv=_0.balance,rv=[{key:`shapeRendering`,label:P(`Shape rendering`),tip:P(`SVG shape-rendering hint for the map. Crisp edges drops anti-aliasing. Chromium-based browsers rasterize on the GPU and ignore the hint for speed purposes, so it makes no difference there`),choices:[{value:`geometricPrecision`,label:P(`Geometric precision`)},{value:`auto`,label:P(`Auto`)},{value:`optimizeSpeed`,label:P(`Optimize speed`)},{value:`crispEdges`,label:P(`Crisp edges`)}]},{key:`stateHalos`,label:P(`State halos`),tip:P(`Blurred glow along state borders. It is an SVG blur filter, which is costly on big maps`),choices:[{value:`true`,label:P(`Shown`)},{value:`false`,label:P(`Hidden`)}]},{key:`viewportRedraw`,label:P(`Redraw on zoom`),tip:P(`When labels, icons and relief are redrawn and text re-sized during a zoom or pan. 'After zoom' does it once per gesture: faster on big maps, but new content appears all at once`),choices:[{value:`continuous`,label:P(`While zooming`)},{value:`settled`,label:P(`After zoom`)}]}],iv={quality:P(`Quality`),balance:P(`Balance`,{context:`preset`}),speed:P(`Speed`),custom:P(`Custom`)};function av(){W.destroy(tv),U(`dialogs`).insertAdjacentHTML(`beforeend`,lv());for(let{key:e}of rv){let t=U(`${tv}_${e}`);t.addEventListener(`change`,()=>ov(e,t.value)),U(`${tv}_${e}Reset`).addEventListener(`click`,()=>ov(e,String(nv[e])))}}function ov(e,t){e===`stateHalos`?ev.set(e,t===`true`):ev.set(e,t)}function sv(){let e=options.app.performance;for(let{key:t}of rv)U(`${tv}_${t}`).value=String(e[t]);U(`${tv}Preset`).textContent=cv()}var cv=()=>iv[ev.preset];function lv(){let e=options.app.performance,t=rv.map(({key:t,label:n,tip:r,choices:i})=>{let a=String(e[t]);return`
      <tr data-tip="${r}">
        <td>${n}</td>
        <td><select id="${tv}_${t}" style="width: 100%">${i.map(e=>`<option value="${e.value}" ${e.value===a?`selected`:``}>${e.label}</option>`).join(``)}</select></td>
        <td>
          <button id="${tv}_${t}Reset" data-tip="${P(`Reset to the Balance preset value`)}"
            style="font-size: .85em; padding: 1px 5px; margin-left: .3em">↺</button>
        </td>
      </tr>`}).join(``);return`
    <div id="${tv}" class="dialog" style="display: none">
      <p data-tip="${P(`The preset on the Options tab these settings amount to`)}" style="margin: 0 0 .5em">
        ${P(`Preset`)}: <b id="${tv}Preset">${cv()}</b>
      </p>
      <table style="border-collapse: collapse; width: 100%">
        <tbody>${t}</tbody>
      </table>
    </div>`}var uv={open:function(){W.closeAll(`#${tv}, .stable`),av();let e=ev.onChange(sv);W.open(tv,{title:P(`Performance Settings`),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:()=>{e(),W.destroy(tv)}})}},dv={"africa-centric":{id:0,name:P(`Africa Centric`)},arabia:{id:1,name:P(`Arabia`)},atlantics:{id:2,name:P(`Atlantics`)},britain:{id:3,name:P(`Britain`)},caribbean:{id:4,name:P(`Caribbean`)},"east-asia":{id:5,name:P(`East Asia`)},eurasia:{id:6,name:P(`Eurasia`)},europe:{id:7,name:P(`Europe`)},"europe-accented":{id:8,name:P(`Europe Accented`)},"europe-and-central-asia":{id:9,name:P(`Europe and Central Asia`)},"europe-central":{id:10,name:P(`Europe Central`)},"europe-north":{id:11,name:P(`Europe North`)},greenland:{id:12,name:P(`Greenland`)},hellenica:{id:13,name:P(`Hellenica`)},iceland:{id:14,name:P(`Iceland`)},"indian-ocean":{id:15,name:P(`Indian Ocean`)},"mediterranean-sea":{id:16,name:P(`Mediterranean Sea`)},"middle-east":{id:17,name:P(`Middle East`)},"north-america":{id:18,name:P(`North America`)},"us-centric":{id:19,name:P(`US-centric`)},"us-mainland":{id:20,name:P(`US Mainland`)},world:{id:21,name:P(`World`,{context:`heightmap`})},"world-from-pacific":{id:22,name:P(`World from Pacific`)}},fv=P(`Click to lock the option and always use the current value on new map generation`),pv=P(`Click to unlock the option and allow it to be randomized on new map generation`),mv=e=>e.dataset.ids?e.dataset.ids.split(`,`):[e.id.slice(5)];function hv(e,t){for(let n of e.querySelectorAll(`[data-locked]`)){let e=mv(n);n.addEventListener(`click`,()=>{let r=n.className!==`icon-lock`;for(let n of e)r?O.set(n,t(n)):O.clear(n)})}gv()}function gv(){let e=O.all();for(let t of document.querySelectorAll(`[data-locked]`)){let n=mv(t).some(t=>Object.hasOwn(e,t));t.dataset.locked=n?`1`:`0`,t.className=n?`icon-lock`:`icon-lock-open`,t.dataset.tip=n?pv:fv}}O.subscribe(gv);var _v={mapWidth:{read:e=>e.generation.graph.width,update:hy,pin:`mapWidth`,event:`change`},mapHeight:{read:e=>e.generation.graph.height,update:hy,pin:`mapHeight`,event:`change`},seed:{read:e=>e.map.seed,update:du,event:`change`},graphPreset:{read:e=>i0(e.generation.graph),update:function(e){let t=r0[e];t&&(D.set(e=>Object.assign(e.generation.graph,{sampling:t.sampling,jitter:t.jitter})),sy(`sampling`),sy(`jitter`))}},sampling:Z({read:e=>e.generation.graph.sampling,write:(e,t)=>e.generation.graph.sampling=t,parse:e=>e,effect:()=>sy(`graphPreset`)}),jitter:Z({read:e=>e.generation.graph.jitter,write:(e,t)=>e.generation.graph.jitter=t,parse:Number,effect:()=>sy(`graphPreset`)}),points:Z({read:e=>e.generation.graph.density,write:(e,t)=>e.generation.graph.density=t,parse:Number,pin:`points`,effect:dy}),template:Z({read:e=>e.generation.template,write:(e,t)=>e.generation.template=t,parse:String,pin:`template`}),resolveDepressionsSteps:Z({read:e=>e.generation.resolveDepressionsSteps,write:(e,t)=>e.generation.resolveDepressionsSteps=t,parse:Number,pin:`resolveDepressionsSteps`}),lakeElevationLimit:Z({read:e=>e.generation.lakeElevationLimit,write:(e,t)=>e.generation.lakeElevationLimit=t,parse:Number,pin:`lakeElevationLimit`,effect:()=>options.app.mode===`heightmap`&&M.HeightmapEditor.redrawDrainage()}),cultures:Z({read:e=>e.generation.cultures.limit,write:(e,t)=>e.generation.cultures.limit=t,parse:Number,pin:`cultures`,effect:fy}),culturesSet:Z({read:e=>e.generation.cultures.set,write:(e,t)=>{e.generation.cultures.set=t,D.capCultures()},parse:String,pin:`culturesSet`,effect:fy}),namesMode:Z({read:e=>e.map.names.mode,write:(e,t)=>e.map.names.mode=t,parse:e=>e}),statesNumber:Z({read:e=>e.generation.states.limit,write:(e,t)=>e.generation.states.limit=t,parse:Number,pin:`statesNumber`}),provincesRatio:Z({read:e=>e.generation.provinces.ratio,write:(e,t)=>e.generation.provinces.ratio=t,parse:Number,pin:`provincesRatio`}),religionsNumber:Z({read:e=>e.generation.religions.limit,write:(e,t)=>e.generation.religions.limit=t,parse:Number,pin:`religionsNumber`}),manors:Z({read:e=>e.generation.burgs.limit,write:(e,t)=>e.generation.burgs.limit=t,parse:Number,pin:`manors`,effect:uy}),sizeVariety:Z({read:e=>e.generation.states.sizeVariety,write:(e,t)=>e.generation.states.sizeVariety=e.generation.cultures.sizeVariety=t,parse:Number,pin:`sizeVariety`}),growthRate:Z({read:e=>e.generation.states.growthRate,write:(e,t)=>e.generation.states.growthRate=e.generation.cultures.growthRate=t,parse:Number,pin:`growthRate`}),uiSize:Z({read:e=>e.app.ui.size,write:(e,t)=>e.app.ui.size=t,parse:Number,effect:_y,event:`change`}),tooltipSize:Z({read:e=>e.app.ui.tooltipSize,write:(e,t)=>e.app.ui.tooltipSize=t,parse:Number,effect:t2}),azgaarAssistant:Z({read:e=>e.app.ui.assistant,write:(e,t)=>e.app.ui.assistant=t,parse:e=>e===`hide`?`hide`:`show`,effect:e=>ug(e===`show`)}),speakerVoice:Z({read:e=>e.app.ui.speakerVoice||null,write:(e,t)=>e.app.ui.speakerVoice=t,parse:String}),emblemShape:Z({read:e=>e.app.emblems.shape,write:(e,t)=>e.app.emblems.shape=t,parse:String,effect:function(e){an.setShape(e);let t=U(`emblemShapeImage`),{shieldPaths:n}=ta,r=n[e];r?t.setAttribute(`d`,r):t.removeAttribute(`d`);let i=[`culture`,`state`,`random`].includes(e)?null:e;if(e===`random`)for(let e of pack.cultures)e.removed||(e.shield=ct.getRandomShield());for(let e of pack.states){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||an.getShield(e.culture??0);t!==e.coa.shield&&(e.coa.shield=t,ta.trigger(`stateCOA${e.i}`,e.coa))}for(let e of pack.provinces){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||an.getShield(pack.cells.culture[e.center]??0,e.state);t!==e.coa.shield&&(e.coa.shield=t,ta.trigger(`provinceCOA${e.i}`,e.coa))}for(let e of pack.burgs){if(!e.i||e.removed||!e.coa||`icon`in e.coa)continue;let t=i||an.getShield(e.culture??0,e.state);t!==e.coa.shield&&(e.coa.shield=t,ta.trigger(`burgCOA${e.i}`,e.coa))}}}),performancePreset:{read:()=>ev.preset,update:e=>ev.setPreset(e)},onloadBehavior:Z({read:e=>e.app.onLoad,write:(e,t)=>e.app.onLoad=t,parse:e=>e===`lastSaved`?`lastSaved`:`random`}),autosaveInterval:Z({read:e=>e.app.autosave.interval,write:(e,t)=>e.app.autosave.interval=t,parse:Number}),viewportWidth:{read:()=>cc.width,update:a2,event:`change`},viewportHeight:{read:()=>cc.height,update:a2,event:`change`},zoomExtentMin:{read:e=>e.app.zoomExtent.min,update:i2,event:`change`},zoomExtentMax:{read:e=>e.app.zoomExtent.max,update:i2,event:`change`},themeHue:{read:e=>V(e.app.ui.themeColor).h,update:function(e){let{s:t,l:n}=V(options.app.ui.themeColor);n2(V(+e,t,n).hex(),options.app.ui.transparency)}},themeColor:{read:e=>e.app.ui.themeColor,update:e=>n2(e,options.app.ui.transparency)},transparency:{read:e=>e.app.ui.transparency,update:e=>n2(options.app.ui.themeColor,+e)}};function Z(e){let{read:t,write:n,parse:r,pin:i,effect:a,event:o}=e;return{read:t,pin:i,event:o,update(e){let t=r(e);D.set(e=>n(e,t)),i&&O.set(i,t),a?.(t)}}}var ey=new Intl.Collator,ty=Object.entries(pr).sort(([e,t],[n,r])=>e===`en`?-1:n===`en`?1:ey.compare(t,r)),ny=`
  <p data-tip="${P(`Settings for the next map. Generate a new map to apply them`)}">
    ${P(`Map settings (apply to new maps)`)}:
  </p>
  <table>
    <tr
      data-tip="${P(`Map seed number. Press 'Enter' to apply. A seed reproduces the same map only if the map size and the settings are the same`)}"
    >
      <td>
        <i
          data-tip="${P(`Show seed history to apply a previous seed`)}"
          id="optionsMapHistory"
          class="icon-hourglass-1"
        ></i>
      </td>
      <td>${P(`Map seed`)}</td>
      <td>
        <input id="seedInput" data-option="seed" class="long" type="number" min="1" max="999999999" step="1" />
      </td>
      <td>
        <i
          data-tip="${P(`Copy map seed as URL. It will produce the same map only if options are default or the same`)}"
          id="optionsCopySeed"
          class="icon-docs"
        ></i>
      </td>
    </tr>
    <tr
      data-tip="${P(`Set number of points to be used for graph generation. Highly affects performance. 10K is the only recommended value`)}"
    >
      <td>
        <i data-locked="0" id="lock_points" class="icon-lock-open"></i>
      </td>
      <td>${P(`Points number`)}</td>
      <td>
        <input
          id="pointsInput"
          data-option="points"
          type="range"
          min="1"
          max="13"
          value="4"
          data-cells="10000"
        />
      </td>
      <td>
        <output id="pointsOutputFormatted" data-option-output="points" style="color: #053305">10K</output>
      </td>
    </tr>
    <tr data-tip="${P(`Select template or precreated heightmap to be used on generation`)}">
      <td>
        <i data-locked="0" id="lock_template" class="icon-lock-open"></i>
      </td>
      <td>${P(`Heightmap`)}</td>
      <td id="templateInputContainer" class="pointer">
        <select id="templateInput" data-option="template" style="pointer-events: none"></select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${P(`Define how many Cultures should be generated`)}">
      <td>
        <i data-locked="0" id="lock_cultures" class="icon-lock-open"></i>
      </td>
      <td>${P(`Cultures number`)}</td>
      <td>
        <input id="culturesInput" data-option="cultures" type="range" min="1" />
      </td>
      <td>
        <input id="culturesOutput" data-option="cultures" type="number" min="1" />
      </td>
    </tr>
    <tr data-tip="${P(`Select a set of cultures to be used for names and cultures generation`)}">
      <td>
        <i data-locked="0" id="lock_culturesSet" class="icon-lock-open"></i>
      </td>
      <td>${P(`Cultures set`)}</td>
      <td>
        <select id="culturesSet" data-option="culturesSet">
          <option value="world" data-max="32" selected>${P(`All-world`)}</option>
          <option value="european" data-max="21">${P(`European`)}</option>
          <option value="oriental" data-max="17">${P(`Oriental`)}</option>
          <option value="english" data-max="10">${P(`English`)}</option>
          <option value="antique" data-max="10">${P(`Antique`)}</option>
          <option value="highFantasy" data-max="20">${P(`High Fantasy`)}</option>
          <option value="darkFantasy" data-max="18">${P(`Dark Fantasy`)}</option>
          <option value="random" data-max="100">${P(`Random`)}</option>
        </select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${P(`How places are named: with meanings, or plain names generated or picked from the name base lists`)}">
      <td></td>
      <td>${P(`Names`)}</td>
      <td>
        <select id="namesMode" data-option="namesMode">
          <option value="semantic">${P(`Semantic`)}</option>
          <option value="chain">${P(`Generated`)}</option>
          <option value="pick">${P(`Picked`)}</option>
        </select>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${P(`Define how many states and capitals should be generated`)}">
      <td>
        <i data-locked="0" id="lock_statesNumber" class="icon-lock-open"></i>
      </td>
      <td>${P(`States number`)}</td>
      <td colspan="2">
        <slider-input id="statesNumber" data-option="statesNumber" min="0" max="100"></slider-input>
      </td>
    </tr>
    <tr data-tip="${P(`Define a number of non-capital settlements to be placed (if enough suitable land exists)`)}">
      <td>
        <i data-locked="0" id="lock_manors" class="icon-lock-open"></i>
      </td>
      <td>${P(`Number of burgs`)}</td>
      <td>
        <input id="manorsInput" data-option="manors" type="range" min="0" max="1000" step="1" value="1000" />
      </td>
      <td>
        <output id="manorsOutput" data-option-output="manors" value="auto"></output>
      </td>
    </tr>
    <tr
      data-tip="${P(`Define how many organized religions and cults should be generated. Cultures will have their own folk religions in any case`)}"
    >
      <td>
        <i data-locked="0" id="lock_religionsNumber" class="icon-lock-open"></i>
      </td>
      <td>${P(`Religions number`)}</td>
      <td colspan="2">
        <slider-input
          id="religionsNumber"
          data-option="religionsNumber"
          min="0"
          max="50"
          step="1"
        ></slider-input>
      </td>
    </tr>
  </table>
  <p data-tip="${P(`Interface preferences saved in this browser. Changes apply immediately`)}">
    ${P(`Interface settings`)}:
  </p>
  <table>
    <tr data-tip="${P(`Select the interface language. It applies after a reload`)}">
      <td></td>
      <td>${P(`Language`)}</td>
      <td>
        <select id="interfaceLanguage">
          ${ty.map(([e,t])=>`<option value="${e}" ${e===ti.language?`selected`:``}>${t}</option>`).join(``)}
        </select>
      </td>
      <td></td>
    </tr>
    <tr
      data-tip="${P(`Set user interface size. Please note browser zoom also affects interface size (Ctrl + or Ctrl - to change)`)}"
    >
      <td></td>
      <td>${P(`Interface size`)}</td>
      <td colspan="2">
        <slider-input id="uiSize" data-option="uiSize" min=".6" max="3" step=".1"></slider-input>
      </td>
    </tr>
    <tr data-tip="${P(`Set tooltip size`)}">
      <td></td>
      <td>${P(`Tooltip size`)}</td>
      <td colspan="2">
        <slider-input id="tooltipSize" data-option="tooltipSize" min="1" max="32" value="14"></slider-input>
      </td>
    </tr>
    <tr data-tip="${P(`Set theme hue for dialogs and tool windows`)}">
      <td>
        <i data-tip="${P(`Reset to default`)}" id="themeColorRestore" class="icon-ccw"></i>
      </td>
      <td>${P(`Theme color`)}</td>
      <td>
        <input id="themeHueInput" data-option="themeHue" type="range" min="0" max="359" />
      </td>
      <td>
        <input id="themeColorInput" data-option="themeColor" type="color" />
      </td>
    </tr>
    <tr data-tip="${P(`Set dialog and tool windows transparency`)}">
      <td></td>
      <td>${P(`Transparency`)}</td>
      <td colspan="2">
        <slider-input id="transparencyInput" data-option="transparency" min="0" max="100"></slider-input>
      </td>
    </tr>
    <tr data-tip="${P(`Rendering preset: visual quality traded for speed. Pick 'Speed' if the map feels slow`)}">
      <td></td>
      <td>${P(`Performance`)}</td>
      <td>
        <select id="performancePreset" data-option="performancePreset">
          <option value="quality">${P(`Quality`)}</option>
          <option value="balance" selected>${P(`Balance`,{context:`preset`})}</option>
          <option value="speed">${P(`Speed`)}</option>
          <option value="custom" disabled hidden>${P(`Custom`)}</option>
        </select>
      </td>
      <td>
        <i data-tip="${P(`Open the performance settings`)}" id="openPerformanceSettings" class="icon-cog"></i>
      </td>
    </tr>
    <tr data-tip="${P(`Toggle Azgaar Assistant (help bubble on the bottom right corner)`)}">
      <td></td>
      <td>${P(`Azgaar Assistant`)}</td>
      <td>
        <select id="azgaarAssistant" data-option="azgaarAssistant">
          <option value="show" selected>${P(`Show`)}</option>
          <option value="hide">${P(`Hide`)}</option>
        </select>
      </td>
    </tr>
    <tr
      data-tip="${P(`Size of the map window on screen. Independent of the map size: it is how much of the map you see at once. Set by hand it is remembered, until you fit it back to the window`)}"
    >
      <td>
        <i data-tip="${P(`Fit the viewport to the browser window`)}" id="viewportFit" class="icon-ccw"></i>
      </td>
      <td>${P(`Viewport size`)}</td>
      <td>
        <input id="viewportWidth" data-option="viewportWidth" class="paired" type="number" min="100" />
        <span>x</span>
        <input id="viewportHeight" data-option="viewportHeight" class="paired" type="number" min="100" />
        <span>px</span>
      </td>
      <td></td>
    </tr>
    <tr data-tip="${P(`Set minimum and maximum possible zoom level`)}">
      <td>
        <i data-tip="${P(`Reset to default`)}" id="zoomExtentDefault" class="icon-ccw"></i>
      </td>
      <td>${P(`Zoom extent`)}</td>
      <td>
        <span data-tip="${P(`Minimum possible zoom level (should be > 0)`)}">${P(`min`)}</span>
        <input
          data-tip="${P(`Minimum possible zoom level (should be > 0)`)}"
          id="zoomExtentMin" data-option="zoomExtentMin"
          class="paired"
          type="number"
          min=".2"
          step=".1"
          max="20"
          value="1"
        />
        <span data-tip="${P(`Maximum possible zoom level (should be > 1)`)}">${P(`max`)}</span>
        <input
          data-tip="${P(`Maximum possible zoom level (should be > 1)`)}"
          id="zoomExtentMax" data-option="zoomExtentMax"
          class="paired"
          type="number"
          min="1"
          max="50"
          value="20"
        />
      </td>
      <td>
        <i
          data-tip="${P(`Allow dragging the map beyond the canvas borders`)}"
          id="translateExtent"
          data-on="0"
          class="icon-hand-paper-o"
        ></i>
      </td>
    </tr>
  </table>
  <p data-tip="${P(`Open the map configurators or reset all options`)}">${P(`Configure`)}:</p>
  <div class="optionsActions">
    <button
      id="configureWorld"
      data-tip="${P(`World Editor`)}"
    >
      ${P(`World`)}
    </button>
    <button
      id="setupLore"
      data-tip="${P(`Click to name the map, date its calendar and describe the world`)}"
    >
      ${P(`Lore`)}
    </button>
    <button
      id="openAdvancedOptions"
      data-tip="${P(`Open advanced options: settings for experienced users`)}"
    >
      ${P(`Advanced`)}
    </button>
    <button
      id="optionsReset"
      data-tip="${P(`Click to restore default options and reload the page`)}"
    >
      ${P(`Reset`)}
    </button>
  </div>
`,ry=new WeakMap;U(`optionsContent`).innerHTML=ny,U(`dialogs`).insertAdjacentHTML(`beforeend`,function(){let e=n0;return`
    <div id="${e}" class="dialog" style="display: none">
      <style>
        #${e} table { border-collapse: collapse; }
        #${e} th { text-align: left; font-style: italic; padding-top: 0.5em; }
        #${e} td:last-child { width: 13em; }
        #${e} td:last-child > *, #${e} .inline > :is(select, input) { width: 100%; }
        #${e} .inline { display: flex; align-items: center; gap: 0.3em; }
        #${e} slider-input input[type="range"] { flex: 1; }
        #${e} slider-input input[type="number"] { width: 3.5em; }
        #${e} i { cursor: pointer; }
      </style>
      <table>
        <tr><th colspan="3">${P(`Map settings (apply to new maps)`)}</th></tr>
        ${d0()}
        <tr><th colspan="3">${P(`Interface settings`)}</th></tr>
        ${f0()}
        <tr data-tip="${P(`Diagnostics for checking how the generator works. They may change the view and record more, but never what is saved in the map file`)}"><th colspan="3">${P(`Debugging`)}</th></tr>
        ${m0()}
      </table>
    </div>`}()),function(){for(let e of[U(`options`),U(n0)])e.addEventListener(`input`,my),e.addEventListener(`change`,my);U(`interfaceLanguage`).addEventListener(`change`,e=>l2(e.target));let e=e=>{let t=e.target;t.id===`restoreDefaultMapSize`?(D.set(e=>{e.generation.graph.width=window.innerWidth,e.generation.graph.height=window.innerHeight}),O.clear(`mapWidth`),O.clear(`mapHeight`),cy()):t.id===`configureWorld`?M.WorldEditor.open():t.id===`setupLore`?M.LoreEditor.open():t.id===`optionsMapHistory`?fu():t.id===`optionsCopySeed`?l_():t.id===`templateInputContainer`?M.HeightmapSelection.open():t.id===`viewportFit`?(D.set(e=>e.app.viewport=null),lo()):t.id===`zoomExtentDefault`?o2():t.id===`translateExtent`?c2(t):t.id===`openPerformanceSettings`?uv.open():t.id===`speakerTest`?function(){let e=new SpeechSynthesisUtterance(P(`The quick brown fox jumps over the lazy dog`)),t=speechSynthesis.getVoices();t.length&&(e.voice=t[Number(options.app.ui.speakerVoice)]??e.voice),speechSynthesis.speak(e)}():t.id===`themeColorRestore`?n2(dn,options.app.ui.transparency):t.id===`openAdvancedOptions`?g0.open():t.id===`optionsReset`&&to()};U(`optionsContent`).addEventListener(`click`,e),U(n0).addEventListener(`click`,e),U(n0).addEventListener(`change`,iy)}(),function(){let e=0,t=Q(`speakerVoice`),n=setInterval(()=>{let r=speechSynthesis.getVoices();if(r.length){clearInterval(n);for(let[e,n]of r.entries())t.options.add(new Option(n.name,String(e)));t.value=options.app.ui.speakerVoice||String(r.findIndex(e=>e.lang===`en-US`))}else{if(++e<10)return;clearInterval(n),t.options.length||t.options.add(new Option(P(`No voices available`),``))}},1e3)}(),ev.onChange(()=>sy(`performancePreset`));function iy(e){if(!e.target.dataset.debug)return;let t=fs.filter(e=>H(`debug_${e}`)?.checked);D.set(e=>e.app.debug=t),D.persist(),q.setDebug(t)}function ay(){for(let e of fs){let t=H(`debug_${e}`);t&&(t.checked=options.app.debug.includes(e))}}function oy(e){return document.querySelectorAll(`:is(#options, #${n0}) [data-option="${e}"]`)}function Q(e){let t=oy(e)[0];if(!t)throw Error(`Missing option control: ${e}`);return t}function sy(e,t){let n=_v[e].read(options);if(n!==null)for(let r of oy(e))r!==t&&(r.value=String(n),ry.delete(r))}function cy(){let e=oy(`template`)[0],t=options.generation.template;e&&t&&fa(e,t,re[t]?.name||dv[t]?.name||t);for(let e of Object.keys(_v))sy(e);uy(),dy(),fy(),function(){let e=U(`options`).querySelector(`[data-option="pngResolution"]`);e&&(e.value=String(options.app.export.pngResolution))}(),ly(),ay()}function ly(){let e=!!options.map.viewOnly;document.body.classList.toggle(`view-only`,e),e&&H(`layersTab`)?.click();let t=H(`saveButton`);t&&(t.disabled=e,t.dataset.tip=P(e?`The map is in view-only mode and cannot be saved`:`Save fully-functional map file`))}function uy(){let e=U(`options`).querySelector(`[data-option-output="manors"]`);e&&(e.value=ar()?P(`Auto`):String(options.generation.burgs.limit))}function dy(){let{density:e}=options.generation.graph,t=p(e),n=oy(`points`)[0];n&&(n.value=String(e),n.dataset.cells=String(t));let r=U(`options`).querySelector(`[data-option-output="points"]`);r&&(r.value=`${t/1e3}K`,r.style.color=ce(t))}function fy(){let e=String(ue[options.generation.cultures.set]?.max??0);for(let t of oy(`cultures`))t.max=e,t.value=String(options.generation.cultures.limit)}function py(e){return Object.values(_v).find(t=>t.pin===e)?.read(options)??void 0}function my(e){let t=e.target,n=t.dataset.option;if(!n||!Object.hasOwn(_v,n))return;let r=_v[n];(r.event!==`change`||e.type===`change`)&&((e.type!==`change`||ry.get(t)!==t.value)&&(r.update(t.value),sy(n,t)),e.type===`input`?ry.set(t,t.value):(ry.delete(t),D.persist()))}function hy(){let e=e=>{let t=Q(e),n=Math.max(+t.value||0,+t.min||1);return t.value=String(n),n},t=e(`mapWidth`),n=e(`mapHeight`);if(D.set(e=>{e.generation.graph.width=t,e.generation.graph.height=n}),O.set(`mapWidth`,t),O.set(`mapHeight`,n),options.generation.graph.width>window.innerWidth||options.generation.graph.height>window.innerHeight){let e=`${window.innerWidth} x ${window.innerHeight}`;G(P(`Map size is larger than the window ({{size}}). It can affect performance`,{size:e}),`warn`)}}function gy(e){D.set(t=>t.generation.graph.density=e),dy()}function _y(e){if(Number.isNaN(e)||e<.5)return;let t=Math.min(e,e2());Q(`uiSize`).value=String(t),document.body.style.fontSize=`${N(t*10,2)}px`,U(`options`).style.width=`${t*300}px`}var e2=()=>N(Math.min(window.innerHeight/465,window.innerWidth/302),1);function t2(e){document.documentElement.style.setProperty(`--tooltip-size`,`${e}px`)}function n2(e,t){D.set(n=>{n.app.ui.themeColor=e,n.app.ui.transparency=t}),r2(e,t)}function r2(e,t){Q(`transparency`).value=String(t);let n=(100-t)/100,r=Math.min(n+.3,1),{h:i,s:a,l:o}=V(e);Q(`themeColor`).value=e,Q(`themeHue`).value=String(i);let s=[[`--bg-opacity`,String(n)],[`--bg-main`,V(i,a,o,n).toString()],[`--bg-lighter`,V(i,a,o+.02,n).toString()],[`--bg-light`,V(i,a-.02,o+.06,n).toString()],[`--light-solid`,V(i,a+.01,o+.05,1).toString()],[`--dark-solid`,V(i,a,o-.2,1).toString()],[`--header`,V(i,a,o-.03,r).toString()],[`--header-active`,V(i,a,o-.09,r).toString()],[`--bg-disabled`,V(i,a-.04,o+.09).toString()],[`--bg-dialogs`,V(0,0,.98,n).toString()]];for(let[e,t]of s)document.documentElement.style.setProperty(e,t)}function i2(e){let t=Q(`zoomExtentMin`),n=Q(`zoomExtentMax`);+t.value>+n.value&&([t.value,n.value]=[n.value,t.value]),s2(Math.max(+t.value,.01),Math.min(+n.value,200)),J.setScale(fr(+e,.01,200))}function a2(){let e=+Q(`viewportWidth`).value,t=+Q(`viewportHeight`).value;e>0&&t>0&&(co(e,t),D.set(e=>e.app.viewport={width:cc.width,height:cc.height}))}function o2(){D.set(e=>e.app.zoomExtent.max=D.getDefaultOptions().app.zoomExtent.max),Q(`zoomExtentMax`).value=String(options.app.zoomExtent.max),so(),J.setScale(options.app.zoomExtent.min)}function s2(e,t){D.set(n=>n.app.zoomExtent={min:e,max:t}),Q(`zoomExtentMin`).value=String(e),Q(`zoomExtentMax`).value=String(t),J.setScaleExtent(e,t),J.constrain()}function c2(e){let t=!+(e.dataset.on??0);e.dataset.on=String(+t);let{width:n,height:r}=options.map.graph;t?J.setTranslateExtent(-n/2,-r/2,n*1.5,r*1.5):J.setTranslateExtent(0,0,n,r)}function l2(e){let t=e.value;ni(t)&&(D.set(e=>e.app.language=t),D.persist(),t!==ti.language&&W.confirm({title:P(`Change language`),message:I(P(`The interface switches to {{language}} after a reload`,{language:pr[t]}),P(`If you have unsaved changes, save the map first`)),confirm:P(`Reload`),cancel:P(`Not now`),onConfirm:()=>{window.onbeforeunload=null,location.reload()}}))}var u2=()=>fr(N(window.innerWidth/1280,1),1,e2());function d2(){let e=options.generation.template;if(e){let t=re[e]?.name||dv[e]?.name||e;fa(Q(`template`),e,t)}hv(U(`options`),py),hv(U(n0),py);let{ui:t,emblems:n}=options.app;an.setShape(n.shape),t2(t.tooltipSize),Q(`uiSize`).setAttribute(`max`,String(e2())),_y(t.size??u2()),r2(t.themeColor,t.transparency),ev.apply(),so()}var f2={discord:z(`https://discordapp.com/invite/X7E84HU`,`Discord`),reddit:z(`https://www.reddit.com/r/FantasyMapGenerator`,`Reddit`),patreon:z(`https://www.patreon.com/azgaar`,`Patreon`)},p2={armoria:z(`https://armoria.azgaarsfmg.com/`,`Armoria`),deorum:z(`https://deorum.vercel.app`,`Deorum`)},m2=`https://github.com/Azgaar/Fantasy-Map-Generator/wiki`,h2={quickStart:z(`${m2}/Quick-Start-Tutorial`,P(`Quick start tutorial`)),qaa:z(`${m2}/Q&A`,P(`Q&A page`)),video:z(`https://youtube.com/playlist?list=PLtgiuDC8iVR2gIG8zMTRn7T_L0arl9h1C`,P(`Video tutorial`))},g2=[z(`https://github.com/Azgaar/Fantasy-Map-Generator`,P(`GitHub repository`)),z(`https://github.com/Azgaar/Fantasy-Map-Generator/blob/master/LICENSE`,P(`License`)),z(`${m2}/Changelog`,P(`Changelog`)),z(`${m2}/Hotkeys`,P(`Hotkeys`)),z(`https://trello.com/b/7x832DG4/fantasy-map-generator`,P(`Devboard`)),`<a href="mailto:azgaar.fmg@yandex.by" target="_blank">${P(`Contact Azgaar`)}</a>`];function _2(){return`${P(`Fantasy Map Generator (FMG) is a free open-source application. It means that you own all created maps and can use them as you wish.`)}

    <p>
      ${P(`The development is community-backed, you can donate on {{- patreon}}. You can also help creating overviews, tutorials and spreding the word about the Generator.`,{patreon:f2.patreon})}
    </p>

    <p>
      ${P(`The best way to get help is to contact the community on {{- discord}} and {{- reddit}}. Before asking questions, please check out the {{- quickStart}}, the {{- qaa}}, and {{- video}}.`,{...f2,...h2})}
    </p>

    <ul style="columns:2">${g2.map(e=>`<li>${e}</li>`).join(``)}</ul>

    <p>${P(`Check out our other projects`)}:
      <ul>
        <li>${P(`{{- armoria}}: a tool for creating heraldic coats of arms`,{armoria:p2.armoria})}</li>
        <li>${P(`{{- deorum}}: a vast gallery of customizable fantasy characters`,{deorum:p2.deorum})}</li>
      </ul>
    </p>`}var e4=`
  <div id="exportMapData" style="display: none" class="dialog">
    <div style="margin-bottom: 0.3em; font-weight: bold">${P(`Download image`)}</div>
    <div>
      <button data-action="svg" data-tip="${P(`Download the map as vector image (open directly in browser or Inkscape)`)}">.svg</button>
      <button data-action="png" data-tip="${P(`Download visible part of the map as .png (lossless compressed)`)}">.png</button>
      <button data-action="jpeg" data-tip="${P(`Download visible part of the map as .jpeg (lossy compressed) image`)}">.jpeg</button>
      <button data-action="tiles" data-tip="${P(`Split map into smaller png tiles and download as zip archive`)}">${P(`tiles`)}</button>
      <span data-tip="${P(`Check to not allow system to automatically hide labels`)}">
        ${au(`showLabels`,P(`Show all labels`))}
      </span>
    </div>
    <div
      data-tip="${P(`Define scale of a saved png/jpeg image (e.g. 5x). Saving big images is slow and may cause a browser crash!`)}"
      style="margin-bottom: 0.3em"
    >
      ${P(`PNG / JPEG scale`)}:
      <input id="pngResolutionInput" data-stored="pngResolution" type="range" min="1" max="8" value="1" style="width: 10em" />
      <input id="pngResolutionOutput" data-stored="pngResolution" type="number" min="1" max="8" value="1" />
    </div>
    <div>
      <button data-action="atlasPage" data-tip="${P(`Print or download a page on a state, a province or a burg, or on all of them`)}">${P(`Export Atlas page`)}</button>
    </div>
    <p>${P(`Generator uses pop-up window to download files. Please ensure your browser does not block popups.`)}</p>
    <div style="margin: 1em 0 0.3em; font-weight: bold">${P(`Export to GeoJSON`)}</div>
    <div>
      <button data-action="geojsonCells" data-tip="${P(`Export to GeoJSON`)}">${P(`Cells`)}</button>
      <button data-action="geojsonRoutes" data-tip="${P(`Export to GeoJSON`)}">${P(`Routes`)}</button>
      <button data-action="geojsonRivers" data-tip="${P(`Export to GeoJSON`)}">${P(`Rivers`)}</button>
      <button data-action="geojsonMarkers" data-tip="${P(`Export to GeoJSON`)}">${P(`Markers`)}</button>
      <button data-action="geojsonZones" data-tip="${P(`Export to GeoJSON`)}">${P(`Zones`)}</button>
    </div>
    <p>
      ${I(P(`GeoJSON format is used in GIS tools such as QGIS.`),P(`Check out {{- wiki}} for guidance.`,{wiki:z(`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/GIS-data-export`,P(`wiki`))}))}
    </p>
    <div style="margin: 1em 0 0.3em; font-weight: bold">${P(`Export to JSON`)}</div>
    <div>
      <button data-action="jsonFull" data-tip="${P(`Download full data in JSON`)}">${P(`Full`)}</button>
      <button data-action="jsonMinimal" data-tip="${P(`Download minimal data in JSON`)}">${P(`Minimal`)}</button>
      <button data-action="jsonPackCells" data-tip="${P(`Download map metadata and pack cells data in JSON`)}">${P(`Pack cells`)}</button>
      <button data-action="jsonGridCells" data-tip="${P(`Download map metadata and grid cells data in JSON`)}">${P(`Grid cells`)}</button>
    </div>
    <p>${P(`Export in JSON format can be used as an API replacement.`)}</p>
  </div>

  <div id="saveMapData" style="display: none" class="dialog">
    <style>
      #saveToStorageButton:disabled { opacity: 0.5; cursor: default; }
    </style>
    <div style="margin-top: 0.3em">
      <strong>${P(`Save map to`)}</strong>
      <button
        data-action="saveToMachine"
        data-tip="${P(`Save to a new file; Shift-click to overwrite the last saved file`)}"
        data-shortcut="Ctrl + S"
        style="font-weight: 600"
      >
        ${P(`machine`)}
      </button>
      <button id="saveToDropboxButton" data-action="saveToDropbox" data-tip="${P(`Save Map to Dropbox`)}" data-shortcut="Ctrl + C">
        dropbox
      </button>
      <button id="saveToStorageButton" data-action="saveToStorage" data-tip="${P(`Save the project to browser storage only`)}" data-shortcut="F6">${P(`browser`)}</button>
    </div>
    <p>
      ${P(`Each save creates a new file, so earlier saves stay as backups. Where your browser supports it, Shift-click machine or press Ctrl + Shift + S to overwrite the last saved file.`)}
    </p>
    <p>
      ${P(`Maps are saved in .map format, that can be loaded back via the Load in menu. There is no way to restore the progress if file is lost. Please keep old save files on your machine or cloud storage as backups.`)}
    </p>
    <p>
      ${P(`Browser storage is only a backup: the browser can clear it at any time. It keeps one quick save and the latest autosaves, listed in the Load menu.`)}
    </p>
    <div data-tip="${P(`Saved map opens for browsing only, with editing disabled. Not a protection: the file itself can still be changed`)}">
      ${au(`saveViewOnly`,P(`View-only mode`))}
    </div>
  </div>

  <div id="loadMapData" style="display: none" class="dialog">
    <div>
      <strong>${P(`Load map from`)}</strong>
      <button id="loadMapFromMachine" data-tip="${P(`Load map file (.map or .gz) from your local disk`)}">${P(`machine`)}</button>
      <button data-action="loadFromURL" data-tip="${P(`Load map file (.map or .gz) file from URL. Note that the server should allow CORS`)}">
        URL
      </button>
    </div>
    <p style="margin-bottom: 0.3em"><strong>${P(`Saved in the browser`)}</strong></p>
    <style>
  #browserSaves {
    display: grid;
    grid-template-columns: auto minmax(9em, 1fr) auto auto auto auto;
    row-gap: 0.2em;
    width: auto;
    max-height: 16em;
    overflow-y: auto;
    scrollbar-width: thin;
  }

  .browserSave {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    column-gap: 0.9em;
    padding: 0.3em 0.5em;
    border: 1px solid #00000022;
    cursor: pointer;
  }

  .browserSave:hover {
    border-color: #00000055;
    background-color: #00000010;
  }

  #browserSaves > i {
    grid-column: 1 / -1;
    opacity: 0.7;
  }

  .browserSaveKind {
    padding: 0 0.5em;
    border-radius: 1em;
    font-size: 0.85em;
    text-align: center;
    background-color: #00000014;
  }

  .browserSaveKind.quick {
    background-color: var(--header);
    color: #fff;
  }

  .browserSaveName {
    overflow: hidden;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .browserSaveSize {
    text-align: right;
    opacity: 0.7;
  }
</style>
    <div id="browserSaves"></div>
    <div id="loadFromDropbox">
      <p style="margin-bottom: 0.3em">
        <b>${P(`Or load from your Dropbox account`)}</b>
        <button id="dropboxConnectButton" data-action="connectDropbox" data-tip="${P(`Connect your Dropbox account to be able to load maps from it`)}">
          ${P(`Connect`)}
        </button>
      </p>
      <select id="loadFromDropboxSelect" style="width: 22em"></select>
      <div id="loadFromDropboxButtons" style="margin-bottom: 0.6em">
        <button data-action="loadFromDropbox" data-tip="${P(`Load map file (.map or .gz) from your Dropbox`)}">${P(`Load`)}</button>
        <button data-action="shareDropboxLink" data-tip="${P(`Select file and create a link to share with your friends`)}">${P(`Share`)}</button>
      </div>
      <div style="margin-top: 0.3em">
        <div id="sharableLinkContainer" style="display: none">
          <a id="sharableLink" target="_blank"></a>
          <i data-action="copyLink" data-tip="${P(`Copy link to the clipboard`)}" class="icon-clone pointer"></i>
        </div>
      </div>
    </div>
  </div>

  <div id="exportToPngTilesScreen" style="display: none" class="dialog">
    <style>
      #exportToPngTilesScreen div.label { display: inline-block; width: 5em; }
    </style>
    <p>${P(`Map will be split into tiles and downloaded as a single zip file. Avoid saving too large images`)}</p>
    <div data-tip="${P(`Number of columns`)}" style="margin-bottom: 0.3em">
      <div class="label">${P(`Columns`)}:</div>
      <input id="tileColsInput" data-stored="tileCols" type="range" min="2" max="26" value="8" style="width: 10em" />
      <input id="tileColsOutput" data-stored="tileCols" type="number" min="2" value="8" />
    </div>
    <div data-tip="${P(`Number of rows`)}" style="margin-bottom: 0.3em">
      <div class="label">${P(`Rows`)}:</div>
      <input id="tileRowsInput" data-stored="tileRows" type="range" min="2" max="26" value="8" style="width: 10em" />
      <input id="tileRowsOutput" data-stored="tileRows" type="number" min="2" value="8" />
    </div>
    <div data-tip="${P(`Image scale relative to image size (e.g. 5x)`)}" style="margin-bottom: 0.3em">
      <div class="label">${P(`Scale`)}:</div>
      <input id="tileScaleInput" data-stored="tileScale" type="range" min="1" max="4" value="1" style="width: 10em" />
      <input id="tileScaleOutput" data-stored="tileScale" type="number" min="1" value="1" />
    </div>
    <div data-tip="${P(`Calculated size of image if combined`)}" style="margin-bottom: 0.3em">
      <div class="label">${P(`Total size`)}:</div>
      <div id="tileSize" style="display: inline-block">1000 x 1000 px</div>
    </div>
    <div id="tileStatus" style="font-style: italic"></div>
  </div>
`,t4={svg:()=>K.ExportMap.exportToSvg(),png:()=>K.ExportMap.exportToPng(),jpeg:()=>K.ExportMap.exportToJpeg(),tiles:()=>p4(),atlasPage:()=>M.AtlasExporter.open(),geojsonCells:()=>K.ExportMap.saveGeoJsonCells(),geojsonRoutes:()=>K.ExportMap.saveGeoJsonRoutes(),geojsonRivers:()=>K.ExportMap.saveGeoJsonRivers(),geojsonMarkers:()=>K.ExportMap.saveGeoJsonMarkers(),geojsonZones:()=>K.ExportMap.saveGeoJsonZones(),jsonFull:()=>K.ExportJson.exportToJson(`Full`),jsonMinimal:()=>K.ExportJson.exportToJson(`Minimal`),jsonPackCells:()=>K.ExportJson.exportToJson(`PackCells`),jsonGridCells:()=>K.ExportJson.exportToJson(`GridCells`),saveToMachine:e=>K.Save.toMachine(e.shiftKey,n4()),saveToDropbox:()=>K.Save.toDropbox(n4()),saveToStorage:()=>K.Save.toStorage(),loadFromURL:()=>f4(),loadBrowserSave:e=>K.Load.loadFromBrowser(l4(e)),downloadBrowserSave:e=>K.BrowserSaves.download(l4(e)),removeBrowserSave:e=>function(e){W.confirm({title:P(`Remove`),message:`${P(`Are you sure you want to remove this map from the browser storage?`)}<br>${P(`This action cannot be reverted`)}`,confirm:P(`Remove`),onConfirm:async()=>{await K.BrowserSaves.remove(e),W.isOpen(`loadMapData`)&&c4()}})}(l4(e)),connectDropbox:()=>u4(),loadFromDropbox:()=>K.Load.loadFromDropbox(),shareDropboxLink:()=>K.Load.createSharableDropboxLink(),copyLink:()=>function(){let e=U(`sharableLink`).getAttribute(`href`)??``;navigator.clipboard.writeText(e).then(()=>G(P(`Link is copied to the clipboard`),`success`))}()},n4=()=>U(`saveViewOnly`).checked;function r4(){U(`saveToStorageButton`).disabled=n4()}var i4=e=>[{label:P(`Close`),onClick:()=>W.close(e)}];function a4(){U(`saveViewOnly`).checked=!1,r4(),W.open(`saveMapData`,{title:P(`Save map`),width:`25em`,position:{my:`center`,at:`center`,of:`svg`},buttons:i4(`saveMapData`),persistent:!0})}function o4(){U(`showLabels`).checked=options.app.labels.showAll,W.open(`exportMapData`,{title:P(`Export map data`),width:`26em`,position:{my:`center`,at:`center`,of:`svg`},buttons:i4(`exportMapData`),persistent:!0})}async function s4(){if(W.open(`loadMapData`,{title:P(`Load Map`),width:`auto`,position:{my:`center`,at:`center`,of:`svg`},buttons:i4(`loadMapData`),onClose:()=>U(`browserSaves`).replaceChildren(),persistent:!0}),c4(),!H(`loadFromDropbox`))return;U(`sharableLinkContainer`).style.display=`none`;let e=U(`dropboxConnectButton`),t=U(`loadFromDropboxButtons`),n=U(`loadFromDropboxSelect`);if(!await K.Cloud.isConnected()){e.style.display=`inline-block`,t.style.display=`none`,n.style.display=`none`;return}e.style.display=`none`,n.style.display=`block`,n.innerHTML=`<option value="" disabled selected>${P(`Loading`)}…</option>`;let r=await K.Cloud.list();if(!r.length)t.style.display=`none`,n.innerHTML=`<option value="" disabled selected>${P(`Save files to Dropbox first`)}</option>`;else{t.style.display=`block`,n.innerHTML=``;for(let{name:e,updated:t,size:i,path:a}of r){let r=`${new Date(t).toLocaleDateString()}: ${e} [${N(i/1024/1024,2)} MB]`;n.options.add(new Option(r,a))}}}async function c4(){let e=(await K.BrowserSaves.list().catch(()=>[])).map(({id:e,kind:t,name:n,savedAt:r,size:i})=>{let a=r?new Date(r).toLocaleString(void 0,{dateStyle:`medium`,timeStyle:`short`}):``;return`<div data-id="${e}" data-action="loadBrowserSave" data-tip="${P(`Load`)}" class="browserSave">
      <span class="browserSaveKind ${t}">${P(t===`quick`?`Quick save`:`Autosave`)}</span>
      <span class="browserSaveName">${F(n)||`<i>${P(`Unnamed`)}</i>`}</span>
      <span>${a}</span>
      <span class="browserSaveSize">${N(i/1024/1024,1)} MB</span>
      <span data-action="downloadBrowserSave" data-tip="${P(`Download`)}" class="icon-download pointer"></span>
      <span data-action="removeBrowserSave" data-tip="${P(`Remove`)}" class="icon-trash-empty pointer"></span>
    </div>`});U(`browserSaves`).innerHTML=e.join(``)||`<i>${P(`No maps saved in the browser`)}</i>`}var l4=e=>e.target.closest(`[data-id]`)?.dataset.id??``;async function u4(){await K.Cloud.connect(),await K.Cloud.isConnected()&&s4()}var d4=/(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-/]))?/;function f4(){W.message({message:`${P(`Provide URL to map file`)}:
    <input id="mapURL" type="url" style="width: 24em" placeholder="https://e-cloud.com/test.map" />
    <br /><i>${P(`Please note server should allow CORS for file to be loaded. If CORS is not allowed, save file to Dropbox and provide a direct link`)}</i>`,title:P(`Load Map from URL`),width:`27em`,buttons:[{label:P(`Load`),onClick:()=>{let e=U(`mapURL`).value;if(!d4.test(e))return G(P(`Please provide a valid URL`),`error`),!1;K.Load.loadMapFromURL(e)}},{label:P(`Cancel`)}]})}function p4(){U(`tileStatus`).innerHTML=``,W.closeAll(),e3();let e=Array.from(U(`exportToPngTilesScreen`).querySelectorAll(`input`));for(let t of e)t.addEventListener(`input`,m4);W.open(`exportToPngTilesScreen`,{title:P(`Download tiles`),width:`23em`,buttons:[{label:P(`Download`),onClick:()=>K.ExportMap.exportToPngTiles()},{label:P(`Cancel`),onClick:()=>{W.close(`exportToPngTilesScreen`)}}],onClose:()=>{for(let t of e)t.removeEventListener(`input`,m4);B(R.get(`controls`).find()).selectAll(`*`).remove()},persistent:!0})}function m4(){let{nextElementSibling:e,previousElementSibling:t}=this;e instanceof HTMLInputElement&&(e.value=this.value),t instanceof HTMLInputElement&&(t.value=this.value),h4(this),e3()}function h4(e){let t=+e.value;t>0&&D.set(n=>{let{tiles:r}=n.app.export;e.dataset.stored===`pngResolution`?n.app.export.pngResolution=t:e.dataset.stored===`tileCols`?r.cols=t:e.dataset.stored===`tileRows`?r.rows=t:e.dataset.stored===`tileScale`&&(r.scale=t)})}var g4=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,_4=e=>(e>=26?g4[Math.floor(e/26)-1]:``)+g4[e%26];function e3(){let{cols:e,rows:t,scale:n}=options.app.export.tiles,r=options.map.graph.width*n*e,i=options.map.graph.height*n*t,a=r*i,o=U(`tileSize`);o.innerHTML=`${r} x ${i} px`,o.style.color=a>1e9?`#d00b0b`:a>1e8?`#9e6409`:`#1a941a`;let s=options.map.graph.width/e|0,c=options.map.graph.height/t|0,l=[],u=[];for(let e=0,t=0;e+c<=options.map.graph.height;e+=c,t++)for(let n=0,r=1;n+s<=options.map.graph.width;n+=s,r++){l.push(`<rect x=${n} y=${e} width=${s} height=${c} />`);let i=`${_4(t)}${r}`;u.push(`<text x=${n+s/2} y=${e+c/2}>${i}</text>`)}B(R.get(`controls`).find()).html(`<g fill="none" stroke="#000">${l.join(``)}</g>
    <g fill="#000" stroke="none" text-anchor="middle" dominant-baseline="central" font-size="18px">${u.join(``)}</g>`)}var t3=rl(`.map,.gz`);t3.id=`mapToLoad`,t3.onchange=()=>{let e=t3.files?.[0];t3.value=``,W.closeAll(),e&&K.Load.uploadMap(e)};function n3(){t3.click()}U(`dialogs`).insertAdjacentHTML(`afterbegin`,e4);for(let e of[`exportMapData`,`saveMapData`,`loadMapData`])U(e).addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`)?.dataset.action;t&&t4[t]?.(e)});for(let e of document.querySelectorAll(`[data-stored="pngResolution"]`))e.addEventListener(`input`,()=>{for(let t of document.querySelectorAll(`[data-stored="pngResolution"]`))t.value=e.value;h4(e)});U(`showLabels`).addEventListener(`change`,function(){D.set(e=>e.app.labels.showAll=this.checked),R.draw(`labels`)}),U(`saveViewOnly`).addEventListener(`change`,r4),U(`loadMapFromMachine`).addEventListener(`click`,n3);var r3=`input, textarea, button, select, option`,i3=(e,t)=>{let n=e.target;return n.closest(r3)?null:n.closest(t)};function a3(e,t){getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.addEventListener(`mousedown`,e=>{i3(e,t)&&e.preventDefault()}),e.addEventListener(`pointerdown`,n=>{let r=i3(n,t);if(n.button!==0||!r)return;let i=r.getBoundingClientRect(),a=getComputedStyle(e),o={left:parseFloat(a.left)||0,top:parseFloat(a.top)||0};ga(n,(t,n)=>{let r=o.left+fr(t,-i.left,window.innerWidth-i.right),a=o.top+fr(n,-i.top,window.innerHeight-i.bottom);Object.assign(e.style,{left:`${r}px`,top:`${a}px`,right:`auto`,bottom:`auto`})})})}function o3(e){let t=e.target;t.tagName===`BUTTON`&&(!t.classList.contains(`pressed`)&&t.id!==`viewStandard`?M.View3d.open(t.id):M.View3d.enterStandard())}pa(`options-panel`,`
  /* from the menu's top to the window's bottom, wherever it is dragged: the menu fits into it */
  #optionsContainer {
    position: absolute;
    top: 0;
    bottom: 0 !important;
    left: 0;
    user-select: none;
  }

  #collapsible {
    width: max-content;
    margin: 11px;
    border: 0;
    position: absolute;
    z-index: 2;
    display: grid;
    grid-template-columns: 2fr 7fr;
  }

  #optionsTrigger {
    padding: 0.6em 0.45em;
  }

  #optionsTrigger.glow {
    position: relative;
    box-shadow: 0 0 1px #f44336;
  }

  #optionsTrigger.glow::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-radius: inherit;
    box-shadow: 0 0 10px #f44336;
    animation: optionsPulse 1.5s infinite alternate ease-in-out;
  }

  @keyframes optionsPulse {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes glowing {
    0% { box-shadow: 0 0 1px #f44336; }
    50% { box-shadow: 0 0 10px #f44336; }
    100% { box-shadow: 0 0 1px #f44336; }
  }

  @media (max-width: 600px) {
    #optionsTrigger {
      font-size: 2em;
      padding: 0;
      width: 1.3em;
      height: 1.6em;
      border: solid 1px #5e4fa2;
    }
  }

  #options {
    position: absolute;
    flex-direction: column;
    max-height: calc(min(100%, 100vh) - 22px - 0.3em); /* margins, borders and padding */
    font-family: var(--monospace);
    border: solid 1px #5e4fa2;
    margin: 10px;
    padding-bottom: 0.3em;
    background: var(--bg-light);
  }

  #options .drag-trigger {
    border-left: 1em solid transparent;
    border-right: 1em solid #000;
    border-top: 1em solid transparent;
    position: absolute;
    right: -1px;
    bottom: -1px;
    opacity: 0.3;
    touch-action: none; /* a drag, not a scroll */
  }

  #options .drag-trigger:hover {
    cursor: move;
    opacity: 0.6;
  }

  div.tab > button#optionsHide {
    width: auto;
    font-family: var(--sans-serif);
    padding: 0.6em 0.45em;
  }

  #options input,
  #options select,
  #options button {
    font-family: var(--monospace);
  }

  #options p {
    font-style: italic;
    font-weight: bold;
    margin: 0.8em 0 0 0;
  }

  #options .tip {
    color: #444;
    font-size: 0.9em;
    font-family: sans-serif;
    font-style: italic;
    margin-left: 0.5em;
  }

  #aboutContent {
    text-align: justify;
  }

  #aboutContent p {
    font-weight: normal;
    font-style: normal;
  }

  #aboutContent .aboutActions {
    display: flex;
    gap: 0.5em;
    margin: 0.8em 0 0.4em 0;
  }

  #aboutContent ul.share-buttons {
    margin: 4px 0 0 0;
    padding-left: 8%;
  }

  #aboutContent ul.share-buttons li {
    float: left;
    width: 16%;
    list-style-type: none;
    text-align: center;
  }

  #aboutContent ul.share-buttons img {
    width: 2em;
  }

  #aboutContent a {
    color: #1d1b1c;
    font-weight: bold;
    text-decoration: underline;
  }

  #optionsContent span {
    font-size: 0.9em;
  }

  #options i {
    color: #31272c;
    font-size: 0.85em;
    cursor: pointer;
  }

  #options input[type="color"] {
    width: 2em;
    height: 1em;
    border: 0;
    padding: 1px;
  }

  #options select {
    height: 1.5em;
    border: 0;
    cursor: pointer;
    font-size: smaller;
    width: 100%;
  }

  #options input[type="text"] {
    border: 0px;
    width: 62%;
    font-size: smaller;
  }

  #options output {
    text-align: right;
    font-size: smaller;
    white-space: nowrap;
  }

  #options input[type="number"] {
    font-size: 0.8em;
    border: 0;
    text-align: right;
    background-color: transparent;
    width: 3.3em;
    appearance: textfield;
    -moz-appearance: textfield;
  }

  #options input[type="number"]::-webkit-inner-spin-button,
  #options input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  #options input[type="number"]:hover {
    outline: 1px solid var(--dark-solid);
  }

  #options input.paired {
    text-align: center;
    background-color: white;
  }

  #options input.long {
    width: 100%;
    background-color: white;
    text-align: left;
  }

  #options input[type="range"] {
    width: 100%;
    height: 8px;
    background: 0;
    appearance: none;
    margin-left: 0;
    border: 0;
    padding: 0;
  }

  #options input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    border-radius: 15%;
    width: 0.91em;
    height: 0.91em;
    background: var(--light-solid);
    border: 1px solid var(--dark-solid);
    cursor: pointer;
    margin-top: -0.4em;
    box-shadow: 0.5px 0.5px 0px var(--dark-solid);
  }

  #options input[type="range"]::-moz-range-thumb {
    -moz-appearance: none;
    border-radius: 15%;
    width: 0.73em;
    height: 0.73em;
    background: var(--light-solid);
    border: 1px solid var(--dark-solid);
    cursor: pointer;
    box-shadow: 0.5px 0.5px 0px var(--dark-solid);
  }

  #options input[type="range"]::-webkit-slider-runnable-track {
    height: 2px;
    background: #ffffff;
  }

  #options input[type="range"]::-moz-range-track {
    -moz-appearance: none;
    background-color: #ffffff;
    height: 2px;
  }

  #options .head {
    display: flex;
    align-items: center;
    gap: 0.4em;
    margin: 0.3em 0;
  }

  #options .head > p {
    flex: 0 0 8.5em;
    margin: 0;
  }

  #options .head > select {
    flex: 1 1 auto;
    min-width: 0;
  }

  #options .head > button.sideButton {
    flex: none;
    margin-block: 0;
  }

  /* .tabcontent rules stay unscoped: the tabs' own id rules (#stylePreset…) must keep beating them */
  .tabcontent {
    display: none;
    overflow: hidden auto;
    scrollbar-width: thin;
    padding: 0 12px 2px 12px;
    opacity: 0.9;
  }

  .tabcontent button {
    background-color: var(--bg-lighter);
    border: none;
    padding: 0.45em 0.75em;
    margin: 0.35em 0;
    transition: 0.1s;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .tabcontent button.pressed {
    background-color: var(--header);
    font-style: italic;
  }

  .tabcontent button:hover {
    background-color: var(--header);
  }

  .tabcontent button.sideButton {
    border-radius: 15%;
    font-size: 0.8em;
    margin-block: -1em;
  }

  #styleContent button:active {
    transform: translate(0px, 1px);
  }

  #toolsContent button {
    padding: 0.35em 0;
    margin: 0.16em 0.12em;
    white-space: normal;
    hyphens: auto;
  }

  #toolsContent > .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin: 0.2em 0;
  }

  #toolsContent .separator {
    display: flex;
    align-items: center;
    text-align: center;
    font-style: italic;
    font-weight: bold;
    color: #222;
    margin: 0.8em 0 0 0;
  }

  #toolsContent .separator::before,
  #toolsContent .separator::after {
    content: "";
    flex: 1;
    border-bottom: 1px solid #333;
  }

  #toolsContent .separator:not(:empty)::before {
    margin-right: 0.25em;
  }

  #toolsContent .separator:not(:empty)::after {
    margin-left: 0.25em;
  }

  #mapLayers {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.4em;
    margin: 0.4em 0;
    user-select: none;
  }

  #mapLayers > button {
    margin: 0;
    padding: 0.35em 0.15em;
    background-color: var(--bg-main);
  }

  #mapLayers > button.buttonoff {
    background-color: var(--bg-disabled);
    color: #444444aa;
  }

  #viewMode > button {
    padding: 0.35em;
    margin: 0.3em 0.3em 0.6em 0.3em;
    float: left;
    width: 30.7%;
  }

  #optionsContent table {
    border-spacing: 0;
    line-height: 1.2em;
  }

  #optionsContent table td:nth-of-type(1) {
    width: 3%;
  }

  #optionsContent table td:nth-of-type(2) {
    width: 40%;
  }

  #optionsContent table td:nth-of-type(4) {
    text-align: right;
    width: 6%;
  }

  #optionsContent .optionsActions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3em;
    margin: 0.3em 0.3em 0;
  }

  #optionsContent .optionsActions > button {
    flex: 1;
    min-width: max-content;
  }

  #sticked {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
    width: 100%;
  }

  #sticked button {
    background-color: transparent;
    font-weight: bold;
    border: 0;
    padding: 1px 2px;
  }

  #sticked button:hover {
    color: white;
  }

  #saveButton:disabled {
    opacity: 0.5;
    cursor: default;
  }

  #heightmapFinalize {
    right: 10px;
    bottom: 10px;
    position: absolute;
    display: none;
  }

  #heightmapFinalize > div {
    width: 12em;
    background: var(--dark-solid);
    cursor: move;
    touch-action: none;
  }

  #finalizeHeightmap {
    width: 100%;
    border: none;
    padding: 0.45em 0.75em;
    margin: 0.4em 0;
    white-space: nowrap;
    font-family: var(--monospace);
    animation: glowing 2s infinite;
  }

  @media only screen and (max-width: 420px) {
    .tabcontent {
      max-width: 100%;
    }

    #options .drag-trigger {
      display: none;
    }
  }

  body.view-only #options :is(#styleTab, #optionsTab, #toolsTab) {
    display: none !important;
  }
`);var s3={layersTab:`layersContent`,styleTab:`styleContent`,optionsTab:`optionsContent`,toolsTab:`toolsContent`,aboutTab:`aboutContent`};function c3(e){localStorage.getItem(`fmg-disable-click-arrow-tooltip`)||(fo.unpin(`firstVisit`),localStorage.setItem(ro,`true`),U(`optionsTrigger`).classList.remove(`glow`)),U(`regenerate`).style.display=`none`,U(`options`).style.display=`flex`,U(`optionsTrigger`).style.display=`none`,e?.stopPropagation()}function l3(e){U(`options`).style.display=`none`,U(`optionsTrigger`).style.display=`block`,e?.stopPropagation()}function u3(e){U(`options`).style.display===`none`?c3(e):l3(e)}function d3(e){c3(),f3(e)}function f3(e){let t=U(`options`).querySelector(`.tab > button.active`);if(t?.id===e)return;t?.id===`styleTab`&&M.StyleEditor.close(),t?.classList.remove(`active`),U(e).classList.add(`active`);for(let e of U(`options`).querySelectorAll(`.tabcontent`))e.style.display=`none`;let n=e===`toolsTab`&&options.app.mode===`heightmap`?`heightmapMenu`:s3[e];n&&(U(n).style.display=e===`styleTab`?`flex`:`block`),e===`styleTab`&&M.StyleEditor.open()}function p3(e){let t=e.target;if(t.closest(`[data-option]`))return;let{id:n,value:r}=t;if(n.endsWith(`Input`)){let e=H(`${n.slice(0,-5)}Output`);e&&(e.value=r)}else if(n.endsWith(`Output`)){let e=H(`${n.slice(0,-6)}Input`);e&&(e.value=r)}}{a3(U(`optionsContainer`),`.drag-trigger`),a3(U(`heightmapFinalize`),`div`),localStorage.getItem(`fmg-disable-click-arrow-tooltip`)&&(fo.unpin(`firstVisit`),U(`optionsTrigger`).classList.remove(`glow`));let e=U(`optionsTrigger`);e.addEventListener(`mouseenter`,()=>{e.classList.contains(`glow`)||U(`options`).style.display===`none`&&(U(`regenerate`).style.display=`block`)}),U(`collapsible`).addEventListener(`mouseleave`,()=>{U(`regenerate`).style.display=`none`}),U(`options`).querySelector(`div.tab`)?.addEventListener(`click`,e=>{let t=e.target;t.tagName===`BUTTON`&&f3(t.id)});for(let e of[`options`,`dialogs`])U(e).addEventListener(`input`,p3);U(`sticked`).addEventListener(`click`,e=>{let t=e.target.id;t===`newMapButton`?t0():t===`saveButton`?a4():t===`exportButton`?o4():t===`loadButton`?s4():t===`zoomReset`?J.reset(1e3):t===`searchButton`&&M.Omnibar.open()}),U(`viewMode`).addEventListener(`click`,o3),U(`optionsTrigger`).addEventListener(`click`,c3),U(`regenerate`).addEventListener(`click`,()=>t0()),U(`optionsHide`).addEventListener(`click`,l3)}var m3={political:[`borders`,`burgIcons`,`frame`,`ice`,`labels`,`lakes`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],cultural:[`borders`,`burgIcons`,`cultures`,`frame`,`labels`,`lakes`,`rivers`,`routes`,`scaleBar`,`vignette`],religions:[`borders`,`burgIcons`,`frame`,`labels`,`lakes`,`religions`,`rivers`,`routes`,`scaleBar`,`vignette`],provinces:[`borders`,`burgIcons`,`frame`,`labels`,`lakes`,`provinces`,`rivers`,`scaleBar`,`vignette`],heightmap:[`heightmap`,`lakes`,`rivers`,`vignette`],physical:[`coordinates`,`heightmap`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],koppen:[`koppen`,`rivers`,`scaleBar`],biomes:[`biomes`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],temperature:[`rivers`,`scaleBar`,`temperature`],precipitation:[`precipitation`,`rivers`,`scaleBar`],winds:[`rivers`,`scaleBar`,`winds`],currents:[`currents`,`rivers`,`scaleBar`],poi:[`borders`,`burgIcons`,`heightmap`,`ice`,`lakes`,`markers`,`rivers`,`routes`,`scaleBar`,`vignette`],goods:[`borders`,`goods`,`ice`,`lakes`,`rivers`,`scaleBar`,`vignette`],trade:[`borders`,`burgIcons`,`ice`,`lakes`,`markets`,`rivers`,`routes`,`scaleBar`,`trade`,`vignette`],military:[`borders`,`burgIcons`,`frame`,`labels`,`lakes`,`military`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],emblems:[`borders`,`burgIcons`,`emblems`,`frame`,`ice`,`lakes`,`rivers`,`routes`,`scaleBar`,`states`,`vignette`],landmass:[`scaleBar`]},$={...m3};{let e=JSON.parse(localStorage.getItem(`presets`)||`null`);if(e)for(let t in e)t in m3||e[t].every(e=>R.has(e))&&($[t]=e[t],U(`layersPreset`).add(new Option(t,t)))}function h3(){let e=localStorage.getItem(`preset`)||U(`layersPreset`).value,t=e in $?e:`political`;e6(t),R.restore({order:R.state.order,active:$[t]})}function g3(e){let t=e.get(`layers`);if(t){let e=t.split(`,`).map(e=>e.trim()).filter(e=>R.has(e));e.length?R.set(e):q.error(`URL param layers="${t}" has no valid layer ids`);return}let n=e.get(`preset`),r=n&&_3(n);r?(e6(r),R.set($[r])):n&&q.error(`URL param preset="${n}" is invalid`)}function _3(e){let t=e.toLowerCase().trim(),n=Object.keys($).find(e=>e.toLowerCase()===t);if(n)return n;let r=Array.from(U(`layersPreset`).options).find(e=>e.text.toLowerCase()===t);return r?.value&&r.value in $?r.value:void 0}function e6(e){U(`layersPreset`).value=e,localStorage.setItem(`preset`,e),U(`removePresetButton`).style.display=m3[e]?`none`:`inline-block`,U(`savePresetButton`).style.display=`none`}function t6(e){e in $&&(e6(e),R.set($[e]))}function n6(){W.confirm({title:P(`Save Layers Preset`),message:`<label>${P(`Preset name`)}: <input id="layersPresetName" type="text" autocomplete="off" /></label>`,confirm:P(`Save`),onConfirm:()=>{let e=U(`layersPresetName`).value.trim();e&&($[e]=R.all.filter(e=>fl.has(e.id)&&R.isOn(e.id)).map(e=>e.id),U(`layersPreset`).add(new Option(e,e,!1,!0)),localStorage.setItem(`presets`,JSON.stringify($)),localStorage.setItem(`preset`,e),U(`removePresetButton`).style.display=`inline-block`,U(`savePresetButton`).style.display=`none`)}}),U(`layersPresetName`).focus()}U(`layersPreset`).addEventListener(`change`,e=>{t6(e.target.value)}),U(`savePresetButton`).addEventListener(`click`,n6),U(`removePresetButton`).addEventListener(`click`,function(){let e=U(`layersPreset`).value;delete $[e],U(`layersPreset`).options.remove(Array.from(U(`layersPreset`).options).findIndex(t=>t.value===e)),U(`layersPreset`).value=`custom`,U(`removePresetButton`).style.display=`none`,U(`savePresetButton`).style.display=`inline-block`,localStorage.setItem(`presets`,JSON.stringify($)),localStorage.removeItem(`preset`)}),R.subscribe(function(){let e=e=>[...e].sort().join(`,`),t=e(R.all.filter(e=>fl.has(e.id)&&R.isOn(e.id)).map(e=>e.id)),n=Object.keys($).find(n=>e($[n])===t);U(`layersPreset`).value=n??`custom`,U(`removePresetButton`).style.display=n&&!m3[n]?`inline-block`:`none`,U(`savePresetButton`).style.display=n?`none`:`inline-block`});var r6=e=>e.link===!0,i6=[{id:`assistant`,name:P(`Azgaar Assistant`),aliases:`help chat question ask faq support how why what ?`,matches:a6,run:(e,t)=>t&&a6(t)?M.Assistant.ask(t):M.Assistant.open()},{id:`startTour`,name:P(`Start Interactive Tour`),aliases:`help guide tutorial`,run:()=>K.UiTour.start()},{id:`newMap`,name:P(`Generate New Map`),aliases:`regenerate random create`,run:()=>t0()},{id:`saveToMachine`,name:P(`Save Map File`),aliases:`save .map disk`,run:()=>K.Save.toMachine()},{id:`overwriteMapFile`,name:P(`Overwrite Saved Map File`),aliases:`save same file update replace .map`,run:()=>K.Save.toMachine(!0)},{id:`loadFromFile`,name:P(`Load Map from File`),aliases:`open upload disk`,run:()=>n3()},{id:`quickLoad`,name:P(`Quick Load Map`),aliases:`browser storage restore`,run:()=>K.Load.quickLoad()},{id:`saveToStorage`,name:P(`Save Map to browser storage`),aliases:`browser storage`,run:()=>K.Save.toStorage()},{id:`saveToDropbox`,name:P(`Save Map to Dropbox`),aliases:`cloud`,run:()=>K.Save.toDropbox()},{id:`loadFromURL`,name:P(`Load Map from URL`),aliases:`open link`,run:()=>f4()},{id:`saveButton`,name:P(`Show Save Panel`),link:!0,aliases:`store dialog`,run:()=>a4()},{id:`loadButton`,name:P(`Load Map`),aliases:`open dialog`,run:()=>s4()},{id:`exportButton`,name:P(`Show Export Panel`),link:!0,aliases:`map download image data`,run:()=>o4()},{id:`copyMapURL`,name:P(`Copy Map URL`),aliases:`seed link share clipboard`,run:()=>l_()},{id:`seedHistory`,name:P(`Show Seed History`),link:!0,aliases:`previous maps restore`,run:()=>fu()},{id:`editStatesButton`,name:P(`States Overview`),link:!0,aliases:`countries kingdoms nations`,run:()=>M.StatesOverview.open()},{id:`overviewBurgsButton`,name:P(`Burgs Overview`),link:!0,aliases:`settlements cities towns villages`,run:()=>M.BurgsOverview.open()},{id:`editCulturesButton`,name:P(`Cultures Editor`),link:!0,aliases:`people`,run:()=>M.CulturesEditor.open()},{id:`editReligions`,name:P(`Religions Editor`),link:!0,aliases:`faith beliefs`,run:()=>M.ReligionsEditor.open()},{id:`editProvincesButton`,name:P(`Provinces Editor`),link:!0,aliases:`territories counties`,run:()=>M.ProvincesEditor.open()},{id:`editHeightmapButton`,name:P(`Edit Heightmap`),link:!0,aliases:`terrain elevation`,run:()=>M.HeightmapEditor.open()},{id:`editBiomesButton`,name:P(`Biomes Editor`),link:!0,aliases:`environment terrain`,run:()=>M.BiomesEditor.open()},{id:`editReliefRules`,name:P(`Relief Rules`),link:!0,aliases:`terrain icons mountains hills trees biome rules`,run:()=>M.ReliefRulesEditor.open()},{id:`editDiplomacyButton`,name:P(`Diplomacy Overview`),link:!0,aliases:`relations allies wars`,run:()=>M.DiplomacyOverview.open()},{id:`overviewFeaturesButton`,name:P(`Geographical Features Overview`),link:!0,aliases:`islands lakes oceans landmasses water bodies continents`,run:()=>M.FeaturesOverview.open()},{id:`overviewKoppenButton`,name:P(`Köppen Classes Overview`),link:!0,aliases:`climate classification zones`,run:()=>M.KoppenOverview.open()},{id:`overviewRiversButton`,name:P(`Rivers Overview`),link:!0,aliases:`waterways`,run:()=>M.RiversOverview.open()},{id:`overviewRoutesButton`,name:P(`Routes Overview`),link:!0,aliases:`roads paths trails`,run:()=>M.RoutesOverview.open()},{id:`overviewMarkersButton`,name:P(`Markers Overview`),link:!0,aliases:`points of interest`,run:()=>M.MarkersOverview.open()},{id:`overviewLabelsButton`,name:P(`Labels Overview`),link:!0,aliases:`text typography`,run:()=>M.LabelsOverview.open()},{id:`editZonesButton`,name:P(`Zones Editor`),link:!0,aliases:`areas regions`,run:()=>M.ZonesEditor.open()},{id:`overviewMilitaryButton`,name:P(`Military Overview`),link:!0,aliases:`armies regiments`,run:()=>M.MilitaryOverview.open()},{id:`regiments`,name:P(`Regiments Overview`),link:!0,aliases:`military armies`,run:()=>M.RegimentsOverview.open()},{id:`editEmblemButton`,name:P(`Edit Emblem`),link:!0,aliases:`heraldry coat of arms`,run:()=>M.EmblemsEditor.openDefault()},{id:`openChronicleButton`,name:P(`Chronicle`),link:!0,aliases:`history events wars battles alliances relations timeline`,run:()=>M.Chronicle.open()},{id:`editNotesButton`,name:P(`Notes Editor`),link:!0,aliases:`lore descriptions legends`,run:()=>M.NotesEditor.open()},{id:`lore`,name:P(`Setup Lore`),link:!0,aliases:`description history story`,run:()=>M.LoreEditor.open()},{id:`editNamesBaseButton`,name:P(`Namesbases Overview`),link:!0,aliases:`names language`,run:()=>M.NamesbasesOverview.open()},{id:`editUnitsButton`,name:P(`Units Editor`),link:!0,aliases:`scale distance population`,run:()=>M.UnitsEditor.open()},{id:`editCoastlineSettings`,name:P(`Coastline Settings`),link:!0,aliases:`coast islands oceans`,run:()=>M.CoastlineEditor.open()},{id:`editMeasurersButton`,name:P(`Measurers Editor`),link:!0,aliases:`rulers distances`,run:()=>M.MeasurersEditor.open()},{id:`editGoods`,name:P(`Goods Editor`),link:!0,aliases:`resources products economy`,run:()=>M.GoodsEditor.open()},{id:`editDevelopmentButton`,name:P(`Development Editor`),link:!0,aliases:`technology tech level era civilization progress`,run:()=>M.DevelopmentEditor.open()},{id:`eras`,name:P(`Eras`),link:!0,aliases:`development technology rename`,run:()=>M.ErasEditor.open()},{id:`overviewMarketsButton`,name:P(`Markets Overview`),link:!0,aliases:`economy trade`,run:()=>M.MarketsOverview.open()},{id:`productionChains`,name:P(`Production Chains`),link:!0,aliases:`goods recipes economy`,run:()=>M.ProductionChains.open()},{id:`editTradeAnimationButton`,name:P(`Trade Animation Editor`),link:!0,aliases:`economy`,run:()=>M.TradeAnimationEditor.open()},{id:`overviewJourneysButton`,name:P(`Journeys Overview`),link:!0,aliases:`travel quests`,run:()=>M.JourneysOverview.open()},{id:`transports`,name:P(`Transport Types`),link:!0,aliases:`journeys travel speed`,run:()=>M.TransportEditor.open()},{id:`burgGroups`,name:P(`Configure burg groups`),link:!0,aliases:`settlements cities towns villages types`,run:()=>M.BurgGroupEditor.open()},{id:`labelGroups`,name:P(`Configure Label Groups`),link:!0,aliases:`labels text typography fonts`,run:()=>M.LabelGroupsConfigurator.open()},{id:`routeGroups`,name:P(`Edit route groups`),link:!0,aliases:`roads paths trails types`,run:()=>M.RouteGroupsEditor.open()},{id:`riverGroups`,name:P(`Edit river groups`),link:!0,aliases:`rivers streams frozen dry lava types`,run:()=>M.RiverGroupsEditor.open()},{id:`editClimateButton`,name:P(`Climate Editor`),link:!0,aliases:`temperature precipitation winds currents monsoons gyres anomalies`,run:()=>M.ClimateEditor.open()},{id:`editWorldButton`,name:P(`World Editor`),link:!0,aliases:`world configurator map size position globe latitude longitude meridian`,run:()=>M.WorldEditor.open()},{id:`overviewCellsButton`,name:P(`Cell Details`),link:!0,aliases:`cell information`,run:()=>M.CellInfo.open()},{id:`overviewChartsButton`,name:P(`Data Charts`),link:!0,aliases:`statistics graphs`,run:()=>M.ChartsOverview.open()},{id:`addBurgTool`,name:P(`Add Burg`),aliases:`add burgs settlement city town village`,run:()=>M.BurgCreator.toggle()},{id:`addLabel`,name:P(`Add Label`),aliases:`text`,run:()=>M.LabelCreator.toggle()},{id:`addMarker`,name:P(`Add Marker`),aliases:`point of interest`,run:()=>M.MarkerCreator.toggle()},{id:`addRiver`,name:P(`Add River`),aliases:`waterway`,run:()=>M.RiverAutoCreator.toggle()},{id:`drawRiver`,name:P(`Draw River`),aliases:`add waterway manually`,run:()=>M.RiverCreator.open()},{id:`addRoute`,name:P(`Add Route`),aliases:`road trail path`,run:()=>M.RouteCreator.open()},{id:`selectHeightmap`,name:P(`Select Heightmap Template`),aliases:`precreated generation options`,run:()=>M.HeightmapSelection.open()},{id:`openSubmapTool`,name:P(`Create Submap`),aliases:`generate region`,run:()=>M.SubmapTool.open()},{id:`openTransformTool`,name:P(`Transform Map`),aliases:`rotate resize`,run:()=>M.TransformTool.open()},{id:`openWrapTool`,name:P(`Wrap Tool`),link:!0,aliases:`reshape cells brush`,run:()=>M.WrapTool.open()},{id:`openMinimapButton`,name:P(`Minimap`),link:!0,aliases:`navigation`,run:()=>M.Minimap.open()},{id:`viewMesh`,name:P(`3D Preview`),link:!0,aliases:`view mode mesh`,run:()=>M.View3d.open(`viewMesh`)},{id:`viewGlobe`,name:P(`Open Globe View`),link:!0,aliases:`view mode planet`,run:()=>M.View3d.open(`viewGlobe`)},{id:`showStatesChart`,name:P(`States bubble chart`),link:!0,aliases:`countries kingdoms area population bubble`,run:()=>M.StatesOverview.showChart()},{id:`showProvincesChart`,name:P(`Provinces chart`),link:!0,aliases:`territories area population treemap`,run:()=>M.ProvincesEditor.showChart()},{id:`showBurgsChart`,name:P(`Burgs bubble chart`),link:!0,aliases:`settlements cities population bubble`,run:()=>M.BurgsOverview.showChart()},{id:`showCulturesHierarchy`,name:P(`Cultures tree`),link:!0,aliases:`people origins tree`,run:()=>M.CulturesEditor.showHierarchy()},{id:`showReligionsHierarchy`,name:P(`Religions tree`),link:!0,aliases:`faith beliefs origins tree`,run:()=>M.ReligionsEditor.showHierarchy()},{id:`regenerateStates`,name:`${P(`Regenerate`)}: ${P(`States`)}`,aliases:`generate countries kingdoms`,run:()=>c6(`regenerateStates`,_6)},{id:`regenerateProvinces`,name:`${P(`Regenerate`)}: ${P(`Provinces`)}`,link:!0,aliases:`generate counties`,run:()=>M.ProvincesRegeneration.open()},{id:`regenerateBurgs`,name:`${P(`Regenerate`)}: ${P(`Burgs`)}`,aliases:`generate settlements cities towns`,run:()=>c6(`regenerateBurgs`,eb)},{id:`regenerateCultures`,name:`${P(`Regenerate`)}: ${P(`Cultures`)}`,aliases:`generate people`,run:()=>c6(`regenerateCultures`,ib)},{id:`regenerateReligions`,name:`${P(`Regenerate`)}: ${P(`Religions`)}`,aliases:`generate faith`,run:()=>c6(`regenerateReligions`,rb)},{id:`regenerateRivers`,name:`${P(`Regenerate`)}: ${P(`Rivers`)}`,aliases:`generate waterways`,run:()=>c6(`regenerateRivers`,h6)},{id:`regenerateRoutes`,name:`${P(`Regenerate`)}: ${P(`Routes`)}`,aliases:`generate roads`,run:()=>c6(`regenerateRoutes`,m6)},{id:`regenerateStateLabels`,name:`${P(`Regenerate`)}: ${P(`State Labels`)}`,aliases:`generate text placement`,run:()=>c6(`regenerateStateLabels`,f6)},{id:`regenerateReliefIcons`,name:`${P(`Regenerate`)}: ${P(`Relief`)}`,aliases:`generate mountains forests`,run:()=>c6(`regenerateReliefIcons`,p6)},{id:`regenerateEmblems`,name:`${P(`Regenerate`)}: ${P(`Emblems`)}`,aliases:`generate heraldry`,run:()=>c6(`regenerateEmblems`,nb)},{id:`regenerateMarkers`,name:`${P(`Regenerate`)}: ${P(`Markers`)}`,link:!0,aliases:`generate points of interest settings configure multiplier`,run:()=>M.MarkersSettings.open()},{id:`regenerateZones`,name:`${P(`Regenerate`)}: ${P(`Zones`)}`,aliases:`generate regions`,run:e=>c6(`regenerateZones`,()=>function(e){function t(e){rd.regenerate(e),n_(),R.draw(`zones`,`goods`)}!e||!oa(e)?t(x(1,.5,.6,5,2)):W.prompt(P(`Please provide zones number multiplier`),{default:1,step:.01,min:0,max:100},e=>t(e))}(e))},{id:`regenerateMilitary`,name:`${P(`Regenerate`)}: ${P(`Military`)}`,aliases:`generate armies regiments`,run:()=>d6()},{id:`regeneratePopulation`,name:`${P(`Regenerate`)}: ${P(`Population`)}`,aliases:`generate people`,run:()=>c6(`regeneratePopulation`,g6)},{id:`regenerateEconomy`,name:`${P(`Regenerate`)}: ${P(`Economy`)}`,aliases:`generate goods resources deposits markets production trade`,run:()=>u6([`production`])},{id:`regenerateIce`,name:`${P(`Regenerate`)}: ${P(`Ice`)}`,aliases:`generate glaciers icebergs`,run:()=>c6(`regenerateIce`,ab)},{id:`zoomReset`,name:P(`Reset Zoom`),aliases:`fit view whole map`,run:()=>J.reset(1e3)},{id:`zoomIn`,name:P(`Zoom In`),aliases:`view closer`,run:()=>J.scaleBy(1.2)},{id:`zoomOut`,name:P(`Zoom Out`),aliases:`view farther`,run:()=>J.scaleBy(.8)},{id:`toggleOptions`,name:P(`Toggle Menu`),aliases:`options panel show hide`,run:()=>u3()},{id:`layersTab`,name:P(`Layers Tab`),link:!0,aliases:`menu panel`,run:()=>d3(`layersTab`)},{id:`styleTab`,name:P(`Style Tab`),link:!0,aliases:`menu panel editor`,run:()=>d3(`styleTab`)},{id:`optionsTab`,name:P(`Options Tab`),link:!0,aliases:`menu panel settings`,run:()=>d3(`optionsTab`)},{id:`toolsTab`,name:P(`Tools Tab`),link:!0,aliases:`menu panel`,run:()=>d3(`toolsTab`)},{id:`aboutTab`,name:P(`About Tab`),link:!0,aliases:`menu panel info credits`,run:()=>d3(`aboutTab`)},{id:`exportSvg`,name:P(`Export as SVG`),aliases:`download vector image`,run:()=>K.ExportMap.exportToSvg()},{id:`exportPng`,name:P(`Export as PNG`),aliases:`download image`,run:()=>K.ExportMap.exportToPng()},{id:`exportJpeg`,name:P(`Export as JPEG`),aliases:`download image`,run:()=>K.ExportMap.exportToJpeg()},{id:`exportTiles`,name:P(`Export as PNG Tiles`),aliases:`download zip`,run:()=>p4()},{id:`exportAtlasPage`,name:P(`Export Atlas page`),link:!0,aliases:`export download print pdf state province burg sheet`,run:()=>M.AtlasExporter.open()},{id:`exportJsonFull`,name:`${P(`Export to JSON`)}: ${P(`Full`)}`,aliases:`download data`,run:()=>K.ExportJson.exportToJson(`Full`)},{id:`exportJsonMinimal`,name:`${P(`Export to JSON`)}: ${P(`Minimal`)}`,aliases:`download data`,run:()=>K.ExportJson.exportToJson(`Minimal`)},{id:`exportJsonPackCells`,name:`${P(`Export to JSON`)}: ${P(`Pack cells`)}`,aliases:`download data`,run:()=>K.ExportJson.exportToJson(`PackCells`)},{id:`exportJsonGridCells`,name:`${P(`Export to JSON`)}: ${P(`Grid cells`)}`,aliases:`download data`,run:()=>K.ExportJson.exportToJson(`GridCells`)},{id:`exportGeoJsonCells`,name:`${P(`Export to GeoJSON`)}: ${P(`Cells`)}`,aliases:`download gis`,run:()=>K.ExportMap.saveGeoJsonCells()},{id:`exportGeoJsonRoutes`,name:`${P(`Export to GeoJSON`)}: ${P(`Routes`)}`,aliases:`download gis`,run:()=>K.ExportMap.saveGeoJsonRoutes()},{id:`exportGeoJsonRivers`,name:`${P(`Export to GeoJSON`)}: ${P(`Rivers`)}`,aliases:`download gis`,run:()=>K.ExportMap.saveGeoJsonRivers()},{id:`exportGeoJsonMarkers`,name:`${P(`Export to GeoJSON`)}: ${P(`Markers`)}`,aliases:`download gis`,run:()=>K.ExportMap.saveGeoJsonMarkers()},{id:`exportGeoJsonZones`,name:`${P(`Export to GeoJSON`)}: ${P(`Zones`)}`,aliases:`download gis`,run:()=>K.ExportMap.saveGeoJsonZones()},{id:`exportCsvBurgs`,name:`${P(`Export to CSV`)}: ${P(`Burgs`)}`,aliases:`download table settlements cities towns`,run:()=>M.BurgsOverview.exportCsv()},{id:`exportCsvBiomes`,name:`${P(`Export to CSV`)}: ${P(`Biomes`)}`,aliases:`download table environment terrain`,run:()=>M.BiomesEditor.exportCsv()},{id:`exportCsvChronicle`,name:`${P(`Export to CSV`)}: ${P(`Chronicle`)}`,aliases:`download table history events wars battles`,run:()=>M.Chronicle.exportCsv()},{id:`exportCsvRelations`,name:`${P(`Export to CSV`)}: ${P(`Relations`)}`,aliases:`download table diplomacy matrix`,run:()=>M.DiplomacyOverview.exportCsv()},{id:`exportCsvGoods`,name:`${P(`Export to CSV`)}: ${P(`Goods`)}`,aliases:`download table resources economy`,run:()=>M.GoodsEditor.exportCsv()},{id:`exportCsvMarkers`,name:`${P(`Export to CSV`)}: ${P(`Markers`)}`,aliases:`download table points of interest`,run:()=>M.MarkersOverview.exportCsv()},{id:`exportCsvMarkets`,name:`${P(`Export to CSV`)}: ${P(`Markets`)}`,aliases:`download table economy trade`,run:()=>M.MarketsOverview.exportCsv()},{id:`exportCsvMilitary`,name:`${P(`Export to CSV`)}: ${P(`Military`)}`,aliases:`download table armies forces`,run:()=>M.MilitaryOverview.exportCsv()},{id:`exportCsvRegiments`,name:`${P(`Export to CSV`)}: ${P(`Regiments`)}`,aliases:`download table military armies`,run:()=>M.RegimentsOverview.exportCsv()},{id:`exportCsvNotes`,name:`${P(`Export to CSV`)}: ${P(`Notes`)}`,aliases:`download table lore legends descriptions`,run:()=>M.NotesEditor.exportCsv()},{id:`exportCsvZones`,name:`${P(`Export to CSV`)}: ${P(`Zones`)}`,aliases:`download table areas regions`,run:()=>M.ZonesEditor.exportCsv()},{id:`showInfo`,name:P(`Show App Info`),link:!0,aliases:`about version help`,run:()=>(W.message({message:_2(),title:document.title,width:`28em`}),void 0)},{id:`getApp`,name:P(`Get Desktop App`),aliases:`install download electron`,run:()=>K.AppOffer.open()},{id:`toggleSaveReminder`,name:P(`Toggle Save Reminder`),aliases:`autosave notification`,run:()=>tg()},{id:`optionsReset`,name:P(`Reset Options`),aliases:`restore defaults clear cache reload`,run:()=>to()},{id:`savePresetButton`,name:P(`Save Layers Preset`),aliases:`displayed layers`,run:()=>n6()},...Object.entries(gl).map(([e,t])=>({id:`preset:${e}`,name:P(`Apply Layers Preset: {{- preset}}`,{preset:t}),aliases:`layers preset show`,run:()=>t6(e)})),...[...fl].map(([e,t])=>({id:`layer:${e}`,name:P(`Toggle {{- layer}}`,{layer:t.label}),aliases:`layer visibility show hide`,layer:e,run:()=>R.toggle(e)}))];function a6(e){let t=e.trim();return t.includes(`?`)||/^(how|what|why|where|when|which|who|can|could|should|is|are|do|does|did|will|would)\s+\S/i.test(t)}async function o6(e){await e(),t_(),n_()}var s6=(e=``,t=``)=>`<div style="display: flex; flex-direction: column; gap: 0.6em;">
    <div>${P(`Regeneration will remove all the custom changes for the element.`)}</div>
    ${e}
    <div>${P(`Are you sure you want to proceed?`)}</div>
    ${t}
  </div>`;function c6(e,t){let n=`regenerateDontAsk-${e}`;if(sessionStorage.getItem(n))return void o6(t);let r=()=>{H(`regenerateDontAsk`)?.checked&&sessionStorage.setItem(n,`true`)};W.confirm({title:P(`Regenerate element`),message:s6(``,`<div>
        ${au(`regenerateDontAsk`,`<i>${P(`Do not ask again`)}</i>`)}
      </div>`),confirm:P(`Proceed`),onConfirm:()=>{r(),o6(t)}})}var l6=[`restore`,`deposits`,`markets`,`territories`,`production`];function u6(e){let t={restore:P(`Restore default goods`),deposits:P(`Regenerate good deposits`),markets:P(`Regenerate markets`),territories:P(`Regenerate market areas`),production:P(`Regenerate production and trade deals`)},n=e=>U(`regeneratePart-${e}`);W.confirm({title:P(`Economy Regeneration`),message:s6(`<div style="display: flex; flex-direction: column; gap: 0.3em;">${l6.map(n=>`<div>
      ${au(`regeneratePart-${n}`,t[n],e.includes(n)?`checked`:``)}
    </div>`).join(``)}</div>`),confirm:P(`Proceed`),onConfirm:()=>o6(()=>tb(new Set(l6.filter(e=>n(e).checked))))});for(let[t,r]of[[`restore`,`deposits`],[`markets`,`territories`]]){let i=n(t),a=n(r),o=()=>{a.checked=i.checked||e.includes(r),a.disabled=i.checked};i.addEventListener(`change`,o),o()}}function d6({units:e,stateId:t}={}){let n=t?pack.states[t]:void 0,r=n?[n.i]:void 0,i=e=>()=>o6(()=>{e(),H(`regimentEditor`)&&W.close(`regimentEditor`),R.draw(`military`)}),a=[{label:P(`Update`),tip:P(`Update troop numbers in existing regiments. New regiments form only where a state has none nearby`),onClick:i(()=>hs.raiseUnits(e??options.map.military.units.map(({name:e})=>e),r))},{label:P(`Regenerate`),tip:P(`Regenerate regiments from scratch. Manual changes to them will be lost`),onClick:i(()=>hs.regenerate(r))},e?{label:P(`Keep`),tip:P(`Change nothing now. The new settings apply at the next recalculation`)}:{label:P(`Cancel`),tip:``}],o=e?P(`Units are saved. Troops of changed units are not updated yet: {{units}}`,{units:e.join(`, `)}):n?P(`Recalculate military forces of {{state}}?`,{state:F(n.name)}):P(`Are you sure you want to recalculate military forces for all states?`);W.message({title:P(`Recalculate military`),message:[o,...a.filter(({tip:e})=>e).map(({label:e,tip:t})=>`<b>${e}</b>: ${t}`)].join(`<br><br>`),width:`32em`,buttons:a})}function f6(){for(let e of pack.states)e.i&&!e.removed&&e.label&&delete e.label;R.draw(`labels`)}function p6(){ht.generate(),R.draw(`relief`)}function m6(){E.regenerate(),R.draw(`routes`,`goods`,`trade`)}function h6(){o.regenerate(),gn.syncPorts(),E.sync(),R.draw(`rivers`,`burgIcons`)}function g6(){pn.regenerate(),b.collectStatistics(),R.draw(`population`,`goods`)}function _6(){let{warning:e,error:t}=b.regenerate();if(t)return void G(t,`error`);e&&G(e,`warn`),es.regenerate(),hs.regenerate(),pi(),R.draw(`states`,`borders`,`provinces`,`labels`,`burgIcons`,`military`,`markets`,`goods`,`trade`,`emblems`)}function eb(){gn.regenerate(),b.collectStatistics(),nt.regenerate(),es.regenerate(),R.draw(`burgIcons`,`labels`,`routes`,`population`,`markets`,`goods`,`trade`,`emblems`)}function tb(e){let t=e.has(`restore`);if(t){let e=options.map.goods.map(e=>e.i);A.restoreDefaults(),D.save(),b.pruneTariffs({goods:e.filter(e=>!A.get(e))}),A.generate()}else e.has(`deposits`)&&A.regenerate();let n=e.has(`markets`);n?nt.regenerate():e.has(`territories`)&&nt.expand(),e.has(`production`)?es.regenerate():(t||n)&&es.clear(),R.draw(`markets`,`goods`,`trade`)}function nb(){an.regenerate(),R.draw(`emblems`)}function rb(){pd.regenerate(),R.draw(`religions`,`goods`)}async function ib(){ct.regenerate(),await ft.loadUsed(),ct.defineNames(),R.draw(`cultures`,`goods`)}function ab(){ds.regenerate(),R.draw(`ice`)}var ob=`
  <div class="separator">${P(`Edit`)}</div>
  <div class="grid">
    <button id="editBiomesButton" data-tip="${P(`Biomes Editor`)}" data-shortcut="Shift + B">
      ${P(`Biomes`)}
    </button>
    <button id="overviewBurgsButton" data-tip="${P(`Burgs Overview`)}" data-shortcut="Shift + T">
      ${P(`Burgs`)}
    </button>
    <button
      id="editCoastlineSettings"
      data-tip="${P(`Coastline Settings`)}"
    >
      ${P(`Coastlines`)}
    </button>
    <button id="editClimateButton" data-tip="${P(`Climate Editor`)}">
      ${P(`Climate`)}
    </button>
    <button id="openChronicleButton" data-tip="${P(`Chronicle: events history`)}">
      ${P(`Chronicle`)}
    </button>
    <button id="editCulturesButton" data-tip="${P(`Cultures Editor`)}" data-shortcut="Shift + C">
      ${P(`Cultures`)}
    </button>
    <button id="editDevelopmentButton" data-tip="${P(`Development Editor`)}" data-shortcut="Shift + X">
      ${P(`Development`)}
    </button>
    <button
      id="editDiplomacyButton"
      data-tip="${P(`Diplomacy Overview`)}"
      data-shortcut="Shift + D"
    >
      ${P(`Diplomacy`)}
    </button>
    <button id="editEmblemButton" data-tip="${P(`Edit Emblem`)}" data-shortcut="Shift + Y">
      ${P(`Emblems`)}
    </button>
    <button id="overviewFeaturesButton" data-tip="${P(`Geographical Features Overview`)}" data-shortcut="Shift + F">
      ${P(`Features`)}
    </button>
    <button id="editGoods" data-tip="${P(`Goods Editor`)}" data-shortcut="Shift + G">${P(`Goods`)}</button>
    <button
      id="editHeightmapButton"
      data-tip="${P(`Click to open Heightmap customization menu`)}"
      data-shortcut="Shift + H"
    >
      ${P(`Heightmap`)}
    </button>
    <button id="overviewKoppenButton" data-tip="${P(`Köppen Classes Overview`)}">${P(`Köppen`)}</button>
    <button id="overviewMarkersButton" data-tip="${P(`Markers Overview`)}" data-shortcut="Shift + K">
      ${P(`Markers`)}
    </button>
    <button id="overviewMarketsButton" data-tip="${P(`Markets Overview`)}">
      ${P(`Markets`)}
    </button>
    <button id="editMeasurersButton" data-tip="${P(`Measurers Editor`)}" data-shortcut="Shift + =">
      ${P(`Measurers`)}
    </button>
    <button id="overviewLabelsButton" data-tip="${P(`Labels Overview`)}" data-shortcut="Shift + L">
      ${P(`Labels`)}
    </button>
    <button
      id="overviewMilitaryButton"
      data-tip="${P(`Military Overview`)}"
      data-shortcut="Shift + M"
    >
      ${P(`Military`)}
    </button>
    <button id="editNamesBaseButton" data-tip="${P(`Namesbases Overview`)}" data-shortcut="Shift + N">
      ${P(`Namesbase`)}
    </button>
    <button id="editNotesButton" data-tip="${P(`Notes Editor`)}" data-shortcut="Shift + O">${P(`Notes`)}</button>
    <button id="editProvincesButton" data-tip="${P(`Provinces Editor`)}" data-shortcut="Shift + P">
      ${P(`Provinces`)}
    </button>
    <button id="editReligions" data-tip="${P(`Religions Editor`)}" data-shortcut="Shift + R">
      ${P(`Religions`)}
    </button>
    <button id="overviewRiversButton" data-tip="${P(`Rivers Overview`)}" data-shortcut="Shift + V">
      ${P(`Rivers`)}
    </button>
    <button id="overviewRoutesButton" data-tip="${P(`Routes Overview`)}" data-shortcut="Shift + U">
      ${P(`Routes`)}
    </button>
    <button id="overviewJourneysButton" data-tip="${P(`Journeys Overview`)}" data-shortcut="Shift + J">
      ${P(`Journeys`)}
    </button>
    <button id="editStatesButton" data-tip="${P(`States Overview`)}" data-shortcut="Shift + S">
      ${P(`States`)}
    </button>
    <button id="editTradeAnimationButton" data-tip="${P(`Trade Animation Editor`)}">
      ${P(`Trade`)}
    </button>
    <button id="editUnitsButton" data-tip="${P(`Units Editor`)}" data-shortcut="Shift + Q">${P(`Units`)}</button>
    <button id="editWorldButton" data-tip="${P(`World Editor`)}">${P(`World`)}</button>
    <button id="editZonesButton" data-tip="${P(`Zones Editor`)}" data-shortcut="Shift + Z">${P(`Zones`)}</button>
  </div>
  <div class="separator">${P(`Regenerate`)}</div>
  <div id="regenerateFeature" class="grid">
    <button
      id="regenerateBurgs"
      data-tip="${I(P(`Click to regenerate all unlocked burgs and routes, then markets and production`),P(`States will remain as they are`),P(`Note: burgs are only generated in populated areas with culture assigned`))}"
    >
      ${P(`Burgs`)}
    </button>
    <button id="regenerateCultures" data-tip="${P(`Click to regenerate non-locked cultures`)}">${P(`Cultures`)}</button>
    <button
      id="regenerateEconomy"
      data-tip="${P(`Open regeneration dialog`)}"
    >
      ${P(`Economy`)}
    </button>
    <button id="regenerateEmblems" data-tip="${P(`Click to regenerate all emblems`)}">${P(`Emblems`)}</button>
    <button id="regenerateIce" data-tip="${P(`Click to regenerate icebergs and glaciers`)}">${P(`Ice`)}</button>
    <button
      id="regenerateStateLabels"
      data-tip="${P(`Click to update state labels placement based on current borders`)}"
    >
      ${P(`State Labels`)}
    </button>
    <button id="regenerateMarkers" data-tip="${P(`Click to configure markers generation and regenerate unlocked markers`)}">
      ${P(`Markers`)}
    </button>
    <button
      id="regenerateMilitary"
      data-tip="${P(`Recalculate military forces based on current options`)}"
    >
      ${P(`Military`)}
    </button>
    <button id="regeneratePopulation" data-tip="${P(`Click to recalculate rural and urban population`)}">
      ${P(`Population`)}
    </button>
    <button
      id="regenerateProvinces"
      data-tip="${I(P(`Click to select states and regenerate their non-locked provinces`),P(`States will remain as they are`))}"
    >
      ${P(`Provinces`)}
    </button>
    <button
      id="regenerateReliefIcons"
      data-tip="${P(`Click to regenerate all relief icons based on current cell biome and elevation`)}"
    >
      ${P(`Relief`)}
    </button>
    <button id="regenerateReligions" data-tip="${P(`Click to regenerate non-locked religions`)}">${P(`Religions`)}</button>
    <button id="regenerateRivers" data-tip="${P(`Click to regenerate all rivers (restore default state)`)}">
      ${P(`Rivers`)}
    </button>
    <button id="regenerateRoutes" data-tip="${P(`Click to regenerate all unlocked routes`)}">${P(`Routes`)}</button>
    <button
      id="regenerateStates"
      data-tip="${P(`Click to regenerate non-locked states. Emblems, military forces and production will be regenerated as well, burgs will remain as they are, but capitals will be different`)}"
    >
      ${P(`States`)}
    </button>
    <button
      id="regenerateZones"
      data-tip="${P(`Click to regenerate zones. Hold Ctrl and click to set zones number multiplier`)}"
    >
      ${P(`Zones`)}
    </button>
  </div>
  <div class="separator">${P(`Add`)}</div>
  <div id="addFeature" class="grid">
    <button
      id="addBurgTool"
      data-tip="${I(P(`Click on map to place a burg`),P(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 1"
    >
      ${P(`Burg`)}
    </button>
    <button
      id="addLabel"
      data-tip="${I(P(`Click on map to place label`),P(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 2"
    >
      ${P(`Label`)}
    </button>
    <button
      id="addMarker"
      data-tip="${I(P(`Click on map to place a marker`),P(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 3"
    >
      ${P(`Marker`)}
    </button>
    <input type="hidden" id="addedMarkerType" name="addedMarkerType" value="" />
    <button
      id="addRiver"
      data-tip="${I(P(`Click on map to place a river`),P(`Hold Shift to add multiple`))}"
      data-shortcut="Shift + 4"
    >
      ${P(`River`)}
    </button>
    <button id="addRoute" data-tip="${P(`Open route creation dialog`)}" data-shortcut="Shift + 5">${P(`Route`)}</button>
  </div>
  <div class="separator">${P(`Show`)}</div>
  <div class="grid">
    <button id="overviewCellsButton" data-tip="${P(`Cell Details`)}" data-shortcut="Shift + E">
      ${P(`Cells`)}
    </button>
    <button
      id="overviewChartsButton"
      data-tip="${P(`Data Charts`)}"
      data-shortcut="Shift + A"
    >
      ${P(`Charts`)}
    </button>
    <button id="openMinimapButton" data-tip="${P(`Click to open minimap overview. Click minimap to center view`)}">
      ${P(`Minimap`)}
    </button>
  </div>
  <div class="separator">${P(`Create`)}</div>
  <div class="grid">
    <button id="openSubmapTool" data-tip="${P(`Click to generate a submap from the current viewport`)}">${P(`Submap`)}</button>
    <button id="openTransformTool" data-tip="${P(`Click to transform the map`)}">${P(`Transform`)}</button>
    <button id="openWrapTool" data-tip="${P(`Adjust cell shapes with a brush`)}">${P(`Wrap`)}</button>
  </div>
`;U(`toolsContent`).innerHTML=ob,U(`toolsContent`).addEventListener(`click`,e=>{if(options.app.mode)return G(P(`Exit customization mode first`),`error`);if(!(e instanceof MouseEvent)||!(e.target instanceof HTMLElement)||e.target.tagName!==`BUTTON`)return;let t=i6.find(t=>t.id===e.target.id);t&&t.run(e)});var sb=`ken burgan
Sera's Nafitlaan
Richard Rogers
Hylobate
Colin deSousa
Aurelia De La Silla
Maciej Kontny
Ricky L Cain
Iggyflare
Garrett Renner
Michael Harris
Joshua Maly
Nigel Guest
Theo Hodges
BERTHEAS Frédéric
lilMoni
Δημήτρης Μάρκογιαννακης
Lee S.
Chris Dibbs
jarrad tait
Jacen Solo
Hannes Rotestam
Preston Hicks
Лонгин
Will Fink
ControlFreq
IllAngel
John Giardina
Thiago Prado
Zhang Dijon
NoBurny
thibault tersinet
scarletsky 
Nich Smith
Omegus
Karl Abrahamsson
Sara Fernandes
peetey897
Cooper Janse
G F
Glen Aultman-Bettridge
Nathan Rogers
Benjamin Mock
CadmiumMan 
Kirk Edwards
Leigh G
Thom Colyer
Frederik
C pstj
Zachary Pecora
Trevor D'Arcey
Ryan Gauvin
Shawn Moore
Jim Channon
Kyarou
Actual_Dio
Jim B Johnson
Robert Rinne
Zion 
Kenji Yamada
DerWolf 
RLKZ1022
Neyimadd
Aaron Blair
Mira Cyr
Bird Law Expert
S A Rudy
Sam Spoerle
angel carrillo
Alden Z
Holly Loveless
Sea Wolf
Atenfox 
Cyberate
E. Jason Davis
Caro Lyns
David Kaul
Charlotte Wiland
Kyle Barrett
Ian Grau-Fay
cameron cannon
RedSpaz
John Wick
Randy Ross
Rita
Ele
Johnathan Xavier Hutchinson
Andrew Stein
Ghettov Milan
Malke
TameMoon
Daniel Cooper
Markus Peham
The Next Level
Alexander Whittaker
Sidr Dim
William Markus
Jordan
Pleaseworkforonce 
Damon Gallaty
Trentin Bergeron
Emarandzeb
Laulajatar
Dale McBane
Chris Kohut
Preston Mitchell
Andrew Kircher
Frank Fewkes
Moist mongol
Joshua Xiong
Jan Bundesmann
www15o
Game Master Pro
jason baldrick
Exp1nt
w 
Shubham Jakhotiya
Braxton Istace
LesterThePossum
Rurikid
ojacid .
james 
A Patreon of the Ahts
BigE0021
Angelique Badger
Jonathan Williams
AntiBlock 
Redsauz
Florian Kelber
John Patrick Callahan Jr
Alexandra Vesey
Bas Kroot
Dzmitry Malyshau
PedanticSteve
Josh Wren
BLRageQuit
Dario Spadavecchia
Neutrix 
Markell
Rocky
Robert Landry
Skylar Mangum-Turner
Nick Mowry
Anjen Pai
Hope You're Well
Alexandre Boivin
Racussa
Mike Conley
Karen Blythe
Mark Sprietsma
Xavier privé
Tommy Mayfield
Václav Švec
Binks
Mackenzie 
Linn Browning
Writer's Consultant Page by George J.Lekkas
Andrew Hines
Wexxler 
Jason Matthew Wuerfel
Milo Cohen
Alan Buehne
Dominick Ormsby
Espen Sæverud
Rasmus Legêne
rbbalderama
Nobody679
Prince of Morgoth
Jaryd Armstrong
Gary Smith
ThyHolyDevil
良义 金
Andrew Pirkola
Dig
Chris Gray
Tyshaun Wise
Phoenix
Ethan Cook
Jordan Bellah
Petro Lombaard
Kass Frisson
Lazer Elf
Gavin Madrigal
Rox
PinkEvil
Martin Lorber
Emanuel Pietri
Alex Beard
Jeffrey Henning
Eric Alexander Cartaya
Dust Bunny
GameNight 
Beingus
Crys Cain
Lon Varnadore
Thomas Mortensen Hansen
Drinarius
Ed Wright
Adrian Wright
Zklaus 
Chris Bloom
PlayByMail.Net
Maxim Lowe
Aquelion
Tiber
Daydream1013
Page One Project
Clonetone
Egoensis 
Brad Wardell
Heaven N Lee
BarnabyJones
Paul Ingram
Lance Saba
Chad Riley
Austin
Rowland Kingman
Decimus Vitalis
Grayson McClead
Battleturtle1
Kristin Chernoff
Justin Mcclain
Patrick Jones
Esther Busch
Chance Mena
JimmyTheBob
Antiroo 
Dalton Clark
Guilherme Aguiar
Simon Drapeau
Akirsop
Radovan Zapletal
Vanessa Anjos
Rikard Wolff
Justa Badge
teco 47
Jake
Miguel Alejandro
Blargh Blarghmoomoo
Jakob Siegel
Grant A. Murray
Jarno Hallikainen
Jan Ka
Joshua Vaught
MaxOliver 
WarWizardGames
Evan-DiLeo 
Eric Moore
Kyle S
Alex Debus
Uniquenameosaurus 
Dean Dunakin
Jack 
Bryan Brake
McNeil Atticus Inksmudge
Char 
Tom Van Orden jr
Kendall Patterson
Akylos 
Barna Csíkos
Nicholas Grabstas
OldFarkas
Riley Seaman
Daniel Gill
Kyle Robertson
Natasha Taylor
Pierrick Bertrand
Jared.K
Dylan Devenny
logic_error
SashaTK
Steve Johnson
MontyBoosh 
Achillain 
Jaden 
Vito Martono
Thirty-OneR 
Eric Foley
ThatGuyGW 
Dee Chiu
James H. Anthony
Kevin Cossutta
MadNomadMedia
Darinius Dragonclaw Studios
Tsahyla (Triston Lightyear)
Christopher Whitney
María Martín López
Annie Rishor
Aram Sabatés
Jeppe Skov Jensen
Martin Seeger
Oneiris (Oni)
EternalDeiwos
Richard Keating
StroboWolf 
Rick Falkvinge
Zewen Senpai
Adam Butler
Kassidy 
Sadie Blackthorne
ErrorForever 
Seth Fusion
Gus 
Paul 
Lucid 
Allen Varney
Hannah May
Sankroh
Eliot Miller
Detocroix 
Meg Ziegler
rob bee
Anoplexian 
Marten F
Erin D. Smale
Johnpaul Morrow
Roekai 
Drunken_Legends 
Jesse Holmes
Maxwell Hill
Jan Dvořák
SirTobit 
G0atfather
Allen S. Rout
Pippa Mitchell
Austin Miller
Caner Oleas Pekgönenç
Alison Bull Bear
Bradley Edwards
Tertiary 
Daniel
Joshua E Goodwin
Shaun Alexander
Ryan Lege
Myrrhlin
Jesper Cockx
Noirbard 
Dice
Brian Drennen
Giant Monster Games
Reya C.
Krk
Endwords 
Jacob Harrington
RK
Michael Greiner
Steven Bennett
Brice Moss
Whakomatic x
Stephen Herron
kosmobius
ZizRenanim
Barished 
Maur Razimtheth
Aaron bateson
Diklyquill
Shawn Taylor
Brady R Rathbun
FlippantFeline 
Shadow
J 
Tamashi Toh
Huw Williams
Graves
ShadeByTheSea
The Dungeon Masters
Valerie Elise
Empi3
William Pucs
Michael Carmody
Marco Veldman
naikibens220
Jordon Phillips
_gfx_ 
F. Casanova
Jared McDaris
BlastWind 
Taldonix
Connor McMartin
Nexoness 
Guy 
Maggie 
AdvancedAzrielAngel
Alfred García
Norbert Žigmund
Jennifer
Titanium Tomes
John Ackley
Invad3r233
Jonathan Killstring
Jessica Thomas
Nikita Kondratjuks
Steve Hyatt
PoliticsBuff 
Ian arless
Karnat 
Hilton Williams
Kevin 
Katharina Haase
Hisham Bedri
Bird
JOSHUA QUALTIERI
Preston Brooks
Troy Schuler
DerGeisterbär 
L. V. Werneck
Marcus Hellyrr
yami
Daniel Eric Crosby
Augusto Chiarle
Doug Churchman
David Roza
Alexander Thomas
Ashley Wilson-Savoury
Nathan L Myers
Theresa Walsh
JP Roberts III
William Henry
OldbeanOldboy
Javasharp
Diagonath 
Gun Metal Games
Scott Marner
Alloyed Clavicle
Valerii Matskevych
Spencer Sherman
Nolan Moore
James Schellenger
Pat 
Dino Princip
Shawn Spencer
Timothée CALLET
KC138
Nylian 
Kate 
Markus Finster
CanadianGold 
AstralJacks 
Keith Marshall
Scott Davis
Joseph Miranda
Shaptarshi Joarder
Branndon
EP
Johan Fröberg
Sasquatch 
Chase Mayers
Sizz_TV 
Ryan Westcott
Nathan Mitchell
Curt Flood
Mikey 
E.M. White
Billy 
Vlad Tomash
Xariun
Luke Nelson
W Maxwell Cassity-Guilliom
Marty H
Aaron Meyer
Max Amillios
chris 
cyninge 
Omegavoid 
Fritjof Olsson
Crazypedia 
Duncan Thomson
William Merriott
Gold Tamarin
Lhoris 
Jonathan
Jon
Massimo Vella
Feuver 
aymeric 
Eric Schumann
Rei 
Fondue 
Paavi1
Wil Sisney
David Patterson
L
Justin Scheffers
Commieboo
Garrison Wood
Emsiron
Frosty
John Joseph Adams
The_Lone_Wanderer
Andrew Stein
Groonfish
soup
Bruno Haack Vilar
Ian Burke
Tentacle Shogun
Andrew Chandler
Fritz Wulfram
Doom Chupacabra
Zakharov
Dylan Fox
Alfred Piccioni
Avery Vreeland
Kennedy
Zack Wolf
Matjam
Jeff Johnston
Hunter Hawthorne
Sunsette 
Travis Love
Dakian Delomast
Kyle
Davis Walker
Naomi
Clément D
Jake Herr
ReV0LT
Jack Dawson
Queso y Libertad
RadioJay21H
NEO
Crecs
A AASD
Mikhail Ushakov
NoFun
AmbiguousCake
Madeline Naiman
2FingerzDown
Josiah Lulf
Vector Tragedy
yann
Blarghle Hargle
Jelke Boonstra
afistupmabum
Rob Frantz
Driver
Tr4v3l3r
Cooper Cantrell
Maximilien Bouillot
J.E. Ellis
Igor
John Todd
burning.rosary
Shane Roppel
Hank Agrippa
Noah Morris
Phil Karecki
Matthew Jarocki
Lucius Licinius Lucullus
Andrew Haney
Noah Morris
Phil Karecki
Matthew Jarocki
Lucius Licinius Lucullus
Andrew Haney
Jesse Luke
Lord_Luce
Neko no Maigo
Hossyboy 
Yasui Masatake
Jesse Roy
Remain
Douglas Rector
J Clark
Raine Logan
Matty Ice
DieMuetze
Dan Popoli
Marwyn
Kederalia
Whyse Wytch
Elliyevee
James Miller
Pirate Fish
David Leitner
Vyritecht
emre
Don't mail me
Isaac Wooten
MisterPete
Johanna Martin
Marmalade_MacGuffin
James Benware
FortunesFaded
breadsticks
Murderbits
Ben Jones
Marco Faltracco
L
silentArtifact
Keith Potter
Morgan Gilbert
Alengork Gamer
Don Johnson
Mish
effervescent
Trevor Sansom
Eric Christian Berg
Jamin
Aurelia De La Sella
morgan
Barry Gill
Wolf
Titan_650
Sebastian Tampu
dr_not_sam
Mie96
Riley
Amber Davis
tomtom1969vlbg
Eric Knight
Adeline Lefizelier
Jerry Palmer
Colin Lewis
ｌうｃｙ
Peyton
Silvershade
jim8333
Kevin
Jeffrey Brown
Tyler Riggs
Justin Warrington
Sovrynth Systems
Coffee
Justin
Paul Facknitz
William Fichou
Morphine
ussis6nad
Ælyndor
Patrick McEntee
y John
Sean O'Daniels
ShadowMole
FlightlessDutchman
Gawain Yeo
Tom Hollingworth
Scott Gunn
Gabe Hurd
Benjamin Sardinsky
Task_Failer
Gawain Yeo
Tom Hollingworth
Scott Gunn
Gabe Hurd
Benjamin Sardinsky
Task_Failer
Sable Crow
HaginZuria
Conor Pewterbaugh
Warren
f
YeOldeRaven`,cb=`https://github.com/Azgaar/Fantasy-Map-Generator`,lb=`${cb}/wiki`,ub=`
  <div class="aboutActions">
    <button
      id="startTourButton"
      data-tip="${P(`Take an interactive tour of the map generator`)}"
      style="flex: 1; border: 1px solid var(--header);"
    >
      ${P(`Interactive Tour`)}
    </button>
    <button
      id="getAppButton"
      data-tip="${P(`Install the Generator on your computer`)}"
      style="flex: 1; border: 1px solid var(--header);"
    >
      ${P(`Desktop App`)}
    </button>
  </div>
  <p>
    ${I(P(`{{- generator}} is an {{- openSource}} tool by Azgaar and Team.`,{generator:z(cb,P(`Fantasy Map Generator`)),openSource:z(`${cb}/blob/master/LICENSE`,P(`open source`))}),P(`You may use maps as they are, edit them or even create a new map from scratch.`),P(`Check out the {{- quickStart}}, {{- qaa}}, {{- video}} and {{- hotkeys}} for guidance.`,{quickStart:z(`${lb}/Quick-Start-Tutorial`,P(`Quick start tutorial`)),qaa:z(`${lb}/Q&A`,P(`Q&A page`)),video:z(`https://youtube.com/playlist?list=PLtgiuDC8iVR2gIG8zMTRn7T_L0arl9h1C`,P(`Video tutorial`)),hotkeys:z(`${lb}/Hotkeys`,P(`hotkeys`))}))}
  </p>
  <p>
    ${I(P(`Join our {{- discord}} and {{- reddit}} to ask questions, get help and share maps.`,{discord:z(`https://discordapp.com/invite/X7E84HU`,P(`Discord server`)),reddit:z(`https://www.reddit.com/r/FantasyMapGenerator/`,P(`Reddit community`))}),P(`The created maps can be used for free, even for commercial purposes.`))}
  </p>
  <p>
    ${I(P(`The project is under active development.`),P(`Creator and main maintainer: Azgaar.`),P(`To track the development progress see the {{- devboard}}.`,{devboard:z(`https://trello.com/b/7x832DG4/fantasy-map-generator`,P(`devboard`))}),P(`For older versions see the {{- changelog}}.`,{changelog:z(`${lb}/Changelog`,P(`changelog`))}),P(`Please report bugs {{- here}}.`,{here:z(`${cb}/issues`,P(`here`))}),P(`You can also contact me directly via {{- email}}.`,{email:`<a href="mailto:azgaar.fmg@yandex.by" target="_blank">${P(`email`)}</a>`}))}
  </p>
  <div
    style="
      background-color: #e85b46;
      padding: 0.4em;
      width: max-content;
      margin: 0.6em auto 0 auto;
      border: 1px solid #943838;
    "
  >
    <a
      href="https://www.patreon.com/azgaar"
      target="_blank"
      style="color: white; text-decoration: none; font-family: sans-serif"
    >
      <div>
        <div style="width: 0.8em; display: inline-block; padding: 0 0.2em; fill: white">
          <svg viewBox="0 0 569 546">
            <circle cx="362.589996" cy="204.589996" data-fill="1" id="Oval" r="204.589996" />
            <rect data-fill="2" height="545.799988" id="Rectangle" width="100" x="0" y="0" />
          </svg>
        </div>
        ${P(`SUPPORT ON PATREON`)}
      </div>
    </a>
  </div>
  <p>
    ${P(`Thanks for all supporters on {{- patreon}}!`,{patreon:`<a id="supportersLink" data-tip="${P(`Click to see list of supporters`)}">Patreon</a>`})}
  </p>
  <div style="display: flex; justify-content: center; padding: 0.4em; font-family: cursive">
    <a href="https://u24.gov.ua/" style="width: 80%" data-tip="${P(`Support Ukraine`)}" target="_blank">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200">
        <rect width="100%" height="100%" fill="#005bbb"></rect>
        <rect y="50%" width="100%" height="50%" fill="#ffd500"></rect>
        <text x="50%" text-anchor="middle" font-size="5em" y="32%" fill="#f5f5f5">${P(`Support Ukraine`)}</text>
        <text x="50%" text-anchor="middle" font-size="4em" y="78%" fill="#005bdd">u24.gov.ua</text>
      </svg>
    </a>
  </div>
  <div style="text-align: left">
    <p>${P(`Check out our other projects`)}:</p>
    <div>• <a href="https://armoria.azgaarsfmg.com/" target="_blank">Armoria</a>: ${P(`a tool for creating coats of arms`)}</div>
    <div>• <a href="https://deorum.vercel.app" target="_blank">Deorum</a>: ${P(`gallery of fantasy characters`)}</div>
  </div>
  <ul class="share-buttons">
    <li>
      <a
        href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator%2F&quote="
        data-tip="${P(`Share on Facebook`)}"
        target="_blank"
        ><img alt="${P(`Share on Facebook`)}" src="images/Facebook.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="https://twitter.com/intent/tweet?source=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator&text=%23FantasyMapGenerator%0A%0Ahttps%3A//azgaar.github.io/Fantasy-Map-Generator"
        target="_blank"
        data-tip="${P(`Tweet`)}"
        ><img alt="${P(`Tweet`)}" src="images/Twitter.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="http://pinterest.com/pin/create/button/?url=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator"
        target="_blank"
        data-tip="${P(`Pin it`)}"
        ><img alt="${P(`Pin it`)}" src="images/Pinterest.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a
        href="http://www.reddit.com/submit?url=https%3A%2F%2Fazgaar.github.io%2FFantasy-Map-Generator"
        target="_blank"
        data-tip="${P(`Submit to Reddit`)}"
        ><img alt="${P(`Submit to Reddit`)}" src="images/Reddit.png" loading="lazy"
      /></a>
    </li>
    <li>
      <a href="https://discord.gg/X7E84HU" target="_blank" data-tip="${P(`Join Discord server`)}"
        ><img alt="${P(`Join Discord server`)}" src="images/Discord.png" loading="lazy"
      /></a>
    </li>
  </ul>
`;U(`aboutContent`).innerHTML=ub,U(`startTourButton`).addEventListener(`click`,()=>K.UiTour.start()),U(`getAppButton`).addEventListener(`click`,()=>K.AppOffer.open()),U(`supportersLink`).addEventListener(`click`,function(){let e=window.innerWidth<800?2:5,t=sb.split(`
`).sort();W.message({title:P(`Patreon supporters`),width:`min-width`,message:`<ul style="column-count: ${e}; column-gap: 2em">${t.map(e=>`<li>${e}</li>`).join(``)}</ul>`})}),document.addEventListener(`keydown`,function(e){if(!hb())return;let{code:t,ctrlKey:n,metaKey:r,altKey:i,shiftKey:a}=e;(n||r)&&t===`KeyS`?(e.preventDefault(),e.repeat||K.Save.toMachine(a)):(i&&!n&&!a&&e.preventDefault(),n&&[`KeyS`,`KeyC`].includes(t)&&e.preventDefault(),[`F1`,`F2`,`F6`,`F9`,`Tab`].includes(t)&&e.preventDefault(),pb(e)&&e.preventDefault())}),document.addEventListener(`keyup`,function(e){if(!hb()||(e.stopPropagation(),options.map.viewOnly&&!fb(e)))return;let{code:t,key:n,ctrlKey:r,metaKey:i,shiftKey:a,altKey:o}=e,s=r||i||n===`Control`;if(s&&t===`KeyS`)return;let c=(a||n===`Shift`)&&!o,l=o&&(a||n===`Shift`)&&!s,u=_l(t),d=gb();pb(e)?H(`battleRun`)?.click():t===`Space`?mb(e):t===`F1`?K.ReleaseNotes.open():t===`F2`?t0():t===`F6`?K.Save.toStorage():t===`F9`?K.Load.quickLoad():t===`Tab`?u3(e):t===`Escape`?(W.closeAll(void 0,{byEscape:!0}),l3()):t===`Delete`?t8():t===`KeyO`&&H(`canvas3d`)?M.View3d.toggleOptions():s&&t===`KeyQ`?tg():s&&t===`KeyC`?K.Save.toDropbox():s&&t===`KeyZ`?H(`undo`)?.click():s&&t===`KeyY`?H(`redo`)?.click():(c||l)&&t===`KeyH`?M.HeightmapEditor.open():(c||l)&&t===`KeyB`?M.BiomesEditor.open():(c||l)&&t===`KeyS`?M.StatesOverview.open():(c||l)&&t===`KeyP`?M.ProvincesEditor.open():(c||l)&&t===`KeyD`?M.DiplomacyOverview.open():(c||l)&&t===`KeyL`?M.LabelsOverview.open():(c||l)&&t===`KeyC`?M.CulturesEditor.open():(c||l)&&t===`KeyN`?M.NamesbasesOverview.open():(c||l)&&t===`KeyZ`?M.ZonesEditor.open():(c||l)&&t===`KeyR`?M.ReligionsEditor.open():(c||l)&&t===`KeyY`?M.EmblemsEditor.openDefault():(c||l)&&t===`KeyQ`?M.UnitsEditor.open():(c||l)&&t===`KeyO`?M.NotesEditor.open():(c||l)&&t===`KeyA`?M.ChartsOverview.open():(c||l)&&t===`KeyT`?M.BurgsOverview.open():(c||l)&&t===`KeyU`?M.RoutesOverview.open():(c||l)&&t===`KeyF`?M.FeaturesOverview.open():(c||l)&&t===`KeyV`?M.RiversOverview.open():(c||l)&&t===`KeyM`?M.MilitaryOverview.open():(c||l)&&t===`KeyK`?M.MarkersOverview.open():(c||l)&&t===`KeyE`?M.CellInfo.open():(c||l)&&t===`KeyG`?M.GoodsEditor.open():(c||l)&&t===`KeyJ`?M.JourneysOverview.open():(c||l)&&t===`KeyW`?M.WrapTool.open():(c||l)&&t===`KeyX`?M.DevelopmentEditor.open():(c||l)&&t===`Equal`&&!d?M.MeasurersEditor.open():n===`!`?M.BurgCreator.toggle():n===`@`?M.LabelCreator.toggle():n===`#`?M.MarkerCreator.toggle():n===`$`?M.RiverAutoCreator.toggle():n===`%`?M.RouteCreator.open():t===`BracketRight`?e8(t):t===`BracketLeft`&&e8(t)||(u&&(t!==`Equal`||!options.app.mode&&!d)?R.toggle(u):t===`ArrowLeft`?J.panBy(10,0):t===`ArrowRight`?J.panBy(-10,0):t===`ArrowUp`?J.panBy(0,10):t===`ArrowDown`?J.panBy(0,-10):n===`+`||n===`-`||n===`=`?_b(n,d):n===`0`?J.reset(1e3):n===`1`?J.setScale(1):n===`2`?J.setScale(2):n===`3`?J.setScale(3):n===`4`?J.setScale(4):n===`5`?J.setScale(5):n===`6`?J.setScale(6):n===`7`?J.setScale(7):n===`8`?J.setScale(8):n===`9`&&J.setScale(9))});var db=[`Space`,`F1`,`F2`,`F9`,`Tab`,`Escape`,`KeyO`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`];function fb({code:e,key:t,ctrlKey:n,metaKey:r,altKey:i,shiftKey:a}){return n||r||i?!1:db.includes(e)?!0:/^[\d=+-]$/.test(t)?!(a&&e===`Equal`):!a&&!!_l(e)}function pb({code:e,ctrlKey:t,metaKey:n,altKey:r,shiftKey:i}){return e===`Space`&&!t&&!n&&!r&&!i&&W.isOpen(`battleScreen`)}function mb(e){if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||gb())return;let t=document.activeElement;t&&t!==document.body||M.Omnibar.open()}function hb(){let e=document.activeElement,t=e?.tagName,n=e?.contentEditable;return!([`INPUT`,`SELECT`,`TEXTAREA`].includes(t??``)||t===`DIV`&&n===`true`||document.getSelection()?.toString())}function gb(){return[...document.querySelectorAll(`[data-brush-size]`)].find(e=>e.offsetParent)??null}function _b(e,t=gb()){if(t){let n=Number(t.dataset.keyStep)||5,r=e===`-`?-n:n,i=Number(t.getAttribute(`min`))||5,a=Number(t.getAttribute(`max`))||100;t.value=String(fr(+t.value+r,i,a)),t.dispatchEvent(new Event(`input`,{bubbles:!0}));return}let n=e===`+`?1.2:.8;J.scaleBy(n)}function e8(e){return!H(`brushesButtons`)?.querySelector(`button.pressed`)&&!gb()?!1:(_b(e===`BracketLeft`?`-`:`+`),!0)}function t8(){let e=Array.from(document.querySelectorAll(`[role='dialog'] .fastDelete`)).find(e=>e.style.display!==`none`);e&&e.click();let t=Array.from(document.querySelectorAll(`[role='dialog']`)).filter(e=>e.style.display!==`none`);t.length&&t.forEach(e=>{e.querySelectorAll(`button`).forEach(e=>{e.textContent===P(`Remove`)&&e.click()})})}var n8=new WeakMap;function r8(e,t=`${e}Header`){let n=H(t);if(!n)return;let r=s8(n);c8(e,n),o8(n);for(let t of Array.from(n.querySelectorAll(`.sortable`)))t.addEventListener(`click`,()=>a8(e,t));il.onReset(e,`sorting`,()=>{l8(n,r),o8(n)})}function i8(e,t){let n=t.classList.contains(`alphabetically`)?`name`:`number`,r=t.className.includes(`icon-sort`),i=t.className.includes(`-down`)?`-up`:`-down`;!r&&n===`name`&&(i=`-up`);let a=t.parentNode;for(let e of Array.from(a.querySelectorAll(`div.sortable`)))for(let t of Array.from(e.classList))t.includes(`icon-sort`)&&e.classList.remove(t);t.classList.add(`icon-sort-${n}${i}`),function(e,t){let n=s8(t);n&&il.set(e,`sorting`,n)}(e,a)}function a8(e,t){i8(e,t),o8(t.parentNode)}function o8(e){let t=e.querySelector(`div[class*='icon-sort']`);if(!t)return;let n=t.dataset.sortby,r=t.classList.contains(`alphabetically`),i=t.className.includes(`-down`)?-1:1,a=e.nextElementSibling;Array.from(a.children).sort((e,t)=>{let a=r?e.dataset[n]:Number(e.dataset[n]),o=r?t.dataset[n]:Number(t.dataset[n]);return a===void 0||o===void 0?0:(a>o?1:a<o?-1:0)*i}).forEach(e=>{a.appendChild(e)})}function s8(e){let t=e.querySelector(`div[class*='icon-sort']`);return t?{sortBy:t.dataset.sortby,alphabetically:t.classList.contains(`alphabetically`),direction:t.className.includes(`-down`)?-1:1}:null}function c8(e,t){let n=il.get(e,`sorting`,()=>s8(t));n&&(Array.from(t.querySelectorAll(`.sortable`)).find(e=>e.dataset.sortby===n.sortBy)?l8(t,n):il.remove(e,`sorting`))}function l8(e,t){for(let t of Array.from(e.querySelectorAll(`.sortable`)))for(let e of Array.from(t.classList))e.includes(`icon-sort`)&&t.classList.remove(e);if(!t)return;let n=Array.from(e.querySelectorAll(`.sortable`)).find(e=>e.dataset.sortby===t.sortBy);if(!n)return;let r=n.classList.contains(`alphabetically`)?`name`:`number`,i=t.direction===-1?`down`:`up`;n.classList.add(`icon-sort-${r}-${i}`)}function u8(e,t,n){let r=n[t.sortBy];if(!r)return e;let i=e.map(e=>({item:e,key:r(e)}));i.sort((e,n)=>{if(t.alphabetically){let r=String(e.key),i=String(n.key);return(r>i?1:r<i?-1:0)*t.direction}return(Number(e.key)-Number(n.key))*t.direction});for(let t=0;t<i.length;t++)e[t]=i[t].item;return e}function d8(e,t){let n=U(`${e}Header`),r=s8(n);c8(e,n);for(let r of Array.from(n.querySelectorAll(`.sortable`)))r.addEventListener(`click`,()=>{i8(e,r),t()});il.onReset(e,`sorting`,()=>{n8.delete(n),l8(n,r),t()})}function f8(e,t,n){let r=U(`${e}Header`),i=s8(r);if(!i)return t;let a={};for(let e of n)e.sortBy&&(a[e.key]=e.sortBy);let o=[i,...(n8.get(r)||[]).filter(e=>e.sortBy!==i.sortBy)];n8.set(r,o);for(let e of o.toReversed())u8(t,e,a);return t}pa(`fill-box`,`
  fill-box:not([disabled]) {
    cursor: pointer;
  }

  fill-box > svg {
    vertical-align: middle;
    pointer-events: none;
  }

  fill-box > svg > rect {
    stroke: #666666;
    stroke-width: 2;
  }
`);var p8=document.createElement(`template`);p8.innerHTML=`
  <svg>
    <rect x="0" y="0" width="100%" height="100%">
  </svg>
`;var m8=class extends HTMLElement{constructor(){super(),this.appendChild(p8.content.cloneNode(!0)),this.querySelector(`rect`)?.setAttribute(`fill`,this.fill),this.querySelector(`svg`)?.setAttribute(`width`,this.size),this.querySelector(`svg`)?.setAttribute(`height`,this.size)}connectedCallback(){this.hasAttribute(`disabled`)||(this.dataset.tip||=I(P(`Fill style`),P(`Click to change`)))}get fill(){return this.getAttribute(`fill`)||`#333`}set fill(e){this.setAttribute(`fill`,e),this.querySelector(`rect`)?.setAttribute(`fill`,e)}get size(){return this.getAttribute(`size`)||`1em`}};customElements.define(`fill-box`,m8),pa(`slider-input`,`
  slider-input {
    display: flex;
    align-items: center;
    gap: .4em;
  }
`);var h8=document.createElement(`template`);h8.innerHTML=`
  <input type="range" />
  <input type="number" />
`;var g8=class extends HTMLElement{static observedAttributes=[`min`,`max`,`step`];constructor(){super(),this.appendChild(h8.content.cloneNode(!0));let e=this.querySelector(`input[type=range]`),t=this.querySelector(`input[type=number]`);e.min=t.min=this.getAttribute(`min`)||`0`,e.max=t.max=this.getAttribute(`max`)||`100`,e.step=t.step=this.getAttribute(`step`)||`1`,e.value=t.value=this.value||this.getAttribute(`value`)||`50`,e.addEventListener(`input`,this.handleEvent.bind(this)),t.addEventListener(`input`,this.handleEvent.bind(this)),e.addEventListener(`change`,this.handleEvent.bind(this)),t.addEventListener(`change`,this.handleEvent.bind(this))}attributeChangedCallback(e,t,n){if(n!==null)for(let t of this.querySelectorAll(`input`))t.setAttribute(e,n)}handleEvent(e){let t=e.target.value;if(Number.isNaN(Number(t))||t===``)return e.stopPropagation();let n=this.querySelector(`input[type=range]`),r=this.querySelector(`input[type=number]`);this.value=n.value=r.value=t,this.dispatchEvent(new CustomEvent(e.type,{detail:{value:t},bubbles:!0,composed:!0}))}set value(e){let t=this.querySelector(`input[type=range]`),n=this.querySelector(`input[type=number]`);t.value=n.value=e}get value(){return this.querySelector(`input[type=number]`).value}get valueAsNumber(){return this.querySelector(`input[type=number]`).valueAsNumber}};customElements.define(`slider-input`,g8);var _8=(e,t)=>{B(R.get(`controls`).find()).selectAll(`text`).remove(),B(R.get(`controls`).find()).selectAll(`text`).data(e).enter().append(`text`).attr(`x`,(e,n)=>t[n][0]).attr(`y`,(e,n)=>t[n][1]).text(e=>e)},ex=(e,t)=>{let n=le(e),r=ae(e),i=al.get(styles.heightmap.groups.landHeights.options.scheme);e=e.map(e=>1-dr(e,r,n)),B(R.get(`controls`).find()).selectAll(`polygon`).remove(),B(R.get(`controls`).find()).selectAll(`polygon`).data(e).enter().append(`polygon`).attr(`points`,(e,n)=>String(cn.getPolygon(n,t))).attr(`fill`,e=>i(e)).attr(`stroke`,e=>i(e))},tx=e=>{B(R.get(`controls`).find()).select(`#connections`).remove();let t=B(R.get(`controls`).find()).append(`g`).attr(`id`,`connections`).attr(`stroke-width`,.8),n=e.cells.p,r=e.cells.routes;for(let e in r)for(let i in r[e]){let[a,o]=n[e],[s,c]=n[i],[l,u]=[(a+s)/2,(o+c)/2],d=r[e][i];t.append(`line`).attr(`x1`,a).attr(`y1`,o).attr(`x2`,l).attr(`y2`,u).attr(`data-id`,d).attr(`stroke`,ic[d%12])}},nx=([e,t],{color:n=`red`,radius:r=.5})=>{B(R.get(`controls`).find()).append(`circle`).attr(`cx`,e).attr(`cy`,t).attr(`r`,r).attr(`fill`,n)},rx=(e,{color:t=`red`,width:n=.5})=>{let r=c().curve(dl);B(R.get(`controls`).find()).append(`path`).attr(`d`,gr(r(e))).attr(`stroke`,t).attr(`stroke-width`,n).attr(`fill`,`none`)},ix=`river-cells.river-points.river-ownership.river-ends.river-parent.river-sea.river-unique.river-outlet.route-points.route-steps.route-links.route-cache.journey-points.journey-steps.marker-cells.burg-cells.burg-positions.burg-features.burg-routes.burg-markets.cell-burgs.state-centers.state-capitals.state-provinces.province-centers.province-capitals.culture-centers.religion-centers.regiment-cells.zone-cells.market-centers.cell-owners.lake-links.cell-arrays.cell-values.feature-data`.split(`.`),ax=[`h`,`t`,`f`,`haven`,`harbor`,`biome`,`pop`,`s`,`culture`,`state`,`province`,`religion`,`burg`,`good`,`r`,`fl`,`conf`,`market`],ox=new class{rules=ix;check(){let e=new Map,t=(t,n)=>{let r=e.get(t)??[];r.push(String(n)),e.set(t,r)},{cells:n,features:i}=pack,a=n.i.length,o=e=>Number.isInteger(e)&&e>=0&&e<a,s=e=>o(e)&&!h(e,pack),c=(e,t)=>e===t||n.c[e]?.includes(t),l=e=>{let t=-1;for(let n=e.length-1;n>=0;n--){let[i,a,s]=e[n];if(!o(s))return!0;let l=r.findCell(i,a);if(!c(s,l)&&!(o(t)&&c(t,l)))return!0;e[n-1]?.[2]!==s&&(t=s)}return!1},u=(e=[])=>e.filter(e=>e.i&&!e.removed),d=(e,t)=>!(!e[t]?.i||e[t].removed),f=e=>o(e)&&i[n.f[e]]?.type===`ocean`,{width:p,height:m}=options.map.graph,g=(e,t)=>e>0&&e<p&&t>0&&t<m,_=new Set(pack.rivers.map(e=>e.i));for(let e of pack.rivers){if(!Array.isArray(e.cells)){t(`river-cells`,e.i);continue}(e.cells.some(e=>e!==-1&&!o(e))||e.points&&e.points.length!==e.cells.length)&&t(`river-cells`,e.i),e.points?.some((t,n)=>o(e.cells[n])&&r.findCell(...t)!==e.cells[n])&&t(`river-points`,e.i),e.cells.some(e=>s(e)&&!_.has(n.r[e]))&&t(`river-ownership`,e.i),o(e.source)&&(o(e.mouth)||e.mouth===-1)||t(`river-ends`,e.i),e.parent&&!_.has(e.parent)&&t(`river-parent`,e.i),e.cells.slice(0,-1).some(f)&&t(`river-sea`,e.i);let i=e.cells.filter((t,n)=>t!==-1&&t!==e.cells[n-1]);new Set(i).size!==i.length&&t(`river-unique`,e.i);let a=e.cells.indexOf(-1),c=e.points?.at(-1);a!==-1&&(a<e.cells.length-1||c&&g(...c))&&t(`river-outlet`,e.i)}let v=new Set(pack.routes.map(e=>e.i)),y=new Set;for(let e of pack.routes){l(e.points)&&t(`route-points`,e.i);for(let n=1;n<e.points.length;n++){let[r,i]=[e.points[n-1][2],e.points[n][2]];y.add(`${r}-${i}`).add(`${i}-${r}`),o(r)&&o(i)&&!c(r,i)&&t(`route-steps`,e.i)}}for(let[e,r]of Object.entries(n.routes??{}))for(let[n,i]of Object.entries(r))o(+e)&&o(+n)&&v.has(i)&&y.has(`${e}-${n}`)||t(`route-links`,e);for(let e of E.listConnections())y.has(e)||t(`route-cache`,e);for(let e of pack.journeys??[])for(let n of e.segments){let{points:r}=n;l(r)&&t(`journey-points`,e.i),rn.getDomain(n.transport)!==`air`&&r.some(([,,e],t)=>t&&o(e)&&!c(r[t-1][2],e))&&t(`journey-steps`,e.i)}for(let e of pack.markers)o(e.cell)&&r.findCell(e.x,e.y)===e.cell||t(`marker-cells`,e.i);let b=new Set,ee=new Set((pack.markets??[]).map(e=>e.i));for(let e of u(pack.burgs)){(!s(e.cell)||n.burg[e.cell]!==e.i||b.has(e.cell))&&t(`burg-cells`,e.i),b.add(e.cell),o(e.cell)&&r.findCell(e.x,e.y)!==e.cell&&t(`burg-positions`,e.i);let a=e.port?i[e.port]:void 0;(e.feature!==n.f[e.cell]||e.port&&(!a||a.land))&&t(`burg-features`,e.i),o(e.cell)&&!Object.keys(n.routes?.[e.cell]??{}).length&&t(`burg-routes`,e.i),ee.has(n.market?.[e.cell]??0)||t(`burg-markets`,e.i)}for(let e=0;e<a;e++){let r=n.burg[e];r&&(!d(pack.burgs,r)||pack.burgs[r].cell!==e)&&t(`cell-burgs`,e)}for(let e of u(pack.states)){let r=pack.burgs[e.capital];!e.capital||!d(pack.burgs,e.capital)?t(`state-capitals`,e.i):e.center!==r.cell&&t(`state-centers`,e.i),!e.capital&&n.state[e.center]!==e.i&&t(`state-centers`,e.i),e.provinces?.some(e=>!d(pack.provinces,e))&&t(`state-provinces`,e.i);for(let n of e.military??[])o(n.cell)||t(`regiment-cells`,`${e.i}-${n.i}`)}for(let e of u(pack.provinces)){e.burg&&!d(pack.burgs,e.burg)&&t(`province-capitals`,e.i);let r=n.province[e.center]===e.i;(!o(e.center)||!r&&pack.burgs[e.burg]?.cell!==e.center)&&t(`province-centers`,e.i)}for(let e of u(pack.cultures))s(e.center)||t(`culture-centers`,e.i);for(let e of u(pack.religions))s(e.center)||t(`religion-centers`,e.i);for(let e of pack.zones)e.cells.some(e=>!o(e))&&t(`zone-cells`,e.i);for(let e of pack.markets??[])d(pack.burgs,e.centerBurgId)||t(`market-centers`,e.i);let te=[[n.state,pack.states],[n.culture,pack.cultures],[n.province,pack.provinces],[n.religion,pack.religions]];for(let[e,n]of te)for(let r=0;r<a;r++)e?.[r]&&!d(n,e[r])&&t(`cell-owners`,r);for(let e of i)e?.type===`lake`&&(e.outlet&&!_.has(e.outlet)||e.inlets?.some(e=>!_.has(e)))&&t(`lake-links`,e.i);for(let e of ax)n[e]?.length!==a&&t(`cell-arrays`,e);let ne=options.map.biomes.map(e=>!e.types?.includes(`water`));for(let e=0;e<a;e++)(!Number.isFinite(n.pop?.[e])||s(e)&&!ne[n.biome?.[e]])&&t(`cell-values`,e);for(let e of i)e&&(!e.name||e.type!==`ocean`&&!e.group)&&t(`feature-data`,e.i);return ix.flatMap(t=>{let n=e.get(t);return n?[{rule:t,count:n.length,examples:n.slice(0,5)}]:[]})}},sx=new class{smoothHeightmap(){grid.cells.h.forEach((e,t)=>{let n=[e,...grid.cells.c[t].map(e=>grid.cells.h[e])],r=ie(n);grid.cells.h[t]=h(t,grid)?Math.min(r,19):Math.max(r,20)})}resamplePrimaryGridData(e,t,n,r,i){grid.cells.h=new Uint8Array(grid.points.length),grid.cells.temp=new Int8Array(grid.points.length),grid.cells.prec=new Uint8Array(grid.points.length);let a=t.cells.p.map(([e,t],n)=>[e,t,n]),o=u(a),s=u(a.filter(([,,n])=>h(t.cells.g[n],e))),{width:c,height:l}=i;grid.points.forEach(([r,i],a)=>{let[u,d]=n(r,i),f=o.find(u,d,1/0)?.[2];if(f===void 0)return;let p=t.cells.g[f],m=u<0||u>c||d<0||d>l,h=m?s.find(u,d,1/0)?.[2]:void 0,g=h===void 0?19:e.cells.h[t.cells.g[h]];grid.cells.h[a]=m?g:e.cells.h[p],grid.cells.temp[a]=e.cells.temp[p],grid.cells.prec[a]=e.cells.prec[p]}),r>=2&&this.smoothHeightmap()}process(e){let{projection:t,inverse:n,scale:i}=e,a=structuredClone(grid),o=ol.snapshot(),{graph:s}=options.map,c={width:s.width,height:s.height};if(s.width=e.width??s.width,s.height=e.height??s.height,s.points=p(options.generation.graph.density),grid=cn.generate(options.map.seed),pack={},this.resamplePrimaryGridData(a,o.pack,n,i,c),j.markupGrid(),cn.addDeepDepressionLakes(),cn.openNearSeaLakes(),mn.calculate(),l.movePlaced(t),r.generate(),!pack.cells.i.length)throw Error(`The area holds no land`);j.markupPack(),ds.generate(),go.createDefaultRuler(),ol.restore(o,{projection:t,inverse:n,scale:i,rivers:`restore`,relief:!1})}},cx=e=>{let t=new SpeechSynthesisUtterance(e),n=speechSynthesis.getVoices();n.length&&(t.voice=n[Number(options.app.ui.speakerVoice)]??t.voice),speechSynthesis.speak(t)},lx={get pack(){return pack},get grid(){return grid},get options(){return options},get styles(){return styles},...aa,...nc,...ca,...nl,...oe,...er,...da,...ur,...it,...tt,...he,...ii,...fn,speak:cx,getFileName:ll,VERSION:no,DEAL_KINDS:on,mapHistory:ha,log:q,fonts:uc,heightmapTemplates:re,precreatedHeightmaps:dv,Accounts:ms,AddedLabels:ho,Biomes:un,Burgs:gn,Climate:l,Coastline:pt,Coordinates:mn,Cultures:ct,CustomIcons:en,Deals:ne,Development:nn,EconomyDebug:_o,Emblems:an,ErasePipeline:sm,Features:j,GenerationPipeline:om,Goods:A,Corruption:rs,GraphOverride:cs,Grid:cn,HeightmapGenerator:us,Ice:ds,IconSets:rt,Icons:lt,Journeys:ac,Labels:rr,Lakes:se,Legends:na,Dates:n,Events:tn,Lore:oc,MapEntities:st,MapIntegrity:ox,MapRestoration:ol,Markers:am,Markets:nt,Measurers:go,Military:hs,NameBases:ft,Names:k,Notes:sc,Ocean:ia,Options:D,Output:ss,Pack:r,Pins:O,Population:pn,Production:es,Prosperity:as,Provinces:lr,Relief:ht,Religions:pd,Resample:sx,Rivers:o,Routes:E,Stability:gs,StateOrders:ts,States:b,Styles:sl,Tags:ir,Taxes:ns,Trade:is,TradeRoutes:os,TradeTraffic:mi,Transports:rn,Zones:rd,Layers:R,StyleWriter:cl,ViewportLayers:ci,TradeAnimation:hi,EmblemRenderer:ta,getLabelsData:fi,fitLegendBox:ui,Controllers:M,Services:K,toast:G,StatusLine:fo,Dialog:W,zoomTo:J.zoomTo.bind(J),resetZoom:J.reset.bind(J),setMapZoom:J.setScale.bind(J),setZoomExtent:J.setScaleExtent.bind(J),setTranslateExtent:J.setTranslateExtent.bind(J),invokeActiveZooming:J.settle.bind(J),regenerateMap:e0,regeneratePrompt:t0,generateMapWithSeed:du,restoreSeed:pu,showSeedHistoryDialog:fu,applyLayersPreset:h3,applyURLLayers:g3,toggleOptions:u3,hideOptions:l3,changeCellsDensity:gy,initiateAutosave:hh,toggleSaveReminder:tg,copyMapURL:l_,cleanupData:eo,drawCellsValue:(e,t=pack.cells.p)=>_8(e,t),drawPolygons:e=>ex(e,grid),drawRouteConnections:()=>tx(pack),drawPoint:nx,drawPath:rx,getVertexPath:e=>_(e,pack)};Object.defineProperty(window,"FMG",{value:lx}),function(e){Object.assign(lg,e)}({generate:_1,regenerateMap:e0,regeneratePrompt:t0,updateWorld:function(){cm(),ds.generate(),E.sync(),R.draw(`temperature`,`precipitation`,`winds`,`currents`),R.draw(`biomes`,`koppen`,`coordinates`,`rivers`,`ice`),n_(),W.isOpen(`climateEditor`)&&M.ClimateEditor.refresh(),H(`canvas3d`)&&setTimeout(()=>M.View3d.update(),500)},syncOptionInputs:cy,changeCellsDensity:gy,openTab:d3,pickMapFile:n3,showExportPane:o4,applyLayersPreset:h3,applyURLLayers:g3,mapCommands:i6,openEconomyRegeneration:u6,openMilitaryRegeneration:d6,isLinkable:r6});export{dh as A,pd as B,n_ as C,lg as D,dg as E,mm as F,dl as G,au as H,cm as I,sm as L,nh as M,oh as N,ng as O,gm as P,am as R,_g as S,mg as T,fl as U,rd as V,ml as W,gg as _,r8 as a,fg as b,g1 as boot,o3 as c,ev as d,s1 as f,o_ as g,s_ as h,o8 as i,ih as j,sg as k,hv as l,d_ as m,sx as n,d8 as o,p1 as p,ox as r,f8 as s,cx as t,dv as u,t_ as v,e_ as w,pg as x,hg as y,tm as z};