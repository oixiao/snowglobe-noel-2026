(()=>{var kP="https://testingcf.jsdelivr.net/gh/oixiao/snowglobe-noel-2026@0c354537baae40c8a4ca80d6fd7a562932f99f11/audio/last-christmas.mp3";var vP="https://testingcf.jsdelivr.net/gh/oixiao/snowglobe-noel-2026@0c354537baae40c8a4ca80d6fd7a562932f99f11/audio/all-i-want-for-christmas-is-you.mp3";var st=[{slug:"last-christmas",title:"Last Christmas",english:"Last Christmas",artist:"Wham!",url:kP,bpm:108,duration:269,playbackGain:.814,note:"Wham! \xB7 \u5723\u8BDE\u6D41\u884C\u91D1\u66F2"},{slug:"all-i-want-for-christmas-is-you",title:"All I Want for Christmas Is You",english:"All I Want for Christmas Is You",artist:"Mariah Carey",url:vP,bpm:150,duration:241.562313,playbackGain:.495,note:"Mariah Carey \xB7 \u5723\u8BDE\u6D41\u884C\u91D1\u66F2"}];function yP(){let a=new Set,U=!1,e=0,i=!1,t=null,r=null,d=null,D=!1,n=new Set,P="",f="",h=!1,L=0,s=0,B=0,b=st.map((Y,u)=>{let E=!Y.url.startsWith("data:"),q=new Audio;return E&&(q.crossOrigin="anonymous"),q.preload=E?"none":"auto",q.src=Y.url,q.loop=!0,q.volume=Y.playbackGain,q.setAttribute("data-track-index",String(u)),q.addEventListener("play",c),q.addEventListener("pause",c),q.addEventListener("playing",c),q.addEventListener("timeupdate",()=>{u===e&&c("time")}),q.addEventListener("error",()=>{f=`\u7B2C ${u+1} \u9996\u97F3\u9891\u52A0\u8F7D\u5931\u8D25`,c()}),q});function c(Y="state"){for(let u of a)try{u(Y,z.getState())}catch(E){console.error("[\u516B\u97F3\u76D2] \u72B6\u6001\u76D1\u542C\u5668\u51FA\u9519",E)}}function H(){if(!(t||P))try{let Y=window.AudioContext||window.webkitAudioContext;if(!Y)throw new Error("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API");t=new Y,r=t.createAnalyser(),r.fftSize=256,r.smoothingTimeConstant=.74,d=new Uint8Array(r.frequencyBinCount),r.connect(t.destination),D=!0}catch(Y){console.warn("[\u516B\u97F3\u76D2] Web Audio \u5206\u6790\u5668\u521D\u59CB\u5316\u5931\u8D25\uFF0C\u6539\u7528 HTMLAudio \u76F4\u63A5\u64AD\u653E\u548C\u8282\u62CD\u9A71\u52A8\u706F\u5149",Y),P=String(Y?.message||Y),D=!1,r=null,d=null,t&&(t.close().catch(()=>{}),t=null)}}function p(Y){if(!(!D||!t||!r||n.has(Y)))try{t.createMediaElementSource(Y).connect(r),n.add(Y)}catch(u){console.warn("[\u516B\u97F3\u76D2] \u5F53\u524D\u66F2\u76EE\u65E0\u6CD5\u63A5\u5165\u5206\u6790\u5668\uFF0C\u5C06\u76F4\u63A5\u7531 HTMLAudio \u64AD\u653E",u)}}async function C(Y,u=!1){let E=Math.max(0,Math.min(b.length-1,Y)),q=b[e],UU=b[E];if(E!==e){q.pause();try{q.currentTime=0}catch{}e=E}if(u)try{UU.currentTime=0}catch{}if(H(),t&&t.state==="suspended")try{await t.resume()}catch{}for(let hU=0;hU<b.length;hU++)b[hU].muted=hU===e?i:!0,hU!==e&&!b[hU].paused&&b[hU].pause();p(UU),h=!0,c("loading");try{return f="",await UU.play(),h=!1,U=!0,c("started"),!0}catch(hU){return h=!1,f=String(hU?.message||hU),c("error"),!1}}async function X(Y){let u=Math.max(0,Math.min(b.length-1,Y));return!U||u!==e?C(u,!0):F()}async function F(){if(!U)return C(e);if(H(),t&&t.state==="suspended")try{await t.resume()}catch{}p(b[e]),h=!0,c("loading");try{return await b[e].play(),h=!1,c("resumed"),!0}catch(Y){return h=!1,f=String(Y?.message||Y),c("error"),!1}}function J(){U&&(h=!1,b[e].pause(),c("paused"))}async function $(){return U?b[e].paused?F():(J(),!0):C(e,!0)}function A(Y){i=!!Y;for(let u=0;u<b.length;u++)b[u].muted=u===e?i:!0;return c("muted"),i}function M(){return A(!i)}function I(Y=performance.now()){let u=b[e],E=U&&!u.paused&&!u.ended,q=0;if(E)if(D&&r&&d){r.getByteFrequencyData(d);let UU=0,hU=Math.min(56,d.length);for(let vU=2;vU<hU;vU++)UU+=d[vU];q=UU/Math.max(1,(hU-2)*255);let jU=Math.pow(Math.min(1,q*.9),1.2);L+=(jU-L)*.16}else{let UU=u.currentTime*st[e].bpm/60;B=.22+Math.pow(Math.max(0,Math.sin(Math.PI*UU)),2)*.52,L+=(B-L)*.2}else L+=(0-L)*.09;return s=L,L}function K(){let Y=b[e],u=Number.isFinite(Y.duration)&&Y.duration>0?Y.duration:st[e].duration,E=Number.isFinite(Y.currentTime)?Y.currentTime:0,q=U&&!Y.paused&&!Y.ended;return{started:U,playing:q,paused:U&&!q,loading:h,currentIndex:e,track:st[e],tracks:st.map(({url:UU,...hU})=>hU),currentTime:E,duration:u,progress:u>0?Math.min(1,E/u):0,muted:i,volume:Y.volume,analyserReady:D,audioContextState:t?t.state:"uninitialized",graphError:P,lastError:f,energy:s}}function m(Y){let u=b[e];return!Number.isFinite(u.duration)||u.duration<=0?!1:(u.currentTime=Math.max(0,Math.min(u.duration-.08,Number(Y)||0)),c("time"),!0)}function S(Y){return a.add(Y),()=>a.delete(Y)}function g(){for(let Y of b)Y.pause(),Y.removeAttribute("src"),Y.load();t&&t.close().catch(()=>{}),a.clear()}let z={playTrack:X,start:()=>C(e,!0),pause:J,resume:F,togglePlay:$,setMuted:A,toggleMute:M,getEnergy:I,getState:K,seek:m,onChange:S,destroy:g,elements:b,getStarted:()=>U};return z}var of=0,Nn=1,Vf=2;var nr=1,iD=2,it=3,da=0,ai=1,Vi=2,Aa=0,xa=1,Ki=2,xn=3,kn=4,Kf=5;var f0=100,Zf=101,Yf=102,mf=103,qf=104,gf=200,Nf=201,xf=202,kf=203,vn=204,yn=205,vf=206,yf=207,Gf=208,zf=209,Of=210,Wf=211,_f=212,wf=213,UL=214,Ad=0,Jd=1,Cd=2,m0=3,ld=4,Fd=5,Id=6,Qd=7,Gn=0,eL=1,iL=2,Da=0,Pr=1,fr=2,Lr=3,L0=4,hr=5,sr=6,cr=7;var zn=300,Ja=301,ka=302,Hr=303,$r=304,a0=1e3,Si=1001,Ed=1002,Ze=1003,aD=1004;var On=1005;var hi=1006,aL=1007;var h0=1008;var $i=1009,Wn=1010,_n=1011,at=1012,tD=1013,vi=1014,li=1015,We=1016,rD=1017,dD=1018,s0=1020,wn=35902,UP=35899,eP=1021,iP=1022,yi=1023,wi=1026,na=1027,DD=1028,nD=1029,va=1030,PD=1031;var fD=1033,Br=33776,br=33777,Tr=33778,Rr=33779,LD=35840,hD=35841,sD=35842,cD=35843,HD=36196,$D=37492,BD=37496,bD=37488,TD=37489,pr=37490,RD=37491,pD=37808,XD=37809,AD=37810,JD=37811,CD=37812,lD=37813,FD=37814,ID=37815,QD=37816,ED=37817,SD=37818,jD=37819,uD=37820,MD=37821,oD=36492,VD=36494,KD=36495,ZD=36283,YD=36284,Xr=36285,mD=36286;var It=2300,Sd=2301,pd=2302,Sn=2303,jn=2400,un=2401,Mn=2402;var tL=3200;var qD=0,rL=1,Ca="",ze="srgb",Qt="srgb-linear",Et="linear",Fe="srgb";var Xd=7680;var dL=519,DL=512,nL=513,PL=514,aP=515,fL=516,LL=517,tP=518,rP=519,dP=35044;var DP="300 es",ji=2e3,q0=2001;function Sh(a){for(let U=a.length-1;U>=0;--U)if(a[U]>=65535)return!0;return!1}var jh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jh.Float16Array=Float16Array);function uh(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function St(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function hL(){let a=St("canvas");return a.style.display="block",a}var GP={},g0=null;function jt(...a){let U="THREE."+a.shift();g0?g0("log",U,...a):console.log(U,...a)}function sL(a){let U=a[0];if(typeof U=="string"&&U.startsWith("TSL:")){let e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function te(...a){a=sL(a);let U="THREE."+a.shift();if(g0)g0("warn",U,...a);else{let e=a[0];e&&e.isStackTrace?console.warn(e.getError(U)):console.warn(U,...a)}}function ie(...a){a=sL(a);let U="THREE."+a.shift();if(g0)g0("error",U,...a);else{let e=a[0];e&&e.isStackTrace?console.error(e.getError(U)):console.error(U,...a)}}function ui(...a){let U=a.join(" ");U in GP||(GP[U]=!0,te(...a))}function cL(a,U,e){return new Promise(function(i,t){function r(){switch(a.clientWaitSync(U,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:t();break;case a.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var HL={[Ad]:Ad,[Cd]:Id,[ld]:ld,[m0]:Fd,[Jd]:Jd,[Id]:Cd,[Qd]:Qd,[Fd]:m0},Ua=class{addEventListener(U,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[U]===void 0&&(i[U]=[]),i[U].indexOf(e)===-1&&i[U].push(e)}hasEventListener(U,e){let i=this._listeners;return i===void 0?!1:i[U]!==void 0&&i[U].indexOf(e)!==-1}removeEventListener(U,e){let i=this._listeners;if(i===void 0)return;let t=i[U];if(t!==void 0){let r=t.indexOf(e);r!==-1&&t.splice(r,1)}}dispatchEvent(U){let e=this._listeners;if(e===void 0)return;let i=e[U.type];if(i!==void 0){U.target=this;let t=i.slice(0);for(let r=0,d=t.length;r<d;r++)t[r].call(this,U);U.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zP=1234567,Jt=Math.PI/180,N0=180/Math.PI;function la(){let a=Math.random()*4294967295|0,U=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[a&255]+ti[a>>8&255]+ti[a>>16&255]+ti[a>>24&255]+"-"+ti[U&255]+ti[U>>8&255]+"-"+ti[U>>16&15|64]+ti[U>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function ce(a,U,e){return Math.max(U,Math.min(e,a))}function nP(a,U){return(a%U+U)%U}function Mh(a,U,e,i,t){return i+(a-U)*(t-i)/(e-U)}function oh(a,U,e){return a!==U?(e-a)/(U-a):0}function Ct(a,U,e){return(1-e)*a+e*U}function Vh(a,U,e,i){return Ct(a,U,1-Math.exp(-e*i))}function Kh(a,U=1){return U-Math.abs(nP(a,U*2)-U)}function Zh(a,U,e){return a<=U?0:a>=e?1:(a=(a-U)/(e-U),a*a*(3-2*a))}function Yh(a,U,e){return a<=U?0:a>=e?1:(a=(a-U)/(e-U),a*a*a*(a*(a*6-15)+10))}function mh(a,U){return a+Math.floor(Math.random()*(U-a+1))}function qh(a,U){return a+Math.random()*(U-a)}function gh(a){return a*(.5-Math.random())}function Nh(a){a!==void 0&&(zP=a);let U=zP+=1831565813;return U=Math.imul(U^U>>>15,U|1),U^=U+Math.imul(U^U>>>7,U|61),((U^U>>>14)>>>0)/4294967296}function xh(a){return a*Jt}function kh(a){return a*N0}function vh(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function yh(a){return Math.pow(2,Math.ceil(Math.log2(a)))}function Ar(a){return Math.pow(2,Math.floor(Math.log2(a)))}function Gh(a,U,e,i,t){let r=Math.cos,d=Math.sin,D=r(e/2),n=d(e/2),P=r((U+i)/2),f=d((U+i)/2),h=r((U-i)/2),L=d((U-i)/2),s=r((i-U)/2),B=d((i-U)/2);switch(t){case"XYX":a.set(D*f,n*h,n*L,D*P);break;case"YZY":a.set(n*L,D*f,n*h,D*P);break;case"ZXZ":a.set(n*h,n*L,D*f,D*P);break;case"XZX":a.set(D*f,n*B,n*s,D*P);break;case"YXY":a.set(n*s,D*f,n*B,D*P);break;case"ZYZ":a.set(n*B,n*s,D*f,D*P);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+t)}}function gD(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function PP(a,U){if(U.constructor===Float32Array||typeof Float16Array<"u"&&U.constructor===Float16Array)return a;let e=gD(U);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function fP(a,U){if(U.constructor===Float32Array||typeof Float16Array<"u"&&U.constructor===Float16Array)return a;let e=gD(U);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}var LP={DEG2RAD:Jt,RAD2DEG:N0,generateUUID:la,clamp:ce,euclideanModulo:nP,mapLinear:Mh,inverseLerp:oh,lerp:Ct,damp:Vh,pingpong:Kh,smoothstep:Zh,smootherstep:Yh,randInt:mh,randFloat:qh,randFloatSpread:gh,seededRandom:Nh,degToRad:xh,radToDeg:kh,isPowerOfTwo:vh,ceilPowerOfTwo:yh,floorPowerOfTwo:Ar,setQuaternionFromProperEuler:Gh,normalize:fP,denormalize:PP},BP=class BP{constructor(U=0,e=0){this.x=U,this.y=e}get width(){return this.x}set width(U){this.x=U}get height(){return this.y}set height(U){this.y=U}set(U,e){return this.x=U,this.y=e,this}setScalar(U){return this.x=U,this.y=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y)}copy(U){return this.x=U.x,this.y=U.y,this}add(U){return this.x+=U.x,this.y+=U.y,this}addScalar(U){return this.x+=U,this.y+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this}subScalar(U){return this.x-=U,this.y-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this}multiply(U){return this.x*=U.x,this.y*=U.y,this}multiplyScalar(U){return this.x*=U,this.y*=U,this}divide(U){return this.x/=U.x,this.y/=U.y,this}divideScalar(U){return this.multiplyScalar(1/U)}applyMatrix3(U){let e=this.x,i=this.y,t=U.elements;return this.x=t[0]*e+t[3]*i+t[6],this.y=t[1]*e+t[4]*i+t[7],this}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this}clamp(U,e){return this.x=ce(this.x,U.x,e.x),this.y=ce(this.y,U.y,e.y),this}clampScalar(U,e){return this.x=ce(this.x,U,e),this.y=ce(this.y,U,e),this}clampLength(U,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,U,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(U){return this.x*U.x+this.y*U.y}cross(U){return this.x*U.y-this.y*U.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(U){let e=Math.sqrt(this.lengthSq()*U.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(U)/e;return Math.acos(ce(i,-1,1))}distanceTo(U){return Math.sqrt(this.distanceToSquared(U))}distanceToSquared(U){let e=this.x-U.x,i=this.y-U.y;return e*e+i*i}manhattanDistanceTo(U){return Math.abs(this.x-U.x)+Math.abs(this.y-U.y)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this}lerpVectors(U,e,i){return this.x=U.x+(e.x-U.x)*i,this.y=U.y+(e.y-U.y)*i,this}equals(U){return U.x===this.x&&U.y===this.y}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this}rotateAround(U,e){let i=Math.cos(e),t=Math.sin(e),r=this.x-U.x,d=this.y-U.y;return this.x=r*i-d*t+U.x,this.y=r*t+d*i+U.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};BP.prototype.isVector2=!0;var DU=BP,ea=class{constructor(U=0,e=0,i=0,t=1){this.isQuaternion=!0,this._x=U,this._y=e,this._z=i,this._w=t}static slerpFlat(U,e,i,t,r,d,D){let n=i[t+0],P=i[t+1],f=i[t+2],h=i[t+3],L=r[d+0],s=r[d+1],B=r[d+2],b=r[d+3];if(h!==b||n!==L||P!==s||f!==B){let c=n*L+P*s+f*B+h*b;c<0&&(L=-L,s=-s,B=-B,b=-b,c=-c);let H=1-D;if(c<.9995){let p=Math.acos(c),C=Math.sin(p);H=Math.sin(H*p)/C,D=Math.sin(D*p)/C,n=n*H+L*D,P=P*H+s*D,f=f*H+B*D,h=h*H+b*D}else{n=n*H+L*D,P=P*H+s*D,f=f*H+B*D,h=h*H+b*D;let p=1/Math.sqrt(n*n+P*P+f*f+h*h);n*=p,P*=p,f*=p,h*=p}}U[e]=n,U[e+1]=P,U[e+2]=f,U[e+3]=h}static multiplyQuaternionsFlat(U,e,i,t,r,d){let D=i[t],n=i[t+1],P=i[t+2],f=i[t+3],h=r[d],L=r[d+1],s=r[d+2],B=r[d+3];return U[e]=D*B+f*h+n*s-P*L,U[e+1]=n*B+f*L+P*h-D*s,U[e+2]=P*B+f*s+D*L-n*h,U[e+3]=f*B-D*h-n*L-P*s,U}get x(){return this._x}set x(U){this._x=U,this._onChangeCallback()}get y(){return this._y}set y(U){this._y=U,this._onChangeCallback()}get z(){return this._z}set z(U){this._z=U,this._onChangeCallback()}get w(){return this._w}set w(U){this._w=U,this._onChangeCallback()}set(U,e,i,t){return this._x=U,this._y=e,this._z=i,this._w=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(U){return this._x=U.x,this._y=U.y,this._z=U.z,this._w=U.w,this._onChangeCallback(),this}setFromEuler(U,e=!0){let i=U._x,t=U._y,r=U._z,d=U._order,D=Math.cos,n=Math.sin,P=D(i/2),f=D(t/2),h=D(r/2),L=n(i/2),s=n(t/2),B=n(r/2);switch(d){case"XYZ":this._x=L*f*h+P*s*B,this._y=P*s*h-L*f*B,this._z=P*f*B+L*s*h,this._w=P*f*h-L*s*B;break;case"YXZ":this._x=L*f*h+P*s*B,this._y=P*s*h-L*f*B,this._z=P*f*B-L*s*h,this._w=P*f*h+L*s*B;break;case"ZXY":this._x=L*f*h-P*s*B,this._y=P*s*h+L*f*B,this._z=P*f*B+L*s*h,this._w=P*f*h-L*s*B;break;case"ZYX":this._x=L*f*h-P*s*B,this._y=P*s*h+L*f*B,this._z=P*f*B-L*s*h,this._w=P*f*h+L*s*B;break;case"YZX":this._x=L*f*h+P*s*B,this._y=P*s*h+L*f*B,this._z=P*f*B-L*s*h,this._w=P*f*h-L*s*B;break;case"XZY":this._x=L*f*h-P*s*B,this._y=P*s*h-L*f*B,this._z=P*f*B+L*s*h,this._w=P*f*h+L*s*B;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(U,e){let i=e/2,t=Math.sin(i);return this._x=U.x*t,this._y=U.y*t,this._z=U.z*t,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(U){let e=U.elements,i=e[0],t=e[4],r=e[8],d=e[1],D=e[5],n=e[9],P=e[2],f=e[6],h=e[10],L=i+D+h;if(L>0){let s=.5/Math.sqrt(L+1);this._w=.25/s,this._x=(f-n)*s,this._y=(r-P)*s,this._z=(d-t)*s}else if(i>D&&i>h){let s=2*Math.sqrt(1+i-D-h);this._w=(f-n)/s,this._x=.25*s,this._y=(t+d)/s,this._z=(r+P)/s}else if(D>h){let s=2*Math.sqrt(1+D-i-h);this._w=(r-P)/s,this._x=(t+d)/s,this._y=.25*s,this._z=(n+f)/s}else{let s=2*Math.sqrt(1+h-i-D);this._w=(d-t)/s,this._x=(r+P)/s,this._y=(n+f)/s,this._z=.25*s}return this._onChangeCallback(),this}setFromUnitVectors(U,e){let i=U.dot(e)+1;return i<1e-8?(i=0,Math.abs(U.x)>Math.abs(U.z)?(this._x=-U.y,this._y=U.x,this._z=0,this._w=i):(this._x=0,this._y=-U.z,this._z=U.y,this._w=i)):(this._x=U.y*e.z-U.z*e.y,this._y=U.z*e.x-U.x*e.z,this._z=U.x*e.y-U.y*e.x,this._w=i),this.normalize()}angleTo(U){return 2*Math.acos(Math.abs(ce(this.dot(U),-1,1)))}rotateTowards(U,e){let i=this.angleTo(U);if(i===0)return this;let t=Math.min(1,e/i);return this.slerp(U,t),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(U){return this._x*U._x+this._y*U._y+this._z*U._z+this._w*U._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let U=this.length();return U===0?(this._x=0,this._y=0,this._z=0,this._w=1):(U=1/U,this._x=this._x*U,this._y=this._y*U,this._z=this._z*U,this._w=this._w*U),this._onChangeCallback(),this}multiply(U){return this.multiplyQuaternions(this,U)}premultiply(U){return this.multiplyQuaternions(U,this)}multiplyQuaternions(U,e){let i=U._x,t=U._y,r=U._z,d=U._w,D=e._x,n=e._y,P=e._z,f=e._w;return this._x=i*f+d*D+t*P-r*n,this._y=t*f+d*n+r*D-i*P,this._z=r*f+d*P+i*n-t*D,this._w=d*f-i*D-t*n-r*P,this._onChangeCallback(),this}slerp(U,e){let i=U._x,t=U._y,r=U._z,d=U._w,D=this.dot(U);D<0&&(i=-i,t=-t,r=-r,d=-d,D=-D);let n=1-e;if(D<.9995){let P=Math.acos(D),f=Math.sin(P);n=Math.sin(n*P)/f,e=Math.sin(e*P)/f,this._x=this._x*n+i*e,this._y=this._y*n+t*e,this._z=this._z*n+r*e,this._w=this._w*n+d*e,this._onChangeCallback()}else this._x=this._x*n+i*e,this._y=this._y*n+t*e,this._z=this._z*n+r*e,this._w=this._w*n+d*e,this.normalize();return this}slerpQuaternions(U,e,i){return this.copy(U).slerp(e,i)}random(){let U=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),t=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(t*Math.sin(U),t*Math.cos(U),r*Math.sin(e),r*Math.cos(e))}equals(U){return U._x===this._x&&U._y===this._y&&U._z===this._z&&U._w===this._w}fromArray(U,e=0){return this._x=U[e],this._y=U[e+1],this._z=U[e+2],this._w=U[e+3],this._onChangeCallback(),this}toArray(U=[],e=0){return U[e]=this._x,U[e+1]=this._y,U[e+2]=this._z,U[e+3]=this._w,U}fromBufferAttribute(U,e){return this._x=U.getX(e),this._y=U.getY(e),this._z=U.getZ(e),this._w=U.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(U){return this._onChangeCallback=U,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bP=class bP{constructor(U=0,e=0,i=0){this.x=U,this.y=e,this.z=i}set(U,e,i){return i===void 0&&(i=this.z),this.x=U,this.y=e,this.z=i,this}setScalar(U){return this.x=U,this.y=U,this.z=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setZ(U){return this.z=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(U){return this.x=U.x,this.y=U.y,this.z=U.z,this}add(U){return this.x+=U.x,this.y+=U.y,this.z+=U.z,this}addScalar(U){return this.x+=U,this.y+=U,this.z+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this.z=U.z+e.z,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this.z+=U.z*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this.z-=U.z,this}subScalar(U){return this.x-=U,this.y-=U,this.z-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this.z=U.z-e.z,this}multiply(U){return this.x*=U.x,this.y*=U.y,this.z*=U.z,this}multiplyScalar(U){return this.x*=U,this.y*=U,this.z*=U,this}multiplyVectors(U,e){return this.x=U.x*e.x,this.y=U.y*e.y,this.z=U.z*e.z,this}applyEuler(U){return this.applyQuaternion(OP.setFromEuler(U))}applyAxisAngle(U,e){return this.applyQuaternion(OP.setFromAxisAngle(U,e))}applyMatrix3(U){let e=this.x,i=this.y,t=this.z,r=U.elements;return this.x=r[0]*e+r[3]*i+r[6]*t,this.y=r[1]*e+r[4]*i+r[7]*t,this.z=r[2]*e+r[5]*i+r[8]*t,this}applyNormalMatrix(U){return this.applyMatrix3(U).normalize()}applyMatrix4(U){let e=this.x,i=this.y,t=this.z,r=U.elements,d=1/(r[3]*e+r[7]*i+r[11]*t+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*t+r[12])*d,this.y=(r[1]*e+r[5]*i+r[9]*t+r[13])*d,this.z=(r[2]*e+r[6]*i+r[10]*t+r[14])*d,this}applyQuaternion(U){let e=this.x,i=this.y,t=this.z,r=U.x,d=U.y,D=U.z,n=U.w,P=2*(d*t-D*i),f=2*(D*e-r*t),h=2*(r*i-d*e);return this.x=e+n*P+d*h-D*f,this.y=i+n*f+D*P-r*h,this.z=t+n*h+r*f-d*P,this}project(U){return this.applyMatrix4(U.matrixWorldInverse).applyMatrix4(U.projectionMatrix)}unproject(U){return this.applyMatrix4(U.projectionMatrixInverse).applyMatrix4(U.matrixWorld)}transformDirection(U){let e=this.x,i=this.y,t=this.z,r=U.elements;return this.x=r[0]*e+r[4]*i+r[8]*t,this.y=r[1]*e+r[5]*i+r[9]*t,this.z=r[2]*e+r[6]*i+r[10]*t,this.normalize()}divide(U){return this.x/=U.x,this.y/=U.y,this.z/=U.z,this}divideScalar(U){return this.multiplyScalar(1/U)}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this.z=Math.min(this.z,U.z),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this.z=Math.max(this.z,U.z),this}clamp(U,e){return this.x=ce(this.x,U.x,e.x),this.y=ce(this.y,U.y,e.y),this.z=ce(this.z,U.z,e.z),this}clampScalar(U,e){return this.x=ce(this.x,U,e),this.y=ce(this.y,U,e),this.z=ce(this.z,U,e),this}clampLength(U,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,U,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(U){return this.x*U.x+this.y*U.y+this.z*U.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this.z+=(U.z-this.z)*e,this}lerpVectors(U,e,i){return this.x=U.x+(e.x-U.x)*i,this.y=U.y+(e.y-U.y)*i,this.z=U.z+(e.z-U.z)*i,this}cross(U){return this.crossVectors(this,U)}crossVectors(U,e){let i=U.x,t=U.y,r=U.z,d=e.x,D=e.y,n=e.z;return this.x=t*n-r*D,this.y=r*d-i*n,this.z=i*D-t*d,this}projectOnVector(U){let e=U.lengthSq();if(e===0)return this.set(0,0,0);let i=U.dot(this)/e;return this.copy(U).multiplyScalar(i)}projectOnPlane(U){return rn.copy(this).projectOnVector(U),this.sub(rn)}reflect(U){return this.sub(rn.copy(U).multiplyScalar(2*this.dot(U)))}angleTo(U){let e=Math.sqrt(this.lengthSq()*U.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(U)/e;return Math.acos(ce(i,-1,1))}distanceTo(U){return Math.sqrt(this.distanceToSquared(U))}distanceToSquared(U){let e=this.x-U.x,i=this.y-U.y,t=this.z-U.z;return e*e+i*i+t*t}manhattanDistanceTo(U){return Math.abs(this.x-U.x)+Math.abs(this.y-U.y)+Math.abs(this.z-U.z)}setFromSpherical(U){return this.setFromSphericalCoords(U.radius,U.phi,U.theta)}setFromSphericalCoords(U,e,i){let t=Math.sin(e)*U;return this.x=t*Math.sin(i),this.y=Math.cos(e)*U,this.z=t*Math.cos(i),this}setFromCylindrical(U){return this.setFromCylindricalCoords(U.radius,U.theta,U.y)}setFromCylindricalCoords(U,e,i){return this.x=U*Math.sin(e),this.y=i,this.z=U*Math.cos(e),this}setFromMatrixPosition(U){let e=U.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(U){let e=this.setFromMatrixColumn(U,0).length(),i=this.setFromMatrixColumn(U,1).length(),t=this.setFromMatrixColumn(U,2).length();return this.x=e,this.y=i,this.z=t,this}setFromMatrixColumn(U,e){return this.fromArray(U.elements,e*4)}setFromMatrix3Column(U,e){return this.fromArray(U.elements,e*3)}setFromEuler(U){return this.x=U._x,this.y=U._y,this.z=U._z,this}setFromColor(U){return this.x=U.r,this.y=U.g,this.z=U.b,this}equals(U){return U.x===this.x&&U.y===this.y&&U.z===this.z}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this.z=U[e+2],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U[e+2]=this.z,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this.z=U.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let U=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(U),this.y=e,this.z=i*Math.sin(U),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bP.prototype.isVector3=!0;var j=bP,rn=new j,OP=new ea,TP=class TP{constructor(U,e,i,t,r,d,D,n,P){this.elements=[1,0,0,0,1,0,0,0,1],U!==void 0&&this.set(U,e,i,t,r,d,D,n,P)}set(U,e,i,t,r,d,D,n,P){let f=this.elements;return f[0]=U,f[1]=t,f[2]=D,f[3]=e,f[4]=r,f[5]=n,f[6]=i,f[7]=d,f[8]=P,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(U){let e=this.elements,i=U.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(U,e,i){return U.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(U){let e=U.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(U){return this.multiplyMatrices(this,U)}premultiply(U){return this.multiplyMatrices(U,this)}multiplyMatrices(U,e){let i=U.elements,t=e.elements,r=this.elements,d=i[0],D=i[3],n=i[6],P=i[1],f=i[4],h=i[7],L=i[2],s=i[5],B=i[8],b=t[0],c=t[3],H=t[6],p=t[1],C=t[4],X=t[7],F=t[2],J=t[5],$=t[8];return r[0]=d*b+D*p+n*F,r[3]=d*c+D*C+n*J,r[6]=d*H+D*X+n*$,r[1]=P*b+f*p+h*F,r[4]=P*c+f*C+h*J,r[7]=P*H+f*X+h*$,r[2]=L*b+s*p+B*F,r[5]=L*c+s*C+B*J,r[8]=L*H+s*X+B*$,this}multiplyScalar(U){let e=this.elements;return e[0]*=U,e[3]*=U,e[6]*=U,e[1]*=U,e[4]*=U,e[7]*=U,e[2]*=U,e[5]*=U,e[8]*=U,this}determinant(){let U=this.elements,e=U[0],i=U[1],t=U[2],r=U[3],d=U[4],D=U[5],n=U[6],P=U[7],f=U[8];return e*d*f-e*D*P-i*r*f+i*D*n+t*r*P-t*d*n}invert(){let U=this.elements,e=U[0],i=U[1],t=U[2],r=U[3],d=U[4],D=U[5],n=U[6],P=U[7],f=U[8],h=f*d-D*P,L=D*n-f*r,s=P*r-d*n,B=e*h+i*L+t*s;if(B===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/B;return U[0]=h*b,U[1]=(t*P-f*i)*b,U[2]=(D*i-t*d)*b,U[3]=L*b,U[4]=(f*e-t*n)*b,U[5]=(t*r-D*e)*b,U[6]=s*b,U[7]=(i*n-P*e)*b,U[8]=(d*e-i*r)*b,this}transpose(){let U,e=this.elements;return U=e[1],e[1]=e[3],e[3]=U,U=e[2],e[2]=e[6],e[6]=U,U=e[5],e[5]=e[7],e[7]=U,this}getNormalMatrix(U){return this.setFromMatrix4(U).invert().transpose()}transposeIntoArray(U){let e=this.elements;return U[0]=e[0],U[1]=e[3],U[2]=e[6],U[3]=e[1],U[4]=e[4],U[5]=e[7],U[6]=e[2],U[7]=e[5],U[8]=e[8],this}setUvTransform(U,e,i,t,r,d,D){let n=Math.cos(r),P=Math.sin(r);return this.set(i*n,i*P,-i*(n*d+P*D)+d+U,-t*P,t*n,-t*(-P*d+n*D)+D+e,0,0,1),this}scale(U,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dn.makeScale(U,e)),this}rotate(U){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dn.makeRotation(-U)),this}translate(U,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dn.makeTranslation(U,e)),this}makeTranslation(U,e){return U.isVector2?this.set(1,0,U.x,0,1,U.y,0,0,1):this.set(1,0,U,0,1,e,0,0,1),this}makeRotation(U){let e=Math.cos(U),i=Math.sin(U);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(U,e){return this.set(U,0,0,0,e,0,0,0,1),this}equals(U){let e=this.elements,i=U.elements;for(let t=0;t<9;t++)if(e[t]!==i[t])return!1;return!0}fromArray(U,e=0){for(let i=0;i<9;i++)this.elements[i]=U[i+e];return this}toArray(U=[],e=0){let i=this.elements;return U[e]=i[0],U[e+1]=i[1],U[e+2]=i[2],U[e+3]=i[3],U[e+4]=i[4],U[e+5]=i[5],U[e+6]=i[6],U[e+7]=i[7],U[e+8]=i[8],U}clone(){return new this.constructor().fromArray(this.elements)}};TP.prototype.isMatrix3=!0;var ne=TP,dn=new ne,WP=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_P=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zh(){let a={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(t,r,d){return this.enabled===!1||r===d||!r||!d||(this.spaces[r].transfer===Fe&&(t.r=ba(t.r),t.g=ba(t.g),t.b=ba(t.b)),this.spaces[r].primaries!==this.spaces[d].primaries&&(t.applyMatrix3(this.spaces[r].toXYZ),t.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Fe&&(t.r=Y0(t.r),t.g=Y0(t.g),t.b=Y0(t.b))),t},workingToColorSpace:function(t,r){return this.convert(t,this.workingColorSpace,r)},colorSpaceToWorking:function(t,r){return this.convert(t,r,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Ca?Et:this.spaces[t].transfer},getToneMappingMode:function(t){return this.spaces[t].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(t,r=this.workingColorSpace){return t.fromArray(this.spaces[r].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,r,d){return t.copy(this.spaces[d].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}},U=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[Qt]:{primaries:U,whitePoint:i,transfer:Et,toXYZ:WP,fromXYZ:_P,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:U,whitePoint:i,transfer:Fe,toXYZ:WP,fromXYZ:_P,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),a}var pe=zh();function ba(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Y0(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var p0,jd=class{static getDataURL(U,e="image/png"){if(/^data:/i.test(U.src)||typeof HTMLCanvasElement>"u")return U.src;let i;if(U instanceof HTMLCanvasElement)i=U;else{p0===void 0&&(p0=St("canvas")),p0.width=U.width,p0.height=U.height;let t=p0.getContext("2d");U instanceof ImageData?t.putImageData(U,0,0):t.drawImage(U,0,0,U.width,U.height),i=p0}return i.toDataURL(e)}static sRGBToLinear(U){if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){let e=St("canvas");e.width=U.width,e.height=U.height;let i=e.getContext("2d");i.drawImage(U,0,0,U.width,U.height);let t=i.getImageData(0,0,U.width,U.height),r=t.data;for(let d=0;d<r.length;d++)r[d]=ba(r[d]/255)*255;return i.putImageData(t,0,0),e}else if(U.data){let e=U.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ba(e[i]/255)*255):e[i]=ba(e[i]);return{data:e,width:U.width,height:U.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),U}},Oh=0,x0=class{constructor(U=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=la(),this.data=U,this.dataReady=!0,this.version=0}getSize(U){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?U.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?U.set(e.displayWidth,e.displayHeight,0):e!==null?U.set(e.width||0,e.height||0,e.depth||0):U.set(0,0,0),U}set needsUpdate(U){U===!0&&this.version++}toJSON(U){let e=U===void 0||typeof U=="string";if(!e&&U.images[this.uuid]!==void 0)return U.images[this.uuid];let i={uuid:this.uuid,url:""},t=this.data;if(t!==null){let r;if(Array.isArray(t)){r=[];for(let d=0,D=t.length;d<D;d++)t[d].isDataTexture?r.push(Dn(t[d].image)):r.push(Dn(t[d]))}else r=Dn(t);i.url=r}return e||(U.images[this.uuid]=i),i}};function Dn(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?jd.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Wh=0,nn=new j,si=class a extends Ua{constructor(U=a.DEFAULT_IMAGE,e=a.DEFAULT_MAPPING,i=Si,t=Si,r=hi,d=h0,D=yi,n=$i,P=a.DEFAULT_ANISOTROPY,f=Ca){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=la(),this.name="",this.source=new x0(U),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=t,this.magFilter=r,this.minFilter=d,this.anisotropy=P,this.format=D,this.internalFormat=null,this.type=n,this.offset=new DU(0,0),this.repeat=new DU(1,1),this.center=new DU(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(U&&U.depth&&U.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nn).x}get height(){return this.source.getSize(nn).y}get depth(){return this.source.getSize(nn).z}get image(){return this.source.data}set image(U){this.source.data=U}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(U){return this.name=U.name,this.source=U.source,this.mipmaps=U.mipmaps.slice(0),this.mapping=U.mapping,this.channel=U.channel,this.wrapS=U.wrapS,this.wrapT=U.wrapT,this.magFilter=U.magFilter,this.minFilter=U.minFilter,this.anisotropy=U.anisotropy,this.format=U.format,this.internalFormat=U.internalFormat,this.type=U.type,this.normalized=U.normalized,this.offset.copy(U.offset),this.repeat.copy(U.repeat),this.center.copy(U.center),this.rotation=U.rotation,this.matrixAutoUpdate=U.matrixAutoUpdate,this.matrix.copy(U.matrix),this.generateMipmaps=U.generateMipmaps,this.mipmapsAutoUpdate=U.mipmapsAutoUpdate,this.premultiplyAlpha=U.premultiplyAlpha,this.flipY=U.flipY,this.unpackAlignment=U.unpackAlignment,this.colorSpace=U.colorSpace,this.renderTarget=U.renderTarget,this.isRenderTargetTexture=U.isRenderTargetTexture,this.isPMREMTexture=U.isPMREMTexture,this.isArrayTexture=U.isArrayTexture,this.userData=JSON.parse(JSON.stringify(U.userData)),this.needsUpdate=!0,this}setValues(U){for(let e in U){let i=U[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let t=this[e];if(t===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}t&&i&&t.isVector2&&i.isVector2||t&&i&&t.isVector3&&i.isVector3||t&&i&&t.isMatrix3&&i.isMatrix3?t.copy(i):this[e]=i}}toJSON(U){let e=U===void 0||typeof U=="string";if(!e&&U.textures[this.uuid]!==void 0)return U.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(U).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(U.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(U){if(this.mapping!==zn)return U;if(U.applyMatrix3(this.matrix),U.x<0||U.x>1)switch(this.wrapS){case a0:U.x=U.x-Math.floor(U.x);break;case Si:U.x=U.x<0?0:1;break;case Ed:Math.abs(Math.floor(U.x)%2)===1?U.x=Math.ceil(U.x)-U.x:U.x=U.x-Math.floor(U.x);break}if(U.y<0||U.y>1)switch(this.wrapT){case a0:U.y=U.y-Math.floor(U.y);break;case Si:U.y=U.y<0?0:1;break;case Ed:Math.abs(Math.floor(U.y)%2)===1?U.y=Math.ceil(U.y)-U.y:U.y=U.y-Math.floor(U.y);break}return this.flipY&&(U.y=1-U.y),U}set needsUpdate(U){U===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(U){U===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=zn;si.DEFAULT_ANISOTROPY=1;var RP=class RP{constructor(U=0,e=0,i=0,t=1){this.x=U,this.y=e,this.z=i,this.w=t}get width(){return this.z}set width(U){this.z=U}get height(){return this.w}set height(U){this.w=U}set(U,e,i,t){return this.x=U,this.y=e,this.z=i,this.w=t,this}setScalar(U){return this.x=U,this.y=U,this.z=U,this.w=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setZ(U){return this.z=U,this}setW(U){return this.w=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(U){return this.x=U.x,this.y=U.y,this.z=U.z,this.w=U.w!==void 0?U.w:1,this}add(U){return this.x+=U.x,this.y+=U.y,this.z+=U.z,this.w+=U.w,this}addScalar(U){return this.x+=U,this.y+=U,this.z+=U,this.w+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this.z=U.z+e.z,this.w=U.w+e.w,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this.z+=U.z*e,this.w+=U.w*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this.z-=U.z,this.w-=U.w,this}subScalar(U){return this.x-=U,this.y-=U,this.z-=U,this.w-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this.z=U.z-e.z,this.w=U.w-e.w,this}multiply(U){return this.x*=U.x,this.y*=U.y,this.z*=U.z,this.w*=U.w,this}multiplyScalar(U){return this.x*=U,this.y*=U,this.z*=U,this.w*=U,this}applyMatrix4(U){let e=this.x,i=this.y,t=this.z,r=this.w,d=U.elements;return this.x=d[0]*e+d[4]*i+d[8]*t+d[12]*r,this.y=d[1]*e+d[5]*i+d[9]*t+d[13]*r,this.z=d[2]*e+d[6]*i+d[10]*t+d[14]*r,this.w=d[3]*e+d[7]*i+d[11]*t+d[15]*r,this}divide(U){return this.x/=U.x,this.y/=U.y,this.z/=U.z,this.w/=U.w,this}divideScalar(U){return this.multiplyScalar(1/U)}setAxisAngleFromQuaternion(U){let e=ce(U.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=U.x/i,this.y=U.y/i,this.z=U.z/i),this}setAxisAngleFromRotationMatrix(U){let e,i,t,r,n=U.elements,P=n[0],f=n[4],h=n[8],L=n[1],s=n[5],B=n[9],b=n[2],c=n[6],H=n[10];if(Math.abs(f-L)<.01&&Math.abs(h-b)<.01&&Math.abs(B-c)<.01){if(Math.abs(f+L)<.1&&Math.abs(h+b)<.1&&Math.abs(B+c)<.1&&Math.abs(P+s+H-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(P+1)/2,X=(s+1)/2,F=(H+1)/2,J=(f+L)/4,$=(h+b)/4,A=(B+c)/4;return C>X&&C>F?C<.01?(i=0,t=.707106781,r=.707106781):(i=Math.sqrt(C),t=J/i,r=$/i):X>F?X<.01?(i=.707106781,t=0,r=.707106781):(t=Math.sqrt(X),i=J/t,r=A/t):F<.01?(i=.707106781,t=.707106781,r=0):(r=Math.sqrt(F),i=$/r,t=A/r),this.set(i,t,r,e),this}let p=Math.sqrt((c-B)*(c-B)+(h-b)*(h-b)+(L-f)*(L-f));return Math.abs(p)<.001&&(p=1),this.x=(c-B)/p,this.y=(h-b)/p,this.z=(L-f)/p,this.w=Math.acos((P+s+H-1)/2),this}setFromMatrixPosition(U){let e=U.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this.z=Math.min(this.z,U.z),this.w=Math.min(this.w,U.w),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this.z=Math.max(this.z,U.z),this.w=Math.max(this.w,U.w),this}clamp(U,e){return this.x=ce(this.x,U.x,e.x),this.y=ce(this.y,U.y,e.y),this.z=ce(this.z,U.z,e.z),this.w=ce(this.w,U.w,e.w),this}clampScalar(U,e){return this.x=ce(this.x,U,e),this.y=ce(this.y,U,e),this.z=ce(this.z,U,e),this.w=ce(this.w,U,e),this}clampLength(U,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,U,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(U){return this.x*U.x+this.y*U.y+this.z*U.z+this.w*U.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this.z+=(U.z-this.z)*e,this.w+=(U.w-this.w)*e,this}lerpVectors(U,e,i){return this.x=U.x+(e.x-U.x)*i,this.y=U.y+(e.y-U.y)*i,this.z=U.z+(e.z-U.z)*i,this.w=U.w+(e.w-U.w)*i,this}equals(U){return U.x===this.x&&U.y===this.y&&U.z===this.z&&U.w===this.w}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this.z=U[e+2],this.w=U[e+3],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U[e+2]=this.z,U[e+3]=this.w,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this.z=U.getZ(e),this.w=U.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};RP.prototype.isVector4=!0;var ue=RP,ud=class extends Ua{constructor(U=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=U,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,U,e),this.scissorTest=!1,this.viewport=new ue(0,0,U,e),this.textures=[];let t=i.count;for(let r=0;r<t;r++)this.textures[r]=new si({width:U,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(U={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};U.mapping!==void 0&&(e.mapping=U.mapping),U.wrapS!==void 0&&(e.wrapS=U.wrapS),U.wrapT!==void 0&&(e.wrapT=U.wrapT),U.wrapR!==void 0&&(e.wrapR=U.wrapR),U.magFilter!==void 0&&(e.magFilter=U.magFilter),U.minFilter!==void 0&&(e.minFilter=U.minFilter),U.format!==void 0&&(e.format=U.format),U.type!==void 0&&(e.type=U.type),U.anisotropy!==void 0&&(e.anisotropy=U.anisotropy),U.colorSpace!==void 0&&(e.colorSpace=U.colorSpace),U.flipY!==void 0&&(e.flipY=U.flipY),U.generateMipmaps!==void 0&&(e.generateMipmaps=U.generateMipmaps),U.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=U.mipmapsAutoUpdate),U.internalFormat!==void 0&&(e.internalFormat=U.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(U){this.textures[0]=U}set depthTexture(U){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),U!==null&&U.renderTarget===null&&(U.renderTarget=this),this._depthTexture=U}get depthTexture(){return this._depthTexture}setSize(U,e,i=1){if(this.width!==U||this.height!==e||this.depth!==i){this.width=U,this.height=e,this.depth=i;for(let r=0,d=this.textures.length;r<d;r++){let D=this.textures[r],n=D.images?D.images[0]:D.image;n.width=U,n.height=e,n.depth=i,D.isData3DTexture!==!0&&(D.isArrayTexture=n.depth>1)}let t=this._depthTexture;this.textures.length===0&&t!==null&&t.renderTarget===this&&(t.image.width=U,t.image.height=e,t.image.depth=i),this.dispose()}this.viewport.set(0,0,U,e),this.scissor.set(0,0,U,e)}clone(){return new this.constructor().copy(this)}copy(U){this.width=U.width,this.height=U.height,this.depth=U.depth,this.scissor.copy(U.scissor),this.scissorTest=U.scissorTest,this.viewport.copy(U.viewport),this.textures.length=0;for(let e=0,i=U.textures.length;e<i;e++){this.textures[e]=U.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let t=Object.assign({},U.textures[e].image);this.textures[e].source=new x0(t)}if(this.depthBuffer=U.depthBuffer,this.stencilBuffer=U.stencilBuffer,this.resolveColorBuffer=U.resolveColorBuffer,this.resolveDepthBuffer=U.resolveDepthBuffer,this.resolveStencilBuffer=U.resolveStencilBuffer,this.storeMultisampledColorBuffer=U.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=U.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=U.storeMultisampledStencilBuffer,U.depthTexture!==null)if(U.depthTexture.renderTarget===U){let e=U.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=U.depthTexture;else this.depthTexture=null;return this.samples=U.samples,this.multiview=U.multiview,this.useArrayDepthTexture=U.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends ud{constructor(U=1,e=1,i={}){super(U,e,i),this.isWebGLRenderTarget=!0}},ut=class extends si{constructor(U=null,e=1,i=1,t=1){super(null),this.isDataArrayTexture=!0,this.image={data:U,width:e,height:i,depth:t},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(U){return super.copy(U),this.wrapR=U.wrapR,this}addLayerUpdate(U){this.layerUpdates.add(U)}clearLayerUpdates(){this.layerUpdates.clear()}};var Md=class extends si{constructor(U=null,e=1,i=1,t=1){super(null),this.isData3DTexture=!0,this.image={data:U,width:e,height:i,depth:t},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(U){return super.copy(U),this.wrapR=U.wrapR,this}};var eD=class eD{constructor(U,e,i,t,r,d,D,n,P,f,h,L,s,B,b,c){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],U!==void 0&&this.set(U,e,i,t,r,d,D,n,P,f,h,L,s,B,b,c)}set(U,e,i,t,r,d,D,n,P,f,h,L,s,B,b,c){let H=this.elements;return H[0]=U,H[4]=e,H[8]=i,H[12]=t,H[1]=r,H[5]=d,H[9]=D,H[13]=n,H[2]=P,H[6]=f,H[10]=h,H[14]=L,H[3]=s,H[7]=B,H[11]=b,H[15]=c,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eD().fromArray(this.elements)}copy(U){let e=this.elements,i=U.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(U){let e=this.elements,i=U.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(U){let e=U.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(U,e,i){return this.determinantAffine()===0?(U.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(U.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(U,e,i){return this.set(U.x,e.x,i.x,0,U.y,e.y,i.y,0,U.z,e.z,i.z,0,0,0,0,1),this}extractRotation(U){if(U.determinantAffine()===0)return this.identity();let e=this.elements,i=U.elements,t=1/X0.setFromMatrixColumn(U,0).length(),r=1/X0.setFromMatrixColumn(U,1).length(),d=1/X0.setFromMatrixColumn(U,2).length();return e[0]=i[0]*t,e[1]=i[1]*t,e[2]=i[2]*t,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*d,e[9]=i[9]*d,e[10]=i[10]*d,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(U){let e=this.elements,i=U.x,t=U.y,r=U.z,d=Math.cos(i),D=Math.sin(i),n=Math.cos(t),P=Math.sin(t),f=Math.cos(r),h=Math.sin(r);if(U.order==="XYZ"){let L=d*f,s=d*h,B=D*f,b=D*h;e[0]=n*f,e[4]=-n*h,e[8]=P,e[1]=s+B*P,e[5]=L-b*P,e[9]=-D*n,e[2]=b-L*P,e[6]=B+s*P,e[10]=d*n}else if(U.order==="YXZ"){let L=n*f,s=n*h,B=P*f,b=P*h;e[0]=L+b*D,e[4]=B*D-s,e[8]=d*P,e[1]=d*h,e[5]=d*f,e[9]=-D,e[2]=s*D-B,e[6]=b+L*D,e[10]=d*n}else if(U.order==="ZXY"){let L=n*f,s=n*h,B=P*f,b=P*h;e[0]=L-b*D,e[4]=-d*h,e[8]=B+s*D,e[1]=s+B*D,e[5]=d*f,e[9]=b-L*D,e[2]=-d*P,e[6]=D,e[10]=d*n}else if(U.order==="ZYX"){let L=d*f,s=d*h,B=D*f,b=D*h;e[0]=n*f,e[4]=B*P-s,e[8]=L*P+b,e[1]=n*h,e[5]=b*P+L,e[9]=s*P-B,e[2]=-P,e[6]=D*n,e[10]=d*n}else if(U.order==="YZX"){let L=d*n,s=d*P,B=D*n,b=D*P;e[0]=n*f,e[4]=b-L*h,e[8]=B*h+s,e[1]=h,e[5]=d*f,e[9]=-D*f,e[2]=-P*f,e[6]=s*h+B,e[10]=L-b*h}else if(U.order==="XZY"){let L=d*n,s=d*P,B=D*n,b=D*P;e[0]=n*f,e[4]=-h,e[8]=P*f,e[1]=L*h+b,e[5]=d*f,e[9]=s*h-B,e[2]=B*h-s,e[6]=D*f,e[10]=b*h+L}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(U){return this.compose(_h,U,wh)}lookAt(U,e,i){let t=this.elements;return Xi.subVectors(U,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),ja.crossVectors(i,Xi),ja.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),ja.crossVectors(i,Xi)),ja.normalize(),gr.crossVectors(Xi,ja),t[0]=ja.x,t[4]=gr.x,t[8]=Xi.x,t[1]=ja.y,t[5]=gr.y,t[9]=Xi.y,t[2]=ja.z,t[6]=gr.z,t[10]=Xi.z,this}multiply(U){return this.multiplyMatrices(this,U)}premultiply(U){return this.multiplyMatrices(U,this)}multiplyMatrices(U,e){let i=U.elements,t=e.elements,r=this.elements,d=i[0],D=i[4],n=i[8],P=i[12],f=i[1],h=i[5],L=i[9],s=i[13],B=i[2],b=i[6],c=i[10],H=i[14],p=i[3],C=i[7],X=i[11],F=i[15],J=t[0],$=t[4],A=t[8],M=t[12],I=t[1],K=t[5],m=t[9],S=t[13],g=t[2],z=t[6],Y=t[10],u=t[14],E=t[3],q=t[7],UU=t[11],hU=t[15];return r[0]=d*J+D*I+n*g+P*E,r[4]=d*$+D*K+n*z+P*q,r[8]=d*A+D*m+n*Y+P*UU,r[12]=d*M+D*S+n*u+P*hU,r[1]=f*J+h*I+L*g+s*E,r[5]=f*$+h*K+L*z+s*q,r[9]=f*A+h*m+L*Y+s*UU,r[13]=f*M+h*S+L*u+s*hU,r[2]=B*J+b*I+c*g+H*E,r[6]=B*$+b*K+c*z+H*q,r[10]=B*A+b*m+c*Y+H*UU,r[14]=B*M+b*S+c*u+H*hU,r[3]=p*J+C*I+X*g+F*E,r[7]=p*$+C*K+X*z+F*q,r[11]=p*A+C*m+X*Y+F*UU,r[15]=p*M+C*S+X*u+F*hU,this}multiplyScalar(U){let e=this.elements;return e[0]*=U,e[4]*=U,e[8]*=U,e[12]*=U,e[1]*=U,e[5]*=U,e[9]*=U,e[13]*=U,e[2]*=U,e[6]*=U,e[10]*=U,e[14]*=U,e[3]*=U,e[7]*=U,e[11]*=U,e[15]*=U,this}determinant(){let U=this.elements,e=U[0],i=U[4],t=U[8],r=U[12],d=U[1],D=U[5],n=U[9],P=U[13],f=U[2],h=U[6],L=U[10],s=U[14],B=U[3],b=U[7],c=U[11],H=U[15],p=n*s-P*L,C=D*s-P*h,X=D*L-n*h,F=d*s-P*f,J=d*L-n*f,$=d*h-D*f;return e*(b*p-c*C+H*X)-i*(B*p-c*F+H*J)+t*(B*C-b*F+H*$)-r*(B*X-b*J+c*$)}determinantAffine(){let U=this.elements,e=U[0],i=U[4],t=U[8],r=U[1],d=U[5],D=U[9],n=U[2],P=U[6],f=U[10];return e*(d*f-D*P)-i*(r*f-D*n)+t*(r*P-d*n)}transpose(){let U=this.elements,e;return e=U[1],U[1]=U[4],U[4]=e,e=U[2],U[2]=U[8],U[8]=e,e=U[6],U[6]=U[9],U[9]=e,e=U[3],U[3]=U[12],U[12]=e,e=U[7],U[7]=U[13],U[13]=e,e=U[11],U[11]=U[14],U[14]=e,this}setPosition(U,e,i){let t=this.elements;return U.isVector3?(t[12]=U.x,t[13]=U.y,t[14]=U.z):(t[12]=U,t[13]=e,t[14]=i),this}invert(){let U=this.elements,e=U[0],i=U[1],t=U[2],r=U[3],d=U[4],D=U[5],n=U[6],P=U[7],f=U[8],h=U[9],L=U[10],s=U[11],B=U[12],b=U[13],c=U[14],H=U[15],p=e*D-i*d,C=e*n-t*d,X=e*P-r*d,F=i*n-t*D,J=i*P-r*D,$=t*P-r*n,A=f*b-h*B,M=f*c-L*B,I=f*H-s*B,K=h*c-L*b,m=h*H-s*b,S=L*H-s*c,g=p*S-C*m+X*K+F*I-J*M+$*A;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/g;return U[0]=(D*S-n*m+P*K)*z,U[1]=(t*m-i*S-r*K)*z,U[2]=(b*$-c*J+H*F)*z,U[3]=(L*J-h*$-s*F)*z,U[4]=(n*I-d*S-P*M)*z,U[5]=(e*S-t*I+r*M)*z,U[6]=(c*X-B*$-H*C)*z,U[7]=(f*$-L*X+s*C)*z,U[8]=(d*m-D*I+P*A)*z,U[9]=(i*I-e*m-r*A)*z,U[10]=(B*J-b*X+H*p)*z,U[11]=(h*X-f*J-s*p)*z,U[12]=(D*M-d*K-n*A)*z,U[13]=(e*K-i*M+t*A)*z,U[14]=(b*C-B*F-c*p)*z,U[15]=(f*F-h*C+L*p)*z,this}scale(U){let e=this.elements,i=U.x,t=U.y,r=U.z;return e[0]*=i,e[4]*=t,e[8]*=r,e[1]*=i,e[5]*=t,e[9]*=r,e[2]*=i,e[6]*=t,e[10]*=r,e[3]*=i,e[7]*=t,e[11]*=r,this}getMaxScaleOnAxis(){let U=this.elements,e=U[0]*U[0]+U[1]*U[1]+U[2]*U[2],i=U[4]*U[4]+U[5]*U[5]+U[6]*U[6],t=U[8]*U[8]+U[9]*U[9]+U[10]*U[10];return Math.sqrt(Math.max(e,i,t))}makeTranslation(U,e,i){return U.isVector3?this.set(1,0,0,U.x,0,1,0,U.y,0,0,1,U.z,0,0,0,1):this.set(1,0,0,U,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(U){let e=Math.cos(U),i=Math.sin(U);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(U){let e=Math.cos(U),i=Math.sin(U);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(U){let e=Math.cos(U),i=Math.sin(U);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(U,e){let i=Math.cos(e),t=Math.sin(e),r=1-i,d=U.x,D=U.y,n=U.z,P=r*d,f=r*D;return this.set(P*d+i,P*D-t*n,P*n+t*D,0,P*D+t*n,f*D+i,f*n-t*d,0,P*n-t*D,f*n+t*d,r*n*n+i,0,0,0,0,1),this}makeScale(U,e,i){return this.set(U,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(U,e,i,t,r,d){return this.set(1,i,r,0,U,1,d,0,e,t,1,0,0,0,0,1),this}compose(U,e,i){let t=this.elements,r=e._x,d=e._y,D=e._z,n=e._w,P=r+r,f=d+d,h=D+D,L=r*P,s=r*f,B=r*h,b=d*f,c=d*h,H=D*h,p=n*P,C=n*f,X=n*h,F=i.x,J=i.y,$=i.z;return t[0]=(1-(b+H))*F,t[1]=(s+X)*F,t[2]=(B-C)*F,t[3]=0,t[4]=(s-X)*J,t[5]=(1-(L+H))*J,t[6]=(c+p)*J,t[7]=0,t[8]=(B+C)*$,t[9]=(c-p)*$,t[10]=(1-(L+b))*$,t[11]=0,t[12]=U.x,t[13]=U.y,t[14]=U.z,t[15]=1,this}decompose(U,e,i){let t=this.elements;U.x=t[12],U.y=t[13],U.z=t[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let d=X0.set(t[0],t[1],t[2]).length(),D=X0.set(t[4],t[5],t[6]).length(),n=X0.set(t[8],t[9],t[10]).length();r<0&&(d=-d),qi.copy(this);let P=1/d,f=1/D,h=1/n;return qi.elements[0]*=P,qi.elements[1]*=P,qi.elements[2]*=P,qi.elements[4]*=f,qi.elements[5]*=f,qi.elements[6]*=f,qi.elements[8]*=h,qi.elements[9]*=h,qi.elements[10]*=h,e.setFromRotationMatrix(qi),i.x=d,i.y=D,i.z=n,this}makePerspective(U,e,i,t,r,d,D=ji,n=!1){let P=this.elements,f=2*r/(e-U),h=2*r/(i-t),L=(e+U)/(e-U),s=(i+t)/(i-t),B,b;if(n)B=r/(d-r),b=d*r/(d-r);else if(D===ji)B=-(d+r)/(d-r),b=-2*d*r/(d-r);else if(D===q0)B=-d/(d-r),b=-d*r/(d-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+D);return P[0]=f,P[4]=0,P[8]=L,P[12]=0,P[1]=0,P[5]=h,P[9]=s,P[13]=0,P[2]=0,P[6]=0,P[10]=B,P[14]=b,P[3]=0,P[7]=0,P[11]=-1,P[15]=0,this}makeOrthographic(U,e,i,t,r,d,D=ji,n=!1){let P=this.elements,f=2/(e-U),h=2/(i-t),L=-(e+U)/(e-U),s=-(i+t)/(i-t),B,b;if(n)B=1/(d-r),b=d/(d-r);else if(D===ji)B=-2/(d-r),b=-(d+r)/(d-r);else if(D===q0)B=-1/(d-r),b=-r/(d-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+D);return P[0]=f,P[4]=0,P[8]=0,P[12]=L,P[1]=0,P[5]=h,P[9]=0,P[13]=s,P[2]=0,P[6]=0,P[10]=B,P[14]=b,P[3]=0,P[7]=0,P[11]=0,P[15]=1,this}equals(U){let e=this.elements,i=U.elements;for(let t=0;t<16;t++)if(e[t]!==i[t])return!1;return!0}fromArray(U,e=0){for(let i=0;i<16;i++)this.elements[i]=U[i+e];return this}toArray(U=[],e=0){let i=this.elements;return U[e]=i[0],U[e+1]=i[1],U[e+2]=i[2],U[e+3]=i[3],U[e+4]=i[4],U[e+5]=i[5],U[e+6]=i[6],U[e+7]=i[7],U[e+8]=i[8],U[e+9]=i[9],U[e+10]=i[10],U[e+11]=i[11],U[e+12]=i[12],U[e+13]=i[13],U[e+14]=i[14],U[e+15]=i[15],U}};eD.prototype.isMatrix4=!0;var Ie=eD,X0=new j,qi=new Ie,_h=new j(0,0,0),wh=new j(1,1,1),ja=new j,gr=new j,Xi=new j,wP=new Ie,Uf=new ea,Ta=class a{constructor(U=0,e=0,i=0,t=a.DEFAULT_ORDER){this.isEuler=!0,this._x=U,this._y=e,this._z=i,this._order=t}get x(){return this._x}set x(U){this._x=U,this._onChangeCallback()}get y(){return this._y}set y(U){this._y=U,this._onChangeCallback()}get z(){return this._z}set z(U){this._z=U,this._onChangeCallback()}get order(){return this._order}set order(U){this._order=U,this._onChangeCallback()}set(U,e,i,t=this._order){return this._x=U,this._y=e,this._z=i,this._order=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(U){return this._x=U._x,this._y=U._y,this._z=U._z,this._order=U._order,this._onChangeCallback(),this}setFromRotationMatrix(U,e=this._order,i=!0){let t=U.elements,r=t[0],d=t[4],D=t[8],n=t[1],P=t[5],f=t[9],h=t[2],L=t[6],s=t[10];switch(e){case"XYZ":this._y=Math.asin(ce(D,-1,1)),Math.abs(D)<.9999999?(this._x=Math.atan2(-f,s),this._z=Math.atan2(-d,r)):(this._x=Math.atan2(L,P),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(D,s),this._z=Math.atan2(n,P)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(L,-1,1)),Math.abs(L)<.9999999?(this._y=Math.atan2(-h,s),this._z=Math.atan2(-d,P)):(this._y=0,this._z=Math.atan2(n,r));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(L,s),this._z=Math.atan2(n,r)):(this._x=0,this._z=Math.atan2(-d,P));break;case"YZX":this._z=Math.asin(ce(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-f,P),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(D,s));break;case"XZY":this._z=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(L,P),this._y=Math.atan2(D,r)):(this._x=Math.atan2(-f,s),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(U,e,i){return wP.makeRotationFromQuaternion(U),this.setFromRotationMatrix(wP,e,i)}setFromVector3(U,e=this._order){return this.set(U.x,U.y,U.z,e)}reorder(U){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,U)}equals(U){return U._x===this._x&&U._y===this._y&&U._z===this._z&&U._order===this._order}fromArray(U){return this._x=U[0],this._y=U[1],this._z=U[2],U[3]!==void 0&&(this._order=U[3]),this._onChangeCallback(),this}toArray(U=[],e=0){return U[e]=this._x,U[e+1]=this._y,U[e+2]=this._z,U[e+3]=this._order,U}_onChange(U){return this._onChangeCallback=U,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ta.DEFAULT_ORDER="XYZ";var Mt=class{constructor(){this.mask=1}set(U){this.mask=(1<<U|0)>>>0}enable(U){this.mask|=1<<U|0}enableAll(){this.mask=-1}toggle(U){this.mask^=1<<U|0}disable(U){this.mask&=~(1<<U|0)}disableAll(){this.mask=0}test(U){return(this.mask&U.mask)!==0}isEnabled(U){return(this.mask&(1<<U|0))!==0}},U1=0,ef=new j,A0=new ea,sa=new Ie,Nr=new j,ct=new j,e1=new j,i1=new ea,af=new j(1,0,0),tf=new j(0,1,0),rf=new j(0,0,1),df={type:"added"},a1={type:"removed"},J0={type:"childadded",child:null},Pn={type:"childremoved",child:null},fn=!0,Ln=!0,Oe=class a extends Ua{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let U=new j,e=new Ta,i=new ea,t=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function d(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:U},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:t},modelViewMatrix:{value:new Ie},normalMatrix:{value:new ne}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=fn,this.matrixWorldAutoUpdate=Ln,this.matrixWorldNeedsUpdate=!1,this.layers=new Mt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(U){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(U),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(U){return this.quaternion.premultiply(U),this}setRotationFromAxisAngle(U,e){this.quaternion.setFromAxisAngle(U,e)}setRotationFromEuler(U){this.quaternion.setFromEuler(U,!0)}setRotationFromMatrix(U){this.quaternion.setFromRotationMatrix(U)}setRotationFromQuaternion(U){this.quaternion.copy(U)}rotateOnAxis(U,e){return A0.setFromAxisAngle(U,e),this.quaternion.multiply(A0),this}rotateOnWorldAxis(U,e){return A0.setFromAxisAngle(U,e),this.quaternion.premultiply(A0),this}rotateX(U){return this.rotateOnAxis(af,U)}rotateY(U){return this.rotateOnAxis(tf,U)}rotateZ(U){return this.rotateOnAxis(rf,U)}translateOnAxis(U,e){return ef.copy(U).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(e)),this}translateX(U){return this.translateOnAxis(af,U)}translateY(U){return this.translateOnAxis(tf,U)}translateZ(U){return this.translateOnAxis(rf,U)}localToWorld(U){return this.updateWorldMatrix(!0,!1),U.applyMatrix4(this.matrixWorld)}worldToLocal(U){return this.updateWorldMatrix(!0,!1),U.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(U,e,i){U.isVector3?Nr.copy(U):Nr.set(U,e,i);let t=this.parent;this.updateWorldMatrix(!0,!1),ct.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sa.lookAt(ct,Nr,this.up):sa.lookAt(Nr,ct,this.up),this.quaternion.setFromRotationMatrix(sa),t&&(sa.extractRotation(t.matrixWorld),A0.setFromRotationMatrix(sa),this.quaternion.premultiply(A0.invert()))}add(U){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return U===this?(ie("Object3D.add: object can't be added as a child of itself.",U),this):(U&&U.isObject3D?(U.removeFromParent(),U.parent=this,this.children.push(U),U.dispatchEvent(df),J0.child=U,this.dispatchEvent(J0),J0.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",U),this)}remove(U){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(U);return e!==-1&&(U.parent=null,this.children.splice(e,1),U.dispatchEvent(a1),Pn.child=U,this.dispatchEvent(Pn),Pn.child=null),this}removeFromParent(){let U=this.parent;return U!==null&&U.remove(this),this}clear(){return this.remove(...this.children)}attach(U){return this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),U.parent!==null&&(U.parent.updateWorldMatrix(!0,!1),sa.multiply(U.parent.matrixWorld)),U.applyMatrix4(sa),U.removeFromParent(),U.parent=this,this.children.push(U),U.updateWorldMatrix(!1,!0),U.dispatchEvent(df),J0.child=U,this.dispatchEvent(J0),J0.child=null,this}getObjectById(U){return this.getObjectByProperty("id",U)}getObjectByName(U){return this.getObjectByProperty("name",U)}getObjectByProperty(U,e){if(this[U]===e)return this;for(let i=0,t=this.children.length;i<t;i++){let d=this.children[i].getObjectByProperty(U,e);if(d!==void 0)return d}}getObjectsByProperty(U,e,i=[]){this[U]===e&&i.push(this);let t=this.children;for(let r=0,d=t.length;r<d;r++)t[r].getObjectsByProperty(U,e,i);return i}getWorldPosition(U){return this.updateWorldMatrix(!0,!1),U.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(U){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ct,U,e1),U}getWorldScale(U){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ct,i1,U),U}getWorldDirection(U){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return U.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(U){U(this);let e=this.children;for(let i=0,t=e.length;i<t;i++)e[i].traverse(U)}traverseVisible(U){if(this.visible===!1)return;U(this);let e=this.children;for(let i=0,t=e.length;i<t;i++)e[i].traverseVisible(U)}traverseAncestors(U){let e=this.parent;e!==null&&(U(e),e.traverseAncestors(U))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let U=this.pivot;if(U!==null){let e=U.x,i=U.y,t=U.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*t,r[13]+=i-r[1]*e-r[5]*i-r[9]*t,r[14]+=t-r[2]*e-r[6]*i-r[10]*t}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(U){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||U)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,U=!0);let e=this.children;for(let i=0,t=e.length;i<t;i++)e[i].updateMatrixWorld(U)}updateWorldMatrix(U,e,i=!1){let t=this.parent;if(U===!0&&t!==null&&t.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let d=0,D=r.length;d<D;d++)r[d].updateWorldMatrix(!1,!0,i)}return i}toJSON(U){let e=U===void 0||typeof U=="string",i={};e&&(U={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let t={};t.uuid=this.uuid,t.type=this.type,t.name=this.name,t.castShadow=this.castShadow,t.receiveShadow=this.receiveShadow,t.visible=this.visible,t.frustumCulled=this.frustumCulled,t.renderOrder=this.renderOrder,t.static=this.static,t.matrixAutoUpdate=this.matrixAutoUpdate,t.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(t.userData=this.userData),t.layers=this.layers.mask,t.matrix=this.matrix.toArray(),t.up=this.up.toArray(),this.pivot!==null&&(t.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(t.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(t.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(t.count=this.count),this.isInstancedMesh&&(t.type="InstancedMesh",t.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(t.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(t.morphTexture=this.morphTexture.toJSON(U))),this.isBatchedMesh&&(t.type="BatchedMesh",t.perObjectFrustumCulled=this.perObjectFrustumCulled,t.sortObjects=this.sortObjects,t.drawRanges=this._drawRanges,t.reservedRanges=this._reservedRanges,t.geometryInfo=this._geometryInfo.map(D=>({...D,boundingBox:D.boundingBox?D.boundingBox.toJSON():void 0,boundingSphere:D.boundingSphere?D.boundingSphere.toJSON():void 0})),t.instanceInfo=this._instanceInfo.map(D=>({...D})),t.availableInstanceIds=this._availableInstanceIds.slice(),t.availableGeometryIds=this._availableGeometryIds.slice(),t.nextIndexStart=this._nextIndexStart,t.nextVertexStart=this._nextVertexStart,t.geometryCount=this._geometryCount,t.maxInstanceCount=this._maxInstanceCount,t.maxVertexCount=this._maxVertexCount,t.maxIndexCount=this._maxIndexCount,t.geometryInitialized=this._geometryInitialized,t.matricesTexture=this._matricesTexture.toJSON(U),t.indirectTexture=this._indirectTexture.toJSON(U),this._colorsTexture!==null&&(t.colorsTexture=this._colorsTexture.toJSON(U)),this.boundingSphere!==null&&(t.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(t.boundingBox=this.boundingBox.toJSON()));function r(D,n){return D[n.uuid]===void 0&&(D[n.uuid]=n.toJSON(U)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?t.background=this.background.toJSON():this.background.isTexture&&(t.background=this.background.toJSON(U).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(t.environment=this.environment.toJSON(U).uuid);else if(this.isMesh||this.isLine||this.isPoints){t.geometry=r(U.geometries,this.geometry);let D=this.geometry.parameters;if(D!==void 0&&D.shapes!==void 0){let n=D.shapes;if(Array.isArray(n))for(let P=0,f=n.length;P<f;P++){let h=n[P];r(U.shapes,h)}else r(U.shapes,n)}}if(this.isSkinnedMesh&&(t.bindMode=this.bindMode,t.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(U.skeletons,this.skeleton),t.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let D=[];for(let n=0,P=this.material.length;n<P;n++)D.push(r(U.materials,this.material[n]));t.material=D}else t.material=r(U.materials,this.material);if(this.children.length>0){t.children=[];for(let D=0;D<this.children.length;D++)t.children.push(this.children[D].toJSON(U).object)}if(this.animations.length>0){t.animations=[];for(let D=0;D<this.animations.length;D++){let n=this.animations[D];t.animations.push(r(U.animations,n))}}if(e){let D=d(U.geometries),n=d(U.materials),P=d(U.textures),f=d(U.images),h=d(U.shapes),L=d(U.skeletons),s=d(U.animations),B=d(U.nodes);D.length>0&&(i.geometries=D),n.length>0&&(i.materials=n),P.length>0&&(i.textures=P),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),L.length>0&&(i.skeletons=L),s.length>0&&(i.animations=s),B.length>0&&(i.nodes=B)}return i.object=t,i;function d(D){let n=[];for(let P in D){let f=D[P];delete f.metadata,n.push(f)}return n}}clone(U){return new this.constructor().copy(this,U)}copy(U,e=!0){if(this.name=U.name,this.up.copy(U.up),this.position.copy(U.position),this.rotation.order=U.rotation.order,this.quaternion.copy(U.quaternion),this.scale.copy(U.scale),this.pivot=U.pivot!==null?U.pivot.clone():null,this.matrix.copy(U.matrix),this.matrixWorld.copy(U.matrixWorld),this.matrixAutoUpdate=U.matrixAutoUpdate,this.matrixWorldAutoUpdate=U.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=U.matrixWorldNeedsUpdate,this.layers.mask=U.layers.mask,this.visible=U.visible,this.castShadow=U.castShadow,this.receiveShadow=U.receiveShadow,this.frustumCulled=U.frustumCulled,this.renderOrder=U.renderOrder,this.static=U.static,this.animations=U.animations.slice(),this.userData=JSON.parse(JSON.stringify(U.userData)),e===!0)for(let i=0;i<U.children.length;i++){let t=U.children[i];this.add(t.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fn}static set DEFAULT_MATRIX_AUTO_UPDATE(U){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fn=U}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ln}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(U){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ln=U}};Oe.DEFAULT_UP=new j(0,1,0);var ge=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},t1={type:"move"},k0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(U){return this._targetRay!==null&&this._targetRay.dispatchEvent(U),this._grip!==null&&this._grip.dispatchEvent(U),this._hand!==null&&this._hand.dispatchEvent(U),this}connect(U){if(U&&U.hand){let e=this._hand;if(e)for(let i of U.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:U}),this}disconnect(U){return this.dispatchEvent({type:"disconnected",data:U}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(U,e,i){let t=null,r=null,d=null,D=this._targetRay,n=this._grip,P=this._hand;if(U&&e.session.visibilityState!=="visible-blurred"){if(P&&U.hand){d=!0;for(let b of U.hand.values()){let c=e.getJointPose(b,i),H=this._getHandJoint(P,b);c!==null&&(H.matrix.fromArray(c.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,H.jointRadius=c.radius),H.visible=c!==null}let f=P.joints["index-finger-tip"],h=P.joints["thumb-tip"],L=f.position.distanceTo(h.position),s=.02,B=.005;P.inputState.pinching&&L>s+B?(P.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:U.handedness,target:this})):!P.inputState.pinching&&L<=s-B&&(P.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:U.handedness,target:this}))}else n!==null&&U.gripSpace&&(r=e.getPose(U.gripSpace,i),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,n.eventsEnabled&&n.dispatchEvent({type:"gripUpdated",data:U,target:this})));D!==null&&(t=e.getPose(U.targetRaySpace,i),t===null&&r!==null&&(t=r),t!==null&&(D.matrix.fromArray(t.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,t.linearVelocity?(D.hasLinearVelocity=!0,D.linearVelocity.copy(t.linearVelocity)):D.hasLinearVelocity=!1,t.angularVelocity?(D.hasAngularVelocity=!0,D.angularVelocity.copy(t.angularVelocity)):D.hasAngularVelocity=!1,this.dispatchEvent(t1)))}return D!==null&&(D.visible=t!==null),n!==null&&(n.visible=r!==null),P!==null&&(P.visible=d!==null),this}_getHandJoint(U,e){if(U.joints[e.jointName]===void 0){let i=new ge;i.matrixAutoUpdate=!1,i.visible=!1,U.joints[e.jointName]=i,U.add(i)}return U.joints[e.jointName]}},$L={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function hn(a,U,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(U-a)*6*e:e<1/2?U:e<2/3?a+(U-a)*6*(2/3-e):a}var gU=class{constructor(U,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(U,e,i)}set(U,e,i){if(e===void 0&&i===void 0){let t=U;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(U,e,i);return this}setScalar(U){return this.r=U,this.g=U,this.b=U,this}setHex(U,e=ze){return U=Math.floor(U),this.r=(U>>16&255)/255,this.g=(U>>8&255)/255,this.b=(U&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(U,e,i,t=pe.workingColorSpace){return this.r=U,this.g=e,this.b=i,pe.colorSpaceToWorking(this,t),this}setHSL(U,e,i,t=pe.workingColorSpace){if(U=nP(U,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,d=2*i-r;this.r=hn(d,r,U+1/3),this.g=hn(d,r,U),this.b=hn(d,r,U-1/3)}return pe.colorSpaceToWorking(this,t),this}setStyle(U,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+U+" will be ignored.")}let t;if(t=/^(\w+)\(([^\)]*)\)/.exec(U)){let r,d=t[1],D=t[2];switch(d){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(D))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(D))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(D))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+U)}}else if(t=/^\#([A-Fa-f\d]+)$/.exec(U)){let r=t[1],d=r.length;if(d===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(d===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+U)}else if(U&&U.length>0)return this.setColorName(U,e);return this}setColorName(U,e=ze){let i=$L[U.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+U),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(U){return this.r=U.r,this.g=U.g,this.b=U.b,this}copySRGBToLinear(U){return this.r=ba(U.r),this.g=ba(U.g),this.b=ba(U.b),this}copyLinearToSRGB(U){return this.r=Y0(U.r),this.g=Y0(U.g),this.b=Y0(U.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(U=ze){return pe.workingToColorSpace(ri.copy(this),U),Math.round(ce(ri.r*255,0,255))*65536+Math.round(ce(ri.g*255,0,255))*256+Math.round(ce(ri.b*255,0,255))}getHexString(U=ze){return("000000"+this.getHex(U).toString(16)).slice(-6)}getHSL(U,e=pe.workingColorSpace){pe.workingToColorSpace(ri.copy(this),e);let i=ri.r,t=ri.g,r=ri.b,d=Math.max(i,t,r),D=Math.min(i,t,r),n,P,f=(D+d)/2;if(D===d)n=0,P=0;else{let h=d-D;switch(P=f<=.5?h/(d+D):h/(2-d-D),d){case i:n=(t-r)/h+(t<r?6:0);break;case t:n=(r-i)/h+2;break;case r:n=(i-t)/h+4;break}n/=6}return U.h=n,U.s=P,U.l=f,U}getRGB(U,e=pe.workingColorSpace){return pe.workingToColorSpace(ri.copy(this),e),U.r=ri.r,U.g=ri.g,U.b=ri.b,U}getStyle(U=ze){pe.workingToColorSpace(ri.copy(this),U);let e=ri.r,i=ri.g,t=ri.b;return U!==ze?`color(${U} ${e.toFixed(3)} ${i.toFixed(3)} ${t.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(t*255)})`}offsetHSL(U,e,i){return this.getHSL(gi),this.setHSL(gi.h+U,gi.s+e,gi.l+i)}add(U){return this.r+=U.r,this.g+=U.g,this.b+=U.b,this}addColors(U,e){return this.r=U.r+e.r,this.g=U.g+e.g,this.b=U.b+e.b,this}addScalar(U){return this.r+=U,this.g+=U,this.b+=U,this}sub(U){return this.r=Math.max(0,this.r-U.r),this.g=Math.max(0,this.g-U.g),this.b=Math.max(0,this.b-U.b),this}multiply(U){return this.r*=U.r,this.g*=U.g,this.b*=U.b,this}multiplyScalar(U){return this.r*=U,this.g*=U,this.b*=U,this}lerp(U,e){return this.r+=(U.r-this.r)*e,this.g+=(U.g-this.g)*e,this.b+=(U.b-this.b)*e,this}lerpColors(U,e,i){return this.r=U.r+(e.r-U.r)*i,this.g=U.g+(e.g-U.g)*i,this.b=U.b+(e.b-U.b)*i,this}lerpHSL(U,e){this.getHSL(gi),U.getHSL(Wa),gi.s===0&&(gi.h=Wa.h),Wa.s===0&&(Wa.h=gi.h);let i=Ct(gi.h,Wa.h,e),t=Ct(gi.s,Wa.s,e),r=Ct(gi.l,Wa.l,e);return this.setHSL(i,t,r),this}setFromVector3(U){return this.r=U.x,this.g=U.y,this.b=U.z,this}applyMatrix3(U){let e=this.r,i=this.g,t=this.b,r=U.elements;return this.r=r[0]*e+r[3]*i+r[6]*t,this.g=r[1]*e+r[4]*i+r[7]*t,this.b=r[2]*e+r[5]*i+r[8]*t,this}equals(U){return U.r===this.r&&U.g===this.g&&U.b===this.b}fromArray(U,e=0){return this.r=U[e],this.g=U[e+1],this.b=U[e+2],this}toArray(U=[],e=0){return U[e]=this.r,U[e+1]=this.g,U[e+2]=this.b,U}fromBufferAttribute(U,e){return this.r=U.getX(e),this.g=U.getY(e),this.b=U.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new gU;gU.NAMES=$L;var ot=class a{constructor(U,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new gU(U),this.near=e,this.far=i}clone(){return new a(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},t0=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ta,this.environmentIntensity=1,this.environmentRotation=new Ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(U,e){return super.copy(U,e),this.background=U.background!==null?U.background.clone():null,this.environment=U.environment!==null?U.environment.clone():null,this.fog=U.fog!==null?U.fog.clone():null,this.backgroundBlurriness=U.backgroundBlurriness,this.backgroundIntensity=U.backgroundIntensity,this.backgroundRotation.copy(U.backgroundRotation),this.environmentIntensity=U.environmentIntensity,this.environmentRotation.copy(U.environmentRotation),this.overrideMaterial=U.overrideMaterial!==null?U.overrideMaterial.clone():null,this.matrixAutoUpdate=U.matrixAutoUpdate,this}toJSON(U){let e=super.toJSON(U);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new j,ca=new j,sn=new j,Ha=new j,C0=new j,l0=new j,Df=new j,cn=new j,Hn=new j,$n=new j,Bn=new ue,bn=new ue,Tn=new ue,v0=class a{constructor(U=new j,e=new j,i=new j){this.a=U,this.b=e,this.c=i}static getNormal(U,e,i,t){t.subVectors(i,e),Ni.subVectors(U,e),t.cross(Ni);let r=t.lengthSq();return r>0?t.multiplyScalar(1/Math.sqrt(r)):t.set(0,0,0)}static getBarycoord(U,e,i,t,r){Ni.subVectors(t,e),ca.subVectors(i,e),sn.subVectors(U,e);let d=Ni.dot(Ni),D=Ni.dot(ca),n=Ni.dot(sn),P=ca.dot(ca),f=ca.dot(sn),h=d*P-D*D;if(h===0)return r.set(0,0,0),null;let L=1/h,s=(P*n-D*f)*L,B=(d*f-D*n)*L;return r.set(1-s-B,B,s)}static containsPoint(U,e,i,t){return this.getBarycoord(U,e,i,t,Ha)===null?!1:Ha.x>=0&&Ha.y>=0&&Ha.x+Ha.y<=1}static getInterpolation(U,e,i,t,r,d,D,n){return this.getBarycoord(U,e,i,t,Ha)===null?(n.x=0,n.y=0,"z"in n&&(n.z=0),"w"in n&&(n.w=0),null):(n.setScalar(0),n.addScaledVector(r,Ha.x),n.addScaledVector(d,Ha.y),n.addScaledVector(D,Ha.z),n)}static getInterpolatedAttribute(U,e,i,t,r,d){return Bn.setScalar(0),bn.setScalar(0),Tn.setScalar(0),Bn.fromBufferAttribute(U,e),bn.fromBufferAttribute(U,i),Tn.fromBufferAttribute(U,t),d.setScalar(0),d.addScaledVector(Bn,r.x),d.addScaledVector(bn,r.y),d.addScaledVector(Tn,r.z),d}static isFrontFacing(U,e,i,t){return Ni.subVectors(i,e),ca.subVectors(U,e),Ni.cross(ca).dot(t)<0}set(U,e,i){return this.a.copy(U),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(U,e,i,t){return this.a.copy(U[e]),this.b.copy(U[i]),this.c.copy(U[t]),this}setFromAttributeAndIndices(U,e,i,t){return this.a.fromBufferAttribute(U,e),this.b.fromBufferAttribute(U,i),this.c.fromBufferAttribute(U,t),this}clone(){return new this.constructor().copy(this)}copy(U){return this.a.copy(U.a),this.b.copy(U.b),this.c.copy(U.c),this}getArea(){return Ni.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),Ni.cross(ca).length()*.5}getMidpoint(U){return U.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(U){return a.getNormal(this.a,this.b,this.c,U)}getPlane(U){return U.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(U,e){return a.getBarycoord(U,this.a,this.b,this.c,e)}getInterpolation(U,e,i,t,r){return a.getInterpolation(U,this.a,this.b,this.c,e,i,t,r)}containsPoint(U){return a.containsPoint(U,this.a,this.b,this.c)}isFrontFacing(U){return a.isFrontFacing(this.a,this.b,this.c,U)}intersectsBox(U){return U.intersectsTriangle(this)}closestPointToPoint(U,e){let i=this.a,t=this.b,r=this.c,d,D;C0.subVectors(t,i),l0.subVectors(r,i),cn.subVectors(U,i);let n=C0.dot(cn),P=l0.dot(cn);if(n<=0&&P<=0)return e.copy(i);Hn.subVectors(U,t);let f=C0.dot(Hn),h=l0.dot(Hn);if(f>=0&&h<=f)return e.copy(t);let L=n*h-f*P;if(L<=0&&n>=0&&f<=0&&n-f>0)return d=n/(n-f),e.copy(i).addScaledVector(C0,d);$n.subVectors(U,r);let s=C0.dot($n),B=l0.dot($n);if(B>=0&&s<=B)return e.copy(r);let b=s*P-n*B;if(b<=0&&P>=0&&B<=0)return D=P/(P-B),e.copy(i).addScaledVector(l0,D);let c=f*B-s*h;if(c<=0&&h-f>=0&&s-B>=0)return Df.subVectors(r,t),D=(h-f)/(h-f+(s-B)),e.copy(t).addScaledVector(Df,D);let H=1/(c+b+L);return d=b*H,D=L*H,e.copy(i).addScaledVector(C0,d).addScaledVector(l0,D)}equals(U){return U.a.equals(this.a)&&U.b.equals(this.b)&&U.c.equals(this.c)}},ia=class{constructor(U=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=U,this.max=e}set(U,e){return this.min.copy(U),this.max.copy(e),this}setFromArray(U){this.makeEmpty();for(let e=0,i=U.length;e<i;e+=3)this.expandByPoint(xi.fromArray(U,e));return this}setFromBufferAttribute(U){this.makeEmpty();for(let e=0,i=U.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(U,e));return this}setFromPoints(U){this.makeEmpty();for(let e=0,i=U.length;e<i;e++)this.expandByPoint(U[e]);return this}setFromCenterAndSize(U,e){let i=xi.copy(e).multiplyScalar(.5);return this.min.copy(U).sub(i),this.max.copy(U).add(i),this}setFromObject(U,e=!1){return this.makeEmpty(),this.expandByObject(U,e)}clone(){return new this.constructor().copy(this)}copy(U){return this.min.copy(U.min),this.max.copy(U.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(U){return this.isEmpty()?U.set(0,0,0):U.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(U){return this.isEmpty()?U.set(0,0,0):U.subVectors(this.max,this.min)}expandByPoint(U){return this.min.min(U),this.max.max(U),this}expandByVector(U){return this.min.sub(U),this.max.add(U),this}expandByScalar(U){return this.min.addScalar(-U),this.max.addScalar(U),this}expandByObject(U,e=!1){U.updateWorldMatrix(!1,!1);let i=U.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&U.isInstancedMesh!==!0&&U.isBatchedMesh!==!0)for(let d=0,D=r.count;d<D;d++)U.isMesh===!0?U.getVertexPosition(d,xi):xi.fromBufferAttribute(r,d),xi.applyMatrix4(U.matrixWorld),this.expandByPoint(xi);else U.boundingBox!==void 0?(U.boundingBox===null&&U.computeBoundingBox(),xr.copy(U.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xr.copy(i.boundingBox)),xr.applyMatrix4(U.matrixWorld),this.union(xr)}let t=U.children;for(let r=0,d=t.length;r<d;r++)this.expandByObject(t[r],e);return this}containsPoint(U){return U.x>=this.min.x&&U.x<=this.max.x&&U.y>=this.min.y&&U.y<=this.max.y&&U.z>=this.min.z&&U.z<=this.max.z}containsBox(U){return this.min.x<=U.min.x&&U.max.x<=this.max.x&&this.min.y<=U.min.y&&U.max.y<=this.max.y&&this.min.z<=U.min.z&&U.max.z<=this.max.z}getParameter(U,e){return e.set((U.x-this.min.x)/(this.max.x-this.min.x),(U.y-this.min.y)/(this.max.y-this.min.y),(U.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(U){return U.max.x>=this.min.x&&U.min.x<=this.max.x&&U.max.y>=this.min.y&&U.min.y<=this.max.y&&U.max.z>=this.min.z&&U.min.z<=this.max.z}intersectsSphere(U){return U.isEmpty()?!1:(this.clampPoint(U.center,xi),xi.distanceToSquared(U.center)<=U.radius*U.radius)}intersectsPlane(U){let e,i;return U.normal.x>0?(e=U.normal.x*this.min.x,i=U.normal.x*this.max.x):(e=U.normal.x*this.max.x,i=U.normal.x*this.min.x),U.normal.y>0?(e+=U.normal.y*this.min.y,i+=U.normal.y*this.max.y):(e+=U.normal.y*this.max.y,i+=U.normal.y*this.min.y),U.normal.z>0?(e+=U.normal.z*this.min.z,i+=U.normal.z*this.max.z):(e+=U.normal.z*this.max.z,i+=U.normal.z*this.min.z),e<=-U.constant&&i>=-U.constant}intersectsTriangle(U){if(this.isEmpty()||(this.getCenter(Ht),kr.subVectors(this.max,Ht),F0.subVectors(U.a,Ht),I0.subVectors(U.b,Ht),Q0.subVectors(U.c,Ht),!Rn(r1,F0,I0,Q0,kr)))return!1;ua.subVectors(I0,F0),Ma.subVectors(Q0,I0),_a.subVectors(F0,Q0);let e=[0,-ua.z,ua.y,0,-Ma.z,Ma.y,0,-_a.z,_a.y,ua.z,0,-ua.x,Ma.z,0,-Ma.x,_a.z,0,-_a.x,-ua.y,ua.x,0,-Ma.y,Ma.x,0,-_a.y,_a.x,0];return Rn(e,F0,I0,Q0,kr)?(vr.crossVectors(ua,Ma),e=[vr.x,vr.y,vr.z],Rn(e,F0,I0,Q0,kr)):!1}clampPoint(U,e){return e.copy(U).clamp(this.min,this.max)}distanceToPoint(U){return this.clampPoint(U,xi).distanceTo(U)}getBoundingSphere(U){return this.isEmpty()?U.makeEmpty():(this.getCenter(U.center),U.radius=this.getSize(xi).length()*.5),U}intersect(U){return this.min.max(U.min),this.max.min(U.max),this.isEmpty()&&this.makeEmpty(),this}union(U){return this.min.min(U.min),this.max.max(U.max),this}applyMatrix4(U){return this.isEmpty()?this:($a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(U),$a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(U),$a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(U),$a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(U),$a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(U),$a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(U),$a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(U),$a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(U),this.setFromPoints($a),this)}translate(U){return this.min.add(U),this.max.add(U),this}equals(U){return U.min.equals(this.min)&&U.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(U){return this.min.fromArray(U.min),this.max.fromArray(U.max),this}},$a=[new j,new j,new j,new j,new j,new j,new j,new j],xi=new j,xr=new ia,F0=new j,I0=new j,Q0=new j,ua=new j,Ma=new j,_a=new j,Ht=new j,kr=new j,vr=new j,wa=new j,r1=[1,0,0,0,1,0,0,0,1];function Rn(a,U,e,i,t){for(let r=0,d=a.length-3;r<=d;r+=3){wa.fromArray(a,r);let D=t.x*Math.abs(wa.x)+t.y*Math.abs(wa.y)+t.z*Math.abs(wa.z),n=U.dot(wa),P=e.dot(wa),f=i.dot(wa);if(Math.max(-Math.max(n,P,f),Math.min(n,P,f))>D)return!1}return!0}var Ge=new j,yr=new DU,d1=0,Di=class extends Ua{constructor(U,e,i=!1){if(super(),Array.isArray(U))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=U,this.itemSize=e,this.count=U!==void 0?U.length/e:0,this.normalized=i,this.usage=dP,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=U!==void 0?gD(U):void 0}onUploadCallback(){}set needsUpdate(U){U===!0&&this.version++}setUsage(U){return this.usage=U,this}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(U){return this.name=U.name,this.array=new U.array.constructor(U.array),this.itemSize=U.itemSize,this.count=U.count,this.normalized=U.normalized,this.usage=U.usage,this.gpuType=U.gpuType,this._normalizationScale=U._normalizationScale,this}copyAt(U,e,i){U*=this.itemSize,i*=e.itemSize;for(let t=0,r=this.itemSize;t<r;t++)this.array[U+t]=e.array[i+t];return this}copyArray(U){return this.array.set(U),this}applyMatrix3(U){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(U),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(U),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(U){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(U),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(U){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(U),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(U){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(U),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(U,e=0){return this.array.set(U,e),this}getComponent(U,e){let i=this.array[U*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(U,e,i){return this.normalized&&(i=this._normalize(i)),this.array[U*this.itemSize+e]=i,this}getX(U){let e=this.array[U*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(U,e){return this.normalized&&(e=this._normalize(e)),this.array[U*this.itemSize]=e,this}getY(U){let e=this.array[U*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(U,e){return this.normalized&&(e=this._normalize(e)),this.array[U*this.itemSize+1]=e,this}getZ(U){let e=this.array[U*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(U,e){return this.normalized&&(e=this._normalize(e)),this.array[U*this.itemSize+2]=e,this}getW(U){let e=this.array[U*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(U,e){return this.normalized&&(e=this._normalize(e)),this.array[U*this.itemSize+3]=e,this}setXY(U,e,i){return U*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[U+0]=e,this.array[U+1]=i,this}setXYZ(U,e,i,t){return U*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),t=this._normalize(t)),this.array[U+0]=e,this.array[U+1]=i,this.array[U+2]=t,this}setXYZW(U,e,i,t,r){return U*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),t=this._normalize(t),r=this._normalize(r)),this.array[U+0]=e,this.array[U+1]=i,this.array[U+2]=t,this.array[U+3]=r,this}onUpload(U){return this.onUploadCallback=U,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let U={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return U.name=this.name,U.usage=this.usage,U.gpuType=this.gpuType,U}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(U){let e=this._normalizationScale;return e!==void 0?Math.max(U/e,-1):PP(U,this.array)}_normalize(U){let e=this._normalizationScale;return e!==void 0?Math.round(U*e):fP(U,this.array)}};var Vt=class extends Di{constructor(U,e,i){super(new Uint16Array(U),e,i)}};var Kt=class extends Di{constructor(U,e,i){super(new Uint32Array(U),e,i)}};var De=class extends Di{constructor(U,e,i){super(new Float32Array(U),e,i)}},D1=new ia,$t=new j,pn=new j,Ra=class{constructor(U=new j,e=-1){this.isSphere=!0,this.center=U,this.radius=e}set(U,e){return this.center.copy(U),this.radius=e,this}setFromPoints(U,e){let i=this.center;e!==void 0?i.copy(e):D1.setFromPoints(U).getCenter(i);let t=0;for(let r=0,d=U.length;r<d;r++)t=Math.max(t,i.distanceToSquared(U[r]));return this.radius=Math.sqrt(t),this}copy(U){return this.center.copy(U.center),this.radius=U.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(U){return this.radius>=0&&U.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(U){return U.distanceTo(this.center)-this.radius}intersectsSphere(U){if(this.isEmpty()||U.isEmpty())return!1;let e=this.radius+U.radius;return U.center.distanceToSquared(this.center)<=e*e}intersectsBox(U){return U.intersectsSphere(this)}intersectsPlane(U){return Math.abs(U.distanceToPoint(this.center))<=this.radius}clampPoint(U,e){let i=this.center.distanceToSquared(U);return e.copy(U),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(U){return this.isEmpty()?(U.makeEmpty(),U):(U.set(this.center,this.center),U.expandByScalar(this.radius),U)}applyMatrix4(U){return this.center.applyMatrix4(U),this.radius=this.radius*U.getMaxScaleOnAxis(),this}translate(U){return this.center.add(U),this}expandByPoint(U){if(this.isEmpty())return this.center.copy(U),this.radius=0,this;$t.subVectors(U,this.center);let e=$t.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),t=(i-this.radius)*.5;this.center.addScaledVector($t,t/i),this.radius+=t}return this}union(U){return U.isEmpty()?this:this.isEmpty()?(this.copy(U),this):(this.center.equals(U.center)===!0?this.radius=Math.max(this.radius,U.radius):(pn.subVectors(U.center,this.center).setLength(U.radius),this.expandByPoint($t.copy(U.center).add(pn)),this.expandByPoint($t.copy(U.center).sub(pn))),this)}equals(U){return U.center.equals(this.center)&&U.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(U){return this.radius=U.radius,this.center.fromArray(U.center),this}},n1=0,Ei=new Ie,Xn=new Oe,E0=new j,Ai=new ia,Bt=new ia,Wi=new j,Gr=new j,zr=new j,Se=class a extends Ua{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(U){return Array.isArray(U)?this.index=new(Sh(U)?Kt:Vt)(U,1):this.index=U,this}setIndirect(U,e=0){return this.indirect=U,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(U){return this.attributes[U]}setAttribute(U,e){return this.attributes[U]=e,this}deleteAttribute(U){return delete this.attributes[U],this}hasAttribute(U){return this.attributes[U]!==void 0}addGroup(U,e,i=0){this.groups.push({start:U,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(U,e){this.drawRange.start=U,this.drawRange.count=e}applyMatrix4(U){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(U),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(U);i.applyNormalMatrix(r),i.needsUpdate=!0}let t=this.attributes.tangent;return t!==void 0&&(t.transformDirection(U),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(U){return Ei.makeRotationFromQuaternion(U),this.applyMatrix4(Ei),this}rotateX(U){return Ei.makeRotationX(U),this.applyMatrix4(Ei),this}rotateY(U){return Ei.makeRotationY(U),this.applyMatrix4(Ei),this}rotateZ(U){return Ei.makeRotationZ(U),this.applyMatrix4(Ei),this}translate(U,e,i){return Ei.makeTranslation(U,e,i),this.applyMatrix4(Ei),this}scale(U,e,i){return Ei.makeScale(U,e,i),this.applyMatrix4(Ei),this}lookAt(U){return Xn.lookAt(U),Xn.updateMatrix(),this.applyMatrix4(Xn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(E0).negate(),this.translate(E0.x,E0.y,E0.z),this}setFromPoints(U){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let t=0,r=U.length;t<r;t++){let d=U[t];i.push(d.x,d.y,d.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(U.length,e.count);for(let t=0;t<i;t++){let r=U[t];e.setXYZ(t,r.x,r.y,r.z||0)}U.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let U=this.attributes.position,e=this.morphAttributes.position;if(U&&U.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(U!==void 0){if(this.boundingBox.setFromBufferAttribute(U),e)for(let i=0,t=e.length;i<t;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Gr.addVectors(this.boundingBox.min,Ai.min),zr.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Gr),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ra);let U=this.attributes.position,e=this.morphAttributes.position;if(U&&U.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(U){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(U),e)for(let r=0,d=e.length;r<d;r++){let D=e[r];Bt.setFromBufferAttribute(D),this.morphTargetsRelative?(Gr.addVectors(Ai.min,Bt.min),zr.addVectors(Ai.max,Bt.max),Ai.expandByPoint(Gr),Ai.expandByPoint(zr)):(Ai.expandByPoint(Bt.min),Ai.expandByPoint(Bt.max))}Ai.getCenter(i);let t=0;for(let r=0,d=U.count;r<d;r++)Wi.fromBufferAttribute(U,r),t=Math.max(t,i.distanceToSquared(Wi));if(e)for(let r=0,d=e.length;r<d;r++){let D=e[r],n=this.morphTargetsRelative;for(let P=0,f=D.count;P<f;P++)Wi.fromBufferAttribute(D,P),n&&(E0.fromBufferAttribute(U,P),Wi.add(E0)),t=Math.max(t,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(t),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let U=this.index,e=this.attributes;if(U===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,t=e.normal,r=e.uv,d=this.getAttribute("tangent");(d===void 0||d.count!==i.count)&&(d=new Di(new Float32Array(4*i.count),4),this.setAttribute("tangent",d));let D=[],n=[],P=new Uint8Array(i.count);for(let M=0;M<i.count;M++)D[M]=new j,n[M]=new j;let f=new j,h=new j,L=new j,s=new DU,B=new DU,b=new DU,c=new j,H=new j;function p(M,I,K){P[M]=P[I]=P[K]=1,f.fromBufferAttribute(i,M),h.fromBufferAttribute(i,I),L.fromBufferAttribute(i,K),s.fromBufferAttribute(r,M),B.fromBufferAttribute(r,I),b.fromBufferAttribute(r,K),h.sub(f),L.sub(f),B.sub(s),b.sub(s);let m=1/(B.x*b.y-b.x*B.y);isFinite(m)&&(c.copy(h).multiplyScalar(b.y).addScaledVector(L,-B.y).multiplyScalar(m),H.copy(L).multiplyScalar(B.x).addScaledVector(h,-b.x).multiplyScalar(m),D[M].add(c),D[I].add(c),D[K].add(c),n[M].add(H),n[I].add(H),n[K].add(H))}let C=this.groups;C.length===0&&(C=[{start:0,count:U.count}]);for(let M=0,I=C.length;M<I;++M){let K=C[M],m=K.start,S=K.count;for(let g=m,z=Math.min(U.count,m+S);g<z;g+=3)p(U.getX(g+0),U.getX(g+1),U.getX(g+2))}let X=new j,F=new j,J=new j,$=new j;function A(M){J.fromBufferAttribute(t,M),$.copy(J);let I=D[M];X.copy(I),X.sub(J.multiplyScalar(J.dot(I))).normalize(),X.lengthSq()===0&&(Math.abs($.x)<.9?X.set(1,0,0):X.set(0,1,0),X.crossVectors($,X).normalize()),F.crossVectors($,I);let m=F.dot(n[M])<0?-1:1;d.setXYZW(M,X.x,X.y,X.z,m)}for(let M=0,I=i.count;M<I;++M)P[M]&&A(M);this._transformed=!0}computeVertexNormals(){let U=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Di(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let L=0,s=i.count;L<s;L++)i.setXYZ(L,0,0,0);let t=new j,r=new j,d=new j,D=new j,n=new j,P=new j,f=new j,h=new j;if(U)for(let L=0,s=U.count;L<s;L+=3){let B=U.getX(L+0),b=U.getX(L+1),c=U.getX(L+2);t.fromBufferAttribute(e,B),r.fromBufferAttribute(e,b),d.fromBufferAttribute(e,c),f.subVectors(d,r),h.subVectors(t,r),f.cross(h),D.fromBufferAttribute(i,B),n.fromBufferAttribute(i,b),P.fromBufferAttribute(i,c),D.add(f),n.add(f),P.add(f),i.setXYZ(B,D.x,D.y,D.z),i.setXYZ(b,n.x,n.y,n.z),i.setXYZ(c,P.x,P.y,P.z)}else for(let L=0,s=e.count;L<s;L+=3)t.fromBufferAttribute(e,L+0),r.fromBufferAttribute(e,L+1),d.fromBufferAttribute(e,L+2),f.subVectors(d,r),h.subVectors(t,r),f.cross(h),i.setXYZ(L+0,f.x,f.y,f.z),i.setXYZ(L+1,f.x,f.y,f.z),i.setXYZ(L+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let U=this.attributes.normal;for(let e=0,i=U.count;e<i;e++)Wi.fromBufferAttribute(U,e),Wi.normalize(),U.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function U(D,n){let P=D.array,f=D.itemSize,h=D.normalized,L=new P.constructor(n.length*f),s=0,B=0;for(let b=0,c=n.length;b<c;b++){D.isInterleavedBufferAttribute?s=n[b]*D.data.stride+D.offset:s=n[b]*f;for(let H=0;H<f;H++)L[B++]=P[s++]}return new Di(L,f,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new a,i=this.index.array,t=this.attributes;for(let D in t){let n=t[D],P=U(n,i);e.setAttribute(D,P)}let r=this.morphAttributes;for(let D in r){let n=[],P=r[D];for(let f=0,h=P.length;f<h;f++){let L=P[f],s=U(L,i);n.push(s)}e.morphAttributes[D]=n}e.morphTargetsRelative=this.morphTargetsRelative;let d=this.groups;for(let D=0,n=d.length;D<n;D++){let P=d[D];e.addGroup(P.start,P.count,P.materialIndex)}return e}toJSON(){let U={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(U.uuid=this.uuid,U.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,U.name=this.name,Object.keys(this.userData).length>0&&(U.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let n=this.parameters;for(let P in n)n[P]!==void 0&&(U[P]=n[P]);return U}U.data={attributes:{}};let e=this.index;e!==null&&(U.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let n in i){let P=i[n];U.data.attributes[n]=P.toJSON(U.data)}let t={},r=!1;for(let n in this.morphAttributes){let P=this.morphAttributes[n],f=[];for(let h=0,L=P.length;h<L;h++){let s=P[h];f.push(s.toJSON(U.data))}f.length>0&&(t[n]=f,r=!0)}r&&(U.data.morphAttributes=t,U.data.morphTargetsRelative=this.morphTargetsRelative);let d=this.groups;d.length>0&&(U.data.groups=JSON.parse(JSON.stringify(d)));let D=this.boundingSphere;return D!==null&&(U.data.boundingSphere=D.toJSON()),U}clone(){return new this.constructor().copy(this)}copy(U){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=U.name;let i=U.index;i!==null&&this.setIndex(i.clone());let t=U.attributes;for(let P in t){let f=t[P];this.setAttribute(P,f.clone(e))}let r=U.morphAttributes;for(let P in r){let f=[],h=r[P];for(let L=0,s=h.length;L<s;L++)f.push(h[L].clone(e));this.morphAttributes[P]=f}this.morphTargetsRelative=U.morphTargetsRelative;let d=U.groups;for(let P=0,f=d.length;P<f;P++){let h=d[P];this.addGroup(h.start,h.count,h.materialIndex)}let D=U.boundingBox;D!==null&&(this.boundingBox=D.clone());let n=U.boundingSphere;return n!==null&&(this.boundingSphere=n.clone()),this.drawRange.start=U.drawRange.start,this.drawRange.count=U.drawRange.count,this.userData=U.userData,this._transformed=U._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=class{constructor(U,e){this.isInterleavedBuffer=!0,this.array=U,this.stride=e,this.count=U!==void 0?U.length/e:0,this.usage=dP,this.updateRanges=[],this.version=0,this.uuid=la()}onUploadCallback(){}set needsUpdate(U){U===!0&&this.version++}setUsage(U){return this.usage=U,this}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(U){return this.array=new U.array.constructor(U.array),this.count=U.count,this.stride=U.stride,this.usage=U.usage,this}copyAt(U,e,i){U*=this.stride,i*=e.stride;for(let t=0,r=this.stride;t<r;t++)this.array[U+t]=e.array[i+t];return this}set(U,e=0){return this.array.set(U,e),this}clone(U){U.arrayBuffers===void 0&&(U.arrayBuffers={});let e=nf(this.array);U.arrayBuffers[e]===void 0&&(U.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(U.arrayBuffers[e]),t=new this.constructor(i,this.stride);return t.setUsage(this.usage),t}onUpload(U){return this.onUploadCallback=U,this}toJSON(U){U.arrayBuffers===void 0&&(U.arrayBuffers={});let e=nf(this.array);U.arrayBuffers[e]===void 0&&(U.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function nf(a){return a.buffer._uuid===void 0&&(a.buffer._uuid=la()),a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer._uuid:a.buffer._uuid+":"+a.byteOffset+":"+a.byteLength}var Li=new j,Zt=class a{constructor(U,e,i,t=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=U,this.itemSize=e,this.offset=i,this.normalized=t,this._normalizationScale=U!==void 0?gD(U.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(U){this.data.needsUpdate=U}applyMatrix4(U){for(let e=0,i=this.data.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix4(U),this.setXYZ(e,Li.x,Li.y,Li.z);return this}applyNormalMatrix(U){for(let e=0,i=this.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.applyNormalMatrix(U),this.setXYZ(e,Li.x,Li.y,Li.z);return this}transformDirection(U){for(let e=0,i=this.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.transformDirection(U),this.setXYZ(e,Li.x,Li.y,Li.z);return this}getComponent(U,e){let i=this.array[U*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(U,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[U*this.data.stride+this.offset+e]=i,this}setX(U,e){return this.normalized&&(e=this._normalize(e)),this.data.array[U*this.data.stride+this.offset]=e,this}setY(U,e){return this.normalized&&(e=this._normalize(e)),this.data.array[U*this.data.stride+this.offset+1]=e,this}setZ(U,e){return this.normalized&&(e=this._normalize(e)),this.data.array[U*this.data.stride+this.offset+2]=e,this}setW(U,e){return this.normalized&&(e=this._normalize(e)),this.data.array[U*this.data.stride+this.offset+3]=e,this}getX(U){let e=this.data.array[U*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(U){let e=this.data.array[U*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(U){let e=this.data.array[U*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(U){let e=this.data.array[U*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(U,e,i){return U=U*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[U+0]=e,this.data.array[U+1]=i,this}setXYZ(U,e,i,t){return U=U*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),t=this._normalize(t)),this.data.array[U+0]=e,this.data.array[U+1]=i,this.data.array[U+2]=t,this}setXYZW(U,e,i,t,r){return U=U*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),t=this._normalize(t),r=this._normalize(r)),this.data.array[U+0]=e,this.data.array[U+1]=i,this.data.array[U+2]=t,this.data.array[U+3]=r,this}clone(U){if(U===void 0){jt("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let t=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[t+r])}return new Di(new this.array.constructor(e),this.itemSize,this.normalized)}else return U.interleavedBuffers===void 0&&(U.interleavedBuffers={}),U.interleavedBuffers[this.data.uuid]===void 0&&(U.interleavedBuffers[this.data.uuid]=this.data.clone(U)),new a(U.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(U){if(U===void 0){jt("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let t=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[t+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return U.interleavedBuffers===void 0&&(U.interleavedBuffers={}),U.interleavedBuffers[this.data.uuid]===void 0&&(U.interleavedBuffers[this.data.uuid]=this.data.toJSON(U)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(U){let e=this._normalizationScale;return e!==void 0?Math.max(U/e,-1):PP(U,this.data.array)}_normalize(U){let e=this._normalizationScale;return e!==void 0?Math.round(U*e):fP(U,this.data.array)}},An=new j,P1=new j,f1=new ne,ki=class{constructor(U=new j(1,0,0),e=0){this.isPlane=!0,this.normal=U,this.constant=e}set(U,e){return this.normal.copy(U),this.constant=e,this}setComponents(U,e,i,t){return this.normal.set(U,e,i),this.constant=t,this}setFromNormalAndCoplanarPoint(U,e){return this.normal.copy(U),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(U,e,i){let t=An.subVectors(i,e).cross(P1.subVectors(U,e)).normalize();return this.setFromNormalAndCoplanarPoint(t,U),this}copy(U){return this.normal.copy(U.normal),this.constant=U.constant,this}normalize(){let U=1/this.normal.length();return this.normal.multiplyScalar(U),this.constant*=U,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(U){return this.normal.dot(U)+this.constant}distanceToSphere(U){return this.distanceToPoint(U.center)-U.radius}projectPoint(U,e){return e.copy(U).addScaledVector(this.normal,-this.distanceToPoint(U))}intersectLine(U,e,i=!0){let t=U.delta(An),r=this.normal.dot(t);if(r===0)return this.distanceToPoint(U.start)===0?e.copy(U.start):null;let d=-(U.start.dot(this.normal)+this.constant)/r;return i===!0&&(d<0||d>1)?null:e.copy(U.start).addScaledVector(t,d)}intersectsLine(U){let e=this.distanceToPoint(U.start),i=this.distanceToPoint(U.end);return e<0&&i>0||i<0&&e>0}intersectsBox(U){return U.intersectsPlane(this)}intersectsSphere(U){return U.intersectsPlane(this)}coplanarPoint(U){return U.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(U,e){let i=e||f1.getNormalMatrix(U),t=this.coplanarPoint(An).applyMatrix4(U),r=this.normal.applyMatrix3(i).normalize();return this.constant=-t.dot(r),this}translate(U){return this.constant-=U.dot(this.normal),this}equals(U){return U.normal.equals(this.normal)&&U.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(U){return this.normal.fromArray(U.normal),this.constant=U.constant,this}},L1=0,aa=class extends Ua{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=la(),this.name="",this.type="Material",this.blending=xa,this.side=da,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vn,this.blendDst=yn,this.blendEquation=f0,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gU(0,0,0),this.blendAlpha=0,this.depthFunc=m0,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dL,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xd,this.stencilZFail=Xd,this.stencilZPass=Xd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(U){this._alphaTest>0!=U>0&&this.version++,this._alphaTest=U}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(U){if(U!==void 0)for(let e in U){let i=U[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let t=this[e];if(t===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}t&&t.isColor?t.set(i):t&&t.isVector2&&i&&i.isVector2||t&&t.isEuler&&i&&i.isEuler||t&&t.isVector3&&i&&i.isVector3?t.copy(i):this[e]=i}}toJSON(U){let e=U===void 0||typeof U=="string";e&&(U={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(U).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(U).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(U).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(U).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(U).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(U).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(U).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(U).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(U).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(U).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(U).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(U).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(U).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(U).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(U).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(U).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(U).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(U).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(U).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(U).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(U).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(U).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(U).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(U).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(U).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(U).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(U).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function t(r){let d=[];for(let D in r){let n=r[D];delete n.metadata,d.push(n)}return d}if(e){let r=t(U.textures),d=t(U.images);r.length>0&&(i.textures=r),d.length>0&&(i.images=d)}return i}fromJSON(U,e){if(U.uuid!==void 0&&(this.uuid=U.uuid),U.name!==void 0&&(this.name=U.name),U.color!==void 0&&this.color!==void 0&&this.color.setHex(U.color),U.roughness!==void 0&&(this.roughness=U.roughness),U.metalness!==void 0&&(this.metalness=U.metalness),U.sheen!==void 0&&(this.sheen=U.sheen),U.sheenColor!==void 0&&(this.sheenColor=new gU().setHex(U.sheenColor)),U.sheenRoughness!==void 0&&(this.sheenRoughness=U.sheenRoughness),U.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(U.emissive),U.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(U.specular),U.specularIntensity!==void 0&&(this.specularIntensity=U.specularIntensity),U.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(U.specularColor),U.shininess!==void 0&&(this.shininess=U.shininess),U.clearcoat!==void 0&&(this.clearcoat=U.clearcoat),U.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=U.clearcoatRoughness),U.diffuseRoughness!==void 0&&(this.diffuseRoughness=U.diffuseRoughness),U.dispersion!==void 0&&(this.dispersion=U.dispersion),U.retroreflectivity!==void 0&&(this.retroreflectivity=U.retroreflectivity),U.iridescence!==void 0&&(this.iridescence=U.iridescence),U.iridescenceIOR!==void 0&&(this.iridescenceIOR=U.iridescenceIOR),U.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=U.iridescenceThicknessMinimum),U.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=U.iridescenceThicknessMaximum),U.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=U.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=U.iridescenceThicknessRange[1]),U.transmission!==void 0&&(this.transmission=U.transmission),U.thickness!==void 0&&(this.thickness=U.thickness),U.attenuationDistance!==void 0&&(this.attenuationDistance=U.attenuationDistance===null?1/0:U.attenuationDistance),U.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(U.attenuationColor),U.anisotropy!==void 0&&(this.anisotropy=U.anisotropy),U.anisotropyRotation!==void 0&&(this.anisotropyRotation=U.anisotropyRotation),U.fog!==void 0&&(this.fog=U.fog),U.flatShading!==void 0&&(this.flatShading=U.flatShading),U.blending!==void 0&&(this.blending=U.blending),U.combine!==void 0&&(this.combine=U.combine),U.side!==void 0&&(this.side=U.side),U.shadowSide!==void 0&&(this.shadowSide=U.shadowSide),U.opacity!==void 0&&(this.opacity=U.opacity),U.transparent!==void 0&&(this.transparent=U.transparent),U.alphaTest!==void 0&&(this.alphaTest=U.alphaTest),U.alphaHash!==void 0&&(this.alphaHash=U.alphaHash),U.depthFunc!==void 0&&(this.depthFunc=U.depthFunc),U.depthTest!==void 0&&(this.depthTest=U.depthTest),U.depthWrite!==void 0&&(this.depthWrite=U.depthWrite),U.colorWrite!==void 0&&(this.colorWrite=U.colorWrite),U.clippingPlanes!==void 0&&(this.clippingPlanes=U.clippingPlanes.map(i=>new ki().fromJSON(i))),U.clipIntersection!==void 0&&(this.clipIntersection=U.clipIntersection),U.clipShadows!==void 0&&(this.clipShadows=U.clipShadows),U.depthPacking!==void 0&&(this.depthPacking=U.depthPacking),U.blendSrc!==void 0&&(this.blendSrc=U.blendSrc),U.blendDst!==void 0&&(this.blendDst=U.blendDst),U.blendEquation!==void 0&&(this.blendEquation=U.blendEquation),U.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=U.blendSrcAlpha),U.blendDstAlpha!==void 0&&(this.blendDstAlpha=U.blendDstAlpha),U.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=U.blendEquationAlpha),U.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(U.blendColor),U.blendAlpha!==void 0&&(this.blendAlpha=U.blendAlpha),U.stencilWriteMask!==void 0&&(this.stencilWriteMask=U.stencilWriteMask),U.stencilFunc!==void 0&&(this.stencilFunc=U.stencilFunc),U.stencilRef!==void 0&&(this.stencilRef=U.stencilRef),U.stencilFuncMask!==void 0&&(this.stencilFuncMask=U.stencilFuncMask),U.stencilFail!==void 0&&(this.stencilFail=U.stencilFail),U.stencilZFail!==void 0&&(this.stencilZFail=U.stencilZFail),U.stencilZPass!==void 0&&(this.stencilZPass=U.stencilZPass),U.stencilWrite!==void 0&&(this.stencilWrite=U.stencilWrite),U.wireframe!==void 0&&(this.wireframe=U.wireframe),U.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=U.wireframeLinewidth),U.wireframeLinecap!==void 0&&(this.wireframeLinecap=U.wireframeLinecap),U.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=U.wireframeLinejoin),U.rotation!==void 0&&(this.rotation=U.rotation),U.linewidth!==void 0&&(this.linewidth=U.linewidth),U.linecap!==void 0&&(this.linecap=U.linecap),U.linejoin!==void 0&&(this.linejoin=U.linejoin),U.dashSize!==void 0&&(this.dashSize=U.dashSize),U.gapSize!==void 0&&(this.gapSize=U.gapSize),U.scale!==void 0&&(this.scale=U.scale),U.polygonOffset!==void 0&&(this.polygonOffset=U.polygonOffset),U.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=U.polygonOffsetFactor),U.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=U.polygonOffsetUnits),U.dithering!==void 0&&(this.dithering=U.dithering),U.alphaToCoverage!==void 0&&(this.alphaToCoverage=U.alphaToCoverage),U.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=U.premultipliedAlpha),U.forceSinglePass!==void 0&&(this.forceSinglePass=U.forceSinglePass),U.allowOverride!==void 0&&(this.allowOverride=U.allowOverride),U.visible!==void 0&&(this.visible=U.visible),U.toneMapped!==void 0&&(this.toneMapped=U.toneMapped),U.userData!==void 0&&(this.userData=U.userData),U.vertexColors!==void 0&&(typeof U.vertexColors=="number"?this.vertexColors=U.vertexColors>0:this.vertexColors=U.vertexColors),U.size!==void 0&&(this.size=U.size),U.sizeAttenuation!==void 0&&(this.sizeAttenuation=U.sizeAttenuation),U.map!==void 0&&(this.map=e[U.map]||null),U.matcap!==void 0&&(this.matcap=e[U.matcap]||null),U.alphaMap!==void 0&&(this.alphaMap=e[U.alphaMap]||null),U.bumpMap!==void 0&&(this.bumpMap=e[U.bumpMap]||null),U.bumpScale!==void 0&&(this.bumpScale=U.bumpScale),U.normalMap!==void 0&&(this.normalMap=e[U.normalMap]||null),U.normalMapType!==void 0&&(this.normalMapType=U.normalMapType),U.normalScale!==void 0){let i=U.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new DU().fromArray(i)}return U.displacementMap!==void 0&&(this.displacementMap=e[U.displacementMap]||null),U.displacementScale!==void 0&&(this.displacementScale=U.displacementScale),U.displacementBias!==void 0&&(this.displacementBias=U.displacementBias),U.roughnessMap!==void 0&&(this.roughnessMap=e[U.roughnessMap]||null),U.metalnessMap!==void 0&&(this.metalnessMap=e[U.metalnessMap]||null),U.emissiveMap!==void 0&&(this.emissiveMap=e[U.emissiveMap]||null),U.emissiveIntensity!==void 0&&(this.emissiveIntensity=U.emissiveIntensity),U.specularMap!==void 0&&(this.specularMap=e[U.specularMap]||null),U.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[U.specularIntensityMap]||null),U.specularColorMap!==void 0&&(this.specularColorMap=e[U.specularColorMap]||null),U.envMap!==void 0&&(this.envMap=e[U.envMap]||null),U.envMapRotation!==void 0&&this.envMapRotation.fromArray(U.envMapRotation),U.envMapIntensity!==void 0&&(this.envMapIntensity=U.envMapIntensity),U.reflectivity!==void 0&&(this.reflectivity=U.reflectivity),U.refractionRatio!==void 0&&(this.refractionRatio=U.refractionRatio),U.lightMap!==void 0&&(this.lightMap=e[U.lightMap]||null),U.lightMapIntensity!==void 0&&(this.lightMapIntensity=U.lightMapIntensity),U.aoMap!==void 0&&(this.aoMap=e[U.aoMap]||null),U.aoMapIntensity!==void 0&&(this.aoMapIntensity=U.aoMapIntensity),U.gradientMap!==void 0&&(this.gradientMap=e[U.gradientMap]||null),U.clearcoatMap!==void 0&&(this.clearcoatMap=e[U.clearcoatMap]||null),U.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[U.clearcoatRoughnessMap]||null),U.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[U.clearcoatNormalMap]||null),U.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new DU().fromArray(U.clearcoatNormalScale)),U.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[U.diffuseRoughnessMap]||null),U.iridescenceMap!==void 0&&(this.iridescenceMap=e[U.iridescenceMap]||null),U.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[U.iridescenceThicknessMap]||null),U.transmissionMap!==void 0&&(this.transmissionMap=e[U.transmissionMap]||null),U.thicknessMap!==void 0&&(this.thicknessMap=e[U.thicknessMap]||null),U.anisotropyMap!==void 0&&(this.anisotropyMap=e[U.anisotropyMap]||null),U.sheenColorMap!==void 0&&(this.sheenColorMap=e[U.sheenColorMap]||null),U.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[U.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(U){this.name=U.name,this.blending=U.blending,this.side=U.side,this.vertexColors=U.vertexColors,this.opacity=U.opacity,this.transparent=U.transparent,this.blendSrc=U.blendSrc,this.blendDst=U.blendDst,this.blendEquation=U.blendEquation,this.blendSrcAlpha=U.blendSrcAlpha,this.blendDstAlpha=U.blendDstAlpha,this.blendEquationAlpha=U.blendEquationAlpha,this.blendColor.copy(U.blendColor),this.blendAlpha=U.blendAlpha,this.depthFunc=U.depthFunc,this.depthTest=U.depthTest,this.depthWrite=U.depthWrite,this.stencilWriteMask=U.stencilWriteMask,this.stencilFunc=U.stencilFunc,this.stencilRef=U.stencilRef,this.stencilFuncMask=U.stencilFuncMask,this.stencilFail=U.stencilFail,this.stencilZFail=U.stencilZFail,this.stencilZPass=U.stencilZPass,this.stencilWrite=U.stencilWrite;let e=U.clippingPlanes,i=null;if(e!==null){let t=e.length;i=new Array(t);for(let r=0;r!==t;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=U.clipIntersection,this.clipShadows=U.clipShadows,this.shadowSide=U.shadowSide,this.colorWrite=U.colorWrite,this.precision=U.precision,this.polygonOffset=U.polygonOffset,this.polygonOffsetFactor=U.polygonOffsetFactor,this.polygonOffsetUnits=U.polygonOffsetUnits,this.dithering=U.dithering,this.alphaTest=U.alphaTest,this.alphaHash=U.alphaHash,this.alphaToCoverage=U.alphaToCoverage,this.premultipliedAlpha=U.premultipliedAlpha,this.forceSinglePass=U.forceSinglePass,this.allowOverride=U.allowOverride,this.visible=U.visible,this.toneMapped=U.toneMapped,this.userData=JSON.parse(JSON.stringify(U.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(U){U===!0&&this.version++}},r0=class extends aa{constructor(U){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gU(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.alphaMap=U.alphaMap,this.rotation=U.rotation,this.sizeAttenuation=U.sizeAttenuation,this.fog=U.fog,this}},S0,bt=new j,j0=new j,u0=new j,M0=new DU,Tt=new DU,BL=new Ie,Or=new j,Rt=new j,Wr=new j,Pf=new DU,Jn=new DU,ff=new DU,y0=class extends Oe{constructor(U=new r0){if(super(),this.isSprite=!0,this.type="Sprite",S0===void 0){S0=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new od(e,5);S0.setIndex([0,1,2,0,2,3]),S0.setAttribute("position",new Zt(i,3,0,!1)),S0.setAttribute("uv",new Zt(i,2,3,!1))}this.geometry=S0,this.material=U,this.center=new DU(.5,.5),this.count=1}intersectsFrustum(U){return U.intersectsSprite(this)}raycast(U,e){U.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),j0.setFromMatrixScale(this.matrixWorld),BL.copy(U.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(U.camera.matrixWorldInverse,this.matrixWorld),u0.setFromMatrixPosition(this.modelViewMatrix),U.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&j0.multiplyScalar(-u0.z);let i=this.material.rotation,t,r;i!==0&&(r=Math.cos(i),t=Math.sin(i));let d=this.center;_r(Or.set(-.5,-.5,0),u0,d,j0,t,r),_r(Rt.set(.5,-.5,0),u0,d,j0,t,r),_r(Wr.set(.5,.5,0),u0,d,j0,t,r),Pf.set(0,0),Jn.set(1,0),ff.set(1,1);let D=U.ray.intersectTriangle(Or,Rt,Wr,!1,bt);if(D===null&&(_r(Rt.set(-.5,.5,0),u0,d,j0,t,r),Jn.set(0,1),D=U.ray.intersectTriangle(Or,Wr,Rt,!1,bt),D===null))return;let n=U.ray.origin.distanceTo(bt);n<U.near||n>U.far||e.push({distance:n,point:bt.clone(),uv:v0.getInterpolation(bt,Or,Rt,Wr,Pf,Jn,ff,new DU),face:null,object:this})}copy(U,e){return super.copy(U,e),U.center!==void 0&&this.center.copy(U.center),this.material=U.material,this.count=U.count,this}toJSON(U){let e=super.toJSON(U);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function _r(a,U,e,i,t,r){M0.subVectors(a,e).addScalar(.5).multiply(i),t!==void 0?(Tt.x=r*M0.x-t*M0.y,Tt.y=t*M0.x+r*M0.y):Tt.copy(M0),a.copy(U),a.x+=Tt.x,a.y+=Tt.y,a.applyMatrix4(BL)}var Ba=new j,Cn=new j,wr=new j,Ud=new j,Yt=class{constructor(U=new j,e=new j(0,0,-1)){this.origin=U,this.direction=e}set(U,e){return this.origin.copy(U),this.direction.copy(e),this}copy(U){return this.origin.copy(U.origin),this.direction.copy(U.direction),this}at(U,e){return e.copy(this.origin).addScaledVector(this.direction,U)}lookAt(U){return this.direction.copy(U).sub(this.origin).normalize(),this}recast(U){return this.origin.copy(this.at(U,Ba)),this}closestPointToPoint(U,e){e.subVectors(U,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(U){return Math.sqrt(this.distanceSqToPoint(U))}distanceSqToPoint(U){let e=Ba.subVectors(U,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(U):(Ba.copy(this.origin).addScaledVector(this.direction,e),Ba.distanceToSquared(U))}distanceSqToSegment(U,e,i,t){Cn.copy(U).add(e).multiplyScalar(.5),wr.copy(e).sub(U).normalize(),Ud.copy(this.origin).sub(Cn);let r=U.distanceTo(e)*.5,d=-this.direction.dot(wr),D=Ud.dot(this.direction),n=-Ud.dot(wr),P=Ud.lengthSq(),f=Math.abs(1-d*d),h,L,s,B;if(f>0)if(h=d*n-D,L=d*D-n,B=r*f,h>=0)if(L>=-B)if(L<=B){let b=1/f;h*=b,L*=b,s=h*(h+d*L+2*D)+L*(d*h+L+2*n)+P}else L=r,h=Math.max(0,-(d*L+D)),s=-h*h+L*(L+2*n)+P;else L=-r,h=Math.max(0,-(d*L+D)),s=-h*h+L*(L+2*n)+P;else L<=-B?(h=Math.max(0,-(-d*r+D)),L=h>0?-r:Math.min(Math.max(-r,-n),r),s=-h*h+L*(L+2*n)+P):L<=B?(h=0,L=Math.min(Math.max(-r,-n),r),s=L*(L+2*n)+P):(h=Math.max(0,-(d*r+D)),L=h>0?r:Math.min(Math.max(-r,-n),r),s=-h*h+L*(L+2*n)+P);else L=d>0?-r:r,h=Math.max(0,-(d*L+D)),s=-h*h+L*(L+2*n)+P;return i&&i.copy(this.origin).addScaledVector(this.direction,h),t&&t.copy(Cn).addScaledVector(wr,L),s}intersectSphere(U,e){if(U.radius<0)return null;Ba.subVectors(U.center,this.origin);let i=Ba.dot(this.direction),t=Ba.dot(Ba)-i*i,r=U.radius*U.radius;if(t>r)return null;let d=Math.sqrt(r-t),D=i-d,n=i+d;return n<0?null:D<0?this.at(n,e):this.at(D,e)}intersectsSphere(U){return U.radius<0?!1:this.distanceSqToPoint(U.center)<=U.radius*U.radius}distanceToPlane(U){let e=U.normal.dot(this.direction);if(e===0)return U.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(U.normal)+U.constant)/e;return i>=0?i:null}intersectPlane(U,e){let i=this.distanceToPlane(U);return i===null?null:this.at(i,e)}intersectsPlane(U){let e=U.distanceToPoint(this.origin);return e===0||U.normal.dot(this.direction)*e<0}intersectBox(U,e){let i,t,r,d,D,n,P=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,L=this.origin;return P>=0?(i=(U.min.x-L.x)*P,t=(U.max.x-L.x)*P):(i=(U.max.x-L.x)*P,t=(U.min.x-L.x)*P),f>=0?(r=(U.min.y-L.y)*f,d=(U.max.y-L.y)*f):(r=(U.max.y-L.y)*f,d=(U.min.y-L.y)*f),i>d||r>t||((r>i||isNaN(i))&&(i=r),(d<t||isNaN(t))&&(t=d),h>=0?(D=(U.min.z-L.z)*h,n=(U.max.z-L.z)*h):(D=(U.max.z-L.z)*h,n=(U.min.z-L.z)*h),i>n||D>t)||((D>i||i!==i)&&(i=D),(n<t||t!==t)&&(t=n),t<0)?null:this.at(i>=0?i:t,e)}intersectsBox(U){return this.intersectBox(U,Ba)!==null}intersectTriangle(U,e,i,t,r){let d=this.origin,D=this.direction,n=D.x,P=D.y,f=D.z,h=U.x-d.x,L=U.y-d.y,s=U.z-d.z,B=e.x-d.x,b=e.y-d.y,c=e.z-d.z,H=i.x-d.x,p=i.y-d.y,C=i.z-d.z,X=Math.abs(n),F=Math.abs(P),J=Math.abs(f),$,A,M,I,K,m,S,g,z,Y,u,E;if(X>=F&&X>=J?(M=n,m=h,z=B,E=H,n>=0?($=P,A=f,I=L,K=s,S=b,g=c,Y=p,u=C):($=f,A=P,I=s,K=L,S=c,g=b,Y=C,u=p)):F>=J?(M=P,m=L,z=b,E=p,P>=0?($=f,A=n,I=s,K=h,S=c,g=B,Y=C,u=H):($=n,A=f,I=h,K=s,S=B,g=c,Y=H,u=C)):(M=f,m=s,z=c,E=C,f>=0?($=n,A=P,I=h,K=L,S=B,g=b,Y=H,u=p):($=P,A=n,I=L,K=h,S=b,g=B,Y=p,u=H)),M===0)return null;let q=$/M,UU=A/M,hU=1/M,jU=I-q*m,vU=K-UU*m,w=S-q*z,CU=g-UU*z,oU=Y-q*E,xU=u-UU*E,IU=oU*CU-xU*w,kU=jU*xU-vU*oU,le=w*vU-CU*jU;if(t){if(IU<0||kU<0||le<0)return null}else if((IU<0||kU<0||le<0)&&(IU>0||kU>0||le>0))return null;let GU=IU+kU+le;if(GU===0)return null;let re=hU*(IU*m+kU*z+le*E);return(GU>0?re<0:re>0)?null:this.at(re/GU,r)}applyMatrix4(U){return this.origin.applyMatrix4(U),this.direction.transformDirection(U),this}equals(U){return U.origin.equals(this.origin)&&U.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends aa{constructor(U){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gU(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ta,this.combine=Gn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.specularMap=U.specularMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.combine=U.combine,this.reflectivity=U.reflectivity,this.refractionRatio=U.refractionRatio,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.fog=U.fog,this}},Lf=new Ie,U0=new Yt,ed=new Ra,hf=new j,id=new j,ad=new j,td=new j,sf=new j,cf=new j,Hf=new j,rd=new DU,dd=new DU,Dd=new DU,ln=new ue,nd=new ue,$f=new j,Pd=new j,$U=class extends Oe{constructor(U=new Se,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=U,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),U.morphTargetInfluences!==void 0?this.morphTargetInfluences=U.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,U.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},U.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this.count=U.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let t=e[i[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,d=t.length;r<d;r++){let D=t[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[D]=r}}}}getVertexPosition(U,e){return this.getVertexAttribute("position",U,e)}getVertexAttribute(U,e,i){let t=this.geometry,r=t.attributes[U],d=t.morphAttributes[U],D=t.morphTargetsRelative;i.fromBufferAttribute(r,e);let n=this.morphTargetInfluences;if(d&&n){nd.setScalar(0);for(let P=0,f=d.length;P<f;P++){let h=n[P];h!==0&&(ln.fromBufferAttribute(d[P],e),D?nd.addScaledVector(ln,h):nd.addScaledVector(ln.sub(i),h))}i.add(nd)}return i}intersectsFrustum(U){return U.intersectsObject(this)}raycast(U,e){let i=this.geometry,t=this.material,r=this.matrixWorld;t!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ed.copy(i.boundingSphere),ed.applyMatrix4(r),U0.copy(U.ray).recast(U.near),!(ed.containsPoint(U0.origin)===!1&&(U0.intersectSphere(ed,hf)===null||U0.origin.distanceToSquared(hf)>(U.far-U.near)**2))&&(Lf.copy(r).invert(),U0.copy(U.ray).applyMatrix4(Lf),!(i.boundingBox!==null&&U0.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(U,e,U0)))}_computeIntersections(U,e,i){let t,r=this.geometry,d=this.material,D=r.index,n=r.attributes.position,P=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,L=r.groups,s=r.drawRange;if(D!==null)if(Array.isArray(d))for(let B=0,b=L.length;B<b;B++){let c=L[B],H=d[c.materialIndex],p=Math.max(c.start,s.start),C=Math.min(D.count,Math.min(c.start+c.count,s.start+s.count));for(let X=p,F=C;X<F;X+=3){let J=D.getX(X),$=D.getX(X+1),A=D.getX(X+2);t=fd(this,H,U,i,P,f,h,J,$,A),t&&(t.faceIndex=Math.floor(X/3),t.face.materialIndex=c.materialIndex,e.push(t))}}else{let B=Math.max(0,s.start),b=Math.min(D.count,s.start+s.count);for(let c=B,H=b;c<H;c+=3){let p=D.getX(c),C=D.getX(c+1),X=D.getX(c+2);t=fd(this,d,U,i,P,f,h,p,C,X),t&&(t.faceIndex=Math.floor(c/3),e.push(t))}}else if(n!==void 0)if(Array.isArray(d))for(let B=0,b=L.length;B<b;B++){let c=L[B],H=d[c.materialIndex],p=Math.max(c.start,s.start),C=Math.min(n.count,Math.min(c.start+c.count,s.start+s.count));for(let X=p,F=C;X<F;X+=3){let J=X,$=X+1,A=X+2;t=fd(this,H,U,i,P,f,h,J,$,A),t&&(t.faceIndex=Math.floor(X/3),t.face.materialIndex=c.materialIndex,e.push(t))}}else{let B=Math.max(0,s.start),b=Math.min(n.count,s.start+s.count);for(let c=B,H=b;c<H;c+=3){let p=c,C=c+1,X=c+2;t=fd(this,d,U,i,P,f,h,p,C,X),t&&(t.faceIndex=Math.floor(c/3),e.push(t))}}}};function h1(a,U,e,i,t,r,d,D){let n;if(U.side===ai?n=i.intersectTriangle(d,r,t,!0,D):n=i.intersectTriangle(t,r,d,U.side===da,D),n===null)return null;Pd.copy(D),Pd.applyMatrix4(a.matrixWorld);let P=e.ray.origin.distanceTo(Pd);return P<e.near||P>e.far?null:{distance:P,point:Pd.clone(),object:a}}function fd(a,U,e,i,t,r,d,D,n,P){a.getVertexAttribute("position",D,id),a.getVertexAttribute("position",n,ad),a.getVertexAttribute("position",P,td);let f=h1(a,U,e,i,id,ad,td,$f);if(f){let h=new j;v0.getBarycoord($f,id,ad,td,h),t&&(a.getVertexAttribute("uv",D,rd),a.getVertexAttribute("uv",n,dd),a.getVertexAttribute("uv",P,Dd),f.uv=new DU().addScaledVector(rd,h.x).addScaledVector(dd,h.y).addScaledVector(Dd,h.z)),r&&(a.getVertexAttribute("uv1",D,rd),a.getVertexAttribute("uv1",n,dd),a.getVertexAttribute("uv1",P,Dd),f.uv1=new DU().addScaledVector(rd,h.x).addScaledVector(dd,h.y).addScaledVector(Dd,h.z)),d&&(a.getVertexAttribute("normal",D,sf),a.getVertexAttribute("normal",n,cf),a.getVertexAttribute("normal",P,Hf),f.normal=new j().addScaledVector(sf,h.x).addScaledVector(cf,h.y).addScaledVector(Hf,h.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let L={a:D,b:n,c:P,normal:new j,materialIndex:0};v0.getNormal(id,ad,td,L.normal),f.face=L,f.barycoord=h}return f}var mt=class extends si{constructor(U=null,e=1,i=1,t,r,d,D,n,P=Ze,f=Ze,h,L){super(null,d,D,n,P,f,t,r,h,L),this.isDataTexture=!0,this.image={data:U,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qt=class extends Di{constructor(U,e,i,t=1){super(U,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=t}copy(U){return super.copy(U),this.meshPerAttribute=U.meshPerAttribute,this}toJSON(){let U=super.toJSON();return U.meshPerAttribute=this.meshPerAttribute,U.isInstancedBufferAttribute=!0,U}},o0=new Ie,Bf=new Ie,Ld=[],bf=new ia,s1=new Ie,pt=new $U,Xt=new Ra,Va=class extends $U{constructor(U,e,i){super(U,e),this.isInstancedMesh=!0,this.instanceMatrix=new qt(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<i;t++)this.setMatrixAt(t,s1)}computeBoundingBox(){let U=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ia),U.boundingBox===null&&U.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,o0),bf.copy(U.boundingBox).applyMatrix4(o0),this.boundingBox.union(bf)}computeBoundingSphere(){let U=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ra),U.boundingSphere===null&&U.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,o0),Xt.copy(U.boundingSphere).applyMatrix4(o0),this.boundingSphere.union(Xt)}copy(U,e){return super.copy(U,e),this.instanceMatrix.copy(U.instanceMatrix),this.morphTexture=U.morphTexture!==null?U.morphTexture.clone():null,this.instanceColor=U.instanceColor!==null?U.instanceColor.clone():null,this.count=U.count,this.boundingBox=U.boundingBox!==null?U.boundingBox.clone():null,this.boundingSphere=U.boundingSphere!==null?U.boundingSphere.clone():null,this}getColorAt(U,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,U*3)}getMatrixAt(U,e){return e.fromArray(this.instanceMatrix.array,U*16)}getMorphAt(U,e){let i=e.morphTargetInfluences,t=this.morphTexture.source.data.data,r=i.length+1,d=U*r+1;for(let D=0;D<i.length;D++)i[D]=t[d+D]}raycast(U,e){let i=this.matrixWorld,t=this.count;if(pt.geometry=this.geometry,pt.material=this.material,pt.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xt.copy(this.boundingSphere),Xt.applyMatrix4(i),U.ray.intersectsSphere(Xt)!==!1))for(let r=0;r<t;r++){this.getMatrixAt(r,o0),Bf.multiplyMatrices(i,o0),pt.matrixWorld=Bf,pt.raycast(U,Ld);for(let d=0,D=Ld.length;d<D;d++){let n=Ld[d];n.instanceId=r,n.object=this,e.push(n)}Ld.length=0}}setColorAt(U,e){return this.instanceColor===null&&(this.instanceColor=new qt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,U*3),this}setMatrixAt(U,e){return e.toArray(this.instanceMatrix.array,U*16),this}setMorphAt(U,e){let i=e.morphTargetInfluences,t=i.length+1;this.morphTexture===null&&(this.morphTexture=new mt(new Float32Array(t*this.count),t,this.count,DD,li));let r=this.morphTexture.source.data.data,d=0;for(let P=0;P<i.length;P++)d+=i[P];let D=this.geometry.morphTargetsRelative?1:1-d,n=t*U;return r[n]=D,r.set(i,n+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},e0=new Ra,c1=new DU(.5,.5),hd=new j,Ka=class{constructor(U=new ki,e=new ki,i=new ki,t=new ki,r=new ki,d=new ki){this.planes=[U,e,i,t,r,d]}set(U,e,i,t,r,d){let D=this.planes;return D[0].copy(U),D[1].copy(e),D[2].copy(i),D[3].copy(t),D[4].copy(r),D[5].copy(d),this}copy(U){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(U.planes[i]);return this}setFromProjectionMatrix(U,e=ji,i=!1){let t=this.planes,r=U.elements,d=r[0],D=r[1],n=r[2],P=r[3],f=r[4],h=r[5],L=r[6],s=r[7],B=r[8],b=r[9],c=r[10],H=r[11],p=r[12],C=r[13],X=r[14],F=r[15];if(t[0].setComponents(P-d,s-f,H-B,F-p).normalize(),t[1].setComponents(P+d,s+f,H+B,F+p).normalize(),t[2].setComponents(P+D,s+h,H+b,F+C).normalize(),t[3].setComponents(P-D,s-h,H-b,F-C).normalize(),i)t[4].setComponents(n,L,c,X).normalize(),t[5].setComponents(P-n,s-L,H-c,F-X).normalize();else if(t[4].setComponents(P-n,s-L,H-c,F-X).normalize(),e===ji)t[5].setComponents(P+n,s+L,H+c,F+X).normalize();else if(e===q0)t[5].setComponents(n,L,c,X).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(U){if(U.boundingSphere!==void 0)U.boundingSphere===null&&U.computeBoundingSphere(),e0.copy(U.boundingSphere).applyMatrix4(U.matrixWorld);else{let e=U.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),e0.copy(e.boundingSphere).applyMatrix4(U.matrixWorld)}return this.intersectsSphere(e0)}intersectsSprite(U){e0.center.set(0,0,0);let e=c1.distanceTo(U.center);return e0.radius=.7071067811865476+e,e0.applyMatrix4(U.matrixWorld),this.intersectsSphere(e0)}intersectsSphere(U){let e=this.planes,i=U.center,t=-U.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<t)return!1;return!0}intersectsBox(U){let e=this.planes;for(let i=0;i<6;i++){let t=e[i];if(hd.x=t.normal.x>0?U.max.x:U.min.x,hd.y=t.normal.y>0?U.max.y:U.min.y,hd.z=t.normal.z>0?U.max.z:U.min.z,t.distanceToPoint(hd)<0)return!1}return!0}containsPoint(U){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(U)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new Ie,Vd=class a{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(U){let e=U.cameras,i=this._frustums;for(let t=0;t<e.length;t++){let r=e[t];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[t]===void 0&&(i[t]=new Ka),i[t].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(U){return this._frustums[U]}intersectsObject(U){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(U))return!0;return!1}intersectsSprite(U){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(U))return!0;return!1}intersectsSphere(U){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(U))return!0;return!1}intersectsBox(U){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(U))return!0;return!1}containsPoint(U){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(U))return!0;return!1}copy(U){this.coordinateSystem=U.coordinateSystem;let e=this._frustums,i=U._frustums;for(let t=0;t<U._count;t++)e[t]===void 0&&(e[t]=new Ka),e[t].copy(i[t]);return this._count=U._count,this}clone(){return new a().copy(this)}};var Za=class extends aa{constructor(U){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gU(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.alphaMap=U.alphaMap,this.size=U.size,this.sizeAttenuation=U.sizeAttenuation,this.fog=U.fog,this}},Rf=new Ie,on=new Yt,sd=new Ra,cd=new j,Ya=class extends Oe{constructor(U=new Se,e=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=U,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),U.morphTargetInfluences!==void 0?this.morphTargetInfluences=U.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,U.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},U.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}intersectsFrustum(U){return U.intersectsObject(this)}raycast(U,e){let i=this.geometry,t=this.matrixWorld,r=U.params.Points.threshold,d=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sd.copy(i.boundingSphere),sd.applyMatrix4(t),sd.radius+=r,U.ray.intersectsSphere(sd)===!1)return;Rf.copy(t).invert(),on.copy(U.ray).applyMatrix4(Rf);let D=r/t.getMaxScaleOnAxis(),n=D*D,P=i.index,h=i.attributes.position;if(P!==null){let L=Math.max(0,d.start),s=Math.min(P.count,d.start+d.count);for(let B=L,b=s;B<b;B++){let c=P.getX(B);cd.fromBufferAttribute(h,c),pf(cd,c,n,t,U,e,this)}}else{let L=Math.max(0,d.start),s=Math.min(h.count,d.start+d.count);for(let B=L,b=s;B<b;B++)cd.fromBufferAttribute(h,B),pf(cd,B,n,t,U,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let t=e[i[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,d=t.length;r<d;r++){let D=t[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[D]=r}}}}};function pf(a,U,e,i,t,r,d){let D=on.distanceSqToPoint(a);if(D<e){let n=new j;on.closestPointToPoint(a,n),n.applyMatrix4(i);let P=t.ray.origin.distanceTo(n);if(P<t.near||P>t.far)return;r.push({distance:P,distanceToRay:Math.sqrt(D),point:n,index:U,face:null,faceIndex:null,barycoord:null,object:d})}}var gt=class extends si{constructor(U=[],e=Ja,i,t,r,d,D,n,P,f){super(U,e,i,t,r,d,D,n,P,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(U){this.image=U}},Mi=class extends si{constructor(U,e,i,t,r,d,D,n,P){super(U,e,i,t,r,d,D,n,P),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pa=class extends si{constructor(U,e,i=vi,t,r,d,D=Ze,n=Ze,P,f=wi,h=1){if(f!==wi&&f!==na)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let L={width:U,height:e,depth:h};super(L,t,r,d,D,n,f,i,P),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(U){return super.copy(U),this.source=new x0(Object.assign({},U.image)),this.compareFunction=U.compareFunction,this}toJSON(U){let e=super.toJSON(U);return e.compareFunction=this.compareFunction,e}},Nt=class extends pa{constructor(U,e=vi,i=Ja,t,r,d=Ze,D=Ze,n,P=wi){let f={width:U,height:U,depth:1},h=[f,f,f,f,f,f];super(U,U,e,i,t,r,d,D,n,P),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(U){this.image=U}},xt=class extends si{constructor(U=null){super(),this.sourceTexture=U,this.isExternalTexture=!0}copy(U){return super.copy(U),this.sourceTexture=U.sourceTexture,this}},oe=class a extends Se{constructor(U=1,e=1,i=1,t=1,r=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:U,height:e,depth:i,widthSegments:t,heightSegments:r,depthSegments:d};let D=this;t=Math.floor(t),r=Math.floor(r),d=Math.floor(d);let n=[],P=[],f=[],h=[],L=0,s=0;B("z","y","x",-1,-1,i,e,U,d,r,0),B("z","y","x",1,-1,i,e,-U,d,r,1),B("x","z","y",1,1,U,i,e,t,d,2),B("x","z","y",1,-1,U,i,-e,t,d,3),B("x","y","z",1,-1,U,e,i,t,r,4),B("x","y","z",-1,-1,U,e,-i,t,r,5),this.setIndex(n),this.setAttribute("position",new De(P,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(h,2));function B(b,c,H,p,C,X,F,J,$,A,M){let I=X/$,K=F/A,m=X/2,S=F/2,g=J/2,z=$+1,Y=A+1,u=0,E=0,q=new j;for(let UU=0;UU<Y;UU++){let hU=UU*K-S;for(let jU=0;jU<z;jU++){let vU=jU*I-m;q[b]=vU*p,q[c]=hU*C,q[H]=g,P.push(q.x,q.y,q.z),q[b]=0,q[c]=0,q[H]=J>0?1:-1,f.push(q.x,q.y,q.z),h.push(jU/$),h.push(1-UU/A),u+=1}}for(let UU=0;UU<A;UU++)for(let hU=0;hU<$;hU++){let jU=L+hU+z*UU,vU=L+hU+z*(UU+1),w=L+(hU+1)+z*(UU+1),CU=L+(hU+1)+z*UU;n.push(jU,vU,CU),n.push(vU,w,CU),E+=6}D.addGroup(s,E,M),s+=E,L+=u}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new a(U.width,U.height,U.depth,U.widthSegments,U.heightSegments,U.depthSegments)}},kt=class a extends Se{constructor(U=1,e=1,i=4,t=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:U,height:e,capSegments:i,radialSegments:t,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),t=Math.max(3,Math.floor(t)),r=Math.max(1,Math.floor(r));let d=[],D=[],n=[],P=[],f=e/2,h=Math.PI/2*U,L=e,s=2*h+L,B=i*2+r,b=t+1,c=new j,H=new j;for(let p=0;p<=B;p++){let C=0,X=0,F=0,J=0;if(p<=i){let M=p/i,I=M*Math.PI/2;X=-f-U*Math.cos(I),F=U*Math.sin(I),J=-U*Math.cos(I),C=M*h}else if(p<=i+r){let M=(p-i)/r;X=-f+M*e,F=U,J=0,C=h+M*L}else{let M=(p-i-r)/i,I=M*Math.PI/2;X=f+U*Math.sin(I),F=U*Math.cos(I),J=U*Math.sin(I),C=h+L+M*h}let $=Math.max(0,Math.min(1,C/s)),A=0;p===0?A=-.5/t:p===B&&(A=.5/t);for(let M=0;M<=t;M++){let I=M/t,K=I*Math.PI*2,m=Math.sin(K),S=Math.cos(K);H.x=-F*S,H.y=X,H.z=F*m,D.push(H.x,H.y,H.z),c.set(-F*S,J,F*m),c.normalize(),n.push(c.x,c.y,c.z),P.push(I+A,$)}if(p>0){let M=(p-1)*b;for(let I=0;I<t;I++){let K=M+I,m=M+I+1,S=p*b+I,g=p*b+I+1;d.push(K,m,S),d.push(m,g,S)}}}this.setIndex(d),this.setAttribute("position",new De(D,3)),this.setAttribute("normal",new De(n,3)),this.setAttribute("uv",new De(P,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new a(U.radius,U.height,U.capSegments,U.radialSegments,U.heightSegments)}},ma=class a extends Se{constructor(U=1,e=32,i=0,t=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:U,segments:e,thetaStart:i,thetaLength:t},e=Math.max(3,e);let r=[],d=[],D=[],n=[],P=new j,f=new DU;d.push(0,0,0),D.push(0,0,1),n.push(.5,.5);for(let h=0,L=3;h<=e;h++,L+=3){let s=i+h/e*t;P.x=U*Math.cos(s),P.y=U*Math.sin(s),d.push(P.x,P.y,P.z),D.push(0,0,1),f.x=(d[L]/U+1)/2,f.y=(d[L+1]/U+1)/2,n.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(D,3)),this.setAttribute("uv",new De(n,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new a(U.radius,U.segments,U.thetaStart,U.thetaLength)}},xe=class a extends Se{constructor(U=1,e=1,i=1,t=32,r=1,d=!1,D=0,n=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:U,radiusBottom:e,height:i,radialSegments:t,heightSegments:r,openEnded:d,thetaStart:D,thetaLength:n};let P=this;t=Math.floor(t),r=Math.floor(r);let f=[],h=[],L=[],s=[],B=0,b=[],c=i/2,H=0;p(),d===!1&&(U>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(L,3)),this.setAttribute("uv",new De(s,2));function p(){let X=new j,F=new j,J=0,$=(e-U)/i;for(let A=0;A<=r;A++){let M=[],I=A/r,K=I*(e-U)+U;for(let m=0;m<=t;m++){let S=m/t,g=S*n+D,z=Math.sin(g),Y=Math.cos(g);F.x=K*z,F.y=-I*i+c,F.z=K*Y,h.push(F.x,F.y,F.z),X.set(z,$,Y).normalize(),L.push(X.x,X.y,X.z),s.push(S,1-I),M.push(B++)}b.push(M)}for(let A=0;A<t;A++)for(let M=0;M<r;M++){let I=b[M][A],K=b[M+1][A],m=b[M+1][A+1],S=b[M][A+1];(U>0||M!==0)&&(f.push(I,K,S),J+=3),(e>0||M!==r-1)&&(f.push(K,m,S),J+=3)}P.addGroup(H,J,0),H+=J}function C(X){let F=B,J=new DU,$=new j,A=0,M=X===!0?U:e,I=X===!0?1:-1;for(let m=1;m<=t;m++)h.push(0,c*I,0),L.push(0,I,0),s.push(.5,.5),B++;let K=B;for(let m=0;m<=t;m++){let g=m/t*n+D,z=Math.cos(g),Y=Math.sin(g);$.x=M*Y,$.y=c*I,$.z=M*z,h.push($.x,$.y,$.z),L.push(0,I,0),J.x=z*.5+.5,J.y=Y*.5*I+.5,s.push(J.x,J.y),B++}for(let m=0;m<t;m++){let S=F+m,g=K+m;X===!0?f.push(g,g+1,S):f.push(g+1,g,S),A+=3}P.addGroup(H,A,X===!0?1:2),H+=A}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new a(U.radiusTop,U.radiusBottom,U.height,U.radialSegments,U.heightSegments,U.openEnded,U.thetaStart,U.thetaLength)}},ta=class a extends xe{constructor(U=1,e=1,i=32,t=1,r=!1,d=0,D=Math.PI*2){super(0,U,e,i,t,r,d,D),this.type="ConeGeometry",this.parameters={radius:U,height:e,radialSegments:i,heightSegments:t,openEnded:r,thetaStart:d,thetaLength:D}}static fromJSON(U){return new a(U.radius,U.height,U.radialSegments,U.heightSegments,U.openEnded,U.thetaStart,U.thetaLength)}};var Ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(U,e){let i=this.getUtoTmapping(U);return this.getPoint(i,e)}getPoints(U=5){let e=[];for(let i=0;i<=U;i++)e.push(this.getPoint(i/U));return e}getSpacedPoints(U=5){let e=[];for(let i=0;i<=U;i++)e.push(this.getPointAt(i/U));return e}getLength(){let U=this.getLengths();return U[U.length-1]}getLengths(U=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===U+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,t=this.getPoint(0),r=0;e.push(0);for(let d=1;d<=U;d++)i=this.getPoint(d/U),r+=i.distanceTo(t),e.push(r),t=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(U,e=null){let i=this.getLengths(),t=0,r=i.length,d;e?d=e:d=U*i[r-1];let D=0,n=r-1,P;for(;D<=n;)if(t=Math.floor(D+(n-D)/2),P=i[t]-d,P<0)D=t+1;else if(P>0)n=t-1;else{n=t;break}if(t=n,i[t]===d)return t/(r-1);let f=i[t],L=i[t+1]-f,s=(d-f)/L;return(t+s)/(r-1)}getTangent(U,e){let t=U-1e-4,r=U+1e-4;t<0&&(t=0),r>1&&(r=1);let d=this.getPoint(t),D=this.getPoint(r),n=e||(d.isVector2?new DU:new j);return n.copy(D).sub(d).normalize(),n}getTangentAt(U,e){let i=this.getUtoTmapping(U);return this.getTangent(i,e)}computeFrenetFrames(U,e=!1){let i=new j,t=[],r=[],d=[],D=new j,n=new Ie;for(let s=0;s<=U;s++){let B=s/U;t[s]=this.getTangentAt(B,new j)}r[0]=new j,d[0]=new j;let P=Number.MAX_VALUE,f=Math.abs(t[0].x),h=Math.abs(t[0].y),L=Math.abs(t[0].z);f<=P&&(P=f,i.set(1,0,0)),h<=P&&(P=h,i.set(0,1,0)),L<=P&&i.set(0,0,1),D.crossVectors(t[0],i).normalize(),r[0].crossVectors(t[0],D),d[0].crossVectors(t[0],r[0]);for(let s=1;s<=U;s++){if(r[s]=r[s-1].clone(),d[s]=d[s-1].clone(),D.crossVectors(t[s-1],t[s]),D.length()>Number.EPSILON){D.normalize();let B=Math.acos(ce(t[s-1].dot(t[s]),-1,1));r[s].applyMatrix4(n.makeRotationAxis(D,B))}d[s].crossVectors(t[s],r[s])}if(e===!0){let s=Math.acos(ce(r[0].dot(r[U]),-1,1));s/=U,t[0].dot(D.crossVectors(r[0],r[U]))>0&&(s=-s);for(let B=1;B<=U;B++)r[B].applyMatrix4(n.makeRotationAxis(t[B],s*B)),d[B].crossVectors(t[B],r[B])}return{tangents:t,normals:r,binormals:d}}clone(){return new this.constructor().copy(this)}copy(U){return this.arcLengthDivisions=U.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let U={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return U.arcLengthDivisions=this.arcLengthDivisions,U.type=this.type,U}fromJSON(U){return this.arcLengthDivisions=U.arcLengthDivisions,this.cacheArcLengths=null,this}},G0=class extends Ji{constructor(U=0,e=0,i=1,t=1,r=0,d=Math.PI*2,D=!1,n=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=U,this.aY=e,this.xRadius=i,this.yRadius=t,this.aStartAngle=r,this.aEndAngle=d,this.aClockwise=D,this.aRotation=n}getPoint(U,e=new DU){let i=e,t=Math.PI*2,r=this.aEndAngle-this.aStartAngle,d=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=t;for(;r>t;)r-=t;r<Number.EPSILON&&(d?r=0:r=t),this.aClockwise===!0&&!d&&(r===t?r=-t:r=r-t);let D=this.aStartAngle+U*r,n=this.aX+this.xRadius*Math.cos(D),P=this.aY+this.yRadius*Math.sin(D);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),L=n-this.aX,s=P-this.aY;n=L*f-s*h+this.aX,P=L*h+s*f+this.aY}return i.set(n,P)}copy(U){return super.copy(U),this.aX=U.aX,this.aY=U.aY,this.xRadius=U.xRadius,this.yRadius=U.yRadius,this.aStartAngle=U.aStartAngle,this.aEndAngle=U.aEndAngle,this.aClockwise=U.aClockwise,this.aRotation=U.aRotation,this}toJSON(){let U=super.toJSON();return U.aX=this.aX,U.aY=this.aY,U.xRadius=this.xRadius,U.yRadius=this.yRadius,U.aStartAngle=this.aStartAngle,U.aEndAngle=this.aEndAngle,U.aClockwise=this.aClockwise,U.aRotation=this.aRotation,U}fromJSON(U){return super.fromJSON(U),this.aX=U.aX,this.aY=U.aY,this.xRadius=U.xRadius,this.yRadius=U.yRadius,this.aStartAngle=U.aStartAngle,this.aEndAngle=U.aEndAngle,this.aClockwise=U.aClockwise,this.aRotation=U.aRotation,this}},Kd=class extends G0{constructor(U,e,i,t,r,d){super(U,e,i,i,t,r,d),this.isArcCurve=!0,this.type="ArcCurve"}};function hP(){let a=0,U=0,e=0,i=0;function t(r,d,D,n){a=r,U=D,e=-3*r+3*d-2*D-n,i=2*r-2*d+D+n}return{initCatmullRom:function(r,d,D,n,P){t(d,D,P*(D-r),P*(n-d))},initNonuniformCatmullRom:function(r,d,D,n,P,f,h){let L=(d-r)/P-(D-r)/(P+f)+(D-d)/f,s=(D-d)/f-(n-d)/(f+h)+(n-D)/h;L*=f,s*=f,t(d,D,L,s)},calc:function(r){let d=r*r,D=d*r;return a+U*r+e*d+i*D}}}var Xf=new j,Af=new j,Fn=new hP,In=new hP,Qn=new hP,z0=class extends Ji{constructor(U=[],e=!1,i="centripetal",t=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=U,this.closed=e,this.curveType=i,this.tension=t}getPoint(U,e=new j){let i=e,t=this.points,r=t.length,d=(r-(this.closed?0:1))*U,D=Math.floor(d),n=d-D;this.closed?D+=D>0?0:(Math.floor(Math.abs(D)/r)+1)*r:n===0&&D===r-1&&(D=r-2,n=1);let P,f;this.closed||D>0?P=t[(D-1)%r]:(Af.subVectors(t[0],t[1]).add(t[0]),P=Af);let h=t[D%r],L=t[(D+1)%r];if(this.closed||D+2<r?f=t[(D+2)%r]:(Xf.subVectors(t[r-1],t[r-2]).add(t[r-1]),f=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let s=this.curveType==="chordal"?.5:.25,B=Math.pow(P.distanceToSquared(h),s),b=Math.pow(h.distanceToSquared(L),s),c=Math.pow(L.distanceToSquared(f),s);b<1e-4&&(b=1),B<1e-4&&(B=b),c<1e-4&&(c=b),Fn.initNonuniformCatmullRom(P.x,h.x,L.x,f.x,B,b,c),In.initNonuniformCatmullRom(P.y,h.y,L.y,f.y,B,b,c),Qn.initNonuniformCatmullRom(P.z,h.z,L.z,f.z,B,b,c)}else this.curveType==="catmullrom"&&(Fn.initCatmullRom(P.x,h.x,L.x,f.x,this.tension),In.initCatmullRom(P.y,h.y,L.y,f.y,this.tension),Qn.initCatmullRom(P.z,h.z,L.z,f.z,this.tension));return i.set(Fn.calc(n),In.calc(n),Qn.calc(n)),i}copy(U){super.copy(U),this.points=[];for(let e=0,i=U.points.length;e<i;e++){let t=U.points[e];this.points.push(t.clone())}return this.closed=U.closed,this.curveType=U.curveType,this.tension=U.tension,this}toJSON(){let U=super.toJSON();U.points=[];for(let e=0,i=this.points.length;e<i;e++){let t=this.points[e];U.points.push(t.toArray())}return U.closed=this.closed,U.curveType=this.curveType,U.tension=this.tension,U}fromJSON(U){super.fromJSON(U),this.points=[];for(let e=0,i=U.points.length;e<i;e++){let t=U.points[e];this.points.push(new j().fromArray(t))}return this.closed=U.closed,this.curveType=U.curveType,this.tension=U.tension,this}};function Jf(a,U,e,i,t){let r=(i-U)*.5,d=(t-e)*.5,D=a*a,n=a*D;return(2*e-2*i+r+d)*n+(-3*e+3*i-2*r-d)*D+r*a+e}function H1(a,U){let e=1-a;return e*e*U}function $1(a,U){return 2*(1-a)*a*U}function B1(a,U){return a*a*U}function lt(a,U,e,i){return H1(a,U)+$1(a,e)+B1(a,i)}function b1(a,U){let e=1-a;return e*e*e*U}function T1(a,U){let e=1-a;return 3*e*e*a*U}function R1(a,U){return 3*(1-a)*a*a*U}function p1(a,U){return a*a*a*U}function Ft(a,U,e,i,t){return b1(a,U)+T1(a,e)+R1(a,i)+p1(a,t)}var vt=class extends Ji{constructor(U=new DU,e=new DU,i=new DU,t=new DU){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=U,this.v1=e,this.v2=i,this.v3=t}getPoint(U,e=new DU){let i=e,t=this.v0,r=this.v1,d=this.v2,D=this.v3;return i.set(Ft(U,t.x,r.x,d.x,D.x),Ft(U,t.y,r.y,d.y,D.y)),i}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this.v3.copy(U.v3),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U.v3=this.v3.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this.v3.fromArray(U.v3),this}},Zd=class extends Ji{constructor(U=new j,e=new j,i=new j,t=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=U,this.v1=e,this.v2=i,this.v3=t}getPoint(U,e=new j){let i=e,t=this.v0,r=this.v1,d=this.v2,D=this.v3;return i.set(Ft(U,t.x,r.x,d.x,D.x),Ft(U,t.y,r.y,d.y,D.y),Ft(U,t.z,r.z,d.z,D.z)),i}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this.v3.copy(U.v3),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U.v3=this.v3.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this.v3.fromArray(U.v3),this}},yt=class extends Ji{constructor(U=new DU,e=new DU){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=U,this.v2=e}getPoint(U,e=new DU){let i=e;return U===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(U).add(this.v1)),i}getPointAt(U,e){return this.getPoint(U,e)}getTangent(U,e=new DU){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(U,e){return this.getTangent(U,e)}copy(U){return super.copy(U),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},Yd=class extends Ji{constructor(U=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=U,this.v2=e}getPoint(U,e=new j){let i=e;return U===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(U).add(this.v1)),i}getPointAt(U,e){return this.getPoint(U,e)}getTangent(U,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(U,e){return this.getTangent(U,e)}copy(U){return super.copy(U),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},Gt=class extends Ji{constructor(U=new DU,e=new DU,i=new DU){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=U,this.v1=e,this.v2=i}getPoint(U,e=new DU){let i=e,t=this.v0,r=this.v1,d=this.v2;return i.set(lt(U,t.x,r.x,d.x),lt(U,t.y,r.y,d.y)),i}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},zt=class extends Ji{constructor(U=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=U,this.v1=e,this.v2=i}getPoint(U,e=new j){let i=e,t=this.v0,r=this.v1,d=this.v2;return i.set(lt(U,t.x,r.x,d.x),lt(U,t.y,r.y,d.y),lt(U,t.z,r.z,d.z)),i}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},Ot=class extends Ji{constructor(U=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=U}getPoint(U,e=new DU){let i=e,t=this.points,r=(t.length-1)*U,d=Math.floor(r),D=r-d,n=t[d===0?d:d-1],P=t[d],f=t[d>t.length-2?t.length-1:d+1],h=t[d>t.length-3?t.length-1:d+2];return i.set(Jf(D,n.x,P.x,f.x,h.x),Jf(D,n.y,P.y,f.y,h.y)),i}copy(U){super.copy(U),this.points=[];for(let e=0,i=U.points.length;e<i;e++){let t=U.points[e];this.points.push(t.clone())}return this}toJSON(){let U=super.toJSON();U.points=[];for(let e=0,i=this.points.length;e<i;e++){let t=this.points[e];U.points.push(t.toArray())}return U}fromJSON(U){super.fromJSON(U),this.points=[];for(let e=0,i=U.points.length;e<i;e++){let t=U.points[e];this.points.push(new DU().fromArray(t))}return this}},md=Object.freeze({__proto__:null,ArcCurve:Kd,CatmullRomCurve3:z0,CubicBezierCurve:vt,CubicBezierCurve3:Zd,EllipseCurve:G0,LineCurve:yt,LineCurve3:Yd,QuadraticBezierCurve:Gt,QuadraticBezierCurve3:zt,SplineCurve:Ot}),qd=class extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(U){this.curves.push(U)}closePath(){let U=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!U.equals(e)){let i=U.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new md[i](e,U))}return this}getPoint(U,e){let i=U*this.getLength(),t=this.getCurveLengths(),r=0;for(;r<t.length;){if(t[r]>=i){let d=t[r]-i,D=this.curves[r],n=D.getLength(),P=n===0?0:1-d/n;return D.getPointAt(P,e)}r++}return null}getLength(){let U=this.getCurveLengths();return U[U.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let U=[],e=0;for(let i=0,t=this.curves.length;i<t;i++)e+=this.curves[i].getLength(),U.push(e);return this.cacheLengths=U,U}getSpacedPoints(U=40){let e=[];for(let i=0;i<=U;i++)e.push(this.getPoint(i/U));return this.autoClose&&e.push(e[0]),e}getPoints(U=12){let e=[],i;for(let t=0,r=this.curves;t<r.length;t++){let d=r[t],D=d.isEllipseCurve?U*2:d.isLineCurve||d.isLineCurve3?1:d.isSplineCurve?U*d.points.length:U,n=d.getPoints(D);for(let P=0;P<n.length;P++){let f=n[P];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(U){super.copy(U),this.curves=[];for(let e=0,i=U.curves.length;e<i;e++){let t=U.curves[e];this.curves.push(t.clone())}return this.autoClose=U.autoClose,this.cacheLengths=null,this}toJSON(){let U=super.toJSON();U.autoClose=this.autoClose,U.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let t=this.curves[e];U.curves.push(t.toJSON())}return U}fromJSON(U){super.fromJSON(U),this.autoClose=U.autoClose,this.curves=[];for(let e=0,i=U.curves.length;e<i;e++){let t=U.curves[e];this.curves.push(new md[t.type]().fromJSON(t))}return this.cacheLengths=null,this}},Wt=class extends qd{constructor(U){super(),this.type="Path",this.currentPoint=new DU,U&&this.setFromPoints(U)}setFromPoints(U){this.moveTo(U[0].x,U[0].y);for(let e=1,i=U.length;e<i;e++)this.lineTo(U[e].x,U[e].y);return this}moveTo(U,e){return this.currentPoint.set(U,e),this}lineTo(U,e){let i=new yt(this.currentPoint.clone(),new DU(U,e));return this.curves.push(i),this.currentPoint.set(U,e),this}quadraticCurveTo(U,e,i,t){let r=new Gt(this.currentPoint.clone(),new DU(U,e),new DU(i,t));return this.curves.push(r),this.currentPoint.set(i,t),this}bezierCurveTo(U,e,i,t,r,d){let D=new vt(this.currentPoint.clone(),new DU(U,e),new DU(i,t),new DU(r,d));return this.curves.push(D),this.currentPoint.set(r,d),this}splineThru(U){let e=[this.currentPoint.clone()].concat(U),i=new Ot(e);return this.curves.push(i),this.currentPoint.copy(U[U.length-1]),this}arc(U,e,i,t,r,d){let D=this.currentPoint.x,n=this.currentPoint.y;return this.absarc(U+D,e+n,i,t,r,d),this}absarc(U,e,i,t,r,d){return this.absellipse(U,e,i,i,t,r,d),this}ellipse(U,e,i,t,r,d,D,n){let P=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(U+P,e+f,i,t,r,d,D,n),this}absellipse(U,e,i,t,r,d,D,n){let P=new G0(U,e,i,t,r,d,D,n);if(this.curves.length>0){let h=P.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(P);let f=P.getPoint(1);return this.currentPoint.copy(f),this}copy(U){return super.copy(U),this.currentPoint.copy(U.currentPoint),this}toJSON(){let U=super.toJSON();return U.currentPoint=this.currentPoint.toArray(),U}fromJSON(U){return super.fromJSON(U),this.currentPoint.fromArray(U.currentPoint),this}},d0=class extends Wt{constructor(U){super(U),this.uuid=la(),this.type="Shape",this.holes=[]}getPointsHoles(U){let e=[];for(let i=0,t=this.holes.length;i<t;i++)e[i]=this.holes[i].getPoints(U);return e}extractPoints(U){return{shape:this.getPoints(U),holes:this.getPointsHoles(U)}}copy(U){super.copy(U),this.holes=[];for(let e=0,i=U.holes.length;e<i;e++){let t=U.holes[e];this.holes.push(t.clone())}return this}toJSON(){let U=super.toJSON();U.uuid=this.uuid,U.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let t=this.holes[e];U.holes.push(t.toJSON())}return U}fromJSON(U){super.fromJSON(U),this.uuid=U.uuid,this.holes=[];for(let e=0,i=U.holes.length;e<i;e++){let t=U.holes[e];this.holes.push(new Wt().fromJSON(t))}return this}};function X1(a,U,e=2){let i=U&&U.length,t=i?U[0]*e:a.length,r=bL(a,0,t,e,!0),d=[];if(!r||r.next===r.prev)return d;let D,n,P;if(i&&(r=F1(a,U,r,e)),a.length>80*e){D=a[0],n=a[1];let f=D,h=n;for(let L=e;L<t;L+=e){let s=a[L],B=a[L+1];s<D&&(D=s),B<n&&(n=B),s>f&&(f=s),B>h&&(h=B)}P=Math.max(f-D,h-n),P=P!==0?32767/P:0}return _t(r,d,e,D,n,P,0),d}function bL(a,U,e,i,t){let r;if(t===Z1(a,U,e,i)>0)for(let d=U;d<e;d+=i)r=Cf(d/i|0,a[d],a[d+1],r);else for(let d=e-i;d>=U;d-=i)r=Cf(d/i|0,a[d],a[d+1],r);return r&&O0(r,r.next)&&(Ur(r),r=r.next),r}function D0(a,U){if(!a)return a;U||(U=a);let e=a,i;do if(i=!1,!e.steiner&&(O0(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Ur(e),e=U=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==U);return U}function _t(a,U,e,i,t,r,d){if(!a)return;!d&&r&&j1(a,i,t,r);let D=a;for(;a.prev!==a.next;){let n=a.prev,P=a.next;if(r?J1(a,i,t,r):A1(a)){U.push(n.i,a.i,P.i),Ur(a),a=P.next,D=P.next;continue}if(a=P,a===D){d?d===1?(a=C1(D0(a),U),_t(a,U,e,i,t,r,2)):d===2&&l1(a,U,e,i,t,r):_t(D0(a),U,e,i,t,r,1);break}}}function A1(a){let U=a.prev,e=a,i=a.next;if(Ke(U,e,i)>=0)return!1;let t=U.x,r=e.x,d=i.x,D=U.y,n=e.y,P=i.y,f=Math.min(t,r,d),h=Math.min(D,n,P),L=Math.max(t,r,d),s=Math.max(D,n,P),B=i.next;for(;B!==U;){if(B.x>=f&&B.x<=L&&B.y>=h&&B.y<=s&&At(t,D,r,n,d,P,B.x,B.y)&&Ke(B.prev,B,B.next)>=0)return!1;B=B.next}return!0}function J1(a,U,e,i){let t=a.prev,r=a,d=a.next;if(Ke(t,r,d)>=0)return!1;let D=t.x,n=r.x,P=d.x,f=t.y,h=r.y,L=d.y,s=Math.min(D,n,P),B=Math.min(f,h,L),b=Math.max(D,n,P),c=Math.max(f,h,L),H=Vn(s,B,U,e,i),p=Vn(b,c,U,e,i),C=a.prevZ,X=a.nextZ;for(;C&&C.z>=H&&X&&X.z<=p;){if(C.x>=s&&C.x<=b&&C.y>=B&&C.y<=c&&C!==t&&C!==d&&At(D,f,n,h,P,L,C.x,C.y)&&Ke(C.prev,C,C.next)>=0||(C=C.prevZ,X.x>=s&&X.x<=b&&X.y>=B&&X.y<=c&&X!==t&&X!==d&&At(D,f,n,h,P,L,X.x,X.y)&&Ke(X.prev,X,X.next)>=0))return!1;X=X.nextZ}for(;C&&C.z>=H;){if(C.x>=s&&C.x<=b&&C.y>=B&&C.y<=c&&C!==t&&C!==d&&At(D,f,n,h,P,L,C.x,C.y)&&Ke(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;X&&X.z<=p;){if(X.x>=s&&X.x<=b&&X.y>=B&&X.y<=c&&X!==t&&X!==d&&At(D,f,n,h,P,L,X.x,X.y)&&Ke(X.prev,X,X.next)>=0)return!1;X=X.nextZ}return!0}function C1(a,U){let e=a;do{let i=e.prev,t=e.next.next;!O0(i,t)&&RL(i,e,e.next,t)&&wt(i,t)&&wt(t,i)&&(U.push(i.i,e.i,t.i),Ur(e),Ur(e.next),e=a=t),e=e.next}while(e!==a);return D0(e)}function l1(a,U,e,i,t,r){let d=a;do{let D=d.next.next;for(;D!==d.prev;){if(d.i!==D.i&&o1(d,D)){let n=pL(d,D);d=D0(d,d.next),n=D0(n,n.next),_t(d,U,e,i,t,r,0),_t(n,U,e,i,t,r,0);return}D=D.next}d=d.next}while(d!==a)}function F1(a,U,e,i){let t=[];for(let r=0,d=U.length;r<d;r++){let D=U[r]*i,n=r<d-1?U[r+1]*i:a.length,P=bL(a,D,n,i,!1);P===P.next&&(P.steiner=!0),t.push(M1(P))}t.sort(I1);for(let r=0;r<t.length;r++)e=Q1(t[r],e);return e}function I1(a,U){let e=a.x-U.x;if(e===0&&(e=a.y-U.y,e===0)){let i=(a.next.y-a.y)/(a.next.x-a.x),t=(U.next.y-U.y)/(U.next.x-U.x);e=i-t}return e}function Q1(a,U){let e=E1(a,U);if(!e)return U;let i=pL(e,a);return D0(i,i.next),D0(e,e.next)}function E1(a,U){let e=U,i=a.x,t=a.y,r=-1/0,d;if(O0(a,e))return e;do{if(O0(a,e.next))return e.next;if(t<=e.y&&t>=e.next.y&&e.next.y!==e.y){let h=e.x+(t-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,d=e.x<e.next.x?e:e.next,h===i))return d}e=e.next}while(e!==U);if(!d)return null;let D=d,n=d.x,P=d.y,f=1/0;e=d;do{if(i>=e.x&&e.x>=n&&i!==e.x&&TL(t<P?i:r,t,n,P,t<P?r:i,t,e.x,e.y)){let h=Math.abs(t-e.y)/(i-e.x);wt(e,a)&&(h<f||h===f&&(e.x>d.x||e.x===d.x&&S1(d,e)))&&(d=e,f=h)}e=e.next}while(e!==D);return d}function S1(a,U){return Ke(a.prev,a,U.prev)<0&&Ke(U.next,a,a.next)<0}function j1(a,U,e,i){let t=a;do t.z===0&&(t.z=Vn(t.x,t.y,U,e,i)),t.prevZ=t.prev,t.nextZ=t.next,t=t.next;while(t!==a);t.prevZ.nextZ=null,t.prevZ=null,u1(t)}function u1(a){let U,e=1;do{let i=a,t;a=null;let r=null;for(U=0;i;){U++;let d=i,D=0;for(let P=0;P<e&&(D++,d=d.nextZ,!!d);P++);let n=e;for(;D>0||n>0&&d;)D!==0&&(n===0||!d||i.z<=d.z)?(t=i,i=i.nextZ,D--):(t=d,d=d.nextZ,n--),r?r.nextZ=t:a=t,t.prevZ=r,r=t;i=d}r.nextZ=null,e*=2}while(U>1);return a}function Vn(a,U,e,i,t){return a=(a-e)*t|0,U=(U-i)*t|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,U=(U|U<<8)&16711935,U=(U|U<<4)&252645135,U=(U|U<<2)&858993459,U=(U|U<<1)&1431655765,a|U<<1}function M1(a){let U=a,e=a;do(U.x<e.x||U.x===e.x&&U.y<e.y)&&(e=U),U=U.next;while(U!==a);return e}function TL(a,U,e,i,t,r,d,D){return(t-d)*(U-D)>=(a-d)*(r-D)&&(a-d)*(i-D)>=(e-d)*(U-D)&&(e-d)*(r-D)>=(t-d)*(i-D)}function At(a,U,e,i,t,r,d,D){return!(a===d&&U===D)&&TL(a,U,e,i,t,r,d,D)}function o1(a,U){return a.next.i!==U.i&&a.prev.i!==U.i&&!V1(a,U)&&(wt(a,U)&&wt(U,a)&&K1(a,U)&&(Ke(a.prev,a,U.prev)||Ke(a,U.prev,U))||O0(a,U)&&Ke(a.prev,a,a.next)>0&&Ke(U.prev,U,U.next)>0)}function Ke(a,U,e){return(U.y-a.y)*(e.x-U.x)-(U.x-a.x)*(e.y-U.y)}function O0(a,U){return a.x===U.x&&a.y===U.y}function RL(a,U,e,i){let t=$d(Ke(a,U,e)),r=$d(Ke(a,U,i)),d=$d(Ke(e,i,a)),D=$d(Ke(e,i,U));return!!(t!==r&&d!==D||t===0&&Hd(a,e,U)||r===0&&Hd(a,i,U)||d===0&&Hd(e,a,i)||D===0&&Hd(e,U,i))}function Hd(a,U,e){return U.x<=Math.max(a.x,e.x)&&U.x>=Math.min(a.x,e.x)&&U.y<=Math.max(a.y,e.y)&&U.y>=Math.min(a.y,e.y)}function $d(a){return a>0?1:a<0?-1:0}function V1(a,U){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==U.i&&e.next.i!==U.i&&RL(e,e.next,a,U))return!0;e=e.next}while(e!==a);return!1}function wt(a,U){return Ke(a.prev,a,a.next)<0?Ke(a,U,a.next)>=0&&Ke(a,a.prev,U)>=0:Ke(a,U,a.prev)<0||Ke(a,a.next,U)<0}function K1(a,U){let e=a,i=!1,t=(a.x+U.x)/2,r=(a.y+U.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&t<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==a);return i}function pL(a,U){let e=Kn(a.i,a.x,a.y),i=Kn(U.i,U.x,U.y),t=a.next,r=U.prev;return a.next=U,U.prev=a,e.next=t,t.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Cf(a,U,e,i){let t=Kn(a,U,e);return i?(t.next=i.next,t.prev=i,i.next.prev=t,i.next=t):(t.prev=t,t.next=t),t}function Ur(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function Kn(a,U,e){return{i:a,x:U,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Z1(a,U,e,i){let t=0;for(let r=U,d=e-i;r<e;r+=i)t+=(a[d]-a[r])*(a[r+1]+a[d+1]),d=r;return t}var Zn=class{static triangulate(U,e,i=2){return X1(U,e,i)}},i0=class a{static area(U){let e=U.length,i=0;for(let t=e-1,r=0;r<e;t=r++)i+=U[t].x*U[r].y-U[r].x*U[t].y;return i*.5}static isClockWise(U){return a.area(U)<0}static triangulateShape(U,e){let i=[],t=[],r=[];lf(U),Ff(i,U);let d=U.length;e.forEach(lf);for(let n=0;n<e.length;n++)t.push(d),d+=e[n].length,Ff(i,e[n]);let D=Zn.triangulate(i,t);for(let n=0;n<D.length;n+=3)r.push(D.slice(n,n+3));return r}};function lf(a){let U=a.length;U>2&&a[U-1].equals(a[0])&&a.pop()}function Ff(a,U){for(let e=0;e<U.length;e++)a.push(U[e].x),a.push(U[e].y)}var W0=class a extends Se{constructor(U=new d0([new DU(.5,.5),new DU(-.5,.5),new DU(-.5,-.5),new DU(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:U,options:e},U=Array.isArray(U)?U:[U];let i=this,t=[],r=[];for(let D=0,n=U.length;D<n;D++){let P=U[D];d(P)}this.setAttribute("position",new De(t,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals();function d(D){let n=[],P=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,L=e.bevelEnabled!==void 0?e.bevelEnabled:!0,s=e.bevelThickness!==void 0?e.bevelThickness:.2,B=e.bevelSize!==void 0?e.bevelSize:s-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,c=e.bevelSegments!==void 0?e.bevelSegments:3,H=e.extrudePath,p=e.UVGenerator!==void 0?e.UVGenerator:Y1,C,X=!1,F,J,$,A;if(H){C=H.getSpacedPoints(f),X=!0,L=!1;let dU=H.isCatmullRomCurve3?H.closed:!1;F=H.computeFrenetFrames(f,dU),J=new j,$=new j,A=new j}L||(c=0,s=0,B=0,b=0);let M=D.extractPoints(P),I=M.shape,K=M.holes;!i0.isClockWise(I)&&(I=I.reverse());for(let dU=0,XU=K.length;dU<XU;dU++){let RU=K[dU];i0.isClockWise(RU)&&(K[dU]=RU.reverse())}function S(dU){let RU=10000000000000001e-36,VU=dU[0];for(let lU=1;lU<=dU.length;lU++){let OU=lU%dU.length,YU=dU[OU],de=YU.x-VU.x,Pe=YU.y-VU.y,He=de*de+Pe*Pe,o=Math.max(Math.abs(YU.x),Math.abs(YU.y),Math.abs(VU.x),Math.abs(VU.y)),je=RU*o*o;if(He<=je){dU.splice(OU,1),lU--;continue}VU=YU}}S(I),K.forEach(S);let g=K.length,z=I;for(let dU=0;dU<g;dU++){let XU=K[dU];I=I.concat(XU)}function Y(dU,XU,RU){return XU||ie("ExtrudeGeometry: vec does not exist"),dU.clone().addScaledVector(XU,RU)}let u=I.length;function E(dU,XU,RU){let VU,lU,OU,YU=dU.x-XU.x,de=dU.y-XU.y,Pe=RU.x-dU.x,He=RU.y-dU.y,o=YU*YU+de*de,je=YU*He-de*Pe;if(Math.abs(je)>Number.EPSILON){let se=Math.sqrt(o),Je=Math.sqrt(Pe*Pe+He*He),AU=XU.x-de/se,Qe=XU.y+YU/se,WU=RU.x-He/Je,wU=RU.y+Pe/Je,l=((WU-AU)*He-(wU-Qe)*Pe)/(YU*He-de*Pe);VU=AU+YU*l-dU.x,lU=Qe+de*l-dU.y;let T=VU*VU+lU*lU;if(T<=2)return new DU(VU,lU);OU=Math.sqrt(T/2)}else{let se=!1;YU>Number.EPSILON?Pe>Number.EPSILON&&(se=!0):YU<-Number.EPSILON?Pe<-Number.EPSILON&&(se=!0):Math.sign(de)===Math.sign(He)&&(se=!0),se?(VU=-de,lU=YU,OU=Math.sqrt(o)):(VU=YU,lU=de,OU=Math.sqrt(o/2))}return new DU(VU/OU,lU/OU)}let q=[];for(let dU=0,XU=z.length,RU=XU-1,VU=dU+1;dU<XU;dU++,RU++,VU++)RU===XU&&(RU=0),VU===XU&&(VU=0),q[dU]=E(z[dU],z[RU],z[VU]);let UU=[],hU,jU=q.concat();for(let dU=0,XU=g;dU<XU;dU++){let RU=K[dU];hU=[];for(let VU=0,lU=RU.length,OU=lU-1,YU=VU+1;VU<lU;VU++,OU++,YU++)OU===lU&&(OU=0),YU===lU&&(YU=0),hU[VU]=E(RU[VU],RU[OU],RU[YU]);UU.push(hU),jU=jU.concat(hU)}let vU;if(c===0)vU=i0.triangulateShape(z,K);else{let dU=[],XU=[];for(let RU=0;RU<c;RU++){let VU=RU/c,lU=s*Math.cos(VU*Math.PI/2),OU=B*Math.sin(VU*Math.PI/2)+b;for(let YU=0,de=z.length;YU<de;YU++){let Pe=Y(z[YU],q[YU],OU);kU(Pe.x,Pe.y,-lU),VU===0&&dU.push(Pe)}for(let YU=0,de=g;YU<de;YU++){let Pe=K[YU];hU=UU[YU];let He=[];for(let o=0,je=Pe.length;o<je;o++){let se=Y(Pe[o],hU[o],OU);kU(se.x,se.y,-lU),VU===0&&He.push(se)}VU===0&&XU.push(He)}}vU=i0.triangulateShape(dU,XU)}let w=vU.length,CU=B+b;for(let dU=0;dU<u;dU++){let XU=L?Y(I[dU],jU[dU],CU):I[dU];X?($.copy(F.normals[0]).multiplyScalar(XU.x),J.copy(F.binormals[0]).multiplyScalar(XU.y),A.copy(C[0]).add($).add(J),kU(A.x,A.y,A.z)):kU(XU.x,XU.y,0)}for(let dU=1;dU<=f;dU++)for(let XU=0;XU<u;XU++){let RU=L?Y(I[XU],jU[XU],CU):I[XU];X?($.copy(F.normals[dU]).multiplyScalar(RU.x),J.copy(F.binormals[dU]).multiplyScalar(RU.y),A.copy(C[dU]).add($).add(J),kU(A.x,A.y,A.z)):kU(RU.x,RU.y,h/f*dU)}for(let dU=c-1;dU>=0;dU--){let XU=dU/c,RU=s*Math.cos(XU*Math.PI/2),VU=B*Math.sin(XU*Math.PI/2)+b;for(let lU=0,OU=z.length;lU<OU;lU++){let YU=Y(z[lU],q[lU],VU);kU(YU.x,YU.y,h+RU)}for(let lU=0,OU=K.length;lU<OU;lU++){let YU=K[lU];hU=UU[lU];for(let de=0,Pe=YU.length;de<Pe;de++){let He=Y(YU[de],hU[de],VU);X?kU(He.x,He.y+C[f-1].y,C[f-1].x+RU):kU(He.x,He.y,h+RU)}}}oU(),xU();function oU(){let dU=t.length/3;if(L){let XU=0,RU=u*XU;for(let VU=0;VU<w;VU++){let lU=vU[VU];le(lU[2]+RU,lU[1]+RU,lU[0]+RU)}XU=f+c*2,RU=u*XU;for(let VU=0;VU<w;VU++){let lU=vU[VU];le(lU[0]+RU,lU[1]+RU,lU[2]+RU)}}else{for(let XU=0;XU<w;XU++){let RU=vU[XU];le(RU[2],RU[1],RU[0])}for(let XU=0;XU<w;XU++){let RU=vU[XU];le(RU[0]+u*f,RU[1]+u*f,RU[2]+u*f)}}i.addGroup(dU,t.length/3-dU,0)}function xU(){let dU=t.length/3,XU=0;IU(z,XU),XU+=z.length;for(let RU=0,VU=K.length;RU<VU;RU++){let lU=K[RU];IU(lU,XU),XU+=lU.length}i.addGroup(dU,t.length/3-dU,1)}function IU(dU,XU){let RU=dU.length;for(;--RU>=0;){let VU=RU,lU=RU-1;lU<0&&(lU=dU.length-1);for(let OU=0,YU=f+c*2;OU<YU;OU++){let de=u*OU,Pe=u*(OU+1),He=XU+VU+de,o=XU+lU+de,je=XU+lU+Pe,se=XU+VU+Pe;GU(He,o,je,se)}}}function kU(dU,XU,RU){n.push(dU),n.push(XU),n.push(RU)}function le(dU,XU,RU){re(dU),re(XU),re(RU);let VU=t.length/3,lU=p.generateTopUV(i,t,VU-3,VU-2,VU-1);Te(lU[0]),Te(lU[1]),Te(lU[2])}function GU(dU,XU,RU,VU){re(dU),re(XU),re(VU),re(XU),re(RU),re(VU);let lU=t.length/3,OU=p.generateSideWallUV(i,t,lU-6,lU-3,lU-2,lU-1);Te(OU[0]),Te(OU[1]),Te(OU[3]),Te(OU[1]),Te(OU[2]),Te(OU[3])}function re(dU){t.push(n[dU*3+0]),t.push(n[dU*3+1]),t.push(n[dU*3+2])}function Te(dU){r.push(dU.x),r.push(dU.y)}}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}toJSON(){let U=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return m1(e,i,U)}static fromJSON(U,e){let i=[];for(let r=0,d=U.shapes.length;r<d;r++){let D=e[U.shapes[r]];i.push(D)}let t=U.options.extrudePath;return t!==void 0&&(U.options.extrudePath=new md[t.type]().fromJSON(t)),new a(i,U.options)}},Y1={generateTopUV:function(a,U,e,i,t){let r=U[e*3],d=U[e*3+1],D=U[i*3],n=U[i*3+1],P=U[t*3],f=U[t*3+1];return[new DU(r,d),new DU(D,n),new DU(P,f)]},generateSideWallUV:function(a,U,e,i,t,r){let d=U[e*3],D=U[e*3+1],n=U[e*3+2],P=U[i*3],f=U[i*3+1],h=U[i*3+2],L=U[t*3],s=U[t*3+1],B=U[t*3+2],b=U[r*3],c=U[r*3+1],H=U[r*3+2];return Math.abs(D-f)<Math.abs(d-P)?[new DU(d,1-n),new DU(P,1-h),new DU(L,1-B),new DU(b,1-H)]:[new DU(D,1-n),new DU(f,1-h),new DU(s,1-B),new DU(c,1-H)]}};function m1(a,U,e){if(e.shapes=[],Array.isArray(a))for(let i=0,t=a.length;i<t;i++){let r=a[i];e.shapes.push(r.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},U),U.extrudePath!==void 0&&(e.options.extrudePath=U.extrudePath.toJSON()),e}var er=class a extends Se{constructor(U=[new DU(0,-.5),new DU(.5,0),new DU(0,.5)],e=12,i=0,t=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:U,segments:e,phiStart:i,phiLength:t},e=Math.floor(e),t=ce(t,0,Math.PI*2);let r=[],d=[],D=[],n=[],P=[],f=1/e,h=new j,L=new DU,s=new j,B=new j,b=new j,c=0,H=0;for(let p=0;p<=U.length-1;p++)switch(p){case 0:c=U[p+1].x-U[p].x,H=U[p+1].y-U[p].y,s.x=H*1,s.y=-c,s.z=H*0,b.copy(s),s.normalize(),n.push(s.x,s.y,s.z);break;case U.length-1:b.normalize(),n.push(b.x,b.y,b.z);break;default:c=U[p+1].x-U[p].x,H=U[p+1].y-U[p].y,s.x=H*1,s.y=-c,s.z=H*0,B.copy(s),s.x+=b.x,s.y+=b.y,s.z+=b.z,s.normalize(),n.push(s.x,s.y,s.z),b.copy(B)}for(let p=0;p<=e;p++){let C=i+p*f*t,X=Math.sin(C),F=Math.cos(C);for(let J=0;J<=U.length-1;J++){h.x=U[J].x*X,h.y=U[J].y,h.z=U[J].x*F,d.push(h.x,h.y,h.z),L.x=p/e,L.y=J/(U.length-1),D.push(L.x,L.y);let $=n[3*J+0]*X,A=n[3*J+1],M=n[3*J+0]*F;P.push($,A,M)}}for(let p=0;p<e;p++)for(let C=0;C<U.length-1;C++){let X=C+p*U.length,F=X,J=X+U.length,$=X+U.length+1,A=X+1;r.push(F,J,A),r.push($,A,J)}this.setIndex(r),this.setAttribute("position",new De(d,3)),this.setAttribute("uv",new De(D,2)),this.setAttribute("normal",new De(P,3))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new a(U.points,U.segments,U.phiStart,U.phiLength)}};var Xa=class a extends Se{constructor(U=1,e=1,i=1,t=1){super(),this.type="PlaneGeometry",this.parameters={width:U,height:e,widthSegments:i,heightSegments:t};let r=U/2,d=e/2,D=Math.floor(i),n=Math.floor(t),P=D+1,f=n+1,h=U/D,L=e/n,s=[],B=[],b=[],c=[];for(let H=0;H<f;H++){let p=H*L-d;for(let C=0;C<P;C++){let X=C*h-r;B.push(X,-p,0),b.push(0,0,1),c.push(C/D),c.push(1-H/n)}}for(let H=0;H<n;H++)for(let p=0;p<D;p++){let C=p+P*H,X=p+P*(H+1),F=p+1+P*(H+1),J=p+1+P*H;s.push(C,X,J),s.push(X,F,J)}this.setIndex(s),this.setAttribute("position",new De(B,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(c,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new a(U.width,U.height,U.widthSegments,U.heightSegments)}};var me=class a extends Se{constructor(U=1,e=32,i=16,t=0,r=Math.PI*2,d=0,D=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:U,widthSegments:e,heightSegments:i,phiStart:t,phiLength:r,thetaStart:d,thetaLength:D},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let n=Math.min(d+D,Math.PI),P=0,f=[],h=new j,L=new j,s=[],B=[],b=[],c=[];for(let H=0;H<=i;H++){let p=[],C=H/i,X=d+C*D,F=U*Math.cos(X),J=Math.sqrt(U*U-F*F),$=0;H===0&&d===0?$=.5/e:H===i&&n===Math.PI&&($=-.5/e);for(let A=0;A<=e;A++){let M=A/e,I=t+M*r;h.x=-J*Math.cos(I),h.y=F,h.z=J*Math.sin(I),B.push(h.x,h.y,h.z),L.copy(h).normalize(),b.push(L.x,L.y,L.z),c.push(M+$,1-C),p.push(P++)}f.push(p)}for(let H=0;H<i;H++)for(let p=0;p<e;p++){let C=f[H][p+1],X=f[H][p],F=f[H+1][p],J=f[H+1][p+1];(H!==0||d>0)&&s.push(C,X,J),(H!==i-1||n<Math.PI)&&s.push(X,F,J)}this.setIndex(s),this.setAttribute("position",new De(B,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(c,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new a(U.radius,U.widthSegments,U.heightSegments,U.phiStart,U.phiLength,U.thetaStart,U.thetaLength)}};var oi=class a extends Se{constructor(U=1,e=.4,i=12,t=48,r=Math.PI*2,d=0,D=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:U,tube:e,radialSegments:i,tubularSegments:t,arc:r,thetaStart:d,thetaLength:D},i=Math.floor(i),t=Math.floor(t);let n=[],P=[],f=[],h=[],L=new j,s=new j,B=new j;for(let b=0;b<=i;b++){let c=d+b/i*D;for(let H=0;H<=t;H++){let p=H/t*r;s.x=(U+e*Math.cos(c))*Math.cos(p),s.y=(U+e*Math.cos(c))*Math.sin(p),s.z=e*Math.sin(c),P.push(s.x,s.y,s.z),L.x=U*Math.cos(p),L.y=U*Math.sin(p),B.subVectors(s,L).normalize(),f.push(B.x,B.y,B.z),h.push(H/t),h.push(b/i)}}for(let b=1;b<=i;b++)for(let c=1;c<=t;c++){let H=(t+1)*b+c-1,p=(t+1)*(b-1)+c-1,C=(t+1)*(b-1)+c,X=(t+1)*b+c;n.push(H,p,X),n.push(p,C,X)}this.setIndex(n),this.setAttribute("position",new De(P,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(h,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new a(U.radius,U.tube,U.radialSegments,U.tubularSegments,U.arc,U.thetaStart,U.thetaLength)}};var ir=class a extends Se{constructor(U=new zt(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),e=64,i=1,t=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:U,tubularSegments:e,radius:i,radialSegments:t,closed:r};let d=U.computeFrenetFrames(e,r);this.tangents=d.tangents,this.normals=d.normals,this.binormals=d.binormals;let D=new j,n=new j,P=new DU,f=new j,h=[],L=[],s=[],B=[];b(),this.setIndex(B),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(L,3)),this.setAttribute("uv",new De(s,2));function b(){for(let C=0;C<e;C++)c(C);c(r===!1?e:0),p(),H()}function c(C){f=U.getPointAt(C/e,f);let X=d.normals[C],F=d.binormals[C];for(let J=0;J<=t;J++){let $=J/t*Math.PI*2,A=Math.sin($),M=-Math.cos($);n.x=M*X.x+A*F.x,n.y=M*X.y+A*F.y,n.z=M*X.z+A*F.z,n.normalize(),L.push(n.x,n.y,n.z),D.x=f.x+i*n.x,D.y=f.y+i*n.y,D.z=f.z+i*n.z,h.push(D.x,D.y,D.z)}}function H(){for(let C=1;C<=e;C++)for(let X=1;X<=t;X++){let F=(t+1)*(C-1)+(X-1),J=(t+1)*C+(X-1),$=(t+1)*C+X,A=(t+1)*(C-1)+X;B.push(F,J,A),B.push(J,$,A)}}function p(){for(let C=0;C<=e;C++)for(let X=0;X<=t;X++)P.x=C/e,P.y=X/t,s.push(P.x,P.y)}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals,this}toJSON(){let U=super.toJSON();return U.path=this.parameters.path.toJSON(),U}static fromJSON(U){return new a(new md[U.path.type]().fromJSON(U.path),U.tubularSegments,U.radius,U.radialSegments,U.closed)}};function c0(a){let U={};for(let e in a){U[e]={};for(let i in a[e]){let t=a[e][i];if(If(t))t.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),U[e][i]=null):U[e][i]=t.clone();else if(Array.isArray(t))if(If(t[0])){let r=[];for(let d=0,D=t.length;d<D;d++)r[d]=t[d].clone();U[e][i]=r}else U[e][i]=t.slice();else U[e][i]=t}}return U}function ni(a){let U={};for(let e=0;e<a.length;e++){let i=c0(a[e]);for(let t in i)U[t]=i[t]}return U}function If(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function q1(a){let U=[];for(let e=0;e<a.length;e++)U.push(a[e].clone());return U}function sP(a){let U=a.getRenderTarget();return U===null?a.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:pe.workingColorSpace}var Fa={clone:c0,merge:ni},g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends aa{constructor(U){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=N1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,U!==void 0&&this.setValues(U)}copy(U){return super.copy(U),this.fragmentShader=U.fragmentShader,this.vertexShader=U.vertexShader,this.uniforms=c0(U.uniforms),this.uniformsGroups=q1(U.uniformsGroups),this.defines=Object.assign({},U.defines),this.linewidth=U.linewidth,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.fog=U.fog,this.lights=U.lights,this.clipping=U.clipping,this.extensions=Object.assign({},U.extensions),this.glslVersion=U.glslVersion,this.defaultAttributeValues=Object.assign({},U.defaultAttributeValues),this.index0AttributeName=U.index0AttributeName,this.uniformsNeedUpdate=U.uniformsNeedUpdate,this}toJSON(U){let e=super.toJSON(U);e.glslVersion=this.glslVersion,e.uniforms={};for(let t in this.uniforms){let d=this.uniforms[t].value;d&&d.isTexture?e.uniforms[t]={type:"t",value:d.toJSON(U).uuid}:d&&d.isColor?e.uniforms[t]={type:"c",value:d.getHex()}:d&&d.isVector2?e.uniforms[t]={type:"v2",value:d.toArray()}:d&&d.isVector3?e.uniforms[t]={type:"v3",value:d.toArray()}:d&&d.isVector4?e.uniforms[t]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?e.uniforms[t]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?e.uniforms[t]={type:"m4",value:d.toArray()}:e.uniforms[t]={value:d}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let t in this.extensions)this.extensions[t]===!0&&(i[t]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(U,e){if(super.fromJSON(U,e),U.uniforms!==void 0)for(let i in U.uniforms){let t=U.uniforms[i];switch(this.uniforms[i]={},t.type){case"t":this.uniforms[i].value=e[t.value]||null;break;case"c":this.uniforms[i].value=new gU().setHex(t.value);break;case"v2":this.uniforms[i].value=new DU().fromArray(t.value);break;case"v3":this.uniforms[i].value=new j().fromArray(t.value);break;case"v4":this.uniforms[i].value=new ue().fromArray(t.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(t.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(t.value);break;default:this.uniforms[i].value=t.value}}if(U.defines!==void 0&&(this.defines=U.defines),U.vertexShader!==void 0&&(this.vertexShader=U.vertexShader),U.fragmentShader!==void 0&&(this.fragmentShader=U.fragmentShader),U.glslVersion!==void 0&&(this.glslVersion=U.glslVersion),U.extensions!==void 0)for(let i in U.extensions)this.extensions[i]=U.extensions[i];return U.lights!==void 0&&(this.lights=U.lights),U.clipping!==void 0&&(this.clipping=U.clipping),this}},_0=class extends ke{constructor(U){super(U),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Be=class extends aa{constructor(U){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gU(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gU(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qD,this.normalScale=new DU(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.defines={STANDARD:""},this.color.copy(U.color),this.roughness=U.roughness,this.metalness=U.metalness,this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.emissive.copy(U.emissive),this.emissiveMap=U.emissiveMap,this.emissiveIntensity=U.emissiveIntensity,this.bumpMap=U.bumpMap,this.bumpScale=U.bumpScale,this.normalMap=U.normalMap,this.normalMapType=U.normalMapType,this.normalScale.copy(U.normalScale),this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.roughnessMap=U.roughnessMap,this.metalnessMap=U.metalnessMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.envMapIntensity=U.envMapIntensity,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.flatShading=U.flatShading,this.fog=U.fog,this}},ra=class extends Be{constructor(U){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new DU(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new gU(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gU(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gU(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(U)}get anisotropy(){return this._anisotropy}set anisotropy(U){this._anisotropy>0!=U>0&&this.version++,this._anisotropy=U}get clearcoat(){return this._clearcoat}set clearcoat(U){this._clearcoat>0!=U>0&&this.version++,this._clearcoat=U}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(U){this._diffuseRoughness>0!=U>0&&this.version++,this._diffuseRoughness=U}get iridescence(){return this._iridescence}set iridescence(U){this._iridescence>0!=U>0&&this.version++,this._iridescence=U}get dispersion(){return this._dispersion}set dispersion(U){this._dispersion>0!=U>0&&this.version++,this._dispersion=U}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(U){this.ior=(1+.4*U)/(1-.4*U)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(U){this._retroreflectivity>0!=U>0&&this.version++,this._retroreflectivity=U}get sheen(){return this._sheen}set sheen(U){this._sheen>0!=U>0&&this.version++,this._sheen=U}get transmission(){return this._transmission}set transmission(U){this._transmission>0!=U>0&&this.version++,this._transmission=U}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(U){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=U[0],this.iridescenceThicknessMaximum=U[1]}copy(U){return super.copy(U),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=U.anisotropy,this.anisotropyRotation=U.anisotropyRotation,this.anisotropyMap=U.anisotropyMap,this.clearcoat=U.clearcoat,this.clearcoatMap=U.clearcoatMap,this.clearcoatRoughness=U.clearcoatRoughness,this.clearcoatRoughnessMap=U.clearcoatRoughnessMap,this.clearcoatNormalMap=U.clearcoatNormalMap,this.clearcoatNormalScale.copy(U.clearcoatNormalScale),this.diffuseRoughness=U.diffuseRoughness,this.diffuseRoughnessMap=U.diffuseRoughnessMap,this.dispersion=U.dispersion,this.ior=U.ior,this.iridescence=U.iridescence,this.iridescenceMap=U.iridescenceMap,this.iridescenceIOR=U.iridescenceIOR,this.iridescenceThicknessMinimum=U.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=U.iridescenceThicknessMaximum,this.iridescenceThicknessMap=U.iridescenceThicknessMap,this.retroreflectivity=U.retroreflectivity,this.sheen=U.sheen,this.sheenColor.copy(U.sheenColor),this.sheenColorMap=U.sheenColorMap,this.sheenRoughness=U.sheenRoughness,this.sheenRoughnessMap=U.sheenRoughnessMap,this.transmission=U.transmission,this.transmissionMap=U.transmissionMap,this.thickness=U.thickness,this.thicknessMap=U.thicknessMap,this.attenuationDistance=U.attenuationDistance,this.attenuationColor.copy(U.attenuationColor),this.specularIntensity=U.specularIntensity,this.specularIntensityMap=U.specularIntensityMap,this.specularColor.copy(U.specularColor),this.specularColorMap=U.specularColorMap,this}};var gd=class extends aa{constructor(U){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tL,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(U)}copy(U){return super.copy(U),this.depthPacking=U.depthPacking,this.map=U.map,this.alphaMap=U.alphaMap,this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this}},Nd=class extends aa{constructor(U){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(U)}copy(U){return super.copy(U),this.map=U.map,this.alphaMap=U.alphaMap,this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this}};function V0(a,U){return!a||a.constructor===U?a:typeof U.BYTES_PER_ELEMENT=="number"?new U(a):Array.prototype.slice.call(a)}function Bd(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var qa=class{constructor(U,e,i,t){this.parameterPositions=U,this._cachedIndex=0,this.resultBuffer=t!==void 0?t:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(U){let e=this.parameterPositions,i=this._cachedIndex,t=e[i],r=e[i-1];i:{U:{let d;e:{a:if(!(U<t)){for(let D=i+2;;){if(t===void 0){if(U<r)break a;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===D)break;if(r=t,t=e[++i],U<t)break U}d=e.length;break e}if(!(U>=r)){let D=e[1];U<D&&(i=2,r=D);for(let n=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===n)break;if(t=r,r=e[--i-1],U>=r)break U}d=i,i=0;break e}break i}for(;i<d;){let D=i+d>>>1;U<e[D]?d=D:i=D+1}if(t=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,t)}return this.interpolate_(i,r,U,t)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(U){let e=this.resultBuffer,i=this.sampleValues,t=this.valueSize,r=U*t;for(let d=0;d!==t;++d)e[d]=i[r+d];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xd=class extends qa{constructor(U,e,i,t){super(U,e,i,t),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jn,endingEnd:jn}}intervalChanged_(U,e,i){let t=this.parameterPositions,r=U-2,d=U+1,D=t[r],n=t[d];if(D===void 0)switch(this.getSettings_().endingStart){case un:r=U,D=2*e-i;break;case Mn:r=t.length-2,D=e+t[r]-t[r+1];break;default:r=U,D=i}if(n===void 0)switch(this.getSettings_().endingEnd){case un:d=U,n=2*i-e;break;case Mn:d=1,n=i+t[1]-t[0];break;default:d=U-1,n=e}let P=(i-e)*.5,f=this.valueSize;this._weightPrev=P/(e-D),this._weightNext=P/(n-i),this._offsetPrev=r*f,this._offsetNext=d*f}interpolate_(U,e,i,t){let r=this.resultBuffer,d=this.sampleValues,D=this.valueSize,n=U*D,P=n-D,f=this._offsetPrev,h=this._offsetNext,L=this._weightPrev,s=this._weightNext,B=(i-e)/(t-e),b=B*B,c=b*B,H=-L*c+2*L*b-L*B,p=(1+L)*c+(-1.5-2*L)*b+(-.5+L)*B+1,C=(-1-s)*c+(1.5+s)*b+.5*B,X=s*c-s*b;for(let F=0;F!==D;++F)r[F]=H*d[f+F]+p*d[P+F]+C*d[n+F]+X*d[h+F];return r}},kd=class extends qa{constructor(U,e,i,t){super(U,e,i,t)}interpolate_(U,e,i,t){let r=this.resultBuffer,d=this.sampleValues,D=this.valueSize,n=U*D,P=n-D,f=(i-e)/(t-e),h=1-f;for(let L=0;L!==D;++L)r[L]=d[P+L]*h+d[n+L]*f;return r}},vd=class extends qa{constructor(U,e,i,t){super(U,e,i,t)}interpolate_(U){return this.copySampleValue_(U-1)}},yd=class extends qa{interpolate_(U,e,i,t){let r=this.resultBuffer,d=this.sampleValues,D=this.valueSize,n=U*D,P=n-D,f=this.inTangents,h=this.outTangents;if(!f||!h){let B=(i-e)/(t-e),b=1-B;for(let c=0;c!==D;++c)r[c]=d[P+c]*b+d[n+c]*B;return r}let L=D*2,s=U-1;for(let B=0;B!==D;++B){let b=d[P+B],c=d[n+B],H=s*L+B*2,p=h[H],C=h[H+1],X=U*L+B*2,F=f[X],J=f[X+1],$=k1(i,e,p,F,t);r[B]=XL($,b,C,J,c)}return r}};function XL(a,U,e,i,t){let r=1-a;return r*r*r*U+3*r*r*a*e+3*r*a*a*i+a*a*a*t}function x1(a,U,e,i,t){let r=1-a;return 3*r*r*(e-U)+6*r*a*(i-e)+3*a*a*(t-i)}function k1(a,U,e,i,t){let r=(a-U)/(t-U);for(let d=0;d<8;d++){let D=XL(r,U,e,i,t)-a;if(Math.abs(D)<1e-10)break;let n=x1(r,U,e,i,t);if(Math.abs(n)<1e-10)break;r=Math.max(0,Math.min(1,r-D/n))}return r}var Ci=class{constructor(U,e,i,t){if(U===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+U);this.name=U,this.times=V0(e,this.TimeBufferType),this.values=V0(i,this.ValueBufferType),this.setInterpolation(t||this.DefaultInterpolation)}static toJSON(U){let e=U.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(U);else{i={name:U.name,times:V0(U.times,Array),values:V0(U.values,Array)};let t=U.getInterpolation();t!==U.DefaultInterpolation&&(i.interpolation=t),Bd(U.settings)&&(i.settings={inTangents:V0(U.settings.inTangents,Array),outTangents:V0(U.settings.outTangents,Array)})}return i.type=U.ValueTypeName,i}InterpolantFactoryMethodDiscrete(U){return new vd(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodLinear(U){return new kd(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodSmooth(U){return new xd(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodBezier(U){let e=new yd(this.times,this.values,this.getValueSize(),U);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(U){let e;switch(U){case It:e=this.InterpolantFactoryMethodDiscrete;break;case Sd:e=this.InterpolantFactoryMethodLinear;break;case pd:e=this.InterpolantFactoryMethodSmooth;break;case Sn:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(U!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return It;case this.InterpolantFactoryMethodLinear:return Sd;case this.InterpolantFactoryMethodSmooth:return pd;case this.InterpolantFactoryMethodBezier:return Sn}}getValueSize(){return this.values.length/this.times.length}shift(U){if(U!==0){let e=this.times;for(let i=0,t=e.length;i!==t;++i)e[i]+=U;Bd(this.settings)&&(Qf(this.settings.inTangents,U),Qf(this.settings.outTangents,U))}return this}scale(U){if(U!==1){let e=this.times;for(let i=0,t=e.length;i!==t;++i)e[i]*=U;Bd(this.settings)&&(Ef(this.settings.inTangents,U),Ef(this.settings.outTangents,U))}return this}trim(U,e){let i=this.times,t=i.length,r=0,d=t-1;for(;r!==t&&i[r]<U;)++r;for(;d!==-1&&i[d]>e;)--d;if(++d,r!==0||d!==t){r>=d&&(d=Math.max(d,1),r=d-1);let D=this.getValueSize();this.times=i.slice(r,d),this.values=this.values.slice(r*D,d*D)}return this}validate(){let U=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),U=!1);let i=this.times,t=this.values,r=i.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),U=!1);let d=null;for(let D=0;D!==r;D++){let n=i[D];if(typeof n=="number"&&isNaN(n)){ie("KeyframeTrack: Time is not a valid number.",this,D,n),U=!1;break}if(d!==null&&d>n){ie("KeyframeTrack: Out of order keys.",this,D,n,d),U=!1;break}d=n}if(t!==void 0&&uh(t))for(let D=0,n=t.length;D!==n;++D){let P=t[D];if(isNaN(P)){ie("KeyframeTrack: Value is not a valid number.",this,D,P),U=!1;break}}return U}optimize(){let U=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),t=this.getInterpolation()===pd,r=U.length-1,d=1;for(let D=1;D<r;++D){let n=!1,P=U[D],f=U[D+1];if(P!==f&&(D!==1||P!==U[0]))if(t)n=!0;else{let h=D*i,L=h-i,s=h+i;for(let B=0;B!==i;++B){let b=e[h+B];if(b!==e[L+B]||b!==e[s+B]){n=!0;break}}}if(n){if(D!==d){U[d]=U[D];let h=D*i,L=d*i;for(let s=0;s!==i;++s)e[L+s]=e[h+s]}++d}}if(r>0){U[d]=U[r];for(let D=r*i,n=d*i,P=0;P!==i;++P)e[n+P]=e[D+P];++d}return d!==U.length?(this.times=U.slice(0,d),this.values=e.slice(0,d*i)):(this.times=U,this.values=e),this}clone(){let U=this.times.slice(),e=this.values.slice(),i=this.constructor,t=new i(this.name,U,e);return t.createInterpolant=this.createInterpolant,Bd(this.settings)&&(t.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),t}};function Qf(a,U){for(let e=0,i=a.length;e!==i;e+=2)a[e]+=U}function Ef(a,U){for(let e=0,i=a.length;e!==i;e+=2)a[e]*=U}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Sd;var ga=class extends Ci{constructor(U,e,i){super(U,e,i)}};ga.prototype.ValueTypeName="bool";ga.prototype.ValueBufferType=Array;ga.prototype.DefaultInterpolation=It;ga.prototype.InterpolantFactoryMethodLinear=void 0;ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Gd=class extends Ci{constructor(U,e,i,t){super(U,e,i,t)}};Gd.prototype.ValueTypeName="color";var zd=class extends Ci{constructor(U,e,i,t){super(U,e,i,t)}};zd.prototype.ValueTypeName="number";var Od=class extends qa{constructor(U,e,i,t){super(U,e,i,t)}interpolate_(U,e,i,t){let r=this.resultBuffer,d=this.sampleValues,D=this.valueSize,n=(i-e)/(t-e),P=U*D;for(let f=P+D;P!==f;P+=4)ea.slerpFlat(r,0,d,P-D,d,P,n);return r}},ar=class extends Ci{constructor(U,e,i,t){super(U,e,i,t)}InterpolantFactoryMethodLinear(U){return new Od(this.times,this.values,this.getValueSize(),U)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Ci{constructor(U,e,i){super(U,e,i)}};Na.prototype.ValueTypeName="string";Na.prototype.ValueBufferType=Array;Na.prototype.DefaultInterpolation=It;Na.prototype.InterpolantFactoryMethodLinear=void 0;Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Wd=class extends Ci{constructor(U,e,i,t){super(U,e,i,t)}};Wd.prototype.ValueTypeName="vector";var _d=class{constructor(U,e,i){let t=this,r=!1,d=0,D=0,n,P=[];this.onStart=void 0,this.onLoad=U,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){D++,r===!1&&t.onStart!==void 0&&t.onStart(f,d,D),r=!0},this.itemEnd=function(f){d++,t.onProgress!==void 0&&t.onProgress(f,d,D),d===D&&(r=!1,t.onLoad!==void 0&&t.onLoad())},this.itemError=function(f){t.onError!==void 0&&t.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),n?n(f):f},this.setURLModifier=function(f){return n=f,this},this.addHandler=function(f,h){return P.push(f,h),this},this.removeHandler=function(f){let h=P.indexOf(f);return h!==-1&&P.splice(h,2),this},this.getHandler=function(f){for(let h=0,L=P.length;h<L;h+=2){let s=P[h],B=P[h+1];if(s.global&&(s.lastIndex=0),s.test(f))return B}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},AL=new _d,wd=class{constructor(U){this.manager=U!==void 0?U:AL,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(U,e){let i=this;return new Promise(function(t,r){i.load(U,t,e,r)})}parse(){}setCrossOrigin(U){return this.crossOrigin=U,this}setWithCredentials(U){return this.withCredentials=U,this}setPath(U){return this.path=U,this}setResourcePath(U){return this.resourcePath=U,this}setRequestHeader(U){return this.requestHeader=U,this}setPriority(U){return this.priority=U,this}setCache(U){return this.cache=U,this}abort(){return this}};wd.DEFAULT_MATERIAL_NAME="__DEFAULT";var w0=class extends Oe{static registerNode(U){this.prototype._lightNode=U}constructor(U,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gU(U),this.intensity=e}copy(U,e){return super.copy(U,e),this.color.copy(U.color),this.intensity=U.intensity,this}toJSON(U){let e=super.toJSON(U);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tr=class extends w0{constructor(U,e,i){super(U,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gU(e)}copy(U,e){return super.copy(U,e),this.groundColor.copy(U.groundColor),this}toJSON(U){let e=super.toJSON(U);return e.object.groundColor=this.groundColor.getHex(),e}},En=new Ie,Sf=new j,jf=new j,rr=class{constructor(U){this.camera=U,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new DU(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new DU(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(U){let e=this.camera;Sf.setFromMatrixPosition(U.matrixWorld),e.position.copy(Sf),jf.setFromMatrixPosition(U.target.matrixWorld),e.lookAt(jf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(U,e,i,t){En.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),i.setFromProjectionMatrix(En,U.coordinateSystem,U.reversedDepth);let r=this._frameExtents,d=t?t.z/r.x:1,D=t?t.w/r.y:1,n=t?t.x/r.x:0,P=t?t.y/r.y:0;U.coordinateSystem===q0||U.reversedDepth?e.set(.5*d,0,0,.5*d+n,0,.5*D,0,.5*D+P,0,0,1,0,0,0,0,1):e.set(.5*d,0,0,.5*d+n,0,.5*D,0,.5*D+P,0,0,.5,.5,0,0,0,1),e.multiply(En)}getViewport(U){return this._viewports[U]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(U){return this.camera=U.camera.clone(),this.intensity=U.intensity,this.bias=U.bias,this.radius=U.radius,this.autoUpdate=U.autoUpdate,this.needsUpdate=U.needsUpdate,this.normalBias=U.normalBias,this.blurSamples=U.blurSamples,this.mapSize.copy(U.mapSize),this.mapType=U.mapType,this.biasNode=U.biasNode,this.filterNode=U.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let U={};return U.intensity=this.intensity,U.bias=this.bias,U.normalBias=this.normalBias,U.radius=this.radius,U.autoUpdate=this.autoUpdate,U.blurSamples=this.blurSamples,U.mapSize=this.mapSize.toArray(),U.mapType=this.mapType,U.camera=this.camera.toJSON(!1).object,delete U.camera.matrix,U}},bd=new j,Td=new ea,_i=new j,dr=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(U,e){return super.copy(U,e),this.matrixWorldInverse.copy(U.matrixWorldInverse),this.projectionMatrix.copy(U.projectionMatrix),this.projectionMatrixInverse.copy(U.projectionMatrixInverse),this.coordinateSystem=U.coordinateSystem,this}getWorldDirection(U){return super.getWorldDirection(U).negate()}updateMatrixWorld(U){super.updateMatrixWorld(U),this.matrixWorld.decompose(bd,Td,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,Td,_i.set(1,1,1)).invert()}updateWorldMatrix(U,e,i=!1){let t=super.updateWorldMatrix(U,e,i);return this.matrixWorld.decompose(bd,Td,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,Td,_i.set(1,1,1)).invert(),t}clone(){return new this.constructor().copy(this)}},oa=new j,uf=new DU,Mf=new DU,di=class extends dr{constructor(U=50,e=1,i=.1,t=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=U,this.zoom=1,this.near=i,this.far=t,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(U,e){return super.copy(U,e),this.fov=U.fov,this.zoom=U.zoom,this.near=U.near,this.far=U.far,this.focus=U.focus,this.aspect=U.aspect,this.view=U.view===null?null:Object.assign({},U.view),this.filmGauge=U.filmGauge,this.filmOffset=U.filmOffset,this}setFocalLength(U){let e=.5*this.getFilmHeight()/U;this.fov=N0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let U=Math.tan(Jt*.5*this.fov);return .5*this.getFilmHeight()/U}getEffectiveFOV(){return N0*2*Math.atan(Math.tan(Jt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(U,e,i){oa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oa.x,oa.y).multiplyScalar(-U/oa.z),oa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oa.x,oa.y).multiplyScalar(-U/oa.z)}getViewSize(U,e){return this.getViewBounds(U,uf,Mf),e.subVectors(Mf,uf)}setViewOffset(U,e,i,t,r,d){this.aspect=U/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=U,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=t,this.view.width=r,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let U=this.near,e=U*Math.tan(Jt*.5*this.fov)/this.zoom,i=2*e,t=this.aspect*i,r=-.5*t,d=this.view;if(this.view!==null&&this.view.enabled){let n=d.fullWidth,P=d.fullHeight;r+=d.offsetX*t/n,e-=d.offsetY*i/P,t*=d.width/n,i*=d.height/P}let D=this.filmOffset;D!==0&&(r+=U*D/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+t,e,e-i,U,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(U){let e=super.toJSON(U);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yn=class extends rr{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0}},Ut=class extends w0{constructor(U,e,i=0,t=2){super(U,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=t,this.shadow=new Yn}get power(){return this.intensity*4*Math.PI}set power(U){this.intensity=U/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(U,e){return super.copy(U,e),this.distance=U.distance,this.decay=U.decay,this.shadow=U.shadow.clone(),this}toJSON(U){let e=super.toJSON(U);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},n0=class extends dr{constructor(U=-1,e=1,i=1,t=-1,r=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=U,this.right=e,this.top=i,this.bottom=t,this.near=r,this.far=d,this.updateProjectionMatrix()}copy(U,e){return super.copy(U,e),this.left=U.left,this.right=U.right,this.top=U.top,this.bottom=U.bottom,this.near=U.near,this.far=U.far,this.zoom=U.zoom,this.view=U.view===null?null:Object.assign({},U.view),this}setViewOffset(U,e,i,t,r,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=U,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=t,this.view.width=r,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let U=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,t=(this.top+this.bottom)/2,r=i-U,d=i+U,D=t+e,n=t-e;if(this.view!==null&&this.view.enabled){let P=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=P*this.view.offsetX,d=r+P*this.view.width,D-=f*this.view.offsetY,n=D-f*this.view.height}this.projectionMatrix.makeOrthographic(r,d,D,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(U){let e=super.toJSON(U);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mn=class extends rr{constructor(){super(new n0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},P0=class extends w0{constructor(U,e){super(U,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new mn}dispose(){super.dispose(),this.shadow.dispose()}copy(U,e){return super.copy(U,e),this.target=U.target.clone(),this.shadow=U.shadow.clone(),this}toJSON(U){let e=super.toJSON(U);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var K0=-90,Z0=1,et=class extends Oe{constructor(U,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let t=new di(K0,Z0,U,e);t.layers=this.layers,this.add(t);let r=new di(K0,Z0,U,e);r.layers=this.layers,this.add(r);let d=new di(K0,Z0,U,e);d.layers=this.layers,this.add(d);let D=new di(K0,Z0,U,e);D.layers=this.layers,this.add(D);let n=new di(K0,Z0,U,e);n.layers=this.layers,this.add(n);let P=new di(K0,Z0,U,e);P.layers=this.layers,this.add(P)}updateCoordinateSystem(){let U=this.coordinateSystem,e=this.children.concat(),[i,t,r,d,D,n]=e;for(let P of e)this.remove(P);if(U===ji)i.up.set(0,1,0),i.lookAt(1,0,0),t.up.set(0,1,0),t.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),D.up.set(0,1,0),D.lookAt(0,0,1),n.up.set(0,1,0),n.lookAt(0,0,-1);else if(U===q0)i.up.set(0,-1,0),i.lookAt(-1,0,0),t.up.set(0,-1,0),t.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),D.up.set(0,-1,0),D.lookAt(0,0,1),n.up.set(0,-1,0),n.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+U);for(let P of e)this.add(P),P.updateMatrixWorld()}update(U,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:t}=this;this.coordinateSystem!==U.coordinateSystem&&(this.coordinateSystem=U.coordinateSystem,this.updateCoordinateSystem());let[r,d,D,n,P,f]=this.children,h=U.getRenderTarget(),L=U.getActiveCubeFace(),s=U.getActiveMipmapLevel(),B=U.xr.enabled;U.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let c=!1;U.isWebGLRenderer===!0?c=U.state.buffers.depth.getReversed():c=U.reversedDepthBuffer,U.setRenderTarget(i,0,t),c&&U.autoClear===!1&&U.clearDepth(),U.render(e,r),U.setRenderTarget(i,1,t),c&&U.autoClear===!1&&U.clearDepth(),U.render(e,d),U.setRenderTarget(i,2,t),c&&U.autoClear===!1&&U.clearDepth(),U.render(e,D),U.setRenderTarget(i,3,t),c&&U.autoClear===!1&&U.clearDepth(),U.render(e,n),U.setRenderTarget(i,4,t),c&&U.autoClear===!1&&U.clearDepth(),U.render(e,P),i.texture.mipmapsAutoUpdate=b,U.setRenderTarget(i,5,t),c&&U.autoClear===!1&&U.clearDepth(),U.render(e,f),U.setRenderTarget(h,L,s),U.xr.enabled=B,i.texture.needsPMREMUpdate=!0}},UD=class extends di{constructor(U=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=U,this.perCameraFrustumCulled=!1}},Dr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(U){this._document=U,U.hidden!==void 0&&(this._pageVisibilityHandler=v1.bind(this),U.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(U){return this._timescale=U,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(U){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(U!==void 0?U:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function v1(){this._document.hidden===!1&&this.reset()}var cP="\\[\\]\\.:\\/",y1=new RegExp("["+cP+"]","g"),HP="[^"+cP+"]",G1="[^"+cP.replace("\\.","")+"]",z1=/((?:WC+[\/:])*)/.source.replace("WC",HP),O1=/(WCOD+)?/.source.replace("WCOD",G1),W1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",HP),_1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",HP),w1=new RegExp("^"+z1+O1+W1+_1+"$"),U2=["material","materials","bones","map"],Rd=["__proto__","constructor","prototype"],qn=class{constructor(U,e,i){let t=i||Me.parseTrackName(e);this._targetGroup=U,this._bindings=U.subscribe_(e,t)}getValue(U,e){this.bind();let i=this._targetGroup.nCachedObjects_,t=this._bindings[i];t!==void 0&&t.getValue(U,e)}setValue(U,e){let i=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=i.length;t!==r;++t)i[t].setValue(U,e)}bind(){let U=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=U.length;e!==i;++e)U[e].bind()}unbind(){let U=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=U.length;e!==i;++e)U[e].unbind()}},Me=class a{constructor(U,e,i){this.path=e,this.parsedPath=i||a.parseTrackName(e),this.node=a.findNode(U,this.parsedPath.nodeName),this.rootNode=U,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(U,e,i){return U&&U.isAnimationObjectGroup?new a.Composite(U,e,i):new a(U,e,i)}static sanitizeNodeName(U){return U.replace(/\s/g,"_").replace(y1,"")}static parseTrackName(U){let e=w1.exec(U);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+U);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},t=i.nodeName&&i.nodeName.lastIndexOf(".");if(t!==void 0&&t!==-1){let r=i.nodeName.substring(t+1);U2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,t),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+U);return i}static findNode(U,e){if(e===void 0||e===""||e==="."||e===-1||e===U.name||e===U.uuid)return U;if(U.skeleton){let i=U.skeleton.getBoneByName(e);if(i!==void 0)return i}if(U.children){let i=function(r){for(let d=0;d<r.length;d++){let D=r[d];if(D.name===e||D.uuid===e)return D;let n=i(D.children);if(n)return n}return null},t=i(U.children);if(t)return t}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(U,e){U[e]=this.targetObject[this.propertyName]}_getValue_array(U,e){let i=this.resolvedProperty;for(let t=0,r=i.length;t!==r;++t)U[e++]=i[t]}_getValue_arrayElement(U,e){U[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(U,e){this.resolvedProperty.toArray(U,e)}_setValue_direct(U,e){this.targetObject[this.propertyName]=U[e]}_setValue_direct_setNeedsUpdate(U,e){this.targetObject[this.propertyName]=U[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(U,e){this.targetObject[this.propertyName]=U[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(U,e){let i=this.resolvedProperty;for(let t=0,r=i.length;t!==r;++t)i[t]=U[e++]}_setValue_array_setNeedsUpdate(U,e){let i=this.resolvedProperty;for(let t=0,r=i.length;t!==r;++t)i[t]=U[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(U,e){let i=this.resolvedProperty;for(let t=0,r=i.length;t!==r;++t)i[t]=U[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(U,e){this.resolvedProperty[this.propertyIndex]=U[e]}_setValue_arrayElement_setNeedsUpdate(U,e){this.resolvedProperty[this.propertyIndex]=U[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(U,e){this.resolvedProperty[this.propertyIndex]=U[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(U,e){this.resolvedProperty.fromArray(U,e)}_setValue_fromArray_setNeedsUpdate(U,e){this.resolvedProperty.fromArray(U,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(U,e){this.resolvedProperty.fromArray(U,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(U,e){this.bind(),this.getValue(U,e)}_setValue_unbound(U,e){this.bind(),this.setValue(U,e)}bind(){let U=this.node,e=this.parsedPath,i=e.objectName,t=e.propertyName,r=e.propertyIndex;if(U||(U=a.findNode(this.rootNode,e.nodeName),this.node=U),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!U){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rd.includes(i)||Rd.includes(e.objectIndex)||Rd.includes(t)||Rd.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let P=e.objectIndex;switch(i){case"materials":if(!U.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!U.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}U=U.material.materials;break;case"bones":if(!U.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}U=U.skeleton.bones;for(let f=0;f<U.length;f++)if(U[f].name===P){P=f;break}break;case"map":if("map"in U){U=U.map;break}if(!U.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!U.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}U=U.material.map;break;default:if(U[i]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}U=U[i]}if(P!==void 0){if(U[P]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,U);return}U=U[P]}}let d=U[t];if(d===void 0){let P=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+P+"."+t+" but it wasn't found.",U);return}let D=this.Versioning.None;this.targetObject=U,U.isMaterial===!0?D=this.Versioning.NeedsUpdate:U.isObject3D===!0&&(D=this.Versioning.MatrixWorldNeedsUpdate);let n=this.BindingType.Direct;if(r!==void 0){if(t==="morphTargetInfluences"){if(!U.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!U.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}U.morphTargetDictionary[r]!==void 0&&(r=U.morphTargetDictionary[r])}if(d[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",U);return}n=this.BindingType.ArrayElement,this.resolvedProperty=d,this.propertyIndex=r}else d.fromArray!==void 0&&d.toArray!==void 0?(n=this.BindingType.HasFromToArray,this.resolvedProperty=d):Array.isArray(d)?(n=this.BindingType.EntireArray,this.resolvedProperty=d):this.propertyName=t;this.getValue=this.GetterByBindingType[n],this.setValue=this.SetterByBindingTypeAndVersioning[n][D]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=qn;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hB=new Float32Array(1);var pP=class pP{constructor(U,e,i,t){this.elements=[1,0,0,1],U!==void 0&&this.set(U,e,i,t)}identity(){return this.set(1,0,0,1),this}fromArray(U,e=0){for(let i=0;i<4;i++)this.elements[i]=U[i+e];return this}set(U,e,i,t){let r=this.elements;return r[0]=U,r[2]=e,r[1]=i,r[3]=t,this}};pP.prototype.isMatrix2=!0;var gn=pP;function $P(a,U,e,i){let t=e2(i);switch(e){case eP:return a*U;case DD:return a*U/t.components*t.byteLength;case nD:return a*U/t.components*t.byteLength;case va:return a*U*2/t.components*t.byteLength;case PD:return a*U*2/t.components*t.byteLength;case iP:return a*U*3/t.components*t.byteLength;case yi:return a*U*4/t.components*t.byteLength;case fD:return a*U*4/t.components*t.byteLength;case Br:case br:return Math.floor((a+3)/4)*Math.floor((U+3)/4)*8;case Tr:case Rr:return Math.floor((a+3)/4)*Math.floor((U+3)/4)*16;case hD:case cD:return Math.max(a,16)*Math.max(U,8)/4;case LD:case sD:return Math.max(a,8)*Math.max(U,8)/2;case HD:case $D:case bD:case TD:return Math.floor((a+3)/4)*Math.floor((U+3)/4)*8;case BD:case pr:case RD:return Math.floor((a+3)/4)*Math.floor((U+3)/4)*16;case pD:return Math.floor((a+3)/4)*Math.floor((U+3)/4)*16;case XD:return Math.floor((a+4)/5)*Math.floor((U+3)/4)*16;case AD:return Math.floor((a+4)/5)*Math.floor((U+4)/5)*16;case JD:return Math.floor((a+5)/6)*Math.floor((U+4)/5)*16;case CD:return Math.floor((a+5)/6)*Math.floor((U+5)/6)*16;case lD:return Math.floor((a+7)/8)*Math.floor((U+4)/5)*16;case FD:return Math.floor((a+7)/8)*Math.floor((U+5)/6)*16;case ID:return Math.floor((a+7)/8)*Math.floor((U+7)/8)*16;case QD:return Math.floor((a+9)/10)*Math.floor((U+4)/5)*16;case ED:return Math.floor((a+9)/10)*Math.floor((U+5)/6)*16;case SD:return Math.floor((a+9)/10)*Math.floor((U+7)/8)*16;case jD:return Math.floor((a+9)/10)*Math.floor((U+9)/10)*16;case uD:return Math.floor((a+11)/12)*Math.floor((U+9)/10)*16;case MD:return Math.floor((a+11)/12)*Math.floor((U+11)/12)*16;case oD:case VD:case KD:return Math.ceil(a/4)*Math.ceil(U/4)*16;case ZD:case YD:return Math.ceil(a/4)*Math.ceil(U/4)*8;case Xr:case mD:return Math.ceil(a/4)*Math.ceil(U/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e2(a){switch(a){case $i:case Wn:return{byteLength:1,components:1};case at:case _n:case We:return{byteLength:2,components:1};case rD:case dD:return{byteLength:2,components:4};case vi:case tD:case li:return{byteLength:4,components:1};case wn:case UP:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kL(){let a=null,U=!1,e=null,i=null;function t(r,d){i=a.requestAnimationFrame(t),e(r,d)}return{start:function(){U!==!0&&e!==null&&a!==null&&(i=a.requestAnimationFrame(t),U=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),U=!1},setAnimationLoop:function(r){e=r},setContext:function(r){a=r}}}function a2(a){let U=new WeakMap;function e(n,P){let f=n.array,h=n.usage,L=f.byteLength,s=a.createBuffer();a.bindBuffer(P,s),a.bufferData(P,f,h),n.onUploadCallback();let B;if(f instanceof Float32Array)B=a.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)B=a.HALF_FLOAT;else if(f instanceof Uint16Array)B=a.UNSIGNED_SHORT;else if(f instanceof Int16Array)B=a.SHORT;else if(f instanceof Uint32Array)B=a.UNSIGNED_INT;else if(f instanceof Int32Array)B=a.INT;else if(f instanceof Int8Array)B=a.BYTE;else if(f instanceof Uint8Array)B=a.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)B=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:s,type:B,bytesPerElement:f.BYTES_PER_ELEMENT,version:n.version,size:L}}function i(n,P,f){let h=P.array,L=P.updateRanges;if(a.bindBuffer(f,n),L.length===0)a.bufferSubData(f,0,h);else{L.sort(t);let s=0;for(let B=1;B<L.length;B++){let b=L[s],c=L[B];c.start<=b.start+b.count+1?b.count=Math.max(b.count,c.start+c.count-b.start):(++s,L[s]=c)}L.length=s+1;for(let B=0,b=L.length;B<b;B++){let c=L[B];a.bufferSubData(f,c.start*h.BYTES_PER_ELEMENT,h,c.start,c.count)}P.clearUpdateRanges()}P.onUploadCallback()}function t(n,P){return n.start-P.start}function r(n){return n.isInterleavedBufferAttribute&&(n=n.data),U.get(n)}function d(n){n.isInterleavedBufferAttribute&&(n=n.data);let P=U.get(n);P&&(a.deleteBuffer(P.buffer),U.delete(n))}function D(n,P){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let h=U.get(n);(!h||h.version<n.version)&&U.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let f=U.get(n);if(f===void 0)U.set(n,e(n,P));else if(f.version<n.version){if(f.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,n,P),f.version=n.version}}return{get:r,remove:d,update:D}}var t2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r2=`#ifdef USE_ALPHAHASH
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
#endif`,d2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,L2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h2=`#ifdef USE_BATCHING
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
#endif`,s2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B2=`#ifdef USE_IRIDESCENCE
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
#endif`,b2=`#ifdef USE_BUMPMAP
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
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F2=`#define PI 3.141592653589793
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
} // validated`,I2=`vec3 transformedNormal = objectNormal;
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
#endif`,Q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u2="gl_FragColor = linearToOutputTexel( gl_FragColor );",M2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o2=`#ifdef USE_ENVMAP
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
#endif`,V2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y2=`#ifdef USE_ENVMAP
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
#endif`,m2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,k2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,z2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,O2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Us=`PhysicalMaterial material;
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
#endif`,es=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,is=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,as=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,ts=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rs=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,ds=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ds=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ns=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ps=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ls=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ss=`#if defined( USE_POINTS_UV )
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
#endif`,cs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$s=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bs=`#if defined( USE_MORPHCOLORS )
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
#endif`,bs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ts=`#ifdef USE_MORPHTARGETS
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
#endif`,Rs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ps=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xs=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,As=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Js=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ls=`#ifdef USE_NORMALMAP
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
#endif`,Fs=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Is=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qs=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Es=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ss=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,js=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,us=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ms=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,os=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vs=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ks=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zs=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ys=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ms=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qs=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gs=`float getShadowMask() {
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
}`,Ns=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xs=`#ifdef USE_SKINNING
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
#endif`,ks=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vs=`#ifdef USE_SKINNING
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
#endif`,ys=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gs=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zs=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Os=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ws=`#ifdef USE_TRANSMISSION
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
#endif`,_s=`#ifdef USE_TRANSMISSION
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
#endif`,ws=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ec=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ic=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ac=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tc=`uniform sampler2D t2D;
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
}`,rc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dc=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pc=`#include <common>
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
}`,fc=`#if DEPTH_PACKING == 3200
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
}`,Lc=`#define DISTANCE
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
}`,hc=`#define DISTANCE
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
}`,sc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hc=`uniform float scale;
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
}`,$c=`uniform vec3 diffuse;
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
}`,Bc=`#include <common>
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
}`,bc=`uniform vec3 diffuse;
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
}`,Tc=`#define LAMBERT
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
}`,Rc=`#define LAMBERT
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
}`,pc=`#define MATCAP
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
}`,Xc=`#define MATCAP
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
}`,Ac=`#define NORMAL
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
}`,Jc=`#define NORMAL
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
}`,Cc=`#define PHONG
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
}`,lc=`#define PHONG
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
}`,Fc=`#define STANDARD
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
}`,Ic=`#define STANDARD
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
}`,Qc=`#define TOON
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
}`,Ec=`#define TOON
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
}`,Sc=`uniform float size;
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
}`,jc=`uniform vec3 diffuse;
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
}`,uc=`#include <common>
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
}`,Mc=`uniform vec3 color;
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
}`,oc=`uniform float rotation;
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
}`,Vc=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:t2,alphahash_pars_fragment:r2,alphamap_fragment:d2,alphamap_pars_fragment:D2,alphatest_fragment:n2,alphatest_pars_fragment:P2,aomap_fragment:f2,aomap_pars_fragment:L2,batching_pars_vertex:h2,batching_vertex:s2,begin_vertex:c2,beginnormal_vertex:H2,bsdfs:$2,iridescence_fragment:B2,bumpmap_pars_fragment:b2,clipping_planes_fragment:T2,clipping_planes_pars_fragment:R2,clipping_planes_pars_vertex:p2,clipping_planes_vertex:X2,color_fragment:A2,color_pars_fragment:J2,color_pars_vertex:C2,color_vertex:l2,common:F2,defaultnormal_vertex:I2,displacementmap_pars_vertex:Q2,displacementmap_vertex:E2,emissivemap_fragment:S2,emissivemap_pars_fragment:j2,colorspace_fragment:u2,colorspace_pars_fragment:M2,envmap_fragment:o2,envmap_common_pars_fragment:V2,envmap_pars_fragment:K2,envmap_pars_vertex:Z2,envmap_physical_pars_fragment:z2,envmap_vertex:Y2,fog_vertex:m2,fog_pars_vertex:q2,fog_fragment:g2,fog_pars_fragment:N2,gradientmap_pars_fragment:x2,lightmap_pars_fragment:k2,lights_lambert_fragment:v2,lights_lambert_pars_fragment:y2,lights_pars_begin:G2,lights_toon_fragment:O2,lights_toon_pars_fragment:W2,lights_phong_fragment:_2,lights_phong_pars_fragment:w2,lights_physical_fragment:Us,lights_physical_pars_fragment:es,lights_fragment_begin:is,lights_fragment_maps:as,lights_fragment_end:ts,lightprobes_pars_fragment:rs,logdepthbuf_fragment:ds,logdepthbuf_pars_fragment:Ds,logdepthbuf_pars_vertex:ns,logdepthbuf_vertex:Ps,map_fragment:fs,map_pars_fragment:Ls,map_particle_fragment:hs,map_particle_pars_fragment:ss,metalnessmap_fragment:cs,metalnessmap_pars_fragment:Hs,morphinstance_vertex:$s,morphcolor_vertex:Bs,morphnormal_vertex:bs,morphtarget_pars_vertex:Ts,morphtarget_vertex:Rs,normal_fragment_begin:ps,normal_fragment_maps:Xs,normal_pars_fragment:As,normal_pars_vertex:Js,normal_vertex:Cs,normalmap_pars_fragment:ls,clearcoat_normal_fragment_begin:Fs,clearcoat_normal_fragment_maps:Is,clearcoat_pars_fragment:Qs,iridescence_pars_fragment:Es,opaque_fragment:Ss,packing:js,premultiplied_alpha_fragment:us,project_vertex:Ms,dithering_fragment:os,dithering_pars_fragment:Vs,roughnessmap_fragment:Ks,roughnessmap_pars_fragment:Zs,shadowmap_pars_fragment:Ys,shadowmap_pars_vertex:ms,shadowmap_vertex:qs,shadowmask_pars_fragment:gs,skinbase_vertex:Ns,skinning_pars_vertex:xs,skinning_vertex:ks,skinnormal_vertex:vs,specularmap_fragment:ys,specularmap_pars_fragment:Gs,tonemapping_fragment:zs,tonemapping_pars_fragment:Os,transmission_fragment:Ws,transmission_pars_fragment:_s,uv_pars_fragment:ws,uv_pars_vertex:Uc,uv_vertex:ec,worldpos_vertex:ic,background_vert:ac,background_frag:tc,backgroundCube_vert:rc,backgroundCube_frag:dc,cube_vert:Dc,cube_frag:nc,depth_vert:Pc,depth_frag:fc,distance_vert:Lc,distance_frag:hc,equirect_vert:sc,equirect_frag:cc,linedashed_vert:Hc,linedashed_frag:$c,meshbasic_vert:Bc,meshbasic_frag:bc,meshlambert_vert:Tc,meshlambert_frag:Rc,meshmatcap_vert:pc,meshmatcap_frag:Xc,meshnormal_vert:Ac,meshnormal_frag:Jc,meshphong_vert:Cc,meshphong_frag:lc,meshphysical_vert:Fc,meshphysical_frag:Ic,meshtoon_vert:Qc,meshtoon_frag:Ec,points_vert:Sc,points_frag:jc,shadow_vert:uc,shadow_frag:Mc,sprite_vert:oc,sprite_frag:Vc},lr=class extends Ne{constructor(U=1,e={}){super(U,U,e),this.isWebGLCubeRenderTarget=!0;let i={width:U,height:U,depth:1},t=[i,i,i,i,i,i];this.texture=new gt(t),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(U,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},t=new oe(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:c0(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:Aa});r.uniforms.tEquirect.value=e;let d=new $U(t,r),D=e.minFilter;return e.minFilter===h0&&(e.minFilter=hi),new et(1,10,this).update(U,d),e.minFilter=D,d.geometry.dispose(),d.material.dispose(),this}clear(U,e=!0,i=!0,t=!0){let r=U.getRenderTarget();for(let d=0;d<6;d++)U.setRenderTarget(this,d),U.clear(e,i,t);U.setRenderTarget(r)}},kD=class{constructor(U,e){this._renderer=U,this._name=e,this._cubeCamera=new et(1,10,null),this._boxMesh=new $U(new oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(U,e){let i;return U.mapping===Ja||U.mapping===ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=CL(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=U.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=JL(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=U,this.render(e,0,i),e}render(U,e,i){let t=this._boxMesh,r=this._cubeCamera;t.material=i,r.renderTarget=U,r.activeMipmapLevel=e;let d=U.width>>e;U.viewport.set(0,0,d,d),r.update(this._renderer,t),U.viewport.set(0,0,U.width,U.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=CL(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=JL(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(U){this._boxMesh.material=U,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vD(a,U,e){return new lr(a,{minFilter:h0,generateMipmaps:U,type:We,colorSpace:Qt,depthBuffer:e})}function dt(a,U,e){return new ke({name:a,uniforms:U,vertexShader:be.cube_vert,fragmentShader:e,side:ai,blending:Aa,depthTest:!1,depthWrite:!1})}function JL(a){return dt(a+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function CL(a){return dt(a+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kc=256,lL=256,Zc=512,JP=class{constructor(U){this._cubeMapGenerator=new kD(U,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(U,e,i=null){let t=e*9-1,r=(t<0?Math.max(t+1,0):Math.pow(2,t))/64,d=Math.min(Math.max(Ar(6/r),16),Kc),D=Math.min(2*d,lL),n=2/D,P=2/d,f=Math.max(Math.sqrt(Math.max(r*r-P*P/3-n*n/6,0)),.25*P);i!==null&&i.width!==d&&(i.dispose(),i=null),i===null&&(i=vD(d,!1,!1),i.texture.minFilter=hi);let h=this._getSourceTarget(U);this._blurMaterial===null&&(this._blurMaterial=Yc());let L=this._blurMaterial.uniforms;return L.envMap.value=h.texture,L.falloff.value=-.5/(f*f),L.level.value=Math.log2(h.width/D),L.sourceSize.value=D,L.radius.value=d>16?Math.ceil(4*f/n):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(U){let e=U.image,t=U.mapping===Ja||U.mapping===ka?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ar(t),lL),Zc);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vD(r,!0,!1)),this._cubeMapGenerator.fromTexture(U,this._sourceTarget),this._sourceTarget}};function Yc(){return dt("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var MU={common:{diffuse:{value:new gU(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new DU(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gU(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gU(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new gU(16777215)},opacity:{value:1},center:{value:new DU(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},fa={basic:{uniforms:ni([MU.common,MU.specularmap,MU.envmap,MU.aomap,MU.lightmap,MU.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:ni([MU.common,MU.specularmap,MU.envmap,MU.aomap,MU.lightmap,MU.emissivemap,MU.bumpmap,MU.normalmap,MU.displacementmap,MU.fog,MU.lights,{emissive:{value:new gU(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:ni([MU.common,MU.specularmap,MU.envmap,MU.aomap,MU.lightmap,MU.emissivemap,MU.bumpmap,MU.normalmap,MU.displacementmap,MU.fog,MU.lights,{emissive:{value:new gU(0)},specular:{value:new gU(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:ni([MU.common,MU.envmap,MU.aomap,MU.lightmap,MU.emissivemap,MU.bumpmap,MU.normalmap,MU.displacementmap,MU.roughnessmap,MU.metalnessmap,MU.fog,MU.lights,{emissive:{value:new gU(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:ni([MU.common,MU.aomap,MU.lightmap,MU.emissivemap,MU.bumpmap,MU.normalmap,MU.displacementmap,MU.gradientmap,MU.fog,MU.lights,{emissive:{value:new gU(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:ni([MU.common,MU.bumpmap,MU.normalmap,MU.displacementmap,MU.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:ni([MU.points,MU.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:ni([MU.common,MU.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:ni([MU.common,MU.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:ni([MU.common,MU.bumpmap,MU.normalmap,MU.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:ni([MU.sprite,MU.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:ni([MU.common,MU.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:ni([MU.lights,MU.fog,{color:{value:new gU(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};fa.physical={uniforms:ni([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new DU(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new gU(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new DU},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new gU(0)},specularColor:{value:new gU(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new DU},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var ND={r:0,b:0,g:0},mc=new Ie,vL=new ne;vL.set(-1,0,0,0,1,0,0,0,1);function qc(a,U,e,i,t,r){let d=new gU(0),D=t===!0?0:1,n,P,f=null,h=0,L=null,s=new WeakMap,B=null;function b(F){let J=F.isScene===!0?F.background:null;if(J&&J.isTexture){let $=J.mapping;($===Ja||$===ka||$===Hr||$===$r)&&F.backgroundBlurriness>0&&J.isPMREMTexture===!1?J=c(F):J=U.get(J)}return J}function c(F){let J=F.background,$=s.get(F);$===void 0&&($={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){$.texture.removeEventListener("dispose",$.onTextureDispose),$.texture=null,$.renderTarget.dispose(),$.renderTarget=null}},s.set(F,$));let A=F.backgroundBlurriness;if($.texture!==J||$.version!==J.pmremVersion||$.blurriness!==A){let M=J.image;if(!(M&&(J.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;B===null&&(B=new JP(a)),$.renderTarget=B.fromTexture(J,A,$.renderTarget),$.texture!==J&&($.texture!==null&&$.texture.removeEventListener("dispose",$.onTextureDispose),J.addEventListener("dispose",$.onTextureDispose),$.texture=J),$.version=J.pmremVersion,$.blurriness=A}return $.renderTarget.texture}function H(F){let J=!1,$=b(F);$===null?C(d,D):$&&$.isColor&&(C($,1),J=!0);let A=a.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(a.autoClear||J)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function p(F,J){let $=b(J);$&&$.isCubeTexture?(P===void 0&&(P=new $U(new oe(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:c0(fa.backgroundCube.uniforms),vertexShader:fa.backgroundCube.vertexShader,fragmentShader:fa.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),P.geometry.deleteAttribute("normal"),P.geometry.deleteAttribute("uv"),P.onBeforeRender=function(A,M,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(P.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(P)),P.material.uniforms.envMap.value=$,P.material.uniforms.backgroundBlurriness.value=J.backgroundBlurriness,P.material.uniforms.backgroundIntensity.value=J.backgroundIntensity,P.material.uniforms.backgroundRotation.value.setFromMatrix4(mc.makeRotationFromEuler(J.backgroundRotation)).transpose(),$.isRenderTargetTexture===!1&&P.material.uniforms.backgroundRotation.value.premultiply(vL),P.material.toneMapped=pe.getTransfer($.colorSpace)!==Fe,(f!==$||h!==$.version||L!==a.toneMapping)&&(P.material.needsUpdate=!0,f=$,h=$.version,L=a.toneMapping),P.layers.enableAll(),F.unshift(P,P.geometry,P.material,0,0,null)):$&&$.isTexture&&(n===void 0&&(n=new $U(new Xa(2,2),new ke({name:"BackgroundMaterial",uniforms:c0(fa.background.uniforms),vertexShader:fa.background.vertexShader,fragmentShader:fa.background.fragmentShader,side:da,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),n.geometry.deleteAttribute("normal"),Object.defineProperty(n.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(n)),n.material.uniforms.t2D.value=$,n.material.uniforms.backgroundIntensity.value=J.backgroundIntensity,n.material.toneMapped=pe.getTransfer($.colorSpace)!==Fe,$.matrixAutoUpdate===!0&&$.updateMatrix(),n.material.uniforms.uvTransform.value.copy($.matrix),(f!==$||h!==$.version||L!==a.toneMapping)&&(n.material.needsUpdate=!0,f=$,h=$.version,L=a.toneMapping),n.layers.enableAll(),F.unshift(n,n.geometry,n.material,0,0,null))}function C(F,J){F.getRGB(ND,sP(a)),e.buffers.color.setClear(ND.r,ND.g,ND.b,J,r)}function X(){P!==void 0&&(P.geometry.dispose(),P.material.dispose(),P=void 0),n!==void 0&&(n.geometry.dispose(),n.material.dispose(),n=void 0),s=new WeakMap,B!==null&&(B.dispose(),B=null)}return{getClearColor:function(){return d},setClearColor:function(F,J=1){d.set(F),D=J,C(d,D)},getClearAlpha:function(){return D},setClearAlpha:function(F){D=F,C(d,D)},render:H,addToRenderList:p,dispose:X}}function gc(a,U){let e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},t=L(null),r=t,d=!1;function D(K,m,S,g,z){let Y=!1,u=h(K,g,S,m);r!==u&&(r=u,P(r.object)),Y=s(K,g,S,z),Y&&B(K,g,S,z),z!==null&&U.update(z,a.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,X(K,m,S,g),z!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,U.get(z).buffer))}function n(){return a.createVertexArray()}function P(K){return a.bindVertexArray(K)}function f(K){return a.deleteVertexArray(K)}function h(K,m,S,g){let z=g.wireframe===!0,Y=i[m.id];Y===void 0&&(Y={},i[m.id]=Y);let u=K.isInstancedMesh===!0?K.id:0,E=Y[u];E===void 0&&(E={},Y[u]=E);let q=E[S.id];q===void 0&&(q={},E[S.id]=q);let UU=q[z];return UU===void 0&&(UU=L(n()),q[z]=UU),UU}function L(K){let m=[],S=[],g=[];for(let z=0;z<e;z++)m[z]=0,S[z]=0,g[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:m,enabledAttributes:S,attributeDivisors:g,object:K,attributes:{},index:null}}function s(K,m,S,g){let z=r.attributes,Y=m.attributes,u=0,E=S.getAttributes();for(let q in E)if(E[q].location>=0){let hU=z[q],jU=Y[q];if(jU===void 0&&(q==="instanceMatrix"&&K.instanceMatrix&&(jU=K.instanceMatrix),q==="instanceColor"&&K.instanceColor&&(jU=K.instanceColor)),hU===void 0||hU.attribute!==jU||jU&&hU.data!==jU.data)return!0;u++}return r.attributesNum!==u||r.index!==g}function B(K,m,S,g){let z={},Y=m.attributes,u=0,E=S.getAttributes();for(let q in E)if(E[q].location>=0){let hU=Y[q];hU===void 0&&(q==="instanceMatrix"&&K.instanceMatrix&&(hU=K.instanceMatrix),q==="instanceColor"&&K.instanceColor&&(hU=K.instanceColor));let jU={};jU.attribute=hU,hU&&hU.data&&(jU.data=hU.data),z[q]=jU,u++}r.attributes=z,r.attributesNum=u,r.index=g}function b(){let K=r.newAttributes;for(let m=0,S=K.length;m<S;m++)K[m]=0}function c(K){H(K,0)}function H(K,m){let S=r.newAttributes,g=r.enabledAttributes,z=r.attributeDivisors;S[K]=1,g[K]===0&&(a.enableVertexAttribArray(K),g[K]=1),z[K]!==m&&(a.vertexAttribDivisor(K,m),z[K]=m)}function p(){let K=r.newAttributes,m=r.enabledAttributes;for(let S=0,g=m.length;S<g;S++)m[S]!==K[S]&&(a.disableVertexAttribArray(S),m[S]=0)}function C(K,m,S,g,z,Y,u){u===!0?a.vertexAttribIPointer(K,m,S,z,Y):a.vertexAttribPointer(K,m,S,g,z,Y)}function X(K,m,S,g){b();let z=g.attributes,Y=S.getAttributes(),u=m.defaultAttributeValues;for(let E in Y){let q=Y[E];if(q.location>=0){let UU=z[E];if(UU===void 0&&(E==="instanceMatrix"&&K.instanceMatrix&&(UU=K.instanceMatrix),E==="instanceColor"&&K.instanceColor&&(UU=K.instanceColor)),UU!==void 0){let hU=UU.normalized,jU=UU.itemSize,vU=U.get(UU);if(vU===void 0)continue;let w=vU.buffer,CU=vU.type,oU=vU.bytesPerElement,xU=CU===a.INT||CU===a.UNSIGNED_INT||UU.gpuType===tD;if(UU.isInterleavedBufferAttribute){let IU=UU.data,kU=IU.isInterleavedBuffer===!0?IU.stride:IU.itemSize,le=UU.offset;if(IU.isInstancedInterleavedBuffer||IU.isInstancedBufferAttribute){for(let GU=0;GU<q.locationSize;GU++)H(q.location+GU,IU.meshPerAttribute);K.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=IU.meshPerAttribute*IU.count)}else for(let GU=0;GU<q.locationSize;GU++)c(q.location+GU);a.bindBuffer(a.ARRAY_BUFFER,w);for(let GU=0;GU<q.locationSize;GU++)C(q.location+GU,jU/q.locationSize,CU,hU,kU*oU,(le+jU/q.locationSize*GU)*oU,xU)}else{if(UU.isInstancedBufferAttribute){for(let IU=0;IU<q.locationSize;IU++)H(q.location+IU,UU.meshPerAttribute);K.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=UU.meshPerAttribute*UU.count)}else for(let IU=0;IU<q.locationSize;IU++)c(q.location+IU);a.bindBuffer(a.ARRAY_BUFFER,w);for(let IU=0;IU<q.locationSize;IU++)C(q.location+IU,jU/q.locationSize,CU,hU,jU*oU,jU/q.locationSize*IU*oU,xU)}}else if(u!==void 0){let hU=u[E];if(hU!==void 0)switch(hU.length){case 2:a.vertexAttrib2fv(q.location,hU);break;case 3:a.vertexAttrib3fv(q.location,hU);break;case 4:a.vertexAttrib4fv(q.location,hU);break;default:a.vertexAttrib1fv(q.location,hU)}}}}p()}function F(){M();for(let K in i){let m=i[K];for(let S in m){let g=m[S];for(let z in g){let Y=g[z];for(let u in Y)f(Y[u].object),delete Y[u];delete g[z]}}delete i[K]}}function J(K){if(i[K.id]===void 0)return;let m=i[K.id];for(let S in m){let g=m[S];for(let z in g){let Y=g[z];for(let u in Y)f(Y[u].object),delete Y[u];delete g[z]}}delete i[K.id]}function $(K){for(let m in i){let S=i[m];for(let g in S){let z=S[g];if(z[K.id]===void 0)continue;let Y=z[K.id];for(let u in Y)f(Y[u].object),delete Y[u];delete z[K.id]}}}function A(K){for(let m in i){let S=i[m],g=K.isInstancedMesh===!0?K.id:0,z=S[g];if(z!==void 0){for(let Y in z){let u=z[Y];for(let E in u)f(u[E].object),delete u[E];delete z[Y]}delete S[g],Object.keys(S).length===0&&delete i[m]}}}function M(){I(),d=!0,r!==t&&(r=t,P(r.object))}function I(){t.geometry=null,t.program=null,t.wireframe=!1}return{setup:D,reset:M,resetDefaultState:I,dispose:F,releaseStatesOfGeometry:J,releaseStatesOfObject:A,releaseStatesOfProgram:$,initAttributes:b,enableAttribute:c,disableUnusedAttributes:p}}function Nc(a,U,e){let i;function t(n){i=n}function r(n,P){a.drawArrays(i,n,P),e.update(P,i,1)}function d(n,P,f){f!==0&&(a.drawArraysInstanced(i,n,P,f),e.update(P,i,f))}function D(n,P,f){if(f===0)return;U.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,n,0,P,0,f);let L=0;for(let s=0;s<f;s++)L+=P[s];e.update(L,i,1)}this.setMode=t,this.render=r,this.renderInstances=d,this.renderMultiDraw=D}function xc(a,U,e,i){let t;function r(){if(t!==void 0)return t;if(U.has("EXT_texture_filter_anisotropic")===!0){let $=U.get("EXT_texture_filter_anisotropic");t=a.getParameter($.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else t=0;return t}function d($){return!($!==yi&&i.convert($)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function D($){let A=$===We&&(U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float"));return!($!==$i&&$!==li&&!A&&i.convert($)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function n($){if($==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";$="mediump"}return $==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let P=e.precision!==void 0?e.precision:"highp",f=n(P);f!==P&&(te("WebGLRenderer:",P,"not supported, using",f,"instead."),P=f);let h=e.reversedDepthBuffer===!0&&U.has("EXT_clip_control"),L=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let s=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),B=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=a.getParameter(a.MAX_TEXTURE_SIZE),c=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),H=a.getParameter(a.MAX_VERTEX_ATTRIBS),p=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),C=a.getParameter(a.MAX_VARYING_VECTORS),X=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),F=a.getParameter(a.MAX_SAMPLES),J=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:n,textureFormatReadable:d,textureTypeReadable:D,precision:P,logarithmicDepthBuffer:L,reversedDepthBuffer:h,maxTextures:s,maxVertexTextures:B,maxTextureSize:b,maxCubemapSize:c,maxAttributes:H,maxVertexUniforms:p,maxVaryings:C,maxFragmentUniforms:X,maxSamples:F,samples:J}}function kc(a){let U=this,e=null,i=0,t=!1,r=!1,d=new ki,D=new ne,n={value:null,needsUpdate:!1};this.uniform=n,this.numPlanes=0,this.numIntersection=0,this.init=function(h,L){let s=h.length!==0||L||i!==0||t;return t=L,i=h.length,s},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,L){e=f(h,L,0)},this.setState=function(h,L,s){let B=h.clippingPlanes,b=h.clipIntersection,c=h.clipShadows,H=a.get(h);if(!t||B===null||B.length===0||r&&!c)r?f(null):P();else{let p=r?0:i,C=p*4,X=H.clippingState||null;n.value=X,X=f(B,L,C,s);for(let F=0;F!==C;++F)X[F]=e[F];H.clippingState=X,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=p}};function P(){n.value!==e&&(n.value=e,n.needsUpdate=i>0),U.numPlanes=i,U.numIntersection=0}function f(h,L,s,B){let b=h!==null?h.length:0,c=null;if(b!==0){if(c=n.value,B!==!0||c===null){let H=s+b*4,p=L.matrixWorldInverse;D.getNormalMatrix(p),(c===null||c.length<H)&&(c=new Float32Array(H));for(let C=0,X=s;C!==b;++C,X+=4)d.copy(h[C]).applyMatrix4(p,D),d.normal.toArray(c,X),c[X+3]=d.constant}n.value=c,n.needsUpdate=!0}return U.numPlanes=b,U.numIntersection=0,c}}var FL=256,vc=3,yc=20,yL=256,GL=16,Gc=3,zc=new j,Oc=new gU,rt=class a{constructor(U){this._renderer=U,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kD(U,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(U,e=0,i=.1,t=100,r={}){let{size:d=256,position:D=zc}=r,n=this._renderer;this._setSize(d);let P=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=n.autoClear,L=n.autoClearColor,s=n.autoClearDepth,B=n.autoClearStencil,b=U.background;n.autoClear=!0,n.autoClearColor=!0,n.autoClearDepth=!0,n.autoClearStencil=!0,b===null&&(U.background=n.getClearColor(Oc));let c=new et(i,t,f);return c.position.copy(D),c.update(n,U),n.autoClear=h,n.autoClearColor=L,n.autoClearDepth=s,n.autoClearStencil=B,U.background=b,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(P,e)),this._applyPMREM(P),P}fromEquirectangular(U,e=null){return this._fromTexture(U,e)}fromCubemap(U,e=null){return this._fromTexture(U,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(U,e){return e>0?1-Math.sqrt(1-U/e):0}_setSize(U){this._cubeSize=Math.max(FL,Ar(U))}_fromTexture(U,e){U.mapping===Ja||U.mapping===ka?this._setSize(U.image.length===0?FL:U.image[0].width||U.image[0].image.width):this._setSize(U.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(U,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let U=this._cubeSize,e=vD(U,!1,!1),i=Math.log2(U)-vc;for(let t=0;t<=i;t++)e.texture.mipmaps.push({width:U>>t,height:U>>t});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(U=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||U&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vD(e,!0,U)),this._sourceTarget}_applyPMREM(U){this._ggxMaterial===null&&(this._ggxMaterial=Wc(),this._integrationMaterial=_c());let e=this._cubeSize,i=U.texture.mipmaps.length-1,t=this._ggxMaterial.uniforms;t.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/GL);for(let d=0;d<=i;d++){let D=a.lodToRoughness(d,i);if(d>i-Gc)r.roughness.value=D,this._cubeMapGenerator.render(U,d,this._integrationMaterial);else{let n=D>0?Math.log2(e)+.5*Math.log2(6/(yL*Math.pow(D,4)))+.5:0;t.roughness.value=D,t.lodBias.value=n,this._cubeMapGenerator.render(U,d,this._ggxMaterial)}}}_blur(U,e){this._blurMaterial===null&&(this._blurMaterial=wc());let i=this._blurMaterial,t=i.uniforms,r=this._sourceTarget;t.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,t.envMap.value=r.texture,this._cubeMapGenerator.render(U,0,i),t.envMap.value=U.texture,this._cubeMapGenerator.render(r,0,i)}};function Wc(){return dt("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yL}u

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
	`)}function _c(){return dt("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:GL}},`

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
	`)}function wc(){return dt("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yc}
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
	`)}function UH(a){let U=new WeakMap,e=new WeakMap,i=null;function t(L,s=!1){return L==null?null:s?d(L):r(L)}function r(L){if(L&&L.isTexture){let s=L.mapping;if(s===Hr||s===$r)if(U.has(L)){let B=U.get(L).texture;return D(B,L.mapping)}else{let B=L.image;if(B&&B.height>0){let b=new lr(B.height);return b.fromEquirectangularTexture(a,L),U.set(L,b),L.addEventListener("dispose",P),D(b.texture,L.mapping)}else return null}}return L}function d(L){if(L&&L.isTexture&&L.isPMREMTexture!==!0){let s=L.mapping,B=s===Hr||s===$r,b=s===Ja||s===ka;if(B||b){let c=e.get(L),H=c!==void 0?c.texture.pmremVersion:0;if(L.isRenderTargetTexture&&L.pmremVersion!==H)return i===null&&(i=new rt(a)),c=B?i.fromEquirectangular(L,c):i.fromCubemap(L,c),c.texture.pmremVersion=L.pmremVersion,e.set(L,c),c.texture;if(c!==void 0)return c.texture;{let p=L.image;return B&&p&&p.height>0||b&&p&&n(p)?(i===null&&(i=new rt(a)),c=B?i.fromEquirectangular(L):i.fromCubemap(L),c.texture.pmremVersion=L.pmremVersion,e.set(L,c),L.addEventListener("dispose",f),c.texture):null}}}return L}function D(L,s){return s===Hr?L.mapping=Ja:s===$r&&(L.mapping=ka),L}function n(L){let s=0,B=6;for(let b=0;b<B;b++)L[b]!==void 0&&s++;return s===B}function P(L){let s=L.target;s.removeEventListener("dispose",P);let B=U.get(s);B!==void 0&&(U.delete(s),B.dispose())}function f(L){let s=L.target;s.removeEventListener("dispose",f);let B=e.get(s);B!==void 0&&(e.delete(s),B.dispose())}function h(){U=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:t,dispose:h}}function eH(a){let U={};function e(i){if(U[i]!==void 0)return U[i];let t=a.getExtension(i);return U[i]=t,t}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let t=e(i);return t===null&&ui("WebGLRenderer: "+i+" extension not supported."),t}}}function iH(a,U,e,i){let t={},r=new WeakMap,d=new FinalizationRegistry(B=>delete t[B]);function D(B){n(B.target)}function n(B){B.index!==null&&U.remove(B.index);for(let c in B.attributes)U.remove(B.attributes[c]);B.removeEventListener("dispose",D),delete t[B.id],d.unregister(B);let b=r.get(B);b&&(U.remove(b),r.delete(B)),i.releaseStatesOfGeometry(B),B.isInstancedBufferGeometry===!0&&delete B._maxInstanceCount,e.memory.geometries--}function P(B,b){return t[b.id]!==void 0||(b.addEventListener("dispose",D),t[b.id]=new WeakRef(b),d.register(b,b.id,b),e.memory.geometries++),b}function f(B){let b=B.attributes;for(let c in b)U.update(b[c],a.ARRAY_BUFFER)}function h(B){let b=B.index,c=B.attributes.position,H=0;if(c===void 0)return;let p=b!==null?b.count:c.count-1,C=c.count>=65535?Kt:Vt,X=new C(Math.ceil(p/3)*6,1),F=X.array;if(b!==null){let $=b.array;H=b.version;for(let A=0,M=0;A<p;A+=3){let I=$[A+0],K=$[A+1],m=$[A+2];F[M++]=I,F[M++]=K,F[M++]=K,F[M++]=m,F[M++]=m,F[M++]=I}}else{H=c.version;for(let $=0,A=0;$<p;$+=3){let M=$+0,I=$+1,K=$+2;F[A++]=M,F[A++]=I,F[A++]=I,F[A++]=K,F[A++]=K,F[A++]=M}}X.version=H;let J=r.get(B);J&&U.remove(J),r.set(B,X)}function L(B){let b=r.get(B);if(b){let c=B.index;c!==null&&b.version<c.version&&h(B)}else h(B);return r.get(B)}function s(){for(let B in t){let b=t[B].deref();b!==void 0&&n(b)}}return{get:P,update:f,getWireframeAttribute:L,dispose:s}}function aH(a,U,e){let i;function t(h){i=h}let r,d;function D(h){r=h.type,d=h.bytesPerElement}function n(h,L){a.drawElements(i,L,r,h*d),e.update(L,i,1)}function P(h,L,s){s!==0&&(a.drawElementsInstanced(i,L,r,h*d,s),e.update(L,i,s))}function f(h,L,s){if(s===0)return;U.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,L,0,r,h,0,s);let b=0;for(let c=0;c<s;c++)b+=L[c];e.update(b,i,1)}this.setMode=t,this.setIndex=D,this.render=n,this.renderInstances=P,this.renderMultiDraw=f}function tH(a){let U={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,d,D){switch(e.calls++,d){case a.TRIANGLES:e.triangles+=D*(r/3);break;case a.LINES:e.lines+=D*(r/2);break;case a.LINE_STRIP:e.lines+=D*(r-1);break;case a.LINE_LOOP:e.lines+=D*r;break;case a.POINTS:e.points+=D*r;break;default:ie("WebGLInfo: Unknown draw mode:",d);break}}function t(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:U,render:e,programs:null,autoReset:!0,reset:t,update:i}}function rH(a,U,e){let i=new WeakMap,t=new ue;function r(d,D,n){let P=d.morphTargetInfluences,f=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,h=f!==void 0?f.length:0,L=i.get(D);if(L===void 0||L.count!==h){let M=function(){$.dispose(),i.delete(D),D.removeEventListener("dispose",M)};L!==void 0&&L.texture.dispose();let s=D.morphAttributes.position!==void 0,B=D.morphAttributes.normal!==void 0,b=D.morphAttributes.color!==void 0,c=D.morphAttributes.position||[],H=D.morphAttributes.normal||[],p=D.morphAttributes.color||[],C=0;s===!0&&(C=1),B===!0&&(C=2),b===!0&&(C=3);let X=D.attributes.position.count*C,F=1;X>U.maxTextureSize&&(F=Math.ceil(X/U.maxTextureSize),X=U.maxTextureSize);let J=new Float32Array(X*F*4*h),$=new ut(J,X,F,h);$.type=li,$.needsUpdate=!0;let A=C*4;for(let I=0;I<h;I++){let K=c[I],m=H[I],S=p[I],g=X*F*4*I;for(let z=0;z<K.count;z++){let Y=z*A;s===!0&&(t.fromBufferAttribute(K,z),J[g+Y+0]=t.x,J[g+Y+1]=t.y,J[g+Y+2]=t.z,J[g+Y+3]=0),B===!0&&(t.fromBufferAttribute(m,z),J[g+Y+4]=t.x,J[g+Y+5]=t.y,J[g+Y+6]=t.z,J[g+Y+7]=0),b===!0&&(t.fromBufferAttribute(S,z),J[g+Y+8]=t.x,J[g+Y+9]=t.y,J[g+Y+10]=t.z,J[g+Y+11]=S.itemSize===4?t.w:1)}}L={count:h,texture:$,size:new DU(X,F)},i.set(D,L),D.addEventListener("dispose",M)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)n.getUniforms().setValue(a,"morphTexture",d.morphTexture,e);else{let s=0;for(let b=0;b<P.length;b++)s+=P[b];let B=D.morphTargetsRelative?1:1-s;n.getUniforms().setValue(a,"morphTargetBaseInfluence",B),n.getUniforms().setValue(a,"morphTargetInfluences",P)}n.getUniforms().setValue(a,"morphTargetsTexture",L.texture,e),n.getUniforms().setValue(a,"morphTargetsTextureSize",L.size)}return{update:r}}function dH(a,U,e,i,t){let r=new WeakMap;function d(P){let f=t.render.frame,h=P.geometry,L=U.get(P,h);if(r.get(L)!==f&&(U.update(L),r.set(L,f)),P.isInstancedMesh&&(P.hasEventListener("dispose",n)===!1&&P.addEventListener("dispose",n),r.get(P)!==f&&(e.update(P.instanceMatrix,a.ARRAY_BUFFER),P.instanceColor!==null&&e.update(P.instanceColor,a.ARRAY_BUFFER),r.set(P,f))),P.isSkinnedMesh){let s=P.skeleton;r.get(s)!==f&&(s.update(),r.set(s,f))}return L}function D(){r=new WeakMap}function n(P){let f=P.target;f.removeEventListener("dispose",n),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:d,dispose:D}}var DH={[Pr]:"LINEAR_TONE_MAPPING",[fr]:"REINHARD_TONE_MAPPING",[Lr]:"CINEON_TONE_MAPPING",[L0]:"ACES_FILMIC_TONE_MAPPING",[sr]:"AGX_TONE_MAPPING",[cr]:"NEUTRAL_TONE_MAPPING",[hr]:"CUSTOM_TONE_MAPPING"};function nH(a,U,e,i,t,r){let d=new Ne(U,e,{type:a,depthBuffer:t,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),D=null,n=null,P=null,f=new Se;f.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new De([0,2,0,0,2,0],2));let h=new _0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),L=new $U(f,h),s=new n0(-1,1,1,-1,0,1),B=null,b=null,c=!1,H,p=null,C=[],X=!1,F=performance.now();this.setSize=function(J,$){d.setSize(J,$),D!==null&&D.setSize(J,$),n!==null&&n.setSize(J,$);for(let A=0;A<C.length;A++){let M=C[A];M.setSize&&M.setSize(J,$)}},this.setEffects=function(J){C=J,X=C.length>0&&C[0].isRenderPass===!0;let $=d.width,A=d.height;C.length>0&&D===null&&(D=new Ne($,A,{type:We,depthBuffer:!1,stencilBuffer:!1}),n=new Ne($,A,{type:We,depthBuffer:!1,stencilBuffer:!1}));let M=t===!0&&C.some(I=>I.needsDepthTexture===!0);M!==(d.depthTexture!==null)&&(M===!0&&P===null&&(P=new pa($,A),r===!0&&(P.format=na,P.type=s0)),d.dispose(),d.depthTexture=M?P:null,d.resolveDepthBuffer=M,d.storeMultisampledDepthBuffer=M);for(let I=0;I<C.length;I++){let K=C[I];K.setSize&&K.setSize($,A),M&&K.needsDepthTexture===!0&&K.setDepthTexture&&K.setDepthTexture(P)}},this.begin=function(J,$){if(c||J.toneMapping===Da&&C.length===0)return!1;if(p=$,$!==null){let A=$.width,M=$.height;(d.width!==A||d.height!==M)&&this.setSize(A,M)}return X===!1&&J.setRenderTarget(d),H=J.toneMapping,J.toneMapping=Da,!0},this.hasRenderPass=function(){return X},this.end=function(J){J.toneMapping=H,c=!0;let $=performance.now(),A=($-F)/1e3;F=$;let M=d,I=D;for(let K=0;K<C.length;K++){let m=C[K];m.enabled!==!1&&(m.render(J,I,M,A),m.needsSwap!==!1&&(M=I,I=I===D?n:D))}if(B!==J.outputColorSpace||b!==J.toneMapping){B=J.outputColorSpace,b=J.toneMapping,h.defines={},pe.getTransfer(B)===Fe&&(h.defines.SRGB_TRANSFER="");let K=DH[b];K&&(h.defines[K]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,J.setRenderTarget(p),J.render(L,s),p=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){d.dispose(),D!==null&&D.dispose(),n!==null&&n.dispose(),P!==null&&P.dispose(),f.dispose(),h.dispose()}}var zL=new si,OL=new pa(1,1),WL=new Nt(1),_L=new ut,wL=new Md,Uh=new gt,IL=[],QL=[],EL=new Float32Array(16),SL=new Float32Array(9),jL=new Float32Array(4);function Dt(a,U,e){let i=a[0];if(i<=0||i>0)return a;let t=U*e,r=IL[t];if(r===void 0&&(r=new Float32Array(t),IL[t]=r),U!==0){i.toArray(r,0);for(let d=1,D=0;d!==U;++d)D+=e,a[d].toArray(r,D)}return r}function _e(a,U){if(a.length!==U.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==U[e])return!1;return!0}function we(a,U){for(let e=0,i=U.length;e<i;e++)a[e]=U[e]}function GD(a,U){let e=QL[U];e===void 0&&(e=new Int32Array(U),QL[U]=e);for(let i=0;i!==U;++i)e[i]=a.allocateTextureUnit();return e}function PH(a,U){let e=this.cache;e[0]!==U&&(a.uniform1f(this.addr,U),e[0]=U)}function fH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(a.uniform2f(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(_e(e,U))return;a.uniform2fv(this.addr,U),we(e,U)}}function LH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(a.uniform3f(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else if(U.r!==void 0)(e[0]!==U.r||e[1]!==U.g||e[2]!==U.b)&&(a.uniform3f(this.addr,U.r,U.g,U.b),e[0]=U.r,e[1]=U.g,e[2]=U.b);else{if(_e(e,U))return;a.uniform3fv(this.addr,U),we(e,U)}}function hH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(a.uniform4f(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(_e(e,U))return;a.uniform4fv(this.addr,U),we(e,U)}}function sH(a,U){let e=this.cache,i=U.elements;if(i===void 0){if(_e(e,U))return;a.uniformMatrix2fv(this.addr,!1,U),we(e,U)}else{if(_e(e,i))return;jL.set(i),a.uniformMatrix2fv(this.addr,!1,jL),we(e,i)}}function cH(a,U){let e=this.cache,i=U.elements;if(i===void 0){if(_e(e,U))return;a.uniformMatrix3fv(this.addr,!1,U),we(e,U)}else{if(_e(e,i))return;SL.set(i),a.uniformMatrix3fv(this.addr,!1,SL),we(e,i)}}function HH(a,U){let e=this.cache,i=U.elements;if(i===void 0){if(_e(e,U))return;a.uniformMatrix4fv(this.addr,!1,U),we(e,U)}else{if(_e(e,i))return;EL.set(i),a.uniformMatrix4fv(this.addr,!1,EL),we(e,i)}}function $H(a,U){let e=this.cache;U=Number(U),e[0]!==U&&(a.uniform1i(this.addr,U),e[0]=U)}function BH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(a.uniform2i(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(_e(e,U))return;a.uniform2iv(this.addr,U),we(e,U)}}function bH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(a.uniform3i(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else{if(_e(e,U))return;a.uniform3iv(this.addr,U),we(e,U)}}function TH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(a.uniform4i(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(_e(e,U))return;a.uniform4iv(this.addr,U),we(e,U)}}function RH(a,U){let e=this.cache;e[0]!==U&&(a.uniform1ui(this.addr,U),e[0]=U)}function pH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(a.uniform2ui(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(_e(e,U))return;a.uniform2uiv(this.addr,U),we(e,U)}}function XH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(a.uniform3ui(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else{if(_e(e,U))return;a.uniform3uiv(this.addr,U),we(e,U)}}function AH(a,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(a.uniform4ui(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(_e(e,U))return;a.uniform4uiv(this.addr,U),we(e,U)}}function zD(a){return a.version===0&&(a.compareFunction=rP,a.needsUpdate=!0),a}function JH(a,U,e){let i=this.cache,t=e.allocateTextureUnit();i[0]!==t&&(a.uniform1i(this.addr,t),i[0]=t);let r;this.type===a.SAMPLER_2D_SHADOW?r=zD(OL):r=zL,e.setTexture2D(U||r,t)}function CH(a,U,e){let i=this.cache,t=e.allocateTextureUnit();i[0]!==t&&(a.uniform1i(this.addr,t),i[0]=t),e.setTexture3D(U||wL,t)}function lH(a,U,e){let i=this.cache,t=e.allocateTextureUnit();i[0]!==t&&(a.uniform1i(this.addr,t),i[0]=t);let r;this.type===a.SAMPLER_CUBE_SHADOW?r=zD(WL):r=Uh,e.setTextureCube(U||r,t)}function FH(a,U,e){let i=this.cache,t=e.allocateTextureUnit();i[0]!==t&&(a.uniform1i(this.addr,t),i[0]=t),e.setTexture2DArray(U||_L,t)}function IH(a){switch(a){case 5126:return PH;case 35664:return fH;case 35665:return LH;case 35666:return hH;case 35674:return sH;case 35675:return cH;case 35676:return HH;case 5124:case 35670:return $H;case 35667:case 35671:return BH;case 35668:case 35672:return bH;case 35669:case 35673:return TH;case 5125:return RH;case 36294:return pH;case 36295:return XH;case 36296:return AH;case 35678:case 36198:case 36298:case 36306:case 35682:return JH;case 35679:case 36299:case 36307:return CH;case 35680:case 36300:case 36308:case 36293:return lH;case 36289:case 36303:case 36311:case 36292:return FH}}function QH(a,U){a.uniform1fv(this.addr,U)}function EH(a,U){let e=Dt(U,this.size,2);a.uniform2fv(this.addr,e)}function SH(a,U){let e=Dt(U,this.size,3);a.uniform3fv(this.addr,e)}function jH(a,U){let e=Dt(U,this.size,4);a.uniform4fv(this.addr,e)}function uH(a,U){let e=Dt(U,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function MH(a,U){let e=Dt(U,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function oH(a,U){let e=Dt(U,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function VH(a,U){a.uniform1iv(this.addr,U)}function KH(a,U){a.uniform2iv(this.addr,U)}function ZH(a,U){a.uniform3iv(this.addr,U)}function YH(a,U){a.uniform4iv(this.addr,U)}function mH(a,U){a.uniform1uiv(this.addr,U)}function qH(a,U){a.uniform2uiv(this.addr,U)}function gH(a,U){a.uniform3uiv(this.addr,U)}function NH(a,U){a.uniform4uiv(this.addr,U)}function xH(a,U,e){let i=this.cache,t=U.length,r=GD(e,t);_e(i,r)||(a.uniform1iv(this.addr,r),we(i,r));let d;this.type===a.SAMPLER_2D_SHADOW?d=zD(OL):d=zL;for(let D=0;D!==t;++D)e.setTexture2D(U[D]||d,r[D])}function kH(a,U,e){let i=this.cache,t=U.length,r=GD(e,t);_e(i,r)||(a.uniform1iv(this.addr,r),we(i,r));for(let d=0;d!==t;++d)e.setTexture3D(U[d]||wL,r[d])}function vH(a,U,e){let i=this.cache,t=U.length,r=GD(e,t);_e(i,r)||(a.uniform1iv(this.addr,r),we(i,r));let d;this.type===a.SAMPLER_CUBE_SHADOW?d=zD(WL):d=Uh;for(let D=0;D!==t;++D)e.setTextureCube(U[D]||d,r[D])}function yH(a,U,e){let i=this.cache,t=U.length,r=GD(e,t);_e(i,r)||(a.uniform1iv(this.addr,r),we(i,r));for(let d=0;d!==t;++d)e.setTexture2DArray(U[d]||_L,r[d])}function GH(a){switch(a){case 5126:return QH;case 35664:return EH;case 35665:return SH;case 35666:return jH;case 35674:return uH;case 35675:return MH;case 35676:return oH;case 5124:case 35670:return VH;case 35667:case 35671:return KH;case 35668:case 35672:return ZH;case 35669:case 35673:return YH;case 5125:return mH;case 36294:return qH;case 36295:return gH;case 36296:return NH;case 35678:case 36198:case 36298:case 36306:case 35682:return xH;case 35679:case 36299:case 36307:return kH;case 35680:case 36300:case 36308:case 36293:return vH;case 36289:case 36303:case 36311:case 36292:return yH}}var CP=class{constructor(U,e,i){this.id=U,this.addr=i,this.cache=[],this.type=e.type,this.setValue=IH(e.type)}},lP=class{constructor(U,e,i){this.id=U,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=GH(e.type)}},FP=class{constructor(U){this.id=U,this.seq=[],this.map={}}setValue(U,e,i){let t=this.seq;for(let r=0,d=t.length;r!==d;++r){let D=t[r];D.setValue(U,e[D.id],i)}}},XP=/(\w+)(\])?(\[|\.)?/g;function uL(a,U){a.seq.push(U),a.map[U.id]=U}function zH(a,U,e){let i=a.name,t=i.length;for(XP.lastIndex=0;;){let r=XP.exec(i),d=XP.lastIndex,D=r[1],n=r[2]==="]",P=r[3];if(n&&(D=D|0),P===void 0||P==="["&&d+2===t){uL(e,P===void 0?new CP(D,a,U):new lP(D,a,U));break}else{let h=e.map[D];h===void 0&&(h=new FP(D),uL(e,h)),e=h}}}var tt=class{constructor(U,e){this.seq=[],this.map={};let i=U.getProgramParameter(e,U.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){let D=U.getActiveUniform(e,d),n=U.getUniformLocation(e,D.name);zH(D,n,this)}let t=[],r=[];for(let d of this.seq)d.type===U.SAMPLER_2D_SHADOW||d.type===U.SAMPLER_CUBE_SHADOW||d.type===U.SAMPLER_2D_ARRAY_SHADOW?t.push(d):r.push(d);t.length>0&&(this.seq=t.concat(r))}setValue(U,e,i,t){let r=this.map[e];r!==void 0&&r.setValue(U,i,t)}setOptional(U,e,i){let t=e[i];t!==void 0&&this.setValue(U,i,t)}static upload(U,e,i,t){for(let r=0,d=e.length;r!==d;++r){let D=e[r],n=i[D.id];n.needsUpdate!==!1&&D.setValue(U,n.value,t)}}static seqWithValue(U,e){let i=[];for(let t=0,r=U.length;t!==r;++t){let d=U[t];d.id in e&&i.push(d)}return i}};function ML(a,U,e){let i=a.createShader(U);return a.shaderSource(i,e),a.compileShader(i),i}var OH=37297,WH=0;function _H(a,U){let e=a.split(`
`),i=[],t=Math.max(U-6,0),r=Math.min(U+6,e.length);for(let d=t;d<r;d++){let D=d+1;i.push(`${D===U?">":" "} ${D}: ${e[d]}`)}return i.join(`
`)}var oL=new ne;function wH(a){pe._getMatrix(oL,pe.workingColorSpace,a);let U=`mat3( ${oL.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(a)){case Et:return[U,"LinearTransferOETF"];case Fe:return[U,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",a),[U,"LinearTransferOETF"]}}function VL(a,U,e){let i=a.getShaderParameter(U,a.COMPILE_STATUS),r=(a.getShaderInfoLog(U)||"").trim();if(i&&r==="")return"";let d=/ERROR: 0:(\d+)/.exec(r);if(d){let D=parseInt(d[1]);return e.toUpperCase()+`

`+r+`

`+_H(a.getShaderSource(U),D)}else return r}function U$(a,U){let e=wH(U);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e$={[Pr]:"Linear",[fr]:"Reinhard",[Lr]:"Cineon",[L0]:"ACESFilmic",[sr]:"AgX",[cr]:"Neutral",[hr]:"Custom"};function i$(a,U){let e=e$[U];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",U),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xD=new j;function a$(){pe.getLuminanceCoefficients(xD);let a=xD.x.toFixed(4),U=xD.y.toFixed(4),e=xD.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${U}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t$(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function r$(a){let U=[];for(let e in a){let i=a[e];i!==!1&&U.push("#define "+e+" "+i)}return U.join(`
`)}function d$(a,U){let e={},i=a.getProgramParameter(U,a.ACTIVE_ATTRIBUTES);for(let t=0;t<i;t++){let r=a.getActiveAttrib(U,t),d=r.name,D=1;r.type===a.FLOAT_MAT2&&(D=2),r.type===a.FLOAT_MAT3&&(D=3),r.type===a.FLOAT_MAT4&&(D=4),e[d]={type:r.type,location:a.getAttribLocation(U,d),locationSize:D}}return e}function Cr(a){return a!==""}function KL(a,U){let e=U.numSpotLightShadows+U.numSpotLightMaps-U.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,U.numSunLights).replace(/NUM_DIR_LIGHTS/g,U.numDirLights).replace(/NUM_SPOT_LIGHTS/g,U.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,U.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,U.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,U.numPointLights).replace(/NUM_HEMI_LIGHTS/g,U.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,U.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,U.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,U.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,U.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,U.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,U.numLightProbeGrids)}function ZL(a,U){return a.replace(/NUM_CLIPPING_PLANES/g,U.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,U.numClippingPlanes-U.numClipIntersection)}var D$=/^[ \t]*#include +<([\w\d./]+)>/gm;function IP(a){return a.replace(D$,n$)}function n$(a,U){let e=be[U];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+U+">");return IP(e)}var P$=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function YL(a){return a.replace(P$,f$)}function f$(a,U,e,i){let t="";for(let r=parseInt(U);r<parseInt(e);r++)t+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return t}function mL(a){let U=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?U+=`
#define HIGH_PRECISION`:a.precision==="mediump"?U+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(U+=`
#define LOW_PRECISION`),U}var L$={[nr]:"SHADOWMAP_TYPE_PCF",[it]:"SHADOWMAP_TYPE_VSM"};function h$(a){return L$[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s$={[ka]:"ENVMAP_MODE_REFRACTION"};function c$(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":s$[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H$={[Gn]:"ENVMAP_BLENDING_MULTIPLY",[eL]:"ENVMAP_BLENDING_MIX",[iL]:"ENVMAP_BLENDING_ADD"};function $$(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":H$[a.combine]||"ENVMAP_BLENDING_NONE"}function B$(a,U,e,i){let t=a.getContext(),r=e.defines,d=e.vertexShader,D=e.fragmentShader,n=h$(e),P=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=c$(e),h=$$(e),L=t$(e),s=r$(r),B=t.createProgram(),b,c,H=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,s].filter(Cr).join(`
`),b.length>0&&(b+=`
`),c=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,s].filter(Cr).join(`
`),c.length>0&&(c+=`
`)):(b=[mL(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,s,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+n:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),c=[mL(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,s,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+P:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+n:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Da?"#define TONE_MAPPING":"",e.toneMapping!==Da?be.tonemapping_pars_fragment:"",e.toneMapping!==Da?i$("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,U$("linearToOutputTexel",e.outputColorSpace),a$(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),d=IP(d),d=KL(d,e),d=ZL(d,e),D=IP(D),D=KL(D,e),D=ZL(D,e),d=YL(d),D=YL(D),e.isRawShaderMaterial!==!0&&(H=`#version 300 es
`,b=[L,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,c=["#define varying in",e.glslVersion===DP?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===DP?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let p=H+b+d,C=H+c+D,X=ML(t,t.VERTEX_SHADER,p),F=ML(t,t.FRAGMENT_SHADER,C);t.attachShader(B,X),t.attachShader(B,F),e.index0AttributeName!==void 0?t.bindAttribLocation(B,0,e.index0AttributeName):e.hasPositionAttribute===!0&&t.bindAttribLocation(B,0,"position"),t.linkProgram(B);function J(I){if(a.debug.checkShaderErrors){let K=t.getProgramInfoLog(B)||"",m=t.getShaderInfoLog(X)||"",S=t.getShaderInfoLog(F)||"",g=K.trim(),z=m.trim(),Y=S.trim(),u=!0,E=!0;if(t.getProgramParameter(B,t.LINK_STATUS)===!1)if(u=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(t,B,X,F);else{let q=VL(t,X,"vertex"),UU=VL(t,F,"fragment");ie("WebGLProgram: Shader Error "+t.getError()+" - VALIDATE_STATUS "+t.getProgramParameter(B,t.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+g+`
`+q+`
`+UU)}else g!==""?te("WebGLProgram: Program Info Log:",g):(z===""||Y==="")&&(E=!1);E&&(I.diagnostics={runnable:u,programLog:g,vertexShader:{log:z,prefix:b},fragmentShader:{log:Y,prefix:c}})}t.deleteShader(X),t.deleteShader(F),$=new tt(t,B),A=d$(t,B)}let $;this.getUniforms=function(){return $===void 0&&J(this),$};let A;this.getAttributes=function(){return A===void 0&&J(this),A};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=t.getProgramParameter(B,OH)),M},this.destroy=function(){i.releaseStatesOfProgram(this),t.deleteProgram(B),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WH++,this.cacheKey=U,this.usedTimes=1,this.program=B,this.vertexShader=X,this.fragmentShader=F,this}var b$=0,QP=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(U,e,i){let t=this._getShaderCacheForMaterial(U);return t.has(e)===!1&&(t.add(e),e.usedTimes++),t.has(i)===!1&&(t.add(i),i.usedTimes++),this}remove(U){let e=this.materialCache.get(U);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(U),this}getVertexShaderStage(U){return this._getShaderStage(U.vertexShader)}getFragmentShaderStage(U){return this._getShaderStage(U.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(U){let e=this.materialCache,i=e.get(U);return i===void 0&&(i=new Set,e.set(U,i)),i}_getShaderStage(U){let e=this.shaderCache,i=e.get(U);return i===void 0&&(i=new EP(U),e.set(U,i)),i}},EP=class{constructor(U){this.id=b$++,this.code=U,this.usedTimes=0}};function T$(a){return a===va||a===pr||a===Xr}function R$(a,U,e,i,t,r){let d=new Mt,D=new QP,n=new Set,P=[],f=new Map,h=i.logarithmicDepthBuffer,L={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function s($){return n.add($),$===0?"uv":`uv${$}`}function B($,A,M,I,K,m){let S=I.fog,g=K.geometry,z=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?I.environment:null,Y=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,u=U.get($.envMap||z,Y),E=L[$.type],q=i.precision;$.precision!==null&&(q=i.getMaxPrecision($.precision),q!==$.precision&&te("WebGLProgram.getParameters:",$.precision,"not supported, using",q,"instead."));let UU=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,hU=UU!==void 0?UU.length:0,jU=0;g.morphAttributes.position!==void 0&&(jU=1),g.morphAttributes.normal!==void 0&&(jU=2),g.morphAttributes.color!==void 0&&(jU=3);let vU,w,CU,oU;if(E){let EU=fa[E];vU=EU.vertexShader,w=EU.fragmentShader}else{vU=$.vertexShader,w=$.fragmentShader;let EU=D.getVertexShaderStage($),Le=D.getFragmentShaderStage($);D.update($,EU,Le),CU=EU.id,oU=Le.id}let xU=a.getRenderTarget(),IU=a.state.buffers.depth.getReversed(),kU=K.isInstancedMesh===!0,le=K.isBatchedMesh===!0,GU=!!$.map,re=!!$.matcap,Te=!!u,dU=Te&&u.isPMREMTexture===!0,XU=!!$.aoMap,RU=!!$.lightMap,VU=!!$.bumpMap&&$.wireframe===!1,lU=!!$.normalMap,OU=!!$.displacementMap,YU=!!$.emissiveMap,de=!!$.metalnessMap,Pe=!!$.roughnessMap,He=$.anisotropy>0,o=$.clearcoat>0,je=$.diffuseRoughness>0,se=$.dispersion>0,Je=$.retroreflectivity>0,AU=$.iridescence>0,Qe=$.sheen>0,WU=$.transmission>0,wU=He&&!!$.anisotropyMap,l=o&&!!$.clearcoatMap,T=o&&!!$.clearcoatNormalMap,N=o&&!!$.clearcoatRoughnessMap,nU=je&&!!$.diffuseRoughnessMap,aU=AU&&!!$.iridescenceMap,y=AU&&!!$.iridescenceThicknessMap,iU=Qe&&!!$.sheenColorMap,k=Qe&&!!$.sheenRoughnessMap,W=!!$.specularMap,BU=!!$.specularColorMap,KU=!!$.specularIntensityMap,Q=WU&&!!$.transmissionMap,_=WU&&!!$.thicknessMap,PU=!!$.gradientMap,bU=!!$.alphaMap,pU=$.alphaTest>0,SU=!!$.alphaHash,Ue=!!$.extensions,LU=Da;$.toneMapped&&(xU===null||xU.isXRRenderTarget===!0)&&(LU=a.toneMapping);let fe=dU?u.isCompressedCubeTexture?u.image[0].mipmaps:u.mipmaps:null,mU={shaderID:E,shaderType:$.type,shaderName:$.name,vertexShader:vU,fragmentShader:w,defines:$.defines,customVertexShaderID:CU,customFragmentShaderID:oU,isRawShaderMaterial:$.isRawShaderMaterial===!0,glslVersion:$.glslVersion,precision:q,batching:le,batchingColor:le&&K._colorsTexture!==null,instancing:kU,instancingColor:kU&&K.instanceColor!==null,instancingMorph:kU&&K.morphTexture!==null,outputColorSpace:xU===null?a.outputColorSpace:xU.isXRRenderTarget===!0?xU.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!$.alphaToCoverage,map:GU,matcap:re,envMap:Te,envMapMode:Te&&u.mapping,envMapPMREM:dU,envMapMaxLod:dU?fe.length-1:null,envMapSize:dU?fe[0].width:null,aoMap:XU,lightMap:RU,bumpMap:VU,normalMap:lU,displacementMap:OU,emissiveMap:YU,normalMapObjectSpace:lU&&$.normalMapType===rL,normalMapTangentSpace:lU&&$.normalMapType===qD,packedNormalMap:lU&&$.normalMapType===qD&&T$($.normalMap.format),metalnessMap:de,roughnessMap:Pe,anisotropy:He,anisotropyMap:wU,clearcoat:o,clearcoatMap:l,clearcoatNormalMap:T,clearcoatRoughnessMap:N,diffuseRoughness:je,diffuseRoughnessMap:nU,dispersion:se,retroreflection:Je,iridescence:AU,iridescenceMap:aU,iridescenceThicknessMap:y,sheen:Qe,sheenColorMap:iU,sheenRoughnessMap:k,specularMap:W,specularColorMap:BU,specularIntensityMap:KU,transmission:WU,transmissionMap:Q,thicknessMap:_,gradientMap:PU,opaque:$.transparent===!1&&$.blending===xa&&$.alphaToCoverage===!1,alphaMap:bU,alphaTest:pU,alphaHash:SU,combine:$.combine,mapUv:GU&&s($.map.channel),aoMapUv:XU&&s($.aoMap.channel),lightMapUv:RU&&s($.lightMap.channel),bumpMapUv:VU&&s($.bumpMap.channel),normalMapUv:lU&&s($.normalMap.channel),displacementMapUv:OU&&s($.displacementMap.channel),emissiveMapUv:YU&&s($.emissiveMap.channel),metalnessMapUv:de&&s($.metalnessMap.channel),roughnessMapUv:Pe&&s($.roughnessMap.channel),anisotropyMapUv:wU&&s($.anisotropyMap.channel),clearcoatMapUv:l&&s($.clearcoatMap.channel),clearcoatNormalMapUv:T&&s($.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&s($.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nU&&s($.diffuseRoughnessMap.channel),iridescenceMapUv:aU&&s($.iridescenceMap.channel),iridescenceThicknessMapUv:y&&s($.iridescenceThicknessMap.channel),sheenColorMapUv:iU&&s($.sheenColorMap.channel),sheenRoughnessMapUv:k&&s($.sheenRoughnessMap.channel),specularMapUv:W&&s($.specularMap.channel),specularColorMapUv:BU&&s($.specularColorMap.channel),specularIntensityMapUv:KU&&s($.specularIntensityMap.channel),transmissionMapUv:Q&&s($.transmissionMap.channel),thicknessMapUv:_&&s($.thicknessMap.channel),alphaMapUv:bU&&s($.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(lU||He),vertexNormals:!!g.attributes.normal,vertexColors:$.vertexColors,vertexAlphas:$.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!g.attributes.uv&&(GU||bU),fog:!!S,useFog:$.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:$.wireframe===!1&&($.flatShading===!0||g.attributes.normal===void 0&&lU===!1&&($.isMeshLambertMaterial||$.isMeshPhongMaterial||$.isMeshStandardMaterial||$.isMeshPhysicalMaterial)),sizeAttenuation:$.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:IU,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:g.attributes.position!==void 0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:hU,morphTextureStride:jU,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:m.filter(EU=>EU.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:$.dithering,shadowMapEnabled:a.shadowMap.enabled&&M.length>0,shadowMapType:a.shadowMap.type,toneMapping:LU,decodeVideoTexture:GU&&$.map.isVideoTexture===!0&&pe.getTransfer($.map.colorSpace)===Fe,decodeVideoTextureEmissive:YU&&$.emissiveMap.isVideoTexture===!0&&pe.getTransfer($.emissiveMap.colorSpace)===Fe,premultipliedAlpha:$.premultipliedAlpha,doubleSided:$.side===Vi,flipSided:$.side===ai,useDepthPacking:$.depthPacking>=0,depthPacking:$.depthPacking||0,index0AttributeName:$.index0AttributeName,extensionClipCullDistance:Ue&&$.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&$.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:$.customProgramCacheKey()};return mU.vertexUv1s=n.has(1),mU.vertexUv2s=n.has(2),mU.vertexUv3s=n.has(3),n.clear(),mU}function b($){let A=[];if($.shaderID?A.push($.shaderID):(A.push($.customVertexShaderID),A.push($.customFragmentShaderID)),$.defines!==void 0)for(let M in $.defines)A.push(M),A.push($.defines[M]);return $.isRawShaderMaterial===!1&&(c(A,$),H(A,$)),A.push($.customProgramCacheKey),A.join()}function c($,A){$.push(A.precision),$.push(A.outputColorSpace),$.push(A.envMapMode),$.push(A.envMapPMREM),$.push(A.envMapMaxLod),$.push(A.envMapSize),$.push(A.mapUv),$.push(A.alphaMapUv),$.push(A.lightMapUv),$.push(A.aoMapUv),$.push(A.bumpMapUv),$.push(A.normalMapUv),$.push(A.displacementMapUv),$.push(A.emissiveMapUv),$.push(A.metalnessMapUv),$.push(A.roughnessMapUv),$.push(A.anisotropyMapUv),$.push(A.clearcoatMapUv),$.push(A.clearcoatNormalMapUv),$.push(A.clearcoatRoughnessMapUv),$.push(A.diffuseRoughnessMapUv),$.push(A.iridescenceMapUv),$.push(A.iridescenceThicknessMapUv),$.push(A.sheenColorMapUv),$.push(A.sheenRoughnessMapUv),$.push(A.specularMapUv),$.push(A.specularColorMapUv),$.push(A.specularIntensityMapUv),$.push(A.transmissionMapUv),$.push(A.thicknessMapUv),$.push(A.combine),$.push(A.fogExp2),$.push(A.sizeAttenuation),$.push(A.morphTargetsCount),$.push(A.numSunLights),$.push(A.numDirLights),$.push(A.numPointLights),$.push(A.numSpotLights),$.push(A.numSpotLightMaps),$.push(A.numHemiLights),$.push(A.numRectAreaLights),$.push(A.numSunLightShadows),$.push(A.numDirLightShadows),$.push(A.numPointLightShadows),$.push(A.numSpotLightShadows),$.push(A.numSpotLightShadowsWithMaps),$.push(A.numLightProbeGrids),$.push(A.shadowMapType),$.push(A.toneMapping),$.push(A.numClippingPlanes),$.push(A.numClipIntersection),$.push(A.depthPacking)}function H($,A){d.disableAll(),A.instancing&&d.enable(0),A.instancingColor&&d.enable(1),A.instancingMorph&&d.enable(2),A.matcap&&d.enable(3),A.envMap&&d.enable(4),A.normalMapObjectSpace&&d.enable(5),A.normalMapTangentSpace&&d.enable(6),A.clearcoat&&d.enable(7),A.iridescence&&d.enable(8),A.alphaTest&&d.enable(9),A.vertexColors&&d.enable(10),A.vertexAlphas&&d.enable(11),A.vertexUv1s&&d.enable(12),A.vertexUv2s&&d.enable(13),A.vertexUv3s&&d.enable(14),A.vertexTangents&&d.enable(15),A.anisotropy&&d.enable(16),A.alphaHash&&d.enable(17),A.batching&&d.enable(18),A.dispersion&&d.enable(19),A.retroreflection&&d.enable(24),A.diffuseRoughness&&d.enable(25),A.batchingColor&&d.enable(20),A.gradientMap&&d.enable(21),A.packedNormalMap&&d.enable(22),A.vertexNormals&&d.enable(23),$.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reversedDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),A.numLightProbeGrids>0&&d.enable(22),A.hasPositionAttribute&&d.enable(23),$.push(d.mask)}function p($){let A=L[$.type],M;if(A){let I=fa[A];M=Fa.clone(I.uniforms)}else M=$.uniforms;return M}function C($,A){let M=f.get(A);return M!==void 0?++M.usedTimes:(M=new B$(a,A,$,t),P.push(M),f.set(A,M)),M}function X($){if(--$.usedTimes===0){let A=P.indexOf($);P[A]=P[P.length-1],P.pop(),f.delete($.cacheKey),$.destroy()}}function F($){D.remove($)}function J(){D.dispose()}return{getParameters:B,getProgramCacheKey:b,getUniforms:p,acquireProgram:C,releaseProgram:X,releaseShaderCache:F,programs:P,dispose:J}}function p$(){let a=new WeakMap;function U(d){return a.has(d)}function e(d){let D=a.get(d);return D===void 0&&(D={},a.set(d,D)),D}function i(d){a.delete(d)}function t(d,D,n){a.get(d)[D]=n}function r(){a=new WeakMap}return{has:U,get:e,remove:i,update:t,dispose:r}}function X$(a,U){return a.groupOrder!==U.groupOrder?a.groupOrder-U.groupOrder:a.renderOrder!==U.renderOrder?a.renderOrder-U.renderOrder:a.material.id!==U.material.id?a.material.id-U.material.id:a.materialVariant!==U.materialVariant?a.materialVariant-U.materialVariant:a.z!==U.z?a.z-U.z:a.id-U.id}function qL(a,U){return a.groupOrder!==U.groupOrder?a.groupOrder-U.groupOrder:a.renderOrder!==U.renderOrder?a.renderOrder-U.renderOrder:a.z!==U.z?U.z-a.z:a.id-U.id}function gL(){let a=[],U=0,e=[],i=[],t=[];function r(){U=0,e.length=0,i.length=0,t.length=0}function d(L){let s=0;return L.isInstancedMesh&&(s+=2),L.isSkinnedMesh&&(s+=1),s}function D(L,s,B,b,c,H){let p=a[U];return p===void 0?(p={id:L.id,object:L,geometry:s,material:B,materialVariant:d(L),groupOrder:b,renderOrder:L.renderOrder,z:c,group:H},a[U]=p):(p.id=L.id,p.object=L,p.geometry=s,p.material=B,p.materialVariant=d(L),p.groupOrder=b,p.renderOrder=L.renderOrder,p.z=c,p.group=H),U++,p}function n(L,s,B,b,c,H,p){p.reversedDepth===!0&&(c=-c);let C=D(L,s,B,b,c,H);B.transmission>0?i.push(C):B.transparent===!0?t.push(C):e.push(C)}function P(L,s,B,b,c,H){let p=D(L,s,B,b,c,H);B.transmission>0?i.unshift(p):B.transparent===!0?t.unshift(p):e.unshift(p)}function f(L,s){e.length>1&&e.sort(L||X$),i.length>1&&i.sort(s||qL),t.length>1&&t.sort(s||qL)}function h(){for(let L=U,s=a.length;L<s;L++){let B=a[L];if(B.id===null)break;B.id=null,B.object=null,B.geometry=null,B.material=null,B.group=null}}return{opaque:e,transmissive:i,transparent:t,init:r,push:n,unshift:P,finish:h,sort:f}}function A$(){let a=new WeakMap;function U(i,t){let r=a.get(i),d;return r===void 0?(d=new gL,a.set(i,[d])):t>=r.length?(d=new gL,r.push(d)):d=r[t],d}function e(){a=new WeakMap}return{get:U,dispose:e}}function J$(){let a={};return{get:function(U){if(a[U.id]!==void 0)return a[U.id];let e;switch(U.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new gU};break;case"SpotLight":e={position:new j,direction:new j,color:new gU,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new gU,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new gU,groundColor:new gU};break;case"RectAreaLight":e={color:new gU,position:new j,halfWidth:new j,halfHeight:new j};break}return a[U.id]=e,e}}}function C$(){let a={};return{get:function(U){if(a[U.id]!==void 0)return a[U.id];let e;switch(U.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new DU};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new DU};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new DU,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[U.id]=e,e}}}var l$=0;function F$(a,U){return(U.castShadow?2:0)-(a.castShadow?2:0)+(U.map?1:0)-(a.map?1:0)}function I$(a){let U=new J$,e=C$(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},t=new j,r=new Ie,d=new Ie;function D(P){let f=0,h=0,L=0,s=0,B=0,b=0,c=0,H=0,p=0,C=0,X=0,F=0,J=0,$=0,A=0,M=0;P.sort(F$);for(let K=0,m=P.length;K<m;K++){let S=P[K],g=S.color,z=S.intensity,Y=S.distance,u=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===va?u=S.shadow.map.texture:u=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)f+=g.r*z,h+=g.g*z,L+=g.b*z;else if(S.isSunLight){let E=U.get(S);if(E.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let q=S.shadow,UU=e.get(S);UU.shadowIntensity=q.intensity,UU.shadowBias=q.bias,UU.shadowNormalBias=q.normalBias,UU.shadowRadius=q.radius,UU.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[B]=UU,i.sunShadowMap[B]=u;let hU=q.getViewportCount();for(let jU=0;jU<hU;jU++)i.sunShadowMatrix[b+jU]=q.getMatrix(jU),i.sunShadowCascade[b+jU]=q._cascadeData[jU];b+=hU,B++}i.sun[s]=E,s++}else if(S.isDirectionalLight){let E=U.get(S);if(E.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let q=S.shadow,UU=e.get(S);UU.shadowIntensity=q.intensity,UU.shadowBias=q.bias,UU.shadowNormalBias=q.normalBias,UU.shadowRadius=q.radius,UU.shadowMapSize=q.mapSize,i.directionalShadow[c]=UU,i.directionalShadowMap[c]=u,i.directionalShadowMatrix[c]=S.shadow.matrix,F++}i.directional[c]=E,c++}else if(S.isSpotLight){let E=U.get(S);E.position.setFromMatrixPosition(S.matrixWorld),E.color.copy(g).multiplyScalar(z),E.distance=Y,E.coneCos=Math.cos(S.angle),E.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),E.decay=S.decay,i.spot[p]=E;let q=S.shadow;if(S.map&&(i.spotLightMap[A]=S.map,A++,q.updateMatrices(S),S.castShadow&&M++),i.spotLightMatrix[p]=q.matrix,S.castShadow){let UU=e.get(S);UU.shadowIntensity=q.intensity,UU.shadowBias=q.bias,UU.shadowNormalBias=q.normalBias,UU.shadowRadius=q.radius,UU.shadowMapSize=q.mapSize,i.spotShadow[p]=UU,i.spotShadowMap[p]=u,$++}p++}else if(S.isRectAreaLight){let E=U.get(S);E.color.copy(g).multiplyScalar(z),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),i.rectArea[C]=E,C++}else if(S.isPointLight){let E=U.get(S);if(E.color.copy(S.color).multiplyScalar(S.intensity),E.distance=S.distance,E.decay=S.decay,S.castShadow){let q=S.shadow,UU=e.get(S);UU.shadowIntensity=q.intensity,UU.shadowBias=q.bias,UU.shadowNormalBias=q.normalBias,UU.shadowRadius=q.radius,UU.shadowMapSize=q.mapSize,UU.shadowCameraNear=q.camera.near,UU.shadowCameraFar=q.camera.far,i.pointShadow[H]=UU,i.pointShadowMap[H]=u,i.pointShadowMatrix[H]=S.shadow.matrix,J++}i.point[H]=E,H++}else if(S.isHemisphereLight){let E=U.get(S);E.skyColor.copy(S.color).multiplyScalar(z),E.groundColor.copy(S.groundColor).multiplyScalar(z),i.hemi[X]=E,X++}}C>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=MU.LTC_FLOAT_1,i.rectAreaLTC2=MU.LTC_FLOAT_2):(i.rectAreaLTC1=MU.LTC_HALF_1,i.rectAreaLTC2=MU.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=L;let I=i.hash;(I.sunLength!==s||I.directionalLength!==c||I.pointLength!==H||I.spotLength!==p||I.rectAreaLength!==C||I.hemiLength!==X||I.numSunShadows!==B||I.numDirectionalShadows!==F||I.numPointShadows!==J||I.numSpotShadows!==$||I.numSpotMaps!==A)&&(i.sun.length=s,i.directional.length=c,i.spot.length=p,i.rectArea.length=C,i.point.length=H,i.hemi.length=X,i.sunShadow.length=B,i.sunShadowMap.length=B,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=F,i.directionalShadowMap.length=F,i.directionalShadowMatrix.length=F,i.pointShadow.length=J,i.pointShadowMap.length=J,i.pointShadowMatrix.length=J,i.spotShadow.length=$,i.spotShadowMap.length=$,i.spotLightMatrix.length=$+A-M,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=M,I.sunLength=s,I.directionalLength=c,I.pointLength=H,I.spotLength=p,I.rectAreaLength=C,I.hemiLength=X,I.numSunShadows=B,I.numDirectionalShadows=F,I.numPointShadows=J,I.numSpotShadows=$,I.numSpotMaps=A,i.version=l$++)}function n(P,f){let h=0,L=0,s=0,B=0,b=0,c=0,H=f.matrixWorldInverse;for(let p=0,C=P.length;p<C;p++){let X=P[p];if(X.isSunLight){let F=i.sun[h];F.direction.setFromMatrixPosition(X.matrixWorld),F.direction.transformDirection(H),h++}else if(X.isDirectionalLight){let F=i.directional[L];F.direction.setFromMatrixPosition(X.matrixWorld),t.setFromMatrixPosition(X.target.matrixWorld),F.direction.sub(t),F.direction.transformDirection(H),L++}else if(X.isSpotLight){let F=i.spot[B];F.position.setFromMatrixPosition(X.matrixWorld),F.position.applyMatrix4(H),F.direction.setFromMatrixPosition(X.matrixWorld),t.setFromMatrixPosition(X.target.matrixWorld),F.direction.sub(t),F.direction.transformDirection(H),B++}else if(X.isRectAreaLight){let F=i.rectArea[b];F.position.setFromMatrixPosition(X.matrixWorld),F.position.applyMatrix4(H),d.identity(),r.copy(X.matrixWorld),r.premultiply(H),d.extractRotation(r),F.halfWidth.set(X.width*.5,0,0),F.halfHeight.set(0,X.height*.5,0),F.halfWidth.applyMatrix4(d),F.halfHeight.applyMatrix4(d),b++}else if(X.isPointLight){let F=i.point[s];F.position.setFromMatrixPosition(X.matrixWorld),F.position.applyMatrix4(H),s++}else if(X.isHemisphereLight){let F=i.hemi[c];F.direction.setFromMatrixPosition(X.matrixWorld),F.direction.transformDirection(H),c++}}}return{setup:D,setupView:n,state:i}}function NL(a){let U=new I$(a),e=[],i=[],t=[];function r(h){f.camera=h,e.length=0,i.length=0,t.length=0}function d(h){h.isLightProbeGrid?t.push(h):e.push(h)}function D(h){i.push(h)}function n(){U.setup(e),t.sort((h,L)=>h.priority-L.priority||h.id-L.id)}function P(h){U.setupView(e,h)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:t,camera:null,lights:U,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:n,setupLightsView:P,pushLight:d,pushShadow:D}}function Q$(a){let U=new WeakMap;function e(t,r=0){let d=U.get(t),D;return d===void 0?(D=new NL(a),U.set(t,[D])):r>=d.length?(D=new NL(a),d.push(D)):D=d[r],D}function i(){U=new WeakMap}return{get:e,dispose:i}}var E$=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S$=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,j$=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],u$=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],xL=new Ie,Jr=new j,AP=new j;function M$(a,U,e){let i=new Ka,t=new DU,r=new DU,d=new ue,D=new gd,n=new Nd,P={},f=e.maxTextureSize,h={[da]:ai,[ai]:da,[Vi]:Vi},L=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new DU},radius:{value:4}},vertexShader:E$,fragmentShader:S$}),s=L.clone();s.defines.HORIZONTAL_PASS=1;let B=new Se;B.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $U(B,L),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let H=this.type;this.render=function(J,$,A){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||J.length===0)return;this.type===iD&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let M=a.getRenderTarget(),I=a.getActiveCubeFace(),K=a.getActiveMipmapLevel(),m=a.state;m.setBlending(Aa),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let S=H!==this.type;S&&$.traverse(function(g){g.material&&(Array.isArray(g.material)?g.material.forEach(z=>z.needsUpdate=!0):g.material.needsUpdate=!0)});for(let g=0,z=J.length;g<z;g++){let Y=J[g],u=Y.shadow;if(u===void 0){te("WebGLShadowMap:",Y,"has no shadow.");continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;t.copy(u.mapSize);let E=u.getFrameExtents();t.multiply(E),r.copy(u.mapSize),(t.x>f||t.y>f)&&(t.x>f&&(r.x=Math.floor(f/E.x),t.x=r.x*E.x,u.mapSize.x=r.x),t.y>f&&(r.y=Math.floor(f/E.y),t.y=r.y*E.y,u.mapSize.y=r.y));let q=a.state.buffers.depth.getReversed();if(u.camera._reversedDepth=q,u.map===null||S===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===it){if(Y.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}u.map=new Ne(t.x,t.y,{format:va,type:We,minFilter:hi,magFilter:hi,generateMipmaps:!1}),u.map.texture.name=Y.name+".shadowMap",u.map.depthTexture=new pa(t.x,t.y,li),u.map.depthTexture.name=Y.name+".shadowMapDepth",u.map.depthTexture.format=wi,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Ze,u.map.depthTexture.magFilter=Ze}else Y.isPointLight?(u.map=new lr(t.x),u.map.depthTexture=new Nt(t.x,vi)):(u.map=new Ne(t.x,t.y),u.map.depthTexture=new pa(t.x,t.y,vi)),u.map.depthTexture.name=Y.name+".shadowMap",u.map.depthTexture.format=wi,this.type===nr?(u.map.depthTexture.compareFunction=q?tP:aP,u.map.depthTexture.minFilter=hi,u.map.depthTexture.magFilter=hi):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Ze,u.map.depthTexture.magFilter=Ze);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==t.x||u.map.height!==t.y)&&u.map.setSize(t.x,t.y);let UU=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();Y.isPointLight!==!0&&u.updateMatrices(Y,A);let hU=(u.camera.layers.mask&4294967294)!==0?u.camera.layers:A.layers;for(let jU=0;jU<UU;jU++){let vU=u.getCamera(jU);if(Y.isPointLight){let w=u.camera,CU=u.matrix,oU=Y.distance||w.far;oU!==w.far&&(w.far=oU,w.updateProjectionMatrix()),Jr.setFromMatrixPosition(Y.matrixWorld),w.position.copy(Jr),AP.copy(w.position),AP.add(j$[jU]),w.up.copy(u$[jU]),w.lookAt(AP),w.updateMatrixWorld(),CU.makeTranslation(-Jr.x,-Jr.y,-Jr.z),xL.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),u._frustum.setFromProjectionMatrix(xL,w.coordinateSystem,w.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)a.setRenderTarget(u.map,jU),a.clear();else{jU===0&&(a.setRenderTarget(u.map),a.clear());let w=u.getViewport(jU);d.set(r.x*w.x,r.y*w.y,r.x*w.z,r.y*w.w),m.viewport(d)}i=u.getFrustum(jU),X($,A,vU,Y,hU,this.type)}u.isPointLightShadow!==!0&&this.type===it&&p(u,A),u.needsUpdate=!1}H=this.type,c.needsUpdate=!1,a.setRenderTarget(M,I,K)};function p(J,$){let A=U.update(b);L.defines.VSM_SAMPLES!==J.blurSamples&&(L.defines.VSM_SAMPLES=J.blurSamples,s.defines.VSM_SAMPLES=J.blurSamples,L.needsUpdate=!0,s.needsUpdate=!0),J.mapPass===null?J.mapPass=new Ne(t.x,t.y,{format:va,type:We}):(J.mapPass.width!==J.map.width||J.mapPass.height!==J.map.height)&&J.mapPass.setSize(J.map.width,J.map.height),L.uniforms.shadow_pass.value=J.map.depthTexture,L.uniforms.resolution.value.set(J.map.width,J.map.height),L.uniforms.radius.value=J.radius,a.setRenderTarget(J.mapPass),a.clear(),a.renderBufferDirect($,null,A,L,b,null),s.uniforms.shadow_pass.value=J.mapPass.texture,s.uniforms.resolution.value.set(J.map.width,J.map.height),s.uniforms.radius.value=J.radius,a.setRenderTarget(J.map),a.clear(),a.renderBufferDirect($,null,A,s,b,null)}function C(J,$,A,M){let I=null,K=A.isPointLight===!0?J.customDistanceMaterial:J.customDepthMaterial;if(K!==void 0)I=K;else if(I=A.isPointLight===!0?n:D,a.localClippingEnabled&&$.clipShadows===!0&&Array.isArray($.clippingPlanes)&&$.clippingPlanes.length!==0||$.displacementMap&&$.displacementScale!==0||$.alphaMap&&$.alphaTest>0||$.map&&$.alphaTest>0||$.alphaToCoverage===!0){let m=I.uuid,S=$.uuid,g=P[m];g===void 0&&(g={},P[m]=g);let z=g[S];z===void 0&&(z=I.clone(),g[S]=z,$.addEventListener("dispose",F)),I=z}if(I.visible=$.visible,I.wireframe=$.wireframe,M===it?I.side=$.shadowSide!==null?$.shadowSide:$.side:I.side=$.shadowSide!==null?$.shadowSide:h[$.side],I.alphaMap=$.alphaMap,I.alphaTest=$.alphaToCoverage===!0?.5:$.alphaTest,I.map=$.map,I.clipShadows=$.clipShadows,I.clippingPlanes=$.clippingPlanes,I.clipIntersection=$.clipIntersection,I.displacementMap=$.displacementMap,I.displacementScale=$.displacementScale,I.displacementBias=$.displacementBias,I.wireframeLinewidth=$.wireframeLinewidth,I.linewidth=$.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let m=a.properties.get(I);m.light=A}return I}function X(J,$,A,M,I,K){if(J.visible===!1)return;if(J.layers.test(I)&&(J.isMesh||J.isLine||J.isPoints)&&(J.castShadow||J.receiveShadow&&K===it)&&(!J.frustumCulled||J.intersectsFrustum(i))){J.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,J.matrixWorld);let g=U.update(J),z=J.material;if(Array.isArray(z)){let Y=g.groups;for(let u=0,E=Y.length;u<E;u++){let q=Y[u],UU=z[q.materialIndex];if(UU&&UU.visible){let hU=C(J,UU,M,K);J.onBeforeShadow(a,J,$,A,g,hU,q),a.renderBufferDirect(A,null,g,hU,J,q),J.onAfterShadow(a,J,$,A,g,hU,q)}}}else if(z.visible){let Y=C(J,z,M,K);J.onBeforeShadow(a,J,$,A,g,Y,null),a.renderBufferDirect(A,null,g,Y,J,null),J.onAfterShadow(a,J,$,A,g,Y,null)}}let S=J.children;for(let g=0,z=S.length;g<z;g++)X(S[g],$,A,M,I,K)}function F(J){J.target.removeEventListener("dispose",F);for(let A in P){let M=P[A],I=J.target.uuid;I in M&&(M[I].dispose(),delete M[I])}}}function o$(a,U){function e(){let Q=!1,_=new ue,PU=null,bU=new ue(0,0,0,0);return{setMask:function(pU){PU!==pU&&!Q&&(a.colorMask(pU,pU,pU,pU),PU=pU)},setLocked:function(pU){Q=pU},setClear:function(pU,SU,Ue,LU,fe){fe===!0&&(pU*=LU,SU*=LU,Ue*=LU),_.set(pU,SU,Ue,LU),bU.equals(_)===!1&&(a.clearColor(pU,SU,Ue,LU),bU.copy(_))},reset:function(){Q=!1,PU=null,bU.set(-1,0,0,0)}}}function i(){let Q=!1,_=!1,PU=null,bU=null,pU=null;return{setReversed:function(SU){if(_!==SU){let Ue=U.get("EXT_clip_control");SU?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),_=SU;let LU=pU;pU=null,this.setClear(LU)}},getReversed:function(){return _},setTest:function(SU){SU?IU(a.DEPTH_TEST):kU(a.DEPTH_TEST)},setMask:function(SU){PU!==SU&&!Q&&(a.depthMask(SU),PU=SU)},setFunc:function(SU){if(_&&(SU=HL[SU]),bU!==SU){switch(SU){case Ad:a.depthFunc(a.NEVER);break;case Jd:a.depthFunc(a.ALWAYS);break;case Cd:a.depthFunc(a.LESS);break;case m0:a.depthFunc(a.LEQUAL);break;case ld:a.depthFunc(a.EQUAL);break;case Fd:a.depthFunc(a.GEQUAL);break;case Id:a.depthFunc(a.GREATER);break;case Qd:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}bU=SU}},setLocked:function(SU){Q=SU},setClear:function(SU){pU!==SU&&(pU=SU,_&&(SU=1-SU),a.clearDepth(SU))},reset:function(){Q=!1,PU=null,bU=null,pU=null,_=!1}}}function t(){let Q=!1,_=null,PU=null,bU=null,pU=null,SU=null,Ue=null,LU=null,fe=null;return{setTest:function(mU){Q||(mU?IU(a.STENCIL_TEST):kU(a.STENCIL_TEST))},setMask:function(mU){_!==mU&&!Q&&(a.stencilMask(mU),_=mU)},setFunc:function(mU,EU,Le){(PU!==mU||bU!==EU||pU!==Le)&&(a.stencilFunc(mU,EU,Le),PU=mU,bU=EU,pU=Le)},setOp:function(mU,EU,Le){(SU!==mU||Ue!==EU||LU!==Le)&&(a.stencilOp(mU,EU,Le),SU=mU,Ue=EU,LU=Le)},setLocked:function(mU){Q=mU},setClear:function(mU){fe!==mU&&(a.clearStencil(mU),fe=mU)},reset:function(){Q=!1,_=null,PU=null,bU=null,pU=null,SU=null,Ue=null,LU=null,fe=null}}}let r=new e,d=new i,D=new t,n={},P=new WeakMap,f={},h={},L={},s=new WeakMap,B=[],b=null,c=!1,H=null,p=null,C=null,X=null,F=null,J=null,$=null,A=new gU(0,0,0),M=0,I=!1,K=null,m=null,S=null,g=null,z=null,Y=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),u=!1,E=0,q=a.getParameter(a.VERSION);q.indexOf("WebGL")!==-1?(E=parseFloat(/^WebGL (\d)/.exec(q)[1]),u=E>=1):q.indexOf("OpenGL ES")!==-1&&(E=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),u=E>=2);let UU=null,hU={},jU=a.getParameter(a.SCISSOR_BOX),vU=a.getParameter(a.VIEWPORT),w=new ue().fromArray(jU),CU=new ue().fromArray(vU);function oU(Q,_,PU,bU){let pU=new Uint8Array(4),SU=a.createTexture();a.bindTexture(Q,SU),a.texParameteri(Q,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(Q,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ue=0;Ue<PU;Ue++)Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?a.texImage3D(_,0,a.RGBA,1,1,bU,0,a.RGBA,a.UNSIGNED_BYTE,pU):a.texImage2D(_+Ue,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,pU);return SU}let xU={};xU[a.TEXTURE_2D]=oU(a.TEXTURE_2D,a.TEXTURE_2D,1),xU[a.TEXTURE_CUBE_MAP]=oU(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),xU[a.TEXTURE_2D_ARRAY]=oU(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),xU[a.TEXTURE_3D]=oU(a.TEXTURE_3D,a.TEXTURE_3D,1,1),r.setClear(0,0,0,1),d.setClear(1),D.setClear(0),IU(a.DEPTH_TEST),d.setFunc(m0),lU(!1),OU(Nn),IU(a.CULL_FACE),RU(Aa);function IU(Q){f[Q]!==!0&&(a.enable(Q),f[Q]=!0)}function kU(Q){f[Q]!==!1&&(a.disable(Q),f[Q]=!1)}function le(Q,_){return Q===a.FRAMEBUFFER?L[a.DRAW_FRAMEBUFFER]===_&&L[a.READ_FRAMEBUFFER]===_?!1:(a.bindFramebuffer(a.FRAMEBUFFER,_),L[a.DRAW_FRAMEBUFFER]=_,L[a.READ_FRAMEBUFFER]=_,!0):L[Q]===_?!1:(a.bindFramebuffer(Q,_),L[Q]=_,!0)}function GU(Q){return Q===a.FRAMEBUFFER&&(Q=a.DRAW_FRAMEBUFFER),L[Q]||null}function re(Q,_){let PU=B,bU=!1;if(Q){PU=s.get(_),PU===void 0&&(PU=[],s.set(_,PU));let pU=Q.textures;if(PU.length!==pU.length||PU[0]!==a.COLOR_ATTACHMENT0){for(let SU=0,Ue=pU.length;SU<Ue;SU++)PU[SU]=a.COLOR_ATTACHMENT0+SU;PU.length=pU.length,bU=!0}}else PU[0]!==a.BACK&&(PU[0]=a.BACK,bU=!0);bU&&a.drawBuffers(PU)}function Te(Q){return b!==Q?(a.useProgram(Q),b=Q,!0):!1}let dU={[f0]:a.FUNC_ADD,[Zf]:a.FUNC_SUBTRACT,[Yf]:a.FUNC_REVERSE_SUBTRACT};dU[mf]=a.MIN,dU[qf]=a.MAX;let XU={[gf]:a.ZERO,[Nf]:a.ONE,[xf]:a.SRC_COLOR,[vn]:a.SRC_ALPHA,[Of]:a.SRC_ALPHA_SATURATE,[Gf]:a.DST_COLOR,[vf]:a.DST_ALPHA,[kf]:a.ONE_MINUS_SRC_COLOR,[yn]:a.ONE_MINUS_SRC_ALPHA,[zf]:a.ONE_MINUS_DST_COLOR,[yf]:a.ONE_MINUS_DST_ALPHA,[Wf]:a.CONSTANT_COLOR,[_f]:a.ONE_MINUS_CONSTANT_COLOR,[wf]:a.CONSTANT_ALPHA,[UL]:a.ONE_MINUS_CONSTANT_ALPHA};function RU(Q,_,PU,bU,pU,SU,Ue,LU,fe,mU){if(Q===Aa){c===!0&&(kU(a.BLEND),c=!1);return}if(c===!1&&(IU(a.BLEND),c=!0),Q!==Kf){if(Q!==H||mU!==I){if((p!==f0||F!==f0)&&(a.blendEquation(a.FUNC_ADD),p=f0,F=f0),mU)switch(Q){case xa:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ki:a.blendFunc(a.ONE,a.ONE);break;case xn:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case kn:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:ie("WebGLState: Invalid blending: ",Q);break}else switch(Q){case xa:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ki:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case xn:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kn:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",Q);break}C=null,X=null,J=null,$=null,A.set(0,0,0),M=0,H=Q,I=mU}return}pU=pU||_,SU=SU||PU,Ue=Ue||bU,(_!==p||pU!==F)&&(a.blendEquationSeparate(dU[_],dU[pU]),p=_,F=pU),(PU!==C||bU!==X||SU!==J||Ue!==$)&&(a.blendFuncSeparate(XU[PU],XU[bU],XU[SU],XU[Ue]),C=PU,X=bU,J=SU,$=Ue),(LU.equals(A)===!1||fe!==M)&&(a.blendColor(LU.r,LU.g,LU.b,fe),A.copy(LU),M=fe),H=Q,I=!1}function VU(Q,_){Q.side===Vi?kU(a.CULL_FACE):IU(a.CULL_FACE);let PU=Q.side===ai;_&&(PU=!PU),lU(PU),Q.blending===xa&&Q.transparent===!1?RU(Aa):RU(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),d.setFunc(Q.depthFunc),d.setTest(Q.depthTest),d.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let bU=Q.stencilWrite;D.setTest(bU),bU&&(D.setMask(Q.stencilWriteMask),D.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),D.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),de(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?IU(a.SAMPLE_ALPHA_TO_COVERAGE):kU(a.SAMPLE_ALPHA_TO_COVERAGE)}function lU(Q){K!==Q&&(Q?a.frontFace(a.CW):a.frontFace(a.CCW),K=Q)}function OU(Q){Q!==of?(IU(a.CULL_FACE),Q!==m&&(Q===Nn?a.cullFace(a.BACK):Q===Vf?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):kU(a.CULL_FACE),m=Q}function YU(Q){Q!==S&&(u&&a.lineWidth(Q),S=Q)}function de(Q,_,PU){Q?(IU(a.POLYGON_OFFSET_FILL),(g!==_||z!==PU)&&(g=_,z=PU,d.getReversed()&&(_=-_,PU=-PU),a.polygonOffset(_,PU))):kU(a.POLYGON_OFFSET_FILL)}function Pe(Q){Q?IU(a.SCISSOR_TEST):kU(a.SCISSOR_TEST)}function He(Q){Q===void 0&&(Q=a.TEXTURE0+Y-1),UU!==Q&&(a.activeTexture(Q),UU=Q)}function o(Q,_,PU){PU===void 0&&(UU===null?PU=a.TEXTURE0+Y-1:PU=UU);let bU=hU[PU];bU===void 0&&(bU={type:void 0,texture:void 0},hU[PU]=bU),(bU.type!==Q||bU.texture!==_)&&(UU!==PU&&(a.activeTexture(PU),UU=PU),a.bindTexture(Q,_||xU[Q]),bU.type=Q,bU.texture=_)}function je(){let Q=hU[UU];Q!==void 0&&Q.type!==void 0&&(a.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function se(){try{a.compressedTexImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function Je(){try{a.compressedTexImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function AU(){try{a.texSubImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function Qe(){try{a.texSubImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function WU(){try{a.compressedTexSubImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function wU(){try{a.compressedTexSubImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function l(){try{a.texStorage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function T(){try{a.texStorage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function N(){try{a.texImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function nU(){try{a.texImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function aU(Q){return h[Q]!==void 0?h[Q]:a.getParameter(Q)}function y(Q,_){h[Q]!==_&&(a.pixelStorei(Q,_),h[Q]=_)}function iU(Q){w.equals(Q)===!1&&(a.scissor(Q.x,Q.y,Q.z,Q.w),w.copy(Q))}function k(Q){CU.equals(Q)===!1&&(a.viewport(Q.x,Q.y,Q.z,Q.w),CU.copy(Q))}function W(Q,_){let PU=P.get(_);PU===void 0&&(PU=new WeakMap,P.set(_,PU));let bU=PU.get(Q);bU===void 0&&(bU=a.getUniformBlockIndex(_,Q.name),a.uniformBlockBinding(_,bU,bU),PU.set(Q,bU))}function BU(Q,_,PU){let pU=P.get(_).get(Q);n[pU]!==PU&&(a.bindBufferBase(a.UNIFORM_BUFFER,pU,PU),n[pU]=PU)}function KU(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),d.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),f={},h={},UU=null,hU={},L={},n={},s=new WeakMap,B=[],b=null,c=!1,H=null,p=null,C=null,X=null,F=null,J=null,$=null,A=new gU(0,0,0),M=0,I=!1,K=null,m=null,S=null,g=null,z=null,w.set(0,0,a.canvas.width,a.canvas.height),CU.set(0,0,a.canvas.width,a.canvas.height),r.reset(),d.reset(),D.reset()}return{buffers:{color:r,depth:d,stencil:D},enable:IU,disable:kU,bindFramebuffer:le,getBoundFramebuffer:GU,drawBuffers:re,useProgram:Te,setBlending:RU,setMaterial:VU,setFlipSided:lU,setCullFace:OU,setLineWidth:YU,setPolygonOffset:de,setScissorTest:Pe,activeTexture:He,bindTexture:o,unbindTexture:je,compressedTexImage2D:se,compressedTexImage3D:Je,texImage2D:N,texImage3D:nU,pixelStorei:y,getParameter:aU,updateUBOMapping:W,uniformBlockBinding:BU,texStorage2D:l,texStorage3D:T,texSubImage2D:AU,texSubImage3D:Qe,compressedTexSubImage2D:WU,compressedTexSubImage3D:wU,scissor:iU,viewport:k,reset:KU}}function V$(a,U,e,i,t,r,d){let D=U.has("WEBGL_multisampled_render_to_texture")?U.get("WEBGL_multisampled_render_to_texture"):null,n=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),P=new DU,f=new WeakMap,h=new Set,L,s=new WeakMap,B=new Set,b=new FinalizationRegistry(l=>B.delete(l)),c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function H(l,T){return c?new OffscreenCanvas(l,T):St("canvas")}function p(l,T,N){let nU=1,aU=wU(l);if((aU.width>N||aU.height>N)&&(nU=N/Math.max(aU.width,aU.height)),nU<1)if(typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap||typeof VideoFrame<"u"&&l instanceof VideoFrame){let y=Math.floor(nU*aU.width),iU=Math.floor(nU*aU.height);L===void 0&&(L=H(y,iU));let k=T?H(y,iU):L;return k.width=y,k.height=iU,k.getContext("2d").drawImage(l,0,0,y,iU),te("WebGLRenderer: Texture has been resized from ("+aU.width+"x"+aU.height+") to ("+y+"x"+iU+")."),k}else return"data"in l&&te("WebGLRenderer: Image in DataTexture is too big ("+aU.width+"x"+aU.height+")."),l;return l}function C(l){return l.type===li&&(U.has("OES_texture_float_linear")===!1||U.has("EXT_color_buffer_float")===!1)?!1:l.generateMipmaps}function X(l){a.generateMipmap(l)}function F(l){return l.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:l.isWebGL3DRenderTarget?a.TEXTURE_3D:l.isWebGLArrayRenderTarget||l.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function J(l,T,N,nU,aU,y=!1){if(l!==null){if(a[l]!==void 0)return a[l];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+l+"'")}let iU;nU&&(iU=U.get("EXT_texture_norm16"),iU||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=T;if(T===a.RED&&(N===a.FLOAT&&(k=a.R32F),N===a.HALF_FLOAT&&(k=a.R16F),N===a.UNSIGNED_BYTE&&(k=a.R8),N===a.UNSIGNED_SHORT&&iU&&(k=iU.R16_EXT),N===a.SHORT&&iU&&(k=iU.R16_SNORM_EXT)),T===a.RED_INTEGER&&(N===a.UNSIGNED_BYTE&&(k=a.R8UI),N===a.UNSIGNED_SHORT&&(k=a.R16UI),N===a.UNSIGNED_INT&&(k=a.R32UI),N===a.BYTE&&(k=a.R8I),N===a.SHORT&&(k=a.R16I),N===a.INT&&(k=a.R32I)),T===a.RG&&(N===a.FLOAT&&(k=a.RG32F),N===a.HALF_FLOAT&&(k=a.RG16F),N===a.UNSIGNED_BYTE&&(k=a.RG8),N===a.UNSIGNED_SHORT&&iU&&(k=iU.RG16_EXT),N===a.SHORT&&iU&&(k=iU.RG16_SNORM_EXT)),T===a.RG_INTEGER&&(N===a.UNSIGNED_BYTE&&(k=a.RG8UI),N===a.UNSIGNED_SHORT&&(k=a.RG16UI),N===a.UNSIGNED_INT&&(k=a.RG32UI),N===a.BYTE&&(k=a.RG8I),N===a.SHORT&&(k=a.RG16I),N===a.INT&&(k=a.RG32I)),T===a.RGB_INTEGER&&(N===a.UNSIGNED_BYTE&&(k=a.RGB8UI),N===a.UNSIGNED_SHORT&&(k=a.RGB16UI),N===a.UNSIGNED_INT&&(k=a.RGB32UI),N===a.BYTE&&(k=a.RGB8I),N===a.SHORT&&(k=a.RGB16I),N===a.INT&&(k=a.RGB32I)),T===a.RGBA_INTEGER&&(N===a.UNSIGNED_BYTE&&(k=a.RGBA8UI),N===a.UNSIGNED_SHORT&&(k=a.RGBA16UI),N===a.UNSIGNED_INT&&(k=a.RGBA32UI),N===a.BYTE&&(k=a.RGBA8I),N===a.SHORT&&(k=a.RGBA16I),N===a.INT&&(k=a.RGBA32I)),T===a.RGB&&(N===a.UNSIGNED_SHORT&&iU&&(k=iU.RGB16_EXT),N===a.SHORT&&iU&&(k=iU.RGB16_SNORM_EXT),N===a.UNSIGNED_INT_5_9_9_9_REV&&(k=a.RGB9_E5),N===a.UNSIGNED_INT_10F_11F_11F_REV&&(k=a.R11F_G11F_B10F)),T===a.RGBA){let W=y?Et:pe.getTransfer(aU);N===a.FLOAT&&(k=a.RGBA32F),N===a.HALF_FLOAT&&(k=a.RGBA16F),N===a.UNSIGNED_BYTE&&(k=W===Fe?a.SRGB8_ALPHA8:a.RGBA8),N===a.UNSIGNED_SHORT&&iU&&(k=iU.RGBA16_EXT),N===a.SHORT&&iU&&(k=iU.RGBA16_SNORM_EXT),N===a.UNSIGNED_SHORT_4_4_4_4&&(k=a.RGBA4),N===a.UNSIGNED_SHORT_5_5_5_1&&(k=a.RGB5_A1)}return(k===a.R16F||k===a.R32F||k===a.RG16F||k===a.RG32F||k===a.RGBA16F||k===a.RGBA32F)&&U.get("EXT_color_buffer_float"),k}function $(l,T){let N;return l?T===null||T===vi||T===s0?N=a.DEPTH24_STENCIL8:T===li?N=a.DEPTH32F_STENCIL8:T===at&&(N=a.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vi||T===s0?N=a.DEPTH_COMPONENT24:T===li?N=a.DEPTH_COMPONENT32F:T===at&&(N=a.DEPTH_COMPONENT16),N}function A(l,T){return C(l)===!0||l.isFramebufferTexture&&l.minFilter!==Ze&&l.minFilter!==hi?Math.log2(Math.max(T.width,T.height))+1:l.mipmaps.length>0?l.mipmaps.length:l.isCompressedTexture&&Array.isArray(l.image)?T.mipmaps.length:1}function M(l){let T=new WeakRef(l);i.get(l).__ref=T,B.add(T),b.register(l,T,T)}function I(l){let T=i.get(l).__ref;T!==void 0&&(B.delete(T),b.unregister(T))}function K(l){S(l.target)}function m(l){g(l.target)}function S(l){l.removeEventListener("dispose",K),I(l),Y(l),l.isVideoTexture&&f.delete(l),l.isHTMLTexture&&h.delete(l)}function g(l){l.removeEventListener("dispose",m),I(l),E(l)}function z(){for(let l of B){let T=l.deref();T!==void 0&&(T.isRenderTarget===!0?g(T):S(T))}B.clear(),h.clear()}function Y(l){let T=i.get(l);if(T.__webglInit===void 0)return;let N=l.source,nU=s.get(N);if(nU){let aU=nU[T.__cacheKey];aU.usedTimes--,aU.usedTimes===0&&u(l),Object.keys(nU).length===0&&s.delete(N)}i.remove(l)}function u(l){let T=i.get(l);a.deleteTexture(T.__webglTexture);let N=l.source,nU=s.get(N);delete nU[T.__cacheKey],d.memory.textures--}function E(l){let T=i.get(l);T.__depthDisposeCallback&&T.__depthDisposeCallback();let N=l.depthTexture;if(N&&N.renderTarget===l&&S(N),l.isWebGLCubeRenderTarget)for(let aU=0;aU<6;aU++){if(Array.isArray(T.__webglFramebuffer[aU]))for(let y=0;y<T.__webglFramebuffer[aU].length;y++)a.deleteFramebuffer(T.__webglFramebuffer[aU][y]);else a.deleteFramebuffer(T.__webglFramebuffer[aU]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[aU])}else{if(Array.isArray(T.__webglFramebuffer))for(let aU=0;aU<T.__webglFramebuffer.length;aU++)a.deleteFramebuffer(T.__webglFramebuffer[aU]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let aU=0;aU<T.__webglColorRenderbuffer.length;aU++)T.__webglColorRenderbuffer[aU]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[aU]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nU=l.textures;for(let aU=0,y=nU.length;aU<y;aU++){let iU=i.get(nU[aU]);iU.__webglTexture&&(a.deleteTexture(iU.__webglTexture),d.memory.textures--),i.remove(nU[aU])}i.remove(l)}let q=0;function UU(){q=0}function hU(){return q}function jU(l){q=l}function vU(){let l=q;return l>=t.maxTextures&&te("WebGLTextures: Trying to use "+(l+1)+" texture units while this GPU supports only "+t.maxTextures),q+=1,l}function w(l){let T=[];return T.push(l.wrapS),T.push(l.wrapT),T.push(l.wrapR||0),T.push(l.magFilter),T.push(l.minFilter),T.push(l.anisotropy),T.push(l.internalFormat),T.push(l.format),T.push(l.type),T.push(l.generateMipmaps),T.push(l.mipmapsAutoUpdate),T.push(l.premultiplyAlpha),T.push(l.flipY),T.push(l.unpackAlignment),T.push(l.colorSpace),T.join()}function CU(l,T){let N=i.get(l);if(l.isVideoTexture&&Qe(l),l.isRenderTargetTexture===!1&&l.isExternalTexture!==!0&&l.version>0&&N.__version!==l.version){let nU=l.image;if(nU===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(nU.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{RU(N,l,T);return}}else l.isExternalTexture&&(N.__webglTexture=l.sourceTexture?l.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,N.__webglTexture,a.TEXTURE0+T)}function oU(l,T){let N=i.get(l);if(l.isRenderTargetTexture===!1&&l.version>0&&N.__version!==l.version){RU(N,l,T);return}else l.isExternalTexture&&(N.__webglTexture=l.sourceTexture?l.sourceTexture:null);e.bindTexture(a.TEXTURE_2D_ARRAY,N.__webglTexture,a.TEXTURE0+T)}function xU(l,T){let N=i.get(l);if(l.isRenderTargetTexture===!1&&l.version>0&&N.__version!==l.version){RU(N,l,T);return}e.bindTexture(a.TEXTURE_3D,N.__webglTexture,a.TEXTURE0+T)}function IU(l,T){let N=i.get(l);if(l.version>0&&N.__version!==l.version){VU(N,l,T);return}e.bindTexture(a.TEXTURE_CUBE_MAP,N.__webglTexture,a.TEXTURE0+T)}let kU={[a0]:a.REPEAT,[Si]:a.CLAMP_TO_EDGE,[Ed]:a.MIRRORED_REPEAT},le={[Ze]:a.NEAREST,[aD]:a.NEAREST_MIPMAP_NEAREST,[On]:a.NEAREST_MIPMAP_LINEAR,[hi]:a.LINEAR,[aL]:a.LINEAR_MIPMAP_NEAREST,[h0]:a.LINEAR_MIPMAP_LINEAR},GU={[DL]:a.NEVER,[rP]:a.ALWAYS,[nL]:a.LESS,[aP]:a.LEQUAL,[PL]:a.EQUAL,[tP]:a.GEQUAL,[fL]:a.GREATER,[LL]:a.NOTEQUAL};function re(l,T){let N=T.magFilter,nU=T.minFilter;if(T.type===li&&T.format!==wi&&T.format!==na&&U.has("OES_texture_float_linear")===!1&&((N!==Ze||nU!==Ze&&nU!==aD)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Ze,nU=nU!==Ze&&nU!==hi&&T.mipmaps.length>0?aD:Ze),a.texParameteri(l,a.TEXTURE_WRAP_S,kU[T.wrapS]),a.texParameteri(l,a.TEXTURE_WRAP_T,kU[T.wrapT]),(l===a.TEXTURE_3D||l===a.TEXTURE_2D_ARRAY)&&a.texParameteri(l,a.TEXTURE_WRAP_R,kU[T.wrapR]),a.texParameteri(l,a.TEXTURE_MAG_FILTER,le[N]),a.texParameteri(l,a.TEXTURE_MIN_FILTER,le[nU]),T.compareFunction&&(a.texParameteri(l,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(l,a.TEXTURE_COMPARE_FUNC,GU[T.compareFunction])),U.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ze||T.minFilter!==On&&T.minFilter!==h0||T.type===li&&U.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let aU=U.get("EXT_texture_filter_anisotropic");a.texParameterf(l,aU.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,t.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Te(l,T){let N=!1;l.__webglInit===void 0&&(l.__webglInit=!0,T.addEventListener("dispose",K),M(T));let nU=T.source,aU=s.get(nU);aU===void 0&&(aU={},s.set(nU,aU));let y=w(T);if(y!==l.__cacheKey){aU[y]===void 0&&(aU[y]={texture:a.createTexture(),usedTimes:0},d.memory.textures++,N=!0),aU[y].usedTimes++;let iU=aU[l.__cacheKey];iU!==void 0&&(aU[l.__cacheKey].usedTimes--,iU.usedTimes===0&&u(T)),l.__cacheKey=y,l.__webglTexture=aU[y].texture}return N}function dU(l,T,N){return Math.floor(Math.floor(l/N)/T)}function XU(l,T,N,nU){let y=l.updateRanges;if(y.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,T.width,T.height,N,nU,T.data);else{y.sort((KU,Q)=>KU.start-Q.start);let iU=0;for(let KU=1;KU<y.length;KU++){let Q=y[iU],_=y[KU],PU=Q.start+Q.count,bU=dU(_.start,T.width,4),pU=dU(Q.start,T.width,4);_.start<=PU+1&&bU===pU&&dU(_.start+_.count-1,T.width,4)===bU?Q.count=Math.max(Q.count,_.start+_.count-Q.start):(++iU,y[iU]=_)}y.length=iU+1;let k=e.getParameter(a.UNPACK_ROW_LENGTH),W=e.getParameter(a.UNPACK_SKIP_PIXELS),BU=e.getParameter(a.UNPACK_SKIP_ROWS);e.pixelStorei(a.UNPACK_ROW_LENGTH,T.width);for(let KU=0,Q=y.length;KU<Q;KU++){let _=y[KU],PU=Math.floor(_.start/4),bU=Math.ceil(_.count/4),pU=PU%T.width,SU=Math.floor(PU/T.width),Ue=bU,LU=1;e.pixelStorei(a.UNPACK_SKIP_PIXELS,pU),e.pixelStorei(a.UNPACK_SKIP_ROWS,SU),e.texSubImage2D(a.TEXTURE_2D,0,pU,SU,Ue,LU,N,nU,T.data)}l.clearUpdateRanges(),e.pixelStorei(a.UNPACK_ROW_LENGTH,k),e.pixelStorei(a.UNPACK_SKIP_PIXELS,W),e.pixelStorei(a.UNPACK_SKIP_ROWS,BU)}}function RU(l,T,N){let nU=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nU=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nU=a.TEXTURE_3D);let aU=Te(l,T),y=T.source;e.bindTexture(nU,l.__webglTexture,a.TEXTURE0+N);let iU=i.get(y);if(y.version!==iU.__version||aU===!0){if(e.activeTexture(a.TEXTURE0+N),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let LU=pe.getPrimaries(pe.workingColorSpace),fe=T.colorSpace===Ca?null:pe.getPrimaries(T.colorSpace),mU=T.colorSpace===Ca||LU===fe?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,mU)}e.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment);let W=p(T.image,!1,t.maxTextureSize);W=WU(T,W);let BU=r.convert(T.format,T.colorSpace),KU=r.convert(T.type),Q=J(T.internalFormat,BU,KU,T.normalized,T.colorSpace,T.isVideoTexture);re(nU,T);let _,PU=T.mipmaps,bU=T.isVideoTexture!==!0,pU=iU.__version===void 0||aU===!0,SU=y.dataReady,Ue=A(T,W);if(T.isDepthTexture)Q=$(T.format===na,T.type),pU&&(bU?e.texStorage2D(a.TEXTURE_2D,1,Q,W.width,W.height):e.texImage2D(a.TEXTURE_2D,0,Q,W.width,W.height,0,BU,KU,null));else if(T.isDataTexture)if(PU.length>0){bU&&pU&&e.texStorage2D(a.TEXTURE_2D,Ue,Q,PU[0].width,PU[0].height);for(let LU=0,fe=PU.length;LU<fe;LU++)_=PU[LU],bU?SU&&e.texSubImage2D(a.TEXTURE_2D,LU,0,0,_.width,_.height,BU,KU,_.data):e.texImage2D(a.TEXTURE_2D,LU,Q,_.width,_.height,0,BU,KU,_.data);T.generateMipmaps=!1}else bU?(pU&&e.texStorage2D(a.TEXTURE_2D,Ue,Q,W.width,W.height),SU&&XU(T,W,BU,KU)):e.texImage2D(a.TEXTURE_2D,0,Q,W.width,W.height,0,BU,KU,W.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){bU&&pU&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Ue,Q,PU[0].width,PU[0].height,W.depth);for(let LU=0,fe=PU.length;LU<fe;LU++)if(_=PU[LU],T.format!==yi)if(BU!==null)if(bU){if(SU)if(T.layerUpdates.size>0){let mU=$P(_.width,_.height,T.format,T.type);for(let EU of T.layerUpdates){let Le=_.data.subarray(EU*mU/_.data.BYTES_PER_ELEMENT,(EU+1)*mU/_.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,LU,0,0,EU,_.width,_.height,1,BU,Le)}}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,LU,0,0,0,_.width,_.height,W.depth,BU,_.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,LU,Q,_.width,_.height,W.depth,0,_.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bU?SU&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,LU,0,0,0,_.width,_.height,W.depth,BU,KU,_.data):e.texImage3D(a.TEXTURE_2D_ARRAY,LU,Q,_.width,_.height,W.depth,0,BU,KU,_.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{bU&&pU&&e.texStorage2D(a.TEXTURE_2D,Ue,Q,PU[0].width,PU[0].height);for(let LU=0,fe=PU.length;LU<fe;LU++)_=PU[LU],T.format!==yi?BU!==null?bU?SU&&e.compressedTexSubImage2D(a.TEXTURE_2D,LU,0,0,_.width,_.height,BU,_.data):e.compressedTexImage2D(a.TEXTURE_2D,LU,Q,_.width,_.height,0,_.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bU?SU&&e.texSubImage2D(a.TEXTURE_2D,LU,0,0,_.width,_.height,BU,KU,_.data):e.texImage2D(a.TEXTURE_2D,LU,Q,_.width,_.height,0,BU,KU,_.data)}else if(T.isDataArrayTexture)if(bU){if(pU&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Ue,Q,W.width,W.height,W.depth),SU)if(T.layerUpdates.size>0){let LU=$P(W.width,W.height,T.format,T.type);for(let fe of T.layerUpdates){let mU=W.data.subarray(fe*LU/W.data.BYTES_PER_ELEMENT,(fe+1)*LU/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,fe,W.width,W.height,1,BU,KU,mU)}T.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,BU,KU,W.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Q,W.width,W.height,W.depth,0,BU,KU,W.data);else if(T.isData3DTexture)bU?(pU&&e.texStorage3D(a.TEXTURE_3D,Ue,Q,W.width,W.height,W.depth),SU&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,BU,KU,W.data)):e.texImage3D(a.TEXTURE_3D,0,Q,W.width,W.height,W.depth,0,BU,KU,W.data);else if(T.isFramebufferTexture){if(pU)if(bU)e.texStorage2D(a.TEXTURE_2D,Ue,Q,W.width,W.height);else{let LU=W.width,fe=W.height;for(let mU=0;mU<Ue;mU++)e.texImage2D(a.TEXTURE_2D,mU,Q,LU,fe,0,BU,KU,null),LU>>=1,fe>>=1}}else if(T.isHTMLTexture){if(typeof a.texElementSubImage2D=="function"){let LU=a.canvas;if(LU.getAttribute("content")!=="drawable"&&LU.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==LU){LU.appendChild(W),h.add(T),LU.onpaint=Le=>{let Ye=Le.changedElements;for(let Bi of h)Ye.includes(Bi.image)&&(Bi.needsUpdate=!0)},LU.requestPaint();return}let fe;try{fe=LU.getElementImageDefaultSize(W)}catch(Le){if(Le.name!=="InvalidStateError")throw Le;LU.requestPaint();return}let mU=Math.ceil(fe.width),EU=Math.ceil(fe.height);if(mU===0||EU===0)return;(pU||l.__width!==mU||l.__height!==EU)&&(e.texImage2D(a.TEXTURE_2D,0,a.RGBA8,mU,EU,0,a.RGBA,a.UNSIGNED_BYTE,null),l.__width=mU,l.__height=EU),a.texElementSubImage2D(a.TEXTURE_2D,0,0,0,W,{width:mU,height:EU}),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(PU.length>0){if(bU&&pU){let LU=wU(PU[0]);e.texStorage2D(a.TEXTURE_2D,Ue,Q,LU.width,LU.height)}for(let LU=0,fe=PU.length;LU<fe;LU++)_=PU[LU],bU?SU&&e.texSubImage2D(a.TEXTURE_2D,LU,0,0,BU,KU,_):e.texImage2D(a.TEXTURE_2D,LU,Q,BU,KU,_);T.generateMipmaps=!1}else if(bU){if(pU){let LU=wU(W);e.texStorage2D(a.TEXTURE_2D,Ue,Q,LU.width,LU.height)}SU&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,BU,KU,W)}else e.texImage2D(a.TEXTURE_2D,0,Q,BU,KU,W);C(T)&&T.mipmapsAutoUpdate===!0&&X(nU),iU.__version=y.version,T.onUpdate&&T.onUpdate(T)}l.__version=T.version}function VU(l,T,N){if(T.image.length!==6)return;let nU=Te(l,T),aU=T.source;e.bindTexture(a.TEXTURE_CUBE_MAP,l.__webglTexture,a.TEXTURE0+N);let y=i.get(aU);if(aU.version!==y.__version||nU===!0){e.activeTexture(a.TEXTURE0+N);let iU=pe.getPrimaries(pe.workingColorSpace),k=T.colorSpace===Ca?null:pe.getPrimaries(T.colorSpace),W=T.colorSpace===Ca||iU===k?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let BU=T.isCompressedTexture||T.image[0].isCompressedTexture,KU=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let EU=0;EU<6;EU++)!BU&&!KU?Q[EU]=p(T.image[EU],!0,t.maxCubemapSize):Q[EU]=KU?T.image[EU].image:T.image[EU],Q[EU]=WU(T,Q[EU]);let _=Q[0],PU=r.convert(T.format,T.colorSpace),bU=r.convert(T.type),pU=J(T.internalFormat,PU,bU,T.normalized,T.colorSpace),SU=T.isVideoTexture!==!0,Ue=y.__version===void 0||nU===!0,LU=aU.dataReady,fe=A(T,_);re(a.TEXTURE_CUBE_MAP,T);let mU;if(T.isDepthTexture){if(pU=$(T.format===na,T.type),Ue)if(SU)e.texStorage2D(a.TEXTURE_CUBE_MAP,1,pU,_.width,_.height);else for(let EU=0;EU<6;EU++)e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,0,pU,_.width,_.height,0,PU,bU,null)}else if(BU){SU&&Ue&&e.texStorage2D(a.TEXTURE_CUBE_MAP,fe,pU,_.width,_.height);for(let EU=0;EU<6;EU++){mU=Q[EU].mipmaps;for(let Le=0;Le<mU.length;Le++){let Ye=mU[Le];T.format!==yi?PU!==null?SU?LU&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,Le,0,0,Ye.width,Ye.height,PU,Ye.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,Le,pU,Ye.width,Ye.height,0,Ye.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):SU?LU&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,Le,0,0,Ye.width,Ye.height,PU,bU,Ye.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,Le,pU,Ye.width,Ye.height,0,PU,bU,Ye.data)}}}else{if(mU=T.mipmaps,SU&&Ue){mU.length>0&&fe++;let EU=wU(Q[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,fe,pU,EU.width,EU.height)}for(let EU=0;EU<6;EU++)if(KU){SU?LU&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,0,0,0,Q[EU].width,Q[EU].height,PU,bU,Q[EU].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,0,pU,Q[EU].width,Q[EU].height,0,PU,bU,Q[EU].data);for(let Le=0;Le<mU.length;Le++){let Bi=mU[Le].image[EU].image;SU?LU&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,Le+1,0,0,Bi.width,Bi.height,PU,bU,Bi.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,Le+1,pU,Bi.width,Bi.height,0,PU,bU,Bi.data)}}else{SU?LU&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,0,0,0,PU,bU,Q[EU]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,0,pU,PU,bU,Q[EU]);for(let Le=0;Le<mU.length;Le++){let Ye=mU[Le];SU?LU&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,Le+1,0,0,PU,bU,Ye.image[EU]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+EU,Le+1,pU,PU,bU,Ye.image[EU])}}}C(T)&&T.mipmapsAutoUpdate===!0&&X(a.TEXTURE_CUBE_MAP),y.__version=aU.version,T.onUpdate&&T.onUpdate(T)}l.__version=T.version}function lU(l,T,N,nU,aU,y){let iU=r.convert(N.format,N.colorSpace),k=r.convert(N.type),W=J(N.internalFormat,iU,k,N.normalized,N.colorSpace),BU=i.get(T),KU=i.get(N);if(KU.__renderTarget=T,!BU.__hasExternalTextures){let Q=Math.max(1,T.width>>y),_=Math.max(1,T.height>>y);aU===a.TEXTURE_3D||aU===a.TEXTURE_2D_ARRAY?e.texImage3D(aU,y,W,Q,_,T.depth,0,iU,k,null):e.texImage2D(aU,y,W,Q,_,0,iU,k,null)}e.bindFramebuffer(a.FRAMEBUFFER,l),AU(T)?D.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,nU,aU,KU.__webglTexture,0,Je(T)):(aU===a.TEXTURE_2D||aU>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&aU<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,nU,aU,KU.__webglTexture,y),e.bindFramebuffer(a.FRAMEBUFFER,null)}function OU(l,T,N){if(a.bindRenderbuffer(a.RENDERBUFFER,l),T.depthBuffer){let nU=T.depthTexture,aU=nU&&nU.isDepthTexture?nU.type:null,y=$(T.stencilBuffer,aU),iU=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;AU(T)?D.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Je(T),y,T.width,T.height):N?a.renderbufferStorageMultisample(a.RENDERBUFFER,Je(T),y,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,y,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,iU,a.RENDERBUFFER,l)}else{let nU=T.textures;for(let aU=0;aU<nU.length;aU++){let y=nU[aU],iU=r.convert(y.format,y.colorSpace),k=r.convert(y.type),W=J(y.internalFormat,iU,k,y.normalized,y.colorSpace);AU(T)?D.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Je(T),W,T.width,T.height):N?a.renderbufferStorageMultisample(a.RENDERBUFFER,Je(T),W,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,W,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function YU(l,T,N){let nU=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(a.FRAMEBUFFER,l),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let aU=i.get(T.depthTexture);aU.__renderTarget=T;let y=nU?T.depthTexture.image[0]:T.depthTexture.image;(!aU.__webglTexture||y.width!==T.width||y.height!==T.height)&&(y.width=T.width,y.height=T.height,T.depthTexture.needsUpdate=!0),nU?IU(T.depthTexture,0):CU(T.depthTexture,0);let iU=aU.__webglTexture,k=Je(T),W=nU?a.TEXTURE_CUBE_MAP_POSITIVE_X+N:a.TEXTURE_2D,BU=T.depthTexture.format===na?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(T.depthTexture.format===wi)AU(T)?D.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,BU,W,iU,0,k):a.framebufferTexture2D(a.FRAMEBUFFER,BU,W,iU,0);else if(T.depthTexture.format===na)AU(T)?D.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,BU,W,iU,0,k):a.framebufferTexture2D(a.FRAMEBUFFER,BU,W,iU,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(l){let T=i.get(l),N=l.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==l.depthTexture){let nU=l.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nU){let aU=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nU.removeEventListener("dispose",aU)};nU.addEventListener("dispose",aU),T.__depthDisposeCallback=aU}T.__boundDepthTexture=nU}if(l.depthTexture&&!T.__autoAllocateDepthBuffer)if(N)for(let nU=0;nU<6;nU++)YU(T.__webglFramebuffer[nU],l,nU);else l.texture.mipmaps.length>0?YU(T.__webglFramebuffer[0],l,0):YU(T.__webglFramebuffer,l,0);else if(N){T.__webglDepthbuffer=[];for(let nU=0;nU<6;nU++)if(e.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[nU]),T.__webglDepthbuffer[nU]===void 0)T.__webglDepthbuffer[nU]=a.createRenderbuffer(),OU(T.__webglDepthbuffer[nU],l,!1);else{let aU=l.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,y=T.__webglDepthbuffer[nU];a.bindRenderbuffer(a.RENDERBUFFER,y),a.framebufferRenderbuffer(a.FRAMEBUFFER,aU,a.RENDERBUFFER,y)}}else if(l.texture.mipmaps.length>0?e.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),OU(T.__webglDepthbuffer,l,!1);else{let aU=l.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,y=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,y),a.framebufferRenderbuffer(a.FRAMEBUFFER,aU,a.RENDERBUFFER,y)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Pe(l,T,N){let nU=i.get(l);T!==void 0&&lU(nU.__webglFramebuffer,l,l.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),N!==void 0&&de(l)}function He(l){let T=l.texture,N=i.get(l),nU=i.get(T);l.addEventListener("dispose",m),M(l);let aU=l.textures,y=l.isWebGLCubeRenderTarget===!0,iU=aU.length>1;if(iU||(nU.__webglTexture===void 0&&(nU.__webglTexture=a.createTexture()),nU.__version=T.version,d.memory.textures++),y){N.__webglFramebuffer=[];for(let k=0;k<6;k++)if(T.mipmaps.length>0){N.__webglFramebuffer[k]=[];for(let W=0;W<T.mipmaps.length;W++)N.__webglFramebuffer[k][W]=a.createFramebuffer()}else N.__webglFramebuffer[k]=a.createFramebuffer()}else{if(T.mipmaps.length>0){N.__webglFramebuffer=[];for(let k=0;k<T.mipmaps.length;k++)N.__webglFramebuffer[k]=a.createFramebuffer()}else N.__webglFramebuffer=a.createFramebuffer();if(iU)for(let k=0,W=aU.length;k<W;k++){let BU=i.get(aU[k]);BU.__webglTexture===void 0&&(BU.__webglTexture=a.createTexture(),d.memory.textures++)}if(l.samples>0&&AU(l)===!1){N.__webglMultisampledFramebuffer=a.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let k=0;k<aU.length;k++){let W=aU[k];N.__webglColorRenderbuffer[k]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,N.__webglColorRenderbuffer[k]);let BU=r.convert(W.format,W.colorSpace),KU=r.convert(W.type),Q=J(W.internalFormat,BU,KU,W.normalized,W.colorSpace,l.isXRRenderTarget===!0),_=Je(l);a.renderbufferStorageMultisample(a.RENDERBUFFER,_,Q,l.width,l.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+k,a.RENDERBUFFER,N.__webglColorRenderbuffer[k])}a.bindRenderbuffer(a.RENDERBUFFER,null),l.depthBuffer&&(N.__webglDepthRenderbuffer=a.createRenderbuffer(),OU(N.__webglDepthRenderbuffer,l,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(y){e.bindTexture(a.TEXTURE_CUBE_MAP,nU.__webglTexture),re(a.TEXTURE_CUBE_MAP,T);for(let k=0;k<6;k++)if(T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)lU(N.__webglFramebuffer[k][W],l,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+k,W);else lU(N.__webglFramebuffer[k],l,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);C(T)?X(a.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(iU){for(let k=0,W=aU.length;k<W;k++){let BU=aU[k],KU=i.get(BU),Q=a.TEXTURE_2D;(l.isWebGL3DRenderTarget||l.isWebGLArrayRenderTarget)&&(Q=l.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(Q,KU.__webglTexture),re(Q,BU),lU(N.__webglFramebuffer,l,BU,a.COLOR_ATTACHMENT0+k,Q,0),C(BU)&&X(Q)}e.unbindTexture()}else{let k=a.TEXTURE_2D;if((l.isWebGL3DRenderTarget||l.isWebGLArrayRenderTarget)&&(k=l.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(k,nU.__webglTexture),re(k,T),T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)lU(N.__webglFramebuffer[W],l,T,a.COLOR_ATTACHMENT0,k,W);else lU(N.__webglFramebuffer,l,T,a.COLOR_ATTACHMENT0,k,0);C(T)?X(k):T.mipmaps.length>0&&a.texParameteri(k,a.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}l.depthBuffer&&de(l)}function o(l){let T=l.textures;for(let N=0,nU=T.length;N<nU;N++){let aU=T[N];if(C(aU)&&aU.mipmapsAutoUpdate===!0){let y=F(l),iU=i.get(aU).__webglTexture;e.bindTexture(y,iU),X(y),e.unbindTexture()}}}let je=[];function se(l){if(l.samples>0){if(AU(l)===!1){let T=l.textures,N=l.width,nU=l.height,aU=a.COLOR_BUFFER_BIT,y=l.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,iU=i.get(l),k=T.length>1;if(k)for(let BU=0;BU<T.length;BU++)e.bindFramebuffer(a.FRAMEBUFFER,iU.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+BU,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,iU.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+BU,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,iU.__webglMultisampledFramebuffer),l.texture.mipmaps.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,iU.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,iU.__webglFramebuffer);for(let BU=0;BU<T.length;BU++){if(l.resolveDepthBuffer&&(l.depthBuffer&&(aU|=a.DEPTH_BUFFER_BIT),l.stencilBuffer&&l.resolveStencilBuffer&&(aU|=a.STENCIL_BUFFER_BIT)),k){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,iU.__webglColorRenderbuffer[BU]);let KU=i.get(T[BU]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,KU,0)}a.blitFramebuffer(0,0,N,nU,0,0,N,nU,aU,a.NEAREST),n===!0&&(je.length=0,je.push(a.COLOR_ATTACHMENT0+BU),l.depthBuffer&&l.storeMultisampledDepthBuffer===!1&&je.push(y),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),k)for(let BU=0;BU<T.length;BU++){e.bindFramebuffer(a.FRAMEBUFFER,iU.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+BU,a.RENDERBUFFER,iU.__webglColorRenderbuffer[BU]);let KU=i.get(T[BU]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,iU.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+BU,a.TEXTURE_2D,KU,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,iU.__webglMultisampledFramebuffer)}else if(l.depthBuffer&&l.storeMultisampledDepthBuffer===!1&&n){let T=l.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function Je(l){return Math.min(t.maxSamples,l.samples)}function AU(l){let T=i.get(l);return l.samples>0&&U.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qe(l){let T=d.render.frame;f.get(l)!==T&&(f.set(l,T),l.update())}function WU(l,T){let N=l.colorSpace,nU=l.format,aU=l.type;return l.isCompressedTexture===!0||l.isVideoTexture===!0||N!==Qt&&N!==Ca&&(pe.getTransfer(N)===Fe?(nU!==yi||aU!==$i)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",N)),T}function wU(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement?(P.width=l.naturalWidth||l.width,P.height=l.naturalHeight||l.height):typeof VideoFrame<"u"&&l instanceof VideoFrame?(P.width=l.displayWidth,P.height=l.displayHeight):(P.width=l.width,P.height=l.height),P}this.allocateTextureUnit=vU,this.resetTextureUnits=UU,this.getTextureUnits=hU,this.setTextureUnits=jU,this.setTexture2D=CU,this.setTexture2DArray=oU,this.setTexture3D=xU,this.setTextureCube=IU,this.rebindTextures=Pe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=o,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=lU,this.useMultisampledRTT=AU,this.dispose=z}function K$(a,U){function e(i,t=Ca){let r,d=pe.getTransfer(t);if(i===$i)return a.UNSIGNED_BYTE;if(i===rD)return a.UNSIGNED_SHORT_4_4_4_4;if(i===dD)return a.UNSIGNED_SHORT_5_5_5_1;if(i===wn)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===UP)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wn)return a.BYTE;if(i===_n)return a.SHORT;if(i===at)return a.UNSIGNED_SHORT;if(i===tD)return a.INT;if(i===vi)return a.UNSIGNED_INT;if(i===li)return a.FLOAT;if(i===We)return a.HALF_FLOAT;if(i===eP)return a.ALPHA;if(i===iP)return a.RGB;if(i===yi)return a.RGBA;if(i===wi)return a.DEPTH_COMPONENT;if(i===na)return a.DEPTH_STENCIL;if(i===DD)return a.RED;if(i===nD)return a.RED_INTEGER;if(i===va)return a.RG;if(i===PD)return a.RG_INTEGER;if(i===fD)return a.RGBA_INTEGER;if(i===Br||i===br||i===Tr||i===Rr)if(d===Fe)if(r=U.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=U.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===LD||i===hD||i===sD||i===cD)if(r=U.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===LD)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hD)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sD)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cD)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===HD||i===$D||i===BD||i===bD||i===TD||i===pr||i===RD)if(r=U.get("WEBGL_compressed_texture_etc"),r!==null){if(i===HD||i===$D)return d===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===BD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bD)return r.COMPRESSED_R11_EAC;if(i===TD)return r.COMPRESSED_SIGNED_R11_EAC;if(i===pr)return r.COMPRESSED_RG11_EAC;if(i===RD)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pD||i===XD||i===AD||i===JD||i===CD||i===lD||i===FD||i===ID||i===QD||i===ED||i===SD||i===jD||i===uD||i===MD)if(r=U.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===XD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===AD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===JD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===CD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===FD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ID)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===QD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ED)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===SD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===MD)return d===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oD||i===VD||i===KD)if(r=U.get("EXT_texture_compression_bptc"),r!==null){if(i===oD)return d===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===VD)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===KD)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ZD||i===YD||i===Xr||i===mD)if(r=U.get("EXT_texture_compression_rgtc"),r!==null){if(i===ZD)return r.COMPRESSED_RED_RGTC1_EXT;if(i===YD)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mD)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===s0?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}var Z$=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y$=`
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

}`,SP=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(U,e){if(this.texture===null){let i=new xt(U.texture);(U.depthNear!==e.depthNear||U.depthFar!==e.depthFar)&&(this.depthNear=U.depthNear,this.depthFar=U.depthFar),this.texture=i}}getMesh(U){if(this.texture!==null&&this.mesh===null){let e=U.cameras[0].viewport,i=new ke({vertexShader:Z$,fragmentShader:Y$,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $U(new Xa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jP=class extends Ua{constructor(U,e){super();let i=this,t=null,r=1,d=null,D="local-floor",n=1,P=null,f=null,h=null,L=null,s=null,B=null,b=typeof XRWebGLBinding<"u",c=new SP,H={},p=e.getContextAttributes(),C=null,X=null,F=[],J=[],$=new DU,A=null,M=null,I=new di;I.viewport=new ue;let K=new di;K.viewport=new ue;let m=[I,K],S=new UD,g=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let CU=F[w];return CU===void 0&&(CU=new k0,F[w]=CU),CU.getTargetRaySpace()},this.getControllerGrip=function(w){let CU=F[w];return CU===void 0&&(CU=new k0,F[w]=CU),CU.getGripSpace()},this.getHand=function(w){let CU=F[w];return CU===void 0&&(CU=new k0,F[w]=CU),CU.getHandSpace()};function Y(w){let CU=J.indexOf(w.inputSource);if(CU===-1)return;let oU=F[CU];oU!==void 0&&(oU.update(w.inputSource,w.frame,P||d),oU.dispatchEvent({type:w.type,data:w.inputSource}))}function u(){t.removeEventListener("select",Y),t.removeEventListener("selectstart",Y),t.removeEventListener("selectend",Y),t.removeEventListener("squeeze",Y),t.removeEventListener("squeezestart",Y),t.removeEventListener("squeezeend",Y),t.removeEventListener("end",u),t.removeEventListener("inputsourceschange",E);for(let w=0;w<F.length;w++){let CU=J[w];CU!==null&&(J[w]=null,F[w].disconnect(CU))}g=null,z=null,c.reset();for(let w in H)delete H[w];if(U.setRenderTarget(C),s=null,L=null,h=null,t=null,X=null,vU.stop(),i.isPresenting=!1,U.setPixelRatio(A),U.setSize($.width,$.height,!1),M!==null){let w=M.camera;w.fov=M.fov,w.zoom=M.zoom,w.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){r=w,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){D=w,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return P||d},this.setReferenceSpace=function(w){P=w},this.getBaseLayer=function(){return L!==null?L:s},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(t,e)),h},this.getFrame=function(){return B},this.getSession=function(){return t},this.setSession=async function(w){if(t=w,t!==null){if(C=U.getRenderTarget(),t.addEventListener("select",Y),t.addEventListener("selectstart",Y),t.addEventListener("selectend",Y),t.addEventListener("squeeze",Y),t.addEventListener("squeezestart",Y),t.addEventListener("squeezeend",Y),t.addEventListener("end",u),t.addEventListener("inputsourceschange",E),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=U.getPixelRatio(),U.getSize($),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let oU=null,xU=null,IU=null;p.depth&&(IU=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,oU=p.stencil?na:wi,xU=p.stencil?s0:vi);let kU={colorFormat:e.RGBA8,depthFormat:IU,scaleFactor:r};h=this.getBinding(),L=h.createProjectionLayer(kU),t.updateRenderState({layers:[L]}),U.setPixelRatio(1),U.setSize(L.textureWidth,L.textureHeight,!1),X=new Ne(L.textureWidth,L.textureHeight,{format:yi,type:$i,depthTexture:new pa(L.textureWidth,L.textureHeight,xU,void 0,void 0,void 0,void 0,void 0,void 0,oU),stencilBuffer:p.stencil,colorSpace:U.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:L.ignoreDepthValues===!1,resolveStencilBuffer:L.ignoreDepthValues===!1,storeMultisampledDepthBuffer:L.ignoreDepthValues===!1,storeMultisampledStencilBuffer:L.ignoreDepthValues===!1})}else{let oU={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};s=new XRWebGLLayer(t,e,oU),t.updateRenderState({baseLayer:s}),U.setPixelRatio(1),U.setSize(s.framebufferWidth,s.framebufferHeight,!1),X=new Ne(s.framebufferWidth,s.framebufferHeight,{format:yi,type:$i,colorSpace:U.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:s.ignoreDepthValues===!1,resolveStencilBuffer:s.ignoreDepthValues===!1,storeMultisampledDepthBuffer:s.ignoreDepthValues===!1,storeMultisampledStencilBuffer:s.ignoreDepthValues===!1})}X.isXRRenderTarget=!0,this.setFoveation(n),P=null,d=await t.requestReferenceSpace(D),vU.setContext(t),vU.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(t!==null)return t.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function E(w){for(let CU=0;CU<w.removed.length;CU++){let oU=w.removed[CU],xU=J.indexOf(oU);xU>=0&&(J[xU]=null,F[xU].disconnect(oU))}for(let CU=0;CU<w.added.length;CU++){let oU=w.added[CU],xU=J.indexOf(oU);if(xU===-1){for(let kU=0;kU<F.length;kU++)if(kU>=J.length){J.push(oU),xU=kU;break}else if(J[kU]===null){J[kU]=oU,xU=kU;break}if(xU===-1)break}let IU=F[xU];IU&&IU.connect(oU)}}function q(w,CU){CU===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(CU.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(t===null)return;let CU=w.near,oU=w.far;c.texture!==null&&(c.depthNear>0&&(CU=c.depthNear),c.depthFar>0&&(oU=c.depthFar)),S.near=K.near=I.near=CU,S.far=K.far=I.far=oU,(g!==S.near||z!==S.far)&&(t.updateRenderState({depthNear:S.near,depthFar:S.far}),g=S.near,z=S.far),S.layers.mask=w.layers.mask|6,I.layers.mask=S.layers.mask&-5,K.layers.mask=S.layers.mask&-3;let xU=w.parent,IU=S.cameras;q(S,xU);for(let kU=0;kU<IU.length;kU++)q(IU[kU],xU);S.projectionMatrix.copy(I.projectionMatrix),S.projectionMatrixInverse.copy(I.projectionMatrixInverse),M===null&&w.isPerspectiveCamera&&(M={camera:w,fov:w.fov,zoom:w.zoom}),UU(w,S,xU)};function UU(w,CU,oU){oU===null?w.matrix.copy(CU.matrixWorld):(w.matrix.copy(oU.matrixWorld),w.matrix.invert(),w.matrix.multiply(CU.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(CU.projectionMatrix),w.projectionMatrixInverse.copy(CU.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=N0*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(L===null&&s===null))return n},this.setFoveation=function(w){n=w,L!==null&&(L.fixedFoveation=w),s!==null&&s.fixedFoveation!==void 0&&(s.fixedFoveation=w)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(S)},this.getCameraTexture=function(w){return H[w]};let hU=null;function jU(w,CU){if(f=CU.getViewerPose(P||d),B=CU,f!==null){let oU=f.views;s!==null&&(U.setRenderTargetFramebuffer(X,s.framebuffer),U.setRenderTarget(X));let xU=!1;oU.length!==S.cameras.length&&(S.cameras.length=0,xU=!0);for(let GU=0;GU<oU.length;GU++){let re=oU[GU],Te=null;if(s!==null)Te=s.getViewport(re);else{let XU=h.getViewSubImage(L,re);Te=XU.viewport,GU===0&&(U.setRenderTargetTextures(X,XU.colorTexture,XU.depthStencilTexture),U.setRenderTarget(X))}let dU=m[GU];dU===void 0&&(dU=new di,dU.layers.enable(GU),dU.viewport=new ue,m[GU]=dU),dU.matrix.fromArray(re.transform.matrix),dU.matrix.decompose(dU.position,dU.quaternion,dU.scale),dU.projectionMatrix.fromArray(re.projectionMatrix),dU.projectionMatrixInverse.copy(dU.projectionMatrix).invert(),dU.viewport.set(Te.x,Te.y,Te.width,Te.height),GU===0&&(S.matrix.copy(dU.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),xU===!0&&S.cameras.push(dU)}let IU=t.enabledFeatures;if(IU&&IU.includes("depth-sensing")&&t.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let GU=h.getDepthInformation(oU[0]);GU&&GU.isValid&&GU.texture&&c.init(GU,t.renderState)}if(IU&&IU.includes("camera-access")&&b){U.state.unbindTexture(),h=i.getBinding();for(let GU=0;GU<oU.length;GU++){let re=oU[GU].camera;if(re){let Te=H[re];Te||(Te=new xt,H[re]=Te);let dU=h.getCameraImage(re);Te.sourceTexture=dU}}}}for(let oU=0;oU<F.length;oU++){let xU=J[oU],IU=F[oU];xU!==null&&IU!==void 0&&IU.update(xU,CU,P||d)}hU&&hU(w,CU),CU.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:CU}),B=null}let vU=new kL;vU.setAnimationLoop(jU),this.setAnimationLoop=function(w){hU=w},this.dispose=function(){}}},m$=new Ie,eh=new ne;eh.set(-1,0,0,0,1,0,0,0,1);function q$(a,U){function e(c,H){c.matrixAutoUpdate===!0&&c.updateMatrix(),H.value.copy(c.matrix)}function i(c,H){H.color.getRGB(c.fogColor.value,sP(a)),H.isFog?(c.fogNear.value=H.near,c.fogFar.value=H.far):H.isFogExp2&&(c.fogDensity.value=H.density)}function t(c,H,p,C,X){H.isNodeMaterial?H.uniformsNeedUpdate=!1:H.isMeshBasicMaterial?r(c,H):H.isMeshLambertMaterial?(r(c,H),H.envMap&&(c.envMapIntensity.value=H.envMapIntensity)):H.isMeshToonMaterial?(r(c,H),h(c,H)):H.isMeshPhongMaterial?(r(c,H),f(c,H),H.envMap&&(c.envMapIntensity.value=H.envMapIntensity)):H.isMeshStandardMaterial?(r(c,H),L(c,H),H.isMeshPhysicalMaterial&&s(c,H,X)):H.isMeshMatcapMaterial?(r(c,H),B(c,H)):H.isMeshDepthMaterial?r(c,H):H.isMeshDistanceMaterial?(r(c,H),b(c,H)):H.isMeshNormalMaterial?r(c,H):H.isLineBasicMaterial?(d(c,H),H.isLineDashedMaterial&&D(c,H)):H.isPointsMaterial?n(c,H,p,C):H.isSpriteMaterial?P(c,H):H.isShadowMaterial?(c.color.value.copy(H.color),c.opacity.value=H.opacity):H.isShaderMaterial&&(H.uniformsNeedUpdate=!1)}function r(c,H){c.opacity.value=H.opacity,H.color&&c.diffuse.value.copy(H.color),H.emissive&&c.emissive.value.copy(H.emissive).multiplyScalar(H.emissiveIntensity),H.map&&(c.map.value=H.map,e(H.map,c.mapTransform)),H.alphaMap&&(c.alphaMap.value=H.alphaMap,e(H.alphaMap,c.alphaMapTransform)),H.bumpMap&&(c.bumpMap.value=H.bumpMap,e(H.bumpMap,c.bumpMapTransform),c.bumpScale.value=H.bumpScale,H.side===ai&&(c.bumpScale.value*=-1)),H.normalMap&&(c.normalMap.value=H.normalMap,e(H.normalMap,c.normalMapTransform),c.normalScale.value.copy(H.normalScale),H.side===ai&&c.normalScale.value.negate()),H.displacementMap&&(c.displacementMap.value=H.displacementMap,e(H.displacementMap,c.displacementMapTransform),c.displacementScale.value=H.displacementScale,c.displacementBias.value=H.displacementBias),H.emissiveMap&&(c.emissiveMap.value=H.emissiveMap,e(H.emissiveMap,c.emissiveMapTransform)),H.specularMap&&(c.specularMap.value=H.specularMap,e(H.specularMap,c.specularMapTransform)),H.alphaTest>0&&(c.alphaTest.value=H.alphaTest);let p=U.get(H),C=p.envMap,X=p.envMapRotation;C&&(c.envMap.value=C,c.envMapRotation.value.setFromMatrix4(m$.makeRotationFromEuler(X)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(eh),c.reflectivity.value=H.reflectivity,c.ior.value=H.ior,c.refractionRatio.value=H.refractionRatio),H.lightMap&&(c.lightMap.value=H.lightMap,c.lightMapIntensity.value=H.lightMapIntensity,e(H.lightMap,c.lightMapTransform)),H.aoMap&&(c.aoMap.value=H.aoMap,c.aoMapIntensity.value=H.aoMapIntensity,e(H.aoMap,c.aoMapTransform))}function d(c,H){c.diffuse.value.copy(H.color),c.opacity.value=H.opacity,H.map&&(c.map.value=H.map,e(H.map,c.mapTransform))}function D(c,H){c.dashSize.value=H.dashSize,c.totalSize.value=H.dashSize+H.gapSize,c.scale.value=H.scale}function n(c,H,p,C){c.diffuse.value.copy(H.color),c.opacity.value=H.opacity,c.size.value=H.size*p,c.scale.value=C*.5,H.map&&(c.map.value=H.map,e(H.map,c.uvTransform)),H.alphaMap&&(c.alphaMap.value=H.alphaMap,e(H.alphaMap,c.alphaMapTransform)),H.alphaTest>0&&(c.alphaTest.value=H.alphaTest)}function P(c,H){c.diffuse.value.copy(H.color),c.opacity.value=H.opacity,c.rotation.value=H.rotation,H.map&&(c.map.value=H.map,e(H.map,c.mapTransform)),H.alphaMap&&(c.alphaMap.value=H.alphaMap,e(H.alphaMap,c.alphaMapTransform)),H.alphaTest>0&&(c.alphaTest.value=H.alphaTest)}function f(c,H){c.specular.value.copy(H.specular),c.shininess.value=Math.max(H.shininess,1e-4)}function h(c,H){H.gradientMap&&(c.gradientMap.value=H.gradientMap)}function L(c,H){c.metalness.value=H.metalness,H.metalnessMap&&(c.metalnessMap.value=H.metalnessMap,e(H.metalnessMap,c.metalnessMapTransform)),c.roughness.value=H.roughness,H.roughnessMap&&(c.roughnessMap.value=H.roughnessMap,e(H.roughnessMap,c.roughnessMapTransform)),H.envMap&&(c.envMapIntensity.value=H.envMapIntensity)}function s(c,H,p){c.ior.value=H.ior,H.diffuseRoughness>0&&(c.diffuseRoughness.value=H.diffuseRoughness,H.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=H.diffuseRoughnessMap,e(H.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),H.sheen>0&&(c.sheenColor.value.copy(H.sheenColor).multiplyScalar(H.sheen),c.sheenRoughness.value=H.sheenRoughness,H.sheenColorMap&&(c.sheenColorMap.value=H.sheenColorMap,e(H.sheenColorMap,c.sheenColorMapTransform)),H.sheenRoughnessMap&&(c.sheenRoughnessMap.value=H.sheenRoughnessMap,e(H.sheenRoughnessMap,c.sheenRoughnessMapTransform))),H.clearcoat>0&&(c.clearcoat.value=H.clearcoat,c.clearcoatRoughness.value=H.clearcoatRoughness,H.clearcoatMap&&(c.clearcoatMap.value=H.clearcoatMap,e(H.clearcoatMap,c.clearcoatMapTransform)),H.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=H.clearcoatRoughnessMap,e(H.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),H.clearcoatNormalMap&&(c.clearcoatNormalMap.value=H.clearcoatNormalMap,e(H.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(H.clearcoatNormalScale),H.side===ai&&c.clearcoatNormalScale.value.negate())),H.dispersion>0&&(c.dispersion.value=H.dispersion),H.retroreflectivity>0&&(c.retroreflectivity.value=H.retroreflectivity),H.iridescence>0&&(c.iridescence.value=H.iridescence,c.iridescenceIOR.value=H.iridescenceIOR,c.iridescenceThicknessMinimum.value=H.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=H.iridescenceThicknessMaximum,H.iridescenceMap&&(c.iridescenceMap.value=H.iridescenceMap,e(H.iridescenceMap,c.iridescenceMapTransform)),H.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=H.iridescenceThicknessMap,e(H.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),H.transmission>0&&(c.transmission.value=H.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),H.transmissionMap&&(c.transmissionMap.value=H.transmissionMap,e(H.transmissionMap,c.transmissionMapTransform)),c.thickness.value=H.thickness,H.thicknessMap&&(c.thicknessMap.value=H.thicknessMap,e(H.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=H.attenuationDistance,c.attenuationColor.value.copy(H.attenuationColor)),H.anisotropy>0&&(c.anisotropyVector.value.set(H.anisotropy*Math.cos(H.anisotropyRotation),H.anisotropy*Math.sin(H.anisotropyRotation)),H.anisotropyMap&&(c.anisotropyMap.value=H.anisotropyMap,e(H.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=H.specularIntensity,c.specularColor.value.copy(H.specularColor),H.specularColorMap&&(c.specularColorMap.value=H.specularColorMap,e(H.specularColorMap,c.specularColorMapTransform)),H.specularIntensityMap&&(c.specularIntensityMap.value=H.specularIntensityMap,e(H.specularIntensityMap,c.specularIntensityMapTransform))}function B(c,H){H.matcap&&(c.matcap.value=H.matcap)}function b(c,H){let p=U.get(H).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:t}}function g$(a,U,e,i){let t={},r={};function d(p,C){let X=C.program;i.uniformBlockBinding(p,X,t[p.id])}function D(p,C){let X=t[p.id];X===void 0&&(B(p),X=n(p),t[p.id]=X,p.addEventListener("dispose",c));let F=C.program;i.updateUBOMapping(p,F);let J=U.render.frame;r[p.id]!==J&&(P(p),r[p.id]=J)}function n(p){let C=a.createBuffer(),X=p.__size,F=p.usage;return a.bindBuffer(a.UNIFORM_BUFFER,C),a.bufferData(a.UNIFORM_BUFFER,X,F),a.bindBuffer(a.UNIFORM_BUFFER,null),C}function P(p){let C=t[p.id],X=p.uniforms,F=p.__cache;a.bindBuffer(a.UNIFORM_BUFFER,C);for(let J=0,$=X.length;J<$;J++){let A=X[J];if(Array.isArray(A))for(let M=0,I=A.length;M<I;M++)f(A[M],J,M,F);else f(A,J,0,F)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(p,C,X,F){if(L(p,C,X,F)===!0){let J=p.__offset,$=p.value;if(Array.isArray($)){let A=0;for(let M=0;M<$.length;M++){let I=$[M],K=b(I,!0);h(I,p.__data,A),A+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else h($,p.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,J,p.__data)}}function h(p,C,X){typeof p=="number"||typeof p=="boolean"?C[X]=p:p.isMatrix3?(C[X]=p.elements[0],C[X+1]=p.elements[1],C[X+2]=p.elements[2],C[X+3]=0,C[X+4]=p.elements[3],C[X+5]=p.elements[4],C[X+6]=p.elements[5],C[X+7]=0,C[X+8]=p.elements[6],C[X+9]=p.elements[7],C[X+10]=p.elements[8],C[X+11]=0):ArrayBuffer.isView(p)?C.set(p.subarray(0,C.length-X),X):p.toArray(C,X)}function L(p,C,X,F){let J=p.value,$=C+"_"+X;if(Array.isArray(J)){F[$]===void 0&&(F[$]=[]);let A=F[$],M=!1;for(let I=0;I<J.length;I++)s(J[I],A,I)===!0&&(M=!0);return M}return s(J,F,$)}function s(p,C,X){if(C[X]===void 0)return typeof p=="number"||typeof p=="boolean"?C[X]=p:ArrayBuffer.isView(p)?C[X]=p.slice():C[X]=p.clone(),!0;{let F=C[X];if(typeof p=="number"||typeof p=="boolean"){if(F!==p)return C[X]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(F.equals(p)===!1)return F.copy(p),!0}}return!1}function B(p){let C=p.uniforms,X=0,F=16;for(let $=0,A=C.length;$<A;$++){let M=Array.isArray(C[$])?C[$]:[C[$]];for(let I=0,K=M.length;I<K;I++){let m=M[I],S=Array.isArray(m.value)?m.value:[m.value],g=Array.isArray(C[$])||Array.isArray(m.value),z=X;for(let u=0,E=S.length;u<E;u++){let q=S[u],UU=b(q,g),hU=X%F,jU=hU%UU.boundary,vU=hU+jU;X+=jU,vU!==0&&F-vU<UU.storage&&(X+=F-vU),u===0&&(z=X),X+=UU.storage}let Y=m.type==="int"?Int32Array:m.type==="uint"?Uint32Array:Float32Array;m.__data=new Y((X-z)/Float32Array.BYTES_PER_ELEMENT),m.__offset=z}}let J=X%F;return J>0&&(X+=F-J),p.__size=X,p.__cache={},this}function b(p,C){let X={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(X.boundary=4,X.storage=4):p.isVector2?(X.boundary=8,X.storage=8):p.isVector3||p.isColor?(X.boundary=16,X.storage=12):p.isVector4?(X.boundary=16,X.storage=16):p.isMatrix3?(X.boundary=16,X.storage=48):p.isMatrix4?(X.boundary=16,X.storage=64):p.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(X.boundary=16,X.storage=p.byteLength):te("WebGLRenderer: Unsupported uniform value type.",p),C===!0&&(X.boundary=16,X.storage=Math.ceil(X.storage/16)*16),X}function c(p){let C=p.target;C.removeEventListener("dispose",c),a.deleteBuffer(t[C.id]),delete t[C.id],delete r[C.id]}function H(){for(let p in t)a.deleteBuffer(t[p]);t={},r={}}return{bind:d,update:D,dispose:H}}var N$=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pa=null;function x$(){return Pa===null&&(Pa=new mt(N$,16,16,va,We),Pa.name="DFG_LUT",Pa.minFilter=hi,Pa.magFilter=hi,Pa.wrapS=Si,Pa.wrapT=Si,Pa.generateMipmaps=!1,Pa.needsUpdate=!0),Pa}var yD=class{constructor(U={}){let{canvas:e=hL(),context:i=null,depth:t=!0,stencil:r=!1,alpha:d=!1,antialias:D=!1,premultipliedAlpha:n=!0,preserveDrawingBuffer:P=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:L=!1,outputBufferType:s=$i}=U;this.isWebGLRenderer=!0;let B;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");B=i.getContextAttributes().alpha}else B=d;let b=s,c=new Set([fD,PD,nD]),H=new Set([$i,vi,at,s0,rD,dD]),p=new Uint32Array(4),C=new Int32Array(4),X={textures:[],min:[],max:[],resolution:[],intensity:[]},F=null,J=null,$=[],A=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Da,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,K=!1,m=null,S=null,g=null,z=null;this._outputColorSpace=ze;let Y=0,u=0,E=null,q=-1,UU=null,hU=new ue,jU=new ue,vU=null,w=new gU(0),CU=0,oU=e.width,xU=e.height,IU=1,kU=null,le=null,GU=new ue(0,0,oU,xU),re=new ue(0,0,oU,xU),Te=!1,dU=new Ka,XU=new Vd,RU=!1,VU=!1,lU=new Ie,OU=new j,YU=new ue,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function He(){return E===null?IU:1}let o=i;function je(R,V){return e.getContext(R,V)}let se,Je,AU,Qe,WU,wU,l,T,N,nU,aU,y,iU,k,W,BU,KU,Q,_,PU,bU,pU,SU;try{let R={alpha:!0,depth:t,stencil:r,antialias:D,premultipliedAlpha:n,preserveDrawingBuffer:P,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",mU,!1),e.addEventListener("webglcontextcreationerror",EU,!1),o===null){let V="webgl2";if(o=je(V,R),o===null)throw je(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(R){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",mU,!1),e.removeEventListener("webglcontextcreationerror",EU,!1),ie("WebGLRenderer: "+R.message),R}function Ue(){se=new eH(o),se.init(),bU=new K$(o,se),Je=new xc(o,se,U,bU),AU=new o$(o,se),Je.reversedDepthBuffer&&L&&AU.buffers.depth.setReversed(!0),S=o.createFramebuffer(),g=o.createFramebuffer(),z=o.createFramebuffer(),Qe=new tH(o),WU=new p$,wU=new V$(o,se,AU,WU,Je,bU,Qe),l=new UH(I),T=new a2(o),pU=new gc(o,T),N=new iH(o,T,Qe,pU),nU=new dH(o,N,T,pU,Qe),Q=new rH(o,Je,wU),W=new kc(WU),aU=new R$(I,l,se,Je,pU,W),y=new q$(I,WU),iU=new A$,k=new Q$(se),KU=new qc(I,l,AU,nU,B,n),BU=new M$(I,nU,Je),SU=new g$(o,Qe,Je,AU),_=new Nc(o,se,Qe),PU=new aH(o,se,Qe),Qe.programs=aU.programs,I.capabilities=Je,I.extensions=se,I.properties=WU,I.renderLists=iU,I.shadowMap=BU,I.state=AU,I.info=Qe}b!==$i&&(M=new nH(b,e.width,e.height,D,t,r));let LU=new jP(I,o);this.xr=LU,this.getContext=function(){return o},this.getContextAttributes=function(){return o.getContextAttributes()},this.forceContextLoss=function(){let R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return IU},this.setPixelRatio=function(R){R===void 0||R===IU||(IU=R,this.setSize(oU,xU,!1))},this.getSize=function(R){return R.set(oU,xU)},this.setSize=function(R,V,O=!0){if(LU.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}oU=R,xU=V,e.width=Math.floor(R*IU),e.height=Math.floor(V*IU),O===!0&&(e.style.width=R+"px",e.style.height=V+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(oU*IU,xU*IU).floor()},this.setDrawingBufferSize=function(R,V,O){oU=R,xU=V,IU=O,e.width=Math.floor(R*O),e.height=Math.floor(V*O),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(b===$i){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(hU)},this.getViewport=function(R){return R.copy(GU)},this.setViewport=function(R,V,O,x){R.isVector4?GU.set(R.x,R.y,R.z,R.w):GU.set(R,V,O,x),AU.viewport(hU.copy(GU).multiplyScalar(He()).round())},this.getScissor=function(R){return R.copy(re)},this.setScissor=function(R,V,O,x){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,V,O,x),AU.scissor(jU.copy(re).multiplyScalar(He()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(R){AU.setScissorTest(Te=R)},this.setOpaqueSort=function(R){kU=R},this.setTransparentSort=function(R){le=R},this.getClearColor=function(R){return R.copy(KU.getClearColor())},this.setClearColor=function(){KU.setClearColor(...arguments)},this.getClearAlpha=function(){return KU.getClearAlpha()},this.setClearAlpha=function(){KU.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,O=!0){let x=0;if(R){let G=!1;if(E!==null){let FU=E.texture.format;G=c.has(FU)}if(G){let FU=E.texture.type,cU=H.has(FU),QU=KU.getClearColor(),uU=KU.getClearAlpha(),_U=QU.r,ae=QU.g,Re=QU.b;cU?(p[0]=_U,p[1]=ae,p[2]=Re,p[3]=uU,o.clearBufferuiv(o.COLOR,0,p)):(C[0]=_U,C[1]=ae,C[2]=Re,C[3]=uU,o.clearBufferiv(o.COLOR,0,C))}else x|=o.COLOR_BUFFER_BIT}V&&(x|=o.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(x|=o.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x!==0&&o.clear(x)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),m=R},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",mU,!1),e.removeEventListener("webglcontextcreationerror",EU,!1),M!==null&&M.dispose(),KU.dispose(),iU.dispose(),k.dispose(),wU.dispose(),WU.dispose(),l.dispose(),nU.dispose(),N.dispose(),pU.dispose(),SU.dispose(),aU.dispose(),LU.dispose(),LU.removeEventListener("sessionstart",Mr),LU.removeEventListener("sessionend",or),Ia.stop()};function fe(R){R.preventDefault(),jt("WebGLRenderer: Context Lost."),K=!0}function mU(){jt("WebGLRenderer: Context Restored."),K=!1;let R=Qe.autoReset,V=BU.enabled,O=BU.autoUpdate,x=BU.needsUpdate,G=BU.type;Ue(),Qe.autoReset=R,BU.enabled=V,BU.autoUpdate=O,BU.needsUpdate=x,BU.type=G}function EU(R){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Le(R){let V=R.target;V.removeEventListener("dispose",Le),Ye(V)}function Ye(R){Bi(R),WU.remove(R)}function Bi(R){let V=WU.get(R).programs;V!==void 0&&(V.forEach(function(O){aU.releaseProgram(O)}),(R.isShaderMaterial||R.isNodeMaterial)&&aU.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,O,x,G,FU){V===null&&(V=de);let cU=G.isMesh&&G.matrixWorld.determinantAffine()<0,QU=Zr(R,V,O,x,G);AU.setMaterial(x,cU);let uU=O.index,_U=1;if(x.wireframe===!0){if(uU=N.getWireframeAttribute(O),uU===void 0)return;_U=2}let ae=O.drawRange,Re=O.attributes.position,NU=ae.start*_U,Z=(ae.start+ae.count)*_U;FU!==null&&(NU=Math.max(NU,FU.start*_U),Z=Math.min(Z,(FU.start+FU.count)*_U)),uU!==null?(NU=Math.max(NU,0),Z=Math.min(Z,uU.count)):Re!=null&&(NU=Math.max(NU,0),Z=Math.min(Z,Re.count));let tU=Z-NU;if(tU<0||tU===1/0)return;pU.setup(G,x,QU,O,uU);let rU,sU=_;if(uU!==null&&(rU=T.get(uU),sU=PU,sU.setIndex(rU)),G.isMesh)x.wireframe===!0?(AU.setLineWidth(x.wireframeLinewidth*He()),sU.setMode(o.LINES)):sU.setMode(o.TRIANGLES);else if(G.isLine){let eU=x.linewidth;eU===void 0&&(eU=1),AU.setLineWidth(eU*He()),G.isLineSegments?sU.setMode(o.LINES):G.isLineLoop?sU.setMode(o.LINE_LOOP):sU.setMode(o.LINE_STRIP)}else G.isPoints?sU.setMode(o.POINTS):G.isSprite&&sU.setMode(o.TRIANGLES);if(G.isBatchedMesh)if(se.get("WEBGL_multi_draw"))sU.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let eU=G._multiDrawStarts,v=G._multiDrawCounts,JU=G._multiDrawCount,fU=uU?T.get(uU).bytesPerElement:1,HU=WU.get(x).currentProgram.getUniforms();for(let TU=0;TU<JU;TU++)HU.setValue(o,"_gl_DrawID",TU),sU.render(eU[TU]/fU,v[TU])}else if(G.isInstancedMesh)sU.renderInstances(NU,tU,G.count);else if(O.isInstancedBufferGeometry){let eU=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,v=Math.min(O.instanceCount,eU);sU.renderInstances(NU,tU,v)}else sU.render(NU,tU)};function jr(R,V,O,x){m!==null&&R.isNodeMaterial&&m.setObject(x,R),RU===!0&&W.setState(R,O,!1),R.transparent===!0&&R.side===Vi&&R.forceSinglePass===!1?(R.side=ai,R.needsUpdate=!0,Pi(R,V,x),R.side=da,R.needsUpdate=!0,Pi(R,V,x),R.side=Vi):Pi(R,V,x)}this.compile=function(R,V,O=null){O===null&&(O=R),m!==null&&m.renderStart(R,V,O),J=k.get(O),J.init(V),A.push(J),O.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(J.pushLight(G),G.castShadow&&J.pushShadow(G))}),R!==O&&R.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(J.pushLight(G),G.castShadow&&J.pushShadow(G))}),J.setupLights(),m!==null&&m.updateLights(J.state.lightsArray),VU=this.localClippingEnabled,RU=W.init(this.clippingPlanes,VU),RU===!0&&W.setGlobalState(this.clippingPlanes,V),m!==null&&BU.render(J.state.shadowsArray,O,V);let x=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let FU=G.material;if(FU)if(Array.isArray(FU))for(let cU=0;cU<FU.length;cU++){let QU=FU[cU];jr(QU,O,V,G),x.add(QU)}else jr(FU,O,V,G),x.add(FU)}),J=A.pop(),m!==null&&m.renderEnd(),x},this.compileAsync=function(R,V,O=null){let x=this.compile(R,V,O);return new Promise(G=>{function FU(){if(x.forEach(function(cU){let uU=WU.get(cU).currentProgram;(uU===void 0||uU.isReady())&&x.delete(cU)}),x.size===0){G(R);return}setTimeout(FU,10)}se.get("KHR_parallel_shader_compile")!==null?FU():setTimeout(FU,10)})};let Lt=null;function ur(R){Lt&&Lt(R)}function Mr(){Ia.stop()}function or(){Ia.start()}let Ia=new kL;Ia.setAnimationLoop(ur),typeof self<"u"&&Ia.setContext(self),this.setAnimationLoop=function(R){Lt=R,LU.setAnimationLoop(R),R===null?Ia.stop():Ia.start()},LU.addEventListener("sessionstart",Mr),LU.addEventListener("sessionend",or),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;m!==null&&m.renderStart(R,V);let O=LU.enabled===!0&&LU.isPresenting===!0,x=M!==null&&(E===null||O)&&M.begin(I,E);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),LU.enabled===!0&&LU.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(LU.cameraAutoUpdate===!0&&LU.updateCamera(V),V=LU.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,V,E),J=k.get(R,A.length),J.init(V),J.state.textureUnits=wU.getTextureUnits(),A.push(J),lU.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?XU.setFromArrayCamera(V):dU.setFromProjectionMatrix(lU,ji,V.reversedDepth),VU=this.localClippingEnabled,RU=W.init(this.clippingPlanes,VU),F=iU.get(R,$.length),F.init(),$.push(F),this.info.render.frame++,LU.enabled===!0&&LU.isPresenting===!0){let cU=I.xr.getDepthSensingMesh();cU!==null&&Vr(cU,V,-1/0,I.sortObjects)}Vr(R,V,0,I.sortObjects),F.finish(),m!==null&&m.updateLights(J.state.lightsArray),I.sortObjects===!0&&F.sort(kU,le),Pe=LU.enabled===!1||LU.isPresenting===!1||LU.hasDepthSensing()===!1,Pe&&KU.addToRenderList(F,R),this.info.autoReset===!0&&this.info.reset(),RU===!0&&W.beginShadows();let G=J.state.shadowsArray;if(BU.render(G,R,V),RU===!0&&W.endShadows(),(x&&M.hasRenderPass())===!1){let cU=F.opaque,QU=F.transmissive;if(J.setupLights(),V.isArrayCamera){let uU=V.cameras;if(QU.length>0)for(let _U=0,ae=uU.length;_U<ae;_U++){let Re=uU[_U];Kr(cU,QU,R,Re)}Pe&&KU.render(R);for(let _U=0,ae=uU.length;_U<ae;_U++){let Re=uU[_U];H0(F,R,Re,Re.viewport)}}else QU.length>0&&Kr(cU,QU,R,V),Pe&&KU.render(R),H0(F,R,V)}E!==null&&u===0&&(wU.updateMultisampleRenderTarget(E),wU.updateRenderTargetMipmap(E)),x&&M.end(I),R.isScene===!0&&R.onAfterRender(I,R,V),pU.resetDefaultState(),q=-1,UU=null,A.pop(),A.length>0?(J=A[A.length-1],wU.setTextureUnits(J.state.textureUnits),RU===!0&&W.setGlobalState(I.clippingPlanes,J.state.camera)):J=null,$.pop(),$.length>0?F=$[$.length-1]:F=null,m!==null&&m.renderEnd()};function Vr(R,V,O,x){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)O=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)J.pushLight(R),R.castShadow&&J.pushShadow(R);else if(R.isSprite){let cU=V.isArrayCamera?XU:dU;if(!R.frustumCulled||R.intersectsFrustum(cU)){x&&YU.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lU);let QU=nU.update(R),uU=R.material;uU.visible&&F.push(R,QU,uU,O,YU.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let cU=V.isArrayCamera?XU:dU;if(!R.frustumCulled||R.intersectsFrustum(cU)){let QU=nU.update(R),uU=R.material;if(x&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),YU.copy(R.boundingSphere.center)):(QU.boundingSphere===null&&QU.computeBoundingSphere(),YU.copy(QU.boundingSphere.center)),YU.applyMatrix4(R.matrixWorld).applyMatrix4(lU)),Array.isArray(uU)){let _U=QU.groups;for(let ae=0,Re=_U.length;ae<Re;ae++){let NU=_U[ae],Z=uU[NU.materialIndex];Z&&Z.visible&&F.push(R,QU,Z,O,YU.z,NU,V)}}else uU.visible&&F.push(R,QU,uU,O,YU.z,null,V)}}}let FU=R.children;for(let cU=0,QU=FU.length;cU<QU;cU++)Vr(FU[cU],V,O,x)}function H0(R,V,O,x){let{opaque:G,transmissive:FU,transparent:cU}=R;J.setupLightsView(O),RU===!0&&W.setGlobalState(I.clippingPlanes,O),x&&AU.viewport(hU.copy(x)),G.length>0&&La(G,V,O),FU.length>0&&La(FU,V,O),cU.length>0&&La(cU,V,O),AU.buffers.depth.setTest(!0),AU.buffers.depth.setMask(!0),AU.buffers.color.setMask(!0),AU.setPolygonOffset(!1)}function Kr(R,V,O,x){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(J.state.transmissionRenderTarget[x.id]===void 0){let NU=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");J.state.transmissionRenderTarget[x.id]=new Ne(1,1,{generateMipmaps:!0,type:NU?We:$i,minFilter:h0,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let FU=J.state.transmissionRenderTarget[x.id],cU=x.viewport||hU;FU.setSize(cU.z*I.transmissionResolutionScale,cU.w*I.transmissionResolutionScale);let QU=I.getRenderTarget(),uU=I.getActiveCubeFace(),_U=I.getActiveMipmapLevel();I.setRenderTarget(FU),I.getClearColor(w),CU=I.getClearAlpha(),CU<1&&I.setClearColor(16777215,.5),I.clear(),Pe&&KU.render(O);let ae=I.toneMapping;I.toneMapping=Da;let Re=x.viewport;if(x.viewport!==void 0&&(x.viewport=void 0),J.setupLightsView(x),RU===!0&&W.setGlobalState(I.clippingPlanes,x),La(R,O,x),wU.updateMultisampleRenderTarget(FU),wU.updateRenderTargetMipmap(FU),se.has("WEBGL_multisampled_render_to_texture")===!1){let NU=!1;for(let Z=0,tU=V.length;Z<tU;Z++){let rU=V[Z],{object:sU,geometry:eU,material:v,group:JU}=rU;if(v.side===Vi&&sU.layers.test(x.layers)){let fU=v.side;v.side=ai,v.needsUpdate=!0,Qa(sU,O,x,eU,v,JU),v.side=fU,v.needsUpdate=!0,NU=!0}}NU===!0&&(wU.updateMultisampleRenderTarget(FU),wU.updateRenderTargetMipmap(FU))}I.setRenderTarget(QU,uU,_U),I.setClearColor(w,CU),Re!==void 0&&(x.viewport=Re),I.toneMapping=ae}function La(R,V,O){let x=V.isScene===!0?V.overrideMaterial:null;for(let G=0,FU=R.length;G<FU;G++){let cU=R[G],{object:QU,geometry:uU,group:_U}=cU,ae=cU.material;ae.allowOverride===!0&&x!==null&&(ae=x),QU.layers.test(O.layers)&&Qa(QU,V,O,uU,ae,_U)}}function Qa(R,V,O,x,G,FU){m!==null&&G.isNodeMaterial&&m.setObject(R,G),R.onBeforeRender(I,V,O,x,G,FU),R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(I,V,O,x,R,FU),G.transparent===!0&&G.side===Vi&&G.forceSinglePass===!1?(G.side=ai,G.needsUpdate=!0,I.renderBufferDirect(O,V,x,G,R,FU),G.side=da,G.needsUpdate=!0,I.renderBufferDirect(O,V,x,G,R,FU),G.side=Vi):I.renderBufferDirect(O,V,x,G,R,FU),R.onAfterRender(I,V,O,x,G,FU)}function $0(R){let V=0;for(let O of R)O.texture!==null&&V++;return V}function Pi(R,V,O){V.isScene!==!0&&(V=de);let x=WU.get(R),G=J.state.lights,FU=J.state.shadowsArray,cU=G.state.version,QU=aU.getParameters(R,G.state,FU,V,O,J.state.lightProbeGridArray),uU=aU.getProgramCacheKey(QU),_U=x.programs;x.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,x.fog=V.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;x.envMap=l.get(R.envMap||x.environment,ae),x.envMapRotation=x.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,_U===void 0&&(R.addEventListener("dispose",Le),_U=new Map,x.programs=_U,x.programVariants=new Map);let Re=_U.get(uU);if(Re!==void 0){if(x.currentProgram===Re&&x.lightsStateVersion===cU)return Ti(R,QU),Re}else QU.uniforms=aU.getUniforms(R),m!==null&&R.isNodeMaterial&&m.build(R,O,QU),R.onBeforeCompile(QU,I),Re=aU.acquireProgram(QU,uU),_U.set(uU,Re),x.uniforms=QU.uniforms;let NU=x.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(NU.clippingPlanes=W.uniform),Ti(R,QU),x.needsLights=B0(R),x.lightsStateVersion=cU,x.needsLights&&(NU.ambientLightColor.value=G.state.ambient,NU.sunLights.value=G.state.sun,NU.sunLightShadows.value=G.state.sunShadow,NU.directionalLights.value=G.state.directional,NU.directionalLightShadows.value=G.state.directionalShadow,NU.spotLights.value=G.state.spot,NU.spotLightShadows.value=G.state.spotShadow,NU.rectAreaLights.value=G.state.rectArea,NU.ltc_1.value=G.state.rectAreaLTC1,NU.ltc_2.value=G.state.rectAreaLTC2,NU.pointLights.value=G.state.point,NU.pointLightShadows.value=G.state.pointShadow,NU.hemisphereLights.value=G.state.hemi,NU.sunShadowMatrix.value=G.state.sunShadowMatrix,NU.sunShadowCascade.value=G.state.sunShadowCascade,NU.directionalShadowMatrix.value=G.state.directionalShadowMatrix,NU.spotLightMatrix.value=G.state.spotLightMatrix,NU.spotLightMap.value=G.state.spotLightMap,NU.pointShadowMatrix.value=G.state.pointShadowMatrix),x.numLightProbeGrids=$0(J.state.lightProbeGridArray),x.currentProgram=Re,x.uniformsList=null,Re}function fi(R,V,O,x,G){let FU=WU.get(R),cU=FU.currentProgram.id+","+x+","+G,QU=FU.programVariants.get(cU);return QU===void 0?(QU=Pi(R,V,O),FU.programVariants.set(cU,QU)):(FU.currentProgram=QU,FU.uniformsList=null,FU.outputColorSpace=x,FU.toneMapping=G),QU}function bi(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=tt.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ti(R,V){let O=WU.get(R);O.outputColorSpace=V.outputColorSpace,O.batching=V.batching,O.batchingColor=V.batchingColor,O.instancing=V.instancing,O.instancingColor=V.instancingColor,O.instancingMorph=V.instancingMorph,O.skinning=V.skinning,O.morphTargets=V.morphTargets,O.morphNormals=V.morphNormals,O.morphColors=V.morphColors,O.morphTargetsCount=V.morphTargetsCount,O.numClippingPlanes=V.numClippingPlanes,O.numIntersection=V.numClipIntersection,O.vertexAlphas=V.vertexAlphas,O.vertexTangents=V.vertexTangents,O.toneMapping=V.toneMapping}function Zr(R,V,O,x,G){V.isScene!==!0&&(V=de),wU.resetTextureUnits();let FU=V.fog,cU=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?V.environment:null,QU=E===null?I.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:pe.workingColorSpace,uU=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,_U=l.get(x.envMap||cU,uU),ae=x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Re=!!O.attributes.tangent&&(!!x.normalMap||x.anisotropy>0),NU=!!O.morphAttributes.position,Z=!!O.morphAttributes.normal,tU=!!O.morphAttributes.color,rU=Da;x.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(rU=I.toneMapping);let sU=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,eU=sU!==void 0?sU.length:0,v=WU.get(x),JU=J.state.lights;if(RU===!0&&(VU===!0||R!==UU)){let he=R===UU&&x.id===q;W.setState(x,R,he)}let fU=!1,HU=!1;x.version===v.__version?v.needsLights&&v.lightsStateVersion!==JU.state.version||G.isBatchedMesh&&v.batching===!1||!G.isBatchedMesh&&v.batching===!0||G.isBatchedMesh&&v.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&v.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&v.instancing===!1||!G.isInstancedMesh&&v.instancing===!0||G.isSkinnedMesh&&v.skinning===!1||!G.isSkinnedMesh&&v.skinning===!0||G.isInstancedMesh&&v.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&v.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&v.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&v.instancingMorph===!1&&G.morphTexture!==null||v.envMap!==_U||x.fog===!0&&v.fog!==FU||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==W.numPlanes||v.numIntersection!==W.numIntersection)||v.vertexAlphas!==ae||v.vertexTangents!==Re||v.morphTargets!==NU||v.morphNormals!==Z||v.morphColors!==tU||v.morphTargetsCount!==eU||v.numLightProbeGrids!==$0(J.state.lightProbeGridArray)?fU=!0:(v.outputColorSpace!==QU||v.toneMapping!==rU)&&(HU=!0):(fU=!0,v.__version=x.version);let TU=v.currentProgram;(fU===!0||HU===!0)&&(TU=HU===!0?fi(x,V,G,QU,rU):Pi(x,V,G),m&&x.isNodeMaterial&&m.onUpdateProgram(x,TU,v));let ZU=!1,qU=!1,yU=!1,zU=TU.getUniforms(),Ae=v.uniforms;if(AU.useProgram(TU.program)&&(ZU=!0,qU=!0,yU=!0),x.id!==q&&(q=x.id,qU=!0),ZU||UU!==R){AU.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),zU.setValue(o,"projectionMatrix",R.projectionMatrix),zU.setValue(o,"viewMatrix",R.matrixWorldInverse);let Ce=zU.map.cameraPosition;Ce!==void 0&&Ce.setValue(o,OU.setFromMatrixPosition(R.matrixWorld)),Je.logarithmicDepthBuffer&&zU.setValue(o,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(x.isMeshPhongMaterial||x.isMeshToonMaterial||x.isMeshLambertMaterial||x.isMeshBasicMaterial||x.isMeshStandardMaterial||x.isShaderMaterial)&&zU.setValue(o,"isOrthographic",R.isOrthographicCamera===!0),UU!==R&&(UU=R,qU=!0,yU=!0)}if(v.needsLights&&(JU.state.sunShadowMap.length>0&&zU.setValue(o,"sunShadowMap",JU.state.sunShadowMap,wU),JU.state.directionalShadowMap.length>0&&zU.setValue(o,"directionalShadowMap",JU.state.directionalShadowMap,wU),JU.state.spotShadowMap.length>0&&zU.setValue(o,"spotShadowMap",JU.state.spotShadowMap,wU),JU.state.pointShadowMap.length>0&&zU.setValue(o,"pointShadowMap",JU.state.pointShadowMap,wU)),G.isSkinnedMesh){zU.setOptional(o,G,"bindMatrix"),zU.setOptional(o,G,"bindMatrixInverse");let he=G.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),zU.setValue(o,"boneTexture",he.boneTexture,wU))}G.isBatchedMesh&&(zU.setOptional(o,G,"batchingTexture"),zU.setValue(o,"batchingTexture",G._matricesTexture,wU),zU.setOptional(o,G,"batchingIdTexture"),zU.setValue(o,"batchingIdTexture",G._indirectTexture,wU),zU.setOptional(o,G,"batchingColorTexture"),G._colorsTexture!==null&&zU.setValue(o,"batchingColorTexture",G._colorsTexture,wU));let ee=O.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Q.update(G,O,TU),(qU||v.receiveShadow!==G.receiveShadow)&&(v.receiveShadow=G.receiveShadow,zU.setValue(o,"receiveShadow",G.receiveShadow)),(x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial)&&x.envMap===null&&V.environment!==null&&(Ae.envMapIntensity.value=V.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=x$()),qU){if(zU.setValue(o,"toneMappingExposure",I.toneMappingExposure),v.needsLights&&Yr(Ae,yU),FU&&x.fog===!0&&y.refreshFogUniforms(Ae,FU),y.refreshMaterialUniforms(Ae,x,IU,xU,J.state.transmissionRenderTarget[R.id]),v.needsLights&&v.numLightProbeGrids>0){let he=X,Ce=0;for(let $e of J.state.lightProbeGridArray)$e.texture!==null&&(he.textures[Ce]=$e.texture,he.min[Ce]=$e.boundingBox.min,he.max[Ce]=$e.boundingBox.max,he.resolution[Ce]=$e.resolution,he.intensity[Ce]=$e.intensity,Ce++);for(let $e in he)he[$e].length=Ce;Ae.probesSH.value=he.textures,Ae.probesMin.value=he.min,Ae.probesMax.value=he.max,Ae.probesResolution.value=he.resolution,Ae.probesIntensity.value=he.intensity}tt.upload(o,bi(v),Ae,wU)}if(x.isShaderMaterial&&x.uniformsNeedUpdate===!0&&(tt.upload(o,bi(v),Ae,wU),x.uniformsNeedUpdate=!1),x.isSpriteMaterial&&zU.setValue(o,"center",G.center),zU.setValue(o,"modelViewMatrix",G.modelViewMatrix),zU.setValue(o,"normalMatrix",G.normalMatrix),zU.setValue(o,"modelMatrix",G.matrixWorld),x.uniformsGroups!==void 0){let he=x.uniformsGroups;for(let Ce=0,$e=he.length;Ce<$e;Ce++){let Ui=he[Ce];SU.update(Ui,TU),SU.bind(Ui,TU)}}return TU}function Yr(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function B0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return u},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,V,O){let x=WU.get(R);x.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,x.__autoAllocateDepthBuffer===!1&&(x.__useRenderToTexture=!1),WU.get(R.texture).__webglTexture=V,WU.get(R.depthTexture).__webglTexture=x.__autoAllocateDepthBuffer?void 0:O,x.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let O=WU.get(R);O.__webglFramebuffer=V,O.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,O=0){E=R,Y=V,u=O;let x=null,G=!1,FU=!1;if(R){let QU=WU.get(R);if(QU.__useDefaultFramebuffer!==void 0){AU.bindFramebuffer(o.FRAMEBUFFER,QU.__webglFramebuffer),hU.copy(R.viewport),jU.copy(R.scissor),vU=R.scissorTest,AU.viewport(hU),AU.scissor(jU),AU.setScissorTest(vU),q=-1;return}else if(QU.__webglFramebuffer===void 0)wU.setupRenderTarget(R);else if(QU.__hasExternalTextures)wU.rebindTextures(R,WU.get(R.texture).__webglTexture,WU.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(QU.__boundDepthTexture!==ae){if(ae!==null&&WU.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");wU.setupDepthRenderbuffer(R)}}let uU=R.texture;(uU.isData3DTexture||uU.isDataArrayTexture||uU.isCompressedArrayTexture)&&(FU=!0);let _U=WU.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(_U[V])?x=_U[V][O]:x=_U[V],G=!0):R.samples>0&&wU.useMultisampledRTT(R)===!1?x=WU.get(R).__webglMultisampledFramebuffer:Array.isArray(_U)?x=_U[O]:x=_U,hU.copy(R.viewport),jU.copy(R.scissor),vU=R.scissorTest}else hU.copy(GU).multiplyScalar(IU).round(),jU.copy(re).multiplyScalar(IU).round(),vU=Te;if(O!==0&&(x=S),AU.bindFramebuffer(o.FRAMEBUFFER,x)&&AU.drawBuffers(R,x),AU.viewport(hU),AU.scissor(jU),AU.setScissorTest(vU),G){let QU=WU.get(R.texture);o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+V,QU.__webglTexture,O)}else if(FU){let QU=V;for(let uU=0;uU<R.textures.length;uU++){let _U=WU.get(R.textures[uU]);o.framebufferTextureLayer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+uU,_U.__webglTexture,O,QU)}}else if(R!==null&&O!==0){let QU=WU.get(R.texture);o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,QU.__webglTexture,O)}q=-1};function b0(R){let V=WU.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Je.textureFormatReadable(R.format),V.__typeReadable=Je.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,O,x,G,FU,cU,QU=0){if(!(R&&R.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let uU=WU.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&cU!==void 0&&(uU=uU[cU]),Array.isArray(uU)&&(uU=uU[0]),uU){let _U=AU.getBoundFramebuffer(o.READ_FRAMEBUFFER);AU.bindFramebuffer(o.READ_FRAMEBUFFER,uU);try{let ae=R.textures[QU],Re=ae.format,NU=ae.type;R.textures.length>1&&o.readBuffer(o.COLOR_ATTACHMENT0+QU);let Z=b0(ae);if(Z.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Z.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-x&&O>=0&&O<=R.height-G&&o.readPixels(V,O,x,G,bU.convert(Re),bU.convert(NU),FU)}finally{AU.bindFramebuffer(o.READ_FRAMEBUFFER,_U)}}},this.readRenderTargetPixelsAsync=async function(R,V,O,x,G,FU,cU,QU=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let uU=WU.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&cU!==void 0&&(uU=uU[cU]),Array.isArray(uU)&&(uU=uU[0]),uU)if(V>=0&&V<=R.width-x&&O>=0&&O<=R.height-G){let _U=AU.getBoundFramebuffer(o.READ_FRAMEBUFFER);AU.bindFramebuffer(o.READ_FRAMEBUFFER,uU);let ae=R.textures[QU],Re=ae.format,NU=ae.type;R.textures.length>1&&o.readBuffer(o.COLOR_ATTACHMENT0+QU);let Z=b0(ae);if(Z.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Z.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tU=o.createBuffer();o.bindBuffer(o.PIXEL_PACK_BUFFER,tU),o.bufferData(o.PIXEL_PACK_BUFFER,FU.byteLength,o.STREAM_READ),o.readPixels(V,O,x,G,bU.convert(Re),bU.convert(NU),0),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),AU.bindFramebuffer(o.READ_FRAMEBUFFER,_U);let rU=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0);return o.flush(),await cL(o,rU,4),o.bindBuffer(o.PIXEL_PACK_BUFFER,tU),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,FU),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),o.deleteBuffer(tU),o.deleteSync(rU),FU}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,O=0){let x=Math.pow(2,-O),G=Math.floor(R.image.width*x),FU=Math.floor(R.image.height*x),cU=V!==null?V.x:0,QU=V!==null?V.y:0;wU.setTexture2D(R,0),AU.activeTexture(o.TEXTURE0),o.copyTexSubImage2D(o.TEXTURE_2D,O,0,0,cU,QU,G,FU),AU.unbindTexture()},this.copyTextureToTexture=function(R,V,O=null,x=null,G=0,FU=0){let cU,QU,uU,_U,ae,Re,NU,Z,tU,rU=R.isCompressedTexture?R.mipmaps[FU]:R.image;if(O!==null)cU=O.max.x-O.min.x,QU=O.max.y-O.min.y,uU=O.isBox3?O.max.z-O.min.z:1,_U=O.min.x,ae=O.min.y,Re=O.isBox3?O.min.z:0;else{let zU=Math.pow(2,-G);cU=Math.floor(R.width*zU),QU=Math.floor(R.height*zU),R.isDataArrayTexture?uU=rU.depth:R.isData3DTexture?uU=Math.floor(rU.depth*zU):uU=1,_U=0,ae=0,Re=0}x!==null?(NU=x.x,Z=x.y,tU=x.z):(NU=0,Z=0,tU=0);let sU=bU.convert(V.format),eU=bU.convert(V.type),v;V.isData3DTexture?(wU.setTexture3D(V,0),v=o.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(wU.setTexture2DArray(V,0),v=o.TEXTURE_2D_ARRAY):(wU.setTexture2D(V,0),v=o.TEXTURE_2D),AU.activeTexture(o.TEXTURE0),AU.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,V.flipY),AU.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),AU.pixelStorei(o.UNPACK_ALIGNMENT,V.unpackAlignment);let JU=AU.getParameter(o.UNPACK_ROW_LENGTH),fU=AU.getParameter(o.UNPACK_IMAGE_HEIGHT),HU=AU.getParameter(o.UNPACK_SKIP_PIXELS),TU=AU.getParameter(o.UNPACK_SKIP_ROWS),ZU=AU.getParameter(o.UNPACK_SKIP_IMAGES);AU.pixelStorei(o.UNPACK_ROW_LENGTH,rU.width),AU.pixelStorei(o.UNPACK_IMAGE_HEIGHT,rU.height),AU.pixelStorei(o.UNPACK_SKIP_PIXELS,_U),AU.pixelStorei(o.UNPACK_SKIP_ROWS,ae),AU.pixelStorei(o.UNPACK_SKIP_IMAGES,Re);let qU=R.isDataArrayTexture||R.isData3DTexture,yU=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let zU=WU.get(R),Ae=WU.get(V),ee=WU.get(zU.__renderTarget),he=WU.get(Ae.__renderTarget);AU.bindFramebuffer(o.READ_FRAMEBUFFER,ee.__webglFramebuffer),AU.bindFramebuffer(o.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Ce=0;Ce<uU;Ce++)qU&&(o.framebufferTextureLayer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,WU.get(R).__webglTexture,G,Re+Ce),o.framebufferTextureLayer(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,WU.get(V).__webglTexture,FU,tU+Ce)),o.blitFramebuffer(_U,ae,_U+cU,ae+QU,NU,Z,NU+cU,Z+QU,o.DEPTH_BUFFER_BIT,o.NEAREST);AU.bindFramebuffer(o.READ_FRAMEBUFFER,null),AU.bindFramebuffer(o.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||WU.has(R)){let zU=WU.get(R),Ae=WU.get(V);AU.bindFramebuffer(o.READ_FRAMEBUFFER,g),AU.bindFramebuffer(o.DRAW_FRAMEBUFFER,z);for(let ee=0;ee<uU;ee++)qU?o.framebufferTextureLayer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,zU.__webglTexture,G,Re+ee):o.framebufferTexture2D(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,zU.__webglTexture,G),yU?o.framebufferTextureLayer(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,Ae.__webglTexture,FU,tU+ee):o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ae.__webglTexture,FU),G!==0?o.blitFramebuffer(_U,ae,_U+cU,ae+QU,NU,Z,NU+cU,Z+QU,o.COLOR_BUFFER_BIT,o.NEAREST):yU?o.copyTexSubImage3D(v,FU,NU,Z,tU+ee,_U,ae,cU,QU):o.copyTexSubImage2D(v,FU,NU,Z,_U,ae,cU,QU);AU.bindFramebuffer(o.READ_FRAMEBUFFER,null),AU.bindFramebuffer(o.DRAW_FRAMEBUFFER,null)}else yU?R.isDataTexture||R.isData3DTexture?o.texSubImage3D(v,FU,NU,Z,tU,cU,QU,uU,sU,eU,rU.data):V.isCompressedArrayTexture?o.compressedTexSubImage3D(v,FU,NU,Z,tU,rU.width,rU.height,uU,sU,rU.data):o.texSubImage3D(v,FU,NU,Z,tU,cU,QU,uU,sU,eU,rU):R.isDataTexture?o.texSubImage2D(o.TEXTURE_2D,FU,NU,Z,cU,QU,sU,eU,rU.data):R.isCompressedTexture?o.compressedTexSubImage2D(o.TEXTURE_2D,FU,NU,Z,rU.width,rU.height,sU,rU.data):o.texSubImage2D(o.TEXTURE_2D,FU,NU,Z,cU,QU,sU,eU,rU);AU.pixelStorei(o.UNPACK_ROW_LENGTH,JU),AU.pixelStorei(o.UNPACK_IMAGE_HEIGHT,fU),AU.pixelStorei(o.UNPACK_SKIP_PIXELS,HU),AU.pixelStorei(o.UNPACK_SKIP_ROWS,TU),AU.pixelStorei(o.UNPACK_SKIP_IMAGES,ZU),FU===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&o.generateMipmap(v),AU.unbindTexture()},this.initRenderTarget=function(R){WU.get(R).__webglFramebuffer===void 0&&wU.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?wU.setTextureCube(R,0):R.isData3DTexture?wU.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?wU.setTexture2DArray(R,0):wU.setTexture2D(R,0),AU.unbindTexture()},this.resetState=function(){Y=0,u=0,E=null,AU.reset(),pU.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(U){this._outputColorSpace=U;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(U),e.unpackColorSpace=pe._getUnpackColorSpace()}};var nt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},k$=new n0(-1,1,1,-1,0,1),uP=class extends Se{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},v$=new uP,ya=class{constructor(U){this._mesh=new $U(v$,U)}dispose(){this._mesh.geometry.dispose()}render(U){U.render(this._mesh,k$)}get material(){return this._mesh.material}set material(U){this._mesh.material=U}};var OD=class extends Fi{constructor(U,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,U instanceof ke?(this.uniforms=U.uniforms,this.material=U):U&&(this.uniforms=Fa.clone(U.uniforms),this.material=new ke({name:U.name!==void 0?U.name:"unspecified",defines:Object.assign({},U.defines),uniforms:this.uniforms,vertexShader:U.vertexShader,fragmentShader:U.fragmentShader})),this._fsQuad=new ya(this.material)}render(U,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(U.setRenderTarget(null),this._fsQuad.render(U)):(U.setRenderTarget(e),this.clear&&U.clear(U.autoClearColor,U.autoClearDepth,U.autoClearStencil),this._fsQuad.render(U))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fr=class extends Fi{constructor(U,e){super(),this.scene=U,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(U,e,i){let t=U.getContext(),r=U.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let d,D;this.inverse?(d=0,D=1):(d=1,D=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(t.REPLACE,t.REPLACE,t.REPLACE),r.buffers.stencil.setFunc(t.ALWAYS,d,4294967295),r.buffers.stencil.setClear(D),r.buffers.stencil.setLocked(!0),U.setRenderTarget(i),this.clear&&U.clear(),U.render(this.scene,this.camera),U.setRenderTarget(e),this.clear&&U.clear(),U.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(t.EQUAL,1,4294967295),r.buffers.stencil.setOp(t.KEEP,t.KEEP,t.KEEP),r.buffers.stencil.setLocked(!0)}},WD=class extends Fi{constructor(){super(),this.needsSwap=!1}render(U){U.state.buffers.stencil.setLocked(!1),U.state.buffers.stencil.setTest(!1)}};var _D=class{constructor(U,e){if(this.renderer=U,this._pixelRatio=U.getPixelRatio(),e===void 0){let i=U.getSize(new DU);this._width=i.width,this._height=i.height,e=new Ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new OD(nt),this.copyPass.material.blending=Aa,this.timer=new Dr}swapBuffers(){let U=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=U}addPass(U){this.passes.push(U),U.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(U,e){this.passes.splice(e,0,U),U.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(U){let e=this.passes.indexOf(U);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(U){for(let e=U+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(U){this.timer.update(),U===void 0&&(U=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let t=0,r=this.passes.length;t<r;t++){let d=this.passes[t];if(d.enabled!==!1){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),d.render(this.renderer,this.writeBuffer,this.readBuffer,U,i),d.needsSwap){if(i){let D=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(D.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,U),n.setFunc(D.EQUAL,1,4294967295)}this.swapBuffers()}Fr!==void 0&&(d instanceof Fr?i=!0:d instanceof WD&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(U){if(U===void 0){let e=this.renderer.getSize(new DU);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,U=this.renderTarget1.clone(),U.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=U,this.renderTarget2=U.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(U,e){this._width=U,this._height=e;let i=this._width*this._pixelRatio,t=this._height*this._pixelRatio;this.renderTarget1.setSize(i,t),this.renderTarget2.setSize(i,t);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,t)}setPixelRatio(U){this._pixelRatio=U,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wD=class extends Fi{constructor(U,e,i=null,t=null,r=null){super(),this.scene=U,this.camera=e,this.overrideMaterial=i,this.clearColor=t,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new gU}render(U,e,i){let t=U.autoClear;U.autoClear=!1;let r,d;this.overrideMaterial!==null&&(d=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(U.getClearColor(this._oldClearColor),U.setClearColor(this.clearColor,U.getClearAlpha())),this.clearAlpha!==null&&(r=U.getClearAlpha(),U.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&U.clearDepth(),U.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&U.clear(U.autoClearColor,U.autoClearDepth,U.autoClearStencil),U.render(this.scene,this.camera),this.clearColor!==null&&U.setClearColor(this._oldClearColor),this.clearAlpha!==null&&U.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=d),U.autoClear=t}};var ah={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gU(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Pt=class a extends Fi{constructor(U,e=1,i,t){super(),this.strength=e,this.radius=i,this.threshold=t,this.resolution=U!==void 0?new DU(U.x,U.y):new DU(256,256),this.clearColor=new gU(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new Ne(r,d,{type:We,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new Ne(r,d,{type:We,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let L=new Ne(r,d,{type:We,depthBuffer:!1});L.texture.name="UnrealBloomPass.v"+f,L.texture.generateMipmaps=!1,this.renderTargetsVertical.push(L),r=Math.round(r/2),d=Math.round(d/2)}let D=ah;this.highPassUniforms=Fa.clone(D.uniforms),this.highPassUniforms.luminosityThreshold.value=t,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:D.vertexShader,fragmentShader:D.fragmentShader}),this.separableBlurMaterials=[];let n=[6,10,14,18,22];r=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new DU(1/r,1/d),r=Math.round(r/2),d=Math.round(d/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let P=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=P,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fa.clone(nt.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:nt.vertexShader,fragmentShader:nt.fragmentShader,premultipliedAlpha:!0,blending:Ki,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new gU,this._oldClearAlpha=1,this._basic=new ci,this._fsQuad=new ya(null)}dispose(){for(let U=0;U<this.renderTargetsHorizontal.length;U++)this.renderTargetsHorizontal[U].dispose();for(let U=0;U<this.renderTargetsVertical.length;U++)this.renderTargetsVertical[U].dispose();this.renderTargetBright.dispose();for(let U=0;U<this.separableBlurMaterials.length;U++)this.separableBlurMaterials[U].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(U,e){let i=Math.round(U/2),t=Math.round(e/2);this.renderTargetBright.setSize(i,t);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,t),this.renderTargetsVertical[r].setSize(i,t),this.separableBlurMaterials[r].uniforms.invSize.value=new DU(1/i,1/t),i=Math.round(i/2),t=Math.round(t/2)}render(U,e,i,t,r){U.getClearColor(this._oldClearColor),this._oldClearAlpha=U.getClearAlpha();let d=U.autoClear;U.autoClear=!1,U.setClearColor(this.clearColor,0),r&&U.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,U.setRenderTarget(null),U.clear(),this._fsQuad.render(U)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,U.setRenderTarget(this.renderTargetBright),U.clear(),this._fsQuad.render(U);let D=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=D.texture,this.separableBlurMaterials[n].uniforms.direction.value=a.BlurDirectionX,U.setRenderTarget(this.renderTargetsHorizontal[n]),U.clear(),this._fsQuad.render(U),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=a.BlurDirectionY,U.setRenderTarget(this.renderTargetsVertical[n]),U.clear(),this._fsQuad.render(U),D=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,U.setRenderTarget(this.renderTargetsHorizontal[0]),U.clear(),this._fsQuad.render(U),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&U.state.buffers.stencil.setTest(!0),this.renderToScreen?(U.setRenderTarget(null),this._fsQuad.render(U)):(U.setRenderTarget(i),this._fsQuad.render(U)),U.setClearColor(this._oldClearColor,this._oldClearAlpha),U.autoClear=d}_getSeparableBlurMaterial(U){let e=[],i=U/3;for(let d=0;d<U;d++)e.push(.39894*Math.exp(-.5*d*d/(i*i))/i);let t=[],r=[];for(let d=1;d<U;d+=2){let D=e[d],n=d+1<U?e[d+1]:0,P=D+n;t.push((d*D+(d+1)*n)/P),r.push(P)}return new ke({defines:{KERNEL_PAIRS:t.length},uniforms:{colorTexture:{value:null},invSize:{value:new DU(.5,.5)},direction:{value:new DU(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:t},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(U){return new ke({defines:{NUM_MIPS:U},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Pt.BlurDirectionX=new DU(1,0);Pt.BlurDirectionY=new DU(0,1);var Ir={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Un=class extends Fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fa.clone(Ir.uniforms),this.material=new _0({name:Ir.name,uniforms:this.uniforms,vertexShader:Ir.vertexShader,fragmentShader:Ir.fragmentShader}),this._fsQuad=new ya(this.material),this._outputColorSpace=null,this._toneMapping=null}render(U,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=U.toneMappingExposure,(this._outputColorSpace!==U.outputColorSpace||this._toneMapping!==U.toneMapping)&&(this._outputColorSpace=U.outputColorSpace,this._toneMapping=U.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===L0?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(U.setRenderTarget(null),this._fsQuad.render(U)):(U.setRenderTarget(e),this.clear&&U.clear(U.autoClearColor,U.autoClearDepth,U.autoClearStencil),this._fsQuad.render(U))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Qr=new j;function Zi(a,U,e,i,t,r){let d=2*Math.PI*t/4,D=Math.max(r-2*t,0),n=Math.PI/4;Qr.copy(U),Qr[i]=0,Qr.normalize();let P=.5*d/(d+D),f=1-Qr.angleTo(a)/n;return Math.sign(Qr[e])===1?f*P:D/(d+D)+P+P*(1-f)}var Gi=class a extends oe{constructor(U=1,e=1,i=1,t=2,r=.1){let d=t*2+1;if(r=Math.min(U/2,e/2,i/2,r),super(1,1,1,d,d,d),this.type="RoundedBoxGeometry",this.parameters={width:U,height:e,depth:i,segments:t,radius:r},d===1)return;let D=this.toNonIndexed();this.index=null,this.attributes.position=D.attributes.position,this.attributes.normal=D.attributes.normal,this.attributes.uv=D.attributes.uv;let n=new j,P=new j,f=new j(U,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,L=this.attributes.normal.array,s=this.attributes.uv.array,B=h.length/6,b=new j,c=.5/d;for(let H=0,p=0;H<h.length;H+=3,p+=2)switch(n.fromArray(h,H),P.copy(n),P.x-=Math.sign(P.x)*c,P.y-=Math.sign(P.y)*c,P.z-=Math.sign(P.z)*c,P.normalize(),h[H+0]=f.x*Math.sign(n.x)+P.x*r,h[H+1]=f.y*Math.sign(n.y)+P.y*r,h[H+2]=f.z*Math.sign(n.z)+P.z*r,L[H+0]=P.x,L[H+1]=P.y,L[H+2]=P.z,Math.floor(H/B)){case 0:b.set(1,0,0),s[p+0]=Zi(b,P,"z","y",r,i),s[p+1]=1-Zi(b,P,"y","z",r,e);break;case 1:b.set(-1,0,0),s[p+0]=1-Zi(b,P,"z","y",r,i),s[p+1]=1-Zi(b,P,"y","z",r,e);break;case 2:b.set(0,1,0),s[p+0]=1-Zi(b,P,"x","z",r,U),s[p+1]=Zi(b,P,"z","x",r,i);break;case 3:b.set(0,-1,0),s[p+0]=1-Zi(b,P,"x","z",r,U),s[p+1]=1-Zi(b,P,"z","x",r,i);break;case 4:b.set(0,0,1),s[p+0]=1-Zi(b,P,"x","y",r,U),s[p+1]=1-Zi(b,P,"y","x",r,e);break;case 5:b.set(0,0,-1),s[p+0]=Zi(b,P,"x","y",r,U),s[p+1]=1-Zi(b,P,"y","x",r,e);break}}static fromJSON(U){return new a(U.width,U.height,U.depth,U.segments,U.radius)}};var zi=Math.PI*2,Ga=new j(0,1.62,0),th=1.72,MP=1.36;function Er(a,U,e){return Math.max(U,Math.min(e,a))}function y$(a,U,e){let i=Er((e-a)/(U-a),0,1);return i*i*(3-2*i)}function ft(a){let U=a>>>0;return()=>{U+=1831565813;let e=U;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ii(a,U){let e=Math.hypot(a,U);if(e>=MP)return .66;let i=y$(0,.16,MP-e),t=.11*Math.exp(-(e*e)/.58),r=.03*Math.sin(a*4.4+.7)*Math.cos(U*3.8-.3)+.016*Math.sin((a+U)*7+1);return .66+(t+r)*i}function G$(a,U,e,i,t=1024){let r=document.createElement("canvas");r.width=t,r.height=t;let d=r.getContext("2d"),D=ft(a),n=d.createLinearGradient(0,0,0,t);n.addColorStop(0,i),n.addColorStop(.42,U),n.addColorStop(1,e),d.fillStyle=n,d.fillRect(0,0,t,t);for(let P=0;P<170;P++){let f=D()*t,h=8+D()*34,L=.006+D()*.012,s=D()*zi;d.beginPath();for(let b=-20;b<=t+20;b+=18){let c=f+Math.sin(b*L+s)*h+Math.sin(b*L*2.7+s*.4)*h*.24;b===-20?d.moveTo(b,c):d.lineTo(b,c)}let B=D()>.42;d.strokeStyle=B?`rgba(182, 126, 74, ${.025+D()*.075})`:`rgba(12, 6, 3, ${.04+D()*.12})`,d.lineWidth=.6+D()*3.2,d.stroke()}for(let P=0;P<1600;P++){let f=D()*t,h=D()*t,L=3+D()*36;d.strokeStyle=D()>.5?"rgba(232, 180, 118, 0.055)":"rgba(4, 2, 1, 0.075)",d.lineWidth=.5+D(),d.beginPath(),d.moveTo(f,h),d.lineTo(f+L,h+(D()-.5)*3),d.stroke()}return r}function rh(a,U,e,i,t=1,r=1){let d=G$(a,U,e,i),D=new Mi(d);return D.colorSpace=ze,D.wrapS=D.wrapT=a0,D.repeat.set(t,r),D.anisotropy=8,D}function z$(){let U=document.createElement("canvas");U.width=256,U.height=256;let e=U.getContext("2d"),i=e.createImageData(256,256),t=ft(888);for(let d=0;d<i.data.length;d+=4){let D=110+Math.floor(t()*72);i.data[d]=D,i.data[d+1]=D,i.data[d+2]=D,i.data[d+3]=255}e.putImageData(i,0,0),e.globalAlpha=.16;for(let d=0;d<70;d++){e.strokeStyle=d%2?"#ffffff":"#3f4d4a",e.lineWidth=.5+t()*2,e.beginPath();let D=t()*256;e.moveTo(0,D),e.bezierCurveTo(256*.3,D+t()*14,256*.7,D-t()*14,256,D+t()*5),e.stroke()}let r=new Mi(U);return r.wrapS=r.wrapT=a0,r.repeat.set(4,4),r}function O$(){let U=document.createElement("canvas");U.width=128,U.height=128;let e=U.getContext("2d"),i=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);i.addColorStop(0,"rgba(255, 250, 232, 1)"),i.addColorStop(.17,"rgba(255, 231, 178, 0.88)"),i.addColorStop(.42,"rgba(255, 198, 112, 0.33)"),i.addColorStop(.72,"rgba(255, 177, 87, 0.08)"),i.addColorStop(1,"rgba(255, 160, 70, 0)"),e.fillStyle=i,e.fillRect(0,0,128,128);let t=new Mi(U);return t.colorSpace=ze,t}function W$(){let U=document.createElement("canvas");U.width=64,U.height=64;let e=U.getContext("2d"),i=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.6,"rgba(255, 255, 255, 0.9)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=i,e.fillRect(0,0,64,64),new Mi(U)}function _$(){let U=document.createElement("canvas");U.width=256,U.height=256;let e=U.getContext("2d"),i=e.createRadialGradient(256/2,256/2,256*.12,256/2,256/2,256*.5);return i.addColorStop(0,"rgba(0, 0, 0, 0.84)"),i.addColorStop(.42,"rgba(0, 0, 0, 0.54)"),i.addColorStop(.78,"rgba(0, 0, 0, 0.14)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=i,e.fillRect(0,0,256,256),new Mi(U)}function w$(){let e=document.createElement("canvas");e.width=1024,e.height=160;let i=e.getContext("2d"),t=i.createLinearGradient(0,0,0,160);t.addColorStop(0,"#17392f"),t.addColorStop(.5,"#0d261f"),t.addColorStop(1,"#071813"),i.fillStyle=t,i.fillRect(0,0,1024,160);let r=i.createLinearGradient(0,0,1024,160);r.addColorStop(0,"#d9b674"),r.addColorStop(.45,"#f7dfa8"),r.addColorStop(1,"#b78643"),i.strokeStyle=r,i.lineWidth=4,i.strokeRect(8,8,1008,144),i.lineWidth=1.5,i.strokeRect(17,17,990,126),i.fillStyle="#d8b370";for(let[D,n]of[[8,8],[1016,8],[8,152],[1016,152]])i.save(),i.translate(D,n),i.rotate(Math.PI/4),i.fillRect(-3.8,-3.8,7.6,7.6),i.restore();i.textAlign="center",i.textBaseline="middle",i.letterSpacing="3px",i.fillStyle="#e5c489",i.font='600 20px Georgia, "Times New Roman", serif',i.fillText("SINCE 1818  \xB7  MMXXVI",1024/2,35,844),i.letterSpacing="0px",i.font='italic 600 56px Georgia, "Times New Roman", serif',i.fillStyle="#f9e4b6",i.shadowColor="rgba(244, 197, 107, 0.36)",i.shadowBlur=9,i.fillText("No\xEBl \xB7 Snowglobe",1024/2,85,834),i.shadowBlur=0,i.letterSpacing="3px",i.font='600 17px Georgia, "Times New Roman", serif',i.fillStyle="#d9b778",i.fillText("A MUSIC BOX FOR CHRISTMAS EVE",1024/2,131,844),i.letterSpacing="0px";let d=new Mi(e);return d.colorSpace=ze,d.anisotropy=8,d}function dh(a){let U=new t0;U.background=new gU(266767);let e=new $U(new me(24,24,16),new ci({color:530966,side:ai}));U.add(e);let i=(d,D,n,P,f,h)=>{let L=new ci({color:new gU(d).multiplyScalar(D),side:Vi,toneMapped:!1}),s=new $U(new Xa(n,P),L);s.position.set(...f),s.lookAt(...h),U.add(s)};i("#ffd39a",7.5,5,6.5,[-5.5,5.5,4.5],[0,1.6,0]),i("#ffe3b8",3.6,1.4,4.6,[-2,3.2,7],[0,1.6,0]),i("#a9dbe6",4.8,1.25,5.6,[5.4,4.2,4],[0,1.6,0]),i("#ffd09b",2.5,2.8,1.2,[4.8,1.1,5],[0,1.6,0]),i("#7faea8",1.8,3.6,3.4,[-2,4.2,-7],[0,1.6,0]),i("#ffb65d",3,.9,.9,[3.6,4.6,-4.8],[0,1.6,0]);let t=new rt(a),r=t.fromScene(U,.035,.1,80);return t.dispose(),U.traverse(d=>{d.isMesh&&(d.geometry.dispose(),d.material.dispose())}),r.texture}function Dh(a,{reducedMotion:U=!1}={}){let e=new ge;e.name="SnowGlobeWorld";let i=ft(12252026),t=O$(),r=W$(),d=z$(),D=new Be({color:15329245,roughness:.9,metalness:0,envMapIntensity:.35,bumpMap:d,bumpScale:.018}),n=new Be({color:16315624,roughness:.82,metalness:0,envMapIntensity:.46}),P=rh(4242,"#2d1a11","#170c08","#42251a",2.4,2.4),f=rh(9191,"#4a2718","#2a140c","#6b3b23",1.6,1),h=new Be({map:P,color:15130066,roughness:.86,metalness:0,envMapIntensity:.1}),L=new ra({map:f,color:16777215,roughness:.36,metalness:0,clearcoat:.46,clearcoatRoughness:.2,envMapIntensity:.72}),s=new Be({color:13082203,metalness:1,roughness:.24,envMapIntensity:1.55}),B=new Be({color:15585166,metalness:1,roughness:.17,envMapIntensity:1.8}),b=new Be({color:8413243,metalness:1,roughness:.34,envMapIntensity:1.2}),c=new Be({color:3418916,roughness:.88,metalness:0}),H=new Be({color:2824208,roughness:.78,metalness:0}),p=new Be({color:3744278,roughness:.92}),C=new Be({vertexColors:!0,roughness:.8,metalness:0,envMapIntensity:.37}),X=new Be({color:16249830,roughness:.85,metalness:0,envMapIntensity:.42}),F=new ra({color:10360360,roughness:.13,metalness:.12,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.45}),J=new ra({color:15195331,roughness:.19,metalness:.15,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.15}),$=new Be({color:8263972,roughness:.86,metalness:0}),A=new Be({color:14201195,metalness:.72,roughness:.28,envMapIntensity:1.15}),M=new gU("#ffb65e"),I=M.clone().multiplyScalar(2.2),K=M.clone().multiplyScalar(.28),m=new ci({color:K.clone(),toneMapped:!1}),S=new gU("#ffd27f"),g=S.clone().multiplyScalar(2.65),z=S.clone().multiplyScalar(.28),Y=new ci({color:z.clone(),toneMapped:!1}),u=new gU("#ffe8b2").multiplyScalar(1.3),E=new gU("#ffe8b2").multiplyScalar(.2),q=new ci({color:E.clone(),toneMapped:!1}),UU=new Za({map:t,color:16761709,size:.12,sizeAttenuation:!0,transparent:!0,opacity:.06,depthWrite:!1,blending:Ki,toneMapped:!1,fog:!1}),hU=new Be({color:15979141,metalness:.72,roughness:.22,emissive:new gU("#ffc060"),emissiveIntensity:.16,envMapIntensity:1.3}),jU=new r0({map:t,color:16763255,transparent:!0,opacity:.08,depthWrite:!1,depthTest:!0,blending:Ki,toneMapped:!1,fog:!1}),vU=new Be({color:2758673,roughness:.75}),w=new Be({color:14792807,metalness:.86,roughness:.2,envMapIntensity:1.35}),CU=new ra({color:10163751,roughness:.17,metalness:.1,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.35}),oU=new ra({color:15655620,roughness:.2,metalness:.1,clearcoat:.8,clearcoatRoughness:.1,envMapIntensity:1.15}),xU=new $U(new ma(11,96),h);xU.rotation.x=-Math.PI/2,xU.position.y=-.012,xU.receiveShadow=!0,e.add(xU);let IU=new $U(new Xa(5.2,5.2),new ci({map:_$(),transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1}));IU.rotation.x=-Math.PI/2,IU.position.y=-.008,e.add(IU);for(let[Z,tU,rU]of[[1.81,.012,s],[1.9,.0045,b]]){let sU=new $U(new oi(Z,tU,8,128),rU);sU.rotation.x=Math.PI/2,sU.position.y=.001,e.add(sU)}let kU=(Z,tU,rU=128)=>{let sU=new er(Z.map(([v,JU])=>new DU(v,JU)),rU);return new $U(sU,tU)},le=kU([[1.36,0],[1.5,0],[1.58,.025],[1.62,.086],[1.61,.13],[1.55,.162],[1.47,.173],[1.45,.18]],b);le.castShadow=!0,le.receiveShadow=!0,e.add(le);let GU=kU([[1.455,.15],[1.505,.19],[1.492,.225],[1.465,.252],[1.447,.268],[1.443,.3],[1.441,.345],[1.438,.39],[1.433,.423],[1.42,.45],[1.405,.475],[1.41,.49],[1.45,.54],[1.46,.565]],L);GU.castShadow=!0,GU.receiveShadow=!0,e.add(GU);let re=kU([[1.475,.54],[1.51,.565],[1.512,.59],[1.47,.625],[1.44,.66],[1.44,.7],[1.462,.725],[1.47,.745],[1.452,.762],[1.4,.768],[1.34,.755],[1.3,.738],[1.28,.72]],s);re.castShadow=!0,re.receiveShadow=!0,e.add(re);for(let[Z,tU,rU]of[[1.503,.017,.582],[1.512,.012,.192],[1.46,.008,.749]]){let sU=new $U(new oi(Z,tU,10,128),B);sU.rotation.x=Math.PI/2,sU.position.y=rU,sU.castShadow=!0,e.add(sU)}let Te=new me(.012,8,6),dU=44,XU=new Va(Te,B,dU),RU=new Oe;for(let Z=0;Z<dU;Z++){let tU=Z/dU*zi;RU.position.set(Math.sin(tU)*1.485,.612,Math.cos(tU)*1.485),RU.scale.setScalar(1),RU.updateMatrix(),XU.setMatrixAt(Z,RU.matrix)}XU.castShadow=!1,e.add(XU);let VU=new $U(new xe(1.452,1.452,.155,64,1,!0,-.34,.68),new Be({map:w$(),roughness:.35,metalness:.32,envMapIntensity:.8}));VU.position.y=.345,e.add(VU);let lU=new ge;lU.position.set(1.39,.34,.46),lU.rotation.y=-.54;let OU=new ge;lU.add(OU);let YU=new $U(new xe(.025,.035,.27,16),s);YU.rotation.z=-Math.PI/2,YU.position.x=.135,YU.castShadow=!0,OU.add(YU);let de=new $U(new xe(.07,.085,.035,24),B);de.rotation.z=Math.PI/2,de.position.set(.018,0,0),OU.add(de);let Pe=new $U(new me(.062,18,12),s);Pe.position.set(.3,0,0),Pe.castShadow=!0,OU.add(Pe);for(let Z of[-1,1]){let tU=new $U(new oi(.088,.027,12,30),s);tU.position.set(.355,Z*.095,0),tU.castShadow=!0,OU.add(tU);let rU=new $U(new me(.036,12,8),B);rU.position.set(.355,Z*.195,0),rU.castShadow=!0,OU.add(rU)}e.add(lU);let He=new me(th,96,64),o=new ke({uniforms:{uCameraPosition:{value:new j(0,2.2,7)},uStrength:{value:.95},uPulse:{value:0}},vertexShader:`
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }
    `,fragmentShader:`
      uniform vec3 uCameraPosition;
      uniform float uStrength;
      uniform float uPulse;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;
      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(uCameraPosition - vWorldPosition);
        float facing = max(dot(N, V), 0.0);
        // \u53EA\u5728\u63A0\u5C04\u89D2\u7559\u4E00\u5708\u5F88\u7EC6\u7684\u9752\u8272\u8F6E\u5ED3\uFF0C\u7403\u5FC3\u4FDD\u6301\u901A\u900F\u4E0D\u6CDB\u767D
        float fresnel = pow(1.0 - facing, 4.8);
        vec3 R = reflect(-V, N);
        vec3 warmDir = normalize(vec3(-0.46, 0.55, 0.7));
        vec3 coolDir = normalize(vec3(0.74, 0.36, 0.58));
        vec3 topDir = normalize(vec3(0.10, 0.95, 0.15));
        float warmSpec = pow(max(dot(R, warmDir), 0.0), 260.0) * 1.22;
        float warmHalo = pow(max(dot(R, warmDir), 0.0), 30.0) * 0.038;
        float coolSpec = pow(max(dot(R, coolDir), 0.0), 150.0) * 0.4;
        float topSpec = pow(max(dot(R, topDir), 0.0), 210.0) * 0.42;
        vec3 color = vec3(0.0);
        color += vec3(0.62, 0.86, 0.84) * (fresnel * 0.32 + topSpec);
        color += vec3(1.0, 0.82, 0.58) * (warmSpec + warmHalo);
        color += vec3(0.74, 0.91, 1.0) * coolSpec;
        gl_FragColor = vec4(color * uStrength, 1.0);
      }
    `,transparent:!0,depthWrite:!1,blending:Ki,side:da,toneMapped:!1}),je=new $U(He,o);je.name="GlassFresnel",je.position.copy(Ga),je.renderOrder=7,e.add(je);let se=(()=>{let rU=[],sU=[],eU=[];for(let JU=0;JU<=38;JU++){let fU=MP*(JU/38);for(let HU=0;HU<=96;HU++){let TU=HU/96*zi,ZU=Math.cos(TU)*fU,qU=Math.sin(TU)*fU;rU.push(ZU,Ii(ZU,qU),qU),sU.push(ZU*.5+.5,qU*.5+.5)}}for(let JU=0;JU<38;JU++)for(let fU=0;fU<96;fU++){let HU=JU*97+fU,TU=HU+96+1,ZU=HU+1,qU=TU+1;eU.push(HU,ZU,TU,TU,ZU,qU)}let v=new Se;return v.setAttribute("position",new De(rU,3)),v.setAttribute("uv",new De(sU,2)),v.setIndex(eU),v.computeVertexNormals(),v})(),Je=new $U(se,D);Je.receiveShadow=!0,Je.castShadow=!1,e.add(Je);let AU=[],Qe=ft(731);for(let Z=0;Z<150;Z++){let tU=Math.sqrt(Qe())*1.16,rU=Qe()*zi,sU=Math.cos(rU)*tU,eU=Math.sin(rU)*tU;tU>.58&&tU<.72||AU.push(sU,Ii(sU,eU)+.008,eU)}let WU=new Se;WU.setAttribute("position",new De(AU,3));let wU=new Ya(WU,new Za({map:r,color:16774621,size:.024,sizeAttenuation:!0,transparent:!0,opacity:.62,depthWrite:!1,blending:Ki,toneMapped:!1,fog:!1}));wU.frustumCulled=!1,e.add(wU);let l=new Map;function T(Z,tU){let rU=`${Z.toFixed(3)}-${tU.toFixed(3)}`;if(l.has(rU))return l.get(rU);let sU={frame:new oe(Z+.034,tU+.034,.019),pane:new Xa(Z,tU),barV:new oe(Z*.1,tU,.014),barH:new oe(Z,tU*.095,.014)};return l.set(rU,sU),sU}function N(Z,{x:tU,y:rU,z:sU,rotY:eU=0,width:v=.058,height:JU=.08}){let fU=T(v,JU),HU=new ge;HU.position.set(tU,rU,sU),HU.rotation.y=eU;let TU=new $U(fU.frame,vU);TU.position.z=.005,HU.add(TU);let ZU=new $U(fU.pane,m);ZU.position.z=.0155,HU.add(ZU);let qU=new $U(fU.barV,vU);qU.position.z=.018,HU.add(qU);let yU=new $U(fU.barH,vU);yU.position.z=.018,HU.add(yU);let zU=new $U(new oe(v+.06,.018,.03),c);return zU.position.set(0,-JU/2-.016,.018),HU.add(zU),Z.add(HU),HU}let nU=0;function aU(Z){let{x:tU,z:rU,angle:sU,width:eU=.42,depth:v=.32,height:JU=.3,roofHeight:fU=.24,wallColor:HU=13350286,roofColor:TU=5188387,scale:ZU=.92,twoStorey:qU=!1,doorOffset:yU=0,chimney:zU=!0,attic:Ae=!0}=Z;nU+=1;let ee=new ge;ee.name=`Cottage-${nU}`;let he=new Be({color:HU,roughness:.88,metalness:0,envMapIntensity:.25}),Ce=new Be({color:TU,roughness:.82,metalness:0,envMapIntensity:.28}),$e=Ee=>(Ee.castShadow=!0,Ee.receiveShadow=!0,Ee),Ui=$e(new $U(new Gi(eU+.05,.056,v+.05,2,.022),c));Ui.position.y=.018,ee.add(Ui);let ei=$e(new $U(new Gi(eU,JU,v,3,.024),he));ei.position.y=JU/2+.028,ee.add(ei);let Ri=.024;for(let Ee of[-1,1])for(let ii of[-1,1]){let Sa=$e(new $U(new oe(Ri,JU*.97,Ri),H));Sa.position.set(Ee*(eU/2-.006),JU/2+.03,ii*(v/2-.006)),ee.add(Sa)}for(let Ee of[-1,1]){let ii=new $U(new oe(eU*.98,.018,.016),H);ii.position.set(0,JU*.61+.028,Ee*(v/2+.004)),ii.castShadow=!0,ee.add(ii)}let ha=.055,pi=eU/2+ha,Qi=v+ha*2,Ve=new d0;Ve.moveTo(-pi,0),Ve.lineTo(pi,0),Ve.lineTo(0,fU),Ve.closePath();let Oi=new W0(Ve,{depth:Qi,bevelEnabled:!1,curveSegments:1});Oi.translate(0,0,-Qi/2);let mi=$e(new $U(Oi,Ce));mi.position.y=JU+.027,ee.add(mi);let Ea=Math.hypot(pi,fU),Oa=Math.atan2(fU,pi),T0=.062;for(let Ee of[-1,1]){let ii=$e(new $U(new oe(Ea*1.02,T0,Qi+.035),n)),Sa=new DU(Ee*-fU/Ea,pi/Ea),ht=Ee===1?fU/Ea:-fU/Ea,Ih=pi/Ea;ii.position.set(Ee*(pi/2)+ht*(T0*.48),JU+.027+fU/2+Ih*(T0*.48),-.008),ii.rotation.z=-Ee*Oa,ee.add(ii)}let R0=$e(new $U(new kt(.043,Qi+.015,4,10),n));if(R0.rotation.x=Math.PI/2,R0.position.set(0,JU+.027+fU+.022,-.002),ee.add(R0),zU){let Ee=eU*.23,ii=JU+.027+fU*(1-Math.abs(Ee)/pi)*.72,Sa=$e(new $U(new oe(.066,.17,.07),new Be({color:6637884,roughness:.9})));Sa.position.set(Ee,ii+.06,-v*.12),ee.add(Sa);let ht=new $U(new oe(.088,.032,.092),n);ht.position.set(Ee,ii+.158,-v*.12),ht.castShadow=!0,ee.add(ht)}let mr=JU*.72+.028,mP=JU*.36+.028;for(let Ee of[-1,1])N(ee,{x:Ee*eU*.23,y:mr,z:v/2+.012,width:.056,height:.076}),eU>.4&&N(ee,{x:Ee*eU*.29,y:mP,z:v/2+.012,width:.05,height:.066});eU<=.4&&N(ee,{x:eU*.3,y:mP,z:v/2+.012,width:.048,height:.062});for(let Ee of[-1,1])N(ee,{x:Ee*eU*.2,y:mr-.005,z:-v/2-.012,rotY:Math.PI,width:.054,height:.07});for(let Ee of[-1,1]){let ii=Ee*(eU/2+.012);for(let Sa of[-v*.19,v*.19])N(ee,{x:ii,y:mr-.012,z:Sa,rotY:Ee*Math.PI/2,width:.05,height:.068})}if(Ae){let Ee=new $U(new ma(.058,24),vU);Ee.position.set(0,JU+.027+fU*.37,v/2+.016),ee.add(Ee);let ii=new $U(new ma(.043,24),m);ii.position.set(0,JU+.027+fU*.37,v/2+.0185),ee.add(ii)}let qr=yU*eU,qP=$e(new $U(new Gi(.098,.18,.032,2,.024),new Be({color:Z.doorColor??4465946,roughness:.6,metalness:.08})));qP.position.set(qr,.115,v/2+.02),ee.add(qP);let gP=new $U(new me(.011,12,8),B);gP.position.set(qr+.029,.11,v/2+.041),ee.add(gP);let NP=new $U(new oi(.031,.01,8,22),new Be({color:1986354,roughness:.72}));NP.position.set(qr,.137,v/2+.041),ee.add(NP);let xP=new $U(new me(.01,8,6),CU);xP.position.set(qr,.137,v/2+.053),ee.add(xP);let tn=new $U(new oe(eU*.42,.022,.035),H);return tn.position.set(-eU*.23,mr-.056,v/2+.035),tn.castShadow=!0,ee.add(tn),ee.position.set(tU,Ii(tU,rU)-.012,rU),ee.rotation.y=sU,ee.scale.setScalar(ZU),e.add(ee),ee}function y({x:Z,z:tU,angle:rU,scale:sU=.94}){let eU=new ge;eU.name="ClockTower";let v=new Be({color:8029568,roughness:.86,metalness:0,envMapIntensity:.25}),JU=new Be({color:3491398,roughness:.83,metalness:.04}),fU=Ve=>(Ve.castShadow=!0,Ve.receiveShadow=!0,Ve),HU=fU(new $U(new Gi(.42,.06,.42,2,.02),c));HU.position.y=.015,eU.add(HU);let TU=fU(new $U(new Gi(.32,.78,.32,3,.022),v));TU.position.y=.43,eU.add(TU);for(let Ve of[-1,1])for(let Oi of[-1,1]){let mi=fU(new $U(new oe(.03,.78,.03),new Be({color:5792607,roughness:.9})));mi.position.set(Ve*.157,.43,Oi*.157),eU.add(mi)}let ZU=fU(new $U(new Gi(.38,.24,.38,2,.022),JU));ZU.position.y=.9,eU.add(ZU);let qU=fU(new $U(new oe(.43,.034,.43),H));qU.position.y=1.016,eU.add(qU);let yU=new $U(new oi(.086,.014,10,32),B);yU.position.set(0,.905,.199),eU.add(yU);let zU=new $U(new ma(.077,32),q);zU.position.set(0,.905,.197),eU.add(zU);let Ae=new ci({color:3811609,toneMapped:!0});for(let Ve=0;Ve<12;Ve++){let Oi=Ve/12*zi,mi=new $U(new oe(Ve%3===0?.007:.004,Ve%3===0?.018:.012,.004),Ae);mi.position.set(Math.sin(Oi)*.059,.905+Math.cos(Oi)*.059,.202),mi.rotation.z=-Oi,eU.add(mi)}let ee=new ci({color:2956045}),he=new $U(new oe(.006,.058,.004),ee);he.position.set(-.009,.93,.205),he.rotation.z=Math.PI/30,eU.add(he);let Ce=new $U(new oe(.008,.04,.004),ee);Ce.position.set(-.013,.918,.206),Ce.rotation.z=Math.PI/6,eU.add(Ce);let $e=new $U(new me(.009,10,6),s);$e.position.set(0,.905,.21),eU.add($e);let Ui=T(.044,.115),ei=(Ve,Oi,mi,Ea)=>{let Oa=new ge;Oa.position.set(Ve,Oi,mi),Oa.rotation.y=Ea;let T0=new $U(Ui.frame,vU);T0.position.z=.005,Oa.add(T0);let R0=new $U(Ui.pane,m);R0.position.z=.016,Oa.add(R0),eU.add(Oa)};for(let Ve of[-1,1])ei(Ve*.162,.31,.03,Ve*Math.PI/2),ei(Ve*.162,.325,-.07,Ve*Math.PI/2);ei(0,.59,.174,0),ei(0,.33,-.174,Math.PI);let Ri=fU(new $U(new ta(.286,.48,4,1),new Be({color:3100240,roughness:.78,metalness:.12,envMapIntensity:.42})));Ri.rotation.y=Math.PI/4,Ri.position.y=1.034+.24,eU.add(Ri);let ha=fU(new $U(new ta(.184,.29,4,1),n));ha.rotation.y=Math.PI/4,ha.position.y=1.034+.48*.4+.145+.008,eU.add(ha);let pi=new $U(new xe(.009,.012,.15,10),B);pi.position.y=1.56,eU.add(pi);let Qi=new $U(new me(.034,16,12),B);return Qi.position.y=1.64,eU.add(Qi),eU.position.set(Z,Ii(Z,tU)-.012,tU),eU.rotation.y=rU,eU.scale.setScalar(sU),e.add(eU),eU}function iU(Z,tU,rU,sU,eU=1,v=1){let HU=[],TU=[],ZU=[],qU=new gU("#0a2a20"),yU=new gU("#153f2e"),zU=new gU("#246147"),Ae=new gU("#f9f6eb");for(let he=0;he<=16;he++){let Ce=he/16,$e=eU*Ce;for(let Ui=0;Ui<=72;Ui++){let ei=Ui/72*zi,Ri=Math.cos(rU*ei+sU),ha=Z*Math.pow($e,.96)*(1+.088*(.35+.65*$e)*Ri)*v,pi=.055*$e*$e*(.5+.5*Ri);if(HU.push(Math.cos(ei)*ha,tU*(1-$e)-pi+(v>1?.008:0),Math.sin(ei)*ha),v>1)TU.push(Ae.r,Ae.g,Ae.b);else{let Qi=qU.clone().lerp(yU,Er(.28+.42*(Ri*.5+.5)+.14*(1-$e),0,1));Qi.lerp(zU,.26*Math.pow(Math.max(0,Ri),2)*$e),TU.push(Qi.r,Qi.g,Qi.b)}}}for(let he=0;he<16;he++)for(let Ce=0;Ce<72;Ce++){let $e=he*73+Ce,Ui=$e+72+1,ei=$e+1,Ri=Ui+1;ZU.push($e,ei,Ui,Ui,ei,Ri)}let ee=new Se;return ee.setAttribute("position",new De(HU,3)),ee.setAttribute("color",new De(TU,3)),ee.setIndex(ZU),ee.computeVertexNormals(),ee}let k=new ge;k.name="ChristmasTree";let W=Ii(0,-.02);k.position.set(0,W,-.02),e.add(k);let BU=new $U(new xe(.058,.084,.44,12),p);BU.position.y=.16,BU.castShadow=!0,k.add(BU);let KU=[{bottom:.05,height:.64,radius:.56,lobes:13,phase:.3},{bottom:.32,height:.61,radius:.52,lobes:12,phase:1.2},{bottom:.59,height:.58,radius:.46,lobes:11,phase:2.1},{bottom:.85,height:.54,radius:.4,lobes:10,phase:.7},{bottom:1.1,height:.5,radius:.33,lobes:9,phase:1.7},{bottom:1.34,height:.48,radius:.25,lobes:8,phase:2.5}],Q=[],_={red:[],gold:[],ivory:[]};KU.forEach((Z,tU)=>{let rU=iU(Z.radius,Z.height,Z.lobes,Z.phase,1,1),sU=new $U(rU,C);sU.position.y=Z.bottom,sU.castShadow=!0,sU.receiveShadow=!0,k.add(sU);let eU=iU(Z.radius,Z.height,Z.lobes,Z.phase,.55,1.04),v=new $U(eU,X);v.position.y=Z.bottom,v.castShadow=!0,v.receiveShadow=!0,k.add(v);let JU=8-Math.floor(tU/2);for(let HU=0;HU<JU;HU++){let TU=HU/JU*zi+tU*.73+.22,ZU=.74+.12*((HU*37+tU*11)%9)/9,qU=Math.cos(Z.lobes*TU+Z.phase),yU=Z.radius*Math.pow(ZU,.96)*(1+.088*(.35+.65*ZU)*qU)+.035,zU=Z.bottom+Z.height*(1-ZU)-.055*ZU*ZU*(.5+.5*qU)+.014;Q.push([Math.cos(TU)*yU,zU,Math.sin(TU)*yU])}let fU=5-(tU>3?1:0);for(let HU=0;HU<fU;HU++){let TU=HU/fU*zi+tU*1.37+.5,ZU=.7+.14*((HU+tU)%3)/2,qU=Math.cos(Z.lobes*TU+Z.phase),yU=Z.radius*Math.pow(ZU,.96)*(1+.088*(.35+.65*ZU)*qU)+.045,zU=Z.bottom+Z.height*(1-ZU)-.055*ZU*ZU*(.5+.5*qU)+.012,Ae=["red","gold","ivory"][(HU+tU*2)%3];_[Ae].push({position:new j(Math.cos(TU)*yU,zU,Math.sin(TU)*yU),scale:.78+(HU*13+tU*7)%10/22})}});let PU=new me(.0175,8,6),bU=new Va(PU,Y,Q.length),pU=new Oe;Q.forEach((Z,tU)=>{pU.position.set(...Z),pU.scale.setScalar(.86+tU%4*.06),pU.updateMatrix(),bU.setMatrixAt(tU,pU.matrix)}),bU.frustumCulled=!1,k.add(bU);let SU=new Se;SU.setAttribute("position",new De(Q.flat(),3));let Ue=new Ya(SU,UU);Ue.frustumCulled=!1,Ue.renderOrder=3,k.add(Ue);for(let[Z,tU]of Object.entries(_)){let rU=new me(.034,16,12),sU=Z==="red"?CU:Z==="gold"?w:oU,eU=new Va(rU,sU,tU.length);tU.forEach((fU,HU)=>{pU.position.copy(fU.position),pU.scale.setScalar(fU.scale),pU.updateMatrix(),eU.setMatrixAt(HU,pU.matrix)}),eU.castShadow=!0,eU.frustumCulled=!1,k.add(eU);let v=new xe(.012,.014,.015,8),JU=new Va(v,w,tU.length);tU.forEach((fU,HU)=>{pU.position.copy(fU.position).add(new j(0,.034*fU.scale,0)),pU.scale.setScalar(fU.scale),pU.updateMatrix(),JU.setMatrixAt(HU,pU.matrix)}),JU.castShadow=!1,k.add(JU)}let LU=new d0;for(let Z=0;Z<10;Z++){let tU=Z%2===0?.155:.068,rU=Math.PI/2+Z*Math.PI/5,sU=Math.cos(rU)*tU,eU=Math.sin(rU)*tU;Z===0?LU.moveTo(sU,eU):LU.lineTo(sU,eU)}LU.closePath();let fe=new W0(LU,{depth:.045,bevelEnabled:!0,bevelThickness:.016,bevelSize:.014,bevelSegments:2,curveSegments:2});fe.center();let mU=new $U(fe,hU);mU.position.set(0,1.82+.125,0),mU.castShadow=!0,k.add(mU);let EU=new y0(jU);EU.position.copy(mU.position).add(new j(0,0,-.03)),EU.scale.set(.95,.95,1),EU.renderOrder=4,k.add(EU);let Le=[{angle:-.1501,radius:1.095,height:.44,scale:.9},{angle:1.0681,radius:1.095,height:.46,scale:.94},{angle:2.0769,radius:1.1,height:.58,scale:.96},{angle:3.0613,radius:1.1,height:.5,scale:.95},{angle:3.9306,radius:1.1,height:.5,scale:.96},{angle:4.8171,radius:1.09,height:.58,scale:.96},{angle:5.2011,radius:1.085,height:.46,scale:.9}],Ye=new Be({color:1590582,roughness:.86}),Bi=new Be({color:2317380,roughness:.86});Le.forEach((Z,tU)=>{let rU=Math.sin(Z.angle)*Z.radius,sU=Math.cos(Z.angle)*Z.radius,eU=new ge;eU.position.set(rU,Ii(rU,sU)-.014,sU),eU.scale.setScalar(Z.scale);let v=Z.height,JU=new $U(new xe(.022,.034,v*.25,8),p);JU.position.y=v*.12,JU.castShadow=!0,eU.add(JU);for(let fU=0;fU<3;fU++){let HU=v*(.5-fU*.07),TU=v*(.38-fU*.085),ZU=v*(.2+fU*.24)+HU*.5,qU=new $U(new ta(TU,HU,9,1),fU===1?Bi:Ye);qU.position.y=ZU,qU.rotation.y=tU*.7+fU*.4,qU.castShadow=!0,qU.receiveShadow=!0,eU.add(qU);let yU=new $U(new ta(TU*.66,HU*.48,9,1),n);if(yU.position.y=ZU+HU*.27,yU.rotation.y=qU.rotation.y,yU.castShadow=!0,eU.add(yU),fU===1){let zU=new $U(new me(.026,12,8),tU%2?w:CU);zU.position.set(Math.cos(tU)*TU*.62,ZU+.015,Math.sin(tU)*TU*.62),eU.add(zU)}}e.add(eU)});let jr=[[-.02,.55,.08,.06,.2],[-.1,.68,.085,.06,.35],[-.13,.81,.095,.065,.1],[-.08,.93,.085,.055,.42],[-.02,1.04,.068,.05,.25]];for(let[Z,tU,rU,sU,eU]of jr){let v=new $U(new xe(rU,rU*1.05,.028,18),new Be({color:9343623,roughness:.84,metalness:.03}));v.scale.z=sU/rU,v.position.set(Z,Ii(Z,tU)+.002,tU),v.rotation.y=eU,v.receiveShadow=!0,e.add(v)}let Lt=[{angle:.0524,radius:.79,height:.27},{angle:1.0647,radius:.76,height:.28},{angle:3.0718,radius:.77,height:.26},{angle:5.0964,radius:.76,height:.26}],ur=[];Lt.forEach(Z=>{let tU=Math.sin(Z.angle)*Z.radius,rU=Math.cos(Z.angle)*Z.radius,sU=new ge;sU.position.set(tU,Ii(tU,rU)-.005,rU);let eU=new $U(new xe(.03,.042,.03,10),c);eU.position.y=.014,eU.castShadow=!0,sU.add(eU);let v=new $U(new xe(.009,.012,Z.height,8),b);v.position.y=Z.height/2+.025,v.castShadow=!0,sU.add(v);let JU=new $U(new ta(.036,.04,8),s);JU.position.y=Z.height+.055,sU.add(JU);let fU=new $U(new me(.028,12,8),m);fU.position.y=Z.height+.022,sU.add(fU);let HU=new y0(new r0({map:t,color:16761975,transparent:!0,opacity:.06,depthWrite:!1,blending:Ki,toneMapped:!1,fog:!1}));HU.position.y=Z.height+.022,HU.scale.setScalar(.3),sU.add(HU),ur.push(HU.material),e.add(sU)});function Mr(){let Z=new ge;Z.position.set(.17,Ii(.17,1.01)-.008,1.01),Z.scale.setScalar(.92);let tU=n,rU=(ZU,qU)=>{let yU=new $U(new me(ZU,22,16),tU);yU.position.y=qU,yU.castShadow=!0,yU.receiveShadow=!0,Z.add(yU)};rU(.105,.084),rU(.079,.21),rU(.059,.31);let sU=new $U(new xe(.07,.07,.012,22),new Be({color:1513750,roughness:.52}));sU.position.y=.358,Z.add(sU);let eU=new $U(new xe(.042,.047,.062,20),new Be({color:1579543,roughness:.52}));eU.position.y=.393,eU.castShadow=!0,Z.add(eU);let v=new $U(new xe(.048,.048,.014,20),$);v.position.y=.371,Z.add(v);let JU=new $U(new ta(.015,.082,10),new Be({color:15104302,roughness:.58}));JU.rotation.x=Math.PI/2,JU.position.set(0,.312,.083),Z.add(JU);let fU=new Be({color:1184786,roughness:.45});for(let ZU of[-.021,.021]){let qU=new $U(new me(.009,10,8),fU);qU.position.set(ZU,.332,.052),Z.add(qU)}for(let ZU of[.19,.218]){let qU=new $U(new me(.009,10,8),fU);qU.position.set(0,ZU,.078),Z.add(qU)}let HU=new $U(new oi(.055,.018,10,28),new ra({color:10886699,roughness:.42,metalness:.04,clearcoat:.35}));HU.rotation.x=Math.PI/2,HU.position.set(0,.266,.004),Z.add(HU);let TU=new $U(new Gi(.034,.115,.022,2,.012),$);TU.position.set(.042,.218,.052),TU.rotation.z=-.2,TU.castShadow=!0,Z.add(TU);for(let ZU of[-1,1]){let qU=new $U(new xe(.007,.01,.17,6),H);qU.position.set(ZU*.1,.228,0),qU.rotation.z=ZU*-1.03,qU.castShadow=!0,Z.add(qU);let yU=new $U(new xe(.004,.006,.065,5),H);yU.position.set(ZU*.152,.252,0),yU.rotation.z=ZU*(ZU>0?-.25:-2.9),Z.add(yU)}e.add(Z)}Mr();function or({x:Z,z:tU,size:rU,color:sU,ribbon:eU,rotation:v=0}){let JU=new ge,fU=new $U(new Gi(rU,rU*.74,rU*.9,2,.014),new Be({color:sU,roughness:.62,metalness:.03,envMapIntensity:.48}));fU.position.y=rU*.37,fU.castShadow=!0,fU.receiveShadow=!0,JU.add(fU);let HU=rU*.15,TU=new Be({color:eU,roughness:.36,metalness:.55,envMapIntensity:1});for(let qU of[0,Math.PI/2]){let yU=new $U(new oe(rU+.008,rU*.755,HU),TU);yU.position.y=rU*.37,yU.rotation.y=qU,yU.castShadow=!0,JU.add(yU)}for(let qU of[-1,1]){let yU=new $U(new oi(rU*.15,rU*.036,8,18),TU);yU.position.set(qU*rU*.14,rU*.775,0),yU.rotation.x=Math.PI/2,yU.rotation.z=qU*.36,yU.scale.set(1.15,.76,1),JU.add(yU)}let ZU=new $U(new me(rU*.065,12,8),TU);ZU.position.y=rU*.76,JU.add(ZU),JU.position.set(Z,Ii(Z,tU)-.004,tU),JU.rotation.y=v,e.add(JU)}[{x:-.27,z:.5,size:.16,color:9117227,ribbon:14202484,rotation:.25},{x:.12,z:.58,size:.13,color:2054722,ribbon:14993024,rotation:-.35},{x:.34,z:.42,size:.115,color:14272934,ribbon:10233394,rotation:.55},{x:-.48,z:.32,size:.11,color:11700047,ribbon:8199207,rotation:-.6}].forEach(or),[{angle:.56,radius:.865,width:.42,depth:.315,height:.3,roofHeight:.24,wallColor:13219215,roofColor:5187617,scale:.9,doorOffset:.03},{angle:-.61,radius:.862,width:.46,depth:.33,height:.33,roofHeight:.255,wallColor:7637622,roofColor:5843493,scale:.92,doorOffset:-.04},{angle:1.57,radius:.86,width:.4,depth:.31,height:.33,roofHeight:.225,wallColor:12159836,roofColor:4008482,scale:.9,doorOffset:.04},{angle:2.61,radius:.855,width:.42,depth:.3,height:.28,roofHeight:.225,wallColor:9325376,roofColor:4074018,scale:.9,doorOffset:-.02},{angle:-2.78,radius:.855,width:.38,depth:.3,height:.29,roofHeight:.22,wallColor:6454138,roofColor:4008740,scale:.9,doorOffset:.03}].forEach(Z=>{let tU=Math.sin(Z.angle)*Z.radius,rU=Math.cos(Z.angle)*Z.radius;aU({...Z,x:tU,z:rU,angle:Z.angle})}),y({x:Math.sin(-1.93)*.848,z:Math.cos(-1.93)*.848,angle:-1.93,scale:.92});function H0({x:Z,z:tU,radius:rU,material:sU,capYOffset:eU=0}){let v=new ge,JU=new $U(new me(rU,32,24),sU);JU.position.y=rU,JU.castShadow=!0,v.add(JU);let fU=new $U(new xe(rU*.24,rU*.28,rU*.18,18),B);fU.position.y=rU*2+rU*.06+eU,fU.castShadow=!0,v.add(fU);let HU=new $U(new oi(rU*.15,rU*.04,8,20),s);HU.position.y=rU*2+rU*.22+eU,HU.rotation.x=Math.PI/2,v.add(HU),v.position.set(Z,-.01,tU),e.add(v)}H0({x:-1.86,z:.5,radius:.19,material:F}),H0({x:-1.55,z:.72,radius:.115,material:s}),H0({x:1.87,z:.42,radius:.155,material:J});let Kr=new z0([new j(-1.98,.035,.23),new j(-1.82,.028,.18),new j(-1.7,.028,.3),new j(-1.77,.028,.48),new j(-1.96,.03,.71),new j(-2.15,.032,.8)]),La=new $U(new ir(Kr,48,.022,8,!1),$);La.scale.y=.38,La.position.y=.013,La.castShadow=!0,e.add(La);let Qa=ft(50505);function $0(Z,tU,rU,sU,eU,v,JU){let fU=[],HU=[];for(let yU=0;yU<Z;yU++){let zU=(Qa()-.5)*2*eU;Math.abs(zU)<1.75&&(zU=(zU<0?-1:1)*(1.8+Qa()*1.4)),fU.push(zU,v[0]+Qa()*(v[1]-v[0]),JU[0]+Qa()*(JU[1]-JU[0]));let Ae=new gU(sU[Math.floor(Qa()*sU.length)]);HU.push(Ae.r,Ae.g,Ae.b)}let TU=new Se;TU.setAttribute("position",new De(fU,3)),TU.setAttribute("color",new De(HU,3));let ZU=new Za({map:t,size:tU,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:rU,depthWrite:!1,blending:Ki,toneMapped:!1,fog:!1}),qU=new Ya(TU,ZU);return qU.frustumCulled=!1,e.add(qU),qU}$0(18,.22,.55,["#ffd18b","#ffb86a","#ffe3b6"],4.6,[1.05,4.8],[-4.2,-2.3]),$0(9,.42,.22,["#ffc77a","#ffddad"],4.4,[1.2,4.7],[-4.8,-2.8]),$0(5,.14,.5,["#ff9f86","#ffd8a3"],4,[.75,4.6],[-3.8,-1.9]);let Pi=780,fi=ft(122501),bi=[],Ti=new Float32Array(Pi*3),Zr=new Float32Array(Pi),Yr=new Float32Array(Pi);function B0(Z,tU=!1){let rU=bi[Z],sU,eU,v,JU=0;do{let fU=fi()*zi,HU=Math.sqrt(fi())*1.53;sU=Math.cos(fU)*HU,v=Math.sin(fU)*HU;let TU=Ga.y+Math.sqrt(Math.max(.1,1.56*1.56-HU*HU)),ZU=Math.max(Ii(sU,v)+.08,Ga.y-1.54);eU=tU?ZU+(TU-ZU)*(.68+fi()*.3):ZU+fi()*(TU-ZU),JU++}while(Math.hypot(sU,eU-Ga.y,v)>1.575&&JU<20);bi[Z].x=sU,bi[Z].y=eU,bi[Z].z=v}for(let Z=0;Z<Pi;Z++)bi.push({x:0,y:0,z:0,fall:.055+fi()*.12,sway:.018+fi()*.06,driftX:(fi()-.5)*.026,driftZ:(fi()-.5)*.02,frequency:.38+fi()*.62,phase:fi()*zi,burstFactor:.55+fi()*1.1}),Zr[Z]=.012+Math.pow(fi(),2.4)*.038,Yr[Z]=fi()*zi,B0(Z,!1);function b0(Z=Pi){for(let tU=0;tU<Z;tU++)Ti[tU*3]=bi[tU].x,Ti[tU*3+1]=bi[tU].y,Ti[tU*3+2]=bi[tU].z}b0();let R=new Se;R.setAttribute("position",new Di(Ti,3)),R.setAttribute("aSize",new Di(Zr,1)),R.setAttribute("aPhase",new Di(Yr,1)),R.setDrawRange(0,Pi);let V={uTime:{value:0},uPointScale:{value:600},uOpacity:{value:.86}},O=new ke({uniforms:V,vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPointScale;
      varying float vTwinkle;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = max(1.0, aSize * uPointScale / max(0.2, -mvPosition.z));
        vTwinkle = 0.72 + 0.28 * sin(uTime * 1.45 + aPhase);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying float vTwinkle;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float dist = length(p);
        float alpha = smoothstep(0.5, 0.08, dist);
        vec3 color = mix(vec3(1.0, 0.955, 0.86), vec3(1.0), smoothstep(0.34, 0.0, dist));
        gl_FragColor = vec4(color, alpha * vTwinkle * uOpacity);
      }
    `,transparent:!0,depthWrite:!1,blending:xa,toneMapped:!1}),x=new Ya(R,O);x.frustumCulled=!1,x.renderOrder=5,e.add(x);let G=new Ut(16756825,.7,5.5,2);G.position.set(0,1.65,.5),e.add(G);let FU=new Ut(16754522,.5,6,2);FU.position.set(1.8,1.05,1.4),e.add(FU);let cU={time:0,wake:0,wakeTarget:0,energy:0,playing:!1,shake:0,keyAngle:.25,keyBoost:0,bursts:0,flakeCount:Pi,frostOpacity:.62,quality:"high",starAngle:.12};U&&(cU.frostOpacity=.42);function QU(){if(cU.bursts+=1,cU.keyBoost=1,U){for(let Z=0;Z<Pi;Z++)B0(Z,!1);b0(),V.uOpacity.value=.88;return}cU.shake=1}function uU(Z){cU.wakeTarget=Er(Z,0,1),U&&(cU.wake=cU.wakeTarget)}function _U(Z,tU){let rU=cU.flakeCount;if(U){for(let HU=0;HU<rU;HU++){let TU=bi[HU];TU.y-=TU.fall*.08*Z,TU.y<Ii(TU.x,TU.z)+.075&&B0(HU,!0),Ti[HU*3]=TU.x,Ti[HU*3+1]=TU.y,Ti[HU*3+2]=TU.z}R.attributes.position.needsUpdate=!0,V.uTime.value=0;return}let sU=cU.shake,eU=sU*1.9*Z,v=Math.cos(eU),JU=Math.sin(eU),fU=sU*1.52*Z;for(let HU=0;HU<rU;HU++){let TU=bi[HU],ZU=TU.x,qU=TU.y,yU=TU.z;if(ZU+=(TU.driftX+Math.sin(tU*TU.frequency+TU.phase)*TU.sway)*Z,yU+=(TU.driftZ+Math.cos(tU*TU.frequency*.83+TU.phase*1.6)*TU.sway)*Z,qU-=TU.fall*Z,sU>.001){let $e=ZU*v-yU*JU,Ui=ZU*JU+yU*v,ei=1+sU*.06*Z*(.4+TU.burstFactor);ZU=$e*ei,yU=Ui*ei,qU+=fU*(.6+TU.burstFactor)}let zU=ZU,Ae=qU-Ga.y,ee=yU,he=Math.sqrt(zU*zU+Ae*Ae+ee*ee);if(he>1.585){let $e=1.583/he;ZU*=$e,yU*=$e,qU=Ga.y+Ae*$e}let Ce=Ii(ZU,yU)+.07;qU<Ce||qU>Ga.y+1.58?B0(HU,!0):(TU.x=ZU,TU.y=qU,TU.z=yU),Ti[HU*3]=TU.x,Ti[HU*3+1]=TU.y,Ti[HU*3+2]=TU.z}R.attributes.position.needsUpdate=!0,V.uTime.value=tU}function ae(Z,tU,rU={}){cU.time=tU,cU.energy=Er(rU.energy??0,0,1),cU.playing=!!rU.playing,rU.wakeTarget!==void 0&&(cU.wakeTarget=Er(rU.wakeTarget,0,1));let sU=Math.min(Z,.05);U?cU.wake=cU.wakeTarget:cU.wake+=(cU.wakeTarget-cU.wake)*Math.min(1,sU*2.7);let eU=cU.wake,v=U?0:cU.energy,JU=1+v*.14;m.color.copy(K).lerp(I,Math.pow(eU,.82)).multiplyScalar(.88+v*.12+.04),Y.color.copy(z).lerp(g,Math.pow(eU,.75)).multiplyScalar(.86+v*.3+.08),q.color.copy(E).lerp(u,Math.pow(eU,.8)).multiplyScalar(.92+JU*.06),UU.opacity=.02+eU*(.22+v*.17+JU*.03),UU.size=.105+eU*.014+v*.012,hU.emissiveIntensity=.12+eU*(.68+v*.42+JU*.1),hU.color.setHex(15979141).lerp(new gU("#ffe7b0"),eU*.28),jU.opacity=.035+eU*(.25+v*.14+JU*.03),EU.scale.setScalar(.86+eU*.09+v*.05);for(let HU of ur)HU.opacity=.02+eU*(.28+v*.1),HU.color.setRGB(1,.74+eU*.06,.42+eU*.06);if(G.intensity=.42+eU*(.78+v*.23),FU.intensity=.28+eU*(.36+v*.12),wU.material.opacity=cU.frostOpacity*(.55+eU*.33+v*.08),rU.camera){let HU=Math.atan2(rU.camera.position.x-k.position.x,rU.camera.position.z-k.position.z),TU=U?0:Math.sin(tU*.5)*.055;mU.rotation.y=HU+TU,cU.starAngle=mU.rotation.y}if(!U){let HU=(cU.playing?2.25+v*.5:0)+cU.keyBoost*5.2;cU.keyAngle+=sU*HU,cU.keyBoost*=Math.exp(-sU*2.6),OU.rotation.x=cU.keyAngle}U||(cU.shake*=Math.exp(-sU*1.65),cU.shake<.002&&(cU.shake=0)),_U(sU,tU),V.uOpacity.value=.74+eU*.14,rU.camera&&o.uniforms.uCameraPosition.value.copy(rU.camera.position);let fU=a.domElement.height;V.uPointScale.value=fU*.5/Math.tan((rU.camera?.fov??33)*Math.PI/360),o.uniforms.uPulse.value=v,o.uniforms.uStrength.value=(U?.88:.92)+eU*.08+v*.12}function Re(Z){V.uPointScale.value=a.domElement.height*.5/Math.tan(33*Math.PI/360)}function NU(Z){cU.quality=Z;let tU=Z==="low"?520:Z==="mid"?650:Pi;cU.flakeCount=tU,R.setDrawRange(0,tU),b0(tU)}return{root:e,state:cU,triggerBurst:QU,setWakeTarget:uU,update:ae,setQuality:NU,setPixelRatioChange:Re,getStats:()=>({wake:cU.wake,shake:cU.shake,bursts:cU.bursts,keyAngle:cU.keyAngle,flakeCount:cU.flakeCount,quality:cU.quality,houseCount:nU+1,smallTrees:Le.length,snowman:!0}),glassPosition:Ga.clone(),glassRadius:th}}var OT=Math.PI*2,ve=(a,U,e)=>Math.max(U,Math.min(e,a));function UB(){let U=document.createElement("canvas");U.width=1024,U.height=1024;let e=U.getContext("2d"),i=e.createLinearGradient(0,0,1024,1024);i.addColorStop(0,"#162c26"),i.addColorStop(.5,"#182d27"),i.addColorStop(1,"#152a24"),e.fillStyle=i,e.fillRect(0,0,1024,1024);let t=e.createRadialGradient(1024*.5,1024*.47,1024*.08,1024*.5,1024*.47,1024*.58);t.addColorStop(0,"rgba(88, 150, 126, 0.18)"),t.addColorStop(.38,"rgba(62, 108, 92, 0.08)"),t.addColorStop(.75,"rgba(30, 55, 47, 0.02)"),t.addColorStop(1,"rgba(20, 42, 35, 0)"),e.fillStyle=t,e.fillRect(0,0,1024,1024),t=e.createRadialGradient(1024*.5,1024*.86,0,1024*.5,1024*.86,1024*.44),t.addColorStop(0,"rgba(150, 105, 70, 0.10)"),t.addColorStop(.6,"rgba(90, 65, 48, 0.04)"),t.addColorStop(1,"rgba(30, 35, 30, 0)"),e.fillStyle=t,e.fillRect(0,0,1024,1024);let r=e.getImageData(0,0,1024,1024),d=1225;for(let n=0;n<r.data.length;n+=4){d=d*1664525+1013904223>>>0;let P=((d>>>24)-128)*.026;r.data[n]=ve(r.data[n]+P,0,255),r.data[n+1]=ve(r.data[n+1]+P,0,255),r.data[n+2]=ve(r.data[n+2]+P,0,255)}e.putImageData(r,0,0);let D=new Mi(U);return D.colorSpace=ze,D.wrapS=D.wrapT=Si,D}function nh(a,U={}){let{reducedMotion:e=!1,getAudioState:i=()=>({wakeTarget:0,energy:0,playing:!1}),onReady:t=()=>{},onContextLost:r=()=>{},onQualityChange:d=()=>{}}=U,D=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<720,n;try{n=new yD({canvas:a,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance"})}catch(y){throw new Error(`WebGL \u521D\u59CB\u5316\u5931\u8D25\uFF1A${y?.message||y}`)}if(!n.getContext())throw new Error("WebGL \u4E0A\u4E0B\u6587\u4E0D\u53EF\u7528");n.setClearColor(267024,1),n.outputColorSpace=ze,n.toneMapping=L0,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=iD;let P=new t0,f=UB();P.background=f,P.backgroundIntensity=1,P.environment=dh(n),P.environmentIntensity=1.02,P.fog=new ot(1782058,9.8,17.2);let h=new di(33,1,.1,60),L=new j(0,1.63,0),s=Dh(n,{reducedMotion:e});P.add(s.root);let B=new tr(10342342,1905420,.72);P.add(B);let b=new P0(14150143,2.85);b.position.set(-3.7,5.9,5.4),b.target.position.set(0,1.5,0),b.castShadow=!0,b.shadow.mapSize.set(1536,1536),b.shadow.camera.near=1,b.shadow.camera.far=15,b.shadow.camera.left=-3.3,b.shadow.camera.right=3.3,b.shadow.camera.top=3.3,b.shadow.camera.bottom=-3.3,b.shadow.bias=-6e-4,b.shadow.normalBias=.02,b.shadow.radius=4,P.add(b),P.add(b.target);let c=new P0(16762511,1.3);c.position.set(4.3,2.9,4.1),c.target.position.set(0,1.5,0),P.add(c),P.add(c.target);let H=new P0(7584945,1.42);H.position.set(-2.6,3.3,-4.6),H.target.position.set(0,1.7,0),P.add(H),P.add(H.target);let p=new Ne(2,2,{type:We,samples:D?0:4,depthBuffer:!0}),C=new _D(n,p),X=new wD(P,h);C.addPass(X);let F={strength:.22,radius:.38,threshold:1.55},J=new Pt(new DU(2,2),F.strength,F.radius,F.threshold);C.addPass(J),C.addPass(new Un);let $=["high","mid","low"],A=D?[1.6,1.15,1]:[2,1.35,1],M=0,I=1,K=1,m=8,S={fps:0,frame:0,renderTimeMs:0,lastDegradeAt:0,quality:$[0],pixelRatio:1,reducedMotion:e,lowFpsStreak:0,fpsSamples:[]};function g(){let y=a.parentElement;if(!y)return;let iU=Math.max(1,y.clientWidth||Math.round(y.getBoundingClientRect().width)),k=Math.max(1,y.clientHeight||Math.round(y.getBoundingClientRect().height));I=iU,K=k;let W=Math.min(window.devicePixelRatio||1,A[M]);n.setPixelRatio(W),n.setSize(iU,k,!1),C.setPixelRatio(W),C.setSize(iU,k),h.aspect=iU/k,h.fov=iU<480&&k>iU*1.2?35:33,h.updateProjectionMatrix();let BU=Math.tan(LP.degToRad(h.fov)*.5),KU=1.94/BU,Q=2.14/(BU*h.aspect);m=Math.max(KU,Q,6.4),S.pixelRatio=W,s.setPixelRatioChange&&s.setPixelRatioChange(W)}function z(y){M=Math.max(0,Math.min(2,y)),S.quality=$[M],s.setQuality(S.quality),J.enabled=M<2,J.strength=M===0?F.strength:F.strength*.75,g(),d(S.quality)}let Y={az:.15,el:.135},u={azMin:-.92,azMax:.92,elMin:.005,elMax:.36,zoomMin:.82,zoomMax:1.27},E={az:Y.az,el:Y.el,zoom:1,targetAz:Y.az,targetEl:Y.el,targetZoom:1,velAz:0,velEl:0,dragging:!1,pointerCount:0},q=new Map,UU=1,hU=1,jU=-1e4,vU=0,w=0,CU=0;function oU(){jU=performance.now()}function xU(){let y=[...q.values()];return y.length<2?1:Math.hypot(y[0].x-y[1].x,y[0].y-y[1].y)||1}function IU(y,iU,k){if(!E.dragging&&E.pointerCount===0&&(Math.abs(E.velAz)>1e-4||Math.abs(E.velEl)>1e-4)){E.targetAz+=E.velAz*y,E.targetEl+=E.velEl*y,(E.targetAz<=u.azMin||E.targetAz>=u.azMax)&&(E.velAz=0),(E.targetEl<=u.elMin||E.targetEl>=u.elMax)&&(E.velEl=0),E.targetAz=ve(E.targetAz,u.azMin,u.azMax),E.targetEl=ve(E.targetEl,u.elMin,u.elMax);let pU=Math.exp(-y*4.2);E.velAz*=pU,E.velEl*=pU,Math.abs(E.velAz)<.001&&(E.velAz=0),Math.abs(E.velEl)<.001&&(E.velEl=0)}E.targetAz=ve(E.targetAz,u.azMin,u.azMax),E.targetEl=ve(E.targetEl,u.elMin,u.elMax),E.targetZoom=ve(E.targetZoom,u.zoomMin,u.zoomMax);let W=1-Math.exp(-y*11);E.az+=(E.targetAz-E.az)*W,E.el+=(E.targetEl-E.el)*W,E.zoom+=(E.targetZoom-E.zoom)*W;let BU=0,KU=0;!e&&!E.dragging&&iU-jU>1400&&(BU=Math.sin(k*.21)*.014,KU=Math.sin(k*.16+1.1)*.0055);let Q=E.az+BU,_=ve(E.el+KU,u.elMin-.01,u.elMax+.02),PU=m/E.zoom,bU=Math.cos(_);h.position.set(L.x+Math.sin(Q)*bU*PU,L.y+Math.sin(_)*PU+.02,L.z+Math.cos(Q)*bU*PU),h.lookAt(L),h.updateMatrixWorld()}function kU(){E.targetAz=Y.az,E.targetEl=Y.el,E.targetZoom=1,E.velAz=0,E.velEl=0,oU()}function le(y){if(!(y.pointerType==="mouse"&&y.button!==0)){y.preventDefault();try{a.setPointerCapture(y.pointerId)}catch{}q.set(y.pointerId,{x:y.clientX,y:y.clientY}),E.pointerCount=q.size,oU(),q.size===1?(E.dragging=!0,E.velAz=0,E.velEl=0,vU=y.clientX,w=y.clientY,CU=performance.now(),a.classList.add("is-dragging")):q.size===2&&(E.dragging=!1,E.velAz=0,E.velEl=0,UU=xU(),hU=E.targetZoom,a.classList.remove("is-dragging"))}}function GU(y){if(q.has(y.pointerId)){if(q.set(y.pointerId,{x:y.clientX,y:y.clientY}),oU(),q.size===1&&E.dragging){let iU=y.clientX-vU,k=y.clientY-w,W=performance.now(),BU=Math.max(.008,(W-CU)/1e3),KU=ve(E.targetAz-iU*.0058,u.azMin,u.azMax),Q=ve(E.targetEl+k*.0042,u.elMin,u.elMax);E.velAz=ve((KU-E.targetAz)/BU,-3.8,3.8),E.velEl=ve((Q-E.targetEl)/BU,-2.2,2.2),E.targetAz=KU,E.targetEl=Q,vU=y.clientX,w=y.clientY,CU=W}else if(q.size===2){let iU=xU();E.targetZoom=ve(hU*(iU/UU),u.zoomMin,u.zoomMax)}}}function re(y){if(q.has(y.pointerId)){q.delete(y.pointerId),E.pointerCount=q.size;try{a.hasPointerCapture(y.pointerId)&&a.releasePointerCapture(y.pointerId)}catch{}if(oU(),q.size===0)E.dragging=!1,a.classList.remove("is-dragging"),performance.now()-CU>90&&(E.velAz=0,E.velEl=0);else if(q.size===1){let iU=[...q.values()][0];E.dragging=!0,E.velAz=0,E.velEl=0,vU=iU.x,w=iU.y,CU=performance.now(),a.classList.add("is-dragging")}}}function Te(y){y.preventDefault(),oU();let iU=y.deltaMode===1?y.deltaY*18:y.deltaY;E.targetZoom=ve(E.targetZoom*Math.exp(-iU*.00105),u.zoomMin,u.zoomMax)}function dU(y){y.preventDefault(),kU()}function XU(y){let iU=y.key,k=!0;iU==="ArrowLeft"?(E.targetAz=ve(E.targetAz+.09,u.azMin,u.azMax),E.velAz=0):iU==="ArrowRight"?(E.targetAz=ve(E.targetAz-.09,u.azMin,u.azMax),E.velAz=0):iU==="ArrowUp"?(E.targetEl=ve(E.targetEl-.045,u.elMin,u.elMax),E.velEl=0):iU==="ArrowDown"?(E.targetEl=ve(E.targetEl+.045,u.elMin,u.elMax),E.velEl=0):iU==="+"||iU==="="?E.targetZoom=ve(E.targetZoom*1.08,u.zoomMin,u.zoomMax):iU==="-"||iU==="_"?E.targetZoom=ve(E.targetZoom/1.08,u.zoomMin,u.zoomMax):iU==="r"||iU==="R"||iU==="Home"?kU():k=!1,k&&(y.preventDefault(),oU())}a.addEventListener("pointerdown",le),a.addEventListener("pointermove",GU),a.addEventListener("pointerup",re),a.addEventListener("pointercancel",re),a.addEventListener("wheel",Te,{passive:!1}),a.addEventListener("dblclick",dU),a.addEventListener("keydown",XU),a.addEventListener("contextmenu",y=>y.preventDefault());function RU(y){y.preventDefault(),l(),r()}a.addEventListener("webglcontextlost",RU);let VU=null;"ResizeObserver"in window&&(VU=new ResizeObserver(()=>g()),VU.observe(a.parentElement||a)),window.addEventListener("resize",g);function lU(){S.ready=!0,t()}let OU=!1,YU=0,de=0,Pe=0,He=0,o=0,je=[],se=0,Je=0,AU=!1;function Qe(y){if(!He){He=y,o=0;return}o+=1;let iU=y-He;if(iU>=2200){let k=o*1e3/iU;S.fps=Math.round(k*10)/10,S.fpsSamples.push({t:Math.round(y),fps:S.fps,quality:S.quality}),S.fpsSamples.length>12&&S.fpsSamples.shift(),y>3400&&S.fps<31?S.lowFpsStreak+=1:S.lowFpsStreak=0,S.lowFpsStreak>=2&&M<2&&y-S.lastDegradeAt>2e3&&(S.lastDegradeAt=y,S.lowFpsStreak=0,z(M+1)),He=y,o=0}}function WU(y){if(!OU)return;if(YU=requestAnimationFrame(WU),document.hidden){de=y;return}let iU=Math.min(.05,Math.max(.001,(y-de)/1e3));de=y,Pe+=iU,Je+=1,S.frame=Je;let k=i();IU(iU,y,Pe),s.update(iU,Pe,{wakeTarget:k.wakeTarget??(k.started?1:0),energy:k.energy??0,playing:!!k.playing,camera:h});let W=performance.now();C.render(iU),S.renderTimeMs=Math.round((performance.now()-W)*10)/10,Qe(y),AU||(AU=!0,lU())}function wU(){OU||(OU=!0,de=performance.now(),Pe=0,He=0,g(),YU=requestAnimationFrame(WU))}function l(){OU=!1,YU&&cancelAnimationFrame(YU),YU=0}function T(){s.triggerBurst()}function N(){return{az:E.az,el:E.el,zoom:E.zoom,targetAz:E.targetAz,targetEl:E.targetEl,targetZoom:E.targetZoom,velocityAz:E.velAz,velocityEl:E.velEl,dragging:E.dragging,pointerCount:E.pointerCount,distance:m/E.zoom,camera:h.position.toArray(),target:L.toArray()}}function nU(){return s.state.wake=1,s.state.wakeTarget=1,s.update(.016,2.5,{wakeTarget:1,energy:.22,playing:!0,camera:h}),C.render(.016),a.toDataURL("image/png")}function aU(){l(),window.removeEventListener("resize",g),VU&&VU.disconnect(),a.removeEventListener("pointerdown",le),a.removeEventListener("pointermove",GU),a.removeEventListener("pointerup",re),a.removeEventListener("pointercancel",re),a.removeEventListener("wheel",Te),a.removeEventListener("dblclick",dU),a.removeEventListener("keydown",XU),a.removeEventListener("webglcontextlost",RU),C.dispose(),f.dispose(),n.dispose()}return g(),{renderer:n,scene:P,camera:h,composer:C,bloomPass:J,world:s,stats:S,start:wU,stop:l,resetView:kU,triggerBurst:T,getViewState:N,capturePoster:nU,dispose:aU,applyQuality:z,setQuality:y=>{let iU=$.indexOf(y);iU>=0&&z(iU)}}}var Hi=a=>document.getElementById(a),za=Hi("app"),eB=Hi("scene"),$h=Hi("stage"),en=Hi("stageFrame"),iB=Hi("fallbackNote"),Bh=Hi("startBtn"),bh=Hi("startBtnLabel"),aB=Hi("snowBtn"),VP=Hi("playBtn"),an=Hi("muteBtn"),Th=Hi("playStatus"),tB=Hi("nowTrackNumber"),Rh=Hi("progressFill"),ph=Hi("timeReadout"),oP=Hi("liveRegion"),Sr=[...document.querySelectorAll(".track")],Xh=window.matchMedia("(prefers-reduced-motion: reduce)").matches,ye=yP(),Xe=null,Ah=!1,KP=!1,Ph="",fh="",Lh="",hh=-1,sh=0,qe={ready:!1,fallback:!1,error:null};window.__SNOWBOX__=qe;function ch(a){let U=Math.max(0,Math.floor(Number(a)||0));return`${String(Math.floor(U/60)).padStart(2,"0")}:${String(U%60).padStart(2,"0")}`}function Yi(a){a&&(oP.textContent="",window.setTimeout(()=>{oP.textContent=a},30))}function ZP(a,U=!1){let i=Math.max(0,Math.min(1,Number(a.progress)||0)).toFixed(4);(U||i!==fh)&&(Rh.style.transform=`scaleX(${i})`,fh=i);let t=Math.floor(Number(a.currentTime)||0),r=Math.round(Number(a.duration)||0),d=`${ch(t)} / ${ch(r)}`;(U||d!==Lh||hh!==a.currentIndex)&&(ph.textContent=d,Lh=d,hh=a.currentIndex)}function Jh(){let a=ye.getState();za.dataset.started=String(a.started),za.dataset.playing=String(a.playing),za.dataset.muted=String(a.muted),bh.textContent=a.started?"\u518D\u6447\u4E00\u6B21":"\u6447\u54CD\u516B\u97F3\u76D2",Bh.setAttribute("aria-label",a.started?"\u518D\u6447\u4E00\u6B21\u516B\u97F3\u76D2":"\u6447\u54CD\u516B\u97F3\u76D2"),VP.setAttribute("aria-label",a.playing?"\u6682\u505C\u516B\u97F3\u76D2":a.started?"\u7EE7\u7EED\u64AD\u653E\u516B\u97F3\u76D2":"\u64AD\u653E\u516B\u97F3\u76D2"),an.setAttribute("aria-label",a.muted?"\u53D6\u6D88\u9759\u97F3":"\u9759\u97F3"),an.setAttribute("aria-pressed",String(a.muted));let U="\u5F85\u6447\u54CD";a.loading?U="\u6B63\u5728\u53D6\u5531\u7247\u2026":a.started?a.playing?U=a.muted?"\u5DF2\u9759\u97F3":"\u6B63\u5728\u6F14\u594F":U="\u5DF2\u6682\u505C":a.lastError&&(U="\u58F0\u97F3\u6CA1\u51FA\u6765\uFF0C\u518D\u70B9\u4E00\u6B21"),Th.textContent=U;let e=a.tracks?.length||Sr.length;tB.textContent=`${String(a.currentIndex+1).padStart(2,"0")} / ${String(e).padStart(2,"0")}`,Sr.forEach((i,t)=>{let r=t===a.currentIndex;i.classList.toggle("is-active",r),i.setAttribute("aria-pressed",String(r))}),ZP(a,!0)}ye.onChange((a,U)=>{if(a==="time"){ZP(U);return}Jh()});var rB=()=>{let a=ye.getState();return{wakeTarget:a.started?1:0,energy:ye.getEnergy(),playing:a.playing}};function Ch(){KP&&(en.classList.remove("is-bursting"),en.offsetWidth,en.classList.add("is-bursting"),window.clearTimeout(sh),sh=window.setTimeout(()=>en.classList.remove("is-bursting"),1e3))}function YP(a=!0){Xe?Xe.triggerBurst():Ch(),a&&Yi("\u96EA\u7247\u91CD\u65B0\u843D\u4E0B\u6765\u4E86")}function Hh(a){if(KP=!0,Ph=String(a?.message||a||"\u672A\u77E5\u9519\u8BEF"),qe.fallback=!0,qe.ready=!1,qe.error=Ph,za.dataset.fallback="true",za.dataset.phase="fallback",$h.setAttribute("aria-busy","false"),iB.hidden=!1,Xe)try{Xe.stop()}catch{}console.warn("[\u96EA\u56FD\u516B\u97F3\u76D2] \u4E09\u7EF4\u573A\u666F\u4E0D\u53EF\u7528\uFF0C\u5DF2\u5C55\u793A\u9759\u6001\u964D\u7EA7\u753B\u9762\uFF1A",a)}async function lh(){let a=ye.getState();Xe?Xe.triggerBurst():Ch();let U=!0;if(a.started?a.paused&&(U=await ye.resume()):U=await ye.start(),!U)return Yi("\u58F0\u97F3\u6CA1\u6709\u64AD\u653E\u51FA\u6765\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u516B\u97F3\u76D2"),!1;let e=ye.getState();return a.started?a.paused&&Yi(`\u7EE7\u7EED\u6F14\u594F\u300A${e.track.title}\u300B`):Yi(`\u6B63\u5728\u6F14\u594F\u300A${e.track.title}\u300B`),!0}Bh.addEventListener("click",()=>{lh()});aB.addEventListener("click",()=>{YP(!0)});VP.addEventListener("click",async()=>{let a=ye.getState();if(!a.started){await lh();return}if(a.playing)ye.pause(),Yi("\u516B\u97F3\u76D2\u5DF2\u6682\u505C");else{Xe&&Xe.triggerBurst();let U=await ye.resume();Yi(U?`\u7EE7\u7EED\u6F14\u594F\u300A${ye.getState().track.title}\u300B`:"\u58F0\u97F3\u6CA1\u6709\u64AD\u653E\u51FA\u6765\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u516B\u97F3\u76D2")}});an.addEventListener("click",()=>{let a=ye.toggleMute();Yi(a?"\u5DF2\u9759\u97F3":"\u5DF2\u53D6\u6D88\u9759\u97F3")});Sr.forEach((a,U)=>{a.addEventListener("click",async()=>{let e=ye.getState(),i=e.started,t=e.currentIndex===U;if(!await ye.playTrack(U)){Yi("\u58F0\u97F3\u6CA1\u6709\u64AD\u653E\u51FA\u6765\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u516B\u97F3\u76D2");return}let d=ye.getState();i?t?e.paused&&Yi(`\u7EE7\u7EED\u6F14\u594F\u300A${d.track.title}\u300B`):(Xe&&Xe.triggerBurst(),Yi(`\u5DF2\u5207\u6362\u5230\u300A${d.track.title}\u300B`)):(Xe&&Xe.triggerBurst(),Yi(`\u6B63\u5728\u6F14\u594F\u300A${d.track.title}\u300B`))})});function Fh(){ye.getEnergy(),ZP(ye.getState()),window.requestAnimationFrame(Fh)}function dB(){try{Xe=nh(eB,{reducedMotion:Xh,getAudioState:rB,onReady:()=>{KP||(Ah=!0,qe.ready=!0,za.dataset.phase="ready",$h.setAttribute("aria-busy","false"))},onContextLost:()=>Hh(new Error("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931")),onQualityChange:a=>{za.dataset.quality=a}}),qe.winter=Xe,qe.renderer=Xe.renderer,qe.scene=Xe.scene,qe.camera=Xe.camera,qe.composer=Xe.composer,qe.bloomPass=Xe.bloomPass,qe.world=Xe.world,Xe.start()}catch(a){Hh(a)}}qe.getState=()=>{let a=ye.getState();return{ready:qe.ready,sceneReady:Ah,fallback:qe.fallback,error:qe.error,phase:za.dataset.phase,reducedMotion:Xh,audio:{started:a.started,playing:a.playing,paused:a.paused,loading:a.loading,muted:a.muted,currentIndex:a.currentIndex,trackTitle:a.track.title,trackArtist:a.track.artist,trackSlug:a.track.slug,trackCount:a.tracks.length,volume:Number(a.volume.toFixed(3)),currentTime:Number(a.currentTime.toFixed(3)),duration:Number(a.duration.toFixed(3)),progress:Number(a.progress.toFixed(4)),analyserReady:a.analyserReady,audioContextState:a.audioContextState,graphError:a.graphError,lastError:a.lastError,energy:Number(a.energy.toFixed(3))},ui:{startLabel:bh.textContent,playStatus:Th.textContent,playLabel:VP.getAttribute("aria-label"),muteLabel:an.getAttribute("aria-label"),activeTrack:Sr.findIndex(U=>U.getAttribute("aria-pressed")==="true"),activeTrackCount:Sr.filter(U=>U.getAttribute("aria-pressed")==="true").length,timeReadout:ph.textContent,progressTransform:Rh.style.transform,liveText:oP.textContent},view:Xe?Xe.getViewState():null,world:Xe?Xe.world.getStats():null,perf:Xe?{fps:Xe.stats.fps,frame:Xe.stats.frame,quality:Xe.stats.quality,pixelRatio:Xe.stats.pixelRatio,renderTimeMs:Xe.stats.renderTimeMs,fpsSamples:Xe.stats.fpsSamples.slice(-5)}:null}};qe.resetView=()=>Xe?.resetView();qe.triggerBurst=()=>YP(!1);qe.triggerSnow=()=>YP(!0);qe.setQuality=a=>Xe?.setQuality(a);qe.capturePoster=()=>{if(!Xe)throw new Error("\u4E09\u7EF4\u573A\u666F\u4E0D\u53EF\u7528\uFF0C\u65E0\u6CD5\u622A\u56FE");return Xe.capturePoster()};qe.seek=a=>ye.seek(a);window.addEventListener("pagehide",()=>{Xe&&Xe.dispose(),ye.destroy()},{once:!0});Jh();window.requestAnimationFrame(Fh);dB();})();
