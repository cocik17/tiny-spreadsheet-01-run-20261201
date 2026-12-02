import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),K=v=>v?.e!==undefined;
const T=/\s*(?:(\d*\.?\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([\w.]+)|([<>=]+|[-+*/^&%(),]))/y;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
function parse(s){const t=[];let m,i=0;while(m=T.exec(s))t.push(m);
const o=v=>t[i]?.[5]===v;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a=at2();while(PR[t[i]?.[5]]>=p){const y=t[i++][5];a=[6,y,a,ex(PR[y]+1)]}return a};
const at2=()=>{let a;if(o('-')||o('+'))a=[3,t[i++][5],at2()];else{const u=t[i++];
if(u[1])a=[0,+u[1]];else if(u[2])a=[0,u[2].slice(1,-1).replaceAll('""','"')];
else if(u[3]){const[b,c=b]=u[3].replaceAll('$','').split(':').map(at);a=[1,{c1:Math.min(b[0],c[0]),r1:Math.min(b[1],c[1]),c2:Math.max(b[0],c[0]),r2:Math.max(b[1],c[1])},b===c]}
else if(u[4]){const w=u[4].toUpperCase(),g=[];if(!o('('))a=w==='TRUE'?[0,true]:w==='FALSE'?[0,false]:[2,w];else{for(i++;!o(')');o(',')&&i++)g.push(ex(1));i++;a=[5,w,g]}}
else{a=ex(1);i++}}
for(;o('%');i++)a=[4,a];return a};
return ex(1)}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nT=n=>n===0?'0':String(Number(n.toPrecision(15)));
const N=v=>typeof v=='number'?v:v==null?0:K(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?m[1]/100:+m[1]:E('#VALUE!'))(NR.exec(v));
const S=v=>typeof v=='string'?v:v==null?'':K(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':nT(v);
const B=v=>typeof v=='boolean'?v:K(v)?v:v==null?false:typeof v=='number'?!!v:(u=>u==='TRUE'?true:u==='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,w)=>v==null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const od=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}const p=+a,q=+b;return p<q?-1:p>q?1:0};
const fi=x=>isFinite(x)?x:E('#NUM!');
function wb(t){const M=new Map(),R=[];
for(const l of t.split('\n')){if(!l)continue;const[rf,s]=l.split('\t'),[c,r]=at(rf),x={c,r};
if(s[0]==='='){x.a=parse(s.slice(1));R.push(rf)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
const nm=(n,S,G)=>{const k=n[0];if(k===1)n[2]?S.push({c:n[1].c1,r:n[1].r1}):G.push(n[1]);else if(k===6){nm(n[2],S,G);nm(n[3],S,G)}else if(k===3||k===4)nm(n[k===3?2:1],S,G);else if(k===5)n[2].forEach(a=>nm(a,S,G))};
const Fs=[...M.values()].filter(x=>x.a);
for(const f of Fs){const S=[],G=[];nm(f.a,S,G);f.d=[];
for(const s of S){const g=M.get(s.r*32+s.c);g&&g.a&&f.d.push(g)}
for(const q of G)for(const g of Fs)if(!(g.c<q.c1||g.c>q.c2||g.r<q.r1||g.r>q.r2))f.d.push(g)}
for(const f of Fs){const sn=new Set(),st=[...f.d];while(st.length){const x=st.pop();if(x===f){f.cc=1;break}if(!sn.has(x)){sn.add(x);st.push(...x.d)}}}
const gv=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.cc)return E('#CIRC!');if(x.v===undefined)x.v=rs(ev(x.a));return x.v};
const rs=v=>v===null?0:v===undefined?E('#VALUE!'):v;
const rc=n=>n[0]===1?n[1]:null;
const cl=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(gv(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?cl(q):[N(ev(n))]){if(K(v))return v;if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||K(x)||K(v)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>K(v)?v:Math.trunc(v);
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,f)=>{const x=ns(a);return K(x)?x:f(x)};
const wn=x=>wh(N(ev(x)));
const sm=x=>x.reduce((p,y)=>p+y,0);
const FT={
SUM:a=>ag(a,x=>fi(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fi(sm(x)/x.length):E('#DIV/0!')),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q))typeof v=='number'&&n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!K(N(v))))n++}return n},
IF:a=>{if(!cn(a,2,3))return E('#VALUE!');const c=B(ev(a[0]));if(K(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return E('#VALUE!');const v=ev(a[0]);if(K(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');const c=wn(a[2]);if(K(c))return c;const p=a[3]?B(ev(a[3])):true;if(K(p))return p;if(c<1)return E('#VALUE!');if(c>q.c2-q.c1+1)return E('#REF!');const k=lk(v,cl({...q,c2:q.c1}),p?1:0);return k<0?E('#N/A'):gv(q.c1+c-1,q.r1+k)},
INDEX:a=>{if(!cn(a,2,3))return E('#VALUE!');const q=rc(a[0]);if(!q)return E('#VALUE!');let r=wn(a[1]),c=1;if(K(r))return r;if(a[2]){c=wn(a[2]);if(K(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return E('#REF!');return gv(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(!cn(a,2,3))return E('#VALUE!');const v=ev(a[0]);if(K(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');let t=1;if(a[2]){t=wn(a[2]);if(K(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return E('#N/A');const k=lk(v,cl(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)]){const t=S(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return E('#VALUE!');const t=S(ev(a[0]));return K(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return E('#VALUE!');const p=a.map(wn),e=p.find(K);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const mo=y*12+m-1,yy=Math.floor(mo/12),dt=new Date(0);dt.setUTCFullYear(yy,mo-yy*12,1);const s=dt.getTime()/864e5+d+25568;return s<61||s>2958465||s!==s?E('#NUM!'):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!cn(a,1,2))return E('#VALUE!');const t=S(ev(a[0]));if(K(t))return t;const n=a[1]?wn(a[1]):1;if(K(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(!cn(a,1,1))return E('#VALUE!');let n=N(ev(a[0]));if(K(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){const k=n[0];if(k===0)return n[1];if(k===1)return n[2]?gv(n[1].c1,n[1].r1):E('#VALUE!');if(k===2)return E('#NAME?');
if(k===3){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return K(x)?x:-x||0}
if(k===4){const x=N(ev(n[1]));return K(x)?x:x/100}
if(k===5){const f=FT[n[1]];return f?f(n[2]):E('#NAME?')}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o==='&'){const s=S(a);if(K(s))return s;const t=S(b);return K(t)?t:s+t}
if('<=>'.includes(o[0])){if(K(a))return a;if(K(b))return b;const d=od(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;
if(o==='/')return y===0?E('#DIV/0!'):fi(x/y);
if(o==='^'){if(x===0)return y===0?E('#NUM!'):y<0?E('#DIV/0!'):0;const p=x**y;return isNaN(p)?E('#NUM!'):fi(p)}
return fi(o==='+'?x+y:o==='-'?x-y:x*y)}
const fm=v=>K(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':String(v||0);
return R.map(rf=>{const[c,r]=at(rf);return`${rf}\t${fm(gv(c,r))}\n`}).join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(`${O}/${id}`,{recursive:true});fs.writeFileSync(`${O}/${id}/values.txt`,wb(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')))}
