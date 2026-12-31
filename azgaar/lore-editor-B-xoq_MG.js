import{t as e}from"./controllers-DcUC90yF.js";import{A as t,An as n,n as r,nn as i,rt as a}from"./options-model-g1quuUeT.js";import{t as o}from"./lore-DKl2672s.js";import{t as s}from"./layers-BfH8EJ-D.js";import{t as c}from"./dialog-BGHaf-ct.js";import{C as l,l as u}from"./app-qdxBEmce.js";import{T as d,i as f}from"./index-GMZ7MzOX.js";import{a as p,i as m}from"./node-utils-C6c-U09T.js";var h=`loreEditor`,g=`
  <style>
    #${h} .le { display: grid; grid-template-columns: 1em 5.6em minmax(0, 1fr) 1.2em; gap: .3em; align-items: center; width: 23em; }
    #${h} .le > label[for="loreDescription"] { align-self: start; padding-top: .35em; }
    #${h} .le-era { display: flex; align-items: center; gap: .4em; min-width: 0; }
    #${h} .le-era > input:first-child { flex: 1; min-width: 0; }
    #${h} .le-era > input:last-child { flex: 0 0 3.4em; }
    #${h} .le-era > select { flex: 1; min-width: 0; font: inherit; }
    #${h} input, #${h} textarea { width: 100%; box-sizing: border-box; font: inherit; }
    #${h} textarea { resize: vertical; }
    #${h} .le > i { cursor: pointer; justify-self: center; }
    #${h} .le > i[data-locked] { font-size: .8em; color: #626573; }
  </style>

  <div class="le">
    <i data-locked="0" id="lock_mapName" class="icon-lock-open"></i>
    <label for="loreMapName">${f(`Map name`)}:</label>
    <input
      id="loreMapName"
      data-tip="${f(`Name of the map. Used to name the files it is downloaded as`)}"
      autocorrect="off"
      spellcheck="false"
      type="text"
    />
    <i data-tip="${f(`Generate a new map name`)}" id="loreMapNameRegenerate" class="icon-arrows-cw"></i>

    <i data-locked="0" id="lock_year" class="icon-lock-open"></i>
    <label for="loreYear">${f(`Year`)}:</label>
    <input
      id="loreYear"
      data-tip="${f(`Current year of the map`)}"
      type="number"
      step="1"
    />
    <span></span>

    <span></span>
    <label for="loreMonth">${f(`Day`)}:</label>
    <span class="le-era" data-tip="${f(`Current month and day of the map`)}">
      <select id="loreMonth"></select>
      <input id="loreDay" type="number" min="1" max="31" step="1" />
    </span>
    <span></span>

    <i data-locked="0" id="lock_era" data-ids="era,eraShort" class="icon-lock-open"></i>
    <label for="loreEra">${f(`Era`)}:</label>
    <span class="le-era" data-tip="${f(`Name of the era the current year belongs to, and its abbreviation`)}">
      <input id="loreEra" autocorrect="off" spellcheck="false" type="text" placeholder="${f(`Winter Era`)}" />
      <input id="loreEraShort" autocorrect="off" spellcheck="false" type="text" placeholder="${f(`WE`)}" />
    </span>
    <i data-tip="${f(`Generate a new era`)}" id="loreEraRegenerate" class="icon-arrows-cw"></i>

    <span></span>
    <label for="loreDescription">${f(`Description`)}:</label>
    <textarea
      id="loreDescription"
      rows="5"
      data-tip="${f(`Your own description of this world. Free text, carried in the map file`)}"
      placeholder="${f(`Describe the map, its age, its peoples – whatever the map should carry with it.`)}"
    ></textarea>
    <span></span>
  </div>
`;function _(e){let{name:t,calendar:n}=options.map.lore;if(e===`mapName`)return t;if(e===`year`)return n.year;if(e===`era`)return n.era;if(e===`eraShort`)return n.eraShort}function v(){let{name:e,description:t,calendar:r}=options.map.lore;m(`loreMapName`).value=e,m(`loreYear`).value=String(r.year);let i=m(`loreMonth`);i.options.length||i.append(...Array.from({length:12},(e,t)=>new Option(n.monthName(t+1),String(t+1)))),i.value=String(r.month),m(`loreDay`).value=String(r.day),m(`loreEra`).value=r.era,m(`loreEraShort`).value=r.eraShort,m(`loreDescription`).value=t}function y(e){let t=e.target,a=t.value,{lore:c}=options.map;switch(t.id){case`loreMapName`:if(!a.trim())return;o.rename(a),i.set(`mapName`,c.name),s.draw(`frame`);break;case`loreYear`:if(!a||Number.isNaN(+a))return;o.setYear(+a),i.set(`year`,c.calendar.year);break;case`loreMonth`:case`loreDay`:{let e=+m(`loreMonth`).value,t=d(Math.round(+m(`loreDay`).value)||1,1,n.monthDays(e));o.setDay(e,t),v(),b();break}case`loreEra`:if(!a.trim())return;o.setEra(a),i.set(`era`,c.calendar.era),i.set(`eraShort`,c.calendar.eraShort),m(`loreEraShort`).value=c.calendar.eraShort;break;case`loreEraShort`:if(!a.trim())return;o.setEra(c.calendar.era,a),i.set(`eraShort`,c.calendar.eraShort);break;case`loreDescription`:o.setDescription(a);break;default:return}r.save(),[`loreYear`,`loreEra`,`loreEraShort`].includes(t.id)&&l()}function b(){options.app.climate.mode===`date`&&s.draw(`temperature`,`precipitation`,`winds`,`currents`),l(),c.isOpen(`climateEditor`)&&e.ClimateEditor.refresh()}function x(){i.clear(`mapName`),o.rename(t.mapName()),r.save(),s.draw(`frame`),v()}function S(){i.clear(`era`),i.clear(`eraShort`),o.setEra(a.getEra()),r.save(),v(),l()}var C={open:function(){c.closeAll(`#loreEditor, .stable`),c.destroy(h),m(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${h}" class="dialog stable">${g}</div>`),v(),m(h).addEventListener(`change`,y),m(`loreMapNameRegenerate`).addEventListener(`click`,x),m(`loreEraRegenerate`).addEventListener(`click`,S),u(m(h),_),c.open(h,{title:f(`Setup Lore`),width:`auto`,minWidth:340,position:{my:`right top`,at:`right-10 top+10`,of:`svg`}})},refresh:function(){p(h)&&v()}};export{C as LoreEditor};