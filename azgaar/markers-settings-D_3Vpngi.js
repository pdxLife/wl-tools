import{t as e}from"./controllers-DcUC90yF.js";import{g as t}from"./options-model-g1quuUeT.js";import{C as n,R as r}from"./app-qdxBEmce.js";import{t as i}from"./layers-BfH8EJ-D.js";import{t as a}from"./dialog-BGHaf-ct.js";import{i as o,p as s}from"./index-GMZ7MzOX.js";import{i as c}from"./node-utils-C6c-U09T.js";var l=`markersSettings`;function u(){let e=c(l).querySelectorAll(`tbody > tr`),t=Array.from(e).map(e=>{let t=e.querySelector(`.type`),n=e.querySelector(`.changeIcon`),r=e.querySelector(`.multiplier`);if(!t||!n||!r)throw Error(`Invalid markers configuration row`);return{type:t.value,icon:n.dataset.icon??``,multiplier:r.valueAsNumber}});r.setConfig(r.getConfig().map((e,n)=>({...e,...t[n]})))}function d(){let n=`<thead style='font-weight:bold'><tr>
    <td data-tip="${o(`Name`)}">${o(`Type`)}</td>
    <td data-tip="${o(`Marker icon`)}">${o(`Icon`)}</td>
    <td data-tip="${o(`Marker number multiplier`)}">${o(`Multiplier`)}</td>
    <td data-tip="${o(`Number of markers of that type on the current map`)}">${o(`Number`)}</td>
  </tr></thead>`,i=r.getConfig().map(({type:e,icon:n,multiplier:r})=>`<tr>
      <td><input class="type" value="${e}" /></td>
      <td>
        <button class="changeIcon" data-icon="${s(n)}" data-tip="${o(`Change the icon`)}" style="font-size: 1.2em">${t.html(n)}</button>
      </td>
      <td><input class="multiplier" type="number" min="0" max="100" step="0.1" value="${r}" /></td>
      <td style="text-align:center">${pack.markers.filter(t=>t.type===e).length}</td>
    </tr>`),a=c(l);a.innerHTML=`<table class="table">${n}<tbody>${i.join(``)}</tbody></table>`,a.querySelectorAll(`button.changeIcon`).forEach(n=>{n.addEventListener(`click`,()=>{e.IconPicker.open({current:n.dataset.icon??``,onPick:e=>{n.dataset.icon=e,n.innerHTML=t.html(e)}})})})}function f(){a.destroy(l)}var p={open:function(){options.app.mode||(a.destroy(l),c(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${l}" class="dialog"></div>`),d(),a.open(l,{title:o(`Markers generation settings`),maxHeight:600,position:{my:`left top`,at:`left+10 top+10`,of:`svg`},buttons:[{label:o(`Regenerate`),tip:o(`Apply changes and regenerate markers`),onClick:()=>{u(),r.regenerate(),i.draw(`markers`),n(),a.close(l)}},{label:o(`Close`),tip:o(`Close the window`),onClick:()=>a.close(l)}],onClose:f}))}};export{p as MarkersSettings};