const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./view-3d-renderer-6LHYOOpQ.js","./options-model-g1quuUeT.js","./rolldown-runtime-9C0vUP4u.js","./index-GMZ7MzOX.js","./logger-mqc6L8RD.js","./index-DMZ1Qv10.css","./color-utils-CgffuQww.js","./node-utils-C6c-U09T.js","./common-utils-9bBtbVSY.js","./name-concepts-ROsB-IeO.js","./name-patterns-ChN2l84i.js","./notices-D9Mlby4i.js","./charges-BKq699Us.js","./line-weights-DEJyfRAO.js","./divisions-Dao6dDId.js","./ordinaries-BckIQEQk.js","./shields-CNBgrXE5.js","./tinctures-CEJsRLZ2.js","./local-db-By_UYKT0.js","./layers-BfH8EJ-D.js","./projection-C89DNr6J.js","./military-generator-DMKKKrqo.js","./prosperity-BKfe9dMh.js","./draw-heightmap-D6JxLIIg.js","./monotone-4D6p_VSX.js","./viewport-CaSi_67N.js","./state-BSYQvKgg.js","./lore-DKl2672s.js","./production-generator-6SHDQgU8.js"])))=>i.map(i=>d[i]);
import{t as e}from"./controllers-DcUC90yF.js";import{Aa as t,Da as n,ka as r,n as i}from"./options-model-g1quuUeT.js";import{rt as a}from"./layers-BfH8EJ-D.js";import{n as o}from"./viewport-CaSi_67N.js";import{t as ee}from"./services-BzIJTRAR.js";import{n as s}from"./file-name-B95gRTjS.js";import{n as c}from"./platform-Db4jp0cE.js";import{t as l}from"./dialog-BGHaf-ct.js";import{H as u}from"./app-qdxBEmce.js";import{t as d}from"./status-line-2RqaakxJ.js";import{t as f}from"./toasts-BWfgyVDa.js";import{r as te}from"./local-db-By_UYKT0.js";import{i as p,r as m,t as ne}from"./index-GMZ7MzOX.js";import{a as h,i as g}from"./node-utils-C6c-U09T.js";import{t as re}from"./notices-D9Mlby4i.js";var _=null,v=()=>_?Promise.resolve(_):ne(()=>import(`./view-3d-renderer-6LHYOOpQ.js`).then(e=>(e.setMapImageSource((e,t)=>ee.ExportMap.getMapURL(e,t)),e.setBuildListener(e=>e?b():x()),_=e,e)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28]),import.meta.url),y=(e,t=`viewMesh`)=>v().then(n=>n.create(e,t),()=>(x(),re(p(`Cannot load 3d library`),`error`),!1)),b=()=>d.pin(`view3dLoading`,`${p(`Loading`)}…`),x=()=>d.unpin(`view3dLoading`),S=()=>v().then(e=>e.redraw()),C=()=>v().then(e=>e.update()),ie=()=>v().then(e=>e.stop()),ae=e=>v().then(t=>t.setSunColor(e)),oe=e=>v().then(t=>t.setScale(e)),se=e=>v().then(t=>t.setResolutionScale(e)),ce=e=>v().then(t=>t.setLightness(e)),le=(e,t,n)=>v().then(r=>r.setSun(e,t,n)),ue=e=>v().then(t=>t.setRotation(e)),de=()=>v().then(e=>e.toggleLabels()),et=()=>v().then(e=>e.toggle3dSubdivision()),w=()=>v().then(e=>e.toggleErosion()),T=e=>v().then(t=>t.setErosionStrength(e)),E=e=>v().then(t=>t.setErosionRiverDepth(e)),D=e=>v().then(t=>t.setErosionDetail(e)),O=e=>v().then(t=>t.setErosionOctaves(e)),k=()=>v().then(e=>e.toggleSatellite()),A=()=>v().then(e=>e.toggleWireframe()),j=()=>v().then(e=>e.toggleSky()),M=e=>v().then(t=>t.setResolution(e)),N=(e,t)=>v().then(n=>n.setColors(e,t)),P=e=>v().then(t=>t.setTimeOfDay(e)),F=async()=>{let e=(await v()).screenshotUrl(),t=document.createElement(`a`);t.download=`${s()}.jpeg`,t.href=e,t.click(),f(c(p(`Screenshot`)),`success`)},I=async()=>te(await(await v()).exportOBJ(),`${s()}.obj`,`text/plain;charset=UTF-8`);function L(){g(`viewMode`).querySelectorAll(`.pressed`).forEach(e=>{e.classList.remove(`pressed`)}),g(`heightmap3DView`).classList.remove(`pressed`),g(`viewStandard`).classList.add(`pressed`),h(`canvas3d`)&&(ie(),h(`canvas3d`)?.remove(),h(`options3d`)&&l.close(`options3d`),h(`preview3d`)&&l.close(`preview3d`))}async function R(e){L(),g(`viewStandard`).classList.remove(`pressed`),g(e).classList.add(`pressed`);let t=document.createElement(`canvas`);if(t.id=`canvas3d`,t.dataset.type=e,e===`heightmap3DView`?(t.width=parseFloat(h(`preview3d`)?.style.width??``)||options.map.graph.width/3,t.height=t.width/(options.map.graph.width/options.map.graph.height),t.style.display=`block`):(t.width=o.width,t.height=o.height,t.style.position=`absolute`,t.style.display=`none`),b(),!await y(t,e))return L();t.style.display=`block`,t.dataset.tip=[p(`Drag to pan`),p(`Scroll to zoom`),p(`Right-click drag to rotate`),p(`O to toggle options`)].join(` • `),t.onmouseleave=()=>{t.dataset.hovered=String((t.dataset.hovered|0)+1),+t.dataset.hovered>2&&delete t.dataset.tip},e===`heightmap3DView`?(h(`preview3d`)?.remove(),g(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="preview3d" class="dialog stable" style="padding: 0px"></div>`),g(`preview3d`).appendChild(t),l.open(`preview3d`,{title:p(`3D Preview`),resizable:!0,position:{my:`left bottom`,at:`left+10 bottom-20`,of:`svg`},onResize:B,onClose:z})):document.body.insertBefore(t,g(`optionsContainer`)),V()}function z(){l.destroy(`preview3d`),L()}function B(){let e=h(`canvas3d`);if(!e)return;let t=g(`preview3d`);e.width=parseFloat(t.style.width),e.height=parseFloat(t.style.height)-2,S()}function V(){h(`options3d`)?l.close(`options3d`):(tt(),l.open(`options3d`,{title:p(`3D mode settings`),width:`fit-content`,position:{my:`right top`,at:`right-30 top+10`,of:`svg`},onClose:rt}),W())}function tt(){h(`options3d`)?.remove();let t=`<div id="options3d" class="dialog stable">
      <div id="options3dMesh" style="display: none">
        <div data-tip="${m(p(`Set map rotation speed`),p(`Set to 0 is you want to toggle off the rotation`))}">
          <div>${p(`Rotation`)}:</div>
          <input id="options3dMeshRotationRange" type="range" min="0" max="10" step=".1" />
          <input id="options3dMeshRotationNumber" type="number" min="0" max="10" step=".1" style="width: 4em" />
        </div>
        <div data-tip="${p(`Set height scale`)}">
          <div>${p(`Height scale`)}:</div>
          <input id="options3dScaleRange" type="range" min="0" max="100" />
          <input id="options3dScaleNumber" type="number" min="0" max="1000" style="width: 4em" />
        </div>
        <div data-tip="${p(`Set scene lightness`)}">
          <div>${p(`Lightness`)}:</div>
          <input id="options3dLightnessRange" type="range" min="0" max="100" />
          <input id="options3dLightnessNumber" type="number" min="0" max="500" style="width: 4em" />
        </div>
        <div data-tip="${p(`Set mesh texture resolution`)}">
          <div>${p(`Texture resolution`)}:</div>
          <select id="options3dMeshSkinResolution" style="width: 10em">
            <option value="512">512x512px</option>
            <option value="1024">1024x1024px</option>
            <option value="2048">2048x2048px</option>
            <option value="4096" selected>4096x4096px</option>
            <option value="8192">8192x8192px</option>
          </select>
        </div>
        <div data-tip="${p(`Quick preset lighting for different times of day`)}" style="margin-top: 0.4em">
          <label>${p(`Time of day`)}:</label>
          <select id="options3dTimeOfDay" style="width: 10em; margin-bottom: 0.3em">
            <option value="custom">${p(`Custom`)}</option>
            <option value="dawn">${p(`Dawn`)}</option>
            <option value="noon" selected>${p(`Noon`)}</option>
            <option value="evening">${p(`Evening`)}</option>
            <option value="night">${p(`Night`)}</option>
          </select>
        </div>
        <div data-tip="${p(`Set sun position (x, y) and color`)}" style="margin-top: 0.4em">
          <label>${p(`Sun position and color`)}:</label>
          <div style="display: flex; gap: 0.2em">
            <input id="options3dSunX" type="number" min="-2500" max="2500" step="100" style="width: 4.7em" />
            <input id="options3dSunY" type="number" min="0" max="5000" step="100" style="width: 4.7em" />
            <input id="options3dSunColor" type="color" style="padding: 0; height: 1.5em; border: none" />
          </div>
        </div>
        <div data-tip="${p(`Toggle 3d labels`)}" style="margin: 0.6em 0 0.3em -0.2em">
          ${u(`options3dMeshLabels3d`,`<i>${p(`Show labels as sprites`)}</i>`)}
        </div>
        <div data-tip="${p(`Toggle sky mode`)}" style="margin: 0.6em 0 0.3em -0.2em">
          ${u(`options3dMeshSkyMode`,`<i>${p(`Show sky and extend water`)}</i>`)}
        </div>
        <div
          data-tip="${p(`Increases the polygon count to smooth the sharp points. Please note that it can take some time to calculate`)}"
          style="margin: 0.6em 0 0.3em -0.2em"
        >
          ${u(`options3dSubdivide`,`<i>${p(`Smooth geometry`)} <small style="color: darkred">[${p(`slow`)}]</small></i>`)}
        </div>

        <div
          data-tip="${p(`Texture the terrain as a satellite image. Replaces the standard map texture`)}"
          style="margin: 0.6em 0 0.3em -0.2em"
        >
          ${u(`options3dSatellite`,`<i>${p(`Satellite texture`)}</i>`)}
        </div>

        <div
          data-tip="${p(`Bake procedural erosion detail into the 3D terrain. Visual only, the map data is not changed`)}"
          style="margin: 0.6em 0 0.3em -0.2em"
        >
          ${u(`options3dErosion`,`<i>${p(`Erode terrain`)}</i>`)}
        </div>

        <div id="options3dErosionSection" style="display: none">
          <div data-tip="${p(`Set eroded mesh detail level (vertices on the long side)`)}">
            <div>${p(`Mesh detail`)}:</div>
            <select id="options3dErosionDetail" style="width: 10em">
              <option value="256">256</option>
              <option value="512">512</option>
              <option value="1024" selected>1024</option>
              <option value="2048">2048 [${p(`slow`)}]</option>
            </select>
          </div>

          <div data-tip="${p(`Set the strength of erosion gullies and ridges`)}">
            <div>${p(`Gully strength`)}:</div>
            <input id="options3dErosionStrengthRange" type="range" min="0" max="100" />
            <input id="options3dErosionStrengthNumber" type="number" min="0" max="100" style="width: 4em" />
          </div>

          <div data-tip="${p(`Set how deep the valleys are carved along the rivers`)}">
            <div>${p(`River valleys`)}:</div>
            <input id="options3dErosionRiverDepthRange" type="range" min="0" max="100" />
            <input id="options3dErosionRiverDepthNumber" type="number" min="0" max="100" style="width: 4em" />
          </div>

          <div data-tip="${p(`Set the number of erosion detail layers. More octaves add finer gullies`)}">
            <div>${p(`Detail octaves`)}:</div>
            <select id="options3dErosionOctaves" style="width: 6em">
              <option value="1">1</option>
              <option value="2" selected>2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>
        </div>

        <div data-tip="${p(`Toggle wireframe mode`)}" style="margin: 0.6em 0 0.3em -0.2em">
          ${u(`options3dMeshWireframeMode`,`<i>${p(`Show wireframe`)}</i>`)}
        </div>
        <div data-tip="${p(`Set sky and water color`)}" id="options3dColorSection" style="display: none">
          <span>${p(`Sky`)}:</span
          ><input
            id="options3dMeshSky"
            type="color"
            style="width: 4.4em; height: 1em; border: 0; padding: 0; margin: 0 0.2em"
          />
          <span>${p(`Water`)}:</span
          ><input
            id="options3dMeshWater"
            type="color"
            style="width: 4.4em; height: 1em; border: 0; padding: 0; margin: 0 0.2em"
          />
        </div>
      </div>
      <div id="options3dGlobe" style="display: none">
        <div data-tip="${m(p(`Set globe rotation speed`),p(`Set to 0 is you want to toggle off the rotation`))}">
          <div>${p(`Rotation`)}:</div>
          <input id="options3dGlobeRotationRange" type="range" min="0" max="10" step=".1" />
          <input id="options3dGlobeRotationNumber" type="number" min="0" max="10" step=".1" style="width: 4em" />
        </div>
        <div data-tip="${p(`Set globe texture resolution`)}">
          <div>${p(`Texture resolution`)}:</div>
          <select id="options3dGlobeResolution" style="width: 5em">
            <option value="0.5">0.5x</option>
            <option value="1">1x</option>
            <option value="2">2x</option>
            <option value="4">4x</option>
            <option value="8">8x</option>
          </select>
        </div>
        <div
          data-tip="${p(`Equirectangular projection is used: distortion is maximum on poles. Use map with aspect ratio 2:1 for best result`)}"
          style="font-style: italic; margin: 0.2em 0"
        >
          ${p(`Equirectangular projection is used`)}
        </div>
      </div>
      <div id="options3dBottom" style="margin-top: 0.2em">
        <button id="options3dUpdate" data-tip="${p(`Update the scene`)}" class="icon-cw"></button>
        <button
          id="options3dConfigureWorld"
          data-tip="${p(`World Editor`)}"
          class="icon-globe"
        ></button>
        <button id="options3dSave" data-tip="${p(`Save screenshot of the 3d scene`)}" class="icon-button-screenshot"></button>
        <button id="options3dOBJSave" data-tip="${p(`Save OBJ file of the 3d scene`)}" class="icon-download"></button>
        <button id="options3dReset" data-tip="${p(`Reset to default`)}" class="icon-ccw"></button>
      </div>
    </div>`;g(`dialogs`).insertAdjacentHTML(`beforeend`,t),g(`options3dUpdate`).addEventListener(`click`,()=>void C()),g(`options3dConfigureWorld`).addEventListener(`click`,()=>e.WorldEditor.open()),g(`options3dSave`).addEventListener(`click`,()=>void F()),g(`options3dOBJSave`).addEventListener(`click`,()=>void I()),g(`options3dReset`).addEventListener(`click`,nt),g(`options3dScaleRange`).addEventListener(`input`,K),g(`options3dScaleNumber`).addEventListener(`change`,K),g(`options3dLightnessRange`).addEventListener(`input`,q),g(`options3dLightnessNumber`).addEventListener(`change`,q),g(`options3dSunX`).addEventListener(`change`,J),g(`options3dSunY`).addEventListener(`change`,J),g(`options3dMeshSkinResolution`).addEventListener(`change`,ot),g(`options3dMeshRotationRange`).addEventListener(`input`,Y),g(`options3dMeshRotationNumber`).addEventListener(`change`,Y),g(`options3dGlobeRotationRange`).addEventListener(`input`,Y),g(`options3dGlobeRotationNumber`).addEventListener(`change`,Y),g(`options3dMeshLabels3d`).addEventListener(`change`,()=>void de()),g(`options3dMeshSkyMode`).addEventListener(`change`,dt),g(`options3dMeshSky`).addEventListener(`input`,$),g(`options3dMeshWater`).addEventListener(`input`,$),g(`options3dGlobeResolution`).addEventListener(`change`,en),g(`options3dMeshWireframeMode`).addEventListener(`change`,()=>void A()),g(`options3dSunColor`).addEventListener(`input`,st),g(`options3dSubdivide`).addEventListener(`change`,()=>void et()),g(`options3dTimeOfDay`).addEventListener(`change`,at),g(`options3dErosion`).addEventListener(`change`,ct),g(`options3dErosionDetail`).addEventListener(`change`,lt),g(`options3dErosionStrengthRange`).addEventListener(`change`,X),g(`options3dErosionStrengthNumber`).addEventListener(`change`,X),g(`options3dErosionRiverDepthRange`).addEventListener(`change`,Z),g(`options3dErosionRiverDepthNumber`).addEventListener(`change`,Z),g(`options3dErosionOctaves`).addEventListener(`change`,ut),g(`options3dSatellite`).addEventListener(`change`,Q)}function nt(e){l.confirm({event:e,confirm:p(`Reset`),onConfirm:()=>{let e=h(`canvas3d`)?.dataset.type??`viewMesh`;i.set(e=>e.app.threeD=structuredClone(n)),R(e)}})}function rt(){l.destroy(`options3d`)}function H(e,t){g(e).value=String(t)}function U(e,t){g(e).checked=t}function W(){let e=options.app.threeD,t=h(`canvas3d`)?.dataset.type===`viewGlobe`;g(`options3dMesh`).style.display=t?`none`:`block`,g(`options3dGlobe`).style.display=t?`block`:`none`,g(`options3dOBJSave`).style.display=t?`none`:`inline-block`,H(`options3dScaleRange`,e.scale),H(`options3dScaleNumber`,e.scale),H(`options3dLightnessRange`,e.lightness*100),H(`options3dLightnessNumber`,e.lightness*100),H(`options3dSunX`,e.sun.x),H(`options3dSunY`,e.sun.y),H(`options3dMeshRotationRange`,e.rotateMesh),H(`options3dMeshRotationNumber`,e.rotateMesh),H(`options3dMeshSkinResolution`,e.resolutionScale),H(`options3dGlobeRotationRange`,e.rotateGlobe),H(`options3dGlobeRotationNumber`,e.rotateGlobe),U(`options3dMeshLabels3d`,!!e.labels3d),U(`options3dMeshSkyMode`,!!e.extendedWater),g(`options3dColorSection`).style.display=e.extendedWater?`block`:`none`,H(`options3dMeshSky`,e.skyColor),H(`options3dMeshWater`,e.waterColor),H(`options3dGlobeResolution`,r(e.resolutionScale)),H(`options3dSunColor`,e.sunColor),U(`options3dSubdivide`,!!e.subdivide),g(`options3dSubdivide`).disabled=!!e.erosion,U(`options3dErosion`,!!e.erosion),g(`options3dErosionSection`).style.display=e.erosion?`block`:`none`,H(`options3dErosionDetail`,e.erosionDetail),H(`options3dErosionStrengthRange`,e.erosionStrength),H(`options3dErosionStrengthNumber`,e.erosionStrength),H(`options3dErosionRiverDepthRange`,e.erosionRiverDepth),H(`options3dErosionRiverDepthNumber`,e.erosionRiverDepth),H(`options3dErosionOctaves`,e.erosionOctaves),U(`options3dSatellite`,!!e.satellite),U(`options3dMeshWireframeMode`,!!e.wireframe),it()}function it(){let e=g(`options3dTimeOfDay`),n=options.app.threeD,r=`custom`;for(let[e,i]of Object.entries(t))if(i.sun.x===n.sun.x&&i.sun.y===n.sun.y&&i.sun.z===n.sun.z&&i.sunColor===n.sunColor&&Math.abs(i.lightness-n.lightness)<.05){r=e;break}e.value=r}function G(){let e=g(`options3dTimeOfDay`);e.value!==`custom`&&(e.value=`custom`)}function at(){this.value!==`custom`&&(P(this.value),W())}function K(){H(`options3dScaleRange`,this.value),H(`options3dScaleNumber`,this.value),oe(+this.value)}function ot(){H(`options3dMeshSkinResolution`,this.value),se(+this.value)}function q(){H(`options3dLightnessRange`,this.value),H(`options3dLightnessNumber`,this.value),ce(this.value/100),G()}function st(){ae(g(`options3dSunColor`).value),G()}function J(){le(+g(`options3dSunX`).value,+g(`options3dSunY`).value),G()}function Y(){let e=this.nextElementSibling||this.previousElementSibling;e&&(e.value=this.value),ue(+this.value)}function ct(){let e=!options.app.threeD.erosion;g(`options3dErosionSection`).style.display=e?`block`:`none`,g(`options3dSubdivide`).disabled=e,e&&f(p(`Baking eroded terrain...`),`warn`),w()}function lt(){D(+this.value)}function X(){H(`options3dErosionStrengthRange`,this.value),H(`options3dErosionStrengthNumber`,this.value),T(+this.value)}function Z(){H(`options3dErosionRiverDepthRange`,this.value),H(`options3dErosionRiverDepthNumber`,this.value),E(+this.value)}function Q(){options.app.threeD.satellite||f(p(`Baking satellite texture...`),`warn`),k()}function ut(){O(+this.value)}function dt(){let e=options.app.threeD.extendedWater;g(`options3dColorSection`).style.display=e?`none`:`block`,j()}function $(){N(g(`options3dMeshSky`).value,g(`options3dMeshWater`).value)}function en(){M(+this.value)}var tn={open:R,enterStandard:L,toggleOptions:V,redraw:S,update:C,isOn:()=>a(),isCached:e=>v().then(t=>t.isCached(e)),heightAt:(e,t,n)=>v().then(r=>r.heightAt(e,t,n))};export{tn as View3d};