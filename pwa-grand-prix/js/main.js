(()=>{var Xt=Math.PI*2,lt=(r,e,t)=>Math.min(t,Math.max(e,r)),ns=(r,e)=>(r%e+e)%e,ti=(r,e)=>ns(r-e+Math.PI,Xt)-Math.PI,gt=(r,e,t)=>r+(e-r)*t;function ud(r,e,t,i,s){return e+.5*s*(t-r+s*(2*r-5*e+4*t-i+s*(3*(e-t)+i-r)))}function Aa(r,{closed:e=!0,halfWidth:t,smooth:i=!0}={}){if(!Array.isArray(r)||r.length<(e?3:2)||!Number.isFinite(t)||t<=0)throw new TypeError("A route needs valid control points and a positive half-width.");if(r.some(u=>!Array.isArray(u)||!Number.isFinite(u[0])||!Number.isFinite(u[1])))throw new TypeError("Route control points must be [x, y] coordinates.");let s=[],n=0,a=e?r.length:r.length-1,o=i?16:1,l=u=>r[e?ns(u,r.length):lt(u,0,r.length-1)];function c(u,d){let g=s.at(-1);if(g){let y=Math.hypot(u-g.x,d-g.y);if(y<1e-8)return;n+=y}s.push(Object.freeze({x:u,y:d,s:n}))}for(let u=0;u<a;u++){let[d,g,y,f]=[-1,0,1,2].map(m=>l(u+m));for(let m=0;m<o;m++){let _=m/o;c(ud(d[0],g[0],y[0],f[0],_),ud(d[1],g[1],y[1],f[1],_))}}if(c(...l(a).slice(0,2)),n===0)throw new RangeError("Route control points cannot all coincide.");Object.freeze(s);function h(u,d=0){let g=e?ns(u,n):lt(u,0,n),y=0,f=s.length-1;for(;f-y>1;){let w=y+f>>1;s[w].s<=g?y=w:f=w}let m=s[y],_=s[f],S=(g-m.s)/(_.s-m.s),x=Math.atan2(_.y-m.y,_.x-m.x);return{x:gt(m.x,_.x,S)-Math.sin(x)*d,y:gt(m.y,_.y,S)+Math.cos(x)*d,angle:x}}function p(u,d){let g,y=1/0;for(let f=0;f<s.length-1;f++){let m=s[f],_=s[f+1],S=_.x-m.x,x=_.y-m.y,w=lt(((u-m.x)*S+(d-m.y)*x)/(S*S+x*x),0,1),E=gt(m.x,_.x,w),v=gt(m.y,_.y,w),b=(u-E)**2+(d-v)**2;b>=y||(y=b,g={x:E,y:v,s:gt(m.s,_.s,w),angle:Math.atan2(x,S)})}return g.distance=Math.sqrt(y),g.onRoad=g.distance<=t,g}return Object.freeze({length:n,closed:e,halfWidth:t,samples:s,sample:h,project:p})}var sg=Object.freeze({maxSpeed:335,acceleration:205,powerFalloff:.34,coast:32,coastDrag:.24,braking:315,maxTurnRate:2.65,fullSteerAt:75,highSpeedSteerLoss:.34,steeringResponse:16,roadGrip:12});function dd(r={}){let e=Object.freeze({...sg,...r});function t(s){return{...s,speed:0,steer:0,vx:0,vy:0,braking:!1}}function i(s,{steer:n,throttle:a,brake:o},l,c){let h=c?.grip??e.roadGrip,p=Math.max(0,s.speed-(c?.softSpeedLimit??1/0)),u=(c?.drag??0)+p*(c?.overspeedDrag??0),d=e.acceleration-s.speed*e.powerFalloff,g=e.coast+s.speed*e.coastDrag,y=gt(-g,d,lt(a,0,1));s.speed=lt(s.speed+(y-o*e.braking-u)*l,0,e.maxSpeed);let f=e.maxTurnRate*Math.min(1,s.speed/e.fullSteerAt)*(1-e.highSpeedSteerLoss*s.speed/e.maxSpeed);s.steer=gt(s.steer,lt(n,-1,1),1-Math.exp(-e.steeringResponse*l)),s.angle=ti(s.angle+s.steer*f*l,0),s.braking=o>0&&s.speed>5;let m=1-Math.exp(-h*l);s.vx=gt(s.vx,Math.cos(s.angle)*s.speed,m),s.vy=gt(s.vy,Math.sin(s.angle)*s.speed,m),s.x+=s.vx*l,s.y+=s.vy*l}return Object.freeze({tuning:e,create:t,advance:i})}function Ri(r,e,t=0){let i=r.sample(e),s=r.sample(e-12),n=r.sample(e+12),a=Math.atan2(n.y-s.y,n.x-s.x);return{x:i.x-Math.sin(a)*t,y:i.y+Math.cos(a)*t,angle:a}}function pd(r,{vehicle:e,laneAssist:t}){let i=dd(e);function s(n,a,o,l,c){let{x:h,y:p}=n;if(i.advance(n,a,o,c),!t||!n.speed)return;let u=l.s,d=n.guidedPose;if(d){let w=(h-d.x)*Math.cos(d.angle)+(p-d.y)*Math.sin(d.angle);u=d.s+w}let g=t===1?Ri(r,u):l,y=(p-g.y)*Math.cos(g.angle)-(h-g.x)*Math.sin(g.angle),f=lt(n.steer*46,-26,26),m=n.speed*o,_=gt(y,f,1-Math.exp(-3.4*Math.min(1,n.speed/50)*o)),S=Ri(r,u+m,_),x=.42*Math.atan2(_-y,m);n.angle=ti(n.angle+ti(S.angle+x,n.angle)*t,0),n.x=gt(n.x,S.x,t),n.y=gt(n.y,S.y,t),n.vx=(n.x-h)/o,n.vy=(n.y-p)/o,t===1&&(n.guidedPose={...S,s:u+m})}return Object.freeze({...i,advance:s})}function bc(r,e){let t=Math.cos(r.angle),i=Math.sin(r.angle);return e.discs.map(([s,n,a])=>({x:r.x-n*t-s*i,y:r.y-n*i+s*t,r:a}))}function Tc(r,e,t,i,s){let n=r.x-e,a=r.y-t,o=Math.hypot(n,a);if(o>=i)return null;let l=o>.001?Math.atan2(a,n):s.angle+Math.PI;return{nx:Math.cos(l),ny:Math.sin(l),depth:i-o,...r}}function wc(r,e){return e&&(!r||e.depth>r.depth)?e:r}function md(r){let e=Math.max(...r.map(([t,i,s])=>Math.hypot(t,i)+s));return{discs:r,reach:e}}function sn(r,e,t,i=t){let s=t.reach+i.reach;if(Math.abs(r.x-e.x)>s||Math.abs(r.y-e.y)>s)return null;let n=null,a=bc(e,i);for(let o of bc(r,t))for(let l of a)n=wc(n,Tc(o,l.x,l.y,o.r+l.r,r));return n}function fd({trees:r=[],kerbs:e=[],kerbWidth:t=0,footprint:i}){let{reach:s}=i,n=e.flatMap(l=>l.slice(1).map((c,h)=>{let p=l[h],u=c.x-p.x,d=c.y-p.y;return{a:p,dx:u,dy:d,lengthSquared:u*u+d*d}})).filter(l=>l.lengthSquared>0);function a(l){let c=bc(l,i),h=null;for(let p of r)if(!(Math.abs(l.x-p.x)>s+p.r||Math.abs(l.y-p.y)>s+p.r))for(let u of c)h=wc(h,Tc(u,p.x,p.y,u.r+p.r,l));for(let{a:p,dx:u,dy:d,lengthSquared:g}of n)if(!(Math.abs(l.x-p.x)>s+t/2+Math.abs(u)||Math.abs(l.y-p.y)>s+t/2+Math.abs(d)))for(let y of c){let f=lt(((y.x-p.x)*u+(y.y-p.y)*d)/g,0,1);h=wc(h,Tc(y,p.x+u*f,p.y+d*f,y.r+t/2,l))}return h}function o(l,c){let h=null;for(let p=0;p<5;p++){let u=a(l),d;for(let _ of c){let S=sn(l,_,i,_.footprint??i);S&&(!u||S.depth>u.depth)&&(u=S,d=_)}if(!u)break;let{nx:g,ny:y,depth:f}=u;l.x+=g*(f+.01),l.y+=y*(f+.01);let m=Math.min(0,l.vx*g+l.vy*y);l.vx-=m*g,l.vy-=m*y,!h&&(f>.5||m<-12)&&(l.speed*=d?.78:.58,d&&(d.speed*=.88),h={x:u.x-g*u.r,y:u.y-y*u.r})}return h}return Object.freeze({resolve:o})}var Ec=101;function gd(r,e,t){return t.map(({s:i,lane:s,pace:n,footprint:a})=>({...e.create(Ri(r,i,s)),s:i,lane:s,pace:n,footprint:a}))}function Ac(r,e){return ti(r.sample(e+90).angle,r.sample(e+15).angle)}function Cc(r,e){return 1-Math.min(.38,Math.abs(r)*e)}function vd(r,e,t,i,s=(n,a,o)=>o.footprint&&a.footprint&&sn(n,a,o.footprint,a.footprint)){for(let n of e){let a=Ac(r,n.s),o=n.pace*t.speed*Cc(a,t.corner),l=lt(o,n.speed-200*i,n.speed+Ec*i),c=n.s+l*i,h=Ri(r,c,n.lane);if(e.some(p=>p!==n&&s(h,p,n))){n.speed=0,n.braking=!0;continue}Object.assign(n,h,{s:c,speed:l,braking:n.speed>o+5,steer:lt(a*1.7,-1,1)})}}var ng=[.997,.99,.981],ag=.88;function _d(r,e,t,i){let s=`rival-pace-${e}-${t}-${i}`,n=`rival-losses-${e}`,a=r.getJSON(s,null),o=Number.isFinite(a)?lt(a,.16,1):null,l=lt(Number(r.get(n,"0"))||0,0,2);return{paceKey:s,lossesKey:n,average:o,losses:l}}function yd(r,e,{relativePace:t,position:i,learnPace:s}){if(s&&Number.isFinite(t)){let a=lt(t,.16,1),o=e.average===null?a:gt(e.average,a,.55);r.setJSON(e.paceKey,o)}let n=i===1||e.losses===2?0:e.losses+1;r.set(e.lossesKey,n)}function xd(r,e,t,i,s,n=ng){if(!s.length)return;let{maxSpeed:a,acceleration:o}=e.vehicle,l=t.average??gt(.69,1,e.laneAssist),c=a/(2*Math.max(50,o-a*.17)),h=r.length*i,p=t.average===null?h/(a*l)+c:h/(a*l),u=Math.ceil(r.length/16),d=0;for(let f=0;f<u;f++)d+=1/Cc(Ac(r,r.length*f/u),e.opponents.corner);let g=d/u,y=p/(t.losses===2?ag:1);s.forEach((f,m)=>{let _=h-f.s,S=_/y,x=S/(2*Ec),w=1+.009*(S/180)**2;f.pace=_*g*w*(n[m]??1)/Math.max(y-x,y*.8)})}function nn(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Sd(r,e,{sectors:t=4,maxStep:i=70}={}){let s=e,n=e,a=1;function o(l){return ti(l/r*Xt,s/r*Xt)/Xt*r}return{get progress(){return n},update(l,c){let h=o(l);Math.abs(h)<i&&(n+=h);let p=d=>h>0&&h<i&&ns(d-s,r)<=h;c&&a<t&&p(r*a/t)&&a++;let u=c&&a===t&&p(0);return u&&(a=1),s=l,u},relocate(l){n+=o(l),s=l}}}function Md(r,e){return`matrix3d(${1.52}, 0, 0, 0, 0, ${1.52}, 0, ${-r*1.52/e}, 0, 0, 1, 0, 0, 0, 0, 1)`}var Ca=(r,e,t)=>r+(e-r)*t,Rc=2*Math.PI;function bd(r,e){return((r-e+Math.PI)%Rc+Rc)%Rc-Math.PI}var Fr=Object.freeze({fixed:Object.freeze({followsHeading:!1,squash:1,zoom:1,look:1,anchorY:.49}),follow:Object.freeze({followsHeading:!0,squash:1,zoom:1,look:1.15,anchorY:.49}),oblique:Object.freeze({followsHeading:!0,squash:.59,zoom:1.32,look:1.32,anchorY:.52}),highChase:Object.freeze({followsHeading:!0,squash:.92,zoom:1.05,portraitZoom:.88,look:1.65,lookTurn:.55,anchorY:.61,perspective:.55*.42}),lowChase:Object.freeze({followsHeading:!0,squash:.4,zoom:1.6,portraitZoom:.8,look:1.2,anchorY:.66,perspective:.65})});function Lc(r="fixed"){let e=Object.hasOwn(Fr,r)?r:"fixed",t,i,s,n;function a(c){Object.hasOwn(Fr,c)&&(e=c)}function o(c){t={x:c.x,y:c.y},i=Fr[e].followsHeading?-Math.PI/2-c.angle:0,s=Fr[e].squash,n=Fr[e].zoom}function l(c,h,p,u={}){t||o(c);let{width:d,height:g}=h,y=Fr[e],f=g>d,m=1-Math.exp(-6*p);s=Ca(s,y.squash,m);let _=y.zoom*(f?y.portraitZoom??1:1);n=Ca(n,_,m);let S=u.roadWidth?Math.min(d*.74,g*.78,520)/u.roadWidth:Math.min(1.65,Math.max(.6,f?d/475:g/560)),x=(u.scale??1)*n*S,w=(34+c.speed*.34)*y.look,E=u.lookAhead??Math.min(w,g*.21/x),v=u.lookAt?.(E)??{x:c.x+Math.cos(c.angle)*E,y:c.y+Math.sin(c.angle)*E},b=y.lookTurn&&Number.isFinite(v.angle)?y.lookTurn*bd(v.angle,c.angle):0,D=y.followsHeading?-Math.PI/2-c.angle-b:0;i+=bd(D,i)*m,t.x=Ca(t.x,v.x,m),t.y=Ca(t.y,v.y,m);let R=(f?u.portrait:u.landscape)??[.5,y.anchorY],A=d*R[0],I=g*R[1],F=Math.cos(i),P=Math.sin(i),G=y.perspective??0,W=G?1.52:1,V=F*x/W,J=P*x*s/W,j=-P*x/W,Y=F*x*s/W,K=d/2+(A-d/2)/W-V*t.x-j*t.y,we=g/2+(I-g/2)/W-J*t.x-Y*t.y,Ie=V*Y-J*j,$=[[0,0],[d,0],[d,g],[0,g]].map(([ye,Le])=>({x:(Y*(ye-K)-j*(Le-we))/Ie,y:(V*(Le-we)-J*(ye-K))/Ie})),oe={left:Math.min(...$.map(ye=>ye.x)),right:Math.max(...$.map(ye=>ye.x)),top:Math.min(...$.map(ye=>ye.y)),bottom:Math.max(...$.map(ye=>ye.y))};return{transform:[V,J,j,Y,K,we],bounds:oe,perspective:G}}return Object.freeze({setMode:a,reset:o,frame:l})}var cg=Object.freeze(Object.keys(Fr));function Pc(r,e){let t=r.getContext("2d",{alpha:!1}),i,s,n,a;function o(){i=r.clientWidth,s=r.clientHeight,n=Math.min(2.5,window.devicePixelRatio||1),a=void 0;let c=Math.max(1,Math.round(i*n)),h=Math.max(1,Math.round(s*n));(r.width!==c||r.height!==h)&&(r.width=c,r.height=h)}function l(c,h,p,u){if(!i||!s)return;let{transform:d,bounds:g,perspective:y}=e.frame(c,{width:i,height:s},h,u),f=y?Md(y,s):"";f!==a&&(r.style.transform=f,a=f),t.setTransform(...d.map(m=>m*n)),p(g)}return o(),Object.freeze({context:t,resize:o,render:l})}function Ra(r,{color:e="#6d7376",size:t=140,density:i=2600,darkGrain:s="#242b3212",lightGrain:n="#e1e6e714",random:a=Math.random}={}){let o=r.canvas.ownerDocument.createElement("canvas");o.width=o.height=t;let l=o.getContext("2d");l.fillStyle=e,l.fillRect(0,0,t,t);for(let c=0;c<i;c++)l.fillStyle=a()<.5?s:n,l.fillRect(a()*t,a()*t,1+a()*2,1+a()*2);return r.createPattern(o,"repeat")}var qi=Object.freeze({length:528.5,width:190,wheelbase:313.5}),Qt=12/100,Li=-qi.length/2,Pi=qi.length/2,Td=Li+143,ii=Object.freeze({x:79,y:Td,width:32,diameter:72}),ci=Object.freeze({x:74,y:Td+qi.wheelbase,width:42,diameter:73});var ug=[[424,1475],[424,1050],[425,590],[500,356],[757,320],[1058,320],[1375,335],[1510,463],[1394,585],[1150,599],[1e3,690],[1037,825],[1270,947],[1414,1105],[1333,1253],[1140,1300],[1078,1444],[1245,1612],[1247,1839],[1046,2002],[716,1990],[490,1844],[424,1665]],Yi=Object.freeze({width:1840,height:2260}),as=Aa(ug,{halfWidth:72});var an=12,os=Object.freeze([{s:6,lane:0},{s:-72,lane:32},{s:-136,lane:-32},{s:-200,lane:32}]),wd=Object.freeze({grip:5,drag:32,softSpeedLimit:115,overspeedDrag:3.2});function Ic(r,e){let t=[],i=0;for(let a=0;a<r.length;a+=7){let o=ti(r.sample(a+45).angle,r.sample(a-45).angle),l=Math.abs(o)>.26?Math.sign(o):0;l&&l!==i&&t.push([]),l&&t.at(-1).push(r.sample(a,l*(r.halfWidth+2))),i=l}let s=nn(7324),n=[];for(let a=0;a<430;a++){let o=25+s()*(e.width-50),l=25+s()*(e.height-50),c=r===as&&o<330&&l>1150&&l<1750;r.project(o,l).distance<135||c||n.push({x:o,y:l,r:12+s()*25,tone:Math.floor(s()*3)})}return{kerbs:t.filter(a=>a.length>1),trees:n}}function Ed(r){return{...wd,grip:r}}function Ad(r,e=wd){return r.onRoad?void 0:e}var dg=[["anello-costiero","Anello Costiero",[[470,1550],[470,1e3],[520,540],[800,380],[1300,400],[1530,690],[1530,1350],[1370,1830],[920,1990],[560,1880]]],["piana-del-sole","Piana del Sole",[[650,1750],[360,1370],[340,780],[635,420],[1310,420],[1510,660],[1420,1040],[1060,1160],[1240,1480],[1470,1800],[1210,1980],[860,1950]]],["passo-del-faggio","Passo del Faggio",[[420,1630],[420,1060],[420,560],[630,370],[1160,360],[1480,550],[1500,790],[1170,900],[810,850],[790,1110],[1190,1230],[1510,1480],[1480,1790],[1040,1990],[560,1900]]],["dune-rosse","Dune Rosse",[[520,1850],[390,1470],[500,1180],[850,1070],[1e3,790],[810,480],[1120,340],[1480,530],[1450,1100],[1250,1430],[1490,1700],[1250,1940],[820,1980]]],["porto-azzurro","Porto Azzurro",[[370,1500],[370,1010],[370,500],[690,400],[1070,400],[1070,710],[1480,710],[1510,1120],[1130,1150],[1130,1460],[1510,1460],[1460,1840],[990,1970],[510,1880]]],["bosco-delle-volpi","Bosco delle Volpi",[[540,1680],[490,1300],[630,1020],[365,770],[425,450],[925,390],[1120,640],[1490,810],[1430,1210],[1130,1390],[1320,1710],[1150,1980],[690,1940]]],["lago-lungo","Lago Lungo",[[640,1600],[625,1060],[630,480],[870,330],[1175,430],[1250,820],[1150,1220],[1250,1660],[1130,1930],[870,2e3],[650,1870]]],["rocca-bianca","Rocca Bianca",[[750,1910],[420,1720],[390,1200],[610,925],[500,610],[690,380],[1150,385],[1400,600],[1300,885],[1520,1150],[1470,1680],[1140,1930]]],["tre-ponti","Tre Ponti",[[400,1670],[390,1190],[420,690],[665,410],[970,440],[1130,680],[1470,720],[1510,1010],[1120,1170],[760,1250],[830,1540],[1340,1570],[1450,1830],[970,2e3],[540,1930]]],["punta-del-vento","Punta del Vento",[[700,1790],[480,1490],[500,970],[760,550],[1060,335],[1410,465],[1470,815],[1200,1100],[990,1290],[1180,1610],[1450,1880],[1120,2010],[880,1940]]]],La=Object.freeze([Object.freeze({id:"valle-verde",name:"Valle Verde",route:as}),...dg.map(([r,e,t])=>Object.freeze({id:r,name:e,route:Aa(t,{halfWidth:as.halfWidth})}))]),Pa=La[0],Dc=r=>La.find(e=>e.id===r)??Pa,Nc=(r,e)=>r===Pa?`best-${e}`:`best-${e}-${r.id}`;var pg=[[0,Li+29,29],[-66,Li+40,26],[66,Li+40,26],[0,-157,21],[0,-72,39],[0,27,74],[0,115,57],[-ii.x,ii.y,16],[ii.x,ii.y,16],[-ci.x,ci.y,21],[ci.x,ci.y,21],[0,Pi-22,22],[-36,Pi-27,24],[36,Pi-27,24]].map(r=>r.map(e=>e*Qt)),Cd=md(pg),Rd=(r,e)=>sn(r,e,Cd),Uc=r=>fd({...r,kerbWidth:an,footprint:Cd});var mg=[254,268,281],fg=os.slice(1).map((r,e)=>({...r,pace:mg[e]})),Ld=(r,e)=>gd(r,e,fg),Pd=(r,e,t,i)=>vd(r,e,t,i,Rd);var on=["3","4","5","6","7","8","9-10","11-13","14+"];var Id={3:1,4:2,5:3,6:4,7:5,8:6,"9-10":7,"11-13":8,"14+":9},ln=r=>Id[r]??Id[6];function Bc({config:r,minLevel:e=1,maxLevel:t=10}){let i=n=>Math.min(t,Math.max(e,Math.round(n))),s=["fast","comfortable","normal","struggled","abandoned"];return class Fc{constructor({level:a,age:o="6",winScore:l=0,history:c=[],played:h=0,fastStreak:p=0}={}){this.age=o,this.level=i(a??ln(o)),this.winScore=l,this.history=c.slice(-r.historySize),this.played=h,this.fastStreak=p}static start(a){return new Fc({age:a})}static restore(a){let o=a&&typeof a=="object"?a:{},l=(c,h)=>Number.isFinite(c)?c:h;return new Fc({age:on.includes(o.age)?o.age:"6",level:Number.isFinite(o.level)?o.level:void 0,winScore:Math.max(0,l(o.winScore,0)),history:Array.isArray(o.history)?o.history.filter(c=>s.includes(c)):[],played:Math.max(0,l(o.played,0)),fastStreak:Math.max(0,l(o.fastStreak,0))})}get abandonStreak(){let a=0;for(let o=this.history.length-1;o>=0&&this.history[o]==="abandoned";o--)a++;return a}get handLevel(){return i(this.level-(this.abandonStreak>0?1:0))}record({outcome:a,assisted:o=!1}){let l=this.level;if(a!=="abandoned"&&(this.played+=1),o)return{change:null,level:this.level,from:l};this.fastStreak=a==="fast"?this.fastStreak+1:0,this.history.push(a),this.history=this.history.slice(-r.historySize),a==="abandoned"?this.winScore=Math.max(0,this.winScore-1):this.winScore+=r.scores[a];let c=this.history.slice(-3),h=c.filter(g=>g==="struggled").length,p=c.filter(g=>g==="abandoned").length,u=null,d=1;return(h>=r.downStruggled||p>=r.downAbandons)&&this.level>e?u="down":this.winScore>=r.upScore&&this.level<t&&(u="up",this.fastStreak>=2&&(d=2)),u&&(this.level=i(this.level+(u==="up"?d:-1)),this.winScore=0,this.history=[]),{change:u,level:this.level,from:l}}toJSON(){return{age:this.age,level:this.level,winScore:this.winScore,history:this.history,played:this.played,fastStreak:this.fastStreak}}}}var Dd=Bc({maxLevel:1/0,config:{upScore:4,scores:{fast:3,comfortable:2,normal:0,struggled:0},downStruggled:2,downAbandons:2,historySize:5}});function Ia(r,e){let t=r.getJSON(`progress-${e}`,null);return t?.age===e?Dd.restore(t):Dd.start(e)}function Nd({age:r,handLevel:e,played:t}){let i=lt((e-ln(r))/14,0,1),s=gt(185,335,i),n=Math.max(1,e-(t%4===3?2:0));return{laneAssist:1-i,vehicle:{maxSpeed:s,acceleration:gt(130,205,i),maxTurnRate:gt(1.2,2.65,i),fullSteerAt:gt(55,75,i),highSpeedSteerLoss:gt(.12,.34,i),steeringResponse:gt(6,16,i),roadGrip:gt(36,12,i)},grassGrip:gt(17,5,i),opponents:{speed:s/335*(.97+.13*(1-Math.exp(-n/10))),corner:[.51,.44,.54,.58][t%4]}}}function Ud({returns:r,seconds:e,offRoadSeconds:t,trackLength:i,maxSpeed:s}){let n=i/(e*s),a=t/e;return r>=3||n<.39||a>.18?"struggled":!r&&n>.76&&a<.015?"fast":r<=1&&n>.54&&a<.06?"comfortable":"normal"}var ls=.86,Od={current:{},maximumStability:{maxSpeed:145,laneAssist:100,sensitivity:35,acceleration:125,braking:350,maxTurnRate:1.1,fullSteerAt:55,highSpeedSteerLoss:8,steeringResponse:5,roadGrip:40,grassGrip:22,opponentCorner:65},stable:{maxSpeed:185,laneAssist:65,sensitivity:50,acceleration:150,braking:330,maxTurnRate:1.5,fullSteerAt:60,highSpeedSteerLoss:14,steeringResponse:8,roadGrip:28,grassGrip:14,opponentCorner:56},realistic:{maxSpeed:245,laneAssist:0,sensitivity:75,acceleration:180,braking:315,maxTurnRate:2,fullSteerAt:70,highSpeedSteerLoss:25,steeringResponse:12,roadGrip:18,grassGrip:8,opponentCorner:50},veryRealistic:{maxSpeed:288,laneAssist:0,sensitivity:100,acceleration:205,braking:315,maxTurnRate:2.65,fullSteerAt:75,highSpeedSteerLoss:34,steeringResponse:16,roadGrip:12,grassGrip:5,opponentCorner:44}},Da=Object.keys(Od),cn={maxSpeed:[40,350],laneAssist:[0,100],sensitivity:[35,145],acceleration:[125,400],braking:[80,650],maxTurnRate:[.4,4],fullSteerAt:[15,150],highSpeedSteerLoss:[0,80],steeringResponse:[2,32],roadGrip:[4,60],grassGrip:[1,45],grassDrag:[0,150],grassSpeed:[20,250],grassOverspeed:[0,8],returnDistance:[100,400],returnDelay:[.15,8],opponentSpeed:[25,135],opponentCorner:[0,120]};function Na(r,e){return typeof e=="number"&&Number.isFinite(e)?lt(e,...cn[r]):void 0}function Fd(r,e,t,i){let s=Nd(r),n=Ed(s.grassGrip),a={...s.vehicle,maxSpeed:s.vehicle.maxSpeed*ls,braking:315,laneAssist:s.laneAssist*100,sensitivity:i,highSpeedSteerLoss:s.vehicle.highSpeedSteerLoss*100,grassGrip:n.grip,grassDrag:n.drag,grassSpeed:n.softSpeedLimit*ls,grassOverspeed:n.overspeedDrag,returnDistance:156,returnDelay:1.05,opponentSpeed:100,opponentCorner:s.opponents.corner*100,...Od[e]};for(let y of Object.keys(cn))a[y]=Na(y,t?.[y])??a[y];let{maxSpeed:o,acceleration:l,braking:c,maxTurnRate:h,fullSteerAt:p,highSpeedSteerLoss:u,steeringResponse:d,roadGrip:g}=a;return{values:a,laneAssist:a.laneAssist/100,vehicle:{maxSpeed:o/ls,acceleration:l,braking:c,maxTurnRate:h,fullSteerAt:p,highSpeedSteerLoss:u/100,steeringResponse:d,roadGrip:g},grass:{grip:a.grassGrip,drag:a.grassDrag,softSpeedLimit:a.grassSpeed/ls,overspeedDrag:a.grassOverspeed},opponents:{speed:a.opponentSpeed/100,corner:a.opponentCorner/100}}}var Bd={ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",Space:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"},gg=Object.freeze(["circle","arrows","wheel"]);function zd(r){return Math.sign(r)*lt((Math.abs(r)-.09)/(1-.09),0,1)}function kd({root:r,circle:e,thumb:t,wheel:i,wheelRim:s,surface:n=r,keyboardTarget:a=window}){let o=new AbortController,l=[...r.querySelectorAll("[data-drive]")],c=new Map,h=new Map,p=r.ownerDocument,u=p.defaultView,d="arrows",g=1,y=!1,f,m;function _(A,I,F,P=!1){A.addEventListener(I,F,{capture:P,signal:o.signal})}function S(A){let I=h.get(A);I&&(h.delete(A),I.hasPointerCapture(A)&&I.releasePointerCapture(A),A===f?.id&&(f=void 0,t.style.transform=""),A===m?.id&&(m=void 0,s.style.transform=""),[...h.values()].includes(I)||I.classList.remove("active"))}function x(A){let I=A.currentTarget;A.preventDefault();try{I.setPointerCapture(A.pointerId)}catch(F){if(F.name!=="NotFoundError")throw F}h.set(A.pointerId,I),I.classList.add("active")}function w(){c.clear();for(let A of h.keys())S(A)}function E(A){gg.includes(A.mode)&&(d!==A.mode&&w(),d=A.mode,r.dataset.mode=d),typeof A.mirrored=="boolean"&&(r.dataset.mirrored!==String(A.mirrored)&&w(),r.dataset.mirrored=String(A.mirrored)),Number.isFinite(A.sensitivity)&&(g=lt(A.sensitivity,.3,2))}function v(A){y!==A&&(y=A,n.toggleAttribute("data-driving-active",y),y||w())}_(e,"pointerdown",A=>{if(!y||f||A.button!==0)return;let I=e.getBoundingClientRect();Math.hypot(A.clientX-I.left-I.width/2,A.clientY-I.top-I.height/2)>I.width*.3||(x(A),f={id:A.pointerId,x:A.clientX,y:A.clientY,range:I.width*.28,horizontal:0,vertical:0})}),_(e,"pointermove",A=>{if(A.pointerId!==f?.id)return;let{x:I,y:F,range:P}=f;f.horizontal=zd((A.clientX-I)/P),f.vertical=zd((A.clientY-F)/P),t.style.transform=`translate(${f.horizontal*P*.55}px, ${f.vertical*P*.55}px)`});function b(A){let I=i.getBoundingClientRect(),F=A.clientX-I.left-I.width/2,P=A.clientY-I.top-I.height/2;return{angle:Math.atan2(P,F),radius:Math.hypot(F,P),minRadius:I.width*.13}}_(i,"pointerdown",A=>{if(!y||m||A.button!==0)return;x(A);let I=b(A);m={id:A.pointerId,value:0,angle:I.radius>I.minRadius?I.angle:null}}),_(i,"pointermove",A=>{if(A.pointerId!==m?.id)return;let I=b(A);if(I.radius<=I.minRadius){m.angle=null;return}m.angle!==null&&(m.value=lt(m.value+ti(I.angle,m.angle)/1.12,-1,1),s.style.transform=`rotate(${m.value*64}deg)`),m.angle=I.angle});for(let A of["pointerup","pointercancel","lostpointercapture"])_(u,A,I=>S(I.pointerId),!0);_(u,"pointermove",A=>{A.buttons===0&&S(A.pointerId)},!0);for(let A of["blur","pagehide","orientationchange"])_(u,A,w);_(p,"visibilitychange",()=>{p.hidden&&w()});for(let A of["contextmenu","selectstart","dragstart","gesturestart","gesturechange","gestureend"])p.addEventListener(A,I=>{y&&I.preventDefault()},{passive:!1,signal:o.signal});p.addEventListener("wheel",A=>{y&&A.ctrlKey&&A.preventDefault()},{passive:!1,signal:o.signal});for(let A of l)_(A,"pointerdown",I=>{y&&I.button===0&&x(I)});_(a,"keydown",A=>{!y||!Object.hasOwn(Bd,A.code)||(A.preventDefault(),c.set(A.code,Bd[A.code]))}),_(a,"keyup",A=>c.delete(A.code));function D(){if(!y)return{steer:0,throttle:0,brake:0};let A=new Set(c.values());for(let G of h.values())A.add(G.dataset.drive);let I=Number(A.has("right"))-Number(A.has("left")),F=Number(A.has("gas")),P=Number(A.has("brake"));if(d==="circle"){I+=f?.horizontal??0;let G=f?.vertical??0;F=Math.max(F,G),P=Math.max(P,-G)}else d==="wheel"&&(I+=m?.value||0);return{steer:lt(I*g,-1,1),throttle:P>0?0:F,brake:P}}function R(){v(!1),o.abort()}return Object.freeze({configure:E,setEnabled:v,read:D,reset:w,destroy:R})}function zc(r,e=0){let t=new Path2D;for(let i=0;i<r.samples.length-1;i++){let s=r.sample(r.samples[i].s,e);i===0?t.moveTo(s.x,s.y):t.lineTo(s.x,s.y)}return r.closed&&t.closePath(),t}function hn(r,{route:e,obstacles:t}){let{halfWidth:i}=e,s=zc(e),n=zc(e,-i+5),a=zc(e,i-5),o=new Path2D;for(let[y,...f]of t.kerbs){o.moveTo(y.x,y.y);for(let m of f)o.lineTo(m.x,m.y)}let l=Ra(r,{color:"#426740",size:160,density:5200,darkGrain:"#17231b29",lightGrain:"#f1efcf1b",random:nn(3)}),c=Ra(r,{random:nn(93)}),h=[[521,1414],[531,1444],[540,1474],[552,1504]];function p(y,f,m,_=[]){r.strokeStyle=f,r.lineWidth=m,r.setLineDash(_),r.stroke(y),r.setLineDash([])}function u(y){let f=[["#234831","#35623b","#4a7449"],["#284a2f","#446e3e","#59794b"],["#234334","#30583d","#44744c"]];for(let{x:m,y:_,r:S,tone:x}of t.trees){if(m+S*2<y.left||m-S*2>y.right||_+S*2<y.top||_-S*2>y.bottom)continue;let[w,E,v]=f[x];r.fillStyle="#172d2180",r.beginPath(),r.ellipse(m+S*.68,_+S*.55,S*1.15,S*.75,.35,0,Xt),r.fill(),r.fillStyle=w,r.beginPath(),r.arc(m,_,S,0,Xt),r.fill(),r.fillStyle=E,r.beginPath(),r.arc(m-S*.17,_-S*.21,S*.78,0,Xt),r.fill(),r.fillStyle=v,r.beginPath(),r.arc(m-S*.32,_-S*.34,S*.43,0,Xt),r.fill()}}function d(y){r.fillStyle=l,r.fillRect(y.left,y.top,y.right-y.left,y.bottom-y.top),r.fillStyle="#7fa46126";for(let S=Math.floor(y.left/124)*124;S<y.right;S+=124)r.fillRect(S,y.top,62,y.bottom-y.top);u(y),r.lineJoin="round",p(s,"#213e32",190),p(s,"#829474",173),p(s,"#b1a482",160),p(s,c,i*2+2),p(s,"#29373d12",36),p(n,"#dee0d1cb",3),p(a,"#dee0d1cb",3),r.lineCap="round",p(o,"#efeadb",an),r.lineCap="butt",p(o,"#dc543e",an,[12,12]);let f=e.sample(0);r.save(),r.translate(f.x,f.y),r.rotate(f.angle+Math.PI/2);for(let S=0;S<16;S++)for(let x=0;x<2;x++)r.fillStyle=(S+x)%2?"#202526":"#eeeadd",r.fillRect(-64+S*8,-8+x*8,8,8);r.restore();let m=qi.width*Qt+6,_=qi.length*Qt+6;for(let{s:S,lane:x}of os.slice(1)){let w=Ri(e,S,x);r.save(),r.translate(w.x,w.y),r.rotate(w.angle+Math.PI/2),r.strokeStyle="#e5e3d899",r.lineWidth=2,r.strokeRect(-m/2,-_/2,m,_),r.restore()}if(e===as){r.fillStyle="#29392d",r.fillRect(229,1241,103,400),r.fillStyle="#777c67",r.fillRect(244,1256,80,368),r.fillStyle="#19261e",r.fillRect(210,1319,94,247),r.fillStyle="#d7e1c4",r.fillRect(202,1310,94,247),r.fillStyle="#7a8a78",r.fillRect(211,1310,16,247);for(let S=1325;S<1540;S+=17)r.fillStyle="#a4b39b",r.fillRect(227,S,65,3);r.save(),r.translate(267,1433),r.rotate(-Math.PI/2),r.fillStyle="#233726",r.font="900 17px system-ui",r.textAlign="center",r.fillText("VALLE VERDE",0,0),r.restore();for(let[S,x]of h)r.fillStyle="#2c3b2b",r.fillRect(S-5,x-5,10,10),r.fillStyle="#ff884b",r.beginPath(),r.arc(S,x,4,0,Xt),r.fill(),r.fillStyle="#fff1cb",r.fillRect(S-2,x-1,4,2)}}function g({x:y,y:f,remaining:m}){let _=4+19*(1-m);r.save(),r.globalAlpha=m,r.strokeStyle="#ffe5ae",r.lineWidth=2.5;for(let S=0;S<5;S++){let x=S*Xt/5+.32;r.beginPath(),r.moveTo(y+Math.cos(x)*_*.4,f+Math.sin(x)*_*.4),r.lineTo(y+Math.cos(x)*_,f+Math.sin(x)*_),r.stroke()}r.restore()}return Object.freeze({drawGround:d,drawImpact:g,road:s})}var bp=0,bh=1,Tp=2;var Qn=1,wp=2,ks=3,Er=0,Zt=1,Fi=2,jr=0,Gs=1,Th=2,wh=3,Eh=4,Ep=5;var qr=100,Ap=101,Cp=102,Rp=103,Lp=104,Pp=200,Ip=201,Dp=202,Np=203,Ah=204,Ch=205,Up=206,Op=207,Fp=208,Bp=209,zp=210,kp=211,Gp=212,Hp=213,Vp=214,po=0,mo=1,fo=2,Ts=3,go=4,vo=5,_o=6,yo=7,Rh=0,Wp=1,Xp=2,Bi=0,Lh=1,Ph=2,Ih=3,Dh=4,Nh=5,Uh=6,Oh=7;var Fh=300,Yr=301,Hs=302,hl=303,ul=304,xo=1e3,Di=1001,So=1002,Ot=1003,jp=1004;var ea=1005;var $t=1006,dl=1007;var hr=1008;var ei=1009,Bh=1010,zh=1011,Vs=1012,pl=1013,wi=1014,fi=1015,Ei=1016,ml=1017,fl=1018,$r=1020,kh=35902,Gh=35899,Hh=1021,Vh=1022,Ai=1023,ir=1026,ur=1027,gl=1028,vl=1029,Ar=1030,_l=1031;var yl=1033,ta=33776,ia=33777,ra=33778,sa=33779,xl=35840,Sl=35841,Ml=35842,bl=35843,Tl=36196,wl=37492,El=37496,Al=37488,Cl=37489,na=37490,Rl=37491,Ll=37808,Pl=37809,Il=37810,Dl=37811,Nl=37812,Ul=37813,Ol=37814,Fl=37815,Bl=37816,zl=37817,kl=37818,Gl=37819,Hl=37820,Vl=37821,Wl=36492,Xl=36494,jl=36495,ql=36283,Yl=36284,aa=36285,$l=36286;var Mn=2300,Mo=2301,co=2302,dh=2303,ph=2400,mh=2401,fh=2402;var qp=3200;var Zl=0,Yp=1,dr="",jt="srgb",bn="srgb-linear",Tn="linear",ct="srgb";var ho=7680;var $p=519,Zp=512,Jp=513,Kp=514,Wh=515,Qp=516,em=517,Xh=518,jh=519,tm=35044;var qh="300 es",ui=2e3,ws=2001;function vg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function _g(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function wn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function im(){let r=wn("canvas");return r.style.display="block",r}var Gd={},Es=null;function Yh(...r){let e="THREE."+r.shift();Es?Es("log",e,...r):console.log(e,...r)}function rm(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Be(...r){r=rm(r);let e="THREE."+r.shift();if(Es)Es("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function He(...r){r=rm(r);let e="THREE."+r.shift();if(Es)Es("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function yn(...r){let e=r.join(" ");e in Gd||(Gd[e]=!0,Be(...r))}function sm(r,e,t){return new Promise(function(i,s){function n(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}var nm={[po]:po,[fo]:_o,[go]:go,[Ts]:vo,[mo]:mo,[_o]:fo,[yo]:yo,[vo]:Ts},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let n=s.indexOf(t);n!==-1&&s.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let n=0,a=s.length;n<a;n++)s[n].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,bo=180/Math.PI;function Ws(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[r&255]+zt[r>>8&255]+zt[r>>16&255]+zt[r>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function yg(r,e){return(r%e+e)%e}function kc(r,e,t){return(1-t)*r+t*e}function am(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $h(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xg(r,e){if(e.constructor===Float32Array)return r;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Sg(r,e){if(e.constructor===Float32Array)return r;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*s+e.x,this.y=n*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,n,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],u=n[a+0],d=n[a+1],g=n[a+2],y=n[a+3];if(p!==y||l!==u||c!==d||h!==g){let f=l*u+c*d+h*g+p*y;f<0&&(u=-u,d=-d,g=-g,y=-y,f=-f);let m=1-o;if(f<.9995){let _=Math.acos(f),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,p=p*m+y*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,p=p*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,n,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=n[a],u=n[a+1],d=n[a+2],g=n[a+3];return e[t]=o*g+h*p+l*d-c*u,e[t+1]=l*g+h*u+c*p-o*d,e[t+2]=c*g+h*d+o*u-l*p,e[t+3]=h*g-o*p-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,n=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(n/2),u=l(i/2),d=l(s/2),g=l(n/2);switch(a){case"XYZ":this._x=u*h*p+c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p-u*d*g;break;case"YXZ":this._x=u*h*p+c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p+u*d*g;break;case"ZXY":this._x=u*h*p-c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p-u*d*g;break;case"ZYX":this._x=u*h*p-c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p+u*d*g;break;case"YZX":this._x=u*h*p+c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p-u*d*g;break;case"XZY":this._x=u*h*p-c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p+u*d*g;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],n=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(n-c)*d,this._z=(a-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(n+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(n-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(a-s)/d,this._x=(n+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,n=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-n*l,this._y=s*h+a*l+n*o-i*c,this._z=n*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-n*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,n=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,n=-n,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+n*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+n*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*s,this.y=n[1]*t+n[4]*i+n[7]*s,this.z=n[2]*t+n[5]*i+n[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*s+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*s+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*s+n[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,n=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-n*s),p=2*(n*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-n*p,this.z=s+l*p+n*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*s,this.y=n[1]*t+n[5]*i+n[9]*s,this.z=n[2]*t+n[6]*i+n[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,n=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-n*o,this.y=n*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new L,Hd=new di,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,n,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,o,l,c)}set(e,t,i,s,n,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=n,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],d=i[5],g=i[8],y=s[0],f=s[3],m=s[6],_=s[1],S=s[4],x=s[7],w=s[2],E=s[5],v=s[8];return n[0]=a*y+o*_+l*w,n[3]=a*f+o*S+l*E,n[6]=a*m+o*x+l*v,n[1]=c*y+h*_+p*w,n[4]=c*f+h*S+p*E,n[7]=c*m+h*x+p*v,n[2]=u*y+d*_+g*w,n[5]=u*f+d*S+g*E,n[8]=u*m+d*x+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*n*h+i*o*l+s*n*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*n,d=c*n-a*l,g=t*p+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=p*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*n-o*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*n)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,n,a,o){let l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new je,Vd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let r={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(s,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===ct&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dr?Tn:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[bn]:{primaries:e,whitePoint:i,transfer:Tn,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),r}var Ke=Mg();function tr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function bs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var cs,To=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cs===void 0&&(cs=wn("canvas")),cs.width=e.width,cs.height=e.height;let s=cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),n=s.data;for(let a=0;a<n.length;a++)n[a]=tr(n[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bg=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?n.push(Vc(s[a].image)):n.push(Vc(s[a]))}else n=Vc(s);i.url=n}return t||(e.images[this.uuid]=i),i}};function Vc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?To.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Tg=0,Wc=new L,Yt=class r extends Ui{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Di,s=Di,n=$t,a=hr,o=Ai,l=ei,c=r.DEFAULT_ANISOTROPY,h=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ws(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xo:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xo:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=Fh,Yt.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,n,a=e.elements,o=a[0],l=a[4],c=a[8],h=a[1],p=a[5],u=a[9],d=a[2],g=a[6],y=a[10];if(Math.abs(l-h)<.01&&Math.abs(c-d)<.01&&Math.abs(u-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(o+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(o+1)/2,_=(p+1)/2,S=(y+1)/2,x=(l+h)/4,w=(c+d)/4,E=(u+g)/4;return m>_&&m>S?m<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(m),s=x/i,n=w/i):_>S?_<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(_),i=x/s,n=E/s):S<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(S),i=w/n,s=E/n),this.set(i,s,n,t),this}let f=Math.sqrt((g-u)*(g-u)+(c-d)*(c-d)+(h-l)*(h-l));return Math.abs(f)<.001&&(f=1),this.x=(g-u)/f,this.y=(c-d)/f,this.z=(h-l)/f,this.w=Math.acos((o+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=i.count;for(let n=0;n<s;n++)this.textures[n]=new Yt({width:e,height:t,depth:i.depth}),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,n=this.textures.length;s<n;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends wo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},En=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,n,a,o,l,c,h,p,u,d,g,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,o,l,c,h,p,u,d,g,y,f)}set(e,t,i,s,n,a,o,l,c,h,p,u,d,g,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=n,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=u,m[3]=d,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),n=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,n=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(n),p=Math.sin(n);if(e.order==="XYZ"){let u=a*h,d=a*p,g=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=d+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*p,g=c*h,y=c*p;t[0]=u+y*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*p,g=c*h,y=c*p;t[0]=u-y*o,t[4]=-a*p,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*p,g=o*h,y=o*p;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+y,t[1]=l*p,t[5]=y*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*p,t[8]=g*p+d,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*p+g,t[10]=u-y*p}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+y,t[5]=a*h,t[9]=d*p-g,t[2]=g*p-d,t[6]=o*h,t[10]=y*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Eg)}lookAt(e,t,i){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),vr.crossVectors(i,ri),vr.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),vr.crossVectors(i,ri)),vr.normalize(),Ua.crossVectors(ri,vr),s[0]=vr.x,s[4]=Ua.x,s[8]=ri.x,s[1]=vr.y,s[5]=Ua.y,s[9]=ri.y,s[2]=vr.z,s[6]=Ua.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],d=i[13],g=i[2],y=i[6],f=i[10],m=i[14],_=i[3],S=i[7],x=i[11],w=i[15],E=s[0],v=s[4],b=s[8],D=s[12],R=s[1],A=s[5],I=s[9],F=s[13],P=s[2],G=s[6],W=s[10],V=s[14],J=s[3],j=s[7],Y=s[11],K=s[15];return n[0]=a*E+o*R+l*P+c*J,n[4]=a*v+o*A+l*G+c*j,n[8]=a*b+o*I+l*W+c*Y,n[12]=a*D+o*F+l*V+c*K,n[1]=h*E+p*R+u*P+d*J,n[5]=h*v+p*A+u*G+d*j,n[9]=h*b+p*I+u*W+d*Y,n[13]=h*D+p*F+u*V+d*K,n[2]=g*E+y*R+f*P+m*J,n[6]=g*v+y*A+f*G+m*j,n[10]=g*b+y*I+f*W+m*Y,n[14]=g*D+y*F+f*V+m*K,n[3]=_*E+S*R+x*P+w*J,n[7]=_*v+S*A+x*G+w*j,n[11]=_*b+S*I+x*W+w*Y,n[15]=_*D+S*F+x*V+w*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],d=e[14],g=e[3],y=e[7],f=e[11],m=e[15],_=l*d-c*u,S=o*d-c*p,x=o*u-l*p,w=a*d-c*h,E=a*u-l*h,v=a*p-o*h;return t*(y*_-f*S+m*x)-i*(g*_-f*w+m*E)+s*(g*S-y*w+m*v)-n*(g*x-y*E+f*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(n*h-o*l)+s*(n*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],d=e[11],g=e[12],y=e[13],f=e[14],m=e[15],_=t*o-i*a,S=t*l-s*a,x=t*c-n*a,w=i*l-s*o,E=i*c-n*o,v=s*c-n*l,b=h*y-p*g,D=h*f-u*g,R=h*m-d*g,A=p*f-u*y,I=p*m-d*y,F=u*m-d*f,P=_*F-S*I+x*A+w*R-E*D+v*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return e[0]=(o*F-l*I+c*A)*G,e[1]=(s*I-i*F-n*A)*G,e[2]=(y*v-f*E+m*w)*G,e[3]=(u*E-p*v-d*w)*G,e[4]=(l*R-a*F-c*D)*G,e[5]=(t*F-s*R+n*D)*G,e[6]=(f*x-g*v-m*S)*G,e[7]=(h*v-u*x+d*S)*G,e[8]=(a*I-o*R+c*b)*G,e[9]=(i*R-t*I-n*b)*G,e[10]=(g*E-y*x+m*_)*G,e[11]=(p*x-h*E-d*_)*G,e[12]=(o*D-a*A-l*b)*G,e[13]=(t*A-i*D+s*b)*G,e[14]=(y*S-g*w-f*_)*G,e[15]=(h*w-p*S+u*_)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,n=e.z;return t[0]*=i,t[4]*=s,t[8]*=n,t[1]*=i,t[5]*=s,t[9]*=n,t[2]*=i,t[6]*=s,t[10]*=n,t[3]*=i,t[7]*=s,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),n=1-i,a=e.x,o=e.y,l=e.z,c=n*a,h=n*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,n*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,n,a){return this.set(1,i,n,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,n=t._x,a=t._y,o=t._z,l=t._w,c=n+n,h=a+a,p=o+o,u=n*c,d=n*h,g=n*p,y=a*h,f=a*p,m=o*p,_=l*c,S=l*h,x=l*p,w=i.x,E=i.y,v=i.z;return s[0]=(1-(y+m))*w,s[1]=(d+x)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(u+m))*E,s[6]=(f+_)*E,s[7]=0,s[8]=(g+S)*v,s[9]=(f-_)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();n<0&&(a=-a),yi.copy(this);let c=1/a,h=1/o,p=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=p,yi.elements[9]*=p,yi.elements[10]*=p,t.setFromRotationMatrix(yi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,n,a,o=ui,l=!1){let c=this.elements,h=2*n/(t-e),p=2*n/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),g,y;if(l)g=n/(a-n),y=a*n/(a-n);else if(o===ui)g=-(a+n)/(a-n),y=-2*a*n/(a-n);else if(o===ws)g=-a/(a-n),y=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,n,a,o=ui,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),g,y;if(l)g=1/(a-n),y=a/(a-n);else if(o===ui)g=-2/(a-n),y=-(a+n)/(a-n);else if(o===ws)g=-1/(a-n),y=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hs=new L,yi=new Ye,wg=new L(0,0,0),Eg=new L(1,1,1),vr=new L,Ua=new L,ri=new L,Xd=new Ye,jd=new di,rr=class r{constructor(e=0,t=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,n=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jd.setFromEuler(this),this.setFromQuaternion(jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rr.DEFAULT_ORDER="XYZ";var An=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ag=0,qd=new L,us=new di,$i=new Ye,Oa=new L,un=new L,Cg=new L,Rg=new di,Yd=new L(1,0,0),$d=new L(0,1,0),Zd=new L(0,0,1),Jd={type:"added"},Lg={type:"removed"},ds={type:"childadded",child:null},Xc={type:"childremoved",child:null},It=class r extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new L,t=new rr,i=new di,s=new L(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new je}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new An,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis($d,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis($d,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(un,Oa,this.up):$i.lookAt(Oa,un,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),us.setFromRotationMatrix($i),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),ds.child=e,this.dispatchEvent(ds),ds.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let n=this.children[i].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let n=0,a=s.length;n<a;n++)s[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,e,Cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,n=this.matrix.elements;n[12]+=t-n[0]*t-n[4]*i-n[8]*s,n[13]+=i-n[1]*t-n[5]*i-n[9]*s,n[14]+=s-n[2]*t-n[6]*i-n[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];n(e.shapes,p)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(e.materials,this.material[l]));s.material=o}else s.material=n(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(n(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new L(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,n=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&n!==null&&(s=n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function jc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=yg(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=jc(a,n,e+1/3),this.g=jc(a,n,e),this.b=jc(a,n,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function i(n){n!==void 0&&parseFloat(n)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,t);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=s[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=om[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Ke.workingToColorSpace(kt.copy(this),e),Math.round(Je(kt.r*255,0,255))*65536+Math.round(Je(kt.g*255,0,255))*256+Math.round(Je(kt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(kt.copy(this),t);let i=kt.r,s=kt.g,n=kt.b,a=Math.max(i,s,n),o=Math.min(i,s,n),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-n)/p+(s<n?6:0);break;case s:l=(n-i)/p+2;break;case n:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=jt){Ke.workingToColorSpace(kt.copy(this),e);let t=kt.r,i=kt.g,s=kt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(Fa);let i=kc(_r.h,Fa.h,t),s=kc(_r.s,Fa.s,t),n=kc(_r.l,Fa.l,t);return this.setHSL(i,s,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*s,this.g=n[1]*t+n[4]*i+n[7]*s,this.b=n[2]*t+n[5]*i+n[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Ve;Ve.NAMES=om;var Cn=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rn=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new L,Zi=new L,qc=new L,Ji=new L,ps=new L,ms=new L,Kd=new L,Yc=new L,$c=new L,Zc=new L,Jc=new ut,Kc=new ut,Qc=new ut,er=class r{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(e,t,i,s,n){xi.subVectors(s,t),Zi.subVectors(i,t),qc.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Zi),l=xi.dot(qc),c=Zi.dot(Zi),h=Zi.dot(qc),p=a*c-o*o;if(p===0)return n.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return n.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,s,n,a,o,l){return this.getBarycoord(e,t,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,i,s,n,a){return Jc.setScalar(0),Kc.setScalar(0),Qc.setScalar(0),Jc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,i),Qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jc,n.x),a.addScaledVector(Kc,n.y),a.addScaledVector(Qc,n.z),a}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),Zi.subVectors(e,t),xi.cross(Zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,n){return r.getInterpolation(e,this.a,this.b,this.c,t,i,s,n)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,n=this.c,a,o;ps.subVectors(s,i),ms.subVectors(n,i),Yc.subVectors(e,i);let l=ps.dot(Yc),c=ms.dot(Yc);if(l<=0&&c<=0)return t.copy(i);$c.subVectors(e,s);let h=ps.dot($c),p=ms.dot($c);if(h>=0&&p<=h)return t.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ps,a);Zc.subVectors(e,n);let d=ps.dot(Zc),g=ms.dot(Zc);if(g>=0&&d<=g)return t.copy(n);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ms,o);let f=h*g-d*p;if(f<=0&&p-h>=0&&d-g>=0)return Kd.subVectors(n,s),o=(p-h)/(p-h+(d-g)),t.copy(s).addScaledVector(Kd,o);let m=1/(f+y+u);return a=y*m,o=u*m,t.copy(i).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=n.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(n,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let n=0,a=s.length;n<a;n++)this.expandByObject(s[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dn),za.subVectors(this.max,dn),fs.subVectors(e.a,dn),gs.subVectors(e.b,dn),vs.subVectors(e.c,dn),yr.subVectors(gs,fs),xr.subVectors(vs,gs),Br.subVectors(fs,vs);let t=[0,-yr.z,yr.y,0,-xr.z,xr.y,0,-Br.z,Br.y,yr.z,0,-yr.x,xr.z,0,-xr.x,Br.z,0,-Br.x,-yr.y,yr.x,0,-xr.y,xr.x,0,-Br.y,Br.x,0];return!eh(t,fs,gs,vs,za)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,fs,gs,vs,za))?!1:(ka.crossVectors(yr,xr),t=[ka.x,ka.y,ka.z],eh(t,fs,gs,vs,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new L,new L,new L,new L,new L,new L,new L,new L],Si=new L,Ba=new pi,fs=new L,gs=new L,vs=new L,yr=new L,xr=new L,Br=new L,dn=new L,za=new L,ka=new L,zr=new L;function eh(r,e,t,i,s){for(let n=0,a=r.length-3;n<=a;n+=3){zr.fromArray(r,n);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),l=e.dot(zr),c=t.dot(zr),h=i.dot(zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zM=Ig();function Ig(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let n=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:n,exponentTable:a,offsetTable:o}}var Pt=new L,Ga=new ee,Dg=0,Ti=class extends Ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tm,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?$h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sg(e,this.array)}};var Ln=class extends Ti{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Pn=class extends Ti{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ue=class extends Ti{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ng=new pi,pn=new L,th=new L,mi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ng.setFromPoints(e).getCenter(i);let s=0;for(let n=0,a=e.length;n<a;n++)s=Math.max(s,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pn.subVectors(e,this.center);let t=pn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pn,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pn.copy(e.center).add(th)),this.expandByPoint(pn.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ug=0,hi=new Ye,ih=new It,_s=new L,si=new pi,mn=new pi,Ut=new L,vt=class r extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vg(e)?Pn:Ln)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new je().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,n=e.length;s<n;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let n=e[s];t.setXYZ(s,n.x,n.y,n.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let n=t[i];si.setFromBufferAttribute(n),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let o=t[n];mn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(si.min,mn.min),si.expandByPoint(Ut),Ut.addVectors(si.max,mn.max),si.expandByPoint(Ut)):(si.expandByPoint(mn.min),si.expandByPoint(mn.max))}si.getCenter(i);let s=0;for(let n=0,a=e.count;n<a;n++)Ut.fromBufferAttribute(e,n),s=Math.max(s,i.distanceToSquared(Ut));if(t)for(let n=0,a=t.length;n<a;n++){let o=t[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(e,c),Ut.add(_s)),s=Math.max(s,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,n=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ti(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new L,l[D]=new L;let h=new L,p=new L,u=new L,d=new ee,g=new ee,y=new ee,f=new L,m=new L;function _(D,R,A){c[D]=c[R]=c[A]=1,h.fromBufferAttribute(i,D),p.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(n,D),g.fromBufferAttribute(n,R),y.fromBufferAttribute(n,A),p.sub(h),u.sub(h),g.sub(d),y.sub(d);let I=1/(g.x*y.y-y.x*g.y);isFinite(I)&&(f.copy(p).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(I),m.copy(u).multiplyScalar(g.x).addScaledVector(p,-y.x).multiplyScalar(I),o[D].add(f),o[R].add(f),o[A].add(f),l[D].add(m),l[R].add(m),l[A].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,R=S.length;D<R;++D){let A=S[D],I=A.start,F=A.count;for(let P=I,G=I+F;P<G;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new L,w=new L,E=new L,v=new L;function b(D){E.fromBufferAttribute(s,D),v.copy(E);let R=o[D];x.copy(R),x.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(v,R);let A=w.dot(l[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,A)}for(let D=0,R=i.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ti(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new L,n=new L,a=new L,o=new L,l=new L,c=new L,h=new L,p=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,g),n.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,n),p.subVectors(s,n),h.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),n.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,n),p.subVectors(s,n),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Ti(u,h,p)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,n=!0)}n&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let n=e.morphAttributes;for(let c in n){let h=[],p=n[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kM=new L;var rh=new L,Og=new L,Fg=new je,Mi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=rh.subVectors(i,t).cross(Og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(rh),n=this.normal.dot(s);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fg.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bg=0,sr=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Gs,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Ch,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){let a=[];for(let o in n){let l=n[o];delete l.metadata,a.push(l)}return a}if(t){let n=s(e.textures),a=s(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var GM=new L,HM=new L,VM=new L,WM=new ee,XM=new ee,jM=new Ye,qM=new L,YM=new L,$M=new L,ZM=new ee,JM=new ee,KM=new ee;var QM=new L,eb=new L;var Qi=new L,sh=new L,Ha=new L,Va=new L,Hr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){sh.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(sh);let n=e.distanceTo(t)*.5,a=-this.direction.dot(Ha),o=Va.dot(this.direction),l=-Va.dot(Ha),c=Va.lengthSq(),h=Math.abs(1-a*a),p,u,d,g;if(h>0)if(p=a*l-o,u=a*o-l,g=n*h,p>=0)if(u>=-g)if(u<=g){let y=1/h;p*=y,u*=y,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=n,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-n,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-a*n+o)),u=p>0?-n:Math.min(Math.max(-n,-l),n),d=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-n,-l),n),d=u*(u+2*l)+c):(p=Math.max(0,-(a*n+o)),u=p>0?n:Math.min(Math.max(-n,-l),n),d=-p*p+u*(u+2*l)+c);else u=a>0?-n:n,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(sh).addScaledVector(Ha,u),d}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,n=e.radius*e.radius;if(s>n)return null;let a=Math.sqrt(n-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,n,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(n=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(n=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||n>s||((n>i||isNaN(i))&&(i=n),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,s,n){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,y=t.y-a.y,f=t.z-a.z,m=i.x-a.x,_=i.y-a.y,S=i.z-a.z,x=Math.abs(l),w=Math.abs(c),E=Math.abs(h),v,b,D,R,A,I,F,P,G,W,V,J;if(x>=w&&x>=E?(D=l,I=p,G=g,J=m,l>=0?(v=c,b=h,R=u,A=d,F=y,P=f,W=_,V=S):(v=h,b=c,R=d,A=u,F=f,P=y,W=S,V=_)):w>=E?(D=c,I=u,G=y,J=_,c>=0?(v=h,b=l,R=d,A=p,F=f,P=g,W=S,V=m):(v=l,b=h,R=p,A=d,F=g,P=f,W=m,V=S)):(D=h,I=d,G=f,J=S,h>=0?(v=l,b=c,R=p,A=u,F=g,P=y,W=m,V=_):(v=c,b=l,R=u,A=p,F=y,P=g,W=_,V=m)),D===0)return null;let j=v/D,Y=b/D,K=1/D,we=R-j*I,Ie=A-Y*I,$=F-j*G,oe=P-Y*G,ye=W-j*J,Le=V-Y*J,le=ye*oe-Le*$,Ee=we*Le-Ie*ye,nt=$*Ie-oe*we;if(s){if(le<0||Ee<0||nt<0)return null}else if((le<0||Ee<0||nt<0)&&(le>0||Ee>0||nt>0))return null;let Oe=le+Ee+nt;if(Oe===0)return null;let ke=K*(le*I+Ee*G+nt*J);return(Oe>0?ke<0:ke>0)?null:this.at(ke/Oe,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vr=class extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qd=new Ye,kr=new Hr,Wa=new mi,ep=new L,Xa=new L,ja=new L,qa=new L,nh=new L,Ya=new L,tp=new L,$a=new L,At=class extends It{constructor(e=new vt,t=new Vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(n&&o){Ya.set(0,0,0);for(let l=0,c=n.length;l<c;l++){let h=o[l],p=n[l];h!==0&&(nh.fromBufferAttribute(p,e),a?Ya.addScaledVector(nh,h):Ya.addScaledVector(nh.sub(t),h))}t.add(Ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(n),kr.copy(e.ray).recast(e.near),!(Wa.containsPoint(kr.origin)===!1&&(kr.intersectSphere(Wa,ep)===null||kr.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qd.copy(n).invert(),kr.copy(e.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,kr)))}_computeIntersections(e,t,i){let s,n=this.geometry,a=this.material,o=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,p=n.attributes.normal,u=n.groups,d=n.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let f=u[g],m=a[f.materialIndex],_=Math.max(f.start,d.start),S=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));for(let x=_,w=S;x<w;x+=3){let E=o.getX(x),v=o.getX(x+1),b=o.getX(x+2);s=Za(this,m,e,i,c,h,p,E,v,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let f=g,m=y;f<m;f+=3){let _=o.getX(f),S=o.getX(f+1),x=o.getX(f+2);s=Za(this,a,e,i,c,h,p,_,S,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let f=u[g],m=a[f.materialIndex],_=Math.max(f.start,d.start),S=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let x=_,w=S;x<w;x+=3){let E=x,v=x+1,b=x+2;s=Za(this,m,e,i,c,h,p,E,v,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let f=g,m=y;f<m;f+=3){let _=f,S=f+1,x=f+2;s=Za(this,a,e,i,c,h,p,_,S,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function zg(r,e,t,i,s,n,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,n,s,!0,o):l=i.intersectTriangle(s,n,a,e.side===Er,o),l===null)return null;$a.copy(o),$a.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:r}}function Za(r,e,t,i,s,n,a,o,l,c){r.getVertexPosition(o,Xa),r.getVertexPosition(l,ja),r.getVertexPosition(c,qa);let h=zg(r,e,t,i,Xa,ja,qa,tp);if(h){let p=new L;er.getBarycoord(tp,Xa,ja,qa,p),s&&(h.uv=er.getInterpolatedAttribute(s,o,l,c,p,new ee)),n&&(h.uv1=er.getInterpolatedAttribute(n,o,l,c,p,new ee)),a&&(h.normal=er.getInterpolatedAttribute(a,o,l,c,p,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};er.getNormal(Xa,ja,qa,u.normal),h.face=u,h.barycoord=p}return h}var tb=new ut,ib=new ut,rb=new ut,sb=new ut,nb=new Ye,ab=new L,ob=new mi,lb=new Ye,cb=new Hr;var In=class extends Yt{constructor(e=null,t=1,i=1,s,n,a,o,l,c=Ot,h=Ot,p,u){super(null,a,o,l,c,h,s,n,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hb=new Ye,ub=new Ye;var Dn=class extends Ti{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new Ye,ip=new Ye,Ja=[],rp=new pi,kg=new Ye,fn=new At,gn=new mi,Rs=class extends At{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ys),rp.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ys),gn.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(gn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,a=e*n+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(fn.geometry=this.geometry,fn.material=this.material,fn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gn.copy(this.boundingSphere),gn.applyMatrix4(i),e.ray.intersectsSphere(gn)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,ys),ip.multiplyMatrices(i,ys),fn.matrixWorld=ip,fn.raycast(e,Ja);for(let a=0,o=Ja.length;a<o;a++){let l=Ja[a];l.instanceId=n,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(s*this.count),s,this.count,gl,fi));let n=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return n[l]=o,n.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gr=new mi,Gg=new ee(.5,.5),Ka=new L,nr=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,n=new Mi,a=new Mi){this.planes=[e,t,i,s,n,a]}set(e,t,i,s,n,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(n),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,n=e.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],p=n[5],u=n[6],d=n[7],g=n[8],y=n[9],f=n[10],m=n[11],_=n[12],S=n[13],x=n[14],w=n[15];if(s[0].setComponents(c-a,d-h,m-g,w-_).normalize(),s[1].setComponents(c+a,d+h,m+g,w+_).normalize(),s[2].setComponents(c+o,d+p,m+y,w+S).normalize(),s[3].setComponents(c-o,d-p,m-y,w-S).normalize(),i)s[4].setComponents(l,u,f,x).normalize(),s[5].setComponents(c-l,d-u,m-f,w-x).normalize();else if(s[4].setComponents(c-l,d-u,m-f,w-x).normalize(),t===ui)s[5].setComponents(c+l,d+u,m+f,w+x).normalize();else if(t===ws)s[5].setComponents(l,u,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=Gg.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new Ye,Nn=class r{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let n=t[s];sp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(sp,n.coordinateSystem,n.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new nr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new r().copy(this)}};var gh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let n=this.pool,a=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1,index:-1});let o=n[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},db=new Ye,pb=new Ve(1,1,1),mb=new nr,fb=new Nn,gb=new pi,vb=new mi,_b=new L,yb=new L,xb=new L,Sb=new L,Mb=new gh,bb=new At;var Ls=class extends sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ao=new L,Co=new L,np=new Ye,vn=new Hr,Qa=new mi,ah=new L,ap=new L,Ro=class extends It{constructor(e=new vt,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,n=t.count;s<n;s++)Ao.fromBufferAttribute(t,s-1),Co.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ao.distanceTo(Co);e.setAttribute("lineDistance",new Ue(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,n=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=n,e.ray.intersectsSphere(Qa)===!1)return;np.copy(s).invert(),vn.copy(e.ray).applyMatrix4(np);let o=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=u,y=d-1;g<y;g+=c){let f=h.getX(g),m=h.getX(g+1),_=eo(this,e,vn,l,f,m,g);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(d-1),y=h.getX(u),f=eo(this,e,vn,l,g,y,d-1);f&&t.push(f)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let g=u,y=d-1;g<y;g+=c){let f=eo(this,e,vn,l,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){let g=eo(this,e,vn,l,d-1,u,d-1);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function eo(r,e,t,i,s,n,a){let o=r.geometry.attributes.position;if(Ao.fromBufferAttribute(o,s),Co.fromBufferAttribute(o,n),t.distanceSqToSegment(Ao,Co,ah,ap)>i)return;ah.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(ah);if(!(l<e.near||l>e.far))return{distance:l,point:ap.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var op=new L,lp=new L,Un=class extends Ro{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,n=t.count;s<n;s+=2)op.fromBufferAttribute(t,s),lp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+op.distanceTo(lp);e.setAttribute("lineDistance",new Ue(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tb=new Ye,wb=new Hr,Eb=new mi,Ab=new L;var On=class extends Yt{constructor(e=[],t=Yr,i,s,n,a,o,l,c,h){super(e,t,i,s,n,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ps=class extends Yt{constructor(e,t,i,s,n,a,o,l,c){super(e,t,i,s,n,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ar=class extends Yt{constructor(e,t,i=wi,s,n,a,o=Ot,l=Ot,c,h=ir,p=1){if(h!==ir&&h!==ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,n,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fn=class extends ar{constructor(e,t=wi,i=Yr,s,n,a=Ot,o=Ot,l,c=ir){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,n,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bn=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},or=class r extends vt{constructor(e=1,t=1,i=1,s=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:n,depthSegments:a};let o=this;s=Math.floor(s),n=Math.floor(n),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,d=0;g("z","y","x",-1,-1,i,t,e,a,n,0),g("z","y","x",1,-1,i,t,-e,a,n,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,n,4),g("x","y","z",-1,-1,e,t,-i,s,n,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(p,2));function g(y,f,m,_,S,x,w,E,v,b,D){let R=x/v,A=w/b,I=x/2,F=w/2,P=E/2,G=v+1,W=b+1,V=0,J=0,j=new L;for(let Y=0;Y<W;Y++){let K=Y*A-F;for(let we=0;we<G;we++){let Ie=we*R-I;j[y]=Ie*_,j[f]=K*S,j[m]=P,c.push(j.x,j.y,j.z),j[y]=0,j[f]=0,j[m]=E>0?1:-1,h.push(j.x,j.y,j.z),p.push(we/v),p.push(1-Y/b),V+=1}}for(let Y=0;Y<b;Y++)for(let K=0;K<v;K++){let we=u+K+G*Y,Ie=u+K+G*(Y+1),$=u+(K+1)+G*(Y+1),oe=u+(K+1)+G*Y;l.push(we,Ie,oe),l.push(Ie,$,oe),J+=6}o.addGroup(d,J,D),d+=J,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lo=class r extends vt{constructor(e=1,t=1,i=4,s=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:n},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),n=Math.max(1,Math.floor(n));let a=[],o=[],l=[],c=[],h=t/2,p=Math.PI/2*e,u=t,d=2*p+u,g=i*2+n,y=s+1,f=new L,m=new L;for(let _=0;_<=g;_++){let S=0,x=0,w=0,E=0;if(_<=i){let D=_/i,R=D*Math.PI/2;x=-h-e*Math.cos(R),w=e*Math.sin(R),E=-e*Math.cos(R),S=D*p}else if(_<=i+n){let D=(_-i)/n;x=-h+D*t,w=e,E=0,S=p+D*u}else{let D=(_-i-n)/i,R=D*Math.PI/2;x=h+e*Math.sin(R),w=e*Math.cos(R),E=e*Math.sin(R),S=p+u+D*p}let v=Math.max(0,Math.min(1,S/d)),b=0;_===0?b=.5/s:_===g&&(b=-.5/s);for(let D=0;D<=s;D++){let R=D/s,A=R*Math.PI*2,I=Math.sin(A),F=Math.cos(A);m.x=-w*F,m.y=x,m.z=w*I,o.push(m.x,m.y,m.z),f.set(-w*F,E,w*I),f.normalize(),l.push(f.x,f.y,f.z),c.push(R+b,v)}if(_>0){let D=(_-1)*y;for(let R=0;R<s;R++){let A=D+R,I=D+R+1,F=_*y+R,P=_*y+R+1;a.push(A,I,F),a.push(I,P,F)}}}this.setIndex(a),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Po=class r extends vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let n=[],a=[],o=[],l=[],c=new L,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=i+p/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)n.push(p,p+1,0);this.setIndex(n),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lr=class r extends vt{constructor(e=1,t=1,i=1,s=32,n=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:n,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),n=Math.floor(n);let h=[],p=[],u=[],d=[],g=0,y=[],f=i/2,m=0;_(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(d,2));function _(){let x=new L,w=new L,E=0,v=(t-e)/i;for(let b=0;b<=n;b++){let D=[],R=b/n,A=R*(t-e)+e;for(let I=0;I<=s;I++){let F=I/s,P=F*l+o,G=Math.sin(P),W=Math.cos(P);w.x=A*G,w.y=-R*i+f,w.z=A*W,p.push(w.x,w.y,w.z),x.set(G,v,W).normalize(),u.push(x.x,x.y,x.z),d.push(F,1-R),D.push(g++)}y.push(D)}for(let b=0;b<s;b++)for(let D=0;D<n;D++){let R=y[D][b],A=y[D+1][b],I=y[D+1][b+1],F=y[D][b+1];(e>0||D!==0)&&(h.push(R,A,F),E+=3),(t>0||D!==n-1)&&(h.push(A,I,F),E+=3)}c.addGroup(m,E,0),m+=E}function S(x){let w=g,E=new ee,v=new L,b=0,D=x===!0?e:t,R=x===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,f*R,0),u.push(0,R,0),d.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let F=I/s*l+o,P=Math.cos(F),G=Math.sin(F);v.x=D*G,v.y=f*R,v.z=D*P,p.push(v.x,v.y,v.z),u.push(0,R,0),E.x=P*.5+.5,E.y=G*.5*R+.5,d.push(E.x,E.y),g++}for(let I=0;I<s;I++){let F=w+I,P=A+I;x===!0?h.push(P,P+1,F):h.push(P+1,P,F),b+=3}c.addGroup(m,b,x===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Io=class r extends lr{constructor(e=1,t=1,i=32,s=1,n=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,n,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tr=class r extends vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let n=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ue(n,3)),this.setAttribute("normal",new Ue(n.slice(),3)),this.setAttribute("uv",new Ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new L,x=new L,w=new L;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],x),d(t[E+2],w),l(S,x,w,_)}function l(_,S,x,w){let E=w+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let D=_.clone().lerp(x,b/E),R=S.clone().lerp(x,b/E),A=E-b;for(let I=0;I<=A;I++)I===0&&b===E?v[b][I]=D:v[b][I]=D.clone().lerp(R,I/A)}for(let b=0;b<E;b++)for(let D=0;D<2*(E-b)-1;D++){let R=Math.floor(D/2);D%2===0?(u(v[b][R+1]),u(v[b+1][R]),u(v[b][R])):(u(v[b][R+1]),u(v[b+1][R+1]),u(v[b+1][R]))}}function c(_){let S=new L;for(let x=0;x<n.length;x+=3)S.x=n[x+0],S.y=n[x+1],S.z=n[x+2],S.normalize().multiplyScalar(_),n[x+0]=S.x,n[x+1]=S.y,n[x+2]=S.z}function h(){let _=new L;for(let S=0;S<n.length;S+=3){_.x=n[S+0],_.y=n[S+1],_.z=n[S+2];let x=f(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(x,1-w)}g(),p()}function p(){for(let _=0;_<a.length;_+=6){let S=a[_+0],x=a[_+2],w=a[_+4],E=Math.max(S,x,w),v=Math.min(S,x,w);E>.9&&v<.1&&(S<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function u(_){n.push(_.x,_.y,_.z)}function d(_,S){let x=_*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){let _=new L,S=new L,x=new L,w=new L,E=new ee,v=new ee,b=new ee;for(let D=0,R=0;D<n.length;D+=9,R+=6){_.set(n[D+0],n[D+1],n[D+2]),S.set(n[D+3],n[D+4],n[D+5]),x.set(n[D+6],n[D+7],n[D+8]),E.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(_).add(S).add(x).divideScalar(3);let A=f(w);y(E,R+0,_,A),y(v,R+2,S,A),y(b,R+4,x,A)}}function y(_,S,x,w){w<0&&_.x===1&&(a[S]=_.x-1),x.x===0&&x.z===0&&(a[S]=w/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Do=class r extends Tr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},to=new L,io=new L,oh=new L,ro=new er,No=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(uo*t),n=e.getIndex(),a=e.getAttribute("position"),o=n?n.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),p=new Map,u=[];for(let d=0;d<o;d+=3){n?(l[0]=n.getX(d),l[1]=n.getX(d+1),l[2]=n.getX(d+2)):(l[0]=d,l[1]=d+1,l[2]=d+2);let{a:g,b:y,c:f}=ro;if(g.fromBufferAttribute(a,l[0]),y.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),ro.getNormal(oh),h[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[1]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){let _=(m+1)%3,S=h[m],x=h[_],w=ro[c[m]],E=ro[c[_]],v=`${S}_${x}`,b=`${x}_${S}`,D=p.get(b);D?(oh.dot(D.normal)<=s&&(u.push(w.x,w.y,w.z),u.push(E.x,E.y,E.z)),p.set(b,null)):p.has(v)||p.set(v,{index0:l[m],index1:l[_],normal:oh.clone()})}}for(let d of p.values())if(d){let{index0:g,index1:y}=d;to.fromBufferAttribute(a,g),io.fromBufferAttribute(a,y),u.push(to.x,to.y,to.z),u.push(io.x,io.y,io.z)}this.setAttribute("position",new Ue(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),n+=i.distanceTo(s),t.push(n),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,n=i.length,a;t?a=t:a=e*i[n-1];let o=0,l=n-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(n-1);let h=i[s],p=i[s+1]-h,u=(a-h)/p;return(s+u)/(n-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let n=this.getPoint(i),a=this.getPoint(s),o=t||(n.isVector2?new ee:new L);return o.copy(a).sub(n).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],n=[],a=[],o=new L,l=new Ye;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}n[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],o),a[0].crossVectors(s[0],n[0]);for(let d=1;d<=e;d++){if(n[d]=n[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Je(s[d-1].dot(s[d]),-1,1));n[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],n[d])}if(t===!0){let d=Math.acos(Je(n[0].dot(n[e]),-1,1));d/=e,s[0].dot(o.crossVectors(n[0],n[e]))>0&&(d=-d);for(let g=1;g<=e;g++)n[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],n[g])}return{tangents:s,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends oi{constructor(e=0,t=0,i=1,s=1,n=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let i=t,s=Math.PI*2,n=this.aEndAngle-this.aStartAngle,a=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=s;for(;n>s;)n-=s;n<Number.EPSILON&&(a?n=0:n=s),this.aClockwise===!0&&!a&&(n===s?n=-s:n=n-s);let o=this.aStartAngle+e*n,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*p+this.aX,c=u*p+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uo=class extends Is{constructor(e,t,i,s,n,a){super(e,t,i,i,s,n,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let r=0,e=0,t=0,i=0;function s(n,a,o,l){r=n,e=o,t=-3*n+3*a-2*o-l,i=2*n-2*a+o+l}return{initCatmullRom:function(n,a,o,l,c){s(a,o,c*(o-n),c*(l-a))},initNonuniformCatmullRom:function(n,a,o,l,c,h,p){let u=(a-n)/c-(o-n)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,d*=h,s(a,o,u,d)},calc:function(n){let a=n*n,o=a*n;return r+e*n+t*a+i*o}}}var cp=new L,hp=new L,lh=new Zh,ch=new Zh,hh=new Zh,Ds=class extends oi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,n=s.length,a=(n-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:l===0&&o===n-1&&(o=n-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%n]:(hp.subVectors(s[0],s[1]).add(s[0]),c=hp);let p=s[o%n],u=s[(o+1)%n];if(this.closed||o+2<n?h=s[(o+2)%n]:(cp.subVectors(s[n-1],s[n-2]).add(s[n-1]),h=cp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(u),d),f=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),lh.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,g,y,f),ch.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,g,y,f),hh.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,g,y,f)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),ch.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),hh.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return i.set(lh.calc(l),ch.calc(l),hh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function up(r,e,t,i,s){let n=(i-e)*.5,a=(s-t)*.5,o=r*r,l=r*o;return(2*t-2*i+n+a)*l+(-3*t+3*i-2*n-a)*o+n*r+t}function Hg(r,e){let t=1-r;return t*t*e}function Vg(r,e){return 2*(1-r)*r*e}function Wg(r,e){return r*r*e}function xn(r,e,t,i){return Hg(r,e)+Vg(r,t)+Wg(r,i)}function Xg(r,e){let t=1-r;return t*t*t*e}function jg(r,e){let t=1-r;return 3*t*t*r*e}function qg(r,e){return 3*(1-r)*r*r*e}function Yg(r,e){return r*r*r*e}function Sn(r,e,t,i,s){return Xg(r,e)+jg(r,t)+qg(r,i)+Yg(r,s)}var zn=class extends oi{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(Sn(e,s.x,n.x,a.x,o.x),Sn(e,s.y,n.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends oi{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(Sn(e,s.x,n.x,a.x,o.x),Sn(e,s.y,n.y,a.y,o.y),Sn(e,s.z,n.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kn=class extends oi{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends oi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gn=class extends oi{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(xn(e,s.x,n.x,a.x),xn(e,s.y,n.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hn=class extends oi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(xn(e,s.x,n.x,a.x),xn(e,s.y,n.y,a.y),xn(e,s.z,n.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vn=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,s=this.points,n=(s.length-1)*e,a=Math.floor(n),o=n-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(up(o,l.x,c.x,h.x,p.x),up(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:Ds,CubicBezierCurve:zn,CubicBezierCurve3:Oo,EllipseCurve:Is,LineCurve:kn,LineCurve3:Fo,QuadraticBezierCurve:Gn,QuadraticBezierCurve3:Hn,SplineCurve:Vn}),zo=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),n=0;for(;n<s.length;){if(s[n]>=i){let a=s[n]-i,o=this.curves[n],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,n=this.curves;s<n.length;s++){let a=n[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wn=class extends zo{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kn(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let n=new Gn(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,n,a){let o=new zn(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(n,a));return this.curves.push(o),this.currentPoint.set(n,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vn(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,n,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,n,a),this}absarc(e,t,i,s,n,a){return this.absellipse(e,t,i,i,s,n,a),this}ellipse(e,t,i,s,n,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,n,a,o,l),this}absellipse(e,t,i,s,n,a,o,l){let c=new Is(e,t,i,s,n,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xn=class extends Wn{constructor(e){super(e),this.uuid=Ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Wn().fromJSON(s))}return this}};function $g(r,e,t=2){let i=e&&e.length,s=i?e[0]*t:r.length,n=lm(r,0,s,t,!0),a=[];if(!n||n.next===n.prev)return a;let o,l,c;if(i&&(n=e0(r,e,n,t)),r.length>80*t){o=r[0],l=r[1];let h=o,p=l;for(let u=t;u<s;u+=t){let d=r[u],g=r[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>p&&(p=g)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return jn(n,a,t,o,l,c,0),a}function lm(r,e,t,i,s){let n;if(s===u0(r,e,t,i)>0)for(let a=e;a<t;a+=i)n=dp(a/i|0,r[a],r[a+1],n);else for(let a=t-i;a>=e;a-=i)n=dp(a/i|0,r[a],r[a+1],n);return n&&Ns(n,n.next)&&(Yn(n),n=n.next),n}function Wr(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(Ns(t,t.next)||Et(t.prev,t,t.next)===0)){if(Yn(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function jn(r,e,t,i,s,n,a){if(!r)return;!a&&n&&n0(r,i,s,n);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(n?Jg(r,i,s,n):Zg(r)){e.push(l.i,r.i,c.i),Yn(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Kg(Wr(r),e),jn(r,e,t,i,s,n,2)):a===2&&Qg(r,e,t,i,s,n):jn(Wr(r),e,t,i,s,n,1);break}}}function Zg(r){let e=r.prev,t=r,i=r.next;if(Et(e,t,i)>=0)return!1;let s=e.x,n=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,n,a),p=Math.min(o,l,c),u=Math.max(s,n,a),d=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=p&&g.y<=d&&_n(s,o,n,l,a,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jg(r,e,t,i){let s=r.prev,n=r,a=r.next;if(Et(s,n,a)>=0)return!1;let o=s.x,l=n.x,c=a.x,h=s.y,p=n.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,p,u),y=Math.max(o,l,c),f=Math.max(h,p,u),m=vh(d,g,e,t,i),_=vh(y,f,e,t,i),S=r.prevZ,x=r.nextZ;for(;S&&S.z>=m&&x&&x.z<=_;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&_n(o,h,l,p,c,u,S.x,S.y)&&Et(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=f&&x!==s&&x!==a&&_n(o,h,l,p,c,u,x.x,x.y)&&Et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&_n(o,h,l,p,c,u,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=f&&x!==s&&x!==a&&_n(o,h,l,p,c,u,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Kg(r,e){let t=r;do{let i=t.prev,s=t.next.next;!Ns(i,s)&&hm(i,t,t.next,s)&&qn(i,s)&&qn(s,i)&&(e.push(i.i,t.i,s.i),Yn(t),Yn(t.next),t=r=s),t=t.next}while(t!==r);return Wr(t)}function Qg(r,e,t,i,s,n){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l0(a,o)){let l=um(a,o);a=Wr(a,a.next),l=Wr(l,l.next),jn(a,e,t,i,s,n,0),jn(l,e,t,i,s,n,0);return}o=o.next}a=a.next}while(a!==r)}function e0(r,e,t,i){let s=[];for(let n=0,a=e.length;n<a;n++){let o=e[n]*i,l=n<a-1?e[n+1]*i:r.length,c=lm(r,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(o0(c))}s.sort(t0);for(let n=0;n<s.length;n++)t=i0(s[n],t);return t}function t0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function i0(r,e){let t=r0(r,e);if(!t)return e;let i=um(t,r);return Wr(i,i.next),Wr(t,t.next)}function r0(r,e){let t=e,i=r.x,s=r.y,n=-1/0,a;if(Ns(r,t))return t;do{if(Ns(r,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>n&&(n=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&cm(s<c?i:n,s,l,c,s<c?n:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);qn(t,r)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&s0(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function s0(r,e){return Et(r.prev,r,e.prev)<0&&Et(e.next,r,r.next)<0}function n0(r,e,t,i){let s=r;do s.z===0&&(s.z=vh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,a0(s)}function a0(r){let e,t=1;do{let i=r,s;r=null;let n=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),n?n.nextZ=s:r=s,s.prevZ=n,n=s;i=a}n.nextZ=null,t*=2}while(e>1);return r}function vh(r,e,t,i,s){return r=(r-t)*s|0,e=(e-i)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function o0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function cm(r,e,t,i,s,n,a,o){return(s-a)*(e-o)>=(r-a)*(n-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(n-o)>=(s-a)*(i-o)}function _n(r,e,t,i,s,n,a,o){return!(r===a&&e===o)&&cm(r,e,t,i,s,n,a,o)}function l0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!c0(r,e)&&(qn(r,e)&&qn(e,r)&&h0(r,e)&&(Et(r.prev,r,e.prev)||Et(r,e.prev,e))||Ns(r,e)&&Et(r.prev,r,r.next)>0&&Et(e.prev,e,e.next)>0)}function Et(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ns(r,e){return r.x===e.x&&r.y===e.y}function hm(r,e,t,i){let s=no(Et(r,e,t)),n=no(Et(r,e,i)),a=no(Et(t,i,r)),o=no(Et(t,i,e));return!!(s!==n&&a!==o||s===0&&so(r,t,e)||n===0&&so(r,i,e)||a===0&&so(t,r,i)||o===0&&so(t,e,i))}function so(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function no(r){return r>0?1:r<0?-1:0}function c0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&hm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function qn(r,e){return Et(r.prev,r,r.next)<0?Et(r,e,r.next)>=0&&Et(r,r.prev,e)>=0:Et(r,e,r.prev)<0||Et(r,r.next,e)<0}function h0(r,e){let t=r,i=!1,s=(r.x+e.x)/2,n=(r.y+e.y)/2;do t.y>n!=t.next.y>n&&t.next.y!==t.y&&s<(t.next.x-t.x)*(n-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function um(r,e){let t=_h(r.i,r.x,r.y),i=_h(e.i,e.x,e.y),s=r.next,n=e.prev;return r.next=e,e.prev=r,t.next=s,s.prev=t,i.next=t,t.prev=i,n.next=i,i.prev=n,i}function dp(r,e,t,i){let s=_h(r,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yn(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function _h(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u0(r,e,t,i){let s=0;for(let n=e,a=t-i;n<t;n+=i)s+=(r[a]-r[n])*(r[n+1]+r[a+1]),a=n;return s}var yh=class{static triangulate(e,t,i=2){return $g(e,t,i)}},Ni=class r{static area(e){let t=e.length,i=0;for(let s=t-1,n=0;n<t;s=n++)i+=e[s].x*e[n].y-e[n].x*e[s].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],s=[],n=[];pp(e),mp(i,e);let a=e.length;t.forEach(pp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,mp(i,t[l]);let o=yh.triangulate(i,s);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function pp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function mp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ko=class r extends vt{constructor(e=new Xn([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],n=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(n,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:d0,S,x=!1,w,E,v,b;if(m){S=m.getSpacedPoints(h),x=!0,u=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ie),E=new L,v=new L,b=new L}u||(f=0,d=0,g=0,y=0);let D=o.extractPoints(c),R=D.shape,A=D.holes;if(!Ni.isClockWise(R)){R=R.reverse();for(let ie=0,ae=A.length;ie<ae;ie++){let ce=A[ie];Ni.isClockWise(ce)&&(A[ie]=ce.reverse())}}function I(ie){let ae=10000000000000001e-36,ce=ie[0];for(let xe=1;xe<=ie.length;xe++){let Me=xe%ie.length,Re=ie[Me],Xe=Re.x-ce.x,qe=Re.y-ce.y,Qe=Xe*Xe+qe*qe,tt=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(ce.x),Math.abs(ce.y)),xt=ae*tt*tt;if(Qe<=xt){ie.splice(Me,1),xe--;continue}ce=Re}}I(R),A.forEach(I);let F=A.length,P=R;for(let ie=0;ie<F;ie++){let ae=A[ie];R=R.concat(ae)}function G(ie,ae,ce){return ae||He("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ae,ce)}let W=R.length;function V(ie,ae,ce){let xe,Me,Re,Xe=ie.x-ae.x,qe=ie.y-ae.y,Qe=ce.x-ie.x,tt=ce.y-ie.y,xt=Xe*Xe+qe*qe,O=Xe*tt-qe*Qe;if(Math.abs(O)>Number.EPSILON){let _t=Math.sqrt(xt),pt=Math.sqrt(Qe*Qe+tt*tt),mt=ae.x-qe/_t,ue=ae.y+Xe/_t,Rt=ce.x-tt/pt,Fe=ce.y+Qe/pt,Ge=((Rt-mt)*tt-(Fe-ue)*Qe)/(Xe*tt-qe*Qe);xe=mt+Xe*Ge-ie.x,Me=ue+qe*Ge-ie.y;let C=xe*xe+Me*Me;if(C<=2)return new ee(xe,Me);Re=Math.sqrt(C/2)}else{let _t=!1;Xe>Number.EPSILON?Qe>Number.EPSILON&&(_t=!0):Xe<-Number.EPSILON?Qe<-Number.EPSILON&&(_t=!0):Math.sign(qe)===Math.sign(tt)&&(_t=!0),_t?(xe=-qe,Me=Xe,Re=Math.sqrt(xt)):(xe=Xe,Me=qe,Re=Math.sqrt(xt/2))}return new ee(xe/Re,Me/Re)}let J=[];for(let ie=0,ae=P.length,ce=ae-1,xe=ie+1;ie<ae;ie++,ce++,xe++)ce===ae&&(ce=0),xe===ae&&(xe=0),J[ie]=V(P[ie],P[ce],P[xe]);let j=[],Y,K=J.concat();for(let ie=0,ae=F;ie<ae;ie++){let ce=A[ie];Y=[];for(let xe=0,Me=ce.length,Re=Me-1,Xe=xe+1;xe<Me;xe++,Re++,Xe++)Re===Me&&(Re=0),Xe===Me&&(Xe=0),Y[xe]=V(ce[xe],ce[Re],ce[Xe]);j.push(Y),K=K.concat(Y)}let we;if(f===0)we=Ni.triangulateShape(P,A);else{let ie=[],ae=[];for(let ce=0;ce<f;ce++){let xe=ce/f,Me=d*Math.cos(xe*Math.PI/2),Re=g*Math.sin(xe*Math.PI/2)+y;for(let Xe=0,qe=P.length;Xe<qe;Xe++){let Qe=G(P[Xe],J[Xe],Re);le(Qe.x,Qe.y,-Me),xe===0&&ie.push(Qe)}for(let Xe=0,qe=F;Xe<qe;Xe++){let Qe=A[Xe];Y=j[Xe];let tt=[];for(let xt=0,O=Qe.length;xt<O;xt++){let _t=G(Qe[xt],Y[xt],Re);le(_t.x,_t.y,-Me),xe===0&&tt.push(_t)}xe===0&&ae.push(tt)}}we=Ni.triangulateShape(ie,ae)}let Ie=we.length,$=g+y;for(let ie=0;ie<W;ie++){let ae=u?G(R[ie],K[ie],$):R[ie];x?(v.copy(w.normals[0]).multiplyScalar(ae.x),E.copy(w.binormals[0]).multiplyScalar(ae.y),b.copy(S[0]).add(v).add(E),le(b.x,b.y,b.z)):le(ae.x,ae.y,0)}for(let ie=1;ie<=h;ie++)for(let ae=0;ae<W;ae++){let ce=u?G(R[ae],K[ae],$):R[ae];x?(v.copy(w.normals[ie]).multiplyScalar(ce.x),E.copy(w.binormals[ie]).multiplyScalar(ce.y),b.copy(S[ie]).add(v).add(E),le(b.x,b.y,b.z)):le(ce.x,ce.y,p/h*ie)}for(let ie=f-1;ie>=0;ie--){let ae=ie/f,ce=d*Math.cos(ae*Math.PI/2),xe=g*Math.sin(ae*Math.PI/2)+y;for(let Me=0,Re=P.length;Me<Re;Me++){let Xe=G(P[Me],J[Me],xe);le(Xe.x,Xe.y,p+ce)}for(let Me=0,Re=A.length;Me<Re;Me++){let Xe=A[Me];Y=j[Me];for(let qe=0,Qe=Xe.length;qe<Qe;qe++){let tt=G(Xe[qe],Y[qe],xe);x?le(tt.x,tt.y+S[h-1].y,S[h-1].x+ce):le(tt.x,tt.y,p+ce)}}}oe(),ye();function oe(){let ie=s.length/3;if(u){let ae=0,ce=W*ae;for(let xe=0;xe<Ie;xe++){let Me=we[xe];Ee(Me[2]+ce,Me[1]+ce,Me[0]+ce)}ae=h+f*2,ce=W*ae;for(let xe=0;xe<Ie;xe++){let Me=we[xe];Ee(Me[0]+ce,Me[1]+ce,Me[2]+ce)}}else{for(let ae=0;ae<Ie;ae++){let ce=we[ae];Ee(ce[2],ce[1],ce[0])}for(let ae=0;ae<Ie;ae++){let ce=we[ae];Ee(ce[0]+W*h,ce[1]+W*h,ce[2]+W*h)}}i.addGroup(ie,s.length/3-ie,0)}function ye(){let ie=s.length/3,ae=0;Le(P,ae),ae+=P.length;for(let ce=0,xe=A.length;ce<xe;ce++){let Me=A[ce];Le(Me,ae),ae+=Me.length}i.addGroup(ie,s.length/3-ie,1)}function Le(ie,ae){let ce=ie.length;for(;--ce>=0;){let xe=ce,Me=ce-1;Me<0&&(Me=ie.length-1);for(let Re=0,Xe=h+f*2;Re<Xe;Re++){let qe=W*Re,Qe=W*(Re+1),tt=ae+xe+qe,xt=ae+Me+qe,O=ae+Me+Qe,_t=ae+xe+Qe;nt(tt,xt,O,_t)}}}function le(ie,ae,ce){l.push(ie),l.push(ae),l.push(ce)}function Ee(ie,ae,ce){Oe(ie),Oe(ae),Oe(ce);let xe=s.length/3,Me=_.generateTopUV(i,s,xe-3,xe-2,xe-1);ke(Me[0]),ke(Me[1]),ke(Me[2])}function nt(ie,ae,ce,xe){Oe(ie),Oe(ae),Oe(xe),Oe(ae),Oe(ce),Oe(xe);let Me=s.length/3,Re=_.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);ke(Re[0]),ke(Re[1]),ke(Re[3]),ke(Re[1]),ke(Re[2]),ke(Re[3])}function Oe(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function ke(ie){n.push(ie.x),n.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return p0(t,i,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let o=t[e.shapes[n]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bo[s.type]().fromJSON(s)),new r(i,e.options)}},d0={generateTopUV:function(r,e,t,i,s){let n=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ee(n,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(r,e,t,i,s,n){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[n*3],f=e[n*3+1],m=e[n*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-p),new ee(u,1-g),new ee(y,1-m)]:[new ee(o,1-l),new ee(h,1-p),new ee(d,1-g),new ee(f,1-m)]}};function p0(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,s=r.length;i<s;i++){let n=r[i];t.shapes.push(n.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Us=class r extends Tr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Os=class r extends vt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let n=[],a=[],o=[],l=[],c=[],h=1/t,p=new L,u=new ee,d=new L,g=new L,y=new L,f=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-f,d.z=m*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-f,d.z=m*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let _=0;_<=t;_++){let S=i+_*h*s,x=Math.sin(S),w=Math.cos(S);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*x,p.y=e[E].y,p.z=e[E].x*w,a.push(p.x,p.y,p.z),u.x=_/t,u.y=E/(e.length-1),o.push(u.x,u.y);let v=l[3*E+0]*x,b=l[3*E+1],D=l[3*E+0]*w;c.push(v,b,D)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let x=S+_*e.length,w=x,E=x+e.length,v=x+e.length+1,b=x+1;n.push(w,E,b),n.push(v,b,E)}this.setIndex(n),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Go=class r extends Tr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cr=class r extends vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let n=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,u=t/l,d=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let _=m*u-a;for(let S=0;S<c;S++){let x=S*p-n;g.push(x,-_,0),y.push(0,0,1),f.push(S/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,x=_+c*(m+1),w=_+1+c*(m+1),E=_+1+c*m;d.push(S,x,E),d.push(x,w,E)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ho=class r extends vt{constructor(e=.5,t=1,i=32,s=1,n=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:n,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/s,d=new L,g=new ee;for(let y=0;y<=s;y++){for(let f=0;f<=i;f++){let m=n+f/i*a;d.x=p*Math.cos(m),d.y=p*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}p+=u}for(let y=0;y<s;y++){let f=y*(i+1);for(let m=0;m<i;m++){let _=m+f,S=_,x=_+i+1,w=_+i+2,E=_+1;o.push(S,x,E),o.push(x,w,E)}}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vo=class r extends vt{constructor(e=new Xn([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],n=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(n,3)),this.setAttribute("uv",new Ue(a,2));function c(h){let p=s.length/3,u=h.extractPoints(t),d=u.shape,g=u.holes;Ni.isClockWise(d)===!1&&(d=d.reverse());for(let f=0,m=g.length;f<m;f++){let _=g[f];Ni.isClockWise(_)===!0&&(g[f]=_.reverse())}let y=Ni.triangulateShape(d,g);for(let f=0,m=g.length;f<m;f++){let _=g[f];d=d.concat(_)}for(let f=0,m=d.length;f<m;f++){let _=d[f];s.push(_.x,_.y,0),n.push(0,0,1),a.push(_.x,_.y)}for(let f=0,m=y.length;f<m;f++){let _=y[f],S=_[0]+p,x=_[1]+p,w=_[2]+p;i.push(S,x,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return m0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,n=e.shapes.length;s<n;s++){let a=t[e.shapes[s]];i.push(a)}return new r(i,e.curveSegments)}};function m0(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let s=r[t];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e}var Wo=class r extends vt{constructor(e=1,t=32,i=16,s=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:n,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new L,u=new L,d=[],g=[],y=[],f=[];for(let m=0;m<=i;m++){let _=[],S=m/i,x=a+S*o,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w),v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let D=b/t,R=s+D*n;p.x=-E*Math.cos(R),p.y=w,p.z=E*Math.sin(R),g.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),f.push(D+v,1-S),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let S=h[m][_+1],x=h[m][_],w=h[m+1][_],E=h[m+1][_+1];(m!==0||a>0)&&d.push(S,x,E),(m!==i-1||l<Math.PI)&&d.push(x,w,E)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Xo=class r extends Tr{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},jo=class r extends vt{constructor(e=1,t=.4,i=12,s=48,n=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:n,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new L,d=new L,g=new L;for(let y=0;y<=i;y++){let f=a+y/i*o;for(let m=0;m<=s;m++){let _=m/s*n;d.x=(e+t*Math.cos(f))*Math.cos(_),d.y=(e+t*Math.cos(f))*Math.sin(_),d.z=t*Math.sin(f),c.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),p.push(m/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let f=1;f<=s;f++){let m=(s+1)*y+f-1,_=(s+1)*(y-1)+f-1,S=(s+1)*(y-1)+f,x=(s+1)*y+f;l.push(m,_,x),l.push(_,S,x)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},qo=class r extends vt{constructor(e=1,t=.4,i=64,s=8,n=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:n,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],p=new L,u=new L,d=new L,g=new L,y=new L,f=new L,m=new L;for(let S=0;S<=i;++S){let x=S/i*n*Math.PI*2;_(x,n,a,e,d),_(x+.01,n,a,e,g),f.subVectors(g,d),m.addVectors(g,d),y.crossVectors(f,m),m.crossVectors(y,f),y.normalize(),m.normalize();for(let w=0;w<=s;++w){let E=w/s*Math.PI*2,v=-t*Math.cos(E),b=t*Math.sin(E);p.x=d.x+(v*m.x+b*y.x),p.y=d.y+(v*m.y+b*y.y),p.z=d.z+(v*m.z+b*y.z),l.push(p.x,p.y,p.z),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(S/i),h.push(w/s)}}for(let S=1;S<=i;S++)for(let x=1;x<=s;x++){let w=(s+1)*(S-1)+(x-1),E=(s+1)*S+(x-1),v=(s+1)*S+x,b=(s+1)*(S-1)+x;o.push(w,E,b),o.push(E,v,b)}this.setIndex(o),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2));function _(S,x,w,E,v){let b=Math.cos(S),D=Math.sin(S),R=w/x*S,A=Math.cos(R);v.x=E*(2+A)*.5*b,v.y=E*(2+A)*D*.5,v.z=E*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Fs=class r extends vt{constructor(e=new Hn(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:n};let a=e.computeFrenetFrames(t,n);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ee,h=new L,p=[],u=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(d,2));function y(){for(let S=0;S<t;S++)f(S);f(n===!1?t:0),_(),m()}function f(S){h=e.getPointAt(S/t,h);let x=a.normals[S],w=a.binormals[S];for(let E=0;E<=s;E++){let v=E/s*Math.PI*2,b=Math.sin(v),D=-Math.cos(v);l.x=D*x.x+b*w.x,l.y=D*x.y+b*w.y,l.z=D*x.z+b*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let x=1;x<=s;x++){let w=(s+1)*(S-1)+(x-1),E=(s+1)*S+(x-1),v=(s+1)*S+x,b=(s+1)*(S-1)+x;g.push(w,E,b),g.push(E,v,b)}}function _(){for(let S=0;S<=t;S++)for(let x=0;x<=s;x++)c.x=S/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Bo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Yo=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new L,n=new L;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],u=p.start,d=p.count;for(let g=u,y=u+d;g<y;g+=3)for(let f=0;f<3;f++){let m=o.getX(g+f),_=o.getX(g+(f+1)%3);s.fromBufferAttribute(a,m),n.fromBufferAttribute(a,_),fp(s,n,i)===!0&&(t.push(s.x,s.y,s.z),t.push(n.x,n.y,n.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;s.fromBufferAttribute(a,h),n.fromBufferAttribute(a,p),fp(s,n,i)===!0&&(t.push(s.x,s.y,s.z),t.push(n.x,n.y,n.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function fp(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Cb=Object.freeze({__proto__:null,BoxGeometry:or,CapsuleGeometry:Lo,CircleGeometry:Po,ConeGeometry:Io,CylinderGeometry:lr,DodecahedronGeometry:Do,EdgesGeometry:No,ExtrudeGeometry:ko,IcosahedronGeometry:Us,LatheGeometry:Os,OctahedronGeometry:Go,PlaneGeometry:cr,PolyhedronGeometry:Tr,RingGeometry:Ho,ShapeGeometry:Vo,SphereGeometry:Wo,TetrahedronGeometry:Xo,TorusGeometry:jo,TorusKnotGeometry:qo,TubeGeometry:Fs,WireframeGeometry:Yo});function Zr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let s=r[t][i];if(gp(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(gp(s[0])){let n=[];for(let a=0,o=s.length;a<o;a++)n[a]=s[a].clone();e[t][i]=n}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gt(r){let e={};for(let t=0;t<r.length;t++){let i=Zr(r[t]);for(let s in i)e[s]=i[s]}return e}function gp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function f0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Jh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var dm={clone:Zr,merge:Gt},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=f0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let n=this.uniforms[s].value;n&&n.isTexture?t.uniforms[s]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[s]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[s]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[s]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[s]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[s]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[s]={type:"m4",value:n.toArray()}:t.uniforms[s]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$o=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},li=class extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Zo=class extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ao(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var wr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=n)){let o=t[1];e<o&&(i=2,n=o);for(let l=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=e*s;for(let a=0;a!==s;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends wr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,i){let s=this.parameterPositions,n=e-2,a=e+1,o=s[n],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:n=e,o=2*t-i;break;case fh:n=s.length-2,o=t+s[n]-s[n+1];break;default:n=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=e,l=2*i-t;break;case fh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=n*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,f=y*g,m=-u*f+2*u*y-u*g,_=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*g+1,S=(-1-d)*f+(1.5+d)*y+.5*g,x=d*f-d*y;for(let w=0;w!==o;++w)n[w]=m*a[h+w]+_*a[c+w]+S*a[l+w]+x*a[p+w];return n}},Qo=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)n[u]=a[c+u]*p+a[l+u]*h;return n}},el=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends wr{interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(i-t)/(s-t),y=1-g;for(let f=0;f!==o;++f)n[f]=a[c+f]*y+a[l+f]*g;return n}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let y=a[c+g],f=a[l+g],m=d*u+g*2,_=p[m],S=p[m+1],x=e*u+g*2,w=h[x],E=h[x+1],v=y0(i,t,_,w,s);n[g]=pm(v,y,S,E,f)}return n}};function pm(r,e,t,i,s){let n=1-r;return n*n*n*e+3*n*n*r*t+3*n*r*r*i+r*r*r*s}function _0(r,e,t,i,s){let n=1-r;return 3*n*n*(t-e)+6*n*r*(i-t)+3*r*r*(s-i)}function y0(r,e,t,i,s){let n=(r-e)/(s-e);for(let a=0;a<8;a++){let o=pm(n,e,t,i,s)-r;if(Math.abs(o)<1e-10)break;let l=_0(n,e,t,i,s);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ao(e.settings)&&(i.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mn:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break;case dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mn;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ao(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ao(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,n=0,a=s-1;for(;n!==s&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==s){n>=a&&(a=Math.max(a,1),n=a-1);let o=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,n=i.length;n===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==n;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_g(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===co,n=e.length-1,a=1;for(let o=1;o<n;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let g=0;g!==i;++g){let y=t[p+g];if(y!==t[u+g]||y!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[p+d]}++a}}if(n>0){e[a]=e[n];for(let o=n*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vp(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function _p(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}ni.prototype.ValueTypeName="",ni.prototype.TimeBufferType=Float32Array,ni.prototype.ValueBufferType=Float32Array,ni.prototype.DefaultInterpolation=Mo;var Mr=class extends ni{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="bool",Mr.prototype.ValueBufferType=Array,Mr.prototype.DefaultInterpolation=Mn,Mr.prototype.InterpolantFactoryMethodLinear=void 0,Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="color";var rl=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};rl.prototype.ValueTypeName="number";var sl=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)di.slerpFlat(n,0,a,c-o,a,c,l);return n}},$n=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion",$n.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends ni{constructor(e,t,i){super(e,t,i)}};br.prototype.ValueTypeName="string",br.prototype.ValueBufferType=Array,br.prototype.DefaultInterpolation=Mn,br.prototype.InterpolantFactoryMethodLinear=void 0,br.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="vector";var al=class{constructor(e,t,i){let s=this,n=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,n===!1&&s.onStart!==void 0&&s.onStart(h,a,o),n=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],g=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new al,ol=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,n){i.load(e,s,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Jn=class extends Zn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uh=new Ye,yp=new L,xp=new L,ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth);let n=this._frameExtents,a=s?s.z/n.x:1,o=s?s.w/n.y:1,l=s?s.x/n.x:0,c=s?s.y/n.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oo=new L,lo=new di,Ii=new L,Bs=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oo,lo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(oo,lo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sr=new L,Sp=new ee,Mp=new ee,qt=class extends Bs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,Mp),t.subVectors(Mp,Sp)}setViewOffset(e,t,i,s,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,n=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;n+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xr=class extends Bs{constructor(e=-1,t=1,i=1,s=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,n=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,a=n+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xh=class extends ll{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kn=class extends Zn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rb=new Ye,Lb=new Ye,Pb=new Ye;var Ss=-90,Ms=1,zs=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Ss,Ms,e,t);s.layers=this.layers,this.add(s);let n=new qt(Ss,Ms,e,t);n.layers=this.layers,this.add(n);let a=new qt(Ss,Ms,e,t);a.layers=this.layers,this.add(a);let o=new qt(Ss,Ms,e,t);o.layers=this.layers,this.add(o);let l=new qt(Ss,Ms,e,t);l.layers=this.layers,this.add(l);let c=new qt(Ss,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,n,a,o,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},cl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ib=new L,Db=new di,Nb=new L,Ub=new L,Ob=new L;var Fb=new L,Bb=new di,zb=new L,kb=new L;var Kh="\\[\\]\\.:\\/",x0=new RegExp("["+Kh+"]","g"),Qh="[^"+Kh+"]",S0="[^"+Kh.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",Qh),b0=/(WCOD+)?/.source.replace("WCOD",S0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),w0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),E0=new RegExp("^"+M0+b0+T0+w0+"$"),A0=["material","materials","bones","map"],Sh=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(e){let t=E0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let n=i.nodeName.substring(s+1);A0.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(n){for(let a=0;a<n.length;a++){let o=n[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,n=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=n}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Sh,bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray],bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gb=new Float32Array(1);var Hb=new Ye;var Mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let n=this.elements;return n[0]=e,n[2]=t,n[1]=i,n[3]=s,this}},Vb=new ee;var Wb=new L,Xb=new L,jb=new L,qb=new L,Yb=new L,$b=new L,Zb=new L;var Jb=new L;var Kb=new L,Qb=new Ye,eT=new Ye;var tT=new L,iT=new Ve,rT=new Ve;var sT=new L,nT=new L,aT=new L;var oT=new L,lT=new Bs;var cT=new pi;var hT=new L;function eu(r,e,t,i){let s=C0(i);switch(t){case Hh:return r*e;case gl:return r*e/s.components*s.byteLength;case vl:return r*e/s.components*s.byteLength;case Ar:return r*e*2/s.components*s.byteLength;case _l:return r*e*2/s.components*s.byteLength;case Vh:return r*e*3/s.components*s.byteLength;case Ai:return r*e*4/s.components*s.byteLength;case yl:return r*e*4/s.components*s.byteLength;case ta:case ia:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ra:case sa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Sl:case bl:return Math.max(r,16)*Math.max(e,8)/4;case xl:case Ml:return Math.max(r,8)*Math.max(e,8)/2;case Tl:case wl:case Al:case Cl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case El:case na:case Rl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case jl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case aa:case $l:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C0(r){switch(r){case ei:case Bh:return{byteLength:1,components:1};case Vs:case zh:case Ei:return{byteLength:2,components:1};case ml:case fl:return{byteLength:2,components:4};case wi:case pl:case fi:return{byteLength:4,components:1};case kh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Om(){let r=null,e=!1,t=null,i=null;function s(n,a){i=r.requestAnimationFrame(s),t(n,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(s),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){r=n}}}function L0(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(r.bindBuffer(c,o),p.length===0)r.bufferSubData(c,0,h);else{p.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<p.length;d++){let g=p[u],y=p[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,p[u]=y)}p.length=u+1;for(let d=0,g=p.length;d<g;d++){let y=p[d];r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:n,update:a}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,W0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,X0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ev=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,tv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,av="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Mv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Cv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$v=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,f_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,__=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,w_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,z_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,X_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,J_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ty=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ry=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ny=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ly=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:P0,alphahash_pars_fragment:I0,alphamap_fragment:D0,alphamap_pars_fragment:N0,alphatest_fragment:U0,alphatest_pars_fragment:O0,aomap_fragment:F0,aomap_pars_fragment:B0,batching_pars_vertex:z0,batching_vertex:k0,begin_vertex:G0,beginnormal_vertex:H0,bsdfs:V0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:$0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:K0,color_vertex:Q0,common:ev,defaultnormal_vertex:tv,displacementmap_pars_vertex:iv,displacementmap_vertex:rv,emissivemap_fragment:sv,emissivemap_pars_fragment:nv,colorspace_fragment:av,colorspace_pars_fragment:ov,envmap_fragment:lv,envmap_common_pars_fragment:cv,envmap_pars_fragment:hv,envmap_pars_vertex:uv,envmap_physical_pars_fragment:Mv,envmap_vertex:dv,fog_vertex:pv,fog_pars_vertex:mv,fog_fragment:fv,fog_pars_fragment:gv,gradientmap_pars_fragment:vv,lightmap_pars_fragment:_v,lights_lambert_fragment:yv,lights_lambert_pars_fragment:xv,lights_pars_begin:Sv,lights_toon_fragment:bv,lights_toon_pars_fragment:Tv,lights_phong_fragment:wv,lights_phong_pars_fragment:Ev,lights_physical_fragment:Av,lights_physical_pars_fragment:Cv,lights_fragment_begin:Rv,lights_fragment_maps:Lv,lights_fragment_end:Pv,lightprobes_pars_fragment:Iv,logdepthbuf_fragment:Dv,logdepthbuf_pars_fragment:Nv,logdepthbuf_pars_vertex:Uv,logdepthbuf_vertex:Ov,map_fragment:Fv,map_pars_fragment:Bv,map_particle_fragment:zv,map_particle_pars_fragment:kv,metalnessmap_fragment:Gv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Vv,morphcolor_vertex:Wv,morphnormal_vertex:Xv,morphtarget_pars_vertex:jv,morphtarget_vertex:qv,normal_fragment_begin:Yv,normal_fragment_maps:$v,normal_pars_fragment:Zv,normal_pars_vertex:Jv,normal_vertex:Kv,normalmap_pars_fragment:Qv,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:r_,opaque_fragment:s_,packing:n_,premultiplied_alpha_fragment:a_,project_vertex:o_,dithering_fragment:l_,dithering_pars_fragment:c_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:f_,skinbase_vertex:g_,skinning_pars_vertex:v_,skinning_vertex:__,skinnormal_vertex:y_,specularmap_fragment:x_,specularmap_pars_fragment:S_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:T_,transmission_pars_fragment:w_,uv_pars_fragment:E_,uv_pars_vertex:A_,uv_vertex:C_,worldpos_vertex:R_,background_vert:L_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:D_,cube_vert:N_,cube_frag:U_,depth_vert:O_,depth_frag:F_,distance_vert:B_,distance_frag:z_,equirect_vert:k_,equirect_frag:G_,linedashed_vert:H_,linedashed_frag:V_,meshbasic_vert:W_,meshbasic_frag:X_,meshlambert_vert:j_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:$_,meshnormal_vert:Z_,meshnormal_frag:J_,meshphong_vert:K_,meshphong_frag:Q_,meshphysical_vert:ey,meshphysical_frag:ty,meshtoon_vert:iy,meshtoon_frag:ry,points_vert:sy,points_frag:ny,shadow_vert:ay,shadow_frag:oy,sprite_vert:ly,sprite_frag:cy},_e={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ki={basic:{uniforms:Gt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Gt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Gt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Gt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Gt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ve(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Gt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Gt([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Gt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Gt([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Gt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Gt([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Gt([_e.common,_e.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Gt([_e.lights,_e.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ki.physical={uniforms:Gt([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Jl={r:0,b:0,g:0},hy=new Ye,Fm=new je;Fm.set(-1,0,0,0,1,0,0,0,1);function uy(r,e,t,i,s,n){let a=new Ve(0),o=s===!0?0:1,l,c,h=null,p=0,u=null;function d(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let x=_.backgroundBlurriness>0;S=e.get(S,x)}return S}function g(_){let S=!1,x=d(_);x===null?f(a,o):x&&x.isColor&&(f(x,1),S=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(_,S){let x=d(S);x&&x.isCubeTexture?(c===void 0&&(c=new At(new or(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Zr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fm),c.material.toneMapped=Ke.getTransfer(x.colorSpace)!==ct,(h!==x||p!==x.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,u=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new At(new cr(2,2),new Oi({name:"BackgroundMaterial",uniforms:Zr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,u=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,S){_.getRGB(Jl,Jh(r)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,S,n)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,f(a,o)},render:g,addToRenderList:y,dispose:m}}function dy(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=u(null),n=s,a=!1;function o(A,I,F,P,G){let W=!1,V=p(A,P,F,I);n!==V&&(n=V,c(n.object)),W=d(A,P,F,G),W&&g(A,P,F,G),G!==null&&e.update(G,r.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(A,I,F,P),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return r.createVertexArray()}function c(A){return r.bindVertexArray(A)}function h(A){return r.deleteVertexArray(A)}function p(A,I,F,P){let G=P.wireframe===!0,W=i[I.id];W===void 0&&(W={},i[I.id]=W);let V=A.isInstancedMesh===!0?A.id:0,J=W[V];J===void 0&&(J={},W[V]=J);let j=J[F.id];j===void 0&&(j={},J[F.id]=j);let Y=j[G];return Y===void 0&&(Y=u(l()),j[G]=Y),Y}function u(A){let I=[],F=[],P=[];for(let G=0;G<t;G++)I[G]=0,F[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:P,object:A,attributes:{},index:null}}function d(A,I,F,P){let G=n.attributes,W=I.attributes,V=0,J=F.getAttributes();for(let j in J)if(J[j].location>=0){let Y=G[j],K=W[j];if(K===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),Y===void 0||Y.attribute!==K||K&&Y.data!==K.data)return!0;V++}return n.attributesNum!==V||n.index!==P}function g(A,I,F,P){let G={},W=I.attributes,V=0,J=F.getAttributes();for(let j in J)if(J[j].location>=0){let Y=W[j];Y===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor));let K={};K.attribute=Y,Y&&Y.data&&(K.data=Y.data),G[j]=K,V++}n.attributes=G,n.attributesNum=V,n.index=P}function y(){let A=n.newAttributes;for(let I=0,F=A.length;I<F;I++)A[I]=0}function f(A){m(A,0)}function m(A,I){let F=n.newAttributes,P=n.enabledAttributes,G=n.attributeDivisors;F[A]=1,P[A]===0&&(r.enableVertexAttribArray(A),P[A]=1),G[A]!==I&&(r.vertexAttribDivisor(A,I),G[A]=I)}function _(){let A=n.newAttributes,I=n.enabledAttributes;for(let F=0,P=I.length;F<P;F++)I[F]!==A[F]&&(r.disableVertexAttribArray(F),I[F]=0)}function S(A,I,F,P,G,W,V){V===!0?r.vertexAttribIPointer(A,I,F,G,W):r.vertexAttribPointer(A,I,F,P,G,W)}function x(A,I,F,P){y();let G=P.attributes,W=F.getAttributes(),V=I.defaultAttributeValues;for(let J in W){let j=W[J];if(j.location>=0){let Y=G[J];if(Y===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){let K=Y.normalized,we=Y.itemSize,Ie=e.get(Y);if(Ie===void 0)continue;let $=Ie.buffer,oe=Ie.type,ye=Ie.bytesPerElement,Le=oe===r.INT||oe===r.UNSIGNED_INT||Y.gpuType===pl;if(Y.isInterleavedBufferAttribute){let le=Y.data,Ee=le.isInterleavedBuffer===!0?le.stride:le.itemSize,nt=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Oe=0;Oe<j.locationSize;Oe++)m(j.location+Oe,le.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Oe=0;Oe<j.locationSize;Oe++)f(j.location+Oe);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Oe=0;Oe<j.locationSize;Oe++)S(j.location+Oe,we/j.locationSize,oe,K,Ee*ye,(nt+we/j.locationSize*Oe)*ye,Le)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<j.locationSize;le++)m(j.location+le,Y.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<j.locationSize;le++)f(j.location+le);r.bindBuffer(r.ARRAY_BUFFER,$);for(let le=0;le<j.locationSize;le++)S(j.location+le,we/j.locationSize,oe,K,we*ye,we/j.locationSize*le*ye,Le)}}else if(V!==void 0){let K=V[J];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(j.location,K);break;case 3:r.vertexAttrib3fv(j.location,K);break;case 4:r.vertexAttrib4fv(j.location,K);break;default:r.vertexAttrib1fv(j.location,K)}}}}_()}function w(){D();for(let A in i){let I=i[A];for(let F in I){let P=I[F];for(let G in P){let W=P[G];for(let V in W)h(W[V].object),delete W[V];delete P[G]}}delete i[A]}}function E(A){if(i[A.id]===void 0)return;let I=i[A.id];for(let F in I){let P=I[F];for(let G in P){let W=P[G];for(let V in W)h(W[V].object),delete W[V];delete P[G]}}delete i[A.id]}function v(A){for(let I in i){let F=i[I];for(let P in F){let G=F[P];if(G[A.id]===void 0)continue;let W=G[A.id];for(let V in W)h(W[V].object),delete W[V];delete G[A.id]}}}function b(A){for(let I in i){let F=i[I],P=A.isInstancedMesh===!0?A.id:0,G=F[P];if(G!==void 0){for(let W in G){let V=G[W];for(let J in V)h(V[J].object),delete V[J];delete G[W]}delete F[P],Object.keys(F).length===0&&delete i[I]}}}function D(){R(),a=!0,n!==s&&(n=s,c(n.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:f,disableUnusedAttributes:_}}function py(r,e,t){let i;function s(l){i=l}function n(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];t.update(p,i,1)}this.setMode=s,this.render=n,this.renderInstances=a,this.renderMultiDraw=o}function my(r,e,t,i){let s;function n(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ai&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ei&&v!==fi&&!b&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,maxSamples:w,samples:E}}function fy(r){let e=this,t=null,i=0,s=!1,n=!1,a=new Mi,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,y=p.clipIntersection,f=p.clipShadows,m=r.get(p);if(!s||g===null||g.length===0||n&&!f)n?h(null):c();else{let _=n?0:i,S=_*4,x=m.clippingState||null;l.value=x,x=h(g,u,S,d);for(let w=0;w!==S;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,u,d,g){let y=p!==null?p.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=d+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let S=0,x=d;S!==y;++S,x+=4)a.copy(p[S]).applyMatrix4(_,o),a.normal.toArray(f,x),f[x+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var ca=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new On(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new or(5,5,5),n=new Oi({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:jr});n.uniforms.tEquirect.value=t;let a=new At(s,n),o=t.minFilter;return t.minFilter===hr&&(t.minFilter=$t),new zs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(n)}},fm=256,gy=3,vy=20,Bm=256,zm=16,_y=3,yy=new L,xy=new Ve,Ql=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new At(new or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,n={}){let{size:a=256,position:o=yy}=n,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(xy));let f=new zs(i,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fm,am(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===Hs?this._setSize(e.image.length===0?fm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=gm(e,!1,!1),i=Math.log2(e)-gy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,n=this._cubeCamera;s.material=i,n.renderTarget=e,n.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),n.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yr||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sy(),this._integrationMaterial=My());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(t/zm);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-_y)n.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=by());let i=this._blurMaterial,s=i.uniforms,n=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=n.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(n,0,i)}};function gm(r,e,t){return new ca(r,{minFilter:hr,generateMipmaps:e,type:Ei,colorSpace:bn,depthBuffer:t})}function ha(r,e,t){return new Oi({name:r,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Zt,blending:jr,depthTest:!1,depthWrite:!1})}function Sy(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function My(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function by(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vm(){return ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _m(){return ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ty(r){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):n(u)}function n(u){if(u&&u.isTexture){let d=u.mapping;if(d===hl||d===ul)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new ca(g.height);return y.fromEquirectangularTexture(r,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===hl||d===ul,y=d===Yr||d===Hs;if(g||y){let f=t.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ql(r)),f=g?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let _=u.image;return g&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Ql(r)),f=g?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,d){return d===hl?u.mapping=Yr:d===ul&&(u.mapping=Hs),u}function l(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function wy(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=r.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yn("WebGLRenderer: "+i+" extension not supported."),s}}}function Ey(r,e,t,i){let s={},n=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=n.get(g);y&&(e.remove(y),n.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let f in y)e.update(y[f],r.ARRAY_BUFFER)}function p(g){let y=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let _=y!==null?y.array.length:f.array.length/3-1,S=f.count>=65535?Pn:Ln,x=new S(Math.ceil(_/3)*6,1),w=x.array;if(y!==null){let v=y.array;m=y.version;for(let b=0,D=0;b<_;b+=3){let R=v[b+0],A=v[b+1],I=v[b+2];w[D++]=R,w[D++]=A,w[D++]=A,w[D++]=I,w[D++]=I,w[D++]=R}}else{m=f.version;for(let v=0,b=0;v<_;v+=3){let D=v+0,R=v+1,A=v+2;w[b++]=D,w[b++]=R,w[b++]=R,w[b++]=A,w[b++]=A,w[b++]=D}}x.version=m;let E=n.get(g);E&&e.remove(E),n.set(g,x)}function u(g){let y=n.get(g);if(y){let f=g.index;f!==null&&y.version<f.version&&p(g)}else p(g);return n.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Ay(r,e,t){let i;function s(p){i=p}let n,a;function o(p){n=p.type,a=p.bytesPerElement}function l(p,u){r.drawElements(i,u,n,p*a),t.update(u,i,1)}function c(p,u,d){d!==0&&(r.drawElementsInstanced(i,u,n,p*a,d),t.update(u,i,d))}function h(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,n,p,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y];t.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cy(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(n/3);break;case r.LINES:t.lines+=o*(n/2);break;case r.LINE_STRIP:t.lines+=o*(n-1);break;case r.LINE_LOOP:t.lines+=o*n;break;case r.POINTS:t.points+=o*n;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ry(r,e,t){let i=new WeakMap,s=new ut;function n(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==p){let d=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",d)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],x=0;g===!0&&(x=1),y===!0&&(x=2),f===!0&&(x=3);let w=o.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*E*4*p),b=new En(v,w,E,p);b.type=fi,b.needsUpdate=!0;let D=x*4;for(let R=0;R<p;R++){let A=m[R],I=_[R],F=S[R],P=w*E*4*R;for(let G=0;G<A.count;G++){let W=G*D;g===!0&&(s.fromBufferAttribute(A,G),v[P+W+0]=s.x,v[P+W+1]=s.y,v[P+W+2]=s.z,v[P+W+3]=0),y===!0&&(s.fromBufferAttribute(I,G),v[P+W+4]=s.x,v[P+W+5]=s.y,v[P+W+6]=s.z,v[P+W+7]=0),f===!0&&(s.fromBufferAttribute(F,G),v[P+W+8]=s.x,v[P+W+9]=s.y,v[P+W+10]=s.z,v[P+W+11]=F.itemSize===4?s.w:1)}}u={count:p,texture:b,size:new ee(w,E)},i.set(o,u),o.addEventListener("dispose",d)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:n}}function Ly(r,e,t,i,s){let n=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=e.get(c,p);if(n.get(u)!==h&&(e.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;n.get(d)!==h&&(d.update(),n.set(d,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Py={[Lh]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Dh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function Iy(r,e,t,i,s,n){let a=new ai(e,t,{type:r,depthBuffer:s,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let p=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new At(h,p),d=new Xr(-1,1,1,-1,0,1),g=null,y=null,f=!1,m,_=null,S=[],x=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let v=0;v<S.length;v++){let b=S[v];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){S=w,x=S.length>0&&S[0].isRenderPass===!0;let E=a.width,v=a.height;S.length>0&&o===null&&(o=new ai(E,v,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new ai(E,v,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(D=>D.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new ar(E,v),n===!0&&(c.format=ur,c.type=$r)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let D=0;D<S.length;D++){let R=S[D];R.setSize&&R.setSize(E,v),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,E){if(f||w.toneMapping===Bi&&S.length===0)return!1;if(_=E,E!==null){let v=E.width,b=E.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return x===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Bi,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=m,f=!0;let v=a,b=o;for(let D=0;D<S.length;D++){let R=S[D];R.enabled!==!1&&(R.render(w,b,v,E),R.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,p.defines={},Ke.getTransfer(g)===ct&&(p.defines.SRGB_TRANSFER="");let D=Py[y];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(_),w.render(u,d),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var km=new Yt,Gm=new ar(1,1),Hm=new Fn(1),Vm=new En,Wm=new Eo,Xm=new On,ym=[],xm=[],Sm=new Float32Array(16),Mm=new Float32Array(9),bm=new Float32Array(4);function js(r,e,t){let i=r[0];if(i<=0||i>0)return r;let s=e*t,n=ym[s];if(n===void 0&&(n=new Float32Array(s),ym[s]=n),e!==0){i.toArray(n,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(n,o)}return n}function Dt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Nt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function tc(r,e){let t=xm[e];t===void 0&&(t=new Int32Array(e),xm[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Dy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2fv(this.addr,e),Nt(t,e)}}function Uy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;r.uniform3fv(this.addr,e),Nt(t,e)}}function Oy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4fv(this.addr,e),Nt(t,e)}}function Fy(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;bm.set(i),r.uniformMatrix2fv(this.addr,!1,bm),Nt(t,i)}}function By(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Mm.set(i),r.uniformMatrix3fv(this.addr,!1,Mm),Nt(t,i)}}function zy(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Sm.set(i),r.uniformMatrix4fv(this.addr,!1,Sm),Nt(t,i)}}function ky(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Gy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2iv(this.addr,e),Nt(t,e)}}function Hy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3iv(this.addr,e),Nt(t,e)}}function Vy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4iv(this.addr,e),Nt(t,e)}}function Wy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Xy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2uiv(this.addr,e),Nt(t,e)}}function jy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3uiv(this.addr,e),Nt(t,e)}}function qy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4uiv(this.addr,e),Nt(t,e)}}function ic(r){return r.version===0&&(r.compareFunction=jh,r.needsUpdate=!0),r}function Yy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_2D_SHADOW?n=ic(Gm):n=km,t.setTexture2D(e||n,s)}function $y(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wm,s)}function Zy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_CUBE_SHADOW?n=ic(Hm):n=Xm,t.setTextureCube(e||n,s)}function Jy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vm,s)}function Ky(r){switch(r){case 5126:return Dy;case 35664:return Ny;case 35665:return Uy;case 35666:return Oy;case 35674:return Fy;case 35675:return By;case 35676:return zy;case 5124:case 35670:return ky;case 35667:case 35671:return Gy;case 35668:case 35672:return Hy;case 35669:case 35673:return Vy;case 5125:return Wy;case 36294:return Xy;case 36295:return jy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Jy}}function Qy(r,e){r.uniform1fv(this.addr,e)}function ex(r,e){let t=js(e,this.size,2);r.uniform2fv(this.addr,t)}function tx(r,e){let t=js(e,this.size,3);r.uniform3fv(this.addr,t)}function ix(r,e){let t=js(e,this.size,4);r.uniform4fv(this.addr,t)}function rx(r,e){let t=js(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function sx(r,e){let t=js(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function nx(r,e){let t=js(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ax(r,e){r.uniform1iv(this.addr,e)}function ox(r,e){r.uniform2iv(this.addr,e)}function lx(r,e){r.uniform3iv(this.addr,e)}function cx(r,e){r.uniform4iv(this.addr,e)}function hx(r,e){r.uniform1uiv(this.addr,e)}function ux(r,e){r.uniform2uiv(this.addr,e)}function dx(r,e){r.uniform3uiv(this.addr,e)}function px(r,e){r.uniform4uiv(this.addr,e)}function mx(r,e,t){let i=this.cache,s=e.length,n=tc(t,s);Dt(i,n)||(r.uniform1iv(this.addr,n),Nt(i,n));let a;this.type===r.SAMPLER_2D_SHADOW?a=ic(Gm):a=km;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,n[o])}function fx(r,e,t){let i=this.cache,s=e.length,n=tc(t,s);Dt(i,n)||(r.uniform1iv(this.addr,n),Nt(i,n));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wm,n[a])}function gx(r,e,t){let i=this.cache,s=e.length,n=tc(t,s);Dt(i,n)||(r.uniform1iv(this.addr,n),Nt(i,n));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=ic(Hm):a=Xm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,n[o])}function vx(r,e,t){let i=this.cache,s=e.length,n=tc(t,s);Dt(i,n)||(r.uniform1iv(this.addr,n),Nt(i,n));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vm,n[a])}function _x(r){switch(r){case 5126:return Qy;case 35664:return ex;case 35665:return tx;case 35666:return ix;case 35674:return rx;case 35675:return sx;case 35676:return nx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return vx}}var ru=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let n=0,a=s.length;n!==a;++n){let o=s[n];o.setValue(e,t[o.id],i)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Tm(r,e){r.seq.push(e),r.map[e.id]=e}function yx(r,e,t){let i=r.name,s=i.length;for(tu.lastIndex=0;;){let n=tu.exec(i),a=tu.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tm(t,c===void 0?new ru(o,r,e):new su(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new nu(o),Tm(t,h)),t=h}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yx(o,l,this)}let s=[],n=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):n.push(a);s.length>0&&(this.seq=s.concat(n))}setValue(e,t,i,s){let n=this.map[t];n!==void 0&&n.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let n=0,a=t.length;n!==a;++n){let o=t[n],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,n=e.length;s!==n;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function wm(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var xx=37297,Sx=0;function Mx(r,e){let t=r.split(`
`),i=[],s=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=s;a<n;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Em=new je;function bx(r){Ke._getMatrix(Em,Ke.workingColorSpace,r);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(r)){case Tn:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Am(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let n=/ERROR: 0:(\d+)/.exec(s);if(n){let a=parseInt(n[1]);return t.toUpperCase()+`

`+s+`

`+Mx(r.getShaderSource(e),a)}else return s}function Tx(r,e){let t=bx(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wx={[Lh]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Dh]:"ACESFilmic",[Uh]:"AgX",[Oh]:"Neutral",[Nh]:"Custom"};function Ex(r,e){let t=wx[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new L;function Ax(){Ke.getLuminanceCoefficients(Kl);let r=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function Rx(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lx(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let n=r.getActiveAttrib(e,s),a=n.name,o=1;n.type===r.FLOAT_MAT2&&(o=2),n.type===r.FLOAT_MAT3&&(o=3),n.type===r.FLOAT_MAT4&&(o=4),t[a]={type:n.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function la(r){return r!==""}function Cm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(r){return r.replace(Px,Ix)}function Ix(r,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return au(t)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(r){return r.replace(Dx,Nx)}function Nx(r,e,t,i){let s="";for(let n=parseInt(e);n<parseInt(t);n++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return s}function Pm(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ux={[Qn]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Ox(r){return Ux[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[Hs]:"ENVMAP_MODE_REFRACTION"};function Bx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zx={[Rh]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[Xp]:"ENVMAP_BLENDING_ADD"};function kx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":zx[r.combine]||"ENVMAP_BLENDING_NONE"}function Gx(r,e,t,i){let s=r.getContext(),n=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ox(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bx(t),p=kx(t),u=Cx(t),d=Rx(n),g=s.createProgram(),y,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(la).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(la).join(`
`),f.length>0&&(f+=`
`)):(y=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),f=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Bi?Ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Tx("linearToOutputTexel",t.outputColorSpace),Ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),a=au(a),a=Cm(a,t),a=Rm(a,t),o=au(o),o=Cm(o,t),o=Rm(o,t),a=Lm(a),o=Lm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+y+a,S=m+f+o,x=wm(s,s.VERTEX_SHADER,_),w=wm(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(r.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(w)||"",P=A.trim(),G=I.trim(),W=F.trim(),V=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,g,x,w);else{let j=Am(s,x,"vertex"),Y=Am(s,w,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+j+`
`+Y)}else P!==""?Be("WebGLProgram: Program Info Log:",P):(G===""||W==="")&&(J=!1);J&&(R.diagnostics={runnable:V,programLog:P,vertexShader:{log:G,prefix:y},fragmentShader:{log:W,prefix:f}})}s.deleteShader(x),s.deleteShader(w),v=new Xs(s,g),b=Lx(s,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,xx)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=w,this}var Hx=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lu(e),t.set(e,i)),i}},lu=class{constructor(e){this.id=Hx++,this.code=e,this.usedTimes=0}};function Vx(r){return r===Ar||r===na||r===aa}function Wx(r,e,t,i,s,n){let a=new An,o=new ou,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,D,R,A,I){let F=R.fog,P=A.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||G,W),J=u[v.type],j=i.precision;v.precision!==null&&(j=i.getMaxPrecision(v.precision),j!==v.precision&&Be("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=Y!==void 0?Y.length:0,we=0;P.morphAttributes.position!==void 0&&(we=1),P.morphAttributes.normal!==void 0&&(we=2),P.morphAttributes.color!==void 0&&(we=3);let Ie,$,oe,ye;if(J){let be=ki[J];Ie=be.vertexShader,$=be.fragmentShader}else{Ie=v.vertexShader,$=v.fragmentShader;let be=o.getVertexShaderStage(v),St=o.getFragmentShaderStage(v);o.update(v,be,St),oe=be.id,ye=St.id}let Le=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),Ee=A.isInstancedMesh===!0,nt=A.isBatchedMesh===!0,Oe=!!v.map,ke=!!v.matcap,ie=!!V,ae=ie&&V.isPMREMTexture===!0,ce=!!v.aoMap,xe=!!v.lightMap,Me=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,Xe=!!v.displacementMap,qe=!!v.emissiveMap,Qe=!!v.metalnessMap,tt=!!v.roughnessMap,xt=v.anisotropy>0,O=v.clearcoat>0,_t=v.diffuseRoughness>0,pt=v.dispersion>0,mt=v.retroreflectivity>0,ue=v.iridescence>0,Rt=v.sheen>0,Fe=v.transmission>0,Ge=xt&&!!v.anisotropyMap,C=O&&!!v.clearcoatMap,M=O&&!!v.clearcoatNormalMap,H=O&&!!v.clearcoatRoughnessMap,re=_t&&!!v.diffuseRoughnessMap,Z=ue&&!!v.iridescenceMap,ge=ue&&!!v.iridescenceThicknessMap,de=Rt&&!!v.sheenColorMap,B=Rt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,Se=!!v.specularColorMap,N=!!v.specularIntensityMap,q=Fe&&!!v.transmissionMap,te=Fe&&!!v.thicknessMap,ne=!!v.gradientMap,pe=!!v.alphaMap,he=v.alphaTest>0,De=!!v.alphaHash,me=!!v.extensions,Ce=Bi;v.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Ce=r.toneMapping);let ze=ae?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,et={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:$,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:nt,batchingColor:nt&&A._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&A.instanceColor!==null,instancingMorph:Ee&&A.morphTexture!==null,outputColorSpace:Le===null?r.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Oe,matcap:ke,envMap:ie,envMapMode:ie&&V.mapping,envMapPMREM:ae,envMapMaxLod:ae?ze.length-1:null,envMapSize:ae?ze[0].width:null,aoMap:ce,lightMap:xe,bumpMap:Me,normalMap:Re,displacementMap:Xe,emissiveMap:qe,normalMapObjectSpace:Re&&v.normalMapType===Yp,normalMapTangentSpace:Re&&v.normalMapType===Zl,packedNormalMap:Re&&v.normalMapType===Zl&&Vx(v.normalMap.format),metalnessMap:Qe,roughnessMap:tt,anisotropy:xt,anisotropyMap:Ge,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:_t,diffuseRoughnessMap:re,dispersion:pt,retroreflection:mt,iridescence:ue,iridescenceMap:Z,iridescenceThicknessMap:ge,sheen:Rt,sheenColorMap:de,sheenRoughnessMap:B,specularMap:Q,specularColorMap:Se,specularIntensityMap:N,transmission:Fe,transmissionMap:q,thicknessMap:te,gradientMap:ne,opaque:v.transparent===!1&&v.blending===Gs&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:he,alphaHash:De,combine:v.combine,mapUv:Oe&&d(v.map.channel),aoMapUv:ce&&d(v.aoMap.channel),lightMapUv:xe&&d(v.lightMap.channel),bumpMapUv:Me&&d(v.bumpMap.channel),normalMapUv:Re&&d(v.normalMap.channel),displacementMapUv:Xe&&d(v.displacementMap.channel),emissiveMapUv:qe&&d(v.emissiveMap.channel),metalnessMapUv:Qe&&d(v.metalnessMap.channel),roughnessMapUv:tt&&d(v.roughnessMap.channel),anisotropyMapUv:Ge&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:de&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:B&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:Se&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:q&&d(v.transmissionMap.channel),thicknessMapUv:te&&d(v.thicknessMap.channel),alphaMapUv:pe&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Re||xt),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(Oe||pe),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:le,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:we,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(be=>be.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Oe&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:qe&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Fi,flipSided:v.side===Zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:me&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&v.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function y(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)b.push(D),b.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(f(b,v),m(b,v),b.push(r.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function f(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=u[v.type],D;if(b){let R=ki[b];D=dm.clone(R.uniforms)}else D=v.uniforms;return D}function S(v,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new Gx(r,b,v,s),c.push(D),h.set(b,D)),D}function x(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:E}}function Xx(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function s(a,o,l){r.get(a)[o]=l}function n(){r=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:n}}function jx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Im(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Dm(){let r=[],e=0,t=[],i=[],s=[];function n(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,y,f,m){let _=r[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:m},r[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=f,_.group=m),e++,_}function l(u,d,g,y,f,m,_){_.reversedDepth===!0&&(f=-f);let S=o(u,d,g,y,f,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(u,d,g,y,f,m){let _=o(u,d,g,y,f,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||jx),i.length>1&&i.sort(d||Im),s.length>1&&s.sort(d||Im)}function p(){for(let u=e,d=r.length;u<d;u++){let g=r[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:n,push:l,unshift:c,finish:p,sort:h}}function qx(){let r=new WeakMap;function e(i,s){let n=r.get(i),a;return n===void 0?(a=new Dm,r.set(i,[a])):s>=n.length?(a=new Dm,n.push(a)):a=n[s],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Yx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return r[e.id]=t,t}}}function $x(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Zx=0;function Jx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Kx(r){let e=new Yx,t=$x(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,n=new Ye,a=new Ye;function o(c){let h=0,p=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,g=0,y=0,f=0,m=0,_=0,S=0,x=0,w=0,E=0,v=0,b=0,D=0,R=0;c.sort(Jx);for(let I=0,F=c.length;I<F;I++){let P=c[I],G=P.color,W=P.intensity,V=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ar?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=G.r*W,p+=G.g*W,u+=G.b*W;else if(P.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(P.sh.coefficients[j],W);R++}else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,K=t.get(P);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=J;let we=Y.getViewportCount();for(let Ie=0;Ie<we;Ie++)i.sunShadowMatrix[y+Ie]=Y.getMatrix(Ie),i.sunShadowCascade[y+Ie]=Y._cascadeData[Ie];y+=we,g++}i.sun[d]=j,d++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,K=t.get(P);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.directionalShadow[f]=K,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=P.shadow.matrix,w++}i.directional[f]=j,f++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(G).multiplyScalar(W),j.distance=V,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[_]=j;let Y=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,Y.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[_]=Y.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=J,v++}_++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(G).multiplyScalar(W),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=j,S++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let Y=P.shadow,K=t.get(P);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=j,m++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(W),j.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[x]=j,x++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;let A=i.hash;(A.sunLength!==d||A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==S||A.hemiLength!==x||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==v||A.numSpotMaps!==b||A.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=f,i.spot.length=_,i.rectArea.length=S,i.point.length=m,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,A.sunLength=d,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=S,A.hemiLength=x,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=v,A.numSpotMaps=b,A.numLightProbes=R,i.version=Zx++)}function l(c,h){let p=0,u=0,d=0,g=0,y=0,f=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let x=c[_];if(x.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),p++}else if(x.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(x.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),a.identity(),n.copy(x.matrixWorld),n.premultiply(m),a.extractRotation(n),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let w=i.hemi[f];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Nm(r){let e=new Kx(r),t=[],i=[],s=[];function n(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qx(r){let e=new WeakMap;function t(s,n=0){let a=e.get(s),o;return a===void 0?(o=new Nm(r),e.set(s,[o])):n>=a.length?(o=new Nm(r),a.push(o)):o=a[n],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,i1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],r1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Um=new Ye,oa=new L,iu=new L;function s1(r,e,t){let i=new nr,s=new ee,n=new ee,a=new ut,o=new Zo,l=new Jo,c={},h=t.maxTextureSize,p={[Er]:Zt,[Zt]:Er,[Fi]:Fi},u=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:e1,fragmentShader:t1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qn;let m=this.type;this.render=function(E,v,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===wp&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qn);let D=r.getRenderTarget(),R=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),I=r.state;I.setBlending(jr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=m!==this.type;F&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=E.length;P<G;P++){let W=E[P],V=W.shadow;if(V===void 0){Be("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),n.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(n.x=Math.floor(h/J.x),s.x=n.x*J.x,V.mapSize.x=n.x),s.y>h&&(n.y=Math.floor(h/J.y),s.y=n.y*J.y,V.mapSize.y=n.y));let j=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ks){if(W.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ai(s.x,s.y,{format:Ar,type:Ei,minFilter:$t,magFilter:$t,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new ar(s.x,s.y,fi),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=ir,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot}else W.isPointLight?(V.map=new ca(s.x),V.map.depthTexture=new Fn(s.x,wi)):(V.map=new ai(s.x,s.y),V.map.depthTexture=new ar(s.x,s.y,wi)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=ir,this.type===Qn?(V.map.depthTexture.compareFunction=j?Xh:Wh,V.map.depthTexture.minFilter=$t,V.map.depthTexture.magFilter=$t):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Y=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,b);let K=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let we=0;we<Y;we++){let Ie=V.getCamera(we);if(W.isPointLight){let $=V.camera,oe=V.matrix,ye=W.distance||$.far;ye!==$.far&&($.far=ye,$.updateProjectionMatrix()),oa.setFromMatrixPosition(W.matrixWorld),$.position.copy(oa),iu.copy($.position),iu.add(i1[we]),$.up.copy(r1[we]),$.lookAt(iu),$.updateMatrixWorld(),oe.makeTranslation(-oa.x,-oa.y,-oa.z),Um.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Um,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,we),r.clear();else{we===0&&(r.setRenderTarget(V.map),r.clear());let $=V.getViewport(we);a.set(n.x*$.x,n.y*$.y,n.x*$.z,n.y*$.w),I.viewport(a)}i=V.getFrustum(we),x(v,b,Ie,W,K,this.type)}V.isPointLightShadow!==!0&&this.type===ks&&_(V,b),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(D,R,A)};function _(E,v){let b=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new ai(s.x,s.y,{format:Ar,type:Ei}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(v,null,b,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(v,null,b,d,y,null)}function S(E,v,b,D){let R=null,A=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)R=A;else if(R=b.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=R.uuid,F=v.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let G=P[F];G===void 0&&(G=R.clone(),P[F]=G,v.addEventListener("dispose",w)),R=G}if(R.visible=v.visible,R.wireframe=v.wireframe,D===ks?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=r.properties.get(R);I.light=b}return R}function x(E,v,b,D,R,A){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===ks)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let F=e.update(E),P=E.material;if(Array.isArray(P)){let G=F.groups;for(let W=0,V=G.length;W<V;W++){let J=G[W],j=P[J.materialIndex];if(j&&j.visible){let Y=S(E,j,D,A);E.onBeforeShadow(r,E,v,b,F,Y,J),r.renderBufferDirect(b,null,F,Y,E,J),E.onAfterShadow(r,E,v,b,F,Y,J)}}}else if(P.visible){let G=S(E,P,D,A);E.onBeforeShadow(r,E,v,b,F,G,null),r.renderBufferDirect(b,null,F,G,E,null),E.onAfterShadow(r,E,v,b,F,G,null)}}let I=E.children;for(let F=0,P=I.length;F<P;F++)x(I[F],v,b,D,R,A)}function w(E){E.target.removeEventListener("dispose",w);for(let v in c){let b=c[v],D=E.target.uuid;D in b&&(b[D].dispose(),delete b[D])}}}function n1(r,e){function t(){let N=!1,q=new ut,te=null,ne=new ut(0,0,0,0);return{setMask:function(pe){te!==pe&&!N&&(r.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){N=pe},setClear:function(pe,he,De,me,Ce){Ce===!0&&(pe*=me,he*=me,De*=me),q.set(pe,he,De,me),ne.equals(q)===!1&&(r.clearColor(pe,he,De,me),ne.copy(q))},reset:function(){N=!1,te=null,ne.set(-1,0,0,0)}}}function i(){let N=!1,q=!1,te=null,ne=null,pe=null;return{setReversed:function(he){if(q!==he){let De=e.get("EXT_clip_control");he?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),q=he;let me=pe;pe=null,this.setClear(me)}},getReversed:function(){return q},setTest:function(he){he?le(r.DEPTH_TEST):Ee(r.DEPTH_TEST)},setMask:function(he){te!==he&&!N&&(r.depthMask(he),te=he)},setFunc:function(he){if(q&&(he=nm[he]),ne!==he){switch(he){case po:r.depthFunc(r.NEVER);break;case mo:r.depthFunc(r.ALWAYS);break;case fo:r.depthFunc(r.LESS);break;case Ts:r.depthFunc(r.LEQUAL);break;case go:r.depthFunc(r.EQUAL);break;case vo:r.depthFunc(r.GEQUAL);break;case _o:r.depthFunc(r.GREATER);break;case yo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ne=he}},setLocked:function(he){N=he},setClear:function(he){pe!==he&&(pe=he,q&&(he=1-he),r.clearDepth(he))},reset:function(){N=!1,te=null,ne=null,pe=null,q=!1}}}function s(){let N=!1,q=null,te=null,ne=null,pe=null,he=null,De=null,me=null,Ce=null;return{setTest:function(ze){N||(ze?le(r.STENCIL_TEST):Ee(r.STENCIL_TEST))},setMask:function(ze){q!==ze&&!N&&(r.stencilMask(ze),q=ze)},setFunc:function(ze,et,be){(te!==ze||ne!==et||pe!==be)&&(r.stencilFunc(ze,et,be),te=ze,ne=et,pe=be)},setOp:function(ze,et,be){(he!==ze||De!==et||me!==be)&&(r.stencilOp(ze,et,be),he=ze,De=et,me=be)},setLocked:function(ze){N=ze},setClear:function(ze){Ce!==ze&&(r.clearStencil(ze),Ce=ze)},reset:function(){N=!1,q=null,te=null,ne=null,pe=null,he=null,De=null,me=null,Ce=null}}}let n=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},u={},d=new WeakMap,g=[],y=null,f=!1,m=null,_=null,S=null,x=null,w=null,E=null,v=null,b=new Ve(0,0,0),D=0,R=!1,A=null,I=null,F=null,P=null,G=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=J>=1):j.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=J>=2);let Y=null,K={},we=r.getParameter(r.SCISSOR_BOX),Ie=r.getParameter(r.VIEWPORT),$=new ut().fromArray(we),oe=new ut().fromArray(Ie);function ye(N,q,te,ne){let pe=new Uint8Array(4),he=r.createTexture();r.bindTexture(N,he),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let De=0;De<te;De++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(q,0,r.RGBA,1,1,ne,0,r.RGBA,r.UNSIGNED_BYTE,pe):r.texImage2D(q+De,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pe);return he}let Le={};Le[r.TEXTURE_2D]=ye(r.TEXTURE_2D,r.TEXTURE_2D,1),Le[r.TEXTURE_CUBE_MAP]=ye(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[r.TEXTURE_2D_ARRAY]=ye(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Le[r.TEXTURE_3D]=ye(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(r.DEPTH_TEST),a.setFunc(Ts),Me(!1),Re(bh),le(r.CULL_FACE),ce(jr);function le(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Ee(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function nt(N,q){return u[N]!==q?(r.bindFramebuffer(N,q),u[N]=q,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=q),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=q),!0):!1}function Oe(N,q){let te=g,ne=!1;if(N){te=d.get(q),te===void 0&&(te=[],d.set(q,te));let pe=N.textures;if(te.length!==pe.length||te[0]!==r.COLOR_ATTACHMENT0){for(let he=0,De=pe.length;he<De;he++)te[he]=r.COLOR_ATTACHMENT0+he;te.length=pe.length,ne=!0}}else te[0]!==r.BACK&&(te[0]=r.BACK,ne=!0);ne&&r.drawBuffers(te)}function ke(N){return y!==N?(r.useProgram(N),y=N,!0):!1}let ie={[qr]:r.FUNC_ADD,[Ap]:r.FUNC_SUBTRACT,[Cp]:r.FUNC_REVERSE_SUBTRACT};ie[Rp]=r.MIN,ie[Lp]=r.MAX;let ae={[Pp]:r.ZERO,[Ip]:r.ONE,[Dp]:r.SRC_COLOR,[Ah]:r.SRC_ALPHA,[zp]:r.SRC_ALPHA_SATURATE,[Fp]:r.DST_COLOR,[Up]:r.DST_ALPHA,[Np]:r.ONE_MINUS_SRC_COLOR,[Ch]:r.ONE_MINUS_SRC_ALPHA,[Bp]:r.ONE_MINUS_DST_COLOR,[Op]:r.ONE_MINUS_DST_ALPHA,[kp]:r.CONSTANT_COLOR,[Gp]:r.ONE_MINUS_CONSTANT_COLOR,[Hp]:r.CONSTANT_ALPHA,[Vp]:r.ONE_MINUS_CONSTANT_ALPHA};function ce(N,q,te,ne,pe,he,De,me,Ce,ze){if(N===jr){f===!0&&(Ee(r.BLEND),f=!1);return}if(f===!1&&(le(r.BLEND),f=!0),N!==Ep){if(N!==m||ze!==R){if((_!==qr||w!==qr)&&(r.blendEquation(r.FUNC_ADD),_=qr,w=qr),ze)switch(N){case Gs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Th:r.blendFunc(r.ONE,r.ONE);break;case wh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Eh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:He("WebGLState: Invalid blending: ",N);break}else switch(N){case Gs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Th:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case wh:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",N);break}S=null,x=null,E=null,v=null,b.set(0,0,0),D=0,m=N,R=ze}return}pe=pe||q,he=he||te,De=De||ne,(q!==_||pe!==w)&&(r.blendEquationSeparate(ie[q],ie[pe]),_=q,w=pe),(te!==S||ne!==x||he!==E||De!==v)&&(r.blendFuncSeparate(ae[te],ae[ne],ae[he],ae[De]),S=te,x=ne,E=he,v=De),(me.equals(b)===!1||Ce!==D)&&(r.blendColor(me.r,me.g,me.b,Ce),b.copy(me),D=Ce),m=N,R=!1}function xe(N,q){N.side===Fi?Ee(r.CULL_FACE):le(r.CULL_FACE);let te=N.side===Zt;q&&(te=!te),Me(te),N.blending===Gs&&N.transparent===!1?ce(jr):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),n.setMask(N.colorWrite);let ne=N.stencilWrite;o.setTest(ne),ne&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):Ee(r.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){A!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),A=N)}function Re(N){N!==bp?(le(r.CULL_FACE),N!==I&&(N===bh?r.cullFace(r.BACK):N===Tp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ee(r.CULL_FACE),I=N}function Xe(N){N!==F&&(V&&r.lineWidth(N),F=N)}function qe(N,q,te){N?(le(r.POLYGON_OFFSET_FILL),(P!==q||G!==te)&&(P=q,G=te,a.getReversed()&&(q=-q,te=-te),r.polygonOffset(q,te))):Ee(r.POLYGON_OFFSET_FILL)}function Qe(N){N?le(r.SCISSOR_TEST):Ee(r.SCISSOR_TEST)}function tt(N){N===void 0&&(N=r.TEXTURE0+W-1),Y!==N&&(r.activeTexture(N),Y=N)}function xt(N,q,te){te===void 0&&(Y===null?te=r.TEXTURE0+W-1:te=Y);let ne=K[te];ne===void 0&&(ne={type:void 0,texture:void 0},K[te]=ne),(ne.type!==N||ne.texture!==q)&&(Y!==te&&(r.activeTexture(te),Y=te),r.bindTexture(N,q||Le[N]),ne.type=N,ne.texture=q)}function O(){let N=K[Y];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _t(){try{r.compressedTexImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function pt(){try{r.compressedTexImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function mt(){try{r.texSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function ue(){try{r.texSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function Rt(){try{r.compressedTexSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Fe(){try{r.compressedTexSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function Ge(){try{r.texStorage2D(...arguments)}catch(N){He("WebGLState:",N)}}function C(){try{r.texStorage3D(...arguments)}catch(N){He("WebGLState:",N)}}function M(){try{r.texImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function H(){try{r.texImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function re(N){return p[N]!==void 0?p[N]:r.getParameter(N)}function Z(N,q){p[N]!==q&&(r.pixelStorei(N,q),p[N]=q)}function ge(N){$.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function de(N){oe.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function B(N,q){let te=c.get(q);te===void 0&&(te=new WeakMap,c.set(q,te));let ne=te.get(N);ne===void 0&&(ne=r.getUniformBlockIndex(q,N.name),r.uniformBlockBinding(q,ne,ne),te.set(N,ne))}function Q(N,q,te){let ne=c.get(q).get(N);l[ne]!==te&&(r.bindBufferBase(r.UNIFORM_BUFFER,ne,te),l[ne]=te)}function Se(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,K={},u={},l={},d=new WeakMap,g=[],y=null,f=!1,m=null,_=null,S=null,x=null,w=null,E=null,v=null,b=new Ve(0,0,0),D=0,R=!1,A=null,I=null,F=null,P=null,G=null,$.set(0,0,r.canvas.width,r.canvas.height),oe.set(0,0,r.canvas.width,r.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:le,disable:Ee,bindFramebuffer:nt,drawBuffers:Oe,useProgram:ke,setBlending:ce,setMaterial:xe,setFlipSided:Me,setCullFace:Re,setLineWidth:Xe,setPolygonOffset:qe,setScissorTest:Qe,activeTexture:tt,bindTexture:xt,unbindTexture:O,compressedTexImage2D:_t,compressedTexImage3D:pt,texImage2D:M,texImage3D:H,pixelStorei:Z,getParameter:re,updateUBOMapping:B,uniformBlockBinding:Q,texStorage2D:Ge,texStorage3D:C,texSubImage2D:mt,texSubImage3D:ue,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Fe,scissor:ge,viewport:de,reset:Se}}function a1(r,e,t,i,s,n,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,p=new Set,u,d=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return f?new OffscreenCanvas(C,M):wn("canvas")}function _(C,M,H){let re=1,Z=Ge(C);if((Z.width>H||Z.height>H)&&(re=H/Math.max(Z.width,Z.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(re*Z.width),de=Math.floor(re*Z.height);u===void 0&&(u=m(ge,de));let B=M?m(ge,de):u;return B.width=ge,B.height=de,B.getContext("2d").drawImage(C,0,0,ge,de),Be("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ge+"x"+de+")."),B}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function S(C){return C.generateMipmaps}function x(C){r.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(C,M,H,re,Z,ge=!1){if(C!==null){if(r[C]!==void 0)return r[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;re&&(de=e.get("EXT_texture_norm16"),de||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=M;if(M===r.RED&&(H===r.FLOAT&&(B=r.R32F),H===r.HALF_FLOAT&&(B=r.R16F),H===r.UNSIGNED_BYTE&&(B=r.R8),H===r.UNSIGNED_SHORT&&de&&(B=de.R16_EXT),H===r.SHORT&&de&&(B=de.R16_SNORM_EXT)),M===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(B=r.R8UI),H===r.UNSIGNED_SHORT&&(B=r.R16UI),H===r.UNSIGNED_INT&&(B=r.R32UI),H===r.BYTE&&(B=r.R8I),H===r.SHORT&&(B=r.R16I),H===r.INT&&(B=r.R32I)),M===r.RG&&(H===r.FLOAT&&(B=r.RG32F),H===r.HALF_FLOAT&&(B=r.RG16F),H===r.UNSIGNED_BYTE&&(B=r.RG8),H===r.UNSIGNED_SHORT&&de&&(B=de.RG16_EXT),H===r.SHORT&&de&&(B=de.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(B=r.RG8UI),H===r.UNSIGNED_SHORT&&(B=r.RG16UI),H===r.UNSIGNED_INT&&(B=r.RG32UI),H===r.BYTE&&(B=r.RG8I),H===r.SHORT&&(B=r.RG16I),H===r.INT&&(B=r.RG32I)),M===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(B=r.RGB8UI),H===r.UNSIGNED_SHORT&&(B=r.RGB16UI),H===r.UNSIGNED_INT&&(B=r.RGB32UI),H===r.BYTE&&(B=r.RGB8I),H===r.SHORT&&(B=r.RGB16I),H===r.INT&&(B=r.RGB32I)),M===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(B=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(B=r.RGBA16UI),H===r.UNSIGNED_INT&&(B=r.RGBA32UI),H===r.BYTE&&(B=r.RGBA8I),H===r.SHORT&&(B=r.RGBA16I),H===r.INT&&(B=r.RGBA32I)),M===r.RGB&&(H===r.UNSIGNED_SHORT&&de&&(B=de.RGB16_EXT),H===r.SHORT&&de&&(B=de.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(B=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(B=r.R11F_G11F_B10F)),M===r.RGBA){let Q=ge?Tn:Ke.getTransfer(Z);H===r.FLOAT&&(B=r.RGBA32F),H===r.HALF_FLOAT&&(B=r.RGBA16F),H===r.UNSIGNED_BYTE&&(B=Q===ct?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&de&&(B=de.RGBA16_EXT),H===r.SHORT&&de&&(B=de.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(B=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(B=r.RGB5_A1)}return(B===r.R16F||B===r.R32F||B===r.RG16F||B===r.RG32F||B===r.RGBA16F||B===r.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function v(C,M){let H;return C?M===null||M===wi||M===$r?H=r.DEPTH24_STENCIL8:M===fi?H=r.DEPTH32F_STENCIL8:M===Vs&&(H=r.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wi||M===$r?H=r.DEPTH_COMPONENT24:M===fi?H=r.DEPTH_COMPONENT32F:M===Vs&&(H=r.DEPTH_COMPONENT16),H}function b(C,M){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==$t?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function D(C){let M=new WeakRef(C);i.get(C).__ref=M,g.add(M),y.register(C,M,M)}function R(C){let M=i.get(C).__ref;M!==void 0&&(g.delete(M),y.unregister(M))}function A(C){F(C.target)}function I(C){P(C.target)}function F(C){C.removeEventListener("dispose",A),R(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function P(C){C.removeEventListener("dispose",I),R(C),J(C)}function G(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):F(M))}g.clear(),p.clear()}function W(C){let M=i.get(C);if(M.__webglInit===void 0)return;let H=C.source,re=d.get(H);if(re){let Z=re[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&V(C),Object.keys(re).length===0&&d.delete(H)}i.remove(C)}function V(C){let M=i.get(C);r.deleteTexture(M.__webglTexture);let H=C.source,re=d.get(H);delete re[M.__cacheKey],a.memory.textures--}function J(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&F(H),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let ge=0;ge<M.__webglFramebuffer[Z].length;ge++)r.deleteFramebuffer(M.__webglFramebuffer[Z][ge]);else r.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)r.deleteFramebuffer(M.__webglFramebuffer[Z]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=C.textures;for(let Z=0,ge=re.length;Z<ge;Z++){let de=i.get(re[Z]);de.__webglTexture&&(r.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(re[Z])}i.remove(C)}let j=0;function Y(){j=0}function K(){return j}function we(C){j=C}function Ie(){let C=j;return C>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function $(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function oe(C,M){let H=i.get(C);if(C.isVideoTexture&&Rt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let re=C.image;if(re===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+M)}function ye(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){xe(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+M)}function Le(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){xe(H,C,M);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+M)}function le(C,M){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Me(H,C,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+M)}let Ee={[xo]:r.REPEAT,[Di]:r.CLAMP_TO_EDGE,[So]:r.MIRRORED_REPEAT},nt={[Ot]:r.NEAREST,[jp]:r.NEAREST_MIPMAP_NEAREST,[ea]:r.NEAREST_MIPMAP_LINEAR,[$t]:r.LINEAR,[dl]:r.LINEAR_MIPMAP_NEAREST,[hr]:r.LINEAR_MIPMAP_LINEAR},Oe={[Zp]:r.NEVER,[jh]:r.ALWAYS,[Jp]:r.LESS,[Wh]:r.LEQUAL,[Kp]:r.EQUAL,[Xh]:r.GEQUAL,[Qp]:r.GREATER,[em]:r.NOTEQUAL};function ke(C,M){if(M.type===fi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$t||M.magFilter===dl||M.magFilter===ea||M.magFilter===hr||M.minFilter===$t||M.minFilter===dl||M.minFilter===ea||M.minFilter===hr)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Ee[M.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Ee[M.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Ee[M.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,nt[M.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,nt[M.minFilter]),M.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ot||M.minFilter!==ea&&M.minFilter!==hr||M.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ie(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A),D(M));let re=M.source,Z=d.get(re);Z===void 0&&(Z={},d.set(re,Z));let ge=$(M);if(ge!==C.__cacheKey){Z[ge]===void 0&&(Z[ge]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Z[ge].usedTimes++;let de=Z[C.__cacheKey];de!==void 0&&(Z[C.__cacheKey].usedTimes--,de.usedTimes===0&&V(M)),C.__cacheKey=ge,C.__webglTexture=Z[ge].texture}return H}function ae(C,M,H){return Math.floor(Math.floor(C/H)/M)}function ce(C,M,H,re){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,H,re,M.data);else{Z.sort((Se,N)=>Se.start-N.start);let ge=0;for(let Se=1;Se<Z.length;Se++){let N=Z[ge],q=Z[Se],te=N.start+N.count,ne=ae(q.start,M.width,4),pe=ae(N.start,M.width,4);q.start<=te+1&&ne===pe&&ae(q.start+q.count-1,M.width,4)===ne?N.count=Math.max(N.count,q.start+q.count-N.start):(++ge,Z[ge]=q)}Z.length=ge+1;let de=t.getParameter(r.UNPACK_ROW_LENGTH),B=t.getParameter(r.UNPACK_SKIP_PIXELS),Q=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let Se=0,N=Z.length;Se<N;Se++){let q=Z[Se],te=Math.floor(q.start/4),ne=Math.ceil(q.count/4),pe=te%M.width,he=Math.floor(te/M.width),De=ne;t.pixelStorei(r.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(r.UNPACK_SKIP_ROWS,he),t.texSubImage2D(r.TEXTURE_2D,0,pe,he,De,1,H,re,M.data)}C.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,de),t.pixelStorei(r.UNPACK_SKIP_PIXELS,B),t.pixelStorei(r.UNPACK_SKIP_ROWS,Q)}}function xe(C,M,H){let re=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=r.TEXTURE_3D);let Z=ie(C,M),ge=M.source;t.bindTexture(re,C.__webglTexture,r.TEXTURE0+H);let de=i.get(ge);if(ge.version!==de.__version||Z===!0){if(t.activeTexture(r.TEXTURE0+H),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let me=Ke.getPrimaries(Ke.workingColorSpace),Ce=M.colorSpace===dr?null:Ke.getPrimaries(M.colorSpace),ze=M.colorSpace===dr||me===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let B=_(M.image,!1,s.maxTextureSize);B=Fe(M,B);let Q=n.convert(M.format,M.colorSpace),Se=n.convert(M.type),N=E(M.internalFormat,Q,Se,M.normalized,M.colorSpace,M.isVideoTexture);ke(re,M);let q,te=M.mipmaps,ne=M.isVideoTexture!==!0,pe=de.__version===void 0||Z===!0,he=ge.dataReady,De=b(M,B);if(M.isDepthTexture)N=v(M.format===ur,M.type),pe&&(ne?t.texStorage2D(r.TEXTURE_2D,1,N,B.width,B.height):t.texImage2D(r.TEXTURE_2D,0,N,B.width,B.height,0,Q,Se,null));else if(M.isDataTexture)if(te.length>0){ne&&pe&&t.texStorage2D(r.TEXTURE_2D,De,N,te[0].width,te[0].height);for(let me=0,Ce=te.length;me<Ce;me++)q=te[me],ne?he&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,q.width,q.height,Q,Se,q.data):t.texImage2D(r.TEXTURE_2D,me,N,q.width,q.height,0,Q,Se,q.data);M.generateMipmaps=!1}else ne?(pe&&t.texStorage2D(r.TEXTURE_2D,De,N,B.width,B.height),he&&ce(M,B,Q,Se)):t.texImage2D(r.TEXTURE_2D,0,N,B.width,B.height,0,Q,Se,B.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ne&&pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,N,te[0].width,te[0].height,B.depth);for(let me=0,Ce=te.length;me<Ce;me++)if(q=te[me],M.format!==Ai)if(Q!==null)if(ne){if(he)if(M.layerUpdates.size>0){let ze=eu(q.width,q.height,M.format,M.type);for(let et of M.layerUpdates){let be=q.data.subarray(et*ze/q.data.BYTES_PER_ELEMENT,(et+1)*ze/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,et,q.width,q.height,1,Q,be)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,q.width,q.height,B.depth,Q,q.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,me,N,q.width,q.height,B.depth,0,q.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,q.width,q.height,B.depth,Q,Se,q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,me,N,q.width,q.height,B.depth,0,Q,Se,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ne&&pe&&t.texStorage2D(r.TEXTURE_2D,De,N,te[0].width,te[0].height);for(let me=0,Ce=te.length;me<Ce;me++)q=te[me],M.format!==Ai?Q!==null?ne?he&&t.compressedTexSubImage2D(r.TEXTURE_2D,me,0,0,q.width,q.height,Q,q.data):t.compressedTexImage2D(r.TEXTURE_2D,me,N,q.width,q.height,0,q.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,q.width,q.height,Q,Se,q.data):t.texImage2D(r.TEXTURE_2D,me,N,q.width,q.height,0,Q,Se,q.data)}else if(M.isDataArrayTexture)if(ne){if(pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,N,B.width,B.height,B.depth),he)if(M.layerUpdates.size>0){let me=eu(B.width,B.height,M.format,M.type);for(let Ce of M.layerUpdates){let ze=B.data.subarray(Ce*me/B.data.BYTES_PER_ELEMENT,(Ce+1)*me/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ce,B.width,B.height,1,Q,Se,ze)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,Q,Se,B.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,N,B.width,B.height,B.depth,0,Q,Se,B.data);else if(M.isData3DTexture)ne?(pe&&t.texStorage3D(r.TEXTURE_3D,De,N,B.width,B.height,B.depth),he&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,Q,Se,B.data)):t.texImage3D(r.TEXTURE_3D,0,N,B.width,B.height,B.depth,0,Q,Se,B.data);else if(M.isFramebufferTexture){if(pe)if(ne)t.texStorage2D(r.TEXTURE_2D,De,N,B.width,B.height);else{let me=B.width,Ce=B.height;for(let ze=0;ze<De;ze++)t.texImage2D(r.TEXTURE_2D,ze,N,me,Ce,0,Q,Se,null),me>>=1,Ce>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in r){let me=r.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),B.parentNode!==me){me.appendChild(B),p.add(M),me.onpaint=Ce=>{let ze=Ce.changedElements;for(let et of p)ze.includes(et.image)&&(et.needsUpdate=!0)},me.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,B);else{let Ce=r.RGBA,ze=r.RGBA,et=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ce,ze,et,B)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(te.length>0){if(ne&&pe){let me=Ge(te[0]);t.texStorage2D(r.TEXTURE_2D,De,N,me.width,me.height)}for(let me=0,Ce=te.length;me<Ce;me++)q=te[me],ne?he&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,Q,Se,q):t.texImage2D(r.TEXTURE_2D,me,N,Q,Se,q);M.generateMipmaps=!1}else if(ne){if(pe){let me=Ge(B);t.texStorage2D(r.TEXTURE_2D,De,N,me.width,me.height)}he&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Q,Se,B)}else t.texImage2D(r.TEXTURE_2D,0,N,Q,Se,B);S(M)&&M.mipmapsAutoUpdate===!0&&x(re),de.__version=ge.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Me(C,M,H){if(M.image.length!==6)return;let re=ie(C,M),Z=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+H);let ge=i.get(Z);if(Z.version!==ge.__version||re===!0){t.activeTexture(r.TEXTURE0+H);let de=Ke.getPrimaries(Ke.workingColorSpace),B=M.colorSpace===dr?null:Ke.getPrimaries(M.colorSpace),Q=M.colorSpace===dr||de===B?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Se=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,q=[];for(let be=0;be<6;be++)!Se&&!N?q[be]=_(M.image[be],!0,s.maxCubemapSize):q[be]=N?M.image[be].image:M.image[be],q[be]=Fe(M,q[be]);let te=q[0],ne=n.convert(M.format,M.colorSpace),pe=n.convert(M.type),he=E(M.internalFormat,ne,pe,M.normalized,M.colorSpace),De=M.isVideoTexture!==!0,me=ge.__version===void 0||re===!0,Ce=Z.dataReady,ze=b(M,te);ke(r.TEXTURE_CUBE_MAP,M);let et;if(M.isDepthTexture){if(he=v(M.format===ur,M.type),me)if(De)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,he,te.width,te.height);else for(let be=0;be<6;be++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,te.width,te.height,0,ne,pe,null)}else if(Se){De&&me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,he,te.width,te.height);for(let be=0;be<6;be++){et=q[be].mipmaps;for(let St=0;St<et.length;St++){let wt=et[St];M.format!==Ai?ne!==null?De?Ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,0,0,wt.width,wt.height,ne,wt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,he,wt.width,wt.height,0,wt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,0,0,wt.width,wt.height,ne,pe,wt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,he,wt.width,wt.height,0,ne,pe,wt.data)}}}else{if(et=M.mipmaps,De&&me){et.length>0&&ze++;let be=Ge(q[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,he,be.width,be.height)}for(let be=0;be<6;be++)if(N){De?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,q[be].width,q[be].height,ne,pe,q[be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,q[be].width,q[be].height,0,ne,pe,q[be].data);for(let St=0;St<et.length;St++){let wt=et[St].image[be].image;De?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,0,0,wt.width,wt.height,ne,pe,wt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,he,wt.width,wt.height,0,ne,pe,wt.data)}}else{De?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ne,pe,q[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,ne,pe,q[be]);for(let St=0;St<et.length;St++){let wt=et[St];De?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,0,0,ne,pe,wt.image[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,he,ne,pe,wt.image[be])}}}S(M)&&M.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),ge.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Re(C,M,H,re,Z,ge){let de=n.convert(H.format,H.colorSpace),B=n.convert(H.type),Q=E(H.internalFormat,de,B,H.normalized,H.colorSpace),Se=i.get(M),N=i.get(H);if(N.__renderTarget=M,!Se.__hasExternalTextures){let q=Math.max(1,M.width>>ge),te=Math.max(1,M.height>>ge);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?t.texImage3D(Z,ge,Q,q,te,M.depth,0,de,B,null):t.texImage2D(Z,ge,Q,q,te,0,de,B,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),ue(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,Z,N.__webglTexture,0,mt(M)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,Z,N.__webglTexture,ge),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Xe(C,M,H){if(r.bindRenderbuffer(r.RENDERBUFFER,C),M.depthBuffer){let re=M.depthTexture,Z=re&&re.isDepthTexture?re.type:null,ge=v(M.stencilBuffer,Z),de=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ue(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt(M),ge,M.width,M.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt(M),ge,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ge,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,C)}else{let re=M.textures;for(let Z=0;Z<re.length;Z++){let ge=re[Z],de=n.convert(ge.format,ge.colorSpace),B=n.convert(ge.type),Q=E(ge.internalFormat,de,B,ge.normalized,ge.colorSpace);ue(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt(M),Q,M.width,M.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt(M),Q,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,Q,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function qe(C,M,H){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(M.depthTexture);Z.__renderTarget=M;let ge=re?M.depthTexture.image[0]:M.depthTexture.image;(!Z.__webglTexture||ge.width!==M.width||ge.height!==M.height)&&(ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0),re?le(M.depthTexture,0):oe(M.depthTexture,0);let de=Z.__webglTexture,B=mt(M),Q=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,Se=M.depthTexture.format===ur?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===ir)ue(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Se,Q,de,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,Se,Q,de,0);else if(M.depthTexture.format===ur)ue(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Se,Q,de,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,Se,Q,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){let M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",Z)};re.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=re}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)qe(M.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?qe(M.__webglFramebuffer[0],C,0):qe(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=r.createRenderbuffer(),Xe(M.__webglDepthbuffer[re],C,!1);else{let Z=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,ge),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),Xe(M.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,Z)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function tt(C,M,H){let re=i.get(C);M!==void 0&&Re(re.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Qe(C)}function xt(C){let M=C.texture,H=i.get(C),re=i.get(M);C.addEventListener("dispose",I),D(C);let Z=C.textures,ge=C.isWebGLCubeRenderTarget===!0,de=Z.length>1;if(de||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=M.version,a.memory.textures++),ge){H.__webglFramebuffer=[];for(let B=0;B<6;B++)if(M.mipmaps.length>0){H.__webglFramebuffer[B]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[B][Q]=r.createFramebuffer()}else H.__webglFramebuffer[B]=r.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let B=0;B<M.mipmaps.length;B++)H.__webglFramebuffer[B]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(de)for(let B=0,Q=Z.length;B<Q;B++){let Se=i.get(Z[B]);Se.__webglTexture===void 0&&(Se.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&ue(C)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let B=0;B<Z.length;B++){let Q=Z[B];H.__webglColorRenderbuffer[B]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[B]);let Se=n.convert(Q.format,Q.colorSpace),N=n.convert(Q.type),q=E(Q.internalFormat,Se,N,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),te=mt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,te,q,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,H.__webglColorRenderbuffer[B])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Xe(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ge){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),ke(r.TEXTURE_CUBE_MAP,M);for(let B=0;B<6;B++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Re(H.__webglFramebuffer[B][Q],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Q);else Re(H.__webglFramebuffer[B],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);S(M)?x(r.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(de){for(let B=0,Q=Z.length;B<Q;B++){let Se=Z[B],N=i.get(Se),q=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(q,N.__webglTexture),ke(q,Se),Re(H.__webglFramebuffer,C,Se,r.COLOR_ATTACHMENT0+B,q,0),S(Se)&&x(q)}t.unbindTexture()}else{let B=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(B=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(B,re.__webglTexture),ke(B,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Re(H.__webglFramebuffer[Q],C,M,r.COLOR_ATTACHMENT0,B,Q);else Re(H.__webglFramebuffer,C,M,r.COLOR_ATTACHMENT0,B,0);S(M)?x(B):M.mipmaps.length>0&&r.texParameteri(B,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Qe(C)}function O(C){let M=C.textures;for(let H=0,re=M.length;H<re;H++){let Z=M[H];if(S(Z)&&Z.mipmapsAutoUpdate===!0){let ge=w(C),de=i.get(Z).__webglTexture;t.bindTexture(ge,de),x(ge),t.unbindTexture()}}}let _t=[];function pt(C){if(C.samples>0){if(ue(C)===!1){let M=C.textures,H=C.width,re=C.height,Z=r.COLOR_BUFFER_BIT,ge=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=i.get(C),B=M.length>1;if(B)for(let Q=0;Q<M.length;Q++)t.bindFramebuffer(r.FRAMEBUFFER,de.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,de.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Q=0;Q<M.length;Q++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),B){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,de.__webglColorRenderbuffer[Q]);let Se=i.get(M[Q]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,H,re,0,0,H,re,Z,r.NEAREST),l===!0&&(_t.length=0,_t.push(r.COLOR_ATTACHMENT0+Q),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&_t.push(ge),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),B)for(let Q=0;Q<M.length;Q++){t.bindFramebuffer(r.FRAMEBUFFER,de.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,de.__webglColorRenderbuffer[Q]);let Se=i.get(M[Q]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,de.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function mt(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Fe(C,M){let H=C.colorSpace,re=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==bn&&H!==dr&&(Ke.getTransfer(H)===ct?(re!==Ai||Z!==ei)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",H)),M}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=Y,this.getTextureUnits=K,this.setTextureUnits=we,this.setTexture2D=oe,this.setTexture2DArray=ye,this.setTexture3D=Le,this.setTextureCube=le,this.rebindTextures=tt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ue,this.dispose=G}function o1(r,e){function t(i,s=dr){let n,a=Ke.getTransfer(s);if(i===ei)return r.UNSIGNED_BYTE;if(i===ml)return r.UNSIGNED_SHORT_4_4_4_4;if(i===fl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return r.BYTE;if(i===zh)return r.SHORT;if(i===Vs)return r.UNSIGNED_SHORT;if(i===pl)return r.INT;if(i===wi)return r.UNSIGNED_INT;if(i===fi)return r.FLOAT;if(i===Ei)return r.HALF_FLOAT;if(i===Hh)return r.ALPHA;if(i===Vh)return r.RGB;if(i===Ai)return r.RGBA;if(i===ir)return r.DEPTH_COMPONENT;if(i===ur)return r.DEPTH_STENCIL;if(i===gl)return r.RED;if(i===vl)return r.RED_INTEGER;if(i===Ar)return r.RG;if(i===_l)return r.RG_INTEGER;if(i===yl)return r.RGBA_INTEGER;if(i===ta||i===ia||i===ra||i===sa)if(a===ct)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===ta)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===ta)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===Sl||i===Ml||i===bl)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===xl)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sl)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===wl||i===El||i===Al||i===Cl||i===na||i===Rl)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Tl||i===wl)return a===ct?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===El)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return n.COMPRESSED_R11_EAC;if(i===Cl)return n.COMPRESSED_SIGNED_R11_EAC;if(i===na)return n.COMPRESSED_RG11_EAC;if(i===Rl)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ll||i===Pl||i===Il||i===Dl||i===Nl||i===Ul||i===Ol||i===Fl||i===Bl||i===zl||i===kl||i===Gl||i===Hl||i===Vl)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Ll)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ul)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===jl)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===Wl)return a===ct?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Yl||i===aa||i===$l)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===ql)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===aa)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Bn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oi({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Ui{constructor(e,t){super();let i=this,s=null,n=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,g=null,y=typeof XRWebGLBinding<"u",f=new cu,m={},_=t.getContextAttributes(),S=null,x=null,w=[],E=[],v=new ee,b=null,D=null,R=new qt;R.viewport=new ut;let A=new qt;A.viewport=new ut;let I=[R,A],F=new cl,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=w[$];return oe===void 0&&(oe=new Cs,w[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=w[$];return oe===void 0&&(oe=new Cs,w[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=w[$];return oe===void 0&&(oe=new Cs,w[$]=oe),oe.getHandSpace()};function W($){let oe=E.indexOf($.inputSource);if(oe===-1)return;let ye=w[oe];ye!==void 0&&(ye.update($.inputSource,$.frame,c||a),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let $=0;$<w.length;$++){let oe=E[$];oe!==null&&(E[$]=null,w[$].disconnect(oe))}P=null,G=null,f.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(S),d=null,u=null,p=null,s=null,x=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){n=$,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ye=null,Le=null;_.depth&&(Le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?ur:ir,ye=_.stencil?$r:wi);let le={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:n};p=this.getBinding(),u=p.createProjectionLayer(le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new ai(u.textureWidth,u.textureHeight,{format:Ai,type:ei,depthTexture:new ar(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:n};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ai(d.framebufferWidth,d.framebufferHeight,{format:Ai,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function J($){for(let oe=0;oe<$.removed.length;oe++){let ye=$.removed[oe],Le=E.indexOf(ye);Le>=0&&(E[Le]=null,w[Le].disconnect(ye))}for(let oe=0;oe<$.added.length;oe++){let ye=$.added[oe],Le=E.indexOf(ye);if(Le===-1){for(let Ee=0;Ee<w.length;Ee++)if(Ee>=E.length){E.push(ye),Le=Ee;break}else if(E[Ee]===null){E[Ee]=ye,Le=Ee;break}if(Le===-1)break}let le=w[Le];le&&le.connect(ye)}}function j($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let oe=$.near,ye=$.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(ye=f.depthFar)),F.near=A.near=R.near=oe,F.far=A.far=R.far=ye,(P!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,G=F.far),F.layers.mask=$.layers.mask|6,R.layers.mask=F.layers.mask&-5,A.layers.mask=F.layers.mask&-3;let Le=$.parent,le=F.cameras;j(F,Le);for(let Ee=0;Ee<le.length;Ee++)j(le[Ee],Le);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),Y($,F,Le)};function Y($,oe,ye){ye===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=bo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function($){return m[$]};let K=null;function we($,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Le=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Le=!0);for(let Ee=0;Ee<ye.length;Ee++){let nt=ye[Ee],Oe=null;if(d!==null)Oe=d.getViewport(nt);else{let ie=p.getViewSubImage(u,nt);Oe=ie.viewport,Ee===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let ke=I[Ee];ke===void 0&&(ke=new qt,ke.layers.enable(Ee),ke.viewport=new ut,I[Ee]=ke),ke.matrix.fromArray(nt.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(nt.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ee===0&&(F.matrix.copy(ke.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Le===!0&&F.cameras.push(ke)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let Ee=p.getDepthInformation(ye[0]);Ee&&Ee.isValid&&Ee.texture&&f.init(Ee,s.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let Ee=0;Ee<ye.length;Ee++){let nt=ye[Ee].camera;if(nt){let Oe=m[nt];Oe||(Oe=new Bn,m[nt]=Oe);let ke=p.getCameraImage(nt);Oe.sourceTexture=ke}}}}for(let ye=0;ye<w.length;ye++){let Le=E[ye],le=w[ye];Le!==null&&le!==void 0&&le.update(Le,oe,c||a)}K&&K($,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ie=new Om;Ie.setAnimationLoop(we),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}},h1=new Ye,jm=new je;jm.set(-1,0,0,0,1,0,0,0,1);function u1(r,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Jh(r)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,S,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(f,m):m.isMeshLambertMaterial?(n(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(f,m),p(f,m)):m.isMeshPhongMaterial?(n(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(f,m),u(f,m),m.isMeshPhysicalMaterial&&d(f,m,x)):m.isMeshMatcapMaterial?(n(f,m),g(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),y(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,S):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Zt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Zt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=e.get(m),S=_.envMap,x=_.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(jm),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=S*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d1(r,e,t,i){let s={},n={};function a(_,S){let x=S.program;i.uniformBlockBinding(_,x,s[_.id])}function o(_,S){let x=s[_.id];x===void 0&&(g(_),x=l(_),s[_.id]=x,_.addEventListener("dispose",f));let w=S.program;i.updateUBOMapping(_,w);let E=e.render.frame;n[_.id]!==E&&(c(_),n[_.id]=E)}function l(_){let S=r.createBuffer(),x=_.__size,w=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,x,w),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],x=_.uniforms,w=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let E=0,v=x.length;E<v;E++){let b=x[E];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],E,D,w);else h(b,E,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,S,x,w){if(u(_,S,x,w)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let D=0;D<v.length;D++){let R=v[D],A=y(R,!0);p(R,_.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,_.__data)}}function p(_,S,x){typeof _=="number"||typeof _=="boolean"?S[x]=_:_.isMatrix3?(S[x]=_.elements[0],S[x+1]=_.elements[1],S[x+2]=_.elements[2],S[x+3]=0,S[x+4]=_.elements[3],S[x+5]=_.elements[4],S[x+6]=_.elements[5],S[x+7]=0,S[x+8]=_.elements[6],S[x+9]=_.elements[7],S[x+10]=_.elements[8],S[x+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-x),x):_.toArray(S,x)}function u(_,S,x,w){let E=_.value,v=S+"_"+x;if(Array.isArray(E)){w[v]===void 0&&(w[v]=[]);let b=w[v],D=!1;for(let R=0;R<E.length;R++)d(E[R],b,R)===!0&&(D=!0);return D}return d(E,w,v)}function d(_,S,x){if(S[x]===void 0)return typeof _=="number"||typeof _=="boolean"?S[x]=_:ArrayBuffer.isView(_)?S[x]=_.slice():S[x]=_.clone(),!0;{let w=S[x];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let S=_.uniforms,x=0,w=16;for(let v=0,b=S.length;v<b;v++){let D=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,A=D.length;R<A;R++){let I=D[R],F=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(S[v])||Array.isArray(I.value),G=x;for(let V=0,J=F.length;V<J;V++){let j=F[V],Y=y(j,P),K=x%w,we=K%Y.boundary,Ie=K+we;x+=we,Ie!==0&&w-Ie<Y.storage&&(x+=w-Ie),V===0&&(G=x),x+=Y.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((x-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}let E=x%w;return E>0&&(x+=w-E),_.__size=x,_.__cache={},this}function y(_,S){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(_){let S=_.target;S.removeEventListener("dispose",f),r.deleteBuffer(s[S.id]),delete s[S.id],delete n[S.id]}function m(){for(let _ in s)r.deleteBuffer(s[_]);s={},n={}}return{bind:a,update:o,dispose:m}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function m1(){return zi===null&&(zi=new In(p1,16,16,Ar,Ei),zi.name="DFG_LUT",zi.minFilter=$t,zi.magFilter=$t,zi.wrapS=Di,zi.wrapT=Di,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var ec=class{constructor(e={}){let{canvas:t=im(),context:i=null,depth:s=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ei}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=d,f=new Set([yl,_l,vl]),m=new Set([ei,wi,Vs,$r,ml,fl]),_=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,E=null,v=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,I=null,F=null,P=null,G=null;this._outputColorSpace=jt;let W=0,V=0,J=null,j=-1,Y=null,K=new ut,we=new ut,Ie=null,$=new Ve(0),oe=0,ye=t.width,Le=t.height,le=1,Ee=null,nt=null,Oe=new ut(0,0,ye,Le),ke=new ut(0,0,ye,Le),ie=!1,ae=new nr,ce=new Nn,xe=!1,Me=!1,Re=new Ye,Xe=new L,qe=new ut,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function xt(){return J===null?le:1}let O=i;function _t(T,U){return t.getContext(T,U)}let pt,mt,ue,Rt,Fe,Ge,C,M,H,re,Z,ge,de,B,Q,Se,N,q,te,ne,pe,he,De;try{let T={alpha:!0,depth:s,stencil:n,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let U="webgl2";if(O=_t(U,T),O===null)throw _t(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(T){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",be,!1),He("WebGLRenderer: "+T.message),T}function me(){pt=new wy(O),pt.init(),pe=new o1(O,pt),mt=new my(O,pt,e,pe),ue=new n1(O,pt),mt.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),F=O.createFramebuffer(),P=O.createFramebuffer(),G=O.createFramebuffer(),Rt=new Cy(O),Fe=new Xx,Ge=new a1(O,pt,ue,Fe,mt,pe,Rt),C=new Ty(R),M=new L0(O),he=new dy(O,M),H=new Ey(O,M,Rt,he),re=new Ly(O,H,M,he,Rt),q=new Ry(O,mt,Ge),Q=new fy(Fe),Z=new Wx(R,C,pt,mt,he,Q),ge=new u1(R,Fe),de=new qx,B=new Qx(pt),N=new uy(R,C,ue,re,g,l),Se=new s1(R,re,mt),De=new d1(O,Rt,mt,ue),te=new py(O,pt,Rt),ne=new Ay(O,pt,Rt),Rt.programs=Z.programs,R.capabilities=mt,R.extensions=pt,R.properties=Fe,R.renderLists=de,R.shadowMap=Se,R.state=ue,R.info=Rt}y!==ei&&(D=new Iy(y,t.width,t.height,o,s,n));let Ce=new hu(R,O);this.xr=Ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=pt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(ye,Le,!1))},this.getSize=function(T){return T.set(ye,Le)},this.setSize=function(T,U,X=!0){if(Ce.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Le=U,t.width=Math.floor(T*le),t.height=Math.floor(U*le),X===!0&&(t.style.width=T+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(ye*le,Le*le).floor()},this.setDrawingBufferSize=function(T,U,X){ye=T,Le=U,le=X,t.width=Math.floor(T*X),t.height=Math.floor(U*X),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(y===ei){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(Oe)},this.setViewport=function(T,U,X,k){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,U,X,k),ue.viewport(K.copy(Oe).multiplyScalar(xt()).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,U,X,k){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,U,X,k),ue.scissor(we.copy(ke).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(T){ue.setScissorTest(ie=T)},this.setOpaqueSort=function(T){Ee=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,X=!0){let k=0;if(T){let z=!1;if(J!==null){let se=J.texture.format;z=f.has(se)}if(z){let se=J.texture.type,ve=m.has(se),fe=N.getClearColor(),Te=N.getClearAlpha(),Ne=fe.r,Ze=fe.g,it=fe.b;ve?(_[0]=Ne,_[1]=Ze,_[2]=it,_[3]=Te,O.clearBufferuiv(O.COLOR,0,_)):(S[0]=Ne,S[1]=Ze,S[2]=it,S[3]=Te,O.clearBufferiv(O.COLOR,0,S))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",be,!1),N.dispose(),de.dispose(),B.dispose(),Ge.dispose(),Fe.dispose(),C.dispose(),re.dispose(),H.dispose(),he.dispose(),De.dispose(),Z.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",td),Ce.removeEventListener("sessionend",id),Dr.stop()};function ze(T){T.preventDefault(),Yh("WebGLRenderer: Context Lost."),A=!0}function et(){Yh("WebGLRenderer: Context Restored."),A=!1;let T=Rt.autoReset,U=Se.enabled,X=Se.autoUpdate,k=Se.needsUpdate,z=Se.type;me(),Rt.autoReset=T,Se.enabled=U,Se.autoUpdate=X,Se.needsUpdate=k,Se.type=z}function be(T){He("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function St(T){let U=T.target;U.removeEventListener("dispose",St),wt(U)}function wt(T){Kf(T),Fe.remove(T)}function Kf(T){let U=Fe.get(T).programs;U!==void 0&&(U.forEach(function(X){Z.releaseProgram(X)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,X,k,z,se){U===null&&(U=Qe);let ve=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=tg(T,U,X,k,z);ue.setMaterial(k,ve);let Te=X.index,Ne=1;if(k.wireframe===!0){if(Te=H.getWireframeAttribute(X),Te===void 0)return;Ne=2}let Ze=X.drawRange,it=X.attributes.position,Ae=Ze.start*Ne,ot=(Ze.start+Ze.count)*Ne;se!==null&&(Ae=Math.max(Ae,se.start*Ne),ot=Math.min(ot,(se.start+se.count)*Ne)),Te!==null?(Ae=Math.max(Ae,0),ot=Math.min(ot,Te.count)):it!=null&&(Ae=Math.max(Ae,0),ot=Math.min(ot,it.count));let Lt=ot-Ae;if(Lt<0||Lt===1/0)return;he.setup(z,k,fe,X,Te);let ft,yt=te;if(Te!==null&&(ft=M.get(Te),yt=ne,yt.setIndex(ft)),z.isMesh)k.wireframe===!0?(ue.setLineWidth(k.wireframeLinewidth*xt()),yt.setMode(O.LINES)):yt.setMode(O.TRIANGLES);else if(z.isLine){let Ct=k.linewidth;Ct===void 0&&(Ct=1),ue.setLineWidth(Ct*xt()),z.isLineSegments?yt.setMode(O.LINES):z.isLineLoop?yt.setMode(O.LINE_LOOP):yt.setMode(O.LINE_STRIP)}else z.isPoints?yt.setMode(O.POINTS):z.isSprite&&yt.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))yt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,Pe=z._multiDrawCounts,Vt=z._multiDrawCount,Nr=Te?M.get(Te).bytesPerElement:1,Ur=Fe.get(k).currentProgram.getUniforms();for(let Bt=0;Bt<Vt;Bt++)Ur.setValue(O,"_gl_DrawID",Bt),yt.render(Ct[Bt]/Nr,Pe[Bt])}else if(z.isInstancedMesh)yt.renderInstances(Ae,Lt,z.count);else if(X.isInstancedBufferGeometry){let Ct=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Pe=Math.min(X.instanceCount,Ct);yt.renderInstances(Ae,Lt,Pe)}else yt.render(Ae,Lt)};function ed(T,U,X,k){I!==null&&T.isNodeMaterial&&I.setObject(k,T),xe===!0&&Q.setState(T,X,!1),T.transparent===!0&&T.side===Fi&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,rn(T,U,k),T.side=Er,T.needsUpdate=!0,rn(T,U,k),T.side=Fi):rn(T,U,k)}this.compile=function(T,U,X=null){X===null&&(X=T),I!==null&&I.renderStart(T,U,X),E=B.get(X),E.init(U),b.push(E),X.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Me=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,Me),xe===!0&&Q.setGlobalState(this.clippingPlanes,U),I!==null&&Se.render(E.state.shadowsArray,X,U);let k=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let se=z.material;if(se)if(Array.isArray(se))for(let ve=0;ve<se.length;ve++){let fe=se[ve];ed(fe,X,U,z),k.add(fe)}else ed(se,X,U,z),k.add(se)}),E=b.pop(),I!==null&&I.renderEnd(),k},this.compileAsync=function(T,U,X=null){let k=this.compile(T,U,X);return new Promise(z=>{function se(){if(k.forEach(function(ve){let fe=Fe.get(ve).currentProgram;(fe===void 0||fe.isReady())&&k.delete(ve)}),k.size===0){z(T);return}setTimeout(se,10)}pt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Sc=null;function Qf(T){Sc&&Sc(T)}function td(){Dr.stop()}function id(){Dr.start()}let Dr=new Om;Dr.setAnimationLoop(Qf),typeof self<"u"&&Dr.setContext(self),this.setAnimationLoop=function(T){Sc=T,Ce.setAnimationLoop(T),T===null?Dr.stop():Dr.start()},Ce.addEventListener("sessionstart",td),Ce.addEventListener("sessionend",id),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(T,U);let X=Ce.enabled===!0&&Ce.isPresenting===!0,k=D!==null&&(J===null||X)&&D.begin(R,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(U),U=Ce.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,J),E=B.get(T,b.length),E.init(U),E.state.textureUnits=Ge.getTextureUnits(),b.push(E),Re.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ce.setFromArrayCamera(U):ae.setFromProjectionMatrix(Re,ui,U.reversedDepth),Me=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,Me),w=de.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let se=R.xr.getDepthSensingMesh();se!==null&&Mc(se,U,-1/0,R.sortObjects)}Mc(T,U,0,R.sortObjects),w.finish(),I!==null&&I.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Ee,nt),tt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,tt&&N.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Q.beginShadows();let z=E.state.shadowsArray;if(Se.render(z,T,U),xe===!0&&Q.endShadows(),(k&&D.hasRenderPass())===!1){let se=w.opaque,ve=w.transmissive;if(E.setupLights(),U.isArrayCamera){let fe=U.cameras;if(ve.length>0)for(let Te=0,Ne=fe.length;Te<Ne;Te++){let Ze=fe[Te];sd(se,ve,T,Ze)}tt&&N.render(T);for(let Te=0,Ne=fe.length;Te<Ne;Te++){let Ze=fe[Te];rd(w,T,Ze,Ze.viewport)}}else ve.length>0&&sd(se,ve,T,U),tt&&N.render(T),rd(w,T,U)}J!==null&&V===0&&(Ge.updateMultisampleRenderTarget(J),Ge.updateRenderTargetMipmap(J)),k&&D.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),he.resetDefaultState(),j=-1,Y=null,b.pop(),b.length>0?(E=b[b.length-1],Ge.setTextureUnits(E.state.textureUnits),xe===!0&&Q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function Mc(T,U,X,k){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let se=U.isArrayCamera?ce:ae;if(!T.frustumCulled||T.intersectsFrustum(se)){k&&qe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);let ve=re.update(T),fe=T.material;fe.visible&&w.push(T,ve,fe,X,qe.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let se=U.isArrayCamera?ce:ae;if(!T.frustumCulled||T.intersectsFrustum(se)){let ve=re.update(T),fe=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qe.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),qe.copy(ve.boundingSphere.center)),qe.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(fe)){let Te=ve.groups;for(let Ne=0,Ze=Te.length;Ne<Ze;Ne++){let it=Te[Ne],Ae=fe[it.materialIndex];Ae&&Ae.visible&&w.push(T,ve,Ae,X,qe.z,it,U)}}else fe.visible&&w.push(T,ve,fe,X,qe.z,null,U)}}}let z=T.children;for(let se=0,ve=z.length;se<ve;se++)Mc(z[se],U,X,k)}function rd(T,U,X,k){let{opaque:z,transmissive:se,transparent:ve}=T;E.setupLightsView(X),xe===!0&&Q.setGlobalState(R.clippingPlanes,X),k&&ue.viewport(K.copy(k)),z.length>0&&wa(z,U,X),se.length>0&&wa(se,U,X),ve.length>0&&wa(ve,U,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function sd(T,U,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let it=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new ai(1,1,{generateMipmaps:!0,type:it?Ei:ei,minFilter:hr,samples:Math.max(4,mt.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let z=E.state.transmissionRenderTarget[k.id],se=k.viewport||K;z.setSize(se.z*R.transmissionResolutionScale,se.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),fe=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(z),R.getClearColor($),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),tt&&N.render(X);let Ne=R.toneMapping;R.toneMapping=Bi;let Ze=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),xe===!0&&Q.setGlobalState(R.clippingPlanes,k),wa(T,X,k),Ge.updateMultisampleRenderTarget(z),Ge.updateRenderTargetMipmap(z),pt.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ae=0,ot=U.length;Ae<ot;Ae++){let Lt=U[Ae],{object:ft,geometry:yt,material:Ct,group:Pe}=Lt;if(Ct.side===Fi&&ft.layers.test(k.layers)){let Vt=Ct.side;Ct.side=Zt,Ct.needsUpdate=!0,nd(ft,X,k,yt,Ct,Pe),Ct.side=Vt,Ct.needsUpdate=!0,it=!0}}it===!0&&(Ge.updateMultisampleRenderTarget(z),Ge.updateRenderTargetMipmap(z))}R.setRenderTarget(ve,fe,Te),R.setClearColor($,oe),Ze!==void 0&&(k.viewport=Ze),R.toneMapping=Ne}function wa(T,U,X){let k=U.isScene===!0?U.overrideMaterial:null;for(let z=0,se=T.length;z<se;z++){let ve=T[z],{object:fe,geometry:Te,group:Ne}=ve,Ze=ve.material;Ze.allowOverride===!0&&k!==null&&(Ze=k),fe.layers.test(X.layers)&&nd(fe,U,X,Te,Ze,Ne)}}function nd(T,U,X,k,z,se){I!==null&&z.isNodeMaterial&&I.setObject(T,z),T.onBeforeRender(R,U,X,k,z,se),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(R,U,X,k,T,se),z.transparent===!0&&z.side===Fi&&z.forceSinglePass===!1?(z.side=Zt,z.needsUpdate=!0,R.renderBufferDirect(X,U,k,z,T,se),z.side=Er,z.needsUpdate=!0,R.renderBufferDirect(X,U,k,z,T,se),z.side=Fi):R.renderBufferDirect(X,U,k,z,T,se),T.onAfterRender(R,U,X,k,z,se)}function ad(T){let U=0;for(let X of T)X.texture!==null&&U++;return U}function rn(T,U,X){U.isScene!==!0&&(U=Qe);let k=Fe.get(T),z=E.state.lights,se=E.state.shadowsArray,ve=z.state.version,fe=Z.getParameters(T,z.state,se,U,X,E.state.lightProbeGridArray),Te=Z.getProgramCacheKey(fe),Ne=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=C.get(T.envMap||k.environment,Ze),k.envMapRotation=k.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",St),Ne=new Map,k.programs=Ne,k.programVariants=new Map);let it=Ne.get(Te);if(it!==void 0){if(k.currentProgram===it&&k.lightsStateVersion===ve)return ld(T,fe),it}else fe.uniforms=Z.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,X,fe),T.onBeforeCompile(fe,R),it=Z.acquireProgram(fe,Te),Ne.set(Te,it),k.uniforms=fe.uniforms;let Ae=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=Q.uniform),ld(T,fe),k.needsLights=rg(T),k.lightsStateVersion=ve,k.needsLights&&(Ae.ambientLightColor.value=z.state.ambient,Ae.lightProbe.value=z.state.probe,Ae.sunLights.value=z.state.sun,Ae.sunLightShadows.value=z.state.sunShadow,Ae.directionalLights.value=z.state.directional,Ae.directionalLightShadows.value=z.state.directionalShadow,Ae.spotLights.value=z.state.spot,Ae.spotLightShadows.value=z.state.spotShadow,Ae.rectAreaLights.value=z.state.rectArea,Ae.ltc_1.value=z.state.rectAreaLTC1,Ae.ltc_2.value=z.state.rectAreaLTC2,Ae.pointLights.value=z.state.point,Ae.pointLightShadows.value=z.state.pointShadow,Ae.hemisphereLights.value=z.state.hemi,Ae.sunShadowMatrix.value=z.state.sunShadowMatrix,Ae.sunShadowCascade.value=z.state.sunShadowCascade,Ae.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ae.spotLightMatrix.value=z.state.spotLightMatrix,Ae.spotLightMap.value=z.state.spotLightMap,Ae.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=ad(E.state.lightProbeGridArray),k.currentProgram=it,k.uniformsList=null,it}function eg(T,U,X,k,z){let se=Fe.get(T),ve=se.currentProgram.id+","+k+","+z,fe=se.programVariants.get(ve);return fe===void 0?(fe=rn(T,U,X),se.programVariants.set(ve,fe)):(se.currentProgram=fe,se.uniformsList=null,se.outputColorSpace=k,se.toneMapping=z),fe}function od(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Xs.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function ld(T,U){let X=Fe.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function tg(T,U,X,k,z){U.isScene!==!0&&(U=Qe),Ge.resetTextureUnits();let se=U.fog,ve=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,fe=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ke.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ne=C.get(k.envMap||ve,Te),Ze=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,it=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ae=!!X.morphAttributes.position,ot=!!X.morphAttributes.normal,Lt=!!X.morphAttributes.color,ft=Bi;k.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ft=R.toneMapping);let yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ct=yt!==void 0?yt.length:0,Pe=Fe.get(k),Vt=E.state.lights;if(xe===!0&&(Me===!0||T!==Y)){let Mt=T===Y&&k.id===j;Q.setState(k,T,Mt)}let Nr=!1,Ur=!1;k.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Vt.state.version||z.isBatchedMesh&&Pe.batching===!1||!z.isBatchedMesh&&Pe.batching===!0||z.isBatchedMesh&&Pe.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Pe.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Pe.instancing===!1||!z.isInstancedMesh&&Pe.instancing===!0||z.isSkinnedMesh&&Pe.skinning===!1||!z.isSkinnedMesh&&Pe.skinning===!0||z.isInstancedMesh&&Pe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pe.instancingMorph===!1&&z.morphTexture!==null||Pe.envMap!==Ne||k.fog===!0&&Pe.fog!==se||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection)||Pe.vertexAlphas!==Ze||Pe.vertexTangents!==it||Pe.morphTargets!==Ae||Pe.morphNormals!==ot||Pe.morphColors!==Lt||Pe.morphTargetsCount!==Ct||Pe.numLightProbeGrids!==ad(E.state.lightProbeGridArray)?Nr=!0:(Pe.outputColorSpace!==fe||Pe.toneMapping!==ft)&&(Ur=!0):(Nr=!0,Pe.__version=k.version);let Bt=Pe.currentProgram;(Nr===!0||Ur===!0)&&(Bt=Ur===!0?eg(k,U,z,fe,ft):rn(k,U,z),I&&k.isNodeMaterial&&I.onUpdateProgram(k,Bt,Pe));let Ea=!1,gr=!1,Or=!1,rt=Bt.getUniforms(),Ft=Pe.uniforms;if(ue.useProgram(Bt.program)&&(Ea=!0,gr=!0,Or=!0),k.id!==j&&(j=k.id,gr=!0),Ea||Y!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),rt.setValue(O,"projectionMatrix",T.projectionMatrix),rt.setValue(O,"viewMatrix",T.matrixWorldInverse);let Mt=rt.map.cameraPosition;Mt!==void 0&&Mt.setValue(O,Xe.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&rt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&rt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,gr=!0,Or=!0)}if(Pe.needsLights&&(Vt.state.sunShadowMap.length>0&&rt.setValue(O,"sunShadowMap",Vt.state.sunShadowMap,Ge),Vt.state.directionalShadowMap.length>0&&rt.setValue(O,"directionalShadowMap",Vt.state.directionalShadowMap,Ge),Vt.state.spotShadowMap.length>0&&rt.setValue(O,"spotShadowMap",Vt.state.spotShadowMap,Ge),Vt.state.pointShadowMap.length>0&&rt.setValue(O,"pointShadowMap",Vt.state.pointShadowMap,Ge)),z.isSkinnedMesh){rt.setOptional(O,z,"bindMatrix"),rt.setOptional(O,z,"bindMatrixInverse");let Mt=z.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),rt.setValue(O,"boneTexture",Mt.boneTexture,Ge))}z.isBatchedMesh&&(rt.setOptional(O,z,"batchingTexture"),rt.setValue(O,"batchingTexture",z._matricesTexture,Ge),rt.setOptional(O,z,"batchingIdTexture"),rt.setValue(O,"batchingIdTexture",z._indirectTexture,Ge),rt.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&rt.setValue(O,"batchingColorTexture",z._colorsTexture,Ge));let _i=X.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&q.update(z,X,Bt),(gr||Pe.receiveShadow!==z.receiveShadow)&&(Pe.receiveShadow=z.receiveShadow,rt.setValue(O,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(Ft.envMapIntensity.value=U.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=m1()),gr){if(rt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&ig(Ft,Or),se&&k.fog===!0&&ge.refreshFogUniforms(Ft,se),ge.refreshMaterialUniforms(Ft,k,le,Le,E.state.transmissionRenderTarget[T.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Mt=x,Wt=0;for(let ji of E.state.lightProbeGridArray)ji.texture!==null&&(Mt.textures[Wt]=ji.texture,Mt.min[Wt]=ji.boundingBox.min,Mt.max[Wt]=ji.boundingBox.max,Mt.resolution[Wt]=ji.resolution,Wt++);for(let ji in Mt)Mt[ji].length=Wt;Ft.probesSH.value=Mt.textures,Ft.probesMin.value=Mt.min,Ft.probesMax.value=Mt.max,Ft.probesResolution.value=Mt.resolution}Xs.upload(O,od(Pe),Ft,Ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Xs.upload(O,od(Pe),Ft,Ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&rt.setValue(O,"center",z.center),rt.setValue(O,"modelViewMatrix",z.modelViewMatrix),rt.setValue(O,"normalMatrix",z.normalMatrix),rt.setValue(O,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let Mt=k.uniformsGroups;for(let Wt=0,ji=Mt.length;Wt<ji;Wt++){let hd=Mt[Wt];De.update(hd,Bt),De.bind(hd,Bt)}}return Bt}function ig(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function rg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,U,X){let k=Fe.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Fe.get(T.texture).__webglTexture=U,Fe.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let X=Fe.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,X=0){J=T,W=U,V=X;let k=null,z=!1,se=!1;if(T){let ve=Fe.get(T);if(ve.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),K.copy(T.viewport),we.copy(T.scissor),Ie=T.scissorTest,ue.viewport(K),ue.scissor(we),ue.setScissorTest(Ie),j=-1;return}else if(ve.__webglFramebuffer===void 0)Ge.setupRenderTarget(T);else if(ve.__hasExternalTextures)Ge.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ne=T.depthTexture;if(ve.__boundDepthTexture!==Ne){if(Ne!==null&&Fe.has(Ne)&&(T.width!==Ne.image.width||T.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(T)}}let fe=T.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(se=!0);let Te=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Te[U])?k=Te[U][X]:k=Te[U],z=!0):T.samples>0&&Ge.useMultisampledRTT(T)===!1?k=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Te)?k=Te[X]:k=Te,K.copy(T.viewport),we.copy(T.scissor),Ie=T.scissorTest}else K.copy(Oe).multiplyScalar(le).floor(),we.copy(ke).multiplyScalar(le).floor(),Ie=ie;if(X!==0&&(k=F),ue.bindFramebuffer(O.FRAMEBUFFER,k)&&ue.drawBuffers(T,k),ue.viewport(K),ue.scissor(we),ue.setScissorTest(Ie),z){let ve=Fe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,X)}else if(se){let ve=U;for(let fe=0;fe<T.textures.length;fe++){let Te=Fe.get(T.textures[fe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+fe,Te.__webglTexture,X,ve)}}else if(T!==null&&X!==0){let ve=Fe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,X)}j=-1};function cd(T){let U=Fe.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=mt.textureFormatReadable(T.format),U.__typeReadable=mt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,X,k,z,se,ve,fe=0){if(!(T&&T.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve],Array.isArray(Te)&&(Te=Te[0])),Te){ue.bindFramebuffer(O.FRAMEBUFFER,Te);try{let Ne=T.textures[fe],Ze=Ne.format,it=Ne.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let Ae=cd(Ne);if(Ae.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-k&&X>=0&&X<=T.height-z&&O.readPixels(U,X,k,z,pe.convert(Ze),pe.convert(it),se)}finally{let Ne=J!==null?Fe.get(J).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,k,z,se,ve,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve],Array.isArray(Te)&&(Te=Te[0])),Te)if(U>=0&&U<=T.width-k&&X>=0&&X<=T.height-z){ue.bindFramebuffer(O.FRAMEBUFFER,Te);let Ne=T.textures[fe],Ze=Ne.format,it=Ne.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let Ae=cd(Ne);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.bufferData(O.PIXEL_PACK_BUFFER,se.byteLength,O.STREAM_READ),O.readPixels(U,X,k,z,pe.convert(Ze),pe.convert(it),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Lt=J!==null?Fe.get(J).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,Lt);let ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sm(O,ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,se),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ot),O.deleteSync(ft),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,X=0){let k=Math.pow(2,-X),z=Math.floor(T.image.width*k),se=Math.floor(T.image.height*k),ve=U!==null?U.x:0,fe=U!==null?U.y:0;Ge.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,ve,fe,z,se),ue.unbindTexture()},this.copyTextureToTexture=function(T,U,X=null,k=null,z=0,se=0){let ve,fe,Te,Ne,Ze,it,Ae,ot,Lt,ft=T.isCompressedTexture?T.mipmaps[se]:T.image;if(X!==null)ve=X.max.x-X.min.x,fe=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,Ze=X.min.y,it=X.isBox3?X.min.z:0;else{let rt=Math.pow(2,-z);ve=Math.floor(ft.width*rt),fe=Math.floor(ft.height*rt),T.isDataArrayTexture?Te=ft.depth:T.isData3DTexture?Te=Math.floor(ft.depth*rt):Te=1,Ne=0,Ze=0,it=0}k!==null?(Ae=k.x,ot=k.y,Lt=k.z):(Ae=0,ot=0,Lt=0);let yt=pe.convert(U.format),Ct=pe.convert(U.type),Pe;U.isData3DTexture?(Ge.setTexture3D(U,0),Pe=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Pe=O.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Pe=O.TEXTURE_2D),ue.activeTexture(O.TEXTURE0),ue.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ue.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ue.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Vt=ue.getParameter(O.UNPACK_ROW_LENGTH),Nr=ue.getParameter(O.UNPACK_IMAGE_HEIGHT),Ur=ue.getParameter(O.UNPACK_SKIP_PIXELS),Bt=ue.getParameter(O.UNPACK_SKIP_ROWS),Ea=ue.getParameter(O.UNPACK_SKIP_IMAGES);ue.pixelStorei(O.UNPACK_ROW_LENGTH,ft.width),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft.height),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,Ne),ue.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,it);let gr=T.isDataArrayTexture||T.isData3DTexture,Or=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let rt=Fe.get(T),Ft=Fe.get(U),_i=Fe.get(rt.__renderTarget),Mt=Fe.get(Ft.__renderTarget);ue.bindFramebuffer(O.READ_FRAMEBUFFER,_i.__webglFramebuffer),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Wt=0;Wt<Te;Wt++)gr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,z,it+Wt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,se,Lt+Wt)),O.blitFramebuffer(Ne,Ze,Ne+ve,Ze+fe,Ae,ot,Ae+ve,ot+fe,O.DEPTH_BUFFER_BIT,O.NEAREST);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Fe.has(T)){let rt=Fe.get(T),Ft=Fe.get(U);ue.bindFramebuffer(O.READ_FRAMEBUFFER,P),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let _i=0;_i<Te;_i++)gr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rt.__webglTexture,z,it+_i):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rt.__webglTexture,z),Or?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.__webglTexture,se,Lt+_i):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ft.__webglTexture,se),z!==0?O.blitFramebuffer(Ne,Ze,Ne+ve,Ze+fe,Ae,ot,Ae+ve,ot+fe,O.COLOR_BUFFER_BIT,O.NEAREST):Or?O.copyTexSubImage3D(Pe,se,Ae,ot,Lt+_i,Ne,Ze,ve,fe):O.copyTexSubImage2D(Pe,se,Ae,ot,Ne,Ze,ve,fe);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Or?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Pe,se,Ae,ot,Lt,ve,fe,Te,yt,Ct,ft.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,se,Ae,ot,Lt,ve,fe,Te,yt,ft.data):O.texSubImage3D(Pe,se,Ae,ot,Lt,ve,fe,Te,yt,Ct,ft):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,se,Ae,ot,ve,fe,yt,Ct,ft.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,se,Ae,ot,ft.width,ft.height,yt,ft.data):O.texSubImage2D(O.TEXTURE_2D,se,Ae,ot,ve,fe,yt,Ct,ft);ue.pixelStorei(O.UNPACK_ROW_LENGTH,Vt),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nr),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,Ur),ue.pixelStorei(O.UNPACK_SKIP_ROWS,Bt),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,Ea),se===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Pe),ue.unbindTexture()},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&Ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ge.setTextureCube(T,0):T.isData3DTexture?Ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ge.setTexture2DArray(T,0):Ge.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){W=0,V=0,J=null,ue.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var ef=[["#cbff48","#638e18","#efffc4"],["#fa6550","#a82535","#fff0ca"],["#48cfff","#2160bf","#cff5ff"],["#ffbd42","#b86313","#322538"]],tf=[["#91d5ff","#255687","#ecfaff"],["#ffa448","#8e3924","#fff0cb"],["#f6e8d0","#827664","#342c50"],["#e3b2fc","#6f429e","#fff2ff"]],qm=new Path2D(`M 0 ${Li} Q -31 -259 -84 -248 Q -95 -244 -95 -231
  L -90 -191 Q -81 -190 -71 -200 Q -45 -205 -19 -213 H 19 Q 45 -205 71 -200
  Q 81 -190 90 -191 L 95 -231 Q 95 -244 84 -248 Q 31 -259 0 ${Li} Z`),Ym=new Path2D("M 0 -255 Q -13 -252 -14 -226 L -17 -142 Q -18 -101 -31 -66 L -37 -8 Q -39 31 -32 63 Q -20 98 -16 142 L -11 209 H 11 L 16 142 Q 20 98 32 63 Q 39 31 37 -8 L 31 -66 Q 18 -101 17 -142 L 14 -226 Q 13 -252 0 -255 Z"),$m=new Path2D("M -23 -40 Q -70 -42 -80 2 Q -87 35 -83 83 L -72 148 Q -65 168 -45 182 L -46 222 H 46 L 45 182 Q 65 168 72 148 L 83 83 Q 87 35 80 2 Q 70 -42 23 -40 Z"),f1=new Path2D("M 28 -19 Q 59 -15 75 4 Q 83 22 75 60 Q 68 100 48 124 Q 42 129 25 139 L 18 105 Q 34 71 33 33 Z"),Zm=new Path2D("M -35 67 Q -45 45 -35 17 Q -24 -2 0 -24 Q 24 -2 35 17 Q 45 45 35 67 M 0 -24 L 0 -52"),Jm=new Path2D(`M -57 ${Pi-2} Q 0 ${Pi+2} 57 ${Pi-2} L 59 223
  Q 30 217 0 220 Q -30 217 -59 223 Z`),g1=new Path2D("M -86 -224 Q -56 -216 -18 -232 H 18 Q 56 -216 86 -224 L 87 -207 Q 62 -213 19 -218 H -19 Q -62 -213 -87 -207 Z"),v1=new Path2D("M -87 -239 Q -50 -247 -21 -252 M 21 -252 Q 50 -247 87 -239"),_1=new Path2D("M 38 -12 Q 67 -8 75 6 Q 63 18 43 14 Q 39 8 38 -12 Z"),y1=new Path2D("M 43 22 Q 69 20 73 24 Q 70 56 60 77"),x1=new Path2D("M -4 -246 H 4 L 8 -118 L 5 -87 H -5 L -8 -118 Z"),S1=new Path2D("M 0 -21 Q 30 -9 32 23 Q 36 42 27 66 H -27 Q -36 42 -32 23 Q -30 -9 0 -21 Z"),M1=new Path2D("M -10 102 Q 0 118 10 102 M 0 117 V 169"),b1=new Path2D("M -55 231 Q 0 222 55 231"),qs=(r,e)=>(e?tf:ef)[r][0];function rc(r,e,t,i,s){r.beginPath(),s===0?(r.moveTo(e,t-i),r.lineTo(e+i,t),r.lineTo(e,t+i),r.lineTo(e-i,t),r.closePath()):r.arc(e,t,i,0,Xt),r.fill()}function Jr(r,e,t,i,s,n,a){r.fillStyle=e,r.beginPath(),r.roundRect(t,i,s,n,a),r.fill()}function Km(r,e,t,i){let{x:s,y:n,width:a,diameter:o}=e;r.save(),r.translate(t*s,n),r.rotate(i),Jr(r,"#10151a",-a/2,-o/2,a,o,8);let l=r.createLinearGradient(-a/2,0,a/2,0);l.addColorStop(0,"#13171c"),l.addColorStop(.35,"#353d44"),l.addColorStop(.62,"#252d34"),l.addColorStop(1,"#11171d"),Jr(r,l,-a/2+1,-o/2+1,a-2,o-2,8),r.fillStyle="#69666b",r.fillRect(t*(a/2-3)-1,-18,2,36),r.restore()}function Qm(r,e,t,i){r.strokeStyle="#738088",r.lineWidth=3.2;for(let s of[-1,1]){let n=s*(e.x-e.width/2+2);r.beginPath(),r.moveTo(s*t,i-28),r.lineTo(n,e.y),r.lineTo(s*t,i+27),r.moveTo(n,e.y+11),r.lineTo(s*t,i+41),r.stroke()}}function uu(r,e,t=0,i=!1){let[s,n,a]=(i?tf:ef)[t];r.save(),r.translate(e.x,e.y),r.rotate(e.angle+Math.PI/2),r.scale(Qt,Qt),r.fillStyle="#050a12a4",r.beginPath(),r.ellipse(9,8,77,247,-.022,0,Xt),r.fill(),r.fillStyle="#1b232b",r.fill($m),r.strokeStyle="#87a1af68",r.lineWidth=2,r.stroke($m),Qm(r,ii,15,ii.y),Qm(r,ci,16,ci.y);for(let l of[-1,1])Km(r,ii,l,e.steer*.41),Km(r,ci,l,0);r.fillStyle=s,r.fill(qm),r.strokeStyle="#17232e",r.lineWidth=2,r.stroke(qm),r.fillStyle="#15232d",r.fill(g1),r.strokeStyle=a,r.lineWidth=2,r.stroke(v1);let o=r.createLinearGradient(-38,0,38,0);o.addColorStop(0,n),o.addColorStop(.28,s),o.addColorStop(.52,s),o.addColorStop(1,n),r.fillStyle=o,r.fill(Ym),r.strokeStyle="#13232f",r.lineWidth=2.2,r.stroke(Ym);for(let l of[-1,1]){r.save(),r.scale(l,1);let c=r.createLinearGradient(23,0,80,0);c.addColorStop(0,n),c.addColorStop(.52,s),c.addColorStop(1,n),r.fillStyle=c,r.fill(f1),r.fillStyle="#101a25",r.fill(_1),r.strokeStyle="#ffffff71",r.lineWidth=2.8,r.stroke(y1),Jr(r,s,49,-30,20,7,3),r.restore()}r.fillStyle=a,r.fill(x1),r.fillStyle="#111c27",r.fill(S1),Jr(r,a,-13.5,23,27,33,13),Jr(r,"#18313f",-12.5,23,25,11,5),r.strokeStyle="#182a34",r.lineWidth=7,r.stroke(Zm),r.strokeStyle="#bac5cb",r.lineWidth=2.1,r.stroke(Zm),Jr(r,"#1a2631",-12,72,24,23,9),r.strokeStyle=a,r.lineWidth=3,r.stroke(M1),r.fillStyle=a,rc(r,0,-170,6,t),Jr(r,e.braking?"#ff6745":"#9a373a",-8,211,16,5,2),r.fillStyle=n,r.fill(Jm),r.strokeStyle="#14232a",r.lineWidth=2,r.stroke(Jm),r.strokeStyle=s,r.lineWidth=5,r.stroke(b1),r.restore()}var gi=new li({color:"#748da3",roughness:.48}),sc=new li({color:"#becbd5",roughness:.34,metalness:.28}),T1=new li({roughness:.9,vertexColors:!0}),w1=new Ve("#242a2e"),E1=new Ve("#333b41"),rf=new li({color:"#42586d",roughness:.7}),A1=new or(1,1,1),sf=new lr(1,1,1,8),C1=new L(0,1,0);function Gi(r,e,t,i,s,n,a,o){let l=new At(A1,e);return l.position.set(t,i,s),l.scale.set(n,a,o),r.add(l),l}var R1=new L;function nf(r,e,t,i){let s=R1.subVectors(t,e);r.position.copy(e).lerp(t,.5),r.scale.set(i,s.length(),i),r.quaternion.setFromUnitVectors(C1,s.normalize())}function Cr(r,e,t,i,s){let n=new At(sf,e);return nf(n,new L(...t),new L(...i),s),r.add(n),n}function ua(r,e,t,i=0){let s=new vt,n=[],a=[];for(let[l,c,h,p]of e){let u=h+.65*(p-h);n.push(i-c*.74,h,l,i+c*.74,h,l,i+c,u,l,i+c*.61,p,l,i-c*.61,p,l,i-c,u,l)}let o=(e.length-1)*6;for(let l=0;l<o;l+=6)for(let c=0;c<6;c++){let h=l+c,p=l+(c+1)%6;a.push(h,p,p+6,h,p+6,h+6)}for(let l=1;l<5;l++)a.push(0,l+1,l,o,o+l,o+l+1);s.setAttribute("position",new Ue(n,3)),s.setIndex(a),s.computeVertexNormals(),r.add(new At(s,t))}function af({width:r,diameter:e}){let t=e/2,i=r/2,s=new Os([new ee(18,-i),new ee(t-6,-i),new ee(t-1,-i+4),new ee(t,-i+7),new ee(t,i-7),new ee(t-1,i-4),new ee(t-6,i),new ee(18,i)],72),n=8,a=[];for(let o=0;o<s.attributes.position.count;o++){let l=Math.floor(o/n),c=o%n,p=(c===3||c===4)&&l%9===0?E1:w1;a.push(p.r,p.g,p.b)}return s.setAttribute("color",new Ue(a,3)),s.rotateZ(Math.PI/2),s}var L1=af(ii),P1=af(ci);function of(r){let e=new bi;e.scale.setScalar(Qt);let t=new li({color:qs(r,!1),roughness:.36});ua(e,[[-63,56,9,14],[-1,86,9,15],[86,83,9,15],[170,53,9,15],[228,46,9,16]],gi),ua(e,[[Li,4,17,26],[-218,13,17,34],[-128,16,23,48],[-47,31,16,60],[-12,37,15,65],[62,36,15,64],[124,25,16,52],[211,13,17,42],[230,11,17,31]],t),ua(e,[[58,12,54,81],[77,14,53,103],[105,13,45,93],[155,9,35,67],[207,7,31,48]],t),ua(e,[[-15,12,62,65],[7,25,62,66],[50,25,62,67],[65,16,62,69]],rf),Gi(e,t,0,14,-242,182,6,32),Gi(e,gi,0,22,-236,177,6,24).rotation.x=.18,Gi(e,t,0,108,Pi-19,111,6,38).rotation.x=-.12,Gi(e,t,0,98,250,111,5,28).rotation.x=-.16,Gi(e,gi,0,17,234,84,11,24);let i=new li({color:"#a62c34",emissive:"#ff373c"});Gi(e,i,0,30,246,14,10,4);let s=new Ds([[-33,61,58],[-35,82,26],[-26,87,2],[0,86,-15],[26,87,2],[35,82,26],[33,61,58]].map(c=>new L(...c)));e.add(new At(new Fs(s,24,3.9,8),gi)),Cr(e,gi,[0,59,-43],[0,86,-15],3.6);let n=[];for(let c of[-1,1]){ua(e,[[-20,10,22,38],[6,26,15,53],[58,26,15,51],[121,18,15,35],[152,6,15,27]],t,52*c),Gi(e,rf,54*c,36,-10,22,9,4),Gi(e,gi,47*c,71,-14,14,5,8),Cr(e,gi,[30*c,56,-17],[43*c,71,-14],2),Gi(e,gi,92*c,23,-237,5,25,47),Gi(e,gi,58*c,94,242,5,39,43),Cr(e,gi,[10*c,31,222],[15*c,104,243],3.3);for(let[h,p]of[[ii,L1],[ci,P1]]){let u=h.diameter/2,d=new bi,g=new bi;g.position.set(c*h.x,u,h.y),d.add(new At(p,T1));let y=new At(sf,gi);y.rotation.z=Math.PI/2,y.scale.set(18,h.width-1,18),d.add(y),Cr(d,sc,[0,0,0],[c*(h.width/2+1),0,0],5);for(let S=0;S<5;S++){let x=S*Math.PI*2/5,w=c*h.width/2;Cr(d,sc,[w,0,0],[w,16*Math.cos(x),16*Math.sin(x)],1.65)}let f=-c*(h.width/2+5);Cr(g,sc,[f,0,0],[0,0,0],5.2),Cr(g,gi,[f,-10,0],[f,11,0],4.5),g.add(d),e.add(g);let m=c*h.x+f,_=[[[c*14,32,h.y-29],8,3.2],[[c*14,28,h.y+32],-5,3.2],[[c*13,25,h.y+5],-6,2.4]].map(([S,x,w])=>({anchor:new L(...S),end:new L(f,x,0),bar:Cr(e,sc,S,[m,u+x,h.y],w),radius:w}));n.push({pivot:g,wheel:d,links:_,radius:u*Qt,front:h===ii})}}let a=new L,o=new L(0,1,0);function l(c,h,p=0){e.position.set(c.x,0,c.y),e.rotation.y=-c.angle-Math.PI/2,t.color.set(qs(r,h));for(let{pivot:u,wheel:d,links:g,radius:y,front:f}of n){if(f){u.rotation.y=-(c.steer??0)*.41;for(let{bar:m,anchor:_,end:S,radius:x}of g)a.copy(S).applyAxisAngle(o,u.rotation.y).add(u.position),nf(m,_,a,x)}d.rotation.x=(d.rotation.x-(c.speed??0)*p/y)%(2*Math.PI)}i.emissiveIntensity=c.braking?1.5:.25}return{model:e,applyPose:l}}var du=(r,e,t,i)=>r+(e-r)*(1-Math.exp(-t/i)),lf=(r,e,t)=>Math.max(e,Math.min(t,r)),I1=104*Math.PI/180,D1=(r,e)=>Math.atan2(Math.sin(r-e),Math.cos(r-e));function pu(r,{maxOrbit:e=I1,bendGain:t=1.3}={}){let i=r.angle,s=0,n=r.x,a=r.y;function o(c){({x:n,y:a,angle:i}=c),s=0}function l(c,h,p,u){n=du(n,c.x,u,.055),a=du(a,c.y,u,.055),i+=D1(c.angle,i)*(1-Math.exp(-u/.13));let d=lf(h,-1,1),g=d*e+p*t*(1-Math.abs(d)),y=du(0,g-s,u,.25);return s+=lf(y,-3.2*u,3.2*u),{x:n,y:a,angle:i,orbit:s,profile:Math.abs(s)/e}}return{update:l,reset:o}}var N1=12*Math.PI/180,mu=35,U1=2*Math.tan(mu*Math.PI/360),cf=23,O1=Math.tan(23*Math.PI/180),F1=[21,30].map(r=>Math.tan(r*Math.PI/180)),B1={fixed:{ahead:18,anchor:[.5,.47]},oblique:{ahead:10,anchor:[.5,.48]},follow:{ahead:24,anchor:[.5,.54]},highChase:{ahead:15,speedLook:.02,maxAhead:23,anchor:[.5,.51],tilt:18*Math.PI/180,distance:185,minDistance:165,fov:40,portraitFov:55}};function hf(r,e,t){let i=r.sample(e+t).angle-r.sample(e-t).angle,s=Math.atan2(Math.sin(i),Math.cos(i));return Math.max(-.55,Math.min(.55,s*.85))}function uf({cockpitHeight:r=12,cockpitSetback:e=4,rearCockpit:t=!1}={}){let i=new Xr(-1,1,1,-1,.1,6e3);i.up.set(0,0,-1);let s=new qt(mu,1,.1,6e3),n=new L,a=new L;function o(l,c,h,{width:p,height:u},d){let g=d.scale??1,y=Math.cos(c.angle),f=Math.sin(c.angle),m=c.angle+(d.chaseOffset??0),_=Math.cos(m),S=Math.sin(m);if(l==="cockpit"){let W=p/u,V=Math.max(.4,.57/W);s.aspect=W,s.fov=360/Math.PI*Math.atan(V),s.clearViewOffset(),s.position.set(c.x-(t?_:y)*e,r,c.y-(t?S:f)*e);let J=t?e*1.35:100;return s.lookAt(a.set(c.x+y*J,1,c.y+f*J)),s.updateMatrixWorld(),s}if(l==="lowChase"){let W=108/Math.sqrt(g),V=p/u,[J,j]=F1,Y=Math.min(j/V,Math.max(J/V,O1));s.fov=360/Math.PI*Math.atan(Y),s.position.set(c.x-_*W,cf,c.y-S*W),s.lookAt(a.set(c.x,s.position.y,c.y));let we=.58-(cf-5)/(2*W*Y);return s.setViewOffset(p,u,0,u*(.5-we),p,u),s.updateMatrixWorld(),s}let x=B1[l],w=u>p,E=g*(d.roadWidth?Math.min(p*.74,u*.78,520)/d.roadWidth:Math.min(1.65,Math.max(.6,w?p/475:u/560))),v=d.lookAhead??Math.min(x.ahead+c.speed*(x.speedLook??.04),u*.21/E,x.maxAhead??1/0),b=d.lookAt?.(v)??{x:h.x+y*v,y:h.y+f*v},[D,R]=(w?d.portrait:d.landscape)??x.anchor,A=p/(2*E),I=u/(2*E);if(l==="fixed"){i.left=-A,i.right=A,i.top=I,i.bottom=-I;let W=b.x+(.5-D)*2*A,V=b.y+(.5-R)*2*I;return i.position.set(W,600,V),i.lookAt(W,0,V),i.updateProjectionMatrix(),i.updateMatrixWorld(),i}let F=x.distance?Math.max(x.minDistance,x.distance/Math.sqrt(g)):2*I/U1,P=x.tilt??N1,G=F*Math.sin(P);return a.set(c.x,3,c.y),s.position.set(c.x-_*G,a.y+F*Math.cos(P),c.y-S*G),s.lookAt(a),s.updateMatrixWorld(),s.aspect=p/u,s.fov=(w?x.portraitFov:x.fov)??mu,s.clearViewOffset(),n.set(b.x,0,b.y).project(s),s.setViewOffset(p,u,(.5+n.x/2-D)*p,(.5-n.y/2-R)*u,p,u),s}return{frame:o}}function z1(r,e,t,i,s){let a=i.width+840,o=i.height+420*2,l=Math.min(1,e.capabilities.maxTextureSize/Math.max(a,o)),c=r.createElement("canvas");c.width=Math.floor(a*l),c.height=Math.floor(o*l);let h=c.getContext("2d",{alpha:!1});h.setTransform(c.width/a,0,0,c.height/o,420*c.width/a,420*c.height/o),hn(h,{route:t,obstacles:{...s,trees:[]}}).drawGround({left:-420,right:i.width+420,top:-420,bottom:i.height+420});let p=new Ps(c);p.colorSpace=jt,p.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy());let u=new At(new cr(a,o),new Vr({map:p}));return u.rotation.x=-Math.PI/2,u.position.set(i.width/2,0,i.height/2),u}function k1(r){let e=new Rs(new lr(.7,1,1,6),new li({color:"#574931"}),r.length),t=new Rs(new Us(1,1),new li({roughness:1}),r.length),i=["#36613c","#48734a","#345c40"].map(n=>new Ve(n)),s=new It;return r.forEach(({x:n,y:a,r:o,tone:l},c)=>{s.position.set(n,o*.38,a),s.scale.set(o*.13,o*.76,o*.13),s.updateMatrix(),e.setMatrixAt(c,s.matrix),s.position.y=o*1.12,s.scale.set(o*.91,o,o*.91),s.updateMatrix(),t.setMatrixAt(c,s.matrix),t.setColorAt(c,i[l])}),[e,t]}function G1(r){let e=r.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,8,32,32,32);return i.addColorStop(0,"#102021b8"),i.addColorStop(.52,"#1020217a"),i.addColorStop(1,"#10202100"),t.fillStyle=i,t.fillRect(0,0,64,64),new Vr({map:new Ps(e),transparent:!0,depthWrite:!1})}function H1(){let r=[];for(let e=0;e<5;e++){let t=e*Math.PI*.4,i=Math.cos(t),s=Math.sin(t);r.push(new L(i*.44,0,s*.44),new L(i,0,s))}return new Un(new vt().setFromPoints(r),new Ls({color:"#ffe5ae",transparent:!0}))}function df(r,{route:e,dimensions:t,obstacles:i,mode:s="follow"}){let n=r.ownerDocument,a=r.getContext("webgl2",{alpha:!1,antialias:!0});if(!a)return;let o=new ec({canvas:r,context:a,antialias:!0});o.setPixelRatio(1);let l=new Rn,c=new Ve("#426740"),h=new Cn("#c4dded",210,620),p=[],u;function d({route:R,dimensions:A,obstacles:I}){u=R;for(let F of p)l.remove(F),F.geometry.dispose(),F.material.map?.dispose(),F.material.dispose(),F.dispose?.();p=[z1(n,o,R,A,I),...k1(I.trees)],l.add(...p)}d({route:e,dimensions:t,obstacles:i}),l.add(new Jn("#f0f6ff","#929982",1.65));let g=new Kn("#fff6de",1.5);g.position.set(-350,720,-270),l.add(g);let y=new cr(qi.width*Qt*1.55,qi.length*Qt*1.13);y.rotateX(-Math.PI/2);let f=G1(n),m=Array.from({length:4},(R,A)=>{let{model:I,applyPose:F}=of(A),P=new At(y,f);return l.add(I,P),{model:I,applyPose:F,shadow:P}}),_=H1();l.add(_);let S=uf(),x={width:0,height:0},w,E;function v(R=r.clientWidth,A=r.clientHeight){if(x={width:R,height:A},!R||!A)return;let I=Math.min(2,r.ownerDocument.defaultView.devicePixelRatio||1),F=Math.round(R*I),P=Math.round(A*I);(r.width!==F||r.height!==P)&&o.setSize(F,P,!1)}function b(R){s=R;let A=s==="lowChase"||s==="cockpit";l.background=A?h.color:c,l.fog=A?h:null}b(s);function D({player:R,opponents:A,target:I=R,framing:F={},cvd:P=!1,impact:G,dt:W=0,distance:V}){if(!x.width||!x.height||a.isContextLost())return;for(let[Y,{model:K,applyPose:we,shadow:Ie}]of m.entries()){let $=Y===0?R:A[Y-1];K.visible=Ie.visible=!!$,$&&(we($,P,W),Ie.position.set($.x,.1,$.y),Ie.rotation.y=K.rotation.y)}_.visible=(G?.remaining??0)>0,_.visible&&(_.position.set(G.x,1.2,G.y),_.scale.setScalar(4+19*(1-G.remaining)),_.material.opacity=G.remaining),w!==R&&(w=R,E=pu(R,{maxOrbit:.55,bendGain:1}));let J=V===void 0?0:hf(u,V,54),{orbit:j}=E.update(R,0,J,W);o.render(l,S.frame(s,R,I,x,{...F,chaseOffset:j}))}return{canvas:r,resize:v,setMode:b,setCourse:d,render:D}}var fu={it:{title:"Guida passo passo",cardTitle:"Guida \xABprima volta\xBB",step:"Passo",back:"Indietro",next:"Avanti",options:"Le opzioni (tocca per vedere perch\xE9)",doIt:"Cosa fare",dontIt:"Cosa non fare",calc:"Il conto, passo per passo",questions:"Domande",verdict:{yes:"S\xEC",no:"No",maybe:"Dipende"},thumbUp:"Utile: ho capito",thumbDown:"Non chiaro",close:"Chiudi la guida",ratings:"Valutazioni della guida",ratingsTitle:"Come \xE8 andata la guida",ratingsNone:"Ancora nessun voto: usa i pollici nei passi della guida.",ratingsHint:"Su = utile, gi\xF9 = non chiaro. I voti restano su questo dispositivo.",copy:"Copia il riepilogo",copied:"Copiato",clear:"Azzera i voti",hideRatings:"Torna alla guida",menuLabel:"Prima volta: guidami",menuHint:"Ti guido a ogni mossa, spiegando le opzioni e i conti.",tourMenuHint:"Ti accompagno nel primo giro: ti dico cosa fare e aspetto che lo faccia tu.",tourButton:"Guida prima partita",learningButton:"Disattiva o attiva l\u2019apprendimento",indirectButton:"Disattiva o attiva l\u2019apprendimento indiretto",indirectMenuLabel:"Apprendimento indiretto",indirectMenuHint:"Se fai fatica, il compagno ti suggerisce la mossa giusta senza dirlo apertamente. Accende il compagno.",tourStep:(r,e)=>`Passo ${r} di ${e}`,tourWaiting:"Aspetto che lo faccia tu\u2026",tourSkip:"Salta questo passo",tourNext:"Ho capito"},en:{title:"Step-by-step guide",cardTitle:"First-time guide",step:"Step",back:"Back",next:"Next",options:"The options (tap to see why)",doIt:"What to do",dontIt:"What not to do",calc:"The calculation, step by step",questions:"Questions",verdict:{yes:"Yes",no:"No",maybe:"It depends"},thumbUp:"Helpful: I understood",thumbDown:"Not clear",close:"Close the guide",ratings:"Guide ratings",ratingsTitle:"How the guide went",ratingsNone:"No votes yet: use the thumbs in the guide steps.",ratingsHint:"Up = helpful, down = not clear. Votes stay on this device.",copy:"Copy the summary",copied:"Copied",clear:"Clear the votes",hideRatings:"Back to the guide",menuLabel:"First time: guide me",menuHint:"I guide you at every move, explaining the options and the calculations.",tourMenuHint:"I walk you through your first round: I tell you what to do and wait for you to do it.",tourButton:"First-game guide",learningButton:"Turn learning mode off or on",indirectButton:"Turn indirect learning off or on",indirectMenuLabel:"Indirect learning",indirectMenuHint:"If you struggle, your buddy hints at the best move without saying so outright. Turns the buddy on.",tourStep:(r,e)=>`Step ${r} of ${e}`,tourWaiting:"Waiting for you to do it\u2026",tourSkip:"Skip this step",tourNext:"Got it"}};var Ci=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);var ff=r=>r.get("played","false")==="true",gu=r=>r.set("played",!0),vu=r=>r.get("guided",ff(r)?"false":"true")==="true";var da=class{constructor({labels:e,isOn:t,onToggle:i,isAvailable:s=()=>!0,attr:n="data-tour-open",labelKey:a="tourButton"}){this.labels=e,this.isOn=t,this.isAvailable=s,this.attr=n,this.labelKey=a,document.addEventListener("click",o=>{o.target.closest(`[${n}]`)&&i()}),new MutationObserver(()=>this.refresh()).observe(document.body,{childList:!0,subtree:!0}),this.refresh()}refresh(){let e=this.labels()[this.labelKey],t=String(this.isOn()),i=!this.isAvailable();for(let s of document.querySelectorAll(`[${this.attr}]`))s.getAttribute("aria-label")!==e&&(s.setAttribute("aria-label",e),s.setAttribute("title",e)),s.getAttribute("aria-pressed")!==t&&s.setAttribute("aria-pressed",t),s.hidden!==i&&(s.hidden=i)}};function _u(r){let e=r.badge?`<small class="pause__badge">${Ci(r.badge)}</small>`:"",t=r.picture?`<div class="pause__pic" aria-hidden="true">${r.picture}</div>`:"",i=r.buttons.map(s=>`<button type="button" class="btn${s.primary?" btn--primary":""} pause__btn" data-pause="${Ci(s.id)}">${Ci(s.label)}</button>`).join("");return`<div class="pause__card" role="dialog" aria-modal="true" aria-labelledby="pauseTitle">
      <div class="pause__body">${t}<div class="pause__words">
        <h2 class="pause__title" id="pauseTitle">${Ci(r.title)}</h2>${e}
        <p class="pause__text">${Ci(r.text)}</p></div></div>
      <div class="pause__actions">${i}</div></div>`}var q1=350,pa=class{#e;#t=null;#r=0;constructor(e=document.body){this.#e=document.createElement("div"),this.#e.className="pause",this.#e.hidden=!0,e.append(this.#e),this.#e.addEventListener("click",t=>{let i=t.target.closest("[data-pause]")?.dataset.pause;if(!i||performance.now()-this.#r<q1)return;let s=this.#t;this.hide(),s?.(i)})}get open(){return!this.#e.hidden}show({onChoice:e,...t}){this.#t=e??null,this.#e.innerHTML=_u(t),this.#e.hidden=!1,this.#r=performance.now(),this.#e.querySelector(".btn--primary, [data-pause]")?.focus({preventScroll:!0})}hide(){this.#t=null,this.#e.hidden=!0,this.#e.innerHTML=""}};var ma=class{#e=[];#t=-1;constructor({onChange:e=()=>{}}={}){this.onChange=e}get active(){return this.#t>=0}get step(){return this.active?this.#e[this.#t]:null}get position(){if(!this.active)return{n:0,of:0};let e=this.#e.filter((t,i)=>!t.live&&(i===this.#t||this.#r(t)));return{n:e.indexOf(this.step)+1,of:e.length}}#r(e){return!e.when||e.when()!==!1}start(e){this.#e=e,this.#t=-1,this.#i(0,"start")}setSteps(e){if(!this.active)return;let t=this.step.id,i=e.findIndex(s=>s.id===t);if(this.#e=e,i<0)return this.stop();this.#t=i,this.onChange(this.step,"steps")}event(e,t){let i=this.step;return!i||![].concat(i.await??[]).includes(e)||i.accept&&!i.accept(t)?!1:(this.#i(this.#t+1,"next"),!0)}next(){return!this.active||this.step.await?!1:(this.#i(this.#t+1,"next"),!0)}skip(){return this.active?(this.#i(this.#t+1,"skip"),!0):!1}stop(){this.active&&(this.#t=-1,this.onChange(null,"stop"))}#i(e,t){let i=e;for(;i<this.#e.length&&!this.#r(this.#e[i]);)i++;if(i>=this.#e.length){let s=this.active;this.#t=-1,s&&this.onChange(null,"done");return}this.#t=i,this.onChange(this.step,t)}};function yu(r,e,t){let s=!!r.await?`<p class="tour__wait" role="status">${t.tourWaiting}</p>
       <button type="button" class="guide__link" data-tour="skip">${t.tourSkip}</button>`:`<button type="button" class="btn btn--primary" data-tour="next">${t.tourNext}</button>`;return`<header class="guide__head"><h2 class="guide__title">${Ci(r.title??t.cardTitle)}
      <span class="guide__badge">${t.tourStep(e.n,e.of)}</span></h2>
      <button type="button" class="guide__link" data-tour="stop">${t.close}</button></header>
    <p class="guide__text">${Ci(r.text)}</p>
    <div class="guide__actions tour__actions">${s}</div>`}var Y1=6;function gf(r,e=Y1){let t=r.filter(o=>o&&o.width>0&&o.height>0);if(!t.length)return null;let i=Math.min(...t.map(o=>o.left))-e,s=Math.min(...t.map(o=>o.top))-e,n=Math.max(...t.map(o=>o.right))+e,a=Math.max(...t.map(o=>o.bottom))+e;return{left:i,top:s,width:n-i,height:a-s}}var fa=class{#e;#t;#r=0;#i="";constructor(e,{labels:t,onRequest:i=()=>{},onChange:s=()=>{},pause:n=null}){this.#e=e,this.labels=t,this.pause=n,this.onRequest=i,this.tour=new ma({onChange:(a,o)=>{this.#s(),s(a,o)}}),this.#t=document.createElement("div"),this.#t.className="tour-ring",this.#t.setAttribute("aria-hidden","true"),this.#t.style.display="none",document.body.append(this.#t),e.addEventListener("click",a=>{let o=a.target.closest("[data-tour]")?.dataset.tour;o==="next"?this.tour.next():o==="skip"?this.tour.skip():o==="stop"&&this.tour.stop()}),this.flag=new da({labels:t,isOn:()=>this.tour.active,onToggle:()=>this.tour.active?this.tour.stop():this.onRequest()})}get active(){return this.tour.active}get step(){return this.tour.step}start(e){this.tour.start(e)}setSteps(e){this.tour.setSteps(e)}event(e,t){return this.tour.event(e,t)}stop(){this.tour.stop()}label(){this.flag.refresh()}relabel(){this.label(),this.#s()}#s(){let e=this.tour.step;if(this.pause)return this.#n(e);this.#e.hidden=!e,e?this.#e.innerHTML=yu(e,this.tour.position,this.labels()):this.#e.innerHTML="",document.documentElement.classList.toggle("tour-on",!!e),this.label(),this.#a()}#n(e){if(this.#e.hidden=!0,this.label(),!e||e.live)return this.pause.hide();let t=this.labels(),{n:i,of:s}=this.tour.position;this.pause.show({title:e.title??t.cardTitle,text:e.text,picture:e.picture,badge:t.tourStep(i,s),buttons:[{id:"next",label:e.cta??t.next,primary:!0},{id:"stop",label:t.close}],onChoice:n=>n==="next"?this.tour.next():this.tour.stop()})}#a(){if(this.#r)return;let e=()=>{this.#o(),this.#r=this.tour.active?requestAnimationFrame(e):0};e()}#o(){let e=this.tour.step,i=(e?[].concat(e.target??[]):[]).flatMap(o=>[...document.querySelectorAll(o)]).filter(o=>!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()),s=gf(i),n=s?`${s.left}|${s.top}|${s.width}|${s.height}`:"";if(n===this.#i)return;this.#i=n;let a=this.#t.style;if(!s){a.display="none";return}Object.assign(a,{display:"block",left:`${s.left}px`,top:`${s.top}px`,width:`${s.width}px`,height:`${s.height}px`})}};var vf=()=>{let r=globalThis.document?.documentElement?.dataset?.version??"";return/^\d+\.\d+\.\d+$/.test(r)?r:""},ga=()=>{let r=vf();return r?`<p class="app-version">v${r}</p>`:""};var xu=on.slice(2);function _f(r,e,t,i){r.innerHTML=`
    <div class="panel">
      <div class="menu-heading">
        <h1 id="panel-title">PB Valle Verde <em>GP</em></h1>
        <div class="tools">
          <button id="hintBtn" class="icon-button" type="button" data-label="hint"><span aria-hidden="true">?</span></button>
          <button class="manual-open icon-button" data-manual type="button"></button>
          <button class="usab-open icon-button" data-usability data-label="usability" type="button">Aa</button>
        </div>
      </div>
      <p id="panel-label" class="eyebrow" data-text="course"></p>
      <p id="result" class="result" hidden></p>
      <div class="choices" id="event-choices" role="group" data-label="event">
        <button type="button" data-event="time" data-text="trial"></button>
        <button type="button" data-event="race" data-text="race"></button>
      </div>
      <label id="circuit-field" class="field"><span data-text="selectCircuit"></span>
        <select id="circuit-select"></select>
      </label>
      <div class="menu-fields">
        <label class="field"><span data-text="controls"></span>
          <select id="mode">
            <option value="arrows" data-text="arrows"></option>
            <option value="wheel" data-text="wheel"></option>
            <option value="circle" data-text="circle"></option>
          </select>
        </label>
        <label class="field" id="age-field"><span data-text="age"></span>
          <select id="age" name="age">${xu.map(n=>`<option value="${n}">${n}</option>`).join("")}</select>
        </label>
      </div>
      <label id="guided-field" class="mirror"><input type="checkbox" name="guided"> <span data-text="guided"></span></label>
      <div class="menu-actions">
        <button id="play" class="primary" type="button" data-text="play"></button>
        <button id="restart" class="secondary" type="button" data-text="restart" hidden></button>
        <button id="difficulty-open" class="secondary" type="button" data-text="difficulty"></button>
        <button id="settings-open" class="secondary" type="button" data-text="settings"></button>
      </div>
      <footer class="menu-footer">
        <a class="showcase-link" href="vetrina/index.html" data-text="showcase"></a>
        ${ga()}
      </footer>
    </div>`,e.innerHTML=`
    <h2 data-text="settings"></h2>
    <label class="field"><span data-text="language"></span>
      <select id="language"><option value="it">Italiano</option><option value="en">English</option></select>
    </label>
    <label class="mirror"><input id="mirror" type="checkbox"> <span data-text="mirror"></span></label>
    <label class="field"><span data-text="view"></span>
      <select id="camera-mode">
        <option value="fixed" data-text="fixed"></option>
        <option value="follow" data-text="follow"></option>
        <option value="oblique" data-text="oblique"></option>
        <option value="highChase" data-text="highChase"></option>
        <option value="lowChase" data-text="lowChase"></option>
        <option value="cockpit" data-text="cockpit"></option>
      </select>
    </label>
    <p id="guide" class="guide"></p>
    <p class="keyboard" data-text="keyboard"></p>
    <form method="dialog"><button class="primary" data-text="close"></button></form>`,e.setAttribute("aria-labelledby","settings-title"),e.querySelector("h2").id="settings-title";let s=r.querySelector('[name="guided"]');return s.checked=vu(t),s.addEventListener("change",()=>t.set("guided",s.checked)),r.querySelector("#play").addEventListener("click",()=>{gu(t),i(s.checked)}),r.querySelector("#settings-open").addEventListener("click",()=>e.showModal()),r.querySelector("#circuit-select").replaceChildren(...La.map(({id:n,name:a})=>new Option(a,n))),r.classList.add("overlay"),r.setAttribute("aria-labelledby","panel-title"),s}function yf(r){function e(t){let[i,s]=cn[t];return`<label class="field"><span data-text="${t}"></span>
      <input id="${t}" data-tuning="${t}" type="number" min="${i}" max="${s}" step="any">
    </label>`}r.innerHTML=`
    <h2 id="difficulty-title" data-text="difficulty"></h2>
    <div class="choices" role="group" data-label="presets">
      ${Da.map(t=>`<button type="button" data-preset="${t}" data-text="${t}"></button>`).join("")}
    </div>
    <p id="custom-tuning" data-text="customTuning" hidden></p>
    ${e("maxSpeed")}
    <details>
      <summary data-text="advancedTuning"></summary>
      ${Object.keys(cn).filter(t=>t!=="maxSpeed").map(e).join("")}
    </details>
    <form method="dialog"><button class="primary" data-text="close"></button></form>`,document.getElementById("difficulty-open").addEventListener("click",()=>r.showModal())}var xf={ui:{course:"Circuito Valle Verde",track:"Pista di Valle Verde",map:"Mappa del circuito",minimap:"Minimappa",lap:"Giro",position:"Pos.",time:"Tempo",record:"Record",speed:"Velocit\xE0",pause:"Pausa",paused:"In pausa",resume:"Riprendi",play:"Parti",restart:"Ricomincia",again:"Corri ancora",finish:"Traguardo",completed:"Tre giri completati",bestLap:"Miglior giro",backOnTrack:"Rientro in pista",go:"Via!",event:"Tipo di gara",trial:"Prova a tempo",race:"Gara rapida",controls:"Comandi",circle:"Pad \xB7 un dito",arrows:"Frecce \xB7 pedali",wheel:"Volante \xB7 pedali",left:"Sterza a sinistra",right:"Sterza a destra",gas:"Gas",brake:"Freno",circleLabel:"Trascina verso di te per accelerare, in avanti per frenare e di lato per sterzare. Il centro \xE8 neutro.",wheelLabel:"Ruota il volante per sterzare",settings:"Impostazioni",view:"Vista",fixed:"Dall\u2019alto",follow:"Inseguimento",oblique:"Inclinata",highChase:"Inseguimento alto",cockpit:"Abitacolo",selectCircuit:"Circuito",trackLabel:"Pista",lowChase:"Inseguimento basso",sensitivity:"Sensibilit\xE0 dello sterzo (%)",mirror:"Specchia i comandi",age:"Et\xE0 di chi gioca",language:"Lingua",guided:"Prima volta: guidami",close:"Chiudi",hint:"Consiglio di guida",hintText:"Rallenta prima della curva. Quando l\u2019auto torna dritta, accelera.",showcase:"Vetrina del gioco",keyboard:"Tastiera \xB7 WASD o frecce \xB7 Esc per la pausa",current:"Attuale",maximumStability:"Massima stabilit\xE0",stable:"Stabile",realistic:"Realistica",veryRealistic:"Molto realistica",difficulty:"Difficolt\xE0",presets:"Preset di guida",advancedTuning:"Regolazioni avanzate",customTuning:"Regolazioni personalizzate attive",maxSpeed:"Velocit\xE0 massima (km/h)",laneAssist:"Assistenza alla traiettoria (%)",acceleration:"Accelerazione",braking:"Forza del freno",maxTurnRate:"Velocit\xE0 massima di sterzata (rad/s)",fullSteerAt:"Soglia di sterzata piena (unit\xE0/s)",highSpeedSteerLoss:"Riduzione sterzo ad alta velocit\xE0 (%)",steeringResponse:"Risposta dello sterzo",roadGrip:"Aderenza su asfalto",grassGrip:"Aderenza sull\u2019erba",grassDrag:"Resistenza dell\u2019erba",grassSpeed:"Soglia di rallentamento sull\u2019erba (km/h)",grassOverspeed:"Resistenza extra oltre la soglia",returnDistance:"Distanza di rientro dal centro (unit\xE0)",returnDelay:"Attesa per il rientro (s)",opponentSpeed:"Ritmo rispetto al tuo livello (%)",opponentCorner:"Quanto frenano in curva gli avversari (%)",usability:"Usabilit\xE0",usab:{title:"Usabilit\xE0",size:"Grandezza della pista",smaller:"Pista pi\xF9 piccola",larger:"Pista pi\xF9 grande",fontSize:"Grandezza del testo",fontSmaller:"Testo pi\xF9 piccolo",fontLarger:"Testo pi\xF9 grande",move:"Trascina per spostare il pannello",cvd:"Modalit\xE0 daltonici",cvdHint:"La tua monoposto \xE8 blu e ha un rombo sulla minimappa.",close:"Chiudi"}},guide:{circle:"Trascina verso di te per accelerare, in avanti per frenare e di lato per sterzare. Il centro \xE8 neutro.",arrows:"All\u2019inizio ti basta tenere premuto il gas. Usa le frecce con l\u2019altro pollice per spostarti di lato.",wheel:"Ruota il volante con un pollice. Usa gas e freno con l\u2019altro, anche mentre sterzi."}};var Sf={ui:{course:"Valle Verde circuit",track:"Valle Verde race track",map:"Track map",minimap:"Mini map",lap:"Lap",position:"Pos.",time:"Time",record:"Record",speed:"Speed",pause:"Pause",paused:"Paused",resume:"Resume",play:"Start",restart:"Restart",again:"Race again",finish:"Finish",completed:"Three laps completed",bestLap:"Best lap",backOnTrack:"Back on track",go:"Go!",event:"Race type",trial:"Time trial",race:"Quick race",controls:"Controls",circle:"Pad \xB7 one finger",arrows:"Arrows \xB7 pedals",wheel:"Wheel \xB7 pedals",left:"Steer left",right:"Steer right",gas:"Gas",brake:"Brake",circleLabel:"Drag toward you to accelerate, forward to brake, and sideways to steer. The center is neutral.",wheelLabel:"Turn the wheel to steer",settings:"Settings",view:"View",fixed:"Top-down",follow:"Follow",oblique:"Tilted",highChase:"High chase",cockpit:"Cockpit",selectCircuit:"Circuit",trackLabel:"Race track",lowChase:"Low chase",sensitivity:"Steering sensitivity (%)",mirror:"Mirror the controls",age:"Player age",language:"Language",guided:"First time: guide me",close:"Close",hint:"Driving tip",hintText:"Slow down before the corner. Accelerate when the car straightens out.",showcase:"Game showcase",keyboard:"Keyboard \xB7 WASD or arrows \xB7 Esc to pause",current:"Current",maximumStability:"Maximum stability",stable:"Stable",realistic:"Realistic",veryRealistic:"Very realistic",difficulty:"Difficulty",presets:"Driving presets",advancedTuning:"Advanced settings",customTuning:"Custom settings active",maxSpeed:"Top speed (km/h)",laneAssist:"Lane assistance (%)",acceleration:"Acceleration",braking:"Braking force",maxTurnRate:"Maximum turn rate (rad/s)",fullSteerAt:"Full steering threshold (units/s)",highSpeedSteerLoss:"High-speed steering reduction (%)",steeringResponse:"Steering response",roadGrip:"Asphalt grip",grassGrip:"Grass grip",grassDrag:"Grass drag",grassSpeed:"Grass slowdown threshold (km/h)",grassOverspeed:"Extra drag above the threshold",returnDistance:"Return distance from center (units)",returnDelay:"Time before returning (s)",opponentSpeed:"Pace relative to your level (%)",opponentCorner:"Opponent corner braking (%)",usability:"Accessibility",usab:{title:"Accessibility",size:"Track size",smaller:"Smaller track",larger:"Larger track",fontSize:"Text size",fontSmaller:"Smaller text",fontLarger:"Larger text",move:"Drag to move the panel",cvd:"Color vision mode",cvdHint:"Your car is blue and has a diamond on the mini map.",close:"Close"}},guide:{circle:"Drag toward you to accelerate, forward to brake, and sideways to steer. The center is neutral.",arrows:"At first, just hold the gas. Use the arrows with your other thumb to move sideways.",wheel:"Turn the wheel with one thumb. Use the other on the pedals, even while steering."}};var Mf={it:{intro:"Scegli uno degli undici circuiti e guida una monoposto. Puoi provare a migliorare il tuo tempo o correre contro tre avversari del computer.",rules:[{title:"Tre giri",text:"Parti quando finisce il conto alla rovescia. Segui la pista e passa sul traguardo tre volte."},{title:"Guida con i pollici",text:"Tieni il gas o il freno con il pollice sinistro. Sterza con le frecce o il volante usando il destro. Con il pad a un dito, trascina verso di te per dare gas, in avanti per frenare e di lato per sterzare. Al centro e al rilascio il pad \xE8 neutro."},{title:"Prendi confidenza",text:"All\u2019inizio basta tenere premuto il gas per seguire la pista. Sterza per spostarti di lato. Quando rilasci lo sterzo, l\u2019auto torna dolcemente verso il centro. L\u2019assistenza cala man mano che sali di livello."},{title:"Modi di gara",text:"Nella prova a tempo guidi da solo. Nella gara rapida affronti tre monoposto che adattano il ritmo alle tue gare concluse. Dopo due sconfitte di fila, la gara successiva ha avversari pi\xF9 lenti."}],attention:[{title:"Prima di una curva",text:"Rallenta prima di sterzare. Riprendi ad accelerare quando l\u2019auto \xE8 di nuovo dritta."},{title:"Fuori pista",text:"Sull\u2019erba perdi velocit\xE0. Se ti allontani troppo, la monoposto torna in pista."},{title:"Contatti",text:"Urti contro auto, cordoli e alberi fanno perdere velocit\xE0. Tieni spazio per passare."}],faq:[{q:"Come regolo la difficolt\xE0?",a:"Apri Difficolt\xE0 prima della partenza o dalla pausa. Scegli un preset, modifica il limite in km/h e apri Regolazioni avanzate per personalizzare la guida. Attuale ripristina la difficolt\xE0 adattiva."},{q:"Come cambio visuale?",a:"Apri Impostazioni e scegli Vista. Se sei in pista, premi prima Pausa. Dall\u2019alto inquadra la pista in verticale. Inclinata e Inseguimento arretrano di poco la camera. Inseguimento alto mostra pi\xF9 pista verso la prossima curva."},{q:"Cosa vedo in Inseguimento basso?",a:"La camera segue la monoposto da dietro l\u2019alettone e mostra l\u2019orizzonte. Se il 3D \xE8 indisponibile, il gioco usa la vista in inseguimento 2D."},{q:"Cosa vedo dall\u2019abitacolo?",a:"La strada dalla posizione del pilota, con il muso e l\u2019halo della monoposto. Senza 3D si usa l\u2019inseguimento basso in 2D."},{q:"Posso giocare con la tastiera?",a:"S\xEC, usa WASD o i tasti freccia. Esc mette in pausa o riprende la gara."},{q:"Dove resta il mio record?",a:"Il miglior giro viene salvato in questo browser per ogni circuito e modo di gara."},{q:"Posso spostare il volante?",a:"S\xEC, apri le impostazioni e seleziona \xABSpecchia i comandi\xBB."}]},en:{intro:"Choose one of eleven circuits and drive a single-seater. Try to beat your best lap or race against three computer drivers.",rules:[{title:"Three laps",text:"Set off when the countdown ends. Follow the track and cross the finish line three times."},{title:"Drive with your thumbs",text:"Hold the gas or brake with your left thumb. Use the arrows or wheel to steer with your right. With the one-finger pad, drag toward you to accelerate, forward to brake, and sideways to steer. The pad is neutral at the center and when released."},{title:"Build your confidence",text:"At first, hold the gas to follow the track. Steer to move sideways. Release the steering to ease back towards the center. The assistance tapers off as you level up."},{title:"Race modes",text:"In a time trial you drive alone. In a quick race, three rivals match the pace of your completed races. After two losses in a row, they slow down for the next race."}],attention:[{title:"Before a corner",text:"Slow down before turning. Accelerate again once the car is pointing straight."},{title:"Off track",text:"Grass slows you down. If you stray too far, your car returns to the track."},{title:"Contact",text:"Bumping into other cars, kerbs or trees slows you down. Leave room to pass."}],faq:[{q:"How do I adjust difficulty?",a:"Open Difficulty from the start or pause menu. Pick a preset, change the speed limit in km/h, and use Advanced settings to tune the car. Current restores adaptive difficulty."},{q:"How do I change the camera?",a:"Open Settings and select View. Press Pause first if you\u2019re on the track. Top-down looks straight down at the track. Tilted and Follow move the camera slightly behind the car. High chase shows more of the track towards the next turn."},{q:"What does Low chase show?",a:"The camera follows the car from behind the rear wing and shows the horizon. If 3D is unavailable, the game uses the 2D chase view."},{q:"What does Cockpit show?",a:"See the track from the driver\u2019s seat, with the nose and halo in view. With 3D unavailable, the game uses the 2D Low chase view."},{q:"Can I play with the keyboard?",a:"Yes, use WASD or the arrow keys. Escape pauses or resumes the race."},{q:"Where is my record stored?",a:"Your best lap for each circuit and race mode is saved in this browser."},{q:"Can I move the wheel?",a:"Yes, open Settings and select \u201CMirror the controls\u201D."}]}};var bf=r=>String(r??"").toLowerCase().startsWith("it")?"it":"en";function Tf(r){return class{constructor(t="it"){this.set(t)}set(t){this.lang=r[t]?t:"en",this.dict=r[this.lang]}get ui(){return this.dict.ui}get say(){return this.dict.say}get guide(){return this.dict.guide}time(t){let i=Math.max(0,Math.round(t));return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}num(t){let i=Number.isInteger(t)?String(t):t.toFixed(1);return this.lang==="it"?i.replace(".",","):i}percent(t){return t>0&&t<.01?"<1%":`${Math.round(t*100)}%`}reason(t){let i=this.dict.reasons[t.code];return typeof i=="function"?i(t,this):i}verdict(t){return this.dict.verdicts[t]}}}function Su(r){let e=t=>`${r}.${t}`;return class{#e;constructor(i){try{this.#e=i??globalThis.localStorage}catch{this.#e=null}}get(i,s){try{return this.#e?.getItem(e(i))??s}catch{return s}}set(i,s){try{this.#e?.setItem(e(i),String(s))}catch{}}remove(i){try{this.#e?.removeItem(e(i))}catch{}}getJSON(i,s){try{let n=this.get(i,null);return n===null?s:JSON.parse(n)}catch{return s}}setJSON(i,s){this.set(i,JSON.stringify(s))}}}var nc=[.55,.7,.85,1],Tu=3,ac=[.85,1,1.15,1.3,1.5],wu=1,Mu=r=>Math.min(ac.length-1,Math.max(0,Math.round(Number.isFinite(r)?r:wu))),wf=r=>r&&Number.isFinite(r.x)&&Number.isFinite(r.y)?{x:r.x,y:r.y}:null,bu=r=>Math.min(nc.length-1,Math.max(0,Math.round(Number.isFinite(r)?r:Tu))),va=class{#e;#t;#r=new Set;constructor({store:e,root:t=globalThis.document?.documentElement,defaults:i={}}={}){this.#e=e??{load:()=>({}),save:()=>{}},this.#t=t;let s=this.#e.load()??{};this.step=bu(s.step??i.step??Tu),this.fontStep=Mu(s.fontStep??wu),this.panelPos=wf(s.panelPos),this.sideCollapsed=s.sideCollapsed===!0,this.cvd=s.cvd===!0,this.zoom=typeof s.zoom=="boolean"?s.zoom:i.zoom??!1,this.apply()}get scale(){return nc[this.step]}get fontScale(){return ac[this.fontStep]}get canBiggerFont(){return this.fontStep<ac.length-1}get canSmallerFont(){return this.fontStep>0}get canBigger(){return this.step<nc.length-1}get canSmaller(){return this.step>0}bigger(){this.#i({step:bu(this.step+1)})}smaller(){this.#i({step:bu(this.step-1)})}biggerFont(){this.#i({fontStep:Mu(this.fontStep+1)})}smallerFont(){this.#i({fontStep:Mu(this.fontStep-1)})}setPanelPos(e){this.panelPos=wf(e),this.#e.save(this.toJSON())}setSideCollapsed(e){this.#i({sideCollapsed:!!e})}setCvd(e){this.#i({cvd:!!e})}setZoom(e){this.#i({zoom:!!e})}onChange(e){return this.#r.add(e),()=>this.#r.delete(e)}toJSON(){return{step:this.step,fontStep:this.fontStep,panelPos:this.panelPos,sideCollapsed:this.sideCollapsed,cvd:this.cvd,zoom:this.zoom}}apply(){let e=this.#t;e&&(e.style.setProperty("--ui-scale",String(this.scale)),e.style.setProperty("--ui-font",String(this.fontScale)),e.dataset.cvd=this.cvd?"on":"off",e.dataset.zoom=this.zoom?"on":"off")}#i(e){Object.assign(this,e),this.apply(),this.#e.save(this.toJSON()),this.#r.forEach(t=>t(this))}};var _a=class{#e;#t;#r;constructor(e,t,i){this.#e=e,this.#t=t,this.#r=i,document.addEventListener("click",s=>{s.target.closest("[data-usability]")&&this.open()}),e.addEventListener("click",s=>this.#n(s)),e.addEventListener("change",s=>this.#a(s)),e.addEventListener("keydown",s=>s.key==="Escape"&&this.close()),e.addEventListener("pointerdown",s=>this.#s(s)),addEventListener("resize",()=>this.dialogOpen&&this.#i())}get dialogOpen(){return this.#e.hasAttribute("open")}get labels(){return typeof this.#r=="function"?this.#r():this.#r}open(){this.render(),typeof this.#e.show=="function"&&!this.#e.open?this.#e.show():this.#e.setAttribute("open",""),this.#i()}#i(e=this.#t.panelPos){let t=this.#e,i=t.offsetWidth,s=t.offsetHeight,n=Math.max(0,innerWidth-i),a=Math.max(0,innerHeight-s),o=Math.min(n,Math.max(0,e?e.x:n-12)),l=Math.min(a,Math.max(0,e?e.y:a-12));return t.style.left=`${o}px`,t.style.top=`${l}px`,{x:o,y:l}}#s(e){if(!e.target.closest(".usab__handle"))return;let i=this.#e,s={x:e.clientX,y:e.clientY,left:i.offsetLeft,top:i.offsetTop},n=null,a=l=>n=this.#i({x:s.left+l.clientX-s.x,y:s.top+l.clientY-s.y}),o=()=>{removeEventListener("pointermove",a),removeEventListener("pointerup",o),removeEventListener("pointercancel",o),n&&this.#t.setPanelPos(n)};addEventListener("pointermove",a),addEventListener("pointerup",o),addEventListener("pointercancel",o),e.preventDefault()}close(){typeof this.#e.close=="function"&&this.#e.open?this.#e.close():this.#e.removeAttribute("open")}render(){let e=this.labels,t=this.#t;this.#e.innerHTML=`
      <h2 class="usab__handle" title="${e.move}">${e.title}</h2>
      <div class="usab__row"><span class="usab__label">${e.fontSize}</span>
        <div class="usab__step">
          <button type="button" class="usab__btn" data-u="smallerFont" aria-label="${e.fontSmaller}"${t.canSmallerFont?"":" disabled"}>\u2212</button>
          <output class="usab__value" aria-live="polite">${Math.round(t.fontScale*100)}%</output>
          <button type="button" class="usab__btn" data-u="biggerFont" aria-label="${e.fontLarger}"${t.canBiggerFont?"":" disabled"}>+</button>
        </div></div>
      <div class="usab__row"><span class="usab__label">${e.size}</span>
        <div class="usab__step">
          <button type="button" class="usab__btn" data-u="smaller" aria-label="${e.smaller}"${t.canSmaller?"":" disabled"}>\u2212</button>
          <output class="usab__value" aria-live="polite">${Math.round(t.scale*100)}%</output>
          <button type="button" class="usab__btn" data-u="bigger" aria-label="${e.larger}"${t.canBigger?"":" disabled"}>+</button>
        </div></div>
      <label class="usab__check"><input type="checkbox" data-u="cvd"${t.cvd?" checked":""}>
        <span><strong>${e.cvd}</strong><small>${e.cvdHint}</small></span></label>
      ${e.zoom?`<label class="usab__check"><input type="checkbox" data-u="zoom"${t.zoom?" checked":""}>
        <span><strong>${e.zoom}</strong><small>${e.zoomHint}</small></span></label>`:""}
      <button type="button" class="usab__close" data-u="close">${e.close}</button>
      ${ga()}`}#n(e){let t=e.target.closest("[data-u]")?.dataset.u;if(t==="bigger")this.#t.bigger();else if(t==="smaller")this.#t.smaller();else if(t==="biggerFont")this.#t.biggerFont();else if(t==="smallerFont")this.#t.smallerFont();else return t==="close"?this.close():void 0;this.render()}#a(e){let t=e.target.dataset?.u;t==="cvd"?this.#t.setCvd(e.target.checked):t==="zoom"&&this.#t.setZoom(e.target.checked)}};var Eu={it:{open:"Manuale",title:"Manuale",rules:"Le regole pi\xF9 importanti",attention:"Attenzione",faq:"Domande e risposte",close:"Chiudi"},en:{open:"Manual",title:"Manual",rules:"The most important rules",attention:"Watch out",faq:"Questions and answers",close:"Close"}},ya=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Ef(r,e){let t=s=>`<li><strong>${ya(s.title)}</strong> ${ya(s.text)}</li>`,i=r.faq.map(s=>`<details class="manual__qa"><summary>${ya(s.q)}</summary><p>${ya(s.a)}</p></details>`).join("");return`
    <h2>${e.title}</h2>
    ${r.intro?`<p class="manual__intro">${ya(r.intro)}</p>`:""}
    <section><h3>${e.rules}</h3><ol class="manual__rules">${r.rules.map(t).join("")}</ol></section>
    <section class="manual__attention"><h3>${e.attention}</h3><ul>${r.attention.map(t).join("")}</ul></section>
    <section><h3>${e.faq}</h3>${i}</section>
    <button type="button" class="manual__close" data-manual-close>${e.close}</button>`}var xa=class{#e;#t;constructor(e,t,i=()=>"it"){this.#e=e,this.manual=t,this.language=i,document.addEventListener("click",s=>{s.target.closest("[data-manual]")&&this.open()}),e.addEventListener("click",s=>{(s.target.closest("[data-manual-close]")||s.target===e)&&this.close()}),new MutationObserver(()=>this.label()).observe(document.body,{childList:!0,subtree:!0}),this.label()}get lang(){let e=this.language();return this.manual[e]?e:"it"}label(){let{open:e}=Eu[this.lang];for(let t of document.querySelectorAll("[data-manual]"))t.getAttribute("aria-label")!==e&&(t.setAttribute("aria-label",e),t.title=e)}open(){this.label(),this.#e.innerHTML=Ef(this.manual[this.lang],Eu[this.lang]),typeof this.#e.showModal=="function"&&!this.#e.open?this.#e.showModal():this.#e.setAttribute("open",""),this.#e.scrollTop=0}close(){typeof this.#e.close=="function"&&this.#e.open?this.#e.close():this.#e.removeAttribute("open")}};var We=r=>document.getElementById(r),rs=We("track"),Kr=We("map"),Jt=Kr.getContext("2d"),Lf=document.documentElement,Bu=We("menu"),Pf=We("game-tools"),zu=We("settings"),$1=Su("cordolo-gp"),dt=new $1,Z1=Tf({it:xf,en:Sf}),ht=new Z1(dt.get("lang",bf(navigator.language))),If=_f(Bu,zu,dt,r=>{if(st==="paused")return jf();Xf(r)}),ku=We("controls"),ts=We("mode"),Qs=We("difficulty");yf(Qs);var Lu=[...Qs.querySelectorAll("[data-tuning]")],Df=[...Qs.querySelectorAll("[data-preset]")],Af=dt.get("driving-preset","current"),is=Da.includes(Af)?Af:"current",Ys=dt.getJSON("driving-overrides",{})??{},pr,oc=We("mirror"),mr=We("camera-mode"),Gu=We("circuit-select"),Nf=We("circuit-field"),vi=Dc(dt.get("circuit",Pa.id));Gu.value=vi.id;var{route:Tt}=vi,$s=We("play"),Hu=We("restart"),Pu=We("pause"),Vu=We("event-choices"),Uf=[...Vu.querySelectorAll("button")],Of=We("guide"),Wu=We("panel-label"),pc=We("panel-title"),mc=We("result"),Kt={clock:We("clock"),lap:We("lap"),position:We("position"),positionBox:We("position-box"),best:We("best"),speed:We("speed"),speedFill:We("speed-fill"),countdown:We("countdown"),notice:We("notice"),dots:[...document.querySelectorAll(".lap-dots i")]},Zs=3,Au=1/120,J1={lookAhead:134,portrait:[.5,.1],landscape:[.68,.49]};function en(r,e){let t=e;try{t=localStorage.getItem(`cordolo-gp-${r}`)??e}catch{}return dt.get(r,t)}var Cf=en("mode","arrows");ts.value=["circle","arrows","wheel"].includes(Cf)?Cf:"arrows";var Iu=Na("sensitivity",Number(en("sensitivity","35")))??35;oc.checked=en("mirror","false")==="true";var fr=We("age"),Rf=dt.get("age","5");fr.value=xu.includes(Rf)?Rf:"5";var Rr=en("event","race")==="time"?"time":"race",Ma,Ir,Ta,Xu,ju,Du,st="menu",Ff="running",Wi=0,lc=3,cc=0,Hi=0,Nu=0,Qr=0,hc=1/0,Js=1,uc,fc=0,at,Lr,Vi=[],Sa,qu,K1=en("camera","follow");mr.value=K1;mr.value||(mr.value="follow");var Bf=r=>({oblique:"follow",cockpit:"lowChase"})[r]??r,gc=Lc(Bf(mr.value)),ss=Pc(rs,gc),es=Ic(Tt,Yi),dc=hn(ss.context,{route:Tt,obstacles:es}),Ht;try{Ht=df(rs.cloneNode(!1),{route:Tt,dimensions:Yi,obstacles:es,mode:mr.value})}catch(r){console.warn("Valle Verde GP: WebGL 2",r)}Ht&&rs.replaceWith(Ht.canvas);var zf=Uc(es),Xi=kd({root:ku,surface:Lf,circle:We("circle"),thumb:We("thumb"),wheel:We("wheel"),wheelRim:We("wheel-rim")}),Pr=new va({store:{load:()=>({...dt.getJSON("usability",{}),zoom:!1}),save:r=>dt.setJSON("usability",r)}}),kf=new _a(We("usab"),Pr,()=>ht.ui.usab),vc=We("manual"),Q1=new xa(vc,Mf,()=>ht.lang),_c=new pa,ba=We("hint"),tn=new fa(We("tour"),{labels:()=>fu[ht.lang],pause:_c,onChange(r,e){(r?.live||e==="stop")&&st==="countdown"&&Qu(),!r&&["stop","done"].includes(e)&&(If.checked=!1,dt.set("guided",!1))}});function Yu(){let r=Number.parseInt(fr.value,10);document.documentElement.dataset.age=r<8?"pictures":r===8?"words":"sentences"}var eS='<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M37 85V42H22l26-28 26 28H59v43z" fill="#9cdeff" stroke="#101711" stroke-width="4"/></svg>',tS='<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M23 84V57q0-24 26-24h23" fill="none" stroke="#9cdeff" stroke-width="12"/><path d="M57 15l24 18-24 18z" fill="#9cdeff"/><path d="M12 65h22v18H12z" fill="#f3a955"/></svg>';function iS(){Ta=!0,tn.start([{id:"drive",title:ht.ui.controls,text:ht.guide[ts.value],picture:eS},{id:"lap-complete",live:!0,await:"lap"}])}function Gf(){document.documentElement.lang=ht.lang;for(let r of document.querySelectorAll("[data-text]"))r.textContent=ht.ui[r.dataset.text];for(let r of document.querySelectorAll("[data-label]")){let e=ht.ui[r.dataset.label];r.setAttribute("aria-label",e),r.matches("button")&&(r.title=e)}Zu(),Of.textContent=ht.guide[ts.value],Q1.label(),tn.label(),st==="paused"&&(pc.textContent=ht.ui.paused,$s.textContent=ht.ui.resume),st==="finished"&&Yf()}var Uu=We("language");Uu.value=ht.lang;Uu.addEventListener("change",()=>{ht.set(Uu.value),dt.set("lang",ht.lang),Gf()});fr.addEventListener("change",()=>{dt.set("age",fr.value),Yu(),$u()});We("hint-picture").innerHTML=tS;We("hintBtn").addEventListener("click",()=>{st==="paused"&&(Ta=!0),ba.open||ba.showModal()});ba.addEventListener("close",()=>Xi.reset());function Ks(r){let e=Math.max(0,Math.floor(r*1e3));return`${Math.floor(e/6e4)}:${String(Math.floor(e/1e3)%60).padStart(2,"0")}.${String(e%1e3).padStart(3,"0")}`}function Hf(r,e){return{...Ir.create(Ri(Tt,r,e)),offTrack:0}}function $u(r=st==="paused"?Ma:Ia(dt,fr.value)){pr=Fd(r,is,Ys,Iu),Ir=pd(Tt,pr),Xi.configure({sensitivity:pr.values.sensitivity/100});for(let e of Lu)e.value=Number(pr.values[e.dataset.tuning].toFixed(2));for(let e of Df)e.setAttribute("aria-pressed",String(e.dataset.preset===is));if(We("custom-tuning").hidden=!Lu.some(e=>Number.isFinite(Ys[e.dataset.tuning])),(is!=="current"||!We("custom-tuning").hidden)&&(Ta=!0),st==="paused"){delete at.guidedPose;let e=at.speed?Math.min(1,Ir.tuning.maxSpeed/at.speed):1;at.speed*=e,at.vx*=e,at.vy*=e}}function yc(r=Ia(dt,fr.value)){$u(r);let{s:e,lane:t}=os[0];at=Hf(e,t),Vi=Rr==="race"?Ld(Tt,Ir):[],Lr=null,uc=Sd(Tt.length,e),gc.reset(at)}function Zu(){We("track-name").textContent=vi.name,(Ht?.canvas??rs).setAttribute("aria-label",[ht.ui.trackLabel,vi.name].join(" \xB7 ")),st!=="finished"&&(Wu.textContent=vi.name)}function rS(){st!=="menu"&&st!=="finished"||(vi=Dc(Gu.value),Tt=vi.route,es=Ic(Tt,Yi),dc=hn(ss.context,{route:Tt,obstacles:es}),zf=Uc(es),Ht?.setCourse({route:Tt,dimensions:Yi,obstacles:es}),dt.set("circuit",vi.id),st==="finished"&&(st="menu",pc.textContent="Grand Prix",$s.textContent=ht.ui.play,mc.hidden=!0),Hi=Wi=0,Ju(),yc(),Zu())}function Ju(){for(let r of Uf)r.setAttribute("aria-pressed",String(r.dataset.event===Rr));Kt.positionBox.hidden=Rr!=="race",Qr=Number(en(Nc(vi,Rr),"0"))||0,dt.set("event",Rr)}function Ku(){Xi.configure({mode:ts.value,mirrored:oc.checked}),Of.textContent=ht.guide[ts.value],dt.set("mode",ts.value),dt.set("mirror",oc.checked)}function Vf(r){mr.value=r,gc.setMode(Bf(r)),Ht?.setMode(r),dt.set("camera",r)}function Qu(r=!1){kf.close(),Bu.hidden=!0,Pf.hidden=!1,Pu.disabled=!1,ku.hidden=r,Xi.setEnabled(!r),r||Pu.focus({preventScroll:!0})}function Wf(){Pf.hidden=!0,Xi.setEnabled(!1),ku.hidden=!0,Bu.hidden=!1}function Xf(r=!1){st==="paused"&&Wi>0&&qf("abandoned"),tn.stop(),Ma=Ia(dt,fr.value),Ta=!1,Xu=ju=0,Du=-1,Yu(),If.checked=dt.get("guided","false")==="true",Xi.reset(),yc(Ma),Sa=Rr==="race"?_d(dt,fr.value,vi.id,is):null,Sa&&xd(Tt,pr,Sa,Zs,Vi),qu=!r,st="countdown",lc=3,cc=Wi=Hi=Nu=fc=0,Js=1,hc=1/0,Kt.notice.textContent="",Qu(r),r&&iS()}function xc(){st!=="running"&&st!=="countdown"||(Ff=st,st="paused",_c.open&&tn.stop(),Wf(),Kt.countdown.textContent="",Kt.notice.textContent="",Wu.textContent=vi.name,pc.textContent=ht.ui.paused,mc.hidden=!0,Vu.hidden=Nf.hidden=!0,We("age-field").hidden=We("guided-field").hidden=!0,$s.textContent=ht.ui.resume,Hu.hidden=!1,$s.focus({preventScroll:!0}))}function jf(){st=Ff,Qu()}function qf(r){Ma.record({outcome:r,assisted:Ta}),dt.setJSON(`progress-${fr.value}`,Ma.toJSON())}function sS(){if(Sa){let r=Tt.length*Zs;Js=1+Vi.filter(e=>e.s>=r).length,yd(dt,Sa,{position:Js,relativePace:r/(Wi*Ir.tuning.maxSpeed),learnPace:qu})}qf(Ud({returns:Xu,offRoadSeconds:ju,seconds:Wi,trackLength:Tt.length*Zs,maxSpeed:Ir.tuning.maxSpeed})),tn.stop(),st="finished",Wf(),mc.hidden=!1,Vu.hidden=Nf.hidden=!1,We("age-field").hidden=We("guided-field").hidden=!1,Hu.hidden=!0,Yf(),$s.focus({preventScroll:!0})}function Yf(){Wu.textContent=ht.ui.completed,pc.textContent=ht.ui.finish;let r=Vi.length?`${ht.ui.position} ${Js} / 4 \xB7 `:"";mc.textContent=`${r}${ht.ui.time} ${Ks(Wi)} \xB7 ${ht.ui.bestLap} ${Ks(hc)}`,$s.textContent=ht.ui.again}window.addEventListener("keydown",r=>{r.repeat||r.altKey||r.ctrlKey||r.metaKey||r.defaultPrevented||zu.open||Qs.open||vc.open||ba.open||kf.dialogOpen||r.code==="Escape"&&(st==="paused"?jf():xc())});window.addEventListener("blur",xc);document.addEventListener("visibilitychange",()=>{document.hidden&&xc()});Hu.addEventListener("click",()=>Xf());vc.addEventListener("close",()=>Xi.reset());Pu.addEventListener("click",xc);ts.addEventListener("change",Ku);oc.addEventListener("change",Ku);function $f(){st==="paused"&&(qu=!1),dt.set("driving-preset",is),dt.setJSON("driving-overrides",Ys),$u()}for(let r of Df)r.addEventListener("click",()=>{is=r.dataset.preset,Ys={},is==="current"&&(Iu=35,dt.set("sensitivity",Iu)),$f()});for(let r of Lu)r.addEventListener("change",()=>{let e=r.dataset.tuning,t=Na(e,r.valueAsNumber);t===void 0?delete Ys[e]:Ys[e]=t,$f()});Qs.addEventListener("close",()=>Xi.reset());Gu.addEventListener("change",rS);mr.addEventListener("change",()=>Vf(mr.value));for(let r of Uf)r.addEventListener("click",()=>{Rr=r.dataset.event,Ju(),st==="menu"&&yc()});function Ou(r){Kt.notice.textContent=r,fc=2.2}function nS(r,e){if(uc.update(r,e)){Hi++,tn.event("lap");let t=Wi-Nu;Nu=Wi,hc=Math.min(hc,t),!Qr||t<Qr?(Qr=t,dt.set(Nc(vi,Rr),Qr),Ou(`${ht.ui.record} \xB7 ${Ks(t)}`)):Ou(`${ht.ui.lap} ${Hi} \xB7 ${Ks(t)}`)}}function Zf(){return _c.open||ba.open||vc.open||zu.open||Qs.open}function aS(r){let e=st==="countdown"||st==="running",t=Zf();if(Xi.setEnabled(e&&!t),t)return;if(st==="countdown"){lc-=r,lc<=0&&(st="running",cc=.75);return}if(st!=="running")return;Wi+=r,cc-=r,fc-=r;let i=Tt.project(at.x,at.y);i.onRoad||(ju+=r),Ir.advance(at,Xi.read(),r,i,Ad(i,pr.grass)),Pd(Tt,Vi,pr.opponents,r),Lr&&(Lr.remaining-=r/.28);let s=zf.resolve(at,Vi);s&&!(Lr?.remaining>0)&&(Lr={...s,remaining:1});let n=Tt.project(at.x,at.y);n.distance>pr.values.returnDistance?at.offTrack+=r:at.offTrack=0,at.offTrack>pr.values.returnDelay?(at=Hf(n.s,0),uc.relocate(n.s),Xu++,Ou(ht.ui.backOnTrack)):nS(n.s,n.distance<Tt.halfWidth+2),Js=1+Vi.filter(a=>a.s>uc.progress).length,Hi===Zs&&sS()}function oS(){Jt.clearRect(0,0,Kr.width,Kr.height);let r=Math.min((Kr.width-16)/Yi.width,(Kr.height-16)/Yi.height);Jt.save(),Jt.translate((Kr.width-Yi.width*r)/2,(Kr.height-Yi.height*r)/2),Jt.scale(r,r),Jt.lineJoin="round",Jt.lineWidth=41,Jt.strokeStyle="#7b8a78",Jt.stroke(dc.road);let e=Tt.sample(0);Jt.fillStyle="#fff",Jt.fillRect(e.x-26,e.y-26,52,52),Vi.forEach((t,i)=>{Jt.fillStyle=qs(i+1,Pr.cvd),rc(Jt,t.x,t.y,30,i+1)}),Jt.fillStyle=qs(0,Pr.cvd),rc(Jt,at.x,at.y,42,0),Jt.restore()}function lS(){Kt.clock.textContent=Ks(Wi),Kt.lap.textContent=`${Math.min(Hi+1,Zs)} / ${Zs}`,Kt.position.textContent=`${Js} / 4`,Kt.best.textContent=Qr?Ks(Qr):"\u2014",Kt.speed.textContent=String(Math.round(at.speed*ls)).padStart(3,"0"),Du!==Hi&&(Du=Hi,Kt.dots.forEach((t,i)=>{t.classList.toggle("passed",i<Hi),t.classList.toggle("current",i===Hi)})),Kt.speedFill.style.width=`${at.speed/Ir.tuning.maxSpeed*100}%`;let r=Lf.dataset.age==="pictures",e="";if(st==="countdown"&&!_c.open){let t=Math.max(1,Math.ceil(lc));e=r?"\u25CF".repeat(t):String(t)}else st==="running"&&cc>0&&(e=r?"\u25B6":ht.ui.go);Kt.countdown.textContent=e,fc<=0&&Kt.notice.textContent&&(Kt.notice.textContent="")}function cS(r){dc.drawGround(r),Vi.forEach((e,t)=>uu(ss.context,e,t+1,Pr.cvd)),uu(ss.context,at,0,Pr.cvd),Lr?.remaining>0&&dc.drawImpact(Lr)}function hS(r){let e=at,t,i={...J1,scale:Pr.scale};if(st!=="menu"){let s=Tt.project(at.x,at.y);t=s.s;let n=Ri(Tt,t),a=lt((s.distance-Tt.halfWidth*.6)/Tt.halfWidth,0,1),o=l=>{let c=Tt.sample(s.s+l);return{x:c.x+(at.x-n.x)*a,y:c.y+(at.y-n.y)*a,angle:c.angle}};e={...n,speed:at.speed},i={scale:Pr.scale,roadWidth:Tt.halfWidth*2,lookAt:o}}Ht?Ht.render({player:at,opponents:Vi,target:e,framing:i,impact:Lr,cvd:Pr.cvd,distance:t,dt:st==="running"&&!Zf()?r:0}):ss.render(e,r,cS,i),oS(),lS()}Yu();Gf();Ju();Ku();Vf(mr.value);yc();var Fu=new ResizeObserver(()=>{Ht?Ht.resize():ss.resize()});Fu.observe(Ht?.canvas??rs);Ht&&Ht.canvas.addEventListener("webglcontextlost",()=>{Fu.unobserve(Ht.canvas),Ht.canvas.replaceWith(rs),Ht=void 0,Zu(),gc.reset(at),ss.resize(),Fu.observe(rs)},{once:!0});var Cu,Ru=0;function Jf(r){let e=Cu===void 0?0:Math.min(.065,(r-Cu)/1e3);for(Cu=r,Ru+=e;Ru>=Au;)aS(Au),Ru-=Au;hS(e),requestAnimationFrame(Jf)}requestAnimationFrame(Jf);"serviceWorker"in navigator&&location.protocol.startsWith("http")&&!location.pathname.endsWith("/grand-prix.html")&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*!
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
