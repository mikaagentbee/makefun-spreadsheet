import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const e=v=>v&&typeof v==='object'&&typeof v.e==='string',f=Math.floor;
const V={e:'#VALUE!'},N={e:'#NUM!'},A={e:'#N/A'},D={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'};
const dc=(y,m,d)=>{y-=m<=2;const a=f(y/400),o=y-a*400;return a*146097+o*365+f(o/4)-f(o/100)+f((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cd=z=>{const t=new Date(z*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const EP=dc(1899,12,30);
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function lx(s){const t=[];RX.lastIndex=0;while(RX.lastIndex<s.length){const m=RX.exec(s);if(!m)break;t.push(m[1]?['n',+m[1]]:m[2]?['n',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}return t}
function ps(s){const T=lx(s);let i=0;const op=v=>T[i]&&T[i][0]==='o'&&T[i][1]===v;
const bn=(n,o)=>()=>{let a=n();while(T[i]&&T[i][0]==='o'&&o.includes(T[i][1])){a={k:'b',o:T[i++][1],x:a,y:n()}}return a};
const at=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const pr=()=>{const t=T[i++];if(!t)throw 0;
if(t[0]==='n')return{k:'v',v:t[1]};
if(t[0]==='r'){const[p,q]=t[1].split(':');if(q===undefined)return{k:'c',...at(p)};const a=at(p),b=at(q);return{k:'g',c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)}}
if(t[0]==='w'){if(op('(')){i++;const a=[];for(;!op(')');i++){a.push(cm());if(!op(','))break}i++;return{k:'f',n:t[1],a}}if(t[1]==='TRUE'||t[1]==='FALSE')return{k:'v',v:t[1]==='TRUE'};return{k:'w',v:t[1]}}
if(t[1]==='('){const x=cm();i++;return x}throw 0};
const un=()=>{let a=op('-')||op('+')?{k:'u',o:T[i++][1],x:un()}:pr();while(op('%')){i++;a={k:'p',x:a}}return a};
const cm=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(bn,un);
const t=cm();if(T[i])throw 0;return t}
function rb(tx){const C=new Map(),ord=[];
for(const ln of tx.split('\n')){if(ln==='')continue;const[rf,s]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),cl={c,r,f:s[0]==='='};if(cl.f){cl.a=ps(s.slice(1));ord.push([rf,c,r])}else cl.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,cl)}
const Fm=[...C.values()].filter(x=>x.f),dp=new Map();
for(const cl of Fm){const st=new Set();const ch=n=>n.k==='b'?[n.x,n.y]:n.k==='u'||n.k==='p'?[n.x]:n.k==='f'?n.a:[];const wk=n=>{if(n.k==='c'){const g=C.get(n.r*32+n.c);if(g!==undefined&&g.f)st.add(g)}else if(n.k==='g'){for(const g of Fm)if(g.c>=n.c1&&g.c<=n.c2&&g.r>=n.r1&&g.r<=n.r2)st.add(g)}else for(const y of ch(n))wk(y)};wk(cl.a);dp.set(cl,st)}
const cc=new Set();
for(const s of Fm){const sn=new Set(),q=[s];while(q.length){const v=q.pop();for(const w of dp.get(v)){if(w===s){cc.add(s);q.length=0;break}if(!sn.has(w)){sn.add(w);q.push(w)}}}}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?(v?1:0):(m=>m===null?V:m[2]==='%'?+m[1]/100:+m[1])(NT.exec(v));
const tt=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v?''+Number(v.toPrecision(15)):'0';
const tb=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:v.toUpperCase()==='TRUE'?true:v.toUpperCase()==='FALSE'?false:V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(v,o)=>v===null?[0,'',false][rk(o)]:v;
const cv=(a,b)=>{a=bl(a,b);b=bl(b,a);const r=rk(a),q=rk(b);return r!==q?r<q?-1:1:r===1?(a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0):a<b?-1:a>b?1:0};
const fn=x=>Number.isFinite(x)?x:N;
const wh=v=>e(v)?v:Math.trunc(v);
const na=(a,l,h)=>a.length>=l&&a.length<=h;
const va=(c,r)=>{const x=C.get(r*32+c);return x===undefined?null:!x.f?x.v:cc.has(x)?{e:'#CIRC!'}:x.v===undefined?x.v=ev(x.a)??0:x.v};
const rc=n=>n.k==='g'?n:n.k==='c'?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null;
const ci=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(va(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q!==null){for(const v of ci(q)){if(e(v))return v;if(typeof v==='number')o.push(v)}}else{const v=tn(ev(x));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let g=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!==rk(v))continue;const o=cv(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)g=k;else break}return g};
const sd=(a,l)=>{if(!na(a,1,2))return V;const t=tt(ev(a[0]));if(e(t))return t;const n=a.length===2?wh(tn(ev(a[1]))):1;return e(n)?n:n<0?V:l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!na(a,1,1))return V;let n=tn(ev(a[0]));return e(n)?n:(n=f(n))<61||n>2958465?N:cd(n+EP)[k]};
const g2=(a,n)=>{if(!na(a,n,n+1))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return A;const q=rc(a[1]);return q===null?V:[v,q]};
const ex=(a,h)=>{const x=nm(a);return e(x)?x:x.length===0?0:x.reduce((m,v)=>h?v>m?v:m:v<m?v:m)};
const F={__proto__:null,
SUM:a=>{const x=nm(a);return e(x)?x:fn(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=nm(a);return e(x)?x:x.length===0?D:fn(x.reduce((s,v)=>s+v,0)/x.length)},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>a.reduce((n,x)=>{const q=rc(x);if(q!==null)return n+ci(q).filter(v=>typeof v==='number').length;const v=ev(x);return n+(typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!e(tn(v))?1:0)},0),
IF:a=>{if(!na(a,2,3))return V;const c=tb(ev(a[0]));return e(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const r=g2(a,3);if(e(r))return r;const[v,q]=r;const c=wh(tn(ev(a[2])));if(e(c))return c;const ap=a.length===4?tb(ev(a[3])):true;if(e(ap))return ap;if(c<1)return V;if(c>q.c2-q.c1+1)return R;q.c2=q.c1;const k=lk(v,ci(q),ap?1:0);if(k<0)return A;return va(q.c1+c-1,q.r1+k)},
INDEX:a=>{if(!na(a,2,3))return V;const q=rc(a[0]);if(q===null)return V;let r=wh(tn(ev(a[1])));if(e(r))return r;let c=1;if(a.length===3){c=wh(tn(ev(a[2])));if(e(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return V;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return R;return va(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{const r=g2(a,2);if(e(r))return r;const[v,q]=r;let t=1;if(a.length===3){t=wh(tn(ev(a[2])));if(e(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return A;const k=lk(v,ci(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?ci(q):[ev(x)]){const t=tt(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(!na(a,1,1))return V;const t=tt(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(!na(a,3,3))return V;const p=a.map(x=>wh(tn(ev(x))));const bad=p.find(e);if(bad)return bad;if(p[0]<1900||p[0]>9999)return N;const mo=p[0]*12+(p[1]-1),yy=f(mo/12),s=dc(yy,mo-yy*12+1,1)+(p[2]-1)-EP;return s<61||s>2958465?N:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn2(o,x,y){if(o==='&'){const s=tt(ev(x));if(e(s))return s;const t=tt(ev(y));return e(t)?t:s+t}
const a=ev(x);if(e(a))return a;const b=ev(y);if(e(b))return b;
if(['=','<>','<','>','<=','>='].includes(o)){const c=cv(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const u=tn(a);if(e(u))return u;const v=tn(b);if(e(v))return v;
if(o!=='^')return o==='+'?fn(u+v):o==='-'?fn(u-v):o==='*'?fn(u*v):v===0?D:fn(u/v);
if(u===0&&v===0)return N;if(u===0&&v<0)return D;const p=Math.pow(u,v);return p!==p?N:fn(p)}
function ev(n){const k=n.k;
if(k==='v')return n.v;if(k==='c')return va(n.c,n.r);if(k==='g')return V;if(k==='w')return M;
if(k==='u'){const v=ev(n.x);if(n.o==='+')return v;const x=tn(v);return e(x)?x:x===0?0:-x}
if(k==='p'){const x=tn(ev(n.x));return e(x)?x:x/100}
if(k==='f'){const g=F[n.n];return g===undefined?M:g(n.a)}
return bn2(n.o,n.x,n.y)}
const fm=v=>e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
return ord.map(a=>a[0]+'\t'+fm(va(a[1],a[2]))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',rb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
