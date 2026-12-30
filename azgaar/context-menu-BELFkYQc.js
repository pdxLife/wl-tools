import{t as e}from"./controllers-DcUC90yF.js";import{Ar as t,dn as n}from"./options-model-g1quuUeT.js";import{t as r}from"./layers-BfH8EJ-D.js";import{r as i}from"./connection-Dhapq7WW.js";import{t as a}from"./map-pointer-Cf6zH0Xs.js";import{m as o,p as s}from"./app-qdxBEmce.js";import{a as c,r as l}from"./reveal-BjmXaosJ.js";import{O as u,i as d,p as f}from"./index-GMZ7MzOX.js";import{a as p}from"./node-utils-C6c-U09T.js";var m=[`Escape`,`ArrowDown`,`ArrowUp`,`Enter`,` `],h=new class{root;events;rows=[];cell=0;point=[0,0];open(e){if(this.close(),!pack.cells?.p)return;let[n,r]=a(e),i=t.findCell(n,r);i!==void 0&&(this.cell=i,this.point=[u(n,2),u(r,2)],this.rows=this.collect(e.clientX,e.clientY,i),this.render(e.clientX,e.clientY),this.listen())}close(){this.root?.remove(),this.root=void 0,this.rows=[],this.events?.abort(),this.events=void 0}collect(e,t,i){let a=new Map,s=(e,t)=>{let r=n.key(e);!a.has(r)&&n.get(e)&&a.set(r,{ref:e,element:t})};r.standIn(this.point);for(let n of document.elementsFromPoint(e,t)){let e=o(n);e&&s(e,n)}let c=a.values().next().value;for(let e of n.at(i))s(e,this.element(e));let l=({ref:e})=>n.getDisplay(e).scale,u=[...a.values()].filter(e=>e!==c).sort((e,t)=>l(t)-l(e));return c?[c,...u]:u}render(e,t){let r=document.createElement(`div`);r.id=`contextMenu`,r.setAttribute(`role`,`menu`);let a=this.rows.map(({ref:e,element:t},r)=>{let{kind:i,icon:a}=n.getDisplay(e),o=!t&&this.hidden(e),s=n.getName(e);return`<button type="button" role="menuitem" data-index="${r}" ${o?`class="dim" data-tip="${d(`The layer is hidden`)}"`:``}>
        <span class="${a}"></span><span class="name">${f(s||i)}</span>${s?`<span class="kind">${f(i)}</span>`:``}
      </button>`}),o=this.rows.find(({ref:e})=>e.type===`regiment`)?.ref;o&&n.get(o)&&!options.app.mode&&a.push(`<button type="button" role="menuitem" data-action="attack">
        <span class="icon-button-melee"></span><span class="name">${d(`Attack foreign regiment`)}</span>
      </button>`),i()&&a.push(`<button type="button" role="menuitem" data-action="ask">
        <span class="icon-help"></span><span class="name">${d(`What's there?`)}</span>
      </button>`),r.innerHTML=`
      <style>
        #contextMenu {
          position: fixed;
          z-index: 100000;
          box-sizing: border-box;
          min-width: 14em;
          max-width: min(24em, calc(100vw - 8px));
          max-height: calc(100vh - 8px);
          overflow-y: auto;
          padding: 0.25em;
          background: var(--bg-dialogs, rgb(250 250 250 / 97%));
          color: #30343b;
          box-shadow: 0 0.5em 1.5em #00000030;
          font: 1.1em/1.3 var(--sans-serif);
        }

        #contextMenu button {
          display: flex;
          align-items: center;
          gap: 0.6em;
          width: 100%;
          padding: 0.3em 0.6em;
          border: 0;
          background: transparent;
          color: inherit;
          font: inherit;
          text-align: left;
          cursor: pointer;
        }

        #contextMenu button:hover,
        #contextMenu button:focus-visible {
          outline: none;
          background: color-mix(in srgb, var(--dark-solid) 12%, transparent);
        }

        #contextMenu button.dim {
          opacity: 0.55;
        }

        #contextMenu button[data-index] + button[data-action] {
          margin-top: 0.25em;
          border-top: 1px solid color-mix(in srgb, var(--bg-main) 22%, transparent);
        }

        #contextMenu button > [class^="icon-"] {
          flex: 0 0 1.3em;
          color: var(--dark-solid);
          text-align: center;
        }

        #contextMenu .name {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        #contextMenu .kind {
          color: color-mix(in srgb, currentColor 55%, transparent);
          font-size: 0.85em;
          white-space: nowrap;
        }
      </style>
      ${a.join(``)}`,document.body.append(r);let{width:s,height:c}=r.getBoundingClientRect();r.style.left=`${Math.max(4,Math.min(e,window.innerWidth-s-4))}px`,r.style.top=`${Math.max(4,Math.min(t,window.innerHeight-c-4))}px`,this.root=r}listen(){let e=this.root;if(!e)return;this.events=new AbortController;let t=this.events.signal,n={capture:!0,signal:t};e.addEventListener(`click`,e=>this.activate(e.target),{signal:t}),e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:t});let r=e=>m.includes(e.key);window.addEventListener(`keydown`,e=>{r(e)?((e.key===`ArrowDown`||e.key===`ArrowUp`)&&this.move(e.key===`ArrowDown`?1:-1),e.key!==`Enter`&&e.key!==` `&&e.preventDefault(),e.stopImmediatePropagation()):this.close()},n),window.addEventListener(`keyup`,e=>{r(e)&&(e.stopImmediatePropagation(),e.key===`Escape`&&this.close())},n);let i=t=>{e.contains(t.target)||this.close()};window.addEventListener(`pointerdown`,i,n),window.addEventListener(`wheel`,i,n);for(let e of[`blur`,`resize`,`map:generated`])window.addEventListener(e,()=>this.close(),{signal:t})}move(e){let t=Array.from(this.root?.querySelectorAll(`button`)??[]),n=t.indexOf(document.activeElement);t[n===-1?e>0?0:t.length-1:(n+e+t.length)%t.length]?.focus()}activate(e){let t=e.closest(`button`);if(!t)return;if(t.dataset.action===`ask`){this.ask();return}if(t.dataset.action===`attack`){this.attack();return}let n=this.rowOf(t);this.close(),r.standIn(this.point),!n||n.element&&s(n.element)||l(n.ref)||c(n.ref)}attack(){let t=this.rows.find(({ref:e})=>e.type===`regiment`)?.ref;this.close(),t&&e.RegimentEditor.attack(`#${n.getElementId(t)}`)}ask(){let[t,n]=this.point,r=`${d(`What's there?`)} cell:${this.cell}, x:${t}, y:${n}`;this.close(),e.Assistant.ask(r)}element(e){let t=this.hidden(e)?null:p(n.getElementId(e)??``);return t&&!t.closest(`[data-layer=labels]`)?t:void 0}hidden(e){let{layers:t}=n.getDisplay(e);return t.length>0&&!t.some(e=>r.isOn(e))}rowOf(e){let t=e?.closest(`button[data-index]`)?.dataset.index;return t===void 0?void 0:this.rows[Number(t)]}};export{h as ContextMenu};