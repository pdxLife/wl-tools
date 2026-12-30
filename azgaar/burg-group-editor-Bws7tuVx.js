import{t as e}from"./controllers-DcUC90yF.js";import{n as t,v as n,xa as r}from"./options-model-g1quuUeT.js";import{n as i}from"./burg-preview-CqckWHJY.js";import{t as a}from"./layers-BfH8EJ-D.js";import{i as o}from"./style-presets-BmP_EC8u.js";import{t as s}from"./dialog-BGHaf-ct.js";import{C as c}from"./app-qdxBEmce.js";import{t as l}from"./koppen-picker-oxuaocbn.js";import{n as u}from"./limitation-picker-CZ_Snn2X.js";import{t as d}from"./toasts-BWfgyVDa.js";import{i as f,m as p,r as m}from"./index-GMZ7MzOX.js";import{i as h}from"./node-utils-C6c-U09T.js";var g=/^[\p{L}_][\p{L}\p{N}_-]*$/u;function _(){s.destroy(`burgGroupsEditor`);let t=`<div id="burgGroupsEditor" class="dialog stable">
    <form id="burgGroupsForm">
      <table class="table">
        <thead>
          <tr>
            <th data-tip="${f(`Rendering order: higher values are rendered on top`)}">${f(`Order`)}</th>
            <th data-tip="${f(`Group name`)}">${f(`Name`)}</th>
            <th data-tip="${f(`Burg preview generator`)}">${f(`Preview generator`)}</th>
            <th data-tip="${f(`Set min and max population constraint in population points (see the multiplier in Units Editor)`)}" colspan="3">${f(`Population`)}</th>
            <th data-tip="${f(`Select allowed Köppen classes`)}">${f(`Köppen`)}</th>
            <th data-tip="${f(`Select allowed states`)}">${f(`States`)}</th>
            <th data-tip="${f(`Select allowed cultures`)}">${f(`Cultures`)}</th>
            <th data-tip="${f(`Select allowed religions`)}">${f(`Religions`)}</th>
            <th data-tip="${f(`Select allowed features`)}">${f(`Features`,{context:`burg`})}</th>
            <th data-tip="${f(`Number of burgs in group`)}">${f(`Count`)}</th>
            <th data-tip="${f(`Activate/deactivate group`)}">${f(`Active`)}</th>
            <th data-tip="${f(`Select group to be assigned if burg doesn't pass the criteria for other groups`)}">
              ${f(`Default`)}
            </th>
          </tr>
        </thead>
        <tbody id="burgGroupsBody"></tbody>
      </table>
    </form>
    <div style="padding: 0.5em 0; font-style: italic;">
      ${f(`Burg population is calculated as {{formula}}, see the {{- editor}}.`,{formula:`value * population_point * urbanization_rate`,editor:`<a style="text-decoration: underline;" id="burgGroupsUnitsEditorLink">${f(`Units Editor`)}</a>`})}
      <br>${f(`Applying changes reclassifies Burgs, but label groups are not affected. Reconcile label groups in {{- configurator}}.`,{configurator:`<a id="burgGroupsLabelGroupsLink" style="text-decoration: underline;">${f(`Label Group Configurator`)}</a>`})}
    </div>
  </div>`;h(`dialogs`).insertAdjacentHTML(`beforeend`,t);let n=h(`burgGroupsForm`);n.addEventListener(`change`,C),n.addEventListener(`submit`,E),h(`burgGroupsBody`).addEventListener(`click`,e=>{let t=e.target,n=t.closest(`tr`);if(n){if(t.getAttribute(`name`)===`koppen`)return function(e){let t=e.previousElementSibling;l({title:f(`Limit group`),heading:f(`Limit group by {{feature}}`,{feature:`Köppen`}),allowed:t.value?t.value.split(`,`):[],onApply:n=>{t.value=n.join(`,`),e.innerHTML=n.length?f(`Some`):f(`All`)}})}(t);if(t.getAttribute(`name`)===`states`)return x(t,pack.states);if(t.getAttribute(`name`)===`cultures`)return x(t,pack.cultures);if(t.getAttribute(`name`)===`religions`)return x(t,pack.religions);if(t.getAttribute(`name`)===`features`)return S(t);if(t.getAttribute(`name`)===`up`){let e=n.previousElementSibling;e&&n.parentNode.insertBefore(n,e)}else if(t.getAttribute(`name`)===`down`){let e=n.nextElementSibling;e&&n.parentNode.insertBefore(e,n)}else if(t.getAttribute(`name`)===`remove`)return function(e){h(`burgGroupsBody`).children.length<2?d(f(`At least one group should be defined`),`error`):s.confirm({title:f(`Remove`),message:`${f(`Are you sure you want to remove the group?`)}<br>${f(`This WON'T change the burgs unless the changes are applied`)}`,confirm:f(`Remove`),onConfirm:()=>{e.remove(),C()}})}(n)}}),h(`burgGroupsUnitsEditorLink`).addEventListener(`click`,()=>e.UnitsEditor.open()),h(`burgGroupsLabelGroupsLink`).addEventListener(`click`,()=>e.LabelGroupsConfigurator.open())}function v(){s.destroy(`burgGroupsEditor`)}function y(e=options.map.burgs.groups){let t=e.map(b);h(`burgGroupsBody`).innerHTML=t.join(``)}function b(e){let t=pack.burgs.filter(t=>!t.removed&&t.group===e.name).length;return`<tr name="${e.name}">
      <td data-tip="${f(`Rendering order: higher values are rendered on top`)}"><input type="number" name="order" min="1" max="999" step="1" required value="${e.order||``}" /></td>
      <td data-tip="${m(f(`Group name`),f(`Must start with a letter or underscore, followed by letters, digits, underscores, or dashes`),f(`Spaces are not allowed`))}"><input type="text" name="name" value="${e.name}" required /></td>
      <td data-tip="${f(`Burg preview generator`)}">
        <select name="preview">
          <option value="">${f(`No`)}</option>
          ${Object.entries(i).map(([t,{name:n}])=>`<option value="${t}" ${e.preview===t?`selected`:``}>${n}</option>`).join(``)}
        </select>
      </td>
      <td data-tip="${f(`Set min and max population constraint in population points (see the multiplier in Units Editor)`)}"><input type="number" name="min" min="0" step="any" value="${e.min||``}" /></td>
      <td data-tip="${f(`Set min and max population constraint in population points (see the multiplier in Units Editor)`)}"><input type="number" name="max" min="0" step="any" value="${e.max||``}" /></td>
      <td data-tip="${f(`Set population percentile: 0-100, where 90 means the burg must have a population higher than 90% of all burgs`)}"><input type="number" name="percentile" min="0" max="100" step="any" value="${e.percentile||``}" /></td>
      <td data-tip="${f(`Select allowed Köppen classes`)}">
        <input type="hidden" name="koppen" value="${e.koppen||``}">
        <button type="button" style="width: 100%" name="koppen">${e.koppen?f(`Some`):f(`All`)}</button>
      </td>
      <td data-tip="${f(`Select allowed states`)}">
        <input type="hidden" name="states" value="${e.states||``}">
        <button type="button" style="width: 100%" name="states">${e.states?f(`Some`):f(`All`)}</button>
      </td>
      <td data-tip="${f(`Select allowed cultures`)}">
        <input type="hidden" name="cultures" value="${e.cultures||``}">
        <button type="button" style="width: 100%" name="cultures">${e.cultures?f(`Some`):f(`All`)}</button>
      </td>
      <td data-tip="${f(`Select allowed religions`)}">
        <input type="hidden" name="religions" value="${e.religions||``}">
        <button type="button" style="width: 100%" name="religions">${e.religions?f(`Some`):f(`All`)}</button>
      </td>
      <td data-tip="${f(`Select allowed features`)}" >
        <input type="hidden" name="features" value='${JSON.stringify(e.features||{})}'>
        <button type="button" style="width: 100%" name="features">${Object.keys(e.features||{}).length?f(`Some`):f(`Any`)}</button>
      </td>
      <td data-tip="${f(`Number of burgs in group`)}">${t}</td>
      <td data-tip="${f(`Activate/deactivate group`)}"><input type="checkbox" name="active" class="native" ${e.active&&`checked`} /></td>
      <td data-tip="${f(`Select group to be assigned if other groups are not passed`)}"><input type="radio" name="isDefault" ${e.isDefault&&`checked`}></td>
      <td data-tip="${f(`Assignment order: move group up or down`)}"><button type="button" style="width: 100%" name="up" class="icon-up-big"></button></td>
      <td data-tip="${f(`Assignment order: move group up or down`)}"><button type="button" style="width: 100%" name="down" class="icon-down-big"></button></td>
      <td data-tip="${f(`Remove`)}"><button type="button" style="width: 100%" name="remove" class="icon-trash"></button></td>
    </tr>`}function x(e,t){let n=e.previousElementSibling;u({title:f(`Limit group`),heading:f(`Limit group by {{feature}}`,{feature:e.getAttribute(`name`)}),items:t,allowed:n.value?n.value.split(`,`).map(Number):[],onApply:t=>{n.value=t.join(`,`),e.innerHTML=t.length?f(`Some`):f(`All`)}})}function S(e){let t=e.previousElementSibling.value,n=t?JSON.parse(t):{},r=[{name:`capital`,icon:`icon-star`},{name:`port`,icon:`icon-anchor`},{name:`citadel`,icon:`icon-chess-rook`},{name:`walls`,icon:`icon-fort-awesome`},{name:`plaza`,icon:`icon-store`},{name:`temple`,icon:`icon-chess-bishop`},{name:`shanty`,icon:`icon-campground`}],i=r.map(({name:e,icon:t})=>`
        <tr data-tip="${f(`Select limitation for burg feature: {{feature}}`,{feature:e})}">
          <td>
            <span class="${t}"></span>
            <span style="margin-left:.2em">${e}</span>
          </td>
          <td>
            <input type="radio" name="${e}" value="true" ${n[e]===!0?`checked`:``} style="margin:0" >
          </td>
          <td>
            <input type="radio" name="${e}" value="false" ${n[e]===!1?`checked`:``} style="margin:0">
          </td>
          <td>
            <input type="radio" name="${e}" value="undefined" ${n[e]===void 0?`checked`:``} style="margin:0">
          </td>
        </tr>`);s.message({message:`
      <form id="featuresLimitationForm">
        <table>
          <thead style="font-weight:bold">
            <td style="width:6em">${f(`Features`,{context:`burg`})}</td>
            <td style="width:3em">${f(`True`)}</td>
            <td style="width:3em">${f(`False`)}</td>
            <td style="width:3em">${f(`Any`)}</td>
          </thead>
          <tbody>
            ${i.join(``)}
          </tbody>
        </table>
      </form>`,width:`fit-content`,title:f(`Limit group by features`),buttons:[{label:f(`Apply`),onClick:()=>{let t=h(`featuresLimitationForm`),n=r.reduce((e,{name:n})=>{let r=t[n].value;return r!==`undefined`&&(e[n]=r===`true`),e},{});e.previousElementSibling.value=JSON.stringify(n),e.innerHTML=Object.keys(n).length?f(`Some`):f(`Any`)}},{label:f(`Cancel`)}]})}function C(){let e=h(`burgGroupsForm`),t=e.name;if(t.length){let e=Array.from(t).map(e=>e.value);t.forEach(t=>{let n=t.value,r=g.test(n),i=e.filter(e=>e===n).length===1,a=r?i?``:f(`Group name should be unique`):f(`Group name must start with a letter or underscore and then contain only letters, digits, underscores, or dashes`);t.setCustomValidity(a)})}else{let e=t.value,n=g.test(e)?``:f(`Group name must start with a letter or underscore and then contain only letters, digits, underscores, or dashes`);t.setCustomValidity(n)}let n=e.active;if(n.length){let e=Array.from(n).map(e=>e.checked);n[0].setCustomValidity(e.includes(!0)?``:f(`At least one group should be active`))}else n.setCustomValidity(n.checked?``:f(`At least one group should be active`));let r=e.isDefault;if(r.length){let e=Array.from(r).map(e=>e.checked);r[0].setCustomValidity(e.includes(!0)?``:f(`At least one group should be default`))}else r.setCustomValidity(r.checked?``:f(`At least one group should be default`));let i=e.checkValidity();return i||e.reportValidity(),i}function w(e){let t=t=>e.querySelector(`input[name="${t}"]`),n=e=>{let n=t(e).valueAsNumber;return Number.isNaN(n)||n===0?void 0:n},r=e=>{let n=t(e).value;return n?n.split(`,`).map(Number):void 0};return{name:t(`name`).value,order:t(`order`).valueAsNumber,active:t(`active`).checked,isDefault:t(`isDefault`).checked,preview:e.querySelector(`select[name="preview"]`).value||void 0,min:n(`min`),max:n(`max`),percentile:n(`percentile`),features:T(t(`features`).value),koppen:t(`koppen`).value.split(`,`).filter(Boolean).length?t(`koppen`).value.split(`,`):void 0,states:r(`states`),cultures:r(`cultures`),religions:r(`religions`)}}function T(e){if(!p(e))return;let t=JSON.parse(e);return Object.keys(t).length?t:void 0}function E(e){if(e.preventDefault(),!C())return;let i=Array.from(h(`burgGroupsBody`).children);if(!i.length){d(f(`At least one group should be defined`),`error`);return}options.map.burgs.groups=i.map(w),t.save();let l=pack.burgs.filter(e=>e.i&&!e.removed),u=l.map(e=>e.population).sort((e,t)=>e-t);l.forEach(e=>void n.defineGroup(e,u)),r.ensureBurgLabelGroups(),o.ensureGroupStyles(),a.draw(`burgIcons`),a.draw(`labels`),c(),s.close(`burgGroupsEditor`)}var D={open:function(){options.app.mode||(s.closeAll(`.stable`),_(),y(),s.open(`burgGroupsEditor`,{title:f(`Configure burg groups`),position:{my:`center`,at:`center`,of:`svg`},onClose:v,buttons:[{label:f(`Apply`),onClick:()=>{h(`burgGroupsForm`).requestSubmit()}},{label:f(`Add`),onClick:()=>{let e={name:``,order:Math.max(0,...options.map.burgs.groups.map(({order:e})=>e))+1,active:!0};h(`burgGroupsBody`).insertAdjacentHTML(`beforeend`,b(e))}},{label:f(`Restore`),onClick:()=>{y(n.getDefaultGroups())}},{label:f(`Cancel`),onClick:()=>{s.close(`burgGroupsEditor`)}}]}))}};export{D as BurgGroupEditor};