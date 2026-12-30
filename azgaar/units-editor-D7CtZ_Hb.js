import{i as e}from"./controls-MD746ceH.js";import{Ct as t,n,nn as r}from"./options-model-g1quuUeT.js";import{n as i,t as a}from"./layers-BfH8EJ-D.js";import{t as o}from"./dialog-BGHaf-ct.js";import{C as s,l as c}from"./app-qdxBEmce.js";import{i as l}from"./index-GMZ7MzOX.js";import{i as u,n as d}from"./node-utils-C6c-U09T.js";var f=`unitsEditor`,p=`
    <style>
      #unitsBody { margin-left: 1.1em; }
      #unitsBody .unitsHeader { margin: 0.8em 0 0 -1.1em; font-weight: bold; font-style: italic; }
      #unitsBody label { display: inline-block; width: 9em; }
      #unitsBody > div > select,
      #unitsBody > div > input[type="text"] { width: 14.4em; border: 1px solid #e9e9e9; }
      #unitsBody input[type="range"] { width: 9em; }
      #unitsBody i[data-locked] { color: #626573; font-size: 0.8em; cursor: pointer; position: fixed; margin: 0.4em 0 0 -0.9em; }
      #unitsBottom { margin: 6px 0 0 6px; }
    </style>
    <div id="unitsBody">
      <div class="unitsHeader" style="margin-top: 0.4em">
        <span class="icon-map-signs"></span>
        <label>${l(`Distance`)}:</label>
      </div>
      <div data-tip="${l(`Select a distance unit or provide a custom name`)}">
        <label>${l(`Distance unit`)}:</label>
        <select id="distanceUnitInput">
          <option value="mi" selected>${l(`Mile (mi)`)}</option>
          <option value="km">${l(`Kilometer (km)`)}</option>
          <option value="lg">${l(`League (lg)`)}</option>
          <option value="vr">${l(`Versta (vr)`)}</option>
          <option value="nmi">${l(`Nautical mile (nmi)`)}</option>
          <option value="nlg">${l(`Nautical league (nlg)`)}</option>
          <option value="custom_name">${l(`Custom name`)}</option>
        </select>
      </div>
      <div data-tip="${l(`Select how many distance units are in one pixel`)}">
        <i data-locked="0" id="lock_distanceScale" class="icon-lock-open"></i>
        <slider-input id="distanceScaleInput" min=".01" max="20" step=".1" value="3">
          <label>${l(`1 map pixel`)}:</label>
        </slider-input>
      </div>
      <div data-tip="${l(`Area unit name, type “square” to add ² to the distance unit`)}">
        <label>${l(`Area unit`)}:</label>
        <input id="areaUnit" type="text" value="square" />
      </div>
      <div class="unitsHeader">
        <span class="icon-signal"></span>
        <label>${l(`Altitude`)}:</label>
      </div>
      <div data-tip="${l(`Select an altitude unit or provide a custom name`)}">
        <label>${l(`Height unit`)}:</label>
        <select id="heightUnit">
          <option value="ft" selected>${l(`Feet (ft)`)}</option>
          <option value="m">${l(`Meters (m)`)}</option>
          <option value="f">${l(`Fathoms (f)`)}</option>
          <option value="custom_name">${l(`Custom name`)}</option>
        </select>
      </div>
      <div
        data-tip="${l(`Set height exponent, i.e. a value for altitude change sharpness. Altitude affects temperature and hence biomes`)}"
      >
        <slider-input
          id="heightExponentInput"
          min="1.5"
          max="2.2"
          step=".01"
          value="2"
        >
          <label>${l(`Exponent`)}:</label>
        </slider-input>
      </div>
      <div class="unitsHeader" data-tip="${l(`Select Temperature scale`)}">
        <span class="icon-temperature-high"></span>
        <label>${l(`Temperature`)}:</label>
      </div>
      <div>
        <label>${l(`Temperature scale`)}:</label>
        <select id="temperatureScale">
          <option value="°C" selected>${l(`degree Celsius (°C)`)}</option>
          <option value="°F">${l(`degree Fahrenheit (°F)`)}</option>
          <option value="K">${l(`Kelvin (K)`)}</option>
          <option value="°R">${l(`degree Rankine (°R)`)}</option>
          <option value="°De">${l(`degree Delisle (°De)`)}</option>
          <option value="°N">${l(`degree Newton (°N)`)}</option>
          <option value="°Ré">${l(`degree Réaumur (°Ré)`)}</option>
          <option value="°Rø">${l(`degree Rømer (°Rø)`)}</option>
        </select>
      </div>
      <div class="unitsHeader">
        <span class="icon-bank"></span>
        <label>${l(`Money`)}:</label>
      </div>
      <div data-tip="${l(`Select the name of the map's money or provide a custom one. One unit, shown as 🟡, is a gold coin of a troy ounce (31 g). The plural adds an “s”`)}">
        <label>${l(`Money unit`)}:</label>
        <select id="moneyUnit">
          <option value="uncia" selected>${l(`Uncia`)}</option>
          <option value="mark">${l(`Mark`)}</option>
          <option value="crown">${l(`Crown`)}</option>
          <option value="sovereign">${l(`Sovereign`)}</option>
          <option value="talent">${l(`Talent`)}</option>
          <option value="florin">${l(`Florin`)}</option>
          <option value="custom_name">${l(`Custom name`)}</option>
        </select>
      </div>
      <div class="unitsHeader">
        <span class="icon-male"></span>
        <label>${l(`Population`)}:</label>
      </div>
      <div data-tip="${l(`Set how many people are in one population point`)}">
        <slider-input
          id="populationRateInput"
          min="10"
          max="10000"
          step="10"
          value="1000"
        >
          <label>${l(`1 population point`)}:</label>
        </slider-input>
      </div>
      <div data-tip="${l(`Set urban population modifier. Change to increase or decrease burgs population`)}">
        <slider-input id="urbanizationInput" min=".01" max="5" step=".01" value="1">
          <label>${l(`Urbanization rate`)}:</label>
        </slider-input>
      </div>
      <div data-tip="${l(`Set urban density: average population per building in Medieval Fantasy City Generator`)}">
        <slider-input id="urbanDensityInput" min="1" max="200" step="1" value="10">
          <label>${l(`Urban density`)}:</label>
        </slider-input>
      </div>
    </div>
    <div id="unitsBottom">
      <button id="unitsAltitudeLegend" data-tip="${l(`Toggle Legend box`)}" class="icon-list-bullet"></button>
      <button id="unitsRestore" data-tip="${l(`Reset to default`)}" class="icon-ccw"></button>
    </div>
`,m=[`distanceUnit`,`distanceScale`,`areaUnit`,`heightUnit`,`heightExponent`,`temperatureScale`,`moneyUnit`,`populationRate`,`urbanization`,`urbanDensity`];function h(e){let{distance:t,area:n,height:r,temperature:i,money:a,population:o}=options.map.units;if(e===`distanceUnit`)return t.unit;if(e===`distanceScale`)return t.scale;if(e===`areaUnit`)return n.unit;if(e===`heightUnit`)return r.unit;if(e===`heightExponent`)return r.exponent;if(e===`temperatureScale`)return i.unit;if(e===`moneyUnit`)return a.unit;if(e===`populationRate`)return o.scale;if(e===`urbanization`)return o.urbanization.rate;if(e===`urbanDensity`)return o.urbanization.density}var g=[`areaUnit`,`heightUnit`,`temperatureScale`,`moneyUnit`],_=e=>u(g.includes(e)?e:`${e}Input`);function v(){d(u(`distanceUnitInput`),options.map.units.distance.unit),d(u(`heightUnit`),options.map.units.height.unit),d(u(`moneyUnit`),options.map.units.money.unit);for(let e of m)_(e).value=String(h(e))}function y(e){let o=e.target,c=o.value,{units:l}=options.map;switch(o.id){case`distanceUnitInput`:if(c===`custom_name`){b(o,`distance`);return}l.distance.unit=c,r.set(`distanceUnit`,c),x();break;case`distanceScaleInput`:l.distance.scale=+c,r.set(`distanceScale`,+c),x();break;case`areaUnit`:l.area.unit=c,r.set(`areaUnit`,c);break;case`heightUnit`:if(c===`custom_name`){b(o,`height`);return}l.height.unit=c,r.set(`heightUnit`,c),a.draw(`heightmap`);break;case`heightExponentInput`:l.height.exponent=+c,r.set(`heightExponent`,+c),t.generate(),a.draw(`temperature`,`heightmap`);break;case`temperatureScale`:l.temperature.unit=c,r.set(`temperatureScale`,c),a.draw(`temperature`);break;case`moneyUnit`:if(c===`custom_name`){b(o,`money`);return}l.money.unit=c,r.set(`moneyUnit`,c);break;case`populationRateInput`:l.population.scale=+c,r.set(`populationRate`,+c),a.draw(`military`),s();break;case`urbanizationInput`:l.population.urbanization.rate=+c,r.set(`urbanization`,+c);break;case`urbanDensityInput`:l.population.urbanization.density=+c,r.set(`urbanDensity`,+c);break;default:return}i.refreshAltitude(),n.save()}function b(e,t){v();let s={distance:l(`Provide a custom name for a distance unit`),height:l(`Provide a custom name for a height unit`),money:l(`Provide a custom name for the money, in the singular`)};o.prompt(s[t],{default:``},o=>{let s=String(o).trim();s&&(e.options.add(new Option(s,s,!1,!0)),t===`money`?(options.map.units.money.unit=s,r.set(`moneyUnit`,s)):t===`distance`?(options.map.units.distance.unit=s,r.set(`distanceUnit`,s),x()):(options.map.units.height.unit=s,r.set(`heightUnit`,s),a.draw(`heightmap`),i.refreshAltitude()),n.save())})}function x(){a.draw(`scaleBar`),e()}function S(){options.map.units=n.getDefaultOptions().map.units;for(let e of m)r.clear(e);n.save(),v(),t.generate(),x(),a.draw(`temperature`,`heightmap`),i.refreshAltitude()}var C={open:function(){options.app.mode||(o.closeAll(`#unitsEditor, .stable`),o.destroy(f),u(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${f}" class="dialog stable">${p}</div>`),v(),u(f).addEventListener(`change`,y),u(`unitsAltitudeLegend`).addEventListener(`click`,i.toggleAltitude),u(`unitsRestore`).addEventListener(`click`,S),c(u(f),h),o.open(`unitsEditor`,{title:l(`Units Editor`),position:{my:`right top`,at:`right-10 top+10`,of:`svg`}}))}};export{C as UnitsEditor};