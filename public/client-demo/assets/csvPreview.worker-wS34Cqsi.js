function u(l,f){const t=[];let n=[],o="",i=!1;const h=()=>{n.push({v:o}),o=""},r=()=>{h(),(n.some(e=>e.v.length>0)||t.length>0)&&t.push(n),n=[]};for(let e=0;e<l.length;e++){const s=l[e];s==='"'?i&&l[e+1]==='"'?(o+='"',e++):i=!i:!i&&s===f?h():!i&&(s===`
`||s==="\r")?(s==="\r"&&l[e+1]===`
`&&e++,r()):o+=s}(o.length>0||n.length>0)&&r();const c=t.reduce((e,s)=>Math.max(e,s.length),0);for(const e of t)for(;e.length<c;)e.push({v:""});return{rows:t,colCount:c}}self.onmessage=l=>{const{text:f,delimiter:t}=l.data;self.postMessage(u(f,t))};
