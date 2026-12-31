import{B as e,a as t,i as n}from"./node-utils-C6c-U09T.js";import{t as r}from"./controllers-DcUC90yF.js";import{g as i,xn as a}from"./options-model-g1quuUeT.js";import{C as o,R as s,b as c}from"./app-qdxBEmce.js";import{S as l}from"./layers-BfH8EJ-D.js";import{t as u}from"./drag-D0_6nXWx.js";import{t as d}from"./dialog-BGHaf-ct.js";import{t as f}from"./map-placement-DFGvvRVk.js";import{n as p,t as m}from"./map-pointer-Cf6zH0Xs.js";import{t as h}from"./toasts-BWfgyVDa.js";import{T as g,f as _,i as v,r as y}from"./index-GMZ7MzOX.js";var b;function x(){d.destroy(`markerEditor`);let e=`<div id="markerEditor" class="dialog">
    <style>
      #markerBody div.label { display: inline-block; width: 5.5em; padding: 0.3em 0; }
      #markerBody input:not([type]),
      #markerBody select { width: 10.3em; }
      #markerBody input[type="number"],
      #markerIconSelect { width: 5em; }
      #markerBody input[type="color"] { width: 5em; height: 1.6em; }
    </style>
    <div id="markerBody" style="padding-bottom: 0.3em">
      <div data-tip="${v(`Marker name, shown in the notes editor and overviews`)}">
        <div class="label">${v(`Name`)}:</div>
        <input id="markerName" />
      </div>
      <div data-tip="${y(v(`Marker type`),v(`Style changes will apply to all markers of the same type`),v(`Leave blank if the marker is unique`))}">
        <div class="label">${v(`Type`)}:</div>
        <input id="markerType" />
      </div>
      <div data-tip="${v(`Marker tags (comma-separated)`)}">
        <div class="label">${v(`Tags`)}:</div>
        <input
          id="markerTags"
          placeholder="${v(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
        />
      </div>
      <div data-tip="${v(`Marker icon`)}" style="display: flex; align-items: center">
        <div class="label">${v(`Icon`)}:</div>
        <div id="markerIcon" style="font-size: 1.5em; width: 3.7em; display: flex"></div>
        <button id="markerIconSelect">${v(`Select`)}</button>
      </div>
      <div data-tip="${v(`Marker marker element and icon sizes in pixels`)}">
        <div class="label">${v(`Size`)}:</div>
        <input data-tip="${v(`Marker element size in pixels`)}" id="markerSize" type="number" min="1" max="500" />
        <input data-tip="${v(`Marker icon sizes in pixels`)}" id="markerIconSize" type="number" min="1" max="50" step="0.1" />
      </div>
      <div data-tip="${v(`Marker icon shift (by X and by Y axis), percent. Set to 50 to position icon in center`)}">
        <div class="label">${v(`Icon shift`)}:</div>
        <input id="markerIconShiftX" type="number" min="0" max="100" step="1" />
        <input id="markerIconShiftY" type="number" min="0" max="100" step="1" />
      </div>
      <div data-tip="${v(`Marker pin shape`)}">
        <div class="label">${v(`Pin shape`)}:</div>
        <select id="markerPin">
          <option value="bubble">${v(`Bubble`)}</option>
          <option value="pin">${v(`Pin`)}</option>
          <option value="square">${v(`Square`)}</option>
          <option value="squarish">${v(`Squarish`)}</option>
          <option value="diamond">${v(`Diamond`)}</option>
          <option value="hex">${v(`Hex`)}</option>
          <option value="hexy">${v(`Hexy`)}</option>
          <option value="shieldy">${v(`Shieldy`)}</option>
          <option value="shield">${v(`Shield`)}</option>
          <option value="pentagon">${v(`Pentagon`)}</option>
          <option value="heptagon">${v(`Heptagon`)}</option>
          <option value="circle">${v(`Circle`)}</option>
          <option value="no">${v(`No`)}</option>
        </select>
      </div>
      <div data-tip="${v(`Pin fill and stroke colors`)}">
        <div class="label">${v(`Pin colors`)}:</div>
        <input id="markerFill" type="color" />
        <input id="markerStroke" type="color" />
      </div>
      <div data-tip="${v(`Icon fill and stroke colors: they paint the parts the icon leaves uncolored. Emoji keep their own colors`)}">
        <div class="label">${v(`Icon colors`)}:</div>
        <input id="markerIconFill" type="color" />
        <input id="markerIconStroke" type="color" />
        <i id="markerIconPaintReset" data-tip="${v(`Reset to default`)}" class="icon-ccw pointer"></i>
      </div>
    </div>
    <div id="markerBottom">
      ${c(`markerNotes`,v(`Edit free text notes (legend)`))}
      <button id="markerRadius" data-tip="${v(`Show markers within a radius of this one`)}" class="icon-dot-circled"></button>
      <button id="markerLock" class="icon-lock-open" data-lock-tip></button>
      <button id="markerAdd" data-tip="${v(`Add additional marker of that type`)}" class="icon-plus"></button>
      <button id="markerRemove" data-tip="${v(`Remove`)}" data-shortcut="Delete" class="icon-trash fastDelete"></button>
    </div>
  </div>`;n(`dialogs`).insertAdjacentHTML(`beforeend`,e),n(`markerName`).addEventListener(`change`,O),n(`markerType`).addEventListener(`change`,k),n(`markerTags`).addEventListener(`change`,A),n(`markerIconSelect`).addEventListener(`click`,j),n(`markerIconSize`).addEventListener(`input`,M),n(`markerIconShiftX`).addEventListener(`input`,N),n(`markerIconShiftY`).addEventListener(`input`,P),n(`markerSize`).addEventListener(`input`,F),n(`markerPin`).addEventListener(`change`,I),n(`markerFill`).addEventListener(`input`,L),n(`markerStroke`).addEventListener(`input`,R),n(`markerIconFill`).addEventListener(`input`,z),n(`markerIconStroke`).addEventListener(`input`,B),n(`markerIconPaintReset`).addEventListener(`click`,V),n(`markerNotes`).addEventListener(`click`,U),n(`markerRadius`).addEventListener(`click`,W),n(`markerLock`).addEventListener(`click`,G),n(`markerAdd`).addEventListener(`click`,K),n(`markerRemove`).addEventListener(`click`,q)}var S=e=>pack.markers.find(({i:t})=>t===e);function C(e){let t=e?.closest(`[data-layer=markers] > svg`);return t?Number(t.id.slice(6)):void 0}function w(){let e=b.type;return e?pack.markers.filter(({type:t})=>t===e):[b]}function T(e){let{i:t,x:n,y:r}=b,[i,a]=m(e),{width:o,height:c}=options.map.graph;e.on(`drag`,e=>{let[u,d]=m(e);s.move(t,g(n+u-i,0,o),g(r+d-a,0,c)),l.redraw()})}function E(){let e=b;D(),n(`markerName`).value=e.name||``,n(`markerType`).value=e.type||``,n(`markerTags`).value=a.format(e.tags),n(`markerIconSize`).value=String(e.px||12),n(`markerIconShiftX`).value=String(e.dx||50),n(`markerIconShiftY`).value=String(e.dy||50),n(`markerSize`).value=String(e.size||30),n(`markerPin`).value=e.pin||`bubble`,n(`markerFill`).value=e.fill||`#ffffff`,n(`markerStroke`).value=e.stroke||`#000000`,n(`markerLock`).className=e.lock?`icon-lock`:`icon-lock-open`}function D(){let{icon:e,iconFill:t,iconStroke:r}=b,a=i.paint(e),o=e=>e&&/^#[\da-f]{6}$/i.test(e)?e:`#000000`;n(`markerIcon`).innerHTML=i.html(e,{fill:t,stroke:r}),n(`markerIconFill`).value=o(t??a.fill),n(`markerIconStroke`).value=o(r??a.stroke),n(`markerIconPaintReset`).style.visibility=t||r?`visible`:`hidden`}function O(){this.value.trim()&&s.rename(b.i,this.value),t(`notesEditor`)&&r.NotesEditor.open({type:`marker`,id:b.i})}function k(){this.value.trim()&&s.setType(b.i,this.value)}function A(){a.set(b,this.value),this.value=a.format(b.tags)}function j(){r.IconPicker.open({current:b.icon,live:!0,onPick:e=>{for(let t of w())t.icon=e;D(),l.redraw()}})}function M(){H({px:+this.value})}function N(){H({dx:+this.value})}function P(){H({dy:+this.value})}function F(){H({size:+this.value})}function I(){H({pin:this.value})}function L(){H({fill:this.value})}function R(){H({stroke:this.value})}function z(){H({iconFill:this.value}),D()}function B(){H({iconStroke:this.value}),D()}function V(){H({iconFill:null,iconStroke:null}),D()}function H(e){try{for(let t of w())s.setAppearance(t.i,e)}catch(e){h(_(e),`error`)}l.redraw()}function U(){r.NotesEditor.open({type:`marker`,id:b.i})}function W(){r.MarkersInRadius.open(b)}function G(){s.setLocked(b.i,!b.lock);let e=n(`markerLock`);e.classList.toggle(`icon-lock-open`),e.classList.toggle(`icon-lock`)}function K(){r.MarkerCreator.toggle(b)}function q(){d.confirm({title:v(`Remove`),message:y(v(`Are you sure you want to remove this marker?`),v(`This action cannot be reverted`)),confirm:v(`Remove`),onConfirm:J})}function J(){s.remove(b.i),l.redraw(),d.close(`markerEditor`),o()}function Y(){e(`#viewbox`).on(`.drag`,null),l.setEdited(null),n(`addMarker`).classList.contains(`pressed`)&&f(),d.destroy(`markerEditor`),b=null}var X={open:function(i,a){if(options.app.mode)return;d.closeAll(`.stable`);let o=S(i??C(a));o&&(b=o,l.setEdited(o),e(`#viewbox`).call(u().filter(e=>!e.ctrlKey&&!e.button&&C(p(e))===b.i).on(`start`,T)),t(`notesEditor`)&&r.NotesEditor.open({type:`marker`,id:b.i}),x(),n(`markerEditor`).dataset.entity=`marker:${b.i}`,E(),d.open(`markerEditor`,{title:v(`Edit Marker`),position:{my:`left top`,at:`left+10 top+10`,of:`svg`},onClose:Y}))}};export{X as MarkersEditor};