import{B as e,a as t,f as n,i as r,r as i}from"./node-utils-C6c-U09T.js";import{t as a}from"./controllers-DcUC90yF.js";import{Ar as o,g as s,xn as c}from"./options-model-g1quuUeT.js";import{t as ee}from"./battle-site-jIEiUwYk.js";import{t as l}from"./military-generator-DMKKKrqo.js";import{B as u,H as d,R as f,U as p,V as m,Vt as h,W as g,t as _,z as v}from"./layers-BfH8EJ-D.js";import{t as y}from"./drag-D0_6nXWx.js";import{C as b,T as te,b as x,f as S,t as C}from"./app-qdxBEmce.js";import{t as w}from"./dialog-BGHaf-ct.js";import{t as T}from"./map-pointer-Cf6zH0Xs.js";import{t as E}from"./status-line-2RqaakxJ.js";import{t as D}from"./toasts-BWfgyVDa.js";import{O,i as k,k as ne,r as re,u as A}from"./index-GMZ7MzOX.js";var j=null;function M(e){if(options.app.mode||(w.closeAll(`.stable`),_.show(`military`),N(),!(j=document.querySelector(e)))||!pack.states[+j.dataset.state])return;let t=F();t&&(P(),I(t),z(),B(),w.open(`regimentEditor`,{title:k(`Edit Regiment`),onClose:tt,position:{my:`left top`,at:`left+10 top+10`,of:`#map`}}))}function N(){let t=e(_.get(`military`).find());t.selectAll(`:scope > g`).classed(`draggable`,!0),t.selectAll(`:scope > g > g`).call(y().subject(function(){let e=Q(this);return{x:e?.x??0,y:e?.y??0}}).on(`drag`,de))}function P(){w.destroy(`regimentEditor`);let e=`<div id="regimentEditor" class="dialog">
    <style>
      #regimentEditor div.label {
        display: inline-block;
        width: 5.5em;
        padding: 0.3em 0;
      }

      #regimentEditor input[type="number"] {
        width: 5em;
      }
    </style>
    <div id="regimentBody" style="padding-bottom: 0.3em">
      <div style="padding-bottom: 0.2em">
        <button id="regimentType" data-tip="${re(k(`Regiment type (land or naval)`),k(`Click to change`))}"></button>
        <input
          id="regimentName"
          data-tip="${k(`Type to rename`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 13em"
        />
        ${te(`regimentNameSpeak`)}
        <i id="regimentNameRestore" data-tip="${k(`Reset to default`)}" class="icon-ccw pointer"></i>
      </div>
      <div data-tip="${k(`Regiment icon`)}" style="display: flex; align-items: center">
        <div class="label">${k(`Icon`)}:</div>
        <div id="regimentIcon" translate="no" style="font-size: 1.5em; width: 3.7em; display: flex"></div>
        <button id="regimentIconChange" style="padding: 0; width: 4.5em">${k(`Change`)}</button>
      </div>
      <div data-tip="${k(`Regiment tags (comma-separated)`)}">
        <div class="label">${k(`Tags`)}:</div>
        <input
          id="regimentTags"
          placeholder="${k(`Tags`)}"
          autocorrect="off"
          spellcheck="false"
          style="width: 13em"
        />
      </div>
      <div id="regimentComposition" class="table"></div>
    </div>
    <div id="regimentBottom">
      <button id="regimentAttack" data-tip="${k(`Attack foreign regiment`)}" class="icon-button-melee"></button>
      <button id="regimentAdd" data-tip="${k(`Create a new regiment or fleet`)}" class="icon-user-plus"></button>
      <button id="regimentSplit" data-tip="${k(`Split regiment into 2 separate ones`)}" class="icon-half"></button>
      <button
        id="regimentAttach"
        data-tip="${k(`Attach regiment to another one (include this regiment to another one)`)}"
        class="icon-attach"
      ></button>
      <button id="regimentToggleVisibility" data-tip="${k(`Toggle regiment visibility on the map`)}" class="icon-eye"></button>
      <button id="regimentRegenerateLegend" data-tip="${k(`Regenerate legend for this regiment`)}" class="icon-retweet"></button>
      ${x(`regimentLegend`,k(`Edit free text notes (legend)`))}
      <button
        id="regimentRemove"
        data-tip="${k(`Remove`)}"
        data-shortcut="Delete"
        class="icon-trash fastDelete"
      ></button>
    </div>
  </div>`;r(`dialogs`).insertAdjacentHTML(`beforeend`,e),r(`regimentNameRestore`).addEventListener(`click`,K),r(`regimentNameSpeak`).addEventListener(`click`,()=>C(r(`regimentName`).value)),r(`regimentType`).addEventListener(`click`,U),r(`regimentName`).addEventListener(`change`,W),r(`regimentIconChange`).addEventListener(`click`,q),r(`regimentTags`).addEventListener(`change`,G),r(`regimentAttack`).addEventListener(`click`,Z),r(`regimentToggleVisibility`).addEventListener(`click`,R),r(`regimentRegenerateLegend`).addEventListener(`click`,ce),r(`regimentLegend`).addEventListener(`click`,le),r(`regimentSplit`).addEventListener(`click`,Y),r(`regimentAdd`).addEventListener(`click`,X),r(`regimentAttach`).addEventListener(`click`,oe),r(`regimentRemove`).addEventListener(`click`,ue)}function F(){if(j)return pack.states[+j.dataset.state]?.military?.find(e=>e.i===+j.dataset.id)}function I(e){r(`regimentType`).className=e.n?`icon-anchor`:`icon-users`,r(`regimentName`).value=e.name,r(`regimentIcon`).innerHTML=s.html(e.icon??``),r(`regimentTags`).value=c.format(e.tags),r(`regimentToggleVisibility`).className=e.hidden?`icon-eye-off`:`icon-eye`;let t=r(`regimentComposition`);t.innerHTML=options.map.military.units.map(t=>`<div data-tip="${k(`{{unit}} number. Input to change`,{unit:A(t.name)})}">
        <div class="label">${A(t.name)}:</div>
        <input data-u="${t.name}" type="number" min=0 step=1 value="${l.getTroops(e.u[t.name])}">
        <i>${t.type}</i></div>`).join(``),t.insertAdjacentHTML(`beforeend`,`<div data-tip="${k(`Military power as the forces fight: units number multiplied by unit power and by upkeep`)}">
      <div class="label">${k(`Power`)}:</div>
      <span id="regimentPower"></span></div>`),t.querySelectorAll(`input`).forEach(e=>{e.addEventListener(`change`,J)}),L(e)}function L(e){let t=O(l.getUpkeep(e.state)*100);r(`regimentPower`).textContent=`${ne(l.getTroops(l.getRegimentPower(e)))} (${t}% ${k(`upkeep`)})`}function R(){let e=F();e&&(e.hidden=!e.hidden,r(`regimentToggleVisibility`).className=e.hidden?`icon-eye-off`:`icon-eye`,_.draw(`military`),N(),j=t(j.id)??j,B(),b())}function z(){let t=F();if(!t||!j)return;let n=pack.states[+j.dataset.state].color,r=i(`g`,`regimentBase`);_.get(`military`).getEl().before(r);let a=e(r).attr(`stroke`,`#000`).attr(`cursor`,`move`).html(`<style>
    #regimentBase {
      stroke-width: calc(0.5 * var(--px));
    }

    #regimentBase circle {
      r: calc(4 * var(--px));
    }

    #regimentBase .regimentDragLine {
      marker-end: url(#end-arrow);
      stroke: #333333;
      stroke-dasharray: calc(5 * var(--px));
      stroke-dashoffset: calc(1000 * var(--px));
      animation: regimentDragDash 80s linear backwards;
    }

    #rotationControl {
      r: calc(2.5 * var(--px));
      stroke-width: calc(0.5 * var(--px));
      pointer-events: all;
    }

    @keyframes regimentDragDash {
      to {
        stroke-dashoffset: 0;
      }
    }
    </style>`).attr(`data-tip`,k(`Regiment base. Drag to re-base the regiment`));a.append(`line`).attr(`x1`,t.bx).attr(`y1`,t.by).attr(`x2`,t.x).attr(`y2`,t.y).attr(`class`,`regimentDragLine`),a.append(`circle`).attr(`cx`,t.bx).attr(`cy`,t.by).attr(`fill`,n??null).call(y().on(`drag`,et))}function B(){let t=F();t&&j&&(e(`#rotationControl`).remove(),e(j).append(`circle`).attr(`id`,`rotationControl`).attr(`cx`,`${u(t)/200}em`).attr(`fill`,`yellow`).attr(`stroke`,`black`).attr(`cursor`,`alias`).attr(`data-tip`,k(`Drag to rotate the regiment`)).call(y().container(()=>_.get(`military`).getEl()).subject(e=>({x:e.x,y:e.y})).on(`drag`,V)))}function V(e){let t=F();if(!t||!j)return;let n=O(Math.atan2(e.y-t.y,e.x-t.x)*(180/Math.PI),2);l.rotate(t.state,t.i,n),j.setAttribute(`transform`,p(t))}function H(e,t){t.innerHTML=d(e),t===j&&B()}function U(){let e=F();e&&j&&(l.setNaval(e.state,e.i,!e.n),r(`regimentType`).className=e.n?`icon-anchor`:`icon-users`,H(e,j))}function W(){let e=F();e&&j&&this.value.trim()&&(l.rename(e.state,e.i,this.value),j.dataset.name=e.name,H(e,j))}function G(){let e=F();e&&(c.set(e,this.value),this.value=c.format(e.tags))}function K(){let e=F();if(!e||!j)return;let t=pack.states[+j.dataset.state].military;l.rename(e.state,e.i,l.getName(e,t)),j.dataset.name=r(`regimentName`).value=e.name,H(e,j)}function q(){let e=F();e&&j&&a.IconPicker.open({current:e.icon??``,live:!0,onPick:t=>{t?l.setIcon(e.state,e.i,t):e.icon=t,r(`regimentIcon`).innerHTML=s.html(t),g(j.querySelector(`.regimentIcon`),e)}})}function J(){let e=this.dataset.u,t=F();if(!t||!j)return;let n=Object.fromEntries(Object.entries(t.u).map(([e,t])=>[e,l.getTroops(t)]));l.setUnits(t.state,t.i,{...n,[e]:Math.max(0,Math.round(+this.value||0))}),H(t,j),L(t),b()}function Y(){let e=F();if(!e||!j)return;let t=+j.dataset.state,n;try{n=l.split(t,e.i,v())}catch{D(k(`Not enough forces to split`),`error`);return}r(`regimentComposition`).querySelectorAll(`input`).forEach(t=>{t.value=String(l.getTroops(e.u[t.dataset.u]))}),H(e,j),L(e),f(pack.states[t].military.find(e=>e.i===n),t),b()}function X(){let t=r(`regimentAdd`);t.classList.toggle(`pressed`),t.classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,ie),E.pin(`regimentAdd`,k(`Click on map to create new regiment or fleet`))):(E.unpin(`regimentAdd`),S())}function ie(e){if(!j)return;let[t,n]=T(e);if(o.findCell(t,n)===void 0)return;let r=+j.dataset.state,i=l.add(r,t,n);f(pack.states[r].military.find(e=>e.i===i),r),b(),X()}function Z(){let t=r(`regimentAttack`);t.classList.toggle(`pressed`),t.classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,ae),E.pin(`regimentAttack`,k(`Click on another regiment to initiate battle`)),e(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!1)):(E.unpin(`regimentAttack`),e(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!0),S())}async function ae(t){if(!j)return;let r=t.target.closest(`[data-layer=military] > g > g`);if(!r){D(k(`Please click on a regiment to attack`),`error`);return}let i=+j.dataset.state,s=+r.dataset.state;if(r===j){D(k(`Regiment cannot attack itself`),`error`);return}if(i===s){D(k(`Cannot attack fraternal regiment`),`error`);return}let c=F(),u=pack.states[+r.dataset.state].military.find(e=>e.i===+r.dataset.id);if(!c||!u||!c.a||!u.a){D(k(`Regiment has no troops to battle`),`error`);return}let d=(pack.cells.h[o.findCell(u.x,u.y)??-1]??20)<20,f=l.getUnitTypes(c).some(e=>e===`naval`||e===`aviation`);if(d&&!c.n&&!f){D(k(`Land troops cannot reach a fleet on the open sea`),`error`);return}if(c.n&&!u.n&&!ee.getShore([u.x,u.y])){D(k(`A fleet cannot reach troops away from the shore`),`error`);return}c.px=c.x,c.py=c.y,u.px=u.x,u.py=u.y,m(c,u.x,O(u.y-v(),2));let p=n().delay(300).duration(700).ease(h);e(_.get(`legend`).getEl().parentElement).append(`text`).attr(`text-rendering`,`optimizeSpeed`).attr(`x`,window.innerWidth/2).attr(`y`,window.innerHeight/2).text(`⚔️`).attr(`font-size`,0).attr(`opacity`,1).attr(`dominant-baseline`,`central`).attr(`text-anchor`,`middle`).transition(p).attr(`font-size`,1e3).attr(`opacity`,.2).on(`end`,()=>a.BattleScreen.open(c,u)).remove(),E.unpin(`regimentAttack`),w.close(`regimentEditor`)}function oe(){let t=r(`regimentAttach`);t.classList.toggle(`pressed`),t.classList.contains(`pressed`)?(e(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,se),E.pin(`regimentMerge`,k(`Click on another regiment to unite both regiments. The current regiment will be removed`)),e(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!1)):(E.unpin(`regimentMerge`),e(_.get(`military`).find()).selectAll(`:scope > g`).classed(`draggable`,!0),S())}function se(e){if(!j)return;let t=e.target.closest(`[data-layer=military] > g > g`);if(!t){D(k(`Please click on a regiment`),`error`);return}let n=+t.dataset.state;if(t===j){D(k(`Cannot attach regiment to itself. Please click on another regiment`),`error`);return}let r=F();if(!r)return;let i=pack.states[n].military.find(e=>e.i===+t.dataset.id);i&&(l.attach(+j.dataset.state,r.i,n,i.i),t.querySelector(`text.regimentTotal`).textContent=String(l.getTotal(i)),j.remove(),b(),w.close(`regimentEditor`),a.RegimentEditor.open(`#${t.id}`))}function ce(){if(!j)return;let e=pack.states[+j.dataset.state],t=F();t&&l.generateNote(t,e)}function le(){let e=F();e&&j&&a.NotesEditor.open({type:`regiment`,id:e.state,sub:e.i})}function ue(){w.confirm({title:k(`Remove`),message:k(`Are you sure you want to remove the regiment?`),confirm:k(`Remove`),onConfirm:()=>{if(!j)return;let e=F();e&&(l.remove(+j.dataset.state,e.i),j.remove(),b(),w.close(`regimentEditor`))}})}function de(t){e(this).raise(),e(this.parentNode).raise();let n=Q(this);if(!n)return;let r=j===this?e(`#regimentBase > line`):null;t.on(`drag`,function(e){let{x:t,y:i}=e;$(t,i)&&(l.move(n.state,n.i,t,i),this.setAttribute(`transform`,p(n)),r?.attr(`x2`,t).attr(`y2`,i))})}function et(t){let n=e(`#regimentBase > line`),r=F();r&&(t.on(`drag`,function(e){this.setAttribute(`cx`,String(e.x)),this.setAttribute(`cy`,String(e.y)),n.attr(`x1`,String(e.x)).attr(`y1`,String(e.y))}),t.on(`end`,e=>{$(e.x,e.y)&&l.setBase(r.state,r.i,e.x,e.y)}))}var Q=e=>pack.states[+e.dataset.state]?.military?.find(t=>t.i===+e.dataset.id),$=(e,t)=>e>=0&&t>=0&&e<=options.map.graph.width&&t<=options.map.graph.height;function tt(){e(_.get(`controls`).find()).selectAll(`*`).remove(),e(`#rotationControl`).remove(),e(`#regimentBase`).remove();let t=e(_.get(`military`).find());t.selectAll(`:scope > g`).classed(`draggable`,!1),t.selectAll(`g>g`).call(y().on(`drag`,null)),r(`regimentAdd`).classList.remove(`pressed`),r(`regimentAttack`).classList.remove(`pressed`),r(`regimentAttach`).classList.remove(`pressed`);for(let e of[`regimentAdd`,`regimentAttack`,`regimentMerge`])E.unpin(e);S(),j=null,w.destroy(`regimentEditor`)}var nt={open:M,attack:function(e){M(e),j&&Z()}};export{nt as RegimentEditor};