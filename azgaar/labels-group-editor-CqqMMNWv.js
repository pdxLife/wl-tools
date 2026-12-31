import{t as e}from"./controllers-DcUC90yF.js";import{ba as t,dr as n,fr as r,n as i,xa as a}from"./options-model-g1quuUeT.js";import{H as o,U as s,W as c}from"./app-qdxBEmce.js";import{t as l,v as u,y as d}from"./layers-BfH8EJ-D.js";import{t as f}from"./dialog-BGHaf-ct.js";import{t as p}from"./toasts-BWfgyVDa.js";import{i as m,r as h}from"./index-GMZ7MzOX.js";import{i as g}from"./node-utils-C6c-U09T.js";function _(){f.destroy(`labelGroupsConfigurator`);let t=`<div id="labelGroupsConfigurator" class="dialog stable">
    <form id="labelGroupsForm">
      <table class="table" style="white-space:nowrap; overflow-x:auto; max-width:100%">
        <colgroup>
          <col style="width:2.5em">
          <col style="width:8em">
          <col style="width:5.5em">
          <col style="width:4em">
          <col style="width:3.5em">
          <col style="width:3.5em">
          <col style="width:8.5em">
          <col style="width:3.5em">
          <col style="width:3.2em">
          <col style="width:3.2em">
        </colgroup>
        <thead>
          <tr>
            <th data-tip="${h(m(`Activate/deactivate group`),m(`Deactivated group labels are not visible`))}">${m(`Active`)}</th>
            <th data-tip="${h(m(`Group name`),m(`Must start with a letter or underscore, followed by letters, digits, underscores, or dashes`))}">${m(`Group`)}</th>
            <th data-tip="${m(`Label type, fixed after creation`)}">${m(`Type`)}</th>
            <th data-tip="${m(`Name display mode. Only applicable to States and Provinces`)}">${m(`Mode`)}</th>
            <th data-tip="${m(`Minimum zoom level to show the group`)}">${m(`Zoom min`)}</th>
            <th data-tip="${m(`Maximum zoom level to show the group`)}">${m(`Zoom max`)}</th>
            <th data-tip="${m(`Layer that must be toggled on for this group to be shown`)}">${m(`Layer dependency`)}</th>
            <th data-tip="${h(m(`Number of labels currently assigned to this group`),m(`Click the list icon to see them`))}">${m(`Labels`)}</th>
            <th data-tip="${m(`Rendering order: lower groups are rendered on top`)}">${m(`Order`)}</th>
            <th data-tip="${m(`Edit style or remove group`)}">${m(`Actions`)}</th>
          </tr>
        </thead>
        <tbody id="labelGroupsBody"></tbody>
      </table>
      <div id="labelGroupsMissingWrapper" style="display:none; gap:.4em; align-items:center; margin:.6em 0 0">
        <label data-tip="${m(`Groups referenced by labels but not defined here. Such labels are not rendered until they are reassigned to an existing group`)}"><strong>${m(`Missing groups`)}:</strong> <span id="labelGroupsMissing"></span></label>
      </div>
      <div style="display:flex; gap:1.2em; align-items:center; margin:.6em 0 0">
        ${o(`labelsShowAll`,`${m(`Show all labels`)} <small>[${m(`slow`)}]</small>`,options.app.labels.showAll?`checked`:``,`data-tip="${m(`Ignore zoom bounds and show all labels regardless of the current zoom level`)}"`)}
        <div style="padding: 0.5em 0; font-style: italic;">${m(`To change Burg Groups open {{- configurator}}.`,{configurator:`<a id="labelGroupsBurgGroupsLink" style="text-decoration: underline;">${m(`Burg Group Configurator`)}</a>`})}</div>
      </div>
    </form>
  </div>`;g(`dialogs`).insertAdjacentHTML(`beforeend`,t);let n=g(`labelGroupsForm`);n.addEventListener(`change`,w),n.addEventListener(`submit`,T),g(`labelGroupsBody`).addEventListener(`click`,S),g(`labelGroupsBody`).addEventListener(`change`,b),g(`labelGroupsBurgGroupsLink`).addEventListener(`click`,()=>e.BurgGroupEditor.open()),g(`labelGroupsMissing`).addEventListener(`click`,x)}function v(e=options.map.labels.groups){let t=function(){let e=new Map,t=t=>e.set(t,(e.get(t)??0)+1);return u().forEach(e=>void t(e.group)),e}();g(`labelGroupsBody`).innerHTML=e.map(e=>y(e,!1,t.get(e.name)??0)).join(``),function(e,t){let n=new Set(t.map(({name:e})=>e)),r=[...e.entries()].filter(([e])=>!n.has(e)).sort();g(`labelGroupsMissingWrapper`).style.display=r.length?`flex`:`none`,g(`labelGroupsMissing`).innerHTML=r.map(([e,t])=>`${e} (${t})
        <button type="button" name="missing" data-group="${e}" class="icon-list-bullet"
          data-tip="${m(`Show labels of the {{group}} group in Labels Overview to reassign them`,{group:e})}"></button>`).join(`, `)}(t,e)}function y(e,i=!1,a=0){let o=[`auto`,`short`,`full`],l=!!e.isDefault,u=l?m(`Default group for this type, can't be renamed`):h(m(`Group name`),m(`Must start with a letter or underscore, followed by letters, digits, underscores, or dashes`)),d=C(e.type),f=m(d?`Name display mode: auto picks the best fit, short/full force a specific name form`:`Name display mode. Only applicable to States and Provinces`),p=[...s.keys()].sort();return`<tr data-group="${i?``:e.name}" data-is-default="${l?`1`:``}">
      <td data-tip="${m(`Activate/deactivate group`)}"><input type="checkbox" name="active" class="native" ${e.active===!1?``:`checked`}></td>
      <td data-tip="${u}"><input type="text" name="name" value="${e.name}" ${l?`disabled`:`required`}></td>
      <td data-tip="${m(`Label type, fixed after creation`)}"><select name="type" ${i?``:`disabled`}>
        ${t.map(t=>`<option value="${t}" ${e.type===t?`selected`:``}>${r[t]}</option>`).join(``)}
      </select></td>
      <td data-tip="${f}"><select name="mode" ${d?``:`disabled`}>
        ${o.map(t=>`<option value="${t}" ${(e.mode||`auto`)===t?`selected`:``}>${n[t]??t}</option>`).join(``)}
      </select></td>
      <td data-tip="${m(`Minimum zoom to show the group, leave empty for no limit`)}"><input type="number" name="zoom-min" min="0.01" max="200" step=".01" value="${e.zoom.min??``}"></td>
      <td data-tip="${m(`Maximum zoom to show the group, leave empty for no limit`)}"><input type="number" name="zoom-max" min="0.01" max="200" step=".01" value="${e.zoom.max??``}"></td>
      <td data-tip="${m(`Layer that must be toggled on for this group to be shown`)}"><select name="dependency">
        <option value="">${m(`None`)}</option>
        ${p.map(t=>`<option value="${t}" ${e.layerDependency===t?`selected`:``}>${c(t)}</option>`).join(``)}
      </select></td>
      <td data-tip="${m(`Number of labels currently assigned to this group`)}" style="text-align:center">
        <div style="min-width:2em; display:inline-block">${a}</div>
        <button type="button" name="list" class="icon-list-bullet" data-tip="${m(`Show labels of this group in Labels Overview`)}"></button>
      </td>
      <td data-tip="${m(`Assignment order: move group up or down`)}"><button type="button" name="up" class="icon-up-open" data-tip="${m(`Move up`)}"></button><button type="button" name="down" class="icon-down-open" data-tip="${m(`Move down`)}"></button></td>
      <td><button type="button" name="style" class="icon-brush" data-tip="${m(`Edit style`)}"></button><span data-tip="${m(l?`Default groups can't be removed`:`Remove`)}"><button type="button" name="remove" class="icon-trash-empty" ${l?`disabled`:``}></button></span></td>
    </tr>`}function b(e){let t=e.target;if(!(t instanceof HTMLSelectElement)||t.name!==`type`)return;let n=t.closest(`tr`)?.querySelector(`[name="mode"]`);if(!n)return;let r=C(t.value);n.disabled=!r,r||(n.value=`auto`)}function x(t){let n=t.target.closest(`button[name='missing']`);n?.dataset.group&&e.LabelsOverview.open(n.dataset.group)}function S(t){let n=t.target.closest(`button[name]`);if(!n||n.disabled)return;let r=n.closest(`tr`);if(r){if(n.name===`up`){let e=r.previousElementSibling;e&&r.parentNode.insertBefore(r,e)}else if(n.name===`down`){let e=r.nextElementSibling;e&&r.parentNode.insertBefore(e,r)}else if(n.name===`style`){let t=r.querySelector(`[name="name"]`).value.trim();t&&e.StyleEditor.open(`labels`,t)}else if(n.name===`list`){let t=r.dataset.group;t&&e.LabelsOverview.open(t)}else n.name===`remove`&&function(e){g(`labelGroupsBody`).children.length<2?p(m(`At least one group should be defined`),`error`):f.confirm({title:m(`Remove`),message:m(`Remove the group? This won't affect labels unless the changes are applied.`),confirm:m(`Remove`),onConfirm:()=>{e.remove(),w()}})}(r)}}function C(e){return[`state`,`province`].includes(e)}function w(){let e=g(`labelGroupsForm`),t=Array.from(e.querySelectorAll(`input[name="name"]`)),n=t.map(e=>e.value.trim());t.forEach(e=>{if(e.disabled){e.setCustomValidity(``);return}let t=``,r=e.value.trim(),i=/^[\p{L}_][\p{L}\p{N}_-]*$/u.test(r),a=n.filter(e=>e===r).length===1;i||(t=m(`Group name must start with a letter or underscore and not contain special characters`)),a||(t=m(`Group name should be unique`)),e.setCustomValidity(t)});let r=e.checkValidity();return r||e.reportValidity(),r}function T(e){if(e.preventDefault(),!w())return;let t=Array.from(g(`labelGroupsBody`).children);if(!t.length)return void p(m(`At least one group should be defined`),`error`);let n=new Set;t.forEach(e=>{let t=e.dataset.group,r=E(e);n.add(r.name),r.name!==t&&(t?(a.regroup(t,r.name),styles.labels.groups[r.name]=styles.labels.groups[t],delete styles.labels.groups[t]):styles.labels.groups[r.name]=d(r))}),options.map.labels.groups.forEach(e=>{if(n.has(e.name))return;let t=a.getFallbackGroup(e.type);a.regroup(e.name,t.name),delete styles.labels.groups[e.name]}),options.map.labels.groups=t.map(E),i.set(e=>e.app.labels.showAll=g(`labelsShowAll`).checked);for(let e of options.map.labels.groups)styles.labels.groups[e.name]??=d(e);l.draw(`labels`),f.close(`labelGroupsConfigurator`)}function E(e){let t=e.querySelector(`[name="name"]`).value.trim(),n=e.querySelector(`[name="type"]`).value,r=e.querySelector(`[name="active"]`).checked,i=e.querySelector(`[name="mode"]`).value,a=e.querySelector(`[name="zoom-min"]`),o=e.querySelector(`[name="zoom-max"]`),s=e.querySelector(`[name="dependency"]`).value.trim(),c={name:t,type:n,zoom:{min:a.value===``?null:a.valueAsNumber,max:o.value===``?null:o.valueAsNumber}};return r||(c.active=!1),i!==`auto`&&(c.mode=i),l.has(s)&&(c.layerDependency=s),e.dataset.isDefault===`1`&&(c.isDefault=!0),c}function D(){f.destroy(`labelGroupsConfigurator`)}var O={open:function(){options.app.mode||(f.closeAll(`.stable`),_(),v(),f.open(`labelGroupsConfigurator`,{title:m(`Configure Label Groups`),maxHeight:Math.max(window.innerHeight-40,300),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:D,buttons:[{label:m(`Apply`),onClick:()=>{g(`labelGroupsForm`).requestSubmit()}},{label:m(`Add`),onClick:()=>{g(`labelGroupsBody`).insertAdjacentHTML(`beforeend`,y({name:``,type:`state`,zoom:{min:null,max:null}},!0,0))}},{label:m(`Restore`),onClick:()=>{let e=a.getDefaultOptions();g(`labelsShowAll`).checked=e.showAll,v(e.groups)}},{label:m(`Cancel`),onClick:()=>{f.close(`labelGroupsConfigurator`)}}]}))}};export{O as LabelGroupsConfigurator};