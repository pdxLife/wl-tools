import{aa as e,da as t,ia as n,jn as r,la as i,ma as a,oa as o,pa as s,sa as c,ua as l}from"./options-model-g1quuUeT.js";import{t as u}from"./dialog-BGHaf-ct.js";import{t as d}from"./toasts-BWfgyVDa.js";import{_ as f,i as p,p as m,r as h}from"./index-GMZ7MzOX.js";import{n as g}from"./logger-mqc6L8RD.js";var _=i().int().min(0).optional(),v=i().min(0).max(1).optional(),y=a([i(),i()]),b=e(l({match:s(),replace:s()})).optional(),x=l({names:e(s()),mode:n([`chain`,`pick`]).optional(),length:y.optional()}),S=l({form:s().min(1),weight:_,position:n([`first`,`last`,`word`,`stem`]).optional(),short:s().optional(),class:s().optional(),hyphen:o().optional()}),C=l({match:s(),replace:s(),at:c(`join`).optional(),when:n([`long`,`foreign`]).optional(),chance:v,as:s().optional()}),w=l({classes:t(s(),s()).optional(),endings:t(s(),t(s(),s())).optional(),derive:l({stem:b,first:b}).optional()}),T=l({parts:s(),weight:_}),E=l({weight:_,female:v,templates:e(T).optional()}),D=l({id:s().regex(/^[\p{L}\p{N}-]+$/u),name:s().min(1),description:s().optional(),length:y,extends:s().optional(),places:x,waters:x.optional(),people:l({male:x.optional(),female:x.optional()}).optional(),rules:e(C).optional(),joining:e(s()).optional(),grammar:w.optional(),settled:v,caps:o().optional(),lexicon:t(s(),e(S)).optional(),patterns:t(s(),E).optional()});function O(e,t){let n=[...t];return e.map(e=>{let t=n.includes(e.id)?r.uniqueId(e.name,n):e.id;return n.push(t),{...e,id:t}})}function k(e,t){let n=[];return e.replace(/\r\n|\r/g,`
`).split(`
`).filter(Boolean).flatMap((e,i)=>{try{let[t,i,a,o,,s]=e.split(`|`);if(!t)throw Error(p(`Name is missing`));if(!s)throw Error(p(`Names are missing`));let c=r.uniqueId(t,n);return n.push(c),r.compose(c,t,[+i,+a],s.split(`,`),o)}catch(n){return t.push({id:i+1,line:e,error:n.message}),g.error(n),[]}})}function A(e,t){g.error(`Namesbase upload errors`,e);let n=e.map(({id:e,line:t,error:n})=>`<li style="padding:0.6em 0;border-top:1px solid #ddd;">
            <div>
              ${p(`Line {{number}}`,{number:e})}:
              <span style="color:#8b0000">${m(n)}.</span> ${p(`Data`)}:
            </div>
            <div style="margin-top:0.35em;font-family:var(--font-monospace,monospace);line-height:1.4;word-break:break-word;color:#333;">
              ${m(t)||`<i>${p(`empty line`)}</i>`}
            </div>
          </li>`).join(``);u.message({message:`<div>
        <p style="margin:0.75em;">
          <strong>${p(`File parsing error. Only {{added}} out of {{total}} namebases added.`,{added:t,total:t+e.length})}</strong>
          ${p(`Each namebase should be on its own line and follow the format: name|min|max|duplication|m|names. Parameters should be separated with the | character, and this character should not be used within the parameters. Another prohibited character is /. The most common issue is names and other parameters being on two separate lines.`)}
          <ul style="margin:0.5em;">
            <li><code>name</code>: ${p(`name of the base.`)}</li>
            <li><code>min</code>: ${p(`minimal recommended length of generated names. It should be a number.`)}</li>
            <li><code>max</code>: ${p(`maximal recommended length of generated names. It should be a number greater than minimal length.`)}</li>
            <li><code>duplication</code>: ${p(`characters that can be duplicated in generated names. For example lkd means names like “Kalla”, “Mikkor”, “Dalddur” are possible. This parameter can be empty.`)}</li>
            <li><code>m</code>: ${p(`unused parameter, populate with 0.`)}</li>
            <li><code>names</code>: ${p(`names data, separated with commas. It should contain at least 3 names to be valid.`)}</li>
          </ul>
        </p>
        <div>
          <ul style="margin:0;padding-left:1.5em;">
            ${n}
          </ul>
        </div>
      </div>`,title:p(`Parsing error`),width:`min(72vw, 68em)`,position:{my:`center center-4em`,at:`center`,of:`svg`},buttons:[{label:p(`Continue`)}]})}var j={format:function(e){return`[
${e.map(e=>JSON.stringify(e)).join(`,
`)}
]`},parse:function(t){let n=[],r=/^\s*[[{]/.test(t)?function(t){let n=f(t),{data:r=[]}=e(D).safeParse(Array.isArray(n)?n:[n]);return O(r,[])}(t):k(t,n);return n.length?A(n,r.length):r.length||d(h(p(`Cannot load a namesbase`),p(`Please check the data format`)),`error`),r},merge:function(e,t){let n=t?options.map.nameBases.filter(e=>r.isChanged(e)):options.map.nameBases,i=r.ids().filter(e=>!t||r.isBuiltIn(e));return[...n,...O(e,i)]},withoutShipped:async function(e){let t=e=>JSON.stringify(D.parse(e)),n=await Promise.all(e.map(({id:e})=>r.asShipped(e)));return e.filter((e,r)=>!n[r]||t(n[r])!==t(e))}};export{j as t};