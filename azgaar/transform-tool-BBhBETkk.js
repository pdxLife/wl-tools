import{Na as e,Pa as t,n}from"./options-model-g1quuUeT.js";import{n as r}from"./map-history-CUo0IvVS.js";import{t as i}from"./map-restoration-DPkRPsfJ.js";import{D as a,H as o,P as s,n as c}from"./app-qdxBEmce.js";import{t as l}from"./layers-BfH8EJ-D.js";import{t as u}from"./services-BzIJTRAR.js";import{t as d}from"./dialog-BGHaf-ct.js";import{t as f}from"./camera-8e9lhl30.js";import{a as p,r as m,t as h}from"./canvas-TNp5hEwk.js";import{t as g}from"./toasts-BWfgyVDa.js";import{O as _,T as v,i as y,r as b}from"./index-GMZ7MzOX.js";import{n as x}from"./logger-mqc6L8RD.js";import{a as S,i as C}from"./node-utils-C6c-U09T.js";var w=!1,T=0,E=0;function D(){d.destroy(`transformTool`);let n=String(options.generation.graph.density),r=e[+n],{width:i,height:a}=options.map.graph,s=`<div id="transformTool" class="dialog">
    <div style="padding-top: 0.5em; width: 40em; font-weight: bold">
      ${y(`This operation is destructive and irreversible. It will create a completely new map based on the current one. Don't forget to save the .map file to your machine first!`)}
    </div>
    <div
      id="transformToolBody"
      style="
        padding: 0.5em 0;
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-template-rows: repeat(6, 1fr);
        align-items: center;
      "
    >
      <div>${y(`Points number`)}</div>
      <div>
        <input id="transformPointsInput" type="range" min="1" max="13" value="${n}" />
        <output id="transformPointsFormatted" style="color: ${t(r)}">${r/1e3}K</output>
      </div>
      <div>${y(`Map size`)}</div>
      <div>
        <label>W: <input id="transformWidth" type="number" min="240" style="width: 5em" value="${i}" /></label>
        <label>H: <input id="transformHeight" type="number" min="135" style="width: 5em" value="${a}" /></label>
      </div>
      <div>${y(`Shift`)}</div>
      <div>
        <label>X: <input id="transformShiftX" type="number" size="4" value="0" /></label>
        <label>Y: <input id="transformShiftY" type="number" size="4" value="0" /></label>
      </div>
      <div>${y(`Rotate`)}</div>
      <div>
        <input id="transformAngleInput" type="range" min="0" max="359" value="0" />
        <output id="transformAngleOutput">0</output>°
      </div>
      <div>${y(`Scale`)}</div>
      <div>
        <input id="transformScaleInput" type="range" min="-25" max="25" value="0" />
        <output id="transformScaleResult">1</output>x
      </div>
      <div>${y(`Mirror`)}</div>
      <div style="display: flex; gap: 0.5em">
        ${o(`transformMirrorH`,y(`horizontally`))}
        ${o(`transformMirrorV`,y(`vertically`))}
      </div>
    </div>
    <div id="transformPreview" style="position: relative; overflow: hidden; outline: 1px solid #666">
      <canvas id="transformPreviewCanvas" style="position: absolute; transform-origin: center"></canvas>
    </div>
  </div>`;C(`dialogs`).insertAdjacentHTML(`beforeend`,s)}function O(){w=!1,d.destroy(`transformTool`)}function k(){let e=e=>{let t=C(e);return Math.max(Math.round(+t.value||0),+t.min)};return[e(`transformWidth`),e(`transformHeight`)]}function A(){let[e,t]=k();return Math.min(400,window.innerWidth*.5)/Math.max(e,t)}function j(){let[e,t]=k(),n=A(),r=C(`transformPreview`).style;r.width=`${e*n}px`,r.height=`${t*n}px`;let i=C(`transformPreviewCanvas`).style;i.width=`${options.map.graph.width*n}px`,i.height=`${options.map.graph.height*n}px`,i.left=`${(e-options.map.graph.width)*n/2}px`,i.top=`${(t-options.map.graph.height)*n/2}px`}async function M(){j();let e=Math.min(400,window.innerWidth*.5),t=options.map.graph.height*e/options.map.graph.width,n=await u.ExportMap.getMapURL(`png`,{noWater:!0,fullMap:!0,noLabels:!0,noScaleBar:!0,noVignette:!0,noIce:!0}),r=new Image;r.src=n,r.onload=()=>{let n=S(`transformPreviewCanvas`);n&&(n.width=e*4,n.height=t*4,n.getContext(`2d`)?.drawImage(r,0,0,e*4,t*4))}}function N(n){let r=e[+n.target.value],i=C(`transformPointsFormatted`);i.value=`${r/1e3}K`,i.style.color=t(r)}function P(){j();let e=A(),t=C(`transformAngleInput`).value;C(`transformAngleOutput`).value=t;let n=t/180*Math.PI,r=+C(`transformShiftX`).value,i=+C(`transformShiftY`).value,a=C(`transformMirrorH`).checked,o=C(`transformMirrorV`).checked,s=_(1.0965**C(`transformScaleInput`).value,2);C(`transformScaleResult`).value=String(s),C(`transformPreviewCanvas`).style.transform=`
    translate(${r*e}px, ${i*e}px)
    scale(${a?-s:s}, ${o?-s:s})
    rotate(${n}rad)
  `}function F(e){let t=A();w=!0;let n=+C(`transformShiftX`).value,r=+C(`transformShiftY`).value;T=n-e.clientX/t,E=r-e.clientY/t}function I(){w=!1}function L(e){if(!w)return;e.preventDefault();let t=A();C(`transformShiftX`).value=String(Math.round(T+e.clientX/t)),C(`transformShiftY`).value=String(Math.round(E+e.clientY/t)),P()}function R(e){let t=C(`transformScaleInput`);t.value=String(t.valueAsNumber-Math.sign(e.deltaY)),P()}function z(){x.group(`transformMap`);try{i.transaction(()=>{let e=C(`transformPointsInput`).value;e!==String(options.generation.graph.density)&&a.changeCellsDensity(+e);let[t,r]=k(),[i,o]=V(t,r);B(t,r),s(),c.process({projection:i,inverse:o,scale:1,width:t,height:r}),n.save(),h(),m(),f.reset(0)})}catch(e){x.error(e),p();let t=y(`Failed to transform the map: {{error}}`,{error:e.message});g(b(t,y(`The map is unchanged`)),`error`),x.groupEnd();return}l.drawAll(),r(),x.groupEnd()}function B(e,t){let{geography:n,graph:r}=options.map;if(e===r.width&&t===r.height)return;let{latT:i,latN:a,lonT:o,lonE:s}=n.coordinates,c=a-i/2,l=s-o/2;n.mapSize=_(Math.min(n.mapSize*t/r.height,100),2);let u=n.mapSize/100*180,d=Math.min(e/t*u,360),f=(e,t)=>e>0?_(v(t/e*100,0,100),2):50;n.latitude=f(180-u,90-c-u/2),n.longitude=f(360-d,180-l-d/2)}function V(e,t){let n=options.map.graph.width/2,r=options.map.graph.height/2,i=e/2,a=t/2,o=+C(`transformShiftX`).value,s=+C(`transformShiftY`).value,c=C(`transformAngleInput`).value/180*Math.PI,l=Math.cos(c),u=Math.sin(c),d=+C(`transformScaleResult`).value,f=C(`transformMirrorH`).checked,p=C(`transformMirrorV`).checked;return[function(e,t){return e-=n,t-=r,d!==1&&(e*=d,t*=d),c&&([e,t]=[e*l-t*u,e*u+t*l]),f&&(e=-e),p&&(t=-t),[e+i+o,t+a+s]},function(e,t){return e-=i+o,t-=a+s,p&&(t=-t),f&&(e=-e),c!==0&&([e,t]=[e*l+t*u,-e*u+t*l]),d!==1&&(e/=d,t/=d),[e+n,t+r]}]}var H={open:function(){D(),function(){C(`transformToolBody`).addEventListener(`input`,P),C(`transformPointsInput`).oninput=N;let e=C(`transformPreview`);e.addEventListener(`mousedown`,F),e.addEventListener(`mouseup`,I),e.addEventListener(`mousemove`,L),e.addEventListener(`wheel`,R)}(),M(),d.open(`transformTool`,{title:y(`Transform Map`),position:{my:`center`,at:`center`,of:`svg`},onClose:O,buttons:[{label:y(`Transform`),onClick:()=>{z(),d.close(`transformTool`)}},{label:y(`Cancel`),onClick:()=>{d.close(`transformTool`)}}]})}};export{H as TransformTool};