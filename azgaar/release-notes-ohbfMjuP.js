import{i as e,s as t,t as n}from"./services-BzIJTRAR.js";import{t as r}from"./markdown-B7MtL4Fl.js";import{t as i}from"./dialog-BGHaf-ct.js";import{i as a,n as o,r as s}from"./index-GMZ7MzOX.js";import c from"./Changelog-D4h9CqhR.js";var l={version:`1.164.0`,title:`WebGL rendering`,image:new URL(`header-DXp2oN2G.jpg`,import.meta.url).href},u=/^\*\*\[(\d+\.\d+(?:\.\d+)?)\]\([^)]*\)(?:\s*-\s*(\d{4}-\d{2}-\d{2}))?\*\*/;function d(e){let t=[];for(let n of e.split(`
`)){let e=n.match(u);e?t.push({version:f(e[1]),date:e[2],changes:[]}):n.startsWith(`- `)&&t.at(-1)?.changes.push(n.slice(2).trim())}return t}var f=e=>e.split(`.`).length===2?`${e}.0`:e,p=e=>e.replace(/_(\[[^\]]+\]\([^)\s]+\))_/g,`*$1*`).replace(/(^|\s)_([^_\s][^_]*?)_(?=[\s.,;:!?)]|$)/g,`$1*$2*`),m=`https://www.patreon.com/azgaar`,h=`https://github.com/Azgaar/Fantasy-Map-Generator/wiki`,g=5,_=`<style>
  #releaseNotes .dialog-message { max-width: none; } /* the dialog's own width already fits the screen */
  .releaseNotes { --rule: color-mix(in srgb, var(--bg-main) 30%, transparent); display: grid; gap: 1em; padding: .4em 0 .2em; }
  .releaseNotes h3 { margin: 0; font: normal 1.75em/1.1 var(--serif); color: var(--dark-solid); }
  .releaseNotes header p { margin: .35em 0 0; color: #666; }
  .releaseNotes .post { display: block; position: relative; aspect-ratio: 16 / 5.5; background: center / cover no-repeat; color: #fff; text-decoration: none; }
  .releaseNotes .post::before { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, color-mix(in srgb, var(--dark-solid) 85%, transparent), transparent 65%); }
  .releaseNotes .caption { position: absolute; left: 1em; right: 1em; bottom: .8em; display: grid; gap: .15em; }
  .releaseNotes .caption small { font-size: .9em; opacity: .85; }
  .releaseNotes .caption b { font: normal 1.45em/1.15 var(--serif); }
  .releaseNotes .post:hover b { text-decoration: underline; text-underline-offset: .15em; }
  .releaseNotes .releases { height: 24em; overflow-y: auto; scrollbar-width: thin; padding-right: .5em; display: grid; gap: 1em; align-content: start; }
  .releaseNotes .releases.more { mask-image: linear-gradient(#000 75%, transparent); }
  .releaseNotes .releases h4 { margin: 0 0 .3em; display: flex; justify-content: space-between; align-items: baseline; gap: 1em; font-size: 1em; color: var(--dark-solid); }
  .releaseNotes .releases h4 span { font-weight: normal; color: #888; font-size: .9em; }
  .releaseNotes ul { margin: 0; padding: 0; list-style: none; display: grid; gap: .25em; }
  .releaseNotes li { position: relative; padding-left: 1.1em; line-height: 1.35; }
  .releaseNotes li::before { content: "–"; position: absolute; left: .1em; color: var(--header); }
  .releaseNotes .releases li a, .releaseNotes .releases > a { color: var(--dark-solid); }
  .releaseNotes .releases > a { justify-self: start; }
  .releaseNotesLinks { float: left; display: flex; flex-wrap: wrap; gap: 0 .9em; margin: .95em 0 .4em .6em; }
  .releaseNotesLinks a { color: #666; text-decoration: none; }
  .releaseNotesLinks a:hover { color: var(--dark-solid); text-decoration: underline; text-underline-offset: .2em; }
</style>`,v=`<nav class="releaseNotesLinks">
  <a href="${h}/Quick-Start-Tutorial" target="_blank">${a(`Tutorial`)}</a>
  <a href="${h}/Hotkeys" target="_blank">${a(`Hotkeys`)}</a>
  <a href="https://discordapp.com/invite/X7E84HU" target="_blank">Discord</a>
  <a href="https://www.reddit.com/r/FantasyMapGenerator" target="_blank">Reddit</a>
  <a href="https://github.com/Azgaar/Fantasy-Map-Generator" target="_blank">GitHub</a>
  <a href="${m}" target="_blank">Patreon</a>
</nav>`;function y(n){let i=d(c),o=i.filter(({version:n})=>!t(n,e).isNewer).slice(0,g),u=i.find(({version:e})=>e===l.version)?.date,f=e.split(`.`).slice(0,2).join(`.`),_=a(`Older maps are updated automatically when you load them`);return`
    <header>
      <h3>${a(`Azgaar's Fantasy Map Generator`)} v${f}</h3>
      <p>${n?s(_,a(`Press F1 to open this again`)):_}</p>
    </header>
    <a class="post" href="${m}/posts" target="_blank" style="background-image: url('${l.image}')">
      <span class="caption">
        <small>${u?a(`Latest post on Patreon, {{date}}`,{date:b(u)}):a(`Latest post on Patreon`)}</small>
        <b>${l.title}</b>
      </span>
    </a>
    <div class="releases">
      ${o.map(({version:e,date:t,changes:n})=>`<section>
            <h4>v${e}${t?`<span>${b(t)}</span>`:``}</h4>
            ${function(e){return r(e.map(e=>`- ${p(e)}`).join(`
`))}(n)}
          </section>`).join(``)}
      <a href="${h}/Changelog" target="_blank">${a(`Changelog`)}</a>
    </div>`}var b=e=>new Date(e).toLocaleDateString(o.language,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`}),x={open:function({afterUpdate:e=!1,welcome:t=!1}={}){let r=document.createElement(`div`);r.className=`releaseNotes`,r.innerHTML=_+(t?function(){let e=[a(`Click the arrow button for options. Zoom in to see the map in details`),s(a(`Click a label, burg, river, route or marker on the map to edit it`),a(`Right-click any spot to list everything there`)),a(`Press Space to search the map and run commands`),s(a(`Click New Map to generate another world from the current options`),a(`It replaces the map on screen, so save the one you want to keep first`))];return`
    <header>
      <h3>${a(`Welcome to Fantasy Map Generator`)}</h3>
      <p>${a(`You may use maps as they are, edit them or even create a new map from scratch.`)}</p>
    </header>
    <ul>${e.map(e=>`<li>${e}</li>`).join(``)}</ul>`}():y(e)),i.message({id:`releaseNotes`,title:a(t?`Azgaar's Fantasy Map Generator`:`Generator update`),message:r,width:`min(42em, calc(100vw - 32px))`,footer:v,buttons:[{label:a(`Interactive Tour`),tip:a(`Take an interactive tour of the map generator`),onClick:()=>void n.UiTour.start()},{label:a(`Close`)}]});let o=r.querySelector(`.releases`);if(!o)return;let c=()=>o.classList.toggle(`more`,o.scrollTop+o.clientHeight<o.scrollHeight-2);o.addEventListener(`scroll`,c),c()}};export{x as ReleaseNotes};