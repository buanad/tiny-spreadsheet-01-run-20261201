import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const X=e=>{throw e};
const q=v=>v&&v.e;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const Z=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){s=s.trim();const t=[];let m;R.lastIndex=0;
while((m=R.exec(s))){let j=1;while(m[j]===undefined)j++;t.push([j<3?0:j-2,j==1?+m[1]:j==2?m[2].slice(1,-1).replaceAll('""','"'):j==3?m[3].replaceAll('$',''):j==4?m[4].toUpperCase():m[5]])}
let i=0;const v=x=>t[i]&&t[i][0]==3&&t[i][1]==x;
function r(){const x=t[i++];if(!x)X(0);
if(x[0]==0)return[5,x[1]];
if(x[0]==1){const p=x[1].split(':'),a=c(p[0]);if(p.length==1)return[6,a[0],a[1]];const b=c(p[1]);return[7,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[0]==2){if(v('(')){i++;const a=[];if(!v(')')){a.push(g(1));while(v(',')){i++;a.push(g(1))}}i++;return[8,x[1],a]}return x[1]=='TRUE'?[5,true]:x[1]=='FALSE'?[5,false]:[9,x[1]]}
if(x[1]=='('){const e=g(1);i++;return e}
X(0)}
const B={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const u=()=>{if(v('-')||v('+')){const o=t[i++][1];return[10,o,u()]}let a=r();while(v('%')){i++;a=[11,0,a]}return a};
const g=p=>{let a=u();while(t[i]&&t[i][0]==3&&B[t[i][1]]>=p){const o=t[i++][1];a=[4,o,a,g(B[o]+1)]}return a};
const y=g(1);if(i<t.length)X(0);return y}
function W(s){
const M=new Map(),Q=[];let m;
for(const l of s.split('\n')){if(!l)continue;const k=l.indexOf('\t'),f=l.slice(0,k),x={c:f.charCodeAt(0)-64,r:+f.slice(1),ref:f},u=l.slice(k+1);
if(u[0]=='='){Q.push(x);try{x.a=P(u.slice(1))}catch{x.v=E[1];x.a=[]}}
else x.v=u[0]=="'"?u.slice(1):{TRUE:true,FALSE:false}[u]??(/^-?\d+(\.\d+)?$/.test(u)?+u:u);
M.set(x.r*32+x.c,x)}
const V=x=>isFinite(x)?x:X(E[5]);
const N=v=>k(v)==0?v:v===null?0:q(v)?X(v):k(v)==2?+v:(m=Z.exec(v))?m[2]?+m[1]/100:+m[1]:X(E[1]);
const T=v=>k(v)==1?v:v===null?'':q(v)?X(v):k(v)==2?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>v===null?false:q(v)?X(v):k(v)==2?v:k(v)==0?!!v:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:X(E[1]);
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const D=v=>k(v)==0?0:k(v)==1?'':false;
const d=(a,b)=>{if(a===null)a=D(b);if(b===null)b=D(a);const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const g=n=>n[0]==7?[n[1],n[2],n[3],n[4]]:n[0]==6?[n[1],n[2],n[1],n[2]]:null;
const J=(n,o)=>{const k=n[0];if(k==6){const x=M.get(n[2]*32+n[1]);if(x&&x.a)o.add(x)}else if(k==7){for(const x of Q)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])o.add(x)}else for(const a of n[0]==8?n[2]:n.slice(2))J(a,o)};
for(const f of Q){const s=new Set();J(f.a,s);f.d=s}
for(const f of Q){const s=new Set([f]),t=[...f.d];let w;while(w=t.pop()){if(w===f){f.z=1;break}if(s.has(w))continue;s.add(w);t.push(...w.d)}}
const _=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.z)return E[6];if(x.v===undefined)try{x.v=e(x.a)??0}catch(v){x.v=v}return x.v};
const A=o=>{const t=[];for(let r=o[1];r<=o[3];r++)for(let c=o[0];c<=o[2];c++)t.push(_(c,r));return t};
const K=a=>{const o=[];for(const x of a){const w=g(x);if(w){for(const v of A(w)){if(q(v))X(v);if(k(v)==0)o.push(v)}}else o.push(N(e(x)))}return o};
const L=(v,l,t)=>{let f=-1,n=-1;for(const x of l){n++;if(x===null||q(x)||k(x)!==k(v))continue;const o=d(x,v);if(!t){if(!o)return n}else if(t>0?o<=0:o>=0)f=n;else break}return f};
const $=x=>Math.trunc(N(e(x)));
function y(a,l){const t=T(e(a[0]));const n=a.length==2?$(a[1]):1;if(n<0)X(E[1]);return l?t.slice(0,n):t.slice(-n||9e9)}
function z(a,k){let n=Math.floor(N(e(a[0])));if(n<61||n>2958465)X(E[5]);const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const H={
SUM:[0,1/0,a=>V(K(a).reduce((p,n)=>p+n,0))],
AVERAGE:[0,1/0,a=>{const x=K(a);return x.length?V(x.reduce((p,n)=>p+n,0)/x.length):E[0]}],
MIN:[0,1/0,a=>{const x=K(a);return x.length?x.reduce((p,n)=>n<p?n:p):0}],
MAX:[0,1/0,a=>{const x=K(a);return x.length?x.reduce((p,n)=>n>p?n:p):0}],
COUNT:[0,1/0,a=>{let n=0;for(const x of a){const w=g(x);if(w){for(const v of A(w))if(k(v)==0)n++}else{let v;try{v=e(x)}catch{}if(v!=null&&(k(v)!=1||Z.test(v)))n++}}return n}],
IF:[2,3,a=>B(e(a[0]))?e(a[1]):a.length==3?e(a[2]):false],
VLOOKUP:[3,4,a=>{const v=e(a[0]);if(q(v))X(v);if(v===null)X(E[4]);const w=g(a[1]);if(!w)X(E[1]);const l=$(a[2]);const p=a.length==4?B(e(a[3])):true;if(l<1||l>w[2]-w[0]+1)X(l<1?E[1]:E[2]);const k=L(v,A([w[0],w[1],w[0],w[3]]),p?1:0);if(k<0)X(E[4]);return _(w[0]+l-1,w[1]+k)}],
INDEX:[2,3,a=>{const w=g(a[0]);if(!w)X(E[1]);let r=$(a[1]),c=1;if(a.length==3)c=$(a[2]);else if(w[1]==w[3]&&w[2]>w[0]){c=r;r=1}if(r<1||c<1||r>w[3]-w[1]+1||c>w[2]-w[0]+1)X(r<1||c<1?E[1]:E[2]);return _(w[0]+c-1,w[1]+r-1)}],
MATCH:[2,3,a=>{const v=e(a[0]);if(q(v))X(v);if(v===null)X(E[4]);const w=g(a[1]);if(!w)X(E[1]);let t=1;if(a.length==3)t=Math.sign($(a[2]));if(w[1]!=w[3]&&w[0]!=w[2])X(E[4]);const k=L(v,A(w),t);if(k<0)X(E[4]);return k+1}],
CONCAT:[0,1/0,a=>{let s='';for(const x of a){const w=g(x);for(const v of w?A(w):[e(x)])s+=T(v)}return s}],
LEFT:[1,2,a=>y(a,1)],RIGHT:[1,2,a=>y(a,0)],
LEN:[1,1,a=>T(e(a[0])).length],
DATE:[3,3,a=>{const p=a.map($);if(p[0]<1900||p[0]>9999)X(E[5]);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!isFinite(s)||s<61||s>2958465)X(E[5]);return s}],
YEAR:[1,1,a=>z(a,0)],MONTH:[1,1,a=>z(a,1)],DAY:[1,1,a=>z(a,2)]};
function e(n){const k=n[0];
if(k==5)return n[1];
if(k==6){const v=_(n[1],n[2]);if(q(v))X(v);return v}
if(k==7)X(E[1]);
if(k==9)X(E[3]);
if(k==10)return n[1]=='+'?e(n[2]):-N(e(n[2]));
if(k==11)return N(e(n[2]))/100;
if(k==8){const h=H[n[1]];if(!h)X(E[3]);if(n[2].length<h[0]||n[2].length>h[1])X(E[1]);return h[2](n[2])}
const a=e(n[2]);if(q(a))X(a);let b;try{b=e(n[3])}catch(v){b=v}
const o=n[1];
if(o=='&')return T(a)+T(b);
if('<=>'.includes(o[0])){if(q(b))X(b);const p=d(a,b);return{'=':p==0,'<>':p!=0,'<':p<0,'>':p>0,'<=':p<=0,'>=':p>=0}[o]}
const x=N(a),y=N(b);
if(o=='+')return V(x+y);if(o=='-')return V(x-y);if(o=='*')return V(x*y);
if(o=='/'){if(y==0)X(E[0]);return V(x/y)}
if(x==0&&y==0)X(E[5]);if(x==0&&y<0)X(E[0]);
const p=Math.pow(x,y);if(p!=p)X(E[5]);return V(p)}
const F=v=>q(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return Q.map(x=>x.ref+'\t'+F(_(x.c,x.r))+'\n').join('')}
for(const id of f.readdirSync(I)){const o=O+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',W(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
