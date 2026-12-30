import{t as e}from"./tip-markup-D8Ur4SvI.js";import{i as t}from"./index-GMZ7MzOX.js";import{a as n,t as r}from"./node-utils-C6c-U09T.js";var i={info:`linear-gradient(0.1turn, #ffffff00, #5e5c5c80, #ffffff00)`,success:`linear-gradient(0.1turn, #ffffff00, #127912cc, #ffffff00)`,warn:`linear-gradient(0.1turn, #ffffff00, #be5d08cc, #ffffff00)`,error:`linear-gradient(0.1turn, #ffffff00, #e11d1dcc, #ffffff00)`};r(`statusLine`,`
  #statusLine {
    position: fixed;
    text-align: center;
    bottom: 0.5vw;
    width: 70%;
    left: 15%;
    cursor: default;
    pointer-events: none;
    text-shadow: 1px 1px 2px #1d0e0f;
    color: #ffffff;
    font-size: calc(var(--tooltip-size, 14px) + 0.5vw);
    white-space: pre-line;
    z-index: 99999;
  }
`);var a={message:``,type:`info`},o=new class{pins=new Map;reading=a;pin(e,t,n=`info`){this.pins.set(e,{message:t,type:n}),this.reading=a,this.render()}unpin(e){this.pins.delete(e)&&(this.reading=a,this.render())}readout(e,t=`info`){(e!==this.reading.message||t!==this.reading.type)&&(this.reading={message:e,type:t},this.render())}clear(){this.pins.clear(),this.reading=a,this.render()}render(){let t=n(`statusLine`);if(!t)return;let r=this.reading.message?this.reading:[...this.pins.values()].at(-1)??a;e(t,r.message),t.style.background=r.message?i[r.type]:``}},s=0,c={start(){s++,o.pin(`loading`,`${t(`Loading`)}…`)},end(){--s>0||(s=0,o.unpin(`loading`))}};export{c as n,o as t};