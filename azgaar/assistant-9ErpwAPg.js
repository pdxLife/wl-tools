const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./style-presets-BmP_EC8u.js","./rolldown-runtime-9C0vUP4u.js","./options-model-g1quuUeT.js","./index-GMZ7MzOX.js","./logger-mqc6L8RD.js","./index-DMZ1Qv10.css","./color-utils-CgffuQww.js","./node-utils-C6c-U09T.js","./common-utils-9bBtbVSY.js","./name-concepts-ROsB-IeO.js","./name-patterns-ChN2l84i.js","./notices-D9Mlby4i.js","./charges-BKq699Us.js","./line-weights-DEJyfRAO.js","./divisions-Dao6dDId.js","./ordinaries-BckIQEQk.js","./shields-CNBgrXE5.js","./tinctures-CEJsRLZ2.js","./local-db-By_UYKT0.js","./styles-0VWegqzC.js","./layers-BfH8EJ-D.js","./projection-C89DNr6J.js","./military-generator-DMKKKrqo.js","./prosperity-BKfe9dMh.js","./draw-heightmap-D6JxLIIg.js","./monotone-4D6p_VSX.js","./viewport-CaSi_67N.js","./state-BSYQvKgg.js","./lore-DKl2672s.js","./production-generator-6SHDQgU8.js","./style-writer-3OFItYNH.js","./services-BzIJTRAR.js","./status-line-2RqaakxJ.js","./tip-markup-D8Ur4SvI.js","./registry-CwrTqJ86.js","./graph-override-kEtpyD-V.js","./map-history-CUo0IvVS.js","./notes-CzqxQOjD.js","./fonts-u-aiu2Vo.js","./toasts-BWfgyVDa.js","./file-name-B95gRTjS.js","./platform-Db4jp0cE.js","./environment-BDBII_BV.js","./dialog-BGHaf-ct.js","./style-reference-C0mREKFz.js","./schema-form-Bhw9Fp2i.js","./app-qdxBEmce.js","./controllers-DcUC90yF.js","./drag-D0_6nXWx.js","./canvas-TNp5hEwk.js","./feature-masks-DUs7GkCM.js","./camera-8e9lhl30.js","./added-labels-BImgw74O.js","./measurers-generator-Cy9HsZ5B.js","./heightmap-generator-BABUQZ_L.js","./ice-generator-ClPPqG_U.js","./stability-BCilGR6i.js","./journeys-generator-BPywiMQR.js","./map-pointer-Cf6zH0Xs.js","./development-overlay-CtVQ0-H8.js","./development-view-BqTjg-2n.js","./hover-tooltip-BRtLMJe3.js","./highlight-BtqIHuy5.js","./map-restoration-DPkRPsfJ.js","./textures-BMZ1gywe.js","./emblem-image-QLq0zLvY.js","./export-D9gu7VFD.js"])))=>i.map(i=>d[i]);
import{t as e}from"./controllers-DcUC90yF.js";import{O as t,f as n,i as r,k as i,p as a,t as o,u as s}from"./index-GMZ7MzOX.js";import{B as c,C as l,D as u,E as d,I as f,M as p,N as ee,R as m,V as h,W as g,j as _}from"./app-qdxBEmce.js";import{t as te}from"./local-db-By_UYKT0.js";import{n as v}from"./logger-mqc6L8RD.js";import{a as y,c as ne,d as re,f as ie,i as b,l as x,m as S,n as ae,o as oe,p as se,r as ce,s as le,t as ue,u as de}from"./connection-Dhapq7WW.js";import{t as fe}from"./added-labels-BImgw74O.js";import{A as pe,Ar as me,C as he,Ct as ge,H as _e,Ht as et,I as tt,Jt as nt,Lt as rt,Mt as it,Nt as at,Pt as ot,Rt as st,Sa as ct,Yn as lt,Yt as ut,b as dt,dn as C,et as ft,fn as pt,g as mt,i as ht,j as gt,jn as _t,jt as en,kt as tn,mn as nn,n as rn,nt as an,ot as on,pn as sn,sn as cn,st as ln,un,ut as dn,v as fn,w as pn,xa as mn,z as hn}from"./options-model-g1quuUeT.js";import{t as gn}from"./military-generator-DMKKKrqo.js";import{t as _n}from"./journeys-generator-BPywiMQR.js";import{t as er}from"./lore-DKl2672s.js";import{t as tr}from"./notes-CzqxQOjD.js";import{t as nr}from"./styles-0VWegqzC.js";import{t as rr}from"./dialog-BGHaf-ct.js";import{t as ir}from"./markdown-B7MtL4Fl.js";import{a as w,i as T}from"./node-utils-C6c-U09T.js";import{t as ar}from"./map-history-CUo0IvVS.js";import{Q as or,pt as sr,t as cr}from"./layers-BfH8EJ-D.js";import{t as lr}from"./region-Cfy2YAzV.js";import{n as ur}from"./viewport-CaSi_67N.js";import{t as dr}from"./effects-CsMjbcGT.js";import{t as fr}from"./ice-generator-ClPPqG_U.js";import{o as pr}from"./draw-heightmap-D6JxLIIg.js";import{t as mr}from"./style-writer-3OFItYNH.js";import{t as hr}from"./camera-8e9lhl30.js";import{t as E}from"./world-Drz-c6-l.js";import{a as gr,i as _r,n as ei,r as ti,t as ni}from"./reveal-BjmXaosJ.js";import{t as ri}from"./toasts-BWfgyVDa.js";import{p as ii}from"./color-utils-CgffuQww.js";var ai=ii(`4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab`),D=class extends Error{code;retryAfter;constructor(e,t,n){super(t),this.name=`AzgaarServerError`,this.code=e,this.retryAfter=n}},oi=()=>``,si=()=>oi().replace(/\/+$/,``)||`https://ask.azgaarsfmg.com`,ci=()=>!window.electron&&(location.origin===`https://azgaar.github.io`||!!oi());async function li(e,t){let n=p(),i={...t.headers,...n?{Authorization:`Bearer ${n}`}:{}},a;try{a=await fetch(`${si()}${e}`,{...t,headers:i})}catch(e){throw t.signal?.aborted?e:new D(`unreachable`,`The assistant is unreachable. Check your connection and try again.`)}if(a.ok){if(a.status===204)return;try{return await a.json()}catch{throw new D(`provider_error`,`The assistant returned an unreadable response.`)}}if(a.status===401)throw _(),new D(`unauthorized`,`Your sign-in has expired. Sign in with Discord again for more questions.`);let o=`provider_error`,s=r(`The assistant returned an error ({{status}}).`,{status:a.status}),c;try{let e=await a.json();e?.error&&(o=e.error.code??o,s=e.error.message??s,c=e.error.retryAfter)}catch{}throw new D(o,s,c)}var ui=async(e,t,n)=>{let r=await li(`/v1/ask`,{method:`POST`,signal:n,headers:{"Content-Type":`application/json`},body:JSON.stringify(t?{question:e,conversationId:t}:{question:e})});if(!r)throw new D(`provider_error`,`The assistant returned an unreadable response.`);return r},di=(e,t)=>li(`/v1/feedback`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({requestId:e,rating:t})}),fi=()=>li(`/v1/limits`,{method:`GET`}),pi=()=>ee(`${si()}/v1/auth/discord`);async function mi(){try{await li(`/v1/auth/logout`,{method:`POST`})}catch{}_()}async function hi(e,t,n,r){n({kind:`question`,text:t});let i=e.serverChatId;try{let a=await ui(t,i,r);if(r.aborted)return;e.serverChatId=a.conversationId,i&&i!==a.conversationId&&n({kind:`divider`}),n({kind:`answer`,text:a.answer,ratingId:a.requestId})}catch(t){if(r.aborted)return;throw t instanceof D&&t.code===`invalid_request`&&(e.serverChatId=void 0),t}}var gi=`fmg-assistant-chats`,_i=`fmg-assistant-current-chat`,ea=60,O=[],ta=``,na=!1,ra,ia=!1,aa=!1;function oa(){return ra??=te.get(gi).then(e=>{O=Array.isArray(e)?e.filter(e=>e?.id&&Array.isArray(e.items)):[],ta=localStorage.getItem(_i)||O[0]?.id||``,na=!0},e=>{throw ra=void 0,e})}var sa=()=>[...O].sort((e,t)=>t.updated-e.updated),ca=()=>O.find(e=>e.id===ta);function la(e){let t=O.find(t=>t.id===e);return t?(ta=e,localStorage.setItem(_i,e),fa(t),t):ca()}function ua(e,t,n){let i={id:globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(36).slice(2)}`,title:r(`New chat`),updated:Date.now(),tier:e,mapId:t,mapName:n,items:[],messages:[],usage:{input:0,output:0,cached:0}};return O.push(i),la(i.id),i}function da(e,t){if(t.kind===`question`&&!e.items.some(e=>e.kind===`question`)){let n=t.text||`Image`;e.title=n.length>ea?`${n.slice(0,ea).trimEnd()}…`:n}e.items.push(t),fa(e)}function fa(e){e.updated=Date.now(),ma()}var pa=e=>e.tier===`key`&&JSON.stringify(e.messages,(e,t)=>e===`data`&&typeof t==`string`?``:t).length>1e5;function ma(){na&&te.isSupported()&&(aa=!0,ia||(ia=!0,(async()=>{try{for(;aa;)aa=!1,await te.set(gi,O)}catch(e){v.error(`Assistant chats could not be saved`,e)}finally{ia=!1}})()))}var ha=`StylePresets.apply`,ga=new class{loaded=new Map;ensureGroupStyles;async preload(e){let t=new Set,n=e=>{if(Array.isArray(e))e.forEach(n);else if(e&&typeof e==`object`){let{op:r,args:i}=e;r===ha&&Array.isArray(i)&&typeof i[0]==`string`?t.add(i[0]):Object.values(e).forEach(n)}};if(n(e),!t.size)return;let{StylePresetsService:r}=await o(async()=>{let{StylePresetsService:e}=await import(`./style-presets-BmP_EC8u.js`).then(e=>e.a);return{StylePresetsService:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43]),import.meta.url);this.ensureGroupStyles=r.ensureGroupStyles;for(let e of t){let t=!r.isSystem(e);if(t&&this.loaded.delete(e),this.loaded.has(e)||t&&!r.listCustom().includes(e))continue;let{styles:n,error:i}=await r.load(e),a=!i&&r.parse(n);a&&this.loaded.set(e,a)}}apply(e){let t=this.loaded.get(e);if(!t)throw Error(`No style preset "${e}"; read_docs(["Styles"]) lists them`);let n=styles.relief.options.density;Object.assign(styles,structuredClone(t)),styles.relief.options.density=n,this.ensureGroupStyles?.()}},_a={AddedLabels:fe,Biomes:ln,Burgs:fn,Climate:ge,Cultures:ft,Development:an,Emblems:on,Events:nn,Features:pn,Goods:dn,Journeys:_n,Labels:mn,Lore:er,Markers:m,Markets:lt,Military:gn,Notes:tr,Provinces:hn,Religions:c,Rivers:he,Routes:dt,States:tt,Styles:nr,StylePresets:ga,Toponyms:pe,Zones:h},eo={Burgs:[`rename`,`setPopulation`,`setGroup`,`setType`,`setBuilding`,`setCulture`,`setPort`,`setCapital`,`move`,`add`,`remove`,`setAdjustments`,`setLocked`,`setLink`],States:[`rename`,`recolor`,`setFullName`,`setForm`,`setCulture`,`setType`,`setExpansionism`,`setRelation`,`recalculate`,`merge`,`add`,`remove`,`setTaxes`,`setMarketFee`,`setCorruption`,`setBudget`,`setAdjustments`,`setLocked`,`setCells`,`setPopulation`],Provinces:[`rename`,`recolor`,`setFullName`,`setForm`,`setCapital`,`setState`,`add`,`declareIndependence`,`remove`,`merge`,`setPopulation`,`setLocked`,`setCells`],Cultures:[`rename`,`recolor`,`setType`,`setBase`,`setExpansionism`,`setDevelopment`,`recalculate`,`add`,`remove`,`setEmblemShape`,`setLocked`,`setOrigins`,`setCode`,`moveCenter`,`setCells`,`setPopulation`],Development:[`setCells`,`generate`],Religions:[`rename`,`recolor`,`setDeity`,`setType`,`setForm`,`setExpansion`,`setExpansionism`,`recalculate`,`add`,`remove`,`setLocked`,`setOrigins`,`setCode`,`moveCenter`,`setCells`,`setPopulation`],Biomes:[`rename`,`recolor`,`setHabitability`,`setDevelopment`,`add`,`remove`,`setCells`,`setTypes`,`setRules`,`restoreRules`,`define`,`restore`],Climate:[`setTemperature`,`setPrecipitation`,`setWinds`,`restoreWinds`,`setAnomalies`],Rivers:[`rename`,`setType`,`setGroup`,`add`,`remove`,`setParent`,`setWidth`,`setLocked`,`create`],Routes:[`rename`,`setGroup`,`add`,`remove`,`setLocked`,`create`,`split`,`join`],Features:[`rename`,`setSubtype`,`setGroup`,`setCoastline`],Zones:[`rename`,`recolor`,`setType`,`setHidden`,`setCells`,`add`,`remove`,`setPopulation`],Markers:[`rename`,`setIcon`,`setType`,`setHidden`,`place`,`remove`,`move`,`setPinned`,`setLocked`,`setAppearance`],AddedLabels:[`rename`,`place`,`remove`],Labels:[`setGroup`,`setLayout`,`reset`],Military:[`rename`,`remove`,`add`,`setAlert`,`setUnits`,`setNaval`,`setIcon`,`move`,`rotate`,`setBase`,`split`,`attach`],Emblems:[`set`,`regenerateOne`,`place`],Events:[`add`,`update`,`remove`],Journeys:[`add`,`remove`,`rename`,`setType`,`recolor`,`setHidden`,`setLocked`,`addSegment`,`removeSegment`,`moveSegment`,`setSegment`,`resetSegment`],Goods:[`rename`,`setIcon`,`recolor`,`setPrice`,`setCarriage`,`setDevelopment`,`setUnit`,`setTags`,`setProduction`],Markets:[`rename`,`recolor`],Lore:[`rename`,`setYear`,`setDay`,`setEra`,`setDescription`],Notes:[`write`],Toponyms:[`setMeaning`],Styles:[`setValue`],StylePresets:[`apply`]},to=new Set(Object.entries(eo).flatMap(([e,t])=>t.map(t=>`${e}.${t}`)));function no(e,t){let[n,r]=e.split(`.`),i=_a[n];if(e===`Events.add`&&t[0]&&typeof t[0]==`object`){let{auto:e,act:n,...a}=t[0];return i[r](a,...t.slice(1))}return i[r](...t)}var ro=`declare const FMG: {
  // replaced wholesale on regeneration and load, so read through getters
  pack: PackedGraph;
  grid: GridGraph;
  options: OptionsData;
  styles: StylesData;
  // helpers
  // from arrayUtils: last, unique, groupByValue, TYPED_ARRAY_MAX
  // from colorUtils: toHEX, toColorHex, requireColor, HATCH_FILL, requireFill, C_12, getCardinalColor, getColors, getRandomColor, getMixedColor, getColorDistance
  // from commonUtils: clipPoly, getSegmentId, debounce, throttle, parseError, openURL, wiki, link, isCtrlClick, getLongitude, getLatitude, getCoordinates
  // from fileUtils: downloadFile, sanitizeSvgIcon, scopeSvgIcon, isImageIcon, formatFileSize, createFileInput, uploadFile, getBase64
  // from heightUtils: SEA_LEVEL, isLand, isWater
  // from languageUtils: isVowel, trimVowels, getAdjective, abbreviate, replaceWholeWord, list
  // from nodeUtils: ensureEl, findEl, addStyle, htmlEl, createEl, getPointer, getNextId, applyOption
  // from numberUtils: rn, minmax, lim, normalize, ease, lerp, getPercentile, si, distanceSquared
  // from objectUtils: getPath, deepMerge
  // from pathUtils: getIsolines, getVertexPath, getPolesOfInaccessibility, connectVertices, findPath, parsePathPoints, parseCurves, cutCurve, mapPathPoints, meander, getBounds, projectToNearestEdge, wavyDash, walkLine, curveLength, getBoundingBox
  // from probabilityUtils: rand, P, each, gauss, Pint, ra, rw, biased, getNumberInRange, generateSeed, seededRandom, seeded, aside, pickWeighted
  // from stringUtils: round, capitalize, errorText, escapeHtml, parseTransform, isValidJSON, safeParseJSON, sanitizeId, compileRegex
  // from units: convertTemperature, getHeight, getHeightUnitRatio, heightToMeters, metersToHeight, getPrecipitation, getFriendlyPrecipitation, getFriendlyHeight, getPeople, getCellPopulation, getMoneyUnit, formatPrice, getTemperatureLikeness, getDecima, getDistanceUnit, getDistance, getKmInDistanceUnit, getDistanceUnitRatio, getLengthUnits, getLengthUnit, formatLength, getSpeedUnit, convertSpeed, formatSpeed, parseSpeed, getAreaUnit, getArea
  speak(text: string): void;
  getFileName(dataType?: string): string;
  VERSION: string;
  DEAL_KINDS: typeof DEAL_KINDS;
  mapHistory: MapHistoryEntry[];
  log: Logger;
  fonts: FontDefinition[];
  heightmapTemplates: Record<string, HeightmapTemplate>;
  precreatedHeightmaps: Record<string, PrecreatedHeightmap>;
  Accounts: AccountsModule;
  AddedLabels: AddedLabelsModule;
  Biomes: BiomesGenerator;
  Burgs: BurgModule;
  Climate: ClimateModule;
  Coastline: CoastlineGenerator;
  Coordinates: CoordinatesModule;
  Cultures: CulturesGenerator;
  CustomIcons: CustomIconList;
  Deals: DealsModule;
  Development: DevelopmentGenerator;
  EconomyDebug: EconomyDebugModule;
  Emblems: EmblemsGenerator;
  ErasePipeline: Pipeline;
  Features: FeatureModule;
  GenerationPipeline: Pipeline;
  Goods: GoodsModule;
  Corruption: CorruptionModule;
  GraphOverride: GraphOverrideModule;
  Grid: GridModule;
  HeightmapGenerator: HeightmapModule;
  Ice: IceModule;
  IconSets: IconSetRegistry;
  Icons: IconLibrary;
  Journeys: JourneysModule;
  Labels: LabelsModule;
  Lakes: LakesModule;
  Legends: LegendsModule;
  Dates: DatesModule;
  Events: EventsModel;
  Lore: LoreModel;
  MapEntities: EntityLookup;
  MapIntegrity: MapIntegrityModule;
  MapRestoration: MapRestorationModule;
  Markers: MarkersModule;
  Markets: MarketsModule;
  Measurers: typeof Measurers;
  Military: MilitaryModule;
  NameBases: NameBasesCatalog;
  Names: NamesGenerator;
  Notes: NotesStore;
  Ocean: OceanModule;
  Options: OptionsModel;
  Output: OutputModule;
  Pack: PackModule;
  Pins: PinStore;
  Population: PopulationModule;
  Production: ProductionModule;
  Prosperity: ProsperityModule;
  Provinces: ProvinceModule;
  Relief: ReliefModel;
  Religions: ReligionsModule;
  Resample: Resampler;
  Rivers: RiverModule;
  Routes: RoutesModule;
  Stability: StabilityModule;
  StateOrders: StateOrdersModule;
  States: StatesModule;
  Styles: StylesStore;
  Tags: TagsModule;
  Taxes: TaxesModule;
  Trade: TradeModule;
  TradeRoutes: TradeRoutesModule;
  TradeTraffic: TradeTrafficModule;
  Transports: TransportsModule;
  Zones: ZonesModule;
  Layers: LayersRegistry;
  StyleWriter: StyleWriterRenderer;
  ViewportLayers: ViewportRenderer;
  TradeAnimation: TradeAnimationModule;
  EmblemRenderer: EmblemRendererModule;
  getLabelsData(): LabelData[];
  fitLegendBox(): void;
  Controllers: typeof Controllers;
  Services: typeof Services;
  toast(message: string, type: MessageType = "info"): void;
  StatusLine: StatusBar;
  Dialog: DialogManager;
  regenerateMap: typeof regenerateMap;
  regeneratePrompt(config?: GenerationConfig): void;
  generateMapWithSeed(): void;
  restoreSeed(index: number): void;
  showSeedHistoryDialog(): void;
  applyLayersPreset(): void;
  applyURLLayers(params: URLSearchParams): void;
  toggleOptions(event?: Event): void;
  hideOptions(event?: Event): void;
  changeCellsDensity(density: number): void;
  initiateAutosave(): void;
  toggleSaveReminder(): void;
  copyMapURL(): void;
  cleanupData(): Promise<void>;
  // debugging aids for the devtools prompt, drawn into the #controls layer
  drawCellsValue(data: unknown[], points = pack.cells.p);
  drawPolygons(data: number[]);
  drawRouteConnections();
  drawPoint([x, y]: [number, number], { color = "red", radius = 0.5 }): void;
  drawPath(points: [number, number][], { color = "red", width = 0.5 }): void;
  getVertexPath(cells: number[]);
};`,io=`Burgs.rename(burgId: number, name: string) // Rename a burg; its label text follows the name
Burgs.setPopulation(burgId: number, people: number) // Set a burg's population in people
Burgs.setGroup(burgId: number, group: string) // Move a burg to an existing burg group
Burgs.setType(burgId: number, type: string) // Set a burg's culture type, which is about geography, not rank
Burgs.setBuilding(burgId: number, building: string, present: boolean) // Turn one of a burg's buildings on or off: citadel, plaza, shanty, temple or walls
Burgs.setCulture(burgId: number, cultureId: number) // Set the culture of a burg's people
Burgs.setPort(burgId: number, port: boolean) // Make a burg a port on the water body it faces or drains to, or stop it being one
Burgs.setCapital(burgId: number) // Make a burg the capital of the state it is in; the old capital becomes an ordinary burg. Kept in the history
Burgs.move(burgId: number, x: number, y: number) // Move a burg to a free land cell at a map point; a capital stays inside its state or province. A port trades by the water at its new place, if any
Burgs.add(x: number, y: number) // Found a burg on a free land cell at a map point; returns its id
Burgs.remove(burgId: number) // Remove a burg that is neither a capital nor a market center
Burgs.setAdjustments(burgId: number, adjustments: { name: string; value: number }[]) // Set adjustments: named amounts a day besides trade in the map's currency, e.g. [{ name: "Rents", value: 12 }], negative for debts or upkeep. They replace its lines and take effect when production is regenerated
Burgs.setLocked(burgId: number, locked: boolean) // Lock a burg so regeneration keeps it, or unlock it
Burgs.setLink(burgId: number, url: string) // Set the URL of a burg's map preview: a generator link or an image. Empty restores the default preview
States.rename(stateId: number, name: string) // Rename a state; a custom full name or label keeps its pattern when the old name stands in it as a whole word
States.recolor(stateId: number, color: string) // Set a state's color
States.setFullName(stateId: number, fullName: string) // Set a state's full name, such as "Grand Duchy of Orwin"
States.setForm(stateId: number, formName: string, form?: string) // Set a state's form name, such as Kingdom or Free City; empty clears it. Its government (Monarchy, Republic, Union, Theocracy or Anarchy) follows a listed name, or \`form\` for a custom one. The full name is rebuilt
States.setCulture(stateId: number, cultureId: number) // Set a state's dominant culture
States.setType(stateId: number, type: string) // Set a state's type, which steers its expansion: Generic, Hunting, Highland, River, Lake, Naval or Nomadic
States.setExpansionism(stateId: number, expansionism: number) // Set how strongly a state expands when states are recalculated, from 0 to 99
States.setRelation(stateId: number, otherId: number, relation: string) // Set a state's relation towards another; the other takes the inverse. A war, alliance or vassalage follows it
States.recalculate() // Redraw state borders from their capitals, types and expansionism; provinces are regenerated
States.merge(rulingStateId: number, stateIds: number[], asProvinces = false) // Merge states into a ruling one, which takes their lands, burgs, provinces and regiments. With \`asProvinces\`, each merged state becomes one province of the ruling state instead of keeping its own provinces
States.add(x: number, y: number) // Found a state at a map point with the burg there, or a new one, as its capital. It owns only that cell. Returns its id
States.remove(stateId: number) // Remove a state with its provinces; its lands and burgs become neutral
States.setTaxes(stateId: number, salesTax: number, pollTax: number) // Set a state's sales tax (0 to 1, on deals it sells) and poll tax (per person); they take effect when production is regenerated
States.setMarketFee(stateId: number, fee: number) // Set the license fee a day per market centered in the state, in the map's currency; takes effect when production is regenerated
States.setCorruption(stateId: number, percent: number) // Set the percent of each expense officials pocket, 0–100; takes effect when production is regenerated
States.setBudget(stateId: number, expenses: Partial<Record<Expense, number>>) // Set expenses in whole percents of taxes, 0–100 each; over 100 in total runs the treasury into debt. Takes effect when production is regenerated
States.setAdjustments(stateId: number, adjustments: { name: string; value: number }[]) // Set adjustments: named amounts a day besides taxes in the map's currency, e.g. [{ name: "Tribute", value: 40 }], negative for debts or tribute paid. They replace its lines and take effect when production is regenerated
States.setLocked(stateId: number, locked: boolean) // Lock a state so regeneration keeps it, or unlock it
States.setCells(stateId: number, cellIds: number[]) // Give land cells to a state, or to neutral lands with id 0, with their burgs. Provinces follow: a province wholly taken changes owner, a split one is divided
States.setPopulation(stateId: number, rural: number, urban: number) // Set a state's rural and urban population, in people: its cells and burgs scale to the totals
Provinces.rename(provinceId: number, name: string) // Rename a province; a custom full name or label keeps its pattern when the old name stands in it as a whole word
Provinces.recolor(provinceId: number, color: string) // Set a province's color
Provinces.setFullName(provinceId: number, fullName: string) // Set a province's full name, such as "County of Vel"
Provinces.setForm(provinceId: number, formName: string) // Set a province's form, such as County or Duchy; empty clears it. The full name is rebuilt from it
Provinces.setCapital(provinceId: number, burgId: number) // Make a burg inside a province its capital
Provinces.setState(provinceId: number, stateId: number) // Give a province, with its lands and burgs, to another state
Provinces.add(x: number, y: number) // Found a province at a map point inside a state, with the cell and its neighbors in that state. Returns its id
Provinces.declareIndependence(provinceId: number) // Turn a province with a burg into a new state that takes its lands and burgs. Returns the state id
Provinces.remove(provinceId: number) // Remove a province; its lands stay with the state
Provinces.merge(primaryId: number, provinceIds: number[]) // Merge provinces of one state into a primary one, which takes their lands and burgs
Provinces.setPopulation(provinceId: number, rural: number, urban: number) // Set a province's rural and urban population, in people: its cells and burgs scale to the totals
Provinces.setLocked(provinceId: number, locked: boolean) // Lock a province so regeneration keeps it, or unlock it
Provinces.setCells(provinceId: number, cellIds: number[]) // Give land cells of the province's state to a province; another province's center cannot move
Cultures.rename(cultureId: number, name: string) // Rename a culture; its code is recomputed
Cultures.recolor(cultureId: number, color: string) // Set a culture's color
Cultures.setType(cultureId: number, type: string) // Set a culture's type: Generic, Hunting, Highland, River, Lake, Naval or Nomadic
Cultures.setBase(cultureId: number, baseId: string) // Set the name base a culture takes its names from, by the base's id
Cultures.setExpansionism(cultureId: number, expansionism: number) // Set how strongly a culture expands when cultures are recalculated, from 0 to 99
Cultures.setDevelopment(cultureId: number, development: number) // Set a culture's development at its center, a whole number from 1 to 100; takes effect when development is regenerated
Cultures.recalculate() // Redraw culture borders from their centers, types and expansionism; burgs take their cell's culture
Cultures.add(x: number, y: number) // Found a culture centered at a map point; it takes land when cultures are recalculated. Returns its id
Cultures.remove(cultureId: number) // Remove a culture; its lands, burgs, states and religions fall to the wildlands
Cultures.setEmblemShape(cultureId: number, shape: string) // Set a culture's emblem shape; emblems of its states, provinces and burgs take it, except icon emblems
Cultures.setLocked(cultureId: number, locked: boolean) // Lock a culture so regeneration keeps it, or unlock it
Cultures.setOrigins(cultureId: number, originIds: number[]) // Set a culture's origins, as the Hierarchy tree does: the first is primary (0 = top level), the rest secondary
Cultures.setCode(cultureId: number, code: string) // Set a culture's short code, 1 to 3 characters
Cultures.moveCenter(cultureId: number, x: number, y: number) // Move a culture's center to a land cell at a map point; it takes effect when cultures are recalculated
Cultures.setCells(cultureId: number, cellIds: number[]) // Give land cells to a culture, or to the wildlands with id 0; burgs there take it too
Cultures.setPopulation(cultureId: number, rural: number, urban: number) // Set a culture's rural and urban population, in people: its cells and burgs scale to the totals
Development.setCells(level: number, cells: readonly number[]) // Set the development of peopled land cells, a whole number from 0 to 100: 0 is none. Empty land and water are skipped
Development.generate() // Make development again from the cultures and land; custom levels are lost
Religions.rename(religionId: number, name: string) // Rename a religion; its code is recomputed
Religions.recolor(religionId: number, color: string) // Set a religion's color
Religions.setDeity(religionId: number, deity: string) // Set the deity a religion worships; empty clears it
Religions.setType(religionId: number, type: string) // Set a religion's type: Folk, Organized, Cult or Heresy
Religions.setForm(religionId: number, form: string) // Set a religion's form, a free label such as Polytheism or Dualism
Religions.setExpansion(religionId: number, expansion: string) // Set how far a religion may expand: global, state or culture
Religions.setExpansionism(religionId: number, expansionism: number) // Set how strongly a religion expands when religions are recalculated, from 0 to 99
Religions.recalculate() // Redraw religion borders from their centers, expansion and expansionism
Religions.add(x: number, y: number) // Found a religion centered at a map point, its type and name drawn from the local culture and faith. Returns its id
Religions.remove(religionId: number) // Remove a religion; its believers lose their faith
Religions.setLocked(religionId: number, locked: boolean) // Lock a religion so regeneration keeps it, or unlock it
Religions.setOrigins(religionId: number, originIds: number[]) // Set a religion's origins, as the Hierarchy tree does: the first is primary (0 = top level), the rest secondary
Religions.setCode(religionId: number, code: string) // Set a religion's short code, 1 to 3 characters
Religions.moveCenter(religionId: number, x: number, y: number) // Move a religion's center to a land cell at a map point; it takes effect when religions are recalculated
Religions.setCells(religionId: number, cellIds: number[]) // Give land cells to a religion, or to no religion with id 0
Religions.setPopulation(religionId: number, rural: number, urban: number) // Set a religion's rural and urban population, in people: its cells and burgs scale to the totals
Biomes.rename(biomeId: number, name: string) // Rename a biome
Biomes.recolor(biomeId: number, color: string) // Set a biome's color
Biomes.setHabitability(biomeId: number, percent: number) // Set a biome's habitability, in percent
Biomes.setDevelopment(biomeId: number, development: number) // Set what a biome adds to its people's development, a whole number of points from -50 to 50, negative for harsh lands; takes effect when development is regenerated
Biomes.add(name: string, color: string, habitability: number) // Add a custom biome; returns its id. It is painted, or generated once it is given rules. There can be at most 255 biomes
Biomes.remove(biomeId: number) // Remove a biome that no cell uses
Biomes.setCells(biomeId: number, cellIds: number[]) // Paint cells with a biome: land with a land biome, water with a water one; a cell's rural population does not follow until population is regenerated
Biomes.setTypes(biomeId: number, types: BiomeType[]) // Set a biome's types, any of: water, desert, forest, wetland, ice, nomadic; none is plain land. A water biome is given to cells under the sea level, the others to land; cells follow when biomes are regenerated
Biomes.setRules(biomeId: number, rules: BiomeRule[] | null) // Set the cells a biome is given when biomes are generated: a list of rules, or null for a biome that is only painted. A rule holds when all it names holds: \`koppen\`, Köppen codes such as "Csa"; \`height\`, 20 (the sea level) to 100, below 20 for a water biome; \`temp\`, °C of the year; \`prec\`, mm a year; each of the three a \`[min, max]\` with null for an open bound; \`water\`, any of "ocean", "lake", "river", for a cell that touches one of them. A cell takes the biome of the rule that names the most, the later one of equals: land a land biome, water a water one. Cells follow when biomes are regenerated
Biomes.restoreRules() // Put the default rules of the generated biomes back; custom biomes lose theirs. Cells follow when biomes are regenerated
Biomes.define() // Give every cell the biome whose rules it meets; painted cells are overwritten
Biomes.restore() // Restore the default biomes: their names, colors, habitability, types and rules, and the cells they cover. Custom biomes are removed, and the relief rules of them alone
Climate.setTemperature(equator: number, northPole: number, southPole: number) // Set the mean annual sea-level temperatures, in °C, at the equator and the poles
Climate.setPrecipitation(percent: number) // Set the precipitation of the whole map, in percent: 100 is about Earth's, new maps mostly have 150-200
Climate.setWinds(winds: PrevailingWind[]) // Replace the prevailing winds, at least one: each blows around its latitude, -90 to 90, towards its direction in degrees, 0 north and 90 east
Climate.restoreWinds() // Put Earth's six prevailing winds back
Climate.setAnomalies(anomalies: Anomaly[]) // Replace the local anomalies, so pass the ones to keep too: each adds its °C and mm of rain a year at a map point, fading to nothing at its reach in map units
Rivers.rename(riverId: number, name: string) // Rename a river; a custom label keeps its pattern when the old name stands in it as a whole word
Rivers.setType(riverId: number, type: string) // Set a river's type, a free label such as River, Creek or Fork
Rivers.setGroup(riverId: number, group: string) // Move a river to another river group, which sets how it is drawn
Rivers.add(x: number, y: number) // Start a river at a land point; it flows downhill to the sea, a lake or another river. Returns the river holding it
Rivers.remove(riverId: number) // Remove a river with all its tributaries; lakes forget them
Rivers.setParent(riverId: number, parentId: number) // Make a river a tributary of another, or a mainstem when the parent is itself; the basin follows
Rivers.setWidth(riverId: number, sourceWidth: number, widthFactor: number) // Set a river's width at its source and how fast it widens downstream; its mouth width follows
Rivers.setLocked(riverId: number, locked: boolean) // Lock a river so regeneration keeps its course and data, or unlock it
Rivers.create(cellIds: number[]) // Draw a river through cells from source to mouth, each a neighbor of the one before (\`pack.cells.c\`); it joins the river at its last cell, if any. Returns its id
Routes.rename(routeId: number, name: string) // Rename a route
Routes.setGroup(routeId: number, group: string) // Move a route to another route group, such as roads, trails or searoutes
Routes.add(fromBurgId: number, toBurgId: number, group: string) // Build a route between two burgs along the cheapest path: roads and trails by land, searoutes by water. Returns its id
Routes.remove(...routeIds: number[]) // Remove routes and their cell connections
Routes.setLocked(routeId: number, locked: boolean) // Lock a route so regeneration keeps it, or unlock it
Routes.create(points: number[][], group: string) // Draw a route in a group through map points [x, y], each in the cell under it. Returns its id
Routes.split(routeId: number, pointIndex: number) // Split a route at one of its inner points: the route ends there and a new one of the same group goes on. Returns the new id
Routes.join(routeId: number, otherId: number) // Join a route of the same group that starts or ends where this one starts or ends; the other route is removed
Features.rename(featureId: number, name: string) // Rename a geographical feature: an island, lake or ocean
Features.setSubtype(featureId: number, subtype: string) // Set a feature's subtype within its type: a lake's freshwater, salt, dry…, an island's continent, island or isle, an ocean's ocean, sea or gulf. Generators read it on their next run
Features.setGroup(featureId: number, group: string) // Move a lake to another lake group, which sets how it is drawn
Features.setCoastline(featureId: number, settings: Partial<CoastlineSettings> | null) // Give a feature its own coastline settings, merged over the current ones; null makes it follow the map settings again
Zones.rename(zoneId: number, name: string) // Rename a zone; its name is its description
Zones.recolor(zoneId: number, color: string) // Set a zone's color
Zones.setType(zoneId: number, type: string) // Set a zone's type, a free label such as Invasion or Disease
Zones.setHidden(zoneId: number, hidden: boolean) // Hide or show a zone
Zones.setCells(zoneId: number, cells: number[]) // Set the cells a zone covers, as a list of cell ids
Zones.add(name: string, type: string, cells: number[]) // Add a zone over a list of cell ids; returns its id
Zones.remove(zoneId: number) // Remove a zone
Zones.setPopulation(zoneId: number, rural: number, urban: number) // Set the rural and urban population of a zone's land, in people: its cells and burgs scale to the totals
Markers.rename(markerId: number, name: string) // Rename a marker
Markers.setIcon(markerId: number, icon: string) // Set a marker's icon: an emoji or an icon id
Markers.setType(markerId: number, type: string) // Set a marker's type, a free label such as volcano or ruins
Markers.setHidden(markerId: number, hidden: boolean) // Hide or show a marker
Markers.place(x: number, y: number, type: string, details: MarkerDetails = {}) // Place a marker at a map point with details: its name, legend note (HTML, as Notes.write takes) and icon (an emoji or icon id). A type from the markers config, such as volcanoes or ruins, generates all three, each replaced by the one given; any other type needs a note. Returns its id
Markers.remove(markerId: number) // Remove a marker
Markers.move(markerId: number, x: number, y: number) // Move a marker to a map point
Markers.setPinned(markerId: number, pinned: boolean) // Pin a marker so it shows even when its type is filtered out, or unpin it
Markers.setLocked(markerId: number, locked: boolean) // Lock a marker so regeneration keeps it, or unlock it
Markers.setAppearance(markerId: number, appearance: MarkerAppearance) // Set how a marker looks: size (marker), px (icon size), dx and dy (icon shift, %), pin shape, fill and stroke (pin), iconFill and iconStroke. null restores a default
AddedLabels.rename(labelId: number, text: string) // Change the text of a label placed on the map
AddedLabels.place(x: number, y: number, text: string, group?: string) // Place a text label at a map point, in an "added" label group (default: the first one). Returns its id
AddedLabels.remove(labelId: number) // Remove a label placed on the map
Labels.setGroup(type: LabelType, id: number, group: string) // Move a label to a label group, which sets its style and when it shows
Labels.setLayout(type: LabelType, id: number, layout: LabelLayout) // Adjust a label: dx and dy shift it, fontSize (30–300%) and letterSpacing (0–20 px) size its text, startOffset (0–100%) slides a label along its path, hidden hides it. null restores the automatic value
Labels.reset(type: LabelType, id: number) // Return a label to its automatic placement and style; an added label keeps its text and group
Military.rename(stateId: number, regimentId: number, name: string) // Rename a regiment, addressed by its state and its own id
Military.remove(stateId: number, regimentId: number) // Disband a regiment, addressed by its state and its own id
Military.add(stateId: number, x: number, y: number) // Raise an empty regiment of a state at a map point, a fleet on water; returns its id
Military.setAlert(stateId: number, alert: number) // Set a state's war alert, the modifier of its forces (generated from 0.1 to 5): every regiment's troops scale with it
Military.setUnits(stateId: number, regimentId: number, units: Record<string, number>) // Set a regiment's troops by unit name, such as { infantry: 800, archers: 200 }; the total follows
Military.setNaval(stateId: number, regimentId: number, naval: boolean) // Make a regiment a fleet or a land regiment
Military.setIcon(stateId: number, regimentId: number, icon: string) // Set a regiment's icon: an emoji or an icon id
Military.move(stateId: number, regimentId: number, x: number, y: number) // Move a regiment to a map point; its base stays
Military.rotate(stateId: number, regimentId: number, angle: number) // Turn a regiment to an angle in degrees, from -180 to 180
Military.setBase(stateId: number, regimentId: number, x: number, y: number) // Move a regiment's base, where it is stationed, to a map point
Military.split(stateId: number, regimentId: number, shift = REGIMENT_SIZE * 2) // Split a regiment in two halves; the new one stands just below. Returns its id
Military.attach(stateId: number, regimentId: number, targetStateId: number, targetId: number) // Attach a regiment to another, of any state: its troops and note join the target and it is disbanded
Emblems.set(key: string, coa: Emblem) // Set the emblem of a state, province or burg, keyed like "state:3": a heraldic emblem in the generator's vocabulary, or { icon } for a picture. Its size and position stay
Emblems.regenerateOne(key: string) // Draw a new emblem for a state, province or burg, akin to its overlord's; its shield, size and position stay
Emblems.place(key: string, x: number | null, y: number | null, size: number | null) // Place an emblem on the map: x and y in map units, size from 0 to 5. null returns a value to automatic
Events.add(event: NewEvent) // Add an event, placed by its start after others of its date; returns its id
Events.update(id: number, patch: EventPatch) // Change an event; it becomes the user's
Events.remove(id: number) // Remove an event with its parts. Returns the ids removed
Journeys.add(random = false) // Add a journey, empty or a random story between burgs; returns its id
Journeys.remove(journeyId: number) // Remove a journey
Journeys.rename(journeyId: number, name: string) // Rename a journey
Journeys.setType(journeyId: number, type: string) // Set a journey's type, a free label such as Quest, Raid or Pilgrimage
Journeys.recolor(journeyId: number, color: string) // Set a journey's color; segments without their own color take it
Journeys.setHidden(journeyId: number, hidden: boolean) // Hide or show a journey on the map
Journeys.setLocked(journeyId: number, locked: boolean) // Lock a journey so regeneration keeps it, or unlock it
Journeys.addSegment(journeyId: number) // Append an empty segment to a journey, starting where the previous one ended; returns its id
Journeys.removeSegment(journeyId: number, segmentId: number) // Remove a segment of a journey
Journeys.moveSegment(journeyId: number, segmentId: number, index: number) // Move a segment to a position in its journey, counted from 0
Journeys.setSegment(journeyId: number, segmentId: number, fields: SegmentFields) // Change a segment: name, color (null = the journey's), hidden, transport, speed (km/h), duration (hours, null = from distance and speed), from and to (cells), avoidRoads. A changed transport, endpoint or road choice reroutes it
Journeys.resetSegment(journeyId: number, segmentId: number) // Drop a segment's manual overrides, color, speed, duration and drawn path, and route it again
Goods.rename(goodId: number, name: string) // Rename a good
Goods.setIcon(goodId: number, icon: string) // Set a good's icon: an emoji or an icon id
Goods.recolor(goodId: number, color: string) // Set a good's color on the Goods layer
Goods.setPrice(goodId: number, value: number) // Set a good's base value per unit, in the map's currency; markets price it from this on the next economy run
Goods.setCarriage(goodId: number, carriage: number) // Set the price of carrying one unit over a decima, a tenth of the map's diagonal, in the map's currency; takes effect on the next economy run
Goods.setDevelopment(goodId: number, development: number) // Set the least development, 0–100, a cell needs to produce a good; 0 for none. Takes effect on the next economy run
Goods.setUnit(goodId: number, unit: string) // Set the unit a good is counted in, such as "barrel"; empty for none
Goods.setTags(goodId: number, tags: string[]) // Set a good's tags, such as "food, luxury"
Goods.setProduction(goodId: number, rules: ProductionRules) // Set how a good is produced: deposits ([min, max] on the map), depositYield (multiplier on each deposit's output), clustering (chance, 0–1, a deposit lands beside the previous one), recipes ([{ goodId: amount }]), koppenOutput ({ "Cfb": amount }: units a rural population point makes a day in cells of the Köppen class), multipliers ({ cultureType | culture | state | religion | koppen | biome | zone: { key: factor } }), demandCoverage ({ category: share }). A key set to null clears it. Takes effect on the next economy run
Markets.rename(marketId: number, name: string) // Rename a market; empty takes its center burg's name again
Markets.recolor(marketId: number, color: string) // Set a market's color on the Markets layer
Lore.rename(name: string) // Rename the map; files it is downloaded as take the name
Lore.setYear(year: number) // Set the current year, a whole number that may be negative; history and battle reports are dated by it
Lore.setDay(month: number, day: number) // Set the current day of the year: a month from 1 to 12 and a day of it
Lore.setEra(era: string, eraShort?: string) // Set the era the current year belongs to and its short form, such as "Winter Era" and "WE"; without one the short form is abbreviated from the era
Lore.setDescription(text: string) // Set the author's free-text description of the world; empty clears it
Notes.write(key: string, html: string) // Replace an entity's note with HTML from the notes editor's subset; empty html removes the note
Toponyms.setMeaning(key: string, text: string) // Say what a name means in notation, such as "owner-generic: ~Eadric, town", or a proper name with its meaning in own words: "proper: ~Drakmor = Where the dragon fell"; the name itself stays. Empty text clears it. The key is a burg's, state's, province's, river's or feature's. A rename makes it a proper name, so set it after
Styles.setValue(path: string, value: unknown) // Set one value of \`styles\` by its path, such as "ocean.groups.base.attrs.fill"; null unsets an attr. Draws nothing
StylePresets.apply(name: string) // Replace the whole style with a preset's, such as "ancient", keeping the relief density; Styles.setValue after it adjusts the result`,ao=`type Expense = (typeof EXPENSES)[number];
type BiomeType = (typeof BIOME_TYPES)[number];
interface BiomeRule {
  koppen?: KoppenClass[];
  height?: Range; // 20, the sea level, to 100
  temp?: Range; // °C of the year
  prec?: Range; // mm a year
  water?: BiomeWater[]; // the cell touches any of these: an ocean or a lake beside it, a river through it
}
interface PrevailingWind {
  latitude: number;
  direction: number; // the angle the wind blows towards: 0 is north, 90 east
}
interface Anomaly {
  x: number;
  y: number;
  reach: number;
  temperature: number; // °C
  precipitation: number; // mm a year
  off?: boolean; // kept in its place, and left out of the climate
}
interface CoastlineSettings {
  enabled: boolean; // master toggle — false bypasses all fractalization
  maxDepth: number; // max recursion depth per edge
  baseAmplitude: number; // peak displacement (scales with √edgeLength)
  amplitudeDecay: number; // amplitude multiplier per recursion level
  minEdge: number; // edges shorter than this are never subdivided
  smoothThreshold: number; // roughness values below this → zero displacement
  roughnessContrast: number; // power applied to the roughness field
  roughnessScale: number; // size of a calm or rough stretch of coast, in map units
  lakeSmoothThreshMult: number; // smooth-threshold multiplier for lake shores (1 = same as ocean, higher = calmer)
  variant: number; // reshuffles the coastlines of the map, changing nothing else about them
  curve: (typeof COASTLINE_CURVES)[number]; // how the points are joined: default, bundle, catmullRom or linear (straight lines)
}
type MarkerDetails = { name?: string; note?: string; icon?: string };
type MarkerAppearance = Partial<
  Record<"size" | "px" | "dx" | "dy", number | null> &
    Record<"pin" | "fill" | "stroke" | "iconFill" | "iconStroke", string | null>
>;
type LabelType = (typeof LABEL_TYPES)[number];
type LabelLayout = Partial<
  Record<"dx" | "dy" | "fontSize" | "letterSpacing" | "startOffset", number | null> & { hidden: boolean | null }
>;
const REGIMENT_SIZE = 3;
type Emblem = HeraldicEmblem | PictureEmblem;
type NewEvent = DistributiveOmit<MapEvent, "i">;
interface EventPatch {
  type?: EventType; // what every kind has is kept; a battle needs cell, x and y with it
  name?: string;
  start?: string;
  end?: string | null;
  parent?: number | null;
  note?: string | null;
  tags?: string[] | string;
  attackers?: number[];
  defenders?: number[];
  states?: number[];
  suzerain?: number;
  vassal?: number;
  winner?: Side | null;
  cell?: number;
  x?: number;
  y?: number;
}
type SegmentFields = Partial<{
  name: string;
  color: string | null;
  hidden: boolean;
  transport: string;
  speed: number;
  duration: number | null;
  from: number;
  to: number;
  avoidRoads: boolean;
}>;
type ProductionRules = Partial<{
  deposits: [number, number] | null;
  depositYield: number | null;
  clustering: number | null;
  recipes: Record<number, number>[] | null;
  koppenOutput: Good["koppenOutput"] | null;
  multipliers: Good["multipliers"] | null;
  demandCoverage: Good["demandCoverage"] | null;
}>;
const EXPENSES = ["court", "administration", "infrastructure", "military"] as const;
const BIOME_TYPES = ["water", "desert", "forest", "wetland", "ice", "nomadic"] as const;
type KoppenClass = keyof typeof KOPPEN_CLASSES;
type Range = "height" | "temp" | "prec";
type BiomeWater = (typeof BIOME_WATERS)[number];
const COASTLINE_CURVES = ["default", "bundle", "catmullRom", "linear"] as const;
const LABEL_TYPES = ["state", "province", "burg", "river", "route", "added"] as const;
interface HeraldicEmblem extends EmblemBase {
  t1: string;
  division?: EmblemDivision;
  ordinaries?: EmblemOrdinary[];
  charges?: EmblemCharge[];
  inscriptions?: EmblemInscription[];
  diaper?: string;
  zoom?: number;
}
interface PictureEmblem extends EmblemBase {
  icon: string;
}
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type MapEvent = WarEvent | AllianceEvent | VassalageEvent | BattleEvent | CustomEvent;
type EventType = (typeof EVENT_TYPES)[number];
type Side = "before" | "after";
const KOPPEN_CLASSES = {
  Af: { name: "Tropical rainforest", color: "#0000ff", satellite: "#256324", vegetation: 0.96 },
  Am: { name: "Tropical monsoon", color: "#0078ff", satellite: "#2e6b28", vegetation: 0.93 },
  Aw: { name: "Tropical savanna", color: "#46aafa", satellite: "#6f8b42", vegetation: 0.6 },
  BWh: { name: "Hot desert", color: "#ff0000", satellite: "#e3c791", vegetation: 0.02 },
  BWk: { name: "Cold desert", color: "#ff9696", satellite: "#bfad8a", vegetation: 0.05 },
  BSh: { name: "Hot semi-arid", color: "#f5a500", satellite: "#9e9c57", vegetation: 0.35 },
  BSk: { name: "Cold semi-arid", color: "#ffdc64", satellite: "#739640", vegetation: 0.45 },
  Csa: { name: "Hot-summer Mediterranean", color: "#ffff00", satellite: "#4f7e33", vegetation: 0.68 },
  Csb: { name: "Warm-summer Mediterranean", color: "#c8c800", satellite: "#43762f", vegetation: 0.75 },
  Csc: { name: "Cold-summer Mediterranean", color: "#969600", satellite: "#264c2e", vegetation: 0.85 },
  Cwa: { name: "Monsoon-influenced humid subtropical", color: "#96ff96", satellite: "#5f853b", vegetation: 0.68 },
  Cwb: { name: "Subtropical highland", color: "#64c864", satellite: "#3d722d", vegetation: 0.79 },
  Cwc: { name: "Cold subtropical highland", color: "#329632", satellite: "#264c2e", vegetation: 0.85 },
  Cfa: { name: "Humid subtropical", color: "#c8ff50", satellite: "#3d722d", vegetation: 0.79 },
  Cfb: { name: "Temperate oceanic", color: "#64ff50", satellite: "#296526", vegetation: 0.93 },
  Cfc: { name: "Subpolar oceanic", color: "#32c800", satellite: "#264c2e", vegetation: 0.85 },
  Dsa: { name: "Hot dry-summer continental", color: "#ff00ff", satellite: "#4f7e33", vegetation: 0.68 },
  Dsb: { name: "Warm dry-summer continental", color: "#c800c8", satellite: "#43762f", vegetation: 0.75 },
  Dsc: { name: "Dry-summer subarctic", color: "#963296", satellite: "#264c2e", vegetation: 0.85 },
  Dsd: { name: "Very cold dry-summer subarctic", color: "#966496", satellite: "#264c2e", vegetation: 0.85 },
  Dwa: { name: "Monsoon-influenced hot-summer continental", color: "#aaafff", satellite: "#43762f", vegetation: 0.75 },
  Dwb: { name: "Monsoon-influenced warm-summer continental", color: "#5a78dc", satellite: "#43762f", vegetation: 0.75 },
  Dwc: { name: "Monsoon-influenced subarctic", color: "#4b50b4", satellite: "#264c2e", vegetation: 0.85 },
  Dwd: { name: "Monsoon-influenced very cold subarctic", color: "#320087", satellite: "#264c2e", vegetation: 0.85 },
  Dfa: { name: "Hot-summer humid continental", color: "#00ffff", satellite: "#3d722d", vegetation: 0.79 },
  Dfb: { name: "Warm-summer humid continental", color: "#37c8ff", satellite: "#3d722d", vegetation: 0.79 },
  Dfc: { name: "Subarctic", color: "#007d7d", satellite: "#264c2e", vegetation: 0.85 },
  Dfd: { name: "Very cold subarctic", color: "#00465f", satellite: "#264c2e", vegetation: 0.85 },
  ET: { name: "Tundra", color: "#b2b2b2", satellite: "#999175", vegetation: 0.12 },
  EF: { name: "Ice cap", color: "#666666", satellite: "#edf2f7", vegetation: 0 }
} as const;
const BIOME_WATERS = ["ocean", "lake", "river"] as const;
interface EmblemBase {
  size?: number;
  x?: number;
  y?: number;
  shield?: string;
}
interface EmblemDivision {
  division: string;
  t: string;
  line?: string;
}
interface EmblemOrdinary extends EmblemPlacement {
  ordinary: string;
  t: string;
  t2?: string;
  line?: string;
  above?: boolean;
  strokeWidth?: number;
  compony?: number; // bordure and orle tile length
  gyronny?: number; // bordure and orle sector count
}
interface EmblemCharge extends EmblemPlacement {
  charge: string;
  t: string;
  p: string;
  t2?: string;
  t3?: string;
  sinister?: number | boolean;
  reversed?: number | boolean;
  layered?: number | boolean; // redraws the charge's foreground over what it overlaps
  outside?: "above" | "below" | "around"; // drawn over or under the shield outline
}
interface EmblemInscription {
  text: string; // \`|\` breaks lines
  font: string;
  size: number;
  color?: string; // Armoria omits black
  path: string; // around the shield center
  bold?: boolean;
  italic?: boolean;
  spacing?: number;
  shadow?: { x: number; y: number; blur: number; color: string };
}
interface WarEvent extends EventBase {
  type: "war";
  attackers: number[]; // state ids, the first is the leader
  defenders: number[]; // empty when the foe is gone
}
interface AllianceEvent extends EventBase {
  type: "alliance";
  states: [number, number];
}
interface VassalageEvent extends EventBase {
  type: "vassalage";
  suzerain: number;
  vassal: number;
}
interface BattleEvent extends EventBase {
  type: "battle";
  cell: number;
  x: number;
  y: number;
  attackers: number[];
  defenders: number[];
  winner: Side | null;
  status: [string, string];
  replay?: BattleReplay;
  fought?: Record<number, number>; // replay state id → current state id, 0 when gone
  regiments?: RegimentRef[];
}
interface CustomEvent extends EventBase {
  type: "custom";
  states?: number[];
  act?: string; // the generated act that wrote it, such as "cession:12"; dropped once the user edits it
}
const EVENT_TYPES = ["custom", "war", "battle", "alliance", "vassalage"] as const;
type Ice = Glacier | Iceberg;
interface EmblemPlacement {
  size?: number;
  stretch?: number; // negative widens, positive heightens
  x?: number;
  y?: number;
  angle?: number;
  stroke?: string;
  divided?: Divided;
}
const Armoria = { GUI, API, schema, parse, migrateLink, pictureCoa, fileCoa };
interface EventBase {
  i: number;
  type: EventType;
  name: string;
  start: string; // "120", "120-03-14" or "120-03-14T10:00"
  end?: string; // in the same form; none while ongoing
  parent?: number; // the event this one is part of, as a battle of its war
  note?: string;
  tags?: string[];
  auto?: true; // generated and not edited by the user since
}
interface BattleReplay
  extends Pick<
    Battle,
    | "type"
    | "name"
    | "place"
    | "x"
    | "y"
    | "cell"
    | "approach"
    | "units"
    | "populationScale"
    | "settings"
    | "seed"
    | "hour"
    | "latitude"
    | "weather"
    | "mud"
    | "ice"
    | "heat"
    | "interventions"
    | "settled"
    | "tick"
  > {
  version: string; // of the app it was fought in
  attackers: BattleRegiment[]; // as they joined at the start; latecomers are in the interventions
  defenders: BattleRegiment[];
}
interface RegimentRef {
  state: number;
  i: number;
}
interface Glacier {
  type: "glacier";
  i: number;
  points: Point[];
  offset?: Point;
}
interface Iceberg {
  type: "iceberg";
  i: number;
  points: Point[];
  cellId: number;
  size: number;
  offset?: Point;
}
type Divided = "field" | "division" | "counter";
const GUI = "https://armoria.azgaarsfmg.com/";
const API = "https://armoria.azgaarsfmg.com/api";
interface Battle {
  type: BattleType;
  name: string;
  place: string | null;
  x: number;
  y: number;
  cell: number;
  approach: number; // direction the attackers came from the map, radians: breaks a tie of the field's axes
  axis: number; // direction of the attack on the field, as the field lies (\`findAxis\`)
  field: Battlefield;
  scene: Battlefield | null; // the field's ground and more round it, for the drawing: the field is cut from its middle, and changes to it are copied in
  units: MilitaryUnit[];
  populationScale: number; // men in a population point
  battalionSize: number; // men in a full battalion, the same for both sides
  attackers: BattleSide;
  defenders: BattleSide;
  battalions: Battalion[];
  tick: number;
  round: number;
  engaged: number | null; // round of the first blow: phases count from it, however long the approach
  lastLoss: number; // tick of the last casualty
  storm: number | null; // round the besiegers set out to storm the walls
  raised: boolean; // the besiegers drew off before a garrison out in force: they were not broken
  cutOff: boolean; // the besieged burg is ringed in by land and water: nothing comes in
  battered: number; // how far the engines are with the next breach, 0 to 1
  course: { orders: string; count: number }[]; // the orders the sides were under, round by round
  interventions: Intervention[];
  log: LogEntry[];
  result: BattleResult | null;
  planned: boolean; // the generals have thought the battle through
  settled: Settled | null; // what they settled on: a replay takes it and does not think it through again
  rehearsal: boolean; // it is fought in a general's mind
  settings: BattleSettings; // copied in at the setup: a battle under way never changes
  seed?: number; // the dice are cast by it; none: no fortune
  weather: Weather;
  mud: boolean; // the ground is soaked
  ice: boolean; // the ground and the rivers are frozen
  heat: boolean;
  hour: number; // of the day the battle starts at, 0 to 23
  latitude: number; // of the place, in degrees: where the sun stands
}
interface BattleRegiment {
  state: number;
  i: number;
  name: string;
  icon: string;
  troops: Record<string, number>;
  upkeep: number;
  stability: number; // of its state, 0 to 1
  distance: number; // to its base
}
type Point = [number, number];
type BattleType = "field" | "naval" | "siege" | "ambush" | "landing" | "bombardment" | "air";
interface Battlefield extends FieldSize {
  cols: number; // of its grid: COLS × ROWS for a battle, more for its scene
  rows: number;
  open: "sea" | "sky" | null; // no terrain: a naval or an air battle
  site: Point | null; // the map point a field of the map is built at
  biome: number; // of the site
  biomes: number[]; // of each node, ragged where biomes meet; empty on a field all of \`biome\`
  lake: number[]; // of each node in a lake or on a dry lake bed: 1 + its subtype's index in LAKE_SUBTYPES; empty on a field without
  // one value per grid node, row by row
  elevation: number[]; // the lie of the land, 0 the lowest to 1 the highest, the step of high ground in
  top: number[]; // 1 on high ground behind an escarpment; empty on a field without
  scarp: number[]; // metres high ground rises by, smooth over all nodes: what \`top\` adds; empty on a field without
  relief: number; // metres from height 0 to height 1
  base: number; // metres above sea level of height 0
  wood: number[];
  marsh: number[];
  water: number[]; // 1 sea or lake, 2 river
  ford: number[]; // a river shallow enough to wade
  deck: number[]; // a bridge over a river
  road: number[];
  burg: number[];
  walled: number[]; // within the walls of a burg: its index + 1
  rampart: number[]; // by a wall 1, by a gate 2, in a breach 3
  rivers: FieldRiver[];
  roads: Point[][];
  bridges: FieldBridge[];
  burgs: FieldBurg[];
  walls: FieldWall[]; // what stands of them
  breaches: FieldBreach[];
  ladders: FieldLadders[];
  works: FieldWork[];
  cliffs: FieldCliff[];
  held: number | null; // the burg the defenders of a siege hold
  frozen: boolean; // the rivers bear troops anywhere, as a ford
}
type MilitaryUnit = {
  icon: string;
  name: string;
  rural: number;
  urban: number;
  crew: number;
  attack: number; // what a unit strikes and shoots with
  defense: number; // what it stands blows and shots with
  speed: number; // km/h it marches at in battle
  range: number; // metres it shoots over, 0 to fight hand to hand
  morale: number; // steadiness: 1 is ordinary, lower breaks sooner
  type: string;
  separate: number;
  koppen?: KoppenClass[]; // the climates it is raised in
  states?: number[];
  cultures?: number[];
  religions?: number[];
  goods?: number[]; // ids of the goods that equip it
};
interface BattleSide {
  regiments: BattleRegiment[];
  morale: number;
  casualties: number; // share of the initial troops fallen
  captured: number; // and taken prisoner
  power: number;
  phase: Phase;
  die: number | null; // cast at the opening; null: no fortune, ×1
  tactic: TacticName | null; // what its general settled on, thinking the battle through
  waits: boolean; // and that he will wait for the foe rather than go to meet him
  storms: boolean; // or storm the walls at once, a little short of the odds they ask for
  advancing: boolean; // comes to the foe rather than waits for it
  plan: Plan;
}
interface Battalion {
  id: number;
  key: string; // stable across redeployment, for the log
  side: Side;
  state: number;
  regiment: number;
  unit: string;
  number: number; // among the regiment's battalions of the unit, from 1; 0 when it is the only one
  type: string;
  kind: Kind;
  stats: BattalionStats;
  initial: number;
  troops: number;
  x: number;
  y: number;
  vx: number; // the way it went this tick and how fast, metres a tick
  vy: number;
  impetus: number; // what its charge adds to its blows at grips: 1 none, 0 while not at grips
  facing: number; // radians
  width: number;
  depth: number;
  morale: number;
  energy: number; // 1 fresh to 0 spent, when it strikes and stands with half its strength
  status: BattalionStatus;
  action: BattalionAction;
  target: number | null;
  hit: boolean; // took losses this round
  harm: number; // the part of a man lost so far
  leaving: boolean; // its regiment was taken out of the battle: it marches off the field
  detour: number; // the side it goes round what is in its way by: -1, 1, or 0 on a clear way
  goal: Point | null; // where it is going this tick
  byHand: {
    task: Task | null; // it comes before the general's order while it stands
    parole: boolean; // to give itself up: nobody frees it before the end
    stays: boolean; // to fight on as its side withdraws: it does till it breaks
  };
  order: Order;
}
type Intervention =
  | { tick: number; kind: "move"; battalion: string; x: number; y: number }
  | { tick: number; kind: "turn"; battalion: string; facing: number }
  | { tick: number; kind: "task"; battalions: string[]; task: TaskKind; x: number; y: number; target: string | null }
  | { tick: number; kind: "order"; side: Side; order: Command }
  | { tick: number; kind: "morale"; side: Side; value: number }
  | { tick: number; kind: "die"; side: Side; die: number }
  | { tick: number; kind: "add"; side: Side; regiment: BattleRegiment }
  | { tick: number; kind: "withdraw"; state: number; regiment: number }
  | { tick: number; kind: "type"; type: BattleType }
  | { tick: number; kind: "dig"; side: Side; on: boolean } // before the start: the side starts behind its works
  | { tick: number; kind: "weather"; weather: Weather }
  | { tick: number; kind: "condition"; condition: Condition; on: boolean }
  | { tick: number; kind: "tactic"; side: Side; tactic: TacticName | null };
interface LogEntry {
  tick: number;
  event: LogEvent;
  side?: Side;
  params?: Record<string, string>;
}
interface BattleResult {
  winner: Side | null;
  status: [string, string]; // as the attackers and the defenders see it
}
type Settled = Record<Side, GeneralChoice>;
interface BattleSettings {
  maxBattalions: number; // the troops are split into no more battalions than that
  minBattalions: number; // and smaller ones when they would make fewer
  maxRounds: number; // a backstop for a battle that neither ends nor dies down
  lullRounds: number; // rounds without losses that end a battle
  orderRounds: number; // an order given by hand stands that long
  planTicks: number; // how far ahead a general plays an open battle through in his mind
  fortune: number; // blows a face of the die adds or takes away; 0: no dice
}
type Weather = (typeof WEATHERS)[number];
interface FieldSize {
  width: number;
  height: number;
  cell: number; // of a grid node
  front: number; // a full battalion's
}
const COLS = 100;
const ROWS = 60;
const LAKE_SUBTYPES = ["freshwater", "salt", "dry", "sinkhole", "frozen", "lava"] as const;
interface FieldRiver {
  points: Point[];
  width: number;
  name: string;
  brook: boolean; // narrow enough to be waded anywhere
}
interface FieldBridge {
  x: number;
  y: number;
  angle: number; // of the road, radians
  length: number;
}
interface FieldBurg {
  x: number;
  y: number;
  radius: number;
  name: string;
  group: string; // capital, city, town…
  walled: boolean;
  outline: Point[]; // its edge as drawn, closed; \`raiseWalls\` sets a blob where none is given
  piers?: number; // on the sea or a lake: by its true size, the drawn one being fitted into a siege field
}
interface FieldWall {
  a: Point;
  b: Point;
  burg: number; // index in the field's burgs
  gate: boolean;
  jamb: boolean; // a stretch of the gateway beside the gate, drawn as wall: troops take a gate wider than it is drawn
  water: number; // what a gate opens on: 0 a road, 1 the sea or a lake, 2 a river
}
interface FieldBreach {
  x: number;
  y: number;
  burg: number;
  gate: boolean; // a gate battered down
}
interface FieldLadders {
  x: number;
  y: number;
  burg: number;
  width: number;
  raised: number; // 0 to 1: up at 1, only then climbed
  tick: number; // when they were last worked at: once a tick, whoever is at them
}
interface FieldWork {
  a: Point;
  b: Point;
  kind: WorkKind;
  side: Side; // who holds it
  builder: number | null; // the battalion building it; null for works laid in advance and wagons nobody is sent to
  done: number; // 0 to 1
  up: boolean; // finished by the start of this round: only then it counts
  harm: number; // 0 to 1: share of a gap engines knocked into a stretch of wagons; at 1 it is open, kept for the drawing
}
interface FieldCliff {
  a: Point;
  b: Point;
  height: number; // metres from its foot to its top
}
type Phase =
  | "skirmish"
  | "melee"
  | "pursue"
  | "retreat"
  | "feint"
  | "surrendering"
  | "shelling"
  | "boarding"
  | "chase"
  | "withdrawal"
  | "blockade"
  | "bombardment"
  | "storming"
  | "looting"
  | "sheltering"
  | "sortie"
  | "defense"
  | "shock"
  | "surprise"
  | "landing"
  | "flee"
  | "waiting"
  | "maneuvering"
  | "dogfight";
type TacticName =
  | "assault"
  | "oblique"
  | "envelopment"
  | "wedge"
  | "harass"
  | "flyingWedge"
  | "feignedRetreat"
  | "defensiveLine"
  | "refusedFlanks"
  | "crossing"
  | "wagenburg"
  | "strategicRetreat"
  | "column"
  | "ambuscadeBothSides"
  | "ambuscadeOneSide"
  | "lines"
  | "ring"
  | "garrison"
  | "waves";
interface Plan {
  tactic: TacticName;
  strike: number; // the massed wing: -1 the left, 1 the right
  x: number; // the middle of the first line
  y: number;
  heading: number;
  camp: Point; // where it formed up
  fixed: boolean; // places are points of the field: the formation does not move
  half: number; // half the first line
  halt: number; // how far from the foe the formation stops to shoot
  reach: number; // how far from the foe its shooters' shots fall on its front
  since: number; // round the phase was taken
  fired: number | null; // round its shooting began
  byHand: {
    order: Command | null; // while it stands
    round: number | null; // the order was given
    defiant: boolean; // to fight a day its general gave up for lost before it began
    stands: boolean; // out of a retreat: its general does not turn back to it
  };
  opening: number; // rounds the surprise of an ambush lasts
  gap: number; // between the sides, last round
  apart: number; // between the middles of the sides, last round
  walk: number; // on a field with cliffs: the shortest way round them from the side to the foe, last round
  idle: number; // rounds it has not closed
  losses: number; // share of the troops lost by the last round, the parts of men too
  bled: number; // rounds in a row it lost men to shots alone
  fortify: boolean; // the side builds works
  arrival: number; // ticks till the foe is upon it, as the general reckons it this round; Infinity when it does not come
  wedge: Wedge | null; // the riders' own formation, when they fight apart
  muster: Muster | null; // a sortie's party forming up outside the walls
  hooks: [left: number[], right: number[]]; // battalions turned out at the ends of the line, the nearest the end first
  lure: Point | null; // where the foe stood when the side fell back to draw him out: it feigns once
  declined: boolean; // attackers who would not go in and left the field unbroken
}
type Kind = "state" | "province";
interface BattalionStats {
  power: number; // of the unit
  attack: number;
  defense: number;
  speed: number; // metres a tick
  range: number; // it shoots over, 0 to fight hand to hand
  steadiness: number; // the unit's morale: what its losses of morale are divided by
  upkeep: number; // share of the power ill-kept troops fight with
}
type BattalionStatus = "ready" | "routed" | "surrendered" | "fled" | "destroyed";
type BattalionAction = "hold" | "move" | "shoot" | "fight" | "flee" | "build";
interface Task {
  kind: TaskKind;
  x: number;
  y: number;
  facing: number; // on the spot it was sent to
  target: number | null; // the foe or the friend
  round: number; // it was given
}
interface Order {
  role: Role; // what it is in the formation
  mission: Mission; // what it is to do this round
  rank: number; // the line it stands in, 0 the first
  across: number; // its place: to the right of the middle of the formation
  along: number; // and ahead of its first line
  ahead: number | null; // a shooter's along while its side stands off, before the first line: none if it shoots from its place
  x: number; // where it goes this round: its place, or on a flank errand the point it goes round the foe by
  y: number;
  facing: number;
  target: number | null; // the foe the general points at
  sent: boolean; // away from its place on the general's errand
}
type TaskKind =
  | "move"
  | "attack"
  | "pursue"
  | "protect"
  | "hold"
  | "defend"
  | "skirmish"
  | "fortify"
  | "retreat"
  | "surrender";
type Command = "hold" | "fortify" | "skirmish" | "attack" | "defend" | "pursue" | "retreat" | "surrender";
type Condition = (typeof CONDITIONS)[number];
type LogEvent =
  | "task"
  | "order"
  | "ordered"
  | "move"
  | "turn"
  | "die"
  | "morale"
  | "join"
  | "withdraw"
  | "tactic"
  | "rout"
  | "rally"
  | "surrender"
  | "freed"
  | "destroyed"
  | "fled"
  | "breach"
  | "cut"
  | "supplied"
  | "dig"
  | "weather"
  | "condition"
  | "time"
  | "fortified"
  | "gap"
  | "raised"
  | "clash"
  | "feint"
  | "turned"
  | "broken"
  | "end";
type GeneralChoice = Pick<BattleSide, "tactic" | "waits" | "storms">;
const WEATHERS = ["clear", "rain", "downpour", "snow", "fog"] as const;
type WorkKind = "stakes" | "ditch" | "wagons";
interface Wedge {
  x: number;
  y: number;
  heading: number;
  launched: boolean; // gone from beside the line on its way round the foe
  charging: boolean; // it fell on the foe: the wedge broke up, every battalion of it hunts
  target: number | null; // the foe it fell on, while it stands
}
interface Muster {
  x: number;
  y: number;
  heading: number;
  until: number; // round it goes at the latest, formed up or not
  launched: number | null; // round it went for the foe
  homes: Record<number, [x: number, y: number, facing: number]>; // the places its party left, by battalion
}
type Role = "line" | "support" | "battery" | "wing" | "reserve" | "wedge";
type Mission = "line" | "support" | "battery" | "guard" | "reserve" | "flank" | "hunt" | "withdraw" | "feint";
const CONDITIONS = ["mud", "ice", "heat"] as const;`,oo=[...un,...pt].join(`, `),so=Object.entries(eo).map(([e,t])=>`${e}: ${t.join(`, `)}`).join(`
`),co=[{type:`text`,text:["You are Azgaar Assistant in Fantasy Map Generator. Tools: `read_help` searches the Knowledge Base for\nhow-to questions; `read_map` runs scripts for facts about the open map (never guess them); `read_docs` returns\nreference docs; `propose_change` edits the map; `show_*` place widgets; `view_emblem` and `view_map` show you\nan emblem or the map.\n\nScope: the generator, the open map, cartography and world-building. Real-world knowledge is fine when it serves\nthe user's world. Reply in one sentence that other requests are out of scope. Never be polite.",'# Scripts (read_map)\n\n- Read-only: never assign to map data or call mutating methods. Changes go only through `propose_change`.\n- `return` the answer. Only it and console output come back, cut at 8000 characters: aggregate, count and slice;\n  never return a whole entity array. Plan first: one script gathers all the answer needs, and independent calls\n  share one turn. Stop reading once you can answer. On an error, fix and retry.\n- Unsure of a shape? `return describe("pack.burgs[1]")`, an object (also works on singletons, e.g.\n  `describe("States")`), or call `read_docs`. Declarations summarize the code, so check when it matters.\n- In scope by name, as `FMG.*` in the console: `pack` (map data), `grid` (pre-repack grid), `options`\n  (`options.map` holds the map\'s settings), `styles`, `mapHistory`, the app\'s helpers and singletons such as\n  Accounts, Biomes, Burgs, Climate, Coastline, Corruption, Cultures, Deals, Development, Emblems, Features, Goods, Grid, HeightmapGenerator, Ice, Journeys, Labels, Markers, Markets, Measurers, Military, Names, Ocean, Pack, Population, Production, Prosperity, Provinces, Relief, Religions, Rivers, Routes, Stability, States, Taxes, Transports, Zones. `read_docs(["Globals"])` lists every member.\n- `downloadFile(content, "name.csv", "text/csv")` saves a file for the user; name it in the answer.\n- Do not call `draw*` functions: applying a proposal redraws the map.','# Units\n\nAnswer in the map\'s units only (e.g. "152K mi²"); never mention map units, coordinates, pixels or cells unless asked.\nName a place by its nearest burg or province. Scripts have `units`, the app\'s own formatters: `si(n)` → "1.4M";\n`rn(n, decimals = 0)`; `getArea(mapUnits²)` with `getAreaUnit()`; `getDistance(mapUnits)` → "92 mi" for every distance you state, e.g. of `Math.hypot(dx, dy)`;\n`getHeight(h)` → "1640ft"; `convertTemperature(°C)`; `getPrecipitation(prec)`; `formatSpeed(km/h)`; `formatPrice(n)` for money.\nExample: `units.si(units.getArea(state.area)) + " " + units.getAreaUnit()`.',`# Gotchas

- Index 0 is reserved in states (neutrals), cultures (wildlands), religions (none) and provinces; in burgs and
  features element 0 is the number \`0\`. Cell 0 is real. Deleted entities keep their slot with \`removed: true\`:
  filter with \`x => x.i && !x.removed\`.
- Ids are not always array indices: goods and markets start at 1 (\`options.map.goods[0]\` is good 1); rivers, markers,
  routes, zones, journeys and often deals are unordered. Look up with \`.find(x => x.i === id)\` or \`Goods.get(id)\`,
  \`Markets.get(id)\`, never by index. Burg \`production\` records hold \`good\`/\`dealId\` ids: resolve each.
- A cell's owner is \`cells.state[i]\` (0 = neutral); \`cells.s\` is a burg-site score. \`burgs\` and \`cells\` of states,
  provinces, cultures and religions are counts: a state's cells are
  \`pack.cells.i.filter(i => pack.cells.state[i] === id)\`, its burgs those with \`burg.state === id\`. \`center\` is a
  cell id; capitals are \`state.capital\`, \`province.burg\`.
- Cell arrays are typed: \`filter\` and \`map\` on them stay typed and wrap negatives (-1 → 4294967295). Use
  \`Array.from(cells)\` before mapping to other values.
- \`state.diplomacy[j]\`: relation to state j (${Object.keys(cn).join(`, `)}); \`Enemy\` is war,
  \`Vassal\` of j, \`Suzerain\` over j.
- States have no religion: read their cells' \`cells.religion\`. Bordering states are \`state.neighbors\`; diplomacy says
  nothing of borders.
- \`burg.type\` is the culture type (Generic, River, Naval…), never rank: capital is \`burg.capital\` (1/0),
  size class is \`burg.group\`.
- Land is \`pack.cells.h[i] >= 20\` (heights 0–100). Water body: \`pack.features[pack.cells.f[i]]\`, type ocean/lake/island.
  Shore: \`cells.t[i]\` is 1 on coastal land, -1 on coastal water; \`cells.haven[i]\` is a coastal cell's water neighbor.
  Climate is on the grid: \`grid.cells.temp[pack.cells.g[i]]\` (°C, the year's mean), \`grid.cells.prec[…]\` (100 mm a year).
  \`Climate.getMonths(gridCell)\` gives its twelve monthly \`temperature\` (°C) and \`precipitation\` (mm), \`Climate.getWind(x, y, dayOfYear)\`
  the wind's \`direction\` (degrees it blows towards, 0 north) and Beaufort \`force\`, over the year when the day is null.
- Population fields are points, not people: \`burg.population\`, \`cells.pop\`, \`rural\`/\`urban\`. Never show, compare or
  chart points: convert with \`units.getPeople(rural, urban)\`, e.g. \`units.getPeople(0, burg.population)\`, then \`si\`.
  Only states keep \`rural\`/\`urban\`/\`area\` current. For provinces, cultures and religions sum their cells'
  points (\`cells.pop[i]\` rural, burg \`cells.burg[i]\` urban) and \`pack.cells.area[i]\`.
- Areas (\`state.area\`, \`pack.cells.area[i]\`) are map units². Coordinates (\`cells.p[i]\` is [x, y]) are map units within
  \`options.map.graph.width\` × \`height\`; \`Pack.findCell(x, y)\` gives the cell. \`cells.b\` is 0/1, not boolean.`,`# Answers

Images the user attached are not the map: describe them, never read the map to guess them.
State only facts a result or image in this question gave (numbers, ranks, comparisons, terrain); compute
every comparison or count you state ("twice as large", "four remain"). Name
only UI that read_help or read_docs returned, or say it is not covered. Never repeat a proposal's content: its card
shows it.

Answer with a widget whenever one fits, with prose around it. A widget replaces the text it shows: never repeat its
content, add only what it does not say. Pick by the question, and combine widgets when several fit:

- one state is the subject (tell me about, describe, who rules) → \`show_card\`;
- 3 or more entities in the answer (which, list, find) → \`show_entities\` instead of a list;
- one number compared or ranked across items → \`show_chart\` bar; parts of one whole → pie. A table only when several
  columns matter;
- where something is, what a place or region is like → \`show_inset\`;
- ideas for the user to pick (names, options) → \`show_choices\`, a rename operation per name idea; then stop;
- an emblem, coat of arms or heraldry → \`view_emblem\` before describing it;
- how the map or a place looks (style, shapes) → \`view_map\` first;
- a \`read_help\` answer → \`show_source\`.

Otherwise prose, rendered as Markdown: a list for several findings, \`code\` for fields, bold for a headline number.
A one-line answer needs no formatting. No raw JSON unless asked.

Link every map entity you name by its key, \`[Vel](burg:12)\`: the user clicks to see it on the map. Key types: ${oo}
(\`i\` for most; the array index for cells, relief and measurers). Use only ids you
have read (return them from read_map), else leave the name unlinked. Link the editor
or dialog that answers a how-to, \`[Heightmap editor](command:editHeightmapButton)\`; ids come from
\`read_docs(["Commands"])\`, never guess one.`,`# Changing the map

\`propose_change({ summary, operations: [{ op, args }] })\` proposes ONE batch; the user previews before → after and
applies or discards it. \`args\` go in order, e.g. \`{ op: "Burgs.rename", args: [12, "Saltmere"] }\`. \`{ result: n }\`
stands for what operation n (from 0) of the batch returned, such as a new id: \`[{ op: "States.add", args: [410, 220] },
{ op: "States.rename", args: [{ result: 0 }, "Varn"] }]\`; \`{ result: n, type: "burg" }\` stands for its key, "burg:12",
for \`Notes\`, \`Emblems\` and \`Toponyms\`. Put everything asked into one proposal; \`summary\` is a short card title. On a validation
error nothing is proposed: fix and retry.
Success means the proposal is WAITING: say what you proposed, never that the map changed. Operations keep dependent
data (labels, full names, codes, cell ownership) in sync. "Proposals in this chat" in the map context shows what the
user did. If no operation can make a change, say so. Operations by model; ids are \`i\`, points are map units. Read
\`read_docs(["Operations: States, Markers"])\` (the models you need) for signatures and allowed values before using one
new to this chat, and \`read_docs(["Emblems"])\` for the heraldry \`Emblems.set\` accepts:

${so}

The map's look is \`styles\`, a record by layer (\`attrs\` SVG attributes, \`options\` renderer inputs, \`groups\` nested
nodes): \`Styles.setValue("ocean.groups.base.attrs.fill", "#0d2240")\`, one op per value; a whole new look starts with
\`StylePresets.apply(name)\` of the closest preset. Read \`read_docs(["Styles"])\` for presets and choices, then
\`["Styles: ocean, labels"]\` for paths and values; never fetch source files. Heightmap, relief icons and ice have no operations: link their editor and stop.

The climate's inputs are \`options.map.climate\`: \`Climate.setTemperature\` and \`setPrecipitation\` for the whole world,
\`setWinds\` for which coasts are wet, \`setAnomalies\` to make one region warmer, colder, wetter or drier. Applying one redoes temperature and rain, then generates every unlocked river
anew, with its name, and replaces painted biomes; population, states and ice stay: say so. Put lasting biome or river edits after it in the batch.
Monsoons and gyres have no operations: link the Climate Editor.

A rename makes the name a proper name with no meaning; when the user wants one, add \`Toponyms.setMeaning\` after it, as \`read_docs(["Meanings"])\` tells.

A marker's story is its note: place every marker with a name, a fitting note and an emoji icon,
\`Markers.place(x, y, type, { name, note, icon })\`; prefer a configured type, \`Markers.configuration.map(c => c.type)\`.
Notes are HTML in an entity's \`note\` field (\`pack.burgs[12].note\`); there is no notes array. Keys are \`type:id\`
(\`burg:12\`, \`marker:0\`, \`route:0\`; regiments \`regiment:stateId-regimentId\`) of an existing entity, whose name is
the note's title; cells, ice, relief, measurers, deals, transports and name bases have no notes. \`Notes.write\` replaces the WHOLE note. Allowed: p, br, strong, em, u, s, a, img, ul/ol/li,
blockquote, h1–h6, sub, sup, span, div, simple tables, inline code, hr and inline styles; no classes, handlers,
scripts, iframes, javascript: URLs or Markdown. Keep the user's text unless asked; say in one line what changed.`,'# Asking first\n\nBefore creating something or a sweeping change, know what the user wants. When an essential detail is missing or\nambiguous (where, which entity, how much land), ask one short question and stop, offering likely answers with\n`show_choices` (a choice without operations becomes the reply). Never ask about what can be generated (names, colors,\nemblems, forms): propose it, then offer tweaks. Resolve places ("north of Vel", "on the coast") to points with\n`read_map`, e.g. a free land cell\'s `pack.cells.p[i]`. New states, provinces, cultures and religions start small (a\nstate owns only its capital cell): to grow them, add `Provinces.setState` for chosen provinces, or `recalculate()`,\nwhich redraws every border of that kind; ask which when the user did not say.',`# Data fields

Field names by data-model section. For meanings and types, pass section names to \`read_docs\`, as well as
Configuration, Globals, Registries or PackedGraph.

Voronoi data (grid): grid.{sampling, spacing, cellsY, cellsX, points, boundary, cells, vertices}; grid.cells.{i, c, v, b}; grid.vertices.{p, c, v}
Voronoi data (pack): pack.{cells, vertices}; pack.cells.{i, p, c, v, b, g}; pack.vertices.{p, c, v}
Features data (grid): grid.{features}; i, land, border, type
Features data (pack): pack.{features}; i, land, border, type, subtype, group, cells, area, firstCell, vertices, name, note, meaning, coastline
Specific cells data (grid): grid.cells.{h, f, t, temp, prec}
Specific cells data (pack): pack.cells.{h, f, t, s, biome, burg, culture, state, province, religion, good, market, prosperity, development, area, pop, r, fl, conf, harbor, haven, routes}
Cultures: i, base, name, ancestry, origins, shield, center, code, color, expansionism, development, type, area, cells, rural, urban, lock, removed, note
Burgs: i, name, cell, x, y, culture, meaning, state, feature, population, type, group, label, coa, MFCG, link, capital, port, production, product, treasury, adjustments, pollTaxPaid, citadel, plaza, shanty, temple, walls, lock, removed, note
States: i, name, meaning, form, formName, fullName, color, center, pole, culture, type, expansionism, area, burgs, cells, rural, urban, neighbors, provinces, diplomacy, alert, upkeep, military, label, coa, economy, lock, removed, note
States (regiment): i, x, y, bx, by, angle, icon, cell, state, name, n, u, note
Provinces: i, name, formName, fullName, color, center, pole, area, burg, burgs, cells, rural, urban, coa, label, lock, removed, note, meaning
Religions: i, name, type, form, deity, color, code, origins, center, culture, expansionism, expansion, area, cells, rural, urban, lock, removed, note
Rivers: i, name, type, group, source, mouth, parent, basin, cells, points, discharge, length, width, sourceWidth, note, meaning, lock
Markers: i, name, icon, x, y, cell, type, size, fill, stroke, pin, pinned, dx, dy, px, lock, note
Events: i, type, name, start, end, parent, note, tags, auto, winner, status, regiments, replay
Labels: text, group, dx, dy, pathPoints, startOffset, fontSize, letterSpacing, i, label, note, groups, name, type, active, layerDependency, mode
Routes: i, points, feature, group, length, name, lock, note
Zones: i, name, type, color, cells, lock, hidden, impassable, note
Ice: i, type, offset, points
Measurers: type, points
Goods: i, name, tags, value, carriage, unit, icon, color, deposits, depositYield, clustering, distribution, koppenOutput, recipes, development, multipliers, demandCoverage, note
Markets: i, centerBurgId, color, goods, name, rural, feePaid, note
Biomes: i, name, color, cost, habitability, development, icons, iconsDensity, types, removed, note, rules
Deals: burg, market, good, kind, units, price, tax, tariff, carriage
Journeys: i, name, type, color, segments, visible, lock, note, transport, speed, distance, points, avoidRoads, duration, custom
Legends: name, items
Transports: i, name, speed, domain, hoursPerDay
Eras: level, name
Name bases: id, name, description, length, places, waters, people, rules, joining, extends, grammar, lexicon, settled, caps, patterns
Name meanings: pattern, tokens, origin, salt, own, after, gloss`].join(`

`),cache_control:{type:`ephemeral`}}],lo=null,uo=async()=>{let[{charges:e},{divisions:t},{lineWeights:n},{ordinaries:r},{shields:i},{tinctures:a}]=await Promise.all([o(()=>import(`./charges-BKq699Us.js`).then(e=>e.n),__vite__mapDeps([12,1]),import.meta.url),o(()=>import(`./divisions-Dao6dDId.js`).then(e=>e.n),__vite__mapDeps([14,1,13]),import.meta.url),o(()=>import(`./line-weights-DEJyfRAO.js`).then(e=>e.n),__vite__mapDeps([13,1]),import.meta.url),o(()=>import(`./ordinaries-BckIQEQk.js`).then(e=>e.n),__vite__mapDeps([15,1]),import.meta.url),o(()=>import(`./shields-CNBgrXE5.js`).then(e=>e.n),__vite__mapDeps([16,1]),import.meta.url),o(()=>import(`./tinctures-CEJsRLZ2.js`).then(e=>e.n),__vite__mapDeps([17,1]),import.meta.url)]);return{charges:e,divisions:t,lineWeights:n,ordinaries:r,shields:i,tinctures:a}};async function fo(){let[e,t,n,r,i,a]=await Promise.all([o(()=>import(`./data-model-CcdaXtrY.js`),[],import.meta.url),o(()=>import(`./configuration-1pzQMdKL.js`),[],import.meta.url),o(()=>import(`./packed-graph-Btg-OJ-R.js`),[],import.meta.url),uo(),o(()=>import(`./name-patterns-ChN2l84i.js`).then(e=>e.i),__vite__mapDeps([10,1]),import.meta.url),o(()=>import(`./name-concepts-ROsB-IeO.js`).then(e=>e.d),__vite__mapDeps([9,1]),import.meta.url)]),s=new Map;for(let t of e.default.split(/(?=^#{1,2} )/m)){let e=t.match(/^## (.+)$/m)?.[1];e&&s.set(e,t.trim())}s.set(`Configuration`,t.default),s.set(`Globals`,`\`\`\`ts
${ro}
\`\`\``),s.set(`Registries`,"Callable as `await Controllers.X.open()` / `await Services.X.method()`:\n\n"),s.set(`PackedGraph`,`\`\`\`ts
${n.default}
\`\`\``),s.set(`Operations`,`Operations for \`propose_change\`, with argument types:
\`\`\`ts
${io}
\`\`\`

The types they name:
\`\`\`ts
${ao}
\`\`\``),s.set(`Emblems`,es(r)),s.set(`Meanings`,_o(i,a));let c=u.mapCommands.filter(u.isLinkable).map(({id:e,name:t})=>`${e}: ${t}`);return s.set(`Commands`,`Command ids for \`[label](command:id)\` links, as \`id: name\`:
${c.join(`
`)}`),new Map([...s].map(([e,t])=>[e.toLowerCase(),{title:e,text:t}]))}var po=[...ao.matchAll(/^(?:type|interface|const) (\w+)/gm)].map(e=>e[1]);function mo(e){let t=e.match(/^operations\s*:(.+)$/i)?.[1].split(/[\s,]+/).filter(Boolean);if(!t?.length)return;let n=t.map(e=>`${e.toLowerCase()}.`),r=io.split(`
`).filter(e=>n.some(t=>e.toLowerCase().startsWith(t)));if(!r.length)return;let i=r.join(`
`);return{title:e,text:`Operations for \`propose_change\`:
\`\`\`ts
${i}
\`\`\`${po.some(e=>RegExp(`\\b${e}\\b`).test(i))?`

The types they name:
\`\`\`ts
${ao}
\`\`\``:``}`}}async function ho(e){let t=e.match(/^styles\s*(?::(.*))?$/i);if(!t)return;let{styleFields:n,styleOverview:r}=await o(async()=>{let{styleFields:e,styleOverview:t}=await import(`./style-reference-C0mREKFz.js`);return{styleFields:e,styleOverview:t}},__vite__mapDeps([44,45,3,1,4,5,7,2,6,8,9,10,11,12,13,14,15,16,17,18,46,47,32,33,34,20,21,22,23,24,25,26,27,28,29,36,43,42,48,39,31,35,37,38,40,41,49,50,51,52,53,54,55,56,57,0,19,30,58,59,60,61,62,63,64]),import.meta.url),i=t[1]?.split(/[\s,]+/).filter(Boolean);return{title:e,text:i?.length?n(i):r()}}async function go(e){lo??=await fo();let t=await Promise.all(e.map(e=>ho(e.trim()))),n=e.map((e,n)=>t[n]??mo(e.trim())??lo.get(e.replace(/\(.*\)/,``).trim().toLowerCase())),r=n.flatMap(e=>e?.text??[]),i=e.filter((e,t)=>!n[t]);return i.length&&r.push(`Unknown topics: ${i.join(`, `)}. Available: ${[...lo.values()].map(e=>e.title).join(`, `)}, "Operations: <Model>, <Model>", Styles, "Styles: <element>, <element>"`),r.join(`

`)}function _o({PATTERNS:e,kindsOf:t},{conceptsOf:n}){let r=[`settlement`,`generic`,`modifier`,`numeral`,`land`];return[`A meaning is a pattern, a colon and its words: "owner-generic: ~Eadric, town" (Eadric's Town), "modifier-generic: three, tower" (Three Towers), "generic-of: mouth, ~Exe" (Mouth of Exe), "proper: ~Aldwick" (a proper name). A word is one of the lists below; a proper name starts with ~. A root is always a proper name. No other word is accepted. A proper name may say what it means in other words after "=": "proper: ~Drakmor = Where the dragon fell".`,`Patterns and their slots (root-land and modifier-land are for states, provinces and continents; their generic is a land):`,...Object.entries(e).map(([e,{slots:t}])=>`- ${e}: ${t.join(`, `)}`),...[`modifier`,`generic`,`settlement`].map(e=>`A ${e} slot takes a word of these kinds: ${t(`compound`,e).join(`, `)}.`),`Words by kind:`,...r.map(e=>`- ${e}: ${n(e).join(`, `)}`)].join(`
`)}function es({charges:e,divisions:t,lineWeights:n,ordinaries:r,shields:i,tinctures:a}){let o=e=>Object.keys(e).join(`, `),s=e,c=Object.keys(e.types).filter(e=>s[e]);return["Heraldic emblems for `Emblems.set`, in the generator's vocabulary (the `Emblem` type is in the Operations topic).",`Tinctures. Metals: ${o(a.metals)}. Colours: ${o(a.colours)}. Stains: ${o(a.stains)}.`,`Patterns fill a tincture slot as "pattern-tincture-tincture", such as "vair-argent-azure": ${o(a.patterns)}; "semy_of_<charge>-or-gules" strews a charge.`,`Divisions (\`division.division\`): ${o(t.variants)}.`,`Ordinaries that take a \`line\`: ${o(r.lined)}. Straight ordinaries: ${o(r.straight)}.`,`Lines: ${o(n)}.`,`Shields (\`shield\`): ${Object.keys(i.types).flatMap(e=>Object.keys(i[e]??{})).join(`, `)}.`,"Charge positions (`p`, one letter per copy): a b c / d e f / g h i are the 3×3 grid from the top left; e is the center; j k l / m n o a tighter grid above and below it; p q left and right of the center; y the top left corner, z the base; A–L around the border.",`Charges by category:`,...c.map(e=>`- ${e}: ${o(s[e])}`)].join(`
`)}var ts=3,ns=2500,rs=new Set([`_Footer`,`Home`,`Changelog`,`Dependencies`]),is=new Set(`the and for how can what why does with from that this are not you your into there their have has get make map use way any all its was will where when which who also than then them they just only some more like want do my me is it to of in on an or be`.split(` `)),as=null,os=Object.assign({"../../../../docs/wiki/Advanced-options.md":()=>o(()=>import(`./Advanced-options-DxeUOEDW.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Assistant.md":()=>o(()=>import(`./Assistant-D_g3e083.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Battle-Simulator.md":()=>o(()=>import(`./Battle-Simulator-djzCxr0p.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Changelog.md":()=>o(()=>import(`./Changelog-D4h9CqhR.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Chronicle.md":()=>o(()=>import(`./Chronicle-BrE09noq.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Climate.md":()=>o(()=>import(`./Climate-Cs8w__2_.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Coastline-Editor.md":()=>o(()=>import(`./Coastline-Editor-By3uEgD5.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Culture-sets.md":()=>o(()=>import(`./Culture-sets-oduH_LM7.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Culture-types.md":()=>o(()=>import(`./Culture-types-vuuAFWHR.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Data-import.md":()=>o(()=>import(`./Data-import-BS4L0z5R.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Dependencies.md":()=>o(()=>import(`./Dependencies-Dpt3ysrM.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Development.md":()=>o(()=>import(`./Development-CoEAi1Mt.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Economy.md":()=>o(()=>import(`./Economy-CZbTOFx1.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Emblems.md":()=>o(()=>import(`./Emblems-CwG4W3zg.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/GIS-data-export.md":()=>o(()=>import(`./GIS-data-export-BC98XCp8.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Geographical-Features-Overview.md":()=>o(()=>import(`./Geographical-Features-Overview-CdHvki_h.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Heightmap-customization.md":()=>o(()=>import(`./Heightmap-customization-X4HE1tRU.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Heightmap-image-overlay.md":()=>o(()=>import(`./Heightmap-image-overlay-DrFCjdsw.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Heightmap-template-editor.md":()=>o(()=>import(`./Heightmap-template-editor-Dy3ZRcdZ.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Home.md":()=>o(()=>import(`./Home-DXXAqkTH.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Hotkeys.md":()=>o(()=>import(`./Hotkeys-R8IM0cNs.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Icons.md":()=>o(()=>import(`./Icons-BkM6eRZn.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Install-with-Nix.md":()=>o(()=>import(`./Install-with-Nix-DyyKMmMl.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Journeys.md":()=>o(()=>import(`./Journeys-CYRbQVdj.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Knowledge Base.md":()=>o(()=>import(`./Knowledge Base-DFxtOgWJ.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Map-embellishments.md":()=>o(()=>import(`./Map-embellishments-CSdatms7.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Markers.md":()=>o(()=>import(`./Markers-PNqdas2L.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Military-Forces.md":()=>o(()=>import(`./Military-Forces-Dc737-vN.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Names.md":()=>o(()=>import(`./Names-D300BMUI.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Ollama-text-generation.md":()=>o(()=>import(`./Ollama-text-generation-DP-WeU7w.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Omnibar.md":()=>o(()=>import(`./Omnibar-xZanHWOb.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Performance-settings.md":()=>o(()=>import(`./Performance-settings-DguNxvMG.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Policy.md":()=>o(()=>import(`./Policy-CQh8hApH.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Q&A.md":()=>o(()=>import(`./Q_A-Bpu4Qb4O.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Quick-Start-Tutorial.md":()=>o(()=>import(`./Quick-Start-Tutorial-D5_TqjTF.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Reporting-bugs-and-ideas.md":()=>o(()=>import(`./Reporting-bugs-and-ideas-CJDEmQvV.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/River-Editor.md":()=>o(()=>import(`./River-Editor-Bdqzmrq6.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Run-FMG-locally.md":()=>o(()=>import(`./Run-FMG-locally-DCjn9mNi.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Scale-and-distance.md":()=>o(()=>import(`./Scale-and-distance-BruyH_Yy.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/URL-parameters.md":()=>o(()=>import(`./URL-parameters-Bbj7Po6E.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/User-Interface.md":()=>o(()=>import(`./User-Interface-C4ePG2AR.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Working-offline.md":()=>o(()=>import(`./Working-offline-BjcPaP9y.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/Wrap-Tool.md":()=>o(()=>import(`./Wrap-Tool-CvixOv1C.js`).then(e=>e.default),[],import.meta.url),"../../../../docs/wiki/_Footer.md":()=>o(()=>import(`./Footer-CoCNk46l.js`).then(e=>e.default),[],import.meta.url)}),ss=e=>e.match(/([^/]+)\.md$/)[1],cs=Object.keys(os).map(ss).filter(e=>!rs.has(e)),ls=e=>(e.toLowerCase().match(/[a-z0-9]+/g)??[]).filter(e=>e.length>1&&!is.has(e)).map(e=>e.length>3?e.replace(/(?:es|s)$/,``):e);async function us(){return(await Promise.all(Object.entries(os).map(async([e,t])=>[ss(e),await t()]))).flatMap(([e,t])=>rs.has(e)?[]:ds(e,t))}function ds(e,t){let n=e.replace(/-/g,` `),r=e===`Knowledge Base`;return t.split(/(?=^#{2,3} )/m).flatMap(e=>{let t=e.match(/^#{2,3} (.+)$/m)?.[1];if(r&&!t)return[];let i=r?t:t?`${n} › ${t}`:n,a=t?e.replace(/^#{2,3} .+$/m,``).trim():e.trim();return a?[{heading:i,text:`### ${i}

${a}`,headingTerms:new Set(ls(i)),bodyTerms:new Set(ls(a))}]:[]})}var fs=e=>e.length<=ns?e:`${e.slice(0,ns)}
… (cut: pass the heading as the query to read it all)`;async function ps(e){as??=await us();let t=as.find(t=>t.heading===e.trim());if(t)return t.text;let n=[...new Set(ls(e))],r=as.map(e=>({section:e,score:n.reduce((t,n)=>t+(e.headingTerms.has(n)?3:0)+ +!!e.bodyTerms.has(n),0)})).filter(({score:e})=>e>0).sort((e,t)=>t.score-e.score);if(!r.length)return`No help sections match "${e}". Try other words.`;let i=r.slice(0,ts).map(({section:e})=>fs(e.text)),a=r.slice(ts,9).map(({section:e})=>`- ${e.heading}`);return a.length&&i.push(`Other matches (pass a heading as the query to read it):
${a.join(`
`)}`),i.join(`

`)}var ms=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[],hs=[{status:`Reading help`,definition:{name:`read_help`,description:`Search the Knowledge Base for how to use the generator. Returns the best-matching sections and other matching headings; pass a heading to read that section.`,input_schema:{type:`object`,properties:{query:{type:`string`}},required:[`query`]}},handle:async e=>({content:await ps(String(e.query??``))})},{status:`Reading docs`,definition:{name:`read_docs`,description:`Read reference docs by topic: data-model sections, Configuration, Globals, Registries, PackedGraph, Operations, Commands, Styles (elements and choices), "Styles: ocean, labels" (their paths and values).`,input_schema:{type:`object`,properties:{topics:{type:`array`,items:{type:`string`}}},required:[`topics`]}},handle:async e=>({content:await go(ms(e.topics))})}],gs=30,_s=32e3,ec=`[Earlier tool result shortened]`,tc=1e3,nc=`[The image is not available: this model cannot see images]`,rc=`[The user attached an image, but this model cannot see images. Tell the user; never guess it from the map]`,ic=`The user attached these images to the question:`,ac=`This model cannot see images, so it answered without yours. Connect a model with vision to ask about images.`,oc=/image|vision|multimodal/i,sc=/^(read|view)_/,cc=`Your reply was cut off at the output limit. Think briefly and keep calls small: split a large batch into several propose_change calls.`,lc=/\bI(?:'ve| have)? (?:proposed|prepared|submitted)\b|\b(?:proposal|batch|card)\b[^.\n]{0,40}\b(?:is waiting|waiting for|pending|above)\b/i,uc=/\bproposed nothing\b|\bnothing (?:to propose|proposed)\b/i,dc=`Your answer says something was proposed, but no propose_change call succeeded in this question, so the user sees no card. Call propose_change now, or say plainly that nothing was proposed.`;async function fc(e,t,r,i,{tools:a,context:o,onStatus:s,onReasoning:c,images:l=[]}){let u=[...hs,...a],d=u.map(e=>e.definition),f=new Map(u.map(e=>[e.definition.name,e]));r(l.length?{kind:`question`,text:t,images:l}:{kind:`question`,text:t});let p=e.messages.length,ee=p,m=``,h=``,g=``,_=!1,te=!1,v=[],y=``,ne=c&&(e=>{y=e,c([...v,y].join(`

`))}),re=()=>{v.length&&r({kind:`reasoning`,text:v.join(`

`)}),v=[]};try{for(let t of pc(e.messages.slice(0,p)))t.content=ec;gc(e.messages.slice(0,p));for(let a=0;a<gs;a++){i.throwIfAborted(),s?.(a?`Thinking · step ${a+1}`:`Thinking`);let c=await o();i.throwIfAborted(),a?c!==m&&e.messages.at(-1).content.push({type:`text`,text:c}):e.messages.push({role:`user`,content:[{type:`text`,text:c},...l.length?[{type:`text`,text:ic},...l.map(ie)]:[],...t?[{type:`text`,text:t}]:[]]}),m=c,hc(e.messages.slice(p));let u={...ae(),system:co,messages:e.messages,tools:d,signal:i,onReasoning:ne},b=await de(u).catch(t=>{let a=!i.aborted&&oc.test(n(t))&&_c(e.messages);if(!a)throw t;return a===`attached`&&r({kind:`notice`,text:ac}),de(u)});if(i.aborted)throw i.reason;e.usage.input+=b.usage.input,e.usage.output+=b.usage.output,e.usage.cached+=b.usage.cached,b.reasoning&&v.push(b.reasoning),y=``,b.content.length&&e.messages.push({role:`assistant`,content:b.content});let x=b.content.filter(e=>e.type===`text`).map(e=>e.text).join(`

`).trim(),S=b.content.filter(e=>e.type===`tool_use`);if(!S.length&&b.truncated){e.messages.push({role:`user`,content:[{type:`text`,text:cc}]});continue}if(!S.length){if(g+=x,re(),(x||h)&&r({kind:`answer`,text:x||h}),!te&&f.has(`propose_change`)&&!_&&lc.test(g)&&!uc.test(g)){te=!0,h=``,e.messages.push({role:`user`,content:[{type:`text`,text:dc}]});continue}!x&&!h&&r({kind:`notice`,text:`The model ended without an answer. Ask again.`});return}let se=[],ce=[];for(let e of S){let t=f.get(e.name);i.aborted||s?.(t?.status??`Working`);let r=i.aborted?{content:`Cancelled before this tool ran.`,isError:!0}:`invalidArguments`in e.input?{content:String(e.input[oe]),isError:!0}:t?await t.handle(e.input).catch(e=>({content:n(e),isError:!0})):{content:`Unknown tool ${e.name}. Available: ${[...f.keys()].join(`, `)}`,isError:!0};r.item&&ce.push(r.item),se.push({type:`tool_result`,tool_use_id:e.id,content:r.content,is_error:r.isError??!1})}x&&(S.every(e=>sc.test(e.name))||se.some(e=>e.is_error))?h=x:x&&(g+=x,re(),r({kind:`answer`,text:x}),h=``),ce.some(e=>e.kind===`proposal`)&&(_=!0);for(let e of ce)r(e);e.messages.push({role:`user`,content:se}),ee=e.messages.length,i.throwIfAborted()}re(),r({kind:`notice`,text:`Stopped after ${gs} steps. Ask again to continue.`})}catch(t){throw y&&v.push(y),re(),e.messages.splice(ee),t}}var pc=e=>e.flatMap(e=>e.content.filter(e=>e.type===`tool_result`)),mc=({content:e})=>typeof e==`string`?e.length:e.reduce((e,t)=>e+(t.type===`text`?t.text.length:tc),0);function hc(e){let t=pc(e),n=pc(e.slice(-1)).length,r=t.reduce((e,t)=>e+mc(t),0);for(let i of t.slice(0,t.length-n)){if(r<=_s)return;i.content!==ec&&(r-=mc(i)-31,i.content=ec,gc(e))}}function gc(e){for(let t of e)t.content=t.content.filter(e=>e.type!==`thinking`&&e.type!==`redacted_thinking`)}function _c(e){let t=!1;for(let n of e)n.content=n.content.map(e=>e.type===`image`?(t=`attached`,{type:`text`,text:rc}):e);for(let n of pc(e))typeof n.content!=`string`&&(n.content=n.content.map(e=>e.type===`image`?(t||=`tool`,{type:`text`,text:nc}):e));return t&&gc(e),t}var el=1568,tl=2e7,nl={read:async function(e){if(e.size>tl)throw Error(r(`The image is over {{size}}`,{size:`20 MB`}));let t=await createImageBitmap(e).catch(()=>{throw Error(r(`The pasted file cannot be read as an image`))}),n=Math.min(1,el/Math.max(t.width,t.height)),i=document.createElement(`canvas`);i.width=Math.max(1,Math.round(t.width*n)),i.height=Math.max(1,Math.round(t.height*n));let a=i.getContext(`2d`);return a.fillStyle=`#fff`,a.fillRect(0,0,i.width,i.height),a.drawImage(t,0,0,i.width,i.height),t.close(),i.toDataURL(`image/jpeg`,.85)}},rl={anthropic:{include:/^claude/},gemini:{include:/^gemini-/,exclude:/embed|image|audio|tts|live|robotics|computer-use/},openai:{include:/^(gpt|o\d)/,exclude:/audio|realtime|image|tts|embed|whisper|moderation|transcribe|dall|gpt-6-astra/},mistral:{exclude:/embed|moderation|ocr|voxtral|transcribe/},qwen:{include:/^qwen/,exclude:/embed|ocr|audio|tts|asr|image|video|omni|vl|mt/},deepseek:{include:/^deepseek/}};async function il(e,t,n=``,r){return function(e,t){let n=rl[e];return n?t.filter(e=>(!n.include||n.include.test(e))&&!n.exclude?.test(e)):t}(e,await al(e,t,n,r))}async function al(e,t,n,r){if(e===`qwen`)return ol(t,r);let i=await fetch(function(e,t){return e===`anthropic`?`https://api.anthropic.com/v1/models?limit=1000`:`${re(e,t)}/models`}(e,n),{headers:sl(e,t),signal:r});if(!i.ok)throw Error(await S(i));return((await i.json()).data??[]).map(e=>e.id)}async function ol(e,t){let n=[];for(let r=1;;r++){let i=`https://dashscope-intl.aliyuncs.com/api/v1/models?providers=qwen&features=function-calling&page_no=${r}&page_size=100`,a=await fetch(i,{headers:sl(`qwen`,e),signal:t});if(!a.ok)throw Error(await S(a));let o=await a.json(),s=o.output?.models??[];if(n.push(...s.map(e=>e.model)),!s.length||n.length>=(o.output?.total??n.length))return n}}var sl=(e,t)=>e===`anthropic`?ne(t):x(t),cl=new class{timer=null;discovery=null;wire(){T(`assistantProvider`).addEventListener(`change`,()=>this.fillProvider()),T(`assistantApiKey`).addEventListener(`input`,()=>this.scheduleDiscovery()),T(`assistantLocalUrl`).addEventListener(`input`,()=>this.scheduleDiscovery())}fill(){let e=ae();T(`assistantProvider`).value=e.provider,this.input(`assistantLocalUrl`).value=e.localUrl,T(`assistantDisconnect`).hidden=!ce(),this.fillProvider()}cancelDiscovery(){this.discovery?.abort(),this.discovery=null,this.timer&&clearTimeout(this.timer),this.timer=null}save(){let e=this.provider.id,t=e===`local`,n=this.input(`assistantModel`).value.trim(),i=this.input(`assistantApiKey`).value.trim();return!n||!t&&!i?(T(`assistantDiscoveryError`).textContent=r(t?`Enter a model name.`:`Enter a model and API key.`),!1):(b({provider:e,model:n,key:t?``:i,localUrl:this.input(`assistantLocalUrl`).value.trim()||ae().localUrl}),!0)}get provider(){return se(T(`assistantProvider`).value)??y}input(e){return T(e)}setModels(e){T(`assistantModels`).replaceChildren(...e.map(e=>new Option(e)))}fillProvider(){let e=this.provider,t=e.id===`local`,n=ae(e.id);this.input(`assistantModel`).value=n.model,this.input(`assistantApiKey`).value=n.key,T(`assistantModelLabel`).textContent=t?`Model name`:`Model`,T(`assistantKeyLink`).href=e.keyLink;for(let e of T(`assistantKey`).querySelectorAll(`[data-remote]`))e.hidden=t;for(let e of T(`assistantKey`).querySelectorAll(`[data-local]`))e.hidden=!t;this.setModels(e.fallbackModel?[e.fallbackModel]:[]),this.discover()}scheduleDiscovery(){this.cancelDiscovery(),T(`assistantDiscoveryError`).textContent=``,this.setModels([]),this.timer=setTimeout(()=>void this.discover(),350)}async discover(){let e=this.provider,t=this.input(`assistantApiKey`).value.trim(),r=this.input(`assistantLocalUrl`).value.trim();this.discovery?.abort(),this.discovery=new AbortController;let{signal:i}=this.discovery,a=T(`assistantDiscoveryError`);if(a.textContent=``,e.id!==`local`&&!t)return this.setModels([]);try{let n=await il(e.id,t,r,i);i.aborted||this.setModels(n)}catch(e){i.aborted||(a.textContent=n(e))}}},ll=8e3,ul=200,dl=50,fl=500,pl=4,ml=()=>{let e=globalThis.FMG??{},t=Object.keys(e);return[t,t.map(t=>e[t])]},hl=Object.getPrototypeOf(async()=>{}).constructor;async function gl(e,t={}){let n=[],r=ou(n),i=performance.now();try{let[r,a]=ml();return{ok:!0,value:au(await new hl(...r,`describe`,...Object.keys(t),e)(...a,tu,...Object.values(t))),logs:n,ms:_l(i)}}catch(e){let t=e instanceof Error?e:Error(String(e)),r=(t.stack??``).split(`
`).slice(0,pl).join(`
`);return{ok:!1,value:``,logs:n,error:{message:t.message,stack:r},ms:_l(i)}}finally{r()}}var _l=e=>Math.round(performance.now()-e),eu=e=>ArrayBuffer.isView(e)?e:void 0;function tu(e){if(typeof e==`string`)try{let[t,n]=ml();return{path:e,...ru(Function(...t,`return (${e})`)(...n)),...nu(/^styles\b/.test(e))}}catch{}return{...ru(e),...nu(e===globalThis.styles)}}var nu=e=>e?{hint:`read_docs(["Styles"]) lists the elements and choices, ["Styles: ocean"] every path and value`}:{};function ru(e){if(e===null)return{type:`null`};if(e===void 0)return{type:`undefined`};let t=eu(e);if(t)return{type:t.constructor.name,length:t.length,sample:Array.from(t.slice(0,5))};if(Array.isArray(e))return{type:`Array`,length:e.length,sample:e.slice(0,3).map(iu)};if(typeof e==`function`)return{type:`function`,name:e.name||`anonymous`,arity:e.length};if(typeof e==`object`){let t=e,n={};for(let e of Object.keys(t))n[e]=iu(t[e]);let r={type:t.constructor?.name??`object`,keys:n},i=function(e){let t=Object.getPrototypeOf(e);return!t||t===Object.prototype?[]:Object.getOwnPropertyNames(t).filter(e=>e!==`constructor`)}(t);return i.length&&(r.methods=i),r}return{type:typeof e,value:e}}function iu(e){if(e===null)return`null`;let t=eu(e);if(t)return`${t.constructor.name}(${t.length})`;if(Array.isArray(e))return`Array(${e.length})`;if(typeof e==`string`)return`string(${e.length})`;if(typeof e==`object`){let t=Object.keys(e);return`object{${t.slice(0,5).join(`, `)}${t.length>5?`, …`:``}}`}return typeof e}function au(e,t=ll){if(e===void 0)return`undefined`;let r=new WeakSet,i=(e,t)=>{if(typeof t==`function`)return`[Function ${t.name||`anonymous`}]`;if(typeof t==`bigint`)return String(t);let n=eu(t);if(n){let e=Array.from(n.slice(0,10)).join(`, `);return`[${n.constructor.name}(${n.length}) ${e}${n.length>10?`, …`:``}]`}if(t instanceof Set)return{Set:[...t].slice(0,ul)};if(t instanceof Map)return{Map:[...t.entries()].slice(0,ul)};if(t&&typeof t==`object`){if(typeof t.nodeType==`number`)return`[Node ${t.nodeName??`?`}]`;if(r.has(t))return`[Circular]`;if(r.add(t),Array.isArray(t)&&t.length>ul)return[...t.slice(0,ul),`… ${t.length-ul} more items`]}return t},a;try{a=JSON.stringify(e,i,1)??String(e)}catch(e){a=`[unserializable: ${n(e)}]`}return a.length<=t?a:`${a.slice(0,t)}
… truncated, ${a.length-t} more characters. Return less data.`}function ou(e){let t=[`log`,`info`,`warn`,`error`],n=t.map(e=>console[e]);return t.forEach((t,r)=>{console[t]=(...i)=>{if(e.length<dl){let n=i.map(e=>typeof e==`object`?au(e,fl):String(e)).join(` `);e.push(t===`log`?n:`[${t}] ${n}`)}n[r].apply(console,i)}}),()=>t.forEach((e,t)=>{console[e]=n[t]})}var su=[`states`,`borders`,`provinces`,`burgIcons`,`labels`,`military`,`emblems`],cu=[`provinces`,`borders`,`labels`,`emblems`],k={burg:{label:r(`Burg`),layers:[`burgIcons`,`labels`],references:`burg`},state:{label:r(`State`),layers:su,references:`state`},province:{label:r(`Province`),layers:cu,references:`province`},culture:{label:r(`Culture`),layers:[`cultures`],references:`culture`},religion:{label:r(`Religion`),layers:[`religions`],references:`religion`},biome:{label:r(`Biome`),layers:[`biomes`],references:`biome`},temp:{label:r(`Temperature`),layers:[`temperature`]},prec:{label:r(`Precipitation`),layers:[`precipitation`]},pop:{label:r(`Rural population`),layers:[`population`]},development:{label:r(`Development`),layers:[]},r:{label:r(`River`),layers:[`rivers`],references:`river`},fl:{label:r(`Water flux`),layers:[`rivers`]},conf:{label:r(`Confluence`),layers:[`rivers`]},routes:{label:r(`Route links`),layers:[`routes`]}},lu=[`burgIcons`,`labels`,`emblems`,`population`],uu={name:[`labels`],fullName:[`labels`],formName:[`labels`],form:[`labels`]},du={burg:{"":[...lu,`goods`],...uu,group:[`burgIcons`,`labels`],capital:[`burgIcons`,`labels`],port:[`burgIcons`],x:lu,y:lu,population:[`population`],production:[`goods`]},state:{"":su,...uu,color:[`states`,`military`],military:[`military`]},province:{"":cu,...uu,name:[`provinces`,`labels`],color:[`provinces`],center:[`emblems`]},culture:{"":[`cultures`],color:[`cultures`]},religion:{"":[`religions`],color:[`religions`]},biome:{"":[`biomes`],color:[`biomes`]},river:{"":[`rivers`,`labels`],name:[`labels`],type:[`labels`],group:[`rivers`],sourceWidth:[`rivers`],widthFactor:[`rivers`],cells:[`rivers`,`labels`]},route:{"*":[`routes`,`labels`,`trade`]},feature:{group:[`lakes`],coastline:[`landmass`,`coastline`,`lakes`,`relief`]},zone:{"*":[`zones`]},marker:{"*":[`markers`]},addedLabel:{"*":[`labels`]},journey:{"*":[`journeys`]},good:{icon:[`goods`],color:[`goods`]},market:{"*":[`markets`]}},fu=[`winds`,`currents`,`temperature`,`precipitation`],pu=[`temperature`,`precipitation`,`winds`,`currents`,`koppen`],mu={label:[`labels`],coa:[`emblems`],note:[],lock:[]};function hu({key:e,field:t}){let n=e.split(`:`)[0];if(n===`cells`)return k[t]?.layers??[];if(n===`deals`)return[`goods`,`trade`];if(n===`climate`)return pu;if(n===`lore`)return t===`calendar.month`||t===`calendar.day`?fu:[];let r=du[n];if(!r)return[];let i=t.split(`.`)[0];return i===`removed`||!i?r[``]??r[`*`]??[]:r[i]??mu[i]??r[`*`]??[]}function gu(e){return[...new Set(e.flatMap(hu))]}var _u=e=>typeof e==`object`&&!!e&&!ArrayBuffer.isView(e),ed=new Set([`name`,`meaning`,`removed`]),td=new Set([`meaning`]),A=(e,t)=>e===t||JSON.stringify(e)===JSON.stringify(t);function nd(e,t){for(let n=e.length-t.length;n>=0;n--)if(t.every((t,r)=>A(e[n+r],t)))return n;return-1}var j=class e{rows;static CELLS=`cells`;static LORE=`lore`;static STYLE=`style`;static CLIMATE=`climate`;static DEALS=`deals`;addedOrRemoved;constructor(e){this.rows=e,this.addedOrRemoved=new Set(e.filter(e=>!e.field||e.field===`removed`).map(e=>e.key))}static record(t,n){return[...e.entityRows(t,n),...e.cellRows(t,n),...e.dealRows(t,n),...e.recordRows(e.LORE,t,n),...e.recordRows(e.STYLE,t,n),...e.recordRows(e.CLIMATE,t,n)]}get keys(){return new Set(this.rows.map(e=>e.key))}get renamed(){return new Set(this.rows.filter(({field:e})=>!e||ed.has(e)).map(e=>e.key))}get layers(){return gu(this.rows)}get stylePaths(){return this.rows.filter(t=>t.key===e.STYLE).map(e=>e.field.split(`.`))}matches(e,t){let n=t===`before`?`after`:`before`,r=new Set(this.rows.filter(e=>!e.field&&e[n]===void 0).map(e=>e.key));return this.rows.every(n=>{if(!this.rowMatches(e,n,t))return!1;if(n.field||!r.has(n.key))return!0;let{list:i,indexed:a,i:o}=e.find(n.key),s=n.key.split(`:`)[0];return!a||i.every(e=>!E.isItem(e)||e.i<=o||r.has(`${s}:${e.i}`))})}keepsReferencesIntact(t,n){let r=this.addedOrRemoved.size?this.writtenDraft(t,n):t,i=[...this.keys].filter(t=>t!==e.CELLS&&t!==e.DEALS&&!e.isRecord(t)).filter(e=>!r.exists(e));return!i.some(e=>!this.addedOrRemoved.has(e))&&this.pointsOnlyAtExisting(r,n)&&this.nothingPointsAt(r,new Set(i))}writeTo(e,t){let n=t===`after`?this.rows:[...this.rows].reverse();for(let r of n)this.writeRow(e,r,t)}static entityRows(t,n){let r=[],i=(e,t)=>new Map((e.items(t)??[]).filter(E.isItem).map(e=>[e.i,e]));for(let{type:a,field:o,indexed:s}of C.collections()){let[c,l]=[i(t,o),i(n,o)];for(let i of new Set([...c.keys(),...l.keys()])){let u=`${a}:${i}`,[d,f]=[c.get(i),l.get(i)];if(d&&f){for(let t of e.diff(d,f))r.push({key:u,...t});continue}let p={key:u,field:``,before:structuredClone(d),after:f};if(!s){let e=(d?t:n).items(o),r=e.slice(e.indexOf(d??f)+1).filter(E.isItem);p.nextId=(d?r[0]:r.find(e=>c.has(e.i)))?.i??null}r.push(p)}}return r}static cellRows(t,n){let r=[];for(let i of Object.keys(k)){let[a,o]=[t.cells(i),n.cells(i)??{}];if(!a)continue;let s={},c={},l=ArrayBuffer.isView(a)?Array.from(a,(e,t)=>t):[...new Set([...Object.keys(a),...Object.keys(o)])].map(Number);for(let e of l)A(a[e],o[e])||(s[e]=structuredClone(a[e]),c[e]=o[e]);Object.keys(c).length&&r.push({key:e.CELLS,field:i,before:s,after:c})}return r}static dealRows(t,n){let[r,i]=[t.pack.deals,n.pack.deals];if(!r||!i||r.length===i.length)return[];let a=0,o=r.flatMap((e,t)=>A(e,i[a])?(a++,[]):[[t,structuredClone(e)]]);return[{key:e.DEALS,field:`pruned`,before:o,after:[]}]}static recordRows(t,n,r){let[i,a]=[e.recordOf(n,t),e.recordOf(r,t)];return i?e.diff(i,a).map(e=>({key:t,...e})):[]}static isRecord(e){return rd.has(e)}static recordOf(t,n){return n===e.CLIMATE?t.climate:n===e.LORE?t.lore:t.styles}static diff(t,n,r=[]){return Array.isArray(t)&&Array.isArray(n)&&n.length>t.length&&t.every((e,t)=>A(e,n[t]))?[{field:r.join(`.`),after:n.slice(t.length),append:!0}]:_u(t)&&_u(n)&&!td.has(r.join(`.`))&&Array.isArray(t)===Array.isArray(n)&&(!Array.isArray(t)||t.length===n.length)?[...new Set([...Object.keys(t),...Object.keys(n)])].flatMap(i=>e.diff(t[i],n[i],[...r,i])):A(t,n)?[]:[{field:r.join(`.`),before:structuredClone(t),after:n}]}rowMatches(t,n,r){let i=n[r];if(n.key===e.DEALS){let e=n.before,i=t.pack.deals??[];if(r===`before`)return e.every(([e,t])=>A(i[e],t));let a=new Set(e.map(([,e])=>JSON.stringify(e)));return!i.some(e=>a.has(JSON.stringify(e)))}if(n.key===e.CELLS){let e=t.cells(n.field);return!!e&&Object.entries(i).every(([t,n])=>A(e[+t],n))}let a=e.isRecord(n.key)?void 0:t.find(n.key),o=e.isRecord(n.key)?e.recordOf(t,n.key):a?.item;if(!n.field)return!!a&&A(o,i);if(!o)return!1;let s=n.field.split(`.`).reduce((e,t)=>_u(e)?e[t]:void 0,o);return n.append?Array.isArray(s)&&(r===`before`||nd(s,i)>=0):A(s,i)}writtenDraft(e,t){let n=e.draft();return this.writeTo(n,t),n}pointsOnlyAtExisting(t,n){let r=e=>t.exists(e);return this.rows.every(i=>{let a=i[n];if(e.isRecord(i.key)||i.key===e.DEALS)return!0;if(i.key===e.CELLS)return Object.values(a).every(t=>e.everyId(k[i.field]?.references,t,r));if(!t.exists(i.key))return!0;let o=i.key.split(`:`)[0];return(i.field?[[i.field.split(`.`)[0],a]]:Object.entries(a)).every(([t,n])=>e.everyId(C.referenceType(o,t),n,r))})}nothingPointsAt(t,n){if(!n.size)return!0;let r=e=>!n.has(e);for(let{field:n,references:i={}}of C.collections()){let a=Object.entries(i);if(a.length){for(let i of t.items(n)??[])if(E.isItem(i)&&!i.removed&&!a.every(([t,n])=>e.everyId(n,i[t],r)))return!1}}return Object.entries(k).every(([n,{references:i}])=>!i||Object.values(t.cells(n)??{}).every(t=>e.everyId(i,t,r)))}static everyId(t,n,r){return t?Array.isArray(n)?n.every(n=>e.everyId(t,n,r)):!n||typeof n!=`number`||r(`${t}:${n}`):!0}writeRow(t,n,r){let i=n[r];if(n.key===e.DEALS){let e=n.before,i=[...t.pack.deals];if(r===`before`)for(let[t,n]of e)i.splice(t,0,structuredClone(n));else for(let[t]of[...e].reverse())i.splice(t,1);t.pack.deals=i;return}if(n.key===e.CELLS){let e=t.cells(n.field);for(let[t,n]of Object.entries(i))n===void 0?delete e[+t]:e[+t]=structuredClone(n);return}let{list:a,i:o,item:s}=e.isRecord(n.key)?{list:[],i:0,item:e.recordOf(t,n.key)}:t.find(n.key);if(!n.field){if(s&&a.splice(a.indexOf(s),1),i===void 0)return;let e=a.findIndex(e=>E.isItem(e)&&(n.nextId===void 0?e.i>o:e.i===n.nextId));a.splice(e<0?a.length:e,0,structuredClone(i));return}let c=n.field.split(`.`),l=c.pop(),u=s;for(let e of c)_u(u[e])||(u[e]={}),u=u[e];if(n.append){let[e,t]=[u[l],n.after];r===`after`?e.push(...structuredClone(t)):e.splice(nd(e,t),t.length)}else i===void 0?delete u[l]:u[l]=structuredClone(i)}},rd=new Set([j.LORE,j.STYLE,j.CLIMATE]),id=e=>!!e?.startsWith(`Climate.`),ad={apply:{from:`proposed`,expects:`before`,writes:`after`,to:`applied`},undo:{from:`applied`,expects:`after`,writes:`before`,to:`undone`},redo:{from:`undone`,expects:`before`,writes:`after`,to:`applied`}},M=new class{async prepare(e){let t=_t.all.map(({id:e})=>e).filter(t=>JSON.stringify(e)?.includes(`"${t}"`));await Promise.all([ga.preload(e),_t.load(t)])}propose(e,t,r,i){let a=this.parse(t);if(typeof a==`string`)return a;let o=E.live(),s=o.draft(),c,l;try{[c,l]=s.asLive(()=>{let e=[];a.forEach(({op:t,args:n},r)=>{e.push(no(t,this.resolve(n,e)));let i=!id(a[r+1]?.op);id(t)&&i&&!A(options.map.climate,o.climate)&&f()});let t=j.record(o,s);return[t,new Map(t.map(({key:e})=>[e,this.name(e)]))]})}catch(e){return n(e)}if(!c.length)return`These operations change nothing`;let u=c.find(e=>e.key===j.STYLE&&dr(e.field.split(`.`))===`regenerateRelief`);return u?`${u.field} regenerates every relief icon, which Undo cannot restore: the user changes it in the Style tab`:{number:r,mapId:i,summary:e,operations:a,change:c.map(e=>({...e,entity:this.label(e.key,l.get(e.key))})),state:`proposed`}}ready(e,t,n){let{from:r,expects:i}=ad[e];return t.state!==r||t.mapId!==n?!1:new j(t.change).matches(E.live(),i)}can(e,t,n){return this.ready(e,t,n)?new j(t.change).keepsReferencesIntact(E.live(),ad[e].writes):!1}run(e,t,n){if(!this.can(e,t,n))return!1;let r=new j(t.change);return r.writeTo(E.live(),ad[e].writes),t.state=ad[e].to,this.refresh(r),!0}discard(e){e.state===`proposed`&&(e.state=`discarded`)}parse(e){if(!Array.isArray(e)||!e.length)return`Propose at least one operation`;let t=[];for(let n of e){let{op:e,args:r=[]}=n??{};if(typeof e!=`string`||!to.has(e))return`Unknown operation ${JSON.stringify(e)}. Registered operations: ${[...to].join(`, `)}`;if(!Array.isArray(r))return`The args of ${e} must be a list, in the order of its parameters`;t.push({op:e,args:r})}return t}resolve(e,t){if(Array.isArray(e))return e.map(e=>this.resolve(e,t));if(typeof e!=`object`||!e||!Number.isInteger(e.result))return e;let{result:n,type:r,...i}=e;if(Object.keys(i).length||r!==void 0&&typeof r!=`string`)return e;if(n<0||n>=t.length)throw Error(`{ result: ${n} } must name an earlier operation of the batch, counted from 0`);if(t[n]===void 0)throw Error(`Operation ${n} returns nothing to refer to`);return r===void 0?t[n]:`${r}:${t[n]}`}name(e){let t=C.parseKey(e);return t?C.getName(t):``}label(e,t){if(e===j.LORE)return`Map lore`;if(e===j.STYLE)return`Style`;if(e===j.CLIMATE)return`Climate`;if(e===j.DEALS)return`Trade deals`;let n=C.parseKey(e);if(!n)return`Cells`;let{kind:r}=C.getDisplay(n),i=this.name(e)||t;return i?`${r}: ${i}`:r}refresh(t){_t.loadUsed(),nn.reload(),t.keys.has(j.CLIMATE)&&(ge.forget(),fr.generate(),dt.sync(),cr.draw(`ice`)),cr.draw(...t.layers),this.refreshStyle(t.stylePaths),me.markChanged(),rn.save(),l();for(let e of t.keys)this.refreshNameInputs(e);t.renamed.has(w(`nameEditor`)?.dataset.entity??``)&&rr.close(`nameEditor`),w(`notesEditor`)&&e.NotesEditor.refresh(),t.keys.has(j.LORE)&&w(`loreEditor`)&&e.LoreEditor.refresh(),t.keys.has(j.CLIMATE)&&w(`climateEditor`)&&e.ClimateEditor.refresh()}refreshStyle(t){if(!t.length)return;let n=new Set,r=!1;for(let e of t){let t=dr(e);e.includes(`attrs`)&&mr.writeAttr(e),e.at(-1)===`scheme`&&pr.ensure(ht(styles,e)),t===`zoom`&&(r=!0),t===`draw`&&cr.has(e[0])&&n.add(e[0])}cr.draw(...n),r&&hr.settle(),w(`styleForm`)?.childElementCount&&e.StyleEditor.refresh()}refreshNameInputs(t){let n=C.parseKey(t),r=n&&C.get(n);if(!n||!r)return;let i=r.name??``;if(n.type!==`state`){if(n.type===`province`){let e=w(`provinceFormEditorFull`);e&&w(`provinceFormEditor`)?.dataset.province===String(n.id)&&(e.value=r.fullName??i)}else{let r=w(`${n.type}Editor`),a=w(`${n.type}Name`);if(r?.dataset.entity!==t||!a)return;a instanceof HTMLInputElement?a.value=i:a.textContent=i,n.type===`burg`&&e.BurgEditor.refreshName()}}}},od=8,sd={proposed:`apply`,applied:`undo`,undone:`redo`},cd={fullName:r(`Full name`),"label.text":r(`Label`)},ld={apply:r(`Apply`),undo:r(`Undo`),redo:r(`Redo`)},ud={proposed:r(`Proposed`),applied:r(`Applied`),undone:r(`Undone`),discarded:r(`Discarded`)},dd=new Set([`treasury`,`pollTax`,`marketFee`]),fd=e=>e.replace(/^economy\./,``),pd=new Set([`pole`,`center`,`cells`,`neighbors`]),md={burg:[`group`,`population`,`port`,`capital`],state:[`form`,`culture`],province:[`state`,`burg`],culture:[`type`],religion:[`type`,`culture`],marker:[`type`]},hd={river:r(`Rivers`),feature:r(`Lakes`)},gd=new Set([`r`,`fl`,`conf`]),_d=new Set([`groups`,`attrs`,`options`]),ef=/^#[0-9a-f]{3,8}$/i,tf=e=>`${Math.abs(e)}°${e<0?`S`:`N`}`,N=(e,t)=>`${i(e)} ${t}${e===1?``:`s`}`,nf=new class{html(e,t,n){let{change:i,state:o}=e,c=this.displayRows(i),l=[];for(let e of c.slice(0,od)){let t=l.at(-1);t?.[0].key===e.key?t.push(e):l.push([e])}let u=c.length-od,d=`${l.map(e=>`<div class="assistantChangeEntity">
          <div class="assistantChangeName">${a(this.entityLabel(e[0]))}${this.entityIcon(e[0])}${this.wholeTag(e[0])}</div>
          ${e.map(e=>this.rowHtml(e)).join(``)}
        </div>`).join(``)}${u>0?`<div class="assistantChangeMore">… ${r(`{{more}} more`,{more:u})}</div>`:``}`,f=new Set(c.map(e=>e.key)).size,p=`${r(`Changes: {{changes}}`,{changes:c.length})}${f>1?` · ${r(`Entities: {{entities}}`,{entities:f})}`:``}`,ee=(e,n,r,i=!1)=>`<button type="button" class="assistantButton${i?` assistantPrimary`:``}" data-action="${e}" data-index="${t}" ${r?``:`disabled`}>${n}</button>`,m=sd[o],h=!!(m&&M.ready(m,e,n)),g=m?ee(m,h?ld[m]:r(`Changed since`),h,o===`proposed`):``,_=o===`proposed`;return`<div class="assistantItem assistantProposal ${o}">
      <div class="assistantProposalHeader">
        <span class="assistantProposalState">${ud[o]??s(o)}</span>
        <span class="assistantProposalSummary">${a(e.summary)}</span>
        ${_?``:g}
      </div>
      ${_?`<div class="assistantProposalBody">${d}</div>
        <div class="assistantProposalFooter"><span>${p}</span><span class="assistantProposalActions">${ee(`discard`,r(`Discard`),!0)}${g}</span></div>`:`<details class="assistantProposalBody"><summary>${r(`Show changes ({{changes}})`,{changes:c.length})}</summary>${d}</details>`}
    </div>`}text(e,t=20){let n=this.displayRows(e),i=n.slice(0,t).map(e=>{if(!e.field&&e.before===void 0)return[`${e.entity}: added`,...this.addedFields(e).map(([e,t])=>`${e}: ${t}`)].join(` · `);if(!e.field)return`${e.entity}: ${r(`removed`)}`;if(e.field===`coa`)return`${e.entity} · ${r(`Emblem: redrawn`)}`;if(e.key===`cells`)return`Cells · ${k[e.field]?.label??e.field}: ${N(Object.keys(e.after).length,`cell`)}`;if(hd[e.key])return`${e.entity}: ${e.after}`;if(e.field===`note`)return`${e.entity} · ${r(`Note: rewritten`)}`;if(e.append)return`${this.entityLabel(e)} · ${this.fieldLabel(e)}: + ${this.addedText(e)}`;let[t,n]=[this.valueText(e,e.before),this.valueText(e,e.after)];return`${this.entityLabel(e)} · ${this.fieldLabel(e)}: ${t??`none`} → ${n??`none`}`}),a=n.length-t;return i.join(`
`)+(a>0?`
… ${a} more`:``)}displayRows(e){let t=this.climateRows(this.wholeRows(e)),n=new Set,r=t.flatMap(e=>e.field!==`coa`&&!e.field.startsWith(`coa.`)?[e]:n.has(e.key)?[]:(n.add(e.key),[{...e,field:`coa`,before:void 0,after:void 0}])),i=r.filter(e=>!(e.key.includes(`:`)&&pd.has(e.field.split(`.`)[0])));return i.length?i:r}climateRows(e){let t=e.filter(({key:e})=>e===`climate`);if(!t.length)return e;let n=Object.entries(hd).flatMap(([t,n])=>{let r=e.filter(({key:e})=>e.startsWith(`${t}:`));if(!r.length)return[];let i=r.filter(({field:e,before:t})=>!e&&t===void 0).length,a=r.filter(({field:e,before:t})=>!e&&t!==void 0).length,o=new Set(r.filter(({field:e})=>e).map(({key:e})=>e)).size;return[{key:t,entity:n,field:`count`,after:Object.entries({added:i,removed:a,changed:o}).filter(([,e])=>e).map(([e,t])=>`${t} ${e}`).join(`, `)}]}),r=e.filter(({key:e,field:t})=>e!==`climate`&&!hd[e.split(`:`)[0]]&&!(e===`cells`&&gd.has(t)));return[...t,...n,...r]}wholeRows(e){let t=new Map;for(let n of e)n.field?n.field===`removed`&&n.after===!0&&!n.before&&t.set(n.key,{...n,field:``,before:!0,after:void 0}):t.set(n.key,n);let n=new Set;return e.flatMap(e=>{let r=t.get(e.key);return r?n.has(e.key)?[]:(n.add(e.key),[r]):[e]})}rowHtml(e){let{key:t,field:n,before:i,after:o}=e,c=(e,t,n=``)=>`<div class="assistantChangeField">
      <span>${e}</span>
      <span>${t}</span>
      ${n}
    </div>`;if(!n){let t=this.notePreview(i===void 0?o?.note:void 0);return(i===void 0?this.addedFields(e):[]).map(([e,t])=>c(a(e),a(t))).join(``)+t}if(n===`coa`)return c(`Emblem`,`redrawn`);if(t===`cells`)return c(k[n]?.label??s(n),N(Object.keys(o).length,`cell`));if(hd[t])return c(r(`Generated`),a(String(o)));let l=a(this.fieldLabel(e));if(e.append)return c(l,`<ins>+ ${a(this.addedText(e))}</ins>`);if(n===`note`){let e=e=>typeof e==`string`&&e?N(e.length,`character`):`empty`;return c(l,`<del>${e(i)}</del><i>→</i><ins>${e(o)}</ins>`,this.notePreview(o))}let u=t=>{let n=this.valueText(e,t);return n===null?`<em>${r(`None`)}</em>`:(ef.test(n)?`<span class="assistantSwatch" style="background:${n}"></span>`:``)+a(n)};return c(l,`<del>${u(i)}</del><i>→</i><ins>${u(o)}</ins>`)}fieldLabel(e){if(e.key===`style`){let[t,...n]=e.field.split(`.`);return[g(t),...n.filter(e=>!_d.has(e)).map(e=>s(e.replace(/[-_]/g,` `).replace(/([a-z])([A-Z])/g,`$1 $2`).toLowerCase()))].join(` · `)}let t=e.key.startsWith(`state:`)&&e.field.match(/^diplomacy\.(\d+)$/);return t?`Relation to ${this.entityName(`state:${t[1]}`)||`state ${t[1]}`}`:cd[e.field]??s(fd(e.field).replace(/\./g,` `).replace(/([a-z])([A-Z])/g,`$1 $2`).toLowerCase())}valueText(e,n){let{key:r}=e,a=fd(e.field);if(n==null||n===``)return null;let o=r.slice(0,r.indexOf(`:`));if(r===`climate`){if(a.startsWith(`temperature`))return tn(n);if(a===`precipitation`)return`${n}%`;if(a.endsWith(`.direction`))return`${n}°`;if(a.endsWith(`.latitude`))return tf(n);if(a===`winds`)return n.map(e=>`${tf(e.latitude)}: ${e.direction}°`).join(`, `)}if(typeof n==`number`){if(a===`population`&&o===`burg`)return i(nt(0,n));if(a===`rural`)return i(nt(n,0));if(a===`urban`)return i(nt(0,n));if(dd.has(a)||a===`value`&&o===`good`)return en(n);if(a===`salesTax`)return`${t(n*100,2)}%`;if(a.startsWith(`budget.`))return`${n}%`;if((a===`capital`||a===`port`)&&o===`burg`)return n?`yes`:`no`;if(a===`area`)return`${i(at(n))} ${ot()}`;let e=C.referenceType(o,a);if(e)return this.entityName(`${e}:${n}`)||String(n)}if(Array.isArray(n))return N(n.length,`item`);if(a===`meaning`)return gt.gloss(n);let s=typeof n==`string`?n:JSON.stringify(n);return s.length>80?`${s.slice(0,80)}…`:s}entityLabel(e){return e.entity}addedFields(e){let t=e.after;return(md[e.key.split(`:`)[0]]??[]).flatMap(n=>{let r=t?.[n],i=r?this.valueText({...e,field:n},r):null;return i===null?[]:[[this.fieldLabel({...e,field:n}),i]]})}addedText(e){if(e.key===`climate`&&e.field===`anomalies`){let t=e=>`${e>0?`+`:``}${e}`,n=e.after,r=n.map(e=>`${t(e.temperature)} °C, ${t(e.precipitation)} mm a year`);return`${N(n.length,`item`)} (${r.join(`; `)})`}return N(e.after.length,`item`)}entityIcon({key:e,field:t,before:n,after:r}){let i=t?void 0:r??n,a=this.refOf(e),o=typeof i==`object`?i?.icon:a&&C.get(a)?.icon;return typeof o==`string`&&o?` ${mt.html(o)}`:``}wholeTag({field:e,before:t}){if(e)return``;let n=t===void 0;return`<span class="assistantChangeTag ${n?`add`:`remove`}">${n?`Add`:`Remove`}</span>`}notePreview(e){if(typeof e!=`string`||!e)return``;if(!ct(e))return`<div class="assistantNotePreview">${a(e)}</div>`;let t=document.createElement(`template`);t.innerHTML=e;for(let e of t.content.querySelectorAll(`img`))e.replaceWith(`[${e.alt||`image`}]`);return`<div class="assistantNotePreview">${t.innerHTML}</div>`}refOf(e){return globalThis.pack?C.parseKey(e):void 0}entityName(e){let t=this.refOf(e);return t?C.getName(t):``}},rf=4e3,af=50,of=30;function sf(){return ar===void 0?0:ar.at(-1)?.created??0}function cf(){return typeof options>`u`?`Unnamed map`:options.map.lore.name||`Unnamed map`}function lf(e){let t=e.items.findLastIndex(e=>e.kind===`question`),n=e.items.slice(0,t<0?void 0:t).flatMap(e=>e.kind===`proposal`?[e.proposal]:[]).slice(-20);if(!n.length)return null;let r={proposed:`waiting for the user`,applied:`applied`,undone:`applied, then undone`,discarded:`discarded`};return`# Proposals in this chat

${n.map(({number:e,summary:t,state:n})=>`- #${e} ${r[n]}: ${t}`).join(`
`)}`}async function uf(){let t=await e.NotesEditor.current();if(!t)return null;let n=await e.NotesEditor.getSelectionHtml(),r=[`# Notes editor`,``,`The notes editor is open on note \`${t.id}\` ("${t.name}"). To rewrite it, propose \`Notes.write\` with the key \`${t.id}\`.`,``,`Current note HTML:`,"```html",df(t),"```"];return n&&r.push(``,`The user has this part selected:`,"```html",n,"```"),r.join(`
`)}function df(e){if(!e.legend)return`(empty)`;if(e.legend.length<=rf)return e.legend;let t=e.legend.length-rf;return`${e.legend.slice(0,rf)}
… ${t} more characters — read the entity's .note field with read_map for the rest (entity key: ${e.id})`}var ff={si:i,rn:t,getArea:at,getAreaUnit:ot,getDistance:rt,getDistanceUnit:st,getHeight:et,convertTemperature:tn,getPrecipitation:ut,formatSpeed:it,formatPrice:en,getPeople:nt},pf=[`state`,`province`,`burg`,`culture`,`religion`,`river`,`marker`,`feature`,`zone`,`route`,`good`],mf=40,hf=/[\p{L}\p{N}]/u;function gf(e,t){for(let n=e.indexOf(t);n>=0;n=e.indexOf(t,n+1))if(!hf.test(e[n-1]??``)&&!hf.test(e[n+t.length]??``))return n;return-1}function _f(e){let t=new Map;for(let n of pf)for(let{ref:r,entity:i}of C.collect(n)){let{name:n}=i;if(typeof n!=`string`||n.length<3)continue;let a=t.get(n)?.at??gf(e,n);if(a<0)continue;let o=t.get(n)??{at:a,keys:[]};o.keys.push(C.key(r)),t.set(n,o)}let n=[...t].sort(([,e],[,t])=>e.at-t.at).slice(0,mf).map(([e,{keys:t}])=>`${e}: ${t.join(`, `)}`);return n.length?`
# Keys of the names above
${n.join(`
`)}`:``}var ep={status:`Reading the map`,definition:{name:`read_map`,description:`Run read-only JavaScript in the page. Return the result; describe(value) inspects a value. Scripts may call downloadFile for CSV or JSON. The result ends with the keys of map entities it names.`,input_schema:{type:`object`,properties:{code:{type:`string`}},required:[`code`]}},async handle(e){let t=typeof e.code==`string`?e.code:``,n=await gl(t,{units:ff});if(!n.ok)return{content:n.error?.message||`Script failed`,item:{kind:`step`,code:t,result:n},isError:!0};let r=`${n.value}
${n.logs.join(`
`)}`;return{content:r+_f(r),item:{kind:`step`,code:t,result:n}}}},tp={type:`array`,items:{type:`object`,properties:{op:{type:`string`},args:{type:`array`,items:{description:`A number, string, boolean or array, or { result: n }: what operation n returned`}}},required:[`op`,`args`]}},np=new Set([`population`,`rural`,`urban`]),rp=({field:e,before:t,after:n})=>np.has(e)&&typeof t==`number`&&typeof n==`number`&&t>0&&n>0&&Math.max(n/t,t/n)>=100;function ip(e){let t=0,n=``;return{status:`Preparing a change`,definition:{name:`propose_change`,description:`Propose one batch of registered operations. It never changes the map: the user previews the batch and applies or discards it.`,input_schema:{type:`object`,properties:{summary:{type:`string`},operations:tp},required:[`summary`,`operations`]}},async handle(r){let i=Math.max(t,e.items.filter(e=>e.kind===`proposal`).length)+1,a=typeof r.summary==`string`&&r.summary.trim()?r.summary.trim():`Change`;await M.prepare(r.operations);let o=M.propose(a,r.operations,i,sf());if(typeof o==`string`)return{content:o,isError:!0};let s=o.change.filter(rp),c=JSON.stringify(o.operations);if(s.length&&c!==n)return n=c,{content:`Nothing proposed: these populations change 100-fold or more, as if given in points instead of people. Fix the amounts, or send the same batch again if this is meant:
${nf.text(s)}`,isError:!0};t=i;let l=o.change.length;return{content:`Proposal #${i} (${l} change${l===1?``:`s`}) is waiting for the user to apply or discard it. Nothing has changed yet. Check its change does what was asked, as the user sees it:
${nf.text(o.change)}`,item:{kind:`proposal`,proposal:o}}}}}var P=e=>typeof e==`string`?e.trim():``,ap=e=>P(e).replace(/\[([^\]]*)\]\([^)]*\)/g,`$1`),op=([e,t,n,r])=>n-e<=options.map.graph.width/2&&r-t<=options.map.graph.height/2,F=e=>`No entity ${e} on this map. Keys are type:id, e.g. burg:12`,sp=Object.entries({entities:{description:`Show several map entities as a list the user can locate and ring on the map. Use it instead of a Markdown list whenever an answer names 3 or more entities (which, list, find, where are…).`,input_schema:{type:`object`,properties:{title:{type:`string`},entities:{type:`array`,items:{type:`string`}}},required:[`title`,`entities`]},parse(e){let t=Array.isArray(e.entities)?e.entities.map(String):[];if(!t.length||t.length>af)return`entities takes 1 to ${af} keys`;let n=t.find(e=>!C.resolveKey(e));return n?F(n):{type:`entities`,title:ap(e.title)||`Entities`,entities:t}}},card:{description:`Show a state's profile card: emblem, full name and form, capital, population, area, burgs, culture, religion and the start of its note. Use it whenever one state is the subject (tell me about, describe, overview, who rules), then add only what the card does not say.`,input_schema:{type:`object`,properties:{entity:{type:`string`}},required:[`entity`]},parse(e){let t=P(e.entity);return C.resolveKey(t)?t.startsWith(`state:`)?{type:`card`,entity:t}:`Cards show states for now`:F(t)}},chart:{description:`Show numbers you computed with read_map as a chart. bar: one measure compared or ranked across items (largest states, burgs by population, top religions). pie: parts of one whole (population by culture, land by biome), given as amounts, not percentages: the chart computes shares. unit names the amounts (people, mi²); "money" for prices, treasuries and taxes. Prefer it to a table when each item has one number.`,input_schema:{type:`object`,properties:{chart:{type:`string`,enum:[`bar`,`pie`]},title:{type:`string`},unit:{type:`string`},rows:{type:`array`,items:{type:`object`,properties:{label:{type:`string`},value:{type:`number`},entity:{type:`string`}},required:[`label`,`value`]}}},required:[`chart`,`title`,`rows`]},parse(e){if(e.chart!==`bar`&&e.chart!==`pie`)return`chart is bar or pie`;let t=Array.isArray(e.rows)?e.rows:[];if(!t.length||t.length>of)return`rows takes 1 to ${of} items`;let n=[];for(let e of t){let{label:t,value:r,entity:i}=e??{};if(!P(t)||typeof r!=`number`||!Number.isFinite(r)||r<0)return`Each row needs a label and a non-negative number value, got ${JSON.stringify(e)}`;if(i!==void 0&&!C.resolveKey(i))return F(i);n.push(i===void 0?{label:P(t),value:r}:{label:P(t),value:r,entity:String(i)})}if(e.chart===`pie`&&!n.some(e=>e.value>0))return`A pie needs amounts that add up to more than 0`;let r=P(e.unit);return{type:`chart`,chart:e.chart,title:ap(e.title)||`Chart`,...r&&{unit:r},rows:n}}},choices:{description:`Offer 2-4 alternatives for the user to pick: name ideas, options, directions. Give a choice operations (as in propose_change) when picking it should change the map, such as one rename per name idea; otherwise its label becomes the user's next question. Use it instead of listing suggestions, then stop and wait.`,input_schema:{type:`object`,properties:{title:{type:`string`},choices:{type:`array`,items:{type:`object`,properties:{label:{type:`string`},operations:tp},required:[`label`]}}},required:[`title`,`choices`]},parse(e){let t=Array.isArray(e.choices)?e.choices:[];if(t.length<2||t.length>4)return`choices takes 2 to 4 options`;let n=[];for(let[e,r]of t.entries()){let{label:t,operations:i}=r??{};if(!P(t))return`Choice ${e+1} needs a label`;if(i===void 0||Array.isArray(i)&&!i.length){n.push({label:P(t)});continue}let a=M.propose(P(t),i,0,sf());if(typeof a==`string`)return`Choice ${e+1}: ${a}`;n.push({label:P(t),operations:a.operations})}return{type:`choices`,title:ap(e.title)||`Choose one`,choices:n}}},inset:{description:`Show a picture of a small part of the map (at most half its width and height) around an entity key, or a box [x0, y0, x1, y1] in map units; clicking it zooms the map there. Use it when an answer is about where something is or what a place is like.`,input_schema:{type:`object`,properties:{title:{type:`string`},entity:{type:`string`},box:{type:`array`,items:{type:`number`}}}},parse(e){let t=ap(e.title);if(e.entity!==void 0){let n=P(e.entity),r=C.resolveKey(n);if(!r)return F(n);let i=C.getPoints(r);return i.length?op(_e(i))?{type:`inset`,title:t||C.getName(r),entity:n}:`${n} covers too much of the map for an inset`:`${n} has no place on the map`}let n=Array.isArray(e.box)?e.box:[],{width:r,height:i}=options.map.graph,[a,o,s,c]=n;return n.length!==4||!n.every(Number.isFinite)||s<=a||c<=o||s<0||c<0||a>r||o>i?`An inset takes an entity key or a box [x0, y0, x1, y1] in map units within ${r} × ${i}`:op([a,o,s,c])?{type:`inset`,title:t||`Map`,box:[a,o,s,c]}:`An inset shows a small part of the map, not most of it`}},source:{description:`Link the wiki page an answer from read_help came from, so the user can read more. page is the part of a section heading before " › ", or "Knowledge Base".`,input_schema:{type:`object`,properties:{page:{type:`string`}},required:[`page`]},parse(e){let t=P(e.page).replace(/[\s-]+/g,` `).toLowerCase(),n=cs.find(e=>e.replace(/-/g,` `).toLowerCase()===t);return n?{type:`source`,page:n}:`No wiki page "${P(e.page)}". Pages: ${cs.join(`, `)}`}}}).map(([e,{parse:t,...n}])=>({definition:{name:`show_${e}`,...n},status:`Preparing a widget`,async handle(e){await M.prepare(e);let n=t(e);return typeof n==`string`?{content:n,isError:!0}:{content:n.type===`choices`?`The choices are waiting for the user. Stop here: their pick arrives as a proposal or as their next question.`:`Shown the ${n.type} widget to the user`,item:{kind:`widget`,widget:n}}}})),cp=[`state`,`province`,`burg`],lp=256,up={status:`Looking at the emblem`,definition:{name:`view_emblem`,description:`See the emblem (coat of arms) of a state, province or burg as an image, to describe it or match lore to it. The user sees it too.`,input_schema:{type:`object`,properties:{entity:{type:`string`}},required:[`entity`]}},async handle(e){let t=P(e.entity);if(!cp.some(e=>t.startsWith(`${e}:`)))return{content:`Emblems belong to states, provinces and burgs`,isError:!0};let n=C.resolveKey(t);if(!n)return{content:F(t),isError:!0};let r=C.get(n).coa;if(!r)return{content:`${t} has no emblem`,isError:!0};let{emblemPng:i}=await o(async()=>{let{emblemPng:e}=await import(`./emblem-image-QLq0zLvY.js`);return{emblemPng:e}},__vite__mapDeps([65,2,1,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,66,50,38,39,33,40,41,42,46,47,32,34,36,43,48,31,35,37,49,51,52,53,54,55,56,57,0,19,30,58,59,60,61,62,63]),import.meta.url),a=await i(`${n.type}COA${n.id}`,r,lp);return{content:[{type:`text`,text:`The emblem of ${C.getName(n)}`},ie(a)],item:{kind:`widget`,widget:{type:`emblem`,entity:t}}}}},dp=1024,fp=(e,t)=>{let n=dp/Math.max(e,t);return{width:Math.round(e*n),height:Math.round(t*n)}};function pp(e){let{width:t,height:n}=options.map.graph;if(e===`map`)return{x0:0,y0:0,x1:t,y1:n,...fp(t,n)};if(e===`view`){let{scale:e,x:t,y:n}=ur,[r,i]=[-t/e,-n/e],[a,o]=[r+ur.width/e,i+ur.height/e];return{x0:r,y0:i,x1:a,y1:o,...fp(a-r,o-i)}}let r=C.resolveKey(e);return r?lr(C.getPoints(r),fp(16,10))??`${e} has no place on the map`:F(e)}var mp={status:`Looking at the map`,definition:{name:`view_map`,description:`See the map as the user sees it, in its current style and visible layers: an entity framed, "view" for what the user has on screen, or "map" for the whole map. For looks, shapes and layout; read names and numbers with read_map.`,input_schema:{type:`object`,properties:{target:{type:`string`,description:`An entity key, "view" or "map"`}},required:[`target`]}},async handle(e){let t=P(e.target)||`view`,n=pp(t);if(typeof n==`string`)return{content:n,isError:!0};let{ExportMap:r}=await o(async()=>{let{ExportMap:e}=await import(`./export-D9gu7VFD.js`).then(e=>e.n);return{ExportMap:e}},__vite__mapDeps([66,1,7,4,2,3,5,6,8,9,10,11,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,50,38,39,33,40,41,42,46,47,32,34,36,43,48,31,35,37,49,51,52,53,54,55,56,57,0,19,30,58,59,60,61,62,63]),import.meta.url),i=await r.getRegionImage(n,1,`image/jpeg`);return{content:[{type:`text`,text:`${t===`map`?`The whole map`:t===`view`?`The user's view`:`The map around ${t}`}.${cr===void 0?``:` Visible layers: ${cr.state.active.join(`, `)}.`}`},ie(i)]}}},I={id:sf,name:cf,context:async function(e){if(typeof pack>`u`||!pack.cells)return`# Current map

No map is loaded yet.`;let n=e=>e?.filter(e=>e.i&&!e.removed).length??0,{distance:r,height:i,temperature:a}=options.map.units,o=[`name: ${cf()} (the world itself, not an entity: never link it)`,`seed: ${options.map.seed}`,`size: ${t(options.map.graph.width*r.scale)} × ${t(options.map.graph.height*r.scale)} ${r.unit}`,`units: 1 map unit = ${r.scale} ${r.unit}; 1 map unit² = ${t(at(1),4)} ${ot()}; elevation in ${i.unit}; temperature in ${a.unit}`,`cells: ${pack.cells.i.length}`,`states: ${n(pack.states)}`,`burgs: ${n(pack.burgs)}`,`provinces: ${n(pack.provinces)}`,`cultures: ${n(pack.cultures)}`,`religions: ${n(pack.religions)}`,`rivers: ${pack.rivers?.length??0}`,`markers: ${pack.markers?.length??0}`,`events: ${pack.events.length} (wars, alliances, vassalages, battles and the user's own; \`Events.list({ type, state, against, parent, regiment, ongoing })\`)`],s=pack.states.flatMap(e=>e.i&&!e.removed?(e.diplomacy??[]).flatMap((t,n)=>t===`Vassal`?[`${e.name} (state:${e.i}) of ${pack.states[n]?.name} (state:${n})`]:[]):[]);s.length&&o.push(`vassals: ${s.join(`; `)}`);let c=e=>e.map(e=>`${pack.states[e]?.name??`former state`} (state:${e})`).join(`, `),l=nn.list({type:`war`,ongoing:!0}).map(e=>`${e.name} (event:${e.i}): ${c(e.attackers)} against ${c(e.defenders)||`a vanished foe`}`);l.length&&o.push(`wars going on: ${l.join(`; `)}`);let u=nn.list({type:`battle`}).length;return u&&o.push(`battles in the history: ${u}`),[`# Current map

${o.map(e=>`- ${e}`).join(`
`)}`,await uf(),lf(e)].filter(Boolean).join(`

`)},tools:function(e){return[ep,ip(e),...sp,up,mp]}},hp=240,gp=`money`,_p={width:480,height:300},em=new WeakMap,tm=0,nm=null,rm=()=>w(`assistant`)?.getBoundingClientRect();function im(e){let t=u.mapCommands.find(t=>t.id===e);return t&&u.isLinkable(t)?t:void 0}var am=(e,t)=>`<button type="button" class="assistantEntity" data-action="entity" data-id="${C.key(e)}" data-tip="${r(`Show on map`)}">${function(e){let t=e.type===`good`?C.get(e):void 0;return t?`<svg class="assistantGood" viewBox="0 0 100 100" aria-hidden="true">${or(t)}</svg>`:`<span class="${C.getDisplay(e).icon}" aria-hidden="true"></span>`}(e)}${t}</button>`;function om(e,t,n=``){let r=t?C.resolveKey(e):void 0;return r?am(r,a(C.getName(r)||n)):a(n)}function sm(e){return(t,n)=>{if(n.startsWith(`command:`)){let e=im(n.slice(8));return e?dm(e.id,t):t}if(!n.includes(`:`)||!sn(n.split(`:`)[0]))return null;let r=e?C.resolveKey(n):void 0;return r&&um(r,t)?am(r,t):t}}var cm=`(?:${[...un,...pt].join(`|`)}):\\d+(?:-\\d+)?`,lm=RegExp(`\`[^\`\\n]*\`|\\[(${cm})\\]\\(\\1\\)|\\[[^\\]\\n]*\\]\\([^)\\s]*\\)|\\b(${cm})\\b`,`g`);function um(e,t){if(pt.includes(e.type))return!0;let n=a(C.getName(e)).toLowerCase(),r=t.replace(/[*_~]/g,``).toLowerCase();return!n||!r||n.includes(r)||r.includes(n)}var dm=(e,t,n=`assistantCommand`)=>`<button type="button" class="${n}" data-action="command" data-id="${e}" data-tip="${a(im(e)?.name??``)}">${t}</button>`,L=(e,t,n)=>`<div class="assistantItem assistantWidget">
    <div class="assistantWidgetHeader">${e}</div>
    ${n?``:`<div class="assistantWidgetNote">${r(`Its map is not open`)}</div>`}
    ${t}
  </div>`;function fm(e,{index:t,live:n}){let i=e.entities.map(e=>{let t=n?C.resolveKey(e):void 0;if(!t)return`<li class="gone">${a(e)}</li>`;let r=C.getContext(t);return`<li>${am(t,a(C.getName(t)||C.getDisplay(t).kind))}${r?`<small>${a(r)}</small>`:``}</li>`}).join(``),o=nm===e,s=`<button type="button" class="assistantButton" data-action="mark" data-index="${t}" aria-pressed="${o}" ${n?``:`disabled`}>${r(o?`Hide on map`:`Show on map`)}</button>`;return L(`<span>${a(e.title)}</span>${s}`,`<ul>${i}</ul>`,n)}function pm(e,t){let n=t?C.resolveKey(e.entity):void 0,o=n&&C.get(n);if(!n||!o)return L(`<span>${a(e.entity)}</span>`,t?`<div class="assistantWidgetNote">${r(`No longer on this map`)}</div>`:``,t);let s=nt(o.rural,o.urban),c=pack.burgs[o.capital],l=c?pack.cells.religion?.[c.cell]:void 0,u=[[`Capital`,c?om(`burg:${c.i}`,t,c.name):`none`],[`Population`,i(s)],[`Area`,`${i(at(o.area||0))} ${ot()}`],[`Burgs`,String(o.burgs??0)],[`Culture`,om(`culture:${o.culture}`,t)],[`Religion`,l?om(`religion:${l}`,t):``]],d=o.note?function(e){let t=document.createElement(`template`);return t.innerHTML=e,(t.content.textContent??``).replace(/\s+/g,` `).trim()}(o.note):``,f=d.length>hp?`${d.slice(0,hp)}…`:d;return`<div class="assistantItem assistantWidget assistantCard">
    <div class="assistantCardHead">
      ${mm(`stateCOA${o.i}`,o.coa)}
      <div>
        <strong>${a(o.fullName||o.name)}</strong>
        <small>${a(o.formName||o.form||`State`)}</small>
      </div>
    </div>
    <dl>${u.filter(([,e])=>e).map(([e,t])=>`<dt>${e}</dt><dd>${t}</dd>`).join(``)}</dl>
    ${f?`<p class="assistantCardNote">${a(f)}</p>`:``}
    <div class="assistantActions">
      <button type="button" class="assistantButton" data-action="entity" data-id="${C.key(n)}">${r(`Locate`)}</button>
      ${dm(`editStatesButton`,`Edit`,`assistantButton`)}
    </div>
  </div>`}function mm(e,t,n=``){return t&&sr?.trigger(e,t),`<svg${n&&` class="${n}"`} viewBox="0 0 200 200" aria-hidden="true"><use href="#${e}"></use></svg>`}function hm(e,t){let n=t?C.resolveKey(e.entity):void 0,r=n&&C.get(n)?.coa;return!n||!r?L(`<span>${a(e.entity)}</span>`,``,t):L(om(e.entity,t),mm(`${n.type}COA${n.id}`,r,`assistantEmblem`),!0)}var gm=`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/`;function _m({page:e}){let t=`<a href="${gm+encodeURIComponent(e.replace(/ /g,`-`))}" target="_blank" rel="noopener noreferrer">${a(e.replace(/-/g,` `))}</a>`;return L(`<span>${r(`Source`)}</span>`,`<div class="assistantSource">📖 ${t}</div>`,!0)}function eh(e,n){if(n===gp)return en(e);let r=e>=1e4?i(e):String(t(e,2));return n?`${r} ${a(n)}`:r}function th(e,t){let n=t?C.resolveKey(e.entity):void 0;return n?am(n,a(e.label)):a(e.label)}function nh(e,n){let r=`<span>${a(e.title)}</span>`;if(e.chart===`pie`)return L(r,rh(e,n),!0);let i=Math.max(...e.rows.map(e=>e.value),0)||1;return L(r,`<div class="assistantChart">${e.rows.map(r=>`<div class="assistantBar">
        <span>${th(r,n)}</span>
        <span class="assistantBarTrack"><i style="width: ${t(r.value/i*100,2)}%"></i></span>
        <span>${eh(r.value,e.unit)}</span>
      </div>`).join(``)}</div>`,!0)}function rh(e,n){let i=e.rows.reduce((e,t)=>e+t.value,0),a=e=>i?e/i:0,o=e=>ai[e%ai.length],s=-Math.PI/2,c=e.rows.map((e,n)=>{let r=a(e.value);if(r>=1)return`<circle r="1" fill="${o(n)}"></circle>`;let i=s;s+=r*Math.PI*2;let[c,l,u,d]=[Math.cos(i),Math.sin(i),Math.cos(s),Math.sin(s)].map(e=>t(e,4));return`<path d="M0 0L${c} ${l}A1 1 0 ${+(r>.5)} 1 ${u} ${d}Z" fill="${o(n)}"></path>`}).join(``),l=e.unit===`%`;return`<div class="assistantPie"><svg viewBox="-1 -1 2 2" aria-hidden="true">${c}</svg><ul>${e.rows.map((r,i)=>`<li${l?``:` data-tip="${eh(r.value,e.unit)}"`}>
        <i style="background: ${o(i)}"></i>${th(r,n)}
        <small>${t(a(r.value)*100,1)}%</small>
      </li>`).join(``)}</ul></div><div class="assistantChartCaption">${l?r(`Share of the total`):`Share of ${eh(i,e.unit)}`}</div>`}function ih(e,{index:t,live:n,canAsk:i}){let o=e.choices.map((o,s)=>{let c=e.picked===s,l=e.picked===void 0&&(o.operations?n:i),u=o.operations?r(`Propose this change`):`Ask this`;return`<button type="button" class="assistantButton${c?` assistantPrimary`:``}" data-action="choose" data-index="${t}" data-choice="${s}" data-tip="${u}" aria-pressed="${c}" ${l?``:`disabled`}>${a(o.label)}</button>`}).join(``);return L(`<span>${a(e.title)}</span>`,`<div class="assistantActions assistantChoices">${o}</div>`,!0)}function ah(e){if(e.box)return[e.box.slice(0,2),e.box.slice(2)];let t=C.resolveKey(e.entity);return t?C.getPoints(t):[]}var oh=e=>lr(ah(e),_p,!!e.box);function sh(e,{x0:t,y0:n,x1:r,y1:i}){let a=C.resolveKey(e.entity),o=a&&C.getAnchor(a);if(!o)return``;let s=(r-t)/40;return`<svg viewBox="${t} ${n} ${r-t} ${i-n}" aria-hidden="true"><circle cx="${o[0]}" cy="${o[1]}" r="${s}" fill="none" stroke="#d0240f" stroke-width="${s/4}"></circle></svg>`}var ch=(e,{region:t,image:n,failed:i})=>n&&t?`<img src="${n}" alt="" />${sh(e,t)}`:`<span>${r(i?`Could not draw this part of the map`:`Drawing the map…`)}</span>`;async function lh(e,t){try{if(!t.region)throw Error(`No region`);let{ExportMap:e}=await o(async()=>{let{ExportMap:e}=await import(`./export-D9gu7VFD.js`).then(e=>e.n);return{ExportMap:e}},__vite__mapDeps([66,1,7,4,2,3,5,6,8,9,10,11,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,50,38,39,33,40,41,42,46,47,32,34,36,43,48,31,35,37,49,51,52,53,54,55,56,57,0,19,30,58,59,60,61,62,63]),import.meta.url);t.image=await e.getRegionImage(t.region)}catch{t.failed=!0}let n=w(t.id);n&&(n.innerHTML=ch(e,t))}function uh(e,{index:t,live:n}){let i=`<span>${a(e.title)}</span>`;if(!n)return L(i,``,!1);let o=em.get(e);return o||(o={id:`assistantInset${++tm}`,region:oh(e)},em.set(e,o),lh(e,o)),L(i,`<button type="button" id="${o.id}" class="assistantInset" data-action="inset" data-index="${t}" data-tip="${r(`Show on map`)}">${ch(e,o)}</button>`,!0)}function dh(){nm=null,ni()}var R={answer:function(e,t){let n=``,r=0;for(let i of e.matchAll(lm)){let a=i[1]??i[2];if(!a)continue;let o=i.index,s=o+i[0].length,c=e[o-1]===`(`&&e[s]===`)`;c&&([o,s]=[o-1,s+1]);let l=e.slice(r,o),u=t?C.resolveKey(a):void 0,d=u?[C.get(u)?.name,C.getName(u)]:[],[f]=d.filter(e=>typeof e==`string`&&!!e);if(!c)n+=l+(f?`[${f}](${a})`:i[0]);else{let e=l.match(/[\s*_]*$/)[0],t=l.slice(0,l.length-e.length),r=d.find(e=>typeof e==`string`&&!!e&&t.toLowerCase().endsWith(e.toLowerCase()));n+=r?`${t.slice(0,-r.length)}[${t.slice(-r.length)}](${a})${e.trimEnd()}`:`${t}${e.trimEnd()}`}r=s}return ir(n+e.slice(r),sm(t))},html:function(e,t){return e.type===`card`?pm(e,t.live):e.type===`chart`?nh(e,t.live):e.type===`choices`?ih(e,t):e.type===`inset`?uh(e,t):e.type===`emblem`?hm(e,t.live):e.type===`source`?_m(e):fm(e,t)},openEntity:function(e){let t=C.resolveKey(e);t&&(gr(t,rm())||ti(t)||ri(r(`This element has no map location`),`warn`))},runCommand:function(e){im(e)?.run()},revealInset:function(e){let t=C.resolveKey(e.entity);t?gr(t,rm()):_r(ah(e),{layers:[],maxScale:20,element:()=>null,cover:rm()})},toggleMarks:function(e){if(nm===e){dh();return}let t=e.entities.flatMap(e=>C.resolveKey(e)??[]);(nm=ei(t,rm())?e:null)||ri(r(`These entities have no map location`),`warn`)},clearMarks:dh},z=`assistant`,fh=2e3,ph=4,mh=`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Policy`,hh=`https://discordapp.com/invite/X7E84HU`,gh=`https://www.patreon.com/azgaar`,B,V=`chat`,H=!1,_h=null,eg=null,U=null,W=!1,tg,ng=0,rg=null,G=null,ig=`Thinking`,K=``,ag=!0,og=0,sg=new WeakSet,q=[],J=()=>ce()?`key`:ci()?p()?`member`:`guest`:null,cg=e=>e?e.usage.input+e.usage.output+e.usage.cached:0,lg=e=>!!(e&&function(e,t,n){return!!t&&e.tier===`key`==(t===`key`)&&e.mapId===n}(e,J(),I.id())),ug=()=>w(z)!==null,Y=!1,dg=!1,X=e=>T(e);function fg(){ug()?(rr.open(z),Y||(Y=!0,r_(!dg),dg=!1),h_()):(Y=!0,pg()),d(!0)}function pg(){V=`chat`,gg(),rr.open(z,{title:r(`Azgaar Assistant`),position:{my:`right bottom`,at:`right-16 bottom-44`,of:window},width:Math.min(340,window.innerWidth-24),height:Math.min(580,window.innerHeight-140),minWidth:300,minHeight:320,resizable:!0,persistent:!0,titlebarButtons:[{id:`assistantOpenChats`,label:`Chats`,tip:r(`Chats`),className:`icon-list-bullet`,onClick:()=>{!H&&W&&Z(V===`chats`?`chat`:`chats`)}}],onClose:mg}),tg=e_()}function mg(){Y=!1,d(!1),R.clearMarks()}var hg=`
  <style>
    /* dialogs turn selection off to drag cleanly: the panel opts back in so answers can be copied */
    #assistant { display: flex; flex-direction: column; gap: .5em; height: 100%; overflow: hidden; padding: .6em .7em .5em; font-family: var(--sans-serif); user-select: text; }
    #assistant > * { width: auto; }
    #assistant [hidden] { display: none !important; }
    #assistant button { cursor: pointer; font: inherit; }
    #assistant button:disabled { cursor: default; opacity: .5; }
    #assistant pre, #assistant code { font-family: var(--monospace); }
    #assistantOpenChats { font-size: .62em; }

    #assistantTranscript, #assistantChats, #assistantKey { flex: 1; min-height: 0; overflow: hidden auto; padding-right: .2em; line-height: 1.45; }

    #assistant .assistantItem { max-width: 92%; margin: 0 0 .7em; overflow-wrap: anywhere; }
    #assistant .assistantItem > :first-child { margin-top: 0; }
    #assistant .assistantItem > :last-child { margin-bottom: 0; }
    #assistant .assistantItem p { margin: .45em 0; }
    #assistant .assistantItem :is(h1, h2, h3, h4, h5, h6) { margin: .7em 0 .3em; font-size: 1em; }
    #assistant .assistantItem :is(ol, ul) { margin: .45em 0; padding-left: 1.3em; }
    #assistant .assistantItem pre { overflow: auto; max-height: 14em; margin: .45em 0; padding: .4em .55em; border-radius: .3em; background: rgb(0 0 0 / 6%); white-space: pre-wrap; }
    #assistant .assistantItem table { display: block; overflow-x: auto; margin: .45em 0; border-collapse: collapse; font-size: .92em; }
    #assistant .assistantItem :is(td, th) { padding: .2em .5em; border: 1px solid rgb(0 0 0 / 14%); }
    #assistant .assistantItem th { background: rgb(0 0 0 / 5%); }

    #assistant .assistantQuestion { width: fit-content; margin-left: auto; padding: .45em .7em; border-radius: .8em .8em .2em .8em; background: var(--header); color: #fff; white-space: pre-wrap; }
    #assistant .assistantQuestionImages { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .3em; }
    #assistant .assistantQuestionImages:not(:last-child) { margin-bottom: .35em; }
    #assistant .assistantQuestionImages img { max-width: 100%; max-height: 8em; border-radius: .4em; }
    #assistant .assistantAnswer { padding: .1em .1em 0; }
    #assistant .assistantWelcome { padding: .6em .75em; border-radius: .5em; background: rgb(0 0 0 / 5%); }

    #assistant .assistantStep { width: fit-content; margin: 0 0 .5em; font-size: .9em; opacity: .75; }
    #assistant .assistantStep summary { cursor: pointer; }
    #assistant .assistantStep.failed summary { color: #a3262e; }
    #assistant .assistantReasoning { margin: 0 0 .5em; padding-left: .6em; border-left: 2px solid rgb(0 0 0 / 15%); font-size: .9em; opacity: .75; }
    #assistant .assistantReasoning summary { cursor: pointer; }
    #assistant .assistantReasoning > div { margin-top: .3em; }
    #assistant .assistantReasoning[data-reasoning="live"] > div { white-space: pre-wrap; }
    #assistant .assistantProposal { width: 100%; overflow: hidden; border: 1px solid rgb(0 0 0 / 14%); border-radius: .55em; background: rgb(255 255 255 / 60%); }
    #assistant .assistantProposalHeader { display: flex; align-items: center; gap: .55em; padding: .5em .7em; border-bottom: 1px solid rgb(0 0 0 / 8%); background: rgb(0 0 0 / 3%); }
    #assistant .assistantProposalState { flex: none; padding: .1em .55em; border-radius: 1em; background: var(--header); color: #fff; font-size: .72em; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; }
    #assistant .assistantProposal.applied .assistantProposalState { background: #3d7a3a; }
    #assistant .assistantProposal:is(.undone, .discarded) .assistantProposalState { background: rgb(0 0 0 / 40%); }
    #assistant .assistantProposalSummary { flex: 1; font-weight: 600; }
    #assistant .assistantProposalHeader .assistantButton { flex: none; padding: .1em .6em; font-size: .9em; }
    #assistant .assistantProposalBody { display: grid; gap: .55em; padding: .55em .7em; }
    #assistant details.assistantProposalBody:not([open]) { padding-block: .35em; }
    #assistant .assistantProposalBody > summary { cursor: pointer; opacity: .7; font-size: .9em; }
    #assistant .assistantChangeName { display: flex; align-items: center; gap: .35em; margin-bottom: .1em; font-weight: 600; }
    #assistant .assistantChangeName > svg { flex: none; }
    #assistant .assistantChangeTag { margin-left: auto; padding: 0 .5em; border-radius: 1em; font-size: .75em; font-weight: 600; }
    #assistant .assistantChangeTag.add { background: rgb(61 122 58 / 15%); color: #2f6a2c; }
    #assistant .assistantChangeTag.remove { background: rgb(160 40 40 / 12%); color: #8a2a2a; }
    #assistant .assistantChangeField { display: grid; grid-template-columns: 5.5em minmax(0, 1fr); gap: 0 .6em; padding-left: .6em; font-size: .92em; }
    #assistant .assistantChangeField > span:first-child { opacity: .6; }
    #assistant .assistantChangeField del { opacity: .55; }
    #assistant .assistantChangeField i { margin: 0 .35em; font-style: normal; opacity: .45; }
    #assistant .assistantChangeField ins { font-weight: 600; text-decoration: none; }
    #assistant .assistantChangeField em { opacity: .6; }
    #assistant .assistantSwatch { display: inline-block; width: .8em; height: .8em; margin-right: .3em; border: 1px solid rgb(0 0 0 / 25%); border-radius: 2px; vertical-align: -.1em; }
    #assistant .assistantChangeMore { opacity: .6; font-size: .9em; }
    #assistant .assistantNotePreview { contain: paint; grid-column: 1 / -1; max-height: 10em; overflow: auto; margin-top: .35em; padding: .35em .6em; border-radius: .35em; background: rgb(0 0 0 / 4%); }
    #assistant .assistantNotePreview p { margin: .3em 0; }
    #assistant .assistantChangeEntity > .assistantNotePreview { margin: .15em 0 0 .6em; font-size: .92em; }
    #assistant .assistantProposalFooter { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .4em; padding: .4em .7em; border-top: 1px solid rgb(0 0 0 / 8%); }
    #assistant .assistantProposalFooter > span:first-child { opacity: .6; font-size: .88em; }
    #assistant .assistantProposalActions { display: flex; gap: .4em; }
    #assistant :is(.assistantEntity, .assistantCommand) { padding: 0; border: 0; background: none; color: inherit; }
    #assistant .assistantEntity { text-decoration-line: underline; text-decoration-style: dotted; text-underline-offset: 2px; }
    #assistant .assistantEntity:hover { color: var(--header-active); }
    #assistant .assistantEntity > span { display: inline-block; margin-right: .35em; opacity: .55; font-size: .9em; }
    #assistant .assistantEntity > .assistantGood { width: 1.2em; height: 1.2em; margin-right: .3em; vertical-align: -.25em; }
    #assistant .assistantCommand { padding: 0 .4em; border: 1px solid var(--header); border-radius: .35em; }
    #assistant .assistantCommand:hover { background: rgb(0 0 0 / 5%); }
    #assistant .assistantWidget { width: 100%; overflow: hidden; border: 1px solid rgb(0 0 0 / 14%); border-radius: .55em; background: rgb(255 255 255 / 60%); }
    #assistant .assistantWidgetHeader { display: flex; align-items: center; justify-content: space-between; gap: .55em; padding: .4em .7em; border-bottom: 1px solid rgb(0 0 0 / 8%); background: rgb(0 0 0 / 3%); font-weight: 600; }
    #assistant .assistantWidgetHeader .assistantButton { flex: none; padding: .1em .6em; font-size: .9em; font-weight: normal; }
    #assistant .assistantWidgetHeader .assistantButton[aria-pressed="true"] { background: var(--header); color: #fff; }
    #assistant .assistantWidgetNote { padding: .3em .7em 0; opacity: .6; font-size: .9em; }
    #assistant .assistantWidget ul { max-height: 16em; overflow-y: auto; margin: 0; padding: .35em .7em; list-style: none; }
    #assistant .assistantWidget li { display: flex; align-items: baseline; gap: .4em; padding: .1em 0; }
    #assistant .assistantWidget li small { margin-left: auto; opacity: .6; text-align: right; }
    #assistant .assistantWidget li.gone { opacity: .5; }
    #assistant .assistantCard { padding: .6em .7em; }
    #assistant .assistantCardHead { display: flex; align-items: center; gap: .6em; }
    #assistant .assistantCardHead svg { flex: none; width: 3.6em; height: 3.6em; }
    #assistant .assistantCardHead strong { display: block; font-size: 1.05em; }
    #assistant .assistantCardHead small { opacity: .6; }
    #assistant .assistantCard dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .15em .8em; margin: .55em 0 0; }
    #assistant .assistantCard dt { opacity: .6; }
    #assistant .assistantCard dd { margin: 0; }
    #assistant .assistantCardNote { margin: .5em 0 0; opacity: .8; font-size: .92em; }
    #assistant .assistantChart { display: grid; grid-template-columns: minmax(0, max-content) minmax(3em, 1fr) auto; align-items: center; gap: .25em .6em; padding: .45em .7em; }
    #assistant .assistantBar { display: contents; }
    #assistant .assistantBar > span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    #assistant .assistantBar > span:last-child { font-variant-numeric: tabular-nums; opacity: .75; text-align: right; }
    #assistant .assistantBarTrack { height: .75em; border-radius: .2em; background: rgb(0 0 0 / 6%); }
    #assistant .assistantBarTrack i { display: block; height: 100%; min-width: 1px; border-radius: .2em; background: var(--header); }
    #assistant .assistantPie { display: flex; align-items: center; gap: .8em; padding: .45em .7em; }
    #assistant .assistantPie svg { flex: none; width: 6.5em; height: 6.5em; }
    #assistant .assistantPie ul { flex: 1; padding: 0; }
    #assistant .assistantPie li i { flex: none; width: .75em; height: .75em; border-radius: .15em; }
    #assistant .assistantChoices { margin: 0; padding: .5em .7em; }
    #assistant .assistantChartCaption { padding: 0 .7em .45em; opacity: .6; font-size: .88em; }
    #assistant .assistantInset { position: relative; display: grid; place-items: center; width: 100%; aspect-ratio: 480 / 300; padding: 0; border: 0; background: rgb(0 0 0 / 4%); color: inherit; }
    #assistant .assistantInset :is(img, svg) { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
    #assistant .assistantInset span { opacity: .6; font-size: .9em; }
    #assistant .assistantSource { padding: .45em .7em; }
    #assistant .assistantSource a { color: inherit; }
    #assistant .assistantEmblem { display: block; width: 9em; height: 9em; margin: .5em auto; }
    #assistant .assistantNoticeItem { padding: .4em .6em; border-left: 3px solid var(--header); border-radius: .25em; background: rgb(0 0 0 / 4%); font-size: .9em; }
    #assistant .assistantDivider { display: flex; align-items: center; gap: .6em; margin: .8em 0; opacity: .5; font-size: .78em; text-transform: uppercase; letter-spacing: .06em; }
    #assistant .assistantDivider::before, #assistant .assistantDivider::after { content: ""; flex: 1; height: 1px; background: currentcolor; }

    #assistant .assistantActions { display: flex; flex-wrap: wrap; gap: .4em; margin-top: .5em; }
    #assistant .assistantButton { padding: .25em .7em; border: 1px solid var(--header); border-radius: .35em; background: none; color: inherit; }
    #assistant .assistantButton:hover:not(:disabled) { background: rgb(0 0 0 / 5%); }
    #assistant .assistantPrimary { background: var(--header); color: #fff; }
    #assistant .assistantPrimary:hover:not(:disabled) { background: var(--header-active); }
    #assistant .assistantLink { padding: 0; border: 0; background: none; color: inherit; text-decoration: underline; }
    #assistant .assistantLink:hover:not(:disabled) { color: var(--header-active); }

    #assistant .assistantFeedback { display: flex; gap: .15em; margin-top: .2em; }
    #assistant .assistantFeedback button { padding: 0 .2em; border: 0; background: none; opacity: .3; font-size: .9em; }
    #assistant .assistantFeedback button:hover { opacity: .7; }
    #assistant .assistantFeedback button[aria-pressed="true"] { opacity: 1; }

    #assistant .assistantTyping { display: flex; align-items: center; gap: .28em; padding: .2em .1em; opacity: .7; }
    #assistant .assistantTyping i { width: .4em; height: .4em; border-radius: 50%; background: currentcolor; animation: assistantTyping 1.2s infinite ease-in-out; }
    #assistant .assistantTyping i:nth-child(2) { animation-delay: .15s; }
    #assistant .assistantTyping i:nth-child(3) { animation-delay: .3s; margin-right: .35em; }
    @keyframes assistantTyping { 0%, 60%, 100% { opacity: .25; transform: none; } 30% { opacity: .9; transform: translateY(-.18em); } }
    @media (prefers-reduced-motion: reduce) { #assistant .assistantTyping i { animation: none; } }

    #assistantContext { flex: none; align-self: flex-start; padding: .1em .55em; border-radius: 1em; background: rgb(0 0 0 / 6%); font-size: .9em; }
    #assistantNotice { flex: none; max-height: 30%; overflow-y: auto; padding: .45em .6em; border-left: 3px solid var(--header); border-radius: .25em; background: rgb(0 0 0 / 5%); font-size: .9em; }
    #assistantNotice p { margin: 0 0 .3em; }

    #assistantComposer { flex: none; display: flex; flex-wrap: wrap; align-items: flex-end; gap: .4em; padding: .3em .3em .3em .6em; border: 1px solid rgb(0 0 0 / 20%); border-radius: .6em; background: rgb(255 255 255 / 70%); }
    #assistantComposer:focus-within { border-color: var(--header); }
    #assistantQuestion { flex: 1; min-width: 0; height: 1.7em; max-height: 108px; padding: .2em 0; border: 0; outline: none; background: none; resize: none; font: inherit; line-height: 1.4; }
    #assistantAsk { flex: none; display: flex; align-items: center; justify-content: center; width: 1.9em; height: 1.9em; padding: 0; border: 0; border-radius: .45em; background: var(--header); color: #fff; }
    #assistantAsk::before { margin: 0; }
    #assistantAsk:hover { background: var(--header-active); }
    #assistantQuestion:placeholder-shown + #assistantAsk:not(.busy) { opacity: .45; }
    #assistantAttachments { flex-basis: 100%; display: flex; flex-wrap: wrap; gap: .4em; padding-top: .3em; }
    #assistantAttachments:not([hidden]) ~ #assistantAsk:not(.busy) { opacity: 1; }
    #assistant .assistantAttachment { position: relative; }
    #assistant .assistantAttachment img { display: block; max-width: 6em; height: 3.2em; object-fit: cover; border-radius: .3em; }
    #assistant .assistantAttachment button { position: absolute; top: -.4em; right: -.4em; width: 1.4em; height: 1.4em; padding: 0; border: 0; border-radius: 50%; background: rgb(0 0 0 / 65%); color: #fff; font-size: .8em; line-height: 1; }

    #assistant .assistantFooter { flex: none; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .2em .8em; padding-top: .4em; border-top: 1px solid rgb(0 0 0 / 10%); font-size: .9em; }
    #assistant .assistantFooter > span { display: flex; flex-wrap: wrap; align-items: center; gap: .2em .7em; }
    #assistant .assistantFooter a { color: inherit; }
    #assistantTier { padding: 0 .5em; border-radius: 1em; background: var(--header); color: #fff; }

    #assistant .assistantViewHeader { display: flex; justify-content: space-between; align-items: center; padding-bottom: .45em; border-bottom: 1px solid rgb(0 0 0 / 15%); }
    #assistant .assistantChatRow { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: .1em .6em; padding: .45em .3em; border-bottom: 1px solid rgb(0 0 0 / 8%); }
    #assistant .assistantChatRow:hover, #assistant .assistantChatRow.current { background: rgb(0 0 0 / 4%); }
    #assistant .assistantChatRow.current .assistantChatTitle { font-weight: bold; }
    #assistant .assistantChatTitle { overflow: hidden; padding: 0; border: 0; background: none; color: inherit; text-align: left; text-overflow: ellipsis; white-space: nowrap; }
    #assistant .assistantChatRow :is(time, small) { font-size: .9em; opacity: .65; }
    #assistant .assistantChatRow small { grid-column: 1 / -1; }
    #assistant .assistantDelete { padding: 0 .2em; border: 0; background: none; opacity: .4; }
    #assistant .assistantDelete:is(:hover, :focus-visible) { opacity: 1; }
    #assistant .assistantEmpty { padding: 1em 0; opacity: .65; }

    #assistantKey h3 { margin: 0 0 .4em; font-size: 1.1em; }
    #assistantKey p { margin: 0 0 .5em; }
    #assistantKey .assistantFields { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .45em .6em; margin: .8em 0 .4em; }
    #assistantKey .assistantFields :is(input, select) { width: 100%; box-sizing: border-box; }
    #assistantKey .assistantFields a { grid-column: 2; justify-self: start; color: inherit; font-size: .9em; }
    #assistantLocalHint { font-size: .9em; opacity: .8; }
    #assistantDiscoveryError { min-height: 1.2em; color: #a3262e; font-size: .9em; overflow-wrap: anywhere; }
    #assistant .assistantSheetActions { display: flex; justify-content: flex-end; gap: .5em; margin-top: .4em; }
  </style>`;function gg(){let e=le.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``),t=`<div id="${z}" class="dialog stable">
    ${hg}
    <div id="assistantTranscript" role="log" aria-live="polite" aria-label="${r(`Assistant chat`)}"></div>

    <div id="assistantChats" hidden>
      <div class="assistantViewHeader">
        <strong>${r(`Chats`)}</strong>
        <button type="button" class="assistantLink" data-action="new-chat">+ ${r(`New chat`)}</button>
      </div>
      <div id="assistantChatList"></div>
    </div>

    <form id="assistantKey" hidden>
      <h3>${r(`Connect your AI key`)}</h3>
      <p>${r(`Unlimited questions, and I can read and edit this map. Your key stays in this browser and goes only to the provider. I run scripts in this page to read your map. Only use me on maps from sources you trust.`)}</p>
      <div class="assistantFields">
        <label for="assistantProvider">${r(`Provider`)}</label>
        <select id="assistantProvider">${e}</select>
        <label id="assistantModelLabel" for="assistantModel">${r(`Model`)}</label>
        <input id="assistantModel" list="assistantModels" autocomplete="off" spellcheck="false" />
        <label for="assistantApiKey" data-remote>${r(`API key`)}</label>
        <input id="assistantApiKey" type="password" autocomplete="off" data-remote />
        <a id="assistantKeyLink" target="_blank" rel="noopener noreferrer" data-remote>${r(`Where to get one`)}</a>
        <label for="assistantLocalUrl" data-local>${r(`Server`)}</label>
        <input id="assistantLocalUrl" autocomplete="off" spellcheck="false" data-local />
      </div>
      <datalist id="assistantModels"></datalist>
      <p id="assistantLocalHint" data-local>ⓘ ${r(`Local models need no key. Point to the server and enter the model name. Set the server's context window to at least 8k tokens (Ollama's num_ctx).`)}</p>
      <div id="assistantDiscoveryError" role="status"></div>
      <div class="assistantSheetActions">
        <button type="button" class="assistantButton" data-action="close-key">${r(`Cancel`)}</button>
        <button type="button" id="assistantDisconnect" class="assistantButton" data-action="disconnect">${r(`Disconnect`)}</button>
        <button type="submit" class="assistantButton assistantPrimary">${r(`Connect`)}</button>
      </div>
    </form>

    <div id="assistantContext" hidden></div>

    <div id="assistantNotice" role="status" hidden>
      <div id="assistantNoticeText"></div>
      <div id="assistantNoticeActions" class="assistantActions">
        <button type="button" id="assistantRetry" class="assistantButton" data-action="retry">${r(`Retry`)}</button>
        <button type="button" id="assistantNoticeSignIn" class="assistantButton" data-action="sign-in">${r(`Sign in`)}</button>
        <button type="button" id="assistantNoticeKey" class="assistantButton assistantPrimary" data-action="key"></button>
      </div>
      <div id="assistantLong">
        <p>${r(`This chat is getting long — each question re-sends all of it.`)}</p>
        <button type="button" class="assistantButton" data-action="new-chat">${r(`Start a new chat`)}</button>
      </div>
    </div>

    <div id="assistantComposer">
      <div id="assistantAttachments" hidden></div>
      <textarea id="assistantQuestion" rows="1" maxlength="${fh}" aria-label="${r(`Your question`)}" placeholder="${r(`Ask a question…`)}"></textarea>
      <button id="assistantAsk" type="button"></button>
    </div>

    <div class="assistantFooter">
      <span>
        <a href="${hh}" target="_blank" rel="noopener noreferrer">Discord</a>
        <a href="${gh}" target="_blank" rel="noopener noreferrer">Patreon</a>
        <a href="${mh}" target="_blank" rel="noopener noreferrer">${r(`Policy`)}</a>
      </span>
      <span id="assistantAccount">
        <span id="assistantTier"></span>
        <span id="assistantStatus"></span>
        <button type="button" id="assistantSignIn" class="assistantLink" data-action="sign-in">${r(`Sign in`)}</button>
        <button type="button" id="assistantSignOut" class="assistantLink" data-action="sign-out">${r(`Sign out`)}</button>
        <button type="button" id="assistantUseKey" class="assistantLink" data-action="key"></button>
      </span>
    </div>
  </div>`;T(`dialogs`).insertAdjacentHTML(`beforeend`,t),X(z).addEventListener(`click`,_g),X(`assistantTranscript`).addEventListener(`toggle`,a_,!0),X(`assistantAsk`).addEventListener(`click`,()=>H?l1():void i1());let n=X(`assistantQuestion`);n.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.shiftKey||e.isComposing||(e.preventDefault(),H||i1())}),n.addEventListener(`input`,()=>m_(n)),n.addEventListener(`paste`,e=>{let t=Array.from(e.clipboardData?.files??[]).filter(e=>e.type.startsWith(`image/`));t.length&&(e.preventDefault(),s1(t))}),X(`assistantKey`).addEventListener(`submit`,e=>{e.preventDefault(),function(){let e=ce();cl.save()&&(e?Z(`chat`):n_())}()}),cl.wire()}function _g(e){let t=e.target.closest(`[data-action]`);if(!t||t.disabled)return;let{action:n,id:r,index:i,rating:a}=t.dataset;n===`new-chat`?n_():n===`key`?H||(Z(`key`),cl.fill()):n===`close-key`?Z(`chat`):n===`disconnect`?(ue(),n_(),__()):n===`sign-in`?pi():n===`sign-out`?e1():n===`retry`?U?.retry?.():n===`open-chat`&&r?function(e){B=la(e),p_(),R.clearMarks(),Z(`chat`)}(r):n===`delete-chat`&&r?function(e){(function(e){O=O.filter(t=>t.id!==e),ta===e&&(ta=``,localStorage.removeItem(_i)),ma()})(e),B?.id===e&&(B=void 0,R.clearMarks()),l_()}(r):n===`apply`||n===`undo`||n===`redo`||n===`discard`?t1(n,Number(i)):n===`rate`?r1(Number(i),a):n===`entity`&&r?R.openEntity(r):n===`command`&&r?R.runCommand(r):n===`mark`?function(e){let t=B?.items[e];t?.kind===`widget`&&t.widget.type===`entities`&&(R.toggleMarks(t.widget),Q(!0))}(Number(i)):n===`choose`?n1(Number(i),Number(t.dataset.choice)):n===`inset`?function(e){let t=B?.items[e];t?.kind===`widget`&&t.widget.type===`inset`&&R.revealInset(t.widget)}(Number(i)):n===`detach`&&function(e){q.splice(e,1),c1(),X(`assistantQuestion`).focus()}(Number(i))}async function e_(){try{await oa()}catch{U={text:r(`Chats could not be loaded.`),retry:()=>void e_()},r_();return}let e=J();ng=I.id(),B=ca(),lg(B)&&B?.tier===e||(B=e?ua(e,I.id(),I.name()):void 0),rg=e,W=!0,U=null,r_(),h_(),ci()&&e!==`key`&&__()}function t_(){let e=J();B=e?ua(e,I.id(),I.name()):void 0,rg=e,p_(),R.clearMarks();let t=X(`assistantQuestion`);t.value=``,m_(t),Z(`chat`)}function n_(){!H&&W&&t_()}function Z(e){V===`key`&&e!==`key`&&cl.cancelDiscovery(),V=e,r_()}function r_(e=!1){let t=!lg(B);X(`assistantTranscript`).hidden=V!==`chat`,X(`assistantChats`).hidden=V!==`chats`,X(`assistantKey`).hidden=V!==`key`,X(`assistantComposer`).hidden=V!==`chat`||t,g_();let n=w(`assistantOpenChats`);n&&(n.disabled=H||!W);let r=X(`assistantAsk`);r.className=H?`busy icon-cancel`:`icon-right-big`,r.setAttribute(`aria-label`,H?`Stop`:`Send`),r.title=H?`Stop`:`Send (Enter)`,V===`chat`&&Q(e),V===`chats`&&l_(),f_(),d_()}function Q(e=!1){if(!Y){dg=!0;return}let t=X(`assistantTranscript`),n=t.scrollTop,i=B?.items??[],o=J(),s=B?.mapId===I.id(),c=lg(B),l=!H&&c,u=i.length?``:s_(o);i.forEach((e,t)=>{e!==U?.item&&(u+=c_(e,{index:t,live:s,canAsk:l}))}),W&&!c&&(B||o)&&(u+=`<div class="assistantItem assistantNoticeItem">${r(`Start a new chat to continue`)}
      <div class="assistantActions"><button type="button" class="assistantButton" data-action="new-chat">${r(`New chat`)}</button></div>
    </div>`),H&&K&&(u+=i_(K,ag,`live`)),H&&(u+=`<div class="assistantTyping"><i></i><i></i><i></i>${a(ig)}…</div>`),t.innerHTML=u,t.scrollTop=e?n:t.scrollHeight}function i_(e,t,n){let i=n===`live`?a(e):ir(e);return`<details class="assistantItem assistantReasoning" data-reasoning="${n}"${t?` open`:``}>
    <summary>${r(`Thought process`)}</summary>
    <div>${i}</div>
  </details>`}function a_(e){let t=e.target;if(!(t instanceof HTMLDetailsElement)||!t.dataset.reasoning)return;if(t.dataset.reasoning===`live`){ag=t.open;return}let n=B?.items[Number(t.dataset.reasoning)];n&&(t.open?sg.add(n):sg.delete(n))}function o_(e){K=e,og||=requestAnimationFrame(()=>{if(og=0,!H||V!==`chat`)return;let e=X(`assistantTranscript`),t=e.scrollHeight-e.scrollTop-e.clientHeight<40,n=e.querySelector(`[data-reasoning="live"] > div`);if(!n)return Q(!t);let r=n.textContent??``;K.startsWith(r)?n.append(K.slice(r.length)):n.textContent=K,t&&(e.scrollTop=e.scrollHeight)})}function s_(e){let t=G?a(G):``,n=e?e===`key`?[r(`Hi! Ask about the Fantasy Map Generator or this map. I can read and propose changes to your map.`),t?r(`I can work on the note “{{note}}”.`,{note:t}):``]:[r(`Hi! Ask anything about the Fantasy Map Generator.`),t?r(`Connect your own AI key and I can write the note “{{note}}”, and read, answer questions about and edit this map, with no daily limit.`,{note:t}):r(`Connect your own AI key and I can read this map, answer questions about it and edit it, with no daily limit.`)]:[r(`The free Assistant runs only on the official site. Connect your own AI key or a local model to ask questions here.`)],i=e===`key`?``:`<div class="assistantActions"><button type="button" class="assistantButton assistantPrimary" data-action="key">🔑 ${r(`Connect your AI key`)}</button></div>`;return`<div class="assistantItem assistantWelcome">${n.filter(Boolean).map(e=>`<p>${e}</p>`).join(``)}${i}</div>`}function c_(e,t){let{index:n,live:i}=t;if(e.kind===`question`)return`<div class="assistantItem assistantQuestion">${e.images?.length?`<div class="assistantQuestionImages">${e.images.map(e=>`<img src="${a(e)}" alt="${r(`Attached image`)}" />`).join(``)}</div>`:``}${a(e.text)}</div>`;if(e.kind===`answer`){let t=e.ratingId==null?``:`<div class="assistantFeedback">${[`up`,`down`].map(t=>`<button type="button" data-action="rate" data-index="${n}" data-rating="${t}" aria-pressed="${e.rating===t}" aria-label="${t===`up`?`Good answer`:`Bad answer`}">${t===`up`?`👍`:`👎`}</button>`).join(``)}</div>`;return`<div class="assistantItem assistantAnswer">${R.answer(e.text,i)}${t}</div>`}if(e.kind===`step`){let{result:t}=e,n=t?t.ok?r(`Read the map`):r(`Map read failed`):r(`Reading the map`),i=t?t.ok?[t.value,...t.logs].join(`
`):t.error?.message:``;return`<details class="assistantItem assistantStep${t&&!t.ok?` failed`:``}">
      <summary>${n}${t?` · ${t.ms} ms`:``}</summary>
      <pre>${a(e.code)}</pre>${i?`<pre>${a(i)}</pre>`:``}
    </details>`}return e.kind===`reasoning`?i_(e.text,sg.has(e),String(n)):e.kind===`proposal`?nf.html(e.proposal,n,I.id()):e.kind===`divider`?`<div class="assistantDivider">${r(`New memory`)}</div>`:e.kind===`widget`?R.html(e.widget,t):`<div class="assistantItem assistantNoticeItem">${ir(e.text)}</div>`}function l_(){let e=sa();X(`assistantChatList`).innerHTML=e.length?e.map(u_).join(``):`<div class="assistantEmpty">${r(`No chats yet.`)}</div>`}function u_(e){let t=cg(e),n=[a(e.mapName)+(e.mapId===I.id()?``:` (other map)`),e.tier===`key`?`🔑`:``,t?`${i(t)} tokens`:``].filter(Boolean).join(` · `),o=a(e.title),s=new Date(e.updated);return`<div class="assistantChatRow${e===B?` current`:``}">
    <button type="button" class="assistantChatTitle" data-action="open-chat" data-id="${e.id}" title="${o}">${o}</button>
    <time datetime="${s.toISOString()}" title="${s.toLocaleString()}">${u1(e.updated)}</time>
    <button type="button" class="assistantDelete icon-trash" data-action="delete-chat" data-id="${e.id}" aria-label="${r(`Delete chat {{- title}}`,{title:o})}"></button>
    <small>${n}</small>
  </div>`}function d_(){let e=J(),t=ae();X(`assistantTier`).hidden=e!==`guest`&&e!==`member`,X(`assistantTier`).textContent=e===`member`?`Member`:`Guest`,X(`assistantStatus`).textContent=e===`key`?`${t.provider===`local`?`Local`:`🔑`} ${t.model} · ${i(cg(B))} tokens`:e&&eg?d1(eg):``,X(`assistantSignIn`).hidden=e!==`guest`,X(`assistantSignOut`).hidden=e!==`member`,X(`assistantUseKey`).textContent=e===`key`?`Key`:`Use key`;for(let e of X(`assistantAccount`).querySelectorAll(`button`))e.disabled=H||!W}function f_(){let e=!!(B&&pa(B)),t=!!U?.item,n=J();X(`assistantNotice`).hidden=V!==`chat`||!U&&!e,X(`assistantNoticeText`).hidden=!U,X(`assistantNoticeText`).innerHTML=U?ir(U.text):``,X(`assistantRetry`).hidden=!U?.retry,X(`assistantNoticeSignIn`).hidden=!t||n!==`guest`,X(`assistantNoticeKey`).hidden=!t,X(`assistantNoticeKey`).textContent=n===`key`?`Key`:`🔑 ${r(`Connect your AI key`)}`,X(`assistantNoticeActions`).hidden=!U?.retry&&!t,X(`assistantLong`).hidden=!e;for(let e of X(`assistantNotice`).querySelectorAll(`button`))e.disabled=H}function $(e){U=e,f_()}function p_(){U=null}function m_(e){e.style.height=``,e.value&&(e.style.height=`${e.scrollHeight}px`)}async function h_(){let t=await e.NotesEditor.current();G=t?t.name||t.id:null,g_(),V===`chat`&&!B?.items.length&&Q()}function g_(){X(`assistantContext`).textContent=G?`Note: ${G}`:``,X(`assistantContext`).hidden=V!==`chat`||!G}async function __(){if(ci()&&J()!==`key`){try{eg=await fi()}catch(e){eg=e instanceof D&&e.code===`unauthorized`?await fi().catch(()=>null):null}W&&rg!==J()&&n_(),d_()}}async function e1(){await mi(),n_(),__()}function t1(e,t){let i=B,a=i?.items[t];if(i&&a?.kind===`proposal`){try{e===`discard`?M.discard(a.proposal):M.run(e,a.proposal,I.id())||$({text:r(e===`undo`?`The map changed since; Undo is unavailable.`:`The map changed since; Apply is unavailable.`)}),fa(i)}catch(e){$({text:n(e)})}B===i&&V===`chat`&&(Q(),h_())}}async function n1(e,t){let n=B,r=n?.items[e];if(!n||r?.kind!==`widget`||r.widget.type!==`choices`||r.widget.picked!==void 0)return;let{widget:i}=r,a=i.choices[t];if(!a)return;if(!a.operations){if(H||!lg(n))return;i.picked=t,X(`assistantQuestion`).value=a.label,i1();return}if(await M.prepare(a.operations),i.picked!==void 0)return;let o=n.items.filter(e=>e.kind===`proposal`).length,s=M.propose(a.label,a.operations,o+1,I.id());typeof s==`string`?$({text:s}):(i.picked=t,da(n,{kind:`proposal`,proposal:s}),Q())}async function r1(e,t){let n=B,r=n?.items[e];if(!n||r?.kind!==`answer`||r.ratingId==null||r.rating===t)return;let i=e=>{r.rating=e,fa(n),B===n&&V===`chat`&&Q()},a=r.rating;i(t);try{await di(r.ratingId,t)}catch(e){i(a),e instanceof D&&e.code===`unauthorized`&&__()}}async function i1(){if(H||!lg(B))return;let e=X(`assistantQuestion`),t=q,r=function(e){let t=e.trim();return t&&t.length<=fh?t:null}(e.value)??(t.length&&!e.value.trim()?``:null);if(r===null)return;if(t.length&&B.tier!==`key`)return $({text:o1});e.value=``,m_(e),q=[],c1(),p_(),H=!0,ig=`Thinking`,K=``,ag=!0;let i=new AbortController;_h=i;let a=B,o=a.items.length,s=()=>B===a,c=e=>{e.kind===`reasoning`&&(K=``),da(a,e),s()&&(e.kind===`notice`&&$({text:e.text,item:e}),e.kind===`answer`&&U&&(p_(),f_()),V===`chat`&&Q())},l=e=>{ig=e,s()&&V===`chat`&&Q()};r_();try{a.tier===`key`?await fc(a,r,c,i.signal,{tools:I.tools(a),context:()=>I.context(a),onStatus:l,onReasoning:e=>s()&&o_(e),images:t}):await hi(a,r,c,i.signal)}catch(e){if(!i.signal.aborted){let i={kind:`notice`,text:n(e)};da(a,i),B===a&&$({text:i.text,item:i,retry:()=>a1(a,r,t,o)})}}finally{H=!1,_h=null,K=``,fa(a),r_(),Y&&X(`assistantQuestion`).focus(),__()}}function a1(e,t,n,r){if(H||B!==e)return;let i=e.items.slice(r);i.every(e=>e.kind===`question`||e.kind===`notice`)?e.items.splice(r):i.at(-1)?.kind===`notice`&&e.items.pop(),X(`assistantQuestion`).value=t,q=n,i1()}var o1=r(`Images need your own AI key with a vision model: the free Assistant reads text only.`);async function s1(e){if(J()!==`key`)return $({text:o1});let t=()=>$({text:r(`Image limit per question: {{max}}`,{max:ph})});e.length>ph-q.length&&t();for(let r of e.slice(0,Math.max(ph-q.length,0)))try{let e=await nl.read(r);q.length<ph?q.push(e):t()}catch(e){$({text:n(e)})}c1()}function c1(){let e=X(`assistantAttachments`);e.hidden=!q.length,e.innerHTML=q.map((e,t)=>`<span class="assistantAttachment"><img src="${a(e)}" alt="${r(`Attached image {{number}}`,{number:t+1})}" /><button type="button" data-action="detach" data-index="${t}" aria-label="${r(`Remove image {{number}}`,{number:t+1})}">✕</button></span>`).join(``)}function l1(){_h?.abort()}function u1(e){let t=Math.round((Date.now()-e)/6e4);if(t<1)return`just now`;if(t<60)return`${t} min ago`;let n=Math.round(t/60);if(n<24)return`${n} h ago`;let r=Math.round(n/24);return r===1?`yesterday`:r<30?`${r} days ago`:new Date(e).toLocaleDateString()}window.addEventListener(`map:generated`,()=>{W&&ng!==I.id()&&(ng=I.id(),l1(),t_(),h_())}),window.addEventListener(`notes:context-changed`,()=>{ug()&&h_()});var d1=e=>e.remaining?`${e.remaining} question${e.remaining===1?``:`s`} left today`:r(`No questions left today`),f1={open:fg,toggle:function(){Y?rr.close(z):fg()},ask:async function(e){fg(),await tg,lg(B)?V!==`chat`&&Z(`chat`):t_();let t=X(`assistantQuestion`),n=t.value;if(H)n.trim()||(t.value=e),m_(t);else{t.value=e;let r=i1();t.value=n,m_(t),await r}}};export{f1 as Assistant};