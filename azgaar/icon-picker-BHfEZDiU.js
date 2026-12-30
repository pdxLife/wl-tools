import{Vi as e,_ as t,g as n,m as r,ur as i}from"./options-model-g1quuUeT.js";import{n as a}from"./file-name-B95gRTjS.js";import{t as o}from"./icons-archive-ChQuzXYe.js";import{t as s}from"./dialog-BGHaf-ct.js";import{A as c}from"./app-qdxBEmce.js";import{t as l}from"./toasts-BWfgyVDa.js";import{n as u,r as d}from"./local-db-By_UYKT0.js";import{f,i as p,p as m,r as h,u as g}from"./index-GMZ7MzOX.js";import{a as _,i as v}from"./node-utils-C6c-U09T.js";import{t as y}from"./pictures-D-mSaCqm.js";var b=`iconPositioner`,x=.25,[S,C]=[25,400],w=`
  #${b} > div { width: auto; }
  #${b} .stage { width: 16em; height: 16em; margin: 0 auto; background: repeating-conic-gradient(#e8e8e8 0 25%, #fff 0 50%) 0 0 / 1em 1em; cursor: grab; touch-action: none; }
  #${b} .stage:active { cursor: grabbing; }
  #${b} .stage svg { display: block; width: 100%; height: 100%; }
  #${b} .controls { display: flex; align-items: center; gap: .4em; margin-top: .5em; }
  #${b} .controls slider-input { flex: 1; min-width: 0; }
  #${b} .controls input[type=range] { flex: 1; min-width: 0; }
  #${b} .previews { display: flex; justify-content: center; align-items: center; gap: 1em; margin-top: .5em; }
  #${b} .previews svg { width: 2em; height: 2em; }
  #${b} .previews .circle svg { border-radius: 50%; background: #d4c7a1; }
  #${b} .previews .small svg { width: 1em; height: 1em; }
`;function T(e){let t=_(b);t&&(!e||t.dataset.icon===e)&&s.close(b)}function E(e){let t=r.get(e);if(!t||!_(e))return;let i=t=>_(e)?.setAttribute(`viewBox`,t),a=t.viewBox,o=D(a),c={...o};T(),v(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${b}" class="dialog" data-icon="${m(e)}">
      <style>${w}</style>
      <div class="stage" data-tip="${p(`Drag to pan, scroll to zoom`)}">
        <svg><g class="art"${n.paintAttributes(e)}>${v(e).innerHTML}</g><path class="shade" fill="#000" fill-opacity=".45" fill-rule="evenodd"/><rect class="edge" fill="none" stroke="#d0240f" vector-effect="non-scaling-stroke" stroke-dasharray="4 3"/></svg>
      </div>
      <div class="controls">
        <span>${p(`Zoom`)}</span>
        <slider-input min="${S}" max="${C}" value="100"></slider-input>
        <button type="button" class="fit" data-tip="${p(`Fit the frame to the picture's visible content`)}">${p(`Fit`)}</button>
      </div>
      <div class="previews" data-tip="${p(`The icon at map sizes`)}">
        <span class="small">${n.html(e)}</span>
        <span>${n.html(e)}</span>
        <span class="circle">${n.html(e)}</span>
      </div>
    </div>`);let u=v(b),d=u.querySelector(`.stage svg`),f=u.querySelector(`slider-input`),h=(e,t=!1)=>{c=e;let{x:n,y:r,side:a}=c,s=a*x,[l,u,p]=[n-a/2-s,r-a/2-s,a+2*s];d.setAttribute(`viewBox`,`${l} ${u} ${p} ${p}`);let[m,h]=[n-a/2,r-a/2];d.querySelector(`.shade`).setAttribute(`d`,`M${l},${u}h${p}v${p}h${-p}z M${m},${h}v${a}h${a}v${-a}z`);let g=d.querySelector(`.edge`);for(let[e,t]of Object.entries({x:m,y:h,width:a,height:a}))g.setAttribute(e,String(t));t||(f.value=String(Math.round(o.side/a*100))),i(O(c))};h(c);let g=(e,t=!1)=>{let[n,r]=[o.side*100/C,o.side*100/S];h({...c,side:Math.min(r,Math.max(n,e))},t)};f.addEventListener(`input`,e=>{e.target===f&&g(o.side*100/f.valueAsNumber,!0)}),f.addEventListener(`change`,e=>{e.target===f&&h(c)}),d.addEventListener(`wheel`,e=>{e.preventDefault(),g(c.side*1.1**Math.sign(e.deltaY))}),d.addEventListener(`pointerdown`,e=>{d.setPointerCapture(e.pointerId);let t={x:e.clientX,y:e.clientY},n=e=>{let n=c.side*1.5/d.getBoundingClientRect().width;h({...c,x:c.x-(e.clientX-t.x)*n,y:c.y-(e.clientY-t.y)*n}),t={x:e.clientX,y:e.clientY}},r=()=>{d.removeEventListener(`pointermove`,n),d.removeEventListener(`pointerup`,r),d.removeEventListener(`pointercancel`,r)};d.addEventListener(`pointermove`,n),d.addEventListener(`pointerup`,r),d.addEventListener(`pointercancel`,r)}),u.querySelector(`.fit`).addEventListener(`click`,async()=>{let e=await y.fit(t);u.isConnected&&(h(D(e)),l(p(`The frame is fitted to the picture`),`success`))});let E=!1;s.open(b,{title:p(`Position icon`),width:`20em`,position:{my:`center`,at:`center`,of:`svg`},onClose:()=>{E||i(a),s.destroy(b)},buttons:[{label:p(`Apply`),onClick:()=>{E=!0,r.update(e,{viewBox:O(c)}),s.close(b)}},{label:p(`Cancel`),onClick:()=>{s.close(b)}}]})}function D(e){let[t,r,i,a]=n.parseFrame(e)??[0,0,100,100];return{x:t+i/2,y:r+a/2,side:Math.max(i,a)}}function O({x:e,y:t,side:r}){return n.formatFrame([e-r/2,t-r/2,r,r])}var k=`iconPicker`,ee=`
  #${k} { padding: .4em .6em; }
  #${k} > div { width: auto; }
  #${k} .head { display: flex; align-items: center; gap: .6em; padding-bottom: .5em; border-bottom: 1px solid #0000001a; }
  #${k} .current { display: flex; align-items: center; gap: .5em; flex: 1; min-width: 0; }
  #${k} .current .preview { flex: none; display: grid; place-items: center; width: 2.2em; height: 2.2em; border-radius: 4px; background: #0000000d; }
  #${k} .current .preview svg { width: 1.7em; height: 1.7em; overflow: visible; }
  #${k} .current .about { display: flex; align-items: baseline; gap: .5em; min-width: 0; white-space: nowrap; }
  #${k} .current .name { font-weight: bold; overflow: hidden; text-overflow: ellipsis; }
  #${k} .current .from { font-size: .85em; opacity: .65; overflow: hidden; text-overflow: ellipsis; }
  #${k} .currentActions { display: flex; gap: .2em; margin-left: auto; }
  #${k} .currentActions button { margin: 0; padding: .2em .4em; white-space: nowrap; }
  #${k} .search { width: 11em; }
  #${k} .body { display: grid; grid-template-columns: 11.5em 1fr; height: min(32em, 64vh); }
  #${k} nav { overflow-y: auto; padding: .4em .4em .4em 0; border-right: 1px solid #0000001a; }
  #${k} nav button { display: flex; justify-content: space-between; width: 100%; margin: 0; padding: .25em .4em; border: 0; border-radius: 4px; background: none; box-shadow: none; text-align: left; white-space: nowrap; }
  #${k} nav button:hover { background: #0000000d; }
  #${k} nav button.active { background: #0000001a; color: inherit; font-weight: bold; }
  #${k} nav button small { margin-left: .4em; opacity: .6; font-weight: normal; }
  #${k} nav .section { margin-top: .5em; font-weight: bold; }
  #${k} nav div.section { padding: .25em .4em; white-space: nowrap; }
  #${k} nav .entry { padding-left: 1.2em; }
  #${k} .panel { position: relative; overflow-y: auto; padding: .4em 0 .4em .6em; }
  #${k} .panel h4 { margin: .6em 0 .3em; font-size: .85em; opacity: .7; }
  #${k} .panel h4:first-child { margin-top: 0; }
  #${k} .choices { display: grid; grid-template-columns: repeat(auto-fill, minmax(5.4em, 1fr)); gap: .4em; }
  #${k} .choices button { display: grid; place-items: center; aspect-ratio: 1; margin: 0; padding: 0; border: 1px solid transparent; border-radius: 4px; background: #0000000a; box-shadow: none; font-size: 2.6em; }
  #${k} .choices button:hover { background: #00000017; }
  #${k} .choices button.pressed { border-color: var(--dark-solid); background: #0000001f; }
  #${k} .choices button svg { width: 80%; height: 80%; overflow: visible; pointer-events: none; }
  #${k} .glyphText { display: flex; align-items: center; gap: .4em; margin-bottom: .5em; }
  #${k} .glyphText input { width: 6em; }
  #${k} .customAdd { display: flex; gap: .3em; margin-bottom: .5em; }
  #${k} .customAdd input { flex: 1; min-width: 0; }
  #${k} .customAdd button { margin: 0; white-space: nowrap; }
  #${k} .customArchive { display: flex; gap: .3em; margin-top: .5em; }
  #${k} .customArchive button { margin: 0; }
  #${k} .replacing { margin: -.2em 0 .5em; padding: .3em .5em; border-radius: 4px; background: #ffd70033; }
  #${k} .replacing a { cursor: pointer; text-decoration: underline; }
  #${k} .note { margin: .6em 0 0; font-size: .85em; opacity: .7; }
  #${k} .empty { margin: 1em 0; font-style: italic; opacity: .7; }
  #${k}.busy { cursor: progress; }
  #${k}.busy :is(.customAdd, .customArchive) { pointer-events: none; opacity: .5; }
  @media (max-width: 600px) {
    #${k} .head { flex-wrap: wrap; }
    #${k} .search { width: 100%; }
    #${k} .body { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
    #${k} nav { display: flex; gap: .2em; overflow-x: auto; padding: .4em 0; border: 0; border-bottom: 1px solid #0000001a; }
    #${k} nav button { width: auto; white-space: nowrap; }
    #${k} nav .section, #${k} nav .entry { margin: 0; padding-left: .4em; }
    #${k} .choices { grid-template-columns: repeat(auto-fill, minmax(4.4em, 1fr)); }
    #${k} .panel { padding-left: 0; }
  }
`,A=null;function j(){return[...Object.entries(e).map(([e,t])=>({key:`glyph/${e}`,group:p(`Emoji`),label:i[e]??e,icons:Object.keys(t).map(e=>n.glyph(e))})),...t.sets().flatMap(M)]}function M({id:e,group:n}){let r=e,i=new Map;for(let e of t.files(r)){let n=e.slice(0,Math.max(0,e.lastIndexOf(`/`)));i.set(n,[...i.get(n)??[],t.symbolId(r,e)])}let a=e.slice(e.indexOf(`-`)+1);return[...i].map(([e,t])=>({key:e?`${r}/${e}`:r,group:n,label:g((e||a).replaceAll(/[-/]/g,` `).replace(/([a-z0-9])([A-Z])/g,`$1 $2`)),icons:t,set:r}))}function N(e,n){let r=t.setForId(n);return e.find(e=>e.icons.includes(n))??(r&&e.find(e=>e.set===r))}function P(e){return e.label===e.group?F(e.group):`${F(e.group)} · ${e.label}`}var F=e=>i[e]??e;function te(e,t,i){let a=n.kind(e),o=a===`set`?N(i,e):void 0,s=e?a===`glyph`?p(`Emoji`):a===`custom`?p(`Carried by this map`):o?P(o):p(`Built-in`):p(`No icon selected`),c=a===`custom`&&r.get(e)?`<div class="currentActions">
          <button type="button" data-action="position" data-tip="${p(`Zoom and pan the picture in its frame`)}"><span class="icon-resize-full"></span> ${p(`Position`)}</button>
          <button type="button" data-action="replace" class="${t===e?`pressed`:``}" data-tip="${p(`Give the icon a new picture: every use follows`)}"><span class="icon-upload"></span> ${p(`Replace`)}</button>
          <button type="button" data-action="remove" data-tip="${p(`Remove`)}"><span class="icon-trash-empty"></span></button>
        </div>`:``;return`<span class="preview">${n.html(e)}</span>
    <div class="about"><span class="name">${m(e?g(n.name(e)):p(`None`))}</span><span class="from">${s}</span></div>
    ${c}`}function ne(e,t){let n=(e,n,r,i=``)=>`<button type="button" data-source="${m(e)}" class="${i} ${e===t?`active`:``}">${n}${r?` <small>${r}</small>`:``}</button>`,i=``,a=e.map(e=>{if(e.label===e.group)return n(e.key,F(e.group),e.icons.length,`section`);let t=e.group===i?``:`<div class="section">${F(e.group)}</div>`;return i=e.group,t+n(e.key,e.label,e.icons.length,`entry`)});return n(`custom`,p(`Custom`),r.all.length)+a.join(``)}function I(e,t,n=!1){return e.map(e=>{let r=e.icons.map(e=>z(e,t)).join(``);return`${n?`<h4>${e.label}</h4>`:``}<div class="choices">${r}</div>`}).join(``)}function L(e){for(let t of new Set(e.map(e=>e.set)))t&&n.retry(t)}function R(e,t,n){let i=r.all.map(({id:t})=>z(t,e));return`<div class="customAdd">
      <input type="url" placeholder="${p(`Paste a link to an image`)}" data-tip="${p(`A linked image keeps the map small; it shows while its site serves it`)}" />
      <button type="button" data-action="link">${p(`Add link`)}</button>
      <button type="button" data-action="upload" data-tip="${p(n===`emblem`?`Upload an SVG file (up to 1 MB) or a PNG, JPEG or WebP image (up to 10 MB, shrunk to 1024 px)`:`Upload an SVG file (up to 200 kB) or a PNG, JPEG or WebP image (up to 2 MB, shrunk to 256 px)`)}">${p(`Upload`)}</button>
    </div>
    <div class="replacing" ${t?``:`hidden`}>${p(`Link or upload the new picture of the selected icon.`)} <a data-action="stopReplacing">${p(`Cancel`)}</a></div>
    ${i.length?`<div class="choices">${i.join(``)}</div>`:`<p class="empty">${p(`This map carries no custom icons yet.`)}</p>`}
    <div class="customArchive">
      ${i.length?`<button type="button" data-action="exportAll" data-tip="${p(`Download all custom icons as a zip archive, to import them into another map`)}">${p(`Download all`)}</button>`:``}
      <button type="button" data-action="importArchive" data-tip="${p(`Import custom icons from a downloaded zip archive. An icon whose id the map uses for another picture is replaced only on confirmation`)}">${p(`Import zip`)}</button>
    </div>
    <p class="note">${p(`Free icons`)}: <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, <a href="https://thenounproject.com" target="_blank" rel="noopener">The Noun Project</a>, <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a>, <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikimedia Commons</a>.</p>`}function z(e,t){let r=e===t?`pressed`:``,i=n.glyphText(e),a=i===null?n.html(e):m(i);return`<button type="button" class="${r}" data-icon="${m(e)}" data-tip="${m(g(n.name(e)))}">${a}</button>`}var B={open:function({current:e,onPick:t,live:i=!1,preferCustom:g,profile:_=`icon`}){let b=e,x=!1,S=j(),C=function(e,t,r){let i=n.kind(e);return i===`custom`||!e&&r?`custom`:(N(t,e)??t.find(({set:e})=>i===`glyph`?!e:e))?.key??`custom`}(e,S,g),w=``,D=null;s.destroy(k),v(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${k}" class="dialog">
      <style>${ee}</style>
      <div class="head">
        <div class="current"></div>
        <input type="search" class="search" placeholder="${p(`Search built-in icons`)}" data-tip="${p(`Find a built-in icon or emoji by name`)}" />
      </div>
      <div class="body">
        <nav></nav>
        <div class="panel"></div>
      </div>
    </div>`);let O=v(k),M=O.querySelector(`nav`),F=O.querySelector(`.panel`),z=O.querySelector(`.search`),B=options.map,V=()=>O.isConnected&&options.map===B,H=()=>{O.querySelector(`.current`).innerHTML=te(e,D,S)},U=()=>{M.innerHTML=ne(S,w?null:C)},W=()=>{if(w)F.innerHTML=function(e,t,r){let i=e.map(e=>({...e,label:P(e),icons:e.icons.filter(e=>n.name(e).toLowerCase().includes(t))})).filter(e=>e.icons.length);return L(i),i.length?I(i,r,!0):`<p class="empty">${p(`No built-in icon is called “{{query}}”.`,{query:t})}</p>`}(S,w,e);else if(C===`custom`)F.innerHTML=R(e,D,_);else{let t=S.filter(({key:e})=>e===C);F.innerHTML=(C.startsWith(`glyph`)?function(e){return`<label class="glyphText">${p(`Type any short text`)}
      <input value="${m(n.glyphText(e)??``)}" placeholder="XIV" />
    </label>`}(e):``)+I(t,e),L(t)}G()},G=()=>{let e=F.querySelector(`.pressed`);F.scrollTop=e?e.offsetTop-F.clientHeight/2:0},K=e=>{C=e,w=``,z.value=``,U(),W()},q=n=>{e=n;for(let e of F.querySelectorAll(`.choices [data-icon]`))e.classList.toggle(`pressed`,e.dataset.icon===n);H(),i&&t(n)},J=()=>{x=!0,i||t(e),s.close(k)},Y=e=>{D=e,H(),e?K(`custom`):C===`custom`&&!w&&W()},X=()=>{U(),H(),C===`custom`&&!w&&W()},Z=async e=>{if(!V()||O.classList.contains(`busy`))return;let t=D,n=t??r.newId();O.classList.add(`busy`);try{let i=await e(n);if(!V()||D!==t)return;t?(T(n),r.update(n,i),D=null,X()):(r.add({id:n,...i}),X(),q(n))}catch(e){V()&&l(f(e),`error`)}finally{O.classList.remove(`busy`)}},re=()=>F.querySelector(`.customAdd input`)?.value??``,Q=(e,t)=>{A??=u(e),A.accept=e,A.onchange=()=>{let e=A.files?.[0];A.value=``,e&&t(e)},A.click()},ie=()=>Q(`image/*,.svg`,e=>void Z(t=>y.fromFile(e,t,_))),ae=async()=>{let e=await o.pack();d(e,`${a(`Custom icons`)}.zip`,`application/zip`)},oe=t=>{V()&&!O.classList.contains(`busy`)&&(O.classList.add(`busy`),T(e),o.unpack(t).then(({added:e,unchanged:t,conflicts:n,invalid:r})=>{if(!V())return;X();let i=[`${p(`Added`)}: ${e}`,t&&p(`Already here: {{unchanged}}`,{unchanged:t}),r&&p(`Invalid, skipped: {{invalid}}`,{invalid:r})];l(h(p(`Custom icons imported`),i.filter(Boolean).join(`, `)),`success`),n.length&&se(n)}).catch(e=>V()&&l(f(e),`error`)).finally(()=>O.classList.remove(`busy`)))},se=e=>{s.confirm({title:p(`Import custom icons`),message:h(p(`Archived icons with the id of a different icon on this map: {{icons}}`,{icons:e.length}),p(`Replace the map's pictures with the archived ones?`),p(`Everything using them will change`)),confirm:p(`Replace`),cancel:p(`Keep the map's`),onConfirm:()=>{for(let{id:t}of e)T(t);o.replace(e),V()&&X(),l(p(`Custom icons replaced: {{icons}}`,{icons:e.length}),`success`)}})},$={link:()=>void Z(()=>y.fromLink(re())),upload:ie,exportAll:()=>void ae().catch(e=>c(e)),importArchive:()=>Q(`.zip,application/zip`,oe),stopReplacing:()=>Y(null),position:()=>E(e),replace:()=>Y(D===e?null:e),remove:()=>{let t=e,i=n.uses(t),a=Object.values(i).reduce((e,t)=>e+t,0);s.confirm({title:p(`Remove`),message:a?`${p(`The icon is used by {{uses}}. They will show no icon.`,{uses:n.describeUses(i)})}<br>${p(`Remove it anyway?`)}`:p(`The icon is not used on the map. Remove it?`),confirm:p(`Remove`),onConfirm:()=>{D===t&&(D=null),T(t),r.remove(t),X()}})}};O.addEventListener(`click`,e=>{let t=e.target,r=t.closest(`nav [data-source]`)?.dataset.source;if(r)return K(r);let i=t.closest(`[data-action]`)?.dataset.action;if(i)return $[i]?.();let a=t.closest(`.choices [data-icon]`)?.dataset.icon;if(a===void 0)return;let o=F.querySelector(`.glyphText input`);o&&(o.value=n.glyphText(a)??``),q(a)}),F.addEventListener(`dblclick`,e=>{e.target.closest(`.choices [data-icon]`)&&J()}),F.addEventListener(`input`,e=>{let t=e.target;t.closest(`.glyphText`)&&q(n.glyph(t.value))}),F.addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.closest(`.customAdd`)&&$.link()}),z.addEventListener(`input`,()=>{w=z.value.trim().toLowerCase(),U(),W()}),H(),U(),W(),s.open(k,{title:p(`Select icon`),width:function(){let e=Number.parseFloat(getComputedStyle(document.body).fontSize)||10;return Math.min(52*e,(window.visualViewport?.width??window.innerWidth)-16)}(),position:{my:`center`,at:`center`,of:`svg`},onClose:()=>{i&&!x&&e!==b&&t(b),s.destroy(k)},buttons:[{label:p(`Apply`),onClick:J},{label:p(`Cancel`),onClick:()=>s.close(k)}]}),G()}};export{B as IconPicker};