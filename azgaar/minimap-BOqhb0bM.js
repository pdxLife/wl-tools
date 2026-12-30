import{t as e}from"./layers-BfH8EJ-D.js";import{n as t}from"./viewport-CaSi_67N.js";import{t as n}from"./dialog-BGHaf-ct.js";import{t as r}from"./camera-8e9lhl30.js";import{O as i,T as a,i as o}from"./index-GMZ7MzOX.js";import{a as s,i as c}from"./node-utils-C6c-U09T.js";var l=640,u;function d(){n.destroy(`minimap`);let e=`<div id="minimap" class="dialog stable">
      <div id="minimapViewportWrap">
        <svg id="minimapSurface" preserveAspectRatio="xMidYMid meet" aria-label="${o(`Map minimap`)}">
          <g id="minimapLayers"></g>
          <rect id="minimapViewport"></rect>
        </svg>
      </div>
    </div>`;c(`dialogs`).insertAdjacentHTML(`beforeend`,e),c(`minimapSurface`).addEventListener(`click`,p),s(`minimapStyles`)?.remove();let t=document.createElement(`style`);t.id=`minimapStyles`,t.textContent=`
    #minimap {
      padding: 0;
      overflow: hidden;
      background: transparent;
    }

    #minimapViewportWrap {
      position: relative;
      width: 20em;
      border: 0;
    }

    #minimapSurface {
      display: block;
      width: 100%;
      height: auto;
      cursor: crosshair;
    }

    #minimapLayers {
      pointer-events: none;
    }

    #minimapViewport {
      fill: rgba(190, 255, 137, 0.1);
      stroke: #624954;
      stroke-width: 1;
      stroke-dasharray: 4;
      vector-effect: non-scaling-stroke;
      pointer-events: none;
    }
  `,document.head.append(t)}function f(){u?.(),u=void 0,n.destroy(`minimap`),s(`minimapStyles`)?.remove()}function p(e){let n=s(`minimapSurface`);if(!n)return;let i=n.createSVGPoint();i.x=e.clientX,i.y=e.clientY;let o=n.getScreenCTM();if(!o)return;let c=i.matrixTransform(o.inverse()),l=a(c.x,0,options.map.graph.width),u=a(c.y,0,options.map.graph.height);r.zoomTo(l,u,t.scale,450)}function m(){let t=e.all.filter(t=>t.parent===`viewbox`&&e.isOn(t.id)),{width:n,height:r}=options.map.graph;c(`minimapLayers`).innerHTML=t.map(({id:e,canvas:t})=>t?`<image data-canvas="${e}" width="${n}" height="${r}"/>`:`<use href="#${e}"/>`).join(``),h()}function h(){let{width:t,height:n}=options.map.graph;for(let r of c(`minimapLayers`).querySelectorAll(`[data-canvas]`)){let i=e.get(r.dataset.canvas);r.setAttribute(`href`,i.canvas.getPicture(l,Math.round(l*n/t))),r.setAttribute(`style`,i.getCanvas().getAttribute(`style`)??``)}}function g(){let e=s(`minimapSurface`),n=s(`minimapViewport`);if(!e||!n)return;e.setAttribute(`viewBox`,`0 0 ${options.map.graph.width} ${options.map.graph.height}`);let r=t.scale?1/t.scale:1,a=Math.max(0,-t.x*r),o=Math.max(0,-t.y*r),c=Math.min(options.map.graph.width,a+t.width*r),l=Math.min(options.map.graph.height,o+t.height*r);n.setAttribute(`x`,String(i(a,3))),n.setAttribute(`y`,String(i(o,3))),n.setAttribute(`width`,String(i(Math.max(0,c-a),3))),n.setAttribute(`height`,String(i(Math.max(0,l-o),3)))}var _={open:function(){n.closeAll(`#minimap, .stable`),d(),m(),g(),u?.();let t=[r.onMove(g),e.subscribe(m)],i=e.all.filter(e=>e.canvas).map(e=>e.getCanvas());for(let e of i)e.addEventListener(`drawn`,h);u=()=>{for(let e of t)e();for(let e of i)e.removeEventListener(`drawn`,h)},n.open(`minimap`,{title:o(`Minimap`),width:`auto`,position:{my:`left bottom`,at:`left+10 bottom-25`,of:`svg`},onClose:f})}};export{_ as Minimap};