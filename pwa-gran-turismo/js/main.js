(()=>{var bf=["clear","heat","rain","fog","snow"],tu=(r,e)=>(r%e+e)%e;function la(r){let e=r.getContext("2d"),t=r.ownerDocument.defaultView.matchMedia("(prefers-reduced-motion: reduce)"),i=Array.from({length:170},()=>({x:Math.random(),y:Math.random(),depth:Math.random(),phase:Math.random()*Math.PI*2})),s,n,a,o=0,l=!1,c=new ResizeObserver(()=>{s&&p()});c.observe(r),t.addEventListener("change",g);function h(x,M,y,w){let T=e.createRadialGradient(x,M,0,x,M,y);T.addColorStop(0,w),T.addColorStop(1,"transparent"),e.fillStyle=T,e.fillRect(x-y,M-y,y*2,y*2)}function p(){let x=r.clientWidth,M=r.clientHeight;if(!e||!x||!M)return;let y=Math.min(r.ownerDocument.defaultView.devicePixelRatio||1,1.5),w=Math.round(x*y),T=Math.round(M*y);if(r.width!==w&&(r.width=w),r.height!==T&&(r.height=T),e.setTransform(y,0,0,y,0,0),e.clearRect(0,0,x+1,M+1),s==="clear"||s==="heat"){let R=x*(.83+.055*Math.sin(o*.16)),E=M*(.08+.024*Math.cos(o*.22)),I=Math.min(x,M);h(R,E,I*.72,s==="heat"?"#ffd28553":"#ffe7b44d"),h(R,E,I*.22,"#fff3ce64");return}if(s==="fog"){let R=Math.max(x,M)*.64;for(let E=0;E<4;E++){let I=x*(.5+.52*Math.sin(o*(.1+E*.018)+E*1.8));h(I,M*(.17+E*.13),R,"#d3e2e847")}return}let v=s==="rain",_=Math.min(i.length,Math.round(35+x*M/6800)),L=Math.sin(o*.6)*12;for(let R=0;R<_;R++){let{x:E,y:I,depth:U,phase:D}=i[R],z=v?360+U*680:22+U*65,H=v?80+U*102:12+U*22,j=v?0:Math.sin(o*1.5+D)*(8+U*16),Q=tu(E*x+o*H+j,x+50)-25,X=tu(I*M+o*z,M+52)-26;if(e.globalAlpha=v?.19+U*.34:.37+U*.51,e.beginPath(),v){let q=8+U*18;e.moveTo(Q,X),e.lineTo(Q+q*(H+L)/z,X+q),e.lineWidth=.65+U*.8,e.strokeStyle="#d4eaff",e.stroke()}else{let q=.75+U*2.45;e.ellipse(Q,X,q,q*.78,D,0,Math.PI*2),e.fillStyle="#f3faff",e.fill()}}e.globalAlpha=1}function u(x){!l||!s||(a!==void 0&&(o+=Math.min(.05,(x-a)/1e3)),a=x,p(),n=requestAnimationFrame(u))}function d(){cancelAnimationFrame(n),n=void 0,a=void 0}function g(){d(),l&&e&&s&&!t.matches&&(n=requestAnimationFrame(u))}function S(){l=!1,d()}function m(){l=!0,g()}function f(x){S(),s=bf.includes(x)?x:void 0,r.hidden=!s,o=0,s&&(p(),m())}return{setCondition:f,play:m,stop:S,destroy(){f(null),c.disconnect(),t.removeEventListener("change",g)}}}var Ou=0,yc=1,Uu=2;var Nn=1,Fu=2,Fs=3,br=0,$t=1,Wt=2,Yr=0,Bs=1,Sc=2,Mc=3,_c=4,Bu=5;var Jr=100,zu=101,Hu=102,ku=103,Gu=104,Vu=200,Wu=201,ju=202,Xu=203,bc=204,Ac=205,qu=206,Ku=207,Yu=208,Ju=209,Zu=210,Qu=211,$u=212,ed=213,td=214,Fa=0,Ba=1,za=2,As=3,Ha=4,ka=5,Ga=6,Va=7,Tc=0,id=1,rd=2,Oi=0,wc=1,Ec=2,Pc=3,Zr=4,Rc=5,Cc=6,Lc=7;var Ic=300,Qr=301,zs=302,Hs=303,Po=304,Wa=1e3,Ci=1001,ja=1002,Ot=1003,sd=1004;var On=1005;var Qt=1006,Ro=1007;var ir=1008;var ri=1009,Dc=1010,Nc=1011,ks=1012,Co=1013,Ai=1014,gi=1015,Ti=1016,Lo=1017,Io=1018,$r=1020,Oc=35902,Uc=35899,Fc=1021,Bc=1022,wi=1023,Ji=1026,rr=1027,Do=1028,No=1029,Ar=1030,Oo=1031;var Uo=1033,Un=33776,Fn=33777,Bn=33778,zn=33779,Fo=35840,Bo=35841,zo=35842,Ho=35843,ko=36196,Go=37492,Vo=37496,Wo=37488,jo=37489,Hn=37490,Xo=37491,qo=37808,Ko=37809,Yo=37810,Jo=37811,Zo=37812,Qo=37813,$o=37814,el=37815,tl=37816,il=37817,rl=37818,sl=37819,nl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,kn=36285,dl=36286;var an=2300,Xa=2301,Oa=2302,lc=2303,cc=2400,hc=2401,uc=2402;var nd=3200;var pl=0,ad=1,sr="",Jt="srgb",on="srgb-linear",ln="linear",ct="srgb";var Ua=7680;var od=519,ld=512,cd=513,hd=514,zc=515,ud=516,dd=517,Hc=518,kc=519,pd=35044;var Gc="300 es",di=2e3,Ts=2001;function Af(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Tf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function cn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function fd(){let r=cn("canvas");return r.style.display="block",r}var iu={},ws=null;function Vc(...r){let e="THREE."+r.shift();ws?ws("log",e,...r):console.log(e,...r)}function md(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Je(...r){r=md(r);let e="THREE."+r.shift();if(ws)ws("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Qe(...r){r=md(r);let e="THREE."+r.shift();if(ws)ws("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Hr(...r){let e=r.join(" ");e in iu||(iu[e]=!0,Je(...r))}function gd(r,e,t){return new Promise(function(i,s){function n(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}var vd={[Fa]:Fa,[za]:Ga,[Ha]:Ha,[As]:ka,[Ba]:Ba,[Ga]:za,[Va]:Va,[ka]:As},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let n=s.indexOf(t);n!==-1&&s.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let n=0,a=s.length;n<a;n++)s[n].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,_s=Math.PI/180,Es=180/Math.PI;function es(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[r&255]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function tt(r,e,t){return Math.max(e,Math.min(t,r))}function Wc(r,e){return(r%e+e)%e}function wf(r,e,t,i,s){return i+(r-e)*(s-i)/(t-e)}function Ef(r,e,t){return r!==e?(t-r)/(e-r):0}function rn(r,e,t){return(1-t)*r+t*e}function Pf(r,e,t,i){return rn(r,e,1-Math.exp(-t*i))}function Rf(r,e=1){return e-Math.abs(Wc(r,e*2)-e)}function Cf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Lf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function If(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Df(r,e){return r+Math.random()*(e-r)}function Nf(r){return r*(.5-Math.random())}function Of(r){r!==void 0&&(ru=r);let e=ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uf(r){return r*_s}function Ff(r){return r*Es}function Bf(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function zf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function jc(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Hf(r,e,t,i,s){let n=Math.cos,a=Math.sin,o=n(t/2),l=a(t/2),c=n((e+i)/2),h=a((e+i)/2),p=n((e-i)/2),u=a((e-i)/2),d=n((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":r.set(o*h,l*p,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*p,o*c);break;case"ZXZ":r.set(l*p,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*d,o*h,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(r,e){if(e.constructor===Float32Array)return r;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function yd(r,e){if(e.constructor===Float32Array)return r;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var hi={DEG2RAD:_s,RAD2DEG:Es,generateUUID:es,clamp:tt,euclideanModulo:Wc,mapLinear:wf,inverseLerp:Ef,lerp:rn,damp:Pf,pingpong:Rf,smoothstep:Cf,smootherstep:Lf,randInt:If,randFloat:Df,randFloatSpread:Nf,seededRandom:Of,degToRad:Uf,radToDeg:Ff,isPowerOfTwo:Bf,ceilPowerOfTwo:zf,floorPowerOfTwo:jc,setQuaternionFromProperEuler:Hf,normalize:yd,denormalize:xd},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*s+e.x,this.y=n*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,n,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],u=n[a+0],d=n[a+1],g=n[a+2],S=n[a+3];if(p!==S||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+p*S;m<0&&(u=-u,d=-d,g=-g,S=-S,m=-m);let f=1-o;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);f=Math.sin(f*x)/M,o=Math.sin(o*x)/M,l=l*f+u*o,c=c*f+d*o,h=h*f+g*o,p=p*f+S*o}else{l=l*f+u*o,c=c*f+d*o,h=h*f+g*o,p=p*f+S*o;let x=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=x,c*=x,h*=x,p*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,n,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=n[a],u=n[a+1],d=n[a+2],g=n[a+3];return e[t]=o*g+h*p+l*d-c*u,e[t+1]=l*g+h*u+c*p-o*d,e[t+2]=c*g+h*d+o*u-l*p,e[t+3]=h*g-o*p-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,n=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(n/2),u=l(i/2),d=l(s/2),g=l(n/2);switch(a){case"XYZ":this._x=u*h*p+c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p-u*d*g;break;case"YXZ":this._x=u*h*p+c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p+u*d*g;break;case"ZXY":this._x=u*h*p-c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p-u*d*g;break;case"ZYX":this._x=u*h*p-c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p+u*d*g;break;case"YZX":this._x=u*h*p+c*d*g,this._y=c*d*p+u*h*g,this._z=c*h*g-u*d*p,this._w=c*h*p-u*d*g;break;case"XZY":this._x=u*h*p-c*d*g,this._y=c*d*p-u*h*g,this._z=c*h*g+u*d*p,this._w=c*h*p+u*d*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],n=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(n-c)*d,this._z=(a-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(n+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(n-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(a-s)/d,this._x=(n+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,n=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-n*l,this._y=s*h+a*l+n*o-i*c,this._z=n*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-n*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,n=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,n=-n,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+n*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+n*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*s,this.y=n[1]*t+n[4]*i+n[7]*s,this.z=n[2]*t+n[5]*i+n[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*s+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*s+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*s+n[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,n=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-n*s),p=2*(n*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-n*p,this.z=s+l*p+n*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*s,this.y=n[1]*t+n[5]*i+n[9]*s,this.z=n[2]*t+n[6]*i+n[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,n=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-n*o,this.y=n*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new C,su=new pi,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,n,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,o,l,c)}set(e,t,i,s,n,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=n,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],d=i[5],g=i[8],S=s[0],m=s[3],f=s[6],x=s[1],M=s[4],y=s[7],w=s[2],T=s[5],v=s[8];return n[0]=a*S+o*x+l*w,n[3]=a*m+o*M+l*T,n[6]=a*f+o*y+l*v,n[1]=c*S+h*x+p*w,n[4]=c*m+h*M+p*T,n[7]=c*f+h*y+p*v,n[2]=u*S+d*x+g*w,n[5]=u*m+d*M+g*T,n[8]=u*f+d*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*n*h+i*o*l+s*n*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*n,d=c*n-a*l,g=t*p+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=p*S,e[1]=(s*c-h*i)*S,e[2]=(o*i-s*a)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*n-o*t)*S,e[6]=d*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*n)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,n,a,o){let l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zl=new $e,nu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kf(){let r={enabled:!0,workingColorSpace:on,spaces:{},convert:function(s,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===ct&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sr?ln:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[on]:{primaries:e,whitePoint:i,transfer:ln,toXYZ:nu,fromXYZ:au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:nu,fromXYZ:au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),r}var st=kf();function Yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function bs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ls,qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ls===void 0&&(ls=cn("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),n=s.data;for(let a=0;a<n.length;a++)n[a]=Yi(n[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gf=0,Ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?n.push(Hl(s[a].image)):n.push(Hl(s[a]))}else n=Hl(s);i.url=n}return t||(e.images[this.uuid]=i),i}};function Hl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Vf=0,kl=new C,Zt=class r extends Ii{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Ci,s=Ci,n=Qt,a=ir,o=wi,l=ri,c=r.DEFAULT_ANISOTROPY,h=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=es(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=Ic,Zt.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,n,a=e.elements,o=a[0],l=a[4],c=a[8],h=a[1],p=a[5],u=a[9],d=a[2],g=a[6],S=a[10];if(Math.abs(l-h)<.01&&Math.abs(c-d)<.01&&Math.abs(u-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(o+p+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let f=(o+1)/2,x=(p+1)/2,M=(S+1)/2,y=(l+h)/4,w=(c+d)/4,T=(u+g)/4;return f>x&&f>M?f<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(f),s=y/i,n=w/i):x>M?x<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(x),i=y/s,n=T/s):M<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(M),i=w/n,s=T/n),this.set(i,s,n,t),this}let m=Math.sqrt((g-u)*(g-u)+(c-d)*(c-d)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(g-u)/m,this.y=(c-d)/m,this.z=(h-l)/m,this.w=Math.acos((o+p+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=i.count;for(let n=0;n<s;n++)this.textures[n]=new Zt({width:e,height:t,depth:i.depth}),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,n=this.textures.length;s<n;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Ka{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hn=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,n,a,o,l,c,h,p,u,d,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,o,l,c,h,p,u,d,g,S,m)}set(e,t,i,s,n,a,o,l,c,h,p,u,d,g,S,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=n,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=g,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),n=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,n=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(n),p=Math.sin(n);if(e.order==="XYZ"){let u=a*h,d=a*p,g=o*h,S=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=d+g*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*p,g=c*h,S=c*p;t[0]=u+S*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*p,g=c*h,S=c*p;t[0]=u-S*o,t[4]=-a*p,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*p,g=o*h,S=o*p;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+S,t[1]=l*p,t[5]=S*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=S-u*p,t[8]=g*p+d,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*p+g,t[10]=u-S*p}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+S,t[5]=a*h,t[9]=d*p-g,t[2]=g*p-d,t[6]=o*h,t[10]=S*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wf,e,jf)}lookAt(e,t,i){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),ur.crossVectors(i,si),ur.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ur.crossVectors(i,si)),ur.normalize(),ca.crossVectors(si,ur),s[0]=ur.x,s[4]=ca.x,s[8]=si.x,s[1]=ur.y,s[5]=ca.y,s[9]=si.y,s[2]=ur.z,s[6]=ca.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],d=i[13],g=i[2],S=i[6],m=i[10],f=i[14],x=i[3],M=i[7],y=i[11],w=i[15],T=s[0],v=s[4],_=s[8],L=s[12],R=s[1],E=s[5],I=s[9],U=s[13],D=s[2],z=s[6],H=s[10],j=s[14],Q=s[3],X=s[7],q=s[11],ee=s[15];return n[0]=a*T+o*R+l*D+c*Q,n[4]=a*v+o*E+l*z+c*X,n[8]=a*_+o*I+l*H+c*q,n[12]=a*L+o*U+l*j+c*ee,n[1]=h*T+p*R+u*D+d*Q,n[5]=h*v+p*E+u*z+d*X,n[9]=h*_+p*I+u*H+d*q,n[13]=h*L+p*U+u*j+d*ee,n[2]=g*T+S*R+m*D+f*Q,n[6]=g*v+S*E+m*z+f*X,n[10]=g*_+S*I+m*H+f*q,n[14]=g*L+S*U+m*j+f*ee,n[3]=x*T+M*R+y*D+w*Q,n[7]=x*v+M*E+y*z+w*X,n[11]=x*_+M*I+y*H+w*q,n[15]=x*L+M*U+y*j+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],d=e[14],g=e[3],S=e[7],m=e[11],f=e[15],x=l*d-c*u,M=o*d-c*p,y=o*u-l*p,w=a*d-c*h,T=a*u-l*h,v=a*p-o*h;return t*(S*x-m*M+f*y)-i*(g*x-m*w+f*T)+s*(g*M-S*w+f*v)-n*(g*y-S*T+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(n*h-o*l)+s*(n*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],d=e[11],g=e[12],S=e[13],m=e[14],f=e[15],x=t*o-i*a,M=t*l-s*a,y=t*c-n*a,w=i*l-s*o,T=i*c-n*o,v=s*c-n*l,_=h*S-p*g,L=h*m-u*g,R=h*f-d*g,E=p*m-u*S,I=p*f-d*S,U=u*f-d*m,D=x*U-M*I+y*E+w*R-T*L+v*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return e[0]=(o*U-l*I+c*E)*z,e[1]=(s*I-i*U-n*E)*z,e[2]=(S*v-m*T+f*w)*z,e[3]=(u*T-p*v-d*w)*z,e[4]=(l*R-a*U-c*L)*z,e[5]=(t*U-s*R+n*L)*z,e[6]=(m*y-g*v-f*M)*z,e[7]=(h*v-u*y+d*M)*z,e[8]=(a*I-o*R+c*_)*z,e[9]=(i*R-t*I-n*_)*z,e[10]=(g*T-S*y+f*x)*z,e[11]=(p*y-h*T-d*x)*z,e[12]=(o*L-a*E-l*_)*z,e[13]=(t*E-i*L+s*_)*z,e[14]=(S*M-g*w-m*x)*z,e[15]=(h*w-p*M+u*x)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,n=e.z;return t[0]*=i,t[4]*=s,t[8]*=n,t[1]*=i,t[5]*=s,t[9]*=n,t[2]*=i,t[6]*=s,t[10]*=n,t[3]*=i,t[7]*=s,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),n=1-i,a=e.x,o=e.y,l=e.z,c=n*a,h=n*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,n*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,n,a){return this.set(1,i,n,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,n=t._x,a=t._y,o=t._z,l=t._w,c=n+n,h=a+a,p=o+o,u=n*c,d=n*h,g=n*p,S=a*h,m=a*p,f=o*p,x=l*c,M=l*h,y=l*p,w=i.x,T=i.y,v=i.z;return s[0]=(1-(S+f))*w,s[1]=(d+y)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(u+f))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+M)*v,s[9]=(m-x)*v,s[10]=(1-(u+S))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();n<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,p=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=p,xi.elements[9]*=p,xi.elements[10]*=p,t.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,n,a,o=di,l=!1){let c=this.elements,h=2*n/(t-e),p=2*n/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),g,S;if(l)g=n/(a-n),S=a*n/(a-n);else if(o===di)g=-(a+n)/(a-n),S=-2*a*n/(a-n);else if(o===Ts)g=-a/(a-n),S=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,n,a,o=di,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),g,S;if(l)g=1/(a-n),S=a/(a-n);else if(o===di)g=-2/(a-n),S=-(a+n)/(a-n);else if(o===Ts)g=-1/(a-n),S=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cs=new C,xi=new et,Wf=new C(0,0,0),jf=new C(1,1,1),ur=new C,ca=new C,si=new C,ou=new et,lu=new pi,Zi=class r{constructor(e=0,t=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,n=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-tt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var un=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xf=0,cu=new C,hs=new pi,Vi=new et,ha=new C,Ys=new C,qf=new C,Kf=new pi,hu=new C(1,0,0),uu=new C(0,1,0),du=new C(0,0,1),pu={type:"added"},Yf={type:"removed"},us={type:"childadded",child:null},Gl={type:"childremoved",child:null},Nt=class r extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new Zi,i=new pi,s=new C(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new $e}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new un,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(uu,e)}rotateZ(e){return this.rotateOnAxis(du,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(uu,e)}translateZ(e){return this.translateOnAxis(du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ha.copy(e):ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ys,ha,this.up):Vi.lookAt(ha,Ys,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Vi),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),us.child=e,this.dispatchEvent(us),us.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yf),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let n=this.children[i].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let n=0,a=s.length;n<a;n++)s[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,qf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,n=this.matrix.elements;n[12]+=t-n[0]*t-n[4]*i-n[8]*s,n[13]+=i-n[1]*t-n[5]*i-n[9]*s,n[14]+=s-n[2]*t-n[6]*i-n[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];n(e.shapes,p)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(e.materials,this.material[l]));s.material=o}else s.material=n(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(n(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new C(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jf={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,n=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),f=this._getHandJoint(c,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&n!==null&&(s=n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Vl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Wc(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Vl(a,n,e+1/3),this.g=Vl(a,n,e),this.b=Vl(a,n,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function i(n){n!==void 0&&parseFloat(n)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,t);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=s[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Sd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return st.workingToColorSpace(Gt.copy(this),e),Math.round(tt(Gt.r*255,0,255))*65536+Math.round(tt(Gt.g*255,0,255))*256+Math.round(tt(Gt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Gt.copy(this),t);let i=Gt.r,s=Gt.g,n=Gt.b,a=Math.max(i,s,n),o=Math.min(i,s,n),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-n)/p+(s<n?6:0);break;case s:l=(n-i)/p+2;break;case n:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Jt){st.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,s=Gt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(ua);let i=rn(dr.h,ua.h,t),s=rn(dr.s,ua.s,t),n=rn(dr.l,ua.l,t);return this.setHSL(i,s,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*s,this.g=n[1]*t+n[4]*i+n[7]*s,this.b=n[2]*t+n[5]*i+n[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new We;We.NAMES=Sd;var dn=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},kr=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gr=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new C,Wi=new C,Wl=new C,ji=new C,ds=new C,ps=new C,fu=new C,jl=new C,Xl=new C,ql=new C,Kl=new ht,Yl=new ht,Jl=new ht,Ki=class r{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yi.subVectors(e,t),s.cross(yi);let n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(e,t,i,s,n){yi.subVectors(s,t),Wi.subVectors(i,t),Wl.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(Wi),l=yi.dot(Wl),c=Wi.dot(Wi),h=Wi.dot(Wl),p=a*c-o*o;if(p===0)return n.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return n.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,n,a,o,l){return this.getBarycoord(e,t,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,i,s,n,a){return Kl.setScalar(0),Yl.setScalar(0),Jl.setScalar(0),Kl.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,i),Jl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kl,n.x),a.addScaledVector(Yl,n.y),a.addScaledVector(Jl,n.z),a}static isFrontFacing(e,t,i,s){return yi.subVectors(i,t),Wi.subVectors(e,t),yi.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),yi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,n){return r.getInterpolation(e,this.a,this.b,this.c,t,i,s,n)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,n=this.c,a,o;ds.subVectors(s,i),ps.subVectors(n,i),jl.subVectors(e,i);let l=ds.dot(jl),c=ps.dot(jl);if(l<=0&&c<=0)return t.copy(i);Xl.subVectors(e,s);let h=ds.dot(Xl),p=ps.dot(Xl);if(h>=0&&p<=h)return t.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ds,a);ql.subVectors(e,n);let d=ds.dot(ql),g=ps.dot(ql);if(g>=0&&d<=g)return t.copy(n);let S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ps,o);let m=h*g-d*p;if(m<=0&&p-h>=0&&d-g>=0)return fu.subVectors(n,s),o=(p-h)/(p-h+(d-g)),t.copy(s).addScaledVector(fu,o);let f=1/(m+S+u);return a=S*f,o=u*f,t.copy(i).addScaledVector(ds,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=n.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(n,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),da.copy(i.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let s=e.children;for(let n=0,a=s.length;n<a;n++)this.expandByObject(s[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),pa.subVectors(this.max,Js),fs.subVectors(e.a,Js),ms.subVectors(e.b,Js),gs.subVectors(e.c,Js),pr.subVectors(ms,fs),fr.subVectors(gs,ms),Ur.subVectors(fs,gs);let t=[0,-pr.z,pr.y,0,-fr.z,fr.y,0,-Ur.z,Ur.y,pr.z,0,-pr.x,fr.z,0,-fr.x,Ur.z,0,-Ur.x,-pr.y,pr.x,0,-fr.y,fr.x,0,-Ur.y,Ur.x,0];return!Zl(t,fs,ms,gs,pa)||(t=[1,0,0,0,1,0,0,0,1],!Zl(t,fs,ms,gs,pa))?!1:(fa.crossVectors(pr,fr),t=[fa.x,fa.y,fa.z],Zl(t,fs,ms,gs,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new C,new C,new C,new C,new C,new C,new C,new C],Si=new C,da=new ii,fs=new C,ms=new C,gs=new C,pr=new C,fr=new C,Ur=new C,Js=new C,pa=new C,fa=new C,Fr=new C;function Zl(r,e,t,i,s){for(let n=0,a=r.length-3;n<=a;n+=3){Fr.fromArray(r,n);let o=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),h=i.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var M1=Zf();function Zf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let n=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:n,exponentTable:a,offsetTable:o}}var Ct=new C,ma=new ne,Qf=0,_i=class extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pd,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=e!==void 0?Xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.array)}};var pn=class extends _i{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fn=class extends _i{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends _i{constructor(e,t,i){super(new Float32Array(e),t,i)}},$f=new ii,Zs=new C,Ql=new C,fi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$f.setFromPoints(e).getCenter(i);let s=0;for(let n=0,a=e.length;n<a;n++)s=Math.max(s,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Ql)),this.expandByPoint(Zs.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},em=0,ui=new et,$l=new Nt,vs=new C,ni=new ii,Qs=new ii,Dt=new C,ut=class r extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?fn:pn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new $e().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,n=e.length;s<n;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let n=e[s];t.setXYZ(s,n.x,n.y,n.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let n=t[i];ni.setFromBufferAttribute(n),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let o=t[n];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(ni.min,Qs.min),ni.expandByPoint(Dt),Dt.addVectors(ni.max,Qs.max),ni.expandByPoint(Dt)):(ni.expandByPoint(Qs.min),ni.expandByPoint(Qs.max))}ni.getCenter(i);let s=0;for(let n=0,a=e.count;n<a;n++)Dt.fromBufferAttribute(e,n),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let n=0,a=t.length;n<a;n++){let o=t[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Dt.add(vs)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,n=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _i(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new C,l[L]=new C;let h=new C,p=new C,u=new C,d=new ne,g=new ne,S=new ne,m=new C,f=new C;function x(L,R,E){c[L]=c[R]=c[E]=1,h.fromBufferAttribute(i,L),p.fromBufferAttribute(i,R),u.fromBufferAttribute(i,E),d.fromBufferAttribute(n,L),g.fromBufferAttribute(n,R),S.fromBufferAttribute(n,E),p.sub(h),u.sub(h),g.sub(d),S.sub(d);let I=1/(g.x*S.y-S.x*g.y);isFinite(I)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(I),f.copy(u).multiplyScalar(g.x).addScaledVector(p,-S.x).multiplyScalar(I),o[L].add(m),o[R].add(m),o[E].add(m),l[L].add(f),l[R].add(f),l[E].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,R=M.length;L<R;++L){let E=M[L],I=E.start,U=E.count;for(let D=I,z=I+U;D<z;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new C,w=new C,T=new C,v=new C;function _(L){T.fromBufferAttribute(s,L),v.copy(T);let R=o[L];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(v,R);let E=w.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,E)}for(let L=0,R=i.count;L<R;++L)c[L]&&_(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _i(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new C,n=new C,a=new C,o=new C,l=new C,c=new C,h=new C,p=new C;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),n.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,n),p.subVectors(s,n),h.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),n.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,n),p.subVectors(s,n),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*h;for(let f=0;f<h;f++)u[g++]=c[d++]}return new _i(u,h,p)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,n=!0)}n&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let n=e.morphAttributes;for(let c in n){let h=[],p=n[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _1=new C;var ec=new C,tm=new C,im=new $e,Mi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ec.subVectors(i,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ec),n=this.normal.dot(s);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||im.getNormalMatrix(e),s=this.coplanarPoint(ec).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rm=0,xr=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Bs,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ac,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){let a=[];for(let o in n){let l=n[o];delete l.metadata,a.push(l)}return a}if(t){let n=s(e.textures),a=s(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var b1=new C,A1=new C,T1=new C,w1=new ne,E1=new ne,P1=new et,R1=new C,C1=new C,L1=new C,I1=new ne,D1=new ne,N1=new ne;var O1=new C,U1=new C;var qi=new C,tc=new C,ga=new C,va=new C,Vr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){tc.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),va.copy(this.origin).sub(tc);let n=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=va.dot(this.direction),l=-va.dot(ga),c=va.lengthSq(),h=Math.abs(1-a*a),p,u,d,g;if(h>0)if(p=a*l-o,u=a*o-l,g=n*h,p>=0)if(u>=-g)if(u<=g){let S=1/h;p*=S,u*=S,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=n,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-n,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-a*n+o)),u=p>0?-n:Math.min(Math.max(-n,-l),n),d=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-n,-l),n),d=u*(u+2*l)+c):(p=Math.max(0,-(a*n+o)),u=p>0?n:Math.min(Math.max(-n,-l),n),d=-p*p+u*(u+2*l)+c);else u=a>0?-n:n,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(tc).addScaledVector(ga,u),d}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,n=e.radius*e.radius;if(s>n)return null;let a=Math.sqrt(n-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,n,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(n=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(n=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||n>s||((n>i||isNaN(i))&&(i=n),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,n){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,S=t.y-a.y,m=t.z-a.z,f=i.x-a.x,x=i.y-a.y,M=i.z-a.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(h),v,_,L,R,E,I,U,D,z,H,j,Q;if(y>=w&&y>=T?(L=l,I=p,z=g,Q=f,l>=0?(v=c,_=h,R=u,E=d,U=S,D=m,H=x,j=M):(v=h,_=c,R=d,E=u,U=m,D=S,H=M,j=x)):w>=T?(L=c,I=u,z=S,Q=x,c>=0?(v=h,_=l,R=d,E=p,U=m,D=g,H=M,j=f):(v=l,_=h,R=p,E=d,U=g,D=m,H=f,j=M)):(L=h,I=d,z=m,Q=M,h>=0?(v=l,_=c,R=p,E=u,U=g,D=S,H=f,j=x):(v=c,_=l,R=u,E=p,U=S,D=g,H=x,j=f)),L===0)return null;let X=v/L,q=_/L,ee=1/L,Pe=R-X*I,ke=E-q*I,K=U-X*z,oe=D-q*z,me=H-X*Q,Ne=j-q*Q,ue=me*oe-Ne*K,Ce=Pe*Ne-ke*me,Be=K*ke-oe*Pe;if(s){if(ue<0||Ce<0||Be<0)return null}else if((ue<0||Ce<0||Be<0)&&(ue>0||Ce>0||Be>0))return null;let we=ue+Ce+Be;if(we===0)return null;let Le=ee*(ue*I+Ce*z+Be*Q);return(we>0?Le<0:Le>0)?null:this.at(Le/we,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mu=new et,Br=new Vr,xa=new fi,gu=new C,ya=new C,Sa=new C,Ma=new C,ic=new C,_a=new C,vu=new C,ba=new C,dt=class extends Nt{constructor(e=new ut,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(n&&o){_a.set(0,0,0);for(let l=0,c=n.length;l<c;l++){let h=o[l],p=n[l];h!==0&&(ic.fromBufferAttribute(p,e),a?_a.addScaledVector(ic,h):_a.addScaledVector(ic.sub(t),h))}t.add(_a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(n),Br.copy(e.ray).recast(e.near),!(xa.containsPoint(Br.origin)===!1&&(Br.intersectSphere(xa,gu)===null||Br.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(n).invert(),Br.copy(e.ray).applyMatrix4(mu),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let s,n=this.geometry,a=this.material,o=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,p=n.attributes.normal,u=n.groups,d=n.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let m=u[g],f=a[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,w=M;y<w;y+=3){let T=o.getX(y),v=o.getX(y+1),_=o.getX(y+2);s=Aa(this,f,e,i,c,h,p,T,v,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let m=g,f=S;m<f;m+=3){let x=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Aa(this,a,e,i,c,h,p,x,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let m=u[g],f=a[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,w=M;y<w;y+=3){let T=y,v=y+1,_=y+2;s=Aa(this,f,e,i,c,h,p,T,v,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=g,f=S;m<f;m+=3){let x=m,M=m+1,y=m+2;s=Aa(this,a,e,i,c,h,p,x,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sm(r,e,t,i,s,n,a,o){let l;if(e.side===$t?l=i.intersectTriangle(a,n,s,!0,o):l=i.intersectTriangle(s,n,a,e.side===br,o),l===null)return null;ba.copy(o),ba.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(ba);return c<t.near||c>t.far?null:{distance:c,point:ba.clone(),object:r}}function Aa(r,e,t,i,s,n,a,o,l,c){r.getVertexPosition(o,ya),r.getVertexPosition(l,Sa),r.getVertexPosition(c,Ma);let h=sm(r,e,t,i,ya,Sa,Ma,vu);if(h){let p=new C;Ki.getBarycoord(vu,ya,Sa,Ma,p),s&&(h.uv=Ki.getInterpolatedAttribute(s,o,l,c,p,new ne)),n&&(h.uv1=Ki.getInterpolatedAttribute(n,o,l,c,p,new ne)),a&&(h.normal=Ki.getInterpolatedAttribute(a,o,l,c,p,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Ki.getNormal(ya,Sa,Ma,u.normal),h.face=u,h.barycoord=p}return h}var F1=new ht,B1=new ht,z1=new ht,H1=new ht,k1=new et,G1=new C,V1=new fi,W1=new et,j1=new Vr;var mn=class extends Zt{constructor(e=null,t=1,i=1,s,n,a,o,l,c=Ot,h=Ot,p,u){super(null,a,o,l,c,h,s,n,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},X1=new et,q1=new et;var gn=class extends _i{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new et,xu=new et,Ta=[],yu=new ii,nm=new et,$s=new dt,en=new fi,vn=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),yu.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),en.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(en)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,a=e*n+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),en.copy(this.boundingSphere),en.applyMatrix4(i),e.ray.intersectsSphere(en)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,xs),xu.multiplyMatrices(i,xs),$s.matrixWorld=xu,$s.raycast(e,Ta);for(let a=0,o=Ta.length;a<o;a++){let l=Ta[a];l.instanceId=n,l.object=this,t.push(l)}Ta.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(s*this.count),s,this.count,Do,gi));let n=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return n[l]=o,n.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zr=new fi,am=new ne(.5,.5),wa=new C,Qi=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,n=new Mi,a=new Mi){this.planes=[e,t,i,s,n,a]}set(e,t,i,s,n,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(n),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let s=this.planes,n=e.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],p=n[5],u=n[6],d=n[7],g=n[8],S=n[9],m=n[10],f=n[11],x=n[12],M=n[13],y=n[14],w=n[15];if(s[0].setComponents(c-a,d-h,f-g,w-x).normalize(),s[1].setComponents(c+a,d+h,f+g,w+x).normalize(),s[2].setComponents(c+o,d+p,f+S,w+M).normalize(),s[3].setComponents(c-o,d-p,f-S,w-M).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,f-m,w-y).normalize();else if(s[4].setComponents(c-l,d-u,f-m,w-y).normalize(),t===di)s[5].setComponents(c+l,d+u,f+m,w+y).normalize();else if(t===Ts)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);let t=am.distanceTo(e.center);return zr.radius=.7071067811865476+t,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Su=new et,xn=class r{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let n=t[s];Su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qi),i[s].setFromProjectionMatrix(Su,n.coordinateSystem,n.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new r().copy(this)}};var dc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let n=this.pool,a=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1,index:-1});let o=n[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},K1=new et,Y1=new We(1,1,1),J1=new Qi,Z1=new xn,Q1=new ii,$1=new fi,eS=new C,tS=new C,iS=new C,rS=new C,sS=new dc,nS=new dt;var aS=new C,oS=new C,lS=new et,cS=new Vr,hS=new fi,uS=new C,dS=new C;var pS=new C,fS=new C;var mS=new et,gS=new Vr,vS=new fi,xS=new C;var yn=class extends Zt{constructor(e=[],t=Qr,i,s,n,a,o,l,c,h){super(e,t,i,s,n,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Zt{constructor(e,t,i,s,n,a,o,l,c){super(e,t,i,s,n,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Zt{constructor(e,t,i=Ai,s,n,a,o=Ot,l=Ot,c,h=Ji,p=1){if(h!==Ji&&h!==rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,n,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sn=class extends $i{constructor(e,t=Ai,i=Qr,s,n,a=Ot,o=Ot,l,c=Ji){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,n,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mn=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},At=class r extends ut{constructor(e=1,t=1,i=1,s=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:n,depthSegments:a};let o=this;s=Math.floor(s),n=Math.floor(n),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,d=0;g("z","y","x",-1,-1,i,t,e,a,n,0),g("z","y","x",1,-1,i,t,-e,a,n,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,n,4),g("x","y","z",-1,-1,e,t,-i,s,n,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(p,2));function g(S,m,f,x,M,y,w,T,v,_,L){let R=y/v,E=w/_,I=y/2,U=w/2,D=T/2,z=v+1,H=_+1,j=0,Q=0,X=new C;for(let q=0;q<H;q++){let ee=q*E-U;for(let Pe=0;Pe<z;Pe++){let ke=Pe*R-I;X[S]=ke*x,X[m]=ee*M,X[f]=D,c.push(X.x,X.y,X.z),X[S]=0,X[m]=0,X[f]=T>0?1:-1,h.push(X.x,X.y,X.z),p.push(Pe/v),p.push(1-q/_),j+=1}}for(let q=0;q<_;q++)for(let ee=0;ee<v;ee++){let Pe=u+ee+z*q,ke=u+ee+z*(q+1),K=u+(ee+1)+z*(q+1),oe=u+(ee+1)+z*q;l.push(Pe,ke,oe),l.push(ke,K,oe),Q+=6}o.addGroup(d,Q,L),d+=Q,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ja=class r extends ut{constructor(e=1,t=1,i=4,s=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:n},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),n=Math.max(1,Math.floor(n));let a=[],o=[],l=[],c=[],h=t/2,p=Math.PI/2*e,u=t,d=2*p+u,g=i*2+n,S=s+1,m=new C,f=new C;for(let x=0;x<=g;x++){let M=0,y=0,w=0,T=0;if(x<=i){let L=x/i,R=L*Math.PI/2;y=-h-e*Math.cos(R),w=e*Math.sin(R),T=-e*Math.cos(R),M=L*p}else if(x<=i+n){let L=(x-i)/n;y=-h+L*t,w=e,T=0,M=p+L*u}else{let L=(x-i-n)/i,R=L*Math.PI/2;y=h+e*Math.sin(R),w=e*Math.cos(R),T=e*Math.sin(R),M=p+u+L*p}let v=Math.max(0,Math.min(1,M/d)),_=0;x===0?_=.5/s:x===g&&(_=-.5/s);for(let L=0;L<=s;L++){let R=L/s,E=R*Math.PI*2,I=Math.sin(E),U=Math.cos(E);f.x=-w*U,f.y=y,f.z=w*I,o.push(f.x,f.y,f.z),m.set(-w*U,T,w*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+_,v)}if(x>0){let L=(x-1)*S;for(let R=0;R<s;R++){let E=L+R,I=L+R+1,U=x*S+R,D=x*S+R+1;a.push(E,I,U),a.push(I,D,U)}}}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},mi=class r extends ut{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let n=[],a=[],o=[],l=[],c=new C,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=i+p/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)n.push(p,p+1,0);this.setIndex(n),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bi=class r extends ut{constructor(e=1,t=1,i=1,s=32,n=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:n,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),n=Math.floor(n);let h=[],p=[],u=[],d=[],g=0,S=[],m=i/2,f=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function x(){let y=new C,w=new C,T=0,v=(t-e)/i;for(let _=0;_<=n;_++){let L=[],R=_/n,E=R*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,D=U*l+o,z=Math.sin(D),H=Math.cos(D);w.x=E*z,w.y=-R*i+m,w.z=E*H,p.push(w.x,w.y,w.z),y.set(z,v,H).normalize(),u.push(y.x,y.y,y.z),d.push(U,1-R),L.push(g++)}S.push(L)}for(let _=0;_<s;_++)for(let L=0;L<n;L++){let R=S[L][_],E=S[L+1][_],I=S[L+1][_+1],U=S[L][_+1];(e>0||L!==0)&&(h.push(R,E,U),T+=3),(t>0||L!==n-1)&&(h.push(E,I,U),T+=3)}c.addGroup(f,T,0),f+=T}function M(y){let w=g,T=new ne,v=new C,_=0,L=y===!0?e:t,R=y===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),g++;let E=g;for(let I=0;I<=s;I++){let U=I/s*l+o,D=Math.cos(U),z=Math.sin(U);v.x=L*z,v.y=m*R,v.z=L*D,p.push(v.x,v.y,v.z),u.push(0,R,0),T.x=D*.5+.5,T.y=z*.5*R+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){let U=w+I,D=E+I;y===!0?h.push(D,D+1,U):h.push(D+1,D,U),_+=3}c.addGroup(f,_,y===!0?1:2),f+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yr=class r extends bi{constructor(e=1,t=1,i=32,s=1,n=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,n,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sr=class r extends ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let n=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Xe(n,3)),this.setAttribute("normal",new Xe(n.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new C,y=new C,w=new C;for(let T=0;T<t.length;T+=3)d(t[T+0],M),d(t[T+1],y),d(t[T+2],w),l(M,y,w,x)}function l(x,M,y,w){let T=w+1,v=[];for(let _=0;_<=T;_++){v[_]=[];let L=x.clone().lerp(y,_/T),R=M.clone().lerp(y,_/T),E=T-_;for(let I=0;I<=E;I++)I===0&&_===T?v[_][I]=L:v[_][I]=L.clone().lerp(R,I/E)}for(let _=0;_<T;_++)for(let L=0;L<2*(T-_)-1;L++){let R=Math.floor(L/2);L%2===0?(u(v[_][R+1]),u(v[_+1][R]),u(v[_][R])):(u(v[_][R+1]),u(v[_+1][R+1]),u(v[_+1][R]))}}function c(x){let M=new C;for(let y=0;y<n.length;y+=3)M.x=n[y+0],M.y=n[y+1],M.z=n[y+2],M.normalize().multiplyScalar(x),n[y+0]=M.x,n[y+1]=M.y,n[y+2]=M.z}function h(){let x=new C;for(let M=0;M<n.length;M+=3){x.x=n[M+0],x.y=n[M+1],x.z=n[M+2];let y=m(x)/2/Math.PI+.5,w=f(x)/Math.PI+.5;a.push(y,1-w)}g(),p()}function p(){for(let x=0;x<a.length;x+=6){let M=a[x+0],y=a[x+2],w=a[x+4],T=Math.max(M,y,w),v=Math.min(M,y,w);T>.9&&v<.1&&(M<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function u(x){n.push(x.x,x.y,x.z)}function d(x,M){let y=x*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let x=new C,M=new C,y=new C,w=new C,T=new ne,v=new ne,_=new ne;for(let L=0,R=0;L<n.length;L+=9,R+=6){x.set(n[L+0],n[L+1],n[L+2]),M.set(n[L+3],n[L+4],n[L+5]),y.set(n[L+6],n[L+7],n[L+8]),T.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),w.copy(x).add(M).add(y).divideScalar(3);let E=m(w);S(T,R+0,x,E),S(v,R+2,M,E),S(_,R+4,y,E)}}function S(x,M,y,w){w<0&&x.x===1&&(a[M]=x.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Za=class r extends Sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ea=new C,Pa=new C,rc=new C,Ra=new Ki,Qa=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(_s*t),n=e.getIndex(),a=e.getAttribute("position"),o=n?n.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),p=new Map,u=[];for(let d=0;d<o;d+=3){n?(l[0]=n.getX(d),l[1]=n.getX(d+1),l[2]=n.getX(d+2)):(l[0]=d,l[1]=d+1,l[2]=d+2);let{a:g,b:S,c:m}=Ra;if(g.fromBufferAttribute(a,l[0]),S.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Ra.getNormal(rc),h[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[1]=`${Math.round(S.x*i)},${Math.round(S.y*i)},${Math.round(S.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let f=0;f<3;f++){let x=(f+1)%3,M=h[f],y=h[x],w=Ra[c[f]],T=Ra[c[x]],v=`${M}_${y}`,_=`${y}_${M}`,L=p.get(_);L?(rc.dot(L.normal)<=s&&(u.push(w.x,w.y,w.z),u.push(T.x,T.y,T.z)),p.set(_,null)):p.has(v)||p.set(v,{index0:l[f],index1:l[x],normal:rc.clone()})}}for(let d of p.values())if(d){let{index0:g,index1:S}=d;Ea.fromBufferAttribute(a,g),Pa.fromBufferAttribute(a,S),u.push(Ea.x,Ea.y,Ea.z),u.push(Pa.x,Pa.y,Pa.z)}this.setAttribute("position",new Xe(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),n+=i.distanceTo(s),t.push(n),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,n=i.length,a;t?a=t:a=e*i[n-1];let o=0,l=n-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(n-1);let h=i[s],p=i[s+1]-h,u=(a-h)/p;return(s+u)/(n-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let n=this.getPoint(i),a=this.getPoint(s),o=t||(n.isVector2?new ne:new C);return o.copy(a).sub(n).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],n=[],a=[],o=new C,l=new et;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new C)}n[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],o),a[0].crossVectors(s[0],n[0]);for(let d=1;d<=e;d++){if(n[d]=n[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(tt(s[d-1].dot(s[d]),-1,1));n[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],n[d])}if(t===!0){let d=Math.acos(tt(n[0].dot(n[e]),-1,1));d/=e,s[0].dot(o.crossVectors(n[0],n[e]))>0&&(d=-d);for(let g=1;g<=e;g++)n[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],n[g])}return{tangents:s,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends li{constructor(e=0,t=0,i=1,s=1,n=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,s=Math.PI*2,n=this.aEndAngle-this.aStartAngle,a=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=s;for(;n>s;)n-=s;n<Number.EPSILON&&(a?n=0:n=s),this.aClockwise===!0&&!a&&(n===s?n=-s:n=n-s);let o=this.aStartAngle+e*n,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*p+this.aX,c=u*p+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends Cs{constructor(e,t,i,s,n,a){super(e,t,i,i,s,n,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let r=0,e=0,t=0,i=0;function s(n,a,o,l){r=n,e=o,t=-3*n+3*a-2*o-l,i=2*n-2*a+o+l}return{initCatmullRom:function(n,a,o,l,c){s(a,o,c*(o-n),c*(l-a))},initNonuniformCatmullRom:function(n,a,o,l,c,h,p){let u=(a-n)/c-(o-n)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,d*=h,s(a,o,u,d)},calc:function(n){let a=n*n,o=a*n;return r+e*n+t*a+i*o}}}var Mu=new C,_u=new C,sc=new qc,nc=new qc,ac=new qc,Mr=class extends li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,n=s.length,a=(n-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:l===0&&o===n-1&&(o=n-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%n]:(_u.subVectors(s[0],s[1]).add(s[0]),c=_u);let p=s[o%n],u=s[(o+1)%n];if(this.closed||o+2<n?h=s[(o+2)%n]:(Mu.subVectors(s[n-1],s[n-2]).add(s[n-1]),h=Mu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),d),S=Math.pow(p.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),sc.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,g,S,m),nc.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,g,S,m),ac.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(sc.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),nc.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),ac.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return i.set(sc.calc(l),nc.calc(l),ac.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(r,e,t,i,s){let n=(i-e)*.5,a=(s-t)*.5,o=r*r,l=r*o;return(2*t-2*i+n+a)*l+(-3*t+3*i-2*n-a)*o+n*r+t}function om(r,e){let t=1-r;return t*t*e}function lm(r,e){return 2*(1-r)*r*e}function cm(r,e){return r*r*e}function sn(r,e,t,i){return om(r,e)+lm(r,t)+cm(r,i)}function hm(r,e){let t=1-r;return t*t*t*e}function um(r,e){let t=1-r;return 3*t*t*r*e}function dm(r,e){return 3*(1-r)*r*r*e}function pm(r,e){return r*r*r*e}function nn(r,e,t,i,s){return hm(r,e)+um(r,t)+dm(r,i)+pm(r,s)}var _n=class extends li{constructor(e=new ne,t=new ne,i=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ne){let i=t,s=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(nn(e,s.x,n.x,a.x,o.x),nn(e,s.y,n.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends li{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(nn(e,s.x,n.x,a.x,o.x),nn(e,s.y,n.y,a.y,o.y),nn(e,s.z,n.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bn=class extends li{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends li{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},An=class extends li{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(sn(e,s.x,n.x,a.x),sn(e,s.y,n.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tn=class extends li{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(sn(e,s.x,n.x,a.x),sn(e,s.y,n.y,a.y),sn(e,s.z,n.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wn=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,s=this.points,n=(s.length-1)*e,a=Math.floor(n),o=n-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(bu(o,l.x,c.x,h.x,p.x),bu(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},io=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Mr,CubicBezierCurve:_n,CubicBezierCurve3:eo,EllipseCurve:Cs,LineCurve:bn,LineCurve3:to,QuadraticBezierCurve:An,QuadraticBezierCurve3:Tn,SplineCurve:wn}),ro=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),n=0;for(;n<s.length;){if(s[n]>=i){let a=s[n]-i,o=this.curves[n],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,n=this.curves;s<n.length;s++){let a=n[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new io[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},En=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new bn(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let n=new An(this.currentPoint.clone(),new ne(e,t),new ne(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,n,a){let o=new _n(this.currentPoint.clone(),new ne(e,t),new ne(i,s),new ne(n,a));return this.curves.push(o),this.currentPoint.set(n,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wn(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,n,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,n,a),this}absarc(e,t,i,s,n,a){return this.absellipse(e,t,i,i,s,n,a),this}ellipse(e,t,i,s,n,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,n,a,o,l),this}absellipse(e,t,i,s,n,a,o,l){let c=new Cs(e,t,i,s,n,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pn=class extends En{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new En().fromJSON(s))}return this}};function fm(r,e,t=2){let i=e&&e.length,s=i?e[0]*t:r.length,n=Md(r,0,s,t,!0),a=[];if(!n||n.next===n.prev)return a;let o,l,c;if(i&&(n=ym(r,e,n,t)),r.length>80*t){o=r[0],l=r[1];let h=o,p=l;for(let u=t;u<s;u+=t){let d=r[u],g=r[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>p&&(p=g)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Rn(n,a,t,o,l,c,0),a}function Md(r,e,t,i,s){let n;if(s===Cm(r,e,t,i)>0)for(let a=e;a<t;a+=i)n=Au(a/i|0,r[a],r[a+1],n);else for(let a=t-i;a>=e;a-=i)n=Au(a/i|0,r[a],r[a+1],n);return n&&Ls(n,n.next)&&(Ln(n),n=n.next),n}function jr(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(Ls(t,t.next)||bt(t.prev,t,t.next)===0)){if(Ln(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Rn(r,e,t,i,s,n,a){if(!r)return;!a&&n&&Am(r,i,s,n);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(n?gm(r,i,s,n):mm(r)){e.push(l.i,r.i,c.i),Ln(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=vm(jr(r),e),Rn(r,e,t,i,s,n,2)):a===2&&xm(r,e,t,i,s,n):Rn(jr(r),e,t,i,s,n,1);break}}}function mm(r){let e=r.prev,t=r,i=r.next;if(bt(e,t,i)>=0)return!1;let s=e.x,n=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,n,a),p=Math.min(o,l,c),u=Math.max(s,n,a),d=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=p&&g.y<=d&&tn(s,o,n,l,a,c,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gm(r,e,t,i){let s=r.prev,n=r,a=r.next;if(bt(s,n,a)>=0)return!1;let o=s.x,l=n.x,c=a.x,h=s.y,p=n.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,p,u),S=Math.max(o,l,c),m=Math.max(h,p,u),f=pc(d,g,e,t,i),x=pc(S,m,e,t,i),M=r.prevZ,y=r.nextZ;for(;M&&M.z>=f&&y&&y.z<=x;){if(M.x>=d&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&tn(o,h,l,p,c,u,M.x,M.y)&&bt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&tn(o,h,l,p,c,u,y.x,y.y)&&bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=f;){if(M.x>=d&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&tn(o,h,l,p,c,u,M.x,M.y)&&bt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=S&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&tn(o,h,l,p,c,u,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vm(r,e){let t=r;do{let i=t.prev,s=t.next.next;!Ls(i,s)&&bd(i,t,t.next,s)&&Cn(i,s)&&Cn(s,i)&&(e.push(i.i,t.i,s.i),Ln(t),Ln(t.next),t=r=s),t=t.next}while(t!==r);return jr(t)}function xm(r,e,t,i,s,n){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Em(a,o)){let l=Ad(a,o);a=jr(a,a.next),l=jr(l,l.next),Rn(a,e,t,i,s,n,0),Rn(l,e,t,i,s,n,0);return}o=o.next}a=a.next}while(a!==r)}function ym(r,e,t,i){let s=[];for(let n=0,a=e.length;n<a;n++){let o=e[n]*i,l=n<a-1?e[n+1]*i:r.length,c=Md(r,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(wm(c))}s.sort(Sm);for(let n=0;n<s.length;n++)t=Mm(s[n],t);return t}function Sm(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Mm(r,e){let t=_m(r,e);if(!t)return e;let i=Ad(t,r);return jr(i,i.next),jr(t,t.next)}function _m(r,e){let t=e,i=r.x,s=r.y,n=-1/0,a;if(Ls(r,t))return t;do{if(Ls(r,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>n&&(n=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&_d(s<c?i:n,s,l,c,s<c?n:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Cn(t,r)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&bm(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function bm(r,e){return bt(r.prev,r,e.prev)<0&&bt(e.next,r,r.next)<0}function Am(r,e,t,i){let s=r;do s.z===0&&(s.z=pc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(r){let e,t=1;do{let i=r,s;r=null;let n=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),n?n.nextZ=s:r=s,s.prevZ=n,n=s;i=a}n.nextZ=null,t*=2}while(e>1);return r}function pc(r,e,t,i,s){return r=(r-t)*s|0,e=(e-i)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function wm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function _d(r,e,t,i,s,n,a,o){return(s-a)*(e-o)>=(r-a)*(n-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(n-o)>=(s-a)*(i-o)}function tn(r,e,t,i,s,n,a,o){return!(r===a&&e===o)&&_d(r,e,t,i,s,n,a,o)}function Em(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Pm(r,e)&&(Cn(r,e)&&Cn(e,r)&&Rm(r,e)&&(bt(r.prev,r,e.prev)||bt(r,e.prev,e))||Ls(r,e)&&bt(r.prev,r,r.next)>0&&bt(e.prev,e,e.next)>0)}function bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ls(r,e){return r.x===e.x&&r.y===e.y}function bd(r,e,t,i){let s=La(bt(r,e,t)),n=La(bt(r,e,i)),a=La(bt(t,i,r)),o=La(bt(t,i,e));return!!(s!==n&&a!==o||s===0&&Ca(r,t,e)||n===0&&Ca(r,i,e)||a===0&&Ca(t,r,i)||o===0&&Ca(t,e,i))}function Ca(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function La(r){return r>0?1:r<0?-1:0}function Pm(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&bd(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Cn(r,e){return bt(r.prev,r,r.next)<0?bt(r,e,r.next)>=0&&bt(r,r.prev,e)>=0:bt(r,e,r.prev)<0||bt(r,r.next,e)<0}function Rm(r,e){let t=r,i=!1,s=(r.x+e.x)/2,n=(r.y+e.y)/2;do t.y>n!=t.next.y>n&&t.next.y!==t.y&&s<(t.next.x-t.x)*(n-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Ad(r,e){let t=fc(r.i,r.x,r.y),i=fc(e.i,e.x,e.y),s=r.next,n=e.prev;return r.next=e,e.prev=r,t.next=s,s.prev=t,i.next=t,t.prev=i,n.next=i,i.prev=n,i}function Au(r,e,t,i){let s=fc(r,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ln(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function fc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(r,e,t,i){let s=0;for(let n=e,a=t-i;n<t;n+=i)s+=(r[a]-r[n])*(r[n+1]+r[a+1]),a=n;return s}var mc=class{static triangulate(e,t,i=2){return fm(e,t,i)}},Li=class r{static area(e){let t=e.length,i=0;for(let s=t-1,n=0;n<t;s=n++)i+=e[s].x*e[n].y-e[n].x*e[s].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],s=[],n=[];Tu(e),wu(i,e);let a=e.length;t.forEach(Tu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,wu(i,t[l]);let o=mc.triangulate(i,s);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Tu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function wu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var so=class r extends ut{constructor(e=new Pn([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],n=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(n,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Lm,M,y=!1,w,T,v,_;if(f){M=f.getSpacedPoints(h),y=!0,u=!1;let te=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(h,te),T=new C,v=new C,_=new C}u||(m=0,d=0,g=0,S=0);let L=o.extractPoints(c),R=L.shape,E=L.holes;if(!Li.isClockWise(R)){R=R.reverse();for(let te=0,le=E.length;te<le;te++){let de=E[te];Li.isClockWise(de)&&(E[te]=de.reverse())}}function I(te){let le=10000000000000001e-36,de=te[0];for(let ve=1;ve<=te.length;ve++){let Ae=ve%te.length,Oe=te[Ae],k=Oe.x-de.x,$=Oe.y-de.y,re=k*k+$*$,ce=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(de.x),Math.abs(de.y)),Re=le*ce*ce;if(re<=Re){te.splice(Ae,1),ve--;continue}de=Oe}}I(R),E.forEach(I);let U=E.length,D=R;for(let te=0;te<U;te++){let le=E[te];R=R.concat(le)}function z(te,le,de){return le||Qe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(le,de)}let H=R.length;function j(te,le,de){let ve,Ae,Oe,k=te.x-le.x,$=te.y-le.y,re=de.x-te.x,ce=de.y-te.y,Re=k*k+$*$,N=k*ce-$*re;if(Math.abs(N)>Number.EPSILON){let Ue=Math.sqrt(Re),He=Math.sqrt(re*re+ce*ce),Ye=le.x-$/Ue,he=le.y+k/Ue,ft=de.x-ce/He,Ge=de.y+re/He,Ke=((ft-Ye)*ce-(Ge-he)*re)/(k*ce-$*re);ve=Ye+k*Ke-te.x,Ae=he+$*Ke-te.y;let P=ve*ve+Ae*Ae;if(P<=2)return new ne(ve,Ae);Oe=Math.sqrt(P/2)}else{let Ue=!1;k>Number.EPSILON?re>Number.EPSILON&&(Ue=!0):k<-Number.EPSILON?re<-Number.EPSILON&&(Ue=!0):Math.sign($)===Math.sign(ce)&&(Ue=!0),Ue?(ve=-$,Ae=k,Oe=Math.sqrt(Re)):(ve=k,Ae=$,Oe=Math.sqrt(Re/2))}return new ne(ve/Oe,Ae/Oe)}let Q=[];for(let te=0,le=D.length,de=le-1,ve=te+1;te<le;te++,de++,ve++)de===le&&(de=0),ve===le&&(ve=0),Q[te]=j(D[te],D[de],D[ve]);let X=[],q,ee=Q.concat();for(let te=0,le=U;te<le;te++){let de=E[te];q=[];for(let ve=0,Ae=de.length,Oe=Ae-1,k=ve+1;ve<Ae;ve++,Oe++,k++)Oe===Ae&&(Oe=0),k===Ae&&(k=0),q[ve]=j(de[ve],de[Oe],de[k]);X.push(q),ee=ee.concat(q)}let Pe;if(m===0)Pe=Li.triangulateShape(D,E);else{let te=[],le=[];for(let de=0;de<m;de++){let ve=de/m,Ae=d*Math.cos(ve*Math.PI/2),Oe=g*Math.sin(ve*Math.PI/2)+S;for(let k=0,$=D.length;k<$;k++){let re=z(D[k],Q[k],Oe);ue(re.x,re.y,-Ae),ve===0&&te.push(re)}for(let k=0,$=U;k<$;k++){let re=E[k];q=X[k];let ce=[];for(let Re=0,N=re.length;Re<N;Re++){let Ue=z(re[Re],q[Re],Oe);ue(Ue.x,Ue.y,-Ae),ve===0&&ce.push(Ue)}ve===0&&le.push(ce)}}Pe=Li.triangulateShape(te,le)}let ke=Pe.length,K=g+S;for(let te=0;te<H;te++){let le=u?z(R[te],ee[te],K):R[te];y?(v.copy(w.normals[0]).multiplyScalar(le.x),T.copy(w.binormals[0]).multiplyScalar(le.y),_.copy(M[0]).add(v).add(T),ue(_.x,_.y,_.z)):ue(le.x,le.y,0)}for(let te=1;te<=h;te++)for(let le=0;le<H;le++){let de=u?z(R[le],ee[le],K):R[le];y?(v.copy(w.normals[te]).multiplyScalar(de.x),T.copy(w.binormals[te]).multiplyScalar(de.y),_.copy(M[te]).add(v).add(T),ue(_.x,_.y,_.z)):ue(de.x,de.y,p/h*te)}for(let te=m-1;te>=0;te--){let le=te/m,de=d*Math.cos(le*Math.PI/2),ve=g*Math.sin(le*Math.PI/2)+S;for(let Ae=0,Oe=D.length;Ae<Oe;Ae++){let k=z(D[Ae],Q[Ae],ve);ue(k.x,k.y,p+de)}for(let Ae=0,Oe=E.length;Ae<Oe;Ae++){let k=E[Ae];q=X[Ae];for(let $=0,re=k.length;$<re;$++){let ce=z(k[$],q[$],ve);y?ue(ce.x,ce.y+M[h-1].y,M[h-1].x+de):ue(ce.x,ce.y,p+de)}}}oe(),me();function oe(){let te=s.length/3;if(u){let le=0,de=H*le;for(let ve=0;ve<ke;ve++){let Ae=Pe[ve];Ce(Ae[2]+de,Ae[1]+de,Ae[0]+de)}le=h+m*2,de=H*le;for(let ve=0;ve<ke;ve++){let Ae=Pe[ve];Ce(Ae[0]+de,Ae[1]+de,Ae[2]+de)}}else{for(let le=0;le<ke;le++){let de=Pe[le];Ce(de[2],de[1],de[0])}for(let le=0;le<ke;le++){let de=Pe[le];Ce(de[0]+H*h,de[1]+H*h,de[2]+H*h)}}i.addGroup(te,s.length/3-te,0)}function me(){let te=s.length/3,le=0;Ne(D,le),le+=D.length;for(let de=0,ve=E.length;de<ve;de++){let Ae=E[de];Ne(Ae,le),le+=Ae.length}i.addGroup(te,s.length/3-te,1)}function Ne(te,le){let de=te.length;for(;--de>=0;){let ve=de,Ae=de-1;Ae<0&&(Ae=te.length-1);for(let Oe=0,k=h+m*2;Oe<k;Oe++){let $=H*Oe,re=H*(Oe+1),ce=le+ve+$,Re=le+Ae+$,N=le+Ae+re,Ue=le+ve+re;Be(ce,Re,N,Ue)}}}function ue(te,le,de){l.push(te),l.push(le),l.push(de)}function Ce(te,le,de){we(te),we(le),we(de);let ve=s.length/3,Ae=x.generateTopUV(i,s,ve-3,ve-2,ve-1);Le(Ae[0]),Le(Ae[1]),Le(Ae[2])}function Be(te,le,de,ve){we(te),we(le),we(ve),we(le),we(de),we(ve);let Ae=s.length/3,Oe=x.generateSideWallUV(i,s,Ae-6,Ae-3,Ae-2,Ae-1);Le(Oe[0]),Le(Oe[1]),Le(Oe[3]),Le(Oe[1]),Le(Oe[2]),Le(Oe[3])}function we(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function Le(te){n.push(te.x),n.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Im(t,i,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let o=t[e.shapes[n]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new io[s.type]().fromJSON(s)),new r(i,e.options)}},Lm={generateTopUV:function(r,e,t,i,s){let n=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ne(n,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(r,e,t,i,s,n){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],S=e[n*3],m=e[n*3+1],f=e[n*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-p),new ne(u,1-g),new ne(S,1-f)]:[new ne(o,1-l),new ne(h,1-p),new ne(d,1-g),new ne(m,1-f)]}};function Im(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,s=r.length;i<s;i++){let n=r[i];t.shapes.push(n.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var no=class r extends Sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Is=class r extends ut{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let n=[],a=[],o=[],l=[],c=[],h=1/t,p=new C,u=new ne,d=new C,g=new C,S=new C,m=0,f=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,d.x=f*1,d.y=-m,d.z=f*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(g)}for(let x=0;x<=t;x++){let M=i+x*h*s,y=Math.sin(M),w=Math.cos(M);for(let T=0;T<=e.length-1;T++){p.x=e[T].x*y,p.y=e[T].y,p.z=e[T].x*w,a.push(p.x,p.y,p.z),u.x=x/t,u.y=T/(e.length-1),o.push(u.x,u.y);let v=l[3*T+0]*y,_=l[3*T+1],L=l[3*T+0]*w;c.push(v,_,L)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let y=M+x*e.length,w=y,T=y+e.length,v=y+e.length+1,_=y+1;n.push(w,T,_),n.push(v,_,T)}this.setIndex(n),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ao=class r extends Sr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ci=class r extends ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let n=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,u=t/l,d=[],g=[],S=[],m=[];for(let f=0;f<h;f++){let x=f*u-a;for(let M=0;M<c;M++){let y=M*p-n;g.push(y,-x,0),S.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let M=x+c*f,y=x+c*(f+1),w=x+1+c*(f+1),T=x+1+c*f;d.push(M,y,T),d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(S,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},oo=class r extends ut{constructor(e=.5,t=1,i=32,s=1,n=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:n,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/s,d=new C,g=new ne;for(let S=0;S<=s;S++){for(let m=0;m<=i;m++){let f=n+m/i*a;d.x=p*Math.cos(f),d.y=p*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}p+=u}for(let S=0;S<s;S++){let m=S*(i+1);for(let f=0;f<i;f++){let x=f+m,M=x,y=x+i+1,w=x+i+2,T=x+1;o.push(M,y,T),o.push(y,w,T)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lo=class r extends ut{constructor(e=new Pn([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],n=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(n,3)),this.setAttribute("uv",new Xe(a,2));function c(h){let p=s.length/3,u=h.extractPoints(t),d=u.shape,g=u.holes;Li.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,f=g.length;m<f;m++){let x=g[m];Li.isClockWise(x)===!0&&(g[m]=x.reverse())}let S=Li.triangulateShape(d,g);for(let m=0,f=g.length;m<f;m++){let x=g[m];d=d.concat(x)}for(let m=0,f=d.length;m<f;m++){let x=d[m];s.push(x.x,x.y,0),n.push(0,0,1),a.push(x.x,x.y)}for(let m=0,f=S.length;m<f;m++){let x=S[m],M=x[0]+p,y=x[1]+p,w=x[2]+p;i.push(M,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Dm(t,e)}static fromJSON(e,t){let i=[];for(let s=0,n=e.shapes.length;s<n;s++){let a=t[e.shapes[s]];i.push(a)}return new r(i,e.curveSegments)}};function Dm(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let s=r[t];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e}var Di=class r extends ut{constructor(e=1,t=32,i=16,s=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:n,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new C,u=new C,d=[],g=[],S=[],m=[];for(let f=0;f<=i;f++){let x=[],M=f/i,y=a+M*o,w=e*Math.cos(y),T=Math.sqrt(e*e-w*w),v=0;f===0&&a===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let L=_/t,R=s+L*n;p.x=-T*Math.cos(R),p.y=w,p.z=T*Math.sin(R),g.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),m.push(L+v,1-M),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){let M=h[f][x+1],y=h[f][x],w=h[f+1][x],T=h[f+1][x+1];(f!==0||a>0)&&d.push(M,y,T),(f!==i-1||l<Math.PI)&&d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(S,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},co=class r extends Sr{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},er=class r extends ut{constructor(e=1,t=.4,i=12,s=48,n=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:n,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new C,d=new C,g=new C;for(let S=0;S<=i;S++){let m=a+S/i*o;for(let f=0;f<=s;f++){let x=f/s*n;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),p.push(f/s),p.push(S/i)}}for(let S=1;S<=i;S++)for(let m=1;m<=s;m++){let f=(s+1)*S+m-1,x=(s+1)*(S-1)+m-1,M=(s+1)*(S-1)+m,y=(s+1)*S+m;l.push(f,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ho=class r extends ut{constructor(e=1,t=.4,i=64,s=8,n=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:n,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],p=new C,u=new C,d=new C,g=new C,S=new C,m=new C,f=new C;for(let M=0;M<=i;++M){let y=M/i*n*Math.PI*2;x(y,n,a,e,d),x(y+.01,n,a,e,g),m.subVectors(g,d),f.addVectors(g,d),S.crossVectors(m,f),f.crossVectors(S,m),S.normalize(),f.normalize();for(let w=0;w<=s;++w){let T=w/s*Math.PI*2,v=-t*Math.cos(T),_=t*Math.sin(T);p.x=d.x+(v*f.x+_*S.x),p.y=d.y+(v*f.y+_*S.y),p.z=d.z+(v*f.z+_*S.z),l.push(p.x,p.y,p.z),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(M/i),h.push(w/s)}}for(let M=1;M<=i;M++)for(let y=1;y<=s;y++){let w=(s+1)*(M-1)+(y-1),T=(s+1)*M+(y-1),v=(s+1)*M+y,_=(s+1)*(M-1)+y;o.push(w,T,_),o.push(T,v,_)}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2));function x(M,y,w,T,v){let _=Math.cos(M),L=Math.sin(M),R=w/y*M,E=Math.cos(R);v.x=T*(2+E)*.5*_,v.y=T*(2+E)*L*.5,v.z=T*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ds=class r extends ut{constructor(e=new Tn(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:n};let a=e.computeFrenetFrames(t,n);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new ne,h=new C,p=[],u=[],d=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function S(){for(let M=0;M<t;M++)m(M);m(n===!1?t:0),x(),f()}function m(M){h=e.getPointAt(M/t,h);let y=a.normals[M],w=a.binormals[M];for(let T=0;T<=s;T++){let v=T/s*Math.PI*2,_=Math.sin(v),L=-Math.cos(v);l.x=L*y.x+_*w.x,l.y=L*y.y+_*w.y,l.z=L*y.z+_*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let w=(s+1)*(M-1)+(y-1),T=(s+1)*M+(y-1),v=(s+1)*M+y,_=(s+1)*(M-1)+y;g.push(w,T,_),g.push(T,v,_)}}function x(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new io[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},uo=class extends ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new C,n=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],u=p.start,d=p.count;for(let g=u,S=u+d;g<S;g+=3)for(let m=0;m<3;m++){let f=o.getX(g+m),x=o.getX(g+(m+1)%3);s.fromBufferAttribute(a,f),n.fromBufferAttribute(a,x),Eu(s,n,i)===!0&&(t.push(s.x,s.y,s.z),t.push(n.x,n.y,n.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;s.fromBufferAttribute(a,h),n.fromBufferAttribute(a,p),Eu(s,n,i)===!0&&(t.push(s.x,s.y,s.z),t.push(n.x,n.y,n.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Eu(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var yS=Object.freeze({__proto__:null,BoxGeometry:At,CapsuleGeometry:Ja,CircleGeometry:mi,ConeGeometry:yr,CylinderGeometry:bi,DodecahedronGeometry:Za,EdgesGeometry:Qa,ExtrudeGeometry:so,IcosahedronGeometry:no,LatheGeometry:Is,OctahedronGeometry:ao,PlaneGeometry:ci,PolyhedronGeometry:Sr,RingGeometry:oo,ShapeGeometry:lo,SphereGeometry:Di,TetrahedronGeometry:co,TorusGeometry:er,TorusKnotGeometry:ho,TubeGeometry:Ds,WireframeGeometry:uo});function ts(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let s=r[t][i];if(Pu(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let n=[];for(let a=0,o=s.length;a<o;a++)n[a]=s[a].clone();e[t][i]=n}else e[t][i]=s.slice();else e[t][i]=s}}return e}function jt(r){let e={};for(let t=0;t<r.length;t++){let i=ts(r[t]);for(let s in i)e[s]=i[s]}return e}function Pu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Nm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Kc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Td={clone:ts,merge:jt},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let n=this.uniforms[s].value;n&&n.isTexture?t.uniforms[s]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[s]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[s]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[s]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[s]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[s]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[s]={type:"m4",value:n.toArray()}:t.uniforms[s]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},po=class extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ns=class extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xr=class extends Ns{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Hr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Hr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fo=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mo=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ia(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var _r=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=n)){let o=t[1];e<o&&(i=2,n=o);for(let l=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=e*s;for(let a=0;a!==s;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends _r{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(e,t,i){let s=this.parameterPositions,n=e-2,a=e+1,o=s[n],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:n=e,o=2*t-i;break;case uc:n=s.length-2,o=t+s[n]-s[n+1];break;default:n=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=e,l=2*i-t;break;case uc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=n*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),S=g*g,m=S*g,f=-u*m+2*u*S-u*g,x=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*S+.5*g,y=d*m-d*S;for(let w=0;w!==o;++w)n[w]=f*a[h+w]+x*a[c+w]+M*a[l+w]+y*a[p+w];return n}},vo=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)n[u]=a[c+u]*p+a[l+u]*h;return n}},xo=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yo=class extends _r{interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(i-t)/(s-t),S=1-g;for(let m=0;m!==o;++m)n[m]=a[c+m]*S+a[l+m]*g;return n}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let S=a[c+g],m=a[l+g],f=d*u+g*2,x=p[f],M=p[f+1],y=e*u+g*2,w=h[y],T=h[y+1],v=Bm(i,t,x,w,s);n[g]=wd(v,S,M,T,m)}return n}};function wd(r,e,t,i,s){let n=1-r;return n*n*n*e+3*n*n*r*t+3*n*r*r*i+r*r*r*s}function Fm(r,e,t,i,s){let n=1-r;return 3*n*n*(t-e)+6*n*r*(i-t)+3*r*r*(s-i)}function Bm(r,e,t,i,s){let n=(r-e)/(s-e);for(let a=0;a<8;a++){let o=wd(n,e,t,i,s)-r;if(Math.abs(o)<1e-10)break;let l=Fm(n,e,t,i,s);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ia(e.settings)&&(i.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case an:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break;case lc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return an;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ia(this.settings)&&(Ru(this.settings.inTangents,e),Ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ia(this.settings)&&(Cu(this.settings.inTangents,e),Cu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,n=0,a=s-1;for(;n!==s&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==s){n>=a&&(a=Math.max(a,1),n=a-1);let o=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,n=i.length;n===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==n;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Tf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oa,n=e.length-1,a=1;for(let o=1;o<n;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let g=0;g!==i;++g){let S=t[p+g];if(S!==t[u+g]||S!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[p+d]}++a}}if(n>0){e[a]=e[n];for(let o=n*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Cu(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}ai.prototype.ValueTypeName="",ai.prototype.TimeBufferType=Float32Array,ai.prototype.ValueBufferType=Float32Array,ai.prototype.DefaultInterpolation=Xa;var gr=class extends ai{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="bool",gr.prototype.ValueBufferType=Array,gr.prototype.DefaultInterpolation=an,gr.prototype.InterpolantFactoryMethodLinear=void 0,gr.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};So.prototype.ValueTypeName="color";var Mo=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};Mo.prototype.ValueTypeName="number";var _o=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)pi.slerpFlat(n,0,a,c-o,a,c,l);return n}},In=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};In.prototype.ValueTypeName="quaternion",In.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends ai{constructor(e,t,i){super(e,t,i)}};vr.prototype.ValueTypeName="string",vr.prototype.ValueBufferType=Array,vr.prototype.DefaultInterpolation=an,vr.prototype.InterpolantFactoryMethodLinear=void 0,vr.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};bo.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,i){let s=this,n=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,n===!1&&s.onStart!==void 0&&s.onStart(h,a,o),n=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],g=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new Ao,To=class{constructor(e){this.manager=e!==void 0?e:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,n){i.load(e,s,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dn=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qr=class extends Dn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oc=new et,Lu=new C,Iu=new C,wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lu),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(oc,e.coordinateSystem,e.reversedDepth);let n=this._frameExtents,a=s?s.z/n.x:1,o=s?s.w/n.y:1,l=s?s.x/n.x:0,c=s?s.y/n.y:0;e.coordinateSystem===Ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Da=new C,Na=new pi,Ri=new C,Os=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Da,Na,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mr=new C,Du=new ne,Nu=new ne,Ft=class extends Os{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,t){return this.getViewBounds(e,Du,Nu),t.subVectors(Nu,Du)}setViewOffset(e,t,i,s,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_s*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,n=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;n+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var tr=class extends Os{constructor(e=-1,t=1,i=1,s=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,n=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,a=n+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends wo{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Dn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var SS=new et,MS=new et,_S=new et;var Ss=-90,Ms=1,Us=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Ss,Ms,e,t);s.layers=this.layers,this.add(s);let n=new Ft(Ss,Ms,e,t);n.layers=this.layers,this.add(n);let a=new Ft(Ss,Ms,e,t);a.layers=this.layers,this.add(a);let o=new Ft(Ss,Ms,e,t);o.layers=this.layers,this.add(o);let l=new Ft(Ss,Ms,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Ss,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,n,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Eo=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bS=new C,AS=new pi,TS=new C,wS=new C,ES=new C;var PS=new C,RS=new pi,CS=new C,LS=new C;var Yc="\\[\\]\\.:\\/",zm=new RegExp("["+Yc+"]","g"),Jc="[^"+Yc+"]",Hm="[^"+Yc.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Gm=/(WCOD+)?/.source.replace("WCOD",Hm),Vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),jm=new RegExp("^"+km+Gm+Vm+Wm+"$"),Xm=["material","materials","bones","map"],vc=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(e){let t=jm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let n=i.nodeName.substring(s+1);Xm.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(n){for(let a=0;a<n.length;a++){let o=n[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,n=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=n}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=vc,Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray],Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IS=new Float32Array(1);var DS=new et;var xc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let n=this.elements;return n[0]=e,n[2]=t,n[1]=i,n[3]=s,this}},NS=new ne;var OS=new C,US=new C,FS=new C,BS=new C,zS=new C,HS=new C,kS=new C;var GS=new C;var VS=new C,WS=new et,jS=new et;var XS=new C,qS=new We,KS=new We;var YS=new C,JS=new C,ZS=new C;var QS=new C,$S=new Os;var eM=new ii;var tM=new C;function Zc(r,e,t,i){let s=qm(i);switch(t){case Fc:return r*e;case Do:return r*e/s.components*s.byteLength;case No:return r*e/s.components*s.byteLength;case Ar:return r*e*2/s.components*s.byteLength;case Oo:return r*e*2/s.components*s.byteLength;case Bc:return r*e*3/s.components*s.byteLength;case wi:return r*e*4/s.components*s.byteLength;case Uo:return r*e*4/s.components*s.byteLength;case Un:case Fn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Bn:case zn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Ho:return Math.max(r,16)*Math.max(e,8)/4;case Fo:case zo:return Math.max(r,8)*Math.max(e,8)/2;case ko:case Go:case Wo:case jo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Hn:case Xo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $o:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case il:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ol:case ll:case cl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(r/4)*Math.ceil(e/4)*8;case kn:case dl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qm(r){switch(r){case ri:case Dc:return{byteLength:1,components:1};case ks:case Nc:case Ti:return{byteLength:2,components:1};case Lo:case Io:return{byteLength:2,components:4};case Ai:case Co:case gi:return{byteLength:4,components:1};case Oc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yd(){let r=null,e=!1,t=null,i=null;function s(n,a){i=r.requestAnimationFrame(s),t(n,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(s),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){r=n}}}function Ym(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(r.bindBuffer(c,o),p.length===0)r.bufferSubData(c,0,h);else{p.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<p.length;d++){let g=p[u],S=p[d];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,p[u]=S)}p.length=u+1;for(let d=0,g=p.length;d<g;d++){let S=p[d];r.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:n,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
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
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform float backgroundBlurriness;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,xv=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,Mv=`#define TOON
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
}`,_v=`#define TOON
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
}`,bv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Jm,alphahash_pars_fragment:Zm,alphamap_fragment:Qm,alphamap_pars_fragment:$m,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ig,aomap_pars_fragment:rg,batching_pars_vertex:sg,batching_vertex:ng,begin_vertex:ag,beginnormal_vertex:og,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:fg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:vg,color_vertex:xg,common:yg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:Mg,displacementmap_vertex:_g,emissivemap_fragment:bg,emissivemap_pars_fragment:Ag,colorspace_fragment:Tg,colorspace_pars_fragment:wg,envmap_fragment:Eg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:kg,envmap_vertex:Lg,fog_vertex:Ig,fog_pars_vertex:Dg,fog_fragment:Ng,fog_pars_fragment:Og,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:zg,lights_pars_begin:Hg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Wg,lights_phong_pars_fragment:jg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Kg,lights_fragment_maps:Yg,lights_fragment_end:Jg,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:i0,map_pars_fragment:r0,map_particle_fragment:s0,map_particle_pars_fragment:n0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:o0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:p0,normal_fragment_maps:f0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:v0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:_0,opaque_fragment:b0,packing:A0,premultiplied_alpha_fragment:T0,project_vertex:w0,dithering_fragment:E0,dithering_pars_fragment:P0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:I0,shadowmap_vertex:D0,shadowmask_pars_fragment:N0,skinbase_vertex:O0,skinning_pars_vertex:U0,skinning_vertex:F0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:H0,tonemapping_fragment:k0,tonemapping_pars_fragment:G0,transmission_fragment:V0,transmission_pars_fragment:W0,uv_pars_fragment:j0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:K0,background_vert:Y0,background_frag:J0,backgroundCube_vert:Z0,backgroundCube_frag:Q0,cube_vert:$0,cube_frag:ev,depth_vert:tv,depth_frag:iv,distance_vert:rv,distance_frag:sv,equirect_vert:nv,equirect_frag:av,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:fv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:vv,meshphong_frag:xv,meshphysical_vert:yv,meshphysical_frag:Sv,meshtoon_vert:Mv,meshtoon_frag:_v,points_vert:bv,points_frag:Av,shadow_vert:Tv,shadow_frag:wv,sprite_vert:Ev,sprite_frag:Pv},Te={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Fi={basic:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:jt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:jt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:jt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:jt([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:jt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:jt([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:jt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:jt([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:jt([Te.common,Te.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:jt([Te.lights,Te.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Fi.physical={uniforms:jt([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var fl={r:0,b:0,g:0},Rv=new et,Jd=new $e;Jd.set(-1,0,0,0,1,0,0,0,1);function Cv(r,e,t,i,s,n){let a=new We(0),o=s===!0?0:1,l,c,h=null,p=0,u=null;function d(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(x){let M=!1,y=d(x);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(r.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(x,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new dt(new At(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:ts(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=st.getTransfer(y.colorSpace)!==ct,(h!==y||p!==y.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,u=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new dt(new ci(2,2),new Ni({name:"BackgroundMaterial",uniforms:ts(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,p=y.version,u=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(fl,Kc(r)),t.buffers.color.setClear(fl.r,fl.g,fl.b,M,n)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:S,dispose:f}}function Lv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=u(null),n=s,a=!1;function o(E,I,U,D,z){let H=!1,j=p(E,D,U,I);n!==j&&(n=j,c(n.object)),H=d(E,D,U,z),H&&g(E,D,U,z),z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(E,I,U,D),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return r.createVertexArray()}function c(E){return r.bindVertexArray(E)}function h(E){return r.deleteVertexArray(E)}function p(E,I,U,D){let z=D.wireframe===!0,H=i[I.id];H===void 0&&(H={},i[I.id]=H);let j=E.isInstancedMesh===!0?E.id:0,Q=H[j];Q===void 0&&(Q={},H[j]=Q);let X=Q[U.id];X===void 0&&(X={},Q[U.id]=X);let q=X[z];return q===void 0&&(q=u(l()),X[z]=q),q}function u(E){let I=[],U=[],D=[];for(let z=0;z<t;z++)I[z]=0,U[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:D,object:E,attributes:{},index:null}}function d(E,I,U,D){let z=n.attributes,H=I.attributes,j=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let q=z[X],ee=H[X];if(ee===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;j++}return n.attributesNum!==j||n.index!==D}function g(E,I,U,D){let z={},H=I.attributes,j=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let q=H[X];q===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(q=E.instanceColor));let ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),z[X]=ee,j++}n.attributes=z,n.attributesNum=j,n.index=D}function S(){let E=n.newAttributes;for(let I=0,U=E.length;I<U;I++)E[I]=0}function m(E){f(E,0)}function f(E,I){let U=n.newAttributes,D=n.enabledAttributes,z=n.attributeDivisors;U[E]=1,D[E]===0&&(r.enableVertexAttribArray(E),D[E]=1),z[E]!==I&&(r.vertexAttribDivisor(E,I),z[E]=I)}function x(){let E=n.newAttributes,I=n.enabledAttributes;for(let U=0,D=I.length;U<D;U++)I[U]!==E[U]&&(r.disableVertexAttribArray(U),I[U]=0)}function M(E,I,U,D,z,H,j){j===!0?r.vertexAttribIPointer(E,I,U,z,H):r.vertexAttribPointer(E,I,U,D,z,H)}function y(E,I,U,D){S();let z=D.attributes,H=U.getAttributes(),j=I.defaultAttributeValues;for(let Q in H){let X=H[Q];if(X.location>=0){let q=z[Q];if(q===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(q=E.instanceColor)),q!==void 0){let ee=q.normalized,Pe=q.itemSize,ke=e.get(q);if(ke===void 0)continue;let K=ke.buffer,oe=ke.type,me=ke.bytesPerElement,Ne=oe===r.INT||oe===r.UNSIGNED_INT||q.gpuType===Co;if(q.isInterleavedBufferAttribute){let ue=q.data,Ce=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Be=q.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let we=0;we<X.locationSize;we++)f(X.location+we,ue.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let we=0;we<X.locationSize;we++)m(X.location+we);r.bindBuffer(r.ARRAY_BUFFER,K);for(let we=0;we<X.locationSize;we++)M(X.location+we,Pe/X.locationSize,oe,ee,Ce*me,(Be+Pe/X.locationSize*we)*me,Ne)}else{if(q.isInstancedBufferAttribute){for(let ue=0;ue<X.locationSize;ue++)f(X.location+ue,q.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<X.locationSize;ue++)m(X.location+ue);r.bindBuffer(r.ARRAY_BUFFER,K);for(let ue=0;ue<X.locationSize;ue++)M(X.location+ue,Pe/X.locationSize,oe,ee,Pe*me,Pe/X.locationSize*ue*me,Ne)}}else if(j!==void 0){let ee=j[Q];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(X.location,ee);break;case 3:r.vertexAttrib3fv(X.location,ee);break;case 4:r.vertexAttrib4fv(X.location,ee);break;default:r.vertexAttrib1fv(X.location,ee)}}}}x()}function w(){L();for(let E in i){let I=i[E];for(let U in I){let D=I[U];for(let z in D){let H=D[z];for(let j in H)h(H[j].object),delete H[j];delete D[z]}}delete i[E]}}function T(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let U in I){let D=I[U];for(let z in D){let H=D[z];for(let j in H)h(H[j].object),delete H[j];delete D[z]}}delete i[E.id]}function v(E){for(let I in i){let U=i[I];for(let D in U){let z=U[D];if(z[E.id]===void 0)continue;let H=z[E.id];for(let j in H)h(H[j].object),delete H[j];delete z[E.id]}}}function _(E){for(let I in i){let U=i[I],D=E.isInstancedMesh===!0?E.id:0,z=U[D];if(z!==void 0){for(let H in z){let j=z[H];for(let Q in j)h(j[Q].object),delete j[Q];delete z[H]}delete U[D],Object.keys(U).length===0&&delete i[I]}}}function L(){R(),a=!0,n!==s&&(n=s,c(n.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:m,disableUnusedAttributes:x}}function Iv(r,e,t){let i;function s(l){i=l}function n(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];t.update(p,i,1)}this.setMode=s,this.render=n,this.renderInstances=a,this.renderMultiDraw=o}function Dv(r,e,t,i){let s;function n(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==wi&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ri&&v!==gi&&!_&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:T}}function Nv(r){let e=this,t=null,i=0,s=!1,n=!1,a=new Mi,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,f=r.get(p);if(!s||g===null||g.length===0||n&&!m)n?h(null):c();else{let x=n?0:i,M=x*4,y=f.clippingState||null;l.value=y,y=h(g,u,M,d);for(let w=0;w!==M;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,u,d,g){let S=p!==null?p.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let f=d+S*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,y=d;M!==S;++M,y+=4)a.copy(p[M]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Wn=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new yn(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new At(5,5,5),n=new Ni({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:Yr});n.uniforms.tEquirect.value=t;let a=new dt(s,n),o=t.minFilter;return t.minFilter===ir&&(t.minFilter=Qt),new Us(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(n)}},Pd=256,Ov=3,Uv=20,Zd=256,Qd=16,Fv=3,Bv=new C,zv=new We,gl=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Us(1,10,null),this._boxMesh=new dt(new At(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,n={}){let{size:a=256,position:o=Bv}=n,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(zv));let m=new Us(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pd,jc(e))}_fromTexture(e,t){e.mapping===Qr||e.mapping===zs?this._setSize(e.image.length===0?Pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Rd(e,!1,!1),i=Math.log2(e)-Ov;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,n=this._cubeCamera;s.material=i,n.renderTarget=e,n.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),n.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qr||e.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hv(),this._integrationMaterial=kv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(t/Qd);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-Fv)n.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Zd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gv());let i=this._blurMaterial,s=i.uniforms,n=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=n.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(n,0,i)}};function Rd(r,e,t){return new Wn(r,{minFilter:ir,generateMipmaps:e,type:Ti,colorSpace:on,depthBuffer:t})}function jn(r,e,t){return new Ni({name:r,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:$t,blending:Yr,depthTest:!1,depthWrite:!1})}function Hv(){return jn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function kv(){return jn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function Gv(){return jn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Cd(){return jn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(){return jn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vv(r){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):n(u)}function n(u){if(u&&u.isTexture){let d=u.mapping;if(d===Hs||d===Po)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new Wn(g.height);return S.fromEquirectangularTexture(r,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Hs||d===Po,S=d===Qr||d===zs;if(g||S){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new gl(r)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||S&&x&&l(x)?(i===null&&(i=new gl(r)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Hs?u.mapping=Qr:d===Po&&(u.mapping=zs),u}function l(u){let d=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Wv(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=r.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hr("WebGLRenderer: "+i+" extension not supported."),s}}}function jv(r,e,t,i){let s={},n=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=n.get(g);S&&(e.remove(S),n.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)e.update(S[m],r.ARRAY_BUFFER)}function p(g){let S=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let x=S!==null?S.array.length:m.array.length/3-1,M=m.count>=65535?fn:pn,y=new M(Math.ceil(x/3)*6,1),w=y.array;if(S!==null){let v=S.array;f=S.version;for(let _=0,L=0;_<x;_+=3){let R=v[_+0],E=v[_+1],I=v[_+2];w[L++]=R,w[L++]=E,w[L++]=E,w[L++]=I,w[L++]=I,w[L++]=R}}else{f=m.version;for(let v=0,_=0;v<x;v+=3){let L=v+0,R=v+1,E=v+2;w[_++]=L,w[_++]=R,w[_++]=R,w[_++]=E,w[_++]=E,w[_++]=L}}y.version=f;let T=n.get(g);T&&e.remove(T),n.set(g,y)}function u(g){let S=n.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&p(g)}else p(g);return n.get(g)}function d(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Xv(r,e,t){let i;function s(p){i=p}let n,a;function o(p){n=p.type,a=p.bytesPerElement}function l(p,u){r.drawElements(i,u,n,p*a),t.update(u,i,1)}function c(p,u,d){d!==0&&(r.drawElementsInstanced(i,u,n,p*a,d),t.update(u,i,d))}function h(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,n,p,0,d);let g=0;for(let S=0;S<d;S++)g+=u[S];t.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qv(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(n/3);break;case r.LINES:t.lines+=o*(n/2);break;case r.LINE_STRIP:t.lines+=o*(n-1);break;case r.LINE_LOOP:t.lines+=o*n;break;case r.POINTS:t.points+=o*n;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Kv(r,e,t){let i=new WeakMap,s=new ht;function n(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==p){let d=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",d)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;g===!0&&(y=1),S===!0&&(y=2),m===!0&&(y=3);let w=o.attributes.position.count*y,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*T*4*p),_=new hn(v,w,T,p);_.type=gi,_.needsUpdate=!0;let L=y*4;for(let R=0;R<p;R++){let E=f[R],I=x[R],U=M[R],D=w*T*4*R;for(let z=0;z<E.count;z++){let H=z*L;g===!0&&(s.fromBufferAttribute(E,z),v[D+H+0]=s.x,v[D+H+1]=s.y,v[D+H+2]=s.z,v[D+H+3]=0),S===!0&&(s.fromBufferAttribute(I,z),v[D+H+4]=s.x,v[D+H+5]=s.y,v[D+H+6]=s.z,v[D+H+7]=0),m===!0&&(s.fromBufferAttribute(U,z),v[D+H+8]=s.x,v[D+H+9]=s.y,v[D+H+10]=s.z,v[D+H+11]=U.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new ne(w,T)},i.set(o,u),o.addEventListener("dispose",d)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:n}}function Yv(r,e,t,i,s){let n=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=e.get(c,p);if(n.get(u)!==h&&(e.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;n.get(d)!==h&&(d.update(),n.set(d,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Jv={[wc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Pc]:"CINEON_TONE_MAPPING",[Zr]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Zv(r,e,t,i,s,n){let a=new oi(e,t,{type:r,depthBuffer:s,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ut;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let p=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new dt(h,p),d=new tr(-1,1,1,-1,0,1),g=null,S=null,m=!1,f,x=null,M=[],y=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let v=0;v<M.length;v++){let _=M[v];_.setSize&&_.setSize(w,T)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let T=a.width,v=a.height;M.length>0&&o===null&&(o=new oi(T,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new oi(T,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&M.some(L=>L.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new $i(T,v),n===!0&&(c.format=rr,c.type=$r)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let L=0;L<M.length;L++){let R=M[L];R.setSize&&R.setSize(T,v),_&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===Oi&&M.length===0)return!1;if(x=T,T!==null){let v=T.width,_=T.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return y===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Oi,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=f,m=!0;let v=a,_=o;for(let L=0;L<M.length;L++){let R=M[L];R.enabled!==!1&&(R.render(w,_,v,T),R.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(g!==w.outputColorSpace||S!==w.toneMapping){g=w.outputColorSpace,S=w.toneMapping,p.defines={},st.getTransfer(g)===ct&&(p.defines.SRGB_TRANSFER="");let L=Jv[S];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(x),w.render(u,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var $d=new Zt,ep=new $i(1,1),tp=new Sn(1),ip=new hn,rp=new Ya,sp=new yn,Id=[],Dd=[],Nd=new Float32Array(16),Od=new Float32Array(9),Ud=new Float32Array(4);function Ws(r,e,t){let i=r[0];if(i<=0||i>0)return r;let s=e*t,n=Id[s];if(n===void 0&&(n=new Float32Array(s),Id[s]=n),e!==0){i.toArray(n,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(n,o)}return n}function Lt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function vl(r,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Qv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function $v(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function ex(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function tx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function ix(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;Ud.set(i),r.uniformMatrix2fv(this.addr,!1,Ud),It(t,i)}}function rx(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;Od.set(i),r.uniformMatrix3fv(this.addr,!1,Od),It(t,i)}}function sx(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;Nd.set(i),r.uniformMatrix4fv(this.addr,!1,Nd),It(t,i)}}function nx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ax(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function ox(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function lx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function cx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function hx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function ux(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function dx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function xl(r){return r.version===0&&(r.compareFunction=kc,r.needsUpdate=!0),r}function px(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_2D_SHADOW?n=xl(ep):n=$d,t.setTexture2D(e||n,s)}function fx(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||rp,s)}function mx(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_CUBE_SHADOW?n=xl(tp):n=sp,t.setTextureCube(e||n,s)}function gx(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ip,s)}function vx(r){switch(r){case 5126:return Qv;case 35664:return $v;case 35665:return ex;case 35666:return tx;case 35674:return ix;case 35675:return rx;case 35676:return sx;case 5124:case 35670:return nx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function xx(r,e){r.uniform1fv(this.addr,e)}function yx(r,e){let t=Ws(e,this.size,2);r.uniform2fv(this.addr,t)}function Sx(r,e){let t=Ws(e,this.size,3);r.uniform3fv(this.addr,t)}function Mx(r,e){let t=Ws(e,this.size,4);r.uniform4fv(this.addr,t)}function _x(r,e){let t=Ws(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function bx(r,e){let t=Ws(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ax(r,e){let t=Ws(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Tx(r,e){r.uniform1iv(this.addr,e)}function wx(r,e){r.uniform2iv(this.addr,e)}function Ex(r,e){r.uniform3iv(this.addr,e)}function Px(r,e){r.uniform4iv(this.addr,e)}function Rx(r,e){r.uniform1uiv(this.addr,e)}function Cx(r,e){r.uniform2uiv(this.addr,e)}function Lx(r,e){r.uniform3uiv(this.addr,e)}function Ix(r,e){r.uniform4uiv(this.addr,e)}function Dx(r,e,t){let i=this.cache,s=e.length,n=vl(t,s);Lt(i,n)||(r.uniform1iv(this.addr,n),It(i,n));let a;this.type===r.SAMPLER_2D_SHADOW?a=xl(ep):a=$d;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,n[o])}function Nx(r,e,t){let i=this.cache,s=e.length,n=vl(t,s);Lt(i,n)||(r.uniform1iv(this.addr,n),It(i,n));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rp,n[a])}function Ox(r,e,t){let i=this.cache,s=e.length,n=vl(t,s);Lt(i,n)||(r.uniform1iv(this.addr,n),It(i,n));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=xl(tp):a=sp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,n[o])}function Ux(r,e,t){let i=this.cache,s=e.length,n=vl(t,s);Lt(i,n)||(r.uniform1iv(this.addr,n),It(i,n));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ip,n[a])}function Fx(r){switch(r){case 5126:return xx;case 35664:return yx;case 35665:return Sx;case 35666:return Mx;case 35674:return _x;case 35675:return bx;case 35676:return Ax;case 5124:case 35670:return Tx;case 35667:case 35671:return wx;case 35668:case 35672:return Ex;case 35669:case 35673:return Px;case 5125:return Rx;case 36294:return Cx;case 36295:return Lx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Ux}}var eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vx(t.type)}},th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fx(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let n=0,a=s.length;n!==a;++n){let o=s[n];o.setValue(e,t[o.id],i)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function Fd(r,e){r.seq.push(e),r.map[e.id]=e}function Bx(r,e,t){let i=r.name,s=i.length;for(Qc.lastIndex=0;;){let n=Qc.exec(i),a=Qc.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fd(t,c===void 0?new eh(o,r,e):new th(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new ih(o),Fd(t,h)),t=h}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Bx(o,l,this)}let s=[],n=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):n.push(a);s.length>0&&(this.seq=s.concat(n))}setValue(e,t,i,s){let n=this.map[t];n!==void 0&&n.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let n=0,a=t.length;n!==a;++n){let o=t[n],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,n=e.length;s!==n;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Bd(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var zx=37297,Hx=0;function kx(r,e){let t=r.split(`
`),i=[],s=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=s;a<n;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var zd=new $e;function Gx(r){st._getMatrix(zd,st.workingColorSpace,r);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case ln:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Hd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let n=/ERROR: 0:(\d+)/.exec(s);if(n){let a=parseInt(n[1]);return t.toUpperCase()+`

`+s+`

`+kx(r.getShaderSource(e),a)}else return s}function Vx(r,e){let t=Gx(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wx={[wc]:"Linear",[Ec]:"Reinhard",[Pc]:"Cineon",[Zr]:"ACESFilmic",[Cc]:"AgX",[Lc]:"Neutral",[Rc]:"Custom"};function jx(r,e){let t=Wx[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new C;function Xx(){st.getLuminanceCoefficients(ml);let r=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vn).join(`
`)}function Kx(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yx(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let n=r.getActiveAttrib(e,s),a=n.name,o=1;n.type===r.FLOAT_MAT2&&(o=2),n.type===r.FLOAT_MAT3&&(o=3),n.type===r.FLOAT_MAT4&&(o=4),t[a]={type:n.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Vn(r){return r!==""}function kd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(r){return r.replace(Jx,Zx)}function Zx(r,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rh(t)}var Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(r){return r.replace(Qx,$x)}function $x(r,e,t,i){let s="";for(let n=parseInt(e);n<parseInt(t);n++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return s}function Wd(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var ey={[Nn]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function ty(r){return ey[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iy={[zs]:"ENVMAP_MODE_REFRACTION"};function ry(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":iy[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function ny(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":sy[r.combine]||"ENVMAP_BLENDING_NONE"}function ay(r,e,t,i){let s=r.getContext(),n=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ty(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ry(t),p=ny(t),u=qx(t),d=Kx(n),g=s.createProgram(),S,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vn).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Vn).join(`
`),m.length>0&&(m+=`
`)):(S=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vn).join(`
`),m=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?it.tonemapping_pars_fragment:"",t.toneMapping!==Oi?jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Vx("linearToOutputTexel",t.outputColorSpace),Xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vn).join(`
`)),a=rh(a),a=kd(a,t),a=Gd(a,t),o=rh(o),o=kd(o,t),o=Gd(o,t),a=Vd(a),o=Vd(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=f+S+a,M=f+m+o,y=Bd(s,s.VERTEX_SHADER,x),w=Bd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(r.debug.checkShaderErrors){let E=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(w)||"",D=E.trim(),z=I.trim(),H=U.trim(),j=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,g,y,w);else{let X=Hd(s,y,"vertex"),q=Hd(s,w,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+X+`
`+q)}else D!==""?Je("WebGLProgram: Program Info Log:",D):(z===""||H==="")&&(Q=!1);Q&&(R.diagnostics={runnable:j,programLog:D,vertexShader:{log:z,prefix:S},fragmentShader:{log:H,prefix:m}})}s.deleteShader(y),s.deleteShader(w),v=new Gs(s,g),_=Yx(s,g)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,zx)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var oy=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nh(e),t.set(e,i)),i}},nh=class{constructor(e){this.id=oy++,this.code=e,this.usedTimes=0}};function ly(r){return r===Ar||r===Hn||r===kn}function cy(r,e,t,i,s,n){let a=new un,o=new sh,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,_,L,R,E,I){let U=R.fog,D=E.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,j=e.get(v.envMap||z,H),Q=u[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=q!==void 0?q.length:0,Pe=0;D.morphAttributes.position!==void 0&&(Pe=1),D.morphAttributes.normal!==void 0&&(Pe=2),D.morphAttributes.color!==void 0&&(Pe=3);let ke,K,oe,me;if(Q){let Ie=Fi[Q];ke=Ie.vertexShader,K=Ie.fragmentShader}else{ke=v.vertexShader,K=v.fragmentShader;let Ie=o.getVertexShaderStage(v),yt=o.getFragmentShaderStage(v);o.update(v,Ie,yt),oe=Ie.id,me=yt.id}let Ne=r.getRenderTarget(),ue=r.state.buffers.depth.getReversed(),Ce=E.isInstancedMesh===!0,Be=E.isBatchedMesh===!0,we=!!v.map,Le=!!v.matcap,te=!!j,le=te&&j.isPMREMTexture===!0,de=!!v.aoMap,ve=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,Oe=!!v.normalMap,k=!!v.displacementMap,$=!!v.emissiveMap,re=!!v.metalnessMap,ce=!!v.roughnessMap,Re=v.anisotropy>0,N=v.clearcoat>0,Ue=v.diffuseRoughness>0,He=v.dispersion>0,Ye=v.retroreflectivity>0,he=v.iridescence>0,ft=v.sheen>0,Ge=v.transmission>0,Ke=Re&&!!v.anisotropyMap,P=N&&!!v.clearcoatMap,b=N&&!!v.clearcoatNormalMap,V=N&&!!v.clearcoatRoughnessMap,ae=Ue&&!!v.diffuseRoughnessMap,Z=he&&!!v.iridescenceMap,_e=he&&!!v.iridescenceThicknessMap,xe=ft&&!!v.sheenColorMap,B=ft&&!!v.sheenRoughnessMap,ie=!!v.specularMap,Ee=!!v.specularColorMap,O=!!v.specularIntensityMap,J=Ge&&!!v.transmissionMap,se=Ge&&!!v.thicknessMap,fe=!!v.gradientMap,ye=!!v.alphaMap,ge=v.alphaTest>0,je=!!v.alphaHash,Se=!!v.extensions,ze=Oi;v.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ze=r.toneMapping);let Ze=le?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,nt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:ke,fragmentShader:K,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:me,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Be,batchingColor:Be&&E._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&E.instanceColor!==null,instancingMorph:Ce&&E.morphTexture!==null,outputColorSpace:Ne===null?r.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:Le,envMap:te,envMapMode:te&&j.mapping,envMapPMREM:le,envMapMaxLod:le?Ze.length-1:null,envMapSize:le?Ze[0].width:null,aoMap:de,lightMap:ve,bumpMap:Ae,normalMap:Oe,displacementMap:k,emissiveMap:$,normalMapObjectSpace:Oe&&v.normalMapType===ad,normalMapTangentSpace:Oe&&v.normalMapType===pl,packedNormalMap:Oe&&v.normalMapType===pl&&ly(v.normalMap.format),metalnessMap:re,roughnessMap:ce,anisotropy:Re,anisotropyMap:Ke,clearcoat:N,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Ue,diffuseRoughnessMap:ae,dispersion:He,retroreflection:Ye,iridescence:he,iridescenceMap:Z,iridescenceThicknessMap:_e,sheen:ft,sheenColorMap:xe,sheenRoughnessMap:B,specularMap:ie,specularColorMap:Ee,specularIntensityMap:O,transmission:Ge,transmissionMap:J,thicknessMap:se,gradientMap:fe,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:ge,alphaHash:je,combine:v.combine,mapUv:we&&d(v.map.channel),aoMapUv:de&&d(v.aoMap.channel),lightMapUv:ve&&d(v.lightMap.channel),bumpMapUv:Ae&&d(v.bumpMap.channel),normalMapUv:Oe&&d(v.normalMap.channel),displacementMapUv:k&&d(v.displacementMap.channel),emissiveMapUv:$&&d(v.emissiveMap.channel),metalnessMapUv:re&&d(v.metalnessMap.channel),roughnessMapUv:ce&&d(v.roughnessMap.channel),anisotropyMapUv:Ke&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:B&&d(v.sheenRoughnessMap.channel),specularMapUv:ie&&d(v.specularMap.channel),specularColorMapUv:Ee&&d(v.specularColorMap.channel),specularIntensityMapUv:O&&d(v.specularIntensityMap.channel),transmissionMapUv:J&&d(v.transmissionMap.channel),thicknessMapUv:se&&d(v.thicknessMap.channel),alphaMapUv:ye&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Oe||Re),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(we||ye),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Oe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ue,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Pe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:I.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:ze,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:$&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wt,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function S(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)_.push(L),_.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(_,v),f(_,v),_.push(r.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function m(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function f(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let _=u[v.type],L;if(_){let R=Fi[_];L=Td.clone(R.uniforms)}else L=v.uniforms;return L}function M(v,_){let L=h.get(_);return L!==void 0?++L.usedTimes:(L=new ay(r,_,v,s),c.push(L),h.set(_,L)),L}function y(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function hy(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function s(a,o,l){r.get(a)[o]=l}function n(){r=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:n}}function uy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function jd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Xd(){let r=[],e=0,t=[],i=[],s=[];function n(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,S,m,f){let x=r[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:f},r[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=g,x.materialVariant=a(u),x.groupOrder=S,x.renderOrder=u.renderOrder,x.z=m,x.group=f),e++,x}function l(u,d,g,S,m,f,x){x.reversedDepth===!0&&(m=-m);let M=o(u,d,g,S,m,f);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(u,d,g,S,m,f){let x=o(u,d,g,S,m,f);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||uy),i.length>1&&i.sort(d||jd),s.length>1&&s.sort(d||jd)}function p(){for(let u=e,d=r.length;u<d;u++){let g=r[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:n,push:l,unshift:c,finish:p,sort:h}}function dy(){let r=new WeakMap;function e(i,s){let n=r.get(i),a;return n===void 0?(a=new Xd,r.set(i,[a])):s>=n.length?(a=new Xd,n.push(a)):a=n[s],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function py(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new We};break;case"SpotLight":t={position:new C,direction:new C,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function fy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var my=0;function gy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function vy(r){let e=new py,t=fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,n=new et,a=new et;function o(c){let h=0,p=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,g=0,S=0,m=0,f=0,x=0,M=0,y=0,w=0,T=0,v=0,_=0,L=0,R=0;c.sort(gy);for(let I=0,U=c.length;I<U;I++){let D=c[I],z=D.color,H=D.intensity,j=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ar?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*H,p+=z.g*H,u+=z.b*H;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],H);R++}else if(D.isSunLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=ee,i.sunShadowMap[g]=Q;let Pe=q.getViewportCount();for(let ke=0;ke<Pe;ke++)i.sunShadowMatrix[S+ke]=q.getMatrix(ke),i.sunShadowCascade[S+ke]=q._cascadeData[ke];S+=Pe,g++}i.sun[d]=X,d++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=X,m++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(z).multiplyScalar(H),X.distance=j,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[x]=X;let q=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,q.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[x]=q.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,i.spotShadow[x]=ee,i.spotShadowMap[x]=Q,v++}x++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(z).multiplyScalar(H),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=X,M++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,i.pointShadow[f]=ee,i.pointShadowMap[f]=Q,i.pointShadowMatrix[f]=D.shadow.matrix,T++}i.point[f]=X,f++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(H),X.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[y]=X,y++}}M>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;let E=i.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==f||E.spotLength!==x||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==g||E.numDirectionalShadows!==w||E.numPointShadows!==T||E.numSpotShadows!==v||E.numSpotMaps!==_||E.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=M,i.point.length=f,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+_-L,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,E.sunLength=d,E.directionalLength=m,E.pointLength=f,E.spotLength=x,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=g,E.numDirectionalShadows=w,E.numPointShadows=T,E.numSpotShadows=v,E.numSpotMaps=_,E.numLightProbes=R,i.version=my++)}function l(c,h){let p=0,u=0,d=0,g=0,S=0,m=0,f=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),p++}else if(y.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),u++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let w=i.rectArea[S];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),a.identity(),n.copy(y.matrixWorld),n.premultiply(f),a.extractRotation(n),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(y.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),d++}else if(y.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function qd(r){let e=new vy(r),t=[],i=[],s=[];function n(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xy(r){let e=new WeakMap;function t(s,n=0){let a=e.get(s),o;return a===void 0?(o=new qd(r),e.set(s,[o])):n>=a.length?(o=new qd(r),a.push(o)):o=a[n],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`,My=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],_y=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Kd=new et,Gn=new C,$c=new C;function by(r,e,t){let i=new Qi,s=new ne,n=new ne,a=new ht,o=new fo,l=new mo,c={},h=t.maxTextureSize,p={[br]:$t,[$t]:br,[Wt]:Wt},u=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:yy,fragmentShader:Sy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new dt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nn;let f=this.type;this.render=function(T,v,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Fu&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nn);let L=r.getRenderTarget(),R=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Yr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=f!==this.type;U&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=T.length;D<z;D++){let H=T[D],j=H.shadow;if(j===void 0){Je("WebGLShadowMap:",H,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Q=j.getFrameExtents();s.multiply(Q),n.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(n.x=Math.floor(h/Q.x),s.x=n.x*Q.x,j.mapSize.x=n.x),s.y>h&&(n.y=Math.floor(h/Q.y),s.y=n.y*Q.y,j.mapSize.y=n.y));let X=r.state.buffers.depth.getReversed();if(j.camera._reversedDepth=X,j.map===null||U===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Fs){if(H.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new oi(s.x,s.y,{format:Ar,type:Ti,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),j.map.texture.name=H.name+".shadowMap",j.map.depthTexture=new $i(s.x,s.y,gi),j.map.depthTexture.name=H.name+".shadowMapDepth",j.map.depthTexture.format=Ji,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ot,j.map.depthTexture.magFilter=Ot}else H.isPointLight?(j.map=new Wn(s.x),j.map.depthTexture=new Sn(s.x,Ai)):(j.map=new oi(s.x,s.y),j.map.depthTexture=new $i(s.x,s.y,Ai)),j.map.depthTexture.name=H.name+".shadowMap",j.map.depthTexture.format=Ji,this.type===Nn?(j.map.depthTexture.compareFunction=X?Hc:zc,j.map.depthTexture.minFilter=Qt,j.map.depthTexture.magFilter=Qt):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ot,j.map.depthTexture.magFilter=Ot);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let q=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();H.isPointLight!==!0&&j.updateMatrices(H,_);let ee=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:_.layers;for(let Pe=0;Pe<q;Pe++){let ke=j.getCamera(Pe);if(H.isPointLight){let K=j.camera,oe=j.matrix,me=H.distance||K.far;me!==K.far&&(K.far=me,K.updateProjectionMatrix()),Gn.setFromMatrixPosition(H.matrixWorld),K.position.copy(Gn),$c.copy(K.position),$c.add(My[Pe]),K.up.copy(_y[Pe]),K.lookAt($c),K.updateMatrixWorld(),oe.makeTranslation(-Gn.x,-Gn.y,-Gn.z),Kd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Kd,K.coordinateSystem,K.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)r.setRenderTarget(j.map,Pe),r.clear();else{Pe===0&&(r.setRenderTarget(j.map),r.clear());let K=j.getViewport(Pe);a.set(n.x*K.x,n.y*K.y,n.x*K.z,n.y*K.w),I.viewport(a)}i=j.getFrustum(Pe),y(v,_,ke,H,ee,this.type)}j.isPointLightShadow!==!0&&this.type===Fs&&x(j,_),j.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(L,R,E)};function x(T,v){let _=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new oi(s.x,s.y,{format:Ar,type:Ti}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(v,null,_,u,S,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(v,null,_,d,S,null)}function M(T,v,_,L){let R=null,E=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)R=E;else if(R=_.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=R.uuid,U=v.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let z=D[U];z===void 0&&(z=R.clone(),D[U]=z,v.addEventListener("dispose",w)),R=z}if(R.visible=v.visible,R.wireframe=v.wireframe,L===Fs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=r.properties.get(R);I.light=_}return R}function y(T,v,_,L,R,E){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Fs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let U=e.update(T),D=T.material;if(Array.isArray(D)){let z=U.groups;for(let H=0,j=z.length;H<j;H++){let Q=z[H],X=D[Q.materialIndex];if(X&&X.visible){let q=M(T,X,L,E);T.onBeforeShadow(r,T,v,_,U,q,Q),r.renderBufferDirect(_,null,U,q,T,Q),T.onAfterShadow(r,T,v,_,U,q,Q)}}}else if(D.visible){let z=M(T,D,L,E);T.onBeforeShadow(r,T,v,_,U,z,null),r.renderBufferDirect(_,null,U,z,T,null),T.onAfterShadow(r,T,v,_,U,z,null)}}let I=T.children;for(let U=0,D=I.length;U<D;U++)y(I[U],v,_,L,R,E)}function w(T){T.target.removeEventListener("dispose",w);for(let v in c){let _=c[v],L=T.target.uuid;L in _&&(_[L].dispose(),delete _[L])}}}function Ay(r,e){function t(){let O=!1,J=new ht,se=null,fe=new ht(0,0,0,0);return{setMask:function(ye){se!==ye&&!O&&(r.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){O=ye},setClear:function(ye,ge,je,Se,ze){ze===!0&&(ye*=Se,ge*=Se,je*=Se),J.set(ye,ge,je,Se),fe.equals(J)===!1&&(r.clearColor(ye,ge,je,Se),fe.copy(J))},reset:function(){O=!1,se=null,fe.set(-1,0,0,0)}}}function i(){let O=!1,J=!1,se=null,fe=null,ye=null;return{setReversed:function(ge){if(J!==ge){let je=e.get("EXT_clip_control");ge?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),J=ge;let Se=ye;ye=null,this.setClear(Se)}},getReversed:function(){return J},setTest:function(ge){ge?ue(r.DEPTH_TEST):Ce(r.DEPTH_TEST)},setMask:function(ge){se!==ge&&!O&&(r.depthMask(ge),se=ge)},setFunc:function(ge){if(J&&(ge=vd[ge]),fe!==ge){switch(ge){case Fa:r.depthFunc(r.NEVER);break;case Ba:r.depthFunc(r.ALWAYS);break;case za:r.depthFunc(r.LESS);break;case As:r.depthFunc(r.LEQUAL);break;case Ha:r.depthFunc(r.EQUAL);break;case ka:r.depthFunc(r.GEQUAL);break;case Ga:r.depthFunc(r.GREATER);break;case Va:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}fe=ge}},setLocked:function(ge){O=ge},setClear:function(ge){ye!==ge&&(ye=ge,J&&(ge=1-ge),r.clearDepth(ge))},reset:function(){O=!1,se=null,fe=null,ye=null,J=!1}}}function s(){let O=!1,J=null,se=null,fe=null,ye=null,ge=null,je=null,Se=null,ze=null;return{setTest:function(Ze){O||(Ze?ue(r.STENCIL_TEST):Ce(r.STENCIL_TEST))},setMask:function(Ze){J!==Ze&&!O&&(r.stencilMask(Ze),J=Ze)},setFunc:function(Ze,nt,Ie){(se!==Ze||fe!==nt||ye!==Ie)&&(r.stencilFunc(Ze,nt,Ie),se=Ze,fe=nt,ye=Ie)},setOp:function(Ze,nt,Ie){(ge!==Ze||je!==nt||Se!==Ie)&&(r.stencilOp(Ze,nt,Ie),ge=Ze,je=nt,Se=Ie)},setLocked:function(Ze){O=Ze},setClear:function(Ze){ze!==Ze&&(r.clearStencil(Ze),ze=Ze)},reset:function(){O=!1,J=null,se=null,fe=null,ye=null,ge=null,je=null,Se=null,ze=null}}}let n=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},u={},d=new WeakMap,g=[],S=null,m=!1,f=null,x=null,M=null,y=null,w=null,T=null,v=null,_=new We(0,0,0),L=0,R=!1,E=null,I=null,U=null,D=null,z=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Q=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=Q>=2);let q=null,ee={},Pe=r.getParameter(r.SCISSOR_BOX),ke=r.getParameter(r.VIEWPORT),K=new ht().fromArray(Pe),oe=new ht().fromArray(ke);function me(O,J,se,fe){let ye=new Uint8Array(4),ge=r.createTexture();r.bindTexture(O,ge),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let je=0;je<se;je++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(J,0,r.RGBA,1,1,fe,0,r.RGBA,r.UNSIGNED_BYTE,ye):r.texImage2D(J+je,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ye);return ge}let Ne={};Ne[r.TEXTURE_2D]=me(r.TEXTURE_2D,r.TEXTURE_2D,1),Ne[r.TEXTURE_CUBE_MAP]=me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[r.TEXTURE_2D_ARRAY]=me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ne[r.TEXTURE_3D]=me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(r.DEPTH_TEST),a.setFunc(As),Ae(!1),Oe(yc),ue(r.CULL_FACE),de(Yr);function ue(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function Ce(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function Be(O,J){return u[O]!==J?(r.bindFramebuffer(O,J),u[O]=J,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=J),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=J),!0):!1}function we(O,J){let se=g,fe=!1;if(O){se=d.get(J),se===void 0&&(se=[],d.set(J,se));let ye=O.textures;if(se.length!==ye.length||se[0]!==r.COLOR_ATTACHMENT0){for(let ge=0,je=ye.length;ge<je;ge++)se[ge]=r.COLOR_ATTACHMENT0+ge;se.length=ye.length,fe=!0}}else se[0]!==r.BACK&&(se[0]=r.BACK,fe=!0);fe&&r.drawBuffers(se)}function Le(O){return S!==O?(r.useProgram(O),S=O,!0):!1}let te={[Jr]:r.FUNC_ADD,[zu]:r.FUNC_SUBTRACT,[Hu]:r.FUNC_REVERSE_SUBTRACT};te[ku]=r.MIN,te[Gu]=r.MAX;let le={[Vu]:r.ZERO,[Wu]:r.ONE,[ju]:r.SRC_COLOR,[bc]:r.SRC_ALPHA,[Zu]:r.SRC_ALPHA_SATURATE,[Yu]:r.DST_COLOR,[qu]:r.DST_ALPHA,[Xu]:r.ONE_MINUS_SRC_COLOR,[Ac]:r.ONE_MINUS_SRC_ALPHA,[Ju]:r.ONE_MINUS_DST_COLOR,[Ku]:r.ONE_MINUS_DST_ALPHA,[Qu]:r.CONSTANT_COLOR,[$u]:r.ONE_MINUS_CONSTANT_COLOR,[ed]:r.CONSTANT_ALPHA,[td]:r.ONE_MINUS_CONSTANT_ALPHA};function de(O,J,se,fe,ye,ge,je,Se,ze,Ze){if(O===Yr){m===!0&&(Ce(r.BLEND),m=!1);return}if(m===!1&&(ue(r.BLEND),m=!0),O!==Bu){if(O!==f||Ze!==R){if((x!==Jr||w!==Jr)&&(r.blendEquation(r.FUNC_ADD),x=Jr,w=Jr),Ze)switch(O){case Bs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sc:r.blendFunc(r.ONE,r.ONE);break;case Mc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _c:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Qe("WebGLState: Invalid blending: ",O);break}else switch(O){case Bs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Mc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",O);break}M=null,y=null,T=null,v=null,_.set(0,0,0),L=0,f=O,R=Ze}return}ye=ye||J,ge=ge||se,je=je||fe,(J!==x||ye!==w)&&(r.blendEquationSeparate(te[J],te[ye]),x=J,w=ye),(se!==M||fe!==y||ge!==T||je!==v)&&(r.blendFuncSeparate(le[se],le[fe],le[ge],le[je]),M=se,y=fe,T=ge,v=je),(Se.equals(_)===!1||ze!==L)&&(r.blendColor(Se.r,Se.g,Se.b,ze),_.copy(Se),L=ze),f=O,R=!1}function ve(O,J){O.side===Wt?Ce(r.CULL_FACE):ue(r.CULL_FACE);let se=O.side===$t;J&&(se=!se),Ae(se),O.blending===Bs&&O.transparent===!1?de(Yr):de(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),n.setMask(O.colorWrite);let fe=O.stencilWrite;o.setTest(fe),fe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),$(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ue(r.SAMPLE_ALPHA_TO_COVERAGE):Ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(O){E!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),E=O)}function Oe(O){O!==Ou?(ue(r.CULL_FACE),O!==I&&(O===yc?r.cullFace(r.BACK):O===Uu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ce(r.CULL_FACE),I=O}function k(O){O!==U&&(j&&r.lineWidth(O),U=O)}function $(O,J,se){O?(ue(r.POLYGON_OFFSET_FILL),(D!==J||z!==se)&&(D=J,z=se,a.getReversed()&&(J=-J,se=-se),r.polygonOffset(J,se))):Ce(r.POLYGON_OFFSET_FILL)}function re(O){O?ue(r.SCISSOR_TEST):Ce(r.SCISSOR_TEST)}function ce(O){O===void 0&&(O=r.TEXTURE0+H-1),q!==O&&(r.activeTexture(O),q=O)}function Re(O,J,se){se===void 0&&(q===null?se=r.TEXTURE0+H-1:se=q);let fe=ee[se];fe===void 0&&(fe={type:void 0,texture:void 0},ee[se]=fe),(fe.type!==O||fe.texture!==J)&&(q!==se&&(r.activeTexture(se),q=se),r.bindTexture(O,J||Ne[O]),fe.type=O,fe.texture=J)}function N(){let O=ee[q];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ue(){try{r.compressedTexImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function He(){try{r.compressedTexImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ye(){try{r.texSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function he(){try{r.texSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ft(){try{r.compressedTexSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ge(){try{r.compressedTexSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ke(){try{r.texStorage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function P(){try{r.texStorage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function b(){try{r.texImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function V(){try{r.texImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ae(O){return p[O]!==void 0?p[O]:r.getParameter(O)}function Z(O,J){p[O]!==J&&(r.pixelStorei(O,J),p[O]=J)}function _e(O){K.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function xe(O){oe.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),oe.copy(O))}function B(O,J){let se=c.get(J);se===void 0&&(se=new WeakMap,c.set(J,se));let fe=se.get(O);fe===void 0&&(fe=r.getUniformBlockIndex(J,O.name),r.uniformBlockBinding(J,fe,fe),se.set(O,fe))}function ie(O,J,se){let fe=c.get(J).get(O);l[fe]!==se&&(r.bindBufferBase(r.UNIFORM_BUFFER,fe,se),l[fe]=se)}function Ee(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},p={},q=null,ee={},u={},l={},d=new WeakMap,g=[],S=null,m=!1,f=null,x=null,M=null,y=null,w=null,T=null,v=null,_=new We(0,0,0),L=0,R=!1,E=null,I=null,U=null,D=null,z=null,K.set(0,0,r.canvas.width,r.canvas.height),oe.set(0,0,r.canvas.width,r.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:ue,disable:Ce,bindFramebuffer:Be,drawBuffers:we,useProgram:Le,setBlending:de,setMaterial:ve,setFlipSided:Ae,setCullFace:Oe,setLineWidth:k,setPolygonOffset:$,setScissorTest:re,activeTexture:ce,bindTexture:Re,unbindTexture:N,compressedTexImage2D:Ue,compressedTexImage3D:He,texImage2D:b,texImage3D:V,pixelStorei:Z,getParameter:ae,updateUBOMapping:B,uniformBlockBinding:ie,texStorage2D:Ke,texStorage3D:P,texSubImage2D:Ye,texSubImage3D:he,compressedTexSubImage2D:ft,compressedTexSubImage3D:Ge,scissor:_e,viewport:xe,reset:Ee}}function Ty(r,e,t,i,s,n,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,p=new Set,u,d=new WeakMap,g=new Set,S=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,b){return m?new OffscreenCanvas(P,b):cn("canvas")}function x(P,b,V){let ae=1,Z=Ke(P);if((Z.width>V||Z.height>V)&&(ae=V/Math.max(Z.width,Z.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(ae*Z.width),xe=Math.floor(ae*Z.height);u===void 0&&(u=f(_e,xe));let B=b?f(_e,xe):u;return B.width=_e,B.height=xe,B.getContext("2d").drawImage(P,0,0,_e,xe),Je("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+_e+"x"+xe+")."),B}else return"data"in P&&Je("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){r.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(P,b,V,ae,Z,_e=!1){if(P!==null){if(r[P]!==void 0)return r[P];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xe;ae&&(xe=e.get("EXT_texture_norm16"),xe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=b;if(b===r.RED&&(V===r.FLOAT&&(B=r.R32F),V===r.HALF_FLOAT&&(B=r.R16F),V===r.UNSIGNED_BYTE&&(B=r.R8),V===r.UNSIGNED_SHORT&&xe&&(B=xe.R16_EXT),V===r.SHORT&&xe&&(B=xe.R16_SNORM_EXT)),b===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(B=r.R8UI),V===r.UNSIGNED_SHORT&&(B=r.R16UI),V===r.UNSIGNED_INT&&(B=r.R32UI),V===r.BYTE&&(B=r.R8I),V===r.SHORT&&(B=r.R16I),V===r.INT&&(B=r.R32I)),b===r.RG&&(V===r.FLOAT&&(B=r.RG32F),V===r.HALF_FLOAT&&(B=r.RG16F),V===r.UNSIGNED_BYTE&&(B=r.RG8),V===r.UNSIGNED_SHORT&&xe&&(B=xe.RG16_EXT),V===r.SHORT&&xe&&(B=xe.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(B=r.RG8UI),V===r.UNSIGNED_SHORT&&(B=r.RG16UI),V===r.UNSIGNED_INT&&(B=r.RG32UI),V===r.BYTE&&(B=r.RG8I),V===r.SHORT&&(B=r.RG16I),V===r.INT&&(B=r.RG32I)),b===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(B=r.RGB8UI),V===r.UNSIGNED_SHORT&&(B=r.RGB16UI),V===r.UNSIGNED_INT&&(B=r.RGB32UI),V===r.BYTE&&(B=r.RGB8I),V===r.SHORT&&(B=r.RGB16I),V===r.INT&&(B=r.RGB32I)),b===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(B=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(B=r.RGBA16UI),V===r.UNSIGNED_INT&&(B=r.RGBA32UI),V===r.BYTE&&(B=r.RGBA8I),V===r.SHORT&&(B=r.RGBA16I),V===r.INT&&(B=r.RGBA32I)),b===r.RGB&&(V===r.UNSIGNED_SHORT&&xe&&(B=xe.RGB16_EXT),V===r.SHORT&&xe&&(B=xe.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(B=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(B=r.R11F_G11F_B10F)),b===r.RGBA){let ie=_e?ln:st.getTransfer(Z);V===r.FLOAT&&(B=r.RGBA32F),V===r.HALF_FLOAT&&(B=r.RGBA16F),V===r.UNSIGNED_BYTE&&(B=ie===ct?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&xe&&(B=xe.RGBA16_EXT),V===r.SHORT&&xe&&(B=xe.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(B=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(B=r.RGB5_A1)}return(B===r.R16F||B===r.R32F||B===r.RG16F||B===r.RG32F||B===r.RGBA16F||B===r.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function v(P,b){let V;return P?b===null||b===Ai||b===$r?V=r.DEPTH24_STENCIL8:b===gi?V=r.DEPTH32F_STENCIL8:b===ks&&(V=r.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ai||b===$r?V=r.DEPTH_COMPONENT24:b===gi?V=r.DEPTH_COMPONENT32F:b===ks&&(V=r.DEPTH_COMPONENT16),V}function _(P,b){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ot&&P.minFilter!==Qt?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function L(P){let b=new WeakRef(P);i.get(P).__ref=b,g.add(b),S.register(P,b,b)}function R(P){let b=i.get(P).__ref;b!==void 0&&(g.delete(b),S.unregister(b))}function E(P){U(P.target)}function I(P){D(P.target)}function U(P){P.removeEventListener("dispose",E),R(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&p.delete(P)}function D(P){P.removeEventListener("dispose",I),R(P),Q(P)}function z(){for(let P of g){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):U(b))}g.clear(),p.clear()}function H(P){let b=i.get(P);if(b.__webglInit===void 0)return;let V=P.source,ae=d.get(V);if(ae){let Z=ae[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&j(P),Object.keys(ae).length===0&&d.delete(V)}i.remove(P)}function j(P){let b=i.get(P);r.deleteTexture(b.__webglTexture);let V=P.source,ae=d.get(V);delete ae[b.__cacheKey],a.memory.textures--}function Q(P){let b=i.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&U(V),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let _e=0;_e<b.__webglFramebuffer[Z].length;_e++)r.deleteFramebuffer(b.__webglFramebuffer[Z][_e]);else r.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)r.deleteFramebuffer(b.__webglFramebuffer[Z]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ae=P.textures;for(let Z=0,_e=ae.length;Z<_e;Z++){let xe=i.get(ae[Z]);xe.__webglTexture&&(r.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(ae[Z])}i.remove(P)}let X=0;function q(){X=0}function ee(){return X}function Pe(P){X=P}function ke(){let P=X;return P>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,P}function K(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function oe(P,b){let V=i.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let ae=P.image;if(ae===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(V,P,b);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+b)}function me(P,b){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ve(V,P,b);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+b)}function Ne(P,b){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ve(V,P,b);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+b)}function ue(P,b){let V=i.get(P);if(P.version>0&&V.__version!==P.version){Ae(V,P,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+b)}let Ce={[Wa]:r.REPEAT,[Ci]:r.CLAMP_TO_EDGE,[ja]:r.MIRRORED_REPEAT},Be={[Ot]:r.NEAREST,[sd]:r.NEAREST_MIPMAP_NEAREST,[On]:r.NEAREST_MIPMAP_LINEAR,[Qt]:r.LINEAR,[Ro]:r.LINEAR_MIPMAP_NEAREST,[ir]:r.LINEAR_MIPMAP_LINEAR},we={[ld]:r.NEVER,[kc]:r.ALWAYS,[cd]:r.LESS,[zc]:r.LEQUAL,[hd]:r.EQUAL,[Hc]:r.GEQUAL,[ud]:r.GREATER,[dd]:r.NOTEQUAL};function Le(P,b){if(b.type===gi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Qt||b.magFilter===Ro||b.magFilter===On||b.magFilter===ir||b.minFilter===Qt||b.minFilter===Ro||b.minFilter===On||b.minFilter===ir)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Ce[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Ce[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Ce[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Be[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Be[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,we[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ot||b.minFilter!==On&&b.minFilter!==ir||b.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function te(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E),L(b));let ae=b.source,Z=d.get(ae);Z===void 0&&(Z={},d.set(ae,Z));let _e=K(b);if(_e!==P.__cacheKey){Z[_e]===void 0&&(Z[_e]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Z[_e].usedTimes++;let xe=Z[P.__cacheKey];xe!==void 0&&(Z[P.__cacheKey].usedTimes--,xe.usedTimes===0&&j(b)),P.__cacheKey=_e,P.__webglTexture=Z[_e].texture}return V}function le(P,b,V){return Math.floor(Math.floor(P/V)/b)}function de(P,b,V,ae){let Z=P.updateRanges;if(Z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,V,ae,b.data);else{Z.sort((Ee,O)=>Ee.start-O.start);let _e=0;for(let Ee=1;Ee<Z.length;Ee++){let O=Z[_e],J=Z[Ee],se=O.start+O.count,fe=le(J.start,b.width,4),ye=le(O.start,b.width,4);J.start<=se+1&&fe===ye&&le(J.start+J.count-1,b.width,4)===fe?O.count=Math.max(O.count,J.start+J.count-O.start):(++_e,Z[_e]=J)}Z.length=_e+1;let xe=t.getParameter(r.UNPACK_ROW_LENGTH),B=t.getParameter(r.UNPACK_SKIP_PIXELS),ie=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let Ee=0,O=Z.length;Ee<O;Ee++){let J=Z[Ee],se=Math.floor(J.start/4),fe=Math.ceil(J.count/4),ye=se%b.width,ge=Math.floor(se/b.width),je=fe;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(r.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(r.TEXTURE_2D,0,ye,ge,je,1,V,ae,b.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,xe),t.pixelStorei(r.UNPACK_SKIP_PIXELS,B),t.pixelStorei(r.UNPACK_SKIP_ROWS,ie)}}function ve(P,b,V){let ae=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=r.TEXTURE_3D);let Z=te(P,b),_e=b.source;t.bindTexture(ae,P.__webglTexture,r.TEXTURE0+V);let xe=i.get(_e);if(_e.version!==xe.__version||Z===!0){if(t.activeTexture(r.TEXTURE0+V),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let Se=st.getPrimaries(st.workingColorSpace),ze=b.colorSpace===sr?null:st.getPrimaries(b.colorSpace),Ze=b.colorSpace===sr||Se===ze?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let B=x(b.image,!1,s.maxTextureSize);B=Ge(b,B);let ie=n.convert(b.format,b.colorSpace),Ee=n.convert(b.type),O=T(b.internalFormat,ie,Ee,b.normalized,b.colorSpace,b.isVideoTexture);Le(ae,b);let J,se=b.mipmaps,fe=b.isVideoTexture!==!0,ye=xe.__version===void 0||Z===!0,ge=_e.dataReady,je=_(b,B);if(b.isDepthTexture)O=v(b.format===rr,b.type),ye&&(fe?t.texStorage2D(r.TEXTURE_2D,1,O,B.width,B.height):t.texImage2D(r.TEXTURE_2D,0,O,B.width,B.height,0,ie,Ee,null));else if(b.isDataTexture)if(se.length>0){fe&&ye&&t.texStorage2D(r.TEXTURE_2D,je,O,se[0].width,se[0].height);for(let Se=0,ze=se.length;Se<ze;Se++)J=se[Se],fe?ge&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,J.width,J.height,ie,Ee,J.data):t.texImage2D(r.TEXTURE_2D,Se,O,J.width,J.height,0,ie,Ee,J.data);b.generateMipmaps=!1}else fe?(ye&&t.texStorage2D(r.TEXTURE_2D,je,O,B.width,B.height),ge&&de(b,B,ie,Ee)):t.texImage2D(r.TEXTURE_2D,0,O,B.width,B.height,0,ie,Ee,B.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,je,O,se[0].width,se[0].height,B.depth);for(let Se=0,ze=se.length;Se<ze;Se++)if(J=se[Se],b.format!==wi)if(ie!==null)if(fe){if(ge)if(b.layerUpdates.size>0){let Ze=Zc(J.width,J.height,b.format,b.type);for(let nt of b.layerUpdates){let Ie=J.data.subarray(nt*Ze/J.data.BYTES_PER_ELEMENT,(nt+1)*Ze/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,nt,J.width,J.height,1,ie,Ie)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,J.width,J.height,B.depth,ie,J.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Se,O,J.width,J.height,B.depth,0,J.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ge&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,J.width,J.height,B.depth,ie,Ee,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Se,O,J.width,J.height,B.depth,0,ie,Ee,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{fe&&ye&&t.texStorage2D(r.TEXTURE_2D,je,O,se[0].width,se[0].height);for(let Se=0,ze=se.length;Se<ze;Se++)J=se[Se],b.format!==wi?ie!==null?fe?ge&&t.compressedTexSubImage2D(r.TEXTURE_2D,Se,0,0,J.width,J.height,ie,J.data):t.compressedTexImage2D(r.TEXTURE_2D,Se,O,J.width,J.height,0,J.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ge&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,J.width,J.height,ie,Ee,J.data):t.texImage2D(r.TEXTURE_2D,Se,O,J.width,J.height,0,ie,Ee,J.data)}else if(b.isDataArrayTexture)if(fe){if(ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,je,O,B.width,B.height,B.depth),ge)if(b.layerUpdates.size>0){let Se=Zc(B.width,B.height,b.format,b.type);for(let ze of b.layerUpdates){let Ze=B.data.subarray(ze*Se/B.data.BYTES_PER_ELEMENT,(ze+1)*Se/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ze,B.width,B.height,1,ie,Ee,Ze)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,ie,Ee,B.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,O,B.width,B.height,B.depth,0,ie,Ee,B.data);else if(b.isData3DTexture)fe?(ye&&t.texStorage3D(r.TEXTURE_3D,je,O,B.width,B.height,B.depth),ge&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,ie,Ee,B.data)):t.texImage3D(r.TEXTURE_3D,0,O,B.width,B.height,B.depth,0,ie,Ee,B.data);else if(b.isFramebufferTexture){if(ye)if(fe)t.texStorage2D(r.TEXTURE_2D,je,O,B.width,B.height);else{let Se=B.width,ze=B.height;for(let Ze=0;Ze<je;Ze++)t.texImage2D(r.TEXTURE_2D,Ze,O,Se,ze,0,ie,Ee,null),Se>>=1,ze>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){let Se=r.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),B.parentNode!==Se){Se.appendChild(B),p.add(b),Se.onpaint=ze=>{let Ze=ze.changedElements;for(let nt of p)Ze.includes(nt.image)&&(nt.needsUpdate=!0)},Se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,B);else{let ze=r.RGBA,Ze=r.RGBA,nt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ze,Ze,nt,B)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(se.length>0){if(fe&&ye){let Se=Ke(se[0]);t.texStorage2D(r.TEXTURE_2D,je,O,Se.width,Se.height)}for(let Se=0,ze=se.length;Se<ze;Se++)J=se[Se],fe?ge&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,ie,Ee,J):t.texImage2D(r.TEXTURE_2D,Se,O,ie,Ee,J);b.generateMipmaps=!1}else if(fe){if(ye){let Se=Ke(B);t.texStorage2D(r.TEXTURE_2D,je,O,Se.width,Se.height)}ge&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ie,Ee,B)}else t.texImage2D(r.TEXTURE_2D,0,O,ie,Ee,B);M(b)&&b.mipmapsAutoUpdate===!0&&y(ae),xe.__version=_e.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ae(P,b,V){if(b.image.length!==6)return;let ae=te(P,b),Z=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+V);let _e=i.get(Z);if(Z.version!==_e.__version||ae===!0){t.activeTexture(r.TEXTURE0+V);let xe=st.getPrimaries(st.workingColorSpace),B=b.colorSpace===sr?null:st.getPrimaries(b.colorSpace),ie=b.colorSpace===sr||xe===B?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Ee=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,J=[];for(let Ie=0;Ie<6;Ie++)!Ee&&!O?J[Ie]=x(b.image[Ie],!0,s.maxCubemapSize):J[Ie]=O?b.image[Ie].image:b.image[Ie],J[Ie]=Ge(b,J[Ie]);let se=J[0],fe=n.convert(b.format,b.colorSpace),ye=n.convert(b.type),ge=T(b.internalFormat,fe,ye,b.normalized,b.colorSpace),je=b.isVideoTexture!==!0,Se=_e.__version===void 0||ae===!0,ze=Z.dataReady,Ze=_(b,se);Le(r.TEXTURE_CUBE_MAP,b);let nt;if(b.isDepthTexture){if(ge=v(b.format===rr,b.type),Se)if(je)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ge,se.width,se.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ge,se.width,se.height,0,fe,ye,null)}else if(Ee){je&&Se&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ze,ge,se.width,se.height);for(let Ie=0;Ie<6;Ie++){nt=J[Ie].mipmaps;for(let yt=0;yt<nt.length;yt++){let _t=nt[yt];b.format!==wi?fe!==null?je?ze&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,0,0,_t.width,_t.height,fe,_t.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,ge,_t.width,_t.height,0,_t.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?ze&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,0,0,_t.width,_t.height,fe,ye,_t.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,ge,_t.width,_t.height,0,fe,ye,_t.data)}}}else{if(nt=b.mipmaps,je&&Se){nt.length>0&&Ze++;let Ie=Ke(J[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ze,ge,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(O){je?ze&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,J[Ie].width,J[Ie].height,fe,ye,J[Ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ge,J[Ie].width,J[Ie].height,0,fe,ye,J[Ie].data);for(let yt=0;yt<nt.length;yt++){let _t=nt[yt].image[Ie].image;je?ze&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,0,0,_t.width,_t.height,fe,ye,_t.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,ge,_t.width,_t.height,0,fe,ye,_t.data)}}else{je?ze&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,fe,ye,J[Ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ge,fe,ye,J[Ie]);for(let yt=0;yt<nt.length;yt++){let _t=nt[yt];je?ze&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,0,0,fe,ye,_t.image[Ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,ge,fe,ye,_t.image[Ie])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),_e.__version=Z.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Oe(P,b,V,ae,Z,_e){let xe=n.convert(V.format,V.colorSpace),B=n.convert(V.type),ie=T(V.internalFormat,xe,B,V.normalized,V.colorSpace),Ee=i.get(b),O=i.get(V);if(O.__renderTarget=b,!Ee.__hasExternalTextures){let J=Math.max(1,b.width>>_e),se=Math.max(1,b.height>>_e);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?t.texImage3D(Z,_e,ie,J,se,b.depth,0,xe,B,null):t.texImage2D(Z,_e,ie,J,se,0,xe,B,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),he(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,Z,O.__webglTexture,0,Ye(b)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,Z,O.__webglTexture,_e),t.bindFramebuffer(r.FRAMEBUFFER,null)}function k(P,b,V){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){let ae=b.depthTexture,Z=ae&&ae.isDepthTexture?ae.type:null,_e=v(b.stencilBuffer,Z),xe=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;he(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ye(b),_e,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye(b),_e,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,_e,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,P)}else{let ae=b.textures;for(let Z=0;Z<ae.length;Z++){let _e=ae[Z],xe=n.convert(_e.format,_e.colorSpace),B=n.convert(_e.type),ie=T(_e.internalFormat,xe,B,_e.normalized,_e.colorSpace);he(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ye(b),ie,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye(b),ie,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ie,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function $(P,b,V){let ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(b.depthTexture);Z.__renderTarget=b;let _e=ae?b.depthTexture.image[0]:b.depthTexture.image;(!Z.__webglTexture||_e.width!==b.width||_e.height!==b.height)&&(_e.width=b.width,_e.height=b.height,b.depthTexture.needsUpdate=!0),ae?ue(b.depthTexture,0):oe(b.depthTexture,0);let xe=Z.__webglTexture,B=Ye(b),ie=ae?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,Ee=b.depthTexture.format===rr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ji)he(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,ie,xe,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,ie,xe,0);else if(b.depthTexture.format===rr)he(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,ie,xe,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,ie,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(P){let b=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",Z)};ae.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=ae}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)$(b.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?$(b.__webglFramebuffer[0],P,0):$(b.__webglFramebuffer,P,0);else if(V){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=r.createRenderbuffer(),k(b.__webglDepthbuffer[ae],P,!1);else{let Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer[ae];r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),k(b.__webglDepthbuffer,P,!1);else{let ae=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,ae,r.RENDERBUFFER,Z)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ce(P,b,V){let ae=i.get(P);b!==void 0&&Oe(ae.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&re(P)}function Re(P){let b=P.texture,V=i.get(P),ae=i.get(b);P.addEventListener("dispose",I),L(P);let Z=P.textures,_e=P.isWebGLCubeRenderTarget===!0,xe=Z.length>1;if(xe||(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=b.version,a.memory.textures++),_e){V.__webglFramebuffer=[];for(let B=0;B<6;B++)if(b.mipmaps.length>0){V.__webglFramebuffer[B]=[];for(let ie=0;ie<b.mipmaps.length;ie++)V.__webglFramebuffer[B][ie]=r.createFramebuffer()}else V.__webglFramebuffer[B]=r.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let B=0;B<b.mipmaps.length;B++)V.__webglFramebuffer[B]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(xe)for(let B=0,ie=Z.length;B<ie;B++){let Ee=i.get(Z[B]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&he(P)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let B=0;B<Z.length;B++){let ie=Z[B];V.__webglColorRenderbuffer[B]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[B]);let Ee=n.convert(ie.format,ie.colorSpace),O=n.convert(ie.type),J=T(ie.internalFormat,Ee,O,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),se=Ye(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,se,J,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,V.__webglColorRenderbuffer[B])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),k(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(_e){t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),Le(r.TEXTURE_CUBE_MAP,b);for(let B=0;B<6;B++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)Oe(V.__webglFramebuffer[B][ie],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+B,ie);else Oe(V.__webglFramebuffer[B],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);M(b)?y(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let B=0,ie=Z.length;B<ie;B++){let Ee=Z[B],O=i.get(Ee),J=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,O.__webglTexture),Le(J,Ee),Oe(V.__webglFramebuffer,P,Ee,r.COLOR_ATTACHMENT0+B,J,0),M(Ee)&&y(J)}t.unbindTexture()}else{let B=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(B,ae.__webglTexture),Le(B,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)Oe(V.__webglFramebuffer[ie],P,b,r.COLOR_ATTACHMENT0,B,ie);else Oe(V.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,B,0);M(b)?y(B):b.mipmaps.length>0&&r.texParameteri(B,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&re(P)}function N(P){let b=P.textures;for(let V=0,ae=b.length;V<ae;V++){let Z=b[V];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let _e=w(P),xe=i.get(Z).__webglTexture;t.bindTexture(_e,xe),y(_e),t.unbindTexture()}}}let Ue=[];function He(P){if(P.samples>0){if(he(P)===!1){let b=P.textures,V=P.width,ae=P.height,Z=r.COLOR_BUFFER_BIT,_e=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=i.get(P),B=b.length>1;if(B)for(let ie=0;ie<b.length;ie++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ie=0;ie<b.length;ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),B){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[ie]);let Ee=i.get(b[ie]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ee,0)}r.blitFramebuffer(0,0,V,ae,0,0,V,ae,Z,r.NEAREST),l===!0&&(Ue.length=0,Ue.push(r.COLOR_ATTACHMENT0+ie),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ue.push(_e),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),B)for(let ie=0;ie<b.length;ie++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,xe.__webglColorRenderbuffer[ie]);let Ee=i.get(b[ie]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.TEXTURE_2D,Ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ye(P){return Math.min(s.maxSamples,P.samples)}function he(P){let b=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ft(P){let b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Ge(P,b){let V=P.colorSpace,ae=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==on&&V!==sr&&(st.getTransfer(V)===ct?(ae!==wi||Z!==ri)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",V)),b}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=q,this.getTextureUnits=ee,this.setTextureUnits=Pe,this.setTexture2D=oe,this.setTexture2DArray=me,this.setTexture3D=Ne,this.setTextureCube=ue,this.rebindTextures=ce,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=he,this.dispose=z}function wy(r,e){function t(i,s=sr){let n,a=st.getTransfer(s);if(i===ri)return r.UNSIGNED_BYTE;if(i===Lo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Io)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Oc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Uc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dc)return r.BYTE;if(i===Nc)return r.SHORT;if(i===ks)return r.UNSIGNED_SHORT;if(i===Co)return r.INT;if(i===Ai)return r.UNSIGNED_INT;if(i===gi)return r.FLOAT;if(i===Ti)return r.HALF_FLOAT;if(i===Fc)return r.ALPHA;if(i===Bc)return r.RGB;if(i===wi)return r.RGBA;if(i===Ji)return r.DEPTH_COMPONENT;if(i===rr)return r.DEPTH_STENCIL;if(i===Do)return r.RED;if(i===No)return r.RED_INTEGER;if(i===Ar)return r.RG;if(i===Oo)return r.RG_INTEGER;if(i===Uo)return r.RGBA_INTEGER;if(i===Un||i===Fn||i===Bn||i===zn)if(a===ct)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Un)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Un)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===Bo||i===zo||i===Ho)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Fo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ho)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ko||i===Go||i===Vo||i===Wo||i===jo||i===Hn||i===Xo)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===ko||i===Go)return a===ct?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Vo)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wo)return n.COMPRESSED_R11_EAC;if(i===jo)return n.COMPRESSED_SIGNED_R11_EAC;if(i===Hn)return n.COMPRESSED_RG11_EAC;if(i===Xo)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qo||i===Ko||i===Yo||i===Jo||i===Zo||i===Qo||i===$o||i===el||i===tl||i===il||i===rl||i===sl||i===nl||i===al)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===qo)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ko)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yo)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zo)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$o)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return a===ct?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===ll||i===cl)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===ol)return a===ct?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ul||i===kn||i===dl)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===hl)return n.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ni({vertexShader:Ey,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends Ii{constructor(e,t){super();let i=this,s=null,n=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,g=null,S=typeof XRWebGLBinding<"u",m=new ah,f={},x=t.getContextAttributes(),M=null,y=null,w=[],T=[],v=new ne,_=null,L=null,R=new Ft;R.viewport=new ht;let E=new Ft;E.viewport=new ht;let I=[R,E],U=new Eo,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=w[K];return oe===void 0&&(oe=new Rs,w[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=w[K];return oe===void 0&&(oe=new Rs,w[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=w[K];return oe===void 0&&(oe=new Rs,w[K]=oe),oe.getHandSpace()};function H(K){let oe=T.indexOf(K.inputSource);if(oe===-1)return;let me=w[oe];me!==void 0&&(me.update(K.inputSource,K.frame,c||a),me.dispatchEvent({type:K.type,data:K.inputSource}))}function j(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<w.length;K++){let oe=T[K];oe!==null&&(T[K]=null,w[K].disconnect(oe))}D=null,z=null,m.reset();for(let K in f)delete f[K];if(e.setRenderTarget(M),d=null,u=null,p=null,s=null,y=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){n=K,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",j),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,me=null,Ne=null;x.depth&&(Ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?rr:Ji,me=x.stencil?$r:Ai);let ue={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:n};p=this.getBinding(),u=p.createProjectionLayer(ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new oi(u.textureWidth,u.textureHeight,{format:wi,type:ri,depthTexture:new $i(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:n};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new oi(d.framebufferWidth,d.framebufferHeight,{format:wi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let oe=0;oe<K.removed.length;oe++){let me=K.removed[oe],Ne=T.indexOf(me);Ne>=0&&(T[Ne]=null,w[Ne].disconnect(me))}for(let oe=0;oe<K.added.length;oe++){let me=K.added[oe],Ne=T.indexOf(me);if(Ne===-1){for(let Ce=0;Ce<w.length;Ce++)if(Ce>=T.length){T.push(me),Ne=Ce;break}else if(T[Ce]===null){T[Ce]=me,Ne=Ce;break}if(Ne===-1)break}let ue=w[Ne];ue&&ue.connect(me)}}function X(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let oe=K.near,me=K.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(me=m.depthFar)),U.near=E.near=R.near=oe,U.far=E.far=R.far=me,(D!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,z=U.far),U.layers.mask=K.layers.mask|6,R.layers.mask=U.layers.mask&-5,E.layers.mask=U.layers.mask&-3;let Ne=K.parent,ue=U.cameras;X(U,Ne);for(let Ce=0;Ce<ue.length;Ce++)X(ue[Ce],Ne);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),q(K,U,Ne)};function q(K,oe,me){me===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Es*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return f[K]};let ee=null;function Pe(K,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ne=!1;me.length!==U.cameras.length&&(U.cameras.length=0,Ne=!0);for(let Ce=0;Ce<me.length;Ce++){let Be=me[Ce],we=null;if(d!==null)we=d.getViewport(Be);else{let te=p.getViewSubImage(u,Be);we=te.viewport,Ce===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let Le=I[Ce];Le===void 0&&(Le=new Ft,Le.layers.enable(Ce),Le.viewport=new ht,I[Ce]=Le),Le.matrix.fromArray(Be.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Be.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(we.x,we.y,we.width,we.height),Ce===0&&(U.matrix.copy(Le.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ne===!0&&U.cameras.push(Le)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Ce=p.getDepthInformation(me[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(ue&&ue.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let Ce=0;Ce<me.length;Ce++){let Be=me[Ce].camera;if(Be){let we=f[Be];we||(we=new Mn,f[Be]=we);let Le=p.getCameraImage(Be);we.sourceTexture=Le}}}}for(let me=0;me<w.length;me++){let Ne=T[me],ue=w[me];Ne!==null&&ue!==void 0&&ue.update(Ne,oe,c||a)}ee&&ee(K,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let ke=new Yd;ke.setAnimationLoop(Pe),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}},Ry=new et,np=new $e;np.set(-1,0,0,0,1,0,0,0,1);function Cy(r,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Kc(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,M,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(m,f):f.isMeshLambertMaterial?(n(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(m,f),p(m,f)):f.isMeshPhongMaterial?(n(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(m,f),u(m,f),f.isMeshPhysicalMaterial&&d(m,f,y)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),S(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===$t&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===$t&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=e.get(f),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(np),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,x){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$t&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let x=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ly(r,e,t,i){let s={},n={};function a(x,M){let y=M.program;i.uniformBlockBinding(x,y,s[x.id])}function o(x,M){let y=s[x.id];y===void 0&&(g(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(x,w);let T=e.render.frame;n[x.id]!==T&&(c(x),n[x.id]=T)}function l(x){let M=r.createBuffer(),y=x.__size,w=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,y,w),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],y=x.uniforms,w=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let T=0,v=y.length;T<v;T++){let _=y[T];if(Array.isArray(_))for(let L=0,R=_.length;L<R;L++)h(_[L],T,L,w);else h(_,T,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(x,M,y,w){if(u(x,M,y,w)===!0){let T=x.__offset,v=x.value;if(Array.isArray(v)){let _=0;for(let L=0;L<v.length;L++){let R=v[L],E=S(R,!0);p(R,x.__data,_),_+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,x.__data)}}function p(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function u(x,M,y,w){let T=x.value,v=M+"_"+y;if(Array.isArray(T)){w[v]===void 0&&(w[v]=[]);let _=w[v],L=!1;for(let R=0;R<T.length;R++)d(T[R],_,R)===!0&&(L=!0);return L}return d(T,w,v)}function d(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let w=M[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){let M=x.uniforms,y=0,w=16;for(let v=0,_=M.length;v<_;v++){let L=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,E=L.length;R<E;R++){let I=L[R],U=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(M[v])||Array.isArray(I.value),z=y;for(let j=0,Q=U.length;j<Q;j++){let X=U[j],q=S(X,D),ee=y%w,Pe=ee%q.boundary,ke=ee+Pe;y+=Pe,ke!==0&&w-ke<q.storage&&(y+=w-ke),j===0&&(z=y),y+=q.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((y-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}let T=y%w;return T>0&&(y+=w-T),x.__size=y,x.__cache={},this}function S(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let M=x.target;M.removeEventListener("dispose",m),r.deleteBuffer(s[M.id]),delete s[M.id],delete n[M.id]}function f(){for(let x in s)r.deleteBuffer(s[x]);s={},n={}}return{bind:a,update:o,dispose:f}}var Iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Dy(){return Ui===null&&(Ui=new mn(Iy,16,16,Ar,Ti),Ui.name="DFG_LUT",Ui.minFilter=Qt,Ui.magFilter=Qt,Ui.wrapS=Ci,Ui.wrapT=Ci,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Vs=class{constructor(e={}){let{canvas:t=fd(),context:i=null,depth:s=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ri}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let S=d,m=new Set([Uo,Oo,No]),f=new Set([ri,Ai,ks,$r,Lo,Io]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,T=null,v=[],_=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,E=!1,I=null,U=null,D=null,z=null;this._outputColorSpace=Jt;let H=0,j=0,Q=null,X=-1,q=null,ee=new ht,Pe=new ht,ke=null,K=new We(0),oe=0,me=t.width,Ne=t.height,ue=1,Ce=null,Be=null,we=new ht(0,0,me,Ne),Le=new ht(0,0,me,Ne),te=!1,le=new Qi,de=new xn,ve=!1,Ae=!1,Oe=new et,k=new C,$=new ht,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function Re(){return Q===null?ue:1}let N=i;function Ue(A,F){return t.getContext(A,F)}let He,Ye,he,ft,Ge,Ke,P,b,V,ae,Z,_e,xe,B,ie,Ee,O,J,se,fe,ye,ge,je;try{let A={alpha:!0,depth:s,stencil:n,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),N===null){let F="webgl2";if(N=Ue(F,A),N===null)throw Ue(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(A){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Qe("WebGLRenderer: "+A.message),A}function Se(){He=new Wv(N),He.init(),ye=new wy(N,He),Ye=new Dv(N,He,e,ye),he=new Ay(N,He),Ye.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),U=N.createFramebuffer(),D=N.createFramebuffer(),z=N.createFramebuffer(),ft=new qv(N),Ge=new hy,Ke=new Ty(N,He,he,Ge,Ye,ye,ft),P=new Vv(R),b=new Ym(N),ge=new Lv(N,b),V=new jv(N,b,ft,ge),ae=new Yv(N,V,b,ge,ft),J=new Kv(N,Ye,Ke),ie=new Nv(Ge),Z=new cy(R,P,He,Ye,ge,ie),_e=new Cy(R,Ge),xe=new dy,B=new xy(He),O=new Cv(R,P,he,ae,g,l),Ee=new by(R,ae,Ye),je=new Ly(N,ft,Ye,he),se=new Iv(N,He,ft),fe=new Xv(N,He,ft),ft.programs=Z.programs,R.capabilities=Ye,R.extensions=He,R.properties=Ge,R.renderLists=xe,R.shadowMap=Ee,R.state=he,R.info=ft}S!==ri&&(L=new Zv(S,t.width,t.height,o,s,n));let ze=new oh(R,N);this.xr=ze,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=He.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=He.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A!==void 0&&(ue=A,this.setSize(me,Ne,!1))},this.getSize=function(A){return A.set(me,Ne)},this.setSize=function(A,F,Y=!0){if(ze.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}me=A,Ne=F,t.width=Math.floor(A*ue),t.height=Math.floor(F*ue),Y===!0&&(t.style.width=A+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(me*ue,Ne*ue).floor()},this.setDrawingBufferSize=function(A,F,Y){me=A,Ne=F,ue=Y,t.width=Math.floor(A*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(S===ri){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,F,Y,W){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,F,Y,W),he.viewport(ee.copy(we).multiplyScalar(Re()).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,F,Y,W){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,F,Y,W),he.scissor(Pe.copy(Le).multiplyScalar(Re()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){he.setScissorTest(te=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){Be=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Y=!0){let W=0;if(A){let G=!1;if(Q!==null){let pe=Q.texture.format;G=m.has(pe)}if(G){let pe=Q.texture.type,be=f.has(pe),Me=O.getClearColor(),De=O.getClearAlpha(),qe=Me.r,rt=Me.g,at=Me.b;be?(x[0]=qe,x[1]=rt,x[2]=at,x[3]=De,N.clearBufferuiv(N.COLOR,0,x)):(M[0]=qe,M[1]=rt,M[2]=at,M[3]=De,N.clearBufferiv(N.COLOR,0,M))}else W|=N.COLOR_BUFFER_BIT}F&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),O.dispose(),xe.dispose(),B.dispose(),Ke.dispose(),Ge.dispose(),P.dispose(),ae.dispose(),V.dispose(),ge.dispose(),je.dispose(),Z.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",jh),ze.removeEventListener("sessionend",Xh),Ir.stop()};function Ze(A){A.preventDefault(),Vc("WebGLRenderer: Context Lost."),E=!0}function nt(){Vc("WebGLRenderer: Context Restored."),E=!1;let A=ft.autoReset,F=Ee.enabled,Y=Ee.autoUpdate,W=Ee.needsUpdate,G=Ee.type;Se(),ft.autoReset=A,Ee.enabled=F,Ee.autoUpdate=Y,Ee.needsUpdate=W,Ee.type=G}function Ie(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function yt(A){let F=A.target;F.removeEventListener("dispose",yt),_t(F)}function _t(A){vf(A),Ge.remove(A)}function vf(A){let F=Ge.get(A).programs;F!==void 0&&(F.forEach(function(Y){Z.releaseProgram(Y)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Y,W,G,pe){F===null&&(F=re);let be=G.isMesh&&G.matrixWorld.determinantAffine()<0,Me=Sf(A,F,Y,W,G);he.setMaterial(W,be);let De=Y.index,qe=1;if(W.wireframe===!0){if(De=V.getWireframeAttribute(Y),De===void 0)return;qe=2}let rt=Y.drawRange,at=Y.attributes.position,Fe=rt.start*qe,lt=(rt.start+rt.count)*qe;pe!==null&&(Fe=Math.max(Fe,pe.start*qe),lt=Math.min(lt,(pe.start+pe.count)*qe)),De!==null?(Fe=Math.max(Fe,0),lt=Math.min(lt,De.count)):at!=null&&(Fe=Math.max(Fe,0),lt=Math.min(lt,at.count));let Rt=lt-Fe;if(Rt<0||Rt===1/0)return;ge.setup(G,W,Me,Y,De);let mt,gt=se;if(De!==null&&(mt=b.get(De),gt=fe,gt.setIndex(mt)),G.isMesh)W.wireframe===!0?(he.setLineWidth(W.wireframeLinewidth*Re()),gt.setMode(N.LINES)):gt.setMode(N.TRIANGLES);else if(G.isLine){let wt=W.linewidth;wt===void 0&&(wt=1),he.setLineWidth(wt*Re()),G.isLineSegments?gt.setMode(N.LINES):G.isLineLoop?gt.setMode(N.LINE_LOOP):gt.setMode(N.LINE_STRIP)}else G.isPoints?gt.setMode(N.POINTS):G.isSprite&&gt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(He.get("WEBGL_multi_draw"))gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let wt=G._multiDrawStarts,Ve=G._multiDrawCounts,Kt=G._multiDrawCount,Dr=De?b.get(De).bytesPerElement:1,Nr=Ge.get(W).currentProgram.getUniforms();for(let Ht=0;Ht<Kt;Ht++)Nr.setValue(N,"_gl_DrawID",Ht),gt.render(wt[Ht]/Dr,Ve[Ht])}else if(G.isInstancedMesh)gt.renderInstances(Fe,Rt,G.count);else if(Y.isInstancedBufferGeometry){let wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ve=Math.min(Y.instanceCount,wt);gt.renderInstances(Fe,Rt,Ve)}else gt.render(Fe,Rt)};function Wh(A,F,Y,W){I!==null&&A.isNodeMaterial&&I.setObject(W,A),ve===!0&&ie.setState(A,Y,!1),A.transparent===!0&&A.side===Wt&&A.forceSinglePass===!1?(A.side=$t,A.needsUpdate=!0,Ks(A,F,W),A.side=br,A.needsUpdate=!0,Ks(A,F,W),A.side=Wt):Ks(A,F,W)}this.compile=function(A,F,Y=null){Y===null&&(Y=A),I!==null&&I.renderStart(A,F,Y),T=B.get(Y),T.init(F),_.push(T),Y.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),A!==Y&&A.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Ae=this.localClippingEnabled,ve=ie.init(this.clippingPlanes,Ae),ve===!0&&ie.setGlobalState(this.clippingPlanes,F),I!==null&&Ee.render(T.state.shadowsArray,Y,F);let W=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pe=G.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){let Me=pe[be];Wh(Me,Y,F,G),W.add(Me)}else Wh(pe,Y,F,G),W.add(pe)}),T=_.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(A,F,Y=null){let W=this.compile(A,F,Y);return new Promise(G=>{function pe(){if(W.forEach(function(be){let Me=Ge.get(be).currentProgram;(Me===void 0||Me.isReady())&&W.delete(be)}),W.size===0){G(A);return}setTimeout(pe,10)}He.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ul=null;function xf(A){Ul&&Ul(A)}function jh(){Ir.stop()}function Xh(){Ir.start()}let Ir=new Yd;Ir.setAnimationLoop(xf),typeof self<"u"&&Ir.setContext(self),this.setAnimationLoop=function(A){Ul=A,ze.setAnimationLoop(A),A===null?Ir.stop():Ir.start()},ze.addEventListener("sessionstart",jh),ze.addEventListener("sessionend",Xh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(A,F);let Y=ze.enabled===!0&&ze.isPresenting===!0,W=L!==null&&(Q===null||Y)&&L.begin(R,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(F),F=ze.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,Q),T=B.get(A,_.length),T.init(F),T.state.textureUnits=Ke.getTextureUnits(),_.push(T),Oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?de.setFromArrayCamera(F):le.setFromProjectionMatrix(Oe,di,F.reversedDepth),Ae=this.localClippingEnabled,ve=ie.init(this.clippingPlanes,Ae),w=xe.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,ze.enabled===!0&&ze.isPresenting===!0){let pe=R.xr.getDepthSensingMesh();pe!==null&&Fl(pe,F,-1/0,R.sortObjects)}Fl(A,F,0,R.sortObjects),w.finish(),I!==null&&I.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(Ce,Be),ce=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,ce&&O.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ie.beginShadows();let G=T.state.shadowsArray;if(Ee.render(G,A,F),ve===!0&&ie.endShadows(),(W&&L.hasRenderPass())===!1){let pe=w.opaque,be=w.transmissive;if(T.setupLights(),F.isArrayCamera){let Me=F.cameras;if(be.length>0)for(let De=0,qe=Me.length;De<qe;De++){let rt=Me[De];Kh(pe,be,A,rt)}ce&&O.render(A);for(let De=0,qe=Me.length;De<qe;De++){let rt=Me[De];qh(w,A,rt,rt.viewport)}}else be.length>0&&Kh(pe,be,A,F),ce&&O.render(A),qh(w,A,F)}Q!==null&&j===0&&(Ke.updateMultisampleRenderTarget(Q),Ke.updateRenderTargetMipmap(Q)),W&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),ge.resetDefaultState(),X=-1,q=null,_.pop(),_.length>0?(T=_[_.length-1],Ke.setTextureUnits(T.state.textureUnits),ve===!0&&ie.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function Fl(A,F,Y,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let pe=F.isArrayCamera?de:le;if(!A.frustumCulled||A.intersectsFrustum(pe)){W&&$.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Oe);let be=ae.update(A),Me=A.material;Me.visible&&w.push(A,be,Me,Y,$.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let pe=F.isArrayCamera?de:le;if(!A.frustumCulled||A.intersectsFrustum(pe)){let be=ae.update(A),Me=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),$.copy(be.boundingSphere.center)),$.applyMatrix4(A.matrixWorld).applyMatrix4(Oe)),Array.isArray(Me)){let De=be.groups;for(let qe=0,rt=De.length;qe<rt;qe++){let at=De[qe],Fe=Me[at.materialIndex];Fe&&Fe.visible&&w.push(A,be,Fe,Y,$.z,at,F)}}else Me.visible&&w.push(A,be,Me,Y,$.z,null,F)}}}let G=A.children;for(let pe=0,be=G.length;pe<be;pe++)Fl(G[pe],F,Y,W)}function qh(A,F,Y,W){let{opaque:G,transmissive:pe,transparent:be}=A;T.setupLightsView(Y),ve===!0&&ie.setGlobalState(R.clippingPlanes,Y),W&&he.viewport(ee.copy(W)),G.length>0&&aa(G,F,Y),pe.length>0&&aa(pe,F,Y),be.length>0&&aa(be,F,Y),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Kh(A,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let at=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new oi(1,1,{generateMipmaps:!0,type:at?Ti:ri,minFilter:ir,samples:Math.max(4,Ye.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let G=T.state.transmissionRenderTarget[W.id],pe=W.viewport||ee;G.setSize(pe.z*R.transmissionResolutionScale,pe.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Me=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(G),R.getClearColor(K),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),ce&&O.render(Y);let qe=R.toneMapping;R.toneMapping=Oi;let rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),ve===!0&&ie.setGlobalState(R.clippingPlanes,W),aa(A,Y,W),Ke.updateMultisampleRenderTarget(G),Ke.updateRenderTargetMipmap(G),He.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Fe=0,lt=F.length;Fe<lt;Fe++){let Rt=F[Fe],{object:mt,geometry:gt,material:wt,group:Ve}=Rt;if(wt.side===Wt&&mt.layers.test(W.layers)){let Kt=wt.side;wt.side=$t,wt.needsUpdate=!0,Yh(mt,Y,W,gt,wt,Ve),wt.side=Kt,wt.needsUpdate=!0,at=!0}}at===!0&&(Ke.updateMultisampleRenderTarget(G),Ke.updateRenderTargetMipmap(G))}R.setRenderTarget(be,Me,De),R.setClearColor(K,oe),rt!==void 0&&(W.viewport=rt),R.toneMapping=qe}function aa(A,F,Y){let W=F.isScene===!0?F.overrideMaterial:null;for(let G=0,pe=A.length;G<pe;G++){let be=A[G],{object:Me,geometry:De,group:qe}=be,rt=be.material;rt.allowOverride===!0&&W!==null&&(rt=W),Me.layers.test(Y.layers)&&Yh(Me,F,Y,De,rt,qe)}}function Yh(A,F,Y,W,G,pe){I!==null&&G.isNodeMaterial&&I.setObject(A,G),A.onBeforeRender(R,F,Y,W,G,pe),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(R,F,Y,W,A,pe),G.transparent===!0&&G.side===Wt&&G.forceSinglePass===!1?(G.side=$t,G.needsUpdate=!0,R.renderBufferDirect(Y,F,W,G,A,pe),G.side=br,G.needsUpdate=!0,R.renderBufferDirect(Y,F,W,G,A,pe),G.side=Wt):R.renderBufferDirect(Y,F,W,G,A,pe),A.onAfterRender(R,F,Y,W,G,pe)}function Jh(A){let F=0;for(let Y of A)Y.texture!==null&&F++;return F}function Ks(A,F,Y){F.isScene!==!0&&(F=re);let W=Ge.get(A),G=T.state.lights,pe=T.state.shadowsArray,be=G.state.version,Me=Z.getParameters(A,G.state,pe,F,Y,T.state.lightProbeGridArray),De=Z.getProgramCacheKey(Me),qe=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=P.get(A.envMap||W.environment,rt),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",yt),qe=new Map,W.programs=qe,W.programVariants=new Map);let at=qe.get(De);if(at!==void 0){if(W.currentProgram===at&&W.lightsStateVersion===be)return Qh(A,Me),at}else Me.uniforms=Z.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,Y,Me),A.onBeforeCompile(Me,R),at=Z.acquireProgram(Me,De),qe.set(De,at),W.uniforms=Me.uniforms;let Fe=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=ie.uniform),Qh(A,Me),W.needsLights=_f(A),W.lightsStateVersion=be,W.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.sunLights.value=G.state.sun,Fe.sunLightShadows.value=G.state.sunShadow,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.sunShadowMatrix.value=G.state.sunShadowMatrix,Fe.sunShadowCascade.value=G.state.sunShadowCascade,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),W.numLightProbeGrids=Jh(T.state.lightProbeGridArray),W.currentProgram=at,W.uniformsList=null,at}function yf(A,F,Y,W,G){let pe=Ge.get(A),be=pe.currentProgram.id+","+W+","+G,Me=pe.programVariants.get(be);return Me===void 0?(Me=Ks(A,F,Y),pe.programVariants.set(be,Me)):(pe.currentProgram=Me,pe.uniformsList=null,pe.outputColorSpace=W,pe.toneMapping=G),Me}function Zh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Gs.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Qh(A,F){let Y=Ge.get(A);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Sf(A,F,Y,W,G){F.isScene!==!0&&(F=re),Ke.resetTextureUnits();let pe=F.fog,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Me=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:st.workingColorSpace,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,qe=P.get(W.envMap||be,De),rt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,Rt=!!Y.morphAttributes.color,mt=Oi;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(mt=R.toneMapping);let gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=gt!==void 0?gt.length:0,Ve=Ge.get(W),Kt=T.state.lights;if(ve===!0&&(Ae===!0||A!==q)){let St=A===q&&W.id===X;ie.setState(W,A,St)}let Dr=!1,Nr=!1;W.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Kt.state.version||G.isBatchedMesh&&Ve.batching===!1||!G.isBatchedMesh&&Ve.batching===!0||G.isBatchedMesh&&Ve.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ve.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ve.instancing===!1||!G.isInstancedMesh&&Ve.instancing===!0||G.isSkinnedMesh&&Ve.skinning===!1||!G.isSkinnedMesh&&Ve.skinning===!0||G.isInstancedMesh&&Ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ve.instancingMorph===!1&&G.morphTexture!==null||Ve.envMap!==qe||W.fog===!0&&Ve.fog!==pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==rt||Ve.vertexTangents!==at||Ve.morphTargets!==Fe||Ve.morphNormals!==lt||Ve.morphColors!==Rt||Ve.morphTargetsCount!==wt||Ve.numLightProbeGrids!==Jh(T.state.lightProbeGridArray)?Dr=!0:(Ve.outputColorSpace!==Me||Ve.toneMapping!==mt)&&(Nr=!0):(Dr=!0,Ve.__version=W.version);let Ht=Ve.currentProgram;(Dr===!0||Nr===!0)&&(Ht=Nr===!0?yf(W,F,G,Me,mt):Ks(W,F,G),I&&W.isNodeMaterial&&I.onUpdateProgram(W,Ht,Ve));let oa=!1,hr=!1,Or=!1,ot=Ht.getUniforms(),Ut=Ve.uniforms;if(he.useProgram(Ht.program)&&(oa=!0,hr=!0,Or=!0),W.id!==X&&(X=W.id,hr=!0),oa||q!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(N,"projectionMatrix",A.projectionMatrix),ot.setValue(N,"viewMatrix",A.matrixWorldInverse);let St=ot.map.cameraPosition;St!==void 0&&St.setValue(N,k.setFromMatrixPosition(A.matrixWorld)),Ye.logarithmicDepthBuffer&&ot.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ot.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,hr=!0,Or=!0)}if(Ve.needsLights&&(Kt.state.sunShadowMap.length>0&&ot.setValue(N,"sunShadowMap",Kt.state.sunShadowMap,Ke),Kt.state.directionalShadowMap.length>0&&ot.setValue(N,"directionalShadowMap",Kt.state.directionalShadowMap,Ke),Kt.state.spotShadowMap.length>0&&ot.setValue(N,"spotShadowMap",Kt.state.spotShadowMap,Ke),Kt.state.pointShadowMap.length>0&&ot.setValue(N,"pointShadowMap",Kt.state.pointShadowMap,Ke)),G.isSkinnedMesh){ot.setOptional(N,G,"bindMatrix"),ot.setOptional(N,G,"bindMatrixInverse");let St=G.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ot.setValue(N,"boneTexture",St.boneTexture,Ke))}G.isBatchedMesh&&(ot.setOptional(N,G,"batchingTexture"),ot.setValue(N,"batchingTexture",G._matricesTexture,Ke),ot.setOptional(N,G,"batchingIdTexture"),ot.setValue(N,"batchingIdTexture",G._indirectTexture,Ke),ot.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&ot.setValue(N,"batchingColorTexture",G._colorsTexture,Ke));let vi=Y.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&J.update(G,Y,Ht),(hr||Ve.receiveShadow!==G.receiveShadow)&&(Ve.receiveShadow=G.receiveShadow,ot.setValue(N,"receiveShadow",G.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Ut.envMapIntensity.value=F.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=Dy()),hr){if(ot.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ve.needsLights&&Mf(Ut,Or),pe&&W.fog===!0&&_e.refreshFogUniforms(Ut,pe),_e.refreshMaterialUniforms(Ut,W,ue,Ne,T.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let St=y,Yt=0;for(let Gi of T.state.lightProbeGridArray)Gi.texture!==null&&(St.textures[Yt]=Gi.texture,St.min[Yt]=Gi.boundingBox.min,St.max[Yt]=Gi.boundingBox.max,St.resolution[Yt]=Gi.resolution,Yt++);for(let Gi in St)St[Gi].length=Yt;Ut.probesSH.value=St.textures,Ut.probesMin.value=St.min,Ut.probesMax.value=St.max,Ut.probesResolution.value=St.resolution}Gs.upload(N,Zh(Ve),Ut,Ke)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Gs.upload(N,Zh(Ve),Ut,Ke),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ot.setValue(N,"center",G.center),ot.setValue(N,"modelViewMatrix",G.modelViewMatrix),ot.setValue(N,"normalMatrix",G.normalMatrix),ot.setValue(N,"modelMatrix",G.matrixWorld),W.uniformsGroups!==void 0){let St=W.uniformsGroups;for(let Yt=0,Gi=St.length;Yt<Gi;Yt++){let eu=St[Yt];je.update(eu,Ht),je.bind(eu,Ht)}}return Ht}function Mf(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function _f(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,F,Y){let W=Ge.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=F,Ge.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Y=Ge.get(A);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Y=0){Q=A,H=F,j=Y;let W=null,G=!1,pe=!1;if(A){let be=Ge.get(A);if(be.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(N.FRAMEBUFFER,be.__webglFramebuffer),ee.copy(A.viewport),Pe.copy(A.scissor),ke=A.scissorTest,he.viewport(ee),he.scissor(Pe),he.setScissorTest(ke),X=-1;return}else if(be.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(be.__hasExternalTextures)Ke.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let qe=A.depthTexture;if(be.__boundDepthTexture!==qe){if(qe!==null&&Ge.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);let De=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[F])?W=De[F][Y]:W=De[F],G=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?W=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?W=De[Y]:W=De,ee.copy(A.viewport),Pe.copy(A.scissor),ke=A.scissorTest}else ee.copy(we).multiplyScalar(ue).floor(),Pe.copy(Le).multiplyScalar(ue).floor(),ke=te;if(Y!==0&&(W=U),he.bindFramebuffer(N.FRAMEBUFFER,W)&&he.drawBuffers(A,W),he.viewport(ee),he.scissor(Pe),he.setScissorTest(ke),G){let be=Ge.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,Y)}else if(pe){let be=F;for(let Me=0;Me<A.textures.length;Me++){let De=Ge.get(A.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,De.__webglTexture,Y,be)}}else if(A!==null&&Y!==0){let be=Ge.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,Y)}X=-1};function $h(A){let F=Ge.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ye.textureFormatReadable(A.format),F.__typeReadable=Ye.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Y,W,G,pe,be,Me=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be],Array.isArray(De)&&(De=De[0])),De){he.bindFramebuffer(N.FRAMEBUFFER,De);try{let qe=A.textures[Me],rt=qe.format,at=qe.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me);let Fe=$h(qe);if(Fe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&Y>=0&&Y<=A.height-G&&N.readPixels(F,Y,W,G,ye.convert(rt),ye.convert(at),pe)}finally{let qe=Q!==null?Ge.get(Q).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,F,Y,W,G,pe,be,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be],Array.isArray(De)&&(De=De[0])),De)if(F>=0&&F<=A.width-W&&Y>=0&&Y<=A.height-G){he.bindFramebuffer(N.FRAMEBUFFER,De);let qe=A.textures[Me],rt=qe.format,at=qe.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Me);let Fe=$h(qe);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.bufferData(N.PIXEL_PACK_BUFFER,pe.byteLength,N.STREAM_READ),N.readPixels(F,Y,W,G,ye.convert(rt),ye.convert(at),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Rt=Q!==null?Ge.get(Q).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,Rt);let mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gd(N,mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(lt),N.deleteSync(mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Y=0){let W=Math.pow(2,-Y),G=Math.floor(A.image.width*W),pe=Math.floor(A.image.height*W),be=F!==null?F.x:0,Me=F!==null?F.y:0;Ke.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,be,Me,G,pe),he.unbindTexture()},this.copyTextureToTexture=function(A,F,Y=null,W=null,G=0,pe=0){let be,Me,De,qe,rt,at,Fe,lt,Rt,mt=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(Y!==null)be=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,De=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,rt=Y.min.y,at=Y.isBox3?Y.min.z:0;else{let ot=Math.pow(2,-G);be=Math.floor(mt.width*ot),Me=Math.floor(mt.height*ot),A.isDataArrayTexture?De=mt.depth:A.isData3DTexture?De=Math.floor(mt.depth*ot):De=1,qe=0,rt=0,at=0}W!==null?(Fe=W.x,lt=W.y,Rt=W.z):(Fe=0,lt=0,Rt=0);let gt=ye.convert(F.format),wt=ye.convert(F.type),Ve;F.isData3DTexture?(Ke.setTexture3D(F,0),Ve=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ke.setTexture2DArray(F,0),Ve=N.TEXTURE_2D_ARRAY):(Ke.setTexture2D(F,0),Ve=N.TEXTURE_2D),he.activeTexture(N.TEXTURE0),he.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),he.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),he.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let Kt=he.getParameter(N.UNPACK_ROW_LENGTH),Dr=he.getParameter(N.UNPACK_IMAGE_HEIGHT),Nr=he.getParameter(N.UNPACK_SKIP_PIXELS),Ht=he.getParameter(N.UNPACK_SKIP_ROWS),oa=he.getParameter(N.UNPACK_SKIP_IMAGES);he.pixelStorei(N.UNPACK_ROW_LENGTH,mt.width),he.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt.height),he.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),he.pixelStorei(N.UNPACK_SKIP_ROWS,rt),he.pixelStorei(N.UNPACK_SKIP_IMAGES,at);let hr=A.isDataArrayTexture||A.isData3DTexture,Or=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ot=Ge.get(A),Ut=Ge.get(F),vi=Ge.get(ot.__renderTarget),St=Ge.get(Ut.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,vi.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Yt=0;Yt<De;Yt++)hr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,G,at+Yt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.get(F).__webglTexture,pe,Rt+Yt)),N.blitFramebuffer(qe,rt,qe+be,rt+Me,Fe,lt,Fe+be,lt+Me,N.DEPTH_BUFFER_BIT,N.NEAREST);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Ge.has(A)){let ot=Ge.get(A),Ut=Ge.get(F);he.bindFramebuffer(N.READ_FRAMEBUFFER,D),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let vi=0;vi<De;vi++)hr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.__webglTexture,G,at+vi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ot.__webglTexture,G),Or?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.__webglTexture,pe,Rt+vi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ut.__webglTexture,pe),G!==0?N.blitFramebuffer(qe,rt,qe+be,rt+Me,Fe,lt,Fe+be,lt+Me,N.COLOR_BUFFER_BIT,N.NEAREST):Or?N.copyTexSubImage3D(Ve,pe,Fe,lt,Rt+vi,qe,rt,be,Me):N.copyTexSubImage2D(Ve,pe,Fe,lt,qe,rt,be,Me);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Or?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ve,pe,Fe,lt,Rt,be,Me,De,gt,wt,mt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ve,pe,Fe,lt,Rt,be,Me,De,gt,mt.data):N.texSubImage3D(Ve,pe,Fe,lt,Rt,be,Me,De,gt,wt,mt):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pe,Fe,lt,be,Me,gt,wt,mt.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pe,Fe,lt,mt.width,mt.height,gt,mt.data):N.texSubImage2D(N.TEXTURE_2D,pe,Fe,lt,be,Me,gt,wt,mt);he.pixelStorei(N.UNPACK_ROW_LENGTH,Kt),he.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Dr),he.pixelStorei(N.UNPACK_SKIP_PIXELS,Nr),he.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),he.pixelStorei(N.UNPACK_SKIP_IMAGES,oa),pe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Ve),he.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){H=0,j=0,Q=null,he.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Xn=[[89,278,295],[92,277,300],[95,277,309],[98,277,316],[101,252,320],[104,250,321],[107,249,321],[110,249,322],[113,248,322],[116,248,323],[119,247,323],[122,247,323],[125,246,324],[128,245,324],[131,244,324],[134,243,325],[137,242,308],[140,242,293],[143,241,285],[146,240,280],[149,240,275],[152,239,272],[155,238,269],[158,238,267],[161,237,265],[164,237,263],[167,236,262],[170,236,261],[173,236,260],[176,235,259],[179,235,259],[182,234,259],[185,234,258],[188,234,259],[191,234,259],[194,234,259],[197,233,260],[200,233,261],[203,233,262],[206,233,263],[209,233,265],[212,233,266],[215,233,269],[218,233,271],[221,233,274],[224,233,278],[227,234,282],[230,234,288],[233,233,296],[236,229,328],[239,233,329],[242,229,328],[245,228,328],[248,226,327],[251,232,327],[254,231,327],[257,228,327],[260,226,327],[263,223,327],[266,221,326],[269,218,326],[272,216,326],[275,213,326],[278,211,326],[281,209,326],[284,206,326],[287,204,326],[290,202,326],[293,200,326],[296,198,326],[299,195,326],[302,194,326],[305,192,326],[308,190,326],[311,188,326],[314,186,326],[317,184,326],[320,182,326],[323,183,326],[326,183,326],[329,182,326],[332,182,326],[335,182,326],[338,182,326],[341,181,326],[344,181,326],[347,181,326],[350,181,325],[353,181,325],[356,181,325],[359,181,325],[362,181,325],[365,181,325],[368,180,325],[371,180,325],[374,180,325],[377,180,325],[380,180,325],[383,180,325],[386,180,325],[389,180,325],[392,180,325],[395,180,325],[398,180,325],[401,180,325],[404,180,325],[407,180,325],[410,178,325],[413,178,325],[416,180,325],[419,180,325],[422,180,325],[425,180,325],[428,180,325],[431,180,325],[434,180,325],[437,180,325],[440,180,325],[443,180,325],[446,180,325],[449,180,325],[452,180,325],[455,180,325],[458,181,325],[461,179,326],[464,179,326],[467,179,326],[470,179,326],[473,179,326],[476,181,326],[479,181,326],[482,181,309],[485,182,294],[488,182,286],[491,182,280],[494,182,276],[497,183,273],[500,183,270],[503,184,268],[506,185,267],[509,184,265],[512,183,264],[515,185,264],[518,187,263],[521,190,262],[524,192,262],[527,195,262],[530,197,262],[533,198,262],[536,200,263],[539,201,263],[542,203,264],[545,205,265],[548,206,267],[551,207,268],[554,209,270],[557,210,274],[560,212,279],[563,213,285],[566,215,286],[569,216,301],[572,218,314],[575,219,314],[578,221,313],[581,223,313],[584,224,312],[587,226,311],[590,227,311],[593,230,307],[596,246,305],[599,271,296],[602,272,291],[605,273,284]],lh=[[14,56],[24,100],[34,105],[44,108],[54,111],[64,115],[74,118],[84,120],[94,121],[114,123],[134,123],[144,122],[154,121],[164,118],[174,113],[184,111],[194,111],[224,112],[254,112],[284,112],[314,112],[334,112],[354,116],[374,118],[394,119],[414,120],[434,120],[454,120],[474,119],[494,118],[514,114],[524,111],[534,108],[541,103],[547,86]],Tr={roof:[[245,232],[323,182],[476,179],[589,231]],frontDoor:[[266,231],[387,230],[390,190],[321,193]],rearDoor:[[396,230],[515,229],[470,188],[399,188]],seams:[[[245,234],[246,266],[240,302],[244,326]],[[392,231],[392,266],[393,302],[393,325]],[[516,230],[511,249],[485,270],[478,325]]],handles:[[369,241],[499,240]],filler:[565,243],wing:[519,182]};var Pt=Object.freeze({length:3.898,width:1.767,height:1.365,wheelbase:2.479,frontOverhang:.762,rearOverhang:.657,frontTrack:1.516,rearTrack:1.504,tireWidth:.205,tireAspect:.5,rimDiameter:15*.0254}),ss=1.24,op=.302,lp=-1.987,cp=1.989,hp=[89,184,524,605],up=[lp,-ss,ss,cp];function wr(r,e,t){let i=Math.max(0,e.findIndex(n=>n>=r)-1),s=r>e.at(-1)?e.length-2:i;return hi.mapLinear(hi.clamp(r,e[s],e[s+1]),e[s],e[s+1],t[s],t[s+1])}var yl=r=>wr(r,hp,up),Ny=r=>wr(r,up,hp),rs=r=>wr(r,[179,310,353],[1.399,op,0]),Sl=Xn.map(([r])=>r),Oy=Xn.map(([,r])=>r),Uy=Xn.map(([,,r])=>r),Fy=lh.map(([r])=>r),By=lh.map(([,r])=>r);function ap(r){return rs(wr(r,Sl,Oy))}function zy(r,e){let t=new ii().setFromObject(r,!0),i=Pt.height/t.max.y,s=Pt.width/(t.max.z-t.min.z),n=Pt.wheelbase/2,a=-n-Pt.frontOverhang,o=n+Pt.rearOverhang;function l(c){return c<-ss?hi.mapLinear(c,t.min.x,-ss,a,-n):c>ss?hi.mapLinear(c,ss,t.max.x,n,o):c*n/ss}for(let c of[r,e]){c.updateMatrixWorld(!0);for(let h of c.children){h.geometry.applyMatrix4(h.matrix);let p=h.geometry.attributes.position;for(let u=0;u<p.count;u++)p.setXYZ(u,l(p.getX(u)),p.getY(u)*i,p.getZ(u)*s);p.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere(),h.position.set(0,0,0),h.rotation.set(0,0,0),h.scale.setScalar(1)}}}function Ml(){let r=new Et,e=new Et;e.name="Scocca";let t=new Et;t.name="Specchietti",r.add(e,t);let i=(k,$,re=0)=>new Ns({color:k,roughness:$,metalness:re,side:Wt}),s=new Xr({color:11604508,metalness:.12,roughness:.34,clearcoat:.88,clearcoatRoughness:.23,side:Wt}),n=i(1513241,.55),a=i(4524816,.78),o=i(1513241,.84),l=i(855568,.9),c=i(12172996,.28,.67),h=i(4343629,.39,.66),p=i(12830406,.2,.8),u=i(12081686,.23,.16),d=i(9965857,.24,.14),g=i(14342093,.33,.2),S=new Xr({color:1186082,metalness:.27,roughness:.19,clearcoat:.82,side:Wt,envMapIntensity:.72});function m(k,$,re=0,ce=0,Re=0,N=e){let Ue=new dt(k,$);return Ue.position.set(re,ce,Re),N.add(Ue),Ue}function f(k,$,re,ce,Re,N,Ue,He=0,Ye=e){let he=new At(ce,Re,N,He?6:1,He?6:1,He?6:1);if(He){let ft=he.attributes.position,Ge=new C(ce/2-He,Re/2-He,N/2-He),Ke=Ge.clone().negate(),P=new C,b=new C;for(let V=0;V<ft.count;V++)P.fromBufferAttribute(ft,V),b.copy(P).clamp(Ke,Ge),P.sub(b).normalize().multiplyScalar(He).add(b),ft.setXYZ(V,P.x,P.y,P.z);he.computeVertexNormals()}return m(he,Ue,k,$,re,Ye)}function x(k,$,re){let ce=new ut;return ce.setAttribute("position",new Xe(k.flat(),3)),ce.setIndex($),ce.computeVertexNormals(),m(ce,re)}function M(k,$){let re=[];for(let ce=1;ce<k.length-1;ce++)re.push(0,ce,ce+1);return x(k,re,$)}function y(k,$,re,ce=e){let Re=new Mr(k.map(N=>new C(...N)));return m(new Ds(Re,Math.max(3,k.length*2),$,6),re,0,0,0,ce)}function w(k,$,re){k.forEach((ce,Re)=>{let N=new C(...ce),Ue=new C(...k[(Re+1)%k.length]),He=Ue.clone().sub(N),Ye=m(new bi($,$,He.length()+$,8),re);Ye.position.copy(N).lerp(Ue,.5),Ye.quaternion.setFromUnitVectors(new C(0,1,0),He.normalize())})}function T(k){let $=Ny(k),re=hi.mapLinear(k,lp,cp,14,547),ce=wr(re,Fy,By)*.8835/123,Re=rs(wr($,[245,425,589],[232,231,231])),N=Math.min(ap($),Re),Ue=Math.min(N-.007,rs(wr($,Sl,Uy)));return{y:N,width:ce,opening:Ue}}let v=Sl.map(k=>{let $=yl(k),{y:re,width:ce,opening:Re}=T($);return[[0,.965],[.04,.995],[.62,1],[.89,.979],[.98,.951],[1,.65],[1,0]].map(([Ue,He])=>[$,hi.lerp(Re,re,Ue),ce*He])});for(let k of[-1,1]){let Re=function([N,Ue],He=.003){let Ye=yl(N),he=rs(Ue),{width:ft,opening:Ge,y:Ke}=T(Ye),P=hi.clamp((he-Ge)/(Ke-Ge),0,1),b=wr(P,[0,.04,.62,.89,.98],[.965,.995,1,.979,.951]);return[Ye,he,k*(ft*b+He)]},$=N=>N.map(([Ue,He,Ye])=>[Ue,He,Ye*k]),re=[],ce=v[0].length;for(let N=0;N<v.length-1;N++)for(let Ue=0;Ue<ce-1;Ue++){let He=N*ce+Ue,Ye=He+ce;re.push(He,Ye,He+1,Ye,Ye+1,He+1)}x($(v.flat()),re,s);for(let[N,Ue]of[[137,236],[480,575]]){let He=Xn.filter(([Ye])=>Ye>=N&&Ye<=Ue).map(([Ye,,he])=>Re([Ye,he],0));y(He,.006,s)}for(let N of Tr.seams)y(N.map(Ue=>Re(Ue)),.0025,a);for(let N of Tr.handles){let[Ue,He,Ye]=Re(N,.006);f(Ue,He,Ye,.111,.038,.019,n,.007),f(Ue,He+.005,Ye+.01*k,.076,.01,.008,h)}f(...Re([233,248],.008),.041,.023,.013,u,.005),k===1&&m(new mi(.039,32),n,...Re(Tr.filler,.011))}let _=k=>[...k,...k.slice(0,-1).reverse().map(([$,re,ce])=>[$,re,-ce])];M(_(v[0]),s),M(_(v.at(-1)),s);let[L,R,E,I]=Tr.roof,U=([k,$],re=1,ce=0)=>{let Re=rs($),N=hi.mapLinear(Re,rs(232),rs(179),.738,.582);return[yl(k),Re,re*(N+ce)]},D=k=>w(k,.006,n),z=[U(L,-1),U(L),U(R),U(R,-1)],H=[U(E,-1),U(E),U(I),U(I,-1)];for(let k of[z,H])M(k,S),D(k);let Q=[R[0],...Sl.filter(k=>k>R[0]&&k<E[0]),E[0]].map(k=>{let $=Math.min(1.399,ap(k)),re=yl(k);return[[re,$-.011,-.581],[re,$,-.515],[re,$,.515],[re,$-.011,.581]]}),X=[];for(let k=0;k<Q.length-1;k++)for(let $=0;$<3;$++){let re=k*4+$;X.push(re,re+4,re+1,re+4,re+5,re+1)}x(Q.flat(),X,s);for(let k of[-1,1]){let $=[U(L,k),q(R,k),q(E,k),U(I,k)];M($,s);for(let ce of[Tr.frontDoor,Tr.rearDoor]){let Re=ce.map(N=>U(N,k,.007));M(Re,S),D(Re)}let re=U([274,227],k,.034);f(...re,.133,.085,.043,n,.009,t),f(re[0]-.023,re[1]+.014,re[2]+k*.093,.205,.082,.165,s,.025,t),f(re[0]+.077,re[1]+.014,re[2]+k*.094,.012,.057,.123,p,.005,t)}function q(k,$){let[re,ce]=U(k,$);return[re,ce-.004,.581*$]}let[ee,Pe]=U(Tr.wing),ke=f(ee,Pe-.02,0,.147,.031,1.2,s,.012);ke.rotation.z=.3;for(let k of[-1,1]){let $=ee-.039,re=($-H[1][0])/(H[2][0]-H[1][0]),ce=hi.lerp(H[1][1],H[2][1],re);y([[$,ce-.012,.52*k],[$,Pe-.027,.52*k]],.019,n)}function K(k,$,re){let[ce,,Re]=k,N=hi.lerp(ce[0],Re[0],$),Ue=hi.lerp(ce[1],Re[1],$);return[N+(k===z?-.008:.008),Ue+.008,re]}y([K(z,.035,-.52),K(z,.18,-.21),K(z,.2,.09)],.008,n),y([K(z,.035,.11),K(z,.1,.34),K(z,.14,.59)],.008,n);let oe=[H[2],H[3],H[1]];y([K(oe,.03,.38),K(oe,.19,.01),K(oe,.16,-.33)],.008,n);function me(k,$,re,ce,Re){for(let N=0;N<ce;N++){let Ue=k+N*Re,{y:He}=T(Ue),Ye=f(Ue,He+.003,$,.011,.006,re,a,.002);Ye.rotation.z=.1}}me(-1.55,0,.64,9,.022),me(-1.54,-.54,.145,7,.019),me(-1.54,.54,.145,7,.019),me(-1,0,.91,6,.013),f(-1.896,.643,0,.093,.218,1.561,n,.017),w([[-1.947,.542,-.445],[-1.947,.542,.445],[-1.947,.746,.467],[-1.947,.746,-.467]],.012,p),y([[-1.951,.746,0],[-1.952,.647,0],[-1.951,.542,0]],.013,p);for(let k=0;k<53;k++)f(-1.948,.643,(k-26)*.016,.005,.166,.003,h);f(-1.963,.715,0,.006,.049,.043,g,.002);let ue=i(14867921,.28,.58),Ce=new Xr({color:15199472,roughness:.19,clearcoat:1,metalness:.2,transparent:!0,opacity:.66,depthWrite:!1});for(let k of[-1,1])for(let[$,re]of[[.553,.069],[.703,.074]]){let ce=m(new bi(re+.012,re+.012,.018,36),n,-1.944,.651,k*$);ce.rotation.z=Math.PI/2;let Re=m(new Di(re,36,16),ue,-1.956,.651,k*$);Re.scale.x=.18;for(let Ue=-4;Ue<=4;Ue++){let He=Ue*re*.19;f(-1.97,.651,k*$+He,.002,Math.sqrt(re**2-He**2)*1.71,.003,g)}let N=m(new Di(re,36,16),Ce,-1.969,.651,k*$);N.scale.x=.12}f(-1.842,.412,0,.225,.254,1.669,s,.061),f(-1.951,.413,0,.024,.094,.788,n,.011),f(-1.965,.412,0,.01,.068,.62,h,.005),f(-1.939,.32,0,.03,.072,.97,n,.009);for(let k of[.302,.321,.34])f(-1.956,k,0,.018,.008,.97,s);for(let k of[-.36,-.18,0,.18,.36])f(-1.952,.321,k,.016,.063,.01,s);for(let k of[-1,1])f(-1.945,.436,.644*k,.026,.067,.328,n,.01),f(-1.962,.436,.755*k,.012,.05,.083,u,.005),f(-1.948,.33,.628*k,.026,.073,.144,n,.009),f(-1.963,.329,.628*k,.014,.056,.103,g,.006);f(1.881,.435,0,.165,.247,1.65,s,.047),f(1.944,.574,0,.028,.218,1.576,s,.012),f(1.963,.664,0,.016,.132,.734,a,.007),f(1.975,.662,0,.009,.101,.643,s,.004);for(let k of[-1,1])f(1.98,.667,.344*k,.009,.09,.035,g,.004),f(1.949,.658,.678*k,.06,.205,.226,n,.015),f(1.984,.616,.678*k,.015,.109,.195,d,.011),f(1.985,.701,.678*k,.014,.054,.191,u,.008);f(1.97,.569,0,.014,.038,.129,n,.003),f(1.969,.357,0,.016,.048,.119,n,.006);let Be=m(new er(.03,.005,7,28),p,1.968,.248,.6);Be.rotation.y=Math.PI/2;let we=m(new mi(.026,28),n,1.965,.248,.6);we.rotation.y=Math.PI/2,f(-.05,.252,0,2.52,.083,1.36,n,.026),f(.015,.209,0,1.66,.102,.235,h,.038),f(1.01,.214,0,.427,.121,.707,h,.048),f(1.246,.233,0,.253,.16,.259,h,.052),f(1.641,.26,0,.258,.133,.845,c,.053),y([[-1.42,.197,-.18],[-.78,.175,-.15],[.65,.17,-.16],[1.32,.174,-.237],[1.56,.249,-.238]],.025,h),y([[1.645,.252,.38],[1.756,.242,.51],[1.83,.239,.6],[1.96,.248,.6]],.03,c);for(let k of[-1,1])y([[1.245,.236,0],[1.247,.248,k*.47],[1.24,.302,k*.681]],.026,h),y([[-1.24,.285,k*.65],[-1.36,.205,k*.37],[-1.1,.202,k*.349]],.023,h),y([[1.24,.27,k*.646],[1.2,.194,k*.39],[1.55,.208,k*.35]],.02,h);zy(e,t);let Le=new Et,te=[[.194,-.105],[.255,-.103],[.286,-.083],[.3,-.052],[.302,-.039],[.302,.04],[.297,.064],[.28,.088],[.25,.103],[.194,.106],[.194,-.105]],le=m(new Is(te.map(([k,$])=>new ne(k,$)),64),o,0,0,0,Le);le.rotation.x=Math.PI/2;let de=(k,$,re,ce)=>{let Re=m(new bi(k,k,$,48),ce,0,0,re,Le);Re.rotation.x=Math.PI/2};de(.188,.04,.048,h),de(.174,.012,.074,n),m(new er(.184,.009,9,64),c,0,0,.107,Le),m(new er(.252,.0018,6,64),l,0,0,.104,Le);for(let k of[-.041,-.015,.014,.042])m(new er(k===-.041||k===.042?.3:.301,.0017,5,64),l,0,0,k,Le);let ve=new At(.033,.0015,.055);for(let k=0;k<12;k++){let $=k*Math.PI/6,re=m(ve,l,-.302*Math.sin($),.302*Math.cos($),.004,Le);re.rotation.z=$}for(let k=0;k<16;k++){let $=k*Math.PI/8,re=(ce,Re,N)=>[Math.cos($+Re)*ce,Math.sin($+Re)*ce,N];for(let ce of[-.12,.12])y([re(.06,0,.092),re(.126,ce*.25,.098),re(.18,ce,.107)],.008,c,Le)}de(.066,.022,.099,c),de(.024,.012,.115,h);for(let k=0;k<5;k++){let $=k*2*Math.PI/5;m(new Di(.0075,8,6),p,.043*Math.cos($),.043*Math.sin($),.113,Le)}let Ae=Pt.rimDiameter/2+Pt.tireWidth*Pt.tireAspect,Oe=Ae/op;for(let[k,$,re]of[["Anteriore",-Pt.wheelbase/2,Pt.frontTrack],["Posteriore",Pt.wheelbase/2,Pt.rearTrack]])for(let ce of[-1,1]){let Re=Le.clone();Re.userData.wheel={front:$<0,side:ce},Re.name=`Ruota ${k} ${ce>0?"destra":"sinistra"}`,Re.position.set($,Ae,ce*re/2),Re.scale.set(Oe,Oe,Pt.tireWidth/.211),ce===-1&&(Re.rotation.y=Math.PI),r.add(Re)}return r}function dp(){let r=document.createElement("canvas");r.width=512,r.height=256;let e=r.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#6d7178"),t.addColorStop(.4,"#42464d"),t.addColorStop(.59,"#22252b"),t.addColorStop(1,"#343234"),e.fillStyle=t,e.fillRect(0,0,512,256);for(let[s,n,a,o,l]of[[24,48,125,23,"#fff5e3"],[190,37,106,16,"#f3f5ff"],[344,50,146,29,"#eef4ff"],[117,102,100,11,"#bfc9db"],[310,109,91,9,"#bbc4cf"],[28,131,58,14,"#555f71"]])e.fillStyle=l,e.fillRect(s,n,a,o);let i=new Wr(r);return i.mapping=Hs,i.colorSpace=Jt,i}var qn=Math.PI*2,Tt=(r,e,t)=>Math.min(t,Math.max(e,r)),js=(r,e)=>(r%e+e)%e,Ei=(r,e)=>js(r-e+Math.PI,qn)-Math.PI,Xt=(r,e,t)=>r+(e-r)*t;function pp(r,e,t,i,s){return e+.5*s*(t-r+s*(2*r-5*e+4*t-i+s*(3*(e-t)+i-r)))}function _l(r,{closed:e=!0,halfWidth:t,smooth:i=!0}={}){if(!Array.isArray(r)||r.length<(e?3:2)||!Number.isFinite(t)||t<=0)throw new TypeError("A route needs valid control points and a positive half-width.");if(r.some(u=>!Array.isArray(u)||!Number.isFinite(u[0])||!Number.isFinite(u[1])))throw new TypeError("Route control points must be [x, y] coordinates.");let s=[],n=0,a=e?r.length:r.length-1,o=i?16:1,l=u=>r[e?js(u,r.length):Tt(u,0,r.length-1)];function c(u,d){let g=s.at(-1);if(g){let S=Math.hypot(u-g.x,d-g.y);if(S<1e-8)return;n+=S}s.push(Object.freeze({x:u,y:d,s:n}))}for(let u=0;u<a;u++){let[d,g,S,m]=[-1,0,1,2].map(f=>l(u+f));for(let f=0;f<o;f++){let x=f/o;c(pp(d[0],g[0],S[0],m[0],x),pp(d[1],g[1],S[1],m[1],x))}}if(c(...l(a).slice(0,2)),n===0)throw new RangeError("Route control points cannot all coincide.");Object.freeze(s);function h(u,d=0){let g=e?js(u,n):Tt(u,0,n),S=0,m=s.length-1;for(;m-S>1;){let w=S+m>>1;s[w].s<=g?S=w:m=w}let f=s[S],x=s[m],M=(g-f.s)/(x.s-f.s),y=Math.atan2(x.y-f.y,x.x-f.x);return{x:Xt(f.x,x.x,M)-Math.sin(y)*d,y:Xt(f.y,x.y,M)+Math.cos(y)*d,angle:y}}function p(u,d){let g,S=1/0;for(let m=0;m<s.length-1;m++){let f=s[m],x=s[m+1],M=x.x-f.x,y=x.y-f.y,w=Tt(((u-f.x)*M+(d-f.y)*y)/(M*M+y*y),0,1),T=Xt(f.x,x.x,w),v=Xt(f.y,x.y,w),_=(u-T)**2+(d-v)**2;_>=S||(S=_,g={x:T,y:v,s:Xt(f.s,x.s,w),angle:Math.atan2(y,M)})}return g.distance=Math.sqrt(S),g.onRoad=g.distance<=t,g}return Object.freeze({length:n,closed:e,halfWidth:t,samples:s,sample:h,project:p})}var Hy=Object.freeze({maxSpeed:335,acceleration:205,powerFalloff:.34,coast:32,coastDrag:.24,braking:315,maxTurnRate:2.65,fullSteerAt:75,highSpeedSteerLoss:.34,steeringResponse:16,roadGrip:12});function fp(r={}){let e=Object.freeze({...Hy,...r});function t(s){return{...s,speed:0,steer:0,vx:0,vy:0,braking:!1}}function i(s,{steer:n,throttle:a,brake:o},l,c){let h=c?.grip??e.roadGrip,p=Math.max(0,s.speed-(c?.softSpeedLimit??1/0)),u=(c?.drag??0)+p*(c?.overspeedDrag??0),d=e.acceleration-s.speed*e.powerFalloff,g=e.coast+s.speed*e.coastDrag,S=Xt(-g,d,Tt(a,0,1));s.speed=Tt(s.speed+(S-o*e.braking-u)*l,0,e.maxSpeed);let m=e.maxTurnRate*Math.min(1,s.speed/e.fullSteerAt)*(1-e.highSpeedSteerLoss*s.speed/e.maxSpeed);s.steer=Xt(s.steer,Tt(n,-1,1),1-Math.exp(-e.steeringResponse*l)),s.angle=Ei(s.angle+s.steer*m*l,0),s.braking=o>0&&s.speed>5;let f=1-Math.exp(-h*l);s.vx=Xt(s.vx,Math.cos(s.angle)*s.speed,f),s.vy=Xt(s.vy,Math.sin(s.angle)*s.speed,f),s.x+=s.vx*l,s.y+=s.vy*l}return Object.freeze({tuning:e,create:t,advance:i})}function Er(r,e,t=0){let i=r.sample(e),s=r.sample(e-12),n=r.sample(e+12),a=Math.atan2(n.y-s.y,n.x-s.x);return{x:i.x-Math.sin(a)*t,y:i.y+Math.cos(a)*t,angle:a}}function ch(r,{vehicle:e,laneAssist:t}){let i=fp(e);function s(n,a,o,l,c){let{x:h,y:p}=n;if(i.advance(n,a,o,c),!t||!n.speed)return;let u=l.s,d=n.guidedPose;if(d){let w=(h-d.x)*Math.cos(d.angle)+(p-d.y)*Math.sin(d.angle);u=d.s+w}let g=t===1?Er(r,u):l,S=(p-g.y)*Math.cos(g.angle)-(h-g.x)*Math.sin(g.angle),m=Tt(n.steer*46,-26,26),f=n.speed*o,x=Xt(S,m,1-Math.exp(-3.4*Math.min(1,n.speed/50)*o)),M=Er(r,u+f,x),y=.42*Math.atan2(x-S,f);n.angle=Ei(n.angle+Ei(M.angle+y,n.angle)*t,0),n.x=Xt(n.x,M.x,t),n.y=Xt(n.y,M.y,t),n.vx=(n.x-h)/o,n.vy=(n.y-p)/o,t===1&&(n.guidedPose={...M,s:u+f})}return Object.freeze({...i,advance:s})}function hh(r,e){let t=Math.cos(r.angle),i=Math.sin(r.angle);return e.discs.map(([s,n,a])=>({x:r.x-n*t-s*i,y:r.y-n*i+s*t,r:a}))}function uh(r,e,t,i,s){let n=r.x-e,a=r.y-t,o=Math.hypot(n,a);if(o>=i)return null;let l=o>.001?Math.atan2(a,n):s.angle+Math.PI;return{nx:Math.cos(l),ny:Math.sin(l),depth:i-o,...r}}function dh(r,e){return e&&(!r||e.depth>r.depth)?e:r}function mp(r){let e=Math.max(...r.map(([t,i,s])=>Math.hypot(t,i)+s));return{discs:r,reach:e}}function ph(r,e,t,i=t){let s=t.reach+i.reach;if(Math.abs(r.x-e.x)>s||Math.abs(r.y-e.y)>s)return null;let n=null,a=hh(e,i);for(let o of hh(r,t))for(let l of a)n=dh(n,uh(o,l.x,l.y,o.r+l.r,r));return n}function gp({trees:r=[],kerbs:e=[],kerbWidth:t=0,footprint:i}){let{reach:s}=i,n=e.flatMap(l=>l.slice(1).map((c,h)=>{let p=l[h],u=c.x-p.x,d=c.y-p.y;return{a:p,dx:u,dy:d,lengthSquared:u*u+d*d}})).filter(l=>l.lengthSquared>0);function a(l){let c=hh(l,i),h=null;for(let p of r)if(!(Math.abs(l.x-p.x)>s+p.r||Math.abs(l.y-p.y)>s+p.r))for(let u of c)h=dh(h,uh(u,p.x,p.y,u.r+p.r,l));for(let{a:p,dx:u,dy:d,lengthSquared:g}of n)if(!(Math.abs(l.x-p.x)>s+t/2+Math.abs(u)||Math.abs(l.y-p.y)>s+t/2+Math.abs(d)))for(let S of c){let m=Tt(((S.x-p.x)*u+(S.y-p.y)*d)/g,0,1);h=dh(h,uh(S,p.x+u*m,p.y+d*m,S.r+t/2,l))}return h}function o(l,c){let h=null;for(let p=0;p<5;p++){let u=a(l),d;for(let x of c){let M=ph(l,x,i,x.footprint??i);M&&(!u||M.depth>u.depth)&&(u=M,d=x)}if(!u)break;let{nx:g,ny:S,depth:m}=u;l.x+=g*(m+.01),l.y+=S*(m+.01);let f=Math.min(0,l.vx*g+l.vy*S);l.vx-=f*g,l.vy-=f*S,!h&&(m>.5||f<-12)&&(l.speed*=d?.78:.58,d&&(d.speed*=.88),h={x:u.x-g*u.r,y:u.y-S*u.r})}return h}return Object.freeze({resolve:o})}var vp=101;function xp(r,e,t){return t.map(({s:i,lane:s,pace:n,footprint:a})=>({...e.create(Er(r,i,s)),s:i,lane:s,pace:n,footprint:a}))}function yp(r,e){return Ei(r.sample(e+90).angle,r.sample(e+15).angle)}function Sp(r,e){return 1-Math.min(.38,Math.abs(r)*e)}function Mp(r,e,t,i,s=(n,a,o)=>o.footprint&&a.footprint&&ph(n,a,o.footprint,a.footprint)){for(let n of e){let a=yp(r,n.s),o=n.pace*t.speed*Sp(a,t.corner),l=Tt(o,n.speed-200*i,n.speed+vp*i),c=n.s+l*i,h=Er(r,c,n.lane);if(e.some(p=>p!==n&&s(h,p,n))){n.speed=0,n.braking=!0;continue}Object.assign(n,h,{s:c,speed:l,braking:n.speed>o+5,steer:Tt(a*1.7,-1,1)})}}function _p(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function bp(r,e,{sectors:t=4,maxStep:i=70}={}){let s=e,n=e,a=1;function o(l){return Ei(l/r*qn,s/r*qn)/qn*r}return{get progress(){return n},update(l,c){let h=o(l);Math.abs(h)<i&&(n+=h);let p=d=>h>0&&h<i&&js(d-s,r)<=h;c&&a<t&&p(r*a/t)&&a++;let u=c&&a===t&&p(0);return u&&(a=1),s=l,u},relocate(l){n+=o(l),s=l}}}var nr=120,ar=[{name:"Sella Rossa",type:"Montagna",location:"mountain",weather:["clear","rain","fog","snow"],points:[[-5,1],[-5,-2],[-3,-3],[0,-3],[2,-1],[4,-2],[5,-1],[5,1],[3,2],[0,2],[-1,3],[-4,3]]},{name:"Baia di Levante",type:"Costa",location:"coast",weather:["heat","clear","rain"],points:[[-5,2],[-4,-2],[-1,-3],[2,-2],[5,-2],[5,1],[3,3],[2,2],[2,0],[.5,0],[-1,2],[-3,3]]},{name:"Piana d\u2019Argento",type:"Autodromo",location:"autodrome",weather:["clear","heat","rain"],points:[[-5,2],[-5,-2],[-3,-3],[-1,-1],[1,-1],[2,-3],[4,-3],[5,-1],[4,2],[2,3],[-2,3]]},{name:"Borgo del Passo",type:"Borgo e montagna",location:"village",weather:["clear","rain","fog","snow"],points:[[-.6,2],[-2.8,2],[-4,2],[-5,1],[-5,-1],[-4,-3],[-2,-3.6],[-.2,-2.5],[1.4,-3.6],[3.6,-3.6],[5,-2.5],[4.4,-.9],[5.3,.4],[4.8,2],[3,2.4],[1.2,1.7]]}].map(r=>{let e=new Mr(r.points.map(([n,a])=>new C(n,0,a)),!0),t=e.getSpacedPoints(256).slice(0,-1),i=_l(t.map(({x:n,z:a})=>[n*nr,a*nr]),{halfWidth:.325*nr,smooth:!1}),s=`${(i.length/1e3).toLocaleString("it-IT",{minimumFractionDigits:1,maximumFractionDigits:1})} km`;return{...r,curve:e,points:t,route:i,length:s}});var or={clear:{name:"Sole di primavera",detail:"Asfalto asciutto",sky:6517883,land:6386504,foliage:3164977,road:4540756,curb:14537146,water:4094087},heat:{name:"Caldo estivo",detail:"Asfalto asciutto \xB7 Terreno secco",sky:12164211,land:11176274,foliage:6840378,road:5260350,curb:16767916,water:4292233},rain:{name:"Pioggia autunnale",detail:"Asfalto bagnato \xB7 Pozze",sky:4609125,land:4675655,foliage:2374453,road:2501948,curb:11845062,water:3495013},fog:{name:"Nebbia",detail:"Visibilit\xE0 ridotta \xB7 Asfalto asciutto",sky:10661297,land:6911593,foliage:4546904,road:4805466,curb:13029066,water:6652298},snow:{name:"Neve invernale",detail:"Neve a bordo pista \xB7 Fondo scivoloso",sky:8952748,land:14871280,foliage:5599604,road:6124673,curb:16186367,water:6849165}},ei=r=>new Vt({color:r});function Bt(r,e,t,i,s,n){let a=new dt(e,t);return a.position.set(i,s,n),r.add(a),a}function ky(r,e){let t=[15254158,13338989,15194296,12166543].map(ei),i=ei(e===or.snow?15068656:8864818),s=ei(4345424),n=ei(12167569),a=new At(.115,.099,.098),o=new bi(.075,.075,.121,3);o.rotateZ(Math.PI/2),o.rotateY(Math.PI/2),o.scale(1,.48,1);let l=new At(.021,.025,.004);for(let c of[-1,1]){let h=2+c*.47;for(let p=0;p<13;p++){if(c===-1&&p>=5&&p<=7)continue;let u=-3.03+p*.16,d=.049+p%3*.008;Bt(r,a,t[p%t.length],u,d,h).scale.y=d/.0495,Bt(r,o,i,u,d*2+.013,h);for(let g of[-.027,.027])Bt(r,l,s,u+g,d*1.35,h-c*.05)}}Bt(r,new At(.52,.018,.28),n,-2.07,.009,1.55),Bt(r,new At(.1,.31,.1),t[2],-2.08,.155,1.49),Bt(r,new yr(.079,.1,4),i,-2.08,.36,1.49).rotation.y=Math.PI/4,Bt(r,new At(.028,.051,.003),s,-2.08,.254,1.541)}function Gy(r,e,t,i){let s=Bt(r,new ci(90,90),ei(t.land),0,-.024,0);s.rotation.x=-Math.PI/2;let n=_p(169),a=(p,u)=>i.project(p*nr,u*nr).distance>.75*nr,o=[.83,.91,1.07,1.16].map(p=>ei(new We(t.land).multiplyScalar(p))),l=new mi(1,7);for(let p=0;p<62;p++){let u=(n()-.5)*28,d=(n()-.5)*23,g=Bt(r,l,o[p%o.length],u,-.015+p*15e-5,d);g.rotation.set(-Math.PI/2,0,n()*Math.PI),g.scale.set(.5+n()*2.2,.4+n(),1)}if(e==="coast"){let p=Bt(r,new ci(32,16),ei(t.water),0,-.002,-12.1);p.rotation.x=-Math.PI/2;let u=ei(new We(t.water).lerp(new We(15003874),.42));for(let d=0;d<23;d++){let g=Bt(r,new ci(.5+n()*1.5,.024),u,(n()-.5)*28,.003,-4.25-n()*6);g.rotation.x=-Math.PI/2}}if(e==="mountain"||e==="village"){let p=ei(new We(t.land).multiplyScalar(.73)),u=ei(new We(t.land).multiplyScalar(1.13));for(let d=0;d<9;d++){let g=1.2+n()*2.4,S=Bt(r,new yr(1.6+n(),g,5),[u,p],(d-4)*2.1,g*.46,-5.8-n()*2.8);S.rotation.y=n()*Math.PI}}if(e==="autodrome"){Bt(r,new At(3.2,.1,.76),ei(9606296),.26,.05,4.35);let p=ei(13684422);for(let u=0;u<5;u++)Bt(r,new At(.52,.3,.38),p,-.9+u*.57,.21,4.42)}if(e==="village"){ky(r,t);let p=new Di(1,16,8),u=ei(new We(t.land).multiplyScalar(.82));for(let[d,g,S,m,f]of[[-6.7,-2.8,1.4,.46,1.9],[1,-5.3,2,.56,1.3],[6.9,-1.7,1.2,.56,2.4]])Bt(r,p,u,d,0,g).scale.set(S,m,f)}let c=new yr(.2,.55,5),h=ei(t.foliage);for(let p=0;p<106;p++){let u=(n()-.5)*19,d=(n()-.5)*14;if(!a(u,d)||e==="coast"&&d<-3.8||e==="autodrome"&&Math.abs(u)<3&&d>3)continue;Bt(r,c,h,u,.27,d).scale.setScalar(.65+n()*.95)}}function bl(r,e,t){let i=new Et;return Gy(i,r,or[e],t),i}function Ap(r,e){let t=ei(5859193),i=new mi(1,9);for(let s=0;s<22;s++){let n=(s+.4)/22,a=e.getPointAt(n),o=e.getTangentAt(n),l=.14*Math.sin(s*3.1+1),c=Bt(r,i,t,a.x+o.z*l,.021,a.z-o.x*l);c.rotation.set(-Math.PI/2,0,Math.atan2(-o.z,o.x)),c.scale.set(.1+s%3*.035,.035+s%4*.008,1)}}function ns(r,e,t,i){let s=[],n=[];r.forEach((o,l)=>{let c=r[(l+1)%r.length],h=r[(l+r.length-1)%r.length],p=c.clone().sub(h).normalize();s.push(o.x-p.z*e/2,t,o.z+p.x*e/2,o.x+p.z*e/2,t,o.z-p.x*e/2);let u=l*2,d=(u+2)%(r.length*2);n.push(u,d,u+1,d,d+1,u+1)});let a=new ut;return a.setAttribute("position",new Xe(s,3)),a.setIndex(n),new dt(a,new Vt({color:i,side:Wt}))}var fh={it:{title:"Guida passo passo",cardTitle:"Guida \xABprima volta\xBB",step:"Passo",back:"Indietro",next:"Avanti",options:"Le opzioni (tocca per vedere perch\xE9)",doIt:"Cosa fare",dontIt:"Cosa non fare",calc:"Il conto, passo per passo",questions:"Domande",verdict:{yes:"S\xEC",no:"No",maybe:"Dipende"},thumbUp:"Utile: ho capito",thumbDown:"Non chiaro",close:"Chiudi la guida",ratings:"Valutazioni della guida",ratingsTitle:"Come \xE8 andata la guida",ratingsNone:"Ancora nessun voto: usa i pollici nei passi della guida.",ratingsHint:"Su = utile, gi\xF9 = non chiaro. I voti restano su questo dispositivo.",copy:"Copia il riepilogo",copied:"Copiato",clear:"Azzera i voti",hideRatings:"Torna alla guida",menuLabel:"Prima volta: guidami",menuHint:"Ti guido a ogni mossa, spiegando le opzioni e i conti.",tourMenuHint:"Ti accompagno nel primo giro: ti dico cosa fare e aspetto che lo faccia tu.",tourButton:"Guida prima partita",learningButton:"Disattiva o attiva l\u2019apprendimento",indirectButton:"Disattiva o attiva l\u2019apprendimento indiretto",indirectMenuLabel:"Apprendimento indiretto",indirectMenuHint:"Se fai fatica, il compagno ti suggerisce la mossa giusta senza dirlo apertamente. Accende il compagno.",tourStep:(r,e)=>`Passo ${r} di ${e}`,tourWaiting:"Aspetto che lo faccia tu\u2026",tourSkip:"Salta questo passo",tourNext:"Ho capito"},en:{title:"Step-by-step guide",cardTitle:"First-time guide",step:"Step",back:"Back",next:"Next",options:"The options (tap to see why)",doIt:"What to do",dontIt:"What not to do",calc:"The calculation, step by step",questions:"Questions",verdict:{yes:"Yes",no:"No",maybe:"It depends"},thumbUp:"Helpful: I understood",thumbDown:"Not clear",close:"Close the guide",ratings:"Guide ratings",ratingsTitle:"How the guide went",ratingsNone:"No votes yet: use the thumbs in the guide steps.",ratingsHint:"Up = helpful, down = not clear. Votes stay on this device.",copy:"Copy the summary",copied:"Copied",clear:"Clear the votes",hideRatings:"Back to the guide",menuLabel:"First time: guide me",menuHint:"I guide you at every move, explaining the options and the calculations.",tourMenuHint:"I walk you through your first round: I tell you what to do and wait for you to do it.",tourButton:"First-game guide",learningButton:"Turn learning mode off or on",indirectButton:"Turn indirect learning off or on",indirectMenuLabel:"Indirect learning",indirectMenuHint:"If you struggle, your buddy hints at the best move without saying so outright. Turns the buddy on.",tourStep:(r,e)=>`Step ${r} of ${e}`,tourWaiting:"Waiting for you to do it\u2026",tourSkip:"Skip this step",tourNext:"Got it"}};var Pi=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);var Ep=r=>r.get("played","false")==="true",mh=r=>r.set("played",!0),gh=r=>r.get("guided",Ep(r)?"false":"true")==="true";var Kn=class{constructor({labels:e,isOn:t,onToggle:i,isAvailable:s=()=>!0,attr:n="data-tour-open",labelKey:a="tourButton"}){this.labels=e,this.isOn=t,this.isAvailable=s,this.attr=n,this.labelKey=a,document.addEventListener("click",o=>{o.target.closest(`[${n}]`)&&i()}),new MutationObserver(()=>this.refresh()).observe(document.body,{childList:!0,subtree:!0}),this.refresh()}refresh(){let e=this.labels()[this.labelKey],t=String(this.isOn()),i=!this.isAvailable();for(let s of document.querySelectorAll(`[${this.attr}]`))s.getAttribute("aria-label")!==e&&(s.setAttribute("aria-label",e),s.setAttribute("title",e)),s.getAttribute("aria-pressed")!==t&&s.setAttribute("aria-pressed",t),s.hidden!==i&&(s.hidden=i)}};function vh(r){let e=r.badge?`<small class="pause__badge">${Pi(r.badge)}</small>`:"",t=r.picture?`<div class="pause__pic" aria-hidden="true">${r.picture}</div>`:"",i=r.buttons.map(s=>`<button type="button" class="btn${s.primary?" btn--primary":""} pause__btn" data-pause="${Pi(s.id)}">${Pi(s.label)}</button>`).join("");return`<div class="pause__card" role="dialog" aria-modal="true" aria-labelledby="pauseTitle">
      <div class="pause__body">${t}<div class="pause__words">
        <h2 class="pause__title" id="pauseTitle">${Pi(r.title)}</h2>${e}
        <p class="pause__text">${Pi(r.text)}</p></div></div>
      <div class="pause__actions">${i}</div></div>`}var qy=350,Yn=class{#e;#t=null;#r=0;constructor(e=document.body){this.#e=document.createElement("div"),this.#e.className="pause",this.#e.hidden=!0,e.append(this.#e),this.#e.addEventListener("click",t=>{let i=t.target.closest("[data-pause]")?.dataset.pause;if(!i||performance.now()-this.#r<qy)return;let s=this.#t;this.hide(),s?.(i)})}get open(){return!this.#e.hidden}show({onChoice:e,...t}){this.#t=e??null,this.#e.innerHTML=vh(t),this.#e.hidden=!1,this.#r=performance.now(),this.#e.querySelector(".btn--primary, [data-pause]")?.focus({preventScroll:!0})}hide(){this.#t=null,this.#e.hidden=!0,this.#e.innerHTML=""}};var Jn=class{#e=[];#t=-1;constructor({onChange:e=()=>{}}={}){this.onChange=e}get active(){return this.#t>=0}get step(){return this.active?this.#e[this.#t]:null}get position(){if(!this.active)return{n:0,of:0};let e=this.#e.filter((t,i)=>!t.live&&(i===this.#t||this.#r(t)));return{n:e.indexOf(this.step)+1,of:e.length}}#r(e){return!e.when||e.when()!==!1}start(e){this.#e=e,this.#t=-1,this.#i(0,"start")}setSteps(e){if(!this.active)return;let t=this.step.id,i=e.findIndex(s=>s.id===t);if(this.#e=e,i<0)return this.stop();this.#t=i,this.onChange(this.step,"steps")}event(e,t){let i=this.step;return!i||![].concat(i.await??[]).includes(e)||i.accept&&!i.accept(t)?!1:(this.#i(this.#t+1,"next"),!0)}next(){return!this.active||this.step.await?!1:(this.#i(this.#t+1,"next"),!0)}skip(){return this.active?(this.#i(this.#t+1,"skip"),!0):!1}stop(){this.active&&(this.#t=-1,this.onChange(null,"stop"))}#i(e,t){let i=e;for(;i<this.#e.length&&!this.#r(this.#e[i]);)i++;if(i>=this.#e.length){let s=this.active;this.#t=-1,s&&this.onChange(null,"done");return}this.#t=i,this.onChange(this.step,t)}};function xh(r,e,t){let s=!!r.await?`<p class="tour__wait" role="status">${t.tourWaiting}</p>
       <button type="button" class="guide__link" data-tour="skip">${t.tourSkip}</button>`:`<button type="button" class="btn btn--primary" data-tour="next">${t.tourNext}</button>`;return`<header class="guide__head"><h2 class="guide__title">${Pi(r.title??t.cardTitle)}
      <span class="guide__badge">${t.tourStep(e.n,e.of)}</span></h2>
      <button type="button" class="guide__link" data-tour="stop">${t.close}</button></header>
    <p class="guide__text">${Pi(r.text)}</p>
    <div class="guide__actions tour__actions">${s}</div>`}var Ky=6;function Pp(r,e=Ky){let t=r.filter(o=>o&&o.width>0&&o.height>0);if(!t.length)return null;let i=Math.min(...t.map(o=>o.left))-e,s=Math.min(...t.map(o=>o.top))-e,n=Math.max(...t.map(o=>o.right))+e,a=Math.max(...t.map(o=>o.bottom))+e;return{left:i,top:s,width:n-i,height:a-s}}var Zn=class{#e;#t;#r=0;#i="";constructor(e,{labels:t,onRequest:i=()=>{},onChange:s=()=>{},pause:n=null}){this.#e=e,this.labels=t,this.pause=n,this.onRequest=i,this.tour=new Jn({onChange:(a,o)=>{this.#s(),s(a,o)}}),this.#t=document.createElement("div"),this.#t.className="tour-ring",this.#t.setAttribute("aria-hidden","true"),this.#t.style.display="none",document.body.append(this.#t),e.addEventListener("click",a=>{let o=a.target.closest("[data-tour]")?.dataset.tour;o==="next"?this.tour.next():o==="skip"?this.tour.skip():o==="stop"&&this.tour.stop()}),this.flag=new Kn({labels:t,isOn:()=>this.tour.active,onToggle:()=>this.tour.active?this.tour.stop():this.onRequest()})}get active(){return this.tour.active}get step(){return this.tour.step}start(e){this.tour.start(e)}setSteps(e){this.tour.setSteps(e)}event(e,t){return this.tour.event(e,t)}stop(){this.tour.stop()}label(){this.flag.refresh()}relabel(){this.label(),this.#s()}#s(){let e=this.tour.step;if(this.pause)return this.#n(e);this.#e.hidden=!e,e?this.#e.innerHTML=xh(e,this.tour.position,this.labels()):this.#e.innerHTML="",document.documentElement.classList.toggle("tour-on",!!e),this.label(),this.#a()}#n(e){if(this.#e.hidden=!0,this.label(),!e||e.live)return this.pause.hide();let t=this.labels(),{n:i,of:s}=this.tour.position;this.pause.show({title:e.title??t.cardTitle,text:e.text,picture:e.picture,badge:t.tourStep(i,s),buttons:[{id:"next",label:e.cta??t.next,primary:!0},{id:"stop",label:t.close}],onChoice:n=>n==="next"?this.tour.next():this.tour.stop()})}#a(){if(this.#r)return;let e=()=>{this.#o(),this.#r=this.tour.active?requestAnimationFrame(e):0};e()}#o(){let e=this.tour.step,i=(e?[].concat(e.target??[]):[]).flatMap(o=>[...document.querySelectorAll(o)]).filter(o=>!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()),s=Pp(i),n=s?`${s.left}|${s.top}|${s.width}|${s.height}`:"";if(n===this.#i)return;this.#i=n;let a=this.#t.style;if(!s){a.display="none";return}Object.assign(a,{display:"block",left:`${s.left}px`,top:`${s.top}px`,width:`${s.width}px`,height:`${s.height}px`})}};var Qn=["3","4","5","6","7","8","9-10","11-13","14+"];var Rp={3:1,4:2,5:3,6:4,7:5,8:6,"9-10":7,"11-13":8,"14+":9},yh=r=>Rp[r]??Rp[6];function _h({config:r,minLevel:e=1,maxLevel:t=10}){let i=n=>Math.min(t,Math.max(e,Math.round(n))),s=["fast","comfortable","normal","struggled","abandoned"];return class Mh{constructor({level:a,age:o="6",winScore:l=0,history:c=[],played:h=0,fastStreak:p=0}={}){this.age=o,this.level=i(a??yh(o)),this.winScore=l,this.history=c.slice(-r.historySize),this.played=h,this.fastStreak=p}static start(a){return new Mh({age:a})}static restore(a){let o=a&&typeof a=="object"?a:{},l=(c,h)=>Number.isFinite(c)?c:h;return new Mh({age:Qn.includes(o.age)?o.age:"6",level:Number.isFinite(o.level)?o.level:void 0,winScore:Math.max(0,l(o.winScore,0)),history:Array.isArray(o.history)?o.history.filter(c=>s.includes(c)):[],played:Math.max(0,l(o.played,0)),fastStreak:Math.max(0,l(o.fastStreak,0))})}get abandonStreak(){let a=0;for(let o=this.history.length-1;o>=0&&this.history[o]==="abandoned";o--)a++;return a}get handLevel(){return i(this.level-(this.abandonStreak>0?1:0))}record({outcome:a,assisted:o=!1}){let l=this.level;if(a!=="abandoned"&&(this.played+=1),o)return{change:null,level:this.level,from:l};this.fastStreak=a==="fast"?this.fastStreak+1:0,this.history.push(a),this.history=this.history.slice(-r.historySize),a==="abandoned"?this.winScore=Math.max(0,this.winScore-1):this.winScore+=r.scores[a];let c=this.history.slice(-3),h=c.filter(g=>g==="struggled").length,p=c.filter(g=>g==="abandoned").length,u=null,d=1;return(h>=r.downStruggled||p>=r.downAbandons)&&this.level>e?u="down":this.winScore>=r.upScore&&this.level<t&&(u="up",this.fastStreak>=2&&(d=2)),u&&(this.level=i(this.level+(u==="up"?d:-1)),this.winScore=0,this.history=[]),{change:u,level:this.level,from:l}}toJSON(){return{age:this.age,level:this.level,winScore:this.winScore,history:this.history,played:this.played,fastStreak:this.fastStreak}}}}var Cp={ArrowUp:"gas",KeyW:"gas",ArrowDown:"brake",KeyS:"brake",Space:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"},Yy=Object.freeze(["circle","arrows","wheel"]);function Lp(r){return Math.sign(r)*Tt((Math.abs(r)-.09)/(1-.09),0,1)}function Ip({root:r,circle:e,thumb:t,wheel:i,wheelRim:s,surface:n=r,keyboardTarget:a=window}){let o=new AbortController,l=[...r.querySelectorAll("[data-drive]")],c=new Map,h=new Map,p=r.ownerDocument,u=p.defaultView,d="arrows",g=1,S=!1,m,f;function x(E,I,U,D=!1){E.addEventListener(I,U,{capture:D,signal:o.signal})}function M(E){let I=h.get(E);I&&(h.delete(E),I.hasPointerCapture(E)&&I.releasePointerCapture(E),E===m?.id&&(m=void 0,t.style.transform=""),E===f?.id&&(f=void 0,s.style.transform=""),[...h.values()].includes(I)||I.classList.remove("active"))}function y(E){let I=E.currentTarget;E.preventDefault();try{I.setPointerCapture(E.pointerId)}catch(U){if(U.name!=="NotFoundError")throw U}h.set(E.pointerId,I),I.classList.add("active")}function w(){c.clear();for(let E of h.keys())M(E)}function T(E){Yy.includes(E.mode)&&(d!==E.mode&&w(),d=E.mode,r.dataset.mode=d),typeof E.mirrored=="boolean"&&(r.dataset.mirrored!==String(E.mirrored)&&w(),r.dataset.mirrored=String(E.mirrored)),Number.isFinite(E.sensitivity)&&(g=Tt(E.sensitivity,.3,2))}function v(E){S!==E&&(S=E,n.toggleAttribute("data-driving-active",S),S||w())}x(e,"pointerdown",E=>{if(!S||m||E.button!==0)return;let I=e.getBoundingClientRect();Math.hypot(E.clientX-I.left-I.width/2,E.clientY-I.top-I.height/2)>I.width*.3||(y(E),m={id:E.pointerId,x:E.clientX,y:E.clientY,range:I.width*.28,horizontal:0,vertical:0})}),x(e,"pointermove",E=>{if(E.pointerId!==m?.id)return;let{x:I,y:U,range:D}=m;m.horizontal=Lp((E.clientX-I)/D),m.vertical=Lp((E.clientY-U)/D),t.style.transform=`translate(${m.horizontal*D*.55}px, ${m.vertical*D*.55}px)`});function _(E){let I=i.getBoundingClientRect(),U=E.clientX-I.left-I.width/2,D=E.clientY-I.top-I.height/2;return{angle:Math.atan2(D,U),radius:Math.hypot(U,D),minRadius:I.width*.13}}x(i,"pointerdown",E=>{if(!S||f||E.button!==0)return;y(E);let I=_(E);f={id:E.pointerId,value:0,angle:I.radius>I.minRadius?I.angle:null}}),x(i,"pointermove",E=>{if(E.pointerId!==f?.id)return;let I=_(E);if(I.radius<=I.minRadius){f.angle=null;return}f.angle!==null&&(f.value=Tt(f.value+Ei(I.angle,f.angle)/1.12,-1,1),s.style.transform=`rotate(${f.value*64}deg)`),f.angle=I.angle});for(let E of["pointerup","pointercancel","lostpointercapture"])x(u,E,I=>M(I.pointerId),!0);x(u,"pointermove",E=>{E.buttons===0&&M(E.pointerId)},!0);for(let E of["blur","pagehide","orientationchange"])x(u,E,w);x(p,"visibilitychange",()=>{p.hidden&&w()});for(let E of["contextmenu","selectstart","dragstart","gesturestart","gesturechange","gestureend"])p.addEventListener(E,I=>{S&&I.preventDefault()},{passive:!1,signal:o.signal});p.addEventListener("wheel",E=>{S&&E.ctrlKey&&E.preventDefault()},{passive:!1,signal:o.signal});for(let E of l)x(E,"pointerdown",I=>{S&&I.button===0&&y(I)});x(a,"keydown",E=>{!S||!Object.hasOwn(Cp,E.code)||(E.preventDefault(),c.set(E.code,Cp[E.code]))}),x(a,"keyup",E=>c.delete(E.code));function L(){if(!S)return{steer:0,throttle:0,brake:0};let E=new Set(c.values());for(let z of h.values())E.add(z.dataset.drive);let I=Number(E.has("right"))-Number(E.has("left")),U=Number(E.has("gas")),D=Number(E.has("brake"));if(d==="circle"){I+=m?.horizontal??0;let z=m?.vertical??0;U=Math.max(U,z),D=Math.max(D,-z)}else d==="wheel"&&(I+=f?.value||0);return{steer:Tt(I*g,-1,1),throttle:D>0?0:U,brake:D}}function R(){v(!1),o.abort()}return Object.freeze({configure:T,setEnabled:v,read:L,reset:w,destroy:R})}var Dp={maxSpeed:63,acceleration:9.5,powerFalloff:.11,coast:1.15,coastDrag:.052,braking:12.5,maxTurnRate:1.52,fullSteerAt:12,highSpeedSteerLoss:.71},Np={grip:13,softSpeedLimit:61,overspeedDrag:1.3,brake:1,steer:1},Jy={clear:Np,fog:Np,heat:{grip:14,softSpeedLimit:63,overspeedDrag:1.3,brake:1,steer:1},rain:{grip:7.5,softSpeedLimit:53,overspeedDrag:1.5,brake:.78,steer:.88},snow:{grip:4.7,softSpeedLimit:41,overspeedDrag:1.6,brake:.58,steer:.75}},Zy={grip:3.8,drag:1.6,softSpeedLimit:13,overspeedDrag:1.7},bh=Pt.width/2,Al=mp([[0,-Pt.wheelbase/2,bh],[0,0,bh],[0,Pt.wheelbase/2,bh]]);function Op(r,e,t=1){let i=_l(r.route.samples.map(({x:w,y:T})=>[w,T]),{halfWidth:7.5,smooth:!1}),s=-14,n=[ch(i,{vehicle:Dp,laneAssist:0}),ch(i,{vehicle:Dp,laneAssist:1})],a=n[1].create(Er(i,s)),o=[{s:-11,lane:-3.1,pace:.9,footprint:Al},{s:-6,lane:3.1,pace:.98,footprint:Al},{s:-1,lane:-3.1,pace:1.04,footprint:Al}],l=xp(i,n[1],o),c=gp({footprint:Al}),h=bp(i.length,s,{maxStep:10}),p=Jy[e],u={speed:p.softSpeedLimit*1.03*t,corner:.48},d=0,g=i.project(a.x,a.y),S=!0,m=!1,f=l.length+1;function x(w){S!==w&&(S=w,delete a.guidedPose)}function M(){Object.assign(a,n[Number(S)].create(Er(i,g.s))),delete a.guidedPose,g=i.project(a.x,a.y),h.relocate(g.s)}function y(w,T){if(m)return;d+=T,Mp(i,l,u,T);let v=w.steer*p.steer,_={...w,steer:S?v*.125:v,brake:w.brake*p.brake};n[Number(S)].advance(a,_,T,g,g.onRoad?p:Zy),c.resolve(a,l),g=i.project(a.x,a.y),m=h.update(a.guidedPose?.s??g.s,g.onRoad),f=1+l.filter(L=>L.s>(m?i.length:h.progress)).length}return{route:i,player:a,opponents:l,step:y,recover:M,setAssisted:x,get elapsed(){return d},get finished(){return m},get position(){return f},get projection(){return g},get progress(){return Tt(h.progress/i.length,0,1)}}}function Ah(r){let e=Math.floor(r*100);return`${Math.floor(e/6e3)}:${String(Math.floor(e/100)%60).padStart(2,"0")}.${String(e%100).padStart(2,"0")}`}var Th=(r,e,t,i)=>r+(e-r)*(1-Math.exp(-t/i)),Up=(r,e,t)=>Math.max(e,Math.min(t,r)),Qy=104*Math.PI/180,$y=(r,e)=>Math.atan2(Math.sin(r-e),Math.cos(r-e));function Fp(r,{maxOrbit:e=Qy,bendGain:t=1.3}={}){let i=r.angle,s=0,n=r.x,a=r.y;function o(c){({x:n,y:a,angle:i}=c),s=0}function l(c,h,p,u){n=Th(n,c.x,u,.055),a=Th(a,c.y,u,.055),i+=$y(c.angle,i)*(1-Math.exp(-u/.13));let d=Up(h,-1,1),g=d*e+p*t*(1-Math.abs(d)),S=Th(0,g-s,u,.25);return s+=Up(S,-3.2*u,3.2*u),{x:n,y:a,angle:i,orbit:s,profile:Math.abs(s)/e}}return{update:l,reset:o}}var Mw=12*Math.PI/180,e1=35,_w=2*Math.tan(e1*Math.PI/360);var bw=Math.tan(23*Math.PI/180),Aw=[21,30].map(r=>Math.tan(r*Math.PI/180)),Tw={fixed:{ahead:18,anchor:[.5,.47]},oblique:{ahead:10,anchor:[.5,.48]},follow:{ahead:24,anchor:[.5,.54]},highChase:{ahead:37,anchor:[.5,.52],tilt:48*Math.PI/180,distance:165,fov:40,portraitFov:55}};function wh(r,e,t){let i=r.sample(e+t).angle-r.sample(e-t).angle,s=Math.atan2(Math.sin(i),Math.cos(i));return Math.max(-.55,Math.min(.55,s*.85))}function Bp(r,{height:e=3.05,setback:t=10.5,trackSpan:i=27}={}){let s=Fp(r),n=new Ft(42,1,.1,6e3);function a(l,c){n.aspect=l/c,n.fov=360/Math.PI*Math.atan(Math.max(.4,.57/n.aspect)),n.updateProjectionMatrix()}function o(l,{route:c,distance:h,steer:p=0,dt:u=0}){let d=wh(c,h,i),g=s.update(l,p,d,u),S=g.angle+g.orbit,m=t*(1.35-1.18*g.profile),f=t*(1-.19*g.profile);return n.position.set(g.x-Math.cos(S)*f,e+g.profile*.6,g.y-Math.sin(S)*f),n.lookAt(g.x+Math.cos(g.angle)*m,1,g.y+Math.sin(g.angle)*m),{camera:n,pose:g}}return{frame:o,resize:a,reset:s.reset}}function zp(r,e){return`matrix3d(${1.52}, 0, 0, 0, 0, ${1.52}, 0, ${-r*1.52/e}, 0, 0, 1, 0, 0, 0, 0, 1)`}var Tl=(r,e,t)=>r+(e-r)*t,Eh=2*Math.PI;function Hp(r,e){return((r-e+Math.PI)%Eh+Eh)%Eh-Math.PI}var as=Object.freeze({fixed:Object.freeze({followsHeading:!1,squash:1,zoom:1,look:1,anchorY:.49}),follow:Object.freeze({followsHeading:!0,squash:1,zoom:1,look:1.15,anchorY:.49}),oblique:Object.freeze({followsHeading:!0,squash:.59,zoom:1.32,look:1.32,anchorY:.52}),highChase:Object.freeze({followsHeading:!0,squash:.66,zoom:1.05,portraitZoom:.88,look:1.65,lookTurn:.55,anchorY:.61,perspective:.55}),lowChase:Object.freeze({followsHeading:!0,squash:.4,zoom:1.6,portraitZoom:.8,look:1.2,anchorY:.66,perspective:.65})});function Ph(r="fixed"){let e=Object.hasOwn(as,r)?r:"fixed",t,i,s,n;function a(c){Object.hasOwn(as,c)&&(e=c)}function o(c){t={x:c.x,y:c.y},i=as[e].followsHeading?-Math.PI/2-c.angle:0,s=as[e].squash,n=as[e].zoom}function l(c,h,p,u={}){t||o(c);let{width:d,height:g}=h,S=as[e],m=g>d,f=1-Math.exp(-6*p);s=Tl(s,S.squash,f);let x=S.zoom*(m?S.portraitZoom??1:1);n=Tl(n,x,f);let M=u.roadWidth?Math.min(d*.74,g*.78,520)/u.roadWidth:Math.min(1.65,Math.max(.6,m?d/475:g/560)),y=(u.scale??1)*n*M,w=(34+c.speed*.34)*S.look,T=u.lookAhead??Math.min(w,g*.21/y),v=u.lookAt?.(T)??{x:c.x+Math.cos(c.angle)*T,y:c.y+Math.sin(c.angle)*T},_=S.lookTurn&&Number.isFinite(v.angle)?S.lookTurn*Hp(v.angle,c.angle):0,L=S.followsHeading?-Math.PI/2-c.angle-_:0;i+=Hp(L,i)*f,t.x=Tl(t.x,v.x,f),t.y=Tl(t.y,v.y,f);let R=(m?u.portrait:u.landscape)??[.5,S.anchorY],E=d*R[0],I=g*R[1],U=Math.cos(i),D=Math.sin(i),z=S.perspective??0,H=z?1.52:1,j=U*y/H,Q=D*y*s/H,X=-D*y/H,q=U*y*s/H,ee=d/2+(E-d/2)/H-j*t.x-X*t.y,Pe=g/2+(I-g/2)/H-Q*t.x-q*t.y,ke=j*q-Q*X,K=[[0,0],[d,0],[d,g],[0,g]].map(([me,Ne])=>({x:(q*(me-ee)-X*(Ne-Pe))/ke,y:(j*(Ne-Pe)-Q*(me-ee))/ke})),oe={left:Math.min(...K.map(me=>me.x)),right:Math.max(...K.map(me=>me.x)),top:Math.min(...K.map(me=>me.y)),bottom:Math.max(...K.map(me=>me.y))};return{transform:[j,Q,X,q,ee,Pe],bounds:oe,perspective:z}}return Object.freeze({setMode:a,reset:o,frame:l})}var r1=Object.freeze(Object.keys(as));function Rh(r,e){let t=r.getContext("2d",{alpha:!1}),i,s,n,a;function o(){i=r.clientWidth,s=r.clientHeight,n=Math.min(2.5,window.devicePixelRatio||1),a=void 0;let c=Math.max(1,Math.round(i*n)),h=Math.max(1,Math.round(s*n));(r.width!==c||r.height!==h)&&(r.width=c,r.height=h)}function l(c,h,p,u){if(!i||!s)return;let{transform:d,bounds:g,perspective:S}=e.frame(c,{width:i,height:s},h,u),m=S?zp(S,s):"";m!==a&&(r.style.transform=m,a=m),t.setTransform(...d.map(f=>f*n)),p(g)}return o(),Object.freeze({context:t,resize:o,render:l})}var Gp=[6464741,15837490,15591134],s1=13181488,wl=r=>`#${r.toString(16).padStart(6,"0")}`;function kp(r){r.updateMatrixWorld(!0);let e=new Map,t=new C,i=new $e,s=new Set;return r.traverse(n=>{if(!n.isMesh)return;let a=n.geometry;s.add(a),e.has(n.material)||e.set(n.material,{positions:[],normals:[],indices:[]});let o=e.get(n.material),l=o.positions.length/3;i.getNormalMatrix(n.matrixWorld);for(let h=0;h<a.attributes.position.count;h++)t.fromBufferAttribute(a.attributes.position,h).applyMatrix4(n.matrixWorld),o.positions.push(t.x,t.y,t.z),t.fromBufferAttribute(a.attributes.normal,h).applyNormalMatrix(i),o.normals.push(t.x,t.y,t.z);let c=a.index?.count??a.attributes.position.count;for(let h=0;h<c;h++)o.indices.push(l+(a.index?a.index.getX(h):h))}),s.forEach(n=>n.dispose()),Array.from(e,([n,a])=>{let o=new ut;return o.setAttribute("position",new Xe(a.positions,3)),o.setAttribute("normal",new Xe(a.normals,3)),o.setIndex(a.indices),{geometry:o,material:n}})}function n1(r,e,t,i,s){let n=or[s],a=new Gr;a.background=new We(n.sky),a.fog=s==="fog"?new dn(n.sky,.014):new kr(n.sky,110,550);let o=s==="clear"||s==="heat",l=new Kr(o?16770758:15003647,o?2.35:1.15);l.position.set(-25,40,15),a.add(l,new qr(16777215,7568001,1.8));let c=bl(i.location,s,i.route);c.scale.setScalar(nr),a.add(c);let h=t.route.samples.slice(0,-1).map(E=>new C(E.x,0,E.y)),p=t.route.halfWidth*2;a.add(ns(h,p+12,-.06,n.land),ns(h,p+1.4,-.01,n.curb),ns(h,p,0,n.road));let u=new Vt({color:11806257}),d=new Nt,g=Math.ceil(t.route.length/8),S=new vn(new At(3.9,.05,.69),u,g*2);for(let E=0;E<g;E++)for(let[I,U]of[-1,1].entries()){let D=t.route.sample(E*t.route.length/g,U*(t.route.halfWidth+.35));d.position.set(D.x,.02,D.y),d.rotation.y=-D.angle,d.updateMatrix(),S.setMatrixAt(2*E+I,d.matrix)}a.add(S);let m=new Et;for(let E=0;E<20;E++){let I=new dt(new At(.61,.026,.75),new Vt({color:E%2?2369067:16184039}));I.position.set(E%2?-.3:.3,.025,-7.125+E*.75),m.add(I)}let f=t.route.sample(0);m.position.set(f.x,0,f.y),m.rotation.y=-f.angle,a.add(m);let x=Ml(),M=x.children.filter(E=>E.userData.wheel);M.forEach(E=>x.remove(E));let y=new Et;y.add(...M[0].children.slice());let w=kp(y),T=kp(x),v=[void 0,...Gp].map(E=>{let I=new Et;for(let z of T){let{material:H}=z;E&&H.color?.getHex()===11604508&&(H=H.clone(),H.color.setHex(E)),I.add(new dt(z.geometry,H))}let U=M.map(z=>{let H=new Et;H.position.copy(z.position);let j=new Et;j.rotation.y=z.rotation.y;let Q=new Et;Q.scale.copy(z.scale);for(let X of w)Q.add(new dt(X.geometry,X.material));return j.add(Q),H.add(j),I.add(H),{pivot:H,wheel:Q,radius:z.position.y,...z.userData.wheel}}),D=new dt(new mi(1,24),new Vt({color:1381913,opacity:.32,transparent:!0,depthWrite:!1}));return D.rotation.x=-Math.PI/2,D.scale.set(2.15,1.02,1),D.position.y=-.018,I.add(D),a.add(I),{car:I,wheels:U}}),_=Bp(t.player),L=0,R=0;return r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),r.toneMapping=Zr,{render(E,I=0,U=0){if((L!==e.clientWidth||R!==e.clientHeight)&&(L=e.clientWidth,R=e.clientHeight,r.setSize(L,R,!1),L&&R&&_.resize(L,R)),!L||!R)return;let D=E.player,z=D.guidedPose?.s??E.projection.s,{camera:H,pose:j}=_.frame(D,{route:t.route,distance:z,steer:U,dt:I});[D,...E.opponents].forEach((Q,X)=>{let{car:q,wheels:ee}=v[X],Pe=X===0?j:Q;q.position.set(Pe.x,.035,Pe.y),q.rotation.y=Math.PI-Pe.angle;let ke=X===0?-j.orbit*.32:-wh(t.route,Q.s,12)*.75;for(let{pivot:K,wheel:oe,radius:me,front:Ne,side:ue}of ee)Ne&&(K.rotation.y=Math.max(-.38,Math.min(.38,ke))),oe.rotation.z=(oe.rotation.z+ue*Q.speed*I/me)%(2*Math.PI)}),r.render(a,H)},reset(){_.reset(t.player)},destroy(){let E=new Set;a.traverse(I=>{I.geometry&&E.add(I.geometry);for(let U of[I.material].flat())U&&E.add(U)}),E.forEach(I=>I.dispose()),r.dispose(),r.forceContextLoss()}}}function a1(r,e,t){let i=or[t],s=Ph("follow"),n=Rh(r,s),a=n.context,o=new Path2D;e.route.samples.forEach(({x:h,y:p},u)=>u?o.lineTo(h,p):o.moveTo(h,p)),o.closePath();let l=e.route.sample(0);s.reset(e.player);let c=new ResizeObserver(n.resize);return c.observe(r),{render(h,p){n.render(h.player,p,u=>{a.fillStyle=wl(i.land),a.fillRect(u.left-600,u.top-600,u.right-u.left+1200,u.bottom-u.top+1200),a.lineWidth=e.route.halfWidth*2+1.4,a.strokeStyle=wl(i.curb),a.stroke(o),a.lineWidth=e.route.halfWidth*2,a.strokeStyle=wl(i.road),a.stroke(o),a.save(),a.translate(l.x,l.y),a.rotate(l.angle),a.fillStyle="#f0eee6",a.fillRect(-.45,-e.route.halfWidth,.9,e.route.halfWidth*2),a.restore(),[h.player,...h.opponents].forEach((d,g)=>{let{length:S,width:m}=Pt;a.save(),a.translate(d.x,d.y),a.rotate(d.angle),a.fillStyle=wl(g===0?s1:Gp[g-1]),a.beginPath(),a.roundRect(-S/2,-m/2,S,m,.23),a.fill(),a.fillStyle="#1b252c",a.fillRect(-.56,-.63,1.15,1.26),a.fillStyle="#fff4c4",a.fillRect(S/2-.16,-.71,.16,.29),a.fillRect(S/2-.16,.42,.16,.29),a.restore()})},{roadWidth:e.route.halfWidth*2,scale:.82})},destroy(){c.disconnect()}}}function Vp(r,e,t,i,s,n){let a;if(n)try{a=new Vs({canvas:r,antialias:!0})}catch{}let o;function l(){o?.destroy(),r.hidden=!0,e.hidden=!1,o=a1(e,s,i)}r.hidden=!a,e.hidden=!!a,a?o=n1(a,r,s,t,i):l();function c(h){h.preventDefault(),r.removeEventListener("webglcontextlost",c),l()}return r.addEventListener("webglcontextlost",c),{render:(...h)=>o.render(...h),reset:()=>o.reset?.(),destroy(){r.removeEventListener("webglcontextlost",c),o.destroy()}}}var pt=r=>document.getElementById(r),El=1/60,Wp=_h({maxLevel:1/0,config:{upScore:3,scores:{fast:2,comfortable:1,normal:0,struggled:0},downStruggled:2,downAbandons:2,historySize:3}}),o1='<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M37 85V42H22l26-28 26 28H59v43z" fill="#9cdeff" stroke="#101711" stroke-width="4"/></svg>';function jp(r,e,t){let i=pt("race-screen"),s=pt("race-drive"),n=pt("race-pause-button"),a=pt("race-panel"),o=pt("race-resume"),l=pt("race-assist"),c=pt("race-control-mode"),h=pt("race-speed"),p=pt("race-progress"),u=pt("race-position"),d=pt("race-time"),g=pt("race-countdown"),S=pt("race-view"),m=la(i.querySelector(".race-weather")),f=Ip({root:s,surface:i,circle:pt("race-pad"),thumb:pt("race-thumb"),wheel:pt("race-wheel"),wheelRim:pt("race-rim")});f.configure({mode:c.value,mirrored:!1,sensitivity:1});let x,M,y,w,T,v=0,_=0,L="closed",R,E,I,U,D,z,H=new Yn(i),j=new Zn(pt("race-tour"),{labels:()=>fh[document.documentElement.lang],pause:H,onChange(){L==="countdown"&&(f.setEnabled(!H.open),H.open?m.stop():(m.play(),n.focus({preventScroll:!0})))}});function Q(Be){E.record({outcome:Be,assisted:U}),t.setJSON("progress-"+I,E.toJSON())}function X(){return D>=3||z>M.elapsed*.18?"struggled":D===0&&z<M.elapsed*.04?"comfortable":"normal"}function q(){let Be=Math.max(1,Math.ceil(_));ee(g,i.dataset.age==="pictures"?"\u25CF".repeat(Be):String(Be))}function ee(Be,we){Be.textContent!==we&&(Be.textContent=we)}function Pe(Be,we=0){y.render(M,Be,we),ee(h,String(Math.round(M.player.speed*3.6))),ee(u,`${M.position}/4`),ee(d,Ah(M.elapsed)),p.value=M.finished?1:M.progress}function ke(Be,we,Le){pt("race-panel-title").textContent=Be,pt("race-panel-detail").textContent=we,o.hidden=!Le,m.stop(),a.hidden=!1,n.disabled=!0,s.hidden=!0,(Le?o:pt("race-restart")).focus()}function K(Be){if(w=void 0,H.open){T=void 0,w=requestAnimationFrame(K);return}let we=T===void 0?0:(Be-T)/1e3,Le=Math.min(.2,we);if(T=Be,L==="countdown"&&(_-=we,q(),_<=0&&(L="running",i.dataset.phase=L,g.hidden=!0)),L==="running"){v+=Le;let te=f.read();for(;v>=El&&!M.finished;)M.step(te,El),M.projection.onRoad||(z+=El),v-=El;Pe(Le,te.steer)}if(M.finished){L="finished",Q(X()),j.event("lap"),i.dataset.phase=L,f.setEnabled(!1);let te=e();ke(te.finish,te.result(M.position,Ah(M.elapsed)),!1);return}w=requestAnimationFrame(K)}function oe(){cancelAnimationFrame(w),f.setEnabled(!1),L==="paused"&&M.elapsed>0&&Q("abandoned"),L="closed",j.stop(),y?.destroy();let[Be,we,Le]=x,te=t.getJSON("progress-"+I,null);E=te?.age===I?Wp.restore(te):Wp.start(I);let le=E.played%4===3?.08:0,de=1.13-.27/(1+E.handLevel/8)-le;M=Op(Be,we,de),U=l.checked,D=z=0,M.setAssisted(l.checked);let ve=document.createElement("canvas"),Ae=document.createElement("canvas");for(let Oe of[ve,Ae])Oe.setAttribute("aria-hidden","true");S.replaceChildren(ve,Ae),y=Vp(ve,Ae,Be,we,M,Le),T=void 0,v=0,_=3,L="countdown",i.dataset.phase=L,f.setEnabled(!0),a.hidden=!0,s.hidden=!1,g.hidden=!1,pt("race-name").textContent=Be.name,pt("race-condition").textContent=e().weather[we][0],m.setCondition(we),i.dataset.weather=we,q(),n.disabled=!1,n.focus(),Pe(0),w=requestAnimationFrame(K)}function me(Be,we,Le,te){if(x=[Be,we,Le],I=te.age,i.dataset.age=document.documentElement.dataset.gtAge=Number.parseInt(I,10)<8?"pictures":"words",i.hidden=!1,oe(),te.guided){let le=e();U=!0,j.start([{id:"drive",title:le.guideTitle,text:le.guide,picture:o1},{id:"lap",live:!0,await:"lap"}])}}function Ne(){if(L!=="running"&&L!=="countdown")return;R=L,L="paused",H.open&&j.stop(),i.dataset.phase=L,cancelAnimationFrame(w),f.setEnabled(!1),g.hidden=!0;let Be=e();ke(Be.pause,Be.pauseHelp,!0)}function ue(){L==="paused"&&(a.hidden=!0,s.hidden=!1,L=R,m.play(),i.dataset.phase=L,n.disabled=!1,n.focus(),g.hidden=L!=="countdown",f.setEnabled(!0),T=void 0,w=requestAnimationFrame(K))}function Ce(){L==="paused"&&M.elapsed>0&&Q("abandoned"),L="closed",j.stop(),cancelAnimationFrame(w),f.setEnabled(!1),y.destroy(),y=void 0,M=void 0,i.hidden=!0,S.replaceChildren(),m.setCondition(null),r()}return n.addEventListener("click",Ne),o.addEventListener("click",ue),pt("race-recover").addEventListener("click",()=>{L==="running"&&(D++,M.recover(),y.reset())}),pt("hintBtn").addEventListener("click",()=>pt("race-tip").showModal()),pt("race-restart").addEventListener("click",oe),pt("race-exit").addEventListener("click",Ce),l.addEventListener("change",()=>{U||=l.checked,M?.setAssisted(l.checked)}),c.addEventListener("change",()=>f.configure({mode:c.value})),window.addEventListener("keydown",Be=>{document.querySelector("dialog[open]")||i.hidden||Be.code!=="Escape"||Be.repeat||(Be.preventDefault(),L==="paused"?ue():L==="finished"?Ce():Ne())}),window.addEventListener("blur",Ne),document.addEventListener("visibilitychange",()=>{document.hidden&&Ne()}),{start:me}}var Xp="data:image/jpeg;base64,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";function Ch(r){let e=t=>`${r}.${t}`;return class{#e;constructor(i){try{this.#e=i??globalThis.localStorage}catch{this.#e=null}}get(i,s){try{return this.#e?.getItem(e(i))??s}catch{return s}}set(i,s){try{this.#e?.setItem(e(i),String(s))}catch{}}remove(i){try{this.#e?.removeItem(e(i))}catch{}}getJSON(i,s){try{let n=this.get(i,null);return n===null?s:JSON.parse(n)}catch{return s}}setJSON(i,s){this.set(i,JSON.stringify(s))}}}var Lh={it:{open:"Manuale",title:"Manuale",rules:"Le regole pi\xF9 importanti",attention:"Attenzione",faq:"Domande e risposte",close:"Chiudi"},en:{open:"Manual",title:"Manual",rules:"The most important rules",attention:"Watch out",faq:"Questions and answers",close:"Close"}},$n=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function qp(r,e){let t=s=>`<li><strong>${$n(s.title)}</strong> ${$n(s.text)}</li>`,i=r.faq.map(s=>`<details class="manual__qa"><summary>${$n(s.q)}</summary><p>${$n(s.a)}</p></details>`).join("");return`
    <h2>${e.title}</h2>
    ${r.intro?`<p class="manual__intro">${$n(r.intro)}</p>`:""}
    <section><h3>${e.rules}</h3><ol class="manual__rules">${r.rules.map(t).join("")}</ol></section>
    <section class="manual__attention"><h3>${e.attention}</h3><ul>${r.attention.map(t).join("")}</ul></section>
    <section><h3>${e.faq}</h3>${i}</section>
    <button type="button" class="manual__close" data-manual-close>${e.close}</button>`}var ea=class{#e;#t;constructor(e,t,i=()=>"it"){this.#e=e,this.manual=t,this.language=i,document.addEventListener("click",s=>{s.target.closest("[data-manual]")&&this.open()}),e.addEventListener("click",s=>{(s.target.closest("[data-manual-close]")||s.target===e)&&this.close()}),new MutationObserver(()=>this.label()).observe(document.body,{childList:!0,subtree:!0}),this.label()}get lang(){let e=this.language();return this.manual[e]?e:"it"}label(){let{open:e}=Lh[this.lang];for(let t of document.querySelectorAll("[data-manual]"))t.getAttribute("aria-label")!==e&&(t.setAttribute("aria-label",e),t.title=e)}open(){this.label(),this.#e.innerHTML=qp(this.manual[this.lang],Lh[this.lang]),typeof this.#e.showModal=="function"&&!this.#e.open?this.#e.showModal():this.#e.setAttribute("open",""),this.#e.scrollTop=0}close(){typeof this.#e.close=="function"&&this.#e.open?this.#e.close():this.#e.removeAttribute("open")}};var Pl=[.55,.7,.85,1],Nh=3,Rl=[.85,1,1.15,1.3,1.5],Oh=1,Ih=r=>Math.min(Rl.length-1,Math.max(0,Math.round(Number.isFinite(r)?r:Oh))),Kp=r=>r&&Number.isFinite(r.x)&&Number.isFinite(r.y)?{x:r.x,y:r.y}:null,Dh=r=>Math.min(Pl.length-1,Math.max(0,Math.round(Number.isFinite(r)?r:Nh))),ta=class{#e;#t;#r=new Set;constructor({store:e,root:t=globalThis.document?.documentElement,defaults:i={}}={}){this.#e=e??{load:()=>({}),save:()=>{}},this.#t=t;let s=this.#e.load()??{};this.step=Dh(s.step??i.step??Nh),this.fontStep=Ih(s.fontStep??Oh),this.panelPos=Kp(s.panelPos),this.sideCollapsed=s.sideCollapsed===!0,this.cvd=s.cvd===!0,this.zoom=typeof s.zoom=="boolean"?s.zoom:i.zoom??!1,this.apply()}get scale(){return Pl[this.step]}get fontScale(){return Rl[this.fontStep]}get canBiggerFont(){return this.fontStep<Rl.length-1}get canSmallerFont(){return this.fontStep>0}get canBigger(){return this.step<Pl.length-1}get canSmaller(){return this.step>0}bigger(){this.#i({step:Dh(this.step+1)})}smaller(){this.#i({step:Dh(this.step-1)})}biggerFont(){this.#i({fontStep:Ih(this.fontStep+1)})}smallerFont(){this.#i({fontStep:Ih(this.fontStep-1)})}setPanelPos(e){this.panelPos=Kp(e),this.#e.save(this.toJSON())}setSideCollapsed(e){this.#i({sideCollapsed:!!e})}setCvd(e){this.#i({cvd:!!e})}setZoom(e){this.#i({zoom:!!e})}onChange(e){return this.#r.add(e),()=>this.#r.delete(e)}toJSON(){return{step:this.step,fontStep:this.fontStep,panelPos:this.panelPos,sideCollapsed:this.sideCollapsed,cvd:this.cvd,zoom:this.zoom}}apply(){let e=this.#t;e&&(e.style.setProperty("--ui-scale",String(this.scale)),e.style.setProperty("--ui-font",String(this.fontScale)),e.dataset.cvd=this.cvd?"on":"off",e.dataset.zoom=this.zoom?"on":"off")}#i(e){Object.assign(this,e),this.apply(),this.#e.save(this.toJSON()),this.#r.forEach(t=>t(this))}};var Yp=()=>{let r=globalThis.document?.documentElement?.dataset?.version??"";return/^\d+\.\d+\.\d+$/.test(r)?r:""},ia=()=>{let r=Yp();return r?`<p class="app-version">v${r}</p>`:""};var ra=class{#e;#t;#r;constructor(e,t,i){this.#e=e,this.#t=t,this.#r=i,document.addEventListener("click",s=>{s.target.closest("[data-usability]")&&this.open()}),e.addEventListener("click",s=>this.#n(s)),e.addEventListener("change",s=>this.#a(s)),e.addEventListener("keydown",s=>s.key==="Escape"&&this.close()),e.addEventListener("pointerdown",s=>this.#s(s)),addEventListener("resize",()=>this.dialogOpen&&this.#i())}get dialogOpen(){return this.#e.hasAttribute("open")}get labels(){return typeof this.#r=="function"?this.#r():this.#r}open(){this.render(),typeof this.#e.show=="function"&&!this.#e.open?this.#e.show():this.#e.setAttribute("open",""),this.#i()}#i(e=this.#t.panelPos){let t=this.#e,i=t.offsetWidth,s=t.offsetHeight,n=Math.max(0,innerWidth-i),a=Math.max(0,innerHeight-s),o=Math.min(n,Math.max(0,e?e.x:n-12)),l=Math.min(a,Math.max(0,e?e.y:a-12));return t.style.left=`${o}px`,t.style.top=`${l}px`,{x:o,y:l}}#s(e){if(!e.target.closest(".usab__handle"))return;let i=this.#e,s={x:e.clientX,y:e.clientY,left:i.offsetLeft,top:i.offsetTop},n=null,a=l=>n=this.#i({x:s.left+l.clientX-s.x,y:s.top+l.clientY-s.y}),o=()=>{removeEventListener("pointermove",a),removeEventListener("pointerup",o),removeEventListener("pointercancel",o),n&&this.#t.setPanelPos(n)};addEventListener("pointermove",a),addEventListener("pointerup",o),addEventListener("pointercancel",o),e.preventDefault()}close(){typeof this.#e.close=="function"&&this.#e.open?this.#e.close():this.#e.removeAttribute("open")}render(){let e=this.labels,t=this.#t;this.#e.innerHTML=`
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
      ${ia()}`}#n(e){let t=e.target.closest("[data-u]")?.dataset.u;if(t==="bigger")this.#t.bigger();else if(t==="smaller")this.#t.smaller();else if(t==="biggerFont")this.#t.biggerFont();else if(t==="smallerFont")this.#t.smallerFont();else return t==="close"?this.close():void 0;this.render()}#a(e){let t=e.target.dataset?.u;t==="cvd"?this.#t.setCvd(e.target.checked):t==="zoom"&&this.#t.setZoom(e.target.checked)}};var Jp={it:{intro:"Gran Turismo \xE8 una gara arcade di un giro. Scegli un circuito e uno scenario e affronta tre rivali del computer.",rules:[{title:"Scegli pista e meteo",text:"Apri la vista pista, scegli il circuito e lo scenario, quindi premi Inizia gara."},{title:"Guida con due pollici",text:"Tieni premuto il gas o il freno a sinistra. Sterza con le frecce a destra. Dal menu di pausa puoi sostituire le frecce con il volante."},{title:"Prova il pad a un dito",text:"Parti dal centro. Trascina verso di te per accelerare, in avanti per frenare e di lato per sterzare."}],attention:[{title:"Pioggia e neve",text:"Inizia a frenare prima della curva. Il fondo scivoloso allunga la frenata e riduce l\u2019aderenza."},{title:"Nebbia",text:"Rallenta per vedere la curva in tempo. L\u2019asfalto resta asciutto."},{title:"Fuori pista",text:"Usa il pulsante con la freccia circolare per rimettere la vettura in pista."}],faq:[{q:"Posso usare la tastiera?",a:"S\xEC, usa WASD o le frecce per guidare. Premi Esc per mettere in pausa o riprendere."},{q:"A cosa serve l\u2019assistenza?",a:"Aiuta a seguire la pista. Puoi regolarla dal pannello di pausa."},{q:"Come ripeto una gara?",a:"Premi Ricomincia dal pannello di pausa o dopo il traguardo."},{q:"Posso guidare senza grafica 3D?",a:"Il gioco passa alla visuale 2D quando il dispositivo non pu\xF2 usare WebGL."}]},en:{intro:"Gran Turismo is a one-lap arcade race. Choose a circuit and weather conditions and compete against three computer drivers.",rules:[{title:"Choose a track and weather",text:"Open the track view, choose the circuit and conditions, then press Start race."},{title:"Drive with both thumbs",text:"Hold the gas or brake on the left. Steer with the arrows on the right. You can switch the arrows to a steering wheel from the pause menu."},{title:"Try the one-finger pad",text:"Start at the center. Drag toward you to accelerate, away from you to brake, or sideways to steer."}],attention:[{title:"Rain and snow",text:"Start braking before the corner. Slippery surfaces increase braking distance and reduce grip."},{title:"Fog",text:"Slow down so you can see bends in time. The road stays dry."},{title:"Off track",text:"Use the circular arrow button to return your car to the track."}],faq:[{q:"Can I use a keyboard?",a:"Yes, use WASD or the arrow keys to drive. Press Esc to pause or resume."},{q:"What does steering assist do?",a:"It helps you follow the circuit. You can change it from the pause panel."},{q:"How do I race again?",a:"Press Restart in the pause panel or after crossing the finish line."},{q:"Can I race without 3D graphics?",a:"The game switches to a 2D view when the device cannot use WebGL."}]}};var Zp={language:"Lingua",arcade:"Gara arcade",scenario:"Scenario",circuits:"Circuiti",originalTracks:"Tracciati originali",race:"Gara",start:"Inizia gara",rotateLeft:"Ruota a sinistra",rotateRight:"Ruota a destra",resetCamera:"Ripristina l\u2019inquadratura",trackView:"Vista pista",backToGarage:"Torna al box",scaleView:"Vista in scala",view3D:"Vista 3D",photo:"Studio fotografico della Delta rossa nel box",map:"Mappa del circuito",track3D:"Vista tridimensionale del circuito",profile:"Profilo ortografico della Delta in scala",car3D:"Modello tridimensionale della Delta, ruotabile trascinando",wheelbase:"Passo",seasonal:"Circuito \xB7 Anteprima stagionale",garageProfile:"Box \xB7 Profilo in scala",garage3D:"Box \xB7 Modello 3D",garagePhoto:"Box \xB7 Foto di riferimento",trim:"HF Integrale Evoluzione \xB7 Rosso",lap:"1 giro",progress:"Progresso del giro",mountain:"Montagna",coast:"Costa",autodrome:"Autodromo",village:"Borgo e montagna",weather:{clear:["Sole di primavera","Asfalto asciutto"],heat:["Caldo estivo","Asfalto asciutto \xB7 Terreno secco"],rain:["Pioggia autunnale","Asfalto bagnato \xB7 Pozze"],fog:["Nebbia","Visibilit\xE0 ridotta \xB7 Asfalto asciutto"],snow:["Neve invernale","Neve a bordo pista \xB7 Fondo scivoloso"]},pause:"Pausa",resume:"Riprendi",restart:"Ricomincia",exit:"Torna ai circuiti",finish:"Traguardo",result:(r,e)=>`Posizione ${r} su 4 \xB7 Tempo ${e}`,pauseHelp:"Frecce o WASD per guidare. Premi Esc per riprendere.",recover:"Rimetti la vettura in pista",gas:"Gas",brake:"Freno",left:"Sterza a sinistra",right:"Sterza a destra",pad:"Pad per sterzare, accelerare o frenare",wheel:"Volante virtuale",assist:"Sterzata assistita",controls:"Comandi",driving:"Comandi di guida",arrows:"Frecce e pedali",circle:"Pad a un dito",wheelMode:"Volante e pedali",age:"Et\xE0",guided:"Prima volta: guidami",guideTitle:"Prima gara",tip:"Consiglio",guide:"Tieni premuto il gas quando il conto alla rovescia \xE8 finito. Sterza per spostarti in pista e rallenta prima delle curve.",tipText:"Rallenta prima della curva. Riprendi ad accelerare quando l\u2019auto \xE8 dritta.",close:"Chiudi",usability:{title:"Usabilit\xE0",size:"Grandezza comandi",smaller:"Riduci i comandi",larger:"Ingrandisci i comandi",fontSize:"Testo",fontSmaller:"Riduci il testo",fontLarger:"Ingrandisci il testo",move:"Trascina per spostare",cvd:"Modalit\xE0 daltonici",cvdHint:"Colori con maggiore contrasto",close:"Chiudi"}};var Qp={language:"Language",arcade:"Arcade racing",scenario:"Weather",circuits:"Circuits",originalTracks:"Original tracks",race:"Race",start:"Start race",rotateLeft:"Rotate left",rotateRight:"Rotate right",resetCamera:"Reset camera",trackView:"Track view",backToGarage:"Back to garage",scaleView:"Scale view",view3D:"3D view",photo:"Studio image of the red Delta in the garage",map:"Circuit map",track3D:"Three-dimensional circuit view",profile:"Orthographic profile of the Delta to scale",car3D:"Three-dimensional Delta model, drag to rotate",wheelbase:"Wheelbase",seasonal:"Circuit \xB7 Seasonal preview",garageProfile:"Garage \xB7 Scale profile",garage3D:"Garage \xB7 3D model",garagePhoto:"Garage \xB7 Reference image",trim:"HF Integrale Evoluzione \xB7 Red",lap:"1 lap",progress:"Lap progress",mountain:"Mountain",coast:"Coast",autodrome:"Race circuit",village:"Village and mountains",weather:{clear:["Spring sunshine","Dry asphalt"],heat:["Summer heat","Dry asphalt \xB7 Dry ground"],rain:["Autumn rain","Wet asphalt \xB7 Puddles"],fog:["Fog","Low visibility \xB7 Dry surface"],snow:["Winter snow","Snow by the track \xB7 Slippery surface"]},pause:"Pause",resume:"Resume",restart:"Restart",exit:"Back to circuits",finish:"Finish",result:(r,e)=>`Position ${r} of 4 \xB7 Time ${e}`,pauseHelp:"Use the arrow keys or WASD to drive. Press Esc to resume.",recover:"Return the car to the track",gas:"Gas",brake:"Brake",left:"Steer left",right:"Steer right",pad:"Pad for steering, accelerating and braking",wheel:"Virtual steering wheel",assist:"Steering assist",controls:"Controls",driving:"Driving controls",arrows:"Arrows and pedals",circle:"One-finger pad",wheelMode:"Wheel and pedals",age:"Age",guided:"First race guide",guideTitle:"First race",tip:"Driving tip",guide:"Hold the gas when the countdown ends. Steer to move across the track and slow down before corners.",tipText:"Slow down before the corner. Accelerate again when the car is pointing straight.",close:"Close",usability:{title:"Accessibility",size:"Control size",smaller:"Shrink the controls",larger:"Enlarge the controls",fontSize:"Text",fontSmaller:"Smaller text",fontLarger:"Larger text",move:"Drag to move",cvd:"Color blindness mode",cvdHint:"Higher contrast colors",close:"Close"}};var $p=Qn.slice(2),ef='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zm0 0v15"/></svg>';function tf(r,e,t,i){r.innerHTML=`
    <div><h1 class="brand">Gran Turismo</h1>${ia()}</div>
    <div class="menu-tools">
      <label class="age-setting"><span data-text="age"></span>
        <select id="age" name="age" data-label="age">${$p.map(l=>`<option>${l}</option>`).join("")}</select>
      </label>
      <select id="language" data-label="language">
        <option value="it">Italiano</option><option value="en">English</option>
      </select>
      <button type="button" data-usability>Aa</button>
      <button type="button" data-manual>${ef}</button>
    </div>
    <label class="guide-setting"><input type="checkbox" name="guided"> <span data-text="guided"></span></label>`;let s=r.querySelector("#language");s.value=t,s.addEventListener("change",()=>i(s.value));let n=r.querySelector("[name=guided]"),a=r.querySelector("#age"),o=e.get("age","5");return a.value=$p.includes(o)?o:"5",a.addEventListener("change",()=>e.set("age",a.value)),n.checked=gh(e),{selection(){let l=n.checked;return mh(e),n.checked=!1,{age:a.value,guided:l}}}}function rf(r){r.innerHTML=ef}var zt=r=>document.getElementById(r),af={it:Zp,en:Qp},l1=Ch("gran-turismo"),qs=new l1,os=qs.get("language")==="en"?"en":"it",xt=af[os],c1=new ta({store:{load:()=>qs.getJSON("usability",{}),save:r=>qs.setJSON("usability",r)}}),Uh=new ra(zt("usab"),c1,()=>xt.usability);rf(zt("race-manual"));var h1=tf(zt("menu"),qs,os,d1),u1=new ea(zt("manual"),Jp,()=>os);function of(){document.documentElement.lang=os;for(let r of document.querySelectorAll("[data-text]"))r.textContent=xt[r.dataset.text];for(let r of document.querySelectorAll("[data-label]"))r.setAttribute("aria-label",xt[r.dataset.label]);for(let r of document.querySelectorAll("[data-alt]"))r.alt=xt[r.dataset.alt];for(let r of document.querySelectorAll("[data-usability]"))r.setAttribute("aria-label",xt.usability.title);zt("race-recover").title=xt.recover,u1.label(),Uh.dialogOpen&&Uh.render()}function d1(r){os=r,xt=af[r],qs.set("language",r),of(),Vh(),Lr()}function Fh(r){let e=new Intl.NumberFormat(os,{minimumFractionDigits:1,maximumFractionDigits:1});return`${xt[r.location]} \xB7 ${e.format(r.route.length/1e3)} km`}var Hi=zt("viewport"),lf=zt("view-toggle"),Bh=zt("start-race"),cf=zt("garage"),Cl=zt("scale-toggle"),hf=zt("fallback");hf.src=Xp;var Ll=zt("scenario"),uf=[...document.querySelectorAll("[data-camera]")],Xs=Hi.parentElement,ti=new Gr,Dl=16777215;ti.background=new We(Dl);ti.fog=new kr(Dl,10,32);ti.environment=dp();ti.environmentIntensity=.9;var sa=new Ft(36,1,.1,150),Pr=new tr(-1,1,1,-1,.1,25);Pr.position.set(-.0525,.72,7);Pr.lookAt(-.0525,.72,0);var{length:p1,width:f1,height:m1,wheelbase:g1}=Pt;function v1(){let r=new Intl.NumberFormat(os,{minimumFractionDigits:3});return`${[p1,f1,m1].map(e=>r.format(e)).join(" \xD7 ")} m \xB7 ${xt.wheelbase} ${r.format(g1)} m`}var Rr=new tr(-1,1,1,-1,.1,40);Rr.position.set(0,14,8.6);Rr.lookAt(0,0,0);var df=Ml(),Nl=new dt(new ci(200,200),new Vt({color:Dl,toneMapped:!1}));Nl.rotation.x=-Math.PI/2;Nl.position.y=-.025;ti.add(Nl,df,new qr(16774636,6976134,1.45));for(let[r,e,t,i,s]of[[-4,6,5,16772832,2.4],[2,3,-4,11913727,2.1],[4,2,4,16767700,.6]]){let n=new Kr(i,s);n.position.set(r,e,t),ti.add(n)}var Il=document.createElement("canvas");Il.width=Il.height=128;var zh=Il.getContext("2d"),Hh=zh.createRadialGradient(64,64,12,64,64,64);Hh.addColorStop(0,"rgba(0,0,0,.92)");Hh.addColorStop(1,"rgba(0,0,0,0)");zh.fillStyle=Hh;zh.fillRect(0,0,128,128);var kh=new dt(new ci(5.3,3.2),new Vt({map:new Wr(Il),transparent:!0,depthWrite:!1}));kh.rotation.x=-Math.PI/2;ti.add(kh);function pf(r,e,t){let i=!!t,s=r.getContext("2d");if(!s)return;let n=Math.min(r.width/12.6,r.height/(i?10:8.5)),a=e.curve.getPoints(128);s.clearRect(0,0,r.width,r.height);let o=l=>`#${new We(l).getHexString()}`;t&&(s.fillStyle=o(t.land),s.fillRect(0,0,r.width,r.height)),s.save(),s.translate(r.width/2,r.height*(i?.56:.5)),s.scale(n,n),s.beginPath(),a.forEach(({x:l,z:c},h)=>h?s.lineTo(l,c):s.moveTo(l,c)),s.closePath(),s.strokeStyle=t?o(t.curb):"#ece6db",s.lineWidth=i?.74:.4,s.stroke(),i&&(s.strokeStyle=o(t.road),s.lineWidth=.58,s.stroke()),s.beginPath(),s.arc(a[0].x,a[0].z,i?.21:.41,0,Math.PI*2),s.fillStyle="#ff545a",s.fill(),s.restore()}var qt;try{qt=new Vs({canvas:Hi,antialias:!0}),qt.setPixelRatio(Math.min(window.devicePixelRatio,2)),qt.toneMapping=Zr}catch{}var cr=document.createElement("canvas");cr.id="map-fallback";cr.setAttribute("role","img");cr.style.cssText="position:absolute;inset:0;width:100%;height:100%";Hi.after(cr);var ff=-.86,na=ff,ki=0,mf=ar.map(r=>r.weather[0]),Bi=()=>mf[ki],vt=!1,zi=!1,lr,sf=0,nf=0;function Gh(){if(lr){ti.remove(lr);let a=new Set;lr.traverse(o=>{o.geometry&&a.add(o.geometry);for(let l of[o.material].flat())l&&a.add(l)}),a.forEach(o=>o.dispose())}let r=ar[ki],{points:e}=r,t=Bi(),i=or[t];lr=bl(r.location,t,r.route),lr.add(ns(e,.79,.01,i.curb),ns(e,.65,.017,i.road)),t==="rain"&&Ap(lr,r.curve);let s=new dt(new At(.13,.027,.69),new Vt({color:16733274}));s.position.copy(e[0]),s.position.y=.024;let n=r.curve.getTangentAt(0);s.rotation.y=Math.atan2(-n.z,n.x),lr.add(s),ti.add(lr)}function Ol(){let{clientWidth:r,clientHeight:e}=Xs;if(!r||!e)return;if(!qt){vt&&(cr.width=r,cr.height=e,pf(cr,ar[ki],or[Bi()]));return}let t=r/e;(r!==sf||e!==nf)&&(qt.setSize(r,e,!1),sf=r,nf=e),sa.aspect=t,sa.updateProjectionMatrix();let i=Math.max(6.7,7.65/t);sa.position.set(Math.sin(na)*i,1+i*.15,Math.cos(na)*i),sa.lookAt(0,.94,0);let s=Math.max(6.6,5.2*t),n=s/t;Rr.left=-s,Rr.right=s,Rr.top=n*1.12,Rr.bottom=-n*.88,Rr.updateProjectionMatrix();let a=Math.max(2.31,t*1.16),o=a/t;Pr.left=-a,Pr.right=a,Pr.top=o,Pr.bottom=-o,Pr.updateProjectionMatrix();let l=zi?Pr:sa;qt.render(ti,vt?Rr:l)}var x1=ar.map((r,e)=>{let t=document.createElement("button");t.type="button",t.className="track";let i=document.createElement("canvas");i.width=180,i.height=100,i.setAttribute("aria-hidden","true"),pf(i,r);let s=document.createElement("span"),n=document.createElement("strong");n.textContent=r.name;let a=document.createElement("small");return a.textContent=Fh(r),s.append(n,a),t.append(i,s),t.addEventListener("click",()=>{ki!==e&&(ki=e,Vh(),Gh()),vt=!0,Lr()}),zt("tracks").append(t),t});function Vh(){let r=ar[ki];Ll.replaceChildren(...r.weather.map(e=>new Option(xt.weather[e][0],e))),Ll.value=Bi()}Ll.addEventListener("change",()=>{mf[ki]=Ll.value,Gh(),Lr()});var gf=la(Xs.querySelector(".weather"));function Lr(){let r=ar[ki],e=or[Bi()];lr.visible=vt,Xs.toggleAttribute("data-white-studio",!vt&&!!qt),Nl.visible=!vt,ti.background.setHex(vt?e.sky:Dl),ti.fog.color.copy(ti.background),ti.fog.near=vt?Bi()==="fog"?8:22:10,ti.fog.far=vt?Bi()==="fog"?29:41:32,gf.setCondition(vt?Bi():null),vt?Xs.dataset.weather=Bi():delete Xs.dataset.weather,zt("scenario-control").hidden=!vt,Bh.hidden=!vt,df.visible=kh.visible=!vt,Hi.hidden=!qt,Hi.setAttribute("aria-label",vt?xt.track3D:zi?xt.profile:xt.car3D),hf.hidden=!!qt||vt,cr.hidden=!!qt||!vt,Cl.hidden=vt||!qt,Cl.setAttribute("aria-pressed",zi),Cl.textContent=zi?xt.view3D:xt.scaleView,uf.forEach(t=>{t.hidden=vt||zi||!qt}),cr.setAttribute("aria-label",xt.map),x1.forEach((t,i)=>{t.setAttribute("aria-pressed",i===ki),t.querySelector("small").textContent=Fh(ar[i])}),zt("view-label").textContent=vt?xt.seasonal:qt?zi?xt.garageProfile:xt.garage3D:xt.garagePhoto,zt("stage-title").textContent=vt?r.name:"Lancia Delta",zt("stage-detail").textContent=vt?`${Fh(r)} \xB7 ${xt.lap} \xB7 ${xt.weather[Bi()][1]}`:zi&&qt?v1():xt.trim,lf.textContent=vt?xt.backToGarage:xt.trackView,Ol()}var y1=jp(()=>{cf.hidden=!1,Lr(),Bh.focus()},()=>xt,qs);Bh.addEventListener("click",()=>{Uh.close(),gf.setCondition(null),cf.hidden=!0,y1.start(ar[ki],Bi(),!!qt,h1.selection())});Cl.addEventListener("click",()=>{zi=!zi,Lr()});lf.addEventListener("click",()=>{vt=!vt,Lr()});uf.forEach(r=>r.addEventListener("click",()=>{let e=Number(r.dataset.camera);na=e?na+e*Math.PI/6:ff,Ol()}));var Cr;Hi.addEventListener("pointerdown",r=>{vt||zi||Cr||r.button!==0||(Cr={id:r.pointerId,x:r.clientX},Hi.setPointerCapture(r.pointerId))});Hi.addEventListener("pointermove",r=>{Cr?.id===r.pointerId&&(na-=(r.clientX-Cr.x)*.012,Cr.x=r.clientX,Ol())});Hi.addEventListener("lostpointercapture",r=>{Cr?.id===r.pointerId&&(Cr=void 0)});Hi.addEventListener("webglcontextlost",r=>{r.preventDefault(),Cr=void 0,qt=void 0,Lr()});of();Vh();Gh();Lr();new ResizeObserver(Ol).observe(Xs);"serviceWorker"in navigator&&location.protocol.startsWith("http")&&!location.pathname.endsWith("/gran-turismo.html")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});})();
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
