import{i as e,t}from"./rolldown-runtime-9C0vUP4u.js";import{Ct as n,Er as r,Ma as i,Mi as a,Pi as o,Qt as s,Rn as c,Ti as l,Ut as u,Xn as d,_a as f,n as p,rn as m}from"./options-model-g1quuUeT.js";import{B as h,O as g,a as _,i as v,r as y,t as b}from"./node-utils-C6c-U09T.js";import{t as x}from"./controllers-DcUC90yF.js";import{c as S,o as C}from"./draw-heightmap-D6JxLIIg.js";import{C as ee,_ as te,b as ne,m as w}from"./color-utils-CgffuQww.js";import{Vt as re,l as T,t as E}from"./layers-BfH8EJ-D.js";import{t as D}from"./map-pointer-Cf6zH0Xs.js";import{t as O}from"./dialog-BGHaf-ct.js";import{t as k}from"./drag-D0_6nXWx.js";import{O as A,T as j,i as M,r as N,w as ie}from"./index-GMZ7MzOX.js";import{C as ae,L as oe,P as se,c as ce,f as le,w as ue}from"./app-qdxBEmce.js";import{t as de}from"./map-restoration-DPkRPsfJ.js";import{t as P}from"./heightmap-generator-BABUQZ_L.js";import{n as et,t as tt}from"./brush-circle-BBu1G_Ih.js";import{n as F}from"./viewport-CaSi_67N.js";import{t as nt}from"./services-BzIJTRAR.js";import{n as rt}from"./file-name-B95gRTjS.js";import{t as I}from"./state-BSYQvKgg.js";import{t as it}from"./camera-8e9lhl30.js";import{t as at}from"./sortable-list-DCq77rGp.js";import{t as ot}from"./status-line-2RqaakxJ.js";import{t as L}from"./toasts-BWfgyVDa.js";import{l as st,p as ct,u as lt,y as ut}from"./common-utils-9bBtbVSY.js";import{t as dt}from"./brush-utils-B5xtY9tr.js";import{n as en,r as tn,u as nn}from"./local-db-By_UYKT0.js";import{n as rn}from"./logger-mqc6L8RD.js";var an=t(((e,t,n)=>{(function(){function e(e){if(e||={},this.method=e.method||2,this.colors=e.colors||256,this.initColors=e.initColors||4096,this.initDist=e.initDist||.01,this.distIncr=e.distIncr||.005,this.hueGroups=e.hueGroups||10,this.satGroups=e.satGroups||10,this.lumGroups=e.lumGroups||10,this.minHueCols=e.minHueCols||0,this.hueStats=this.minHueCols?new n(this.hueGroups,this.minHueCols):null,this.boxSize=e.boxSize||[64,64],this.boxPxls=e.boxPxls||2,this.palLocked=!1,this.dithKern=e.dithKern||null,this.dithSerp=e.dithSerp||!1,this.dithDelta=e.dithDelta||0,this.histogram={},this.idxrgb=e.palette?e.palette.slice(0):[],this.idxi32=[],this.i32idx={},this.i32rgb={},this.useCache=e.useCache!==!1,this.cacheFreq=e.cacheFreq||10,this.reIndex=e.reIndex||this.idxrgb.length==0,this.colorDist=e.colorDist==`manhattan`?l:s,this.idxrgb.length>0){var t=this;this.idxrgb.forEach(function(e,n){var r=(255<<24|e[2]<<16|e[1]<<8|e[0])>>>0;t.idxi32[n]=r,t.i32idx[r]=n,t.i32rgb[r]=e})}}e.prototype.sample=function(e,t){if(this.palLocked)throw`Cannot sample additional images, palette already assembled.`;var n=g(e,t);switch(this.method){case 1:this.colorStats1D(n.buf32);break;case 2:this.colorStats2D(n.buf32,n.width)}},e.prototype.reduce=function(e,t,n,r){if(this.palLocked||this.buildPal(),n||=this.dithKern,r=r===void 0?this.dithSerp:r,t||=1,n)var i=this.dither(e,n,r);else for(var a=g(e).buf32,o=a.length,i=new Uint32Array(o),s=0;s<o;s++){var c=a[s];i[s]=this.nearestColor(c)}if(t==1)return new Uint8Array(i.buffer);if(t==2){for(var l=[],o=i.length,s=0;s<o;s++){var c=i[s];l[s]=this.i32idx[c]}return l}},e.prototype.dither=function(e,t,n){var r={FloydSteinberg:[[7/16,1,0],[3/16,-1,1],[5/16,0,1],[1/16,1,1]],FalseFloydSteinberg:[[3/8,1,0],[3/8,0,1],[.25,1,1]],Stucki:[[8/42,1,0],[4/42,2,0],[2/42,-2,1],[4/42,-1,1],[8/42,0,1],[4/42,1,1],[2/42,2,1],[1/42,-2,2],[2/42,-1,2],[4/42,0,2],[2/42,1,2],[1/42,2,2]],Atkinson:[[1/8,1,0],[1/8,2,0],[1/8,-1,1],[1/8,0,1],[1/8,1,1],[1/8,0,2]],Jarvis:[[7/48,1,0],[5/48,2,0],[3/48,-2,1],[5/48,-1,1],[7/48,0,1],[5/48,1,1],[3/48,2,1],[1/48,-2,2],[3/48,-1,2],[5/48,0,2],[3/48,1,2],[1/48,2,2]],Burkes:[[.25,1,0],[.125,2,0],[2/32,-2,1],[.125,-1,1],[.25,0,1],[.125,1,1],[2/32,2,1]],Sierra:[[5/32,1,0],[3/32,2,0],[2/32,-2,1],[.125,-1,1],[5/32,0,1],[.125,1,1],[2/32,2,1],[2/32,-1,2],[3/32,0,2],[2/32,1,2]],TwoSierra:[[.25,1,0],[3/16,2,0],[1/16,-2,1],[.125,-1,1],[3/16,0,1],[.125,1,1],[1/16,2,1]],SierraLite:[[.5,1,0],[.25,-1,1],[.25,0,1]]};if(!t||!r[t])throw`Unknown dithering kernel: `+t;var i=r[t],a=g(e),o=a.buf32,s=a.width,c=a.height;o.length;for(var l=n?-1:1,u=0;u<c;u++){n&&(l*=-1);for(var d=u*s,f=l==1?0:s-1,p=l==1?s:0;f!==p;f+=l){var m=d+f,h=o[m],_=h&255,v=(h&65280)>>8,y=(h&0xff0000)>>16,b=this.nearestColor(h),x=b&255,S=(b&65280)>>8,C=(b&0xff0000)>>16;if(o[m]=255<<24|C<<16|S<<8|x,!(this.dithDelta&&this.colorDist([_,v,y],[x,S,C])<this.dithDelta))for(var ee=_-x,te=v-S,ne=y-C,w=l==1?0:i.length-1,re=l==1?i.length:0;w!==re;w+=l){var T=i[w][1]*l,E=i[w][2],D=E*s;if(T+f>=0&&T+f<s&&E+u>=0&&E+u<c){var O=i[w][0],k=m+(D+T),A=o[k]&255,j=(o[k]&65280)>>8,M=(o[k]&0xff0000)>>16,N=Math.max(0,Math.min(255,A+ee*O)),ie=Math.max(0,Math.min(255,j+te*O));o[k]=255<<24|Math.max(0,Math.min(255,M+ne*O))<<16|ie<<8|N}}}}return o},e.prototype.buildPal=function(e){if(!(this.palLocked||this.idxrgb.length>0&&this.idxrgb.length<=this.colors)){var t=this.histogram,n=y(t,!0);if(n.length==0)throw`Nothing has been sampled, palette cannot be built.`;switch(this.method){case 1:for(var r=this.initColors,i=t[n[r-1]],a=n.slice(0,r),o=r,s=n.length;o<s&&t[n[o]]==i;)a.push(n[o++]);this.hueStats&&this.hueStats.inject(a);break;case 2:var a=n}a=a.map(function(e){return+e}),this.reducePal(a),!e&&this.reIndex&&this.sortPal(),this.useCache&&this.cacheHistogram(a),this.palLocked=!0}},e.prototype.palette=function(e,t){return this.buildPal(t),e?this.idxrgb:new Uint8Array(new Uint32Array(this.idxi32).buffer)},e.prototype.prunePal=function(e){for(var t,n=0;n<this.idxrgb.length;n++)e[n]||(t=this.idxi32[n],this.idxrgb[n]=null,this.idxi32[n]=null,delete this.i32idx[t]);if(this.reIndex){for(var r=[],i=[],a={},n=0,o=0;n<this.idxrgb.length;n++)this.idxrgb[n]&&(t=this.idxi32[n],r[o]=this.idxrgb[n],a[t]=o,i[o]=t,o++);this.idxrgb=r,this.idxi32=i,this.i32idx=a}},e.prototype.reducePal=function(e){if(this.idxrgb.length>this.colors){for(var t=e.length,n={},r=0,i,a=!1,o=0;o<t;o++)r==this.colors&&!a&&(this.prunePal(n),a=!0),i=this.nearestIndex(e[o]),r<this.colors&&!n[i]&&(n[i]=!0,r++);a||=(this.prunePal(n),!0)}else{var s=e.map(function(e){return[e&255,(e&65280)>>8,(e&0xff0000)>>16]}),t=s.length,c=t,l=this.initDist;if(c>this.colors){for(;c>this.colors;){for(var u=[],o=0;o<t;o++){var d=s[o];if(e[o],d)for(var f=o+1;f<t;f++){var p=s[f],m=e[f];if(p){var g=this.colorDist(d,p);g<l&&(u.push([f,p,m,g]),delete s[f],c--)}}}l+=c>this.colors*3?this.initDist:this.distIncr}if(c<this.colors){h.call(u,function(e,t){return t[3]-e[3]});for(var _=0;c<this.colors;)s[u[_][0]]=u[_][1],c++,_++}}for(var t=s.length,o=0;o<t;o++)s[o]&&(this.idxrgb.push(s[o]),this.idxi32.push(e[o]),this.i32idx[e[o]]=this.idxi32.length-1,this.i32rgb[e[o]]=s[o])}},e.prototype.colorStats1D=function(e){for(var t=this.histogram,n,r=e.length,i=0;i<r;i++)((n=e[i])&0xff000000)>>24&&(this.hueStats&&this.hueStats.check(n),n in t?t[n]++:t[n]=1)},e.prototype.colorStats2D=function(e,t){var n=this.boxSize[0],r=this.boxSize[1],i=n*r,a=_(t,e.length/t,n,r),o=this.histogram,s=this;a.forEach(function(n){var r=Math.max(Math.round(n.w*n.h/i)*s.boxPxls,2),a={},c;v(n,t,function(t){((c=e[t])&0xff000000)>>24&&(s.hueStats&&s.hueStats.check(c),c in o?o[c]++:c in a?++a[c]>=r&&(o[c]=a[c]):a[c]=1)})}),this.hueStats&&this.hueStats.inject(o)},e.prototype.sortPal=function(){var e=this;this.idxi32.sort(function(t,n){var r=e.i32idx[t],i=e.i32idx[n],a=e.idxrgb[r],o=e.idxrgb[i],s=u(a[0],a[1],a[2]),c=u(o[0],o[1],o[2]),l=a[0]==a[1]&&a[1]==a[2]?-1:d(s.h,e.hueGroups),m=(o[0]==o[1]&&o[1]==o[2]?-1:d(c.h,e.hueGroups))-l;if(m)return-m;var h=p(+c.l.toFixed(2))-p(+s.l.toFixed(2));if(h)return-h;var g=f(+c.s.toFixed(2))-f(+s.s.toFixed(2));if(g)return-g}),this.idxi32.forEach(function(t,n){e.idxrgb[n]=e.i32rgb[t],e.i32idx[t]=n})},e.prototype.nearestColor=function(e){var t=this.nearestIndex(e);return t===null?0:this.idxi32[t]},e.prototype.nearestIndex=function(e){if(!((e&0xff000000)>>24))return null;if(this.useCache&&``+e in this.i32idx)return this.i32idx[e];for(var t=1e3,n,r=[e&255,(e&65280)>>8,(e&0xff0000)>>16],i=this.idxrgb.length,a=0;a<i;a++)if(this.idxrgb[a]){var o=this.colorDist(r,this.idxrgb[a]);o<t&&(t=o,n=a)}return n},e.prototype.cacheHistogram=function(e){for(var t=0,n=e[t];t<e.length&&this.histogram[n]>=this.cacheFreq;n=e[t++])this.i32idx[n]=this.nearestIndex(n)};function n(e,t){this.numGroups=e,this.minCols=t,this.stats={};for(var n=-1;n<e;n++)this.stats[n]={num:0,cols:[]};this.groupsFull=0}n.prototype.check=function(e){this.groupsFull==this.numGroups+1&&(this.check=function(){});var t=e&255,n=(e&65280)>>8,r=(e&0xff0000)>>16,i=t==n&&n==r?-1:d(u(t,n,r).h,this.numGroups),a=this.stats[i],o=this.minCols;a.num++,a.num>o||(a.num==o&&this.groupsFull++,a.num<=o&&this.stats[i].cols.push(e))},n.prototype.inject=function(e){for(var t=-1;t<this.numGroups;t++)if(this.stats[t].num<=this.minCols)switch(m(e)){case`Array`:this.stats[t].cols.forEach(function(t){e.indexOf(t)==-1&&e.push(t)});break;case`Object`:this.stats[t].cols.forEach(function(t){e[t]?e[t]++:e[t]=1})}};var r=.2126,i=.7152,a=.0722,o=Math.sqrt(r*255*255+i*255*255+a*255*255);function s(e,t){var n=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2];return Math.sqrt(r*n*n+i*s*s+a*c*c)/o}var c=r*255+i*255+a*255;function l(e,t){var n=Math.abs(t[0]-e[0]),o=Math.abs(t[1]-e[1]),s=Math.abs(t[2]-e[2]);return(r*n+i*o+a*s)/c}function u(e,t,n){var o,s,c,l,u,d;if(e/=255,t/=255,n/=255,o=Math.max(e,t,n),s=Math.min(e,t,n),u=(o+s)/2,o==s)c=l=0;else{switch(d=o-s,l=u>.5?d/(2-o-s):d/(o+s),o){case e:c=(t-n)/d+(t<n?6:0);break;case t:c=(n-e)/d+2;break;case n:c=(e-t)/d+4}c/=6}return{h:c,s:l,l:function(e,t,n){return Math.sqrt(r*e*e+i*t*t+a*n*n)}(e,t,n)}}function d(e,t){var n=1/t,r=n/2;if(e>=1-r||e<=r)return 0;for(var i=1;i<t;i++){var a=i*n;if(e>=a-r&&e<=a+r)return i}}function f(e){return e}function p(e){return e}function m(e){return Object.prototype.toString.call(e).slice(8,-1)}var h=function(){var e=`abcdefghijklmnopqrstuvwxyz`;return e.split(``).sort(function(t,n){return~~(e.indexOf(n)/2.3)-~~(e.indexOf(t)/2.3)}).join(``)==`xyzvwtursopqmnklhijfgdeabc`}()?Array.prototype.sort:function(e){var t=m(this[0]);if(t==`Number`||t==`String`){for(var n={},r=this.length,i,a=0;a<r;a++)i=this[a],n[i]||n[i]===0||(n[i]=a);return this.sort(function(t,r){return e(t,r)||n[t]-n[r]})}var n=this.map(function(e){return e});return this.sort(function(t,r){return e(t,r)||n.indexOf(t)-n.indexOf(r)})};function g(e,t){var n,r,i,a,o,s;switch(m(e)){case`HTMLImageElement`:n=document.createElement(`canvas`),n.width=e.naturalWidth,n.height=e.naturalHeight,(r=n.getContext(`2d`)).drawImage(e,0,0);case`Canvas`:case`HTMLCanvasElement`:n||=e,r||=n.getContext(`2d`);case`CanvasRenderingContext2D`:r||=e,n||=r.canvas,i=r.getImageData(0,0,n.width,n.height);case`ImageData`:i||=e,t=i.width,a=m(i.data)==`CanvasPixelArray`?new Uint8Array(i.data):i.data;case`Array`:case`CanvasPixelArray`:a||=new Uint8Array(e);case`Uint8Array`:case`Uint8ClampedArray`:a||=e,o=new Uint32Array(a.buffer);case`Uint32Array`:o||=e,a||=new Uint8Array(o.buffer),t||=o.length,s=o.length/t}return{can:n,ctx:r,imgd:i,buf8:a,buf32:o,width:t,height:s}}function _(e,t,n,r){~~(e/n);var i=e%n;~~(t/r);for(var a=t%r,o=e-i,s=t-a,c=[],l=0;l<t;l+=r)for(var u=0;u<e;u+=n)c.push({x:u,y:l,w:u==o?i:n,h:l==s?a:r});return c}function v(e,t,n){var r=e,i=r.y*t+r.x,a=(r.y+r.h-1)*t+(r.x+r.w-1),o=0,s=t-r.w+1,c=i;do n.call(this,c),c+=++o%r.w==0?s:1;while(c<=a)}function y(e,t){var n=[];for(var r in e)n.push(r);return h.call(n,function(n,r){return t?e[r]-e[n]:e[n]-e[r]})}this.RgbQuant=e,t!==void 0&&t.exports&&(t.exports=e)}).call(n)})),on=e(r()),sn=e(an()),cn=`http://www.w3.org/2000/svg`,ln=`cellSelection`,un=`
  #cellSelection { pointer-events: none; }
  #cellSelection .ants, #cellSelection .halo { fill: none; stroke-width: 1.5px; vector-effect: non-scaling-stroke; }
  #cellSelection .halo { stroke: #fff; }
  #cellSelection .ants { stroke: #000; stroke-dasharray: 4 4; animation: cell-selection-ants 0.5s linear infinite; }
  #cellSelection .hole { fill: #000; fill-opacity: 0.3; }
  @keyframes cell-selection-ants { to { stroke-dashoffset: -8; } }
`;function dn(){let e=document.getElementById(ln);if(e)return e;b(ln,un);let t=document.createElementNS(cn,`g`);return t.id=ln,E.get(`controls`).find()?.appendChild(t),t}function R(e,t){let n=document.createElementNS(cn,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n}function er(e){let t=document.createDocumentFragment();return t.append(R(`path`,{class:`halo`,d:e}),R(`path`,{class:`ants`,d:e})),t}function tr(e){let t=new Set(e),{v:n}=grid.cells,{p:r,c:i}=grid.vertices,a=[];for(let o of e){let e=n[o];for(let n=0;n<e.length;n++){let s=e[n],c=e[(n+1)%e.length],l=i[s].find(e=>e!==o&&i[c].includes(e));l!==void 0&&t.has(l)||a.push(`M${r[s]}L${r[c]}`)}}return a.join(``)}function nr(e){let t=dn();t&&(t.replaceChildren(),e.length&&t.append(er(tr(e))))}function rr(e,t,n){let r=dn();if(!r)return;if(r.replaceChildren(),n){let t=R(`g`,{class:`hole`});for(let n of e)t.append(R(`polygon`,{points:String(m.getPolygon(n))}));r.append(t)}let i=R(`g`,{id:`cellSelectionFloat`});for(let n of e)i.append(R(`polygon`,{points:String(m.getPolygon(n)),fill:t(n)}));i.append(er(tr(e))),r.append(i)}var ir=4;function ar(e,t,n,r,{feather:i,copy:a}){let o=Float32Array.from(e);a||or(o,e,t,n);let s=new Uint8Array(e.length),c=[],l=new Uint8Array(e.length);for(let t=0;t<n.length;t++){let i=r[t];i<0||(s[i]=1,c.push(i),l[i]=e[n[t]])}let u=sr(s,c,t,i),d=new Uint8Array(e.length);for(let t=0;t<e.length;t++)s[t]?u[t]?d[t]=Math.round(o[t]+(l[t]-o[t])*u[t]/(i+1)):d[t]=l[t]:d[t]=Math.round(o[t]);return d}function or(e,t,n,r){let i=new Uint8Array(e.length);for(let e=0;e<r.length;e++)i[r[e]]=1;let a=e=>i[e]===0||i[e]===3,o=[];for(let e=0;e<r.length;e++)n[r[e]].some(a)&&(i[r[e]]=2,o.push(r[e]));let s=[],c=(t,r)=>{let i=0,a=0;for(let o of n[t])r(o)&&(i+=e[o],a++);return a?i/a:e[t]};for(;o.length;){let t=o.map(e=>c(e,a)),r=[];o.forEach((n,r)=>{e[n]=t[r],i[n]=3,s.push(n)});for(let e of o)for(let t of n[e])i[t]===1&&(i[t]=2,r.push(t));o=r}if(s.length<r.length){let n=100;for(let e=0;e<r.length;e++)n=Math.min(n,t[r[e]]);for(let t=0;t<r.length;t++)i[r[t]]===1&&(e[r[t]]=n)}let l=()=>!0;for(let t=0;t<ir;t++)for(let t of s)e[t]=c(t,l)}function sr(e,t,n,r){let i=new Uint8Array(e.length);if(!r)return i;let a=t.filter(t=>n[t].some(t=>!e[t]));for(let t=1;t<=r&&a.length;t++){for(let e of a)i[e]=t;let r=[];for(let o of a)for(let a of n[o])e[a]&&!i[a]&&(i[a]=t+1,r.push(a));a=r}for(let e of a)i[e]=0;return i}var cr={rows:0,x:0,y:0},z=null,B=new Set,lr=null,V=!1,H=!1,U=!1,W=null;function ur(){W?.abort(),lr=W=null,G()}function G(){z=null,B=new Set,V=!1,document.getElementById(ln)?.remove()}function dr(e){if(V||!B.size)return;let t=e.currentTarget,[n,r]=D(e);t.style.cursor=B.has(m.findCell(n,r))?`move`:`crosshair`}function ei(e){let[t,n]=D(e),{shiftKey:r,altKey:i}=e.sourceEvent;V=!0,H=!1,B.has(m.findCell(t,n))?ri(e,[t,n],i):ti(e,[t,n],r)}function ti(e,t,n){let r=[t],i=(grid.spacing/2)**2,a=([e,t],[n,r])=>[[e,t],[n,t],[n,r],[e,r]];e.on(`drag`,e=>{if(H)return;let o=D(e);if(!n)r[1]=o;else{let[e,t]=r[r.length-1];if((o[0]-e)**2+(o[1]-t)**2<i)return;r.push(o)}{let e=n?r:a(t,o),i=dn();i&&i.replaceChildren(er(`M${e.join(`L`)}Z`))}}),e.on(`end`,()=>{if(V=!1,H)return;let e=n?r:r.length>1?a(t,r[1]):[],i=e.length>2?ni(e,!n):[];if(!i.length){G();return}let o=grid.cells.h.slice();z={base:o,sources:i,shift:cr,copy:!1,written:o},B=new Set(i),nr(i)})}function ni(e,t){let[n,r,i,a]=[1/0,-1/0,1/0,-1/0];for(let[t,o]of e)n=Math.min(n,t),r=Math.max(r,t),i=Math.min(i,o),a=Math.max(a,o);let o=[];return grid.points.forEach((s,c)=>{let[u,d]=s;u<n||u>r||d<i||d>a||(t||l(e,s))&&o.push(c)}),o}function ri(e,[t,n],r){if(!z)return;(r||!ai(grid.cells.h,z.written))&&function(e){let t=grid.cells.h.slice();z={base:t,sources:[...B],shift:cr,copy:e,written:t}}(r);let i=z,a=i.shift,o=a;rr([...B],e=>C.getColor(grid.cells.h[e]),!r),e.on(`drag`,e=>{if(H)return;let[r,i]=D(e);o=f.snapShift(a.x+r-t,a.y+i-n,grid),function(e,t){document.getElementById(`cellSelectionFloat`)?.setAttribute(`transform`,`translate(${e} ${t})`)}(o.x-a.x,o.y-a.y)}),e.on(`end`,()=>{V=!1,H||z!==i||o.rows===a.rows&&o.x===a.x?nr([...B]):ii(i,o)})}function ii(e,t){let n=e.sources.map(e=>f.shiftSlot(e,t,grid)),r=_(`heightmapMoveFeather`)?.valueAsNumber??0,i=t.rows===0&&t.x===0?e.base.slice():ar(e.base,grid.cells.c,e.sources,n,{feather:r,copy:e.copy});e.shift=t,lr?.(i),e.written=grid.cells.h.slice();let a=n.filter(e=>e>=0);a.length?(B=new Set(a),nr(a)):G()}function ai(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function oi(e){e.key===`Escape`&&(V||z)&&(V?(H=!0,V=!1,nr([...B])):G(),U=!0,e.preventDefault(),e.stopImmediatePropagation())}function si(e){e.key===`Escape`&&U&&(U=!1,e.stopImmediatePropagation())}var ci={start:function(e){ur(),lr=e,U=!1,W=new AbortController;let{signal:t}=W,n=_(`viewbox`);n&&(n.style.cursor=`crosshair`,h(`#viewbox`).call(k().on(`start`,ei)),n.addEventListener(`mousemove`,dr,{signal:t}),document.addEventListener(`keydown`,oi,{signal:t,capture:!0}),document.addEventListener(`keyup`,si,{signal:t,capture:!0}))},stop:ur,clear:G},K=`imagePlacement`,[li,ui]=[10,400],di=320,ea=`
  #${K} > div { width: auto; }
  #${K} canvas { display: block; width: 100%; cursor: grab; touch-action: none; }
  #${K} canvas:active { cursor: grabbing; }
  #${K} .controls { display: flex; align-items: center; gap: .4em; margin-top: .5em; }
  #${K} .controls slider-input { flex: 1; min-width: 0; }
  #${K} .controls input[type=range] { flex: 1; min-width: 0; }
  #${K} .controls input[type=number] { width: 4em; }
`;function ta(e){let{width:t,height:n}=options.map.graph,r={fit:`contain`,zoom:100,x:0,y:0};v(`dialogs`).insertAdjacentHTML(`beforeend`,`<div id="${K}" class="dialog">
      <style>${ea}</style>
      <canvas data-tip="${M(`Drag to pan, scroll to zoom. Black area becomes ocean`)}"></canvas>
      <div class="controls" data-tip="${M(`Set how the image fits the map`)}">
        <span>${M(`Fit`)}</span>
        <select class="fit">
          <option value="contain">${M(`Whole image`)}</option>
          <option value="cover">${M(`Fill map`)}</option>
          <option value="stretch">${M(`Stretch`)}</option>
        </select>
        <button type="button" class="center" data-tip="${M(`Center the image`)}">${M(`Center`)}</button>
      </div>
      <div class="controls" data-tip="${M(`Scale the image, in percent`)}">
        <span>${M(`Zoom`)}</span>
        <slider-input min="${li}" max="${ui}" value="100"></slider-input>
      </div>
    </div>`);let i=v(K),a=i.querySelector(`canvas`);a.width=di,a.height=Math.round(di*n/t);let o=i.querySelector(`.fit`),s=i.querySelector(`slider-input`),c=()=>{s.value=String(Math.round(r.zoom)),na(a,e,r)};c();let l=e=>{r.zoom=Math.min(ui,Math.max(li,e)),c()};return o.addEventListener(`change`,()=>{r.fit=o.value,c()}),i.querySelector(`.center`).addEventListener(`click`,()=>{r.x=r.y=0,c()}),s.addEventListener(`input`,e=>{e.target===s&&s.valueAsNumber&&l(s.valueAsNumber)}),a.addEventListener(`wheel`,e=>{e.preventDefault(),l(r.zoom*1.1**-Math.sign(e.deltaY))}),a.addEventListener(`pointerdown`,e=>{a.setPointerCapture(e.pointerId);let t={x:e.clientX,y:e.clientY},n=e=>{let{width:n,height:i}=a.getBoundingClientRect();r.x+=(e.clientX-t.x)/n,r.y+=(e.clientY-t.y)/i,t={x:e.clientX,y:e.clientY},c()},i=()=>{a.removeEventListener(`pointermove`,n),a.removeEventListener(`pointerup`,i),a.removeEventListener(`pointercancel`,i)};a.addEventListener(`pointermove`,n),a.addEventListener(`pointerup`,i),a.addEventListener(`pointercancel`,i)}),new Promise(i=>{let a=null;O.open(K,{title:M(`Place image`),width:`22em`,modal:!0,position:{my:`center`,at:`center`,of:`svg`},onClose:()=>{O.destroy(K),i(a)},buttons:[{label:M(`Apply`),onClick:()=>{a=document.createElement(`canvas`),a.width=t,a.height=n,na(a,e,r),O.close(K)}},{label:M(`Cancel`),onClick:()=>O.close(K)}]})})}function na(e,t,{fit:n,zoom:r,x:i,y:a}){let{width:o,height:s}=e,c=(n===`contain`?Math.min:Math.max)(o/t.width,s/t.height),l=(n===`stretch`?o:t.width*c)*(r/100),u=(n===`stretch`?s:t.height*c)*(r/100),d=e.getContext(`2d`);d.fillStyle=`#000`,d.fillRect(0,0,o,s),d.drawImage(t,(o-l)/2+i*o,(s-u)/2+a*s,l,u)}var ra=[{stroke:`#888`,width:.4,opacity:.8},{stroke:`#444`,width:.5,opacity:.8},{stroke:`#3d9df0`,width:.8,opacity:1},{stroke:`#1a6fd6`,width:1,opacity:1},{stroke:`#0a49ad`,width:1.2,opacity:1}],ia=2,aa=14,oa=.5;function sa(e){let{cells:t,points:n,spacing:r}=grid,i=e?m.findDeepDepressionLakes(t,options.generation.lakeElevationLimit):[],a=Uint8Array.from(t.h);for(let e of i)for(let t of e)a[t]=19;let{target:o,flux:s,depth:c,river:l}=da({...t,h:a},ca(a)),u=r/aa,d=r*.25,f=A(r*.35,2),p=ra.map(()=>[]),h=[],g=e=>{let t=Math.floor(Math.log2(s[e]/30)/2)+ia;return j(t,0,l[e]?ra.length-1:1)},v=e=>A(Math.min(.5+e/30,1),2);for(let e of t.i){if(c[e]>=oa&&h.push(`<polygon points="${m.getPolygon(e)}" fill-opacity="${v(c[e])}"/>`),o[e]===-1)continue;let[t,r]=n[e],[i,a]=n[o[e]],s=i-t,l=a-r,u=Math.hypot(s,l)||1,f=s/u,_=l/u,[y,b]=[t+f*u*.15,r+_*u*.15],[x,S]=[t+f*u*.7,r+_*u*.7],[C,ee]=[x-d*(f*.87-_*.5),S-d*(_*.87+f*.5)],[te,ne]=[x-d*(f*.87+_*.5),S-d*(_*.87-f*.5)];p[g(e)].push(`M${A(y,1)},${A(b,1)}L${A(x,1)},${A(S,1)}M${A(C,1)},${A(ee,1)}L${A(x,1)},${A(S,1)}L${A(te,1)},${A(ne,1)}`)}let b=p.map((e,t)=>{if(!e.length)return``;let{stroke:n,width:r,opacity:i}=ra[t],a=`stroke="${n}" stroke-width="${A(r*u,2)}" opacity="${i}"`;return`<path d="${e.join(``)}" ${a}/>`}),x=i.flat().map(e=>`<polygon points="${m.getPolygon(e)}"/>`),S=()=>{let e=_(`drainage`);if(e)return e;let t=y(`g`,`drainage`,{"pointer-events":`none`});return E.get(`controls`).find()?.append(t),t};S().innerHTML=`
    <pattern id="drainageHatch" width="${f}" height="${f}" patternUnits="userSpaceOnUse">
      <path d="M0,${f}L${f},0" stroke="#333" stroke-width="${A(.5*u,2)}"/>
    </pattern>
    <pattern id="drainageLakeHatch" width="${f}" height="${f}" patternUnits="userSpaceOnUse">
      <path d="M0,0L${f},${f}" stroke="#1a5fc8" stroke-width="${A(.8*u,2)}"/>
    </pattern>
    <g fill="url(#drainageHatch)" stroke="#000" stroke-width="${A(.3*u,2)}">${h.join(``)}</g>
    <g fill="url(#drainageLakeHatch)" stroke="#1a5fc8" stroke-width="${A(.5*u,2)}">${x.join(``)}</g>
    <g fill="none">${b.join(``)}</g>`}var ca=e=>n.compute(e,!0).prec;function la(){_(`drainage`)?.remove()}var ua=1e-4;function da(e,t){let{c:n,b:r,h:i}=e,a=e.i.length,o=new Float64Array(a),s=new Uint8Array(a),c=new d;for(let e=0;e<a;e++)i[e]>=20&&!r[e]||(o[e]=i[e],s[e]=1,c.push(e,i[e]));for(;c.length;){let e=c.pop();for(let t of n[e])s[t]||(s[t]=1,o[t]=Math.max(i[t],o[e]+ua),c.push(t,o[t]))}let l=new Int32Array(a).fill(-1),u=new Float32Array(a),f=new Float32Array(a),p=[];for(let e=0;e<a;e++)if(!(i[e]<20||r[e])){p.push(e),f[e]=o[e]-i[e];for(let t of n[e])o[t]<o[l[e]===-1?e:l[e]]&&(l[e]=t)}let h=(m.getCellsDesired()/1e4)**.25;p.sort((e,t)=>o[t]-o[e]);for(let e of p)u[e]=Math.floor(u[e]+t[e]/h),l[e]!==-1&&(u[l[e]]+=u[e]);let g=new Uint8Array(a);for(let e of p)u[e]<30||l[e]===-1||(i[l[e]]>=20&&(g[e]=1),g[l[e]]=1);return{target:l,flux:u,depth:f,river:g}}var eo=w(S),q=`heightmapEditor`,to=[`renderOcean`,`showDrainage`,`allowErosion`],no=100,J,Y=Object.assign([],{n:0}),ro=null,io=null,ao=null,oo;v(`paintBrushes`).addEventListener(`click`,rc),v(`applyTemplate`).addEventListener(`click`,ll),v(`convertImage`).addEventListener(`click`,du),v(`heightmapPreview`).addEventListener(`click`,function(){let e=_(`preview`);if(e){e.remove();return}v(`optionsContainer`).insertAdjacentHTML(`beforebegin`,`<canvas id="preview" style="position: absolute; bottom: 1em; left: 1em; cursor: pointer"></canvas>`);let t=v(`preview`),n=m.getRaster();t.width=n.width,t.height=n.height,t.dataset.tip=M(`Heightmap preview. Click to download a screen-sized image`),t.addEventListener(`click`,af),rf()}),v(`heightmap3DView`).addEventListener(`click`,ce),v(`finalizeHeightmap`).addEventListener(`click`,async function(){if(h(`#heights`).selectAll(`*`).size()<200){L(M(`Insufficient land area. There should be at least 200 land cells!`),`error`);return}Y=Object.assign([],{n:0}),ec(!0,!0),P.clearData(),options.app.mode=null,v(`heightmapMenu`).style.display=`none`,v(`options`).querySelector(`.tab > button.active`).id===`toolsTab`&&(v(`toolsContent`).style.display=`block`),v(`layersPreset`).disabled=!1,v(`heightmapFinalize`).style.display=`none`,O.closeAll(),le(),ot.unpin(`heightmap`),it.reset(),_(`preview`)?.remove(),_(`canvas3d`)&&x.View3d.enterStandard();let e=v(`heightmapEditMode`).innerHTML,t=!1;try{e===`erase`?(await as(),t=!0):e===`keep`?os():e===`risk`&&ss()}catch(t){rn.error(t);let n=M(`Failed to apply the edited heightmap: {{error}}`,{error:t.message});L(e===`risk`?N(n,M(`The map is unchanged`)):n,`error`)}io=null,_(`heights`)?.remove(),la(),E.draw(`ocean`,`landmass`,`lakes`,`coastline`),E.set(lo),t&&ue()});for(let e of to)v(e).addEventListener(`change`,function(){p.set(t=>t.app.heightmapEditor[e]=this.checked),e===`renderOcean`&&Z(),e!==`renderOcean`&&uo()});function so(){O.destroy(`templateEditor`);let e=`<div id="templateEditor" class="dialog stable">
      <style>
        #templateEditor > div {
          margin: 1px 0;
        }
        #templateEditor #templateTools {
          display: inline-block;
          margin-bottom: -0.3em;
        }
        #templateEditor #templateTools > button {
          width: 1.8em;
          height: 1.6em;
          margin: 1px;
          padding: 0.1em 0.5em;
          float: left;
          font-size: 1.2em;
          font-family: var(--monospace);
        }
        #templateEditor #templateBody > div {
          border: 1px solid #a3a3a3;
          border-radius: 1px;
          background-image: linear-gradient(to right, #ffffff 0%, #fafafa 51%, #ebebeb 100%);
          margin: 1px 1px;
          padding: 0.1em 0.2em;
          height: 1.2em;
        }
        #templateEditor #templateBody > div:hover {
          border-color: #808080;
          background-image: linear-gradient(to right, #fcfcfc 0%, #ededed 51%, #dedede 100%);
        }
        #templateEditor #templateBody > div > div {
          display: inline-block;
        }
        #templateEditor #templateBody > div > span {
          float: right;
          margin-inline: 1px;
        }
        #templateEditor #templateBody > div > i {
          float: right;
        }
        #templateEditor #templateBody input,
        #templateEditor #templateBody select {
          width: 4.5em;
          height: 1em;
          border: 0;
          background-color: #ffffff95;
          color: #05044d;
          font-style: italic;
          font-family: var(--monospace);
        }
        #templateEditor #templateBody select {
          width: 8em;
          height: 1.4em;
          cursor: pointer;
          font-size: 0.9em;
        }
        #templateEditor #templateBody .icon-resize-vertical {
          cursor: row-resize;
          font-size: 0.9em;
          color: #555555;
          margin: 1px 1px;
          touch-action: none; /* a drag, not a scroll */
        }
        #templateEditor #templateBody .icon-check-empty,
        #templateEditor #templateBody .icon-check {
          width: 1.1em;
          cursor: pointer;
          color: #575957;
          font-size: 0.9em;
        }
      </style>
      <div id="templateTop">
        <i>${M(`Select template`)}: </i>
        <select id="templateSelect" style="width: 16em" data-prev="templateCustom" data-tip="${M(`Select base template`)}">
          <option value="custom" selected>${M(`Custom`)}</option>
          <option value="volcano">${M(`Volcano`)}</option>
          <option value="highIsland">${M(`High Island`)}</option>
          <option value="lowIsland">${M(`Low Island`)}</option>
          <option value="continents">${M(`Continents`)}</option>
          <option value="archipelago">${M(`Archipelago`)}</option>
          <option value="atoll">${M(`Atoll`)}</option>
          <option value="mediterranean">${M(`Mediterranean`)}</option>
          <option value="peninsula">${M(`Peninsula`)}</option>
          <option value="pangea">${M(`Pangea`)}</option>
          <option value="isthmus">${M(`Isthmus`)}</option>
          <option value="shattered">${M(`Shattered`)}</option>
          <option value="taklamakan">${M(`Taklamakan`)}</option>
          <option value="oldWorld">${M(`Old World`)}</option>
          <option value="fractious">${M(`Fractious`)}</option>
        </select>
      </div>
      <div id="templateTools">
        <button data-type="Hill" data-tip="${M(`Hill: small blob`)}">H</button>
        <button data-type="Pit" data-tip="${M(`Pit: round depression`)}">P</button>
        <button data-type="Range" data-tip="${M(`Range: elongated elevation`)}">R</button>
        <button data-type="Trough" data-tip="${M(`Trough: elongated depression`)}">T</button>
        <button data-type="Strait" data-tip="${M(`Strait: centered vertical or horizontal depression`)}">S</button>
        <button data-type="Mask" data-tip="${M(`Mask: lower cells near edges or in map center`)}">M</button>
        <button data-type="Invert" data-tip="${M(`Invert heightmap along the axes`)}">I</button>
        <button data-type="Add" data-tip="${M(`Add or subtract value from all heights in range`)}">+</button>
        <button data-type="Multiply" data-tip="${M(`Multiply all heights in range by factor`)}">*</button>
        <button
          data-type="Smooth"
          data-tip="${M(`Smooth the map replacing cell heights by an average values of its neighbors`)}"
        >
          ~
        </button>
      </div>
      <div id="templateBody" data-changed="0" class="table" style="padding: 2px 0">
        <div data-type="Hill">
          <div class="icon-check" data-tip="${M(`Click to skip the step`)}"></div>
          <div style="width: 4em">${M(`Hill`)}</div>
          <i class="icon-trash-empty pointer" data-tip="${M(`Remove`)}"></i>
          <i class="icon-resize-vertical" data-tip="${M(`Drag to reorder`)}"></i>
          <span
            >y:<input class="templateY" data-tip="${M(`Y axis position in percentage (minY-maxY or Y)`)}" value="47-53"
          /></span>
          <span
            >x:<input class="templateX" data-tip="${M(`X axis position in percentage (minX-maxX or X)`)}" value="65-75"
          /></span>
          <span
            >h:<input
              class="templateHeight"
              data-tip="${M(`Blob maximum height, use hyphen to get a random number in range`)}"
              value="90-100"
          /></span>
          <span
            >n:<input
              class="templateCount"
              data-tip="${M(`Blobs to add, use hyphen to get a random number in range`)}"
              value="1"
          /></span>
        </div>
      </div>
      <div id="templateBottom">
        <button id="templateRun" data-tip="${M(`Execute the template`)}" class="icon-play-circled2"></button>
        <button id="templateUndo" data-tip="${M(`Undo the latest action`)}" class="icon-ccw" disabled></button>
        <button id="templateRedo" data-tip="${M(`Redo the action`)}" class="icon-cw" disabled></button>
        <button id="templateSave" data-tip="${M(`Download the template as a text file`)}" class="icon-download"></button>
        <button id="templateLoad" data-tip="${M(`Open previously downloaded template`)}" class="icon-upload"></button>
        <button
          id="templateCA"
          data-tip="${M(`Find or share custom template on Cartography Assets portal`)}"
          class="icon-drafting-compass"
        ></button>
        <button
          id="templateTutorial"
          data-tip="${M(`Open Template Editor Tutorial`)}"
          class="icon-info"
        ></button>
        <label
          data-tip="${M(`Enter seed for template to generate the same heightmap each time`)}"
        >
          ${M(`Seed`)}: <input id="templateSeed" value="" type="number" min="1" max="999999999" step="1" style="width: 8em" />
        </label>
      </div>
    </div>`;v(`dialogs`).insertAdjacentHTML(`beforeend`,e);let t=v(`templateBody`);at(t,{items:`div`,handle:`.icon-resize-vertical`}),t.addEventListener(`click`,e=>{let n=e.target;n.classList.contains(`icon-check`)?(n.classList.remove(`icon-check`),n.classList.add(`icon-check-empty`),n.parentElement.style.opacity=`0.5`,t.dataset.changed=`1`):n.classList.contains(`icon-check-empty`)?(n.classList.add(`icon-check`),n.classList.remove(`icon-check-empty`),n.parentElement.style.opacity=`1`):n.classList.contains(`icon-trash-empty`)&&n.parentElement.remove()}),v(`templateEditor`).addEventListener(`keypress`,e=>{e.key===`Enter`&&(e.preventDefault(),ou())}),v(`templateTools`).addEventListener(`click`,dl),v(`templateSelect`).addEventListener(`change`,iu),v(`templateRun`).addEventListener(`click`,ou),v(`templateCA`).addEventListener(`click`,()=>lt(`https://cartographyassets.com/asset-category/specific-assets/azgaars-generator/templates`)),v(`templateTutorial`).addEventListener(`click`,()=>ct(`Heightmap-template-editor`)),v(`templateUndo`).addEventListener(`click`,()=>$(Y.n-1)),v(`templateRedo`).addEventListener(`click`,()=>$(Y.n+1)),v(`templateSave`).addEventListener(`click`,su),v(`templateLoad`).addEventListener(`click`,cu)}function co(){O.destroy(`imageConverter`);let e=`<div id="imageConverter" class="dialog stable">
      <style>
        #heights .selectedCell {
          stroke-width: 1;
          stroke: #da3126;
        }
        #imageConverter .color-div {
          width: 3em;
          height: 1.5em;
          border: 1px #999 solid;
          cursor: pointer;
        }
        #imageConverter .color-div:hover {
          border-color: red;
        }
        #imageConverter #colorsSelect div {
          height: 1.7em;
          display: inline-block;
          cursor: pointer;
        }
        #imageConverter .hoveredColor {
          box-shadow: 0 0 1px 1px #717171;
        }
        #imageConverter .selectedColor {
          outline: 2px solid #f87b66;
        }
        #imageConverter .colorsContainer {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.2em 0.3em;
        }
      </style>
      <div id="convertImageButtons">
        <button id="convertImageLoad" data-tip="${M(`Load image to convert`)}" class="icon-upload"></button>
        <button
          id="convertAutoLum"
          data-tip="${M(`Auto-assign colors based on liminosity (good for monochrome images)`)}"
          class="icon-adjust"
        ></button>
        <button
          id="convertAutoHue"
          data-tip="${M(`Auto-assign colors based on hue (good for colored images)`)}"
          class="icon-paint-roller"
        ></button>
        <button
          id="convertAutoFMG"
          data-tip="${M(`Auto-assign colors using generator scheme (for exported colored heightmaps)`)}"
          class="icon-layer-group"
        ></button>
        <button id="convertColorsButton" data-tip="${M(`Set maximum number of colors`)}" class="icon-signal"></button>
        <input id="convertColors" value="100" style="display: none" />
        <button
          id="convertCancel"
          data-tip="${M(`Cancel the conversion. Previous heightmap will be restored`)}"
          class="icon-cancel"
        ></button>
      </div>
      <div data-tip="${M(`Set opacity of the loaded image`)}" style="padding-top: 0.4em">
        <i>${M(`Overlay opacity`)}:</i><br />
        <input id="convertOverlay" type="range" min="0" max="1" step=".01" value="0" style="width: 12.6em" />
        <input id="convertOverlayNumber" type="number" min="0" max="1" step=".01" value="0" style="width: 4.2em" />
      </div>
      <div data-tip="${M(`Select a color to assign a height value`)}" id="colorsSelect" style="display: none">
        <i>${M(`Set height`)}: </i>
        <span id="colorsSelectValue"></span>
        <span>(<span id="colorsSelectFriendly">0</span>)</span><br />
        <div id="imageConverterPalette"></div>
      </div>
      <div data-tip="${M(`Select a color to re-assign the height value`)}" id="colorsAssigned" style="display: none">
        <i>${M(`Assigned colors`)} (<span id="colorsAssignedNumber"></span>):</i>
        <div id="colorsAssignedContainer" class="colorsContainer"></div>
      </div>
      <div data-tip="${M(`Select a color to assign a height value`)}" id="colorsUnassigned" style="display: none">
        <i>${M(`Unassigned colors`)} (<span id="colorsUnassignedNumber"></span>):</i>
        <div id="colorsUnassignedContainer" class="colorsContainer"></div>
      </div>
      <button
        id="convertComplete"
        data-tip="${N(M(`Complete the conversion`),M(`All unassigned colors will be considered as ocean`))}"
        style="margin: 0.4em 0"
        class="glow"
      >
        ${M(`Complete the conversion`)}
      </button>
    </div>`;v(`dialogs`).insertAdjacentHTML(`beforeend`,e),h(`#imageConverterPalette`).selectAll(`div`).data(ee(101)).enter().append(`div`).attr(`data-color`,e=>e).style(`background-color`,e=>eo(1-(e<20?e-5:e)/100)).style(`width`,e=>e<40||e>68?`.2em`:`.1em`).on(`touchmove mousemove`,td).on(`click`,od),v(`convertImageLoad`).addEventListener(`click`,uu),v(`convertAutoLum`).addEventListener(`click`,()=>sd(`lum`)),v(`convertAutoHue`).addEventListener(`click`,()=>sd(`hue`)),v(`convertAutoFMG`).addEventListener(`click`,()=>sd(`scheme`)),v(`convertColorsButton`).addEventListener(`click`,cd),v(`convertComplete`).addEventListener(`click`,dd),v(`convertCancel`).addEventListener(`click`,ef),v(`convertOverlay`).addEventListener(`input`,function(){ld(+this.value)}),v(`convertOverlayNumber`).addEventListener(`input`,function(){ld(+this.value)})}var lo=[];function uo(){options.app.heightmapEditor.showDrainage?es():la()}function es(){options.app.mode===`heightmap`&&options.app.heightmapEditor.showDrainage&&sa(v(`heightmapEditMode`).innerHTML!==`keep`&&options.app.heightmapEditor.allowErosion)}function ts(e){O.message({title:M(`Edit Heightmap`),message:`${M(`Heightmap is a core element on which all other data (rivers, burgs, states etc) is based. So the best edit approach is to erase the secondary data and let the system automatically regenerate it on edit completion.`)}
    <p>${M(`Erase mode also allows you Convert an Image into a heightmap or use Template Editor.`)}</p>
    <p>${M(`You can keep the data, but you won't be able to change the coastline.`)}</p>
    <p>${M(`Try risk mode to change the coastline and keep the data. The data will be restored as much as possible, but it can cause unpredictable errors.`)}</p>
    <p>${M(`Please {{- save}} before editing the heightmap!`,{save:`<span id="modeDialogSave" style="cursor: pointer; text-decoration: underline">${M(`save the map`)}</span>`})}</p>
    <p style="margin-bottom: 0">${M(`Check out {{- wiki}} for guidance.`,{wiki:st(`https://github.com/Azgaar/Fantasy-Map-Generator/wiki/Heightmap-customization`,M(`wiki`))})}</p>`,width:`28em`,buttons:[{label:M(`Erase`),onClick:()=>ns(`erase`,e)},{label:M(`Keep`),onClick:()=>ns(`keep`,e)},{label:M(`Risk`),onClick:()=>ns(`risk`,e)},{label:M(`Cancel`)}]}),v(`modeDialogSave`).addEventListener(`click`,()=>nt.Save.toMachine())}function ns(e,t){lo=E.state.active,E.set([]),options.app.mode=`heightmap`,O.closeAll(),cs(),v(`options`).querySelectorAll(`.tabcontent`).forEach(e=>{e.style.display=`none`}),v(`options`).querySelector(`.tab > .active`).classList.remove(`active`),v(`heightmapMenu`).style.display=`block`,v(`toolsTab`).classList.add(`active`),v(`heightmapEditMode`).innerHTML=e;for(let e of to)v(e).checked=options.app.heightmapEditor[e];if(e===`erase`)se(),J.cellType=`all`;else if(e===`keep`)E.get(`landmass`).getEl().replaceChildren(),J.cellType=`land`;else if(e===`risk`){io=grid.cells.h.slice(),h(`#deftemp`).selectAll(`#land, #water, #sea`).selectAll(`path`).remove(),h(`#deftemp`).select(`#featurePaths`).selectAll(`path`).remove();for(let[e,t]of[[`coastline`,`use`],[`lakes`,`path`]])for(let n of Array.from(E.get(e).find()?.querySelectorAll(t)??[]))n.remove();T.clear(),J.cellType=`all`}let n=_(`cellTypeFilter`);n&&(n.value=J.cellType),I.set(q,`filters`,J),v(`applyTemplate`).style.display=e===`erase`?`inline-block`:`none`,v(`convertImage`).style.display=e===`erase`?`inline-block`:`none`,v(`allowErosionBox`).style.display=e===`keep`?`none`:`inline-block`;let r=v(`heightmapFinalize`);if(sessionStorage.getItem(`noExitButtonAnimation`))r.style.display=`block`;else{sessionStorage.setItem(`noExitButtonAnimation`,`true`),r.style.opacity=`0`;let e=12*v(`uiSize`).value*11;r.style.right=`${(F.width-e)/2}px`,r.style.bottom=`${F.height/2}px`,r.style.transform=`scale(2)`,r.style.display=`block`,h(`#heightmapFinalize`).transition().duration(1e3).style(`opacity`,1).transition().duration(2e3).ease(re).style(`right`,`10px`).style(`bottom`,`10px`).style(`transform`,`scale(1)`)}let i=v(`layersPreset`);i.value=`heightmap`,i.disabled=!0,Z(),es(),h(`#viewbox`).on(`touchmove mousemove`,rs),h(`#map`).on(`dblclick.zoom`,null),t===`templateEditor`?ll():t===`imageConverter`?du():rc()}function rs(e){let[t,n]=D(e),r=m.findCell(t,n);v(`heightmapInfoX`).innerHTML=String(A(t)),v(`heightmapInfoY`).innerHTML=String(A(n)),v(`heightmapInfoCell`).innerHTML=String(r),v(`heightmapInfoHeight`).innerHTML=`${grid.cells.h[r]} (${is(grid.cells.h[r])})`;let i=_(`brushesButtons`)?.querySelector(`button.pressed`);i&&(i.id===`brushLine`?h(E.get(`controls`).find()).select(`line`).attr(`x2`,t).attr(`y2`,n):i.id===`brushFill`||i.id===`brushMove`?et():tt(t,n,v(`heightmapBrushRadius`).valueAsNumber))}function is(e){return`${A(s(e)*u())} ${options.map.units.height.unit}`}async function as(){pack.cultures=[],pack.burgs=[],pack.states=[],pack.provinces=[],pack.religions=[],pack.relief=[],pack.zones=[];let e=options.app.heightmapEditor.allowErosion;await oe.run({erosion:e})}function os(){for(let e of pack.cells.i)pack.cells.h[e]=grid.cells.h[pack.cells.g[e]]}function ss(){let e=grid.cells.h;grid.cells.h=io,de.applyHeights(e,{erosion:options.app.heightmapEditor.allowErosion}),ae(),h(E.get(`ice`).find()).selectAll(`*`).remove()}function cs(e){let t=M(`Heightmap edit mode is active. Click on “Exit Customization” to finalize the heightmap`),n=e===void 0?[]:[M(`Cells changed: {{cells}}`,{cells:e})];ot.pin(`heightmap`,N(t,...n))}function X(){let e=ut(Y),t=grid.cells.h.reduce((t,n,r)=>n===e[r]?t:t+1,0);if(cs(t),!t)return;let n=_(`cellTypeFilter`)?.value??J.cellType;if(n===`land`)for(let t of grid.cells.i)(e[t]<20||grid.cells.h[t]<20)&&(grid.cells.h[t]=e[t]);if(n===`water`)for(let t of grid.cells.i)(e[t]>=20||grid.cells.h[t]>=20)&&(grid.cells.h[t]=e[t]);Z(),Q()}var ls=e=>C.getColor(e);function Z(){let e=Array.from(grid.cells.i),t=options.app.heightmapEditor.renderOcean?e:e.filter(e=>grid.cells.h[e]>=20);h(`#heights`).selectAll(`polygon`).data(t).join(`polygon`).attr(`points`,e=>String(m.getPolygon(e))).attr(`id`,e=>`cell${e}`).attr(`fill`,e=>ls(grid.cells.h[e]))}function us(e){let t=options.app.heightmapEditor.renderOcean;e.forEach(e=>{let n=h(`#heights`).select(`#cell${e}`);!t&&grid.cells.h[e]<20?n.remove():(n.size()||(n=h(`#heights`).append(`polygon`).attr(`points`,String(m.getPolygon(e))).attr(`id`,`cell${e}`)),n.attr(`fill`,ls(grid.cells.h[e])))})}function ds(){let e=grid.cells.h.reduce((e,t)=>t>=20?e+1:e,0);v(`landmassCounter`).textContent=`${e} (${A(e/grid.cells.i.length*100)}%)`,v(`landmassAverage`).textContent=String(A(a(grid.cells.h)??0))}function ec(e,t){let n=(n,r)=>{let i=_(n);i&&(i.disabled=e);let a=_(r);a&&(a.disabled=t)};n(`undo`,`redo`),n(`templateUndo`,`templateRedo`)}function Q(e){let t=Y.n;if(Y=Object.assign(Y.slice(0,t),{n:t+1}),Y[t]=grid.cells.h.slice(),Y.length>no){let e=Y.length-no;Y.splice(0,e),Y.n-=e}ec(Y.n<=1,!0),e||(ds(),tc())}function tc(){_(`preview`)&&rf(),_(`canvas3d`)&&x.View3d.redraw(),es()}function $(e){Y.n=e,ec(Y.n<=1,Y.n>=Y.length),Y[Y.n-1]!==void 0&&(grid.cells.h=Y[Y.n-1].slice(),ci.clear(),Z(),ds(),tc())}function nc(){Y=Object.assign([],{n:0}),ec(!0,!0),Q()}function rc(){_(`brushesPanel`)||(ic(),O.open(`brushesPanel`,{title:M(`Paint Brushes`),position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:ac}))}function ic(){O.destroy(`brushesPanel`);let e=`<button id="brushMove" data-tip="${M(`Move: select an area, then drag it to a new place. Shift + drag selects with a lasso, Alt + drag moves a copy`)}">
        <svg viewBox="0 0 100 100" height="1em" width="1.6em">
          <path d="M8 8 h54 v54 h-54z" fill="none" stroke="#000" stroke-width="6" stroke-dasharray="12 8" />
          <path d="M40 40 L92 92 M92 92 h-24 M92 92 v-24" fill="none" stroke="#000" stroke-width="7" />
        </svg>
      </button>`,t=`<div id="brushesPanel" class="dialog stable">
    <style>
      #brushesPanel > div {
        margin: 2px 0;
      }
      /* the line tool's line and end point on the map */
      line#brushCircle {
        stroke: #373737;
        stroke-width: 1.5px;
        stroke-dasharray: 7;
        stroke-linecap: butt;
        fill: none;
      }
      .lineCircle {
        r: calc(6 * var(--px));
        stroke-width: calc(2 * var(--px));
      }
      #brushesPanel #brushesButtons > button {
        padding: 0.3em;
      }
      #brushesPanel #brushesButtons svg {
        pointer-events: none;
      }
      #brushesPanel #rescaleLower,
      #brushesPanel #rescaleHigher,
      #brushesPanel #rescaleModifier {
        width: 3.7em;
      }
    </style>
    <div id="brushesButtons" style="display: inline-block">
      <button id="brushRaise" data-tip="${M(`Raise brush: increase height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,39 h60 M50,85 v-35 l-12,8 m12,-8 l12,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushElevate" data-tip="${M(`Elevate brush: drag to gradually increase height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,50 q30,-35 60,0 M50,85 v-35 l-12,8 m12,-8 l12,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushLower" data-tip="${M(`Lower brush: drag to decrease height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="M50,30 v35 l-12,-8 m12,8 l12,-8 M20,78 h60" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushDepress" data-tip="${M(`Depress brush: drag to gradually decrease height of cells in radius by Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="M50,30 v35 l-12,-8 m12,8 l12,-8 M20,63 q30,35 60,0" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushAlign" data-tip="${M(`Align brush: drag to set height of cells in radius to height of the cell at mousepoint`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m20,50 h56 m0,20 h-56" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushSmooth" data-tip="${M(`Smooth brush: drag to level height of cells in radius to height of adjacent cells`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m15,60 q15,-15 30,0 q15,15 35,0" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushDisrupt" data-tip="${M(`Disrupt brush: drag to randomize height of cells in radius based on Power value`)}">
        <svg viewBox="15 15 70 70" height="1em" width="1.6em">
          <path d="m15,63 l15,-13 15,20 15,-20 15,19 15,-14" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushFill" data-tip="${M(`Fill: click enclosed water or same-height land area to create a cone blob`)}">
        <svg viewBox="20 10 60 60" height="1em" width="1.6em">
          <path d="M30,70 h40 M30,70 q0,-20 20,-20 q20,0 20,20" fill="none" stroke="#000" stroke-width="5" />
          <path d="M50,20 v25 M50,20 l-10,8 M50,20 l10,8" fill="none" stroke="#000" stroke-width="5" />
        </svg>
      </button>
      <button id="brushLine" data-tip="${M(`Line: select two points to change heights along the line`)}">
        <svg viewBox="0 -5 100 100" height="1em" width="1.6em">
          <path d="M0 90 L100 10" fill="none" stroke="#000" stroke-width="7"></path>
        </svg>
      </button>
      ${e}
    </div>
    <div id="brushesSliders" style="display: none">
      <div data-tip="${N(M(`Change brush size`),M(`Shortcut: + to increase; – to decrease`))}">
        <slider-input id="heightmapBrushRadius" data-brush-size min="1" max="100" value="25">
          <div style="width: 3.5em">${M(`Radius`)}:</div>
        </slider-input>
      </div>
      <div data-tip="${M(`Change brush power`)}">
        <slider-input id="heightmapBrushPower" data-brush-size min="1" max="10" value="5">
          <div style="width: 3.5em">${M(`Power`)}:</div>
        </slider-input>
      </div>
    </div>
    <div id="lineSlider" style="display: none">
      <div data-tip="${N(M(`Change tool power`),M(`Shortcut: + to increase; – to decrease`))}">
        <slider-input id="heightmapLinePower" data-brush-size min="-100" max="100" value="30">
          <div style="width: 5.5em">${M(`Power`)}:</div>
        </slider-input>
      </div>
      <div data-tip="${M(`Change line randomness. Zero makes the line as straight as possible`)}">
        <slider-input id="heightmapLineRandomness" min="0" max="100" value="30">
          <div style="width: 5.5em">${M(`Randomness`)}:</div>
        </slider-input>
      </div>
    </div>
    <div id="moveSlider" style="display: none">
      <div data-tip="${M(`Rings of cells along the moved area's edge that blend into the ground under them. Zero pastes a hard edge`)}">
        <slider-input id="heightmapMoveFeather" min="0" max="5" value="1">
          <div style="width: 3.5em">${M(`Feather`)}:</div>
        </slider-input>
      </div>
    </div>
    <div data-tip="${M(`Restrict brush to specific cell types`)}" style="margin-bottom: 0.6em">
      <label for="cellTypeFilter"><i>${M(`Cells to change`)}:</i></label>
      <select id="cellTypeFilter">
        <option value="all" ${J.cellType===`all`?`selected`:``}>${M(`all cells`)}</option>
        <option value="land" ${J.cellType===`land`?`selected`:``}>${M(`only land cells`)}</option>
        <option value="water" ${J.cellType===`water`?`selected`:``}>${M(`only water cells`)}</option>
      </select>
    </div>
    <div id="modifyButtons">
      <button id="undo" data-tip="${M(`Undo the latest action (Ctrl + Z)`)}" class="icon-ccw" disabled></button>
      <button id="redo" data-tip="${M(`Redo the action (Ctrl + Y)`)}" class="icon-cw" disabled></button>
      <button id="rescaleShow" data-tip="${M(`Show`)}" class="icon-exchange"></button>
      <button id="rescaleCondShow" data-tip="${M(`Rescaler: change height if condition is fulfilled`)}" class="icon-if"></button>
      <button id="smoothHeights" data-tip="${M(`Smooth all heights a bit`)}" class="icon-smooth"></button>
      <button id="disruptHeights" data-tip="${M(`Disrupt (randomize) heights a bit`)}" class="icon-disrupt"></button>
      <button id="brushClear" data-tip="${M(`Set height for all cells to 0 (erase the map)`)}" class="icon-eraser"></button>
    </div>
    <div id="rescaleSection" style="display: none">
      <button id="rescaleHide" data-tip="${M(`Hide`)}" class="icon-exchange"></button>
      <input id="rescaler" data-tip="${M(`Change height for all cells`)}" type="range" min="-10" max="10" step="1" value="0" />
    </div>
    <div
      id="rescaleCondSection"
      data-tip="${M(`If height is greater or equal to X and less or equal to Y, then perform an operation Z with operand V`)}"
      style="display: none"
    >
      <button id="rescaleCondHide" data-tip="${M(`Hide`)}" class="icon-if"></button>
      <label>h ≥</label>
      <input id="rescaleLower" value="20" type="number" min="0" max="100" />
      <label>≤</label>
      <input id="rescaleHigher" value="100" type="number" min="1" max="100" />
      <label>⇒</label>
      <select id="conditionSign">
        <option value="multiply" selected>×</option>
        <option value="divide">÷</option>
        <option value="add">+</option>
        <option value="subtract">-</option>
        <option value="exponent">^</option>
      </select>
      <input id="rescaleModifier" type="number" value="0.9" min="0" max="1.5" step="0.01" />
      <button id="rescaleExecute" data-tip="${M(`Click to perform an operation`)}" class="icon-play-circled2"></button>
    </div>
  </div>`;v(`dialogs`).insertAdjacentHTML(`beforeend`,t),oc()}function ac(){sc(),O.destroy(`brushesPanel`)}function oc(){v(`brushesButtons`).addEventListener(`click`,cc),v(`cellTypeFilter`).addEventListener(`change`,rl),v(`undo`).addEventListener(`click`,()=>$(Y.n-1)),v(`redo`).addEventListener(`click`,()=>$(Y.n+1)),v(`rescaleShow`).addEventListener(`click`,()=>{v(`modifyButtons`).style.display=`none`,v(`rescaleSection`).style.display=`block`}),v(`rescaleHide`).addEventListener(`click`,()=>{v(`modifyButtons`).style.display=`block`,v(`rescaleSection`).style.display=`none`}),v(`rescaler`).addEventListener(`change`,e=>il(e.target.valueAsNumber)),v(`rescaleCondShow`).addEventListener(`click`,()=>{v(`modifyButtons`).style.display=`none`,v(`rescaleCondSection`).style.display=`block`}),v(`rescaleCondHide`).addEventListener(`click`,()=>{v(`modifyButtons`).style.display=`block`,v(`rescaleCondSection`).style.display=`none`}),v(`rescaleExecute`).addEventListener(`click`,al),v(`smoothHeights`).addEventListener(`click`,ol),v(`disruptHeights`).addEventListener(`click`,sl),v(`brushClear`).addEventListener(`click`,cl)}function sc(){let e=document.querySelector(`#brushesButtons > button.pressed`);e&&e.classList.remove(`pressed`),le(),h(`#map`).on(`dblclick.zoom`,null),h(`#viewbox`).on(`touchmove mousemove`,rs),h(E.get(`controls`).find()).selectAll(`#brushCircle, .lineCircle`).remove(),et(),ci.stop(),v(`brushesSliders`).style.display=`none`,v(`lineSlider`).style.display=`none`,v(`moveSlider`).style.display=`none`}function cc(e){let t=e.target.closest(`#brushesButtons > button`);if(!t)return;if(t.classList.contains(`pressed`)){sc();return}sc(),t.classList.add(`pressed`);let n=v(`heightmapBrushRadius`).parentElement;n&&(n.style.display=t.id===`brushFill`?`none`:``),t.id===`brushLine`?(v(`lineSlider`).style.display=`block`,h(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,lc)):t.id===`brushMove`?(v(`moveSlider`).style.display=`block`,ci.start(e=>{grid.cells.h=e,X()})):t.id===`brushFill`?(v(`brushesSliders`).style.display=`block`,h(`#viewbox`).style(`cursor`,`crosshair`).on(`click`,uc)):(v(`brushesSliders`).style.display=`block`,h(`#viewbox`).style(`cursor`,`crosshair`).call(k().on(`start`,tl)))}function lc(e){let[t,n]=D(e),r=m.findCell(t,n),i=h(E.get(`controls`).find()).selectAll(`.lineCircle`);if(!i.size()){h(E.get(`controls`).find()).append(`line`).attr(`id`,`brushCircle`).attr(`x1`,t).attr(`y1`,n).attr(`x2`,t).attr(`y2`,n),h(E.get(`controls`).find()).append(`circle`).attr(`data-cell`,r).attr(`class`,`lineCircle`).attr(`cx`,t).attr(`cy`,n).attr(`fill`,`yellow`).attr(`stroke`,`#333`);return}let a=+i.attr(`data-cell`);h(E.get(`controls`).find()).selectAll(`*`).remove();let o=v(`heightmapLinePower`).valueAsNumber;if(o===0){L(M(`Power should not be zero`),`error`);return}let s=v(`heightmapLineRandomness`).valueAsNumber/200,c=grid.cells.h,l=o>0?P.addRange.bind(P):P.addTrough.bind(P);P.setGraph(grid),l(`1`,String(Math.abs(o)),``,``,a,r,s);let u=P.getHeights(),d=v(`cellTypeFilter`).value,f=[];for(let e=0;e<c.length;e++)u[e]!==c[e]&&(d===`land`&&c[e]<20||d===`water`&&c[e]>=20||(c[e]=j(u[e],d===`land`?20:0,d===`water`?19:100),f.push(e)));us(f),Q()}function uc(e){let[t,n]=D(e),r=m.findCell(t,n),i=grid.cells.h[r],a=i<20,o=v(`cellTypeFilter`).value;if(o===`water`){L(M(`Fill brush is not available with 'only water cells' filter`),`error`);return}if(o===`land`&&a){L(M(`Land filter is active, water areas cannot be filled`),`error`);return}let{selection:s,reachedBorder:c}=dc(r,a,i);if(s.length<3){L(M(`No enclosed area found to fill`),`error`);return}if(a&&c){L(M(`Selected water area is open to map border and is not enclosed`),`error`);return}let l=el(s,a,i);l.length&&(us(l),X())}function dc(e,t,n){let{h:r,c:i,i:a}=grid.cells,o=new Uint8Array(a.length),s=[e],c=[],l=!1;for(;s.length;){let e=s.pop();o[e]||(o[e]=1,(t?r[e]<20:r[e]===n)&&(c.push(e),grid.cells.b[e]&&(l=!0),i[e].forEach(e=>{o[e]||s.push(e)})))}return{selection:c,reachedBorder:l}}function el(e,t,n){let r=v(`heightmapBrushPower`).valueAsNumber*10,{h:i,c:a,i:s}=grid.cells,c=new Uint8Array(s.length),l=new Uint16Array(s.length),u=[];e.forEach(e=>{c[e]=1});let d=[],f=0;for(e.forEach(e=>{a[e].some(e=>!c[e])&&(c[e]=2,d.push(e))});f<d.length;){let e=d[f++],t=l[e]+1;a[e].forEach(e=>{c[e]===1&&(c[e]=2,l[e]=t,d.push(e))})}let p=o(e,e=>l[e])||0,m=t?20:n;return e.forEach(e=>{let t=p?l[e]/p:1,n=Math.max(1,Math.round(r*t)),a=j(m+n,0,100);a!==i[e]&&(i[e]=a,u.push(e))}),u}function tl(e){let t=v(`heightmapBrushRadius`).valueAsNumber,[n,r]=D(e),i=m.findCell(n,r),a=dt(t/2,(e,n)=>{let r=m.findAll(e,n,t),a=r,o=v(`cellTypeFilter`).value;o===`land`?a=r.filter(e=>grid.cells.h[e]>=20):o===`water`&&(a=r.filter(e=>grid.cells.h[e]<20)),a?.length&&nl(a,i)});a.moveTo(n,r),e.on(`drag`,e=>{let[n,r]=D(e);tt(n,r,t),a.moveTo(n,r)}),e.on(`end`,X)}function nl(e,t){let n=v(`heightmapBrushPower`).valueAsNumber,r=te(n,1),i=v(`cellTypeFilter`).value===`land`,o=v(`cellTypeFilter`).value===`water`,s=e=>j(e,i?20:0,o?19:100),c=grid.cells.h,l=document.querySelector(`#brushesButtons > button.pressed`).id;l===`brushRaise`?e.forEach(e=>{c[e]=!o&&c[e]<20?20:s(c[e]+n)}):l===`brushElevate`?e.forEach((t,n)=>{c[t]=s(c[t]+r(n/Math.max(e.length-1,1)))}):l===`brushLower`?e.forEach(e=>{c[e]=s(c[e]-n)}):l===`brushDepress`?e.forEach((t,n)=>{c[t]=s(c[t]-r(n/Math.max(e.length-1,1)))}):l===`brushAlign`?e.forEach(e=>{c[e]=s(c[t])}):l===`brushSmooth`?e.forEach(e=>{c[e]=A(((a(grid.cells.c[e].filter(e=>i?c[e]>=20:!o||c[e]<20).map(e=>c[e]))??0)+c[e]*(10-n)+.6)/(11-n),1)}):l===`brushDisrupt`&&e.forEach(e=>{c[e]=c[e]<15?c[e]:s(c[e]+n/1.6-Math.random()*n)}),us(e)}function rl(){let e=v(`cellTypeFilter`);e.value===`all`&&v(`heightmapEditMode`).innerHTML===`keep`&&(L(M(`You cannot change the coastline in 'Keep' edit mode`),`error`),e.value=`land`),J.cellType=e.value,I.set(q,`filters`,J)}function il(e){let t=v(`cellTypeFilter`).value===`land`,n=v(`cellTypeFilter`).value===`water`;grid.cells.h=grid.cells.h.map(r=>{if(t&&(r<20||r+e<20)||n&&r>=20)return r;let i=ie(r+e);return n?Math.min(i,19):i}),X(),v(`rescaler`).value=`0`}function al(){let e=`${v(`rescaleLower`).value}-${v(`rescaleHigher`).value}`,t=v(`conditionSign`).value,n=v(`rescaleModifier`).valueAsNumber;Number.isNaN(n)?L(M(`Operand should be a number`),`error`):(t===`add`||t===`subtract`)&&!Number.isInteger(n)?L(M(`Operand should be an integer`),`error`):(P.setGraph(grid),t===`multiply`?P.modify(e,0,n,0):t===`divide`?P.modify(e,0,1/n,0):t===`add`?P.modify(e,n,1,0):t===`subtract`?P.modify(e,-1*n,1,0):t===`exponent`&&P.modify(e,0,1,n),grid.cells.h=P.getHeights(),X())}function ol(){P.setGraph(grid),P.smooth(4,1.5),grid.cells.h=P.getHeights(),X()}function sl(){grid.cells.h=grid.cells.h.map(e=>e<15?e:ie(e+2.5-Math.random()*4)),X()}function cl(){let e=v(`cellTypeFilter`).value;e===`land`?L(M(`Not allowed when 'only land cells' filter is set`),`error`):e===`water`?L(M(`Not allowed when 'only water cells' filter is set`),`error`):grid.cells.h.some(e=>e)?(grid.cells.h=new Uint8Array(grid.cells.i.length),h(`#heights`).selectAll(`*`).remove(),Q()):L(M(`Heightmap is already cleared, please do not click twice if not required`),`error`)}function ll(){_(`templateEditor`)||(so(),O.open(`templateEditor`,{title:M(`Template Editor`),width:`fit-content`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},onClose:ul}))}function ul(){O.destroy(`templateEditor`)}function dl(e){let t=e.target;if(t.tagName!==`BUTTON`)return;let n=t.dataset.type;v(`templateBody`).dataset.changed=`1`,eu(n)}function eu(e,t,n,r,i){let a=v(`templateBody`);a.insertAdjacentHTML(`beforeend`,nu(e,t,n,r,i));let o=a.querySelector(`div:last-child > span > .templateDist`);if(o&&o.addEventListener(`change`,ru),n&&o&&o.tagName===`SELECT`){for(let e of Array.from(o.options))e.value===n&&(o.value=n);if(o.value!==n){let e=document.createElement(`option`);e.value=e.innerHTML=n,o.add(e),o.value=n}}}var tu={Hill:M(`Hill`),Pit:M(`Pit`),Range:M(`Range`),Trough:M(`Trough`),Strait:M(`Strait`),Mask:M(`Mask`),Invert:M(`Invert`),Add:M(`Add`),Multiply:M(`Multiply`),Smooth:M(`Smooth`)};function nu(e,t,n,r,i){let a=`<i class="icon-trash-empty pointer" data-tip="${M(`Remove`)}"></i>`,o=`<div class="icon-check" data-tip="${M(`Click to skip the step`)}"></div>`,s=`<i class="icon-resize-vertical" data-tip="${M(`Drag to reorder`)}"></i>`,c=`<div data-type="${e}">${o}<div style="width:4em">${tu[e]??e}</div>${a}${s}`,l=`<span>y:
      <input class="templateY" data-tip="${M(`Placement range percentage along Y axis (minY-maxY)`)}" value=${i||`20-80`} />
    </span>`,u=`<span>x:
      <input class="templateX" data-tip="${M(`Placement range percentage along X axis (minX-maxX)`)}" value=${r||`15-85`} />
    </span>`,d=`<span>h:
      <input class="templateHeight" data-tip="${M(`Blob maximum height, use hyphen to get a random number in range`)}" value=${n||`40-50`} />
    </span>`,f=`<span>n:
      <input class="templateCount" data-tip="${M(`Blobs to add, use hyphen to get a random number in range`)}" value=${t||`1-2`} />
    </span>`;return e===`Hill`||e===`Pit`||e===`Range`||e===`Trough`?`${c}${l}${u}${d}${f}</div>`:e===`Strait`?`${c}
      <span>d:
        <select class="templateDist" data-tip="${M(`Strait direction`)}">
          <option value="vertical" selected>${M(`vertical`)}</option>
          <option value="horizontal">${M(`horizontal`)}</option>
        </select>
      </span>
      <span>w:
        <input class="templateCount" data-tip="${M(`Strait width, use hyphen to get a random number in range`)}" value=${t||`2-7`} />
      </span>
    </div>`:e===`Invert`?`${c}
      <span>${M(`by`)}:
        <select class="templateDist" data-tip="${M(`Mirror heightmap along axis`)}" style="width: 7.8em">
          <option value="x" selected>x</option>
          <option value="y">y</option>
          <option value="xy">${M(`both`)}</option>
        </select>
      </span>
      <span>n:
        <input class="templateCount" data-tip="${M(`Probability of inversion, range 0-1`)}" value=${t||`0.5`} />
      </span>
    </div>`:e===`Mask`?`${c}
      <span>f:
        <input class="templateCount"
          data-tip="${M(`Set masking fraction. 1 - full insulation (prevent land on map edges), 2 - half-insulation, etc. Negative number to inverse the effect`)}"
          type="number" min=-10 max=10 value=${t||1} />
      </span>
    </div>`:e===`Add`?`${c}
      <span>${M(`to`)}:
        <select class="templateDist" data-tip="${M(`Change only land or all cells`)}">
          <option value="all" selected>${M(`all cells`)}</option>
          <option value="land">${M(`land only`)}</option>
          <option value="interval">${M(`Interval`)}</option>
        </select>
      </span>
      <span>v:
        <input class="templateCount" data-tip="${M(`Add value to height of all cells (negative values are allowed)`)}"
        type="number" value=${t||-10} min=-100 max=100 step=1 />
      </span>
    </div>`:e===`Multiply`?`${c}
      <span>${M(`to`)}:
        <select class="templateDist" data-tip="${M(`Change only land or all cells`)}">
          <option value="all" selected>${M(`all cells`)}</option>
          <option value="land">${M(`land only`)}</option>
          <option value="interval">${M(`Interval`)}</option>
        </select>
      </span>
      <span>v:
        <input class="templateCount" data-tip="${M(`Multiply all cells Height by the value`)}" type="number"
          value=${t||1.1} min=0 max=10 step=.1 />
      </span>
    </div>`:e===`Smooth`?`${c}
      <span>f:
        <input class="templateCount" data-tip="${M(`Set smooth fraction. 1 - full smooth, 2 - half-smooth, etc.`)}"
          type="number" min=1 max=10 step=1 value=${t||2} />
      </span>
    </div>`:``}function ru(e){let t=e.target;t.value===`interval`&&O.prompt(M(`Set a height interval. Avoid space, use hyphen as a separator`),{default:`17-20`},e=>{let n=document.createElement(`option`);n.value=n.innerHTML=String(e),t.add(n),t.value=String(e)})}function iu(e){let t=v(`templateBody`),n=t.querySelectorAll(`div`).length,r=+t.getAttribute(`data-changed`),i=e.target.value;!n||!r?au(i):O.message({message:M(`Are you sure you want to select a different template? All changes will be lost.`),title:M(`Change Template`),buttons:[{label:M(`Change`),onClick:()=>{au(i)}},{label:M(`Cancel`)}]})}function au(e){let t=v(`templateBody`);t.setAttribute(`data-changed`,`0`),t.innerHTML=``;let n=i[e]?.template;if(!n)return;let r=n.split(`
`);if(!r.length)L(M(`Heightmap template: no steps defined`),`error`);else for(let e of r){let t=e.trim().split(` `);eu(t[0],t[1],t[2],t[3],t[4])}}function ou(){let e=v(`templateBody`).querySelectorAll(`#templateBody > div`);if(!e.length)return;let t=v(`templateSeed`).value;Math.random=(0,on.default)(t||c()),grid.cells.h=new Uint8Array(grid.points.length),P.setGraph(grid),nc();for(let t of e){if(t.style.opacity===`0.5`)continue;let e=t.querySelector(`.templateCount`)?.value||``,n=t.querySelector(`.templateHeight`)?.value||``,r=t.querySelector(`.templateDist`)?.value||``,i=t.querySelector(`.templateX`)?.value||``,a=t.querySelector(`.templateY`)?.value||``,o=t.dataset.type;o===`Hill`?P.addHill(e,n,i,a):o===`Pit`?P.addPit(e,n,i,a):o===`Range`?P.addRange(e,n,i,a):o===`Trough`?P.addTrough(e,n,i,a):o===`Strait`?P.addStrait(e,r):o===`Mask`?P.mask(+e):o===`Invert`?P.invert(+e,r):o===`Add`?P.modify(r,+e,1):o===`Multiply`?P.modify(r,0,+e):o===`Smooth`&&P.smooth(+e),grid.cells.h=P.getHeights(),Q(`noStat`)}grid.cells.h=P.getHeights(),ds(),Z(),tc()}function su(){let e=v(`templateBody`);e.dataset.changed=`0`;let t=e.querySelectorAll(`#templateBody > div`);if(!t.length)return;let n=``;for(let e of Array.from(t)){if(e.style.opacity===`0.5`)continue;let t=e.getAttribute(`data-type`),r=e.querySelector(`.templateCount`)?.value||`0`,i=e.querySelector(`.templateHeight`)?.value||e.querySelector(`.templateDist`)?.value||`0`,a=e.querySelector(`.templateX`)?.value||`0`,o=e.querySelector(`.templateY`)?.value||`0`;n+=`${t} ${r} ${i} ${a} ${o}\r
`}let r=`template_${Date.now()}.txt`;tn(n,r)}function cu(){ro??=en(`.txt`),ro.onchange=()=>nn(ro,lu),ro.click()}function lu(e){let t=e.split(/\r?\n/).filter(Boolean);if(!t.length)L(M(`Cannot parse the template, please check the file`),`error`);else{v(`templateBody`).innerHTML=``;for(let e of t){let t=e.split(` `);t.length===5?eu(t[0],t[1],t[2],t[3],t[4]):rn.error(`Cannot parse step, wrong arguments count`,e)}}}function uu(){ao??=en(`image/*`),ao.onchange=()=>nd.call(ao),ao.click()}function du(){if(_(`imageConverter`))return;uu(),O.closeAll(`#imageConverter`),co(),O.open(`imageConverter`,{title:M(`Image Converter`),maxHeight:F.height*.8,width:`20em`,position:{my:`right top`,at:`right-10 top+10`,of:`svg`},beforeClose:nf});let e=document.createElement(`canvas`);e.id=`canvas`,e.width=options.map.graph.width,e.height=options.map.graph.height,document.body.insertBefore(e,v(`optionsContainer`)),oo=it.onMove(ud),ld(0),ed(!0),ot.unpin(`heightmap`),L(M(`Image Converter is opened. Upload image and assign height value for each color`),`warn`),grid.cells.h=new Uint8Array(grid.cells.i.length),h(`#heights`).selectAll(`*`).remove(),Q()}function ed(e){for(let t of[`customizeTools`,`customizeOptions`]){let n=v(t);n.inert=e,n.style.opacity=e?`0.5`:``}v(`heightmapFinalize`).style.display=e?`none`:`block`}function td(){let e=+this.getAttribute(`data-color`);v(`colorsSelectValue`).innerHTML=String(e),v(`colorsSelectFriendly`).innerHTML=is(e);let t=v(`imageConverterPalette`).querySelector(`.hoveredColor`);t&&(t.className=``),this.className=`hoveredColor`}function nd(){let e=this.files[0];this.value=``;let t=new FileReader,n=new Image;n.onload=async()=>{let e=await ta(n);if(!_(`imageConverter`))return;let t=_(`imageToConvert`);e?(e.id=`imageToConvert`,e.style.display=`none`,t?t.replaceWith(e):document.body.appendChild(e),ud(),rd(+v(`convertColors`).value),it.reset()):t||ef()},t.onloadend=()=>{n.src=t.result},t.readAsDataURL(e)}function rd(e){let t=_(`imageToConvert`);if(!t)return;let n=document.createElement(`canvas`);n.width=grid.cellsX,n.height=grid.cellsY,n.getContext(`2d`).drawImage(t,0,0,grid.cellsX,grid.cellsY);let r=new sn.default({colors:e});r.sample(n);let i=r.reduce(n),a=r.palette(!0);h(`#heights`).selectAll(`*`).remove(),h(`#imageConverter`).selectAll(`div.color-div`).remove(),v(`colorsSelect`).style.display=`block`,v(`colorsUnassigned`).style.display=`block`,v(`colorsAssigned`).style.display=`none`,n.remove(),h(`#heights`).selectAll(`polygon`).data(Array.from(grid.cells.i)).join(`polygon`).attr(`points`,e=>String(m.getPolygon(e))).attr(`id`,e=>`cell${e}`).attr(`fill`,e=>`rgb(${i[e*4]}, ${i[e*4+1]}, ${i[e*4+2]})`).on(`click`,id);let o=a.map(e=>`rgb(${e[0]}, ${e[1]}, ${e[2]})`);h(`#colorsUnassignedContainer`).selectAll(`div`).data(o).enter().append(`div`).attr(`data-color`,e=>e).style(`background-color`,e=>e).attr(`class`,`color-div`).on(`click`,ad),v(`colorsUnassignedNumber`).innerHTML=String(o.length)}function id(){let e=this.getAttribute(`fill`);v(`imageConverter`).querySelector(`div[data-color="${e}"]`)?.click()}function ad(){h(`#heights`).selectAll(`.selectedCell`).attr(`class`,null);let e=this.classList.contains(`selectedColor`),t=v(`imageConverter`).querySelector(`div.selectedColor`);t&&t.classList.remove(`selectedColor`);let n=v(`imageConverterPalette`).querySelector(`div.hoveredColor`);if(n&&n.classList.remove(`hoveredColor`),v(`colorsSelectValue`).innerHTML=v(`colorsSelectFriendly`).innerHTML=`0`,e)return;if(this.classList.add(`selectedColor`),this.dataset.height){let e=+this.dataset.height;v(`imageConverterPalette`).querySelector(`div[data-color="${e}"]`)?.classList.add(`hoveredColor`),v(`colorsSelectValue`).innerHTML=String(e),v(`colorsSelectFriendly`).innerHTML=is(e)}let r=this.getAttribute(`data-color`);h(`#heights`).selectAll(`polygon.selectedCell`).classed(`selectedCell`,!1),h(`#heights`).selectAll(`polygon[fill='${r}']`).classed(`selectedCell`,!0)}function od(){let e=+this.dataset.color,t=eo(1-(e<20?e-5:e)/100),n=v(`imageConverter`).querySelector(`div.selectedColor`);n.style.backgroundColor=t,n.setAttribute(`data-color`,t),n.setAttribute(`data-height`,String(e)),h(`#heights`).selectAll(`.selectedCell`).each(function(){this.setAttribute(`fill`,t),this.setAttribute(`data-height`,String(e))}),n.parentNode.id===`colorsUnassignedContainer`&&(v(`colorsAssignedContainer`).appendChild(n),v(`colorsAssigned`).style.display=`block`,v(`colorsUnassignedNumber`).innerHTML=String(v(`colorsUnassignedContainer`).childElementCount-2),v(`colorsAssignedNumber`).innerHTML=String(v(`colorsAssignedContainer`).childElementCount-2))}function sd(e){let t=v(`colorsUnassignedContainer`),n=t.querySelectorAll(`div`);if(!n.length&&(rd(+v(`convertColors`).value),!(n=t.querySelectorAll(`div`)).length)){L(M(`No unassigned colors. Please load an image and click the button again`),`error`);return}let r=e=>{let t=g(e).h;return t>300&&(t-=360),t>170?Math.abs(t-250)/3|0:Math.abs(t-250+20)/3|0},i=e=>{let t=ne(e).l;return t<13?t/13*20|0:t|0},a=ee(101).map(e=>ls(e)),o=a.map(e=>g(e).h|0),s=e=>{let t=a.indexOf(e);if(t!==-1)return t;let n=g(e).h,r=o.reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e);return o.indexOf(r)},c=[],l=v(`colorsAssignedContainer`);n.forEach(t=>{let n=t.dataset.color,a=e===`hue`?r(n):e===`lum`?i(n):s(n),o=eo(1-(a<20?(a-5)/100:a/100));h(`#heights`).selectAll(`polygon[fill='${n}']`).attr(`fill`,o).attr(`data-height`,a),c[a]?t.remove():(t.style.backgroundColor=t.dataset.color=o,t.dataset.height=String(a),l.appendChild(t),c[a]=!0)}),Array.from(l.children).sort((e,t)=>+e.dataset.height-t.dataset.height).forEach(e=>{l.appendChild(e)}),v(`colorsAssigned`).style.display=`block`,v(`colorsUnassigned`).style.display=`none`,v(`colorsAssignedNumber`).innerHTML=String(l.childElementCount-2)}function cd(){O.prompt(`${M(`Set maximum number of colors`)}<br>${M(`An actual number is usually lower and depends on color scheme`)}`,{default:+v(`convertColors`).value,step:1,min:3,max:255},e=>{v(`convertColors`).value=String(e),rd(+e)})}function ld(e){v(`convertOverlay`).value=v(`convertOverlayNumber`).value=String(e),v(`canvas`).style.opacity=String(e),ud()}function ud(){let e=v(`canvas`),t=_(`imageToConvert`),n=e.getContext(`2d`);t&&n&&e.style.opacity!==`0`&&(n.clearRect(0,0,e.width,e.height),n.setTransform(F.scale,0,0,F.scale,F.x,F.y),n.drawImage(t,0,0,e.width,e.height))}function dd(){v(`colorsAssignedContainer`).childElementCount<3?L(M(`Please assign colors to heights first`),`error`):(h(`#heights`).selectAll(`polygon`).each(function(){let e=+(this.dataset.height??`0`)||0,t=+this.id.slice(4);grid.cells.h[t]=e}),h(`#heights`).selectAll(`polygon`).remove(),X(),tf())}function ef(){tf(),h(`#heights`).selectAll(`polygon`).remove(),$(Y.n-1)}function tf(){oo?.(),_(`canvas`)?.remove(),_(`imageToConvert`)?.remove(),ed(!1),h(`#imageConverter`).selectAll(`div.color-div`).remove(),v(`colorsAssigned`).style.display=`none`,v(`colorsUnassigned`).style.display=`none`,v(`colorsSelectValue`).innerHTML=v(`colorsSelectFriendly`).innerHTML=`0`,h(`#viewbox`).style(`cursor`,`default`).on(`.drag`,null),cs(),O.destroy(`imageConverter`),rc()}function nf(){return O.message({message:M(`Are you sure you want to close the Image Converter? Click “Cancel” to keep editing. Click “Complete” to apply the conversion and close the tool. Click “Close” to discard the conversion and restore the previous heightmap.`),title:M(`Close Image Converter`),buttons:[{label:M(`Cancel`)},{label:M(`Complete`),onClick:()=>{dd()}},{label:M(`Close`),onClick:()=>{tf(),h(`#heights`).selectAll(`polygon`).remove(),$(Y.n-1)}}]}),!1}function rf(){let e=v(`preview`).getContext(`2d`),t=m.getRaster(),n=e.createImageData(t.width,t.height);m.rasterize(grid.cells.h,t).forEach((e,t)=>{let r=(e<20?Math.max(e/1.5,0):e)/100*255,i=t*4;n.data[i]=r,n.data[i+1]=r,n.data[i+2]=r,n.data[i+3]=255}),e.putImageData(n,0,0)}function af(){let e=v(`preview`).toDataURL(`image/png`),t=new Image;t.src=e,t.onload=()=>{let e=document.createElement(`canvas`),n=e.getContext(`2d`);e.width=options.map.graph.width,e.height=options.map.graph.height,document.body.insertBefore(e,v(`optionsContainer`)),n.drawImage(t,0,0,options.map.graph.width,options.map.graph.height);let r=e.toDataURL(`image/png`),i=document.createElement(`a`);i.download=`${rt(`Heightmap`)}.png`,i.href=r,i.click(),e.remove()}}var of={open:function(e){J=I.get(q,`filters`,()=>({cellType:`all`})),[`all`,`land`,`water`].includes(J.cellType)||(J.cellType=`all`),I.set(q,`filters`,J);let{mode:t,tool:n}=e||{};P.clearData(),nc(),_(`heights`)?.remove(),E.get(`landmass`).getEl().after(y(`g`,`heights`)),t?ns(t,n):ts(n)},redrawDrainage:es};export{of as HeightmapEditor};