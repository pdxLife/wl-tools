import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Er as t,Fa as n,Ma as r,Rn as i,lr as a,n as o,nn as s,rn as c}from"./options-model-g1quuUeT.js";import{t as l}from"./controllers-DcUC90yF.js";import{D as u,H as d,u as f}from"./app-qdxBEmce.js";import{t as p}from"./heightmap-generator-BABUQZ_L.js";import{n as m,o as h}from"./draw-heightmap-D6JxLIIg.js";import{t as g}from"./dialog-BGHaf-ct.js";import{i as _,r as v}from"./index-GMZ7MzOX.js";import{a as y,i as b}from"./node-utils-C6c-U09T.js";var x=e(t()),S=i(),C=null,w=null;function T(){g.destroy(`heightmapSelection`),y(`heightmapSelectionStyle`)?.remove(),C=w=null,p.clearData()}function E(){if(y(`heightmapSelectionStyle`))return;let e=document.createElement(`style`);e.id=`heightmapSelectionStyle`,e.textContent=`
    div.dialog > div.heightmap-selection {
      width: 70vw;
      height: 70vh;
    }

    .heightmap-selection_container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      grid-gap: 6px;
    }

    @media (max-width: 600px) {
      .heightmap-selection_container {
        grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
        grid-gap: 4px;
      }
    }

    @media (min-width: 2000px) {
      .heightmap-selection_container {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        grid-gap: 8px;
      }
    }

    .heightmap-selection_options {
      display: grid;
      grid-template-columns: 2fr 1fr;
    }

    .heightmap-selection_options > div:first-child {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      align-items: center;
      justify-self: start;
      justify-items: start;
    }

    @media (max-width: 600px) {
      .heightmap-selection_options {
        grid-template-columns: 3fr 1fr;
      }

      .heightmap-selection_options > div:first-child {
        display: block;
      }
    }

    .heightmap-selection_options > div:last-child {
      justify-self: end;
    }

    .heightmap-selection article {
      padding: 4px;
      border-radius: 8px;
      transition: all 0.1s ease-in-out;
      filter: drop-shadow(1px 1px 4px #999);
    }

    .heightmap-selection article:hover {
      background-color: #ddd;
      filter: drop-shadow(1px 1px 8px #999);
      cursor: pointer;
    }

    .heightmap-selection article.selected {
      background-color: #ccc;
      outline: 1px solid var(--dark-solid);
      filter: drop-shadow(1px 1px 8px #999);
    }

    .heightmap-selection article > div {
      display: flex;
      justify-content: space-between;
      padding: 2px 1px;
    }

    .heightmap-selection article > img {
      width: 100%;
      aspect-ratio: var(--preview-aspect-ratio);
      border-radius: 8px;
      object-fit: fill;
    }

    .heightmap-selection article .regeneratePreview {
      outline: 1px solid #bbb;
      padding: 1px 3px;
      border-radius: 4px;
      transition: all 0.1s ease-in-out;
    }

    .heightmap-selection article .regeneratePreview:hover {
      outline: 1px solid #666;
    }

    .heightmap-selection article .regeneratePreview:active {
      outline: 1px solid #333;
      color: #000;
      transform: rotate(45deg);
    }
  `,document.head.appendChild(e)}function D(){g.destroy(`heightmapSelection`);let e=w,t=C;if(!e||!t)return;let n=h.names().map(e=>`<option value="${e}">${a[e]??e}</option>`).join(``),i=`<div id="heightmapSelection" class="dialog stable">
    <div class="heightmap-selection">
      <section data-tip="${_(`Select heightmap template – template provides unique, but similar-looking maps on generation`)}">
        <header><h1>${_(`Heightmap templates`)}</h1></header>
        <div class="heightmap-selection_container"></div>
      </section>
      <section data-tip="${_(`Select precreated heightmap – it will be the same for each map`)}">
        <header><h1>${_(`Precreated heightmaps`)}</h1></header>
        <div class="heightmap-selection_container"></div>
      </section>
      <section>
        <header><h1>${_(`Options`)}</h1></header>
        <div class="heightmap-selection_options">
          <div>
            <label data-tip="${_(`Rerender all preview images`)}" class="checkbox-label" id="heightmapSelectionRedrawPreview">
              <i class="icon-cw"></i>
              ${_(`Redraw preview`)}
            </label>
            <div>
              ${d(`heightmapSelectionRenderOcean`,_(`Render ocean heights`),``,`data-tip="${_(`Draw heights of water cells`)}"`)}
            </div>
            <div data-tip="${_(`Color scheme used for heightmap preview`)}">
              ${_(`Color scheme`)}
              <select id="heightmapSelectionColorScheme">${n}</select>
            </div>
          </div>
          <div>
            <button data-tip="${_(`Template Editor`)}" data-tool="templateEditor" id="heightmapSelectionEditTemplates">${_(`Edit Templates`)}</button>
            <button data-tip="${_(`Image Converter`)}" data-tool="imageConverter" id="heightmapSelectionImportHeightmap">${_(`Import Heightmap`)}</button>
          </div>
        </div>
      </section>
    </div>
  </div>`;b(`dialogs`).insertAdjacentHTML(`beforeend`,i);let o=document.getElementsByClassName(`heightmap-selection_container`);o[0].innerHTML=Object.keys(r).map(n=>{let i=r[n].name;return Math.random=(0,x.default)(S),`<article data-id="${n}" data-seed="${S}">
        <img src="${R(p.fromTemplate(e,n,t))}" alt="${i}" />
        <div>
          ${i}
          <span data-tip="${_(`Regenerate preview`)}" class="icon-cw regeneratePreview"></span>
        </div>
      </article>`}).join(``),o[1].innerHTML=Object.keys(f).map(e=>{let t=f[e].name;return P(e),`<article data-id="${e}" data-seed="${S}">
        <img alt="${t}" />
        <div>${t}</div>
      </article>`}).join(``)}function O(){b(`heightmapSelection`).addEventListener(`click`,e=>{let t=e.target,n=t.closest(`#heightmapSelection article`);if(!n)return;let r=n.dataset.id;r&&(t.matches(`span.icon-cw`)&&F(n,r),A(r))}),b(`heightmapSelectionRenderOcean`).addEventListener(`change`,I),b(`heightmapSelectionColorScheme`).addEventListener(`change`,I),b(`heightmapSelectionRedrawPreview`).addEventListener(`click`,I),b(`heightmapSelectionEditTemplates`).addEventListener(`click`,e=>L(e.currentTarget)),b(`heightmapSelectionImportHeightmap`).addEventListener(`click`,e=>L(e.currentTarget))}function k(){return b(`heightmapSelection`).querySelector(`.selected`)?.dataset?.id}function A(e){let t=b(`heightmapSelection`);t.querySelector(`.selected`)?.classList?.remove(`selected`),t.querySelector(`[data-id="${e}"]`)?.classList?.add(`selected`)}function j(){let{width:e,height:t,density:r,sampling:i,jitter:a}=options.generation.graph;return{width:e,height:t,points:n(r),sampling:i,jitter:a}}function M(){let e=C??j(),t=options.map.graph;if([`width`,`height`,`points`,`sampling`,`jitter`].some(n=>t[n]!==e[n]))return c.generate(S,e);let n=structuredClone(grid);return c.resetHeights(n),n}function N(e){let t=w,n=C;if(!t||!n)return;let r=R(p.fromTemplate(t,e,n));b(`heightmapSelection`).querySelector(`[data-id="${e}"]`)?.querySelector(`img`)?.setAttribute(`src`,r)}async function P(e){let t=w,n=C;if(!t||!n)return;let r=await p.fromPrecreated(t,e,n);if(t!==w)return;let i=R(r);b(`heightmapSelection`).querySelector(`[data-id="${e}"]`)?.querySelector(`img`)?.setAttribute(`src`,i)}function F(e,t){if(!w)return;c.resetHeights(w);let n=i();e.dataset.seed=n,Math.random=(0,x.default)(n),N(t)}function I(){if(!w)return;c.resetHeights(w);let e=b(`heightmapSelection`).querySelectorAll(`article`);for(let t of e){let{id:e,seed:n}=t.dataset;e&&n&&(Math.random=(0,x.default)(n),e in r?N(e):P(e))}}function L(e){let t=e.dataset.tool;t&&g.confirm({title:e.dataset.tip??``,message:v(_(`Opening the tool will erase the current map`),_(`Are you sure you want to proceed?`)),confirm:_(`Continue`),onConfirm:()=>l.HeightmapEditor.open({mode:`erase`,tool:t})})}function R(e){if(!w||!C||!e?.length)return``;let t=h.get(b(`heightmapSelectionColorScheme`).value),n=b(`heightmapSelectionRenderOcean`).checked;return m({heights:e,raster:c.getRaster(w,C.width,C.height),scheme:t,renderOcean:n})}var z={open:function(){g.closeAll(`.stable`),C=j(),w=M(),E(),D(),O(),A(options.generation.template),b(`heightmapSelection`).style.setProperty(`--preview-aspect-ratio`,`${C.width}/${C.height}`),I(),g.open(`heightmapSelection`,{title:_(`Select Heightmap`),position:{my:`center`,at:`center`,of:`svg`},onClose:T,buttons:[{label:_(`Cancel`),onClick:()=>{g.close(`heightmapSelection`)}},{label:_(`Select`),onClick:()=>{let e=k();e&&(o.set(t=>t.generation.template=e),u.syncOptionInputs(),s.set(`template`,options.generation.template),g.close(`heightmapSelection`))}},{label:_(`New Map`),onClick:()=>{let e=k();if(!e)return;o.set(t=>t.generation.template=e),u.syncOptionInputs(),s.set(`template`,options.generation.template);let t=b(`heightmapSelection`).querySelector(`.selected`)?.dataset?.seed,n=w,r=C;g.close(`heightmapSelection`),n&&r&&u.regeneratePrompt({seed:t,graph:n,...r})}}]})}};export{z as HeightmapSelection};