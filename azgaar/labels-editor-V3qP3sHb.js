import{B as e,i as t,o as n}from"./node-utils-C6c-U09T.js";import{t as r}from"./controllers-DcUC90yF.js";import{t as i}from"./added-labels-BImgw74O.js";import{A as a,Ar as o,Ci as ee,b as s,dn as c,rt as te,xa as l}from"./options-model-g1quuUeT.js";import{d as u,g as d,h as f,p,t as m}from"./layers-BfH8EJ-D.js";import{t as h}from"./drag-D0_6nXWx.js";import{s as g}from"./draw-heightmap-D6JxLIIg.js";import{t as _}from"./dialog-BGHaf-ct.js";import{b as v,f as y,y as b}from"./app-qdxBEmce.js";import{t as x}from"./hover-tooltip-BRtLMJe3.js";import{n as ne}from"./control-points-CGm-vt0d.js";import{t as S}from"./status-line-2RqaakxJ.js";import{t as C}from"./toasts-BWfgyVDa.js";import{O as w,g as T,i as E,r as D}from"./index-GMZ7MzOX.js";var O=``,k;function A(){_.destroy(`labelEditor`);let e=`<div id="labelEditor" class="dialog">
      <button id="labelGroupShow" data-tip="${E(`Show`)}" class="icon-tags"></button>
      <div id="labelGroupSection" style="display: none">
        <button id="labelGroupHide" data-tip="${E(`Hide`)}" class="icon-tags"></button>
        <select id="labelGroupSelect" data-tip="${E(`Select a group for this label`)}" style="width: 10em"></select>
        <button
          id="labelGroupsConfigure"
          data-tip="${E(`Open the Label Groups Configurator to create, edit and reorder groups`)}"
          class="icon-cog"
        ></button>
      </div>
      <button id="labelTextShow" data-tip="${E(`Show`)}" class="icon-pencil"></button>
      <div id="labelTextSection" style="display: none">
        <button id="labelTextHide" data-tip="${E(`Hide`)}" class="icon-pencil"></button>
        <input
          id="labelText"
          data-tip="${E(`Type to change the label. Enter “|” to move to a new line`)}"
          style="width: 12em"
        />
        ${b(`labelTextEdit`)}
      </div>
      <button id="labelEditStyle" data-tip="${E(`Edit style in Style Editor`)}" class="icon-brush"></button>
      <button id="labelPathToggle"></button>
      <button id="labelSizeShow" data-tip="${E(`Show`)}" class="icon-text-height"></button>
      <div id="labelSizeSection" style="display: none">
        <button id="labelSizeHide" data-tip="${E(`Hide`)}" class="icon-text-height"></button>
        <span data-tip="${E(`Set relative size for the particular label (% of group default)`)}">${E(`Size`)}:</span>
        <input
          id="labelRelativeSize"
          data-tip="${E(`Set relative size for the particular label (% of group default)`)}"
          type="number"
          min="30"
          max="300"
          step="1"
          style="width: 4.5em"
        />
      </div>
      <button id="labelOffsetShow" data-tip="${E(`Show`)}" class="icon-sliders"></button>
      <div id="labelOffsetSection" style="display: none">
        <button id="labelOffsetHide" data-tip="${E(`Hide`)}" class="icon-sliders"></button>
        <span data-tip="${E(`Set starting offset for the particular label (% along the path)`)}">${E(`Offset`)}:</span>
        <input
          id="labelStartOffset"
          data-tip="${E(`Set starting offset for the particular label (% along the path)`)}"
          type="range"
          min="20"
          max="80"
          style="width: 8em"
        />
        <input
          id="labelStartOffsetValue"
          type="number"
          min="20"
          max="80"
          step="1"
          style="width: 3.5em"
          data-tip="${E(`Set starting offset numerically`)}"
        />
      </div>
      <button id="labelLetterSpacingShow" data-tip="${E(`Show`)}" class="icon-text-width"></button>
      <div id="labelLetterSpacingSection" style="display: none">
        <button
          id="labelLetterSpacingHide"
          data-tip="${E(`Hide`)}"
          class="icon-text-width"
        ></button>
        <slider-input
          id="labelLetterSpacingSize"
          style="display: inline-block"
          data-tip="${E(`Set the letter spacing size for this label`)}"
          min="0"
          max="20"
          step=".01"
          value="0"
        ></slider-input>
      </div>
      <button id="labelVisibility"></button>
      ${v(`labelLegend`,E(`Edit free text notes (legend)`))}
      <button id="labelReset" data-tip="${E(`Reset to default`)}" class="icon-arrows-cw"></button>
      <button
        id="labelRemoveSingle"
        data-tip="${E(`Remove`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>`;t(`dialogs`).insertAdjacentHTML(`beforeend`,e),t(`labelGroupShow`).addEventListener(`click`,G),t(`labelGroupHide`).addEventListener(`click`,K),t(`labelGroupSelect`).addEventListener(`change`,q),t(`labelGroupsConfigure`).addEventListener(`click`,()=>void r.LabelGroupsConfigurator.open()),t(`labelTextShow`).addEventListener(`click`,J),t(`labelTextHide`).addEventListener(`click`,Y),t(`labelText`).addEventListener(`input`,X),t(`labelTextEdit`).addEventListener(`click`,re),t(`labelEditStyle`).addEventListener(`click`,ie),t(`labelSizeShow`).addEventListener(`click`,ae),t(`labelSizeHide`).addEventListener(`click`,oe),t(`labelOffsetShow`).addEventListener(`click`,se),t(`labelOffsetHide`).addEventListener(`click`,ce),t(`labelStartOffset`).addEventListener(`input`,de),t(`labelStartOffsetValue`).addEventListener(`input`,et),t(`labelRelativeSize`).addEventListener(`input`,tt),t(`labelLetterSpacingShow`).addEventListener(`click`,le),t(`labelLetterSpacingHide`).addEventListener(`click`,ue),t(`labelLetterSpacingSize`).addEventListener(`input`,nt),t(`labelPathToggle`).addEventListener(`click`,rt),t(`labelVisibility`).addEventListener(`click`,it),t(`labelLegend`).addEventListener(`click`,at),t(`labelReset`).addEventListener(`click`,st),t(`labelRemoveSingle`).addEventListener(`click`,ot)}function j(e){O=e,K();let n=t(`labelGroupSelect`);n.options.length=0;for(let t of options.map.labels.groups)n.options.add(new Option(t.name,t.name,!1,t.name===e))}function M(){let e=N(),n=!t(`labelEditor`).classList.contains(`section-open`);t(`labelOffsetShow`).style.display=n&&e?`inline-block`:`none`,t(`labelRemoveSingle`).style.display=n&&k.type===`added`?`inline-block`:`none`,t(`labelReset`).style.display=n&&l.hasOverride(k.type,k.entityId)?`inline-block`:`none`;let r=t(`labelPathToggle`);r.className=e?`icon-resize-horizontal`:`icon-bezier-curve`,r.dataset.tip=E(e?`Remove the label path, render the label as a straight text`:`Curve the label along a path`);let i=t(`labelVisibility`);i.className=k.hidden?`icon-eye-off`:`icon-eye`,i.dataset.tip=k.hidden?E(`Show`):D(E(`Hide`),E(`You can toggle it on later in Labels Overview`))}function N(){return!!k.pathPoints?.length}function P(){let e=k.startOffset||50;t(`labelText`).value=k.text||``,t(`labelStartOffset`).value=String(e),t(`labelStartOffsetValue`).value=String(e),t(`labelRelativeSize`).value=String(k.fontSize??100),t(`labelLetterSpacingSize`).value=String(k.letterSpacing??0)}function F(){t(`labelEditor`).classList.add(`section-open`),document.querySelectorAll(`#labelEditor > button`).forEach(e=>{e.style.display=`none`})}function I(){t(`labelEditor`).classList.remove(`section-open`),document.querySelectorAll(`#labelEditor > button`).forEach(e=>{e.style.display=`inline-block`}),M()}function L(e){let t=e.target,n=t.parentNode?.id===`controlPoints`;t.closest(`#${k.id}`)?S.readout(E(`Drag to move the label`)):n&&t.tagName===`circle`?S.readout(E(`Drag to move, click to delete the control point`)):n&&t.tagName===`path`?S.readout(E(`Click to add a control point`)):S.readout(``)}function R(){if(e(m.get(`controls`).find()).select(`#controlPoints`).remove(),!N())return;let t=k.dx||k.dy?`translate(${k.dx||0}, ${k.dy||0})`:null;ne().attr(`transform`,t).append(`path`).attr(`d`,f(k)).on(`click`,U),k.pathPoints?.forEach(z)}function z(t){e(m.get(`controls`).find()).select(`#controlPoints`).append(`circle`).attr(`cx`,t[0]).attr(`cy`,t[1]).call(h().on(`drag`,B)).on(`click`,H)}function B(e){this.setAttribute(`cx`,String(e.x)),this.setAttribute(`cy`,String(e.y)),V()}function V(){let t=[];e(m.get(`controls`).find()).select(`:scope > #controlPoints`).selectAll(`circle`).each(function(){let e=w(+this.getAttribute(`cx`),2),n=w(+this.getAttribute(`cy`),2);t.push([e,n])});let n=ee().curve(g),r=T(n(t)||``);e(m.get(`controls`).find()).select(`#controlPoints > path`).attr(`d`,r),k.pathPoints=t,Q(),t.length||R()}function H(){this.remove(),V()}function U(t){let r=n(t,this),i=[];e(m.get(`controls`).find()).select(`#controlPoints`).selectAll(`circle`).each(function(){let e=+this.getAttribute(`cx`),t=+this.getAttribute(`cy`);i.push((r[0]-e)**2+(r[1]-t)**2)});let a=i.length;if(i.length>1){let e=i.slice(0).sort((e,t)=>e-t),t=i.indexOf(e[0]),n=i.indexOf(e[1]);a=t<=n?t+1:n+1}let o=`:nth-child(${a+2})`;e(m.get(`controls`).find()).select(`#controlPoints`).insert(`circle`,o).attr(`cx`,r[0]).attr(`cy`,r[1]).call(h().on(`drag`,B)).on(`click`,H),V()}function W(t){let n=(k.dx||0)-t.x,r=(k.dy||0)-t.y;t.on(`drag`,t=>{k.dx=w(n+t.x,2),k.dy=w(r+t.y,2);let i=`translate(${k.dx}, ${k.dy})`;this.setAttribute(`transform`,i),e(m.get(`controls`).find()).select(`#controlPoints`).attr(`transform`,i)}),t.on(`end`,()=>Q())}function G(){F(),t(`labelGroupSection`).style.display=`inline-block`}function K(){I(),t(`labelGroupSection`).style.display=`none`}function q(){let e=this.value,t=options.map.labels.groups.find(t=>t.name===e)?.type,n=()=>{O=e,k.group=e,Q()};if(t===k.type)return void n();_.confirm({title:E(`Assign cross-type Label Group`),message:D(E(`Assign this {{type}} label to the {{targetType}} group “{{group}}”?`,{type:k.type,targetType:t,group:e}),E(`It's better to avoid such cross-type assignment`)),confirm:E(`Assign`),onConfirm:n,onCancel:()=>{this.value=k.group}})}function J(){F(),t(`labelTextSection`).style.display=`inline-block`}function Y(){I(),t(`labelTextSection`).style.display=`none`}function X(){let e=t(`labelText`).value;k.text=e,Q(),k.type===`state`&&C(E(`Open Edit State to change the actual state name, not just a label`),`warn`),k.type===`province`&&C(E(`Use Provinces Editor to change the actual province name, not just a label`),`warn`)}var Z={burg:({entityId:e},t)=>a.properFor(`burg`,e,t),state:({entityId:e},t)=>a.properFor(`state`,e,t),province:({entityId:e},t)=>a.properFor(`province`,e,t),river:({entityId:e},t)=>a.properFor(`river`,e,t),added:(e,t)=>te.getBase(t),route:e=>{let t=pack.routes.find(t=>t.i===e.entityId)?.points??[];return s.generateName({group:e.group,points:t})||`Unnamed route segment`}};function re(){let e=o.findCell(...k.anchor);r.NameEditor.open({owner:`labelEditor`,name:k.text||``,baseId:pack.cultures[e?pack.cells.culture[e]:0]?.base,proper:e=>Z[k.type](k,e),onApply:({name:e})=>{t(`labelText`).value=e,X()}})}function ie(){r.StyleEditor.open(`labels`,k.group)}function ae(){F(),t(`labelSizeSection`).style.display=`inline-block`}function oe(){I(),t(`labelSizeSection`).style.display=`none`}function se(){F(),t(`labelOffsetSection`).style.display=`inline-block`}function ce(){I(),t(`labelOffsetSection`).style.display=`none`}function le(){F(),t(`labelLetterSpacingSection`).style.display=`inline-block`}function ue(){I(),t(`labelLetterSpacingSection`).style.display=`none`}function de(){if(!N())return;let e=this.value;t(`labelStartOffsetValue`).value=e,k.startOffset=+e,Q(),x.show(E(`Label offset: {{value}}%`,{value:e}),this)}function et(){if(!N())return;let e=Math.min(80,Math.max(20,+this.value));t(`labelStartOffset`).value=String(e),this.value=String(e),k.startOffset=e,Q(),x.show(E(`Label offset: {{value}}%`,{value:e}),this)}function tt(){k.fontSize=+this.value,Q(),x.show(E(`Label relative size: {{value}}%`,{value:this.value}),this)}function nt(){k.letterSpacing=+this.value,Q(),x.show(E(`Label letter-spacing size: {{value}}px`,{value:this.value}),this)}function rt(){k.pathPoints=N()?[]:d(k),Q(),R()}function it(){k.hidden?delete k.hidden:k.hidden=!0,Q()}function at(){let e=c.resolveElement(k.id);e&&r.NotesEditor.open(e)}function ot(){_.confirm({title:E(`Remove`),message:E(`Are you sure you want to remove the label?`),confirm:E(`Remove`),onConfirm:()=>{k.type===`added`&&(i.remove(k.entityId),m.draw(`labels`),_.close(`labelEditor`))}})}function Q(){let e=l.getEntity(k.type,k.entityId);e&&(e.label={text:k.text,group:k.group,dx:k.dx,dy:k.dy,fontSize:k.fontSize,letterSpacing:k.letterSpacing,pathPoints:k.pathPoints??[],startOffset:k.startOffset,hidden:k.hidden},p(k),$(k.id),M())}function $(t){e(`#${t}`).call(h().on(`start`,W)).classed(`draggable`,!0)}function st(){let{type:e,entityId:t}=k;l.reset(e,t),m.draw(`labels`),k={...u(e,t)??k},$(k.id),j(k.group),P(),M(),R()}function ct(){e(m.get(`controls`).find()).select(`#controlPoints`).remove(),e(`#${k.id}`).on(`.drag`,null).classed(`draggable`,!1),y(),k=null,_.destroy(`labelEditor`)}var lt={open:function(t,n){if(options.app.mode)return;_.closeAll(`.stable`),m.show(`labels`);let r=m.get(`labels`).find()?.querySelector(`text[data-label-type='${t}'][data-id='${n}']`);if(!r)return;let i=u(t,n);i&&(k={...i},$(r.id),e(`#viewbox`).on(`touchmove mousemove`,L),A(),_.open(`labelEditor`,{title:E(`Edit Label`),width:`fit-content`,position:{my:`center top+10`,at:`bottom`,of:r},onClose:ct}),R(),j(k.group),P(),M())},getLastSelectedGroup:()=>O};export{lt as LabelsEditor};