import{B as e}from"./node-utils-C6c-U09T.js";import{t}from"./layers-BfH8EJ-D.js";var n=()=>e(t.get(`controls`).find());function r(){return n().append(`g`).attr(`id`,`controlPoints`).html(`<style>
    #controlPoints {
      fill: #ff0000;
      stroke: #841f1f;
      stroke-width: var(--px);
      cursor: move;
      opacity: 0.8;
    }

    #controlPoints > path {
      fill: none;
      stroke: #0a0909;
      stroke-width: calc(2 * var(--px));
      opacity: 0.4;
      cursor: pointer;
    }

    #controlPoints > circle {
      r: calc(3 * var(--px));
    }

    #controlPoints > circle:hover {
      stroke: #2c0808;
    }
    </style>`)}function i(){return n().append(`g`).attr(`id`,`controlCells`).attr(`pointer-events`,`none`).attr(`fill`,`#82c8ff80`).attr(`stroke`,`none`)}export{r as n,i as t};