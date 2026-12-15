(()=>{var Ut=Math.PI*2,ct=(r,e,t)=>Math.min(t,Math.max(e,r)),as=(r,e)=>(r%e+e)%e,Qt=(r,e)=>as(r-e+Math.PI,Ut)-Math.PI,vt=(r,e,t)=>r+(e-r)*t;function dd(r,e){return`matrix3d(${1.52}, 0, 0, 0, 0, ${1.52}, 0, ${-r*1.52/e}, 0, 0, 1, 0, 0, 0, 0, 1)`}var Ra=(r,e,t)=>r+(e-r)*t,Ec=2*Math.PI;function pd(r,e){return((r-e+Math.PI)%Ec+Ec)%Ec-Math.PI}var Or=Object.freeze({fixed:Object.freeze({followsHeading:!1,squash:1,zoom:1,look:1,anchorY:.49}),follow:Object.freeze({followsHeading:!0,squash:1,zoom:1,look:1.15,anchorY:.49}),oblique:Object.freeze({followsHeading:!0,squash:.59,zoom:1.32,look:1.32,anchorY:.52}),highChase:Object.freeze({followsHeading:!0,squash:.66,zoom:1.05,portraitZoom:.88,look:1.65,lookTurn:.55,anchorY:.61,perspective:.55}),lowChase:Object.freeze({followsHeading:!0,squash:.4,zoom:1.6,portraitZoom:.8,look:1.2,anchorY:.66,perspective:.65})});function Ac(r="fixed"){let e=Object.hasOwn(Or,r)?r:"fixed",t,i,s,n;function a(c){Object.hasOwn(Or,c)&&(e=c)}function o(c){t={x:c.x,y:c.y},i=Or[e].followsHeading?-Math.PI/2-c.angle:0,s=Or[e].squash,n=Or[e].zoom}function l(c,h,p,d={}){t||o(c);let{width:u,height:g}=h,y=Or[e],f=g>u,m=1-Math.exp(-6*p);s=Ra(s,y.squash,m);let _=y.zoom*(f?y.portraitZoom??1:1);n=Ra(n,_,m);let S=d.roadWidth?Math.min(u*.74,g*.78,520)/d.roadWidth:Math.min(1.65,Math.max(.6,f?u/475:g/560)),x=(d.scale??1)*n*S,A=(34+c.speed*.34)*y.look,w=d.lookAhead??Math.min(A,g*.21/x),v=d.lookAt?.(w)??{x:c.x+Math.cos(c.angle)*w,y:c.y+Math.sin(c.angle)*w},M=y.lookTurn&&Number.isFinite(v.angle)?y.lookTurn*pd(v.angle,c.angle):0,C=y.followsHeading?-Math.PI/2-c.angle-M:0;i+=pd(C,i)*m,t.x=Ra(t.x,v.x,m),t.y=Ra(t.y,v.y,m);let E=(f?d.portrait:d.landscape)??[.5,y.anchorY],P=u*E[0],U=g*E[1],B=Math.cos(i),I=Math.sin(i),V=y.perspective??0,X=V?1.52:1,H=B*x/X,K=I*x*s/X,q=-I*x/X,Y=B*x*s/X,ee=u/2+(P-u/2)/X-H*t.x-q*t.y,Ae=g/2+(U-g/2)/X-K*t.x-Y*t.y,Fe=H*Y-K*q,$=[[0,0],[u,0],[u,g],[0,g]].map(([ye,Le])=>({x:(Y*(ye-ee)-q*(Le-Ae))/Fe,y:(H*(Le-Ae)-K*(ye-ee))/Fe})),oe={left:Math.min(...$.map(ye=>ye.x)),right:Math.max(...$.map(ye=>ye.x)),top:Math.min(...$.map(ye=>ye.y)),bottom:Math.max(...$.map(ye=>ye.y))};return{transform:[H,K,q,Y,ee,Ae],bounds:oe,perspective:V}}return Object.freeze({setMode:a,reset:o,frame:l})}var Zf=Object.freeze(Object.keys(Or));function Cc(r,e){let t=r.getContext("2d",{alpha:!1}),i,s,n,a;function o(){i=r.clientWidth,s=r.clientHeight,n=Math.min(2.5,window.devicePixelRatio||1),a=void 0;let c=Math.max(1,Math.round(i*n)),h=Math.max(1,Math.round(s*n));(r.width!==c||r.height!==h)&&(r.width=c,r.height=h)}function l(c,h,p,d){if(!i||!s)return;let{transform:u,bounds:g,perspective:y}=e.frame(c,{width:i,height:s},h,d),f=y?dd(y,s):"";f!==a&&(r.style.transform=f,a=f),t.setTransform(...u.map(m=>m*n)),p(g)}return o(),Object.freeze({context:t,resize:o,render:l})}function La(r,{color:e="#6d7376",size:t=140,density:i=2600,darkGrain:s="#242b3212",lightGrain:n="#e1e6e714",random:a=Math.random}={}){let o=r.canvas.ownerDocument.createElement("canvas");o.width=o.height=t;let l=o.getContext("2d");l.fillStyle=e,l.fillRect(0,0,t,t);for(let c=0;c<i;c++)l.fillStyle=a()<.5?s:n,l.fillRect(a()*t,a()*t,1+a()*2,1+a()*2);return r.createPattern(o,"repeat")}function md(r,e,t,i,s){return e+.5*s*(t-r+s*(2*r-5*e+4*t-i+s*(3*(e-t)+i-r)))}function Pa(r,{closed:e=!0,halfWidth:t}={}){if(!Array.isArray(r)||r.length<(e?3:2)||!Number.isFinite(t)||t<=0)throw new TypeError("A route needs valid control points and a positive half-width.");if(r.some(p=>!Array.isArray(p)||!Number.isFinite(p[0])||!Number.isFinite(p[1])))throw new TypeError("Route control points must be [x, y] coordinates.");let i=[],s=0,n=e?r.length:r.length-1,a=16,o=p=>r[e?as(p,r.length):ct(p,0,r.length-1)];function l(p,d){let u=i.at(-1);if(u){let g=Math.hypot(p-u.x,d-u.y);if(g<1e-8)return;s+=g}i.push(Object.freeze({x:p,y:d,s}))}for(let p=0;p<n;p++){let[d,u,g,y]=[-1,0,1,2].map(f=>o(p+f));for(let f=0;f<a;f++){let m=f/a;l(md(d[0],u[0],g[0],y[0],m),md(d[1],u[1],g[1],y[1],m))}}if(l(...o(n).slice(0,2)),s===0)throw new RangeError("Route control points cannot all coincide.");Object.freeze(i);function c(p,d=0){let u=e?as(p,s):ct(p,0,s),g=0,y=i.length-1;for(;y-g>1;){let x=g+y>>1;i[x].s<=u?g=x:y=x}let f=i[g],m=i[y],_=(u-f.s)/(m.s-f.s),S=Math.atan2(m.y-f.y,m.x-f.x);return{x:vt(f.x,m.x,_)-Math.sin(S)*d,y:vt(f.y,m.y,_)+Math.cos(S)*d,angle:S}}function h(p,d){let u,g=1/0;for(let y=0;y<i.length-1;y++){let f=i[y],m=i[y+1],_=m.x-f.x,S=m.y-f.y,x=ct(((p-f.x)*_+(d-f.y)*S)/(_*_+S*S),0,1),A=vt(f.x,m.x,x),w=vt(f.y,m.y,x),v=(p-A)**2+(d-w)**2;v>=g||(g=v,u={x:A,y:w,s:vt(f.s,m.s,x),angle:Math.atan2(S,_)})}return u.distance=Math.sqrt(g),u.onRoad=u.distance<=t,u}return Object.freeze({length:s,closed:e,halfWidth:t,samples:i,sample:c,project:h})}var qi=Object.freeze({length:528.5,width:190,wheelbase:313.5}),ti=12/100,Ci=-qi.length/2,Ri=qi.length/2,fd=Ci+143,ii=Object.freeze({x:79,y:fd,width:32,diameter:72}),ci=Object.freeze({x:74,y:fd+qi.wheelbase,width:42,diameter:73});var Kf=[[424,1475],[424,1050],[425,590],[500,356],[757,320],[1058,320],[1375,335],[1510,463],[1394,585],[1150,599],[1e3,690],[1037,825],[1270,947],[1414,1105],[1333,1253],[1140,1300],[1078,1444],[1245,1612],[1247,1839],[1046,2002],[716,1990],[490,1844],[424,1665]],Yi=Object.freeze({width:1840,height:2260}),os=Pa(Kf,{halfWidth:72});var Fr=12,ls=Object.freeze([{s:6,lane:0},{s:-72,lane:32},{s:-136,lane:-32},{s:-200,lane:32}]),gd=Object.freeze({grip:5,drag:32,softSpeedLimit:115,overspeedDrag:3.2});function Ia(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Rc(r,e){let t=[],i=0;for(let a=0;a<r.length;a+=7){let o=Qt(r.sample(a+45).angle,r.sample(a-45).angle),l=Math.abs(o)>.26?Math.sign(o):0;l&&l!==i&&t.push([]),l&&t.at(-1).push(r.sample(a,l*(r.halfWidth+2))),i=l}let s=Ia(7324),n=[];for(let a=0;a<430;a++){let o=25+s()*(e.width-50),l=25+s()*(e.height-50),c=r===os&&o<330&&l>1150&&l<1750;r.project(o,l).distance<135||c||n.push({x:o,y:l,r:12+s()*25,tone:Math.floor(s()*3)})}return{kerbs:t.filter(a=>a.length>1),trees:n}}function vd(r){return{...gd,grip:r}}function _d(r,e=gd){return r.onRoad?void 0:e}var Qf=[["anello-costiero","Anello Costiero",[[470,1550],[470,1e3],[520,540],[800,380],[1300,400],[1530,690],[1530,1350],[1370,1830],[920,1990],[560,1880]]],["piana-del-sole","Piana del Sole",[[650,1750],[360,1370],[340,780],[635,420],[1310,420],[1510,660],[1420,1040],[1060,1160],[1240,1480],[1470,1800],[1210,1980],[860,1950]]],["passo-del-faggio","Passo del Faggio",[[420,1630],[420,1060],[420,560],[630,370],[1160,360],[1480,550],[1500,790],[1170,900],[810,850],[790,1110],[1190,1230],[1510,1480],[1480,1790],[1040,1990],[560,1900]]],["dune-rosse","Dune Rosse",[[520,1850],[390,1470],[500,1180],[850,1070],[1e3,790],[810,480],[1120,340],[1480,530],[1450,1100],[1250,1430],[1490,1700],[1250,1940],[820,1980]]],["porto-azzurro","Porto Azzurro",[[370,1500],[370,1010],[370,500],[690,400],[1070,400],[1070,710],[1480,710],[1510,1120],[1130,1150],[1130,1460],[1510,1460],[1460,1840],[990,1970],[510,1880]]],["bosco-delle-volpi","Bosco delle Volpi",[[540,1680],[490,1300],[630,1020],[365,770],[425,450],[925,390],[1120,640],[1490,810],[1430,1210],[1130,1390],[1320,1710],[1150,1980],[690,1940]]],["lago-lungo","Lago Lungo",[[640,1600],[625,1060],[630,480],[870,330],[1175,430],[1250,820],[1150,1220],[1250,1660],[1130,1930],[870,2e3],[650,1870]]],["rocca-bianca","Rocca Bianca",[[750,1910],[420,1720],[390,1200],[610,925],[500,610],[690,380],[1150,385],[1400,600],[1300,885],[1520,1150],[1470,1680],[1140,1930]]],["tre-ponti","Tre Ponti",[[400,1670],[390,1190],[420,690],[665,410],[970,440],[1130,680],[1470,720],[1510,1010],[1120,1170],[760,1250],[830,1540],[1340,1570],[1450,1830],[970,2e3],[540,1930]]],["punta-del-vento","Punta del Vento",[[700,1790],[480,1490],[500,970],[760,550],[1060,335],[1410,465],[1470,815],[1200,1100],[990,1290],[1180,1610],[1450,1880],[1120,2010],[880,1940]]]],Da=Object.freeze([Object.freeze({id:"valle-verde",name:"Valle Verde",route:os}),...Qf.map(([r,e,t])=>Object.freeze({id:r,name:e,route:Pa(t,{halfWidth:os.halfWidth})}))]),Na=Da[0],Lc=r=>Da.find(e=>e.id===r)??Na,Pc=(r,e)=>r===Na?`best-${e}`:`best-${e}-${r.id}`;var eg=Object.freeze({maxSpeed:335,acceleration:205,powerFalloff:.34,coast:32,coastDrag:.24,braking:315,maxTurnRate:2.65,fullSteerAt:75,highSpeedSteerLoss:.34,steeringResponse:16,roadGrip:12});function yd(r={}){let e=Object.freeze({...eg,...r});function t(s){return{...s,speed:0,steer:0,vx:0,vy:0,braking:!1}}function i(s,{steer:n,throttle:a,brake:o},l,c){let h=c?.grip??e.roadGrip,p=Math.max(0,s.speed-(c?.softSpeedLimit??1/0)),d=(c?.drag??0)+p*(c?.overspeedDrag??0),u=e.acceleration-s.speed*e.powerFalloff,g=e.coast+s.speed*e.coastDrag,y=vt(-g,u,ct(a,0,1));s.speed=ct(s.speed+(y-o*e.braking-d)*l,0,e.maxSpeed);let f=e.maxTurnRate*Math.min(1,s.speed/e.fullSteerAt)*(1-e.highSpeedSteerLoss*s.speed/e.maxSpeed);s.steer=vt(s.steer,ct(n,-1,1),1-Math.exp(-e.steeringResponse*l)),s.angle=Qt(s.angle+s.steer*f*l,0),s.braking=o>0&&s.speed>5;let m=1-Math.exp(-h*l);s.vx=vt(s.vx,Math.cos(s.angle)*s.speed,m),s.vy=vt(s.vy,Math.sin(s.angle)*s.speed,m),s.x+=s.vx*l,s.y+=s.vy*l}return Object.freeze({tuning:e,create:t,advance:i})}function Li(r,e,t=0){let i=r.sample(e),s=r.sample(e-12),n=r.sample(e+12),a=Math.atan2(n.y-s.y,n.x-s.x);return{x:i.x-Math.sin(a)*t,y:i.y+Math.cos(a)*t,angle:a}}function xd(r,{vehicle:e,laneAssist:t}){let i=yd(e);function s(n,a,o,l,c){let{x:h,y:p}=n;if(i.advance(n,a,o,c),!t||!n.speed)return;let d=l.s,u=n.guidedPose;if(u){let A=(h-u.x)*Math.cos(u.angle)+(p-u.y)*Math.sin(u.angle);d=u.s+A}let g=t===1?Li(r,d):l,y=(p-g.y)*Math.cos(g.angle)-(h-g.x)*Math.sin(g.angle),f=ct(n.steer*46,-26,26),m=n.speed*o,_=vt(y,f,1-Math.exp(-3.4*Math.min(1,n.speed/50)*o)),S=Li(r,d+m,_),x=.42*Math.atan2(_-y,m);n.angle=Qt(n.angle+Qt(S.angle+x,n.angle)*t,0),n.x=vt(n.x,S.x,t),n.y=vt(n.y,S.y,t),n.vx=(n.x-h)/o,n.vy=(n.y-p)/o,t===1&&(n.guidedPose={...S,s:d+m})}return Object.freeze({...i,advance:s})}var Sd=[[0,Ci+29,29],[-66,Ci+40,26],[66,Ci+40,26],[0,-157,21],[0,-72,39],[0,27,74],[0,115,57],[-ii.x,ii.y,16],[ii.x,ii.y,16],[-ci.x,ci.y,21],[ci.x,ci.y,21],[0,Ri-22,22],[-36,Ri-27,24],[36,Ri-27,24]].map(r=>r.map(e=>e*ti)),cs=Math.max(...Sd.map(([r,e,t])=>Math.hypot(r,e)+t));function Ic(r){let e=Math.cos(r.angle),t=Math.sin(r.angle);return Sd.map(([i,s,n])=>({x:r.x-s*e-i*t,y:r.y-s*t+i*e,r:n}))}function Dc(r,e,t,i,s){let n=r.x-e,a=r.y-t,o=Math.hypot(n,a);if(o>=i)return null;let l=o>.001?Math.atan2(a,n):s.angle+Math.PI;return{nx:Math.cos(l),ny:Math.sin(l),depth:i-o,...r}}function Nc(r,e){return e&&(!r||e.depth>r.depth)?e:r}function Uc(r,e){if(Math.abs(r.x-e.x)>cs*2||Math.abs(r.y-e.y)>cs*2)return null;let t=null,i=Ic(e);for(let s of Ic(r))for(let n of i)t=Nc(t,Dc(s,n.x,n.y,s.r+n.r,r));return t}function Oc({trees:r,kerbs:e}){let t=e.flatMap(n=>n.slice(1).map((a,o)=>{let l=n[o],c=a.x-l.x,h=a.y-l.y;return{a:l,dx:c,dy:h,lengthSquared:c*c+h*h}})).filter(n=>n.lengthSquared>0);function i(n){let a=Ic(n),o=null;for(let l of r)if(!(Math.abs(n.x-l.x)>cs+l.r||Math.abs(n.y-l.y)>cs+l.r))for(let c of a)o=Nc(o,Dc(c,l.x,l.y,c.r+l.r,n));for(let{a:l,dx:c,dy:h,lengthSquared:p}of t)if(!(Math.abs(n.x-l.x)>cs+Fr/2+Math.abs(c)||Math.abs(n.y-l.y)>cs+Fr/2+Math.abs(h)))for(let d of a){let u=ct(((d.x-l.x)*c+(d.y-l.y)*h)/p,0,1);o=Nc(o,Dc(d,l.x+c*u,l.y+h*u,d.r+Fr/2,n))}return o}function s(n,a){let o=null;for(let l=0;l<5;l++){let c=i(n),h;for(let y of a){let f=Uc(n,y);f&&(!c||f.depth>c.depth)&&(c=f,h=y)}if(!c)break;let{nx:p,ny:d,depth:u}=c;n.x+=p*(u+.01),n.y+=d*(u+.01);let g=Math.min(0,n.vx*p+n.vy*d);n.vx-=g*p,n.vy-=g*d,!o&&(u>.5||g<-12)&&(n.speed*=h?.78:.58,h&&(h.speed*=.88),o={x:c.x-p*c.r,y:c.y-d*c.r})}return o}return Object.freeze({resolve:s})}var tg=[254,268,281];function Md(r,e){return ls.slice(1).map(({s:t,lane:i},s)=>({...e.create(Li(r,t,i)),s:t,lane:i,pace:tg[s]}))}function Fc(r,e){return Qt(r.sample(e+90).angle,r.sample(e+15).angle)}function Bc(r,e){return 1-Math.min(.38,Math.abs(r)*e)}function bd(r,e,t,i){for(let s of e){let n=Fc(r,s.s),a=s.pace*t.speed*Bc(n,t.corner),o=ct(a,s.speed-200*i,s.speed+101*i),l=s.s+o*i,c=Li(r,l,s.lane);if(e.some(h=>h!==s&&Uc(c,h))){s.speed=0,s.braking=!0;continue}Object.assign(s,c,{s:l,speed:o,braking:s.speed>a+5,steer:ct(n*1.7,-1,1)})}}var ig=[.997,.99,.981],rg=.88,sg=101;function Td(r,e,t,i){let s=`rival-pace-${e}-${t}-${i}`,n=`rival-losses-${e}`,a=r.getJSON(s,null),o=Number.isFinite(a)?ct(a,.16,1):null,l=ct(Number(r.get(n,"0"))||0,0,2);return{paceKey:s,lossesKey:n,average:o,losses:l}}function wd(r,e,{relativePace:t,position:i,learnPace:s}){if(s&&Number.isFinite(t)){let a=ct(t,.16,1),o=e.average===null?a:vt(e.average,a,.55);r.setJSON(e.paceKey,o)}let n=i===1||e.losses===2?0:e.losses+1;r.set(e.lossesKey,n)}function Ed(r,e,t,i,s){if(!s.length)return;let{maxSpeed:n,acceleration:a}=e.vehicle,o=t.average??vt(.69,1,e.laneAssist),l=n/(2*Math.max(50,a-n*.17)),c=r.length*i,h=t.average===null?c/(n*o)+l:c/(n*o),p=Math.ceil(r.length/16),d=0;for(let y=0;y<p;y++)d+=1/Bc(Fc(r,r.length*y/p),e.opponents.corner);let u=d/p,g=h/(t.losses===2?rg:1);s.forEach((y,f)=>{let m=c-y.s,_=m/g,S=_/(2*sg),x=1+.009*(_/180)**2;y.pace=m*u*x*ig[f]/Math.max(g-S,g*.8)})}var ln=["3","4","5","6","7","8","9-10","11-13","14+"];var Ad={3:1,4:2,5:3,6:4,7:5,8:6,"9-10":7,"11-13":8,"14+":9},cn=r=>Ad[r]??Ad[6];function Gc({config:r,minLevel:e=1,maxLevel:t=10}){let i=n=>Math.min(t,Math.max(e,Math.round(n))),s=["fast","comfortable","normal","struggled","abandoned"];return class kc{constructor({level:a,age:o="6",winScore:l=0,history:c=[],played:h=0,fastStreak:p=0}={}){this.age=o,this.level=i(a??cn(o)),this.winScore=l,this.history=c.slice(-r.historySize),this.played=h,this.fastStreak=p}static start(a){return new kc({age:a})}static restore(a){let o=a&&typeof a=="object"?a:{},l=(c,h)=>Number.isFinite(c)?c:h;return new kc({age:ln.includes(o.age)?o.age:"6",level:Number.isFinite(o.level)?o.level:void 0,winScore:Math.max(0,l(o.winScore,0)),history:Array.isArray(o.history)?o.history.filter(c=>s.includes(c)):[],played:Math.max(0,l(o.played,0)),fastStreak:Math.max(0,l(o.fastStreak,0))})}get abandonStreak(){let a=0;for(let o=this.history.length-1;o>=0&&this.history[o]==="abandoned";o--)a++;return a}get handLevel(){return i(this.level-(this.abandonStreak>0?1:0))}record({outcome:a,assisted:o=!1}){let l=this.level;if(a!=="abandoned"&&(this.played+=1),o)return{change:null,level:this.level,from:l};this.fastStreak=a==="fast"?this.fastStreak+1:0,this.history.push(a),this.history=this.history.slice(-r.historySize),a==="abandoned"?this.winScore=Math.max(0,this.winScore-1):this.winScore+=r.scores[a];let c=this.history.slice(-3),h=c.filter(g=>g==="struggled").length,p=c.filter(g=>g==="abandoned").length,d=null,u=1;return(h>=r.downStruggled||p>=r.downAbandons)&&this.level>e?d="down":this.winScore>=r.upScore&&this.level<t&&(d="up",this.fastStreak>=2&&(u=2)),d&&(this.level=i(this.level+(d==="up"?u:-1)),this.winScore=0,this.history=[]),{change:d,level:this.level,from:l}}toJSON(){return{age:this.age,level:this.level,winScore:this.winScore,history:this.history,played:this.played,fastStreak:this.fastStreak}}}}var Cd=Gc({maxLevel:1/0,config:{upScore:4,scores:{fast:3,comfortable:2,normal:0,struggled:0},downStruggled:2,downAbandons:2,historySize:5}});function Ua(r,e){let t=r.getJSON(`progress-${e}`,null);return t?.age===e?Cd.restore(t):Cd.start(e)}function Rd({age:r,handLevel:e,played:t}){let i=ct((e-cn(r))/14,0,1),s=vt(185,335,i),n=Math.max(1,e-(t%4===3?2:0));return{laneAssist:1-i,vehicle:{maxSpeed:s,acceleration:vt(130,205,i),maxTurnRate:vt(1.2,2.65,i),fullSteerAt:vt(55,75,i),highSpeedSteerLoss:vt(.12,.34,i),steeringResponse:vt(6,16,i),roadGrip:vt(36,12,i)},grassGrip:vt(17,5,i),opponents:{speed:s/335*(.97+.13*(1-Math.exp(-n/10))),corner:[.51,.44,.54,.58][t%4]}}}function Ld({returns:r,seconds:e,offRoadSeconds:t,trackLength:i,maxSpeed:s}){let n=i/(e*s),a=t/e;return r>=3||n<.39||a>.18?"struggled":!r&&n>.76&&a<.015?"fast":r<=1&&n>.54&&a<.06?"comfortable":"normal"}var hs=.86,Pd={current:{},maximumStability:{maxSpeed:145,laneAssist:100,sensitivity:35,acceleration:125,braking:350,maxTurnRate:1.1,fullSteerAt:55,highSpeedSteerLoss:8,steeringResponse:5,roadGrip:40,grassGrip:22,opponentCorner:65},stable:{maxSpeed:185,laneAssist:65,sensitivity:50,acceleration:150,braking:330,maxTurnRate:1.5,fullSteerAt:60,highSpeedSteerLoss:14,steeringResponse:8,roadGrip:28,grassGrip:14,opponentCorner:56},realistic:{maxSpeed:245,laneAssist:0,sensitivity:75,acceleration:180,braking:315,maxTurnRate:2,fullSteerAt:70,highSpeedSteerLoss:25,steeringResponse:12,roadGrip:18,grassGrip:8,opponentCorner:50},veryRealistic:{maxSpeed:288,laneAssist:0,sensitivity:100,acceleration:205,braking:315,maxTurnRate:2.65,fullSteerAt:75,highSpeedSteerLoss:34,steeringResponse:16,roadGrip:12,grassGrip:5,opponentCorner:44}},Oa=Object.keys(Pd),hn={maxSpeed:[40,350],laneAssist:[0,100],sensitivity:[35,145],acceleration:[125,400],braking:[80,650],maxTurnRate:[.4,4],fullSteerAt:[15,150],highSpeedSteerLoss:[0,80],steeringResponse:[2,32],roadGrip:[4,60],grassGrip:[1,45],grassDrag:[0,150],grassSpeed:[20,250],grassOverspeed:[0,8],returnDistance:[100,400],returnDelay:[.15,8],opponentSpeed:[25,135],opponentCorner:[0,120]};function Fa(r,e){return typeof e=="number"&&Number.isFinite(e)?ct(e,...hn[r]):void 0}function Id(r,e,t,i){let s=Rd(r),n=vd(s.grassGrip),a={...s.vehicle,maxSpeed:s.vehicle.maxSpeed*hs,braking:315,laneAssist:s.laneAssist*100,sensitivity:i,highSpeedSteerLoss:s.vehicle.highSpeedSteerLoss*100,grassGrip:n.grip,grassDrag:n.drag,grassSpeed:n.softSpeedLimit*hs,grassOverspeed:n.overspeedDrag,returnDistance:156,returnDelay:1.05,opponentSpeed:100,opponentCorner:s.opponents.corner*100,...Pd[e]};for(let y of Object.keys(hn))a[y]=Fa(y,t?.[y])??a[y];let{maxSpeed:o,acceleration:l,braking:c,maxTurnRate:h,fullSteerAt:p,highSpeedSteerLoss:d,steeringResponse:u,roadGrip:g}=a;return{values:a,laneAssist:a.laneAssist/100,vehicle:{maxSpeed:o/hs,acceleration:l,braking:c,maxTurnRate:h,fullSteerAt:p,highSpeedSteerLoss:d/100,steeringResponse:u,roadGrip:g},grass:{grip:a.grassGrip,drag:a.grassDrag,softSpeedLimit:a.grassSpeed/hs,overspeedDrag:a.grassOverspeed},opponents:{speed:a.opponentSpeed/100,corner:a.opponentCorner/100}}}var Dd={ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",Space:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"},ng=Object.freeze(["circle","arrows","wheel"]);function Nd(r){return Math.sign(r)*ct((Math.abs(r)-.09)/(1-.09),0,1)}function Ud({root:r,circle:e,thumb:t,wheel:i,wheelRim:s,keyboardTarget:n=window}){let a=new AbortController,o=[...r.querySelectorAll("[data-drive]")],l=new Map,c=new Map,h="arrows",p=1,d=!1,u,g;function y(C,E,P,U=!1){C.addEventListener(E,P,{capture:U,signal:a.signal})}function f(C){let E=c.get(C);E&&(c.delete(C),E.hasPointerCapture(C)&&E.releasePointerCapture(C),C===u?.id&&(u=void 0,t.style.transform=""),C===g?.id&&(g=void 0,s.style.transform=""),[...c.values()].includes(E)||E.classList.remove("active"))}function m(C){let E=C.currentTarget;C.preventDefault(),E.setPointerCapture(C.pointerId),c.set(C.pointerId,E),E.classList.add("active")}function _(){l.clear();for(let C of c.keys())f(C)}function S(C){ng.includes(C.mode)&&(h!==C.mode&&_(),h=C.mode,r.dataset.mode=h),typeof C.mirrored=="boolean"&&(r.dataset.mirrored!==String(C.mirrored)&&_(),r.dataset.mirrored=String(C.mirrored)),Number.isFinite(C.sensitivity)&&(p=ct(C.sensitivity,.3,2))}function x(C){d!==C&&(d=C,d||_())}y(e,"pointerdown",C=>{if(!d||u||C.button!==0)return;let E=e.getBoundingClientRect();Math.hypot(C.clientX-E.left-E.width/2,C.clientY-E.top-E.height/2)>E.width*.3||(m(C),u={id:C.pointerId,x:C.clientX,y:C.clientY,range:E.width*.28,horizontal:0,vertical:0})}),y(e,"pointermove",C=>{if(C.pointerId!==u?.id)return;let{x:E,y:P,range:U}=u;u.horizontal=Nd((C.clientX-E)/U),u.vertical=Nd((C.clientY-P)/U),t.style.transform=`translate(${u.horizontal*U*.55}px, ${u.vertical*U*.55}px)`});function A(C){let E=i.getBoundingClientRect(),P=C.clientX-E.left-E.width/2,U=C.clientY-E.top-E.height/2;return{angle:Math.atan2(U,P),radius:Math.hypot(P,U),minRadius:E.width*.13}}y(i,"pointerdown",C=>{if(!d||g||C.button!==0)return;m(C);let E=A(C);g={id:C.pointerId,value:0,angle:E.radius>E.minRadius?E.angle:null}}),y(i,"pointermove",C=>{if(C.pointerId!==g?.id)return;let E=A(C);if(E.radius<=E.minRadius){g.angle=null;return}g.angle!==null&&(g.value=ct(g.value+Qt(E.angle,g.angle)/1.12,-1,1),s.style.transform=`rotate(${g.value*64}deg)`),g.angle=E.angle});let w=r.ownerDocument.defaultView;for(let C of["pointerup","pointercancel","lostpointercapture"])y(w,C,E=>f(E.pointerId),!0);y(w,"pointermove",C=>{C.buttons===0&&f(C.pointerId)},!0);for(let C of["blur","pagehide","orientationchange"])y(w,C,_);y(r.ownerDocument,"visibilitychange",()=>{r.ownerDocument.hidden&&_()});for(let C of o)y(C,"pointerdown",E=>{d&&E.button===0&&m(E)});y(n,"keydown",C=>{!d||!Object.hasOwn(Dd,C.code)||(C.preventDefault(),l.set(C.code,Dd[C.code]))}),y(n,"keyup",C=>l.delete(C.code));function v(){if(!d)return{steer:0,throttle:0,brake:0};let C=new Set(l.values());for(let B of c.values())C.add(B.dataset.drive);let E=Number(C.has("right"))-Number(C.has("left")),P=Number(C.has("gas")),U=Number(C.has("brake"));if(h==="circle"){E+=u?.horizontal??0;let B=u?.vertical??0;P=Math.max(P,B),U=Math.max(U,-B)}else h==="wheel"&&(E+=g?.value||0);return{steer:ct(E*p,-1,1),throttle:U>0?0:P,brake:U}}function M(){x(!1),a.abort()}return Object.freeze({configure:S,setEnabled:x,read:v,reset:_,destroy:M})}function Hc(r,e=0){let t=new Path2D;for(let i=0;i<r.samples.length-1;i++){let s=r.sample(r.samples[i].s,e);i===0?t.moveTo(s.x,s.y):t.lineTo(s.x,s.y)}return r.closed&&t.closePath(),t}function un(r,{route:e,obstacles:t}){let{halfWidth:i}=e,s=Hc(e),n=Hc(e,-i+5),a=Hc(e,i-5),o=new Path2D;for(let[y,...f]of t.kerbs){o.moveTo(y.x,y.y);for(let m of f)o.lineTo(m.x,m.y)}let l=La(r,{color:"#426740",size:160,density:5200,darkGrain:"#17231b29",lightGrain:"#f1efcf1b",random:Ia(3)}),c=La(r,{random:Ia(93)}),h=[[521,1414],[531,1444],[540,1474],[552,1504]];function p(y,f,m,_=[]){r.strokeStyle=f,r.lineWidth=m,r.setLineDash(_),r.stroke(y),r.setLineDash([])}function d(y){let f=[["#234831","#35623b","#4a7449"],["#284a2f","#446e3e","#59794b"],["#234334","#30583d","#44744c"]];for(let{x:m,y:_,r:S,tone:x}of t.trees){if(m+S*2<y.left||m-S*2>y.right||_+S*2<y.top||_-S*2>y.bottom)continue;let[A,w,v]=f[x];r.fillStyle="#172d2180",r.beginPath(),r.ellipse(m+S*.68,_+S*.55,S*1.15,S*.75,.35,0,Ut),r.fill(),r.fillStyle=A,r.beginPath(),r.arc(m,_,S,0,Ut),r.fill(),r.fillStyle=w,r.beginPath(),r.arc(m-S*.17,_-S*.21,S*.78,0,Ut),r.fill(),r.fillStyle=v,r.beginPath(),r.arc(m-S*.32,_-S*.34,S*.43,0,Ut),r.fill()}}function u(y){r.fillStyle=l,r.fillRect(y.left,y.top,y.right-y.left,y.bottom-y.top),r.fillStyle="#7fa46126";for(let S=Math.floor(y.left/124)*124;S<y.right;S+=124)r.fillRect(S,y.top,62,y.bottom-y.top);d(y),r.lineJoin="round",p(s,"#213e32",190),p(s,"#829474",173),p(s,"#b1a482",160),p(s,c,i*2+2),p(s,"#29373d12",36),p(n,"#dee0d1cb",3),p(a,"#dee0d1cb",3),r.lineCap="round",p(o,"#efeadb",Fr),r.lineCap="butt",p(o,"#dc543e",Fr,[12,12]);let f=e.sample(0);r.save(),r.translate(f.x,f.y),r.rotate(f.angle+Math.PI/2);for(let S=0;S<16;S++)for(let x=0;x<2;x++)r.fillStyle=(S+x)%2?"#202526":"#eeeadd",r.fillRect(-64+S*8,-8+x*8,8,8);r.restore();let m=qi.width*ti+6,_=qi.length*ti+6;for(let{s:S,lane:x}of ls.slice(1)){let A=Li(e,S,x);r.save(),r.translate(A.x,A.y),r.rotate(A.angle+Math.PI/2),r.strokeStyle="#e5e3d899",r.lineWidth=2,r.strokeRect(-m/2,-_/2,m,_),r.restore()}if(e===os){r.fillStyle="#29392d",r.fillRect(229,1241,103,400),r.fillStyle="#777c67",r.fillRect(244,1256,80,368),r.fillStyle="#19261e",r.fillRect(210,1319,94,247),r.fillStyle="#d7e1c4",r.fillRect(202,1310,94,247),r.fillStyle="#7a8a78",r.fillRect(211,1310,16,247);for(let S=1325;S<1540;S+=17)r.fillStyle="#a4b39b",r.fillRect(227,S,65,3);r.save(),r.translate(267,1433),r.rotate(-Math.PI/2),r.fillStyle="#233726",r.font="900 17px system-ui",r.textAlign="center",r.fillText("VALLE VERDE",0,0),r.restore();for(let[S,x]of h)r.fillStyle="#2c3b2b",r.fillRect(S-5,x-5,10,10),r.fillStyle="#ff884b",r.beginPath(),r.arc(S,x,4,0,Ut),r.fill(),r.fillStyle="#fff1cb",r.fillRect(S-2,x-1,4,2)}}function g({x:y,y:f,remaining:m}){let _=4+19*(1-m);r.save(),r.globalAlpha=m,r.strokeStyle="#ffe5ae",r.lineWidth=2.5;for(let S=0;S<5;S++){let x=S*Ut/5+.32;r.beginPath(),r.moveTo(y+Math.cos(x)*_*.4,f+Math.sin(x)*_*.4),r.lineTo(y+Math.cos(x)*_,f+Math.sin(x)*_),r.stroke()}r.restore()}return Object.freeze({drawGround:u,drawImpact:g,road:s})}var _p=0,Eh=1,yp=2;var ea=1,xp=2,Hs=3,Er=0,Zt=1,Fi=2,jr=0,Vs=1,Ah=2,Ch=3,Rh=4,Sp=5;var qr=100,Mp=101,bp=102,Tp=103,wp=104,Ep=200,Ap=201,Cp=202,Rp=203,Lh=204,Ph=205,Lp=206,Pp=207,Ip=208,Dp=209,Np=210,Up=211,Op=212,Fp=213,Bp=214,go=0,vo=1,_o=2,Es=3,yo=4,xo=5,So=6,Mo=7,Ih=0,zp=1,kp=2,Bi=0,Dh=1,Nh=2,Uh=3,Oh=4,Fh=5,Bh=6,zh=7;var kh=300,Yr=301,Ws=302,pl=303,ml=304,bo=1e3,Ii=1001,To=1002,Ft=1003,Gp=1004;var ta=1005;var $t=1006,fl=1007;var hr=1008;var ei=1009,Gh=1010,Hh=1011,Xs=1012,gl=1013,bi=1014,fi=1015,Ti=1016,vl=1017,_l=1018,$r=1020,Vh=35902,Wh=35899,Xh=1021,jh=1022,wi=1023,ir=1026,ur=1027,yl=1028,xl=1029,Ar=1030,Sl=1031;var Ml=1033,ia=33776,ra=33777,sa=33778,na=33779,bl=35840,Tl=35841,wl=35842,El=35843,Al=36196,Cl=37492,Rl=37496,Ll=37488,Pl=37489,aa=37490,Il=37491,Dl=37808,Nl=37809,Ul=37810,Ol=37811,Fl=37812,Bl=37813,zl=37814,kl=37815,Gl=37816,Hl=37817,Vl=37818,Wl=37819,Xl=37820,jl=37821,ql=36492,Yl=36494,$l=36495,Zl=36283,Jl=36284,oa=36285,Kl=36286;var bn=2300,wo=2301,po=2302,fh=2303,gh=2400,vh=2401,_h=2402;var Hp=3200;var Ql=0,Vp=1,dr="",jt="srgb",Tn="srgb-linear",wn="linear",ht="srgb";var mo=7680;var Wp=519,Xp=512,jp=513,qp=514,qh=515,Yp=516,$p=517,Yh=518,$h=519,Zp=35044;var Zh="300 es",ui=2e3,As=2001;function ag(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function og(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function En(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Jp(){let r=En("canvas");return r.style.display="block",r}var Od={},Cs=null;function Jh(...r){let e="THREE."+r.shift();Cs?Cs("log",e,...r):console.log(e,...r)}function Kp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Be(...r){r=Kp(r);let e="THREE."+r.shift();if(Cs)Cs("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function He(...r){r=Kp(r);let e="THREE."+r.shift();if(Cs)Cs("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function xn(...r){let e=r.join(" ");e in Od||(Od[e]=!0,Be(...r))}function Qp(r,e,t){return new Promise(function(i,s){function n(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}var em={[go]:go,[_o]:So,[yo]:yo,[Es]:xo,[vo]:vo,[So]:_o,[Mo]:Mo,[xo]:Es},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let n=s.indexOf(t);n!==-1&&s.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let n=0,a=s.length;n<a;n++)s[n].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fo=Math.PI/180,Eo=180/Math.PI;function js(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[r&255]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function lg(r,e){return(r%e+e)%e}function Vc(r,e,t){return(1-t)*r+t*e}function tm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Kh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cg(r,e){if(e.constructor===Float32Array)return r;let t=Kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function hg(r,e){if(e.constructor===Float32Array)return r;let t=Kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*s+e.x,this.y=n*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,n,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=n[a+0],u=n[a+1],g=n[a+2],y=n[a+3];if(p!==y||l!==d||c!==u||h!==g){let f=l*d+c*u+h*g+p*y;f<0&&(d=-d,u=-u,g=-g,y=-y,f=-f);let m=1-o;if(f<.9995){let _=Math.acos(f),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,p=p*m+y*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,p=p*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,n,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=n[a],d=n[a+1],u=n[a+2],g=n[a+3];return e[t]=o*g+h*p+l*u-c*d,e[t+1]=l*g+h*d+c*p-o*u,e[t+2]=c*g+h*u+o*d-l*p,e[t+3]=h*g-o*p-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,n=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(n/2),d=l(i/2),u=l(s/2),g=l(n/2);switch(a){case"XYZ":this._x=d*h*p+c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p-d*u*g;break;case"YXZ":this._x=d*h*p+c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p+d*u*g;break;case"ZXY":this._x=d*h*p-c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p-d*u*g;break;case"ZYX":this._x=d*h*p-c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p+d*u*g;break;case"YZX":this._x=d*h*p+c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p-d*u*g;break;case"XZY":this._x=d*h*p-c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p+d*u*g;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],n=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(n-c)*u,this._z=(a-s)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(n+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(n-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-s)/u,this._x=(n+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,n=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-n*l,this._y=s*h+a*l+n*o-i*c,this._z=n*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-n*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,n=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,n=-n,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+n*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+n*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*s,this.y=n[1]*t+n[4]*i+n[7]*s,this.z=n[2]*t+n[5]*i+n[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*s+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*s+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*s+n[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,n=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-n*s),p=2*(n*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-n*p,this.z=s+l*p+n*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*s,this.y=n[1]*t+n[5]*i+n[9]*s,this.z=n[2]*t+n[6]*i+n[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,n=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-n*o,this.y=n*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new L,Fd=new di,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,n,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,o,l,c)}set(e,t,i,s,n,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=n,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],u=i[5],g=i[8],y=s[0],f=s[3],m=s[6],_=s[1],S=s[4],x=s[7],A=s[2],w=s[5],v=s[8];return n[0]=a*y+o*_+l*A,n[3]=a*f+o*S+l*w,n[6]=a*m+o*x+l*v,n[1]=c*y+h*_+p*A,n[4]=c*f+h*S+p*w,n[7]=c*m+h*x+p*v,n[2]=d*y+u*_+g*A,n[5]=d*f+u*S+g*w,n[8]=d*m+u*x+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*n*h+i*o*l+s*n*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*n,u=c*n-a*l,g=t*p+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=p*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*n-o*t)*y,e[6]=u*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*n)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,n,a,o){let l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new Xe,Bd=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let r={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===ht&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dr?wn:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Tn]:{primaries:e,whitePoint:i,transfer:wn,toXYZ:Bd,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Bd,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),r}var Ke=ug();function tr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ws(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var us,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{us===void 0&&(us=En("canvas")),us.width=e.width,us.height=e.height;let s=us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=En("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),n=s.data;for(let a=0;a<n.length;a++)n[a]=tr(n[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dg=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?n.push(jc(s[a].image)):n.push(jc(s[a]))}else n=jc(s);i.url=n}return t||(e.images[this.uuid]=i),i}};function jc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ao.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var pg=0,qc=new L,Yt=class r extends Ui{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Ii,s=Ii,n=$t,a=hr,o=wi,l=ei,c=r.DEFAULT_ANISOTROPY,h=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=js(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bo:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bo:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=kh,Yt.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,n,a=e.elements,o=a[0],l=a[4],c=a[8],h=a[1],p=a[5],d=a[9],u=a[2],g=a[6],y=a[10];if(Math.abs(l-h)<.01&&Math.abs(c-u)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+u)<.1&&Math.abs(d+g)<.1&&Math.abs(o+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(o+1)/2,_=(p+1)/2,S=(y+1)/2,x=(l+h)/4,A=(c+u)/4,w=(d+g)/4;return m>_&&m>S?m<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(m),s=x/i,n=A/i):_>S?_<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(_),i=x/s,n=w/s):S<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(S),i=A/n,s=w/n),this.set(i,s,n,t),this}let f=Math.sqrt((g-d)*(g-d)+(c-u)*(c-u)+(h-l)*(h-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(c-u)/f,this.z=(h-l)/f,this.w=Math.acos((o+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let n=0;n<s;n++)this.textures[n]=new Yt({width:e,height:t,depth:i.depth}),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,n=this.textures.length;s<n;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Co{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},An=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,n,a,o,l,c,h,p,d,u,g,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,o,l,c,h,p,d,u,g,y,f)}set(e,t,i,s,n,a,o,l,c,h,p,d,u,g,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=n,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=d,m[3]=u,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),n=1/ds.setFromMatrixColumn(e,1).length(),a=1/ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,n=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(n),p=Math.sin(n);if(e.order==="XYZ"){let d=a*h,u=a*p,g=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*p,g=c*h,y=c*p;t[0]=d+y*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*p,g=c*h,y=c*p;t[0]=d-y*o,t[4]=-a*p,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*p,g=o*h,y=o*p;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+y,t[1]=l*p,t[5]=y*c+d,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-d*p,t[8]=g*p+u,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*p+g,t[10]=d-y*p}else if(e.order==="XZY"){let d=a*l,u=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+y,t[5]=a*h,t[9]=u*p-g,t[2]=g*p-u,t[6]=o*h,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mg,e,fg)}lookAt(e,t,i){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),vr.crossVectors(i,ri),vr.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),vr.crossVectors(i,ri)),vr.normalize(),Ba.crossVectors(ri,vr),s[0]=vr.x,s[4]=Ba.x,s[8]=ri.x,s[1]=vr.y,s[5]=Ba.y,s[9]=ri.y,s[2]=vr.z,s[6]=Ba.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],u=i[13],g=i[2],y=i[6],f=i[10],m=i[14],_=i[3],S=i[7],x=i[11],A=i[15],w=s[0],v=s[4],M=s[8],C=s[12],E=s[1],P=s[5],U=s[9],B=s[13],I=s[2],V=s[6],X=s[10],H=s[14],K=s[3],q=s[7],Y=s[11],ee=s[15];return n[0]=a*w+o*E+l*I+c*K,n[4]=a*v+o*P+l*V+c*q,n[8]=a*M+o*U+l*X+c*Y,n[12]=a*C+o*B+l*H+c*ee,n[1]=h*w+p*E+d*I+u*K,n[5]=h*v+p*P+d*V+u*q,n[9]=h*M+p*U+d*X+u*Y,n[13]=h*C+p*B+d*H+u*ee,n[2]=g*w+y*E+f*I+m*K,n[6]=g*v+y*P+f*V+m*q,n[10]=g*M+y*U+f*X+m*Y,n[14]=g*C+y*B+f*H+m*ee,n[3]=_*w+S*E+x*I+A*K,n[7]=_*v+S*P+x*V+A*q,n[11]=_*M+S*U+x*X+A*Y,n[15]=_*C+S*B+x*H+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],u=e[14],g=e[3],y=e[7],f=e[11],m=e[15],_=l*u-c*d,S=o*u-c*p,x=o*d-l*p,A=a*u-c*h,w=a*d-l*h,v=a*p-o*h;return t*(y*_-f*S+m*x)-i*(g*_-f*A+m*w)+s*(g*S-y*A+m*v)-n*(g*x-y*w+f*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(n*h-o*l)+s*(n*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],u=e[11],g=e[12],y=e[13],f=e[14],m=e[15],_=t*o-i*a,S=t*l-s*a,x=t*c-n*a,A=i*l-s*o,w=i*c-n*o,v=s*c-n*l,M=h*y-p*g,C=h*f-d*g,E=h*m-u*g,P=p*f-d*y,U=p*m-u*y,B=d*m-u*f,I=_*B-S*U+x*P+A*E-w*C+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return e[0]=(o*B-l*U+c*P)*V,e[1]=(s*U-i*B-n*P)*V,e[2]=(y*v-f*w+m*A)*V,e[3]=(d*w-p*v-u*A)*V,e[4]=(l*E-a*B-c*C)*V,e[5]=(t*B-s*E+n*C)*V,e[6]=(f*x-g*v-m*S)*V,e[7]=(h*v-d*x+u*S)*V,e[8]=(a*U-o*E+c*M)*V,e[9]=(i*E-t*U-n*M)*V,e[10]=(g*w-y*x+m*_)*V,e[11]=(p*x-h*w-u*_)*V,e[12]=(o*C-a*P-l*M)*V,e[13]=(t*P-i*C+s*M)*V,e[14]=(y*S-g*A-f*_)*V,e[15]=(h*A-p*S+d*_)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,n=e.z;return t[0]*=i,t[4]*=s,t[8]*=n,t[1]*=i,t[5]*=s,t[9]*=n,t[2]*=i,t[6]*=s,t[10]*=n,t[3]*=i,t[7]*=s,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),n=1-i,a=e.x,o=e.y,l=e.z,c=n*a,h=n*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,n*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,n,a){return this.set(1,i,n,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,n=t._x,a=t._y,o=t._z,l=t._w,c=n+n,h=a+a,p=o+o,d=n*c,u=n*h,g=n*p,y=a*h,f=a*p,m=o*p,_=l*c,S=l*h,x=l*p,A=i.x,w=i.y,v=i.z;return s[0]=(1-(y+m))*A,s[1]=(u+x)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(u-x)*w,s[5]=(1-(d+m))*w,s[6]=(f+_)*w,s[7]=0,s[8]=(g+S)*v,s[9]=(f-_)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),t.identity(),this;let a=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),l=ds.set(s[8],s[9],s[10]).length();n<0&&(a=-a),_i.copy(this);let c=1/a,h=1/o,p=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=p,_i.elements[9]*=p,_i.elements[10]*=p,t.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,n,a,o=ui,l=!1){let c=this.elements,h=2*n/(t-e),p=2*n/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),g,y;if(l)g=n/(a-n),y=a*n/(a-n);else if(o===ui)g=-(a+n)/(a-n),y=-2*a*n/(a-n);else if(o===As)g=-a/(a-n),y=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,n,a,o=ui,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),u=-(i+s)/(i-s),g,y;if(l)g=1/(a-n),y=a/(a-n);else if(o===ui)g=-2/(a-n),y=-(a+n)/(a-n);else if(o===As)g=-1/(a-n),y=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ds=new L,_i=new Ye,mg=new L(0,0,0),fg=new L(1,1,1),vr=new L,Ba=new L,ri=new L,kd=new Ye,Gd=new di,rr=class r{constructor(e=0,t=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,n=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rr.DEFAULT_ORDER="XYZ";var Cn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gg=0,Hd=new L,ps=new di,$i=new Ye,za=new L,dn=new L,vg=new L,_g=new di,Vd=new L(1,0,0),Wd=new L(0,1,0),Xd=new L(0,0,1),jd={type:"added"},yg={type:"removed"},ms={type:"childadded",child:null},Yc={type:"childremoved",child:null},It=class r extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new L,t=new rr,i=new di,s=new L(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Xe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Wd,e)}rotateZ(e){return this.rotateOnAxis(Xd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Wd,e)}translateZ(e){return this.translateOnAxis(Xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?za.copy(e):za.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(dn,za,this.up):$i.lookAt(za,dn,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),ps.setFromRotationMatrix($i),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),ms.child=e,this.dispatchEvent(ms),ms.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yg),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let n=this.children[i].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let n=0,a=s.length;n<a;n++)s[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dn,e,vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dn,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,n=this.matrix.elements;n[12]+=t-n[0]*t-n[4]*i-n[8]*s,n[13]+=i-n[1]*t-n[5]*i-n[9]*s,n[14]+=s-n[2]*t-n[6]*i-n[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];n(e.shapes,p)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(e.materials,this.material[l]));s.material=o}else s.material=n(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(n(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new L(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,n=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&n!==null&&(s=n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Di;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},ka={h:0,s:0,l:0};function $c(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=lg(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=$c(a,n,e+1/3),this.g=$c(a,n,e),this.b=$c(a,n,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function i(n){n!==void 0&&parseFloat(n)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,t);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=s[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=im[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Ke.workingToColorSpace(Gt.copy(this),e),Math.round(Je(Gt.r*255,0,255))*65536+Math.round(Je(Gt.g*255,0,255))*256+Math.round(Je(Gt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Gt.copy(this),t);let i=Gt.r,s=Gt.g,n=Gt.b,a=Math.max(i,s,n),o=Math.min(i,s,n),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-n)/p+(s<n?6:0);break;case s:l=(n-i)/p+2;break;case n:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=jt){Ke.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,s=Gt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(ka);let i=Vc(_r.h,ka.h,t),s=Vc(_r.s,ka.s,t),n=Vc(_r.l,ka.l,t);return this.setHSL(i,s,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*s,this.g=n[1]*t+n[4]*i+n[7]*s,this.b=n[2]*t+n[5]*i+n[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new je;je.NAMES=im;var Rn=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new L,Zi=new L,Zc=new L,Ji=new L,fs=new L,gs=new L,qd=new L,Jc=new L,Kc=new L,Qc=new L,eh=new dt,th=new dt,ih=new dt,er=class r{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yi.subVectors(e,t),s.cross(yi);let n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(e,t,i,s,n){yi.subVectors(s,t),Zi.subVectors(i,t),Zc.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(Zi),l=yi.dot(Zc),c=Zi.dot(Zi),h=Zi.dot(Zc),p=a*c-o*o;if(p===0)return n.set(0,0,0),null;let d=1/p,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return n.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,s,n,a,o,l){return this.getBarycoord(e,t,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,i,s,n,a){return eh.setScalar(0),th.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(eh,n.x),a.addScaledVector(th,n.y),a.addScaledVector(ih,n.z),a}static isFrontFacing(e,t,i,s){return yi.subVectors(i,t),Zi.subVectors(e,t),yi.cross(Zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),yi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,n){return r.getInterpolation(e,this.a,this.b,this.c,t,i,s,n)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,n=this.c,a,o;fs.subVectors(s,i),gs.subVectors(n,i),Jc.subVectors(e,i);let l=fs.dot(Jc),c=gs.dot(Jc);if(l<=0&&c<=0)return t.copy(i);Kc.subVectors(e,s);let h=fs.dot(Kc),p=gs.dot(Kc);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(fs,a);Qc.subVectors(e,n);let u=fs.dot(Qc),g=gs.dot(Qc);if(g>=0&&u<=g)return t.copy(n);let y=u*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(gs,o);let f=h*g-u*p;if(f<=0&&p-h>=0&&u-g>=0)return qd.subVectors(n,s),o=(p-h)/(p-h+(u-g)),t.copy(s).addScaledVector(qd,o);let m=1/(f+y+d);return a=y*m,o=d*m,t.copy(i).addScaledVector(fs,a).addScaledVector(gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=n.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(n,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let n=0,a=s.length;n<a;n++)this.expandByObject(s[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pn),Ha.subVectors(this.max,pn),vs.subVectors(e.a,pn),_s.subVectors(e.b,pn),ys.subVectors(e.c,pn),yr.subVectors(_s,vs),xr.subVectors(ys,_s),Br.subVectors(vs,ys);let t=[0,-yr.z,yr.y,0,-xr.z,xr.y,0,-Br.z,Br.y,yr.z,0,-yr.x,xr.z,0,-xr.x,Br.z,0,-Br.x,-yr.y,yr.x,0,-xr.y,xr.x,0,-Br.y,Br.x,0];return!rh(t,vs,_s,ys,Ha)||(t=[1,0,0,0,1,0,0,0,1],!rh(t,vs,_s,ys,Ha))?!1:(Va.crossVectors(yr,xr),t=[Va.x,Va.y,Va.z],rh(t,vs,_s,ys,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new L,new L,new L,new L,new L,new L,new L,new L],xi=new L,Ga=new pi,vs=new L,_s=new L,ys=new L,yr=new L,xr=new L,Br=new L,pn=new L,Ha=new L,Va=new L,zr=new L;function rh(r,e,t,i,s){for(let n=0,a=r.length-3;n<=a;n+=3){zr.fromArray(r,n);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),l=e.dot(zr),c=t.dot(zr),h=i.dot(zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var aM=Sg();function Sg(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let n=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:n,exponentTable:a,offsetTable:o}}var Pt=new L,Wa=new Q,Mg=0,Mi=class extends Ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zp,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?Kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hg(e,this.array)}};var Pn=class extends Mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var In=class extends Mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Oe=class extends Mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},bg=new pi,mn=new L,sh=new L,mi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bg.setFromPoints(e).getCenter(i);let s=0;for(let n=0,a=e.length;n<a;n++)s=Math.max(s,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mn.subVectors(e,this.center);let t=mn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mn,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mn.copy(e.center).add(sh)),this.expandByPoint(mn.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,hi=new Ye,nh=new It,xs=new L,si=new pi,fn=new pi,Ot=new L,_t=class r extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ag(e)?In:Pn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new Xe().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,n=e.length;s<n;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let n=e[s];t.setXYZ(s,n.x,n.y,n.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let n=t[i];si.setFromBufferAttribute(n),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let o=t[n];fn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(si.min,fn.min),si.expandByPoint(Ot),Ot.addVectors(si.max,fn.max),si.expandByPoint(Ot)):(si.expandByPoint(fn.min),si.expandByPoint(fn.max))}si.getCenter(i);let s=0;for(let n=0,a=e.count;n<a;n++)Ot.fromBufferAttribute(e,n),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let n=0,a=t.length;n<a;n++){let o=t[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(e,c),Ot.add(xs)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,n=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new L,l[C]=new L;let h=new L,p=new L,d=new L,u=new Q,g=new Q,y=new Q,f=new L,m=new L;function _(C,E,P){c[C]=c[E]=c[P]=1,h.fromBufferAttribute(i,C),p.fromBufferAttribute(i,E),d.fromBufferAttribute(i,P),u.fromBufferAttribute(n,C),g.fromBufferAttribute(n,E),y.fromBufferAttribute(n,P),p.sub(h),d.sub(h),g.sub(u),y.sub(u);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(f.copy(p).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(U),m.copy(d).multiplyScalar(g.x).addScaledVector(p,-y.x).multiplyScalar(U),o[C].add(f),o[E].add(f),o[P].add(f),l[C].add(m),l[E].add(m),l[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,E=S.length;C<E;++C){let P=S[C],U=P.start,B=P.count;for(let I=U,V=U+B;I<V;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new L,A=new L,w=new L,v=new L;function M(C){w.fromBufferAttribute(s,C),v.copy(w);let E=o[C];x.copy(E),x.sub(w.multiplyScalar(w.dot(E))).normalize(),A.crossVectors(v,E);let P=A.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,E=i.count;C<E;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new L,n=new L,a=new L,o=new L,l=new L,c=new L,h=new L,p=new L;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),n.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,n),p.subVectors(s,n),h.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),n.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,n),p.subVectors(s,n),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[u++]}return new Mi(d,h,p)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],u=e(d,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,n=!0)}n&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let n=e.morphAttributes;for(let c in n){let h=[],p=n[c];for(let d=0,u=p.length;d<u;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oM=new L;var ah=new L,wg=new L,Eg=new Xe,Si=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ah.subVectors(i,t).cross(wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ah),n=this.normal.dot(s);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Eg.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ag=0,sr=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Vs,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Ph,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){let a=[];for(let o in n){let l=n[o];delete l.metadata,a.push(l)}return a}if(t){let n=s(e.textures),a=s(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Q().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var lM=new L,cM=new L,hM=new L,uM=new Q,dM=new Q,pM=new Ye,mM=new L,fM=new L,gM=new L,vM=new Q,_M=new Q,yM=new Q;var xM=new L,SM=new L;var Qi=new L,oh=new L,Xa=new L,ja=new L,Hr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){oh.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(oh);let n=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=ja.dot(this.direction),l=-ja.dot(Xa),c=ja.lengthSq(),h=Math.abs(1-a*a),p,d,u,g;if(h>0)if(p=a*l-o,d=a*o-l,g=n*h,p>=0)if(d>=-g)if(d<=g){let y=1/h;p*=y,d*=y,u=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=n,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d=-n,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-a*n+o)),d=p>0?-n:Math.min(Math.max(-n,-l),n),u=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-n,-l),n),u=d*(d+2*l)+c):(p=Math.max(0,-(a*n+o)),d=p>0?n:Math.min(Math.max(-n,-l),n),u=-p*p+d*(d+2*l)+c);else d=a>0?-n:n,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(oh).addScaledVector(Xa,d),u}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,n=e.radius*e.radius;if(s>n)return null;let a=Math.sqrt(n-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,n,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(n=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(n=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||n>s||((n>i||isNaN(i))&&(i=n),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,s,n){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,y=t.y-a.y,f=t.z-a.z,m=i.x-a.x,_=i.y-a.y,S=i.z-a.z,x=Math.abs(l),A=Math.abs(c),w=Math.abs(h),v,M,C,E,P,U,B,I,V,X,H,K;if(x>=A&&x>=w?(C=l,U=p,V=g,K=m,l>=0?(v=c,M=h,E=d,P=u,B=y,I=f,X=_,H=S):(v=h,M=c,E=u,P=d,B=f,I=y,X=S,H=_)):A>=w?(C=c,U=d,V=y,K=_,c>=0?(v=h,M=l,E=u,P=p,B=f,I=g,X=S,H=m):(v=l,M=h,E=p,P=u,B=g,I=f,X=m,H=S)):(C=h,U=u,V=f,K=S,h>=0?(v=l,M=c,E=p,P=d,B=g,I=y,X=m,H=_):(v=c,M=l,E=d,P=p,B=y,I=g,X=_,H=m)),C===0)return null;let q=v/C,Y=M/C,ee=1/C,Ae=E-q*U,Fe=P-Y*U,$=B-q*V,oe=I-Y*V,ye=X-q*K,Le=H-Y*K,le=ye*oe-Le*$,we=Ae*Le-Fe*ye,nt=$*Fe-oe*Ae;if(s){if(le<0||we<0||nt<0)return null}else if((le<0||we<0||nt<0)&&(le>0||we>0||nt>0))return null;let Ne=le+we+nt;if(Ne===0)return null;let ke=ee*(le*U+we*V+nt*K);return(Ne>0?ke<0:ke>0)?null:this.at(ke/Ne,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vr=class extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yd=new Ye,kr=new Hr,qa=new mi,$d=new L,Ya=new L,$a=new L,Za=new L,lh=new L,Ja=new L,Zd=new L,Ka=new L,At=class extends It{constructor(e=new _t,t=new Vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(n&&o){Ja.set(0,0,0);for(let l=0,c=n.length;l<c;l++){let h=o[l],p=n[l];h!==0&&(lh.fromBufferAttribute(p,e),a?Ja.addScaledVector(lh,h):Ja.addScaledVector(lh.sub(t),h))}t.add(Ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(n),kr.copy(e.ray).recast(e.near),!(qa.containsPoint(kr.origin)===!1&&(kr.intersectSphere(qa,$d)===null||kr.origin.distanceToSquared($d)>(e.far-e.near)**2))&&(Yd.copy(n).invert(),kr.copy(e.ray).applyMatrix4(Yd),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,kr)))}_computeIntersections(e,t,i){let s,n=this.geometry,a=this.material,o=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,p=n.attributes.normal,d=n.groups,u=n.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=a[f.materialIndex],_=Math.max(f.start,u.start),S=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let x=_,A=S;x<A;x+=3){let w=o.getX(x),v=o.getX(x+1),M=o.getX(x+2);s=Qa(this,m,e,i,c,h,p,w,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let f=g,m=y;f<m;f+=3){let _=o.getX(f),S=o.getX(f+1),x=o.getX(f+2);s=Qa(this,a,e,i,c,h,p,_,S,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=a[f.materialIndex],_=Math.max(f.start,u.start),S=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let x=_,A=S;x<A;x+=3){let w=x,v=x+1,M=x+2;s=Qa(this,m,e,i,c,h,p,w,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let f=g,m=y;f<m;f+=3){let _=f,S=f+1,x=f+2;s=Qa(this,a,e,i,c,h,p,_,S,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Cg(r,e,t,i,s,n,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,n,s,!0,o):l=i.intersectTriangle(s,n,a,e.side===Er,o),l===null)return null;Ka.copy(o),Ka.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ka);return c<t.near||c>t.far?null:{distance:c,point:Ka.clone(),object:r}}function Qa(r,e,t,i,s,n,a,o,l,c){r.getVertexPosition(o,Ya),r.getVertexPosition(l,$a),r.getVertexPosition(c,Za);let h=Cg(r,e,t,i,Ya,$a,Za,Zd);if(h){let p=new L;er.getBarycoord(Zd,Ya,$a,Za,p),s&&(h.uv=er.getInterpolatedAttribute(s,o,l,c,p,new Q)),n&&(h.uv1=er.getInterpolatedAttribute(n,o,l,c,p,new Q)),a&&(h.normal=er.getInterpolatedAttribute(a,o,l,c,p,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};er.getNormal(Ya,$a,Za,d.normal),h.face=d,h.barycoord=p}return h}var MM=new dt,bM=new dt,TM=new dt,wM=new dt,EM=new Ye,AM=new L,CM=new mi,RM=new Ye,LM=new Hr;var Dn=class extends Yt{constructor(e=null,t=1,i=1,s,n,a,o,l,c=Ft,h=Ft,p,d){super(null,a,o,l,c,h,s,n,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},PM=new Ye,IM=new Ye;var Nn=class extends Mi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ss=new Ye,Jd=new Ye,eo=[],Kd=new pi,Rg=new Ye,gn=new At,vn=new mi,Ps=class extends At{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),Kd.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),vn.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(vn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,a=e*n+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(gn.geometry=this.geometry,gn.material=this.material,gn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vn.copy(this.boundingSphere),vn.applyMatrix4(i),e.ray.intersectsSphere(vn)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,Ss),Jd.multiplyMatrices(i,Ss),gn.matrixWorld=Jd,gn.raycast(e,eo);for(let a=0,o=eo.length;a<o;a++){let l=eo[a];l.instanceId=n,l.object=this,t.push(l)}eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(s*this.count),s,this.count,yl,fi));let n=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return n[l]=o,n.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gr=new mi,Lg=new Q(.5,.5),to=new L,nr=class{constructor(e=new Si,t=new Si,i=new Si,s=new Si,n=new Si,a=new Si){this.planes=[e,t,i,s,n,a]}set(e,t,i,s,n,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(n),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,n=e.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],p=n[5],d=n[6],u=n[7],g=n[8],y=n[9],f=n[10],m=n[11],_=n[12],S=n[13],x=n[14],A=n[15];if(s[0].setComponents(c-a,u-h,m-g,A-_).normalize(),s[1].setComponents(c+a,u+h,m+g,A+_).normalize(),s[2].setComponents(c+o,u+p,m+y,A+S).normalize(),s[3].setComponents(c-o,u-p,m-y,A-S).normalize(),i)s[4].setComponents(l,d,f,x).normalize(),s[5].setComponents(c-l,u-d,m-f,A-x).normalize();else if(s[4].setComponents(c-l,u-d,m-f,A-x).normalize(),t===ui)s[5].setComponents(c+l,u+d,m+f,A+x).normalize();else if(t===As)s[5].setComponents(l,d,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=Lg.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(to.x=s.normal.x>0?e.max.x:e.min.x,to.y=s.normal.y>0?e.max.y:e.min.y,to.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new Ye,Un=class r{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let n=t[s];Qd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[s]===void 0&&(i[s]=new nr),i[s].setFromProjectionMatrix(Qd,n.coordinateSystem,n.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new nr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new r().copy(this)}};var yh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let n=this.pool,a=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1,index:-1});let o=n[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},DM=new Ye,NM=new je(1,1,1),UM=new nr,OM=new Un,FM=new pi,BM=new mi,zM=new L,kM=new L,GM=new L,HM=new L,VM=new yh,WM=new At;var Is=class extends sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lo=new L,Po=new L,ep=new Ye,_n=new Hr,io=new mi,ch=new L,tp=new L,Io=class extends It{constructor(e=new _t,t=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,n=t.count;s<n;s++)Lo.fromBufferAttribute(t,s-1),Po.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Lo.distanceTo(Po);e.setAttribute("lineDistance",new Oe(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,n=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(s),io.radius+=n,e.ray.intersectsSphere(io)===!1)return;ep.copy(s).invert(),_n.copy(e.ray).applyMatrix4(ep);let o=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let g=d,y=u-1;g<y;g+=c){let f=h.getX(g),m=h.getX(g+1),_=ro(this,e,_n,l,f,m,g);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(u-1),y=h.getX(d),f=ro(this,e,_n,l,g,y,u-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),u=Math.min(p.count,a.start+a.count);for(let g=d,y=u-1;g<y;g+=c){let f=ro(this,e,_n,l,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){let g=ro(this,e,_n,l,u-1,d,u-1);g&&t.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ro(r,e,t,i,s,n,a){let o=r.geometry.attributes.position;if(Lo.fromBufferAttribute(o,s),Po.fromBufferAttribute(o,n),t.distanceSqToSegment(Lo,Po,ch,tp)>i)return;ch.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(ch);if(!(l<e.near||l>e.far))return{distance:l,point:tp.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var ip=new L,rp=new L,On=class extends Io{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,n=t.count;s<n;s+=2)ip.fromBufferAttribute(t,s),rp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ip.distanceTo(rp);e.setAttribute("lineDistance",new Oe(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var XM=new Ye,jM=new Hr,qM=new mi,YM=new L;var Fn=class extends Yt{constructor(e=[],t=Yr,i,s,n,a,o,l,c,h){super(e,t,i,s,n,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ds=class extends Yt{constructor(e,t,i,s,n,a,o,l,c){super(e,t,i,s,n,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ar=class extends Yt{constructor(e,t,i=bi,s,n,a,o=Ft,l=Ft,c,h=ir,p=1){if(h!==ir&&h!==ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,n,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bn=class extends ar{constructor(e,t=bi,i=Yr,s,n,a=Ft,o=Ft,l,c=ir){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,n,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zn=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},or=class r extends _t{constructor(e=1,t=1,i=1,s=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:n,depthSegments:a};let o=this;s=Math.floor(s),n=Math.floor(n),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,u=0;g("z","y","x",-1,-1,i,t,e,a,n,0),g("z","y","x",1,-1,i,t,-e,a,n,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,n,4),g("x","y","z",-1,-1,e,t,-i,s,n,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(p,2));function g(y,f,m,_,S,x,A,w,v,M,C){let E=x/v,P=A/M,U=x/2,B=A/2,I=w/2,V=v+1,X=M+1,H=0,K=0,q=new L;for(let Y=0;Y<X;Y++){let ee=Y*P-B;for(let Ae=0;Ae<V;Ae++){let Fe=Ae*E-U;q[y]=Fe*_,q[f]=ee*S,q[m]=I,c.push(q.x,q.y,q.z),q[y]=0,q[f]=0,q[m]=w>0?1:-1,h.push(q.x,q.y,q.z),p.push(Ae/v),p.push(1-Y/M),H+=1}}for(let Y=0;Y<M;Y++)for(let ee=0;ee<v;ee++){let Ae=d+ee+V*Y,Fe=d+ee+V*(Y+1),$=d+(ee+1)+V*(Y+1),oe=d+(ee+1)+V*Y;l.push(Ae,Fe,oe),l.push(Fe,$,oe),K+=6}o.addGroup(u,K,C),u+=K,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Do=class r extends _t{constructor(e=1,t=1,i=4,s=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:n},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),n=Math.max(1,Math.floor(n));let a=[],o=[],l=[],c=[],h=t/2,p=Math.PI/2*e,d=t,u=2*p+d,g=i*2+n,y=s+1,f=new L,m=new L;for(let _=0;_<=g;_++){let S=0,x=0,A=0,w=0;if(_<=i){let C=_/i,E=C*Math.PI/2;x=-h-e*Math.cos(E),A=e*Math.sin(E),w=-e*Math.cos(E),S=C*p}else if(_<=i+n){let C=(_-i)/n;x=-h+C*t,A=e,w=0,S=p+C*d}else{let C=(_-i-n)/i,E=C*Math.PI/2;x=h+e*Math.sin(E),A=e*Math.cos(E),w=e*Math.sin(E),S=p+d+C*p}let v=Math.max(0,Math.min(1,S/u)),M=0;_===0?M=.5/s:_===g&&(M=-.5/s);for(let C=0;C<=s;C++){let E=C/s,P=E*Math.PI*2,U=Math.sin(P),B=Math.cos(P);m.x=-A*B,m.y=x,m.z=A*U,o.push(m.x,m.y,m.z),f.set(-A*B,w,A*U),f.normalize(),l.push(f.x,f.y,f.z),c.push(E+M,v)}if(_>0){let C=(_-1)*y;for(let E=0;E<s;E++){let P=C+E,U=C+E+1,B=_*y+E,I=_*y+E+1;a.push(P,U,B),a.push(U,I,B)}}}this.setIndex(a),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},No=class r extends _t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let n=[],a=[],o=[],l=[],c=new L,h=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let u=i+p/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)n.push(p,p+1,0);this.setIndex(n),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lr=class r extends _t{constructor(e=1,t=1,i=1,s=32,n=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:n,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),n=Math.floor(n);let h=[],p=[],d=[],u=[],g=0,y=[],f=i/2,m=0;_(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(u,2));function _(){let x=new L,A=new L,w=0,v=(t-e)/i;for(let M=0;M<=n;M++){let C=[],E=M/n,P=E*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,I=B*l+o,V=Math.sin(I),X=Math.cos(I);A.x=P*V,A.y=-E*i+f,A.z=P*X,p.push(A.x,A.y,A.z),x.set(V,v,X).normalize(),d.push(x.x,x.y,x.z),u.push(B,1-E),C.push(g++)}y.push(C)}for(let M=0;M<s;M++)for(let C=0;C<n;C++){let E=y[C][M],P=y[C+1][M],U=y[C+1][M+1],B=y[C][M+1];(e>0||C!==0)&&(h.push(E,P,B),w+=3),(t>0||C!==n-1)&&(h.push(P,U,B),w+=3)}c.addGroup(m,w,0),m+=w}function S(x){let A=g,w=new Q,v=new L,M=0,C=x===!0?e:t,E=x===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,f*E,0),d.push(0,E,0),u.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let B=U/s*l+o,I=Math.cos(B),V=Math.sin(B);v.x=C*V,v.y=f*E,v.z=C*I,p.push(v.x,v.y,v.z),d.push(0,E,0),w.x=I*.5+.5,w.y=V*.5*E+.5,u.push(w.x,w.y),g++}for(let U=0;U<s;U++){let B=A+U,I=P+U;x===!0?h.push(I,I+1,B):h.push(I+1,I,B),M+=3}c.addGroup(m,M,x===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Uo=class r extends lr{constructor(e=1,t=1,i=32,s=1,n=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,n,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tr=class r extends _t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let n=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Oe(n,3)),this.setAttribute("normal",new Oe(n.slice(),3)),this.setAttribute("uv",new Oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new L,x=new L,A=new L;for(let w=0;w<t.length;w+=3)u(t[w+0],S),u(t[w+1],x),u(t[w+2],A),l(S,x,A,_)}function l(_,S,x,A){let w=A+1,v=[];for(let M=0;M<=w;M++){v[M]=[];let C=_.clone().lerp(x,M/w),E=S.clone().lerp(x,M/w),P=w-M;for(let U=0;U<=P;U++)U===0&&M===w?v[M][U]=C:v[M][U]=C.clone().lerp(E,U/P)}for(let M=0;M<w;M++)for(let C=0;C<2*(w-M)-1;C++){let E=Math.floor(C/2);C%2===0?(d(v[M][E+1]),d(v[M+1][E]),d(v[M][E])):(d(v[M][E+1]),d(v[M+1][E+1]),d(v[M+1][E]))}}function c(_){let S=new L;for(let x=0;x<n.length;x+=3)S.x=n[x+0],S.y=n[x+1],S.z=n[x+2],S.normalize().multiplyScalar(_),n[x+0]=S.x,n[x+1]=S.y,n[x+2]=S.z}function h(){let _=new L;for(let S=0;S<n.length;S+=3){_.x=n[S+0],_.y=n[S+1],_.z=n[S+2];let x=f(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(x,1-A)}g(),p()}function p(){for(let _=0;_<a.length;_+=6){let S=a[_+0],x=a[_+2],A=a[_+4],w=Math.max(S,x,A),v=Math.min(S,x,A);w>.9&&v<.1&&(S<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function d(_){n.push(_.x,_.y,_.z)}function u(_,S){let x=_*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){let _=new L,S=new L,x=new L,A=new L,w=new Q,v=new Q,M=new Q;for(let C=0,E=0;C<n.length;C+=9,E+=6){_.set(n[C+0],n[C+1],n[C+2]),S.set(n[C+3],n[C+4],n[C+5]),x.set(n[C+6],n[C+7],n[C+8]),w.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),A.copy(_).add(S).add(x).divideScalar(3);let P=f(A);y(w,E+0,_,P),y(v,E+2,S,P),y(M,E+4,x,P)}}function y(_,S,x,A){A<0&&_.x===1&&(a[S]=_.x-1),x.x===0&&x.z===0&&(a[S]=A/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Oo=class r extends Tr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},so=new L,no=new L,hh=new L,ao=new er,Fo=class extends _t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(fo*t),n=e.getIndex(),a=e.getAttribute("position"),o=n?n.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),p=new Map,d=[];for(let u=0;u<o;u+=3){n?(l[0]=n.getX(u),l[1]=n.getX(u+1),l[2]=n.getX(u+2)):(l[0]=u,l[1]=u+1,l[2]=u+2);let{a:g,b:y,c:f}=ao;if(g.fromBufferAttribute(a,l[0]),y.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),ao.getNormal(hh),h[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[1]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){let _=(m+1)%3,S=h[m],x=h[_],A=ao[c[m]],w=ao[c[_]],v=`${S}_${x}`,M=`${x}_${S}`,C=p.get(M);C?(hh.dot(C.normal)<=s&&(d.push(A.x,A.y,A.z),d.push(w.x,w.y,w.z)),p.set(M,null)):p.has(v)||p.set(v,{index0:l[m],index1:l[_],normal:hh.clone()})}}for(let u of p.values())if(u){let{index0:g,index1:y}=u;so.fromBufferAttribute(a,g),no.fromBufferAttribute(a,y),d.push(so.x,so.y,so.z),d.push(no.x,no.y,no.z)}this.setAttribute("position",new Oe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),n+=i.distanceTo(s),t.push(n),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,n=i.length,a;t?a=t:a=e*i[n-1];let o=0,l=n-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(n-1);let h=i[s],p=i[s+1]-h,d=(a-h)/p;return(s+d)/(n-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let n=this.getPoint(i),a=this.getPoint(s),o=t||(n.isVector2?new Q:new L);return o.copy(a).sub(n).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],n=[],a=[],o=new L,l=new Ye;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new L)}n[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],o),a[0].crossVectors(s[0],n[0]);for(let u=1;u<=e;u++){if(n[u]=n[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Je(s[u-1].dot(s[u]),-1,1));n[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],n[u])}if(t===!0){let u=Math.acos(Je(n[0].dot(n[e]),-1,1));u/=e,s[0].dot(o.crossVectors(n[0],n[e]))>0&&(u=-u);for(let g=1;g<=e;g++)n[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],n[g])}return{tangents:s,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends oi{constructor(e=0,t=0,i=1,s=1,n=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Q){let i=t,s=Math.PI*2,n=this.aEndAngle-this.aStartAngle,a=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=s;for(;n>s;)n-=s;n<Number.EPSILON&&(a?n=0:n=s),this.aClockwise===!0&&!a&&(n===s?n=-s:n=n-s);let o=this.aStartAngle+e*n,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*p+this.aX,c=d*p+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bo=class extends Ns{constructor(e,t,i,s,n,a){super(e,t,i,i,s,n,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let r=0,e=0,t=0,i=0;function s(n,a,o,l){r=n,e=o,t=-3*n+3*a-2*o-l,i=2*n-2*a+o+l}return{initCatmullRom:function(n,a,o,l,c){s(a,o,c*(o-n),c*(l-a))},initNonuniformCatmullRom:function(n,a,o,l,c,h,p){let d=(a-n)/c-(o-n)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,u*=h,s(a,o,d,u)},calc:function(n){let a=n*n,o=a*n;return r+e*n+t*a+i*o}}}var sp=new L,np=new L,uh=new Qh,dh=new Qh,ph=new Qh,Us=class extends oi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,n=s.length,a=(n-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:l===0&&o===n-1&&(o=n-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%n]:(np.subVectors(s[0],s[1]).add(s[0]),c=np);let p=s[o%n],d=s[(o+1)%n];if(this.closed||o+2<n?h=s[(o+2)%n]:(sp.subVectors(s[n-1],s[n-2]).add(s[n-1]),h=sp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),u),y=Math.pow(p.distanceToSquared(d),u),f=Math.pow(d.distanceToSquared(h),u);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),uh.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,g,y,f),dh.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,g,y,f),ph.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,g,y,f)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),dh.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),ph.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return i.set(uh.calc(l),dh.calc(l),ph.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ap(r,e,t,i,s){let n=(i-e)*.5,a=(s-t)*.5,o=r*r,l=r*o;return(2*t-2*i+n+a)*l+(-3*t+3*i-2*n-a)*o+n*r+t}function Pg(r,e){let t=1-r;return t*t*e}function Ig(r,e){return 2*(1-r)*r*e}function Dg(r,e){return r*r*e}function Sn(r,e,t,i){return Pg(r,e)+Ig(r,t)+Dg(r,i)}function Ng(r,e){let t=1-r;return t*t*t*e}function Ug(r,e){let t=1-r;return 3*t*t*r*e}function Og(r,e){return 3*(1-r)*r*r*e}function Fg(r,e){return r*r*r*e}function Mn(r,e,t,i,s){return Ng(r,e)+Ug(r,t)+Og(r,i)+Fg(r,s)}var kn=class extends oi{constructor(e=new Q,t=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Q){let i=t,s=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(Mn(e,s.x,n.x,a.x,o.x),Mn(e,s.y,n.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends oi{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(Mn(e,s.x,n.x,a.x,o.x),Mn(e,s.y,n.y,a.y,o.y),Mn(e,s.z,n.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gn=class extends oi{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends oi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hn=class extends oi{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(Sn(e,s.x,n.x,a.x),Sn(e,s.y,n.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vn=class extends oi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(Sn(e,s.x,n.x,a.x),Sn(e,s.y,n.y,a.y),Sn(e,s.z,n.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wn=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let i=t,s=this.points,n=(s.length-1)*e,a=Math.floor(n),o=n-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(ap(o,l.x,c.x,h.x,p.x),ap(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:Us,CubicBezierCurve:kn,CubicBezierCurve3:zo,EllipseCurve:Ns,LineCurve:Gn,LineCurve3:ko,QuadraticBezierCurve:Hn,QuadraticBezierCurve3:Vn,SplineCurve:Wn}),Ho=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),n=0;for(;n<s.length;){if(s[n]>=i){let a=s[n]-i,o=this.curves[n],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,n=this.curves;s<n.length;s++){let a=n[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Go[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xn=class extends Ho{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Gn(this.currentPoint.clone(),new Q(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let n=new Hn(this.currentPoint.clone(),new Q(e,t),new Q(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,n,a){let o=new kn(this.currentPoint.clone(),new Q(e,t),new Q(i,s),new Q(n,a));return this.curves.push(o),this.currentPoint.set(n,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wn(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,n,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,n,a),this}absarc(e,t,i,s,n,a){return this.absellipse(e,t,i,i,s,n,a),this}ellipse(e,t,i,s,n,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,n,a,o,l),this}absellipse(e,t,i,s,n,a,o,l){let c=new Ns(e,t,i,s,n,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jn=class extends Xn{constructor(e){super(e),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Xn().fromJSON(s))}return this}};function Bg(r,e,t=2){let i=e&&e.length,s=i?e[0]*t:r.length,n=rm(r,0,s,t,!0),a=[];if(!n||n.next===n.prev)return a;let o,l,c;if(i&&(n=Vg(r,e,n,t)),r.length>80*t){o=r[0],l=r[1];let h=o,p=l;for(let d=t;d<s;d+=t){let u=r[d],g=r[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>p&&(p=g)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return qn(n,a,t,o,l,c,0),a}function rm(r,e,t,i,s){let n;if(s===e0(r,e,t,i)>0)for(let a=e;a<t;a+=i)n=op(a/i|0,r[a],r[a+1],n);else for(let a=t-i;a>=e;a-=i)n=op(a/i|0,r[a],r[a+1],n);return n&&Os(n,n.next)&&($n(n),n=n.next),n}function Wr(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(Os(t,t.next)||Et(t.prev,t,t.next)===0)){if($n(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qn(r,e,t,i,s,n,a){if(!r)return;!a&&n&&Yg(r,i,s,n);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(n?kg(r,i,s,n):zg(r)){e.push(l.i,r.i,c.i),$n(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Gg(Wr(r),e),qn(r,e,t,i,s,n,2)):a===2&&Hg(r,e,t,i,s,n):qn(Wr(r),e,t,i,s,n,1);break}}}function zg(r){let e=r.prev,t=r,i=r.next;if(Et(e,t,i)>=0)return!1;let s=e.x,n=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,n,a),p=Math.min(o,l,c),d=Math.max(s,n,a),u=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=p&&g.y<=u&&yn(s,o,n,l,a,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kg(r,e,t,i){let s=r.prev,n=r,a=r.next;if(Et(s,n,a)>=0)return!1;let o=s.x,l=n.x,c=a.x,h=s.y,p=n.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,p,d),y=Math.max(o,l,c),f=Math.max(h,p,d),m=xh(u,g,e,t,i),_=xh(y,f,e,t,i),S=r.prevZ,x=r.nextZ;for(;S&&S.z>=m&&x&&x.z<=_;){if(S.x>=u&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&yn(o,h,l,p,c,d,S.x,S.y)&&Et(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=u&&x.x<=y&&x.y>=g&&x.y<=f&&x!==s&&x!==a&&yn(o,h,l,p,c,d,x.x,x.y)&&Et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&yn(o,h,l,p,c,d,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=_;){if(x.x>=u&&x.x<=y&&x.y>=g&&x.y<=f&&x!==s&&x!==a&&yn(o,h,l,p,c,d,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Gg(r,e){let t=r;do{let i=t.prev,s=t.next.next;!Os(i,s)&&nm(i,t,t.next,s)&&Yn(i,s)&&Yn(s,i)&&(e.push(i.i,t.i,s.i),$n(t),$n(t.next),t=r=s),t=t.next}while(t!==r);return Wr(t)}function Hg(r,e,t,i,s,n){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jg(a,o)){let l=am(a,o);a=Wr(a,a.next),l=Wr(l,l.next),qn(a,e,t,i,s,n,0),qn(l,e,t,i,s,n,0);return}o=o.next}a=a.next}while(a!==r)}function Vg(r,e,t,i){let s=[];for(let n=0,a=e.length;n<a;n++){let o=e[n]*i,l=n<a-1?e[n+1]*i:r.length,c=rm(r,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Zg(c))}s.sort(Wg);for(let n=0;n<s.length;n++)t=Xg(s[n],t);return t}function Wg(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Xg(r,e){let t=jg(r,e);if(!t)return e;let i=am(t,r);return Wr(i,i.next),Wr(t,t.next)}function jg(r,e){let t=e,i=r.x,s=r.y,n=-1/0,a;if(Os(r,t))return t;do{if(Os(r,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>n&&(n=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&sm(s<c?i:n,s,l,c,s<c?n:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Yn(t,r)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&qg(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function qg(r,e){return Et(r.prev,r,e.prev)<0&&Et(e.next,r,r.next)<0}function Yg(r,e,t,i){let s=r;do s.z===0&&(s.z=xh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,$g(s)}function $g(r){let e,t=1;do{let i=r,s;r=null;let n=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),n?n.nextZ=s:r=s,s.prevZ=n,n=s;i=a}n.nextZ=null,t*=2}while(e>1);return r}function xh(r,e,t,i,s){return r=(r-t)*s|0,e=(e-i)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Zg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function sm(r,e,t,i,s,n,a,o){return(s-a)*(e-o)>=(r-a)*(n-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(n-o)>=(s-a)*(i-o)}function yn(r,e,t,i,s,n,a,o){return!(r===a&&e===o)&&sm(r,e,t,i,s,n,a,o)}function Jg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Kg(r,e)&&(Yn(r,e)&&Yn(e,r)&&Qg(r,e)&&(Et(r.prev,r,e.prev)||Et(r,e.prev,e))||Os(r,e)&&Et(r.prev,r,r.next)>0&&Et(e.prev,e,e.next)>0)}function Et(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Os(r,e){return r.x===e.x&&r.y===e.y}function nm(r,e,t,i){let s=lo(Et(r,e,t)),n=lo(Et(r,e,i)),a=lo(Et(t,i,r)),o=lo(Et(t,i,e));return!!(s!==n&&a!==o||s===0&&oo(r,t,e)||n===0&&oo(r,i,e)||a===0&&oo(t,r,i)||o===0&&oo(t,e,i))}function oo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function lo(r){return r>0?1:r<0?-1:0}function Kg(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&nm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Yn(r,e){return Et(r.prev,r,r.next)<0?Et(r,e,r.next)>=0&&Et(r,r.prev,e)>=0:Et(r,e,r.prev)<0||Et(r,r.next,e)<0}function Qg(r,e){let t=r,i=!1,s=(r.x+e.x)/2,n=(r.y+e.y)/2;do t.y>n!=t.next.y>n&&t.next.y!==t.y&&s<(t.next.x-t.x)*(n-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function am(r,e){let t=Sh(r.i,r.x,r.y),i=Sh(e.i,e.x,e.y),s=r.next,n=e.prev;return r.next=e,e.prev=r,t.next=s,s.prev=t,i.next=t,t.prev=i,n.next=i,i.prev=n,i}function op(r,e,t,i){let s=Sh(r,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $n(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Sh(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(r,e,t,i){let s=0;for(let n=e,a=t-i;n<t;n+=i)s+=(r[a]-r[n])*(r[n+1]+r[a+1]),a=n;return s}var Mh=class{static triangulate(e,t,i=2){return Bg(e,t,i)}},Ni=class r{static area(e){let t=e.length,i=0;for(let s=t-1,n=0;n<t;s=n++)i+=e[s].x*e[n].y-e[n].x*e[s].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],s=[],n=[];lp(e),cp(i,e);let a=e.length;t.forEach(lp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,cp(i,t[l]);let o=Mh.triangulate(i,s);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function lp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function cp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Vo=class r extends _t{constructor(e=new jn([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],n=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(n,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:t0,S,x=!1,A,w,v,M;if(m){S=m.getSpacedPoints(h),x=!0,d=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,ie),w=new L,v=new L,M=new L}d||(f=0,u=0,g=0,y=0);let C=o.extractPoints(c),E=C.shape,P=C.holes;if(!Ni.isClockWise(E)){E=E.reverse();for(let ie=0,ae=P.length;ie<ae;ie++){let ce=P[ie];Ni.isClockWise(ce)&&(P[ie]=ce.reverse())}}function U(ie){let ae=10000000000000001e-36,ce=ie[0];for(let xe=1;xe<=ie.length;xe++){let Me=xe%ie.length,Re=ie[Me],We=Re.x-ce.x,qe=Re.y-ce.y,Qe=We*We+qe*qe,tt=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(ce.x),Math.abs(ce.y)),St=ae*tt*tt;if(Qe<=St){ie.splice(Me,1),xe--;continue}ce=Re}}U(E),P.forEach(U);let B=P.length,I=E;for(let ie=0;ie<B;ie++){let ae=P[ie];E=E.concat(ae)}function V(ie,ae,ce){return ae||He("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ae,ce)}let X=E.length;function H(ie,ae,ce){let xe,Me,Re,We=ie.x-ae.x,qe=ie.y-ae.y,Qe=ce.x-ie.x,tt=ce.y-ie.y,St=We*We+qe*qe,O=We*tt-qe*Qe;if(Math.abs(O)>Number.EPSILON){let yt=Math.sqrt(St),mt=Math.sqrt(Qe*Qe+tt*tt),ft=ae.x-qe/yt,ue=ae.y+We/yt,Rt=ce.x-tt/mt,Ue=ce.y+Qe/mt,Ge=((Rt-ft)*tt-(Ue-ue)*Qe)/(We*tt-qe*Qe);xe=ft+We*Ge-ie.x,Me=ue+qe*Ge-ie.y;let R=xe*xe+Me*Me;if(R<=2)return new Q(xe,Me);Re=Math.sqrt(R/2)}else{let yt=!1;We>Number.EPSILON?Qe>Number.EPSILON&&(yt=!0):We<-Number.EPSILON?Qe<-Number.EPSILON&&(yt=!0):Math.sign(qe)===Math.sign(tt)&&(yt=!0),yt?(xe=-qe,Me=We,Re=Math.sqrt(St)):(xe=We,Me=qe,Re=Math.sqrt(St/2))}return new Q(xe/Re,Me/Re)}let K=[];for(let ie=0,ae=I.length,ce=ae-1,xe=ie+1;ie<ae;ie++,ce++,xe++)ce===ae&&(ce=0),xe===ae&&(xe=0),K[ie]=H(I[ie],I[ce],I[xe]);let q=[],Y,ee=K.concat();for(let ie=0,ae=B;ie<ae;ie++){let ce=P[ie];Y=[];for(let xe=0,Me=ce.length,Re=Me-1,We=xe+1;xe<Me;xe++,Re++,We++)Re===Me&&(Re=0),We===Me&&(We=0),Y[xe]=H(ce[xe],ce[Re],ce[We]);q.push(Y),ee=ee.concat(Y)}let Ae;if(f===0)Ae=Ni.triangulateShape(I,P);else{let ie=[],ae=[];for(let ce=0;ce<f;ce++){let xe=ce/f,Me=u*Math.cos(xe*Math.PI/2),Re=g*Math.sin(xe*Math.PI/2)+y;for(let We=0,qe=I.length;We<qe;We++){let Qe=V(I[We],K[We],Re);le(Qe.x,Qe.y,-Me),xe===0&&ie.push(Qe)}for(let We=0,qe=B;We<qe;We++){let Qe=P[We];Y=q[We];let tt=[];for(let St=0,O=Qe.length;St<O;St++){let yt=V(Qe[St],Y[St],Re);le(yt.x,yt.y,-Me),xe===0&&tt.push(yt)}xe===0&&ae.push(tt)}}Ae=Ni.triangulateShape(ie,ae)}let Fe=Ae.length,$=g+y;for(let ie=0;ie<X;ie++){let ae=d?V(E[ie],ee[ie],$):E[ie];x?(v.copy(A.normals[0]).multiplyScalar(ae.x),w.copy(A.binormals[0]).multiplyScalar(ae.y),M.copy(S[0]).add(v).add(w),le(M.x,M.y,M.z)):le(ae.x,ae.y,0)}for(let ie=1;ie<=h;ie++)for(let ae=0;ae<X;ae++){let ce=d?V(E[ae],ee[ae],$):E[ae];x?(v.copy(A.normals[ie]).multiplyScalar(ce.x),w.copy(A.binormals[ie]).multiplyScalar(ce.y),M.copy(S[ie]).add(v).add(w),le(M.x,M.y,M.z)):le(ce.x,ce.y,p/h*ie)}for(let ie=f-1;ie>=0;ie--){let ae=ie/f,ce=u*Math.cos(ae*Math.PI/2),xe=g*Math.sin(ae*Math.PI/2)+y;for(let Me=0,Re=I.length;Me<Re;Me++){let We=V(I[Me],K[Me],xe);le(We.x,We.y,p+ce)}for(let Me=0,Re=P.length;Me<Re;Me++){let We=P[Me];Y=q[Me];for(let qe=0,Qe=We.length;qe<Qe;qe++){let tt=V(We[qe],Y[qe],xe);x?le(tt.x,tt.y+S[h-1].y,S[h-1].x+ce):le(tt.x,tt.y,p+ce)}}}oe(),ye();function oe(){let ie=s.length/3;if(d){let ae=0,ce=X*ae;for(let xe=0;xe<Fe;xe++){let Me=Ae[xe];we(Me[2]+ce,Me[1]+ce,Me[0]+ce)}ae=h+f*2,ce=X*ae;for(let xe=0;xe<Fe;xe++){let Me=Ae[xe];we(Me[0]+ce,Me[1]+ce,Me[2]+ce)}}else{for(let ae=0;ae<Fe;ae++){let ce=Ae[ae];we(ce[2],ce[1],ce[0])}for(let ae=0;ae<Fe;ae++){let ce=Ae[ae];we(ce[0]+X*h,ce[1]+X*h,ce[2]+X*h)}}i.addGroup(ie,s.length/3-ie,0)}function ye(){let ie=s.length/3,ae=0;Le(I,ae),ae+=I.length;for(let ce=0,xe=P.length;ce<xe;ce++){let Me=P[ce];Le(Me,ae),ae+=Me.length}i.addGroup(ie,s.length/3-ie,1)}function Le(ie,ae){let ce=ie.length;for(;--ce>=0;){let xe=ce,Me=ce-1;Me<0&&(Me=ie.length-1);for(let Re=0,We=h+f*2;Re<We;Re++){let qe=X*Re,Qe=X*(Re+1),tt=ae+xe+qe,St=ae+Me+qe,O=ae+Me+Qe,yt=ae+xe+Qe;nt(tt,St,O,yt)}}}function le(ie,ae,ce){l.push(ie),l.push(ae),l.push(ce)}function we(ie,ae,ce){Ne(ie),Ne(ae),Ne(ce);let xe=s.length/3,Me=_.generateTopUV(i,s,xe-3,xe-2,xe-1);ke(Me[0]),ke(Me[1]),ke(Me[2])}function nt(ie,ae,ce,xe){Ne(ie),Ne(ae),Ne(xe),Ne(ae),Ne(ce),Ne(xe);let Me=s.length/3,Re=_.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);ke(Re[0]),ke(Re[1]),ke(Re[3]),ke(Re[1]),ke(Re[2]),ke(Re[3])}function Ne(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function ke(ie){n.push(ie.x),n.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return i0(t,i,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let o=t[e.shapes[n]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Go[s.type]().fromJSON(s)),new r(i,e.options)}},t0={generateTopUV:function(r,e,t,i,s){let n=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Q(n,a),new Q(o,l),new Q(c,h)]},generateSideWallUV:function(r,e,t,i,s,n){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],y=e[n*3],f=e[n*3+1],m=e[n*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-p),new Q(d,1-g),new Q(y,1-m)]:[new Q(o,1-l),new Q(h,1-p),new Q(u,1-g),new Q(f,1-m)]}};function i0(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,s=r.length;i<s;i++){let n=r[i];t.shapes.push(n.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fs=class r extends Tr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Bs=class r extends _t{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let n=[],a=[],o=[],l=[],c=[],h=1/t,p=new L,d=new Q,u=new L,g=new L,y=new L,f=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,u.x=m*1,u.y=-f,u.z=m*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:f=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,u.x=m*1,u.y=-f,u.z=m*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(g)}for(let _=0;_<=t;_++){let S=i+_*h*s,x=Math.sin(S),A=Math.cos(S);for(let w=0;w<=e.length-1;w++){p.x=e[w].x*x,p.y=e[w].y,p.z=e[w].x*A,a.push(p.x,p.y,p.z),d.x=_/t,d.y=w/(e.length-1),o.push(d.x,d.y);let v=l[3*w+0]*x,M=l[3*w+1],C=l[3*w+0]*A;c.push(v,M,C)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let x=S+_*e.length,A=x,w=x+e.length,v=x+e.length+1,M=x+1;n.push(A,w,M),n.push(v,M,w)}this.setIndex(n),this.setAttribute("position",new Oe(a,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Wo=class r extends Tr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cr=class r extends _t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let n=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,d=t/l,u=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let _=m*d-a;for(let S=0;S<c;S++){let x=S*p-n;g.push(x,-_,0),y.push(0,0,1),f.push(S/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,x=_+c*(m+1),A=_+1+c*(m+1),w=_+1+c*m;u.push(S,x,w),u.push(x,A,w)}this.setIndex(u),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(y,3)),this.setAttribute("uv",new Oe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Xo=class r extends _t{constructor(e=.5,t=1,i=32,s=1,n=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:n,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/s,u=new L,g=new Q;for(let y=0;y<=s;y++){for(let f=0;f<=i;f++){let m=n+f/i*a;u.x=p*Math.cos(m),u.y=p*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}p+=d}for(let y=0;y<s;y++){let f=y*(i+1);for(let m=0;m<i;m++){let _=m+f,S=_,x=_+i+1,A=_+i+2,w=_+1;o.push(S,x,w),o.push(x,A,w)}}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},jo=class r extends _t{constructor(e=new jn([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],n=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(n,3)),this.setAttribute("uv",new Oe(a,2));function c(h){let p=s.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;Ni.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,m=g.length;f<m;f++){let _=g[f];Ni.isClockWise(_)===!0&&(g[f]=_.reverse())}let y=Ni.triangulateShape(u,g);for(let f=0,m=g.length;f<m;f++){let _=g[f];u=u.concat(_)}for(let f=0,m=u.length;f<m;f++){let _=u[f];s.push(_.x,_.y,0),n.push(0,0,1),a.push(_.x,_.y)}for(let f=0,m=y.length;f<m;f++){let _=y[f],S=_[0]+p,x=_[1]+p,A=_[2]+p;i.push(S,x,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,n=e.shapes.length;s<n;s++){let a=t[e.shapes[s]];i.push(a)}return new r(i,e.curveSegments)}};function r0(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let s=r[t];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e}var qo=class r extends _t{constructor(e=1,t=32,i=16,s=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:n,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new L,d=new L,u=[],g=[],y=[],f=[];for(let m=0;m<=i;m++){let _=[],S=m/i,x=a+S*o,A=e*Math.cos(x),w=Math.sqrt(e*e-A*A),v=0;m===0&&a===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let C=M/t,E=s+C*n;p.x=-w*Math.cos(E),p.y=A,p.z=w*Math.sin(E),g.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),f.push(C+v,1-S),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let S=h[m][_+1],x=h[m][_],A=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&u.push(S,x,w),(m!==i-1||l<Math.PI)&&u.push(x,A,w)}this.setIndex(u),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(y,3)),this.setAttribute("uv",new Oe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Yo=class r extends Tr{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$o=class r extends _t{constructor(e=1,t=.4,i=12,s=48,n=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:n,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new L,u=new L,g=new L;for(let y=0;y<=i;y++){let f=a+y/i*o;for(let m=0;m<=s;m++){let _=m/s*n;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),c.push(u.x,u.y,u.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),p.push(m/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let f=1;f<=s;f++){let m=(s+1)*y+f-1,_=(s+1)*(y-1)+f-1,S=(s+1)*(y-1)+f,x=(s+1)*y+f;l.push(m,_,x),l.push(_,S,x)}this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Zo=class r extends _t{constructor(e=1,t=.4,i=64,s=8,n=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:n,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],p=new L,d=new L,u=new L,g=new L,y=new L,f=new L,m=new L;for(let S=0;S<=i;++S){let x=S/i*n*Math.PI*2;_(x,n,a,e,u),_(x+.01,n,a,e,g),f.subVectors(g,u),m.addVectors(g,u),y.crossVectors(f,m),m.crossVectors(y,f),y.normalize(),m.normalize();for(let A=0;A<=s;++A){let w=A/s*Math.PI*2,v=-t*Math.cos(w),M=t*Math.sin(w);p.x=u.x+(v*m.x+M*y.x),p.y=u.y+(v*m.y+M*y.y),p.z=u.z+(v*m.z+M*y.z),l.push(p.x,p.y,p.z),d.subVectors(p,u).normalize(),c.push(d.x,d.y,d.z),h.push(S/i),h.push(A/s)}}for(let S=1;S<=i;S++)for(let x=1;x<=s;x++){let A=(s+1)*(S-1)+(x-1),w=(s+1)*S+(x-1),v=(s+1)*S+x,M=(s+1)*(S-1)+x;o.push(A,w,M),o.push(w,v,M)}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2));function _(S,x,A,w,v){let M=Math.cos(S),C=Math.sin(S),E=A/x*S,P=Math.cos(E);v.x=w*(2+P)*.5*M,v.y=w*(2+P)*C*.5,v.z=w*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},zs=class r extends _t{constructor(e=new Vn(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:n};let a=e.computeFrenetFrames(t,n);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new Q,h=new L,p=[],d=[],u=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(u,2));function y(){for(let S=0;S<t;S++)f(S);f(n===!1?t:0),_(),m()}function f(S){h=e.getPointAt(S/t,h);let x=a.normals[S],A=a.binormals[S];for(let w=0;w<=s;w++){let v=w/s*Math.PI*2,M=Math.sin(v),C=-Math.cos(v);l.x=C*x.x+M*A.x,l.y=C*x.y+M*A.y,l.z=C*x.z+M*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let x=1;x<=s;x++){let A=(s+1)*(S-1)+(x-1),w=(s+1)*S+(x-1),v=(s+1)*S+x,M=(s+1)*(S-1)+x;g.push(A,w,M),g.push(w,v,M)}}function _(){for(let S=0;S<=t;S++)for(let x=0;x<=s;x++)c.x=S/t,c.y=x/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Jo=class extends _t{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new L,n=new L;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],d=p.start,u=p.count;for(let g=d,y=d+u;g<y;g+=3)for(let f=0;f<3;f++){let m=o.getX(g+f),_=o.getX(g+(f+1)%3);s.fromBufferAttribute(a,m),n.fromBufferAttribute(a,_),hp(s,n,i)===!0&&(t.push(s.x,s.y,s.z),t.push(n.x,n.y,n.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;s.fromBufferAttribute(a,h),n.fromBufferAttribute(a,p),hp(s,n,i)===!0&&(t.push(s.x,s.y,s.z),t.push(n.x,n.y,n.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function hp(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var $M=Object.freeze({__proto__:null,BoxGeometry:or,CapsuleGeometry:Do,CircleGeometry:No,ConeGeometry:Uo,CylinderGeometry:lr,DodecahedronGeometry:Oo,EdgesGeometry:Fo,ExtrudeGeometry:Vo,IcosahedronGeometry:Fs,LatheGeometry:Bs,OctahedronGeometry:Wo,PlaneGeometry:cr,PolyhedronGeometry:Tr,RingGeometry:Xo,ShapeGeometry:jo,SphereGeometry:qo,TetrahedronGeometry:Yo,TorusGeometry:$o,TorusKnotGeometry:Zo,TubeGeometry:zs,WireframeGeometry:Jo});function Zr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let s=r[t][i];if(up(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(up(s[0])){let n=[];for(let a=0,o=s.length;a<o;a++)n[a]=s[a].clone();e[t][i]=n}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ht(r){let e={};for(let t=0;t<r.length;t++){let i=Zr(r[t]);for(let s in i)e[s]=i[s]}return e}function up(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function s0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function eu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var om={clone:Zr,merge:Ht},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let n=this.uniforms[s].value;n&&n.isTexture?t.uniforms[s]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[s]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[s]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[s]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[s]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[s]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[s]={type:"m4",value:n.toArray()}:t.uniforms[s]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(s.value);break;case"v2":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ko=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},li=class extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qo=class extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function co(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var wr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=n)){let o=t[1];e<o&&(i=2,n=o);for(let l=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=e*s;for(let a=0;a!==s;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends wr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,i){let s=this.parameterPositions,n=e-2,a=e+1,o=s[n],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:n=e,o=2*t-i;break;case _h:n=s.length-2,o=t+s[n]-s[n+1];break;default:n=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=e,l=2*i-t;break;case _h:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=n*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),y=g*g,f=y*g,m=-d*f+2*d*y-d*g,_=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,S=(-1-u)*f+(1.5+u)*y+.5*g,x=u*f-u*y;for(let A=0;A!==o;++A)n[A]=m*a[h+A]+_*a[c+A]+S*a[l+A]+x*a[p+A];return n}},il=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)n[d]=a[c+d]*p+a[l+d]*h;return n}},rl=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends wr{interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(i-t)/(s-t),y=1-g;for(let f=0;f!==o;++f)n[f]=a[c+f]*y+a[l+f]*g;return n}let d=o*2,u=e-1;for(let g=0;g!==o;++g){let y=a[c+g],f=a[l+g],m=u*d+g*2,_=p[m],S=p[m+1],x=e*d+g*2,A=h[x],w=h[x+1],v=l0(i,t,_,A,s);n[g]=lm(v,y,S,w,f)}return n}};function lm(r,e,t,i,s){let n=1-r;return n*n*n*e+3*n*n*r*t+3*n*r*r*i+r*r*r*s}function o0(r,e,t,i,s){let n=1-r;return 3*n*n*(t-e)+6*n*r*(i-t)+3*r*r*(s-i)}function l0(r,e,t,i,s){let n=(r-e)/(s-e);for(let a=0;a<8;a++){let o=lm(n,e,t,i,s)-r;if(Math.abs(o)<1e-10)break;let l=o0(n,e,t,i,s);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),co(e.settings)&&(i.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bn:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bn;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;co(this.settings)&&(dp(this.settings.inTangents,e),dp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;co(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,n=0,a=s-1;for(;n!==s&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==s){n>=a&&(a=Math.max(a,1),n=a-1);let o=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,n=i.length;n===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==n;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&og(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===po,n=e.length-1,a=1;for(let o=1;o<n;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,u=p+i;for(let g=0;g!==i;++g){let y=t[p+g];if(y!==t[d+g]||y!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[p+u]}++a}}if(n>0){e[a]=e[n];for(let o=n*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dp(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function pp(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}ni.prototype.ValueTypeName="",ni.prototype.TimeBufferType=Float32Array,ni.prototype.ValueBufferType=Float32Array,ni.prototype.DefaultInterpolation=wo;var Mr=class extends ni{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="bool",Mr.prototype.ValueBufferType=Array,Mr.prototype.DefaultInterpolation=bn,Mr.prototype.InterpolantFactoryMethodLinear=void 0,Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};nl.prototype.ValueTypeName="color";var al=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};al.prototype.ValueTypeName="number";var ol=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)di.slerpFlat(n,0,a,c-o,a,c,l);return n}},Zn=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};Zn.prototype.ValueTypeName="quaternion",Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends ni{constructor(e,t,i){super(e,t,i)}};br.prototype.ValueTypeName="string",br.prototype.ValueBufferType=Array,br.prototype.DefaultInterpolation=bn,br.prototype.InterpolantFactoryMethodLinear=void 0,br.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,i){let s=this,n=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,n===!1&&s.onStart!==void 0&&s.onStart(h,a,o),n=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let u=c[p],g=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=new cl,hl=class{constructor(e){this.manager=e!==void 0?e:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,n){i.load(e,s,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jn=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kn=class extends Jn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new Ye,mp=new L,fp=new L,ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(mp),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let n=this._frameExtents,a=s?s.z/n.x:1,o=s?s.w/n.y:1,l=s?s.x/n.x:0,c=s?s.y/n.y:0;e.coordinateSystem===As||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new L,uo=new di,Pi=new L,ks=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ho,uo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sr=new L,gp=new Q,vp=new Q,qt=class extends ks{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,gp,vp),t.subVectors(vp,gp)}setViewOffset(e,t,i,s,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,n=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;n+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xr=class extends ks{constructor(e=-1,t=1,i=1,s=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,n=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,a=n+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends ul{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends Jn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ZM=new Ye,JM=new Ye,KM=new Ye;var bs=-90,Ts=1,Gs=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(bs,Ts,e,t);s.layers=this.layers,this.add(s);let n=new qt(bs,Ts,e,t);n.layers=this.layers,this.add(n);let a=new qt(bs,Ts,e,t);a.layers=this.layers,this.add(a);let o=new qt(bs,Ts,e,t);o.layers=this.layers,this.add(o);let l=new qt(bs,Ts,e,t);l.layers=this.layers,this.add(l);let c=new qt(bs,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,n,a,o,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var QM=new L,eb=new di,tb=new L,ib=new L,rb=new L;var sb=new L,nb=new di,ab=new L,ob=new L;var tu="\\[\\]\\.:\\/",c0=new RegExp("["+tu+"]","g"),iu="[^"+tu+"]",h0="[^"+tu.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",iu),d0=/(WCOD+)?/.source.replace("WCOD",h0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),f0=new RegExp("^"+u0+d0+p0+m0+"$"),g0=["material","materials","bones","map"],Th=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let n=i.nodeName.substring(s+1);g0.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(n){for(let a=0;a<n.length;a++){let o=n[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,n=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=n}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Th,Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray],Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lb=new Float32Array(1);var cb=new Ye;var wh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let n=this.elements;return n[0]=e,n[2]=t,n[1]=i,n[3]=s,this}},hb=new Q;var ub=new L,db=new L,pb=new L,mb=new L,fb=new L,gb=new L,vb=new L;var _b=new L;var yb=new L,xb=new Ye,Sb=new Ye;var Mb=new L,bb=new je,Tb=new je;var wb=new L,Eb=new L,Ab=new L;var Cb=new L,Rb=new ks;var Lb=new pi;var Pb=new L;function ru(r,e,t,i){let s=v0(i);switch(t){case Xh:return r*e;case yl:return r*e/s.components*s.byteLength;case xl:return r*e/s.components*s.byteLength;case Ar:return r*e*2/s.components*s.byteLength;case Sl:return r*e*2/s.components*s.byteLength;case jh:return r*e*3/s.components*s.byteLength;case wi:return r*e*4/s.components*s.byteLength;case Ml:return r*e*4/s.components*s.byteLength;case ia:case ra:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case sa:case na:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Tl:case El:return Math.max(r,16)*Math.max(e,8)/4;case bl:case wl:return Math.max(r,8)*Math.max(e,8)/2;case Al:case Cl:case Ll:case Pl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Rl:case aa:case Il:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case $l:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Zl:case Jl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case oa:case Kl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v0(r){switch(r){case ei:case Gh:return{byteLength:1,components:1};case Xs:case Hh:case Ti:return{byteLength:2,components:1};case vl:case _l:return{byteLength:2,components:4};case bi:case gl:case fi:return{byteLength:4,components:1};case Vh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pm(){let r=null,e=!1,t=null,i=null;function s(n,a){i=r.requestAnimationFrame(s),t(n,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(s),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){r=n}}}function y0(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(r.bindBuffer(c,o),p.length===0)r.bufferSubData(c,0,h);else{p.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<p.length;u++){let g=p[d],y=p[u];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,p[d]=y)}p.length=d+1;for(let u=0,g=p.length;u<g;u++){let y=p[u];r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:n,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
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
}`,ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uv=`#ifdef USE_ENVMAP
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
#endif`,dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gv=`PhysicalMaterial material;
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
#endif`,vv=`uniform sampler2D dfgLUT;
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
}`,_v=`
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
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
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,o_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform float backgroundBlurriness;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,C_=`#define DISTANCE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,I_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#define LAMBERT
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
}`,O_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,z_=`#define NORMAL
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
}`,k_=`#define NORMAL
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
}`,G_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,V_=`#define STANDARD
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
}`,W_=`#define STANDARD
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
}`,X_=`#define TOON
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
}`,j_=`#define TOON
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
}`,q_=`uniform float size;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,J_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:x0,alphahash_pars_fragment:S0,alphamap_fragment:M0,alphamap_pars_fragment:b0,alphatest_fragment:T0,alphatest_pars_fragment:w0,aomap_fragment:E0,aomap_pars_fragment:A0,batching_pars_vertex:C0,batching_vertex:R0,begin_vertex:L0,beginnormal_vertex:P0,bsdfs:I0,iridescence_fragment:D0,bumpmap_pars_fragment:N0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:k0,color_pars_vertex:G0,color_vertex:H0,common:V0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:j0,emissivemap_fragment:q0,emissivemap_pars_fragment:Y0,colorspace_fragment:$0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:K0,envmap_pars_fragment:Q0,envmap_pars_vertex:ev,envmap_physical_pars_fragment:uv,envmap_vertex:tv,fog_vertex:iv,fog_pars_vertex:rv,fog_fragment:sv,fog_pars_fragment:nv,gradientmap_pars_fragment:av,lightmap_pars_fragment:ov,lights_lambert_fragment:lv,lights_lambert_pars_fragment:cv,lights_pars_begin:hv,lights_toon_fragment:dv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:fv,lights_physical_fragment:gv,lights_physical_pars_fragment:vv,lights_fragment_begin:_v,lights_fragment_maps:yv,lights_fragment_end:xv,lightprobes_pars_fragment:Sv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:bv,logdepthbuf_pars_vertex:Tv,logdepthbuf_vertex:wv,map_fragment:Ev,map_pars_fragment:Av,map_particle_fragment:Cv,map_particle_pars_fragment:Rv,metalnessmap_fragment:Lv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Iv,morphcolor_vertex:Dv,morphnormal_vertex:Nv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Ov,normal_fragment_begin:Fv,normal_fragment_maps:Bv,normal_pars_fragment:zv,normal_pars_vertex:kv,normal_vertex:Gv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:jv,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:$v,project_vertex:Zv,dithering_fragment:Jv,dithering_pars_fragment:Kv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:i_,shadowmap_vertex:r_,shadowmask_pars_fragment:s_,skinbase_vertex:n_,skinning_pars_vertex:a_,skinning_vertex:o_,skinnormal_vertex:l_,specularmap_fragment:c_,specularmap_pars_fragment:h_,tonemapping_fragment:u_,tonemapping_pars_fragment:d_,transmission_fragment:p_,transmission_pars_fragment:m_,uv_pars_fragment:f_,uv_pars_vertex:g_,uv_vertex:v_,worldpos_vertex:__,background_vert:y_,background_frag:x_,backgroundCube_vert:S_,backgroundCube_frag:M_,cube_vert:b_,cube_frag:T_,depth_vert:w_,depth_frag:E_,distance_vert:A_,distance_frag:C_,equirect_vert:R_,equirect_frag:L_,linedashed_vert:P_,linedashed_frag:I_,meshbasic_vert:D_,meshbasic_frag:N_,meshlambert_vert:U_,meshlambert_frag:O_,meshmatcap_vert:F_,meshmatcap_frag:B_,meshnormal_vert:z_,meshnormal_frag:k_,meshphong_vert:G_,meshphong_frag:H_,meshphysical_vert:V_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:j_,points_vert:q_,points_frag:Y_,shadow_vert:$_,shadow_frag:Z_,sprite_vert:J_,sprite_frag:K_},_e={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ki={basic:{uniforms:Ht([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ht([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ht([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ht([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ht([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new je(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ht([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ht([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ht([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ht([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ht([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ht([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Ht([_e.common,_e.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Ht([_e.lights,_e.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ki.physical={uniforms:Ht([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var ec={r:0,b:0,g:0},Q_=new Ye,Im=new Xe;Im.set(-1,0,0,0,1,0,0,0,1);function ey(r,e,t,i,s,n){let a=new je(0),o=s===!0?0:1,l,c,h=null,p=0,d=null;function u(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let x=_.backgroundBlurriness>0;S=e.get(S,x)}return S}function g(_){let S=!1,x=u(_);x===null?f(a,o):x&&x.isColor&&(f(x,1),S=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,n):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(_,S){let x=u(S);x&&x.isCubeTexture?(c===void 0&&(c=new At(new or(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Zr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Im),c.material.toneMapped=Ke.getTransfer(x.colorSpace)!==ht,(h!==x||p!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new At(new cr(2,2),new Oi({name:"BackgroundMaterial",uniforms:Zr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,d=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,S){_.getRGB(ec,eu(r)),t.buffers.color.setClear(ec.r,ec.g,ec.b,S,n)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,f(a,o)},render:g,addToRenderList:y,dispose:m}}function ty(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=d(null),n=s,a=!1;function o(P,U,B,I,V){let X=!1,H=p(P,I,B,U);n!==H&&(n=H,c(n.object)),X=u(P,I,B,V),X&&g(P,I,B,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(P,U,B,I),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function p(P,U,B,I){let V=I.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let H=P.isInstancedMesh===!0?P.id:0,K=X[H];K===void 0&&(K={},X[H]=K);let q=K[B.id];q===void 0&&(q={},K[B.id]=q);let Y=q[V];return Y===void 0&&(Y=d(l()),q[V]=Y),Y}function d(P){let U=[],B=[],I=[];for(let V=0;V<t;V++)U[V]=0,B[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:I,object:P,attributes:{},index:null}}function u(P,U,B,I){let V=n.attributes,X=U.attributes,H=0,K=B.getAttributes();for(let q in K)if(K[q].location>=0){let Y=V[q],ee=X[q];if(ee===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),Y===void 0||Y.attribute!==ee||ee&&Y.data!==ee.data)return!0;H++}return n.attributesNum!==H||n.index!==I}function g(P,U,B,I){let V={},X=U.attributes,H=0,K=B.getAttributes();for(let q in K)if(K[q].location>=0){let Y=X[q];Y===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let ee={};ee.attribute=Y,Y&&Y.data&&(ee.data=Y.data),V[q]=ee,H++}n.attributes=V,n.attributesNum=H,n.index=I}function y(){let P=n.newAttributes;for(let U=0,B=P.length;U<B;U++)P[U]=0}function f(P){m(P,0)}function m(P,U){let B=n.newAttributes,I=n.enabledAttributes,V=n.attributeDivisors;B[P]=1,I[P]===0&&(r.enableVertexAttribArray(P),I[P]=1),V[P]!==U&&(r.vertexAttribDivisor(P,U),V[P]=U)}function _(){let P=n.newAttributes,U=n.enabledAttributes;for(let B=0,I=U.length;B<I;B++)U[B]!==P[B]&&(r.disableVertexAttribArray(B),U[B]=0)}function S(P,U,B,I,V,X,H){H===!0?r.vertexAttribIPointer(P,U,B,V,X):r.vertexAttribPointer(P,U,B,I,V,X)}function x(P,U,B,I){y();let V=I.attributes,X=B.getAttributes(),H=U.defaultAttributeValues;for(let K in X){let q=X[K];if(q.location>=0){let Y=V[K];if(Y===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let ee=Y.normalized,Ae=Y.itemSize,Fe=e.get(Y);if(Fe===void 0)continue;let $=Fe.buffer,oe=Fe.type,ye=Fe.bytesPerElement,Le=oe===r.INT||oe===r.UNSIGNED_INT||Y.gpuType===gl;if(Y.isInterleavedBufferAttribute){let le=Y.data,we=le.isInterleavedBuffer===!0?le.stride:le.itemSize,nt=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ne=0;Ne<q.locationSize;Ne++)m(q.location+Ne,le.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ne=0;Ne<q.locationSize;Ne++)f(q.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Ne=0;Ne<q.locationSize;Ne++)S(q.location+Ne,Ae/q.locationSize,oe,ee,we*ye,(nt+Ae/q.locationSize*Ne)*ye,Le)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<q.locationSize;le++)m(q.location+le,Y.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<q.locationSize;le++)f(q.location+le);r.bindBuffer(r.ARRAY_BUFFER,$);for(let le=0;le<q.locationSize;le++)S(q.location+le,Ae/q.locationSize,oe,ee,Ae*ye,Ae/q.locationSize*le*ye,Le)}}else if(H!==void 0){let ee=H[K];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(q.location,ee);break;case 3:r.vertexAttrib3fv(q.location,ee);break;case 4:r.vertexAttrib4fv(q.location,ee);break;default:r.vertexAttrib1fv(q.location,ee)}}}}_()}function A(){C();for(let P in i){let U=i[P];for(let B in U){let I=U[B];for(let V in I){let X=I[V];for(let H in X)h(X[H].object),delete X[H];delete I[V]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let U=i[P.id];for(let B in U){let I=U[B];for(let V in I){let X=I[V];for(let H in X)h(X[H].object),delete X[H];delete I[V]}}delete i[P.id]}function v(P){for(let U in i){let B=i[U];for(let I in B){let V=B[I];if(V[P.id]===void 0)continue;let X=V[P.id];for(let H in X)h(X[H].object),delete X[H];delete V[P.id]}}}function M(P){for(let U in i){let B=i[U],I=P.isInstancedMesh===!0?P.id:0,V=B[I];if(V!==void 0){for(let X in V){let H=V[X];for(let K in H)h(H[K].object),delete H[K];delete V[X]}delete B[I],Object.keys(B).length===0&&delete i[U]}}}function C(){E(),a=!0,n!==s&&(n=s,c(n.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:f,disableUnusedAttributes:_}}function iy(r,e,t){let i;function s(l){i=l}function n(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];t.update(p,i,1)}this.setMode=s,this.render=n,this.renderInstances=a,this.renderMultiDraw=o}function ry(r,e,t,i){let s;function n(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==wi&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ei&&v!==fi&&!M&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,maxSamples:A,samples:w}}function sy(r){let e=this,t=null,i=0,s=!1,n=!1,a=new Si,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||i!==0||s;return s=d,i=p.length,u},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,u){let g=p.clippingPlanes,y=p.clipIntersection,f=p.clipShadows,m=r.get(p);if(!s||g===null||g.length===0||n&&!f)n?h(null):c();else{let _=n?0:i,S=_*4,x=m.clippingState||null;l.value=x,x=h(g,d,S,u);for(let A=0;A!==S;++A)x[A]=t[A];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,u,g){let y=p!==null?p.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=u+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let S=0,x=u;S!==y;++S,x+=4)a.copy(p[S]).applyMatrix4(_,o),a.normal.toArray(f,x),f[x+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var ha=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fn(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),n=new Oi({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:jr});n.uniforms.tEquirect.value=t;let a=new At(s,n),o=t.minFilter;return t.minFilter===hr&&(t.minFilter=$t),new Gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(n)}},hm=256,ny=3,ay=20,Dm=256,Nm=16,oy=3,ly=new L,cy=new je,ic=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new At(new or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,n={}){let{size:a=256,position:o=ly}=n,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(cy));let f=new Gs(i,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hm,tm(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===Ws?this._setSize(e.image.length===0?hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=um(e,!1,!1),i=Math.log2(e)-ny;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=um(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,n=this._cubeCamera;s.material=i,n.renderTarget=e,n.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),n.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yr||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hy(),this._integrationMaterial=uy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(t/Nm);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-oy)n.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Dm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dy());let i=this._blurMaterial,s=i.uniforms,n=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=n.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(n,0,i)}};function um(r,e,t){return new ha(r,{minFilter:hr,generateMipmaps:e,type:Ti,colorSpace:Tn,depthBuffer:t})}function ua(r,e,t){return new Oi({name:r,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Zt,blending:jr,depthTest:!1,depthWrite:!1})}function hy(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dm}u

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
	`)}function uy(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function dy(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ay}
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
	`)}function dm(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pm(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function py(r){let e=new WeakMap,t=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?a(d):n(d)}function n(d){if(d&&d.isTexture){let u=d.mapping;if(u===pl||u===ml)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new ha(g.height);return y.fromEquirectangularTexture(r,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===pl||u===ml,y=u===Yr||u===Ws;if(g||y){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new ic(r)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return g&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new ic(r)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,u){return u===pl?d.mapping=Yr:u===ml&&(d.mapping=Ws),d}function l(d){let u=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function my(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=r.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xn("WebGLRenderer: "+i+" extension not supported."),s}}}function fy(r,e,t,i){let s={},n=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=n.get(g);y&&(e.remove(y),n.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let f in y)e.update(y[f],r.ARRAY_BUFFER)}function p(g){let y=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let _=y!==null?y.array.length:f.array.length/3-1,S=f.count>=65535?In:Pn,x=new S(Math.ceil(_/3)*6,1),A=x.array;if(y!==null){let v=y.array;m=y.version;for(let M=0,C=0;M<_;M+=3){let E=v[M+0],P=v[M+1],U=v[M+2];A[C++]=E,A[C++]=P,A[C++]=P,A[C++]=U,A[C++]=U,A[C++]=E}}else{m=f.version;for(let v=0,M=0;v<_;v+=3){let C=v+0,E=v+1,P=v+2;A[M++]=C,A[M++]=E,A[M++]=E,A[M++]=P,A[M++]=P,A[M++]=C}}x.version=m;let w=n.get(g);w&&e.remove(w),n.set(g,x)}function d(g){let y=n.get(g);if(y){let f=g.index;f!==null&&y.version<f.version&&p(g)}else p(g);return n.get(g)}function u(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function gy(r,e,t){let i;function s(p){i=p}let n,a;function o(p){n=p.type,a=p.bytesPerElement}function l(p,d){r.drawElements(i,d,n,p*a),t.update(d,i,1)}function c(p,d,u){u!==0&&(r.drawElementsInstanced(i,d,n,p*a,u),t.update(d,i,u))}function h(p,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,n,p,0,u);let g=0;for(let y=0;y<u;y++)g+=d[y];t.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vy(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(n/3);break;case r.LINES:t.lines+=o*(n/2);break;case r.LINE_STRIP:t.lines+=o*(n-1);break;case r.LINE_LOOP:t.lines+=o*n;break;case r.POINTS:t.points+=o*n;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _y(r,e,t){let i=new WeakMap,s=new dt;function n(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==p){let u=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",u)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],x=0;g===!0&&(x=1),y===!0&&(x=2),f===!0&&(x=3);let A=o.attributes.position.count*x,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let v=new Float32Array(A*w*4*p),M=new An(v,A,w,p);M.type=fi,M.needsUpdate=!0;let C=x*4;for(let E=0;E<p;E++){let P=m[E],U=_[E],B=S[E],I=A*w*4*E;for(let V=0;V<P.count;V++){let X=V*C;g===!0&&(s.fromBufferAttribute(P,V),v[I+X+0]=s.x,v[I+X+1]=s.y,v[I+X+2]=s.z,v[I+X+3]=0),y===!0&&(s.fromBufferAttribute(U,V),v[I+X+4]=s.x,v[I+X+5]=s.y,v[I+X+6]=s.z,v[I+X+7]=0),f===!0&&(s.fromBufferAttribute(B,V),v[I+X+8]=s.x,v[I+X+9]=s.y,v[I+X+10]=s.z,v[I+X+11]=B.itemSize===4?s.w:1)}}d={count:p,texture:M,size:new Q(A,w)},i.set(o,d),o.addEventListener("dispose",u)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:n}}function yy(r,e,t,i,s){let n=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(n.get(d)!==h&&(e.update(d),n.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;n.get(u)!==h&&(u.update(),n.set(u,h))}return d}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var xy={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function Sy(r,e,t,i,s,n){let a=new ai(e,t,{type:r,depthBuffer:s,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let p=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new At(h,p),u=new Xr(-1,1,1,-1,0,1),g=null,y=null,f=!1,m,_=null,S=[],x=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let v=0;v<S.length;v++){let M=S[v];M.setSize&&M.setSize(A,w)}},this.setEffects=function(A){S=A,x=S.length>0&&S[0].isRenderPass===!0;let w=a.width,v=a.height;S.length>0&&o===null&&(o=new ai(w,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new ai(w,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ar(w,v),n===!0&&(c.format=ur,c.type=$r)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<S.length;C++){let E=S[C];E.setSize&&E.setSize(w,v),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(A,w){if(f||A.toneMapping===Bi&&S.length===0)return!1;if(_=w,w!==null){let v=w.width,M=w.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return x===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Bi,!0},this.hasRenderPass=function(){return x},this.end=function(A,w){A.toneMapping=m,f=!0;let v=a,M=o;for(let C=0;C<S.length;C++){let E=S[C];E.enabled!==!1&&(E.render(A,M,v,w),E.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(g!==A.outputColorSpace||y!==A.toneMapping){g=A.outputColorSpace,y=A.toneMapping,p.defines={},Ke.getTransfer(g)===ht&&(p.defines.SRGB_TRANSFER="");let C=xy[y];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(_),A.render(d,u),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Um=new Yt,Om=new ar(1,1),Fm=new Bn(1),Bm=new An,zm=new Ro,km=new Fn,mm=[],fm=[],gm=new Float32Array(16),vm=new Float32Array(9),_m=new Float32Array(4);function Ys(r,e,t){let i=r[0];if(i<=0||i>0)return r;let s=e*t,n=mm[s];if(n===void 0&&(n=new Float32Array(s),mm[s]=n),e!==0){i.toArray(n,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(n,o)}return n}function Dt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Nt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function sc(r,e){let t=fm[e];t===void 0&&(t=new Int32Array(e),fm[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function My(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function by(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2fv(this.addr,e),Nt(t,e)}}function Ty(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;r.uniform3fv(this.addr,e),Nt(t,e)}}function wy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4fv(this.addr,e),Nt(t,e)}}function Ey(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;_m.set(i),r.uniformMatrix2fv(this.addr,!1,_m),Nt(t,i)}}function Ay(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;vm.set(i),r.uniformMatrix3fv(this.addr,!1,vm),Nt(t,i)}}function Cy(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;gm.set(i),r.uniformMatrix4fv(this.addr,!1,gm),Nt(t,i)}}function Ry(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Ly(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2iv(this.addr,e),Nt(t,e)}}function Py(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3iv(this.addr,e),Nt(t,e)}}function Iy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4iv(this.addr,e),Nt(t,e)}}function Dy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2uiv(this.addr,e),Nt(t,e)}}function Uy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3uiv(this.addr,e),Nt(t,e)}}function Oy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4uiv(this.addr,e),Nt(t,e)}}function nc(r){return r.version===0&&(r.compareFunction=$h,r.needsUpdate=!0),r}function Fy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_2D_SHADOW?n=nc(Om):n=Um,t.setTexture2D(e||n,s)}function By(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zm,s)}function zy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_CUBE_SHADOW?n=nc(Fm):n=km,t.setTextureCube(e||n,s)}function ky(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bm,s)}function Gy(r){switch(r){case 5126:return My;case 35664:return by;case 35665:return Ty;case 35666:return wy;case 35674:return Ey;case 35675:return Ay;case 35676:return Cy;case 5124:case 35670:return Ry;case 35667:case 35671:return Ly;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Dy;case 36294:return Ny;case 36295:return Uy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return ky}}function Hy(r,e){r.uniform1fv(this.addr,e)}function Vy(r,e){let t=Ys(e,this.size,2);r.uniform2fv(this.addr,t)}function Wy(r,e){let t=Ys(e,this.size,3);r.uniform3fv(this.addr,t)}function Xy(r,e){let t=Ys(e,this.size,4);r.uniform4fv(this.addr,t)}function jy(r,e){let t=Ys(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function qy(r,e){let t=Ys(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Yy(r,e){let t=Ys(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function $y(r,e){r.uniform1iv(this.addr,e)}function Zy(r,e){r.uniform2iv(this.addr,e)}function Jy(r,e){r.uniform3iv(this.addr,e)}function Ky(r,e){r.uniform4iv(this.addr,e)}function Qy(r,e){r.uniform1uiv(this.addr,e)}function ex(r,e){r.uniform2uiv(this.addr,e)}function tx(r,e){r.uniform3uiv(this.addr,e)}function ix(r,e){r.uniform4uiv(this.addr,e)}function rx(r,e,t){let i=this.cache,s=e.length,n=sc(t,s);Dt(i,n)||(r.uniform1iv(this.addr,n),Nt(i,n));let a;this.type===r.SAMPLER_2D_SHADOW?a=nc(Om):a=Um;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,n[o])}function sx(r,e,t){let i=this.cache,s=e.length,n=sc(t,s);Dt(i,n)||(r.uniform1iv(this.addr,n),Nt(i,n));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zm,n[a])}function nx(r,e,t){let i=this.cache,s=e.length,n=sc(t,s);Dt(i,n)||(r.uniform1iv(this.addr,n),Nt(i,n));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=nc(Fm):a=km;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,n[o])}function ax(r,e,t){let i=this.cache,s=e.length,n=sc(t,s);Dt(i,n)||(r.uniform1iv(this.addr,n),Nt(i,n));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bm,n[a])}function ox(r){switch(r){case 5126:return Hy;case 35664:return Vy;case 35665:return Wy;case 35666:return Xy;case 35674:return jy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return $y;case 35667:case 35671:return Zy;case 35668:case 35672:return Jy;case 35669:case 35673:return Ky;case 5125:return Qy;case 36294:return ex;case 36295:return tx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ax}}var au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gy(t.type)}},ou=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ox(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let n=0,a=s.length;n!==a;++n){let o=s[n];o.setValue(e,t[o.id],i)}}},su=/(\w+)(\])?(\[|\.)?/g;function ym(r,e){r.seq.push(e),r.map[e.id]=e}function lx(r,e,t){let i=r.name,s=i.length;for(su.lastIndex=0;;){let n=su.exec(i),a=su.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ym(t,c===void 0?new au(o,r,e):new ou(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new lu(o),ym(t,h)),t=h}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);lx(o,l,this)}let s=[],n=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):n.push(a);s.length>0&&(this.seq=s.concat(n))}setValue(e,t,i,s){let n=this.map[t];n!==void 0&&n.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let n=0,a=t.length;n!==a;++n){let o=t[n],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,n=e.length;s!==n;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function xm(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var cx=37297,hx=0;function ux(r,e){let t=r.split(`
`),i=[],s=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=s;a<n;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Sm=new Xe;function dx(r){Ke._getMatrix(Sm,Ke.workingColorSpace,r);let e=`mat3( ${Sm.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(r)){case wn:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Mm(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let n=/ERROR: 0:(\d+)/.exec(s);if(n){let a=parseInt(n[1]);return t.toUpperCase()+`

`+s+`

`+ux(r.getShaderSource(e),a)}else return s}function px(r,e){let t=dx(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mx={[Dh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Oh]:"ACESFilmic",[Bh]:"AgX",[zh]:"Neutral",[Fh]:"Custom"};function fx(r,e){let t=mx[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new L;function gx(){Ke.getLuminanceCoefficients(tc);let r=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function _x(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yx(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let n=r.getActiveAttrib(e,s),a=n.name,o=1;n.type===r.FLOAT_MAT2&&(o=2),n.type===r.FLOAT_MAT3&&(o=3),n.type===r.FLOAT_MAT4&&(o=4),t[a]={type:n.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ca(r){return r!==""}function bm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(r){return r.replace(xx,Sx)}function Sx(r,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(r){return r.replace(Mx,bx)}function bx(r,e,t,i){let s="";for(let n=parseInt(e);n<parseInt(t);n++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return s}function Em(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var Tx={[ea]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function wx(r){return Tx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ex={[Ws]:"ENVMAP_MODE_REFRACTION"};function Ax(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Ex[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cx={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[zp]:"ENVMAP_BLENDING_MIX",[kp]:"ENVMAP_BLENDING_ADD"};function Rx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[r.combine]||"ENVMAP_BLENDING_NONE"}function Lx(r,e,t,i){let s=r.getContext(),n=t.defines,a=t.vertexShader,o=t.fragmentShader,l=wx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ax(t),p=Rx(t),d=vx(t),u=_x(n),g=s.createProgram(),y,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ca).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ca).join(`
`),f.length>0&&(f+=`
`)):(y=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),f=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Bi?fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,px("linearToOutputTexel",t.outputColorSpace),gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),a=cu(a),a=bm(a,t),a=Tm(a,t),o=cu(o),o=bm(o,t),o=Tm(o,t),a=wm(a),o=wm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+y+a,S=m+f+o,x=xm(s,s.VERTEX_SHADER,_),A=xm(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(r.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(x)||"",B=s.getShaderInfoLog(A)||"",I=P.trim(),V=U.trim(),X=B.trim(),H=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,g,x,A);else{let q=Mm(s,x,"vertex"),Y=Mm(s,A,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+q+`
`+Y)}else I!==""?Be("WebGLProgram: Program Info Log:",I):(V===""||X==="")&&(K=!1);K&&(E.diagnostics={runnable:H,programLog:I,vertexShader:{log:V,prefix:y},fragmentShader:{log:X,prefix:f}})}s.deleteShader(x),s.deleteShader(A),v=new qs(s,g),M=yx(s,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,cx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=A,this}var Px=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uu(e),t.set(e,i)),i}},uu=class{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}};function Ix(r){return r===Ar||r===aa||r===oa}function Dx(r,e,t,i,s,n){let a=new Cn,o=new hu,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,C,E,P,U){let B=E.fog,I=P.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||V,X),K=d[v.type],q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&Be("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=Y!==void 0?Y.length:0,Ae=0;I.morphAttributes.position!==void 0&&(Ae=1),I.morphAttributes.normal!==void 0&&(Ae=2),I.morphAttributes.color!==void 0&&(Ae=3);let Fe,$,oe,ye;if(K){let be=ki[K];Fe=be.vertexShader,$=be.fragmentShader}else{Fe=v.vertexShader,$=v.fragmentShader;let be=o.getVertexShaderStage(v),Mt=o.getFragmentShaderStage(v);o.update(v,be,Mt),oe=be.id,ye=Mt.id}let Le=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),we=P.isInstancedMesh===!0,nt=P.isBatchedMesh===!0,Ne=!!v.map,ke=!!v.matcap,ie=!!H,ae=ie&&H.isPMREMTexture===!0,ce=!!v.aoMap,xe=!!v.lightMap,Me=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,We=!!v.displacementMap,qe=!!v.emissiveMap,Qe=!!v.metalnessMap,tt=!!v.roughnessMap,St=v.anisotropy>0,O=v.clearcoat>0,yt=v.diffuseRoughness>0,mt=v.dispersion>0,ft=v.retroreflectivity>0,ue=v.iridescence>0,Rt=v.sheen>0,Ue=v.transmission>0,Ge=St&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,b=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,re=yt&&!!v.diffuseRoughnessMap,Z=ue&&!!v.iridescenceMap,ge=ue&&!!v.iridescenceThicknessMap,de=Rt&&!!v.sheenColorMap,F=Rt&&!!v.sheenRoughnessMap,J=!!v.specularMap,Se=!!v.specularColorMap,D=!!v.specularIntensityMap,j=Ue&&!!v.transmissionMap,te=Ue&&!!v.thicknessMap,ne=!!v.gradientMap,pe=!!v.alphaMap,he=v.alphaTest>0,Ie=!!v.alphaHash,me=!!v.extensions,Ce=Bi;v.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Ce=r.toneMapping);let ze=ae?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,et={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:$,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:nt,batchingColor:nt&&P._colorsTexture!==null,instancing:we,instancingColor:we&&P.instanceColor!==null,instancingMorph:we&&P.morphTexture!==null,outputColorSpace:Le===null?r.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:ke,envMap:ie,envMapMode:ie&&H.mapping,envMapPMREM:ae,envMapMaxLod:ae?ze.length-1:null,envMapSize:ae?ze[0].width:null,aoMap:ce,lightMap:xe,bumpMap:Me,normalMap:Re,displacementMap:We,emissiveMap:qe,normalMapObjectSpace:Re&&v.normalMapType===Vp,normalMapTangentSpace:Re&&v.normalMapType===Ql,packedNormalMap:Re&&v.normalMapType===Ql&&Ix(v.normalMap.format),metalnessMap:Qe,roughnessMap:tt,anisotropy:St,anisotropyMap:Ge,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:yt,diffuseRoughnessMap:re,dispersion:mt,retroreflection:ft,iridescence:ue,iridescenceMap:Z,iridescenceThicknessMap:ge,sheen:Rt,sheenColorMap:de,sheenRoughnessMap:F,specularMap:J,specularColorMap:Se,specularIntensityMap:D,transmission:Ue,transmissionMap:j,thicknessMap:te,gradientMap:ne,opaque:v.transparent===!1&&v.blending===Vs&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:he,alphaHash:Ie,combine:v.combine,mapUv:Ne&&u(v.map.channel),aoMapUv:ce&&u(v.aoMap.channel),lightMapUv:xe&&u(v.lightMap.channel),bumpMapUv:Me&&u(v.bumpMap.channel),normalMapUv:Re&&u(v.normalMap.channel),displacementMapUv:We&&u(v.displacementMap.channel),emissiveMapUv:qe&&u(v.emissiveMap.channel),metalnessMapUv:Qe&&u(v.metalnessMap.channel),roughnessMapUv:tt&&u(v.roughnessMap.channel),anisotropyMapUv:Ge&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:de&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:F&&u(v.sheenRoughnessMap.channel),specularMapUv:J&&u(v.specularMap.channel),specularColorMapUv:Se&&u(v.specularColorMap.channel),specularIntensityMapUv:D&&u(v.specularIntensityMap.channel),transmissionMapUv:j&&u(v.transmissionMap.channel),thicknessMapUv:te&&u(v.thicknessMap.channel),alphaMapUv:pe&&u(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Re||St),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ne||pe),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:le,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(be=>be.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:qe&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Fi,flipSided:v.side===Zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:me&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&v.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function y(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(f(M,v),m(M,v),M.push(r.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function f(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let M=d[v.type],C;if(M){let E=ki[M];C=om.clone(E.uniforms)}else C=v.uniforms;return C}function S(v,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Lx(r,M,v,s),c.push(C),h.set(M,C)),C}function x(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:x,releaseShaderCache:A,programs:c,dispose:w}}function Nx(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function s(a,o,l){r.get(a)[o]=l}function n(){r=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:n}}function Ux(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Am(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Cm(){let r=[],e=0,t=[],i=[],s=[];function n(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,y,f,m){let _=r[e];return _===void 0?(_={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:f,group:m},r[e]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=g,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=f,_.group=m),e++,_}function l(d,u,g,y,f,m,_){_.reversedDepth===!0&&(f=-f);let S=o(d,u,g,y,f,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(d,u,g,y,f,m){let _=o(d,u,g,y,f,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,u){t.length>1&&t.sort(d||Ux),i.length>1&&i.sort(u||Am),s.length>1&&s.sort(u||Am)}function p(){for(let d=e,u=r.length;d<u;d++){let g=r[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:n,push:l,unshift:c,finish:p,sort:h}}function Ox(){let r=new WeakMap;function e(i,s){let n=r.get(i),a;return n===void 0?(a=new Cm,r.set(i,[a])):s>=n.length?(a=new Cm,n.push(a)):a=n[s],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Fx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new je};break;case"SpotLight":t={position:new L,direction:new L,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new L,halfWidth:new L,halfHeight:new L};break}return r[e.id]=t,t}}}function Bx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var zx=0;function kx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Gx(r){let e=new Fx,t=Bx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,n=new Ye,a=new Ye;function o(c){let h=0,p=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,g=0,y=0,f=0,m=0,_=0,S=0,x=0,A=0,w=0,v=0,M=0,C=0,E=0;c.sort(kx);for(let U=0,B=c.length;U<B;U++){let I=c[U],V=I.color,X=I.intensity,H=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ar?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*X,p+=V.g*X,d+=V.b*X;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],X);E++}else if(I.isSunLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=ee,i.sunShadowMap[g]=K;let Ae=Y.getViewportCount();for(let Fe=0;Fe<Ae;Fe++)i.sunShadowMatrix[y+Fe]=Y.getMatrix(Fe),i.sunShadowCascade[y+Fe]=Y._cascadeData[Fe];y+=Ae,g++}i.sun[u]=q,u++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.directionalShadow[f]=ee,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=I.shadow.matrix,A++}i.directional[f]=q,f++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(V).multiplyScalar(X),q.distance=H,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[_]=q;let Y=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,Y.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=Y.matrix,I.castShadow){let ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,i.spotShadow[_]=ee,i.spotShadowMap[_]=K,v++}_++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(V).multiplyScalar(X),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=q,S++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let Y=I.shadow,ee=t.get(I);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=I.shadow.matrix,w++}i.point[m]=q,m++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(X),q.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[x]=q,x++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let P=i.hash;(P.sunLength!==u||P.directionalLength!==f||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==S||P.hemiLength!==x||P.numSunShadows!==g||P.numDirectionalShadows!==A||P.numPointShadows!==w||P.numSpotShadows!==v||P.numSpotMaps!==M||P.numLightProbes!==E)&&(i.sun.length=u,i.directional.length=f,i.spot.length=_,i.rectArea.length=S,i.point.length=m,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=E,P.sunLength=u,P.directionalLength=f,P.pointLength=m,P.spotLength=_,P.rectAreaLength=S,P.hemiLength=x,P.numSunShadows=g,P.numDirectionalShadows=A,P.numPointShadows=w,P.numSpotShadows=v,P.numSpotMaps=M,P.numLightProbes=E,i.version=zx++)}function l(c,h){let p=0,d=0,u=0,g=0,y=0,f=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let x=c[_];if(x.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(m),p++}else if(x.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(x.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),a.identity(),n.copy(x.matrixWorld),n.premultiply(m),a.extractRotation(n),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let A=i.point[u];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let A=i.hemi[f];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Rm(r){let e=new Gx(r),t=[],i=[],s=[];function n(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hx(r){let e=new WeakMap;function t(s,n=0){let a=e.get(s),o;return a===void 0?(o=new Rm(r),e.set(s,[o])):n>=a.length?(o=new Rm(r),a.push(o)):o=a[n],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],jx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Lm=new Ye,la=new L,nu=new L;function qx(r,e,t){let i=new nr,s=new Q,n=new Q,a=new dt,o=new Qo,l=new el,c={},h=t.maxTextureSize,p={[Er]:Zt,[Zt]:Er,[Fi]:Fi},d=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let m=this.type;this.render=function(w,v,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===xp&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let C=r.getRenderTarget(),E=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),U=r.state;U.setBlending(jr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=m!==this.type;B&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=w.length;I<V;I++){let X=w[I],H=X.shadow;if(H===void 0){Be("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),n.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(n.x=Math.floor(h/K.x),s.x=n.x*K.x,H.mapSize.x=n.x),s.y>h&&(n.y=Math.floor(h/K.y),s.y=n.y*K.y,H.mapSize.y=n.y));let q=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Hs){if(X.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ai(s.x,s.y,{format:Ar,type:Ti,minFilter:$t,magFilter:$t,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new ar(s.x,s.y,fi),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=ir,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft}else X.isPointLight?(H.map=new ha(s.x),H.map.depthTexture=new Bn(s.x,bi)):(H.map=new ai(s.x,s.y),H.map.depthTexture=new ar(s.x,s.y,bi)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=ir,this.type===ea?(H.map.depthTexture.compareFunction=q?Yh:qh,H.map.depthTexture.minFilter=$t,H.map.depthTexture.magFilter=$t):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,M);let ee=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Ae=0;Ae<Y;Ae++){let Fe=H.getCamera(Ae);if(X.isPointLight){let $=H.camera,oe=H.matrix,ye=X.distance||$.far;ye!==$.far&&($.far=ye,$.updateProjectionMatrix()),la.setFromMatrixPosition(X.matrixWorld),$.position.copy(la),nu.copy($.position),nu.add(Xx[Ae]),$.up.copy(jx[Ae]),$.lookAt(nu),$.updateMatrixWorld(),oe.makeTranslation(-la.x,-la.y,-la.z),Lm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Lm,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,Ae),r.clear();else{Ae===0&&(r.setRenderTarget(H.map),r.clear());let $=H.getViewport(Ae);a.set(n.x*$.x,n.y*$.y,n.x*$.z,n.y*$.w),U.viewport(a)}i=H.getFrustum(Ae),x(v,M,Fe,X,ee,this.type)}H.isPointLightShadow!==!0&&this.type===Hs&&_(H,M),H.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(C,E,P)};function _(w,v){let M=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new ai(s.x,s.y,{format:Ar,type:Ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(v,null,M,d,y,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(v,null,M,u,y,null)}function S(w,v,M,C){let E=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=E.uuid,B=v.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let V=I[B];V===void 0&&(V=E.clone(),I[B]=V,v.addEventListener("dispose",A)),E=V}if(E.visible=v.visible,E.wireframe=v.wireframe,C===Hs?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:p[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=r.properties.get(E);U.light=M}return E}function x(w,v,M,C,E,P){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Hs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let B=e.update(w),I=w.material;if(Array.isArray(I)){let V=B.groups;for(let X=0,H=V.length;X<H;X++){let K=V[X],q=I[K.materialIndex];if(q&&q.visible){let Y=S(w,q,C,P);w.onBeforeShadow(r,w,v,M,B,Y,K),r.renderBufferDirect(M,null,B,Y,w,K),w.onAfterShadow(r,w,v,M,B,Y,K)}}}else if(I.visible){let V=S(w,I,C,P);w.onBeforeShadow(r,w,v,M,B,V,null),r.renderBufferDirect(M,null,B,V,w,null),w.onAfterShadow(r,w,v,M,B,V,null)}}let U=w.children;for(let B=0,I=U.length;B<I;B++)x(U[B],v,M,C,E,P)}function A(w){w.target.removeEventListener("dispose",A);for(let v in c){let M=c[v],C=w.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}function Yx(r,e){function t(){let D=!1,j=new dt,te=null,ne=new dt(0,0,0,0);return{setMask:function(pe){te!==pe&&!D&&(r.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){D=pe},setClear:function(pe,he,Ie,me,Ce){Ce===!0&&(pe*=me,he*=me,Ie*=me),j.set(pe,he,Ie,me),ne.equals(j)===!1&&(r.clearColor(pe,he,Ie,me),ne.copy(j))},reset:function(){D=!1,te=null,ne.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,te=null,ne=null,pe=null;return{setReversed:function(he){if(j!==he){let Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),j=he;let me=pe;pe=null,this.setClear(me)}},getReversed:function(){return j},setTest:function(he){he?le(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(he){te!==he&&!D&&(r.depthMask(he),te=he)},setFunc:function(he){if(j&&(he=em[he]),ne!==he){switch(he){case go:r.depthFunc(r.NEVER);break;case vo:r.depthFunc(r.ALWAYS);break;case _o:r.depthFunc(r.LESS);break;case Es:r.depthFunc(r.LEQUAL);break;case yo:r.depthFunc(r.EQUAL);break;case xo:r.depthFunc(r.GEQUAL);break;case So:r.depthFunc(r.GREATER);break;case Mo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ne=he}},setLocked:function(he){D=he},setClear:function(he){pe!==he&&(pe=he,j&&(he=1-he),r.clearDepth(he))},reset:function(){D=!1,te=null,ne=null,pe=null,j=!1}}}function s(){let D=!1,j=null,te=null,ne=null,pe=null,he=null,Ie=null,me=null,Ce=null;return{setTest:function(ze){D||(ze?le(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(ze){j!==ze&&!D&&(r.stencilMask(ze),j=ze)},setFunc:function(ze,et,be){(te!==ze||ne!==et||pe!==be)&&(r.stencilFunc(ze,et,be),te=ze,ne=et,pe=be)},setOp:function(ze,et,be){(he!==ze||Ie!==et||me!==be)&&(r.stencilOp(ze,et,be),he=ze,Ie=et,me=be)},setLocked:function(ze){D=ze},setClear:function(ze){Ce!==ze&&(r.clearStencil(ze),Ce=ze)},reset:function(){D=!1,j=null,te=null,ne=null,pe=null,he=null,Ie=null,me=null,Ce=null}}}let n=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},d={},u=new WeakMap,g=[],y=null,f=!1,m=null,_=null,S=null,x=null,A=null,w=null,v=null,M=new je(0,0,0),C=0,E=!1,P=null,U=null,B=null,I=null,V=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=K>=2);let Y=null,ee={},Ae=r.getParameter(r.SCISSOR_BOX),Fe=r.getParameter(r.VIEWPORT),$=new dt().fromArray(Ae),oe=new dt().fromArray(Fe);function ye(D,j,te,ne){let pe=new Uint8Array(4),he=r.createTexture();r.bindTexture(D,he),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ie=0;Ie<te;Ie++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,ne,0,r.RGBA,r.UNSIGNED_BYTE,pe):r.texImage2D(j+Ie,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pe);return he}let Le={};Le[r.TEXTURE_2D]=ye(r.TEXTURE_2D,r.TEXTURE_2D,1),Le[r.TEXTURE_CUBE_MAP]=ye(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[r.TEXTURE_2D_ARRAY]=ye(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Le[r.TEXTURE_3D]=ye(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(r.DEPTH_TEST),a.setFunc(Es),Me(!1),Re(Eh),le(r.CULL_FACE),ce(jr);function le(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function we(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function nt(D,j){return d[D]!==j?(r.bindFramebuffer(D,j),d[D]=j,D===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=j),D===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=j),!0):!1}function Ne(D,j){let te=g,ne=!1;if(D){te=u.get(j),te===void 0&&(te=[],u.set(j,te));let pe=D.textures;if(te.length!==pe.length||te[0]!==r.COLOR_ATTACHMENT0){for(let he=0,Ie=pe.length;he<Ie;he++)te[he]=r.COLOR_ATTACHMENT0+he;te.length=pe.length,ne=!0}}else te[0]!==r.BACK&&(te[0]=r.BACK,ne=!0);ne&&r.drawBuffers(te)}function ke(D){return y!==D?(r.useProgram(D),y=D,!0):!1}let ie={[qr]:r.FUNC_ADD,[Mp]:r.FUNC_SUBTRACT,[bp]:r.FUNC_REVERSE_SUBTRACT};ie[Tp]=r.MIN,ie[wp]=r.MAX;let ae={[Ep]:r.ZERO,[Ap]:r.ONE,[Cp]:r.SRC_COLOR,[Lh]:r.SRC_ALPHA,[Np]:r.SRC_ALPHA_SATURATE,[Ip]:r.DST_COLOR,[Lp]:r.DST_ALPHA,[Rp]:r.ONE_MINUS_SRC_COLOR,[Ph]:r.ONE_MINUS_SRC_ALPHA,[Dp]:r.ONE_MINUS_DST_COLOR,[Pp]:r.ONE_MINUS_DST_ALPHA,[Up]:r.CONSTANT_COLOR,[Op]:r.ONE_MINUS_CONSTANT_COLOR,[Fp]:r.CONSTANT_ALPHA,[Bp]:r.ONE_MINUS_CONSTANT_ALPHA};function ce(D,j,te,ne,pe,he,Ie,me,Ce,ze){if(D===jr){f===!0&&(we(r.BLEND),f=!1);return}if(f===!1&&(le(r.BLEND),f=!0),D!==Sp){if(D!==m||ze!==E){if((_!==qr||A!==qr)&&(r.blendEquation(r.FUNC_ADD),_=qr,A=qr),ze)switch(D){case Vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ah:r.blendFunc(r.ONE,r.ONE);break;case Ch:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:He("WebGLState: Invalid blending: ",D);break}else switch(D){case Vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ah:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ch:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",D);break}S=null,x=null,w=null,v=null,M.set(0,0,0),C=0,m=D,E=ze}return}pe=pe||j,he=he||te,Ie=Ie||ne,(j!==_||pe!==A)&&(r.blendEquationSeparate(ie[j],ie[pe]),_=j,A=pe),(te!==S||ne!==x||he!==w||Ie!==v)&&(r.blendFuncSeparate(ae[te],ae[ne],ae[he],ae[Ie]),S=te,x=ne,w=he,v=Ie),(me.equals(M)===!1||Ce!==C)&&(r.blendColor(me.r,me.g,me.b,Ce),M.copy(me),C=Ce),m=D,E=!1}function xe(D,j){D.side===Fi?we(r.CULL_FACE):le(r.CULL_FACE);let te=D.side===Zt;j&&(te=!te),Me(te),D.blending===Vs&&D.transparent===!1?ce(jr):ce(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),n.setMask(D.colorWrite);let ne=D.stencilWrite;o.setTest(ne),ne&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function Me(D){P!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),P=D)}function Re(D){D!==_p?(le(r.CULL_FACE),D!==U&&(D===Eh?r.cullFace(r.BACK):D===yp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),U=D}function We(D){D!==B&&(H&&r.lineWidth(D),B=D)}function qe(D,j,te){D?(le(r.POLYGON_OFFSET_FILL),(I!==j||V!==te)&&(I=j,V=te,a.getReversed()&&(j=-j,te=-te),r.polygonOffset(j,te))):we(r.POLYGON_OFFSET_FILL)}function Qe(D){D?le(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function tt(D){D===void 0&&(D=r.TEXTURE0+X-1),Y!==D&&(r.activeTexture(D),Y=D)}function St(D,j,te){te===void 0&&(Y===null?te=r.TEXTURE0+X-1:te=Y);let ne=ee[te];ne===void 0&&(ne={type:void 0,texture:void 0},ee[te]=ne),(ne.type!==D||ne.texture!==j)&&(Y!==te&&(r.activeTexture(te),Y=te),r.bindTexture(D,j||Le[D]),ne.type=D,ne.texture=j)}function O(){let D=ee[Y];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function yt(){try{r.compressedTexImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function mt(){try{r.compressedTexImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function ft(){try{r.texSubImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function ue(){try{r.texSubImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function Rt(){try{r.compressedTexSubImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function Ue(){try{r.compressedTexSubImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function Ge(){try{r.texStorage2D(...arguments)}catch(D){He("WebGLState:",D)}}function R(){try{r.texStorage3D(...arguments)}catch(D){He("WebGLState:",D)}}function b(){try{r.texImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function G(){try{r.texImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function re(D){return p[D]!==void 0?p[D]:r.getParameter(D)}function Z(D,j){p[D]!==j&&(r.pixelStorei(D,j),p[D]=j)}function ge(D){$.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function de(D){oe.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),oe.copy(D))}function F(D,j){let te=c.get(j);te===void 0&&(te=new WeakMap,c.set(j,te));let ne=te.get(D);ne===void 0&&(ne=r.getUniformBlockIndex(j,D.name),r.uniformBlockBinding(j,ne,ne),te.set(D,ne))}function J(D,j,te){let ne=c.get(j).get(D);l[ne]!==te&&(r.bindBufferBase(r.UNIFORM_BUFFER,ne,te),l[ne]=te)}function Se(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,ee={},d={},l={},u=new WeakMap,g=[],y=null,f=!1,m=null,_=null,S=null,x=null,A=null,w=null,v=null,M=new je(0,0,0),C=0,E=!1,P=null,U=null,B=null,I=null,V=null,$.set(0,0,r.canvas.width,r.canvas.height),oe.set(0,0,r.canvas.width,r.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:le,disable:we,bindFramebuffer:nt,drawBuffers:Ne,useProgram:ke,setBlending:ce,setMaterial:xe,setFlipSided:Me,setCullFace:Re,setLineWidth:We,setPolygonOffset:qe,setScissorTest:Qe,activeTexture:tt,bindTexture:St,unbindTexture:O,compressedTexImage2D:yt,compressedTexImage3D:mt,texImage2D:b,texImage3D:G,pixelStorei:Z,getParameter:re,updateUBOMapping:F,uniformBlockBinding:J,texStorage2D:Ge,texStorage3D:R,texSubImage2D:ft,texSubImage3D:ue,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ue,scissor:ge,viewport:de,reset:Se}}function $x(r,e,t,i,s,n,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,p=new Set,d,u=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return f?new OffscreenCanvas(R,b):En("canvas")}function _(R,b,G){let re=1,Z=Ge(R);if((Z.width>G||Z.height>G)&&(re=G/Math.max(Z.width,Z.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(re*Z.width),de=Math.floor(re*Z.height);d===void 0&&(d=m(ge,de));let F=b?m(ge,de):d;return F.width=ge,F.height=de,F.getContext("2d").drawImage(R,0,0,ge,de),Be("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ge+"x"+de+")."),F}else return"data"in R&&Be("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function S(R){return R.generateMipmaps}function x(R){r.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(R,b,G,re,Z,ge=!1){if(R!==null){if(r[R]!==void 0)return r[R];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;re&&(de=e.get("EXT_texture_norm16"),de||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=b;if(b===r.RED&&(G===r.FLOAT&&(F=r.R32F),G===r.HALF_FLOAT&&(F=r.R16F),G===r.UNSIGNED_BYTE&&(F=r.R8),G===r.UNSIGNED_SHORT&&de&&(F=de.R16_EXT),G===r.SHORT&&de&&(F=de.R16_SNORM_EXT)),b===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.R8UI),G===r.UNSIGNED_SHORT&&(F=r.R16UI),G===r.UNSIGNED_INT&&(F=r.R32UI),G===r.BYTE&&(F=r.R8I),G===r.SHORT&&(F=r.R16I),G===r.INT&&(F=r.R32I)),b===r.RG&&(G===r.FLOAT&&(F=r.RG32F),G===r.HALF_FLOAT&&(F=r.RG16F),G===r.UNSIGNED_BYTE&&(F=r.RG8),G===r.UNSIGNED_SHORT&&de&&(F=de.RG16_EXT),G===r.SHORT&&de&&(F=de.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RG8UI),G===r.UNSIGNED_SHORT&&(F=r.RG16UI),G===r.UNSIGNED_INT&&(F=r.RG32UI),G===r.BYTE&&(F=r.RG8I),G===r.SHORT&&(F=r.RG16I),G===r.INT&&(F=r.RG32I)),b===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RGB8UI),G===r.UNSIGNED_SHORT&&(F=r.RGB16UI),G===r.UNSIGNED_INT&&(F=r.RGB32UI),G===r.BYTE&&(F=r.RGB8I),G===r.SHORT&&(F=r.RGB16I),G===r.INT&&(F=r.RGB32I)),b===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(F=r.RGBA16UI),G===r.UNSIGNED_INT&&(F=r.RGBA32UI),G===r.BYTE&&(F=r.RGBA8I),G===r.SHORT&&(F=r.RGBA16I),G===r.INT&&(F=r.RGBA32I)),b===r.RGB&&(G===r.UNSIGNED_SHORT&&de&&(F=de.RGB16_EXT),G===r.SHORT&&de&&(F=de.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(F=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(F=r.R11F_G11F_B10F)),b===r.RGBA){let J=ge?wn:Ke.getTransfer(Z);G===r.FLOAT&&(F=r.RGBA32F),G===r.HALF_FLOAT&&(F=r.RGBA16F),G===r.UNSIGNED_BYTE&&(F=J===ht?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&de&&(F=de.RGBA16_EXT),G===r.SHORT&&de&&(F=de.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(F=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(F=r.RGB5_A1)}return(F===r.R16F||F===r.R32F||F===r.RG16F||F===r.RG32F||F===r.RGBA16F||F===r.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function v(R,b){let G;return R?b===null||b===bi||b===$r?G=r.DEPTH24_STENCIL8:b===fi?G=r.DEPTH32F_STENCIL8:b===Xs&&(G=r.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bi||b===$r?G=r.DEPTH_COMPONENT24:b===fi?G=r.DEPTH_COMPONENT32F:b===Xs&&(G=r.DEPTH_COMPONENT16),G}function M(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ft&&R.minFilter!==$t?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=new WeakRef(R);i.get(R).__ref=b,g.add(b),y.register(R,b,b)}function E(R){let b=i.get(R).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function P(R){B(R.target)}function U(R){I(R.target)}function B(R){R.removeEventListener("dispose",P),E(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function I(R){R.removeEventListener("dispose",U),E(R),K(R)}function V(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):B(b))}g.clear(),p.clear()}function X(R){let b=i.get(R);if(b.__webglInit===void 0)return;let G=R.source,re=u.get(G);if(re){let Z=re[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(R),Object.keys(re).length===0&&u.delete(G)}i.remove(R)}function H(R){let b=i.get(R);r.deleteTexture(b.__webglTexture);let G=R.source,re=u.get(G);delete re[b.__cacheKey],a.memory.textures--}function K(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&B(G),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let ge=0;ge<b.__webglFramebuffer[Z].length;ge++)r.deleteFramebuffer(b.__webglFramebuffer[Z][ge]);else r.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)r.deleteFramebuffer(b.__webglFramebuffer[Z]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let re=R.textures;for(let Z=0,ge=re.length;Z<ge;Z++){let de=i.get(re[Z]);de.__webglTexture&&(r.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(re[Z])}i.remove(R)}let q=0;function Y(){q=0}function ee(){return q}function Ae(R){q=R}function Fe(){let R=q;return R>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function $(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function oe(R,b){let G=i.get(R);if(R.isVideoTexture&&Rt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let re=R.image;if(re===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+b)}function ye(R,b){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){xe(G,R,b);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+b)}function Le(R,b){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){xe(G,R,b);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+b)}function le(R,b){let G=i.get(R);if(R.version>0&&G.__version!==R.version){Me(G,R,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+b)}let we={[bo]:r.REPEAT,[Ii]:r.CLAMP_TO_EDGE,[To]:r.MIRRORED_REPEAT},nt={[Ft]:r.NEAREST,[Gp]:r.NEAREST_MIPMAP_NEAREST,[ta]:r.NEAREST_MIPMAP_LINEAR,[$t]:r.LINEAR,[fl]:r.LINEAR_MIPMAP_NEAREST,[hr]:r.LINEAR_MIPMAP_LINEAR},Ne={[Xp]:r.NEVER,[$h]:r.ALWAYS,[jp]:r.LESS,[qh]:r.LEQUAL,[qp]:r.EQUAL,[Yh]:r.GEQUAL,[Yp]:r.GREATER,[$p]:r.NOTEQUAL};function ke(R,b){if(b.type===fi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===$t||b.magFilter===fl||b.magFilter===ta||b.magFilter===hr||b.minFilter===$t||b.minFilter===fl||b.minFilter===ta||b.minFilter===hr)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,we[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,we[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,we[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,nt[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,nt[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ne[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ft||b.minFilter!==ta&&b.minFilter!==hr||b.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ie(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",P),C(b));let re=b.source,Z=u.get(re);Z===void 0&&(Z={},u.set(re,Z));let ge=$(b);if(ge!==R.__cacheKey){Z[ge]===void 0&&(Z[ge]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Z[ge].usedTimes++;let de=Z[R.__cacheKey];de!==void 0&&(Z[R.__cacheKey].usedTimes--,de.usedTimes===0&&H(b)),R.__cacheKey=ge,R.__webglTexture=Z[ge].texture}return G}function ae(R,b,G){return Math.floor(Math.floor(R/G)/b)}function ce(R,b,G,re){let Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,G,re,b.data);else{Z.sort((Se,D)=>Se.start-D.start);let ge=0;for(let Se=1;Se<Z.length;Se++){let D=Z[ge],j=Z[Se],te=D.start+D.count,ne=ae(j.start,b.width,4),pe=ae(D.start,b.width,4);j.start<=te+1&&ne===pe&&ae(j.start+j.count-1,b.width,4)===ne?D.count=Math.max(D.count,j.start+j.count-D.start):(++ge,Z[ge]=j)}Z.length=ge+1;let de=t.getParameter(r.UNPACK_ROW_LENGTH),F=t.getParameter(r.UNPACK_SKIP_PIXELS),J=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let Se=0,D=Z.length;Se<D;Se++){let j=Z[Se],te=Math.floor(j.start/4),ne=Math.ceil(j.count/4),pe=te%b.width,he=Math.floor(te/b.width),Ie=ne;t.pixelStorei(r.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(r.UNPACK_SKIP_ROWS,he),t.texSubImage2D(r.TEXTURE_2D,0,pe,he,Ie,1,G,re,b.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,de),t.pixelStorei(r.UNPACK_SKIP_PIXELS,F),t.pixelStorei(r.UNPACK_SKIP_ROWS,J)}}function xe(R,b,G){let re=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=r.TEXTURE_3D);let Z=ie(R,b),ge=b.source;t.bindTexture(re,R.__webglTexture,r.TEXTURE0+G);let de=i.get(ge);if(ge.version!==de.__version||Z===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let me=Ke.getPrimaries(Ke.workingColorSpace),Ce=b.colorSpace===dr?null:Ke.getPrimaries(b.colorSpace),ze=b.colorSpace===dr||me===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let F=_(b.image,!1,s.maxTextureSize);F=Ue(b,F);let J=n.convert(b.format,b.colorSpace),Se=n.convert(b.type),D=w(b.internalFormat,J,Se,b.normalized,b.colorSpace,b.isVideoTexture);ke(re,b);let j,te=b.mipmaps,ne=b.isVideoTexture!==!0,pe=de.__version===void 0||Z===!0,he=ge.dataReady,Ie=M(b,F);if(b.isDepthTexture)D=v(b.format===ur,b.type),pe&&(ne?t.texStorage2D(r.TEXTURE_2D,1,D,F.width,F.height):t.texImage2D(r.TEXTURE_2D,0,D,F.width,F.height,0,J,Se,null));else if(b.isDataTexture)if(te.length>0){ne&&pe&&t.texStorage2D(r.TEXTURE_2D,Ie,D,te[0].width,te[0].height);for(let me=0,Ce=te.length;me<Ce;me++)j=te[me],ne?he&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,j.width,j.height,J,Se,j.data):t.texImage2D(r.TEXTURE_2D,me,D,j.width,j.height,0,J,Se,j.data);b.generateMipmaps=!1}else ne?(pe&&t.texStorage2D(r.TEXTURE_2D,Ie,D,F.width,F.height),he&&ce(b,F,J,Se)):t.texImage2D(r.TEXTURE_2D,0,D,F.width,F.height,0,J,Se,F.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ne&&pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,D,te[0].width,te[0].height,F.depth);for(let me=0,Ce=te.length;me<Ce;me++)if(j=te[me],b.format!==wi)if(J!==null)if(ne){if(he)if(b.layerUpdates.size>0){let ze=ru(j.width,j.height,b.format,b.type);for(let et of b.layerUpdates){let be=j.data.subarray(et*ze/j.data.BYTES_PER_ELEMENT,(et+1)*ze/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,et,j.width,j.height,1,J,be)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,j.width,j.height,F.depth,J,j.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,me,D,j.width,j.height,F.depth,0,j.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,j.width,j.height,F.depth,J,Se,j.data):t.texImage3D(r.TEXTURE_2D_ARRAY,me,D,j.width,j.height,F.depth,0,J,Se,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ne&&pe&&t.texStorage2D(r.TEXTURE_2D,Ie,D,te[0].width,te[0].height);for(let me=0,Ce=te.length;me<Ce;me++)j=te[me],b.format!==wi?J!==null?ne?he&&t.compressedTexSubImage2D(r.TEXTURE_2D,me,0,0,j.width,j.height,J,j.data):t.compressedTexImage2D(r.TEXTURE_2D,me,D,j.width,j.height,0,j.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,j.width,j.height,J,Se,j.data):t.texImage2D(r.TEXTURE_2D,me,D,j.width,j.height,0,J,Se,j.data)}else if(b.isDataArrayTexture)if(ne){if(pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,D,F.width,F.height,F.depth),he)if(b.layerUpdates.size>0){let me=ru(F.width,F.height,b.format,b.type);for(let Ce of b.layerUpdates){let ze=F.data.subarray(Ce*me/F.data.BYTES_PER_ELEMENT,(Ce+1)*me/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ce,F.width,F.height,1,J,Se,ze)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,J,Se,F.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,D,F.width,F.height,F.depth,0,J,Se,F.data);else if(b.isData3DTexture)ne?(pe&&t.texStorage3D(r.TEXTURE_3D,Ie,D,F.width,F.height,F.depth),he&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,J,Se,F.data)):t.texImage3D(r.TEXTURE_3D,0,D,F.width,F.height,F.depth,0,J,Se,F.data);else if(b.isFramebufferTexture){if(pe)if(ne)t.texStorage2D(r.TEXTURE_2D,Ie,D,F.width,F.height);else{let me=F.width,Ce=F.height;for(let ze=0;ze<Ie;ze++)t.texImage2D(r.TEXTURE_2D,ze,D,me,Ce,0,J,Se,null),me>>=1,Ce>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){let me=r.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),F.parentNode!==me){me.appendChild(F),p.add(b),me.onpaint=Ce=>{let ze=Ce.changedElements;for(let et of p)ze.includes(et.image)&&(et.needsUpdate=!0)},me.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,F);else{let Ce=r.RGBA,ze=r.RGBA,et=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ce,ze,et,F)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(te.length>0){if(ne&&pe){let me=Ge(te[0]);t.texStorage2D(r.TEXTURE_2D,Ie,D,me.width,me.height)}for(let me=0,Ce=te.length;me<Ce;me++)j=te[me],ne?he&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,J,Se,j):t.texImage2D(r.TEXTURE_2D,me,D,J,Se,j);b.generateMipmaps=!1}else if(ne){if(pe){let me=Ge(F);t.texStorage2D(r.TEXTURE_2D,Ie,D,me.width,me.height)}he&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,J,Se,F)}else t.texImage2D(r.TEXTURE_2D,0,D,J,Se,F);S(b)&&b.mipmapsAutoUpdate===!0&&x(re),de.__version=ge.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Me(R,b,G){if(b.image.length!==6)return;let re=ie(R,b),Z=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+G);let ge=i.get(Z);if(Z.version!==ge.__version||re===!0){t.activeTexture(r.TEXTURE0+G);let de=Ke.getPrimaries(Ke.workingColorSpace),F=b.colorSpace===dr?null:Ke.getPrimaries(b.colorSpace),J=b.colorSpace===dr||de===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Se=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,j=[];for(let be=0;be<6;be++)!Se&&!D?j[be]=_(b.image[be],!0,s.maxCubemapSize):j[be]=D?b.image[be].image:b.image[be],j[be]=Ue(b,j[be]);let te=j[0],ne=n.convert(b.format,b.colorSpace),pe=n.convert(b.type),he=w(b.internalFormat,ne,pe,b.normalized,b.colorSpace),Ie=b.isVideoTexture!==!0,me=ge.__version===void 0||re===!0,Ce=Z.dataReady,ze=M(b,te);ke(r.TEXTURE_CUBE_MAP,b);let et;if(b.isDepthTexture){if(he=v(b.format===ur,b.type),me)if(Ie)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,he,te.width,te.height);else for(let be=0;be<6;be++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,te.width,te.height,0,ne,pe,null)}else if(Se){Ie&&me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,he,te.width,te.height);for(let be=0;be<6;be++){et=j[be].mipmaps;for(let Mt=0;Mt<et.length;Mt++){let wt=et[Mt];b.format!==wi?ne!==null?Ie?Ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,wt.width,wt.height,ne,wt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,he,wt.width,wt.height,0,wt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,wt.width,wt.height,ne,pe,wt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,he,wt.width,wt.height,0,ne,pe,wt.data)}}}else{if(et=b.mipmaps,Ie&&me){et.length>0&&ze++;let be=Ge(j[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ze,he,be.width,be.height)}for(let be=0;be<6;be++)if(D){Ie?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,j[be].width,j[be].height,ne,pe,j[be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,j[be].width,j[be].height,0,ne,pe,j[be].data);for(let Mt=0;Mt<et.length;Mt++){let wt=et[Mt].image[be].image;Ie?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,wt.width,wt.height,ne,pe,wt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,he,wt.width,wt.height,0,ne,pe,wt.data)}}else{Ie?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ne,pe,j[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,he,ne,pe,j[be]);for(let Mt=0;Mt<et.length;Mt++){let wt=et[Mt];Ie?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,ne,pe,wt.image[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,he,ne,pe,wt.image[be])}}}S(b)&&b.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),ge.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Re(R,b,G,re,Z,ge){let de=n.convert(G.format,G.colorSpace),F=n.convert(G.type),J=w(G.internalFormat,de,F,G.normalized,G.colorSpace),Se=i.get(b),D=i.get(G);if(D.__renderTarget=b,!Se.__hasExternalTextures){let j=Math.max(1,b.width>>ge),te=Math.max(1,b.height>>ge);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?t.texImage3D(Z,ge,J,j,te,b.depth,0,de,F,null):t.texImage2D(Z,ge,J,j,te,0,de,F,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),ue(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,Z,D.__webglTexture,0,ft(b)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,Z,D.__webglTexture,ge),t.bindFramebuffer(r.FRAMEBUFFER,null)}function We(R,b,G){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){let re=b.depthTexture,Z=re&&re.isDepthTexture?re.type:null,ge=v(b.stencilBuffer,Z),de=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ue(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft(b),ge,b.width,b.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft(b),ge,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ge,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,R)}else{let re=b.textures;for(let Z=0;Z<re.length;Z++){let ge=re[Z],de=n.convert(ge.format,ge.colorSpace),F=n.convert(ge.type),J=w(ge.internalFormat,de,F,ge.normalized,ge.colorSpace);ue(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft(b),J,b.width,b.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft(b),J,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,J,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function qe(R,b,G){let re=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(b.depthTexture);Z.__renderTarget=b;let ge=re?b.depthTexture.image[0]:b.depthTexture.image;(!Z.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),re?le(b.depthTexture,0):oe(b.depthTexture,0);let de=Z.__webglTexture,F=ft(b),J=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,Se=b.depthTexture.format===ur?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===ir)ue(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Se,J,de,0,F):r.framebufferTexture2D(r.FRAMEBUFFER,Se,J,de,0);else if(b.depthTexture.format===ur)ue(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Se,J,de,0,F):r.framebufferTexture2D(r.FRAMEBUFFER,Se,J,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(R){let b=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",Z)};re.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=re}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)qe(b.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?qe(b.__webglFramebuffer[0],R,0):qe(b.__webglFramebuffer,R,0);else if(G){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=r.createRenderbuffer(),We(b.__webglDepthbuffer[re],R,!1);else{let Z=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,ge),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),We(b.__webglDepthbuffer,R,!1);else{let re=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,Z)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function tt(R,b,G){let re=i.get(R);b!==void 0&&Re(re.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Qe(R)}function St(R){let b=R.texture,G=i.get(R),re=i.get(b);R.addEventListener("dispose",U),C(R);let Z=R.textures,ge=R.isWebGLCubeRenderTarget===!0,de=Z.length>1;if(de||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=b.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let F=0;F<6;F++)if(b.mipmaps.length>0){G.__webglFramebuffer[F]=[];for(let J=0;J<b.mipmaps.length;J++)G.__webglFramebuffer[F][J]=r.createFramebuffer()}else G.__webglFramebuffer[F]=r.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let F=0;F<b.mipmaps.length;F++)G.__webglFramebuffer[F]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(de)for(let F=0,J=Z.length;F<J;F++){let Se=i.get(Z[F]);Se.__webglTexture===void 0&&(Se.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&ue(R)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let F=0;F<Z.length;F++){let J=Z[F];G.__webglColorRenderbuffer[F]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[F]);let Se=n.convert(J.format,J.colorSpace),D=n.convert(J.type),j=w(J.internalFormat,Se,D,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),te=ft(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,te,j,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,G.__webglColorRenderbuffer[F])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),We(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ge){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),ke(r.TEXTURE_CUBE_MAP,b);for(let F=0;F<6;F++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Re(G.__webglFramebuffer[F][J],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,J);else Re(G.__webglFramebuffer[F],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);S(b)?x(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(de){for(let F=0,J=Z.length;F<J;F++){let Se=Z[F],D=i.get(Se),j=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(j,D.__webglTexture),ke(j,Se),Re(G.__webglFramebuffer,R,Se,r.COLOR_ATTACHMENT0+F,j,0),S(Se)&&x(j)}t.unbindTexture()}else{let F=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(F,re.__webglTexture),ke(F,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Re(G.__webglFramebuffer[J],R,b,r.COLOR_ATTACHMENT0,F,J);else Re(G.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,F,0);S(b)?x(F):b.mipmaps.length>0&&r.texParameteri(F,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Qe(R)}function O(R){let b=R.textures;for(let G=0,re=b.length;G<re;G++){let Z=b[G];if(S(Z)&&Z.mipmapsAutoUpdate===!0){let ge=A(R),de=i.get(Z).__webglTexture;t.bindTexture(ge,de),x(ge),t.unbindTexture()}}}let yt=[];function mt(R){if(R.samples>0){if(ue(R)===!1){let b=R.textures,G=R.width,re=R.height,Z=r.COLOR_BUFFER_BIT,ge=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=i.get(R),F=b.length>1;if(F)for(let J=0;J<b.length;J++)t.bindFramebuffer(r.FRAMEBUFFER,de.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,de.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let J=0;J<b.length;J++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),F){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,de.__webglColorRenderbuffer[J]);let Se=i.get(b[J]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,G,re,0,0,G,re,Z,r.NEAREST),l===!0&&(yt.length=0,yt.push(r.COLOR_ATTACHMENT0+J),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&yt.push(ge),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),F)for(let J=0;J<b.length;J++){t.bindFramebuffer(r.FRAMEBUFFER,de.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,de.__webglColorRenderbuffer[J]);let Se=i.get(b[J]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,de.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function ue(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ue(R,b){let G=R.colorSpace,re=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Tn&&G!==dr&&(Ke.getTransfer(G)===ht?(re!==wi||Z!==ei)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",G)),b}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=Y,this.getTextureUnits=ee,this.setTextureUnits=Ae,this.setTexture2D=oe,this.setTexture2DArray=ye,this.setTexture3D=Le,this.setTextureCube=le,this.rebindTextures=tt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ue,this.dispose=V}function Zx(r,e){function t(i,s=dr){let n,a=Ke.getTransfer(s);if(i===ei)return r.UNSIGNED_BYTE;if(i===vl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Vh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Wh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gh)return r.BYTE;if(i===Hh)return r.SHORT;if(i===Xs)return r.UNSIGNED_SHORT;if(i===gl)return r.INT;if(i===bi)return r.UNSIGNED_INT;if(i===fi)return r.FLOAT;if(i===Ti)return r.HALF_FLOAT;if(i===Xh)return r.ALPHA;if(i===jh)return r.RGB;if(i===wi)return r.RGBA;if(i===ir)return r.DEPTH_COMPONENT;if(i===ur)return r.DEPTH_STENCIL;if(i===yl)return r.RED;if(i===xl)return r.RED_INTEGER;if(i===Ar)return r.RG;if(i===Sl)return r.RG_INTEGER;if(i===Ml)return r.RGBA_INTEGER;if(i===ia||i===ra||i===sa||i===na)if(a===ht)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===ia)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===ia)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===Tl||i===wl||i===El)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===bl)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===El)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Al||i===Cl||i===Rl||i===Ll||i===Pl||i===aa||i===Il)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Al||i===Cl)return a===ht?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Rl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ll)return n.COMPRESSED_R11_EAC;if(i===Pl)return n.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return n.COMPRESSED_RG11_EAC;if(i===Il)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dl||i===Nl||i===Ul||i===Ol||i===Fl||i===Bl||i===zl||i===kl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl||i===jl)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Dl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ul)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return a===ht?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===Yl||i===$l)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===ql)return a===ht?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===Jl||i===oa||i===Kl)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===Zl)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oa)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new zn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oi({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends Ui{constructor(e,t){super();let i=this,s=null,n=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,u=null,g=null,y=typeof XRWebGLBinding<"u",f=new du,m={},_=t.getContextAttributes(),S=null,x=null,A=[],w=[],v=new Q,M=null,C=null,E=new qt;E.viewport=new dt;let P=new qt;P.viewport=new dt;let U=[E,P],B=new dl,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=A[$];return oe===void 0&&(oe=new Ls,A[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=A[$];return oe===void 0&&(oe=new Ls,A[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=A[$];return oe===void 0&&(oe=new Ls,A[$]=oe),oe.getHandSpace()};function X($){let oe=w.indexOf($.inputSource);if(oe===-1)return;let ye=A[oe];ye!==void 0&&(ye.update($.inputSource,$.frame,c||a),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let $=0;$<A.length;$++){let oe=w[$];oe!==null&&(w[$]=null,A[$].disconnect(oe))}I=null,V=null,f.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(S),u=null,d=null,p=null,s=null,x=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){n=$,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ye=null,Le=null;_.depth&&(Le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?ur:ir,ye=_.stencil?$r:bi);let le={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:n};p=this.getBinding(),d=p.createProjectionLayer(le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ai(d.textureWidth,d.textureHeight,{format:wi,type:ei,depthTexture:new ar(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:n};u=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new ai(u.framebufferWidth,u.framebufferHeight,{format:wi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K($){for(let oe=0;oe<$.removed.length;oe++){let ye=$.removed[oe],Le=w.indexOf(ye);Le>=0&&(w[Le]=null,A[Le].disconnect(ye))}for(let oe=0;oe<$.added.length;oe++){let ye=$.added[oe],Le=w.indexOf(ye);if(Le===-1){for(let we=0;we<A.length;we++)if(we>=w.length){w.push(ye),Le=we;break}else if(w[we]===null){w[we]=ye,Le=we;break}if(Le===-1)break}let le=A[Le];le&&le.connect(ye)}}function q($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let oe=$.near,ye=$.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(ye=f.depthFar)),B.near=P.near=E.near=oe,B.far=P.far=E.far=ye,(I!==B.near||V!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,V=B.far),B.layers.mask=$.layers.mask|6,E.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let Le=$.parent,le=B.cameras;q(B,Le);for(let we=0;we<le.length;we++)q(le[we],Le);B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),Y($,B,Le)};function Y($,oe,ye){ye===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Eo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function($){return m[$]};let ee=null;function Ae($,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let ye=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Le=!1;ye.length!==B.cameras.length&&(B.cameras.length=0,Le=!0);for(let we=0;we<ye.length;we++){let nt=ye[we],Ne=null;if(u!==null)Ne=u.getViewport(nt);else{let ie=p.getViewSubImage(d,nt);Ne=ie.viewport,we===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let ke=U[we];ke===void 0&&(ke=new qt,ke.layers.enable(we),ke.viewport=new dt,U[we]=ke),ke.matrix.fromArray(nt.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(nt.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),we===0&&(B.matrix.copy(ke.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Le===!0&&B.cameras.push(ke)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let we=p.getDepthInformation(ye[0]);we&&we.isValid&&we.texture&&f.init(we,s.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let we=0;we<ye.length;we++){let nt=ye[we].camera;if(nt){let Ne=m[nt];Ne||(Ne=new zn,m[nt]=Ne);let ke=p.getCameraImage(nt);Ne.sourceTexture=ke}}}}for(let ye=0;ye<A.length;ye++){let Le=w[ye],le=A[ye];Le!==null&&le!==void 0&&le.update(Le,oe,c||a)}ee&&ee($,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Fe=new Pm;Fe.setAnimationLoop(Ae),this.setAnimationLoop=function($){ee=$},this.dispose=function(){}}},Qx=new Ye,Gm=new Xe;Gm.set(-1,0,0,0,1,0,0,0,1);function e1(r,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,eu(r)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,_,S,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(f,m):m.isMeshLambertMaterial?(n(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(f,m),p(f,m)):m.isMeshPhongMaterial?(n(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(f,m),d(f,m),m.isMeshPhysicalMaterial&&u(f,m,x)):m.isMeshMatcapMaterial?(n(f,m),g(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),y(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,S):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Zt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Zt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=e.get(m),S=_.envMap,x=_.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Gm),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=S*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function u(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let _=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function t1(r,e,t,i){let s={},n={};function a(_,S){let x=S.program;i.uniformBlockBinding(_,x,s[_.id])}function o(_,S){let x=s[_.id];x===void 0&&(g(_),x=l(_),s[_.id]=x,_.addEventListener("dispose",f));let A=S.program;i.updateUBOMapping(_,A);let w=e.render.frame;n[_.id]!==w&&(c(_),n[_.id]=w)}function l(_){let S=r.createBuffer(),x=_.__size,A=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,x,A),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],x=_.uniforms,A=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let w=0,v=x.length;w<v;w++){let M=x[w];if(Array.isArray(M))for(let C=0,E=M.length;C<E;C++)h(M[C],w,C,A);else h(M,w,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,S,x,A){if(d(_,S,x,A)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let C=0;C<v.length;C++){let E=v[C],P=y(E,!0);p(E,_.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,_.__data)}}function p(_,S,x){typeof _=="number"||typeof _=="boolean"?S[x]=_:_.isMatrix3?(S[x]=_.elements[0],S[x+1]=_.elements[1],S[x+2]=_.elements[2],S[x+3]=0,S[x+4]=_.elements[3],S[x+5]=_.elements[4],S[x+6]=_.elements[5],S[x+7]=0,S[x+8]=_.elements[6],S[x+9]=_.elements[7],S[x+10]=_.elements[8],S[x+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-x),x):_.toArray(S,x)}function d(_,S,x,A){let w=_.value,v=S+"_"+x;if(Array.isArray(w)){A[v]===void 0&&(A[v]=[]);let M=A[v],C=!1;for(let E=0;E<w.length;E++)u(w[E],M,E)===!0&&(C=!0);return C}return u(w,A,v)}function u(_,S,x){if(S[x]===void 0)return typeof _=="number"||typeof _=="boolean"?S[x]=_:ArrayBuffer.isView(_)?S[x]=_.slice():S[x]=_.clone(),!0;{let A=S[x];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return S[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let S=_.uniforms,x=0,A=16;for(let v=0,M=S.length;v<M;v++){let C=Array.isArray(S[v])?S[v]:[S[v]];for(let E=0,P=C.length;E<P;E++){let U=C[E],B=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(S[v])||Array.isArray(U.value),V=x;for(let H=0,K=B.length;H<K;H++){let q=B[H],Y=y(q,I),ee=x%A,Ae=ee%Y.boundary,Fe=ee+Ae;x+=Ae,Fe!==0&&A-Fe<Y.storage&&(x+=A-Fe),H===0&&(V=x),x+=Y.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((x-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let w=x%A;return w>0&&(x+=A-w),_.__size=x,_.__cache={},this}function y(_,S){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(_){let S=_.target;S.removeEventListener("dispose",f),r.deleteBuffer(s[S.id]),delete s[S.id],delete n[S.id]}function m(){for(let _ in s)r.deleteBuffer(s[_]);s={},n={}}return{bind:a,update:o,dispose:m}}var i1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function r1(){return zi===null&&(zi=new Dn(i1,16,16,Ar,Ti),zi.name="DFG_LUT",zi.minFilter=$t,zi.magFilter=$t,zi.wrapS=Ii,zi.wrapT=Ii,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var rc=class{constructor(e={}){let{canvas:t=Jp(),context:i=null,depth:s=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ei}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=u,f=new Set([Ml,Sl,xl]),m=new Set([ei,bi,Xs,$r,vl,_l]),_=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},A=null,w=null,v=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,U=null,B=null,I=null,V=null;this._outputColorSpace=jt;let X=0,H=0,K=null,q=-1,Y=null,ee=new dt,Ae=new dt,Fe=null,$=new je(0),oe=0,ye=t.width,Le=t.height,le=1,we=null,nt=null,Ne=new dt(0,0,ye,Le),ke=new dt(0,0,ye,Le),ie=!1,ae=new nr,ce=new Un,xe=!1,Me=!1,Re=new Ye,We=new L,qe=new dt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function St(){return K===null?le:1}let O=i;function yt(T,N){return t.getContext(T,N)}let mt,ft,ue,Rt,Ue,Ge,R,b,G,re,Z,ge,de,F,J,Se,D,j,te,ne,pe,he,Ie;try{let T={alpha:!0,depth:s,stencil:n,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let N="webgl2";if(O=yt(N,T),O===null)throw yt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(T){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",be,!1),He("WebGLRenderer: "+T.message),T}function me(){mt=new my(O),mt.init(),pe=new Zx(O,mt),ft=new ry(O,mt,e,pe),ue=new Yx(O,mt),ft.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),B=O.createFramebuffer(),I=O.createFramebuffer(),V=O.createFramebuffer(),Rt=new vy(O),Ue=new Nx,Ge=new $x(O,mt,ue,Ue,ft,pe,Rt),R=new py(E),b=new y0(O),he=new ty(O,b),G=new fy(O,b,Rt,he),re=new yy(O,G,b,he,Rt),j=new _y(O,ft,Ge),J=new sy(Ue),Z=new Dx(E,R,mt,ft,he,J),ge=new e1(E,Ue),de=new Ox,F=new Hx(mt),D=new ey(E,R,ue,re,g,l),Se=new qx(E,re,ft),Ie=new t1(O,Rt,ft,ue),te=new iy(O,mt,Rt),ne=new gy(O,mt,Rt),Rt.programs=Z.programs,E.capabilities=ft,E.extensions=mt,E.properties=Ue,E.renderLists=de,E.shadowMap=Se,E.state=ue,E.info=Rt}y!==ei&&(C=new Sy(y,t.width,t.height,o,s,n));let Ce=new pu(E,O);this.xr=Ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(ye,Le,!1))},this.getSize=function(T){return T.set(ye,Le)},this.setSize=function(T,N,W=!0){if(Ce.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Le=N,t.width=Math.floor(T*le),t.height=Math.floor(N*le),W===!0&&(t.style.width=T+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(ye*le,Le*le).floor()},this.setDrawingBufferSize=function(T,N,W){ye=T,Le=N,le=W,t.width=Math.floor(T*W),t.height=Math.floor(N*W),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(y===ei){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(Ne)},this.setViewport=function(T,N,W,k){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,N,W,k),ue.viewport(ee.copy(Ne).multiplyScalar(St()).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,N,W,k){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,N,W,k),ue.scissor(Ae.copy(ke).multiplyScalar(St()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(T){ue.setScissorTest(ie=T)},this.setOpaqueSort=function(T){we=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let k=0;if(T){let z=!1;if(K!==null){let se=K.texture.format;z=f.has(se)}if(z){let se=K.texture.type,ve=m.has(se),fe=D.getClearColor(),Te=D.getClearAlpha(),De=fe.r,Ze=fe.g,it=fe.b;ve?(_[0]=De,_[1]=Ze,_[2]=it,_[3]=Te,O.clearBufferuiv(O.COLOR,0,_)):(S[0]=De,S[1]=Ze,S[2]=it,S[3]=Te,O.clearBufferiv(O.COLOR,0,S))}else k|=O.COLOR_BUFFER_BIT}N&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",be,!1),D.dispose(),de.dispose(),F.dispose(),Ge.dispose(),Ue.dispose(),R.dispose(),re.dispose(),G.dispose(),he.dispose(),Ie.dispose(),Z.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",id),Ce.removeEventListener("sessionend",rd),Ir.stop()};function ze(T){T.preventDefault(),Jh("WebGLRenderer: Context Lost."),P=!0}function et(){Jh("WebGLRenderer: Context Restored."),P=!1;let T=Rt.autoReset,N=Se.enabled,W=Se.autoUpdate,k=Se.needsUpdate,z=Se.type;me(),Rt.autoReset=T,Se.enabled=N,Se.autoUpdate=W,Se.needsUpdate=k,Se.type=z}function be(T){He("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Mt(T){let N=T.target;N.removeEventListener("dispose",Mt),wt(N)}function wt(T){Hf(T),Ue.remove(T)}function Hf(T){let N=Ue.get(T).programs;N!==void 0&&(N.forEach(function(W){Z.releaseProgram(W)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,k,z,se){N===null&&(N=Qe);let ve=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=Xf(T,N,W,k,z);ue.setMaterial(k,ve);let Te=W.index,De=1;if(k.wireframe===!0){if(Te=G.getWireframeAttribute(W),Te===void 0)return;De=2}let Ze=W.drawRange,it=W.attributes.position,Ee=Ze.start*De,lt=(Ze.start+Ze.count)*De;se!==null&&(Ee=Math.max(Ee,se.start*De),lt=Math.min(lt,(se.start+se.count)*De)),Te!==null?(Ee=Math.max(Ee,0),lt=Math.min(lt,Te.count)):it!=null&&(Ee=Math.max(Ee,0),lt=Math.min(lt,it.count));let Lt=lt-Ee;if(Lt<0||Lt===1/0)return;he.setup(z,k,fe,W,Te);let gt,xt=te;if(Te!==null&&(gt=b.get(Te),xt=ne,xt.setIndex(gt)),z.isMesh)k.wireframe===!0?(ue.setLineWidth(k.wireframeLinewidth*St()),xt.setMode(O.LINES)):xt.setMode(O.TRIANGLES);else if(z.isLine){let Ct=k.linewidth;Ct===void 0&&(Ct=1),ue.setLineWidth(Ct*St()),z.isLineSegments?xt.setMode(O.LINES):z.isLineLoop?xt.setMode(O.LINE_LOOP):xt.setMode(O.LINE_STRIP)}else z.isPoints?xt.setMode(O.POINTS):z.isSprite&&xt.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))xt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ct=z._multiDrawStarts,Pe=z._multiDrawCounts,Wt=z._multiDrawCount,Dr=Te?b.get(Te).bytesPerElement:1,Nr=Ue.get(k).currentProgram.getUniforms();for(let zt=0;zt<Wt;zt++)Nr.setValue(O,"_gl_DrawID",zt),xt.render(Ct[zt]/Dr,Pe[zt])}else if(z.isInstancedMesh)xt.renderInstances(Ee,Lt,z.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pe=Math.min(W.instanceCount,Ct);xt.renderInstances(Ee,Lt,Pe)}else xt.render(Ee,Lt)};function td(T,N,W,k){U!==null&&T.isNodeMaterial&&U.setObject(k,T),xe===!0&&J.setState(T,W,!1),T.transparent===!0&&T.side===Fi&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,on(T,N,k),T.side=Er,T.needsUpdate=!0,on(T,N,k),T.side=Fi):on(T,N,k)}this.compile=function(T,N,W=null){W===null&&(W=T),U!==null&&U.renderStart(T,N,W),w=F.get(W),w.init(N),M.push(w),W.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),T!==W&&T.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Me=this.localClippingEnabled,xe=J.init(this.clippingPlanes,Me),xe===!0&&J.setGlobalState(this.clippingPlanes,N),U!==null&&Se.render(w.state.shadowsArray,W,N);let k=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let se=z.material;if(se)if(Array.isArray(se))for(let ve=0;ve<se.length;ve++){let fe=se[ve];td(fe,W,N,z),k.add(fe)}else td(se,W,N,z),k.add(se)}),w=M.pop(),U!==null&&U.renderEnd(),k},this.compileAsync=function(T,N,W=null){let k=this.compile(T,N,W);return new Promise(z=>{function se(){if(k.forEach(function(ve){let fe=Ue.get(ve).currentProgram;(fe===void 0||fe.isReady())&&k.delete(ve)}),k.size===0){z(T);return}setTimeout(se,10)}mt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Tc=null;function Vf(T){Tc&&Tc(T)}function id(){Ir.stop()}function rd(){Ir.start()}let Ir=new Pm;Ir.setAnimationLoop(Vf),typeof self<"u"&&Ir.setContext(self),this.setAnimationLoop=function(T){Tc=T,Ce.setAnimationLoop(T),T===null?Ir.stop():Ir.start()},Ce.addEventListener("sessionstart",id),Ce.addEventListener("sessionend",rd),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(T,N);let W=Ce.enabled===!0&&Ce.isPresenting===!0,k=C!==null&&(K===null||W)&&C.begin(E,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(N),N=Ce.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,N,K),w=F.get(T,M.length),w.init(N),w.state.textureUnits=Ge.getTextureUnits(),M.push(w),Re.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ce.setFromArrayCamera(N):ae.setFromProjectionMatrix(Re,ui,N.reversedDepth),Me=this.localClippingEnabled,xe=J.init(this.clippingPlanes,Me),A=de.get(T,v.length),A.init(),v.push(A),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let se=E.xr.getDepthSensingMesh();se!==null&&wc(se,N,-1/0,E.sortObjects)}wc(T,N,0,E.sortObjects),A.finish(),U!==null&&U.updateLights(w.state.lightsArray),E.sortObjects===!0&&A.sort(we,nt),tt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,tt&&D.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),xe===!0&&J.beginShadows();let z=w.state.shadowsArray;if(Se.render(z,T,N),xe===!0&&J.endShadows(),(k&&C.hasRenderPass())===!1){let se=A.opaque,ve=A.transmissive;if(w.setupLights(),N.isArrayCamera){let fe=N.cameras;if(ve.length>0)for(let Te=0,De=fe.length;Te<De;Te++){let Ze=fe[Te];nd(se,ve,T,Ze)}tt&&D.render(T);for(let Te=0,De=fe.length;Te<De;Te++){let Ze=fe[Te];sd(A,T,Ze,Ze.viewport)}}else ve.length>0&&nd(se,ve,T,N),tt&&D.render(T),sd(A,T,N)}K!==null&&H===0&&(Ge.updateMultisampleRenderTarget(K),Ge.updateRenderTargetMipmap(K)),k&&C.end(E),T.isScene===!0&&T.onAfterRender(E,T,N),he.resetDefaultState(),q=-1,Y=null,M.pop(),M.length>0?(w=M[M.length-1],Ge.setTextureUnits(w.state.textureUnits),xe===!0&&J.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,U!==null&&U.renderEnd()};function wc(T,N,W,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let se=N.isArrayCamera?ce:ae;if(!T.frustumCulled||T.intersectsFrustum(se)){k&&qe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);let ve=re.update(T),fe=T.material;fe.visible&&A.push(T,ve,fe,W,qe.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let se=N.isArrayCamera?ce:ae;if(!T.frustumCulled||T.intersectsFrustum(se)){let ve=re.update(T),fe=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qe.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),qe.copy(ve.boundingSphere.center)),qe.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(fe)){let Te=ve.groups;for(let De=0,Ze=Te.length;De<Ze;De++){let it=Te[De],Ee=fe[it.materialIndex];Ee&&Ee.visible&&A.push(T,ve,Ee,W,qe.z,it,N)}}else fe.visible&&A.push(T,ve,fe,W,qe.z,null,N)}}}let z=T.children;for(let se=0,ve=z.length;se<ve;se++)wc(z[se],N,W,k)}function sd(T,N,W,k){let{opaque:z,transmissive:se,transparent:ve}=T;w.setupLightsView(W),xe===!0&&J.setGlobalState(E.clippingPlanes,W),k&&ue.viewport(ee.copy(k)),z.length>0&&Aa(z,N,W),se.length>0&&Aa(se,N,W),ve.length>0&&Aa(ve,N,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function nd(T,N,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let it=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new ai(1,1,{generateMipmaps:!0,type:it?Ti:ei,minFilter:hr,samples:Math.max(4,ft.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let z=w.state.transmissionRenderTarget[k.id],se=k.viewport||ee;z.setSize(se.z*E.transmissionResolutionScale,se.w*E.transmissionResolutionScale);let ve=E.getRenderTarget(),fe=E.getActiveCubeFace(),Te=E.getActiveMipmapLevel();E.setRenderTarget(z),E.getClearColor($),oe=E.getClearAlpha(),oe<1&&E.setClearColor(16777215,.5),E.clear(),tt&&D.render(W);let De=E.toneMapping;E.toneMapping=Bi;let Ze=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),xe===!0&&J.setGlobalState(E.clippingPlanes,k),Aa(T,W,k),Ge.updateMultisampleRenderTarget(z),Ge.updateRenderTargetMipmap(z),mt.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ee=0,lt=N.length;Ee<lt;Ee++){let Lt=N[Ee],{object:gt,geometry:xt,material:Ct,group:Pe}=Lt;if(Ct.side===Fi&&gt.layers.test(k.layers)){let Wt=Ct.side;Ct.side=Zt,Ct.needsUpdate=!0,ad(gt,W,k,xt,Ct,Pe),Ct.side=Wt,Ct.needsUpdate=!0,it=!0}}it===!0&&(Ge.updateMultisampleRenderTarget(z),Ge.updateRenderTargetMipmap(z))}E.setRenderTarget(ve,fe,Te),E.setClearColor($,oe),Ze!==void 0&&(k.viewport=Ze),E.toneMapping=De}function Aa(T,N,W){let k=N.isScene===!0?N.overrideMaterial:null;for(let z=0,se=T.length;z<se;z++){let ve=T[z],{object:fe,geometry:Te,group:De}=ve,Ze=ve.material;Ze.allowOverride===!0&&k!==null&&(Ze=k),fe.layers.test(W.layers)&&ad(fe,N,W,Te,Ze,De)}}function ad(T,N,W,k,z,se){U!==null&&z.isNodeMaterial&&U.setObject(T,z),T.onBeforeRender(E,N,W,k,z,se),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(E,N,W,k,T,se),z.transparent===!0&&z.side===Fi&&z.forceSinglePass===!1?(z.side=Zt,z.needsUpdate=!0,E.renderBufferDirect(W,N,k,z,T,se),z.side=Er,z.needsUpdate=!0,E.renderBufferDirect(W,N,k,z,T,se),z.side=Fi):E.renderBufferDirect(W,N,k,z,T,se),T.onAfterRender(E,N,W,k,z,se)}function od(T){let N=0;for(let W of T)W.texture!==null&&N++;return N}function on(T,N,W){N.isScene!==!0&&(N=Qe);let k=Ue.get(T),z=w.state.lights,se=w.state.shadowsArray,ve=z.state.version,fe=Z.getParameters(T,z.state,se,N,W,w.state.lightProbeGridArray),Te=Z.getProgramCacheKey(fe),De=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=R.get(T.envMap||k.environment,Ze),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",Mt),De=new Map,k.programs=De,k.programVariants=new Map);let it=De.get(Te);if(it!==void 0){if(k.currentProgram===it&&k.lightsStateVersion===ve)return cd(T,fe),it}else fe.uniforms=Z.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,W,fe),T.onBeforeCompile(fe,E),it=Z.acquireProgram(fe,Te),De.set(Te,it),k.uniforms=fe.uniforms;let Ee=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=J.uniform),cd(T,fe),k.needsLights=qf(T),k.lightsStateVersion=ve,k.needsLights&&(Ee.ambientLightColor.value=z.state.ambient,Ee.lightProbe.value=z.state.probe,Ee.sunLights.value=z.state.sun,Ee.sunLightShadows.value=z.state.sunShadow,Ee.directionalLights.value=z.state.directional,Ee.directionalLightShadows.value=z.state.directionalShadow,Ee.spotLights.value=z.state.spot,Ee.spotLightShadows.value=z.state.spotShadow,Ee.rectAreaLights.value=z.state.rectArea,Ee.ltc_1.value=z.state.rectAreaLTC1,Ee.ltc_2.value=z.state.rectAreaLTC2,Ee.pointLights.value=z.state.point,Ee.pointLightShadows.value=z.state.pointShadow,Ee.hemisphereLights.value=z.state.hemi,Ee.sunShadowMatrix.value=z.state.sunShadowMatrix,Ee.sunShadowCascade.value=z.state.sunShadowCascade,Ee.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ee.spotLightMatrix.value=z.state.spotLightMatrix,Ee.spotLightMap.value=z.state.spotLightMap,Ee.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=od(w.state.lightProbeGridArray),k.currentProgram=it,k.uniformsList=null,it}function Wf(T,N,W,k,z){let se=Ue.get(T),ve=se.currentProgram.id+","+k+","+z,fe=se.programVariants.get(ve);return fe===void 0?(fe=on(T,N,W),se.programVariants.set(ve,fe)):(se.currentProgram=fe,se.uniformsList=null,se.outputColorSpace=k,se.toneMapping=z),fe}function ld(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=qs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function cd(T,N){let W=Ue.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Xf(T,N,W,k,z){N.isScene!==!0&&(N=Qe),Ge.resetTextureUnits();let se=N.fog,ve=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,fe=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ke.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,De=R.get(k.envMap||ve,Te),Ze=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,it=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ee=!!W.morphAttributes.position,lt=!!W.morphAttributes.normal,Lt=!!W.morphAttributes.color,gt=Bi;k.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(gt=E.toneMapping);let xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ct=xt!==void 0?xt.length:0,Pe=Ue.get(k),Wt=w.state.lights;if(xe===!0&&(Me===!0||T!==Y)){let bt=T===Y&&k.id===q;J.setState(k,T,bt)}let Dr=!1,Nr=!1;k.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Wt.state.version||z.isBatchedMesh&&Pe.batching===!1||!z.isBatchedMesh&&Pe.batching===!0||z.isBatchedMesh&&Pe.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Pe.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Pe.instancing===!1||!z.isInstancedMesh&&Pe.instancing===!0||z.isSkinnedMesh&&Pe.skinning===!1||!z.isSkinnedMesh&&Pe.skinning===!0||z.isInstancedMesh&&Pe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pe.instancingMorph===!1&&z.morphTexture!==null||Pe.envMap!==De||k.fog===!0&&Pe.fog!==se||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==J.numPlanes||Pe.numIntersection!==J.numIntersection)||Pe.vertexAlphas!==Ze||Pe.vertexTangents!==it||Pe.morphTargets!==Ee||Pe.morphNormals!==lt||Pe.morphColors!==Lt||Pe.morphTargetsCount!==Ct||Pe.numLightProbeGrids!==od(w.state.lightProbeGridArray)?Dr=!0:(Pe.outputColorSpace!==fe||Pe.toneMapping!==gt)&&(Nr=!0):(Dr=!0,Pe.__version=k.version);let zt=Pe.currentProgram;(Dr===!0||Nr===!0)&&(zt=Nr===!0?Wf(k,N,z,fe,gt):on(k,N,z),U&&k.isNodeMaterial&&U.onUpdateProgram(k,zt,Pe));let Ca=!1,gr=!1,Ur=!1,rt=zt.getUniforms(),Bt=Pe.uniforms;if(ue.useProgram(zt.program)&&(Ca=!0,gr=!0,Ur=!0),k.id!==q&&(q=k.id,gr=!0),Ca||Y!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),rt.setValue(O,"projectionMatrix",T.projectionMatrix),rt.setValue(O,"viewMatrix",T.matrixWorldInverse);let bt=rt.map.cameraPosition;bt!==void 0&&bt.setValue(O,We.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&rt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&rt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,gr=!0,Ur=!0)}if(Pe.needsLights&&(Wt.state.sunShadowMap.length>0&&rt.setValue(O,"sunShadowMap",Wt.state.sunShadowMap,Ge),Wt.state.directionalShadowMap.length>0&&rt.setValue(O,"directionalShadowMap",Wt.state.directionalShadowMap,Ge),Wt.state.spotShadowMap.length>0&&rt.setValue(O,"spotShadowMap",Wt.state.spotShadowMap,Ge),Wt.state.pointShadowMap.length>0&&rt.setValue(O,"pointShadowMap",Wt.state.pointShadowMap,Ge)),z.isSkinnedMesh){rt.setOptional(O,z,"bindMatrix"),rt.setOptional(O,z,"bindMatrixInverse");let bt=z.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),rt.setValue(O,"boneTexture",bt.boneTexture,Ge))}z.isBatchedMesh&&(rt.setOptional(O,z,"batchingTexture"),rt.setValue(O,"batchingTexture",z._matricesTexture,Ge),rt.setOptional(O,z,"batchingIdTexture"),rt.setValue(O,"batchingIdTexture",z._indirectTexture,Ge),rt.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&rt.setValue(O,"batchingColorTexture",z._colorsTexture,Ge));let vi=W.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&j.update(z,W,zt),(gr||Pe.receiveShadow!==z.receiveShadow)&&(Pe.receiveShadow=z.receiveShadow,rt.setValue(O,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Bt.envMapIntensity.value=N.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=r1()),gr){if(rt.setValue(O,"toneMappingExposure",E.toneMappingExposure),Pe.needsLights&&jf(Bt,Ur),se&&k.fog===!0&&ge.refreshFogUniforms(Bt,se),ge.refreshMaterialUniforms(Bt,k,le,Le,w.state.transmissionRenderTarget[T.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let bt=x,Xt=0;for(let ji of w.state.lightProbeGridArray)ji.texture!==null&&(bt.textures[Xt]=ji.texture,bt.min[Xt]=ji.boundingBox.min,bt.max[Xt]=ji.boundingBox.max,bt.resolution[Xt]=ji.resolution,Xt++);for(let ji in bt)bt[ji].length=Xt;Bt.probesSH.value=bt.textures,Bt.probesMin.value=bt.min,Bt.probesMax.value=bt.max,Bt.probesResolution.value=bt.resolution}qs.upload(O,ld(Pe),Bt,Ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(qs.upload(O,ld(Pe),Bt,Ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&rt.setValue(O,"center",z.center),rt.setValue(O,"modelViewMatrix",z.modelViewMatrix),rt.setValue(O,"normalMatrix",z.normalMatrix),rt.setValue(O,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let bt=k.uniformsGroups;for(let Xt=0,ji=bt.length;Xt<ji;Xt++){let ud=bt[Xt];Ie.update(ud,zt),Ie.bind(ud,zt)}}return zt}function jf(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function qf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,N,W){let k=Ue.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=N,Ue.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let W=Ue.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,W=0){K=T,X=N,H=W;let k=null,z=!1,se=!1;if(T){let ve=Ue.get(T);if(ve.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),ee.copy(T.viewport),Ae.copy(T.scissor),Fe=T.scissorTest,ue.viewport(ee),ue.scissor(Ae),ue.setScissorTest(Fe),q=-1;return}else if(ve.__webglFramebuffer===void 0)Ge.setupRenderTarget(T);else if(ve.__hasExternalTextures)Ge.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let De=T.depthTexture;if(ve.__boundDepthTexture!==De){if(De!==null&&Ue.has(De)&&(T.width!==De.image.width||T.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(T)}}let fe=T.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(se=!0);let Te=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Te[N])?k=Te[N][W]:k=Te[N],z=!0):T.samples>0&&Ge.useMultisampledRTT(T)===!1?k=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Te)?k=Te[W]:k=Te,ee.copy(T.viewport),Ae.copy(T.scissor),Fe=T.scissorTest}else ee.copy(Ne).multiplyScalar(le).floor(),Ae.copy(ke).multiplyScalar(le).floor(),Fe=ie;if(W!==0&&(k=B),ue.bindFramebuffer(O.FRAMEBUFFER,k)&&ue.drawBuffers(T,k),ue.viewport(ee),ue.scissor(Ae),ue.setScissorTest(Fe),z){let ve=Ue.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,W)}else if(se){let ve=N;for(let fe=0;fe<T.textures.length;fe++){let Te=Ue.get(T.textures[fe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+fe,Te.__webglTexture,W,ve)}}else if(T!==null&&W!==0){let ve=Ue.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,W)}q=-1};function hd(T){let N=Ue.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=ft.textureFormatReadable(T.format),N.__typeReadable=ft.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,W,k,z,se,ve,fe=0){if(!(T&&T.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve],Array.isArray(Te)&&(Te=Te[0])),Te){ue.bindFramebuffer(O.FRAMEBUFFER,Te);try{let De=T.textures[fe],Ze=De.format,it=De.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let Ee=hd(De);if(Ee.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&W>=0&&W<=T.height-z&&O.readPixels(N,W,k,z,pe.convert(Ze),pe.convert(it),se)}finally{let De=K!==null?Ue.get(K).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,k,z,se,ve,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Te=Te[ve],Array.isArray(Te)&&(Te=Te[0])),Te)if(N>=0&&N<=T.width-k&&W>=0&&W<=T.height-z){ue.bindFramebuffer(O.FRAMEBUFFER,Te);let De=T.textures[fe],Ze=De.format,it=De.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let Ee=hd(De);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.bufferData(O.PIXEL_PACK_BUFFER,se.byteLength,O.STREAM_READ),O.readPixels(N,W,k,z,pe.convert(Ze),pe.convert(it),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Lt=K!==null?Ue.get(K).__webglFramebuffer:null;ue.bindFramebuffer(O.FRAMEBUFFER,Lt);let gt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qp(O,gt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,se),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(lt),O.deleteSync(gt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){let k=Math.pow(2,-W),z=Math.floor(T.image.width*k),se=Math.floor(T.image.height*k),ve=N!==null?N.x:0,fe=N!==null?N.y:0;Ge.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,ve,fe,z,se),ue.unbindTexture()},this.copyTextureToTexture=function(T,N,W=null,k=null,z=0,se=0){let ve,fe,Te,De,Ze,it,Ee,lt,Lt,gt=T.isCompressedTexture?T.mipmaps[se]:T.image;if(W!==null)ve=W.max.x-W.min.x,fe=W.max.y-W.min.y,Te=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,Ze=W.min.y,it=W.isBox3?W.min.z:0;else{let rt=Math.pow(2,-z);ve=Math.floor(gt.width*rt),fe=Math.floor(gt.height*rt),T.isDataArrayTexture?Te=gt.depth:T.isData3DTexture?Te=Math.floor(gt.depth*rt):Te=1,De=0,Ze=0,it=0}k!==null?(Ee=k.x,lt=k.y,Lt=k.z):(Ee=0,lt=0,Lt=0);let xt=pe.convert(N.format),Ct=pe.convert(N.type),Pe;N.isData3DTexture?(Ge.setTexture3D(N,0),Pe=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),Pe=O.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),Pe=O.TEXTURE_2D),ue.activeTexture(O.TEXTURE0),ue.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Wt=ue.getParameter(O.UNPACK_ROW_LENGTH),Dr=ue.getParameter(O.UNPACK_IMAGE_HEIGHT),Nr=ue.getParameter(O.UNPACK_SKIP_PIXELS),zt=ue.getParameter(O.UNPACK_SKIP_ROWS),Ca=ue.getParameter(O.UNPACK_SKIP_IMAGES);ue.pixelStorei(O.UNPACK_ROW_LENGTH,gt.width),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt.height),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,De),ue.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,it);let gr=T.isDataArrayTexture||T.isData3DTexture,Ur=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let rt=Ue.get(T),Bt=Ue.get(N),vi=Ue.get(rt.__renderTarget),bt=Ue.get(Bt.__renderTarget);ue.bindFramebuffer(O.READ_FRAMEBUFFER,vi.__webglFramebuffer),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Xt=0;Xt<Te;Xt++)gr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,z,it+Xt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,se,Lt+Xt)),O.blitFramebuffer(De,Ze,De+ve,Ze+fe,Ee,lt,Ee+ve,lt+fe,O.DEPTH_BUFFER_BIT,O.NEAREST);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Ue.has(T)){let rt=Ue.get(T),Bt=Ue.get(N);ue.bindFramebuffer(O.READ_FRAMEBUFFER,I),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let vi=0;vi<Te;vi++)gr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rt.__webglTexture,z,it+vi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rt.__webglTexture,z),Ur?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.__webglTexture,se,Lt+vi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Bt.__webglTexture,se),z!==0?O.blitFramebuffer(De,Ze,De+ve,Ze+fe,Ee,lt,Ee+ve,lt+fe,O.COLOR_BUFFER_BIT,O.NEAREST):Ur?O.copyTexSubImage3D(Pe,se,Ee,lt,Lt+vi,De,Ze,ve,fe):O.copyTexSubImage2D(Pe,se,Ee,lt,De,Ze,ve,fe);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ur?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Pe,se,Ee,lt,Lt,ve,fe,Te,xt,Ct,gt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,se,Ee,lt,Lt,ve,fe,Te,xt,gt.data):O.texSubImage3D(Pe,se,Ee,lt,Lt,ve,fe,Te,xt,Ct,gt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,se,Ee,lt,ve,fe,xt,Ct,gt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,se,Ee,lt,gt.width,gt.height,xt,gt.data):O.texSubImage2D(O.TEXTURE_2D,se,Ee,lt,ve,fe,xt,Ct,gt);ue.pixelStorei(O.UNPACK_ROW_LENGTH,Wt),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dr),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,Nr),ue.pixelStorei(O.UNPACK_SKIP_ROWS,zt),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,Ca),se===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Pe),ue.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ge.setTextureCube(T,0):T.isData3DTexture?Ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ge.setTexture2DArray(T,0):Ge.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){X=0,H=0,K=null,ue.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var $m=[["#cbff48","#638e18","#efffc4"],["#fa6550","#a82535","#fff0ca"],["#48cfff","#2160bf","#cff5ff"],["#ffbd42","#b86313","#322538"]],Zm=[["#91d5ff","#255687","#ecfaff"],["#ffa448","#8e3924","#fff0cb"],["#f6e8d0","#827664","#342c50"],["#e3b2fc","#6f429e","#fff2ff"]],Hm=new Path2D(`M 0 ${Ci} Q -31 -259 -84 -248 Q -95 -244 -95 -231
  L -90 -191 Q -81 -190 -71 -200 Q -45 -205 -19 -213 H 19 Q 45 -205 71 -200
  Q 81 -190 90 -191 L 95 -231 Q 95 -244 84 -248 Q 31 -259 0 ${Ci} Z`),Vm=new Path2D("M 0 -255 Q -13 -252 -14 -226 L -17 -142 Q -18 -101 -31 -66 L -37 -8 Q -39 31 -32 63 Q -20 98 -16 142 L -11 209 H 11 L 16 142 Q 20 98 32 63 Q 39 31 37 -8 L 31 -66 Q 18 -101 17 -142 L 14 -226 Q 13 -252 0 -255 Z"),Wm=new Path2D("M -23 -40 Q -70 -42 -80 2 Q -87 35 -83 83 L -72 148 Q -65 168 -45 182 L -46 222 H 46 L 45 182 Q 65 168 72 148 L 83 83 Q 87 35 80 2 Q 70 -42 23 -40 Z"),s1=new Path2D("M 28 -19 Q 59 -15 75 4 Q 83 22 75 60 Q 68 100 48 124 Q 42 129 25 139 L 18 105 Q 34 71 33 33 Z"),Xm=new Path2D("M -35 67 Q -45 45 -35 17 Q -24 -2 0 -24 Q 24 -2 35 17 Q 45 45 35 67 M 0 -24 L 0 -52"),jm=new Path2D(`M -57 ${Ri-2} Q 0 ${Ri+2} 57 ${Ri-2} L 59 223
  Q 30 217 0 220 Q -30 217 -59 223 Z`),n1=new Path2D("M -86 -224 Q -56 -216 -18 -232 H 18 Q 56 -216 86 -224 L 87 -207 Q 62 -213 19 -218 H -19 Q -62 -213 -87 -207 Z"),a1=new Path2D("M -87 -239 Q -50 -247 -21 -252 M 21 -252 Q 50 -247 87 -239"),o1=new Path2D("M 38 -12 Q 67 -8 75 6 Q 63 18 43 14 Q 39 8 38 -12 Z"),l1=new Path2D("M 43 22 Q 69 20 73 24 Q 70 56 60 77"),c1=new Path2D("M -4 -246 H 4 L 8 -118 L 5 -87 H -5 L -8 -118 Z"),h1=new Path2D("M 0 -21 Q 30 -9 32 23 Q 36 42 27 66 H -27 Q -36 42 -32 23 Q -30 -9 0 -21 Z"),u1=new Path2D("M -10 102 Q 0 118 10 102 M 0 117 V 169"),d1=new Path2D("M -55 231 Q 0 222 55 231"),$s=(r,e)=>(e?Zm:$m)[r][0];function ac(r,e,t,i,s){r.beginPath(),s===0?(r.moveTo(e,t-i),r.lineTo(e+i,t),r.lineTo(e,t+i),r.lineTo(e-i,t),r.closePath()):r.arc(e,t,i,0,Ut),r.fill()}function Jr(r,e,t,i,s,n,a){r.fillStyle=e,r.beginPath(),r.roundRect(t,i,s,n,a),r.fill()}function qm(r,e,t,i){let{x:s,y:n,width:a,diameter:o}=e;r.save(),r.translate(t*s,n),r.rotate(i),Jr(r,"#10151a",-a/2,-o/2,a,o,8);let l=r.createLinearGradient(-a/2,0,a/2,0);l.addColorStop(0,"#13171c"),l.addColorStop(.35,"#353d44"),l.addColorStop(.62,"#252d34"),l.addColorStop(1,"#11171d"),Jr(r,l,-a/2+1,-o/2+1,a-2,o-2,8),r.fillStyle="#69666b",r.fillRect(t*(a/2-3)-1,-18,2,36),r.restore()}function Ym(r,e,t,i){r.strokeStyle="#738088",r.lineWidth=3.2;for(let s of[-1,1]){let n=s*(e.x-e.width/2+2);r.beginPath(),r.moveTo(s*t,i-28),r.lineTo(n,e.y),r.lineTo(s*t,i+27),r.moveTo(n,e.y+11),r.lineTo(s*t,i+41),r.stroke()}}function mu(r,e,t=0,i=!1){let[s,n,a]=(i?Zm:$m)[t];r.save(),r.translate(e.x,e.y),r.rotate(e.angle+Math.PI/2),r.scale(ti,ti),r.fillStyle="#050a12a4",r.beginPath(),r.ellipse(9,8,77,247,-.022,0,Ut),r.fill(),r.fillStyle="#1b232b",r.fill(Wm),r.strokeStyle="#87a1af68",r.lineWidth=2,r.stroke(Wm),Ym(r,ii,15,ii.y),Ym(r,ci,16,ci.y);for(let l of[-1,1])qm(r,ii,l,e.steer*.41),qm(r,ci,l,0);r.fillStyle=s,r.fill(Hm),r.strokeStyle="#17232e",r.lineWidth=2,r.stroke(Hm),r.fillStyle="#15232d",r.fill(n1),r.strokeStyle=a,r.lineWidth=2,r.stroke(a1);let o=r.createLinearGradient(-38,0,38,0);o.addColorStop(0,n),o.addColorStop(.28,s),o.addColorStop(.52,s),o.addColorStop(1,n),r.fillStyle=o,r.fill(Vm),r.strokeStyle="#13232f",r.lineWidth=2.2,r.stroke(Vm);for(let l of[-1,1]){r.save(),r.scale(l,1);let c=r.createLinearGradient(23,0,80,0);c.addColorStop(0,n),c.addColorStop(.52,s),c.addColorStop(1,n),r.fillStyle=c,r.fill(s1),r.fillStyle="#101a25",r.fill(o1),r.strokeStyle="#ffffff71",r.lineWidth=2.8,r.stroke(l1),Jr(r,s,49,-30,20,7,3),r.restore()}r.fillStyle=a,r.fill(c1),r.fillStyle="#111c27",r.fill(h1),Jr(r,a,-13.5,23,27,33,13),Jr(r,"#18313f",-12.5,23,25,11,5),r.strokeStyle="#182a34",r.lineWidth=7,r.stroke(Xm),r.strokeStyle="#bac5cb",r.lineWidth=2.1,r.stroke(Xm),Jr(r,"#1a2631",-12,72,24,23,9),r.strokeStyle=a,r.lineWidth=3,r.stroke(u1),r.fillStyle=a,ac(r,0,-170,6,t),Jr(r,e.braking?"#ff6745":"#9a373a",-8,211,16,5,2),r.fillStyle=n,r.fill(jm),r.strokeStyle="#14232a",r.lineWidth=2,r.stroke(jm),r.strokeStyle=s,r.lineWidth=5,r.stroke(d1),r.restore()}var Ei=new li({color:"#748da3",roughness:.48}),oc=new li({color:"#becbd5",roughness:.34,metalness:.28}),p1=new li({color:"#242a2e",roughness:.9}),Jm=new li({color:"#42586d",roughness:.7}),m1=new or(1,1,1),Km=new lr(1,1,1,8),f1=new L(0,1,0);function Gi(r,e,t,i,s,n,a,o){let l=new At(m1,e);return l.position.set(t,i,s),l.scale.set(n,a,o),r.add(l),l}function Kr(r,e,t,i,s){let n=new L(...t),a=new L(...i),o=a.clone().sub(n),l=new At(Km,e);l.position.copy(n).lerp(a,.5),l.scale.set(s,o.length(),s),l.quaternion.setFromUnitVectors(f1,o.normalize()),r.add(l)}function da(r,e,t,i=0){let s=new _t,n=[],a=[];for(let[l,c,h,p]of e){let d=h+.65*(p-h);n.push(i-c*.74,h,l,i+c*.74,h,l,i+c,d,l,i+c*.61,p,l,i-c*.61,p,l,i-c,d,l)}let o=(e.length-1)*6;for(let l=0;l<o;l+=6)for(let c=0;c<6;c++){let h=l+c,p=l+(c+1)%6;a.push(h,p,p+6,h,p+6,h+6)}for(let l=1;l<5;l++)a.push(0,l+1,l,o,o+l,o+l+1);s.setAttribute("position",new Oe(n,3)),s.setIndex(a),s.computeVertexNormals(),r.add(new At(s,t))}function Qm({width:r,diameter:e}){let t=e/2,i=r/2,s=new Bs([new Q(18,-i),new Q(t-6,-i),new Q(t-1,-i+4),new Q(t,-i+7),new Q(t,i-7),new Q(t-1,i-4),new Q(t-6,i),new Q(18,i)],24);return s.rotateZ(Math.PI/2),s}var g1=Qm(ii),v1=Qm(ci);function ef(r){let e=new Di;e.scale.setScalar(ti);let t=new li({color:$s(r,!1),roughness:.36});da(e,[[-63,56,9,14],[-1,86,9,15],[86,83,9,15],[170,53,9,15],[228,46,9,16]],Ei),da(e,[[Ci,4,17,26],[-218,13,17,34],[-128,16,23,48],[-47,31,16,60],[-12,37,15,65],[62,36,15,64],[124,25,16,52],[211,13,17,42],[230,11,17,31]],t),da(e,[[58,12,54,81],[77,14,53,103],[105,13,45,93],[155,9,35,67],[207,7,31,48]],t),da(e,[[-15,12,62,65],[7,25,62,66],[50,25,62,67],[65,16,62,69]],Jm),Gi(e,t,0,14,-242,182,6,32),Gi(e,Ei,0,22,-236,177,6,24).rotation.x=.18,Gi(e,t,0,108,Ri-19,111,6,38).rotation.x=-.12,Gi(e,t,0,98,250,111,5,28).rotation.x=-.16,Gi(e,Ei,0,17,234,84,11,24);let i=new li({color:"#a62c34",emissive:"#ff373c"});Gi(e,i,0,30,246,14,10,4);let s=new Us([[-33,61,58],[-35,82,26],[-26,87,2],[0,86,-15],[26,87,2],[35,82,26],[33,61,58]].map(o=>new L(...o)));e.add(new At(new zs(s,24,3.9,8),Ei)),Kr(e,Ei,[0,59,-43],[0,86,-15],3.6);let n=[];for(let o of[-1,1]){da(e,[[-20,10,22,38],[6,26,15,53],[58,26,15,51],[121,18,15,35],[152,6,15,27]],t,52*o),Gi(e,Jm,54*o,36,-10,22,9,4),Gi(e,Ei,47*o,71,-14,14,5,8),Kr(e,Ei,[30*o,56,-17],[43*o,71,-14],2),Gi(e,Ei,92*o,23,-237,5,25,47),Gi(e,Ei,58*o,94,242,5,39,43),Kr(e,Ei,[10*o,31,222],[15*o,104,243],3.3);for(let[l,c]of[[ii,g1],[ci,v1]]){let h=l.diameter/2,p=new Di;p.position.set(o*l.x,h,l.y),p.add(new At(c,p1));let d=new At(Km,Ei);d.rotation.z=Math.PI/2,d.scale.set(18,l.width-1,18),p.add(d),Kr(p,oc,[0,0,0],[o*(l.width/2+1),0,0],5),e.add(p),l===ii&&n.push(p);let u=o*(l.x-l.width/2+1);Kr(e,oc,[o*14,32,l.y-29],[u,h+9,l.y],2.4),Kr(e,oc,[o*14,28,l.y+32],[u,h-6,l.y],2.4),Kr(e,oc,[o*13,25,l.y+5],[u,h-9,l.y+6],1.8)}}function a(o,l){e.position.set(o.x,0,o.y),e.rotation.y=-o.angle-Math.PI/2,t.color.set($s(r,l));for(let c of n)c.rotation.y=-(o.steer??0)*.41;i.emissiveIntensity=o.braking?1.5:.25}return{model:e,applyPose:a}}var _1=12*Math.PI/180,fu=35,y1=2*Math.tan(fu*Math.PI/360),tf=23,x1=Math.tan(23*Math.PI/180),S1=[21,30].map(r=>Math.tan(r*Math.PI/180)),M1={fixed:{ahead:18,anchor:[.5,.47]},oblique:{ahead:10,anchor:[.5,.48]},follow:{ahead:24,anchor:[.5,.54]},highChase:{ahead:37,anchor:[.5,.52],tilt:48*Math.PI/180,distance:165,fov:40,portraitFov:55}};function rf(){let r=new Xr(-1,1,1,-1,.1,6e3);r.up.set(0,0,-1);let e=new qt(fu,1,.1,6e3),t=new L,i=new L;function s(n,a,o,{width:l,height:c},h){let p=h.scale??1,d=Math.cos(a.angle),u=Math.sin(a.angle);if(n==="cockpit"){let E=l/c,P=Math.max(.4,.57/E);return e.aspect=E,e.fov=360/Math.PI*Math.atan(P),e.clearViewOffset(),e.position.set(a.x-d*4,12,a.y-u*4),e.lookAt(i.set(a.x+d*100,1,a.y+u*100)),e.updateMatrixWorld(),e}if(n==="lowChase"){let E=108/Math.sqrt(p),P=l/c,[U,B]=S1,I=Math.min(B/P,Math.max(U/P,x1));e.fov=360/Math.PI*Math.atan(I),e.position.set(a.x-d*E,tf,a.y-u*E),e.lookAt(i.set(a.x,e.position.y,a.y));let X=.58-(tf-5)/(2*E*I);return e.setViewOffset(l,c,0,c*(.5-X),l,c),e.updateMatrixWorld(),e}let g=M1[n],y=c>l,f=p*(h.roadWidth?Math.min(l*.74,c*.78,520)/h.roadWidth:Math.min(1.65,Math.max(.6,y?l/475:c/560))),m=h.lookAhead??Math.min(g.ahead+a.speed*.04,c*.21/f),_=h.lookAt?.(m)??{x:o.x+d*m,y:o.y+u*m},[S,x]=(y?h.portrait:h.landscape)??g.anchor,A=l/(2*f),w=c/(2*f);if(n==="fixed"){r.left=-A,r.right=A,r.top=w,r.bottom=-w;let E=_.x+(.5-S)*2*A,P=_.y+(.5-x)*2*w;return r.position.set(E,600,P),r.lookAt(E,0,P),r.updateProjectionMatrix(),r}let v=g.distance?g.distance/Math.sqrt(p):2*w/y1,M=g.tilt??_1,C=v*Math.sin(M);return i.set(a.x,3,a.y),e.position.set(a.x-d*C,i.y+v*Math.cos(M),a.y-u*C),e.lookAt(i),e.updateMatrixWorld(),e.aspect=l/c,e.fov=(y?g.portraitFov:g.fov)??fu,e.clearViewOffset(),t.set(_.x,0,_.y).project(e),e.setViewOffset(l,c,(.5+t.x/2-S)*l,(.5-t.y/2-x)*c,l,c),e}return{frame:s}}function b1(r,e,t,i,s){let a=i.width+840,o=i.height+420*2,l=Math.min(1,e.capabilities.maxTextureSize/Math.max(a,o)),c=r.createElement("canvas");c.width=Math.floor(a*l),c.height=Math.floor(o*l);let h=c.getContext("2d",{alpha:!1});h.setTransform(c.width/a,0,0,c.height/o,420*c.width/a,420*c.height/o),un(h,{route:t,obstacles:{...s,trees:[]}}).drawGround({left:-420,right:i.width+420,top:-420,bottom:i.height+420});let p=new Ds(c);p.colorSpace=jt,p.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy());let d=new At(new cr(a,o),new Vr({map:p}));return d.rotation.x=-Math.PI/2,d.position.set(i.width/2,0,i.height/2),d}function T1(r){let e=new Ps(new lr(.7,1,1,6),new li({color:"#574931"}),r.length),t=new Ps(new Fs(1,1),new li({roughness:1}),r.length),i=["#36613c","#48734a","#345c40"].map(n=>new je(n)),s=new It;return r.forEach(({x:n,y:a,r:o,tone:l},c)=>{s.position.set(n,o*.38,a),s.scale.set(o*.13,o*.76,o*.13),s.updateMatrix(),e.setMatrixAt(c,s.matrix),s.position.y=o*1.12,s.scale.set(o*.91,o,o*.91),s.updateMatrix(),t.setMatrixAt(c,s.matrix),t.setColorAt(c,i[l])}),[e,t]}function w1(r){let e=r.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,8,32,32,32);return i.addColorStop(0,"#102021b8"),i.addColorStop(.52,"#1020217a"),i.addColorStop(1,"#10202100"),t.fillStyle=i,t.fillRect(0,0,64,64),new Vr({map:new Ds(e),transparent:!0,depthWrite:!1})}function E1(){let r=[];for(let e=0;e<5;e++){let t=e*Math.PI*.4,i=Math.cos(t),s=Math.sin(t);r.push(new L(i*.44,0,s*.44),new L(i,0,s))}return new On(new _t().setFromPoints(r),new Is({color:"#ffe5ae",transparent:!0}))}function sf(r,{route:e,dimensions:t,obstacles:i,mode:s="follow"}){let n=r.ownerDocument,a=r.getContext("webgl2",{alpha:!1,antialias:!0});if(!a)return;let o=new rc({canvas:r,context:a,antialias:!0});o.setPixelRatio(1);let l=new Ln,c=new je("#426740"),h=new Rn("#c4dded",210,620),p=[];function d({route:v,dimensions:M,obstacles:C}){for(let E of p)l.remove(E),E.geometry.dispose(),E.material.map?.dispose(),E.material.dispose(),E.dispose?.();p=[b1(n,o,v,M,C),...T1(C.trees)],l.add(...p)}d({route:e,dimensions:t,obstacles:i}),l.add(new Kn("#f0f6ff","#929982",1.65));let u=new Qn("#fff6de",1.5);u.position.set(-350,720,-270),l.add(u);let g=new cr(qi.width*ti*1.55,qi.length*ti*1.13);g.rotateX(-Math.PI/2);let y=w1(n),f=Array.from({length:4},(v,M)=>{let{model:C,applyPose:E}=ef(M),P=new At(g,y);return l.add(C,P),{model:C,applyPose:E,shadow:P}}),m=E1();l.add(m);let _=rf(),S={width:0,height:0};function x(v=r.clientWidth,M=r.clientHeight){if(S={width:v,height:M},!v||!M)return;let C=Math.min(2,r.ownerDocument.defaultView.devicePixelRatio||1),E=Math.round(v*C),P=Math.round(M*C);(r.width!==E||r.height!==P)&&o.setSize(E,P,!1)}function A(v){s=v;let M=s==="lowChase"||s==="cockpit";l.background=M?h.color:c,l.fog=M?h:null}A(s);function w({player:v,opponents:M,target:C=v,framing:E={},cvd:P=!1,impact:U}){if(!(!S.width||!S.height||a.isContextLost())){for(let[B,{model:I,applyPose:V,shadow:X}]of f.entries()){let H=B===0?v:M[B-1];I.visible=X.visible=!!H,H&&(V(H,P),X.position.set(H.x,.1,H.y),X.rotation.y=I.rotation.y)}m.visible=(U?.remaining??0)>0,m.visible&&(m.position.set(U.x,1.2,U.y),m.scale.setScalar(4+19*(1-U.remaining)),m.material.opacity=U.remaining),o.render(l,_.frame(s,v,C,S,E))}}return{canvas:r,resize:x,setMode:A,setCourse:d,render:w}}var gu={it:{title:"Guida passo passo",cardTitle:"Guida \xABprima volta\xBB",step:"Passo",back:"Indietro",next:"Avanti",options:"Le opzioni (tocca per vedere perch\xE9)",doIt:"Cosa fare",dontIt:"Cosa non fare",calc:"Il conto, passo per passo",questions:"Domande",verdict:{yes:"S\xEC",no:"No",maybe:"Dipende"},thumbUp:"Utile: ho capito",thumbDown:"Non chiaro",close:"Chiudi la guida",ratings:"Valutazioni della guida",ratingsTitle:"Come \xE8 andata la guida",ratingsNone:"Ancora nessun voto: usa i pollici nei passi della guida.",ratingsHint:"Su = utile, gi\xF9 = non chiaro. I voti restano su questo dispositivo.",copy:"Copia il riepilogo",copied:"Copiato",clear:"Azzera i voti",hideRatings:"Torna alla guida",menuLabel:"Prima volta: guidami",menuHint:"Ti guido a ogni mossa, spiegando le opzioni e i conti.",tourMenuHint:"Ti accompagno nel primo giro: ti dico cosa fare e aspetto che lo faccia tu.",tourButton:"Guida prima partita",learningButton:"Disattiva o attiva l\u2019apprendimento",indirectButton:"Disattiva o attiva l\u2019apprendimento indiretto",indirectMenuLabel:"Apprendimento indiretto",indirectMenuHint:"Se fai fatica, il compagno ti suggerisce la mossa giusta senza dirlo apertamente. Accende il compagno.",tourStep:(r,e)=>`Passo ${r} di ${e}`,tourWaiting:"Aspetto che lo faccia tu\u2026",tourSkip:"Salta questo passo",tourNext:"Ho capito"},en:{title:"Step-by-step guide",cardTitle:"First-time guide",step:"Step",back:"Back",next:"Next",options:"The options (tap to see why)",doIt:"What to do",dontIt:"What not to do",calc:"The calculation, step by step",questions:"Questions",verdict:{yes:"Yes",no:"No",maybe:"It depends"},thumbUp:"Helpful: I understood",thumbDown:"Not clear",close:"Close the guide",ratings:"Guide ratings",ratingsTitle:"How the guide went",ratingsNone:"No votes yet: use the thumbs in the guide steps.",ratingsHint:"Up = helpful, down = not clear. Votes stay on this device.",copy:"Copy the summary",copied:"Copied",clear:"Clear the votes",hideRatings:"Back to the guide",menuLabel:"First time: guide me",menuHint:"I guide you at every move, explaining the options and the calculations.",tourMenuHint:"I walk you through your first round: I tell you what to do and wait for you to do it.",tourButton:"First-game guide",learningButton:"Turn learning mode off or on",indirectButton:"Turn indirect learning off or on",indirectMenuLabel:"Indirect learning",indirectMenuHint:"If you struggle, your buddy hints at the best move without saying so outright. Turns the buddy on.",tourStep:(r,e)=>`Step ${r} of ${e}`,tourWaiting:"Waiting for you to do it\u2026",tourSkip:"Skip this step",tourNext:"Got it"}};var Ai=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);var of=r=>r.get("played","false")==="true",vu=r=>r.set("played",!0),_u=r=>r.get("guided",of(r)?"false":"true")==="true";var pa=class{constructor({labels:e,isOn:t,onToggle:i,isAvailable:s=()=>!0,attr:n="data-tour-open",labelKey:a="tourButton"}){this.labels=e,this.isOn=t,this.isAvailable=s,this.attr=n,this.labelKey=a,document.addEventListener("click",o=>{o.target.closest(`[${n}]`)&&i()}),new MutationObserver(()=>this.refresh()).observe(document.body,{childList:!0,subtree:!0}),this.refresh()}refresh(){let e=this.labels()[this.labelKey],t=String(this.isOn()),i=!this.isAvailable();for(let s of document.querySelectorAll(`[${this.attr}]`))s.getAttribute("aria-label")!==e&&(s.setAttribute("aria-label",e),s.setAttribute("title",e)),s.getAttribute("aria-pressed")!==t&&s.setAttribute("aria-pressed",t),s.hidden!==i&&(s.hidden=i)}};function yu(r){let e=r.badge?`<small class="pause__badge">${Ai(r.badge)}</small>`:"",t=r.picture?`<div class="pause__pic" aria-hidden="true">${r.picture}</div>`:"",i=r.buttons.map(s=>`<button type="button" class="btn${s.primary?" btn--primary":""} pause__btn" data-pause="${Ai(s.id)}">${Ai(s.label)}</button>`).join("");return`<div class="pause__card" role="dialog" aria-modal="true" aria-labelledby="pauseTitle">
      <div class="pause__body">${t}<div class="pause__words">
        <h2 class="pause__title" id="pauseTitle">${Ai(r.title)}</h2>${e}
        <p class="pause__text">${Ai(r.text)}</p></div></div>
      <div class="pause__actions">${i}</div></div>`}var P1=350,ma=class{#e;#t=null;#r=0;constructor(e=document.body){this.#e=document.createElement("div"),this.#e.className="pause",this.#e.hidden=!0,e.append(this.#e),this.#e.addEventListener("click",t=>{let i=t.target.closest("[data-pause]")?.dataset.pause;if(!i||performance.now()-this.#r<P1)return;let s=this.#t;this.hide(),s?.(i)})}get open(){return!this.#e.hidden}show({onChoice:e,...t}){this.#t=e??null,this.#e.innerHTML=yu(t),this.#e.hidden=!1,this.#r=performance.now(),this.#e.querySelector(".btn--primary, [data-pause]")?.focus({preventScroll:!0})}hide(){this.#t=null,this.#e.hidden=!0,this.#e.innerHTML=""}};var fa=class{#e=[];#t=-1;constructor({onChange:e=()=>{}}={}){this.onChange=e}get active(){return this.#t>=0}get step(){return this.active?this.#e[this.#t]:null}get position(){if(!this.active)return{n:0,of:0};let e=this.#e.filter((t,i)=>!t.live&&(i===this.#t||this.#r(t)));return{n:e.indexOf(this.step)+1,of:e.length}}#r(e){return!e.when||e.when()!==!1}start(e){this.#e=e,this.#t=-1,this.#i(0,"start")}setSteps(e){if(!this.active)return;let t=this.step.id,i=e.findIndex(s=>s.id===t);if(this.#e=e,i<0)return this.stop();this.#t=i,this.onChange(this.step,"steps")}event(e,t){let i=this.step;return!i||![].concat(i.await??[]).includes(e)||i.accept&&!i.accept(t)?!1:(this.#i(this.#t+1,"next"),!0)}next(){return!this.active||this.step.await?!1:(this.#i(this.#t+1,"next"),!0)}skip(){return this.active?(this.#i(this.#t+1,"skip"),!0):!1}stop(){this.active&&(this.#t=-1,this.onChange(null,"stop"))}#i(e,t){let i=e;for(;i<this.#e.length&&!this.#r(this.#e[i]);)i++;if(i>=this.#e.length){let s=this.active;this.#t=-1,s&&this.onChange(null,"done");return}this.#t=i,this.onChange(this.step,t)}};function xu(r,e,t){let s=!!r.await?`<p class="tour__wait" role="status">${t.tourWaiting}</p>
       <button type="button" class="guide__link" data-tour="skip">${t.tourSkip}</button>`:`<button type="button" class="btn btn--primary" data-tour="next">${t.tourNext}</button>`;return`<header class="guide__head"><h2 class="guide__title">${Ai(r.title??t.cardTitle)}
      <span class="guide__badge">${t.tourStep(e.n,e.of)}</span></h2>
      <button type="button" class="guide__link" data-tour="stop">${t.close}</button></header>
    <p class="guide__text">${Ai(r.text)}</p>
    <div class="guide__actions tour__actions">${s}</div>`}var I1=6;function lf(r,e=I1){let t=r.filter(o=>o&&o.width>0&&o.height>0);if(!t.length)return null;let i=Math.min(...t.map(o=>o.left))-e,s=Math.min(...t.map(o=>o.top))-e,n=Math.max(...t.map(o=>o.right))+e,a=Math.max(...t.map(o=>o.bottom))+e;return{left:i,top:s,width:n-i,height:a-s}}var ga=class{#e;#t;#r=0;#i="";constructor(e,{labels:t,onRequest:i=()=>{},onChange:s=()=>{},pause:n=null}){this.#e=e,this.labels=t,this.pause=n,this.onRequest=i,this.tour=new fa({onChange:(a,o)=>{this.#s(),s(a,o)}}),this.#t=document.createElement("div"),this.#t.className="tour-ring",this.#t.setAttribute("aria-hidden","true"),this.#t.style.display="none",document.body.append(this.#t),e.addEventListener("click",a=>{let o=a.target.closest("[data-tour]")?.dataset.tour;o==="next"?this.tour.next():o==="skip"?this.tour.skip():o==="stop"&&this.tour.stop()}),this.flag=new pa({labels:t,isOn:()=>this.tour.active,onToggle:()=>this.tour.active?this.tour.stop():this.onRequest()})}get active(){return this.tour.active}get step(){return this.tour.step}start(e){this.tour.start(e)}setSteps(e){this.tour.setSteps(e)}event(e,t){return this.tour.event(e,t)}stop(){this.tour.stop()}label(){this.flag.refresh()}relabel(){this.label(),this.#s()}#s(){let e=this.tour.step;if(this.pause)return this.#n(e);this.#e.hidden=!e,e?this.#e.innerHTML=xu(e,this.tour.position,this.labels()):this.#e.innerHTML="",document.documentElement.classList.toggle("tour-on",!!e),this.label(),this.#a()}#n(e){if(this.#e.hidden=!0,this.label(),!e||e.live)return this.pause.hide();let t=this.labels(),{n:i,of:s}=this.tour.position;this.pause.show({title:e.title??t.cardTitle,text:e.text,picture:e.picture,badge:t.tourStep(i,s),buttons:[{id:"next",label:e.cta??t.next,primary:!0},{id:"stop",label:t.close}],onChoice:n=>n==="next"?this.tour.next():this.tour.stop()})}#a(){if(this.#r)return;let e=()=>{this.#o(),this.#r=this.tour.active?requestAnimationFrame(e):0};e()}#o(){let e=this.tour.step,i=(e?[].concat(e.target??[]):[]).flatMap(o=>[...document.querySelectorAll(o)]).filter(o=>!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()),s=lf(i),n=s?`${s.left}|${s.top}|${s.width}|${s.height}`:"";if(n===this.#i)return;this.#i=n;let a=this.#t.style;if(!s){a.display="none";return}Object.assign(a,{display:"block",left:`${s.left}px`,top:`${s.top}px`,width:`${s.width}px`,height:`${s.height}px`})}};var cf=()=>{let r=globalThis.document?.documentElement?.dataset?.version??"";return/^\d+\.\d+\.\d+$/.test(r)?r:""},va=()=>{let r=cf();return r?`<p class="app-version">v${r}</p>`:""};var Su=ln.slice(2);function hf(r,e,t,i){r.innerHTML=`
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
          <select id="age" name="age">${Su.map(n=>`<option value="${n}">${n}</option>`).join("")}</select>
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
        ${va()}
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
    <form method="dialog"><button class="primary" data-text="close"></button></form>`,e.setAttribute("aria-labelledby","settings-title"),e.querySelector("h2").id="settings-title";let s=r.querySelector('[name="guided"]');return s.checked=_u(t),s.addEventListener("change",()=>t.set("guided",s.checked)),r.querySelector("#play").addEventListener("click",()=>{vu(t),i(s.checked)}),r.querySelector("#settings-open").addEventListener("click",()=>e.showModal()),r.querySelector("#circuit-select").replaceChildren(...Da.map(({id:n,name:a})=>new Option(a,n))),r.classList.add("overlay"),r.setAttribute("aria-labelledby","panel-title"),s}function uf(r){function e(t){let[i,s]=hn[t];return`<label class="field"><span data-text="${t}"></span>
      <input id="${t}" data-tuning="${t}" type="number" min="${i}" max="${s}" step="any">
    </label>`}r.innerHTML=`
    <h2 id="difficulty-title" data-text="difficulty"></h2>
    <div class="choices" role="group" data-label="presets">
      ${Oa.map(t=>`<button type="button" data-preset="${t}" data-text="${t}"></button>`).join("")}
    </div>
    <p id="custom-tuning" data-text="customTuning" hidden></p>
    ${e("maxSpeed")}
    <details>
      <summary data-text="advancedTuning"></summary>
      ${Object.keys(hn).filter(t=>t!=="maxSpeed").map(e).join("")}
    </details>
    <form method="dialog"><button class="primary" data-text="close"></button></form>`,document.getElementById("difficulty-open").addEventListener("click",()=>r.showModal())}var df={ui:{course:"Circuito Valle Verde",track:"Pista di Valle Verde",map:"Mappa del circuito",minimap:"Minimappa",lap:"Giro",position:"Pos.",time:"Tempo",record:"Record",speed:"Velocit\xE0",pause:"Pausa",paused:"In pausa",resume:"Riprendi",play:"Parti",restart:"Ricomincia",again:"Corri ancora",finish:"Traguardo",completed:"Tre giri completati",bestLap:"Miglior giro",backOnTrack:"Rientro in pista",go:"Via!",event:"Tipo di gara",trial:"Prova a tempo",race:"Gara rapida",controls:"Comandi",circle:"Pad \xB7 un dito",arrows:"Frecce \xB7 pedali",wheel:"Volante \xB7 pedali",left:"Sterza a sinistra",right:"Sterza a destra",gas:"Gas",brake:"Freno",circleLabel:"Trascina verso di te per accelerare, in avanti per frenare e di lato per sterzare. Il centro \xE8 neutro.",wheelLabel:"Ruota il volante per sterzare",settings:"Impostazioni",view:"Vista",fixed:"Dall\u2019alto",follow:"Inseguimento",oblique:"Inclinata",highChase:"Inseguimento alto",cockpit:"Abitacolo",selectCircuit:"Circuito",trackLabel:"Pista",lowChase:"Inseguimento basso",sensitivity:"Sensibilit\xE0 dello sterzo (%)",mirror:"Specchia i comandi",age:"Et\xE0 di chi gioca",language:"Lingua",guided:"Prima volta: guidami",close:"Chiudi",hint:"Consiglio di guida",hintText:"Rallenta prima della curva. Quando l\u2019auto torna dritta, accelera.",showcase:"Vetrina del gioco",keyboard:"Tastiera \xB7 WASD o frecce \xB7 Esc per la pausa",current:"Attuale",maximumStability:"Massima stabilit\xE0",stable:"Stabile",realistic:"Realistica",veryRealistic:"Molto realistica",difficulty:"Difficolt\xE0",presets:"Preset di guida",advancedTuning:"Regolazioni avanzate",customTuning:"Regolazioni personalizzate attive",maxSpeed:"Velocit\xE0 massima (km/h)",laneAssist:"Assistenza alla traiettoria (%)",acceleration:"Accelerazione",braking:"Forza del freno",maxTurnRate:"Velocit\xE0 massima di sterzata (rad/s)",fullSteerAt:"Soglia di sterzata piena (unit\xE0/s)",highSpeedSteerLoss:"Riduzione sterzo ad alta velocit\xE0 (%)",steeringResponse:"Risposta dello sterzo",roadGrip:"Aderenza su asfalto",grassGrip:"Aderenza sull\u2019erba",grassDrag:"Resistenza dell\u2019erba",grassSpeed:"Soglia di rallentamento sull\u2019erba (km/h)",grassOverspeed:"Resistenza extra oltre la soglia",returnDistance:"Distanza di rientro dal centro (unit\xE0)",returnDelay:"Attesa per il rientro (s)",opponentSpeed:"Ritmo rispetto al tuo livello (%)",opponentCorner:"Quanto frenano in curva gli avversari (%)",usability:"Usabilit\xE0",usab:{title:"Usabilit\xE0",size:"Grandezza della pista",smaller:"Pista pi\xF9 piccola",larger:"Pista pi\xF9 grande",fontSize:"Grandezza del testo",fontSmaller:"Testo pi\xF9 piccolo",fontLarger:"Testo pi\xF9 grande",move:"Trascina per spostare il pannello",cvd:"Modalit\xE0 daltonici",cvdHint:"La tua monoposto \xE8 blu e ha un rombo sulla minimappa.",close:"Chiudi"}},guide:{circle:"Trascina verso di te per accelerare, in avanti per frenare e di lato per sterzare. Il centro \xE8 neutro.",arrows:"All\u2019inizio ti basta tenere premuto il gas. Usa le frecce con l\u2019altro pollice per spostarti di lato.",wheel:"Ruota il volante con un pollice. Usa gas e freno con l\u2019altro, anche mentre sterzi."}};var pf={ui:{course:"Valle Verde circuit",track:"Valle Verde race track",map:"Track map",minimap:"Mini map",lap:"Lap",position:"Pos.",time:"Time",record:"Record",speed:"Speed",pause:"Pause",paused:"Paused",resume:"Resume",play:"Start",restart:"Restart",again:"Race again",finish:"Finish",completed:"Three laps completed",bestLap:"Best lap",backOnTrack:"Back on track",go:"Go!",event:"Race type",trial:"Time trial",race:"Quick race",controls:"Controls",circle:"Pad \xB7 one finger",arrows:"Arrows \xB7 pedals",wheel:"Wheel \xB7 pedals",left:"Steer left",right:"Steer right",gas:"Gas",brake:"Brake",circleLabel:"Drag toward you to accelerate, forward to brake, and sideways to steer. The center is neutral.",wheelLabel:"Turn the wheel to steer",settings:"Settings",view:"View",fixed:"Top-down",follow:"Follow",oblique:"Tilted",highChase:"High chase",cockpit:"Cockpit",selectCircuit:"Circuit",trackLabel:"Race track",lowChase:"Low chase",sensitivity:"Steering sensitivity (%)",mirror:"Mirror the controls",age:"Player age",language:"Language",guided:"First time: guide me",close:"Close",hint:"Driving tip",hintText:"Slow down before the corner. Accelerate when the car straightens out.",showcase:"Game showcase",keyboard:"Keyboard \xB7 WASD or arrows \xB7 Esc to pause",current:"Current",maximumStability:"Maximum stability",stable:"Stable",realistic:"Realistic",veryRealistic:"Very realistic",difficulty:"Difficulty",presets:"Driving presets",advancedTuning:"Advanced settings",customTuning:"Custom settings active",maxSpeed:"Top speed (km/h)",laneAssist:"Lane assistance (%)",acceleration:"Acceleration",braking:"Braking force",maxTurnRate:"Maximum turn rate (rad/s)",fullSteerAt:"Full steering threshold (units/s)",highSpeedSteerLoss:"High-speed steering reduction (%)",steeringResponse:"Steering response",roadGrip:"Asphalt grip",grassGrip:"Grass grip",grassDrag:"Grass drag",grassSpeed:"Grass slowdown threshold (km/h)",grassOverspeed:"Extra drag above the threshold",returnDistance:"Return distance from center (units)",returnDelay:"Time before returning (s)",opponentSpeed:"Pace relative to your level (%)",opponentCorner:"Opponent corner braking (%)",usability:"Accessibility",usab:{title:"Accessibility",size:"Track size",smaller:"Smaller track",larger:"Larger track",fontSize:"Text size",fontSmaller:"Smaller text",fontLarger:"Larger text",move:"Drag to move the panel",cvd:"Color vision mode",cvdHint:"Your car is blue and has a diamond on the mini map.",close:"Close"}},guide:{circle:"Drag toward you to accelerate, forward to brake, and sideways to steer. The center is neutral.",arrows:"At first, just hold the gas. Use the arrows with your other thumb to move sideways.",wheel:"Turn the wheel with one thumb. Use the other on the pedals, even while steering."}};var mf={it:{intro:"Scegli uno degli undici circuiti e guida una monoposto. Puoi provare a migliorare il tuo tempo o correre contro tre avversari del computer.",rules:[{title:"Tre giri",text:"Parti quando finisce il conto alla rovescia. Segui la pista e passa sul traguardo tre volte."},{title:"Guida con i pollici",text:"Tieni il gas o il freno con il pollice sinistro. Sterza con le frecce o il volante usando il destro. Con il pad a un dito, trascina verso di te per dare gas, in avanti per frenare e di lato per sterzare. Al centro e al rilascio il pad \xE8 neutro."},{title:"Prendi confidenza",text:"All\u2019inizio basta tenere premuto il gas per seguire la pista. Sterza per spostarti di lato. Quando rilasci lo sterzo, l\u2019auto torna dolcemente verso il centro. L\u2019assistenza cala man mano che sali di livello."},{title:"Modi di gara",text:"Nella prova a tempo guidi da solo. Nella gara rapida affronti tre monoposto che adattano il ritmo alle tue gare concluse. Dopo due sconfitte di fila, la gara successiva ha avversari pi\xF9 lenti."}],attention:[{title:"Prima di una curva",text:"Rallenta prima di sterzare. Riprendi ad accelerare quando l\u2019auto \xE8 di nuovo dritta."},{title:"Fuori pista",text:"Sull\u2019erba perdi velocit\xE0. Se ti allontani troppo, la monoposto torna in pista."},{title:"Contatti",text:"Urti contro auto, cordoli e alberi fanno perdere velocit\xE0. Tieni spazio per passare."}],faq:[{q:"Come regolo la difficolt\xE0?",a:"Apri Difficolt\xE0 prima della partenza o dalla pausa. Scegli un preset, modifica il limite in km/h e apri Regolazioni avanzate per personalizzare la guida. Attuale ripristina la difficolt\xE0 adattiva."},{q:"Come cambio visuale?",a:"Apri Impostazioni e scegli Vista. Se sei in pista, premi prima Pausa. Dall\u2019alto inquadra la pista in verticale. Inclinata e Inseguimento arretrano di poco la camera. Inseguimento alto mostra pi\xF9 pista verso la prossima curva."},{q:"Cosa vedo in Inseguimento basso?",a:"La camera segue la monoposto da dietro l\u2019alettone e mostra l\u2019orizzonte. Se il 3D \xE8 indisponibile, il gioco usa la vista in inseguimento 2D."},{q:"Cosa vedo dall\u2019abitacolo?",a:"La strada dalla posizione del pilota, con il muso e l\u2019halo della monoposto. Senza 3D si usa l\u2019inseguimento basso in 2D."},{q:"Posso giocare con la tastiera?",a:"S\xEC, usa WASD o i tasti freccia. Esc mette in pausa o riprende la gara."},{q:"Dove resta il mio record?",a:"Il miglior giro viene salvato in questo browser per ogni circuito e modo di gara."},{q:"Posso spostare il volante?",a:"S\xEC, apri le impostazioni e seleziona \xABSpecchia i comandi\xBB."}]},en:{intro:"Choose one of eleven circuits and drive a single-seater. Try to beat your best lap or race against three computer drivers.",rules:[{title:"Three laps",text:"Set off when the countdown ends. Follow the track and cross the finish line three times."},{title:"Drive with your thumbs",text:"Hold the gas or brake with your left thumb. Use the arrows or wheel to steer with your right. With the one-finger pad, drag toward you to accelerate, forward to brake, and sideways to steer. The pad is neutral at the center and when released."},{title:"Build your confidence",text:"At first, hold the gas to follow the track. Steer to move sideways. Release the steering to ease back towards the center. The assistance tapers off as you level up."},{title:"Race modes",text:"In a time trial you drive alone. In a quick race, three rivals match the pace of your completed races. After two losses in a row, they slow down for the next race."}],attention:[{title:"Before a corner",text:"Slow down before turning. Accelerate again once the car is pointing straight."},{title:"Off track",text:"Grass slows you down. If you stray too far, your car returns to the track."},{title:"Contact",text:"Bumping into other cars, kerbs or trees slows you down. Leave room to pass."}],faq:[{q:"How do I adjust difficulty?",a:"Open Difficulty from the start or pause menu. Pick a preset, change the speed limit in km/h, and use Advanced settings to tune the car. Current restores adaptive difficulty."},{q:"How do I change the camera?",a:"Open Settings and select View. Press Pause first if you\u2019re on the track. Top-down looks straight down at the track. Tilted and Follow move the camera slightly behind the car. High chase shows more of the track towards the next turn."},{q:"What does Low chase show?",a:"The camera follows the car from behind the rear wing and shows the horizon. If 3D is unavailable, the game uses the 2D chase view."},{q:"What does Cockpit show?",a:"See the track from the driver\u2019s seat, with the nose and halo in view. With 3D unavailable, the game uses the 2D Low chase view."},{q:"Can I play with the keyboard?",a:"Yes, use WASD or the arrow keys. Escape pauses or resumes the race."},{q:"Where is my record stored?",a:"Your best lap for each circuit and race mode is saved in this browser."},{q:"Can I move the wheel?",a:"Yes, open Settings and select \u201CMirror the controls\u201D."}]}};var ff=r=>String(r??"").toLowerCase().startsWith("it")?"it":"en";function gf(r){return class{constructor(t="it"){this.set(t)}set(t){this.lang=r[t]?t:"en",this.dict=r[this.lang]}get ui(){return this.dict.ui}get say(){return this.dict.say}get guide(){return this.dict.guide}time(t){let i=Math.max(0,Math.round(t));return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}num(t){let i=Number.isInteger(t)?String(t):t.toFixed(1);return this.lang==="it"?i.replace(".",","):i}percent(t){return t>0&&t<.01?"<1%":`${Math.round(t*100)}%`}reason(t){let i=this.dict.reasons[t.code];return typeof i=="function"?i(t,this):i}verdict(t){return this.dict.verdicts[t]}}}function Mu(r){let e=t=>`${r}.${t}`;return class{#e;constructor(i){try{this.#e=i??globalThis.localStorage}catch{this.#e=null}}get(i,s){try{return this.#e?.getItem(e(i))??s}catch{return s}}set(i,s){try{this.#e?.setItem(e(i),String(s))}catch{}}remove(i){try{this.#e?.removeItem(e(i))}catch{}}getJSON(i,s){try{let n=this.get(i,null);return n===null?s:JSON.parse(n)}catch{return s}}setJSON(i,s){this.set(i,JSON.stringify(s))}}}var lc=[.55,.7,.85,1],wu=3,cc=[.85,1,1.15,1.3,1.5],Eu=1,bu=r=>Math.min(cc.length-1,Math.max(0,Math.round(Number.isFinite(r)?r:Eu))),vf=r=>r&&Number.isFinite(r.x)&&Number.isFinite(r.y)?{x:r.x,y:r.y}:null,Tu=r=>Math.min(lc.length-1,Math.max(0,Math.round(Number.isFinite(r)?r:wu))),_a=class{#e;#t;#r=new Set;constructor({store:e,root:t=globalThis.document?.documentElement,defaults:i={}}={}){this.#e=e??{load:()=>({}),save:()=>{}},this.#t=t;let s=this.#e.load()??{};this.step=Tu(s.step??i.step??wu),this.fontStep=bu(s.fontStep??Eu),this.panelPos=vf(s.panelPos),this.sideCollapsed=s.sideCollapsed===!0,this.cvd=s.cvd===!0,this.zoom=typeof s.zoom=="boolean"?s.zoom:i.zoom??!1,this.apply()}get scale(){return lc[this.step]}get fontScale(){return cc[this.fontStep]}get canBiggerFont(){return this.fontStep<cc.length-1}get canSmallerFont(){return this.fontStep>0}get canBigger(){return this.step<lc.length-1}get canSmaller(){return this.step>0}bigger(){this.#i({step:Tu(this.step+1)})}smaller(){this.#i({step:Tu(this.step-1)})}biggerFont(){this.#i({fontStep:bu(this.fontStep+1)})}smallerFont(){this.#i({fontStep:bu(this.fontStep-1)})}setPanelPos(e){this.panelPos=vf(e),this.#e.save(this.toJSON())}setSideCollapsed(e){this.#i({sideCollapsed:!!e})}setCvd(e){this.#i({cvd:!!e})}setZoom(e){this.#i({zoom:!!e})}onChange(e){return this.#r.add(e),()=>this.#r.delete(e)}toJSON(){return{step:this.step,fontStep:this.fontStep,panelPos:this.panelPos,sideCollapsed:this.sideCollapsed,cvd:this.cvd,zoom:this.zoom}}apply(){let e=this.#t;e&&(e.style.setProperty("--ui-scale",String(this.scale)),e.style.setProperty("--ui-font",String(this.fontScale)),e.dataset.cvd=this.cvd?"on":"off",e.dataset.zoom=this.zoom?"on":"off")}#i(e){Object.assign(this,e),this.apply(),this.#e.save(this.toJSON()),this.#r.forEach(t=>t(this))}};var ya=class{#e;#t;#r;constructor(e,t,i){this.#e=e,this.#t=t,this.#r=i,document.addEventListener("click",s=>{s.target.closest("[data-usability]")&&this.open()}),e.addEventListener("click",s=>this.#n(s)),e.addEventListener("change",s=>this.#a(s)),e.addEventListener("keydown",s=>s.key==="Escape"&&this.close()),e.addEventListener("pointerdown",s=>this.#s(s)),addEventListener("resize",()=>this.dialogOpen&&this.#i())}get dialogOpen(){return this.#e.hasAttribute("open")}get labels(){return typeof this.#r=="function"?this.#r():this.#r}open(){this.render(),typeof this.#e.show=="function"&&!this.#e.open?this.#e.show():this.#e.setAttribute("open",""),this.#i()}#i(e=this.#t.panelPos){let t=this.#e,i=t.offsetWidth,s=t.offsetHeight,n=Math.max(0,innerWidth-i),a=Math.max(0,innerHeight-s),o=Math.min(n,Math.max(0,e?e.x:n-12)),l=Math.min(a,Math.max(0,e?e.y:a-12));return t.style.left=`${o}px`,t.style.top=`${l}px`,{x:o,y:l}}#s(e){if(!e.target.closest(".usab__handle"))return;let i=this.#e,s={x:e.clientX,y:e.clientY,left:i.offsetLeft,top:i.offsetTop},n=null,a=l=>n=this.#i({x:s.left+l.clientX-s.x,y:s.top+l.clientY-s.y}),o=()=>{removeEventListener("pointermove",a),removeEventListener("pointerup",o),removeEventListener("pointercancel",o),n&&this.#t.setPanelPos(n)};addEventListener("pointermove",a),addEventListener("pointerup",o),addEventListener("pointercancel",o),e.preventDefault()}close(){typeof this.#e.close=="function"&&this.#e.open?this.#e.close():this.#e.removeAttribute("open")}render(){let e=this.labels,t=this.#t;this.#e.innerHTML=`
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
      ${va()}`}#n(e){let t=e.target.closest("[data-u]")?.dataset.u;if(t==="bigger")this.#t.bigger();else if(t==="smaller")this.#t.smaller();else if(t==="biggerFont")this.#t.biggerFont();else if(t==="smallerFont")this.#t.smallerFont();else return t==="close"?this.close():void 0;this.render()}#a(e){let t=e.target.dataset?.u;t==="cvd"?this.#t.setCvd(e.target.checked):t==="zoom"&&this.#t.setZoom(e.target.checked)}};var Au={it:{open:"Manuale",title:"Manuale",rules:"Le regole pi\xF9 importanti",attention:"Attenzione",faq:"Domande e risposte",close:"Chiudi"},en:{open:"Manual",title:"Manual",rules:"The most important rules",attention:"Watch out",faq:"Questions and answers",close:"Close"}},xa=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function _f(r,e){let t=s=>`<li><strong>${xa(s.title)}</strong> ${xa(s.text)}</li>`,i=r.faq.map(s=>`<details class="manual__qa"><summary>${xa(s.q)}</summary><p>${xa(s.a)}</p></details>`).join("");return`
    <h2>${e.title}</h2>
    ${r.intro?`<p class="manual__intro">${xa(r.intro)}</p>`:""}
    <section><h3>${e.rules}</h3><ol class="manual__rules">${r.rules.map(t).join("")}</ol></section>
    <section class="manual__attention"><h3>${e.attention}</h3><ul>${r.attention.map(t).join("")}</ul></section>
    <section><h3>${e.faq}</h3>${i}</section>
    <button type="button" class="manual__close" data-manual-close>${e.close}</button>`}var Sa=class{#e;#t;constructor(e,t,i=()=>"it"){this.#e=e,this.manual=t,this.language=i,document.addEventListener("click",s=>{s.target.closest("[data-manual]")&&this.open()}),e.addEventListener("click",s=>{(s.target.closest("[data-manual-close]")||s.target===e)&&this.close()}),new MutationObserver(()=>this.label()).observe(document.body,{childList:!0,subtree:!0}),this.label()}get lang(){let e=this.language();return this.manual[e]?e:"it"}label(){let{open:e}=Au[this.lang];for(let t of document.querySelectorAll("[data-manual]"))t.getAttribute("aria-label")!==e&&(t.setAttribute("aria-label",e),t.title=e)}open(){this.label(),this.#e.innerHTML=_f(this.manual[this.lang],Au[this.lang]),typeof this.#e.showModal=="function"&&!this.#e.open?this.#e.showModal():this.#e.setAttribute("open",""),this.#e.scrollTop=0}close(){typeof this.#e.close=="function"&&this.#e.open?this.#e.close():this.#e.removeAttribute("open")}};var Ve=r=>document.getElementById(r),ss=Ve("track"),Qr=Ve("map"),Jt=Qr.getContext("2d"),wa=document.documentElement,zu=Ve("menu"),Mf=Ve("game-tools"),ku=Ve("settings"),D1=Mu("cordolo-gp"),pt=new D1,N1=gf({it:df,en:pf}),ut=new N1(pt.get("lang",ff(navigator.language))),bf=hf(zu,ku,pt,r=>{if(ot==="paused")return Ff();Of(r)}),Gu=Ve("controls"),is=Ve("mode"),sn=Ve("difficulty");uf(sn);var Pu=[...sn.querySelectorAll("[data-tuning]")],Tf=[...sn.querySelectorAll("[data-preset]")],yf=pt.get("driving-preset","current"),rs=Oa.includes(yf)?yf:"current",Ks=pt.getJSON("driving-overrides",{})??{},pr,hc=Ve("mirror"),mr=Ve("camera-mode"),Hu=Ve("circuit-select"),wf=Ve("circuit-field"),gi=Lc(pt.get("circuit",Na.id));Hu.value=gi.id;var{route:st}=gi,Qs=Ve("play"),Vu=Ve("restart"),Iu=Ve("pause"),Wu=Ve("event-choices"),Ef=[...Wu.querySelectorAll("button")],Af=Ve("guide"),Xu=Ve("panel-label"),gc=Ve("panel-title"),vc=Ve("result"),Kt={clock:Ve("clock"),lap:Ve("lap"),position:Ve("position"),positionBox:Ve("position-box"),best:Ve("best"),speed:Ve("speed"),speedFill:Ve("speed-fill"),countdown:Ve("countdown"),notice:Ve("notice"),dots:[...document.querySelectorAll(".lap-dots i")]},en=3,Cu=1/120,U1={lookAhead:134,portrait:[.5,.1],landscape:[.68,.49]};function nn(r,e){let t=e;try{t=localStorage.getItem(`cordolo-gp-${r}`)??e}catch{}return pt.get(r,t)}var xf=nn("mode","arrows");is.value=["circle","arrows","wheel"].includes(xf)?xf:"arrows";var Du=Fa("sensitivity",Number(nn("sensitivity","35")))??35;hc.checked=nn("mirror","false")==="true";var fr=Ve("age"),Sf=pt.get("age","5");fr.value=Su.includes(Sf)?Sf:"5";var Cr=nn("event","race")==="time"?"time":"race",ba,Pr,Ea,ju,qu,Nu,ot="menu",Cf="running",Wi=0,uc=3,dc=0,Hi=0,Zs=1,Uu=0,es=0,pc=1/0,tn=1,mc,_c=0,at,Rr,Vi=[],Ma,Yu,Js,O1=nn("camera","follow");mr.value=O1;mr.value||(mr.value="follow");var Rf=r=>({oblique:"follow",cockpit:"lowChase"})[r]??r,yc=Ac(Rf(mr.value)),ns=Cc(ss,yc),ts=Rc(st,Yi),fc=un(ns.context,{route:st,obstacles:ts}),Vt;try{Vt=sf(ss.cloneNode(!1),{route:st,dimensions:Yi,obstacles:ts,mode:mr.value})}catch(r){console.warn("Valle Verde GP: WebGL 2",r)}Vt&&ss.replaceWith(Vt.canvas);var Lf=Oc(ts),Xi=Ud({root:Gu,circle:Ve("circle"),thumb:Ve("thumb"),wheel:Ve("wheel"),wheelRim:Ve("wheel-rim")}),Lr=new _a({store:{load:()=>({...pt.getJSON("usability",{}),zoom:!1}),save:r=>pt.setJSON("usability",r)}}),Pf=new ya(Ve("usab"),Lr,()=>ut.ui.usab),xc=Ve("manual"),F1=new Sa(xc,mf,()=>ut.lang),Sc=new ma,Ta=Ve("hint"),an=new ga(Ve("tour"),{labels:()=>gu[ut.lang],pause:Sc,onChange(r,e){(r?.live||e==="stop")&&ot==="countdown"&&ed(),!r&&["stop","done"].includes(e)&&(bf.checked=!1,pt.set("guided",!1))}});function $u(){let r=Number.parseInt(fr.value,10);document.documentElement.dataset.age=r<8?"pictures":r===8?"words":"sentences"}var B1='<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M37 85V42H22l26-28 26 28H59v43z" fill="#9cdeff" stroke="#101711" stroke-width="4"/></svg>',z1='<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M23 84V57q0-24 26-24h23" fill="none" stroke="#9cdeff" stroke-width="12"/><path d="M57 15l24 18-24 18z" fill="#9cdeff"/><path d="M12 65h22v18H12z" fill="#f3a955"/></svg>';function k1(){Ea=!0,an.start([{id:"drive",title:ut.ui.controls,text:ut.guide[is.value],picture:B1},{id:"lap-complete",live:!0,await:"lap"}])}function If(){document.documentElement.lang=ut.lang;for(let r of document.querySelectorAll("[data-text]"))r.textContent=ut.ui[r.dataset.text];for(let r of document.querySelectorAll("[data-label]")){let e=ut.ui[r.dataset.label];r.setAttribute("aria-label",e),r.matches("button")&&(r.title=e)}Ju(),Af.textContent=ut.guide[is.value],F1.label(),an.label(),ot==="paused"&&(gc.textContent=ut.ui.paused,Qs.textContent=ut.ui.resume),ot==="finished"&&zf()}var Ou=Ve("language");Ou.value=ut.lang;Ou.addEventListener("change",()=>{ut.set(Ou.value),pt.set("lang",ut.lang),If()});fr.addEventListener("change",()=>{pt.set("age",fr.value),$u(),Zu()});Ve("hint-picture").innerHTML=z1;Ve("hintBtn").addEventListener("click",()=>{ot==="paused"&&(Ea=!0),Ta.open||Ta.showModal()});Ta.addEventListener("close",()=>Xi.reset());function rn(r){let e=Math.max(0,Math.floor(r*1e3));return`${Math.floor(e/6e4)}:${String(Math.floor(e/1e3)%60).padStart(2,"0")}.${String(e%1e3).padStart(3,"0")}`}function Df(r,e){return{...Pr.create(Li(st,r,e)),offTrack:0}}function Zu(r=ot==="paused"?ba:Ua(pt,fr.value)){pr=Id(r,rs,Ks,Du),Pr=xd(st,pr),Xi.configure({sensitivity:pr.values.sensitivity/100});for(let e of Pu)e.value=Number(pr.values[e.dataset.tuning].toFixed(2));for(let e of Tf)e.setAttribute("aria-pressed",String(e.dataset.preset===rs));if(Ve("custom-tuning").hidden=!Pu.some(e=>Number.isFinite(Ks[e.dataset.tuning])),(rs!=="current"||!Ve("custom-tuning").hidden)&&(Ea=!0),ot==="paused"){delete at.guidedPose;let e=at.speed?Math.min(1,Pr.tuning.maxSpeed/at.speed):1;at.speed*=e,at.vx*=e,at.vy*=e}}function Mc(r=Ua(pt,fr.value)){Zu(r);let{s:e,lane:t}=ls[0];at=Df(e,t),Vi=Cr==="race"?Md(st,Pr):[],Rr=null,Js=mc=e,yc.reset(at)}function Ju(){Ve("track-name").textContent=gi.name,(Vt?.canvas??ss).setAttribute("aria-label",[ut.ui.trackLabel,gi.name].join(" \xB7 ")),ot!=="finished"&&(Xu.textContent=gi.name)}function G1(){ot!=="menu"&&ot!=="finished"||(gi=Lc(Hu.value),st=gi.route,ts=Rc(st,Yi),fc=un(ns.context,{route:st,obstacles:ts}),Lf=Oc(ts),Vt?.setCourse({route:st,dimensions:Yi,obstacles:ts}),pt.set("circuit",gi.id),ot==="finished"&&(ot="menu",gc.textContent="PB Valle Verde GP",Qs.textContent=ut.ui.play,vc.hidden=!0),Hi=Wi=0,Ku(),Mc(),Ju())}function Ku(){for(let r of Ef)r.setAttribute("aria-pressed",String(r.dataset.event===Cr));Kt.positionBox.hidden=Cr!=="race",es=Number(nn(Pc(gi,Cr),"0"))||0,pt.set("event",Cr)}function Qu(){Xi.configure({mode:is.value,mirrored:hc.checked}),Af.textContent=ut.guide[is.value],pt.set("mode",is.value),pt.set("mirror",hc.checked)}function Nf(r){mr.value=r,yc.setMode(Rf(r)),Vt?.setMode(r),pt.set("camera",r)}function ed(r=!1){Pf.close(),zu.hidden=!0,Mf.hidden=!1,Iu.disabled=!1,Gu.hidden=r,wa.dataset.racing="",Xi.setEnabled(!r),r||Iu.focus({preventScroll:!0})}function Uf(){delete wa.dataset.racing,Mf.hidden=!0,Xi.setEnabled(!1),Gu.hidden=!0,zu.hidden=!1}function Of(r=!1){ot==="paused"&&Wi>0&&Bf("abandoned"),an.stop(),ba=Ua(pt,fr.value),Ea=!1,ju=qu=0,Nu=-1,$u(),bf.checked=pt.get("guided","false")==="true",Xi.reset(),Mc(ba),Ma=Cr==="race"?Td(pt,fr.value,gi.id,rs):null,Ma&&Ed(st,pr,Ma,en,Vi),Yu=!r,ot="countdown",uc=3,dc=Wi=Hi=Uu=_c=0,Zs=1,tn=1,pc=1/0,Kt.notice.textContent="",ed(r),r&&k1()}function bc(){ot!=="running"&&ot!=="countdown"||(Cf=ot,ot="paused",Sc.open&&an.stop(),Uf(),Kt.countdown.textContent="",Kt.notice.textContent="",Xu.textContent=gi.name,gc.textContent=ut.ui.paused,vc.hidden=!0,Wu.hidden=wf.hidden=!0,Ve("age-field").hidden=Ve("guided-field").hidden=!0,Qs.textContent=ut.ui.resume,Vu.hidden=!1,Qs.focus({preventScroll:!0}))}function Ff(){ot=Cf,ed()}function Bf(r){ba.record({outcome:r,assisted:Ea}),pt.setJSON(`progress-${fr.value}`,ba.toJSON())}function H1(){if(Ma){let r=st.length*en;tn=1+Vi.filter(e=>e.s>=r).length,wd(pt,Ma,{position:tn,relativePace:r/(Wi*Pr.tuning.maxSpeed),learnPace:Yu})}Bf(Ld({returns:ju,offRoadSeconds:qu,seconds:Wi,trackLength:st.length*en,maxSpeed:Pr.tuning.maxSpeed})),an.stop(),ot="finished",Uf(),vc.hidden=!1,Wu.hidden=wf.hidden=!1,Ve("age-field").hidden=Ve("guided-field").hidden=!1,Vu.hidden=!0,zf(),Qs.focus({preventScroll:!0})}function zf(){Xu.textContent=ut.ui.completed,gc.textContent=ut.ui.finish;let r=Vi.length?`${ut.ui.position} ${tn} / 4 \xB7 `:"";vc.textContent=`${r}${ut.ui.time} ${rn(Wi)} \xB7 ${ut.ui.bestLap} ${rn(pc)}`,Qs.textContent=ut.ui.again}window.addEventListener("keydown",r=>{r.repeat||r.altKey||r.ctrlKey||r.metaKey||r.defaultPrevented||ku.open||sn.open||xc.open||Ta.open||Pf.dialogOpen||r.code==="Escape"&&(ot==="paused"?Ff():bc())});window.addEventListener("blur",bc);document.addEventListener("visibilitychange",()=>{document.hidden&&bc()});for(let r of["contextmenu","selectstart","dragstart","gesturestart","gesturechange","gestureend"])document.addEventListener(r,e=>{wa.hasAttribute("data-racing")&&e.preventDefault()},{passive:!1});document.addEventListener("wheel",r=>{r.ctrlKey&&wa.hasAttribute("data-racing")&&r.preventDefault()},{passive:!1});Vu.addEventListener("click",()=>Of());xc.addEventListener("close",()=>Xi.reset());Iu.addEventListener("click",bc);is.addEventListener("change",Qu);hc.addEventListener("change",Qu);function kf(){ot==="paused"&&(Yu=!1),pt.set("driving-preset",rs),pt.setJSON("driving-overrides",Ks),Zu()}for(let r of Tf)r.addEventListener("click",()=>{rs=r.dataset.preset,Ks={},rs==="current"&&(Du=35,pt.set("sensitivity",Du)),kf()});for(let r of Pu)r.addEventListener("change",()=>{let e=r.dataset.tuning,t=Fa(e,r.valueAsNumber);t===void 0?delete Ks[e]:Ks[e]=t,kf()});sn.addEventListener("close",()=>Xi.reset());Hu.addEventListener("change",G1);mr.addEventListener("change",()=>Nf(mr.value));for(let r of Ef)r.addEventListener("click",()=>{Cr=r.dataset.event,Ku(),ot==="menu"&&Mc()});function Fu(r){Kt.notice.textContent=r,_c=2.2}function V1(r,e){let t=Qt(r/st.length*Ut,Js/st.length*Ut)/Ut*st.length;Math.abs(t)<70&&(mc+=t);let i=s=>t>0&&t<70&&as(s-Js,st.length)<=t;if(e&&Zs<4&&i(st.length*Zs/4)&&Zs++,e&&Zs===4&&i(0)){Hi++,an.event("lap"),Zs=1;let s=Wi-Uu;Uu=Wi,pc=Math.min(pc,s),!es||s<es?(es=s,pt.set(Pc(gi,Cr),es),Fu(`${ut.ui.record} \xB7 ${rn(s)}`)):Fu(`${ut.ui.lap} ${Hi} \xB7 ${rn(s)}`)}Js=r}function W1(r){let e=ot==="countdown"||ot==="running",t=Sc.open||Ta.open||xc.open||ku.open||sn.open;if(Xi.setEnabled(e&&!t),t)return;if(ot==="countdown"){uc-=r,uc<=0&&(ot="running",dc=.75);return}if(ot!=="running")return;Wi+=r,dc-=r,_c-=r;let i=st.project(at.x,at.y);i.onRoad||(qu+=r),Pr.advance(at,Xi.read(),r,i,_d(i,pr.grass)),bd(st,Vi,pr.opponents,r),Rr&&(Rr.remaining-=r/.28);let s=Lf.resolve(at,Vi);s&&!(Rr?.remaining>0)&&(Rr={...s,remaining:1});let n=st.project(at.x,at.y);n.distance>pr.values.returnDistance?at.offTrack+=r:at.offTrack=0,at.offTrack>pr.values.returnDelay?(at=Df(n.s,0),mc+=Qt(n.s/st.length*Ut,Js/st.length*Ut)/Ut*st.length,Js=n.s,ju++,Fu(ut.ui.backOnTrack)):V1(n.s,n.distance<st.halfWidth+2),tn=1+Vi.filter(a=>a.s>mc).length,Hi===en&&H1()}function X1(){Jt.clearRect(0,0,Qr.width,Qr.height);let r=Math.min((Qr.width-16)/Yi.width,(Qr.height-16)/Yi.height);Jt.save(),Jt.translate((Qr.width-Yi.width*r)/2,(Qr.height-Yi.height*r)/2),Jt.scale(r,r),Jt.lineJoin="round",Jt.lineWidth=41,Jt.strokeStyle="#7b8a78",Jt.stroke(fc.road);let e=st.sample(0);Jt.fillStyle="#fff",Jt.fillRect(e.x-26,e.y-26,52,52),Vi.forEach((t,i)=>{Jt.fillStyle=$s(i+1,Lr.cvd),ac(Jt,t.x,t.y,30,i+1)}),Jt.fillStyle=$s(0,Lr.cvd),ac(Jt,at.x,at.y,42,0),Jt.restore()}function j1(){Kt.clock.textContent=rn(Wi),Kt.lap.textContent=`${Math.min(Hi+1,en)} / ${en}`,Kt.position.textContent=`${tn} / 4`,Kt.best.textContent=es?rn(es):"\u2014",Kt.speed.textContent=String(Math.round(at.speed*hs)).padStart(3,"0"),Nu!==Hi&&(Nu=Hi,Kt.dots.forEach((t,i)=>{t.classList.toggle("passed",i<Hi),t.classList.toggle("current",i===Hi)})),Kt.speedFill.style.width=`${at.speed/Pr.tuning.maxSpeed*100}%`;let r=wa.dataset.age==="pictures",e="";if(ot==="countdown"&&!Sc.open){let t=Math.max(1,Math.ceil(uc));e=r?"\u25CF".repeat(t):String(t)}else ot==="running"&&dc>0&&(e=r?"\u25B6":ut.ui.go);Kt.countdown.textContent=e,_c<=0&&Kt.notice.textContent&&(Kt.notice.textContent="")}function q1(r){fc.drawGround(r),Vi.forEach((e,t)=>mu(ns.context,e,t+1,Lr.cvd)),mu(ns.context,at,0,Lr.cvd),Rr?.remaining>0&&fc.drawImpact(Rr)}function Y1(r){let e=at,t={...U1,scale:Lr.scale};if(ot!=="menu"){let i=st.project(at.x,at.y),s=Li(st,i.s),n=ct((i.distance-st.halfWidth*.6)/st.halfWidth,0,1),a=o=>{let l=st.sample(i.s+o);return{x:l.x+(at.x-s.x)*n,y:l.y+(at.y-s.y)*n,angle:l.angle}};e={...s,speed:at.speed},t={scale:Lr.scale,roadWidth:st.halfWidth*2,lookAt:a}}Vt?Vt.render({player:at,opponents:Vi,target:e,framing:t,impact:Rr,cvd:Lr.cvd}):ns.render(e,r,q1,t),X1(),j1()}$u();If();Ku();Qu();Nf(mr.value);Mc();var Bu=new ResizeObserver(()=>{Vt?Vt.resize():ns.resize()});Bu.observe(Vt?.canvas??ss);Vt&&Vt.canvas.addEventListener("webglcontextlost",()=>{Bu.unobserve(Vt.canvas),Vt.canvas.replaceWith(ss),Vt=void 0,Ju(),yc.reset(at),ns.resize(),Bu.observe(ss)},{once:!0});var Ru,Lu=0;function Gf(r){let e=Ru===void 0?0:Math.min(.065,(r-Ru)/1e3);for(Ru=r,Lu+=e;Lu>=Cu;)W1(Cu),Lu-=Cu;Y1(e),requestAnimationFrame(Gf)}requestAnimationFrame(Gf);"serviceWorker"in navigator&&location.protocol.startsWith("http")&&!location.pathname.endsWith("/cordolo-gp.html")&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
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
