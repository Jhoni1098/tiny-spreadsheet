import fs from'node:fs'
const[D,V,R,N,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}))
const Y=v=>typeof v?.e=='string'
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const T=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const n=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return+v;let m=T.exec(v);if(!m)throw V;return m[2]?+m[1]/100:+m[1]}
const s=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':String(v?+v.toPrecision(15):0)
const b=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;let u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw V}
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2
const z=(v,t)=>v===null?t=='number'?0:t=='string'?'':false:v
const o=(a,c)=>{a=z(a,typeof c);c=z(c,typeof a);let x=k(a),y=k(c);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();c=c.toLowerCase()}return(a>c)-(a<c)}
const q=(a,b)=>a!==null&&b!==null&&!Y(a)&&!Y(b)&&k(a)==k(b)
const W=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const h=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c
let DP
function Q(src){const z=[];let m;W.lastIndex=0;while(W.lastIndex<src.length&&(m=W.exec(src)))z.push(m);let i=0
const O=v=>z[i]?.[5]==v
const X=v=>{if(!O(v))throw 0;i++}
const B=(nx,op)=>()=>{let a=nx();while(z[i]?.[5]&&op.includes(z[i][5]))a=['b',z[i++][5],a,nx()];return a}
const J=()=>{const w=z[i++];if(!w)throw 0;if(w[1])return['l',+w[1]];if(w[2])return['l',w[2].slice(1,-1).replaceAll('""','"')];if(w[3]){const e=w[3].replaceAll('$','').split(':');if(e.length==1){const q=co(e[0]);DP.push([q[0],q[1],q[0],q[1]]);return['r',q[0],q[1]]}const a=co(e[0]),c=co(e[1]),g=[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])];DP.push(g);return['R',...g]}if(w[4]){let v=w[4].toUpperCase();if(O('(')){i++;let a=[];if(!O(')')){a.push(M());while(O(','))i++,a.push(M())}X(')');return['f',v,a]}return v=='TRUE'||v=='FALSE'?['l',v=='TRUE']:['m',v]}if(w[5]=='('){let e=M();X(')');return e}throw 0}
const L=()=>O('-')||O('+')?['u',z[i++][5],L()]:J()
const H=()=>{let a=L();for(;O('%');i++)a=['p',a];return a}
const pw=B(H,'^'),mu=B(pw,'*/'),ad=B(mu,'+-'),ct=B(ad,'&'),M=B(ct,'=<> < > <= >=')
const r=M();if(z[i])throw 0;return r}
function S(cells){
let at={}
for(const y of cells){const d=y.content[0]=='=';at[y.r*32+y.c]=d?[y.c,y.r,(DP=[],Q(y.content.slice(1))),null,DP]:[y.c,y.r,null,h(y.content),0]}
const fs=Object.values(at).filter(x=>x[2])
for(const e of fs){const d=new Set();for(const w of e[4])for(const y of fs)if(y[0]>=w[0]&&y[0]<=w[2]&&y[1]>=w[1]&&y[1]<=w[3])d.add(y);e[4]=d}
const ci=new Set()
for(const e of fs){let s=new Set(e[4]);for(const u of s)for(const v of u[4])s.add(v);if(s.has(e))ci.add(e)}
const fi=x=>{if(!isFinite(x))throw U;return x}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(x[2]&&x[3]===null){if(ci.has(x))throw C;try{x[3]=ev(x[2])}catch(e){x[3]=e}x[3]??=0}if(Y(x[3]))throw x[3];return x[3]}
const c0=(c,r)=>{try{return cv(c,r)}catch(e){return e}}
const rc=x=>x[0]=='R'?x.slice(1):x[0]=='r'?[x[1],x[2],x[1],x[2]]:null
const cs=([a,b,c,d])=>{let o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(cv(x,r));return o}
const ns=a=>a.flatMap(x=>{let w=rc(x);return w?cs(w).filter(v=>typeof v=='number'):[n(ev(x))]})
const lk=(v,[a,b,c,d],t)=>{let j=-1,e=-1,y,z;for(let r=b;r<=d;r++)for(let x=a;x<=c;x++){e++;if(!q(y=c0(x,r),v))continue;z=o(y,v);if(!t){if(!z)return e}else if(t*z<=0)j=e;else return j}return j}
const Z=x=>Math.trunc(n(ev(x)))
const W2=(l,h,f)=>a=>{if(a.length<l||a.length>h)throw V;return f(a)}
const sd=(a,l)=>{if(a.length<1||a.length>2)throw V;const x=s(ev(a[0])),w=a.length==2?Z(a[1]):1;if(w<0)throw V;return l?x.slice(0,w):w?x.slice(-w):''}
const pt=(a,k)=>{if(a.length!=1)throw V;let w=Z(a[0]);if(w<61||w>2958465)throw U;let d=new Date(w*864e5-22091616e5);return+d.toISOString().slice([0,5,8][k],[4,7,10][k])}
const sm=a=>{let x=ns(a);return[x.reduce((s,y)=>s+y,0),x.length]}
const mm=(a,c)=>{let x=ns(a);return x.length?(c?Math.min(...x):Math.max(...x)):0}
const F={
SUM:a=>fi(sm(a)[0]),
AVERAGE:a=>{let r=sm(a);if(!r[1])throw D;return fi(r[0]/r[1])},
MIN:a=>mm(a,1),
MAX:a=>mm(a,0),
COUNT:a=>{let w=0;for(const x of a){const j=rc(x);if(j){for(let r=j[1];r<=j[3];r++)for(let c=j[0];c<=j[2];c++)typeof c0(c,r)=='number'&&w++;continue}try{const v=ev(x);typeof v=='number'||typeof v=='boolean'?w++:typeof v=='string'&&(n(v),w++)}catch(e){}}return w},
IF:W2(2,3,a=>b(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false),
VLOOKUP:W2(3,4,([v,t,c,x],w=rc(t))=>{let z=ev(v);if(z===null)throw A;if(!w)throw V;let K=Z(c),e=x?b(ev(x)):true;if(K<1)throw V;if(K>w[2]-w[0]+1)throw R;let j=lk(z,[w[0],w[1],w[0],w[3]],e?1:0);if(j<0)throw A;return cv(w[0]+K-1,w[1]+j)}),
INDEX:W2(2,3,([t,r,c],w=rc(t))=>{if(!w)throw V;let y=Z(r),g=1;if(c)g=Z(c);else if(w[1]==w[3]&&w[2]>w[0]){g=y;y=1}if(y<1||g<1)throw V;if(y>w[3]-w[1]+1||g>w[2]-w[0]+1)throw R;return cv(w[0]+g-1,w[1]+y-1)}),
MATCH:W2(2,3,([v,t,x],w=rc(t))=>{let z=ev(v);if(z===null)throw A;if(!w)throw V;let e=x?Math.sign(Z(x)):1;if(w[1]!=w[3]&&w[0]!=w[2])throw A;let j=lk(z,w,e);if(j<0)throw A;return j+1}),
CONCAT:a=>a.flatMap(x=>rc(x)?cs(rc(x)):[ev(x)]).map(s).join(''),
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:W2(1,1,a=>s(ev(a[0])).length),
DATE:W2(3,3,a=>{const[y,m,d]=a.map(Z);if(y<1900||y>9999)throw U;const z=(Date.UTC(y,m-1,d)+22091616e5)/864e5;if(!(z>=61&&z<=2958465))throw U;return z}),
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
}
function ev(w){let[k,a,b,c]=w;if(k=='l')return a;if(k=='r')return cv(a,b);if(k=='R')throw V;if(k=='m')throw N;if(k=='u'){let v=ev(b);if(a=='+')return v;let x=n(v);return x?-x:0}if(k=='p')return n(ev(a))/100;if(k=='f')return(F[a]||(()=>{throw N})())(b);return bn(a,ev(b),ev(c))}
function bn(op,a,b){if(op=='&')return s(a)+s(b);if('=<> < > <= >='.includes(op)){const z=o(a,b);return op=='='?!z:op=='<>'?!!z:op=='<'?z<0:op=='>'?z>0:op=='<='?z<=0:z>=0}const x=n(a),y=n(b);if(op=='+')return fi(x+y);if(op=='-')return fi(x-y);if(op=='*')return fi(x*y);if(op=='/'){if(y==0)throw D;return fi(x/y)}if(!x&&!y)throw U;if(!x&&y<0)throw D;const z=x**y;if(z!=z)throw U;return fi(z)}
return c0
}
const fm=v=>Y(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v)
for(const id of fs.readdirSync('/input')){
const x=fs.readFileSync(`/input/${id}/workbook.txt`,'utf8'),cl=[]
for(const[,a,b]of x.matchAll(/^([A-Z]\d+)\t(.*)$/gm))cl.push({ref:a,c:a.charCodeAt(0)-64,r:+a.slice(1),content:b})
const sh=S(cl)
fs.mkdirSync('/output/'+id,{recursive:true})
fs.writeFileSync('/output/'+id+'/values.txt',cl.map(y=>y.content[0]=='='?y.ref+'\t'+fm(sh(y.c,y.r))+'\n':'').join(''))}
