import{T as e,i as t,u as n}from"./index-GMZ7MzOX.js";import{a as r,i,t as a}from"./node-utils-C6c-U09T.js";import{t as o}from"./state-BSYQvKgg.js";import{r as s}from"./environment-BDBII_BV.js";function c(e,t,n){let r=e.currentTarget,{pointerId:i,clientX:a,clientY:o}=e,s=!1,c=e=>{if(e.pointerId!==i)return;let n=e.clientX-a,c=e.clientY-o;(s||n||c)&&(s||(s=!0,r.setPointerCapture?.(i),document.documentElement.classList.add(`pointer-dragging`)),t(n,c,e))},l=e=>{e.pointerId===i&&(window.removeEventListener(`pointermove`,c),window.removeEventListener(`pointerup`,l),window.removeEventListener(`pointercancel`,l),document.documentElement.classList.remove(`pointer-dragging`),n?.(s))};window.addEventListener(`pointermove`,c),window.addEventListener(`pointerup`,l),window.addEventListener(`pointercancel`,l)}var l=/^(left|center|right)$/,u=/^(top|center|bottom)$/,d=/[+-]\d+(\.\d+)?%?$/;function f({my:e=`center`,at:t=`center`},n,r,i){let[a,o]=p(t),[s,c]=p(e),l=r.left+g(a.keyword,r.width)+_(a.offset,r.width),u=r.top+g(o.keyword,r.height)+_(o.offset,r.height);return l+=-g(s.keyword,n.width)+_(s.offset,n.width),u+=-g(c.keyword,n.height)+_(c.offset,n.height),l=v(l,n.width,i.left,i.width),u=v(u,n.height,i.top,i.height),{left:l,top:Math.max(u,i.top)}}function p(e){let t=e.split(` `);return t.length===1&&(t=l.test(m(t[0]))?[t[0],`center`]:[`center`,t[0]]),u.test(m(t[0]))&&l.test(m(t[1]))&&(t=[t[1],t[0]]),[h(t[0],l),h(t[1],u)]}function m(e){return e.replace(d,``)}function h(e,t){let n=m(e);return{keyword:t.test(n)?n:`center`,offset:e.match(d)?.[0]??``}}function g(e,t){return e===`right`||e===`bottom`?t:e===`center`?t/2:0}function _(e,t){if(!e)return 0;let n=parseFloat(e);return e.endsWith(`%`)?n*t/100:n}function v(e,t,n,r){let i=n-e,a=e+t-r-n;return t>r?i>0&&a<=0?n+r-t:a>0&&i<=0?n:i>a?n+r-t:n:i>0?e+i:a>0?e-a:e}a(`dialog-rows`,`
  .table {
    max-height: 65vh;
    max-width: 75vw;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: thin;
  }

  @media screen and (max-width: 600px) {
    .table {
      max-width: unset;
    }
  }

  .dialog::-webkit-scrollbar,
  .table::-webkit-scrollbar {
    width: 6px;
    height: 6px;
    background-color: transparent;
  }

  .dialog::-webkit-scrollbar-thumb,
  .table::-webkit-scrollbar-thumb {
    background-color: #aaa;
    border-radius: 6px;
  }

  .dialog::-webkit-scrollbar-thumb:hover,
  .table::-webkit-scrollbar-thumb:hover {
    background: #666;
  }

  .dialog {
    max-width: 93vw;
  }

  .dialog > div {
    width: max-content;
  }

  div.header {
    display: grid;
    width: 0;
    font-weight: bold;
    font-size: 0.9em;
  }

  .sortable {
    cursor: pointer;
  }

  .totalLine {
    color: #666666;
    font-style: italic;
    font-size: 0.9em;
    margin-bottom: 3px;
  }

  .totalLine > div {
    display: inline-block;
  }

  /* floor picked to fit a usable search input plus a couple of wrapped icon rows, shared by all six overview editors */
  .editorFilters {
    display: flex;
    flex-direction: column;
    gap: 0.3em;
    padding-block: 0.1em;
    /* width:0 + min-width:100% fills the table-driven dialog width without contributing to it, same trick as the pagination footer */
    width: 0;
    min-width: 100%;
  }

  /* fixed label column (a text node + control per label, both grid items) so controls line up across rows */
  .editorFilters label {
    display: grid;
    grid-template-columns: 5.5em 1fr;
    align-items: center;
    column-gap: 0.3em;
  }

  .editorFilters input[type="search"],
  .editorFilters select {
    width: 100%;
    min-width: 3em;
  }

  .editorToolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.2em;
    width: 0;
    min-width: 100%;
    /* max-content of a wrapping flex row ignores the wrap, so cap it to force real wrapping instead of setting the dialog's fit-content width */
    max-width: 20em;
  }

  .editorToolbar > .editorToolbarPanel {
    flex-basis: 100%;
  }

  .editorDialog .header,
  .editorDialog .states {
    display: grid;
    grid-template-columns: var(--table-columns, auto);
    align-items: center;
  }

  .editorDialog .header {
    position: sticky;
    top: 0;
    z-index: 1;
    width: auto;
    line-height: 0;
    background: #f3f4f7;
    border: 1px solid transparent;
    padding: 0 0.2em;
  }

  /* a long label is cut with an ellipsis instead of spilling over the next column; the sort icon stays visible */
  .editorDialog .header > [data-col] {
    display: flex;
    align-items: center;
    min-width: 0;
    white-space: nowrap;
  }

  .editorDialog .header > [data-col] > span {
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: normal;
  }

  .editorDialog .header > [data-col] > span[class*="icon-"] {
    overflow: visible;
    flex-shrink: 0;
  }

  /* cells size to their grid track, not their own content, so long values shrink instead of widening the row */
  .editorDialog .states > * {
    display: flex;
    align-items: center;
    gap: 0.3em;
    width: auto;
    min-width: 0;
    /* resolves against the column track, so no cell can overflow into its neighbour */
    max-width: 100%;
    white-space: nowrap;
  }

  .editorDialog > .table {
    width: auto;
  }

  /* flex items default to min-width:auto, so an <input>'s UA-default content width would otherwise ignore the cell's cap */
  .editorDialog .states [data-col] input:not([type="checkbox"]),
  .editorDialog .states [data-col] select {
    min-width: 0;
    flex: 1;
    padding: 0;
    border: none;
    background: none;
  }

  .editorDialog .states [data-col] select {
    appearance: none;
  }

  .editorDialog .states [data-col] > div {
    width: auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  div.states {
    border: 1px solid #d4d4d4;
    background-image: linear-gradient(to right, #fafafa80 0%, #f0f0f080 50%, #c8c8c880 100%);
    margin: 0.1em 0;
    padding: 0 0.2em;
    font-size: 0.9em;
    line-height: 1.5em;
  }

  div.states:hover,
  div.states.hovered {
    border: 1px solid #c4c4c4;
    background-image: linear-gradient(to right, #dedede 100%, #f2f2f2 50%, #fcfcfc 0%);
  }

  div.states > *,
  div.states sup,
  div.totalLine > div {
    display: inline-block;
  }

  div.states > input:not([type="checkbox"]) {
    background: none;
    border: 0;
  }

  /* the fixed 7em only applies outside the migrated grid editors, where .editorDialog .states > * already sets width from the column track */
  div.states > input:not([type="checkbox"]):not(.editorDialog *) {
    width: 7em;
  }

  div.states div {
    width: 3.2em;
  }

  div.states:hover .hiddenIcon {
    visibility: visible !important;
  }

  div.states .icon-pencil,
  div.states .icon-trash-empty,
  div.states .icon-eye,
  div.states .icon-pin,
  div.states .icon-flag-empty,
  div.states .icon-cw,
  div.states .icon-lock,
  div.states .icon-lock-open,
  div.states .icon-target {
    cursor: pointer;
  }

  div.states .icon-resize-vertical {
    cursor: row-resize;
    font-size: 0.9em;
    touch-action: none; /* a drag, not a scroll */
  }

  div.states > [class^="icon-"] {
    color: #6e5e66;
    padding: 0;
  }

  div.states > .icon-arrows-cw {
    color: #67575c;
    font-size: 0.9em;
    cursor: pointer;
  }

  div.states > .before {
    color: #6e5e66;
    padding: 0 1px 0 0;
  }

  div.states > .small {
    font-size: 0.9em;
  }

  div.states > select {
    width: 7em;
    cursor: pointer;
    border: 0;
    background-color: transparent;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
  }

  div.states span.inactive {
    color: #c6c2c2;
  }

  div.states span.inactive:hover {
    color: #abaaaa;
  }

  .coaIcon {
    stroke-width: 3;
    width: 1.4em;
    height: 1.4em;
    margin: -0.3em 0;
  }

  .coaIcon > use {
    pointer-events: none;
  }

  .placeholder {
    opacity: 0;
    cursor: default;
    pointer-events: none;
  }

  div.states.selected {
    border-color: #b28585;
    background-image: linear-gradient(to right, #f2f2f2 0%, #ebe7e7 50%, #e5dadb 100%);
  }

  div.states.active {
    border: 1px solid #c4c4c4;
    background-image: linear-gradient(to right, #dedede 100%, #f2f2f2 50%, #fcfcfc 0%);
  }

  div.states.Self {
    margin-bottom: 0.2em;
    cursor: default !important;
    padding: 0.2em 0 0 0.5em;
    font-weight: bold;
  }

  /* money gained and paid out, ECONOMY_COLORS in ui/economy-view.ts */
  .dialog-window .positive {
    color: #1b7a43;
  }

  .dialog-window .negative {
    color: #a34a14;
  }

  div.editorLine {
    margin: 0.2em 0;
    padding: 0 0.2em;
    font-size: 0.9em;
  }
`);var y=100,b=20,x=()=>s()?b:y;function S({dialogId:e,getData:t,onUpdate:n,pageSize:i}){let a=1,o=()=>({rows:[],all:[],page:1,totalPages:1,total:0}),s=o(),c=null,l=()=>{s=o(),c=null},u=o=>{let u=i??x(),d=t(),f=d.length,p=o===void 0?-1:d.indexOf(o);p!==-1&&(a=Math.floor(p/u)+1);let m=Math.max(1,Math.ceil(f/u));a=Math.min(Math.max(1,a),m);let h=(a-1)*u;s={rows:d.slice(h,h+u),all:d,page:a,totalPages:m,total:f},n(s);let g=r(e);g&&g!==c&&(c=g,g.addEventListener(`dialog:close`,l,{once:!0}))};return{view:()=>s,goto:e=>{a=e,u()},refresh:()=>u(),reset:()=>{a=1,u()},reveal:e=>u(e)}}var C=e=>+(e.closest(`[data-id]`)?.dataset.id??`-1`);function w(e,n,r){let i=e.querySelector(`:scope > .editorPagination`);i||(e.style.display=`flex`,e.style.flexWrap=`wrap`,e.style.alignItems=`center`,e.style.width=`0`,e.style.minWidth=`100%`,i=document.createElement(`div`),i.className=`editorPagination`,i.style.cssText=`margin-left: auto; display: inline-flex; gap: 0.3em; align-items: center;`,e.appendChild(i)),n.totalPages<=1?(i.style.display=`none`,i.innerHTML=``):(i.style.display=`inline-flex`,i.innerHTML=`
    <button class="icon-left-open editorPagePrev" data-tip="${t(`Previous page`)}" style="padding: 0 4px;" ${n.page<=1?`disabled`:``}></button>
    <span>${t(`Page {{- page}} of {{total}}`,{page:`<input class="editorPageInput" type="number" min="1" max="${n.totalPages}" value="${n.page}" style="width: 3.5em" data-tip="${t(`Jump to page`)}" />`,total:n.totalPages})}</span>
    <button class="icon-right-open editorPageNext" data-tip="${t(`Next page`)}" style="padding: 0 4px;" ${n.page>=n.totalPages?`disabled`:``}></button>`,i.querySelector(`.editorPagePrev`)?.addEventListener(`click`,()=>r(n.page-1)),i.querySelector(`.editorPageNext`)?.addEventListener(`click`,()=>r(n.page+1)),i.querySelector(`.editorPageInput`)?.addEventListener(`change`,e=>{r(Number(e.target.value))}))}function T(e,t){return e.findLastIndex(e=>!t.has(e.key))}function E({dialogId:e,columns:n}){let r=T(n,new Set(n.filter(e=>e.hidden).map(e=>e.key)));return`<div id="${e}Header" class="header">${n.map((n,i)=>{let a=[];if(n.sortBy&&(a.push(`sortable`),n.sortType===`alpha`&&a.push(`alphabetically`),n.defaultSort)){let e=n.sortType===`alpha`?`name`:`number`;a.push(`icon-sort-${e}-${n.defaultSort===`desc`?`down`:`up`}`)}let o=n.tip??(n.sortBy&&n.label?t(`Click to sort by {{column}}`,{column:n.label}):``),s=[`data-col="${n.key}"`,a.length?`class="${a.join(` `)}"`:``,n.sortBy?`data-sortby="${n.key}"`:``,o?`data-tip="${o}"`:``].filter(Boolean).join(` `),c=[n.align===`right`?`justify-content:flex-end`:``,n.marginLeft?`margin-left:${n.marginLeft}`:``].filter(Boolean).join(`; `),l=i===r?`<button id="${e}ColumnsButton" data-tip="${t(`Show or hide columns`)}" class="icon-sliders" style="line-height: 0;padding: 0 .2em;"></button>`:``,u=n.icon?`<span class="${n.icon}"></span>`:n.label?`<span>${n.label}</span>`:``;return`<div ${s}${c?` style="${c}"`:``}>${u}${l}</div>`}).join(``)}</div>`}function D(e,t){let n=new Set(t.filter(e=>!e.permanent).map(e=>e.key)),r=t.filter(e=>e.hidden).map(e=>e.key),i=o.get(e,`columns`,()=>null);i===null&&s()&&r.push(...t.filter(e=>e.mobileHidden).map(e=>e.key));let a=new Set(r.filter(e=>n.has(e)));for(let e of i?.hidden??[])n.has(e)&&a.add(e);for(let e of i?.shown??[])a.delete(e);return a}function O(e,t,n){let r=n.filter(e=>!e.permanent).map(e=>e.key),i={hidden:r.filter(e=>t.has(e)),shown:r.filter(e=>!t.has(e))};o.set(e,`columns`,i)}var k=new Map;function A(e){let t=k.get(e);if(!t)return new Set;let n=D(e,t.columns);for(let e of t.modeHidden)n.add(e);return n}function j(e,t){let n=r(e),i=`${e}ColumnsStyle`,a=r(i);if(a||(a=document.createElement(`style`),a.id=i,document.head.appendChild(a)),a.textContent=Array.from(t).map(t=>`#${e} [data-col="${t}"] {display: none}`).join(`
`),!n)return;let o=k.get(e);if(!o)return;n.style.setProperty(`--table-columns`,function(e,t){return e.filter(e=>!t.has(e.key)).map(e=>e.width??`auto`).join(` `)}(o.columns,t));let s=T(o.columns,t),c=r(`${e}Header`)?.querySelectorAll(`:scope > [data-col]`)[s],l=r(`${e}ColumnsButton`);if(!c||!l)return;c.appendChild(l);let u=r(`${e}ColumnsPicker`);u&&l.insertAdjacentElement(`afterend`,u)}function M(e,t){let n=k.get(e);n&&(n.modeHidden=new Set(t),j(e,A(e)))}function N({dialogId:e,columns:i,onChange:a}){let s=`${e}ColumnsPicker`,c=r(e),l=null,u=()=>{l?.(),l=null},d=r(`${e}ColumnsButton`);d&&(c?.addEventListener(`dialog:close`,u,{once:!0}),d.addEventListener(`click`,()=>{if(r(s)){u();return}u();let c=D(e,i),f=document.createElement(`div`);f.id=s,f.style.cssText=`
      position: fixed;
      z-index: 100;
      width: max-content;
      min-width: 100px;
      max-height: 40vh;
      overflow-y: auto;
      white-space: nowrap;
      padding: 0.6em 0.4em;
      background: #eee;
      border: 1px solid #bbb;
    `,f.innerHTML=`${i.filter(e=>!e.permanent).map(e=>`<label style="display: flex; align-items: center; cursor: pointer;">
      <input class="native" type="checkbox" data-key="${e.key}" ${c.has(e.key)?``:`checked`} />
      ${e.label||n(e.key)}
    </label>`).join(``)}
      <div style="display: flex; justify-content: flex-end; gap: 0.2em; margin-top: 0.5em;">
        <button id="${s}Invert" type="button" class="icon-exchange" data-tip="${t(`Invert columns visibility`)}" aria-label="${t(`Invert columns visibility`)}"></button>
        <button id="${s}RestoreDefaults" type="button" class="icon-ccw" data-tip="${t(`Restore default columns visibility`)}" aria-label="${t(`Restore default columns visibility`)}"></button>
      </div>`;let p=e=>{f.querySelectorAll(`input[data-key]`).forEach(t=>{t.checked=!e.has(t.dataset.key)})};f.addEventListener(`change`,t=>{let n=t.target,r=D(e,i),o=n.dataset.key;n.checked?r.delete(o):r.add(o),O(e,r,i),a(r)}),f.querySelector(`#${s}Invert`)?.addEventListener(`click`,()=>{let t=function(e,t){let n=D(e,t),r=new Set(t.filter(e=>!e.permanent&&!n.has(e.key)).map(e=>e.key));return O(e,r,t),r}(e,i);p(t),a(t)}),f.querySelector(`#${s}RestoreDefaults`)?.addEventListener(`click`,()=>{let t=function(e,t){return o.remove(e,`columns`),D(e,t)}(e,i);p(t),a(t)}),d.insertAdjacentElement(`afterend`,f),(()=>{let e=d.getBoundingClientRect(),{width:t,height:n}=f.getBoundingClientRect(),r=e.bottom+2+n<=window.innerHeight-4,i=e.top-2-n>=4,a=r||!i?e.bottom+2:e.top-n-2;f.style.top=`${Math.max(4,Math.min(a,window.innerHeight-n-4))}px`,f.style.left=`${Math.max(4,Math.min(e.left,window.innerWidth-t-4))}px`})(),l=()=>{f.remove(),document.removeEventListener(`mousedown`,m)};let m=e=>{(!d.isConnected||!f.contains(e.target)&&e.target!==d)&&u()};document.addEventListener(`mousedown`,m)}))}function P({dialogId:e,columns:t,onUpdate:n}){k.set(e,{columns:t,modeHidden:new Set}),j(e,A(e));let r=()=>{j(e,A(e)),n()};N({dialogId:e,columns:t,onChange:r}),o.onReset(e,`columns`,r)}var F=100,I=[`n`,`e`,`s`,`w`,`se`,`sw`,`ne`,`nw`],L=`input, select, textarea, button, object, a[href], area[href], [tabindex]`,R={my:`center`,at:`center`,of:`svg`},z=0,B=new class{#e=new Map;open(e,t){let n=i(e),r=this.#e.get(e);if(r?.content===n&&r.window.isConnected){if(t&&(r.options.className&&r.window.classList.remove(r.options.className),r.options={...t},t.rememberPosition===!1&&(r.manual=null)),this.#r(r),r.window.hidden){this.#i(r);return}this.#d(r),this.#f(r),this.#m(r);return}r?.window.remove();let a=this.#n(n,t??{});this.#e.set(e,a),this.#i(a)}update(e,t){let n=this.#t(e);n&&(`className`in t&&n.options.className&&n.window.classList.remove(n.options.className),Object.assign(n.options,t),`title`in t&&this.#s(n),(`buttons`in t||`footer`in t)&&this.#l(n),`resizable`in t&&this.#u(n),t.className&&n.window.classList.add(t.className),this.#d(n),`position`in t&&this.#f(n),`fullscreen`in t&&this.#p(n,!!t.fullscreen))}close(e){let t=this.#t(e);if(!t||t.options.beforeClose?.()===!1)return;let{window:n,content:r,options:i,overlay:a,opener:s}=t;a?.remove(),t.overlay=null,X(n,s),i.persistent?n.hidden=!0:(this.#e.delete(e),o.forget(e)),i.onClose?.(),r.dispatchEvent(new CustomEvent(`dialog:close`)),i.persistent||n.remove()}closeAll(e,{keepMessages:t=!1,minimized:n=!1,byEscape:r=!1}={}){for(let[i,{content:a,window:o,options:s}]of this.#e)e&&a.matches(e)||r&&s.closeOnEscape===!1||t&&a.classList.contains(`message`)||(n||!o.classList.contains(`dialog-minimized`))&&this.close(i)}refresh(e){for(let t of e?[e]:[...this.#e.keys()])this.#t(t)?.options.onRefresh?.()}isOpen(e){return!!this.#t(e)}destroy(e){this.#e.get(e)?.overlay?.remove(),this.#e.delete(e);let t=r(e);t&&(t.closest(`.dialog-window`)?.remove(),t.remove(),o.forget(e))}message({id:e=`message${++z}`,message:n,buttons:r=[{label:t(`OK`)}],title:a=t(`Warning`),width:o=`26em`,position:s=R,...c}){this.destroy(e);let l=document.createElement(`p`);l.className=`dialog-message`,typeof n==`string`?l.innerHTML=n:l.append(n);let u=document.createElement(`div`);return u.id=e,u.className=`message`,u.append(l),i(`dialogs`).append(u),this.open(e,{...c,title:a,width:o,position:s,rememberPosition:!1,buttons:r.map(({onClick:t,...n})=>({...n,onClick:n=>{t?.(n)!==!1&&this.close(e)}}))}),l}confirm({id:e,title:n=t(`Confirm action`),message:r=`${t(`Are you sure you want to continue?`)}<br>${t(`This action cannot be reverted`)}`,confirm:i=t(`Continue`),cancel:a=t(`Cancel`),onConfirm:o,onCancel:s,event:c,width:l,modal:u}){if(U(c))return void o?.();let d=t(`Hold Shift when clicking the button to skip the confirmation`),f=this.message({id:e,title:n,message:r,width:l,modal:u,buttons:[{label:i,tip:d,onClick:()=>o?.()},{label:a,onClick:()=>s?.()}]}).closest(`.dialog-window`),[p,m]=f.querySelectorAll(`.dialog-buttonset > button`);p.focus(),f.addEventListener(`keydown`,e=>{e.key===`Enter`&&document.activeElement!==m&&(e.preventDefault(),e.stopPropagation(),p.click())})}prompt(e,n,r){let{title:i=t(`Enter value`),step:a,min:o,max:s,required:c=!0}=n,l=typeof n.default==`number`?`number`:`text`,u=document.createElement(`input`);Object.assign(u,{type:l,className:`dialog-prompt`,autocomplete:`off`,required:c,placeholder:`type a ${l}`}),a!==void 0&&(u.step=String(a)),o!==void 0&&(u.min=String(o)),s!==void 0&&(u.max=String(s)),u.value=String(n.default);let d=document.createElement(`div`);d.innerHTML=e,d.append(u);let f=()=>{if(!u.reportValidity())return!1;r(l===`number`?+u.value:u.value)};this.message({id:`prompt`,title:i,message:d,buttons:[{label:t(`Confirm`),onClick:f},{label:t(`Cancel`)}]}),u.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),f()!==!1&&this.close(`prompt`))}),u.focus()}#t(e){let t=this.#e.get(e);if(t){if(!t.window.isConnected||!t.content.isConnected)this.#e.delete(e);else return t.window.hidden?void 0:t}}#n(e,n){let{id:r}=e,a=document.createElement(`div`);a.className=`dialog-window`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-labelledby`,`${r}-dialog-title`),a.tabIndex=-1,a.innerHTML=`<div class="dialog-titlebar">
      <span id="${r}-dialog-title" class="dialog-title"></span>
      <button type="button" class="dialog-titlebar-button dialog-titlebar-reset icon-ccw" data-tip="${t(`Reset the dialog: restore its default position, columns and sorting`)}" aria-label="${t(`Reset the dialog`)}" hidden></button>
      <button type="button" class="dialog-titlebar-button dialog-titlebar-collapse" data-tip="${t(`Minimize / maximize`)}" aria-label="${t(`Minimize / maximize`)}">_</button>
      <button type="button" class="dialog-titlebar-button dialog-titlebar-close" data-tip="${t(`Close`)}" title="${t(`Close`)}" aria-label="${t(`Close`)}">✕</button>
    </div>`,e.classList.add(`dialog-content`),a.append(e),i(`dialogs`).append(a);let s=n.rememberPosition!==!1,c={id:r,options:{...n},content:e,window:a,buttonpane:null,overlay:null,opener:null,windowed:null,manual:s?o.get(r,`position`,()=>null):null};return this.#r(c),this.#a(c),c}#r(e){this.#s(e),this.#c(e),this.#l(e),this.#u(e),e.options.className&&e.window.classList.add(e.options.className)}#i(e){let{window:t,options:n}=e;if(e.opener=document.activeElement,t.hidden=!1,e.content.style.display===`none`&&(e.content.style.display=``),this.#d(e),this.#f(e),t.style.zIndex=String(F),this.#m(e),n.modal){let n=document.createElement(`div`);n.className=`dialog-overlay`,n.style.zIndex=String(Number(t.style.zIndex)-1),n.addEventListener(`mousedown`,e=>e.preventDefault()),t.before(n),e.overlay=n}}#a(e){let{id:t,window:n}=e,r=n.querySelector(`.dialog-titlebar`),i=n.querySelector(`.dialog-titlebar-reset`);if(n.addEventListener(`pointerdown`,()=>this.#m(e)),n.addEventListener(`keydown`,t=>this.#o(e,t)),r.addEventListener(`mousedown`,e=>{e.target.closest(`button`)||e.preventDefault()}),r.addEventListener(`pointerdown`,t=>{t.button===0&&!t.target.closest(`button`)&&this.#h(e,t)}),n.querySelector(`.dialog-titlebar-collapse`).addEventListener(`click`,()=>{n.classList.toggle(`dialog-minimized`)}),n.querySelector(`.dialog-titlebar-close`).addEventListener(`click`,()=>this.close(t)),i.addEventListener(`click`,()=>o.reset(t)),e.options.rememberPosition===!1)return;let a=()=>{i.hidden=!o.hasLayout(t)};a(),o.onChange(t,a),o.onReset(t,`position`,()=>{e.manual=null,this.#f(e)})}#o(e,t){if(t.defaultPrevented)return;if(t.key===`Escape`&&e.options.closeOnEscape!==!1){t.preventDefault(),this.close(e.id);return}if(t.key!==`Tab`)return;let n=Array.from(e.window.querySelectorAll(L)).filter(Y),r=n[0],i=n.at(-1);if(!r||!i)return;let a=t.target;((t.shiftKey?a===r:a===i)||a===e.window)&&(t.preventDefault(),(t.shiftKey?i:r).focus())}#s({window:e,options:t}){e.querySelector(`.dialog-title`).textContent=t.title||`\xA0`}#c({window:e,options:t}){let n=e.querySelector(`.dialog-titlebar-reset`);for(let t of e.querySelectorAll(`.dialog-titlebar-custom`))t.remove();for(let{id:e,label:r,tip:i,className:a,onClick:o}of t.titlebarButtons??[]){let t=document.createElement(`button`);e&&(t.id=e),t.type=`button`,t.className=`dialog-titlebar-button dialog-titlebar-custom ${a}`,t.dataset.tip=i,t.setAttribute(`aria-label`,r),t.addEventListener(`click`,o),n?.before(t)}}#l(e){e.buttonpane?.remove(),e.buttonpane=null;let{buttons:t=[],footer:n}=e.options;if(!t.length&&!n)return;let r=document.createElement(`div`);r.className=`dialog-buttonpane`;let i=document.createElement(`div`);i.className=`dialog-buttonset`;for(let{label:e,onClick:n,tip:r,className:a}of t){let t=document.createElement(`button`);t.type=`button`,t.textContent=e,r&&(t.dataset.tip=r),a&&(t.className=a),t.addEventListener(`click`,n),i.append(t)}r.append(i),typeof n==`string`?r.insertAdjacentHTML(`afterbegin`,n):n&&r.prepend(n),e.content.after(r),e.buttonpane=r}#u(e){let{window:t,options:n}=e;for(let e of t.querySelectorAll(`:scope > .dialog-resize`))e.remove();if(n.resizable)for(let n of I){let r=document.createElement(`div`);r.className=`dialog-resize dialog-resize-${n}`,r.addEventListener(`mousedown`,e=>e.preventDefault()),r.addEventListener(`pointerdown`,t=>{t.button===0&&this.#g(e,n,t)}),t.append(r)}}#d({window:e,content:t,options:n}){let{width:r,height:i=`auto`,minWidth:a=150,minHeight:o,maxHeight:s}=n;Object.assign(t.style,{width:`auto`,minHeight:`0`,maxHeight:`none`,height:`0`});let c=typeof r==`number`&&a>r?a:r;e.style.height=`auto`,e.style.width=typeof c==`number`?`${c}px`:c??``;let l=e.getBoundingClientRect().height;i===`auto`?(t.style.minHeight=o===void 0?``:`${Math.max(0,o-l)}px`,t.style.maxHeight=s===void 0?`none`:`${Math.max(0,s-l)}px`,t.style.height=`auto`):t.style.height=`${Math.max(0,i-l)}px`}#f(e){let{window:t,options:n,manual:r}=e,i=n.position??{},a=t.getBoundingClientRect();W(t,r?K(r,t):f(i,a,J(i.of),q()))}#p(e,t){let{window:n,options:r}=e;if(t===!!e.windowed)return;if(t){e.windowed={width:r.width,height:r.height,point:G(n)};let{width:t,height:i}=q();r.width=t-(n.offsetWidth-n.clientWidth),r.height=i,this.#d(e),W(n,{left:0,top:0});return}let{width:i,height:a,point:o}=e.windowed;Object.assign(r,{width:i,height:a}),e.windowed=null,this.#d(e),W(n,o)}#m({window:e}){let t=Array.from(i(`dialogs`).querySelectorAll(`:scope > .dialog-window`)).filter(t=>t!==e&&!t.hidden),n=Math.max(...t.map(e=>Number(getComputedStyle(e).zIndex)||0));n>=Number(e.style.zIndex)&&(e.style.zIndex=String(n+1))}#h(e,t){let{window:n}=e,r=G(n);c(t,(e,t)=>W(n,K({left:r.left+e,top:r.top+t},n)),t=>{t&&(e.manual=G(n),e.options.rememberPosition!==!1&&o.set(e.id,`position`,e.manual))})}#g(t,n,r){let{window:i,options:a}=t,o=i.getBoundingClientRect(),s=i.offsetWidth-i.clientWidth,l=i.offsetHeight-i.clientHeight,{minWidth:u=150,maxWidth:d=1/0,minHeight:f=10,maxHeight:p=1/0}=a,m=o.height-parseFloat(getComputedStyle(t.content).height),{width:h,height:g}=q();c(r,(r,c)=>{let{width:_,height:v}=o;n.includes(`e`)&&(_=e(o.width+r,0,h-o.left)),n.includes(`w`)&&(_=e(o.width-r,0,o.right)),n.includes(`s`)&&(v=e(o.height+c,0,g-o.top)),n.includes(`n`)&&(v=e(o.height-c,0,o.bottom)),_=e(_,u+s,d+s),v=e(v,Math.max(f+l,m),p+l),a.width=_-s,a.height=v,this.#d(t),W(i,{left:n.includes(`w`)?o.right-_:o.left,top:n.includes(`n`)?o.bottom-v:o.top})},e=>{e&&(t.manual=G(i),a.onResize?.())})}},V=!1,H={shift:!1,time:0};if(typeof window<`u`&&typeof window.addEventListener==`function`){let e=e=>t=>{t.key===`Shift`&&(V=e)};window.addEventListener(`keydown`,e(!0),!0),window.addEventListener(`keyup`,e(!1),!0),window.addEventListener(`blur`,()=>{V=!1}),window.addEventListener(`click`,e=>H={shift:e.shiftKey,time:Date.now()},!0)}function U(e){return!!e?.shiftKey||V||H.shift&&Date.now()-H.time<300}function W(e,{left:t,top:n}){e.style.left=`${t}px`,e.style.top=`${n}px`}function G(e){return{left:parseFloat(e.style.left)||0,top:parseFloat(e.style.top)||0}}function K({left:t,top:n},r){let{width:i,height:a}=q(),o=r.getBoundingClientRect();return{left:e(t,0,Math.max(i-o.width,0)),top:e(n,0,Math.max(a-o.height,0))}}function q(){let{clientWidth:e,clientHeight:t}=document.documentElement;return{left:0,top:0,width:e||window.innerWidth,height:t||window.innerHeight}}function J(e){let t=typeof e==`string`?document.querySelector(e):e;if(!(t instanceof Element))return q();let{left:n,top:r,width:i,height:a}=t.getBoundingClientRect();return{left:n,top:r,width:i,height:a}}function Y(e){return e.tabIndex<0||e.disabled?!1:e.getClientRects().length>0}function X(e,t){let n=document.activeElement;(!n||n===document.body||e.contains(n))&&(t instanceof HTMLElement&&t!==document.body&&t.isConnected&&t.getClientRects().length&&(t.matches(`input, select, textarea, button, object`)?!t.disabled:t.matches(`a[href], area[href], [tabindex]`))?t.focus():n?.blur?.())}export{E as a,c,S as i,C as n,w as o,P as r,M as s,B as t};