/*! Lab and portrait — built from js/scene-3d.js; includes Three.js r170 (MIT, Copyright 2010-2024 Three.js authors). Do not edit: rebuild from source. */
var HiWiLabBundle=(()=>{var $c=Object.defineProperty;var xm=Object.getOwnPropertyDescriptor;var bm=Object.getOwnPropertyNames;var ym=Object.prototype.hasOwnProperty;var wm=(i,e)=>{for(var t in e)$c(i,t,{get:e[t],enumerable:!0})},_m=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of bm(e))!ym.call(i,r)&&r!==t&&$c(i,r,{get:()=>e[r],enumerable:!(n=xm(e,r))||n.enumerable});return i};var Mm=i=>_m($c({},"__esModule",{value:!0}),i);var P_={};wm(P_,{loadPortraitAsset:()=>A0,portraitPresentation:()=>Bh,sampleTextTargets:()=>R0,startBMWDrive:()=>im,startLab:()=>v0,startNow:()=>um,startOpening:()=>vm,startPortrait:()=>y0,startWear:()=>fm});var Em=0,Rf=1,Sm=2;var yc=1,th=2,or=3,ri=0,rn=1,jt=2,Vi=0,Ns=1,an=2,Cf=3,Pf=4,Tm=5,ts=100,Am=101,Rm=102,Cm=103,Pm=104,Im=200,Lm=201,Dm=202,Fm=203,Ul=204,kl=205,Nm=206,Um=207,km=208,Om=209,zm=210,Bm=211,Hm=212,Vm=213,Gm=214,Ol=0,zl=1,Bl=2,Bs=3,Hl=4,Vl=5,Gl=6,Wl=7,nh=0,Wm=1,Xm=2,vi=0,ih=1,rh=2,sh=3,ci=4,qm=5,oh=6,ah=7,If="attached",jm="detached",$d=300,Hs=301,Vs=302,Xl=303,ql=304,wc=306,Ni=1e3,cr=1001,Po=1002,Un=1003,ch=1004;var Ls=1005;var _n=1006,So=1007;var ii=1008;var hr=1009,ep=1010,tp=1011,Io=1012,lh=1013,is=1014,Fi=1015,Cn=1016,uh=1017,hh=1018,Gs=1020,np=35902,ip=1021,rp=1022,gi=1023,sp=1024,op=1025,Us=1026,Ws=1027,Ko=1028,fh=1029,ap=1030,dh=1031;var ph=1033,Ha=33776,Va=33777,Ga=33778,Wa=33779,jl=35840,Yl=35841,Kl=35842,Jl=35843,Zl=36196,Ql=37492,$l=37496,eu=37808,tu=37809,nu=37810,iu=37811,ru=37812,su=37813,ou=37814,au=37815,cu=37816,lu=37817,uu=37818,hu=37819,fu=37820,du=37821,Xa=36492,pu=36494,mu=36495,cp=36283,gu=36284,vu=36285,xu=36286;var Xs=2300,qs=2301,el=2302,Lf=2400,Df=2401,Ff=2402,Ym=2500;var lp=0,_c=1,Jo=2,Km=3200,mh=3201;var gh=0,Jm=1,Lr="",Wt="srgb",zn="srgb-linear",Mc="linear",Yt="srgb";var vs=7680;var Nf=519,Zm=512,Qm=513,$m=514,up=515,eg=516,tg=517,ng=518,ig=519,bu=35044;var Uf="300 es",lr=2e3,qa=2001,Nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,ks=Math.PI/180,js=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function bn(i,e,t){return Math.max(e,Math.min(t,i))}function vh(i,e){return(i%e+e)%e}function rg(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function sg(i,e,t){return i!==e?(t-i)/(e-i):0}function To(i,e,t){return(1-t)*i+t*e}function og(i,e,t,n){return To(i,e,1-Math.exp(-t*n))}function ag(i,e=1){return e-Math.abs(vh(i,e*2)-e)}function cg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ug(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hg(i,e){return i+Math.random()*(e-i)}function fg(i){return i*(.5-Math.random())}function dg(i){i!==void 0&&(kf=i);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pg(i){return i*ks}function mg(i){return i*js}function gg(i){return(i&i-1)===0&&i!==0}function vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var li={DEG2RAD:ks,RAD2DEG:js,generateUUID:xi,clamp:bn,euclideanModulo:vh,mapLinear:rg,inverseLerp:sg,lerp:To,damp:og,pingpong:ag,smoothstep:cg,smootherstep:lg,randInt:ug,randFloat:hg,randFloatSpread:fg,seededRandom:dg,degToRad:pg,radToDeg:mg,isPowerOfTwo:gg,ceilPowerOfTwo:vg,floorPowerOfTwo:xg,setQuaternionFromProperEuler:bg,normalize:en,denormalize:Di},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],b=r[1],x=r[4],y=r[7],A=r[2],E=r[5],S=r[8];return s[0]=o*v+a*b+c*A,s[3]=o*m+a*x+c*E,s[6]=o*p+a*y+c*S,s[1]=l*v+u*b+h*A,s[4]=l*m+u*x+h*E,s[7]=l*p+u*y+h*S,s[2]=f*v+d*b+g*A,s[5]=f*m+d*x+g*E,s[8]=f*p+d*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Ct;function hp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yg(){let i=Lo("canvas");return i.style.display="block",i}var Of={};function Mo(i){i in Of||(Of[i]=!0,console.warn(i))}function wg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function _g(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var kt={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Yt&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Yt&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Lr?Mc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zf=[.64,.33,.3,.6,.15,.06],Bf=[.2126,.7152,.0722],Hf=[.3127,.329],Vf=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);kt.define({[zn]:{primaries:zf,whitePoint:Hf,transfer:Mc,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:Bf,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:zf,whitePoint:Hf,transfer:Yt,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:Bf,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}});var xs,yu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xs===void 0&&(xs=Lo("canvas")),xs.width=e.width,xs.height=e.height;let n=xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ur(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ur(t[n]/255)*255):t[n]=ur(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,ja=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(nl(r[o].image)):s.push(nl(r[o]))}else s=nl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sg=0,Rn=class i extends Nr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=cr,r=cr,s=_n,o=ii,a=gi,c=hr,l=i.DEFAULT_ANISOTROPY,u=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=xi(),this.name="",this.source=new ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=$d;Rn.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(d+1)/2,A=(p+1)/2,E=(u+f)/4,S=(h+v)/4,R=(g+m)/4;return x>y&&x>A?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=E/n,s=S/n):y>A?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=E/r,s=R/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=S/s,r=R/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-v)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wu=class extends Nr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Rn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ja(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends wu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ya=class extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _u=class extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*v,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),E=Math.atan2(A,p*b);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let y=a*b;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+v*y,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new I,Wf=new kn,hn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(s,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),la.subVectors(this.max,mo),bs.subVectors(e.a,mo),ys.subVectors(e.b,mo),ws.subVectors(e.c,mo),Tr.subVectors(ys,bs),Ar.subVectors(ws,ys),Yr.subVectors(bs,ws);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-Yr.z,Yr.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,Yr.z,0,-Yr.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-Yr.y,Yr.x,0];return!rl(t,bs,ys,ws,la)||(t=[1,0,0,0,1,0,0,0,1],!rl(t,bs,ys,ws,la))?!1:(ua.crossVectors(Tr,Ar),t=[ua.x,ua.y,ua.z],rl(t,bs,ys,ws,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},er=[new I,new I,new I,new I,new I,new I,new I,new I],Pi=new I,ca=new hn,bs=new I,ys=new I,ws=new I,Tr=new I,Ar=new I,Yr=new I,mo=new I,la=new I,ua=new I,Kr=new I;function rl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Kr.fromArray(i,s);let a=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),c=e.dot(Kr),l=t.dot(Kr),u=n.dot(Kr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Tg=new hn,go=new I,sl=new I,si=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(go,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(sl)),this.expandByPoint(go.copy(e.center).sub(sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},tr=new I,ol=new I,ha=new I,Rr=new I,al=new I,fa=new I,cl=new I,rs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ol.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(ol);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ha),a=Rr.dot(this.direction),c=-Rr.dot(ha),l=Rr.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ol).addScaledVector(ha,f),d}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let n=tr.dot(this.direction),r=tr.dot(tr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,n,r,s){al.subVectors(t,e),fa.subVectors(n,e),cl.crossVectors(al,fa);let o=this.direction.dot(cl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rr.subVectors(this.origin,e);let c=a*this.direction.dot(fa.crossVectors(Rr,fa));if(c<0)return null;let l=a*this.direction.dot(al.cross(Rr));if(l<0||c+l>o)return null;let u=-a*Rr.dot(cl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/_s.setFromMatrixColumn(e,0).length(),s=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Rg)}lookAt(e,t,n){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Cr.crossVectors(n,ti),Cr.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Cr.crossVectors(n,ti)),Cr.normalize(),da.crossVectors(ti,Cr),r[0]=Cr.x,r[4]=da.x,r[8]=ti.x,r[1]=Cr.y,r[5]=da.y,r[9]=ti.y,r[2]=Cr.z,r[6]=da.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],x=n[7],y=n[11],A=n[15],E=r[0],S=r[4],R=r[8],w=r[12],_=r[1],C=r[5],V=r[9],k=r[13],H=r[2],X=r[6],q=r[10],pe=r[14],Q=r[3],ee=r[7],ie=r[11],Me=r[15];return s[0]=o*E+a*_+c*H+l*Q,s[4]=o*S+a*C+c*X+l*ee,s[8]=o*R+a*V+c*q+l*ie,s[12]=o*w+a*k+c*pe+l*Me,s[1]=u*E+h*_+f*H+d*Q,s[5]=u*S+h*C+f*X+d*ee,s[9]=u*R+h*V+f*q+d*ie,s[13]=u*w+h*k+f*pe+d*Me,s[2]=g*E+v*_+m*H+p*Q,s[6]=g*S+v*C+m*X+p*ee,s[10]=g*R+v*V+m*q+p*ie,s[14]=g*w+v*k+m*pe+p*Me,s[3]=b*E+x*_+y*H+A*Q,s[7]=b*S+x*C+y*X+A*ee,s[11]=b*R+x*V+y*q+A*ie,s[15]=b*w+x*k+y*pe+A*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+m*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,x=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,y=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,A=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,E=t*b+n*x+r*y+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=b*S,e[1]=(v*f*s-h*m*s-v*r*d+n*m*d+h*r*p-n*f*p)*S,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*S,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*S,e[4]=x*S,e[5]=(u*m*s-g*f*s+g*r*d-t*m*d-u*r*p+t*f*p)*S,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*S,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*S,e[8]=y*S,e[9]=(g*h*s-u*v*s-g*n*d+t*v*d+u*n*p-t*h*p)*S,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*S,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*S,e[12]=A*S,e[13]=(u*v*r-g*h*r+g*n*f-t*v*f-u*n*m+t*h*m)*S,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*S,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,g=s*h,v=o*u,m=o*h,p=a*h,b=c*l,x=c*u,y=c*h,A=n.x,E=n.y,S=n.z;return r[0]=(1-(v+p))*A,r[1]=(d+y)*A,r[2]=(g-x)*A,r[3]=0,r[4]=(d-y)*E,r[5]=(1-(f+p))*E,r[6]=(m+b)*E,r[7]=0,r[8]=(g+x)*S,r[9]=(m-b)*S,r[10]=(1-(f+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=_s.set(r[0],r[1],r[2]).length(),o=_s.set(r[4],r[5],r[6]).length(),a=_s.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ii.copy(this);let l=1/s,u=1/o,h=1/a;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=h,Ii.elements[9]*=h,Ii.elements[10]*=h,t.setFromRotationMatrix(Ii),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=lr){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,g;if(a===lr)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===qa)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=lr){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,d=(n+r)*u,g,v;if(a===lr)g=(o+s)*h,v=-2*h;else if(a===qa)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new I,Ii=new Et,Ag=new I(0,0,0),Rg=new I(1,1,1),Cr=new I,da=new I,ti=new I,Xf=new Et,qf=new kn,oi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(bn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,jf=new I,Ms=new kn,nr=new Et,pa=new I,vo=new I,Pg=new I,Ig=new kn,Yf=new I(1,0,0),Kf=new I(0,1,0),Jf=new I(0,0,1),Zf={type:"added"},Lg={type:"removed"},Es={type:"childadded",child:null},ll={type:"childremoved",child:null},cn=class i extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new oi,n=new kn,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ct}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Yf,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis(Jf,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yf,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis(Jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(vo,pa,this.up):nr.lookAt(pa,vo,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(nr),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zf),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zf),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};cn.DEFAULT_UP=new I(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new I,ir=new I,ul=new I,rr=new I,Ss=new I,Ts=new I,Qf=new I,hl=new I,fl=new I,dl=new I,pl=new At,ml=new At,gl=new At,Hi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Li.subVectors(e,t),r.cross(Li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Li.subVectors(r,t),ir.subVectors(n,t),ul.subVectors(e,t);let o=Li.dot(Li),a=Li.dot(ir),c=Li.dot(ul),l=ir.dot(ir),u=ir.dot(ul),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,rr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,rr.x),c.addScaledVector(o,rr.y),c.addScaledVector(a,rr.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(pl,s.x),o.addScaledVector(ml,s.y),o.addScaledVector(gl,s.z),o}static isFrontFacing(e,t,n,r){return Li.subVectors(n,t),ir.subVectors(e,t),Li.cross(ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Li.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ss.subVectors(r,n),Ts.subVectors(s,n),hl.subVectors(e,n);let c=Ss.dot(hl),l=Ts.dot(hl);if(c<=0&&l<=0)return t.copy(n);fl.subVectors(e,r);let u=Ss.dot(fl),h=Ts.dot(fl);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ss,o);dl.subVectors(e,s);let d=Ss.dot(dl),g=Ts.dot(dl);if(g>=0&&d<=g)return t.copy(s);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ts,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Qf.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(Qf,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Ss,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},ma={h:0,s:0,l:0};function vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=kt.workingColorSpace){if(e=vh(e,1),t=bn(t,0,1),n=bn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=vl(o,s,e+1/3),this.g=vl(o,s,e),this.b=vl(o,s,e-1/3)}return kt.toWorkingColorSpace(this,r),this}setStyle(e,t=Wt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=fp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return kt.fromWorkingColorSpace(Fn.copy(this),e),Math.round(bn(Fn.r*255,0,255))*65536+Math.round(bn(Fn.g*255,0,255))*256+Math.round(bn(Fn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,s=Fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Wt){kt.fromWorkingColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(ma);let n=To(Pr.h,ma.h,t),r=To(Pr.s,ma.s,t),s=To(Pr.l,ma.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new et;et.NAMES=fp;var Dg=0,Yn=class extends Nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=xi(),this.name="",this.blending=Ns,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=kl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ul&&(n.blendSrc=this.blendSrc),this.blendDst!==kl&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ht=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ar=Fg();function Fg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Ng(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=bn(i,-65504,65504),ar.floatView[0]=i;let e=ar.uint32View[0],t=e>>23&511;return ar.baseTable[t]+((e&8388607)>>ar.shiftTable[t])}function Ug(i){let e=i>>10;return ar.uint32View[0]=ar.mantissaTable[ar.offsetTable[e]+(i&1023)]+ar.exponentTable[e],ar.floatView[0]}var dp={toHalfFloat:Ng,fromHalfFloat:Ug},xn=new I,ga=new ce,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bu&&(e.usage=this.usage),e}};var Ka=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ja=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kg=0,mi=new Et,xl=new cn,As=new I,ni=new hn,xo=new hn,An=new I,Rt=class i extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hp(e)?Ja:Ka)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ni.min,xo.min),ni.expandByPoint(An),An.addVectors(ni.max,xo.max),ni.expandByPoint(An)):(ni.expandByPoint(xo.min),ni.expandByPoint(xo.max))}ni.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)An.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(An));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)An.fromBufferAttribute(a,l),c&&(As.fromBufferAttribute(e,l),An.add(As)),r=Math.max(r,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;let l=new I,u=new I,h=new I,f=new ce,d=new ce,g=new ce,v=new I,m=new I;function p(R,w,_){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(v),a[w].add(v),a[_].add(v),c[R].add(m),c[w].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,w=b.length;R<w;++R){let _=b[R],C=_.start,V=_.count;for(let k=C,H=C+V;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new I,y=new I,A=new I,E=new I;function S(R){A.fromBufferAttribute(r,R),E.copy(A);let w=a[R];x.copy(w),x.sub(A.multiplyScalar(A.dot(w))).normalize(),y.crossVectors(E,w);let C=y.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,w=b.length;R<w;++R){let _=b[R],C=_.start,V=_.count;for(let k=C,H=C+V;k<H;k+=3)S(e.getX(k+0)),S(e.getX(k+1)),S(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new xt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new Et,Jr=new rs,va=new si,ed=new I,xa=new I,ba=new I,ya=new I,bl=new I,wa=new I,td=new I,_a=new I,We=class extends cn{constructor(e=new Rt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){wa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(bl.fromBufferAttribute(h,e),o?wa.addScaledVector(bl,u):wa.addScaledVector(bl.sub(t),u))}t.add(wa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),Jr.copy(e.ray).recast(e.near),!(va.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(va,ed)===null||Jr.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&($f.copy(s).invert(),Jr.copy(e.ray).applyMatrix4($f),!(n.boundingBox!==null&&Jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,A=x;y<A;y+=3){let E=a.getX(y),S=a.getX(y+1),R=a.getX(y+2);r=Ma(this,p,e,n,l,u,h,E,S,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);r=Ma(this,o,e,n,l,u,h,b,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,A=x;y<A;y+=3){let E=y,S=y+1,R=y+2;r=Ma(this,p,e,n,l,u,h,E,S,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=m,x=m+1,y=m+2;r=Ma(this,o,e,n,l,u,h,b,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Og(i,e,t,n,r,s,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===ri,a),c===null)return null;_a.copy(a),_a.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_a);return l<t.near||l>t.far?null:{distance:l,point:_a.clone(),object:i}}function Ma(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,xa),i.getVertexPosition(c,ba),i.getVertexPosition(l,ya);let u=Og(i,e,t,n,xa,ba,ya,td);if(u){let h=new I;Hi.getBarycoord(td,xa,ba,ya,h),r&&(u.uv=Hi.getInterpolatedAttribute(r,a,c,l,h,new ce)),s&&(u.uv1=Hi.getInterpolatedAttribute(s,a,c,l,h,new ce)),o&&(u.normal=Hi.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};Hi.getNormal(xa,ba,ya,f.normal),u.face=f,u.barycoord=h}return u}var dn=class i extends Rt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function g(v,m,p,b,x,y,A,E,S,R,w){let _=y/S,C=A/R,V=y/2,k=A/2,H=E/2,X=S+1,q=R+1,pe=0,Q=0,ee=new I;for(let ie=0;ie<q;ie++){let Me=ie*C-k;for(let Le=0;Le<X;Le++){let Ve=Le*_-V;ee[v]=Ve*b,ee[m]=Me*x,ee[p]=H,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[p]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Le/S),h.push(1-ie/R),pe+=1}}for(let ie=0;ie<R;ie++)for(let Me=0;Me<S;Me++){let Le=f+Me+X*ie,Ve=f+Me+X*(ie+1),J=f+(Me+1)+X*(ie+1),fe=f+(Me+1)+X*ie;c.push(Le,Ve,fe),c.push(Ve,J,fe),Q+=6}a.addGroup(d,Q,w),d+=Q,f+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let r in n)e[r]=n[r]}return e}function zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var xh={clone:Ys,merge:Xn},Bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Za=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=lr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new I,nd=new ce,id=new ce,Zt=class extends Za{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,nd,id),t.subVectors(id,nd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=-90,Cs=1,Mu=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let s=new Zt(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let o=new Zt(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Rs,Cs,e,t);c.layers=this.layers,this.add(c);let l=new Zt(Rs,Cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===lr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qa=class extends Rn{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Hs,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eu=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dn(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Vi});s.uniforms.tEquirect.value=t;let o=new We(r,s),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=_n),new Mu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},yl=new I,Vg=new I,Gg=new Ct,Nn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yl.subVectors(n,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gg.getNormalMatrix(e),r=this.coplanarPoint(yl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new si,Ea=new I,Fo=class{constructor(e=new Nn,t=new Nn,n=new Nn,r=new Nn,s=new Nn,o=new Nn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lr){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],v=r[10],m=r[11],p=r[12],b=r[13],x=r[14],y=r[15];if(n[0].setComponents(c-s,f-l,m-d,y-p).normalize(),n[1].setComponents(c+s,f+l,m+d,y+p).normalize(),n[2].setComponents(c+o,f+u,m+g,y+b).normalize(),n[3].setComponents(c-o,f-u,m-g,y-b).normalize(),n[4].setComponents(c-a,f-h,m-v,y-x).normalize(),t===lr)n[5].setComponents(c+a,f+h,m+v,y+x).normalize();else if(t===qa)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ea.x=r.normal.x>0?e.max.x:e.min.x,Ea.y=r.normal.y>0?e.max.y:e.min.y,Ea.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Wg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Nt=class i extends Rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let b=p*f-o;for(let x=0;x<l;x++){let y=x*h-s;g.push(y,-b,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let x=b+l*p,y=b+l*(p+1),A=b+1+l*(p+1),E=b+1+l*p;d.push(x,y,E),d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,sv=`#ifdef USE_BUMPMAP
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pv=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,mv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gv=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",_v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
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
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uv=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,kv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Gv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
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
#endif`,ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dx=`#ifdef USE_NORMALMAP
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
#endif`,px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Cx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xx=`uniform sampler2D t2D;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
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
}`,Zx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`uniform float scale;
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
}`,ib=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,sb=`uniform vec3 diffuse;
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
}`,ob=`#define LAMBERT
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
}`,ab=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cb=`#define MATCAP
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
}`,lb=`#define MATCAP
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
}`,ub=`#define NORMAL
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
}`,hb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fb=`#define PHONG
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
}`,db=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pb=`#define STANDARD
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
}`,mb=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gb=`#define TOON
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
}`,vb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xb=`uniform float size;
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
}`,bb=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,wb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_b=`uniform float rotation;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Xg,alphahash_pars_fragment:qg,alphamap_fragment:jg,alphamap_pars_fragment:Yg,alphatest_fragment:Kg,alphatest_pars_fragment:Jg,aomap_fragment:Zg,aomap_pars_fragment:Qg,batching_pars_vertex:$g,batching_vertex:ev,begin_vertex:tv,beginnormal_vertex:nv,bsdfs:iv,iridescence_fragment:rv,bumpmap_pars_fragment:sv,clipping_planes_fragment:ov,clipping_planes_pars_fragment:av,clipping_planes_pars_vertex:cv,clipping_planes_vertex:lv,color_fragment:uv,color_pars_fragment:hv,color_pars_vertex:fv,color_vertex:dv,common:pv,cube_uv_reflection_fragment:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:vv,displacementmap_vertex:xv,emissivemap_fragment:bv,emissivemap_pars_fragment:yv,colorspace_fragment:wv,colorspace_pars_fragment:_v,envmap_fragment:Mv,envmap_common_pars_fragment:Ev,envmap_pars_fragment:Sv,envmap_pars_vertex:Tv,envmap_physical_pars_fragment:kv,envmap_vertex:Av,fog_vertex:Rv,fog_pars_vertex:Cv,fog_fragment:Pv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Dv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Uv,lights_toon_fragment:Ov,lights_toon_pars_fragment:zv,lights_phong_fragment:Bv,lights_phong_pars_fragment:Hv,lights_physical_fragment:Vv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Wv,lights_fragment_maps:Xv,lights_fragment_end:qv,logdepthbuf_fragment:jv,logdepthbuf_pars_fragment:Yv,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Jv,map_fragment:Zv,map_pars_fragment:Qv,map_particle_fragment:$v,map_particle_pars_fragment:ex,metalnessmap_fragment:tx,metalnessmap_pars_fragment:nx,morphinstance_vertex:ix,morphcolor_vertex:rx,morphnormal_vertex:sx,morphtarget_pars_vertex:ox,morphtarget_vertex:ax,normal_fragment_begin:cx,normal_fragment_maps:lx,normal_pars_fragment:ux,normal_pars_vertex:hx,normal_vertex:fx,normalmap_pars_fragment:dx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,iridescence_pars_fragment:vx,opaque_fragment:xx,packing:bx,premultiplied_alpha_fragment:yx,project_vertex:wx,dithering_fragment:_x,dithering_pars_fragment:Mx,roughnessmap_fragment:Ex,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:Tx,shadowmap_pars_vertex:Ax,shadowmap_vertex:Rx,shadowmask_pars_fragment:Cx,skinbase_vertex:Px,skinning_pars_vertex:Ix,skinning_vertex:Lx,skinnormal_vertex:Dx,specularmap_fragment:Fx,specularmap_pars_fragment:Nx,tonemapping_fragment:Ux,tonemapping_pars_fragment:kx,transmission_fragment:Ox,transmission_pars_fragment:zx,uv_pars_fragment:Bx,uv_pars_vertex:Hx,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Wx,background_frag:Xx,backgroundCube_vert:qx,backgroundCube_frag:jx,cube_vert:Yx,cube_frag:Kx,depth_vert:Jx,depth_frag:Zx,distanceRGBA_vert:Qx,distanceRGBA_frag:$x,equirect_vert:eb,equirect_frag:tb,linedashed_vert:nb,linedashed_frag:ib,meshbasic_vert:rb,meshbasic_frag:sb,meshlambert_vert:ob,meshlambert_frag:ab,meshmatcap_vert:cb,meshmatcap_frag:lb,meshnormal_vert:ub,meshnormal_frag:hb,meshphong_vert:fb,meshphong_frag:db,meshphysical_vert:pb,meshphysical_frag:mb,meshtoon_vert:gb,meshtoon_frag:vb,points_vert:xb,points_frag:bb,shadow_vert:yb,shadow_frag:wb,sprite_vert:_b,sprite_frag:Mb},st={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Bi={basic:{uniforms:Xn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Xn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new et(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Xn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Xn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Xn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new et(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Xn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Xn([st.points,st.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Xn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Xn([st.common,st.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Xn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Xn([st.sprite,st.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Xn([st.common,st.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Xn([st.lights,st.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Bi.physical={uniforms:Xn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Sa={r:0,b:0,g:0},Qr=new oi,Eb=new Et;function Sb(i,e,t,n,r,s,o){let a=new et(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1,y=g(b);y===null?p(a,c):y&&y.isColor&&(p(y,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===wc)?(u===void 0&&(u=new We(new dn(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Ys(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Qr.copy(x.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(Qr)),u.material.toneMapped=kt.getTransfer(y.colorSpace)!==Yt,(h!==y||f!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new We(new Nt(2,2),new _t({name:"BackgroundMaterial",uniforms:Ys(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=kt.getTransfer(y.colorSpace)!==Yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,x){b.getRGB(Sa,pp(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:v,addToRenderList:m}}function Tb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,C,V,k,H){let X=!1,q=h(k,V,C);s!==q&&(s=q,l(s.object)),X=d(_,k,V,H),X&&g(_,k,V,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(_,C,V,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,C,V){let k=V.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let X=H[C.id];X===void 0&&(X={},H[C.id]=X);let q=X[k];return q===void 0&&(q=f(c()),X[k]=q),q}function f(_){let C=[],V=[],k=[];for(let H=0;H<t;H++)C[H]=0,V[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:k,object:_,attributes:{},index:null}}function d(_,C,V,k){let H=s.attributes,X=C.attributes,q=0,pe=V.getAttributes();for(let Q in pe)if(pe[Q].location>=0){let ie=H[Q],Me=X[Q];if(Me===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor)),ie===void 0||ie.attribute!==Me||Me&&ie.data!==Me.data)return!0;q++}return s.attributesNum!==q||s.index!==k}function g(_,C,V,k){let H={},X=C.attributes,q=0,pe=V.getAttributes();for(let Q in pe)if(pe[Q].location>=0){let ie=X[Q];ie===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));let Me={};Me.attribute=ie,ie&&ie.data&&(Me.data=ie.data),H[Q]=Me,q++}s.attributes=H,s.attributesNum=q,s.index=k}function v(){let _=s.newAttributes;for(let C=0,V=_.length;C<V;C++)_[C]=0}function m(_){p(_,0)}function p(_,C){let V=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;V[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),H[_]!==C&&(i.vertexAttribDivisor(_,C),H[_]=C)}function b(){let _=s.newAttributes,C=s.enabledAttributes;for(let V=0,k=C.length;V<k;V++)C[V]!==_[V]&&(i.disableVertexAttribArray(V),C[V]=0)}function x(_,C,V,k,H,X,q){q===!0?i.vertexAttribIPointer(_,C,V,H,X):i.vertexAttribPointer(_,C,V,k,H,X)}function y(_,C,V,k){v();let H=k.attributes,X=V.getAttributes(),q=C.defaultAttributeValues;for(let pe in X){let Q=X[pe];if(Q.location>=0){let ee=H[pe];if(ee===void 0&&(pe==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),pe==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let ie=ee.normalized,Me=ee.itemSize,Le=e.get(ee);if(Le===void 0)continue;let Ve=Le.buffer,J=Le.type,fe=Le.bytesPerElement,Fe=J===i.INT||J===i.UNSIGNED_INT||ee.gpuType===lh;if(ee.isInterleavedBufferAttribute){let ge=ee.data,Xe=ge.stride,ze=ee.offset;if(ge.isInstancedInterleavedBuffer){for(let Ne=0;Ne<Q.locationSize;Ne++)p(Q.location+Ne,ge.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ne=0;Ne<Q.locationSize;Ne++)m(Q.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Ne=0;Ne<Q.locationSize;Ne++)x(Q.location+Ne,Me/Q.locationSize,J,ie,Xe*fe,(ze+Me/Q.locationSize*Ne)*fe,Fe)}else{if(ee.isInstancedBufferAttribute){for(let ge=0;ge<Q.locationSize;ge++)p(Q.location+ge,ee.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ge=0;ge<Q.locationSize;ge++)m(Q.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let ge=0;ge<Q.locationSize;ge++)x(Q.location+ge,Me/Q.locationSize,J,ie,Me*fe,Me/Q.locationSize*ge*fe,Fe)}}else if(q!==void 0){let ie=q[pe];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Q.location,ie);break;case 3:i.vertexAttrib3fv(Q.location,ie);break;case 4:i.vertexAttrib4fv(Q.location,ie);break;default:i.vertexAttrib1fv(Q.location,ie)}}}}b()}function A(){R();for(let _ in n){let C=n[_];for(let V in C){let k=C[V];for(let H in k)u(k[H].object),delete k[H];delete C[V]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let C=n[_.id];for(let V in C){let k=C[V];for(let H in k)u(k[H].object),delete k[H];delete C[V]}delete n[_.id]}function S(_){for(let C in n){let V=n[C];if(V[_.id]===void 0)continue;let k=V[_.id];for(let H in k)u(k[H].object),delete k[H];delete V[_.id]}}function R(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Ab(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==gi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==hr&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Fi&&!R)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function Cb(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Nn,a=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let b=s?0:n,x=b*4,y=p.clippingState||null;c.value=y,y=u(g,f,x,d);for(let A=0;A!==x;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(h[x]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Pb(i){let e=new WeakMap;function t(o,a){return a===Xl?o.mapping=Hs:a===ql&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xl||a===ql)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Eu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var bi=class extends Za{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ds=4,rd=[.125,.215,.35,.446,.526,.582],ns=20,wl=new bi,sd=new et,_l=null,Ml=0,El=0,Sl=!1,es=(1+Math.sqrt(5))/2,Ps=1/es,od=[new I(-es,Ps,0),new I(es,Ps,0),new I(-Ps,0,es),new I(Ps,0,es),new I(0,es,-Ps),new I(0,es,Ps),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Kn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){_l=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_l,Ml,El),this._renderer.xr.enabled=Sl,e.scissorTest=!1,Ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_l=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Cn,format:gi,colorSpace:zn,depthBuffer:!1},r=ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ib(s)),this._blurMaterial=Lb(s,e,t)}return r}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,n,r){let a=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(sd),u.toneMapping=vi,u.autoClear=!1;let d=new Ht({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new We(new dn,d),v=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(sd),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;Ta(r,b*x,p>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Hs||e.mapping===Vs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Ta(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=od[(r-s-1)%od.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new We(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ns-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):ns;m>ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let p=[],b=0;for(let S=0;S<ns;++S){let R=S/v,w=Math.exp(-R*R/2);p.push(w),S===0?b+=w:S<m&&(b+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[r],A=3*y*(r>x-Ds?r-x+Ds:0),E=4*(this._cubeSize-y);Ta(t,A,E,3*y,2*y),c.setRenderTarget(t),c.render(h,wl)}};function Ib(i){let e=[],t=[],n=[],r=i,s=i-Ds+1+rd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Ds?c=rd[o-i+Ds-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){let S=E%3*2/3-1,R=E>2?0:-1,w=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];b.set(w,v*g*E),x.set(f,m*g*E);let _=[E,E,E,E,E,E];y.set(_,p*g*E)}let A=new Rt;A.setAttribute("position",new xt(b,v)),A.setAttribute("uv",new xt(x,m)),A.setAttribute("faceIndex",new xt(y,p)),e.push(A),r>Ds&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ad(i,e,t){let n=new on(i,e,t);return n.texture.mapping=wc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Lb(i,e,t){let n=new Float32Array(ns),r=new I(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function cd(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function ld(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function bh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Db(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xl||c===ql,u=c===Hs||c===Vs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Kn(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Kn(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Mo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Nb(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let x=0,y=b.length;x<y;x+=3){let A=b[x+0],E=b[x+1],S=b[x+2];f.push(A,E,E,S,S,A)}}else if(g!==void 0){let b=g.array;v=g.version;for(let x=0,y=b.length/3-1;x<y;x+=3){let A=x+0,E=x+1,S=x+2;f.push(A,E,E,S,S,A)}}else return;let m=new(hp(f)?Ja:Ka)(f,1);m.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ub(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function kb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ob(i,e,t){let n=new WeakMap,r=new At;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*h),S=new Ya(E,y,A,h);S.type=Fi,S.needsUpdate=!0;let R=x*4;for(let _=0;_<h;_++){let C=m[_],V=p[_],k=b[_],H=y*A*4*_;for(let X=0;X<C.count;X++){let q=X*R;d===!0&&(r.fromBufferAttribute(C,X),E[H+q+0]=r.x,E[H+q+1]=r.y,E[H+q+2]=r.z,E[H+q+3]=0),g===!0&&(r.fromBufferAttribute(V,X),E[H+q+4]=r.x,E[H+q+5]=r.y,E[H+q+6]=r.z,E[H+q+7]=0),v===!0&&(r.fromBufferAttribute(k,X),E[H+q+8]=r.x,E[H+q+9]=r.y,E[H+q+10]=r.z,E[H+q+11]=k.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new ce(y,A)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function zb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var $a=class extends Rn{constructor(e,t,n,r,s,o,a,c,l,u=Us){if(u!==Us&&u!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Us&&(n=is),n===void 0&&u===Ws&&(n=Gs),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Un,this.minFilter=c!==void 0?c:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gp=new Rn,ud=new $a(1,1),vp=new Ya,xp=new _u,bp=new Qa,hd=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=hd[r];if(s===void 0&&(s=new Float32Array(r),hd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ec(i,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function Wb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),En(t,n)}}function Xb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),En(t,n)}}function qb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),En(t,n)}}function jb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function Jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Zb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function t1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ud.compareFunction=up,s=ud):s=gp,t.setTexture2D(e||s,r)}function n1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||xp,r)}function i1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bp,r)}function r1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||vp,r)}function s1(i){switch(i){case 5126:return Bb;case 35664:return Hb;case 35665:return Vb;case 35666:return Gb;case 35674:return Wb;case 35675:return Xb;case 35676:return qb;case 5124:case 35670:return jb;case 35667:case 35671:return Yb;case 35668:case 35672:return Kb;case 35669:case 35673:return Jb;case 5125:return Zb;case 36294:return Qb;case 36295:return $b;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return r1}}function o1(i,e){i.uniform1fv(this.addr,e)}function a1(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function c1(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function l1(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function u1(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h1(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function f1(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function d1(i,e){i.uniform1iv(this.addr,e)}function p1(i,e){i.uniform2iv(this.addr,e)}function m1(i,e){i.uniform3iv(this.addr,e)}function g1(i,e){i.uniform4iv(this.addr,e)}function v1(i,e){i.uniform1uiv(this.addr,e)}function x1(i,e){i.uniform2uiv(this.addr,e)}function b1(i,e){i.uniform3uiv(this.addr,e)}function y1(i,e){i.uniform4uiv(this.addr,e)}function w1(i,e,t){let n=this.cache,r=e.length,s=Ec(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||gp,s[o])}function _1(i,e,t){let n=this.cache,r=e.length,s=Ec(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||xp,s[o])}function M1(i,e,t){let n=this.cache,r=e.length,s=Ec(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bp,s[o])}function E1(i,e,t){let n=this.cache,r=e.length,s=Ec(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||vp,s[o])}function S1(i){switch(i){case 5126:return o1;case 35664:return a1;case 35665:return c1;case 35666:return l1;case 35674:return u1;case 35675:return h1;case 35676:return f1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return v1;case 36294:return x1;case 36295:return b1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return E1}}var Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s1(t.type)}},Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S1(t.type)}},Au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function gd(i,e){i.seq.push(e),i.map[e.id]=e}function T1(i,e,t){let n=i.name,r=n.length;for(Tl.lastIndex=0;;){let s=Tl.exec(n),o=Tl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){gd(t,l===void 0?new Su(a,i,e):new Tu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Au(a),gd(t,h)),t=h}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);T1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A1=37297,R1=0;function C1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var xd=new Ct;function P1(i){kt._getMatrix(xd,kt.workingColorSpace,i);let e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(i)){case Mc:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+C1(i.getShaderSource(e),o)}else return r}function I1(i,e){let t=P1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L1(i,e){let t;switch(e){case ih:t="Linear";break;case rh:t="Reinhard";break;case sh:t="Cineon";break;case ci:t="ACESFilmic";break;case oh:t="AgX";break;case ah:t="Neutral";break;case qm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Aa=new I;function D1(){kt.getLuminanceCoefficients(Aa);let i=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function N1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Eo(i){return i!==""}function yd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(i){return i.replace(k1,z1)}var O1=new Map;function z1(i,e){let t=Tt[e];if(t===void 0){let n=O1.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ru(t)}var B1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(i){return i.replace(B1,H1)}function H1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Md(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function V1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===or&&(e="SHADOWMAP_TYPE_VSM"),e}function G1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Vs:e="ENVMAP_TYPE_CUBE";break;case wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(e="ENVMAP_MODE_REFRACTION"),e}function X1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case Wm:e="ENVMAP_BLENDING_MIX";break;case Xm:e="ENVMAP_BLENDING_ADD";break}return e}function q1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=V1(t),l=G1(t),u=W1(t),h=X1(t),f=q1(t),d=F1(t),g=N1(s),v=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Eo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(m=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==vi?L1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,I1("linearToOutputTexel",t.outputColorSpace),D1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=Ru(o),o=yd(o,t),o=wd(o,t),a=Ru(a),a=yd(a,t),a=wd(a,t),o=_d(o),a=_d(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+o,y=b+p+a,A=vd(r,r.VERTEX_SHADER,x),E=vd(r,r.FRAGMENT_SHADER,y);r.attachShader(v,A),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(C){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(v).trim(),k=r.getShaderInfoLog(A).trim(),H=r.getShaderInfoLog(E).trim(),X=!0,q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,A,E);else{let pe=bd(r,A,"vertex"),Q=bd(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+pe+`
`+Q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||H==="")&&(q=!1);q&&(C.diagnostics={runnable:X,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(A),r.deleteShader(E),R=new zs(r,v),w=U1(r,v)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,A1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}var Y1=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pu(e),t.set(e,n)),n}},Pu=class{constructor(e){this.id=Y1++,this.code=e,this.usedTimes=0}};function K1(i,e,t,n,r,s,o){let a=new Do,c=new Cu,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,_,C,V,k){let H=V.fog,X=k.geometry,q=w.isMeshStandardMaterial?V.environment:null,pe=(w.isMeshStandardMaterial?t:e).get(w.envMap||q),Q=pe&&pe.mapping===wc?pe.image.height:null,ee=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Me=ie!==void 0?ie.length:0,Le=0;X.morphAttributes.position!==void 0&&(Le=1),X.morphAttributes.normal!==void 0&&(Le=2),X.morphAttributes.color!==void 0&&(Le=3);let Ve,J,fe,Fe;if(ee){let N=Bi[ee];Ve=N.vertexShader,J=N.fragmentShader}else Ve=w.vertexShader,J=w.fragmentShader,c.update(w),fe=c.getVertexShaderID(w),Fe=c.getFragmentShaderID(w);let ge=i.getRenderTarget(),Xe=i.state.buffers.depth.getReversed(),ze=k.isInstancedMesh===!0,Ne=k.isBatchedMesh===!0,ct=!!w.map,le=!!w.matcap,re=!!pe,L=!!w.aoMap,Ke=!!w.lightMap,xe=!!w.bumpMap,be=!!w.normalMap,ye=!!w.displacementMap,ot=!!w.emissiveMap,je=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,G=w.clearcoat>0,B=w.dispersion>0,Y=w.iridescence>0,j=w.sheen>0,_e=w.transmission>0,se=T&&!!w.anisotropyMap,ae=G&&!!w.clearcoatMap,He=G&&!!w.clearcoatNormalMap,Pe=G&&!!w.clearcoatRoughnessMap,ve=Y&&!!w.iridescenceMap,tt=Y&&!!w.iridescenceThicknessMap,nt=j&&!!w.sheenColorMap,te=j&&!!w.sheenRoughnessMap,we=!!w.specularMap,Ge=!!w.specularColorMap,ht=!!w.specularIntensityMap,O=_e&&!!w.transmissionMap,De=_e&&!!w.thicknessMap,ne=!!w.gradientMap,de=!!w.alphaMap,D=w.alphaTest>0,K=!!w.alphaHash,Te=!!w.extensions,$=vi;w.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&($=i.toneMapping);let he={shaderID:ee,shaderType:w.type,shaderName:w.name,vertexShader:Ve,fragmentShader:J,defines:w.defines,customVertexShaderID:fe,customFragmentShaderID:Fe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ne,batchingColor:Ne&&k._colorsTexture!==null,instancing:ze,instancingColor:ze&&k.instanceColor!==null,instancingMorph:ze&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:zn,alphaToCoverage:!!w.alphaToCoverage,map:ct,matcap:le,envMap:re,envMapMode:re&&pe.mapping,envMapCubeUVHeight:Q,aoMap:L,lightMap:Ke,bumpMap:xe,normalMap:be,displacementMap:f&&ye,emissiveMap:ot,normalMapObjectSpace:be&&w.normalMapType===Jm,normalMapTangentSpace:be&&w.normalMapType===gh,metalnessMap:je,roughnessMap:P,anisotropy:T,anisotropyMap:se,clearcoat:G,clearcoatMap:ae,clearcoatNormalMap:He,clearcoatRoughnessMap:Pe,dispersion:B,iridescence:Y,iridescenceMap:ve,iridescenceThicknessMap:tt,sheen:j,sheenColorMap:nt,sheenRoughnessMap:te,specularMap:we,specularColorMap:Ge,specularIntensityMap:ht,transmission:_e,transmissionMap:O,thicknessMap:De,gradientMap:ne,opaque:w.transparent===!1&&w.blending===Ns&&w.alphaToCoverage===!1,alphaMap:de,alphaTest:D,alphaHash:K,combine:w.combine,mapUv:ct&&v(w.map.channel),aoMapUv:L&&v(w.aoMap.channel),lightMapUv:Ke&&v(w.lightMap.channel),bumpMapUv:xe&&v(w.bumpMap.channel),normalMapUv:be&&v(w.normalMap.channel),displacementMapUv:ye&&v(w.displacementMap.channel),emissiveMapUv:ot&&v(w.emissiveMap.channel),metalnessMapUv:je&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:se&&v(w.anisotropyMap.channel),clearcoatMapUv:ae&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:He&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:te&&v(w.sheenRoughnessMap.channel),specularMapUv:we&&v(w.specularMap.channel),specularColorMapUv:Ge&&v(w.specularColorMap.channel),specularIntensityMapUv:ht&&v(w.specularIntensityMap.channel),transmissionMapUv:O&&v(w.transmissionMap.channel),thicknessMapUv:De&&v(w.thicknessMap.channel),alphaMapUv:de&&v(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(be||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(ct||de),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Xe,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:ct&&w.map.isVideoTexture===!0&&kt.getTransfer(w.map.colorSpace)===Yt,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&kt.getTransfer(w.emissiveMap.colorSpace)===Yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===jt,flipSided:w.side===rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Te&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&w.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function p(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)_.push(C),_.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(b(_,w),x(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function b(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function x(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let _=g[w.type],C;if(_){let V=Bi[_];C=xh.clone(V.uniforms)}else C=w.uniforms;return C}function A(w,_){let C;for(let V=0,k=u.length;V<k;V++){let H=u[V];if(H.cacheKey===_){C=H,++C.usedTimes;break}}return C===void 0&&(C=new j1(i,_,w,s),u.push(C)),C}function E(w){if(--w.usedTimes===0){let _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:S,programs:u,dispose:R}}function J1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||Z1),n.length>1&&n.sort(f||Ed),r.length>1&&r.sort(f||Ed)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Q1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Sd,i.set(n,[o])):r>=s.length?(o=new Sd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new et};break;case"SpotLight":t={position:new I,direction:new I,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ty=0;function ny(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iy(i){let e=new $1,t=ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let r=new I,s=new Et,o=new Et;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,x=0,y=0,A=0,E=0,S=0;l.sort(ny);for(let w=0,_=l.length;w<_;w++){let C=l[w],V=C.color,k=C.intensity,H=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=V.r*k,h+=V.g*k,f+=V.b*k;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],k);S++}else if(C.isDirectionalLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let pe=C.shadow,Q=t.get(C);Q.shadowIntensity=pe.intensity,Q.shadowBias=pe.bias,Q.shadowNormalBias=pe.normalBias,Q.shadowRadius=pe.radius,Q.shadowMapSize=pe.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=C.shadow.matrix,b++}n.directional[d]=q,d++}else if(C.isSpotLight){let q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(V).multiplyScalar(k),q.distance=H,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[v]=q;let pe=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,pe.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=pe.matrix,C.castShadow){let Q=t.get(C);Q.shadowIntensity=pe.intensity,Q.shadowBias=pe.bias,Q.shadowNormalBias=pe.normalBias,Q.shadowRadius=pe.radius,Q.shadowMapSize=pe.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=X,y++}v++}else if(C.isRectAreaLight){let q=e.get(C);q.color.copy(V).multiplyScalar(k),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=q,m++}else if(C.isPointLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let pe=C.shadow,Q=t.get(C);Q.shadowIntensity=pe.intensity,Q.shadowBias=pe.bias,Q.shadowNormalBias=pe.normalBias,Q.shadowRadius=pe.radius,Q.shadowMapSize=pe.mapSize,Q.shadowCameraNear=pe.camera.near,Q.shadowCameraFar=pe.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=q,g++}else if(C.isHemisphereLight){let q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(k),q.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=S,n.version=ty++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let x=l[p];if(x.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Td(i){let e=new iy(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function ry(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Td(i),e.set(r,[a])):s>=o.length?(a=new Td(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var No=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Iu=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ay(i,e,t){let n=new Fo,r=new ce,s=new ce,o=new At,a=new No({depthPacking:mh}),c=new Iu,l={},u=t.maxTextureSize,h={[ri]:rn,[rn]:ri,[jt]:jt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:sy,fragmentShader:oy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let p=this.type;this.render=function(E,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Vi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=p!==or&&this.type===or,H=p===or&&this.type!==or;for(let X=0,q=E.length;X<q;X++){let pe=E[X],Q=pe.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;r.copy(Q.mapSize);let ee=Q.getFrameExtents();if(r.multiply(ee),s.copy(Q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,Q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,Q.mapSize.y=s.y)),Q.map===null||k===!0||H===!0){let Me=this.type!==or?{minFilter:Un,magFilter:Un}:{};Q.map!==null&&Q.map.dispose(),Q.map=new on(r.x,r.y,Me),Q.map.texture.name=pe.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let ie=Q.getViewportCount();for(let Me=0;Me<ie;Me++){let Le=Q.getViewport(Me);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),V.viewport(o),Q.updateMatrices(pe,Me),n=Q.getFrustum(),y(S,R,Q.camera,pe,this.type)}Q.isPointLightShadow!==!0&&this.type===or&&b(Q,R),Q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,_,C)};function b(E,S){let R=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new on(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,R,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,R,d,v,null)}function x(E,S,R,w){let _=null,C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)_=C;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let V=_.uuid,k=S.uuid,H=l[V];H===void 0&&(H={},l[V]=H);let X=H[k];X===void 0&&(X=_.clone(),H[k]=X,S.addEventListener("dispose",A)),_=X}if(_.visible=S.visible,_.wireframe=S.wireframe,w===or?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:h[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let V=i.properties.get(_);V.light=R}return _}function y(E,S,R,w,_){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===or)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let k=e.update(E),H=E.material;if(Array.isArray(H)){let X=k.groups;for(let q=0,pe=X.length;q<pe;q++){let Q=X[q],ee=H[Q.materialIndex];if(ee&&ee.visible){let ie=x(E,ee,w,_);E.onBeforeShadow(i,E,S,R,k,ie,Q),i.renderBufferDirect(R,null,k,ie,E,Q),E.onAfterShadow(i,E,S,R,k,ie,Q)}}}else if(H.visible){let X=x(E,H,w,_);E.onBeforeShadow(i,E,S,R,k,X,null),i.renderBufferDirect(R,null,k,X,E,null),E.onAfterShadow(i,E,S,R,k,X,null)}}let V=E.children;for(let k=0,H=V.length;k<H;k++)y(V[k],S,R,w,_)}function A(E){E.target.removeEventListener("dispose",A);for(let R in l){let w=l[R],_=E.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var cy={[Ol]:zl,[Bl]:Gl,[Hl]:Wl,[Bs]:Vl,[zl]:Ol,[Gl]:Bl,[Wl]:Hl,[Vl]:Bs};function ly(i,e){function t(){let O=!1,De=new At,ne=null,de=new At(0,0,0,0);return{setMask:function(D){ne!==D&&!O&&(i.colorMask(D,D,D,D),ne=D)},setLocked:function(D){O=D},setClear:function(D,K,Te,$,he){he===!0&&(D*=$,K*=$,Te*=$),De.set(D,K,Te,$),de.equals(De)===!1&&(i.clearColor(D,K,Te,$),de.copy(De))},reset:function(){O=!1,ne=null,de.set(-1,0,0,0)}}}function n(){let O=!1,De=!1,ne=null,de=null,D=null;return{setReversed:function(K){if(De!==K){let Te=e.get("EXT_clip_control");De?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT);let $=D;D=null,this.setClear($)}De=K},getReversed:function(){return De},setTest:function(K){K?ge(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(K){ne!==K&&!O&&(i.depthMask(K),ne=K)},setFunc:function(K){if(De&&(K=cy[K]),de!==K){switch(K){case Ol:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=K}},setLocked:function(K){O=K},setClear:function(K){D!==K&&(De&&(K=1-K),i.clearDepth(K),D=K)},reset:function(){O=!1,ne=null,de=null,D=null,De=!1}}}function r(){let O=!1,De=null,ne=null,de=null,D=null,K=null,Te=null,$=null,he=null;return{setTest:function(N){O||(N?ge(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(N){De!==N&&!O&&(i.stencilMask(N),De=N)},setFunc:function(N,oe,ue){(ne!==N||de!==oe||D!==ue)&&(i.stencilFunc(N,oe,ue),ne=N,de=oe,D=ue)},setOp:function(N,oe,ue){(K!==N||Te!==oe||$!==ue)&&(i.stencilOp(N,oe,ue),K=N,Te=oe,$=ue)},setLocked:function(N){O=N},setClear:function(N){he!==N&&(i.clearStencil(N),he=N)},reset:function(){O=!1,De=null,ne=null,de=null,D=null,K=null,Te=null,$=null,he=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,x=null,y=null,A=null,E=null,S=new et(0,0,0),R=0,w=!1,_=null,C=null,V=null,k=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,pe=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=pe>=1):Q.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=pe>=2);let ee=null,ie={},Me=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Ve=new At().fromArray(Me),J=new At().fromArray(Le);function fe(O,De,ne,de){let D=new Uint8Array(4),K=i.createTexture();i.bindTexture(O,K),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<ne;Te++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(De,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(De+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return K}let Fe={};Fe[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(Bs),xe(!1),be(Rf),ge(i.CULL_FACE),L(Vi);function ge(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Xe(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ze(O,De){return h[O]!==De?(i.bindFramebuffer(O,De),h[O]=De,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=De),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=De),!0):!1}function Ne(O,De){let ne=d,de=!1;if(O){ne=f.get(De),ne===void 0&&(ne=[],f.set(De,ne));let D=O.textures;if(ne.length!==D.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Te=D.length;K<Te;K++)ne[K]=i.COLOR_ATTACHMENT0+K;ne.length=D.length,de=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,de=!0);de&&i.drawBuffers(ne)}function ct(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let le={[ts]:i.FUNC_ADD,[Am]:i.FUNC_SUBTRACT,[Rm]:i.FUNC_REVERSE_SUBTRACT};le[Cm]=i.MIN,le[Pm]=i.MAX;let re={[Im]:i.ZERO,[Lm]:i.ONE,[Dm]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[zm]:i.SRC_ALPHA_SATURATE,[km]:i.DST_COLOR,[Nm]:i.DST_ALPHA,[Fm]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[Om]:i.ONE_MINUS_DST_COLOR,[Um]:i.ONE_MINUS_DST_ALPHA,[Bm]:i.CONSTANT_COLOR,[Hm]:i.ONE_MINUS_CONSTANT_COLOR,[Vm]:i.CONSTANT_ALPHA,[Gm]:i.ONE_MINUS_CONSTANT_ALPHA};function L(O,De,ne,de,D,K,Te,$,he,N){if(O===Vi){v===!0&&(Xe(i.BLEND),v=!1);return}if(v===!1&&(ge(i.BLEND),v=!0),O!==Tm){if(O!==m||N!==w){if((p!==ts||y!==ts)&&(i.blendEquation(i.FUNC_ADD),p=ts,y=ts),N)switch(O){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.ONE,i.ONE);break;case Cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,x=null,A=null,E=null,S.set(0,0,0),R=0,m=O,w=N}return}D=D||De,K=K||ne,Te=Te||de,(De!==p||D!==y)&&(i.blendEquationSeparate(le[De],le[D]),p=De,y=D),(ne!==b||de!==x||K!==A||Te!==E)&&(i.blendFuncSeparate(re[ne],re[de],re[K],re[Te]),b=ne,x=de,A=K,E=Te),($.equals(S)===!1||he!==R)&&(i.blendColor($.r,$.g,$.b,he),S.copy($),R=he),m=O,w=!1}function Ke(O,De){O.side===jt?Xe(i.CULL_FACE):ge(i.CULL_FACE);let ne=O.side===rn;De&&(ne=!ne),xe(ne),O.blending===Ns&&O.transparent===!1?L(Vi):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let de=O.stencilWrite;a.setTest(de),de&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ot(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function be(O){O!==Em?(ge(i.CULL_FACE),O!==C&&(O===Rf?i.cullFace(i.BACK):O===Sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),C=O}function ye(O){O!==V&&(q&&i.lineWidth(O),V=O)}function ot(O,De,ne){O?(ge(i.POLYGON_OFFSET_FILL),(k!==De||H!==ne)&&(i.polygonOffset(De,ne),k=De,H=ne)):Xe(i.POLYGON_OFFSET_FILL)}function je(O){O?ge(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+X-1),ee!==O&&(i.activeTexture(O),ee=O)}function T(O,De,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+X-1:ne=ee);let de=ie[ne];de===void 0&&(de={type:void 0,texture:void 0},ie[ne]=de),(de.type!==O||de.texture!==De)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(O,De||Fe[O]),de.type=O,de.texture=De)}function G(){let O=ie[ee];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(O){Ve.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ve.copy(O))}function te(O){J.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function we(O,De){let ne=l.get(De);ne===void 0&&(ne=new WeakMap,l.set(De,ne));let de=ne.get(O);de===void 0&&(de=i.getUniformBlockIndex(De,O.name),ne.set(O,de))}function Ge(O,De){let de=l.get(De).get(O);c.get(De)!==de&&(i.uniformBlockBinding(De,de,O.__bindingPointIndex),c.set(De,de))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,ie={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,x=null,y=null,A=null,E=null,S=new et(0,0,0),R=0,w=!1,_=null,C=null,V=null,k=null,H=null,Ve.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:Xe,bindFramebuffer:ze,drawBuffers:Ne,useProgram:ct,setBlending:L,setMaterial:Ke,setFlipSided:xe,setCullFace:be,setLineWidth:ye,setPolygonOffset:ot,setScissorTest:je,activeTexture:P,bindTexture:T,unbindTexture:G,compressedTexImage2D:B,compressedTexImage3D:Y,texImage2D:ve,texImage3D:tt,updateUBOMapping:we,uniformBlockBinding:Ge,texStorage2D:He,texStorage3D:Pe,texSubImage2D:j,texSubImage3D:_e,compressedTexSubImage2D:se,compressedTexSubImage3D:ae,scissor:nt,viewport:te,reset:ht}}function Ad(i,e,t,n){let r=uy(n);switch(t){case ip:return i*e;case sp:return i*e;case op:return i*e*2;case Ko:return i*e/r.components*r.byteLength;case fh:return i*e/r.components*r.byteLength;case ap:return i*e*2/r.components*r.byteLength;case dh:return i*e*2/r.components*r.byteLength;case rp:return i*e*3/r.components*r.byteLength;case gi:return i*e*4/r.components*r.byteLength;case ph:return i*e*4/r.components*r.byteLength;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Jl:return Math.max(i,16)*Math.max(e,8)/4;case jl:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case Zl:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case du:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xa:case pu:case mu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cp:case gu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uy(i){switch(i){case hr:case ep:return{byteLength:1,components:1};case Io:case tp:case Cn:return{byteLength:2,components:1};case uh:case hh:return{byteLength:2,components:4};case is:case lh:case Fi:return{byteLength:4,components:1};case np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):Lo("canvas")}function v(P,T,G){let B=1,Y=je(P);if((Y.width>G||Y.height>G)&&(B=G/Math.max(Y.width,Y.height)),B<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let j=Math.floor(B*Y.width),_e=Math.floor(B*Y.height);h===void 0&&(h=g(j,_e));let se=T?g(j,_e):h;return se.width=j,se.height=_e,se.getContext("2d").drawImage(P,0,0,j,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+j+"x"+_e+")."),se}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,G,B,Y=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=T;if(T===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),T===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),T===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),T===i.RGBA){let _e=Y?Mc:kt.getTransfer(B);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=_e===Yt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(P,T){let G;return P?T===null||T===is||T===Gs?G=i.DEPTH24_STENCIL8:T===Fi?G=i.DEPTH32F_STENCIL8:T===Io&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===is||T===Gs?G=i.DEPTH_COMPONENT24:T===Fi?G=i.DEPTH_COMPONENT32F:T===Io&&(G=i.DEPTH_COMPONENT16),G}function A(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){let T=P.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&u.delete(T)}function S(P){let T=P.target;T.removeEventListener("dispose",S),_(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let G=P.source,B=f.get(G);if(B){let Y=B[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&w(P),Object.keys(B).length===0&&f.delete(G)}n.remove(P)}function w(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let G=P.source,B=f.get(G);delete B[T.__cacheKey],o.memory.textures--}function _(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(T.__webglFramebuffer[B]))for(let Y=0;Y<T.__webglFramebuffer[B].length;Y++)i.deleteFramebuffer(T.__webglFramebuffer[B][Y]);else i.deleteFramebuffer(T.__webglFramebuffer[B]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[B])}else{if(Array.isArray(T.__webglFramebuffer))for(let B=0;B<T.__webglFramebuffer.length;B++)i.deleteFramebuffer(T.__webglFramebuffer[B]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let B=0;B<T.__webglColorRenderbuffer.length;B++)T.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[B]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=P.textures;for(let B=0,Y=G.length;B<Y;B++){let j=n.get(G[B]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[B])}n.remove(P)}let C=0;function V(){C=0}function k(){let P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function H(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function X(P,T){let G=n.get(P);if(P.isVideoTexture&&ye(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let B=P.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,P,T);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function q(P,T){let G=n.get(P);if(P.version>0&&G.__version!==P.version){J(G,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function pe(P,T){let G=n.get(P);if(P.version>0&&G.__version!==P.version){J(G,P,T);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function Q(P,T){let G=n.get(P);if(P.version>0&&G.__version!==P.version){fe(G,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let ee={[Ni]:i.REPEAT,[cr]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},ie={[Un]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Me={[Zm]:i.NEVER,[ig]:i.ALWAYS,[Qm]:i.LESS,[up]:i.LEQUAL,[$m]:i.EQUAL,[ng]:i.GEQUAL,[eg]:i.GREATER,[tg]:i.NOTEQUAL};function Le(P,T){if(T.type===Fi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===_n||T.magFilter===So||T.magFilter===Ls||T.magFilter===ii||T.minFilter===_n||T.minFilter===So||T.minFilter===Ls||T.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ie[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Un||T.minFilter!==Ls&&T.minFilter!==ii||T.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ve(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));let B=T.source,Y=f.get(B);Y===void 0&&(Y={},f.set(B,Y));let j=H(T);if(j!==P.__cacheKey){Y[j]===void 0&&(Y[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Y[j].usedTimes++;let _e=Y[P.__cacheKey];_e!==void 0&&(Y[P.__cacheKey].usedTimes--,_e.usedTimes===0&&w(T)),P.__cacheKey=j,P.__webglTexture=Y[j].texture}return G}function J(P,T,G){let B=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(B=i.TEXTURE_3D);let Y=Ve(P,T),j=T.source;t.bindTexture(B,P.__webglTexture,i.TEXTURE0+G);let _e=n.get(j);if(j.version!==_e.__version||Y===!0){t.activeTexture(i.TEXTURE0+G);let se=kt.getPrimaries(kt.workingColorSpace),ae=T.colorSpace===Lr?null:kt.getPrimaries(T.colorSpace),He=T.colorSpace===Lr||se===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Pe=v(T.image,!1,r.maxTextureSize);Pe=ot(T,Pe);let ve=s.convert(T.format,T.colorSpace),tt=s.convert(T.type),nt=x(T.internalFormat,ve,tt,T.colorSpace,T.isVideoTexture);Le(B,T);let te,we=T.mipmaps,Ge=T.isVideoTexture!==!0,ht=_e.__version===void 0||Y===!0,O=j.dataReady,De=A(T,Pe);if(T.isDepthTexture)nt=y(T.format===Ws,T.type),ht&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,nt,Pe.width,Pe.height):t.texImage2D(i.TEXTURE_2D,0,nt,Pe.width,Pe.height,0,ve,tt,null));else if(T.isDataTexture)if(we.length>0){Ge&&ht&&t.texStorage2D(i.TEXTURE_2D,De,nt,we[0].width,we[0].height);for(let ne=0,de=we.length;ne<de;ne++)te=we[ne],Ge?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,te.width,te.height,ve,tt,te.data):t.texImage2D(i.TEXTURE_2D,ne,nt,te.width,te.height,0,ve,tt,te.data);T.generateMipmaps=!1}else Ge?(ht&&t.texStorage2D(i.TEXTURE_2D,De,nt,Pe.width,Pe.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe.width,Pe.height,ve,tt,Pe.data)):t.texImage2D(i.TEXTURE_2D,0,nt,Pe.width,Pe.height,0,ve,tt,Pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ge&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,nt,we[0].width,we[0].height,Pe.depth);for(let ne=0,de=we.length;ne<de;ne++)if(te=we[ne],T.format!==gi)if(ve!==null)if(Ge){if(O)if(T.layerUpdates.size>0){let D=Ad(te.width,te.height,T.format,T.type);for(let K of T.layerUpdates){let Te=te.data.subarray(K*D/te.data.BYTES_PER_ELEMENT,(K+1)*D/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,K,te.width,te.height,1,ve,Te)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,te.width,te.height,Pe.depth,ve,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,nt,te.width,te.height,Pe.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,te.width,te.height,Pe.depth,ve,tt,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,nt,te.width,te.height,Pe.depth,0,ve,tt,te.data)}else{Ge&&ht&&t.texStorage2D(i.TEXTURE_2D,De,nt,we[0].width,we[0].height);for(let ne=0,de=we.length;ne<de;ne++)te=we[ne],T.format!==gi?ve!==null?Ge?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,nt,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,te.width,te.height,ve,tt,te.data):t.texImage2D(i.TEXTURE_2D,ne,nt,te.width,te.height,0,ve,tt,te.data)}else if(T.isDataArrayTexture)if(Ge){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,nt,Pe.width,Pe.height,Pe.depth),O)if(T.layerUpdates.size>0){let ne=Ad(Pe.width,Pe.height,T.format,T.type);for(let de of T.layerUpdates){let D=Pe.data.subarray(de*ne/Pe.data.BYTES_PER_ELEMENT,(de+1)*ne/Pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,Pe.width,Pe.height,1,ve,tt,D)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,ve,tt,Pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,Pe.width,Pe.height,Pe.depth,0,ve,tt,Pe.data);else if(T.isData3DTexture)Ge?(ht&&t.texStorage3D(i.TEXTURE_3D,De,nt,Pe.width,Pe.height,Pe.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,ve,tt,Pe.data)):t.texImage3D(i.TEXTURE_3D,0,nt,Pe.width,Pe.height,Pe.depth,0,ve,tt,Pe.data);else if(T.isFramebufferTexture){if(ht)if(Ge)t.texStorage2D(i.TEXTURE_2D,De,nt,Pe.width,Pe.height);else{let ne=Pe.width,de=Pe.height;for(let D=0;D<De;D++)t.texImage2D(i.TEXTURE_2D,D,nt,ne,de,0,ve,tt,null),ne>>=1,de>>=1}}else if(we.length>0){if(Ge&&ht){let ne=je(we[0]);t.texStorage2D(i.TEXTURE_2D,De,nt,ne.width,ne.height)}for(let ne=0,de=we.length;ne<de;ne++)te=we[ne],Ge?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ve,tt,te):t.texImage2D(i.TEXTURE_2D,ne,nt,ve,tt,te);T.generateMipmaps=!1}else if(Ge){if(ht){let ne=je(Pe);t.texStorage2D(i.TEXTURE_2D,De,nt,ne.width,ne.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,tt,Pe)}else t.texImage2D(i.TEXTURE_2D,0,nt,ve,tt,Pe);m(T)&&p(B),_e.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function fe(P,T,G){if(T.image.length!==6)return;let B=Ve(P,T),Y=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let j=n.get(Y);if(Y.version!==j.__version||B===!0){t.activeTexture(i.TEXTURE0+G);let _e=kt.getPrimaries(kt.workingColorSpace),se=T.colorSpace===Lr?null:kt.getPrimaries(T.colorSpace),ae=T.colorSpace===Lr||_e===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let He=T.isCompressedTexture||T.image[0].isCompressedTexture,Pe=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let de=0;de<6;de++)!He&&!Pe?ve[de]=v(T.image[de],!0,r.maxCubemapSize):ve[de]=Pe?T.image[de].image:T.image[de],ve[de]=ot(T,ve[de]);let tt=ve[0],nt=s.convert(T.format,T.colorSpace),te=s.convert(T.type),we=x(T.internalFormat,nt,te,T.colorSpace),Ge=T.isVideoTexture!==!0,ht=j.__version===void 0||B===!0,O=Y.dataReady,De=A(T,tt);Le(i.TEXTURE_CUBE_MAP,T);let ne;if(He){Ge&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,we,tt.width,tt.height);for(let de=0;de<6;de++){ne=ve[de].mipmaps;for(let D=0;D<ne.length;D++){let K=ne[D];T.format!==gi?nt!==null?Ge?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,K.width,K.height,nt,K.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,we,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,K.width,K.height,nt,te,K.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,we,K.width,K.height,0,nt,te,K.data)}}}else{if(ne=T.mipmaps,Ge&&ht){ne.length>0&&De++;let de=je(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,we,de.width,de.height)}for(let de=0;de<6;de++)if(Pe){Ge?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ve[de].width,ve[de].height,nt,te,ve[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,we,ve[de].width,ve[de].height,0,nt,te,ve[de].data);for(let D=0;D<ne.length;D++){let Te=ne[D].image[de].image;Ge?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,Te.width,Te.height,nt,te,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,we,Te.width,Te.height,0,nt,te,Te.data)}}else{Ge?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,nt,te,ve[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,we,nt,te,ve[de]);for(let D=0;D<ne.length;D++){let K=ne[D];Ge?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,nt,te,K.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,we,nt,te,K.image[de])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),j.__version=Y.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Fe(P,T,G,B,Y,j){let _e=s.convert(G.format,G.colorSpace),se=s.convert(G.type),ae=x(G.internalFormat,_e,se,G.colorSpace),He=n.get(T),Pe=n.get(G);if(Pe.__renderTarget=T,!He.__hasExternalTextures){let ve=Math.max(1,T.width>>j),tt=Math.max(1,T.height>>j);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,j,ae,ve,tt,T.depth,0,_e,se,null):t.texImage2D(Y,j,ae,ve,tt,0,_e,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,Y,Pe.__webglTexture,0,xe(T)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,Y,Pe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(P,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let B=T.depthTexture,Y=B&&B.isDepthTexture?B.type:null,j=y(T.stencilBuffer,Y),_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=xe(T);be(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,j,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,P)}else{let B=T.textures;for(let Y=0;Y<B.length;Y++){let j=B[Y],_e=s.convert(j.format,j.colorSpace),se=s.convert(j.type),ae=x(j.internalFormat,_e,se,j.colorSpace),He=xe(T);G&&be(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,ae,T.width,T.height):be(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(T.depthTexture);B.__renderTarget=T,(!B.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);let Y=B.__webglTexture,j=xe(T);if(T.depthTexture.format===Us)be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(T.depthTexture.format===Ws)be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function ze(P){let T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let B=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),B){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,B.removeEventListener("dispose",Y)};B.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=B}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Xe(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[B]),T.__webglDepthbuffer[B]===void 0)T.__webglDepthbuffer[B]=i.createRenderbuffer(),ge(T.__webglDepthbuffer[B],P,!1);else{let Y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ge(T.__webglDepthbuffer,P,!1);else{let B=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,Y)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(P,T,G){let B=n.get(P);T!==void 0&&Fe(B.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ze(P)}function ct(P){let T=P.texture,G=n.get(P),B=n.get(T);P.addEventListener("dispose",S);let Y=P.textures,j=P.isWebGLCubeRenderTarget===!0,_e=Y.length>1;if(_e||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=T.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[se]=[];for(let ae=0;ae<T.mipmaps.length;ae++)G.__webglFramebuffer[se][ae]=i.createFramebuffer()}else G.__webglFramebuffer[se]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)G.__webglFramebuffer[se]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let se=0,ae=Y.length;se<ae;se++){let He=n.get(Y[se]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&be(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let se=0;se<Y.length;se++){let ae=Y[se];G.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[se]);let He=s.convert(ae.format,ae.colorSpace),Pe=s.convert(ae.type),ve=x(ae.internalFormat,He,Pe,ae.colorSpace,P.isXRRenderTarget===!0),tt=xe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,ve,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,G.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),Le(i.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps&&T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)Fe(G.__webglFramebuffer[se][ae],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else Fe(G.__webglFramebuffer[se],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let se=0,ae=Y.length;se<ae;se++){let He=Y[se],Pe=n.get(He);t.bindTexture(i.TEXTURE_2D,Pe.__webglTexture),Le(i.TEXTURE_2D,He),Fe(G.__webglFramebuffer,P,He,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,0),m(He)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,B.__webglTexture),Le(se,T),T.mipmaps&&T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)Fe(G.__webglFramebuffer[ae],P,T,i.COLOR_ATTACHMENT0,se,ae);else Fe(G.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,se,0);m(T)&&p(se),t.unbindTexture()}P.depthBuffer&&ze(P)}function le(P){let T=P.textures;for(let G=0,B=T.length;G<B;G++){let Y=T[G];if(m(Y)){let j=b(P),_e=n.get(Y).__webglTexture;t.bindTexture(j,_e),p(j),t.unbindTexture()}}}let re=[],L=[];function Ke(P){if(P.samples>0){if(be(P)===!1){let T=P.textures,G=P.width,B=P.height,Y=i.COLOR_BUFFER_BIT,j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(P),se=T.length>1;if(se)for(let ae=0;ae<T.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ae=0;ae<T.length;ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ae]);let He=n.get(T[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,G,B,0,0,G,B,Y,i.NEAREST),c===!0&&(re.length=0,L.length=0,re.push(i.COLOR_ATTACHMENT0+ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(re.push(j),L.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ae=0;ae<T.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ae]);let He=n.get(T[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xe(P){return Math.min(r.maxSamples,P.samples)}function be(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ye(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ot(P,T){let G=P.colorSpace,B=P.format,Y=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==zn&&G!==Lr&&(kt.getTransfer(G)===Yt?(B!==gi||Y!==hr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=pe,this.setTextureCube=Q,this.rebindTextures=Ne,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=be}function fy(i,e){function t(n,r=Lr){let s,o=kt.getTransfer(r);if(n===hr)return i.UNSIGNED_BYTE;if(n===uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===np)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ep)return i.BYTE;if(n===tp)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===ip)return i.ALPHA;if(n===rp)return i.RGB;if(n===gi)return i.RGBA;if(n===sp)return i.LUMINANCE;if(n===op)return i.LUMINANCE_ALPHA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===fh)return i.RED_INTEGER;if(n===ap)return i.RG;if(n===dh)return i.RG_INTEGER;if(n===ph)return i.RGBA_INTEGER;if(n===Ha||n===Va||n===Ga||n===Wa)if(o===Yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Yl||n===Kl||n===Jl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===jl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Ql||n===$l)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zl||n===Ql)return o===Yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$l)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===ou||n===au||n===cu||n===lu||n===uu||n===hu||n===fu||n===du)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===eu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===iu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ru)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===su)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ou)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===au)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===du)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===pu||n===mu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xa)return o===Yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cp||n===gu||n===vu||n===xu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lu=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dy={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dy)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Rn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends Nr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,v=new Du,m=t.getContextAttributes(),p=null,b=null,x=[],y=[],A=new ce,E=null,S=new Zt;S.viewport=new At;let R=new Zt;R.viewport=new At;let w=[S,R],_=new Lu,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=x[J];return fe===void 0&&(fe=new Ao,x[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=x[J];return fe===void 0&&(fe=new Ao,x[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=x[J];return fe===void 0&&(fe=new Ao,x[J]=fe),fe.getHandSpace()};function k(J){let fe=y.indexOf(J.inputSource);if(fe===-1)return;let Fe=x[fe];Fe!==void 0&&(Fe.update(J.inputSource,J.frame,l||o),Fe.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",X);for(let J=0;J<x.length;J++){let fe=y[J];fe!==null&&(y[J]=null,x[J].disconnect(fe))}C=null,V=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,r=null,b=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",H),r.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),r.renderState.layers===void 0){let fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new on(d.framebufferWidth,d.framebufferHeight,{format:gi,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let fe=null,Fe=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?Ws:Us,Fe=m.stencil?Gs:is);let Xe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new on(f.textureWidth,f.textureHeight,{format:gi,type:hr,depthTexture:new $a(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(J){for(let fe=0;fe<J.removed.length;fe++){let Fe=J.removed[fe],ge=y.indexOf(Fe);ge>=0&&(y[ge]=null,x[ge].disconnect(Fe))}for(let fe=0;fe<J.added.length;fe++){let Fe=J.added[fe],ge=y.indexOf(Fe);if(ge===-1){for(let ze=0;ze<x.length;ze++)if(ze>=y.length){y.push(Fe),ge=ze;break}else if(y[ze]===null){y[ze]=Fe,ge=ze;break}if(ge===-1)break}let Xe=x[ge];Xe&&Xe.connect(Fe)}}let q=new I,pe=new I;function Q(J,fe,Fe){q.setFromMatrixPosition(fe.matrixWorld),pe.setFromMatrixPosition(Fe.matrixWorld);let ge=q.distanceTo(pe),Xe=fe.projectionMatrix.elements,ze=Fe.projectionMatrix.elements,Ne=Xe[14]/(Xe[10]-1),ct=Xe[14]/(Xe[10]+1),le=(Xe[9]+1)/Xe[5],re=(Xe[9]-1)/Xe[5],L=(Xe[8]-1)/Xe[0],Ke=(ze[8]+1)/ze[0],xe=Ne*L,be=Ne*Ke,ye=ge/(-L+Ke),ot=ye*-L;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ot),J.translateZ(ye),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Xe[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let je=Ne+ye,P=ct+ye,T=xe-ot,G=be+(ge-ot),B=le*ct/P*je,Y=re*ct/P*je;J.projectionMatrix.makePerspective(T,G,B,Y,je,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ee(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let fe=J.near,Fe=J.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(Fe=v.depthFar)),_.near=R.near=S.near=fe,_.far=R.far=S.far=Fe,(C!==_.near||V!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,V=_.far),S.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,_.layers.mask=S.layers.mask|R.layers.mask;let ge=J.parent,Xe=_.cameras;ee(_,ge);for(let ze=0;ze<Xe.length;ze++)ee(Xe[ze],ge);Xe.length===2?Q(_,S,R):_.projectionMatrix.copy(S.projectionMatrix),ie(J,_,ge)};function ie(J,fe,Fe){Fe===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Fe.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=js*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Me=null;function Le(J,fe){if(u=fe.getViewerPose(l||o),g=fe,u!==null){let Fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ge=!1;Fe.length!==_.cameras.length&&(_.cameras.length=0,ge=!0);for(let ze=0;ze<Fe.length;ze++){let Ne=Fe[ze],ct=null;if(d!==null)ct=d.getViewport(Ne);else{let re=h.getViewSubImage(f,Ne);ct=re.viewport,ze===0&&(e.setRenderTargetTextures(b,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(b))}let le=w[ze];le===void 0&&(le=new Zt,le.layers.enable(ze),le.viewport=new At,w[ze]=le),le.matrix.fromArray(Ne.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ne.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ct.x,ct.y,ct.width,ct.height),ze===0&&(_.matrix.copy(le.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ge===!0&&_.cameras.push(le)}let Xe=r.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")){let ze=h.getDepthInformation(Fe[0]);ze&&ze.isValid&&ze.texture&&v.init(e,ze,r.renderState)}}for(let Fe=0;Fe<x.length;Fe++){let ge=y[Fe],Xe=x[Fe];ge!==null&&Xe!==void 0&&Xe.update(ge,fe,l||o)}Me&&Me(J,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Ve=new mp;Ve.setAnimationLoop(Le),this.setAnimationLoop=function(J){Me=J},this.dispose=function(){}}},$r=new oi,gy=new Et;function vy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,y=b.envMapRotation;x&&(m.envMap.value=x,$r.copy(y),$r.x*=-1,$r.y*=-1,$r.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler($r)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function xy(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,x){let y=x.program;n.uniformBlockBinding(b,y)}function l(b,x){let y=r[b.id];y===void 0&&(g(b),y=u(b),r[b.id]=y,b.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(b,A);let E=e.render.frame;s[b.id]!==E&&(f(b),s[b.id]=E)}function u(b){let x=h();b.__bindingPointIndex=x;let y=i.createBuffer(),A=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let x=r[b.id],y=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,S=y.length;E<S;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,_=R.length;w<_;w++){let C=R[w];if(d(C,E,w,A)===!0){let V=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],H=0;for(let X=0;X<k.length;X++){let q=k[X],pe=v(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,V+H,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,H),H+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,x,y,A){let E=b.value,S=x+"_"+y;if(A[S]===void 0)return typeof E=="number"||typeof E=="boolean"?A[S]=E:A[S]=E.clone(),!0;{let R=A[S];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[S]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(b){let x=b.uniforms,y=0,A=16;for(let S=0,R=x.length;S<R;S++){let w=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,C=w.length;_<C;_++){let V=w[_],k=Array.isArray(V.value)?V.value:[V.value];for(let H=0,X=k.length;H<X;H++){let q=k[H],pe=v(q),Q=y%A,ee=Q%pe.boundary,ie=Q+ee;y+=ee,ie!==0&&A-ie<pe.storage&&(y+=A-ie),V.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=pe.storage}}}let E=y%A;return E>0&&(y+=A-E),b.__size=y,b.__cache={},this}function v(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Jn=class{constructor(e={}){let{canvas:t=yg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this.toneMapping=vi,this.toneMappingExposure=1;let y=this,A=!1,E=0,S=0,R=null,w=-1,_=null,C=new At,V=new At,k=null,H=new et(0),X=0,q=t.width,pe=t.height,Q=1,ee=null,ie=null,Me=new At(0,0,q,pe),Le=new At(0,0,q,pe),Ve=!1,J=new Fo,fe=!1,Fe=!1,ge=new Et,Xe=new Et,ze=new I,Ne=new At,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function re(){return R===null?Q:1}let L=n;function Ke(M,U){return t.getContext(M,U)}try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",K,!1),L===null){let U="webgl2";if(L=Ke(U,M),L===null)throw Ke(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let xe,be,ye,ot,je,P,T,G,B,Y,j,_e,se,ae,He,Pe,ve,tt,nt,te,we,Ge,ht,O;function De(){xe=new Fb(L),xe.init(),Ge=new fy(L,xe),be=new Rb(L,xe,e,Ge),ye=new ly(L,xe),be.reverseDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),ot=new kb(L),je=new J1,P=new hy(L,xe,ye,je,be,Ge,ot),T=new Pb(y),G=new Db(y),B=new Wg(L),ht=new Tb(L,B),Y=new Nb(L,B,ot,ht),j=new zb(L,Y,B,ot),nt=new Ob(L,be,P),Pe=new Cb(je),_e=new K1(y,T,G,xe,be,ht,Pe),se=new vy(y,je),ae=new Q1,He=new ry(xe),tt=new Sb(y,T,G,ye,j,d,c),ve=new ay(y,j,be),O=new xy(L,ot,be,ye),te=new Ab(L,xe,ot),we=new Ub(L,xe,ot),ot.programs=_e.programs,y.capabilities=be,y.extensions=xe,y.properties=je,y.renderLists=ae,y.shadowMap=ve,y.state=ye,y.info=ot}De();let ne=new Fu(y,L);this.xr=ne,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=xe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=xe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(M){M!==void 0&&(Q=M,this.setSize(q,pe,!1))},this.getSize=function(M){return M.set(q,pe)},this.setSize=function(M,U,W=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=M,pe=U,t.width=Math.floor(M*Q),t.height=Math.floor(U*Q),W===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(q*Q,pe*Q).floor()},this.setDrawingBufferSize=function(M,U,W){q=M,pe=U,Q=W,t.width=Math.floor(M*W),t.height=Math.floor(U*W),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(Me)},this.setViewport=function(M,U,W,Z){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,U,W,Z),ye.viewport(C.copy(Me).multiplyScalar(Q).round())},this.getScissor=function(M){return M.copy(Le)},this.setScissor=function(M,U,W,Z){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,U,W,Z),ye.scissor(V.copy(Le).multiplyScalar(Q).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(M){ye.setScissorTest(Ve=M)},this.setOpaqueSort=function(M){ee=M},this.setTransparentSort=function(M){ie=M},this.getClearColor=function(M){return M.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(M=!0,U=!0,W=!0){let Z=0;if(M){let z=!1;if(R!==null){let Ce=R.texture.format;z=Ce===ph||Ce===dh||Ce===fh}if(z){let Ce=R.texture.type,Be=Ce===hr||Ce===is||Ce===Io||Ce===Gs||Ce===uh||Ce===hh,at=tt.getClearColor(),Ae=tt.getClearAlpha(),$e=at.r,lt=at.g,Qe=at.b;Be?(g[0]=$e,g[1]=lt,g[2]=Qe,g[3]=Ae,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=$e,v[1]=lt,v[2]=Qe,v[3]=Ae,L.clearBufferiv(L.COLOR,0,v))}else Z|=L.COLOR_BUFFER_BIT}U&&(Z|=L.DEPTH_BUFFER_BIT),W&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",K,!1),ae.dispose(),He.dispose(),je.dispose(),T.dispose(),G.dispose(),j.dispose(),ht.dispose(),O.dispose(),_e.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ie),ne.removeEventListener("sessionend",Ze),qe.stop()};function de(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=ot.autoReset,U=ve.enabled,W=ve.autoUpdate,Z=ve.needsUpdate,z=ve.type;De(),ot.autoReset=M,ve.enabled=U,ve.autoUpdate=W,ve.needsUpdate=Z,ve.type=z}function K(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Te(M){let U=M.target;U.removeEventListener("dispose",Te),$(U)}function $(M){he(M),je.remove(M)}function he(M){let U=je.get(M).programs;U!==void 0&&(U.forEach(function(W){_e.releaseProgram(W)}),M.isShaderMaterial&&_e.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,W,Z,z,Ce){U===null&&(U=ct);let Be=z.isMesh&&z.matrixWorld.determinant()<0,at=it(M,U,W,Z,z);ye.setMaterial(Z,Be);let Ae=W.index,$e=1;if(Z.wireframe===!0){if(Ae=Y.getWireframeAttribute(W),Ae===void 0)return;$e=2}let lt=W.drawRange,Qe=W.attributes.position,yt=lt.start*$e,Dt=(lt.start+lt.count)*$e;Ce!==null&&(yt=Math.max(yt,Ce.start*$e),Dt=Math.min(Dt,(Ce.start+Ce.count)*$e)),Ae!==null?(yt=Math.max(yt,0),Dt=Math.min(Dt,Ae.count)):Qe!=null&&(yt=Math.max(yt,0),Dt=Math.min(Dt,Qe.count));let Ft=Dt-yt;if(Ft<0||Ft===1/0)return;ht.setup(z,Z,at,W,Ae);let tn,zt=te;if(Ae!==null&&(tn=B.get(Ae),zt=we,zt.setIndex(tn)),z.isMesh)Z.wireframe===!0?(ye.setLineWidth(Z.wireframeLinewidth*re()),zt.setMode(L.LINES)):zt.setMode(L.TRIANGLES);else if(z.isLine){let pt=Z.linewidth;pt===void 0&&(pt=1),ye.setLineWidth(pt*re()),z.isLineSegments?zt.setMode(L.LINES):z.isLineLoop?zt.setMode(L.LINE_LOOP):zt.setMode(L.LINE_STRIP)}else z.isPoints?zt.setMode(L.POINTS):z.isSprite&&zt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)zt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))zt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let pt=z._multiDrawStarts,Tn=z._multiDrawCounts,Xt=z._multiDrawCount,ei=Ae?B.get(Ae).bytesPerElement:1,Mr=je.get(Z).currentProgram.getUniforms();for(let Gn=0;Gn<Xt;Gn++)Mr.setValue(L,"_gl_DrawID",Gn),zt.render(pt[Gn]/ei,Tn[Gn])}else if(z.isInstancedMesh)zt.renderInstances(yt,Ft,z.count);else if(W.isInstancedBufferGeometry){let pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tn=Math.min(W.instanceCount,pt);zt.renderInstances(yt,Ft,Tn)}else zt.render(yt,Ft)};function N(M,U,W){M.transparent===!0&&M.side===jt&&M.forceSinglePass===!1?(M.side=rn,M.needsUpdate=!0,Se(M,U,W),M.side=ri,M.needsUpdate=!0,Se(M,U,W),M.side=jt):Se(M,U,W)}this.compile=function(M,U,W=null){W===null&&(W=M),p=He.get(W),p.init(U),x.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),M!==W&&M.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let Z=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let Ce=z.material;if(Ce)if(Array.isArray(Ce))for(let Be=0;Be<Ce.length;Be++){let at=Ce[Be];N(at,W,z),Z.add(at)}else N(Ce,W,z),Z.add(Ce)}),x.pop(),p=null,Z},this.compileAsync=function(M,U,W=null){let Z=this.compile(M,U,W);return new Promise(z=>{function Ce(){if(Z.forEach(function(Be){je.get(Be).currentProgram.isReady()&&Z.delete(Be)}),Z.size===0){z(M);return}setTimeout(Ce,10)}xe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let oe=null;function ue(M){oe&&oe(M)}function Ie(){qe.stop()}function Ze(){qe.start()}let qe=new mp;qe.setAnimationLoop(ue),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(M){oe=M,ne.setAnimationLoop(M),M===null?qe.stop():qe.start()},ne.addEventListener("sessionstart",Ie),ne.addEventListener("sessionend",Ze),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,U,R),p=He.get(M,x.length),p.init(U),x.push(p),Xe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(Xe),Fe=this.localClippingEnabled,fe=Pe.init(this.clippingPlanes,Fe),m=ae.get(M,b.length),m.init(),b.push(m),ne.enabled===!0&&ne.isPresenting===!0){let Ce=y.xr.getDepthSensingMesh();Ce!==null&&dt(Ce,U,-1/0,y.sortObjects)}dt(M,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ee,ie),le=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,le&&tt.addToRenderList(m,M),this.info.render.frame++,fe===!0&&Pe.beginShadows();let W=p.state.shadowsArray;ve.render(W,M,U),fe===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,z=m.transmissive;if(p.setupLights(),U.isArrayCamera){let Ce=U.cameras;if(z.length>0)for(let Be=0,at=Ce.length;Be<at;Be++){let Ae=Ce[Be];me(Z,z,M,Ae)}le&&tt.render(M);for(let Be=0,at=Ce.length;Be<at;Be++){let Ae=Ce[Be];F(m,M,Ae,Ae.viewport)}}else z.length>0&&me(Z,z,M,U),le&&tt.render(M),F(m,M,U);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),M.isScene===!0&&M.onAfterRender(y,M,U),ht.resetDefaultState(),w=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],fe===!0&&Pe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function dt(M,U,W,Z){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||J.intersectsSprite(M)){Z&&Ne.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Xe);let Be=j.update(M),at=M.material;at.visible&&m.push(M,Be,at,W,Ne.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||J.intersectsObject(M))){let Be=j.update(M),at=M.material;if(Z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ne.copy(M.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Ne.copy(Be.boundingSphere.center)),Ne.applyMatrix4(M.matrixWorld).applyMatrix4(Xe)),Array.isArray(at)){let Ae=Be.groups;for(let $e=0,lt=Ae.length;$e<lt;$e++){let Qe=Ae[$e],yt=at[Qe.materialIndex];yt&&yt.visible&&m.push(M,Be,yt,W,Ne.z,Qe)}}else at.visible&&m.push(M,Be,at,W,Ne.z,null)}}let Ce=M.children;for(let Be=0,at=Ce.length;Be<at;Be++)dt(Ce[Be],U,W,Z)}function F(M,U,W,Z){let z=M.opaque,Ce=M.transmissive,Be=M.transparent;p.setupLightsView(W),fe===!0&&Pe.setGlobalState(y.clippingPlanes,W),Z&&ye.viewport(C.copy(Z)),z.length>0&&Re(z,U,W),Ce.length>0&&Re(Ce,U,W),Be.length>0&&Re(Be,U,W),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function me(M,U,W,Z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new on(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Cn:hr,minFilter:ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let Ce=p.state.transmissionRenderTarget[Z.id],Be=Z.viewport||C;Ce.setSize(Be.z,Be.w);let at=y.getRenderTarget();y.setRenderTarget(Ce),y.getClearColor(H),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),le&&tt.render(W);let Ae=y.toneMapping;y.toneMapping=vi;let $e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),fe===!0&&Pe.setGlobalState(y.clippingPlanes,Z),Re(M,W,Z),P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce),xe.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Qe=0,yt=U.length;Qe<yt;Qe++){let Dt=U[Qe],Ft=Dt.object,tn=Dt.geometry,zt=Dt.material,pt=Dt.group;if(zt.side===jt&&Ft.layers.test(Z.layers)){let Tn=zt.side;zt.side=rn,zt.needsUpdate=!0,Ue(Ft,W,Z,tn,zt,pt),zt.side=Tn,zt.needsUpdate=!0,lt=!0}}lt===!0&&(P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce))}y.setRenderTarget(at),y.setClearColor(H,X),$e!==void 0&&(Z.viewport=$e),y.toneMapping=Ae}function Re(M,U,W){let Z=U.isScene===!0?U.overrideMaterial:null;for(let z=0,Ce=M.length;z<Ce;z++){let Be=M[z],at=Be.object,Ae=Be.geometry,$e=Z===null?Be.material:Z,lt=Be.group;at.layers.test(W.layers)&&Ue(at,U,W,Ae,$e,lt)}}function Ue(M,U,W,Z,z,Ce){M.onBeforeRender(y,U,W,Z,z,Ce),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(y,U,W,Z,M,Ce),z.transparent===!0&&z.side===jt&&z.forceSinglePass===!1?(z.side=rn,z.needsUpdate=!0,y.renderBufferDirect(W,U,Z,z,M,Ce),z.side=ri,z.needsUpdate=!0,y.renderBufferDirect(W,U,Z,z,M,Ce),z.side=jt):y.renderBufferDirect(W,U,Z,z,M,Ce),M.onAfterRender(y,U,W,Z,z,Ce)}function Se(M,U,W){U.isScene!==!0&&(U=ct);let Z=je.get(M),z=p.state.lights,Ce=p.state.shadowsArray,Be=z.state.version,at=_e.getParameters(M,z.state,Ce,U,W),Ae=_e.getProgramCacheKey(at),$e=Z.programs;Z.environment=M.isMeshStandardMaterial?U.environment:null,Z.fog=U.fog,Z.envMap=(M.isMeshStandardMaterial?G:T).get(M.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,$e===void 0&&(M.addEventListener("dispose",Te),$e=new Map,Z.programs=$e);let lt=$e.get(Ae);if(lt!==void 0){if(Z.currentProgram===lt&&Z.lightsStateVersion===Be)return Oe(M,at),lt}else at.uniforms=_e.getUniforms(M),M.onBeforeCompile(at,y),lt=_e.acquireProgram(at,Ae),$e.set(Ae,lt),Z.uniforms=at.uniforms;let Qe=Z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Qe.clippingPlanes=Pe.uniform),Oe(M,at),Z.needsLights=Ye(M),Z.lightsStateVersion=Be,Z.needsLights&&(Qe.ambientLightColor.value=z.state.ambient,Qe.lightProbe.value=z.state.probe,Qe.directionalLights.value=z.state.directional,Qe.directionalLightShadows.value=z.state.directionalShadow,Qe.spotLights.value=z.state.spot,Qe.spotLightShadows.value=z.state.spotShadow,Qe.rectAreaLights.value=z.state.rectArea,Qe.ltc_1.value=z.state.rectAreaLTC1,Qe.ltc_2.value=z.state.rectAreaLTC2,Qe.pointLights.value=z.state.point,Qe.pointLightShadows.value=z.state.pointShadow,Qe.hemisphereLights.value=z.state.hemi,Qe.directionalShadowMap.value=z.state.directionalShadowMap,Qe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Qe.spotShadowMap.value=z.state.spotShadowMap,Qe.spotLightMatrix.value=z.state.spotLightMatrix,Qe.spotLightMap.value=z.state.spotLightMap,Qe.pointShadowMap.value=z.state.pointShadowMap,Qe.pointShadowMatrix.value=z.state.pointShadowMatrix),Z.currentProgram=lt,Z.uniformsList=null,lt}function ke(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=zs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Oe(M,U){let W=je.get(M);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function it(M,U,W,Z,z){U.isScene!==!0&&(U=ct),P.resetTextureUnits();let Ce=U.fog,Be=Z.isMeshStandardMaterial?U.environment:null,at=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:zn,Ae=(Z.isMeshStandardMaterial?G:T).get(Z.envMap||Be),$e=Z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,lt=!!W.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Qe=!!W.morphAttributes.position,yt=!!W.morphAttributes.normal,Dt=!!W.morphAttributes.color,Ft=vi;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=y.toneMapping);let tn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,zt=tn!==void 0?tn.length:0,pt=je.get(Z),Tn=p.state.lights;if(fe===!0&&(Fe===!0||M!==_)){let Ln=M===_&&Z.id===w;Pe.setState(Z,M,Ln)}let Xt=!1;Z.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Tn.state.version||pt.outputColorSpace!==at||z.isBatchedMesh&&pt.batching===!1||!z.isBatchedMesh&&pt.batching===!0||z.isBatchedMesh&&pt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&pt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&pt.instancing===!1||!z.isInstancedMesh&&pt.instancing===!0||z.isSkinnedMesh&&pt.skinning===!1||!z.isSkinnedMesh&&pt.skinning===!0||z.isInstancedMesh&&pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&pt.instancingMorph===!1&&z.morphTexture!==null||pt.envMap!==Ae||Z.fog===!0&&pt.fog!==Ce||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Pe.numPlanes||pt.numIntersection!==Pe.numIntersection)||pt.vertexAlphas!==$e||pt.vertexTangents!==lt||pt.morphTargets!==Qe||pt.morphNormals!==yt||pt.morphColors!==Dt||pt.toneMapping!==Ft||pt.morphTargetsCount!==zt)&&(Xt=!0):(Xt=!0,pt.__version=Z.version);let ei=pt.currentProgram;Xt===!0&&(ei=Se(Z,U,z));let Mr=!1,Gn=!1,Er=!1,Kt=ei.getUniforms(),jn=pt.uniforms;if(ye.useProgram(ei.program)&&(Mr=!0,Gn=!0,Er=!0),Z.id!==w&&(w=Z.id,Gn=!0),Mr||_!==M){ye.buffers.depth.getReversed()?(ge.copy(M.projectionMatrix),_g(ge),Mg(ge),Kt.setValue(L,"projectionMatrix",ge)):Kt.setValue(L,"projectionMatrix",M.projectionMatrix),Kt.setValue(L,"viewMatrix",M.matrixWorldInverse);let Ee=Kt.map.cameraPosition;Ee!==void 0&&Ee.setValue(L,ze.setFromMatrixPosition(M.matrixWorld)),be.logarithmicDepthBuffer&&Kt.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Kt.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,Gn=!0,Er=!0)}if(z.isSkinnedMesh){Kt.setOptional(L,z,"bindMatrix"),Kt.setOptional(L,z,"bindMatrixInverse");let Ln=z.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Kt.setValue(L,"boneTexture",Ln.boneTexture,P))}z.isBatchedMesh&&(Kt.setOptional(L,z,"batchingTexture"),Kt.setValue(L,"batchingTexture",z._matricesTexture,P),Kt.setOptional(L,z,"batchingIdTexture"),Kt.setValue(L,"batchingIdTexture",z._indirectTexture,P),Kt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Kt.setValue(L,"batchingColorTexture",z._colorsTexture,P));let Sr=W.morphAttributes;if((Sr.position!==void 0||Sr.normal!==void 0||Sr.color!==void 0)&&nt.update(z,W,ei),(Gn||pt.receiveShadow!==z.receiveShadow)&&(pt.receiveShadow=z.receiveShadow,Kt.setValue(L,"receiveShadow",z.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(jn.envMap.value=Ae,jn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&U.environment!==null&&(jn.envMapIntensity.value=U.environmentIntensity),Gn&&(Kt.setValue(L,"toneMappingExposure",y.toneMappingExposure),pt.needsLights&&rt(jn,Er),Ce&&Z.fog===!0&&se.refreshFogUniforms(jn,Ce),se.refreshMaterialUniforms(jn,Z,Q,pe,p.state.transmissionRenderTarget[M.id]),zs.upload(L,ke(pt),jn,P)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(zs.upload(L,ke(pt),jn,P),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Kt.setValue(L,"center",z.center),Kt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Kt.setValue(L,"normalMatrix",z.normalMatrix),Kt.setValue(L,"modelMatrix",z.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Ln=Z.uniformsGroups;for(let Ee=0,Je=Ln.length;Ee<Je;Ee++){let gt=Ln[Ee];O.update(gt,ei),O.bind(gt,ei)}}return ei}function rt(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Ye(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(M,U,W){je.get(M.texture).__webglTexture=U,je.get(M.depthTexture).__webglTexture=W;let Z=je.get(M);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=W===void 0,Z.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){let W=je.get(M);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,W=0){R=M,E=U,S=W;let Z=!0,z=null,Ce=!1,Be=!1;if(M){let Ae=je.get(M);if(Ae.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(M);else if(Ae.__hasExternalTextures)P.rebindTextures(M,je.get(M.texture).__webglTexture,je.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qe=M.depthTexture;if(Ae.__boundDepthTexture!==Qe){if(Qe!==null&&je.has(Qe)&&(M.width!==Qe.image.width||M.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(M)}}let $e=M.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Be=!0);let lt=je.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(lt[U])?z=lt[U][W]:z=lt[U],Ce=!0):M.samples>0&&P.useMultisampledRTT(M)===!1?z=je.get(M).__webglMultisampledFramebuffer:Array.isArray(lt)?z=lt[W]:z=lt,C.copy(M.viewport),V.copy(M.scissor),k=M.scissorTest}else C.copy(Me).multiplyScalar(Q).floor(),V.copy(Le).multiplyScalar(Q).floor(),k=Ve;if(ye.bindFramebuffer(L.FRAMEBUFFER,z)&&Z&&ye.drawBuffers(M,z),ye.viewport(C),ye.scissor(V),ye.setScissorTest(k),Ce){let Ae=je.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ae.__webglTexture,W)}else if(Be){let Ae=je.get(M.texture),$e=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.__webglTexture,W||0,$e)}w=-1},this.readRenderTargetPixels=function(M,U,W,Z,z,Ce,Be){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=je.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Be!==void 0&&(at=at[Be]),at){ye.bindFramebuffer(L.FRAMEBUFFER,at);try{let Ae=M.texture,$e=Ae.format,lt=Ae.type;if(!be.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-Z&&W>=0&&W<=M.height-z&&L.readPixels(U,W,Z,z,Ge.convert($e),Ge.convert(lt),Ce)}finally{let Ae=R!==null?je.get(R).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(M,U,W,Z,z,Ce,Be){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=je.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Be!==void 0&&(at=at[Be]),at){let Ae=M.texture,$e=Ae.format,lt=Ae.type;if(!be.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-Z&&W>=0&&W<=M.height-z){ye.bindFramebuffer(L.FRAMEBUFFER,at);let Qe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.bufferData(L.PIXEL_PACK_BUFFER,Ce.byteLength,L.STREAM_READ),L.readPixels(U,W,Z,z,Ge.convert($e),Ge.convert(lt),0);let yt=R!==null?je.get(R).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,yt);let Dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wg(L,Dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ce),L.deleteBuffer(Qe),L.deleteSync(Dt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,W=0){M.isTexture!==!0&&(Mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);let Z=Math.pow(2,-W),z=Math.floor(M.image.width*Z),Ce=Math.floor(M.image.height*Z),Be=U!==null?U.x:0,at=U!==null?U.y:0;P.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Be,at,z,Ce),ye.unbindTexture()},this.copyTextureToTexture=function(M,U,W=null,Z=null,z=0){M.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,M=arguments[1],U=arguments[2],z=arguments[3]||0,W=null);let Ce,Be,at,Ae,$e,lt,Qe,yt,Dt,Ft=M.isCompressedTexture?M.mipmaps[z]:M.image;W!==null?(Ce=W.max.x-W.min.x,Be=W.max.y-W.min.y,at=W.isBox3?W.max.z-W.min.z:1,Ae=W.min.x,$e=W.min.y,lt=W.isBox3?W.min.z:0):(Ce=Ft.width,Be=Ft.height,at=Ft.depth||1,Ae=0,$e=0,lt=0),Z!==null?(Qe=Z.x,yt=Z.y,Dt=Z.z):(Qe=0,yt=0,Dt=0);let tn=Ge.convert(U.format),zt=Ge.convert(U.type),pt;U.isData3DTexture?(P.setTexture3D(U,0),pt=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),pt=L.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),pt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let Tn=L.getParameter(L.UNPACK_ROW_LENGTH),Xt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ei=L.getParameter(L.UNPACK_SKIP_PIXELS),Mr=L.getParameter(L.UNPACK_SKIP_ROWS),Gn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ft.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ft.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ae),L.pixelStorei(L.UNPACK_SKIP_ROWS,$e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,lt);let Er=M.isDataArrayTexture||M.isData3DTexture,Kt=U.isDataArrayTexture||U.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let jn=je.get(M),Sr=je.get(U),Ln=je.get(jn.__renderTarget),Ee=je.get(Sr.__renderTarget);ye.bindFramebuffer(L.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Je=0;Je<at;Je++)Er&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.get(M).__webglTexture,z,lt+Je),M.isDepthTexture?(Kt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.get(U).__webglTexture,z,Dt+Je),L.blitFramebuffer(Ae,$e,Ce,Be,Qe,yt,Ce,Be,L.DEPTH_BUFFER_BIT,L.NEAREST)):Kt?L.copyTexSubImage3D(pt,z,Qe,yt,Dt+Je,Ae,$e,Ce,Be):L.copyTexSubImage2D(pt,z,Qe,yt,Dt+Je,Ae,$e,Ce,Be);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Kt?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(pt,z,Qe,yt,Dt,Ce,Be,at,tn,zt,Ft.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(pt,z,Qe,yt,Dt,Ce,Be,at,tn,Ft.data):L.texSubImage3D(pt,z,Qe,yt,Dt,Ce,Be,at,tn,zt,Ft):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,z,Qe,yt,Ce,Be,tn,zt,Ft.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,z,Qe,yt,Ft.width,Ft.height,tn,Ft.data):L.texSubImage2D(L.TEXTURE_2D,z,Qe,yt,Ce,Be,tn,zt,Ft);L.pixelStorei(L.UNPACK_ROW_LENGTH,Tn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ei),L.pixelStorei(L.UNPACK_SKIP_ROWS,Mr),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gn),z===0&&U.generateMipmaps&&L.generateMipmap(pt),ye.unbindTexture()},this.copyTextureToTexture3D=function(M,U,W=null,Z=null,z=0){return M.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,Z=arguments[1]||null,M=arguments[2],U=arguments[3],z=arguments[4]||0),Mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,W,Z,z)},this.initRenderTarget=function(M){je.get(M).__webglFramebuffer===void 0&&P.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?P.setTextureCube(M,0):M.isData3DTexture?P.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?P.setTexture2DArray(M,0):P.setTexture2D(M,0),ye.unbindTexture()},this.resetState=function(){E=0,S=0,R=null,ye.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};var mn=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new I,ko=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Rd=new I,Cd=new At,Pd=new At,by=new I,Id=new Et,Ra=new I,Al=new si,Ld=new Et,Rl=new rs,ec=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=If,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(r),e.ray.intersectsSphere(Al)!==!1&&(Ld.copy(r).invert(),Rl.copy(e.ray).applyMatrix4(Ld),!(this.boundingBox!==null&&Rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===If?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Cd.fromBufferAttribute(r.attributes.skinIndex,e),Pd.fromBufferAttribute(r.attributes.skinWeight,e),Rd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Pd.getComponent(s);if(o!==0){let a=Cd.getComponent(s);Id.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(by.copy(Rd).applyMatrix4(Id),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Oo=class extends cn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ur=class extends Rn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Un,u=Un,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dd=new Et,yy=new Et,tc=class i{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:yy;Dd.multiplyMatrices(a,t[s]),Dd.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ur(t,e,e,gi,Fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Oo),this.bones.push(o),this.boneInverses.push(new Et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Gi=class extends xt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new Et,Fd=new Et,Ca=[],Nd=new hn,wy=new Et,bo=new We,yo=new si,Ui=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,wy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Nd.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(Nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),yo.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Is),Fd.multiplyMatrices(n,Is),bo.matrixWorld=Fd,bo.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){let c=Ca[o];c.instanceId=s,c.object=this,t.push(c)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(r*this.count),r,this.count,Ko,Fi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ss=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new I,ic=new I,Ud=new Et,wo=new rs,Pa=new si,Cl=new I,kd=new I,Ks=class extends cn{constructor(e=new Rt,t=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)nc.fromBufferAttribute(t,r-1),ic.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Pa.radius+=s,e.ray.intersectsSphere(Pa)===!1)return;Ud.copy(r).invert(),wo.copy(e.ray).applyMatrix4(Ud);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=u.getX(v),b=u.getX(v+1),x=Ia(this,e,wo,c,p,b);x&&t.push(x)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),p=Ia(this,e,wo,c,v,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=Ia(this,e,wo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Ia(this,e,wo,c,g-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ia(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(nc.fromBufferAttribute(o,r),ic.fromBufferAttribute(o,s),t.distanceSqToSegment(nc,ic,Cl,kd)>n)return;Cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cl);if(!(c<e.near||c>e.far))return{distance:c,point:kd.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Od=new I,zd=new I,os=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Od.fromBufferAttribute(t,r),zd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Od.distanceTo(zd);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rc=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},as=class extends Yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bd=new Et,Nu=new rs,La=new si,Da=new I,On=class extends cn{constructor(e=new Rt,t=new as){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),La.radius+=s,e.ray.intersectsSphere(La)===!1)return;Bd.copy(r).invert(),Nu.copy(e.ray).applyMatrix4(Bd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);Da.fromBufferAttribute(h,m),Hd(Da,m,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Da.fromBufferAttribute(h,g),Hd(Da,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Hd(i,e,t,n,r,s,o){let a=Nu.distanceSqToPoint(i);if(a<t){let c=new I;Nu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zn=class extends Rn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ce:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,r=[],s=[],o=[],a=new I,c=new Et;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(bn(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(bn(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zo=class extends yi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ce){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uu=class extends zo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Fa=new I,Pl=new yh,Il=new yh,Ll=new yh,wi=class extends yi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Fa.subVectors(r[0],r[1]).add(r[0]),l=Fa);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Fa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Pl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Il.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Ll.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Il.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ll.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Pl.calc(c),Il.calc(c),Ll.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function _y(i,e){let t=1-i;return t*t*e}function My(i,e){return 2*(1-i)*i*e}function Ey(i,e){return i*i*e}function Ro(i,e,t,n){return _y(i,e)+My(i,t)+Ey(i,n)}function Sy(i,e){let t=1-i;return t*t*t*e}function Ty(i,e){let t=1-i;return 3*t*t*i*e}function Ay(i,e){return 3*(1-i)*i*i*e}function Ry(i,e){return i*i*i*e}function Co(i,e,t,n,r){return Sy(i,e)+Ty(i,t)+Ay(i,n)+Ry(i,r)}var sc=class extends yi{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,r.x,s.x,o.x,a.x),Co(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ku=class extends yi{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,r.x,s.x,o.x,a.x),Co(e,r.y,s.y,o.y,a.y),Co(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends yi{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ou=class extends yi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends yi{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ro(e,r.x,s.x,o.x),Ro(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends yi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ro(e,r.x,s.x,o.x),Ro(e,r.y,s.y,o.y),Ro(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Vd(a,c.x,l.x,u.x,h.x),Vd(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ce().fromArray(r))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:wi,CubicBezierCurve:sc,CubicBezierCurve3:ku,EllipseCurve:zo,LineCurve:oc,LineCurve3:Ou,QuadraticBezierCurve:ac,QuadraticBezierCurve3:cc,SplineCurve:lc}),zu=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new uc[r.type]().fromJSON(r))}return this}},Bo=class extends zu{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oc(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ac(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new sc(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new lc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new zo(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ho=class i extends Rt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=bn(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new I,f=new ce,d=new I,g=new I,v=new I,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=t;b++){let x=n+b*u*r,y=Math.sin(x),A=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*A,o.push(h.x,h.y,h.z),f.x=b/t,f.y=E/(e.length-1),a.push(f.x,f.y);let S=c[3*E+0]*y,R=c[3*E+1],w=c[3*E+0]*A;l.push(S,R,w)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let y=x+b*e.length,A=y,E=y+e.length,S=y+e.length+1,R=y+1;s.push(A,E,R),s.push(S,R,E)}this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("uv",new vt(a,2)),this.setAttribute("normal",new vt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},hc=class i extends Ho{constructor(e=1,t=1,n=4,r=8){let s=new Bo;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},fr=class i extends Rt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new I,u=new ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wi=class i extends Rt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,v=[],m=n/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(d,2));function b(){let y=new I,A=new I,E=0,S=(t-e)/n;for(let R=0;R<=s;R++){let w=[],_=R/s,C=_*(t-e)+e;for(let V=0;V<=r;V++){let k=V/r,H=k*c+a,X=Math.sin(H),q=Math.cos(H);A.x=C*X,A.y=-_*n+m,A.z=C*q,h.push(A.x,A.y,A.z),y.set(X,S,q).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-_),w.push(g++)}v.push(w)}for(let R=0;R<r;R++)for(let w=0;w<s;w++){let _=v[w][R],C=v[w+1][R],V=v[w+1][R+1],k=v[w][R+1];(e>0||w!==0)&&(u.push(_,C,k),E+=3),(t>0||w!==s-1)&&(u.push(C,V,k),E+=3)}l.addGroup(p,E,0),p+=E}function x(y){let A=g,E=new ce,S=new I,R=0,w=y===!0?e:t,_=y===!0?1:-1;for(let V=1;V<=r;V++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let C=g;for(let V=0;V<=r;V++){let H=V/r*c+a,X=Math.cos(H),q=Math.sin(H);S.x=w*q,S.y=m*_,S.z=w*X,h.push(S.x,S.y,S.z),f.push(0,_,0),E.x=X*.5+.5,E.y=q*.5*_+.5,d.push(E.x,E.y),g++}for(let V=0;V<r;V++){let k=A+V,H=C+V;y===!0?u.push(H,H+1,k):u.push(H+1,H,k),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bu=class i extends Rt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new I,y=new I,A=new I;for(let E=0;E<t.length;E+=3)d(t[E+0],x),d(t[E+1],y),d(t[E+2],A),c(x,y,A,b)}function c(b,x,y,A){let E=A+1,S=[];for(let R=0;R<=E;R++){S[R]=[];let w=b.clone().lerp(y,R/E),_=x.clone().lerp(y,R/E),C=E-R;for(let V=0;V<=C;V++)V===0&&R===E?S[R][V]=w:S[R][V]=w.clone().lerp(_,V/C)}for(let R=0;R<E;R++)for(let w=0;w<2*(E-R)-1;w++){let _=Math.floor(w/2);w%2===0?(f(S[R][_+1]),f(S[R+1][_]),f(S[R][_])):(f(S[R][_+1]),f(S[R+1][_+1]),f(S[R+1][_]))}}function l(b){let x=new I;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(b),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){let b=new I;for(let x=0;x<s.length;x+=3){b.x=s[x+0],b.y=s[x+1],b.z=s[x+2];let y=m(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(y,1-A)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let x=o[b+0],y=o[b+2],A=o[b+4],E=Math.max(x,y,A),S=Math.min(x,y,A);E>.9&&S<.1&&(x<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,x){let y=b*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let b=new I,x=new I,y=new I,A=new I,E=new ce,S=new ce,R=new ce;for(let w=0,_=0;w<s.length;w+=9,_+=6){b.set(s[w+0],s[w+1],s[w+2]),x.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),E.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),A.copy(b).add(x).add(y).divideScalar(3);let C=m(A);v(E,_+0,b,C),v(S,_+2,x,C),v(R,_+4,y,C)}}function v(b,x,y,A){A<0&&b.x===1&&(o[x]=b.x-1),y.x===0&&y.z===0&&(o[x]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Na=new I,Ua=new I,Dl=new I,ka=new Hi,Vo=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(ks*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:v,b:m,c:p}=ka;if(v.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),ka.getNormal(Dl),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){let x=(b+1)%3,y=h[b],A=h[x],E=ka[u[b]],S=ka[u[x]],R=`${y}_${A}`,w=`${A}_${y}`;w in f&&f[w]?(Dl.dot(f[w].normal)<=s&&(d.push(E.x,E.y,E.z),d.push(S.x,S.y,S.z)),f[w]=null):R in f||(f[R]={index0:l[b],index1:l[x],normal:Dl.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];Na.fromBufferAttribute(a,v),Ua.fromBufferAttribute(a,m),d.push(Na.x,Na.y,Na.z),d.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new vt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Js=class extends Bo{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Bo().fromJSON(r))}return this}},Cy={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=yp(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,d;if(n&&(s=Fy(i,e,s,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let g=t;g<r;g+=t)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Go(s,o,t,a,c,d,0),o}};function yp(i,e,t,n,r){let s,o;if(r===Xy(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Gd(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Gd(s,i[s],i[s+1],o);return o&&Sc(o,o.next)&&(Xo(o),o=o.next),o}function cs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sc(t,t.next)||un(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Go(i,e,t,n,r,s,o){if(!i)return;!o&&s&&zy(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Iy(i,n,r,s):Py(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Xo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ly(cs(i),e,t),Go(i,e,t,n,r,s,2)):o===2&&Dy(i,e,t,n,r,s):Go(cs(i),e,t,n,r,s,1);break}}}function Py(i){let e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Fs(r,a,s,c,o,l,g.x,g.y)&&un(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Iy(i,e,t,n){let r=i.prev,s=i,o=i.next;if(un(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=Hu(d,g,e,t,n),b=Hu(v,m,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Fs(a,u,c,h,l,f,x.x,x.y)&&un(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Fs(a,u,c,h,l,f,y.x,y.y)&&un(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Fs(a,u,c,h,l,f,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Fs(a,u,c,h,l,f,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ly(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Sc(r,s)&&wp(r,n,n.next,s)&&Wo(r,s)&&Wo(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Xo(n),Xo(n.next),n=i=s),n=n.next}while(n!==i);return cs(n)}function Dy(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vy(o,a)){let c=_p(o,a);o=cs(o,o.next),c=cs(c,c.next),Go(o,e,t,n,r,s,0),Go(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Fy(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=yp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(Hy(l));for(r.sort(Ny),s=0;s<r.length;s++)t=Uy(r[s],t);return t}function Ny(i,e){return i.x-e.x}function Uy(i,e){let t=ky(i,e);if(!t)return e;let n=_p(t,i);return cs(n,n.next),cs(t,t.next)}function ky(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&Fs(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),Wo(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&Oy(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function Oy(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function zy(i,e,t,n){let r=i;do r.z===0&&(r.z=Hu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,By(r)}function By(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function Hu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fs(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Vy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gy(i,e)&&(Wo(i,e)&&Wo(e,i)&&Wy(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||Sc(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sc(i,e){return i.x===e.x&&i.y===e.y}function wp(i,e,t,n){let r=za(un(i,e,t)),s=za(un(i,e,n)),o=za(un(t,n,i)),a=za(un(t,n,e));return!!(r!==s&&o!==a||r===0&&Oa(i,t,e)||s===0&&Oa(i,n,e)||o===0&&Oa(t,i,n)||a===0&&Oa(t,e,n))}function Oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function Gy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wo(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function Wy(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _p(i,e){let t=new Vu(i.i,i.x,i.y),n=new Vu(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Gd(i,e,t,n){let r=new Vu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xy(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Fr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Wd(e),Xd(n,e);let o=e.length;t.forEach(Wd);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Xd(n,t[c]);let a=Cy.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Wd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fc=class i extends Rt{constructor(e=new Js([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:qy,x,y=!1,A,E,S,R;p&&(x=p.getSpacedPoints(u),y=!0,f=!1,A=p.computeFrenetFrames(u,!1),E=new I,S=new I,R=new I),f||(m=0,d=0,g=0,v=0);let w=a.extractPoints(l),_=w.shape,C=w.holes;if(!Fr.isClockWise(_)){_=_.reverse();for(let le=0,re=C.length;le<re;le++){let L=C[le];Fr.isClockWise(L)&&(C[le]=L.reverse())}}let k=Fr.triangulateShape(_,C),H=_;for(let le=0,re=C.length;le<re;le++){let L=C[le];_=_.concat(L)}function X(le,re,L){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(re,L)}let q=_.length,pe=k.length;function Q(le,re,L){let Ke,xe,be,ye=le.x-re.x,ot=le.y-re.y,je=L.x-le.x,P=L.y-le.y,T=ye*ye+ot*ot,G=ye*P-ot*je;if(Math.abs(G)>Number.EPSILON){let B=Math.sqrt(T),Y=Math.sqrt(je*je+P*P),j=re.x-ot/B,_e=re.y+ye/B,se=L.x-P/Y,ae=L.y+je/Y,He=((se-j)*P-(ae-_e)*je)/(ye*P-ot*je);Ke=j+ye*He-le.x,xe=_e+ot*He-le.y;let Pe=Ke*Ke+xe*xe;if(Pe<=2)return new ce(Ke,xe);be=Math.sqrt(Pe/2)}else{let B=!1;ye>Number.EPSILON?je>Number.EPSILON&&(B=!0):ye<-Number.EPSILON?je<-Number.EPSILON&&(B=!0):Math.sign(ot)===Math.sign(P)&&(B=!0),B?(Ke=-ot,xe=ye,be=Math.sqrt(T)):(Ke=ye,xe=ot,be=Math.sqrt(T/2))}return new ce(Ke/be,xe/be)}let ee=[];for(let le=0,re=H.length,L=re-1,Ke=le+1;le<re;le++,L++,Ke++)L===re&&(L=0),Ke===re&&(Ke=0),ee[le]=Q(H[le],H[L],H[Ke]);let ie=[],Me,Le=ee.concat();for(let le=0,re=C.length;le<re;le++){let L=C[le];Me=[];for(let Ke=0,xe=L.length,be=xe-1,ye=Ke+1;Ke<xe;Ke++,be++,ye++)be===xe&&(be=0),ye===xe&&(ye=0),Me[Ke]=Q(L[Ke],L[be],L[ye]);ie.push(Me),Le=Le.concat(Me)}for(let le=0;le<m;le++){let re=le/m,L=d*Math.cos(re*Math.PI/2),Ke=g*Math.sin(re*Math.PI/2)+v;for(let xe=0,be=H.length;xe<be;xe++){let ye=X(H[xe],ee[xe],Ke);ge(ye.x,ye.y,-L)}for(let xe=0,be=C.length;xe<be;xe++){let ye=C[xe];Me=ie[xe];for(let ot=0,je=ye.length;ot<je;ot++){let P=X(ye[ot],Me[ot],Ke);ge(P.x,P.y,-L)}}}let Ve=g+v;for(let le=0;le<q;le++){let re=f?X(_[le],Le[le],Ve):_[le];y?(S.copy(A.normals[0]).multiplyScalar(re.x),E.copy(A.binormals[0]).multiplyScalar(re.y),R.copy(x[0]).add(S).add(E),ge(R.x,R.y,R.z)):ge(re.x,re.y,0)}for(let le=1;le<=u;le++)for(let re=0;re<q;re++){let L=f?X(_[re],Le[re],Ve):_[re];y?(S.copy(A.normals[le]).multiplyScalar(L.x),E.copy(A.binormals[le]).multiplyScalar(L.y),R.copy(x[le]).add(S).add(E),ge(R.x,R.y,R.z)):ge(L.x,L.y,h/u*le)}for(let le=m-1;le>=0;le--){let re=le/m,L=d*Math.cos(re*Math.PI/2),Ke=g*Math.sin(re*Math.PI/2)+v;for(let xe=0,be=H.length;xe<be;xe++){let ye=X(H[xe],ee[xe],Ke);ge(ye.x,ye.y,h+L)}for(let xe=0,be=C.length;xe<be;xe++){let ye=C[xe];Me=ie[xe];for(let ot=0,je=ye.length;ot<je;ot++){let P=X(ye[ot],Me[ot],Ke);y?ge(P.x,P.y+x[u-1].y,x[u-1].x+L):ge(P.x,P.y,h+L)}}}J(),fe();function J(){let le=r.length/3;if(f){let re=0,L=q*re;for(let Ke=0;Ke<pe;Ke++){let xe=k[Ke];Xe(xe[2]+L,xe[1]+L,xe[0]+L)}re=u+m*2,L=q*re;for(let Ke=0;Ke<pe;Ke++){let xe=k[Ke];Xe(xe[0]+L,xe[1]+L,xe[2]+L)}}else{for(let re=0;re<pe;re++){let L=k[re];Xe(L[2],L[1],L[0])}for(let re=0;re<pe;re++){let L=k[re];Xe(L[0]+q*u,L[1]+q*u,L[2]+q*u)}}n.addGroup(le,r.length/3-le,0)}function fe(){let le=r.length/3,re=0;Fe(H,re),re+=H.length;for(let L=0,Ke=C.length;L<Ke;L++){let xe=C[L];Fe(xe,re),re+=xe.length}n.addGroup(le,r.length/3-le,1)}function Fe(le,re){let L=le.length;for(;--L>=0;){let Ke=L,xe=L-1;xe<0&&(xe=le.length-1);for(let be=0,ye=u+m*2;be<ye;be++){let ot=q*be,je=q*(be+1),P=re+Ke+ot,T=re+xe+ot,G=re+xe+je,B=re+Ke+je;ze(P,T,G,B)}}}function ge(le,re,L){c.push(le),c.push(re),c.push(L)}function Xe(le,re,L){Ne(le),Ne(re),Ne(L);let Ke=r.length/3,xe=b.generateTopUV(n,r,Ke-3,Ke-2,Ke-1);ct(xe[0]),ct(xe[1]),ct(xe[2])}function ze(le,re,L,Ke){Ne(le),Ne(re),Ne(Ke),Ne(re),Ne(L),Ne(Ke);let xe=r.length/3,be=b.generateSideWallUV(n,r,xe-6,xe-3,xe-2,xe-1);ct(be[0]),ct(be[1]),ct(be[3]),ct(be[1]),ct(be[2]),ct(be[3])}function Ne(le){r.push(c[le*3+0]),r.push(c[le*3+1]),r.push(c[le*3+2])}function ct(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jy(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new uc[r.type]().fromJSON(r)),new i(n,e.options)}},qy={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new ce(s,o),new ce(a,c),new ce(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ce(o,1-c),new ce(l,1-h),new ce(f,1-g),new ce(v,1-p)]:[new ce(a,1-c),new ce(u,1-h),new ce(d,1-g),new ce(m,1-p)]}};function jy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dc=class i extends Bu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pc=class i extends Rt{constructor(e=new Js([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(s,3)),this.setAttribute("uv",new vt(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Fr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Fr.isClockWise(b)===!0&&(g[m]=b.reverse())}let v=Fr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];r.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=v.length;m<p;m++){let b=v[m],x=b[0]+h,y=b[1]+h,A=b[2]+h;n.push(x,y,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Yy(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function Yy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Xi=class i extends Rt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new I,f=new I,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let b=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let E=A/t;h.x=-e*Math.cos(r+E*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+E*s)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(E+y,1-x),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let x=u[p][b+1],y=u[p][b],A=u[p+1][b],E=u[p+1][b+1];(p!==0||o>0)&&d.push(x,y,E),(p!==n-1||c<Math.PI)&&d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qi=class i extends Rt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new I,h=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let v=g/r*s,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,b=(r+1)*d+g;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zs=class i extends Rt{constructor(e=new cc(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new ce,u=new I,h=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(d,2));function v(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),b(),p()}function m(x){u=e.getPointAt(x/t,u);let y=o.normals[x],A=o.binormals[x];for(let E=0;E<=r;E++){let S=E/r*Math.PI*2,R=Math.sin(S),w=-Math.cos(S);c.x=w*y.x+R*A.x,c.y=w*y.y+R*A.y,c.z=w*y.z+R*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){let A=(r+1)*(x-1)+(y-1),E=(r+1)*x+(y-1),S=(r+1)*x+y,R=(r+1)*(x-1)+y;g.push(A,E,R),g.push(E,S,R)}}function b(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)l.x=x/t,l.y=y/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new uc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Sn=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ai=class extends Sn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qo=class extends Yn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ba(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ky(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jy(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function qd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function Mp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var kr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends kr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Df:s=e,a=2*t-n;break;case Ff:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Df:o=e,c=2*n-t;break;case Ff:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let A=0;A!==a;++A)s[A]=p*o[u+A]+b*o[l+A]+x*o[c+A]+y*o[h+A];return s}},Wu=class extends kr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Xu=class extends kr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return el}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Ky(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===el,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=qs;var Or=class extends _i{constructor(e,t,n){super(e,t,n)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Xs;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends _i{};mc.prototype.ValueTypeName="color";var dr=class extends _i{};dr.prototype.ValueTypeName="number";var qu=class extends kr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(s,0,o,l-a,o,l,c);return s}},pr=class extends _i{InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends _i{constructor(e,t,n){super(e,t,n)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Xs;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends _i{};mr.prototype.ValueTypeName="vector";var gc=class{constructor(e="",t=-1,n=[],r=Ym){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=xi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Qy(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(_i.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=Jy(c);c=qd(c,1,u),l=qd(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new dr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,v){if(d.length!==0){let m=[],p=[];Mp(d,m,p,g),m.length!==0&&v.push(new h(f,m,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){let x=f[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}r.push(new dr(".morphTargetInfluence["+v+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(mr,d+".position",f,"pos",r),n(pr,d+".quaternion",f,"rot",r),n(mr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Zy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return dr;case"vector":case"vector2":case"vector3":case"vector4":return mr;case"color":return mc;case"quaternion":return pr;case"bool":case"boolean":return Or;case"string":return zr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Qy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Zy(i.type);if(i.times===void 0){let t=[],n=[];Mp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Dr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ju=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},$y=new ju,gr=class{constructor(e){this.manager=e!==void 0?e:$y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr={},Yu=class extends Error{constructor(e,t){super(e),this.response=t}},jo=class extends gr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Dr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(sr[e]!==void 0){sr[e].push({onLoad:t,onProgress:n,onError:r});return}sr[e]=[],sr[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=sr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let E=0,S=u.length;E<S;E++){let R=u[E];R.onProgress&&R.onProgress(A)}p.enqueue(y),b()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Yu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Dr.add(e,l);let u=sr[e];delete sr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=sr[e];if(u===void 0)throw this.manager.itemError(e),l;delete sr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ku=class extends gr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Dr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Lo("img");function c(){u(),Dr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var vc=class extends gr{constructor(e){super(e)}load(e,t,n,r){let s=new Rn,o=new Ku(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Qs=class extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ji=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fl=new Et,jd=new I,Yd=new I,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),Yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yd),t.updateMatrixWorld(),Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ju=class extends Yo{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=js*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Br=class extends Qs{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Kd=new Et,_o=new I,Nl=new I,Zu=class extends Yo{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),n.position.copy(_o),Nl.copy(n.position),Nl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nl),n.updateMatrixWorld(),r.makeTranslation(-_o.x,-_o.y,-_o.z),Kd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd)}},Mi=class extends Qs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qu=class extends Yo{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xc=class extends gr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Dr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Dr.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Dr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Dr.add(e,c),s.manager.itemStart(e)}};var bc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Jd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Jd(){return performance.now()}var wh="\\[\\]\\.:\\/",ew=new RegExp("["+wh+"]","g"),_h="[^"+wh+"]",tw="[^"+wh.replace("\\.","")+"]",nw=/((?:WC+[\/:])*)/.source.replace("WC",_h),iw=/(WCOD+)?/.source.replace("WCOD",tw),rw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),sw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),ow=new RegExp("^"+nw+iw+rw+sw+"$"),aw=["material","materials","bones","map"],$u=class{constructor(e,t,n){let r=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ew,"")}static parseTrackName(e){let t=ow.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);aw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=$u;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var Zd=new Et,Yi=class{constructor(e,t,n=0,r=1/0){this.ray=new rs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(e,t=!0,n=[]){return eh(e,this,n,t),n.sort(Qd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)eh(e[r],this,n,t);return n.sort(Qd),n}};function Qd(i,e){return i.distance-e.distance}function eh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)eh(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ei={bg:526607,amber:15250790,champagne:16043918,ember:13201727,ice:9419007,iceHi:14478335},Tc={half:5,wallH:3.4,wallT:.3},yn={workstation:[.9,0,.7],tableTop:.76,monitorRel:[.35,-.38],island:[.9,0,-2.7],deskX:-4.5,deskStations:[-2.7,-.55,1.6]},It={grid:[0,.1],slab:[.03,.12],trim:[.1,.16],tiles:[.08,.22],rug:[.2,.27],wallA:[.15,.25],wallB:[.19,.29],corner:[.24,.3],glazing:[.27,.34],desks:[.24,.37],storage:[.28,.39],island:[.3,.4],workstation:[.33,.43],props:[.36,.5],unity:[.53,.67],screens:[.57,.63],approach:[.72,.9],hover:[.89,.93],select:[.93,.97],preview:[.935,.975]},vr={fov:[[0,22],[.5,22],[.7,22],[.9,40],[1,42]],az:[[0,64],[.22,55],[.5,45],[.7,47],[.82,28],[.9,12],[1,8]],el:[[0,46],[.25,38],[.5,33],[.7,31],[.82,24],[.9,15],[1,13]],dist:[[0,1.22],[.25,1.1],[.5,1],[.7,.97],[.82,.33],[.9,.085],[1,.075]],tx:[[0,0],[.5,0],[.7,0],[.82,.8],[.9,1.15],[1,1.2]],ty:[[0,.4],[.3,1.1],[.5,1.3],[.7,1.3],[.9,1.3],[1,1.3]],tz:[[0,0],[.5,0],[.7,0],[.82,.4],[.9,.35],[1,.35]]};var cw=i=>i<0?0:i>1?1:i,Ki=(i,e,t)=>i+(e-i)*t,wt=(i,e,t)=>cw((i-e)/(t-e)),ln=i=>i*i*(3-2*i),eo=i=>1-(1-i)**3,Mh=i=>1-(1-i)**4,Ac=(i,e=1.5)=>1+(e+1)*(i-1)**3+e*(i-1)**2,Ji=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Vr(i){let e=i.length,t=i.map(o=>o[0]),n=i.map(o=>o[1]),r=[];for(let o=0;o<e-1;o++)r[o]=(n[o+1]-n[o])/(t[o+1]-t[o]);let s=new Array(e);s[0]=r[0],s[e-1]=r[e-2];for(let o=1;o<e-1;o++)s[o]=r[o-1]*r[o]<=0?0:(r[o-1]+r[o])/2;for(let o=0;o<e-1;o++){if(r[o]===0){s[o]=s[o+1]=0;continue}let a=s[o]/r[o],c=s[o+1]/r[o],l=a*a+c*c;if(l>9){let u=3/Math.sqrt(l);s[o]=u*a*r[o],s[o+1]=u*c*r[o]}}return o=>{if(o<=t[0])return n[0];if(o>=t[e-1])return n[e-1];let a=0;for(;o>t[a+1];)a++;let c=t[a+1]-t[a],l=(o-t[a])/c,u=l*l,h=u*l;return(2*h-3*u+1)*n[a]+(h-2*u+l)*c*s[a]+(-2*h+3*u)*n[a+1]+(h-u)*c*s[a+1]}}async function Rc(i,{objects:e,camera:t,lights:n=null,target:r=null,gap:s}){let o=new Set,a=new Set(i.info.programs),c=[];e.traverse(u=>{if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite)||!u.material)return;let f=[...(Array.isArray(u.material)?u.material:[u.material]).map(d=>d.uuid),!!u.isInstancedMesh,!!u.instanceColor].join();o.has(f)||(o.add(f),c.push(u))});let l=performance.now();for(let u of c){let h=i.getRenderTarget();i.setRenderTarget(r);try{i.compile({traverse:d=>d(u),traverseVisible(){}},t,n||e)}finally{i.setRenderTarget(h)}let f=!1;for(let d of i.info.programs.slice())a.has(d)||(a.add(d),f=!0,d.getUniforms());(f||performance.now()-l>10)&&(await s(),l=performance.now())}}async function Cc(i,e,t){let n=new Kn(i),r=[];if(i.extensions.has("KHR_parallel_shader_compile")&&n._allocateTargets&&n._setSize)try{n._setSize(256);let o=n._allocateTargets();r.push(o);let a=new Zt(90,1,.1,100),c=new bi,l=new We(new dn,new Ht({side:rn,depthWrite:!1,depthTest:!1}));r.push(l.geometry,l.material);let u=i.getRenderTarget(),h=i.toneMapping;i.toneMapping=vi,i.setRenderTarget(o);let f;try{f=Promise.all([i.compileAsync(e,a),i.compileAsync(l,a),i.compileAsync(new We(n._lodPlanes[0],n._blurMaterial),c)])}finally{i.setRenderTarget(u),i.toneMapping=h}await Promise.race([f,new Promise(d=>setTimeout(d,1500))]),await ls(i,1500)}catch{}let{texture:s}=n.fromScene(e,t);n.dispose();for(let o of r)o.dispose();return s}function ls(i,e=2500){let t=i.getContext(),n=t.fenceSync?.(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n)return Promise.resolve();t.flush();let r=performance.now()+e;return new Promise(s=>{let o=()=>{let a=t.isContextLost();if(!a&&performance.now()<r&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(o,12);return}a||t.deleteSync(n),s()};setTimeout(o,12)})}function Ep(i=null){let e=(n,r={})=>new qo({color:n,...r}),t=(n,r=.6,s=.05,o={})=>new Sn({color:n,roughness:r,metalness:s,envMap:i,envMapIntensity:.55,userData:{reflects:!0},...o});return{paint:e(12433582),wainscot:e(6650250),baseboard:e(2829878),slab:e(1052950),tile:e(16777215),brass:t(14263889,.32,.85),rug:e(3422534),wood:e(13082478),woodDark:e(7622970),laminate:e(15131612),steel:t(10134189,.42,.35),steelDark:t(3093308,.5,.4),plastic:t(1184536,.45,.05),plasticWhite:t(14869479,.4),fabric:e(2961986),fabricBlue:e(4022159),paper:e(15789799),cardboard:e(11636322),pot:e(11692619),tape:e(14857535),vertex:e(16777215,{vertexColors:!0}),lampBulb:new Sn({color:1709064,emissive:16763274,emissiveIntensity:2.2,roughness:.4}),glass:new Sn({color:11126510,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})}}function Sp(){let i=new mn;i.add(new We(new Xi(60,32,16),new Ht({color:460813,side:rn})));let e=(t,n,r,s,o)=>{let a=new We(new Nt(t,n),new Ht({color:new et(r).multiplyScalar(s),side:jt}));a.position.set(...o),a.lookAt(0,0,0),i.add(a)};return e(30,16,Ei.champagne,4.5,[-24,26,18]),e(10,26,Ei.ice,2.6,[30,10,-14]),e(14,14,16777215,1.8,[0,40,2]),i}function Tp(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}async function Ap(i){let e=Sp();try{return await Cc(i,e,.04)}finally{Tp(e)}}function Rp(i){let e=Sp(),t=new Kn(i),{texture:n}=t.fromScene(e,.04);return t.dispose(),Tp(e),n}function Sh(i,e){i.traverse(t=>{let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let r of n)!r.userData.reflects||r.envMap===e||(r.envMap=e,r.needsUpdate=!0)})}var Eh=new Set;function Bn(i,e=512,t=512,{anisotropy:n=4,redraw:r=!1}={}){let s=document.createElement("canvas");s.width=e,s.height=t;let o=s.getContext("2d"),a=new Zn(s);a.colorSpace=Wt,a.anisotropy=n,a.needsUpdate=!1;let c=!1;return a.userData.paint=()=>{c||(c=!0,Eh.delete(a),i(o,e,t),a.needsUpdate=!0)},Eh.add(a),r&&document.fonts&&document.fonts.ready.then(()=>{c&&(o.clearRect(0,0,e,t),i(o,e,t),a.needsUpdate=!0)}),a}var Cp=i=>i.userData.paint?.();function Pp(){for(let i of[...Eh])i.userData.paint()}function xr(i,e=.55,t=.1){return t<.15?new qo({map:i}):new Sn({map:i,roughness:e,metalness:t})}function ui(i,e=1){return new Ht({map:i,color:new et().setScalar(e)})}function Ip(i,e){let t=new mt,n=new ji(11123932,3420202,1.5);t.add(n);let r=new qn(15988479,1.5);r.position.set(-7,15,10),r.castShadow=!0;let s=e.shadowSize;r.shadow.mapSize.set(s,s);let o=r.shadow.camera;o.left=-9,o.right=9,o.top=9,o.bottom=-9,o.near=2,o.far=42,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,t.add(r,r.target);let a=new qn(9416938,.35);a.position.set(11,7,-5),t.add(a);let c=new Mi(16763274,0,4,2),l=new Mi(16763274,0,3.5,2);t.add(c,l),i.add(t);let u=new et(15988479),h=new et(16765856),f="intensity"in r.shadow;return{group:t,setPractical(d,g){c.position.copy(d),l.position.copy(g)},update({unity:d=0}={}){n.intensity=Ki(1.5,.62,d),r.color.copy(u).lerp(h,d),r.intensity=Ki(2.3,3.4,d),f&&(r.shadow.intensity=Ki(.5,1,d)),a.intensity=Ki(.35,.7,d),c.intensity=6*d,l.intensity=5*d}}}var Lp=vr.fov[0][1],us={fov:Vr(vr.fov),az:Vr(vr.az),el:Vr(vr.el),logDist:Vr(vr.dist.map(([i,e])=>[i,Math.log(e)])),tx:Vr(vr.tx),ty:Vr(vr.ty),tz:Vr(vr.tz)},Th=Math.PI/180;function Dp(){let i=new Zt(Lp,1,.5,160),e=40,t=!1;function n(a,c){let l=a/Math.max(1,c);i.aspect=l,t=l<.9;let u=Math.tan(Lp*Th/2),h=t?8.8:9.25,f=t?7.5:9.2;e=Math.max(h/u,f/(u*l)),i.setViewOffset(a,c,0,-Math.round(c*(t?.01:.075)),a,c),i.updateProjectionMatrix()}let r=new I,s=-1;function o(a){let c=us.az(a)*Th,l=us.el(a)*Th,u=Math.exp(us.logDist(a))*e;r.set(us.tx(a),us.ty(a),us.tz(a)),i.position.set(r.x+u*Math.cos(l)*Math.sin(c),r.y+u*Math.sin(l),r.z+u*Math.cos(l)*Math.cos(c));let h=ln(wt(a,...It.approach))*(1-ln(wt(a,It.approach[1]-.03,It.approach[1]+.02)));i.position.y+=(t?0:.015)*h*Math.sin(a*260),i.lookAt(r);let f=us.fov(a)*(t?1+.25*wt(a,...It.approach):1);Math.abs(f-s)>.01&&(s=f,i.fov=f,i.updateProjectionMatrix()),i.updateMatrixWorld()}return{camera:i,resize:n,update:o}}var Fp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lw=new bi(-1,1,1,-1,0,1),Ah=class extends Rt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},uw=new Ah,Gr=class{constructor(e){this._mesh=new We(uw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var to=class extends ki{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof _t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xh.clone(e.uniforms),this.material=new _t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Gr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zo=class extends ki{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Pc=class extends ki{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ic=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new to(Fp),this.copyPass.material.blending=Vi,this.clock=new bc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zo!==void 0&&(o instanceof Zo?n=!0:o instanceof Pc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lc=class extends ki{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new et}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var hw=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  uniform float uThreshold;
  uniform float uKnee;
  varying vec2 vUv;
  vec3 prefilter(vec3 c) {
    float br = max(c.r, max(c.g, c.b));
    float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = soft * soft / (4.0 * uKnee + 1e-4);
    float w = max(soft, br - uThreshold) / max(br, 1e-4);
    return c * w;
  }
  void main() {
    // Four bilinear taps average a 4x4 block: a clean quarter-size copy.
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(prefilter(min(c * 0.25, vec3(24.0))), 1.0);
  }`,fw=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,dw=`
  uniform sampler2D tDiffuse;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270270;
    c += texture2D(tDiffuse, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tDiffuse, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tDiffuse, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
    c += texture2D(tDiffuse, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }`,pw=`
  #include <tonemapping_pars_fragment>
  uniform sampler2D tDiffuse;
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float uStrength;
  uniform float uGrade;
  varying vec2 vUv;
  vec3 outputToneMap(vec3 c) {
    #if defined(LINEAR_TONE_MAPPING)
      return LinearToneMapping(c);
    #elif defined(REINHARD_TONE_MAPPING)
      return ReinhardToneMapping(c);
    #elif defined(CINEON_TONE_MAPPING)
      return CineonToneMapping(c);
    #elif defined(ACES_FILMIC_TONE_MAPPING)
      return ACESFilmicToneMapping(c);
    #elif defined(AGX_TONE_MAPPING)
      return AgXToneMapping(c);
    #elif defined(NEUTRAL_TONE_MAPPING)
      return NeutralToneMapping(c);
    #else
      return c;
    #endif
  }
  void main() {
    vec4 base = texture2D(tDiffuse, vUv);
    vec3 glow = texture2D(tNear, vUv).rgb * 0.75 + texture2D(tFar, vUv).rgb * 1.1;
    vec3 c = base.rgb + glow * uStrength;
    // The grade: a modelling viewport is a little flat and cool (uGrade 0); the
    // lit engine scene is richer and warmer (uGrade 1).
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, mix(0.74, 1.1, uGrade));
    c *= mix(vec3(0.97, 1.0, 1.03), vec3(1.04, 1.0, 0.95), uGrade);
    c = max((c - 0.18) * mix(0.94, 1.05, uGrade) + 0.18, 0.0);
    vec4 graded = vec4(outputToneMap(c), base.a);
    #ifdef SRGB_TRANSFER
      graded = sRGBTransferOETF(graded);
    #endif
    gl_FragColor = graded;
  }`,mw={uniforms:{tDiffuse:{value:null},resolution:{value:new ce(1/1024,1/512)}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 resolution;
    varying vec2 vUv;
    void main() {
      vec3 luma = vec3(0.299, 0.587, 0.114);
      vec3 rgbNW = texture2D(tDiffuse, vUv + vec2(-1.0, -1.0) * resolution).rgb;
      vec3 rgbNE = texture2D(tDiffuse, vUv + vec2( 1.0, -1.0) * resolution).rgb;
      vec3 rgbSW = texture2D(tDiffuse, vUv + vec2(-1.0,  1.0) * resolution).rgb;
      vec3 rgbSE = texture2D(tDiffuse, vUv + vec2( 1.0,  1.0) * resolution).rgb;
      vec4 texM = texture2D(tDiffuse, vUv);
      vec3 rgbM = texM.rgb;
      float lNW = dot(rgbNW, luma);
      float lNE = dot(rgbNE, luma);
      float lSW = dot(rgbSW, luma);
      float lSE = dot(rgbSE, luma);
      float lM = dot(rgbM, luma);
      float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
      float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));

      vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
      float reduce = max((lNW + lNE + lSW + lSE) * 0.25 * (1.0 / 8.0), 1.0 / 128.0);
      float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
      dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * resolution;

      vec3 a = 0.5 * (texture2D(tDiffuse, vUv + dir * (1.0 / 3.0 - 0.5)).rgb
                    + texture2D(tDiffuse, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
      vec3 b = a * 0.5 + 0.25 * (texture2D(tDiffuse, vUv + dir * -0.5).rgb
                               + texture2D(tDiffuse, vUv + dir * 0.5).rgb);
      float lB = dot(b, luma);
      gl_FragColor = vec4((lB < lMin || lB > lMax) ? a : b, texM.a);
    }`},gw=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Dc=(i,e)=>new _t({vertexShader:gw,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}),Rh=class extends ki{constructor({strength:e=.32,threshold:t=1,knee:n=.5}={}){super();let r=()=>new on(4,4,{type:Cn,depthBuffer:!1});this.near=[r(),r()],this.far=[r(),r()],this.bright=Dc(hw,{tDiffuse:{value:null},uTexel:{value:new ce},uThreshold:{value:t},uKnee:{value:n}}),this.down=Dc(fw,{tDiffuse:{value:null},uTexel:{value:new ce}}),this.blur=Dc(dw,{tDiffuse:{value:null},uDir:{value:new ce}}),this.composite=Dc(pw,{tDiffuse:{value:null},tNear:{value:null},tFar:{value:null},uStrength:{value:e},uGrade:{value:0}}),this.composite.toneMapped=!1,this.quad=new Gr(this.bright)}setSize(e,t){let n=Math.max(2,Math.round(e/4)),r=Math.max(2,Math.round(t/4)),s=Math.max(2,Math.round(e/16)),o=Math.max(2,Math.round(t/16));this.near.forEach(a=>a.setSize(n,r)),this.far.forEach(a=>a.setSize(s,o)),this.srcSize=[e,t]}_run(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}_blur(e,t,n,r){let[s,o]=t;this.blur.uniforms.uDir.value.set(1/n,0),this.blur.uniforms.tDiffuse.value=s.texture,this._run(e,this.blur,o),this.blur.uniforms.uDir.value.set(0,1/r),this.blur.uniforms.tDiffuse.value=o.texture,this._run(e,this.blur,s)}render(e,t,n){let[r,s]=this.srcSize,[o,a]=[this.near[0].width,this.near[0].height],[c,l]=[this.far[0].width,this.far[0].height];this.bright.uniforms.tDiffuse.value=n.texture,this.bright.uniforms.uTexel.value.set(1/r,1/s),this._run(e,this.bright,this.near[0]),this._blur(e,this.near,o,a),this.down.uniforms.tDiffuse.value=this.near[0].texture,this.down.uniforms.uTexel.value.set(1/o,1/a),this._run(e,this.down,this.far[0]),this._blur(e,this.far,c,l),this._blur(e,this.far,c,l);let u=this.composite.uniforms;u.tDiffuse.value=n.texture,u.tNear.value=this.near[0].texture,u.tFar.value=this.far[0].texture,this._run(e,this.composite,this.renderToScreen?null:t)}dispose(){[...this.near,...this.far].forEach(e=>e.dispose()),[this.bright,this.down,this.blur,this.composite].forEach(e=>e.dispose()),this.quad.dispose()}},Np={[ih]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[ci]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING"};function Up(i,e){let t=`${e.toneMapping}|${e.outputColorSpace}`;i.userData.outputKey!==t&&(i.userData.outputKey=t,i.defines={},kt.getTransfer(e.outputColorSpace)===Yt&&(i.defines.SRGB_TRANSFER=""),Np[e.toneMapping]&&(i.defines[Np[e.toneMapping]]=""),i.needsUpdate=!0)}function kp(i,e,t){let n=new on(4,4,{type:Cn,samples:0}),r=new Ic(i,n);r.addPass(new Lc(e,t));let s=new Rh;r.addPass(s),Up(s.composite,i);let o=new to(mw);return r.addPass(o),{render:()=>r.render(),sceneTarget:n,programs(){return Up(s.composite,i),[[s.bright,!1],[s.down,!1],[s.blur,!1],[s.composite,!o.enabled],[o.material,!0]]},setSize(a,c,l){r.setPixelRatio(l),r.setSize(a,c),o.enabled=l<1.75,o.material.uniforms.resolution.value.set(1/(a*l),1/(c*l))},setBloom:a=>s.enabled=a,setGrade:a=>s.composite.uniforms.uGrade.value=a,dispose:()=>r.dispose()}}function Op(){let i=new _t({transparent:!0,depthWrite:!1,blending:an,uniforms:{uOpacity:{value:0},uReveal:{value:0},uColor:{value:new et(Ei.amber)}},vertexShader:`
      varying vec2 vXZ;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vXZ = w.xz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      varying vec2 vXZ;
      uniform float uOpacity;
      uniform float uReveal;
      uniform vec3 uColor;

      // 1 on a grid line of the given spacing, antialiased by screen-space
      // derivative so the lines stay a crisp pixel wide at any distance.
      float lines(vec2 p, float spacing) {
        vec2 q = p / spacing;
        vec2 g = abs(fract(q - 0.5) - 0.5) / max(fwidth(q), vec2(1e-4));
        return 1.0 - min(min(g.x, g.y), 1.0);
      }

      void main() {
        float d = length(vXZ);
        float minor = lines(vXZ, 1.0);
        float major = lines(vXZ, 5.0);
        float axX = 1.0 - min(abs(vXZ.y) / max(fwidth(vXZ.y), 1e-4), 1.0);
        float axZ = 1.0 - min(abs(vXZ.x) / max(fwidth(vXZ.x), 1e-4), 1.0);

        float fade = 1.0 - smoothstep(4.0, 34.0, d);
        float reveal = 1.0 - smoothstep(uReveal - 5.0, uReveal, d);

        vec3 col = uColor;
        col = mix(col, vec3(0.86, 0.34, 0.24), axX);
        col = mix(col, vec3(0.42, 0.62, 1.0), axZ);
        float a = max(max(minor * 0.09, major * 0.24), max(axX, axZ) * 0.55);
        gl_FragColor = vec4(col, a * fade * reveal * uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new We(new Nt(140,140),i);return e.rotation.x=-Math.PI/2,e.position.y=-.62,e.renderOrder=-1,e.frustumCulled=!1,{group:e,update(t){i.uniforms.uReveal.value=Ki(0,60,ln(wt(t,...It.grid)));let n=Ki(1,.22,ln(wt(t,.14,.3)));i.uniforms.uOpacity.value=n*(1-ln(wt(t,...It.unity)))}}}var Qo=new I;function Si(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Qo.copy(e),Qo[n]=0,Qo.normalize();let l=.5*o/(o+a),u=1-Qo.angleTo(i)/c;return Math.sign(Qo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var no=class extends dn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new I,v=.5/r;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*s,u[m+1]=l.y*Math.sign(a.y)+c.y*s,u[m+2]=l.z*Math.sign(a.z)+c.z*s,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Si(g,c,"z","y",s,n),f[p+1]=1-Si(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),f[p+0]=1-Si(g,c,"z","y",s,n),f[p+1]=1-Si(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),f[p+0]=1-Si(g,c,"x","z",s,e),f[p+1]=Si(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Si(g,c,"x","z",s,e),f[p+1]=1-Si(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[p+0]=1-Si(g,c,"x","y",s,e),f[p+1]=1-Si(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),f[p+0]=Si(g,c,"x","y",s,e),f[p+1]=1-Si(g,c,"y","x",s,t);break}}};function Bp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Rt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=zp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let g=zp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function zp(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new xt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Ch(i,e){if(e===lp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Jo||e===_c){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Jo)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ph=new Map;function Ih(i,e,t,n,r){let s=`${i},${e},${t},${n},${r}`,o=Ph.get(s);return o||Ph.set(s,o=new no(i,e,t,n,r)),new Rt().copy(o)}function Vp(){Ph.clear()}var Hp=()=>new ss({color:Ei.amber,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});function Ut({size:i,at:e=[0,0,0],material:t,radius:n=.04,wire:r=!0,keepWire:s=0,fx:o="drop",drop:a=3,dir:c=new I(0,-3,0),geometry:l=null,shadow:u=!0}){let[h,f,d]=i,g=l;if(!g){let A=Math.max(.004,Math.min(n,Math.min(h,f,d)/2-.002));g=Ih(h,f,d,A>.03?3:2,A),g.translate(0,f/2,0)}let v=t.clone();v.alphaHash=!0,v.transparent=!1,v.opacity=0;let m=new We(g,v);m.receiveShadow=!0,m.userData.shadowCaster=u;let p=new mt;p.add(m),p.position.set(e[0],e[1],e[2]),p.visible=!1;let b=null;if(r==="edges")b=new os(new Vo(g,25),Hp()),p.add(b);else if(r){let A=new dn(h,f,d).translate(0,f/2,0);b=new os(new Vo(A),Hp()),A.dispose(),p.add(b)}let x=p.position.clone();function y(A){let E=A>5e-4;if(p.visible=E,!E)return;let S=wt(A,.06,.8);switch(o){case"drop":{p.position.y=x.y+a*(1-Mh(S));let R=Math.sin(Math.PI*wt(A,.62,.9));p.scale.y=1-.035*R;break}case"rise":p.scale.y=Math.max(.001,eo(wt(A,.04,.85)));break;case"slide":p.position.copy(x).addScaledVector(c,1-Mh(S));break;case"pop":p.scale.setScalar(Math.max(.001,Ac(wt(A,.04,.8),1.2)));break}if(v.opacity=ln(wt(A,.34,.8)),m.castShadow=u&&A>.6,b){let R=ln(wt(A,.02,.2)),w=ln(wt(A,.68,1));b.material.opacity=R*(1-(1-s)*w)*.9}}return{root:p,mesh:m,mat:v,set:y,rest:x}}function bt(i,e,t={}){return Ut({size:[1,1,1],geometry:i,material:e,wire:!1,fx:"drop",drop:2.4,shadow:!1,...t})}function Hn(i){let e=Bp(i.map(t=>t.index?t.toNonIndexed():t));return i.forEach(t=>t.dispose()),e}function Qn(i,e,t,n=.55){let r=t>1?e/(t-1)*n:0;return wt(i,r,r+1-n)}var Gp={blender:{color:"#E87D0D",path:"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"},unity:{color:"#FFFFFF",path:"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"}};var vw='"Inter", "Segoe UI", system-ui, sans-serif';function Wp(i,e,t,n,r,s=1){let o=Gp[e];i.save(),i.translate(t,n),i.scale(r/24,r/24),i.globalAlpha=s,i.fillStyle=o.color,i.fill(new Path2D(o.path)),i.restore()}var Xp=(i,e,t,n,r,s)=>{if(i.roundRect){i.roundRect(e,t,n,r,s);return}s=Math.min(s,n/2,r/2),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()},Pt=(i,e,t,n,r,s,o=0)=>{i.fillStyle=s,o?(i.beginPath(),Xp(i,e,t,n,r,o),i.fill()):i.fillRect(e,t,n,r)},Vn=(i,e,t,n,r,s,o=500,a="left")=>{i.font=`${o} ${r}px ${vw}`,i.fillStyle=s,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)};function qp(i,e,t,n,{fill:r,line:s,outline:o,lit:a}){let c=(u,h,f)=>[e+(u-f)*n*.866,t+(u+f)*n*.5-h*n],l=(u,h,f,d=1.5)=>{i.beginPath(),u.forEach(([g,v],m)=>m?i.lineTo(g,v):i.moveTo(g,v)),i.closePath(),h&&(i.fillStyle=h,i.fill()),f&&(i.strokeStyle=f,i.lineWidth=d,i.stroke())};l([c(-1,0,-1),c(1,0,-1),c(1,0,1),c(-1,0,1)],r.floor,s),l([c(-1,0,-1),c(1,0,-1),c(1,1,-1),c(-1,1,-1)],r.wallB,s),l([c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1)],r.wallA,s),l([c(-.95,0,-.6),c(-.8,0,-.6),c(-.8,.3,-.6),c(-.95,.3,-.6)],null,null),l([c(-.95,.28,-.6),c(-.8,.28,-.6),c(-.8,.28,.6),c(-.95,.28,.6)],r.desk,s),l([c(-.3,.28,.1),c(.4,.28,.1),c(.4,.28,.6),c(-.3,.28,.6)],r.desk,o||s,o?2.6:1.5),a&&(i.fillStyle=a,i.beginPath(),i.arc(...c(0,.5,.4),n*.05,0,7),i.fill())}function io(){return Bn((i,e,t)=>{Pt(i,0,0,e,t,"#232323"),Pt(i,0,0,e,40,"#1d1d1d"),Wp(i,"blender",12,7,26),["File","Edit","Render","Window","Help"].forEach((c,l)=>Vn(i,c,56+l*62,20,15,"#c9c9c9")),["Layout","Modeling","Sculpting","Shading"].forEach((c,l)=>{Pt(i,e-380+l*92,8,84,26,l===1?"#3f3f3f":"#2b2b2b",6),Vn(i,c,e-338+l*92,21,13,l===1?"#f0f0f0":"#a8a8a8",500,"center")});let n=50,r=46,s=e-50-270,o=t-46-90,a=i.createLinearGradient(0,r,0,r+o);a.addColorStop(0,"#404040"),a.addColorStop(1,"#565656"),i.fillStyle=a,i.fillRect(n,r,s,o),i.save(),i.beginPath(),i.rect(n,r,s,o),i.clip(),i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=1;for(let c=-14;c<=14;c++)i.beginPath(),i.moveTo(n+s/2+c*60,r+o*.52),i.lineTo(n+s/2+c*200,r+o),i.stroke();for(let c=0;c<9;c++){let l=r+o*.52+c*c*o*.5/60;i.beginPath(),i.moveTo(n,l),i.lineTo(n+s,l),i.stroke()}i.strokeStyle="rgba(203,68,68,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(n,r+o*.78),i.lineTo(n+s,r+o*.7),i.stroke(),i.strokeStyle="rgba(112,171,58,0.85)",i.beginPath(),i.moveTo(n+s*.52,r+o*.5),i.lineTo(n+s*.62,r+o),i.stroke(),qp(i,n+s*.5,r+o*.5,150,{fill:{floor:"#6a6a6a",wallA:"#7a7a7a",wallB:"#8b8b8b",desk:"#a0a0a0"},line:"rgba(30,30,30,0.9)",outline:"#f5a623"}),i.restore(),Vn(i,"User Perspective",n+12,r+16,12,"rgba(255,255,255,0.7)"),Vn(i,"(1) Lab",n+12,r+32,11,"rgba(255,255,255,0.5)");for(let c=0;c<9;c++)Pt(i,10,54+c*42,30,30,c===1?"#4772b3":"#333",5);Pt(i,e-264,46,264,210,"#282828"),Vn(i,"Scene Collection",e-250,62,13,"#dcdcdc",600),["Lab","Walls","Desks","Chairs","Workstation","Monitor","Headset"].forEach((c,l)=>{Pt(i,e-250+(l?14:0),82+l*22,6,6,l===5?"#f5a623":"#7a7a7a",3),Vn(i,c,e-236+(l?14:0),86+l*22,12,l===5?"#f5a623":"#bcbcbc")}),Pt(i,e-264,262,264,t-262-90,"#2b2b2b"),["Location","Rotation","Scale"].forEach((c,l)=>{Vn(i,c,e-250,286+l*60,12,"#c4c4c4",600);for(let u=0;u<3;u++)Pt(i,e-250+u*78,298+l*60,72,22,"#3d3d3d",4)}),Pt(i,0,t-84,e,84,"#262626");for(let c=0;c<40;c++)Pt(i,60+c*22,t-60,1,c%5?8:16,"#555");[180,320,470,640].forEach(c=>{i.save(),i.translate(c,t-30),i.rotate(Math.PI/4),Pt(i,-6,-6,12,12,"#f5a623"),i.restore()})},1024,640)}function Fc(){return Bn((i,e,t)=>{Pt(i,0,0,e,t,"#383838"),Pt(i,0,0,e,44,"#282828"),Wp(i,"unity",12,8,28),["File","Edit","Assets","GameObject","Window"].forEach((c,l)=>Vn(i,c,56+l*70,22,14,"#cfcfcf")),Pt(i,e/2-70,8,44,28,"#4c8be6",5),i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2-55,15),i.lineTo(e/2-55,29),i.lineTo(e/2-43,22),i.fill(),Pt(i,e/2-20,8,44,28,"#4a4a4a",5),Pt(i,e/2+28,8,44,28,"#4a4a4a",5),Pt(i,0,44,200,t-44-190,"#2f2f2f"),Vn(i,"Hierarchy",12,62,13,"#e0e0e0",600),[["SampleScene",0],["Lab",1],["Walls",2],["Desks",2],["XR Origin",1],["Workstation",1],["Monitor",2],["Headset",2]].forEach(([c,l],u)=>{c==="Monitor"&&Pt(i,0,78+u*24,200,24,"#2c5d87"),Vn(i,c,16+l*16,91+u*24,13,c==="Monitor"?"#ffffff":"#c8c8c8")});let r=204,s=e-204-270,o=t-44-190,a=i.createLinearGradient(0,44,0,44+o);a.addColorStop(0,"#4b6f97"),a.addColorStop(1,"#a9bccd"),i.fillStyle=a,i.fillRect(r,44,s,o),i.save(),i.beginPath(),i.rect(r,44,s,o),i.clip(),qp(i,r+s*.5,44+o*.55,165,{fill:{floor:"#6f747e",wallA:"#c9c2b6",wallB:"#d6cfc2",desk:"#c79f6e"},line:"rgba(20,24,32,0.55)",outline:"#ff9f1a",lit:"#ffd28a"}),i.restore(),Vn(i,"Scene",r+10,62,13,"#e6e6e6",600),i.strokeStyle="#e04b4b",i.lineWidth=3,i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-30,108),i.stroke(),i.strokeStyle="#7fc043",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-60,62),i.stroke(),i.strokeStyle="#4c8be6",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-88,110),i.stroke(),Pt(i,e-266,44,266,t-44-190,"#2f2f2f"),Vn(i,"Inspector",e-254,62,13,"#e0e0e0",600),Vn(i,"Monitor",e-254,92,15,"#ffffff",600),["Transform","Mesh Renderer","XR Simple Interactable"].forEach((c,l)=>{Pt(i,e-258,112+l*88,250,26,"#3c3c3c",3),Pt(i,e-250,121+l*88,8,8,"#4c8be6",2),Vn(i,c,e-234,126+l*88,12,"#dcdcdc",600);for(let u=0;u<3;u++)Pt(i,e-250,146+l*88+u*18,232-u*40,9,"#454545",2)}),Pt(i,0,t-186,e,186,"#2b2b2b"),Vn(i,"Project",12,t-168,13,"#e0e0e0",600),["Models","Materials","Scenes","Scripts","Prefabs","XR"].forEach((c,l)=>{Pt(i,20+l*130,t-138,100,70,"#3a3a3a",6),Pt(i,20+l*130+28,t-128,44,34,"#7f8a99",4),Vn(i,c,70+l*130,t-50,12,"#cfcfcf",500,"center")})},1024,640)}function ro(i=0){return Bn((e,t,n)=>{Pt(e,0,0,t,n,"#1e1f24"),Pt(e,0,0,t,34,"#2a2b31"),Pt(e,0,34,220,n-34,"#232429");for(let s=0;s<14;s++)Pt(e,18+s%3*14,56+s*24,90+(s*37+i*11)%90,8,s===4?"#5b8fd9":"#4a4d57",3);let r=["#c586c0","#9cdcfe","#dcdcaa","#569cd6","#ce9178","#6a9955"];for(let s=0;s<24;s++){let o=250+(s%4===2?30:0)+(s%7===3?30:0);for(let a=0;a<3+(s+i)%3;a++){let c=40+((s+1)*(a+3)*37+i*17)%120;Pt(e,o,60+s*22,c,9,r[(s+a+i)%r.length],3),o+=c+12}}},1024,640)}function jp(){return Bn((i,e,t)=>{Pt(i,0,0,e,t,"#f3f3ef");let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(0,0,0,0.05)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.lineCap="round",i.lineJoin="round",[[90,"Blender","#d0701a"],[380,"Unity","#2a2f3a"],[670,"XR","#2c6db4"]].forEach(([s,o,a])=>{i.strokeStyle=a,i.lineWidth=5,i.beginPath(),Xp(i,s,130,220,110,14),i.stroke(),i.font='600 44px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.fillText(o,s+110,188)}),i.strokeStyle="#333",i.lineWidth=5,[[318,372],[608,662]].forEach(([s,o])=>{i.beginPath(),i.moveTo(s,186),i.lineTo(o,186),i.moveTo(o-16,170),i.lineTo(o,186),i.lineTo(o-16,202),i.stroke()}),i.strokeStyle="#3a7a3a",i.lineWidth=4,i.strokeRect(120,300,220,150),i.beginPath(),i.moveTo(120,360),i.lineTo(230,360),i.lineTo(230,450),i.moveTo(230,300),i.lineTo(230,330),i.stroke(),i.strokeStyle="#a33",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(440,330+s*34),i.lineTo(600+s*53%110,330+s*34+(s%2*6-3)),i.stroke();i.fillStyle="#f7e27a",i.fillRect(760,300,130,120),i.strokeStyle="rgba(0,0,0,0.35)",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(776,332+s*20),i.lineTo(870-s%2*28,332+s*20),i.stroke()},1024,460,{redraw:!0})}function Yp(){return Bn((i,e,t)=>{let n=e/2;i.fillStyle="#f4f2ec",i.beginPath(),i.arc(n,n,n,0,7),i.fill(),i.strokeStyle="#2c2f38";for(let r=0;r<12;r++){let s=r/12*Math.PI*2;i.lineWidth=r%3?4:8,i.beginPath(),i.moveTo(n+Math.sin(s)*n*.78,n-Math.cos(s)*n*.78),i.lineTo(n+Math.sin(s)*n*.9,n-Math.cos(s)*n*.9),i.stroke()}i.lineCap="round",i.lineWidth=9,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(-1.05)*n*.5,n-Math.cos(-1.05)*n*.5),i.stroke(),i.lineWidth=6,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(.35)*n*.72,n-Math.cos(.35)*n*.72),i.stroke()},256,256)}function Kp(i="#8f9bab"){return Bn((e,t,n)=>{Pt(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=4,e.strokeRect(6,6,t/2-9,n-12),e.strokeRect(t/2+3,6,t/2-9,n-12),e.fillStyle="rgba(0,0,0,0.42)";for(let r=0;r<2;r++)for(let s=0;s<6;s++)Pt(e,24+r*(t/2),34+s*12,t/2-48,5,"rgba(0,0,0,0.42)",2);Pt(e,t/2-22,n*.5,10,70,"#d9dbe0",4),Pt(e,t/2+12,n*.5,10,70,"#d9dbe0",4)},256,640)}function Jp(i="#dedbd3"){return Bn((e,t,n)=>{Pt(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=4;for(let r=0;r<3;r++){let s=8+r*(n/3);e.strokeRect(8,s,t-16,n/3-12),Pt(e,t/2-40,s+(n/3-12)/2-4,80,8,"#8a8f99",4)}},256,256)}function Zp(){return Bn((i,e,t)=>{for(let n=0;n<9;n++){let r=n/9*t;Pt(i,0,r,e,t/9-8,"#e6e2d8"),Pt(i,0,r+t/9-8,e,8,"rgba(60,55,45,0.55)")}},128,512)}function Nc(){return Bn((i,e,t)=>{Pt(i,0,0,e,t,"#1b1c21");for(let n=0;n<5;n++)for(let r=0;r<16;r++)Pt(i,14+r*30,14+n*26,26,22,"#2e3038",4);Pt(i,110,118,260,22,"#2e3038",4)},512,160)}function Qp(){return Bn((i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5f86b8"),n.addColorStop(.55,"#a9c1dc"),n.addColorStop(1,"#f0d9b5"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(70,86,100,0.55)";for(let r=0;r<14;r++){let s=40+r*53%60,o=24+r*37%70;i.fillRect(r*(e/14),t-o,s,o)}},1024,256)}function $p(){return Bn((i,e,t)=>{Pt(i,0,0,e,t,"#eef0f2"),i.strokeStyle="#3d6db0",i.lineWidth=2,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t*.45),i.lineTo(e*.55,t*.45),i.lineTo(e*.55,t-30),i.moveTo(e*.55,30),i.lineTo(e*.55,t*.22),i.stroke(),i.strokeStyle="#8fa8c8",i.lineWidth=1;for(let n=1;n<12;n++)i.beginPath(),i.moveTo(30+n*((e-60)/12),30),i.lineTo(30+n*((e-60)/12),t-30),i.stroke();i.fillStyle="#3d6db0",[[70,60],[150,60],[230,60],[e*.7,t*.7]].forEach(([n,r])=>i.fillRect(n,r,34,22))},512,320)}function e0(){return Bn((i,e,t)=>{i.strokeStyle="rgba(226,181,63,0.95)",i.lineWidth=16,i.lineCap="butt";let n=20,r=130;[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([s,o,a,c])=>{i.beginPath(),i.moveTo(s+a*r,o),i.lineTo(s,o),i.lineTo(s,o+c*r),i.stroke()})},512,512)}function t0({materials:i}){let e=new mt,t=Tc.half*2,n=Ut({size:[t+.4,.5,t+.4],at:[0,-.6,0],material:i.slab,radius:.08,fx:"slide",dir:new I(0,-6,0),shadow:!1}),r=Ut({size:[t+.46,.05,t+.46],at:[0,-.42,0],material:i.brass,radius:.012,fx:"slide",dir:new I(0,0,0),wire:!1,shadow:!1});e.add(n.root,r.root);let s=t,o=s*s,a=new dn(.985,.06,.985).translate(0,.03,0),c=new Ui(a,i.tile,o);c.receiveShadow=!0,c.frustumCulled=!1;let l=new Float32Array(o),u=[],h=new et(5659496),f=new et(6580856),d=new et;for(let y=0;y<s;y++)for(let A=0;A<s;A++){let E=y*s+A,S=y-s/2+.5,R=A-s/2+.5;u.push([S,R]),l[E]=Math.hypot(S-yn.workstation[0],R-yn.workstation[2])/9*.6+Ji(E)*.06,d.copy(h).lerp(f,((y+A)%2?.5:.1)+Ji(E+9)*.35),c.setColorAt(E,d)}e.add(c);let g=new cn,v=-1;function m(y){if(y!==v){v=y;for(let A=0;A<o;A++){let E=wt(y,l[A],l[A]+.4),[S,R]=u[A],w=E<=0?1e-4:Math.max(1e-4,Ac(E,1.1));g.position.set(S,-.06-1.3*(1-eo(E)),R),g.scale.set(w,w,w),g.updateMatrix(),c.setMatrixAt(A,g.matrix)}c.instanceMatrix.needsUpdate=!0}}let p=Ut({size:[3.9,.02,3.3],at:[yn.workstation[0],0,yn.workstation[2]+.55],material:i.rug,radius:.008,fx:"drop",drop:2.2,wire:!1,shadow:!1});e.add(p.root);let b=new Ht({map:e0(),transparent:!0,opacity:0,depthWrite:!1,color:12566463}),x=new We(new Nt(2.9,2.9),b);return x.rotation.x=-Math.PI/2,x.position.set(3.4,.004,3),x.renderOrder=1,e.add(x),{group:e,update(y){n.set(wt(y,...It.slab)),r.set(wt(y,...It.trim)),m(wt(y,...It.tiles));let A=wt(y,...It.rug);p.set(A),b.opacity=ln(wt(A,.4,1))*.85}}}function Lt(i,e,t,n=[0,0,0],r=.012,s=null){let o=Math.max(.003,Math.min(r,Math.min(i,e,t)/2-.001)),a=Ih(i,e,t,o>.03?3:o>.012?2:1,o).translate(0,e/2,0);return s&&(s[0]&&a.rotateX(s[0]),s[1]&&a.rotateY(s[1]),s[2]&&a.rotateZ(s[2])),a.translate(n[0],n[1],n[2])}function Oi(i,e,t,n=[0,0,0],r=20){return new Wi(i,e,t,r).translate(0,t/2,0).translate(n[0],n[1],n[2])}function Lh(i,e=[0,0,0],t=10){return new Xi(i,t,Math.max(6,t-2)).translate(e[0],e[1],e[2])}function Uc(i,e){let t=new et(e),n=i.attributes.position.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r.set([t.r,t.g,t.b],s*3);return i.setAttribute("color",new xt(r,3)),i}function St(i,e,t,n,r=0){return r&&i.rotateY(r),i.translate(e,t,n)}function hs(i,e,t,n,r=0){let s=new Nt(i.screen.w,i.screen.h).translate(0,i.screen.y,i.screen.z);return St(s,e,t,n,r)}var $o=null;function so(){return $o||($o=xw()),{base:$o.base.clone(),fabric:$o.fabric.clone()}}function n0(){$o=null}function xw(){let i=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2,s=Lt(.34,.03,.05,[.17,.07,0],.01);s.rotateY(r),i.push(s);let o=Math.cos(r)*.34,a=-Math.sin(r)*.34;i.push(Oi(.035,.035,.05,[o,0,a],10))}let e=Hn([...i,Oi(.032,.032,.34,[0,.08,0],12),Lt(.44,.03,.4,[0,.4,0],.01),Lt(.04,.24,.05,[0,.4,-.26],.01),Lt(.05,.04,.34,[-.29,.62,-.05],.015),Lt(.05,.04,.34,[.29,.62,-.05],.015),Lt(.03,.2,.03,[-.29,.44,-.05],.008),Lt(.03,.2,.03,[.29,.44,-.05],.008)]),t=Hn([Lt(.5,.09,.48,[0,.42,.02],.04),Lt(.46,.5,.07,[0,.66,-.27],.04,[-.12,0,0])]);return{base:e,fabric:t}}function ea(i,e){return{body:Hn([Lt(i+.06,e+.06,.045,[0,.15,0],.02),Lt(.09,.16999999999999998,.05,[0,0,-.045],.01),Lt(.34,.02,.22,[0,0,0],.01)]),screen:{w:i,h:e,y:.15+.03+e/2,z:.0235},top:.15+e+.06}}var kc=()=>Lt(.46,.022,.16,[0,0,0],.008),Oc=()=>Lt(.06,.028,.1,[0,0,0],.025);function Dh(){return{base:Lt(.5,.02,.34,[0,0,0],.01),lid:Lt(.5,.33,.015,[0,.02,-.16],.008,[-.22,0,0])}}var Wr=()=>Hn([Oi(.045,.04,.1,[0,0,0],14),Lt(.02,.06,.03,[.06,.02,0],.008)]);function zc(){return{body:Hn([Oi(.09,.1,.02,[0,0,0],16),Lt(.025,.42,.025,[0,.02,0],.008,[.15,0,0]),Lt(.025,.36,.025,[.04,.4,.06],.008,[-.75,0,0]),Oi(.02,.11,.14,[.04,.6,-.16],16).rotateX(0)]),bulb:Lh(.035,[.04,.6,-.14],10)}}function Fh(i=1){let e=i,t=[],n=[5144395,6066002,4288066,6922330];for(let r=0;r<9;r++){let s=r/9*Math.PI*2+r*.7,o=(.1+r%3*.05)*e,a=Lh(.13*e,[Math.cos(s)*o,(.32+r%4*.08)*e,Math.sin(s)*o],8);a.scale(1,1.25,1),t.push(Uc(a,n[r%n.length]))}return t.push(Uc(Lh(.16*e,[0,.5*e,0],8),n[1])),{pot:Hn([Oi(.15*e,.11*e,.24*e,[0,0,0],16),Oi(.155*e,.155*e,.03*e,[0,.24*e,0],16)]),leaves:Hn(t)}}function i0(){return{shell:Hn([Lt(.4,.22,.26,[0,.02,0],.07),Lt(.46,.05,.04,[0,.13,-.12],.02)]),dark:Hn([Lt(.33,.14,.02,[0,.06,.135],.03),Lt(.3,.13,.05,[0,.055,-.15],.04),new qi(.17,.018,8,24,Math.PI).rotateX(Math.PI/2).translate(0,.14,-.28)])}}var Nh=()=>Hn([new qi(.05,.011,8,20).rotateX(-.9).translate(0,.07,.03),new hc(.022,.09,4,10).rotateX(Math.PI/2-.25).translate(0,.03,-.03)]);function r0({materials:i}){let e=new mt,t=Tc.wallH,n=x=>(e.add(x.root),x),r=n(Ut({size:[.3,t,10.3],at:[-5.15,0,-.15],material:i.paint,radius:.02,fx:"rise"})),s=n(Ut({size:[10,t,.3],at:[0,0,-5.15],material:i.paint,radius:.02,fx:"rise"})),o=[],a=(x,y,A)=>{n(x),o.push({p:x,wallKey:y,order:A})},c=new I(.6,0,0),l=new I(0,0,.6);a(Ut({size:[.06,1.05,10],at:[-4.97,0,0],material:i.wainscot,radius:.015,fx:"slide",dir:c,wire:!1}),"wallA",0),a(Ut({size:[9.94,1.05,.06],at:[.03,0,-4.97],material:i.wainscot,radius:.015,fx:"slide",dir:l,wire:!1}),"wallB",0),a(Ut({size:[.09,.03,10],at:[-4.955,1.05,0],material:i.brass,radius:.01,fx:"slide",dir:c,wire:!1,shadow:!1}),"wallA",1),a(Ut({size:[9.94,.03,.09],at:[.03,1.05,-4.955],material:i.brass,radius:.01,fx:"slide",dir:l,wire:!1,shadow:!1}),"wallB",1),a(Ut({size:[.04,.12,10],at:[-4.93,0,0],material:i.baseboard,radius:.01,fx:"slide",dir:c,wire:!1}),"wallA",1),a(Ut({size:[9.94,.12,.04],at:[.03,0,-4.93],material:i.baseboard,radius:.01,fx:"slide",dir:l,wire:!1}),"wallB",1),a(Ut({size:[.36,.05,10.36],at:[-5.15,t,-.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallA",2),a(Ut({size:[10.06,.05,.36],at:[0,t,-5.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallB",2);let u=n(Ut({size:[.4,t+.06,.4],at:[-4.8,0,-4.8],material:i.paint,radius:.03,fx:"rise"})),h=ui(Qp(),.9),f=[],d=x=>(f.push(n(x)),x),g=d(Ut({size:[.02,1.62,6],at:[-4.985,1.1,-.7],material:h,radius:.004,fx:"slide",dir:new I(.4,0,0),wire:!1,shadow:!1})),v=(x,y,A=i.plasticWhite)=>d(Ut({size:x,at:y,material:A,radius:.01,fx:"drop",drop:1.2,wire:!1}));v([.1,.06,6.2],[-4.95,2.72,-.7]),v([.1,.05,6.2],[-4.95,1.08,-.7]),[-3.7,-1.7,.3,2.3].forEach(x=>v([.1,1.66,.07],[-4.95,1.08,x])),v([.26,.04,6.4],[-4.88,1.04,-.7],i.laminate),d(Ut({size:[.03,.62,6],at:[-4.93,2.1,-.7],material:ui(Zp(),.95),radius:.004,fx:"drop",drop:1,wire:!1,shadow:!1})),v([.1,.08,6.1],[-4.93,2.72,-.7],i.plasticWhite),d(Ut({size:[3,1.4,.03],at:[1.1,.95,-4.97],material:ui(jp(),1),radius:.008,fx:"slide",dir:new I(0,0,.5),wire:!1,shadow:!1})),v([3.1,1.5,.02],[1.1,.9,-4.99],i.steel),v([3,.04,.09],[1.1,.9,-4.93],i.steel),d(Ut({size:[.6,.6,.01],at:[3.95,2.72,-4.985],geometry:new fr(.3,40),material:ui(Yp(),1),fx:"drop",drop:1,wire:!1,shadow:!1})),d(Ut({size:[.66,.66,.05],at:[3.95,2.72,-4.975],geometry:new qi(.31,.03,8,40),material:i.brass,fx:"drop",drop:1,wire:!1,shadow:!1})),d(Ut({size:[1.3,2.2,.04],at:[3.85,0,-4.98],material:i.slab,radius:.006,fx:"slide",dir:new I(0,0,.5),wire:!1,shadow:!1})),v([.09,2.24,.14],[3.2,0,-4.93],i.woodDark),v([.09,2.24,.14],[4.5,0,-4.93],i.woodDark),v([1.4,.09,.14],[3.85,2.2,-4.93],i.woodDark);let m=d(Ut({size:[1.02,2.1,.05],at:[4.42,0,-4.86],geometry:Lt(1.02,2.1,.05,[-.51,0,0],.012),material:i.wood,radius:.012,fx:"drop",drop:1.4,wire:!1}));m.root.rotation.y=.62;let p=d(Ut({size:[.12,.04,.09],at:[4.42,1,-4.86],geometry:Lt(.12,.04,.09,[-.9,0,0],.01),material:i.brass,radius:.01,fx:"drop",drop:1.4,wire:!1,shadow:!1}));p.root.rotation.y=.62;let b={wallA:It.wallA,wallB:It.wallB,corner:It.corner};return{group:e,update(x){let y=S=>wt(x,...b[S]);r.set(y("wallA")),s.set(y("wallB")),u.set(y("corner"));for(let{p:S,wallKey:R,order:w}of o)S.set(wt(y(R),.35+w*.12,.85+w*.08));let A=wt(x,...It.glazing);f.forEach((S,R)=>S.set(Qn(A,R,f.length,.7)));let E=ln(wt(x,...It.unity));g.mat.color.setScalar(Ki(.8,1.15,E))}}}async function s0({materials:i,rest:e}){let t=new mt,n=yn.deskX,r=[],s=[],o=x=>(t.add(x.root),r.push(x),x),a=x=>(t.add(x.root),s.push(x),x),c=x=>o(Ut({size:[.76,.72,.04],at:[n,0,x],material:i.laminate,radius:.008,fx:"drop",drop:3.2})),l=xr(Jp(),.6),u=x=>o(Ut({size:[.5,.68,.7],at:[n-.15,0,x],material:l,radius:.012,fx:"drop",drop:3.2}));c(2.67),u(1.9),c(.55),c(-1.65),u(-3.45),c(-3.97),o(Ut({size:[.84,.04,6.7],at:[n,.72,-.65],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1})),await e();let h=[{tex:io(),gain:.85},{tex:ro(1),gain:.85},{tex:Fc(),gain:.85}],f=[-.12,.28,-.3],d=[-2.3,-.55,.95],g=Nc(),v=[],m=[];for(let[x,y]of yn.deskStations.entries()){await e();let A=ea(.86,.52);a(bt(St(A.body,n-.05,.76,y,Math.PI/2),i.plastic,{shadow:!0})),a(bt(hs(A,n-.05,.76,y,Math.PI/2),ui(h[x].tex,h[x].gain),{shadow:!1})),a(bt(St(kc(),n+.3,.76,y,Math.PI/2),xr(g,.5))),a(bt(St(Oc(),n+.3,.76,y+.36),i.plastic)),a(bt(St(Lt(.22,.48,.46,[0,0,0],.02),n-.05,0,d[x],Math.PI/2),i.plastic,{drop:3})),await e();let E=so();await e();let S=-Math.PI/2+f[x];a(bt(St(E.base,n+1.15,0,y+.1,S),i.steelDark,{drop:3.4,shadow:!0})),a(bt(St(E.fabric,n+1.15,0,y+.1,S),x===1?i.fabricBlue:i.fabric,{drop:3.4,shadow:!0}))}await e();let p=zc();a(bt(St(p.body,n-.22,.76,yn.deskStations[0]-.62,Math.PI/2),i.steelDark));let b=a(bt(St(p.bulb,n-.22,.76,yn.deskStations[0]-.62,Math.PI/2),i.lampBulb.clone(),{shadow:!1}));return v.push(b),m.push(new I(n-.02,1.35,yn.deskStations[0]-.5)),a(bt(St(Wr(),n+.28,.76,yn.deskStations[1]-.5),i.plasticWhite)),a(bt(St(Lt(.22,.03,.3,[0,0,0],.004),n+.3,.76,yn.deskStations[1]+.55,.3),i.paper)),a(bt(St(Wr(),n+.25,.76,yn.deskStations[2]-.5,1.2),i.pot)),{group:t,lampPositions:m,bulbs:v,update(x){let y=wt(x,...It.desks);r.forEach((E,S)=>E.set(Qn(y,S,r.length,.6)));let A=wt(x,...It.props);s.forEach((E,S)=>E.set(Qn(A,S,s.length,.62)))}}}async function o0({materials:i,rest:e}){let t=new mt,n=[],r=[];[[-4.4,"#8593a6"],[-3.55,"#7c8f9c"]].forEach(([p,b])=>{let x=Ut({size:[.8,2,.55],at:[p,0,-4.68],material:xr(Kp(b),.5,.25),radius:.015,fx:"rise"});t.add(x.root),n.push(x)}),await e();let s=-2.05,o=-4.76,a=[.02,.55,1.05,1.55,2.03],c=Hn([Lt(.04,2.06,.38,[-.83,0,0],.006),Lt(.04,2.06,.38,[.83,0,0],.006),...a.map(p=>Lt(1.66,.03,.38,[0,p,0],.006))]),l=Ut({size:[1.7,2.06,.38],at:[s,0,o],geometry:c,material:i.steel,fx:"rise"});t.add(l.root),n.push(l),await e();let u=[9187129,3103372,3042127,8092546,13672762,3356223,13222836],h=[11636322,10846810,12294768],f=[5597834,7304320,4942691],d=[],g=0,v=()=>Ji(g++*1.37+3.1);for(let[p,b]of a.slice(0,4).entries()){let x=-.78,y=b+.03;for(;x<.7;){let A,E,S,R;if(p===0?(A=.28+v()*.12,E=.26+v()*.1,S=.3,R=f[Math.floor(v()*f.length)]):p===2&&v()>.4?(A=.28+v()*.14,E=.3+v()*.12,S=.32,R=h[Math.floor(v()*h.length)]):(A=.05+v()*.04,E=.3+v()*.12,S=.27,R=u[Math.floor(v()*u.length)]),x+A>.8)break;d.push(Uc(Lt(A,E,S,[x+A/2,y,0],.004),R)),x+=A+(p===0||p===2?.04:.005),p>=1&&v()>.9&&(x+=.16),await e()}}let m=Ut({size:[1.7,1.7,.38],at:[s,0,o],geometry:Hn(d),material:i.vertex,radius:.01,fx:"drop",drop:2.6,wire:!1});return t.add(m.root),r.push(m),{group:t,update(p){let b=wt(p,...It.storage);n.forEach((x,y)=>x.set(Qn(b,y,n.length,.5))),r.forEach(x=>x.set(wt(b,.55,1)))}}}async function a0({materials:i,rest:e}){let[t,,n]=yn.island,r=new mt,s=[],o=[],a=d=>(r.add(d.root),s.push(d),d),c=d=>(r.add(d.root),o.push(d),d);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([d,g])=>a(Ut({size:[.07,.71,.07],at:[t+d,0,n+g],material:i.steelDark,radius:.012,fx:"drop",drop:3.2,wire:!1}))),a(Ut({size:[3.2,.05,1.1],at:[t,.71,n],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1}));let l=(d,g,v,m)=>{let p=new Nt(.46,.3).translate(0,.165,.009).rotateX(-.22).translate(0,.02,-.16);return St(p,d,g,v,m)};await e();let u=.76;c(bt(St(Lt(1.5,.006,.95,[0,0,0],.002),t-.25,u,n,.12),xr($p(),.9,0)));let h=Dh(),f=Dh();await e(),c(bt(St(h.base,t-1.1,u,n+.28),i.steel)),c(bt(St(h.lid,t-1.1,u,n+.28),i.steel)),c(bt(l(t-1.1,u,n+.28,0),ui(ro(3),.85),{shadow:!1})),await e(),c(bt(St(f.base,t+1.15,u,n-.22,Math.PI),i.steel)),c(bt(St(f.lid,t+1.15,u,n-.22,Math.PI),i.steel)),c(bt(l(t+1.15,u,n-.22,Math.PI),ui(io(),.85),{shadow:!1})),await e(),c(bt(St(Wr(),t+.55,u,n+.32,.8),i.plasticWhite)),c(bt(St(Wr(),t-.1,u,n-.36,2.1),i.pot));for(let[d,g,v,m]of[[t-.45,n+1.1,Math.PI-.2,i.fabric],[t+.75,n+1,Math.PI+.4,i.fabricBlue],[t+.2,n-1.05,.15,i.fabric]]){await e();let p=so();await e(),c(bt(St(p.base,d,0,g,v),i.steelDark,{drop:3.4,shadow:!0})),c(bt(St(p.fabric,d,0,g,v),m,{drop:3.4,shadow:!0}))}return{group:r,update(d){let g=wt(d,...It.island);s.forEach((m,p)=>m.set(Qn(g,p,s.length,.5)));let v=wt(d,...It.props);o.forEach((m,p)=>m.set(Qn(v,p,o.length,.62)))}}}var c0="data:image/webp;base64,UklGRrhHAABXRUJQVlA4IKxHAACwuAGdASogA+ABPlUokEajojEkpHOaQiAKiWc6NmFnQfWTvBRtUDdphHqU9xpDhr3wobqmaDR5jUUY6XeSc9lyDkD8z7uvOzscf+T9n/e9+sv+57hf69epn/y/sZ8H/6v/4/Uj/Mv8V+1nvEf9/1vf5z1AP6n/suuB9Ajy7/3P+Hb+1f+P91Pay///sAf//26NUhSHoED+vyf7nakOoo/k/Lx6tPhq1Ef2GH6am1DmePUC+bTcfphslW0fsXNJAFO2vaE8l9FEez9/Sg4mOmDDbfMf2gojCfUDihO637mWVY1yIc09fRxav8UbvBFyT3TuLelIHFhOM/S71sv+6deinclRMRKRkkhr80J2bllEp/9lyE3bsl5jtRh0twq0u/iBxLMJ5ZPJoT0eEUaKzCWKGd+HdM85X7Mzs/R6iYqevuaanbuuFCuP1ld/LeOOBI9wT/UhSLdDl8ir6z6uJhK/F6+mslMxSVTj/WoIPazAMBL4fPohelAb34bJH3pzAP7nBv3JtPN8b4PCwEaPB+uDrx/bX8mdwOiBkCHTWm40zmpf9nIHVkxihrY0b6/aeI3ntvjRXuvji5nWP5mXgyCf6Dr4JZQn5btxzWHnP8QVgJ3Zk9nUkyYXQ32z6hqFanPulbG/Viq1avj9hueGyTnlLRRWS+FjVY4EfcaB3e3HSskmrMbd2KpDv31LPGzR9/GCKO3wJ7l3mSugdgklPq/PX5FqKK4Qqgl6QXvvRI1YkDQqcMw60U4+AlB4TSyi6M4QIUp9qQTR9KqvN32gWk6TzLMEyFjQuB08R1choXEnEdJSRRdCDxqrYdNZrZtLfQoVqHLtY9A7v1FBZPzo/410cUZUUPK8l7TxNO3Mubvlf0dmUNrDsJBpH3Bt8dXASyMcd1l0fFUIK3YmvICsCtlVBflV8cajMlCkFdqzqJJG+04di2Zk+AI8xWicl883VBbE30hEraarX3dFqflWtAxynjT8OodSbBJ+jVPlar8yOSUmV7AugyXFVprBWX/mr1QfR+M91RHMME6ojndpBBSnO/WYcePDbJjfIs0X7HYYCQ7JpKcR1ZGESdAhClgTwBMmILshQ0TjKtzk9K2Fj3InC04F0Ho838arOF3DH1kLGluAEWv0LiFbZZxAGBsJJHzYb1hf6k7lQv1f/BS7vG/NWqMAHtManGZO7b47omwey2Bnsn7qETDt7sXP9Qzwo/SmvR1tY17llAIK6snEOlG2jIhlf1w7U5oWOB4e9y9+Bo3Q/XDyhNn6CDOieHi7dnV6MZtO6JZO2QYzsQyx0zCWQhxVbb2O5XZvdwqSDHiIuLawHF3yJuvVIsSKVsImft5eOFZ8ah/muD3cBcygqHUNoXDbhMluFH0ZEUvzVM16o5VwCgd9R2vVv7++3HUidCvhrkn7aZ6VXXBE2WZTvD6Rf1sgOx6R/KQSC3abiPj9xuUjZGMoZ/zaeFAYfsNdqDQaG3RR9v1EuvpnWuiRQ02M6MN38JaBmZPvQd1IxxyzaIsraDaLWFP4DOtcRnJrCTiBknX+Q4OIPWz524AhGPztNQ0hk3ZcO7+EguhY9AWsU6Jiu0E2ENVj/nEYsaUtqp5N34z5wN++F0x6cl+oyxDEIaLkZcpY8xDFEXBqIrhussHc/N+t8OsoxedMVI/krpccfMJ+M4C7bhFJfFkV+ZDx+ZsJNJGK3BAAzB7poAVqAMpaclWO6IY/irrZ847WR7c2Ezsc3Y1PtS4nvhM8XXvfbDnb8dFPbhyWtLuPAlfRFXp/7YKVaxIH07cMFYPQVo9cjyaEERvXATDRd3WEv2mSWXJ4ZwPPcAgLNr5YpuOt4XI0ISmdIu0TeuDFIWKLPmW2k7ZM4h4kEhDEqNQSap8KHo0BjiUI54ehGWfGx3/mD3sYS72LChdGTC8jtG+FOMaF6WIl4VULnZ09RChkjG01wGwf33OCtkSBpa8ZNr5N0xTR23jzFfyn7PUoKhfDNJTJzhNHQOJcwI1Xn1CjwcC51i7muaWy2Vd75K/TzXLg/HsmNZspVnyPcpGu0yM/TUJv7lMvxXUOZ/H0ShfABNilTNdAo9ONy6YrkA++wGU0T0XINzJ60A+vzQtjZLX+onjvoyVMMIE4sbW3wrYqJ5qZWYiMHfUfwe6zg9960g22xKbbm6S+bNNpndYEKURdzHpxTim1B8LwemaPsifUd9ePouRKSQabwhtDq9bJpWJP5bwhdRfRNNPKzL6KYNd/+xgiMs4qQhqWZJSysbdk/MaPa190pTQ9SP2iAplCQpjP14rIxbreUOgnCjxTICs5BqtQOHM0A57gU645dr5x8IwGUBttEt89vmJ6sBo9LmkyoQEn6cSc2iY/RW7m1y2q6Li1R0E7tCDSCfGmE/FKO62ixpof5YJYoMZTqmcBCk2HMHjRTASCbl37yRbeBF9SGVuaX8dTu4EAw7XFUBh4vxGDBrhwdagoRqF+vGLsNpcX2UCZSoFnf5X1l3y0BmNYDv4YuU3S4IhpL75OoTpdtkBZpqhOim91RJ9VKIvETyWu/QhuTeBdrkArQEktPUtA4UzpmsRTT/z23Ssxop44V8LZfdSTOmkEfc3c0HYW3A0qy4uMvAra6IJvRBzAxfoUJPYRRGofh3ASKlwX2OYhIN4bngY96N3VtQDESoqZgGOio1FN8ki3YUovTtwJZsNFGCWI7zZAus7tJVMK2Ve3nYAg8Tliy4Oad9wp3OdySb5RSfzf0YZqhcw13GoCo+Z69nslMr1I8rz3Maxor9SBT6tm6ogRimDJoBx+9XO0A+dARz+7MgTxvxUqLI7eU1D1/IANagPX0/yM84YqdOJCrN9XHOQgIPyLIoNer9enXGrCluZiaQ/Yjoi9g+AHR8OgMNO5QqvGsKy5mWjDX7Xk7WiyxsFLOw2350C9kh+zRG1JOM9BjtG106x9pRtTYBhWr0Sm79gu8izcsw7Uum/aFsMAVOoNEkp64bV7Cu0AMpxY5aYfjo9BRF1onPzwhR12rEgnBmUwSaNGirmNQqgWtOpwzOvPI5Mek6NcCChUzlfudVbYb9NEBZC2uc4UuJt5Wl7nKlTZC35JWtENBdRmACud2rr0M+9G0xylJ8uoRSCPQoOM//4DcLoMP6W08F9rX2V8/zBMBIhPuNvrC/xTx3jYi2F/YU0E6tq/kR1+XNCn/GbYUOxUT0ipJTRCXlzcjVJKPQ2JwFkGLSZJ3jZBRe2Nftu0NzZDIfVg8O+muH0wT6a6OK9PvmOO/aeWcvh8uxYaVDtOez/l7yBjoCR4QYuICFNltPqq08VClatxzZWCRhm5ScXE+/jnS9zpAiFc2ObXaQ3cXQNguIuCbmRE32lI8oaUTBVI/amlgpxaF2iWXCX8bEBWiviAGHPlRRu9dwPzt2UTGKOstze2OR/HcqyXctE4ef/bfVQNMbiOmzk6/UJZ819fnSIy37lF0QA9Xpr6vHVGa1RRFybzKxLvAw0ARCqFfKswPCOr4IPXvXzKxucimQak9R1nkPiWHP/vxZNKm0UHFUQsfaKUWm4RLTs+S5dB90f6Vmv0qLew6i5g4cy09T0SQ22LZDY0ksxNLALt12pOEkWaCyj+/+QAWtLihhVKJ/ylyCL4gofld0surXDbftjnQWkk2xpg79omVHfAaunvGi6950g+Su00vpM1nC4E7xaD1kU61BDwad4JCIHKGhId9Hj96bYo2qxitemIKVZNzd3vtH//6siNSfY3037aWhwgzfPeVW4cn7mEmx7VGQsiogfCsX3BeoeHoPI6Wg8+d4IqH1Y7ROKj8pymqHsRIrGHOPbYl+KpT9D0MoDdkyBt1bCworOPsv/vNIkdmukQ7DvuVj7SPYso9ej5IwSEUEHiQuy2D+dsLiHzCkJLEnxd1xVo6WGdN4GTZQ0UwqMeEFAyC99vbIL/5T4DDtWii9Sizz3eaCCtBHR2oxgWhav0c/zHwn6zamBqiFGfW97tSR1Hxjfo5GQBWCA9zcsuYCeOgy/Cf86tm6mGiGKF2S8p0o28+XYc9iW4GApYeNCpw0WpeAkCOhMsicB91z9KTwAmI9s/Ce2mK4zhqN66u2GQ9wbNv1VKApTvbo4OWSa225zMbjsvEIXC8FBf7ZMgqWSS511Q1Hw2wONKnipJo4jE+zsbAbjR4wLaB697mYCfs3nO9JX3Annl5eXVkIZP3qMwPMe555WUeGhZdz2ErPkKMY4qYQFNpnOm6+fGTAM4xEpxrvFnL6ZOoPtuVlY18KZ/HAY+vAdYEd67/2LamDJhcjn+NbhGN5YGHWWct/xwQHtwBBhCL4gnSobCJEiIq+oYcjIoqHAtkdEA1rJplSjLAFHpOhmMi0jOu2K9+2G6q8kCgU0dQi/SxI7O8HX8n7GOYtw9kP4ULSabf/Aitc9KrXw8KKwRQn7mD/kN990w3tqOLToysiGdyjIPIgeHRNxLCa78baqzn58sZsfdme3GiPoxJMk5oh373G/3l3gcoclb4OGyj8fgJRK2kcL4cfc+0KrTA7Xcz8b+3NSwN7xPM050irOQcpP4DK46i5n26vA6IlBl7RSPuF8KuLOx3wjCInac1GEYEDE1ioYZa/tR5wGPbk65ENgIFUqDlMkBg5GqDunfnW+LixIj4yHOZS0hT3uvq4lCDrRPOonNwvKT+no1v93TkiLR87gLVeBfjiggMW+nqlOOZ5aW9RfOh5NqLAAsZxuZpnAA/v2lBMSjNuqvYuwRQWW+VWoPpjIKM4JDRUm7LuFt3QkShG2s9T8GfAytWP2TwMoFIeMAfyA4E0PaMu/gNcpimtPAG3JOldXlCcj+0MpWtPEFm0rCcxrQFUdmxZoy73zWmi4wo0U9HCQolt2mPc1SqliJbR8J4igMC3xjU5HdnjdweHc9lNVSgZXuuaUX4T5Va68269fEwV7+7OrHGL/gFPohlcuikm7YzGLiAVPqGs/Es0evcQHPrFEL1Zjqj9RvVbXiypXBKihPp5ReVLvsXCF4+1ck4F89e+1Stlux9y56ZEa/5c8imSsw0S74oa2ZBObpXPdbRwC4wtiUrlUOGJqP18At/0BcQaKvciFI6TojO+/2W2Q6N3+Apv1xEbgonF4BUK9HDS/gbWBrt4gqhnOV1p0MO2mYTWa1q7K764k345fNbhqmqDKxbkQwzhF7GCrRyw1ZsFsilvp7fud/9y5C8rKGhdVq0VEmnb/FJ6Ivllo7hrLeIQIE7bvRcMYNAjdYKwj1NRJkUJEcSdGrCt6Fnsi3WJNYO5Xyx6vsMy329ctUK4/yYS9FG8jv70N7RhRIdWaF+2GXHjSXGmkoyEHSlfQsVDkwJ4Feq5m+4MysVHgL9IlLOj5rhr+zXaJh1MDRIVhJVZv3RCyCh1f37I2gUIwW2+J/kfieTJthSzFY8uJLfbjFekWG2Fw7htO25vGiH8o/axonGpMxE38NQdATmWifQmoM/wWkoTY8PWr/Ehaf9V3GNfDE+FsLsPDviS+PW4eBsRidWyzmFAMagB6MHMsZ0IWudmKYp8djzdLDuoff1PobQLDwswE/Elx7e/JP7OybrnSjqHjYNtehIADiVqC0ghJ57jC2DdesSxFTSqwl06dASeIl0yJLrQupSngC4ouTsFKHQoYeSB/QZYsBRmxjw+A4piSpBPJv3Rh4pasCylHvWkimMwpwXOLWVmBxE72LV6SX5aTQQdQG3VC4KTbw4etWY+TAbQaPPIKhdCtGzJZmi69SDUmKRZCfyBKP+8yEJF4IR+vedLn56ejePdC7q3z6gV/Zr3SnwBjdtuaN20LFIcgBfXuHGxNc0zaEPaapENU9Wh0ZzsL8C3ZTnTjvUL2wF2anKvfsVHR1T87tTqrrqf3K4c20nPQIW/Z4tFCF0cN/BZ0vJZ/4DVM9TbvI5krlCojyUSZXWnUz/sCzf5UNNmWKAZbsK3o9Bn6N8F+FDeje5vhFghs9jMjfrIXA9AdWw4f+JtLw+ahtBAglRhMCMfgC0YiStB5fGIr95gihklRCoFXAqM6YB1roeXUJUqogoEE1wI9xHeYu3g0kTOJiBKOLOqP2foR1LHPRhP9wGP0zmHlSStOivaZnu7DALjAWhPWTBScfAFE7sm5OJbHa9hb80oLOZU0X0B7B+Xhy3NTVNVYXcmRnP+E0aN2yPzu55ovhywyngG6b9OsoFlVPzu6hNAVf0Hwm66TI2O7D6U3DQKRAtla9LH6XtoQQ686ZjsjDldaaD7Kz25YgZTHvZJcZ8XG5KJeJtfF3lBTawh9MKd7AKUNdAHv8NuysjJSrwtIrdKB+qQRQ3uM7lFztxS6igOVElLh9BJMbS3dx8f5RHWnG9dpTP9hEUEFyx7qyoJYR3AHNylzUXfFuvkSBNmiciWWnsvFwNFU5bE96Iis1vLBECfng7ZQs5ud6qHdEumWXtYh+c957Q/Ieg6xyO34FcckNOIOupcDQ+0sSGB4835I0yoCEjTYbObCuGIsJlnKYVBvUSYDCQqcrJ3eWAnmoJberpIJTwD3ET2Xr7Imo6kk8A0YZIKFAOFuGdc2ukucRcGjBlH1FkOATuB0n8WIk6UPCBto0GRe775qtu0TLq6LQ3QjtK5mjyZE7Wqf8ssxPT7LI6D0VHf1Kx/SPg9toQ564Y26jQ756QgKnjLZKCqRwMYLzpoJqDPRe4nUdSVUb2Lfpdg73g3PnuUtsJtfcZTay3nUwt1uF4VDtHO439auta8hXg9W8nXdz+H3CFA3cggnbZuOqVC9ChQBnsWdXZlArtWlc1vI57/kiyvNZSzc173/YDVUqXV2v0Xqbtar7iggHrw7XRFyiju57tJUCePS7Mhuq6fQ66UFAR4vsdwNLXWpHqIap8WsYxihJjtUkCe+oD2f5m99byVyNm032OuHdZrbBLTrwa0rr17gaJA/pFB9gCxofNHL1rOP6DRXctSl2PXNxgWd1fwgT9oXuAftsav/dRu/RkwxFv/kOcFSX84vB6asy+NQJBqQpW1a65hQq99gev5Vq3gxWXv0GA3tuhwq4Cl7UGtH6vSL9UmUWOTKSWmc42FoGz9vZ+faeN3GKp9lp6Iu9uH2ihddXzifHnLKMpx6vJgRUoHvrtsFQ7USNOpAh+zIW0I0x8F47nJZrpLlDYhPK+dXkdqvsFtvOo1Aq2YiFJ098ANdYxbEYJJoFGPz33pV/c1px2L6JAjKoUB2d1xlgikmSjzbwDaKxsGvFD+Ttpb2VLdcG+I4UoyHMTeRMsyQyDeQoijuFUfcknRBPXmPCaEXgXkQvckkzeS7WycIue/HirTjjv7s9LBPwwqfJelQpczHYkDOipfRqljvR1VfV8Cw+nXMEqeYs2UDy0YIm1Vrx6Dylvnu6jxeSYQrqKuKNhnB0eFWyMLYK95pBNHhSvwM26e1NuW+7KcNF7CBdoQlCbwognEW5q27w7pVIyepaFyQh1BdsB7ALI23CQ+0ZROyTucJsZeTtaHueLUxh6pMFQQOmp1jM0l6671EfYTtLCjqP5I1Uy5wkM5ypRs4AQaekQvDme0pa6RO4aQbrZ1dba9x7H/+Bm8rR+yU6VxSKz5fsHJISy+ufIEl8xY6qYClQSw90L3QoA45rDU9hC8tnaQn/4Zj/waYFn/GqkVnCUJpAroLNp3Z1rGcl0ufwAxSCAbJsqTIjr+vHSCbNCfF6HUJHuVVhNuza2neRSXh0yqrgAW2v7pec5n5ppfLWv++uTG55K/AX64c75o9HjRqwsrRR1si6a/6m0a1uaGpoDmSB1Ltrg6HyxAHsk4HeEP4xwU+cIoEnOmP/ra/FACUnH8TyT7ecdIRu9565uQT1ge7B9V1nAKoHLm4jWyjN/U4mC1EJtlvR2vxKFxLBgo3qHmo+GZd3u1pMxgu7Td2laaWU4VPG+1OCocX9wJkzL6OV4dt1xBAQvVywZJP9fYBNahwC29uXzQm5camaJMe20JwTE3RStvz07IDnG6p49dFYVQATr1I/pgDlvitvFrczXPiebVomR6qTe6KIxpSakntweItA5+U+9V4bcrWNYGAiScdwFmYqB/eJ+c+TTc0ADKs3DHSAVShJLihttdIjZVJjxxt2rWEL8XO8/lFtdE6rHognO/Y+SlySTmq3WOI/BVVx6fwxAtirZgn9HPdPBOCppZLMdHq+BbYeOeUF3OTSXiTtC5FdQ+8WkxMekVza4XDeJxd8hbf4a2C1TA++dftNpXxn3QjJmAIz1fn2rggFNFXUqcNUtBs3azickwDonkA6qOt0eNjev+3Vc/zDgqcmrFTIkoyspN8cQJarKQMGD8QIciZhAK6FdXPFWK7+7rQ5aH2+XZYkfV5Z1f1XKOibJpMlFGJ3ABPPuucwe0zW1pR8M0FwJYgiLMbccD1aT08/9SESvpsXu9pdVtpE9QneYDIJc+G8/WVVA1sdUxxTfKOGhggZoI6aY/hK6fNVc0eA4nSqXy9te7ySWDWZPfgveLibhm0kx+a12MPfjXHtZtZVPrGXz31PRNWwKKdOEFXPlCO623oYr16BZ1vrC5zTKmu+9cRRqzvxxnjC5As5onvtkoemEUYQRk+4ujOqVBeRtdcxNCVGS17FC/J53kpH5OWSWDwPALMTuXaODhpkzV/Ei9bnkOX24PGDAYBJaiRok4wpL4TyJO3yhDgJMWz2Py3lCgL2X5n/uFOOPzjAFjpgEbKvnH6kDpeD2H+ZLql3ed0cidN3Xgg4V1ZCo2Xob1ZStQhO/JINmEHcCqeDaYCVYUalE/fw/anV1X3fdNNsP9To+5HzHA3bjjhsiE4lJ0l0cC4Evgd4FakC/qRcYhCqKIzLeZo2HxloBkrTBQkl3ErmiwtqIKpPKU4/y7ZkOd8C16Vwr9TJq4oIFbcjsfvA0QcTiRUMb9LXSB3DHevA8ATqUkpZNqT/34uSp+hFrEs84OpiegGOOT2OevXDjlHSvvUNyjfck6tSseBbgmDTeNLajec7cRgtZj3wnx7A3zOUFRcCR1EksbL+mEtpHd8H+bk86jMCZST/RBCNFMbtTEsHcxz10h+YjaJJJ3mlq4B9v0LPTMWKRNZ8TO3nrYLdbxzvM1KgfCwZIfkvxD1ON5NGu5IlhwsTQt++YzxTtD7xZavdVV2+G6Lm9r3LHNa5fTpaR/sCEZxS4PkEndITyptl7D/f1p+qkikOS7ilr14cxh0NsJr4XycCXB6ek5XlOLd8MWU+ePnZ3sDFNEJcss3KfrKDdaT3/ic5UYS35D9adk8wan2i6JDKOiqPXOzuC4BHOiXUNC5j4fhSjQ0Ev7y0+9TlftTGk16XAOlRiTNaDpJ3nBBbBXT7k2hym3Ay7M99fjRvK7E8ATmqVcxe+dLp/W1jRs+5fIpXgJDuO6ptKQeYqLENrrOHbWGRlYmfL/Az2dIg0Gvk6vNJDOCrZp7WzzZD0fD02lctRKNA4JyizAKnCFogNhdS9yiQw9dwYnLhE0L9Bup6d4pAZy7gvjXW4LeKpm9qDZUvIzoK15f5xdZV4UotEW6r8tkb4ZdZUw/VyJUiZELuFm2J9s428aamaTSvpoRhdwDKN7Fcc4lu5KEYPNinqr66LixMU68qKY2M2mCV1jEv5S41C6iLc/hakOKTgaYE/DyTQkXLbndEljdIifBuHNw+enb3sbxXjQpt6YpNqv/YQBXJk2wOka/kPPazhCa537m9XLENKEa8e+FU1qwohqNwJbCvvIoLuKduTEXFJrJbZ72t7AkFezC5DQOttBOq9mCcTmletPAtXqAl45Jc0f2Toz6U+/2RwTxLSxyt2mAsmK+bcb2xfgtvorJdE0lRGzp78nerKL1Toq+0PF5MraP5LYbrvEy9ZEZ88/mLip5YjDu5rNSdjrh2QPDTeIyCu5pHPBlkZnkrt9n+jbYA42x2JGdtD19GKzzbElWUaRUJFgYJI1jYaFwFV1HuUeufA+vgQ28+9+ZjTfweMblvn0WhjPByNh3o6E27zc408+xI8hP73+ZhuB0h3fUXPcyP9NEVr1WzAuZssuPNsL4FroswQ/1Op17s7ya4STyTWXDCfN9cI/oZnr6Q3vX1gUMqsdt40oqIj7pZl642oe+ON7jTZIpYHgK2scTR1dkdOeNgA/gnFXyObtj+n8bP335bBsocNzcabMoZI7vaqGGi+2KwLuPhJNED3euRAu6gAoXuTEO5zQudZTqLCbE7cpVanZRhbdCpMQKTB4Y1CVoLc1D+nTgMqufqB/V6JkfWQR6nQTRDS4y1S18uvOH8kpA75Td1xEqd7X4hJc5Ll3te16y9Nw8IenIlJGgiHeMPCsmwEcSyv7G7/koetII5otR2Zb3uG2AscRDN6+yCnTFGt+LtA+JU95BhPOLWp94CN1KZTrBU5wYU51zoklTRCA/tI7BApYDxAFsgKXzX7HDrvx5UkFp2tPDs+3gO/2b1WuctC9PrjncjE3VYETIYG1DkfagFP+yJAjsALOBjxST+aQ3nITFH1flyl1Xooa/fISvmHmKD+djyQ2fLIr8C6ofrQgY2yZ/JWfTVtQdmZwp0qgMz48lhfG3f1WWkd6mQmb8SCCoKL4B+lGNmZhHvn1xcfDm0kuniAhNOYHYYEhQOsYpdK0jrAwRhu9oXo5/kuqR56yDTJlaUomfTM8aS6fQ2+KanulrE6gzNoGvstgZhGjBYNFYhayMA53nQn1isUmfxf4/NqAjib4rvfoYdbJvgZN9NjaENIccXupQ0aFWma4qZt1C4VJKWMpUpWucxasphy4uoKTOdSYzcD56G6zKoNN9gxcjR1Y2253+mjXnE1B6/EFvtVI7+sEMTYmPCO0llroDfKSaWX4v6WIP7xsV50SwcedqWtZtQ4xGh6kIxQOkDqXgKq5lvGk8LFr7FgTDpRrJbA2cQIvE5a4Lk5WW1vS3B0Jbzpp74Dyjy5pQuTgY9n9FOIrCeTeo/jhvpUNnYWdstBpp32vu7xSNDIbXv88c+iz7q0ai1n3jVIGsrQpFW2X4IS3Vp5vNlxpx4zuOddtCBCFYR7Slj4yLb0qy4Nsi2Aery6PKhGqcKJYY6r8ep9SgeJo3Bb/hVhwg72PyoWd4JbI6DE8/8+FM/JGKch+wWY3m3oSF1hHXaFOnPWKOlWXLhpIZLZlUgRxf1+x+kMTcgSP624NMOd4rnWmty5/O7IcvfAdNcohccfa2f7KdEn8d874U/7cVC822/v6nbTbIZjHPb9xuI9RXdKu2d4xgb0+wQveNoT4wtQskCKvmZuRkYW6H/SxwX7eIdMxAJugp7mMjp3LOx0EH5+EkzNGdDu7ZWbIr3zZ9CwRquPPcCwFXPGR6FVTYLw9u+xPom3A6FVI8roY5+w2BUusNw8NW6fbndwS9qdMIB9TB2qCfOna4Sejt7exSLbli7dUUJsKAVtKVVDhsSOt5UxrEF2Mo33+M3MJsqnFmbSTkir/RJk/bXr19LngpIHkJVHpLQX0VtMBzIIQ9Z1NaYsctdAu0rED9ZW5ZyR7rywGFilehAdRidn+83R4lOC5/fEBDRx053wFbGFewWMZ1c7RkjzOqDyeW5p9h+y6fKNjnyUoQG5lyifKiR58w3xNPoNcvVgx7YhK1KsFNIGFn1JKzmTl8heqHYQyILHMENTGmL8UkQzKvluhxaF0IpG+3KqYzkauNdgQ89G54HKkW4Kmh2Ik7qDVE8d3Rltuwc/WNkqvbJIT74cx9HonBQHKrhIn2YzhygSgwubRl/0pcenYNSK51eUkhK8IFsXef5e2w3U+tGEY6N0NUZVygf7vXHcDNnPBfpMs2F7KWQSj5GpSU9i97eF86SFdHdgHQfBJFZZe1hdXcvSWtDOGehr+nrqJZZunI87TMDARzBk7BiEC09pdqwFpxXLZ0MLt1H7+C5Uddm4HwZ93nFWoFjP2utLv4w1uffY5aqFUnbcgN4DQWqnhGBvq5NFlkuAANpgaTecl898VWy8PY/6J5VNLvBFe0ceORqzixqHISNGvPJK+hgUxxjwe0UU3eSRbFYr6/0516/FYqWkfJgqELRxoxVfqcVcAiwUD1DsXNPloX8QqNNwioVmaiEQs//V2whbXD7UvlbbWF9BeROiQAoX3vRBuEhRAA9Hxj6qJTMKBCPtaM3OOQ/O+tAQbCWgMZ2fSZ3sGVi0kEgf9vo5oEYElg+TO1/DQF+biad0/y2PKNQGxLCPStVXJeRE/87nGmaB494Xsxe2aAGAvJh3lngyFTOGqn1nEsXaD9Eij5wb9F4b/7E6fNruJ1ZWRBjYNsE024x6WWMoDzRtU6j3kKhyj6JtPXs/NIeB0SXwW6PDkJ5t90d8bOJ7RwWSDANPOP6i0OSWSny9CkLZfHqrRgNbBpDI6FQb/bvQgUe+f1HUwZJetMF74x9fY65JCkts+44V9yJs4DmbRX6mxm/uKG/o1OJzAgEzDiXW4QuKsmTbZmN8AUTIdLdoCMWxXr/q5+mxzMyxkcftI++3pGvlBzu/vRz83SwTIguWkF9yZlj+0G3s4Ujoo9quKjJ8DyjNol8aPS5WJO+SW1jTJ2Chm6+bIYX6RyvNisP0vdvx89olgI8I1oNliqVIufyGcC/XQuB21Nkx4WVtSoHKccvWpTmOseC0nTyQWuxCsuF47mMw4m7QMJlLiD/ARTe+7QNLHpJ8QU7H6uOrZMKqtWIgloVV0VgJ2qr4qhdSPReKmiTdOJJ55bSJkJuNkjD+Avel0EZj8vZkZ9ZGx42pEYY9XeEsx3lP1Vik4Ax4SX7XzwO2hgNqG7Y6tLzSlwIg+o3oK9VRZI+iRE93CXmXZNInffTz5nJUEScfEdn1wwhF+ajeKLnzg04PpObeiaQtYGVC47QWVs0uXlANCGEaBoHURyLp8gL0B7xiOIuKObZODRQW822MfHyYGF/QFAAIjvLev/Y566mTh7Jkbnpq4ztj5DD3pN5QLux7U/HW/Su7uMvQQ+cmcU4FoIqvBOv54UnPfEfZRVbhrNXJBftsvrAtxEKPwd8ujhwtaILPlokSdLn/k0ysu1JJUoh+fUMBvkmJ+ixuZJN4C9fQsEMeLUwqzVGqyyq0mlewDgVA5bn7p/PayrnbPRqg1adfXfjzHg1ZxQ0PheofL1+pE1oJYxCJP2X6gUlTgu2rNxseJE1eN3kB01HiqhIvAjd0ARSfeso6STd0TfG079w5WrR3/g7Uzkkq4kHn7V5whxmzYCpe9cWD9xmBbiS5SdswAzKz7yXgODO3/6tlsZT3yvex6faaXtPpyF5lSNugHtZK+NLSn4rRXktVW56TVKe5OTtB6eGTZe9R1FUaoV/qZyulxLybQIQNQQkobw7Huy+ZlGPbCTz0IhJOj2IZsLIHLneD6IX5dxNBkdJa8h1FZCaTy+t6V1EopJDhhs2o3Q6tvS6lccqFfEZw36zfPUZRrZ8lT+NVdVPglyCt7H93AZmZV7FQjUx/I1Z30oKOzgGIupPCVbGFkdAF5KsgOoeEXms7HuxDdknSou93y89YAjrlaCe0IvpIXOadENFLxso3AAcKd4/lzXYDrXP6oxF4j0CCiVEbB8yoFa+awNX28y0gng8OXaq01lEuvjqMEmRxdRE8YLsAQCuZGrNe3DecDkJtAssDgnWjl2JE7CypRXYcNFX5UGvKNgIha83Cbpco0iJeYR5CX3hlFolpK6ed2xV5GvKQgbBmh+gNjkGIBihAEI/pXyOH9kcoC2jFBPeJhiRrqwO+poUEIyg5uSHc4pQPXcpopv+9ACG/+9LU5oILTqcPGC8dXAE7XN0mYYXrYLiZStUjpqIJQyHdXx8RFtgV4hRwmq+MGg1S7gu5eTkjD3iLj9i/07IeIJcGi/2WxVOSOKj+i5kJPMzgoNQFOeekaXLMkioTaLOkm5SGPZelvA8qpgeMxppFRg69rexMrhJZCmwPy2kPuVd52mT8r7MHY1SqEr1aiLTe8XytcvH8HF1Wb52WctPDYwXI85PTrYcilBMBDCljZXeGh+x4nofYTqKFdKaqysGBG7ImiJnMTNJb2sSGvVphmyGihu+fO9XKSaMjIln45ZZoZS0Dqc6a6NS6YgYAcf8gc2inj3ayYfpyzuOLTwDLAlRBtkkjACwMAEZFOYqpYbeNjVIwvHoW4bXRoH/TI/NDgwuWh8ItScSnM5bE9e+ScywjgoHjj6T3SnJuQSUOLEzHcf8RCCV2KaHXwfeEF2kriFOYlW20W9i8mVnInuC4KaGqH5nMQnmQ05Q2cgCwwRSqxRB2kSV1etcIX/rwYLbbPnNKMQiUPXrQPeGeVP0GEkHFdFwREhjKaYw4ZNx5fSsLIRhIx5jQYo9TtNtEFMqExmk68O66tHLXoEwArn6LiiU83RCmQskZCEcdqNphJowQR4AGYg+Nylqjp6V1vBZwWFBb8qUVLoKk22TaeH4ioqWvrCWAhBnmAABlbGrR0IXWmD0/hSnTN6dXIYmYkvy8vRW+Ug/oz4e6EZ8NCRqMkGjylt13BzJlCBXdjikDi67wBH2qVHZ+NSDYOfl+HEAqqOOhxMRquOPe2bsX5B1j8nDi7ccnnIW95mD5D81baA5K+ghv8AwZapnUu5a50sWQq78vaDUw9cC7AxZMqUC2asnvNm7fKYXGOXIFhsYJt7qh6aLb6hTk/zBV72sNKjVgLM+v3ggQ9FraTTqlV6+F4sH7zPPlB2NGNTsFlq2UlCwgJRTuoaUe87iwPOxRRulZfV+ZJ1kyMmubWjKtDLT1x5J/1h085FOnYl1vzZTdBYsWf3OvOZbmeE5o/+/SWOmRtRIM7pAlZDQs05LJSb3dr4G7zznU4Q8zngBN0OarE9RCUh/aICDZ5jXEqExErC3qxc0q7XrauVgH4KkT3iXTwzfLWCsImSBpzQ/jyFwqe9IJRwMupwPHfrNgBkltYaGHCG4XRJZl+VcVR+y2b6W6/5L/pDoGAys+GFFCfCAstQy7+FtP1PHrsk8lQ9HG7GvuTj/w4VmueBs4wQ2NkQYhEm+C5BesBDv6jaOOLTe+fz019E1juAgIxcKBziu8B6UgJVtTB/Ocrxj6SiUEhczzm0fYWiW6NlF488hoZlSFRcHR6umdhs5pp5JcnSpDG35uIdSRPQyHFk6g3qMuA1IyRPMI/rQwH934m/6YTEB3UcIfNDwJBr5J2yDSlSrrSlzZ855fzd9xx2fvVuLA/v2Fr7Xud5rxW/sGjkZ7Rvf2eYBqA90EwUW5mW3X9OAJT63g3SoU+ruujxkhqcmJjiBiebIgpQ52Hd31CqEmzmrgOpMfeaKt35etPA4o00+FfbOmjx6RqPu159s0RczhnvkoLwKzZPGkExZMrR9R2PYpKZ6P0iUEAbUFjmdRBaOHe32McHur87UYxkde69t1etpMODqyF5S5zzjcOE4ec1f44mY1xdUq/gn/zd4jiV0Uf34JdmLilAgUYQWJaGkSino2lijygGx4MMy5MadF/zuhao8ck5egrwzYjd2voweyEP/rCWL8m3kuUWyGCnOquUZLkGs077C2noEcbKS8vmN1oNmHuT+VJ0OW+O8EV2Poww6qKEP/4/Kn5AD32GFYj2xjFZwuwZmT2DccHE0r8KZb7IHsKhAJA9G8alFSqInLWWnub6giW7iBWJlCkgyzdjOqhRIgTWUMhSXeCrDBy5+NjDN2yKBRpZ7GVa0Gmzp7U5lbqvVASut5vSZJUsmSAmSUyxEtwKTBT/nA3OIpnAbklVIRpYIYBRcDWB9Qm4txAlX9ozfYXnIHAJUakk9Ow1I/llcvcQU9nM8uOi/8FsjieuBNslMSsy/u5sgertCrLNK3451xVADqk2FBbp7kHMn3d1L2SQPmeq/FffDlvi15TjpyGwNHZflI53GaN1B0JQqWD170/toL30UOSiy+tehz3A8htfBN49cas9vGdXssgtsUXajIBIxLt94QuUTSYYge2uqO3zk/R8RRrrvJ29gg0+YzZ//K2ptopIvg5PH2ridexLTsPkq4OJYZmYzbJ/VtRXgZl74uPibwmUyDtApmUiFXd0NMDakR4T5ijt35EVQs2XDnXl97/nM5+zkPbgG9V8Jwm30IVcDvdB9/39H7Yuf+CyNXnDshlkghHYbWQiGmufMmYmFWMlk/HbE91i6p3sbeFq3SLL1qUlrco1DgkpUrA9bclj+fTfeu72a40ws2KQ1H4CAKx/IqX5ddkfMTgTB0POTBtMVh8pZMb1HF8zrp85ydJ8kU6eKDbiOByB53+waaxHwMIh0sUZDAVX6D00dNP9VeANXiE609+/lIv0MAHbb9yL6LXE+kP/83H/wFYZk2GF8DQ+7rH2zvJfyYua3x8kqxG9Pyh0vPH4jt2TiZgUgwZhlIAHZBscQPjIQ/fB/PeLOWSaB9bdRJeOnpb268LC7HkQ8GyKc+jMhzWunseKtnSQnDH5gH+BWj6Yq41nAoVc5C0LEGRN6FKrOkuE/tJ9hfB1YSz81LHnFuYhgFbHSgGBElBZALoGtdDFvysG0eNyZGPEln3RNUtUYcrRcCrREGitoemLxu/oa4m3vMUhi40u7QLqbXKg42R7DHpv8QUn3fvyHxrO2yoEFwGEfd65zhOsNvznFod8h6YfHqhS7BLftL/zKeelOxrZ76oOasNN8PcnSkGOVhrOChL7nEGzwxLiKzOuD4srP97Dpj/Os76u1FHNnd2NOORQAeiQi/CVlO1ww0vyhMUzBPfFUJhnGjVDXHZaHxSCdpB1hUi+j41MI+k25fsm4wPb4bHpW4gHnYy3cGfxnP83WinAz2JrMn2sN8BMTuJAm+sUsC/L45oc923M+p8VQR/QE9PYOZPK0UPT1IzkWGBT16SsK4dei8+oiLYhhiac8dK/ld8WykF2lEw30cGkJXExhjJD6CbKH2qFvVQozvnF1XTpXTD1kIG7ObL5DPIOXFCIyD5uUraUlUv/VFYcdqenBkbybeNiI4Uw0A0ODqsrPgd0COpvImx4E9xpIrH6snCyGhV219TqRoDB8cT6mABxKWnEmE1qQB0EzKFpefPUvbqXMlIUcGjsIcZYrLLPXSibTchrOQHJLroLnEIKXyJxXzZ+j74igvLA+KDkgGIkSNSNqMqXEdFXg8g+bhRbLwR1oFHCijOJatlHnKYC/SIQz9zvhAxWArDs2lf7myRTgHGiSPvRLZrlZOIGwmppixwS5oGED10UqukrHtMr3OEnV+mqbFLX9ifFskh1K33XEe95+o4lWe8E75rl8KNevr+NuKnbXHISLrEF0v3WXrmI/jjGcPuxA/QwR/QqNpJEzBug6/Y6egKBbQLHRrcZCPph8IjzUExXu3yC27ySE3s2VzG40EKA/HueacLonPNiGjBx8VEJ4onLUpuvLBoed2LeMtS0E9wo9nnthegiuOVbavZSouPs/KlfFzQ1tMgDMx2bPN8Y2o6nQzL1UdEldWs/p5fZPar3pNAF38rckxd0BuQ4Ds59AZVP0udJLFuQyE6vTomr5E35aQbcDety3YfKkrYG54X/KR6RKJCN5uVZy3BK+oSJqnfjmCmKHUyeOOy5SPpWzpB45YCZvM0rq8XdW9rLqQccWBXF2YV4MJW01BxMDUydVjqhMyiKb1R2rAKy8cs8iAQ+rxRdfRid7zXkWKB8QmFHDfpNtjJh/3XGTdAMX/7tsa2fE8YsTp1tSdrDuR3kzirRSHNA2QqWs082+QNdyci3F1kqUJ+7ot3saECcXlJYRPy4X8SXC0udLA5YCEg+JWyDeh/yw6h8r5QmRymons0prVGfBCOqsjahQx+7v1TwLHkuRh1VCky0keCZ84TVEUJ2raLMLgFjgTGei2TLTxSwzNQIBr5chSN9FYQK6EIFoBsW11j8/pr7I/U3iW2tVFXLBBn2ENFFB3qXu5ya2GgkM5sre22agUnnyw06jy7MKG+6gpTqetw4KspDHbG7rWTc5kevaGrFrrxHPDQqWcJVkv0NqtWTG6aDiH9tjyMUvMQChToKi1FaUD5vw1fCJqsHMj/Dhqi0p5mAt9aRNrYz/LvodbJllOwEC7xCkHPsoUxLwhhBwk/GHtDIq5IRHvsjjXROsR+/EDMuUstrwTPY7uLDf572gB7lTrrIeooC2CSUK1iLbCmZzYNeDzWQeabiG7rEwEsUUCJhcU72QTfXWybdt9RPTeMWeSmItzmiZaOVjDeeuX2AlJOvTY+8m2hGUsm7x71c0DGbY9lwXarxpPUuOr/2fYuqiwC1g7MuRMO1hfl09MMeY+sOZRj7pfE6c53SCYRUH3/ajfKvIhGu8S3ulEyPp3ydTwVSz45cbmjIw9VMh6kX3cV03rsRCUAtraTLRrQvGTj8D96ZazZWeY/OF10CVSxSueFJqqcm5fAM1XsqOb1pBdJiEG1tsbLSS/J6XxpuW0M8I2c18H8AtUD6f3988sJJxNoNEZqO+PkryrkvN4bdcYMivKZe8nsXNHJvOKS37JCV2hxlXXaZKBf5lfbnqomJAu2/3+QbNRleP4usx7Z53a6UN9vPPVwiIUZP/N5Rh9Ms1UmpIu8KPDH9LWhU8SHRgplh0oS4m+i2gs/YubcWIVrOz0P5OLroh9tygWUM1CoLMVnaX1p5VdL4BPBOS//OlzizZxBJLxoaKeuAhQV7nlndvB0Fc7kpfDpjDYqAsEucg2KvMt+8xKa7KQLIcJ6FXFrhnHJ502Xpn6zv8f8z20oWDDyYgP7f/pJbZn68vZyals7NcUmzYvQCgAL2bIGtiDkGDgdkNuMBQlrF1vJ2PI/nUd5/sArv4MIycowF5sExKs19IP8/tqlr7y2VrVuDXTFlqYT8CJPU3Lx4C00ugU2cxGdep4XCVjhzhgjV223gQIoylxuiErY1VW+tjjhoKdMdfiidxfJLDxrMsm6f08e0c5QtCg0xOyfkrPYwrDrzi0QOFnR4X9AiWo3hcNAVCCbg3GHOQMjxNk9OaoiGaGyNLp3o9ntJVsfcjlFqkV1wH1pl4/RDKFqiqKJwnoylnuGFTrrNXlQrZQr0m+0zvVtfWTTPKZYwIzexpQQeFnloWDPygoMOCKN82WwVOQxD5scKIe22v8LJihIP6rnuvKsfKZZrFtN62niXtNS1edJprqaGhI+pNZH7j0pfAVG76OoFIKutl/aJDGk6XCN7Lqj1OSod6I5oCbhKV0bQ75J/ltQluJF9DzUudVxiurZmtXx7hbd7kU8cjSXNZlAmhrTGLUWTgVQ5sEHMFmq87TzQxEvblAwWZzsewRyF4rIfBsvgRu+cTCiKVG/aye4Eup9NV5PAPQ3nhUbiTA+8copO/FMItCwA6Fb7p+JFZxQO5r3yRulsY4lb8q3gBaXwgNj0FJF96JvI+0Q5Pe6aRB6HJdmo2Ox3M0c1J3qtEfZyjjfW2xGNtQxZGqcHsw7ZKSYJYHEnF477009tPKUxy23xfEJ/X+zC0ziiI3Ceq1WgTKjPLDDxaASlcHoKvJqmf0uPgBkIORZaWx56H5xAu+GJfoHrjTMK6eovnkqkRPQYl/px5hlph2/Wz2DqOpnKDCKdH7clgsnbbDWrd4Tboq1LkLZHuRQKFOHszrs9F1yjYHQuvg/2ln454umBfCgsdGPVRHlJnDcTWvwFk7xIh8xm0jktSnOvng1IsRYO0W2VGcRi/JVuvOPgf/uNzm0Q4Z8zMDBkSA1CO84eSCGl7RIVbKp9+uLrWi47+HePH+3YAqTj9tmXhZCCHPlbV1jxvVzRVQaK723vsnQXIa9JRuDdx3naJ1r6CrZVOL1l2477dBjGNvZiGCadtIpqHxm2gAahkp6Exlv9Zklntnmtrgjb3tMQPMwIJaKkWO9JOA4lKVv/PoD7k4ixLL1wAAOuPzd7w4MgsOdRo6laZvxBWs1nkIDQsy0BNOfP6rQHahf9bJk96olQPEPNfaKCHLOkKXqFC2tJ4x+HJdOFZmFWWxQyL83GPBZaEnN0M6N8e6Qg6muNuxRFGQT1u6Q1ZcoFLI7JnvgvA/vowaWAtg4c4yIm2srYA8SMPAdttxfHe/qi14Qi+swwZZ32+qz3lewZoKO+HE6lqzAVzsBQQpDslzIAclKwNEKQ+N3hgRnjRk+RKbRCC80mjsYcSEmmbJlOuCDiG/Q9HZ1wh0ys/6WWDh2/iu7NsrtahxxgZJOkFvzsvHuQs8OBt6Y8TNn5CgamQ+oFQqdK8cHObrKpe1Cp9gmh8DXbMvSPT47x2NEortXASntNy1lUe3m6DtMAvuwddx/NaglU3aTp6AIU/7ntqPFj7JKF43/ZBMyRM5HRew612sp5zcfGl1uXde3+x2HL/c5Q5VKcpji/2nPQC/zfmAV87h6/iEI5+9sIkDLaqxmQJ5R7P2tuEhgbuZ7ituQjRw1YEBRHkpKrqvA0k5W+pavCfAZOoIWfv2w+KirMybbvaV2veg20Yv1ilnYD0SOK0ALABa3Je5qWN8UmNqVfpDe294gX0p7PyM5qhFknCpMDvl0zr9XqwSGZWC1jVTkTBlRjnHUGmCQYxaw66kANxWN7gHheUMcU12T81HaZE/fbbqeqHA1dZXiIXRbQgTlXS712ar790LYqGSomPWuuIYv0B9YLP/GFmkImQ/5sGVCxXKaCzA8vcNceLOlyMH2ONAgnT0Fd1If8InLMcMn1Jn10npF0goy0LMJzmaQzLYpzxuQz/Kh743Xl6holEHQU4smalwl52PAU0uiFZUfbXShTs0cAC690gtFJoHrWFYCNav5KdMlvC3xywm6Kfd0ZQpw4tKc8HesbvKMEcEv7RrIS7uStLmYsiz19StbUWLnXpyLZmxXnVePrGSivvJnkZ5dhgfWPqsZRih/Zq6zDAMjyURU67hXHZaBnpgAZzGXaumoulbRRK5ek1y18VQ8A7bgKH+fEastXJKyxU605wBuOmKl8AcEpZMfDPaNFKfxyZ6uH5LFzhYLNo6FbTvSNgb2xkRKJBgaPAFwc77XZnK6PHeiUR2Rp4W5Yf7nzdJitJ/MaSPou5cip8PJkZ5Phe0Fu/4nr1cjKX9pSV26+vuQXMZDjxnt74fV2AiWV7w3sRZ1qyET5bI/KNqx+G4yPz/yAKG0ZSuX0Wwh5iEee/1wUoDyE0doNYVhu4F/A3mToTIi6Qd5jQbpvNuDKDDfvvMxl+Z3CB3BgyNb+xQaUPkZBUALnNvtsbEURPMjWHl8cc7qj5BN+tOoogkP1Ib/JoFe/6a0Ii7HA+DxgRT5e0CQT3n1KJDSUaGuvndRemuF8Hl0Pr4kM8y7LfB/eNf9v7RACAiO3MdqfzMC3PGk3jOImv71NHwV4z9RkSlGRUrhBz73I+sTwI0PiJ8dBaORhqMhBsPKceh7O6c7lARFjL4+Z0qRPs7BidzeJAJXCLHj6OoclJJQPiMKz5VmvxzD+KAAG4hmeYF0nsHvVuR1hrDoAv5zRo1ne1tdKUt0AAAI2oddQ1kafTRzyzVbFYpZfP2Sg2r2GG9BnXRw6YVXcX2tIEk0If3ucQfuWeyCRg5Owyc4UB6q5eVhpGuTLSl5v3EQdY3HKxNJaXHyszHyWibML+EVO0xclxPttaNzzM6IXRioMFILfvAI1bz+xy/VARC1NnXf89QfjmET8RYWAPpnjEZyVw+A++5ta1lBxxZWUQATK0q8qPdoAi+g6NpDKzf1vQMDIg76cHymaIiODNKE/J0b023FB9XTGIZliRgm0mjy5bycWLxwjnQCGhaf4yZa9e/k6yAqDMQAYkO0DsyqJrypyuzHtfLXbQHWb0Okx70HP1qILwhocsquc+9ZpMK0yV7kWO5MlKCALjUWhbFi676pUyPZJAPYtQB/FNykhop9oIlHw/i9VQwQ2gqml+F24NHdcDbm4gtDKPxy010Xt8wn/NceumfSwM1pxVIkgrxdp+5Owe1AfGgb3ynaDYi/K78hlVyGpfnv89okEZbhJOgnR/gYDEX/jkln/ufVG95uPRfhmP+4qnUizUXXviX+yUzmIxPdxadPzxk/SiFV5wFGNWgzm/p2/2fwxmh5XoxpWuLxFhDhZZTQhJU9/ozsFJ1dwmQthGtSkv2lTBKIWid3eym5FAiUny9P2i39+HdK3LPbud2QZgtqqt0i9NtYhgdOedVjwxzCBvBY+fWedaQC+P4NDRVFXjrbfWLAyO+69USKWpB0w0zm7d+T/5T36/83wEarVfvg1H6LIWDv6uIHXFRI6C3DKy7/DJ8//OjAQdEDqBFpIryi5IuuB4ghyirPYpbYeMrDI94gCcdLY9utcT7bhA/Vof+7lpfj1bKb2eSg0CL/RdqtiXobPXB5sz/Bn1NbfhiEm8E+5dCJ6+CuJftfrGKWrMOaWWm+LfjPHcDGKpvWp7n2Fzj0ryfujyhzl8me0EkO/aXFNZF6r/HfjSWSw+0mFjvyko/oerJj2/Evd5dPBOSWqYe2WbUz/pev10Xl/VzeXDCFv4LvFpUjx7ETAun1Tg4Gt4jNakNwkR/GWX0jMVmG5f+U0gSkWIYM8OATrsPJ9RjMENZWP3HFQrQxZA8Ek8cvk4o66mhWr3l0QUnLj2ywfd+VLr9Ez13uWy0Mx/rwvxUnlwiJQo+/ChoDYz/B/JPWcT5j7XMp/uiI0cbX9J/iDd9SiVXtM5fwiV6+P7IgjYFsKgJhKuCU1V7jr/V60habWlOJf9HpCUPXp0BUHDshD+/XXka8gy+wspwl17DaaO9ysQ6vbNxhiI6sQs4Vv1LoXMqlOkRajyRp5XRWCinh5r50+hHs/it57hyK6uIym37B/dGtTzqw/Q+3q3UB3RR8T/tOs3GyAM9Vkah0ucTfhj5F0aRkVi/o70OsObOEmYKSH1M43+oir/n1lkjsmxSxJ+vfBqI6UaBqaXV3xq+2+iDZfVFdFQRe7283v3p3hyF15/yjUUidmP8xCw5bbXRe8RtMdRyVyBZ6tVwa8saBYsi3vcg9c62RaU12lun43Cg3uzccyflWfV08NKIa0CQexaAQSNBtGzw8T3ub+/zEdNQGwXfulnbqwoEw/UXXvFgTocgiCwBVGED8Woe4c+CQ9if8VPCnE4aGpuQan0zX+ao4ZKEyoveWOB89ruM37w/nF+9Yy9+TaUOiyt5WFjmsRYPsR/7hnaq3ilEPKo3m5hv8mue8DMUJ/24nYQl3vUlouQPQJw+NSBY1X8+m/RQF1xSBr020YMrVCcSfek3hm9VPtql8jw2OEjwxioMaUhOxXTJVvRdK8vj/zPeQKSXZvM2chiCBduSx/AX2YlxJ+uSaND67aInDiO7xdewCavfm15YNdlTCyQ19FH6LzsTqHRa/P7fEK+PZ38+B6AYF5V2IklxnedgYkZFxui65JfbS/j8vqPMZ8qh31jm3FA6JlnFK9KfUvnyM1njm5mGpdGumARbEJine8CHU7kUN5kdxQLM/ZnpvaEjz3rxqPbqNmRjVRXcECH3sAn7xWjHnpc7LeZ2WF1/vG/TTKGbe+Bnptc0vZqBTigt++gOYPuYtfOF8gskk+ajNxac7AX66g0dS30SqT8iW53GPI2hzO3smemUKx/PcsoPQABq3U3T5trEeGaqfhP992OM8UGluI8KBuRIaUPH4AbQYla4KyZ9I7PXJAedLQYYb7wRNWtnxlJ90AAC4Tx2/pMvdQp3F4vMXyf9ZISUNu4Hw4V4PsQtszjIqC+dxDtfF+FX7kkouP4E9EQkyjT1y39upcsvSBwPYRHSALnmUGkyGrWJf6RXQ985b8gYwrz/zPkhqcRVW11oYavr8ky/SgjGi+vMmbWIEto8/dDkU0cY1c1fYmGvy2O7NUqYgIQS5AfWR0dPsgmTNouXotaQ3dmbTcVFX/ex4/yaFnbjC7FkzxnrRaGZPXvkjc8Vg+cUoURcJB43QVxB9Xht1RhoamHVHfwAAAAAjfgDqxyZ15ltL06ExloThHDENUV4NywGWAKphwInlzKapDliBeaGt4ixKxBFwUTW+sl8ltK1vtRPVa3pzeBsZd92tDfScfMXd7NCr/D3arsCRTojVQvXBJKmuGLjxet2ZScRNQqBuxAqsecySB5WrcW+rgbGnumyjZhor8Qxw4hEOXpIZydkhv7GpyetLcFziS/4jJ6Kx3hOYTZoAm9Dq45sOTP/7tznB1VrjKpVYgVn+2VlcQkesoLHl4g8oyzYp7Ntggn46tguEABlc8O6EGsdIMDBTZrLysWlNIUwbeEVB2QPHnRnbCtJz/bIqumiq3Y+BKTBqtrIJvX/ndz1qN3xlN6akYV0L+b1UpkfvYnpDNbP5x3U0hbYtMPJwgkS8kjkzN3Wi4C/oAvCPX9iQ20zfM16wKEeeemIAX1tnWFjRns64AoAClc9SY7hs9cC8DENO8JK1vBtARJXbLoQO2ZLFYWnkgJufH0ZmeK9nDPhIh/WPLHCpeKjukyOAwzB7O4m8lXNfcXzerGEPPINynvFDl0z1dix9LJqk/U0TAVPn7+izVzCX7GT6ISooVjJdrqBiIHhkLyyFQPijZUbDflegZefWVb/opYT+sdtY9AAATms/c9pkRTWeuQAAA=";var l0='"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif',Uh=1024,kh=614,Oh={x:.5,y:.58,r:.1};function bw(i,e,t,n,r,s="left"){let o=[...e].map(l=>i.measureText(l).width),a=o.reduce((l,u)=>l+u,0)+r*(e.length-1),c=s==="center"?t-a/2:s==="right"?t-a:t;[...e].forEach((l,u)=>{i.fillText(l,c,n),c+=o[u]+r})}function u0(i,e,t,n){if(i.fillStyle="#130c10",i.fillRect(0,0,e,t),n.complete&&n.naturalWidth){let o=Math.max(e/n.naturalWidth,t/n.naturalHeight),a=n.naturalWidth*o,c=n.naturalHeight*o;i.drawImage(n,(e-a)/2,(t-c)/2,a,c)}let r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"rgba(8,3,4,0.35)"),r.addColorStop(.26,"rgba(8,3,4,0)"),r.addColorStop(.58,"rgba(8,3,4,0)"),r.addColorStop(1,"rgba(8,3,4,0.7)"),i.fillStyle=r,i.fillRect(0,0,e,t);let s=i.createRadialGradient(e/2,t/2,t*.3,e/2,t/2,e*.62);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.4)"),i.fillStyle=s,i.fillRect(0,0,e,t)}function yw(i,e,t){i.textBaseline="alphabetic",i.fillStyle="#ff3355",i.beginPath(),i.arc(50,56,10,0,Math.PI*2),i.fill(),i.font=`700 28px ${l0}`,i.fillStyle="rgba(255,240,240,0.92)",bw(i,"REC",70,66,4),i.save(),i.font=`700 92px ${l0}`,i.shadowColor="rgba(255,51,85,0.75)",i.shadowBlur=28,i.fillStyle="#fff3f3",i.fillText("NeuroMaze",40,t-48),i.restore()}var ww=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_w=`
  uniform sampler2D uPicture;
  uniform sampler2D uChrome;
  uniform float uOn;
  uniform float uTime;
  uniform float uHover;
  uniform float uTap;
  uniform float uChromeOpacity;
  uniform vec3 uButton;
  varying vec2 vUv;
  void main() {
    // Power on like a CRT: a bright line opens into the picture.
    float open = smoothstep(0.08, 0.7, uOn);
    float halfOpen = max(open * 0.5, 0.003);
    if (uOn < 0.001 || abs(vUv.y - 0.5) > halfOpen) discard;
    vec2 uv = vec2(vUv.x, 0.5 + (vUv.y - 0.5) / max(open, 0.006));
    vec3 col = texture2D(uPicture, uv).rgb * 1.35;
    // Faint scanlines that roll slowly, as on the poster.
    col *= 0.93 + 0.07 * sin(vUv.y * 980.0 - uTime * 4.0);

    vec4 chrome = texture2D(uChrome, uv);
    float show = uChromeOpacity * smoothstep(0.6, 1.0, uOn);
    col = mix(col, chrome.rgb, chrome.a * show);

    // The play button: a dark glass disc, a bright rim and a triangle,
    // lifting on hover; a ping leaves it every couple of seconds.
    vec2 p = (vUv - uButton.xy) * vec2(1.6667, 1.0);
    float r = length(p);
    float radius = uButton.z * (1.0 + 0.06 * uHover);
    float disc = 1.0 - smoothstep(radius - 0.004, radius, r);
    float rim = smoothstep(radius - 0.009, radius - 0.004, r) * (1.0 - smoothstep(radius, radius + 0.004, r));
    vec2 t = p / radius;
    float tri = smoothstep(-0.36, -0.32, t.x) * (1.0 - smoothstep(-0.02, 0.02, abs(t.y) - (0.5 - t.x) * 0.58));
    float lit = 0.92 + 0.5 * uHover;
    col = mix(col, col * 0.35 + vec3(0.03, 0.01, 0.015), disc * 0.75 * show);
    col += vec3(1.0, 0.96, 0.94) * (rim * 0.85 + tri * 0.95) * lit * show;
    float period = mix(2.2, 1.3, uHover);
    float ping = fract(uTime / period);
    float pr = radius + ping * 0.16;
    float ring = (1.0 - smoothstep(0.0, 0.006, abs(r - pr))) * (1.0 - ping) * (1.0 - ping);
    col += vec3(1.0, 0.55, 0.6) * ring * 0.9 * show;

    // Pressed: a soft white burst from the button, then the dive begins.
    float burst = (1.0 - smoothstep(uTap * 0.9, uTap * 0.9 + 0.12, r)) * (1.0 - uTap) * step(0.001, uTap);
    col = mix(col, vec3(1.0, 0.97, 0.95), burst * 0.85);

    // The opening line glows as the picture comes up.
    float edge = 1.0 - smoothstep(0.0, 0.02, halfOpen - abs(vUv.y - 0.5));
    col += vec3(1.0, 0.92, 0.88) * edge * (1.0 - smoothstep(0.75, 1.0, open));
    col *= 0.94 + 0.12 * uHover;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function h0(i){let e=new Image,t=Bn((u,h,f)=>u0(u,h,f,e),Uh,kh),n=Bn((u,h,f)=>yw(u,h,f),Uh,kh,{redraw:!0});e.onload=()=>{u0(t.image.getContext("2d"),Uh,kh,e),t.needsUpdate=!0},e.src=c0;let r={uPicture:{value:t},uChrome:{value:n},uOn:{value:0},uTime:{value:0},uHover:{value:0},uTap:{value:0},uChromeOpacity:{value:1},uButton:{value:new I(Oh.x,Oh.y,Oh.r)}},s=new _t({uniforms:r,vertexShader:ww,fragmentShader:_w}),o=new We(i,s);o.renderOrder=3;let a=0,c=-1,l=0;return{mesh:o,setOn(u){r.uOn.value=u},setHover(u){a=u?1:0},press(){c=performance.now()},animate(u){let h=Math.min(.05,Math.max(0,u-l));l=u,r.uTime.value=u,r.uHover.value+=(a-r.uHover.value)*(1-Math.exp(-h*10)),r.uTap.value=c<0?0:Math.min(1,(performance.now()-c)/520),r.uTap.value>=1&&(c=-1)}}}async function f0({materials:i,rest:e}){let[t,,n]=yn.workstation,r=yn.tableTop,s=new mt,o=[],a=(S,R=s)=>(R.add(S.root),o.push(S),S);a(Ut({size:[2.8,.05,1.3],at:[t,r-.05,n],material:i.wood,radius:.012,fx:"drop",drop:2.6,keepWire:.1})),[-1.32,1.32].forEach(S=>a(Ut({size:[.05,r-.05,1.1],at:[t+S,0,n],material:i.laminate,radius:.01,fx:"drop",drop:3.2}))),a(Ut({size:[2.56,.42,.03],at:[t,.26,n-.5],material:i.laminate,radius:.008,fx:"drop",drop:3.2,wire:!1})),await e();let[c,l]=yn.monitorRel,u=t+c,h=n+l,f=ea(1,.6),d=new mt;s.add(d),a(bt(St(f.body,u,r,h),i.plastic,{shadow:!0}),d),a(bt(hs(f,u,r,h),ui(io(),.9),{shadow:!1}),d);let g=new Ht({map:Fc(),transparent:!0,opacity:0,depthWrite:!1}),v=new We(hs(f,u,r,h),g);v.position.z=.0015,v.renderOrder=2,v.visible=!1,d.add(v);let m=h0(hs(f,u,r,h));m.mesh.position.z=.003,d.add(m.mesh),await e();let p=ea(.86,.52);a(bt(St(p.body,t-.8,r,n-.38,.25),i.plastic,{shadow:!0})),a(bt(hs(p,t-.8,r,n-.38,.25),ui(ro(2),.85),{shadow:!1})),await e(),a(bt(St(kc(),t-.15,r,n+.12),xr(Nc(),.5))),a(bt(St(Oc(),t+.34,r,n+.14,.1),i.plastic)),await e();let b=i0();await e(),a(bt(St(b.shell,t+1.02,r,n+.1,-.5),i.plasticWhite)),a(bt(St(b.dark,t+1.02,r,n+.1,-.5),i.plastic)),await e(),a(bt(St(Nh(),t+.9,r,n+.47,.6),i.plasticWhite)),a(bt(St(Nh(),t+1.1,r,n+.42,1.05),i.plasticWhite)),await e();let x=zc();a(bt(St(x.body,t-1.2,r,n-.42,.5),i.steelDark));let y=a(bt(St(x.bulb,t-1.2,r,n-.42,.5),i.lampBulb.clone(),{shadow:!1}));await e(),a(bt(St(Wr(),t-1.02,r,n+.2,.4),i.plasticWhite)),a(bt(St(Lt(.22,.025,.3,[0,0,0],.004),t-.62,r,n+.32,.25),i.paper)),a(bt(St(Lt(.22,.48,.46,[0,0,0],.02),t+1,0,n-.22,-.2),i.plastic,{drop:3}));for(let[S,R,w,_]of[[t+.5,n+1.35,Math.PI+.3,i.fabric],[t-.85,n+1.7,Math.PI-.55,i.fabricBlue]]){await e();let C=so();await e(),a(bt(St(C.base,S,0,R,w),i.steelDark,{drop:3.4,shadow:!0})),a(bt(St(C.fabric,S,0,R,w),_,{drop:3.4,shadow:!0}))}let A=f.top-.15,E={group:d,unityMat:g,preview:m,center:new I(u,r+.15+.03+.3,h+.03),bezel:{w:1.06,h:A,d:.045,cy:r+.15+A/2,z:h},x:u};return{group:s,target:E,lampPosition:new I(t-1.1,r+.75,n-.5),bulb:y,update(S){let R=wt(S,...It.workstation);o.forEach((_,C)=>_.set(Qn(R,C,o.length,.68)));let w=ln(wt(S,...It.screens));v.visible=w>.001,g.opacity=w,m.setOn(ln(wt(S,...It.preview)))},animate(S){m.animate(S)}}}async function d0({materials:i,rest:e}){let t=new mt,n=[],r=o=>(t.add(o.root),n.push(o),o);for(let[o,a]of[[-2,.7],[.9,.62]]){await e();let c=Fh(a);r(bt(St(c.pot,-4.85,1.08,o),i.pot)),r(bt(St(c.leaves,-4.85,1.08,o),i.vertex))}await e();let s=Fh(1.7);return r(bt(St(s.pot,-4.2,0,3.9),i.pot,{drop:3})),r(bt(St(s.leaves,-4.2,0,3.9),i.vertex,{drop:3})),await e(),r(bt(Oi(.17,.15,.4,[2.75,0,-4.6],18),i.steelDark,{drop:3})),r(bt(Hn([Oi(.075,.075,.42,[3.02,.35,-4.72],14),Oi(.03,.03,.08,[3.02,.77,-4.72],10)]),i.tape,{drop:3})),r(bt(St(Lt(.55,.42,.5,[0,0,0],.01),4.6,0,-4.45,.1),i.cardboard,{drop:3})),r(bt(St(Lt(.42,.3,.4,[0,0,0],.01),4.62,.42,-4.42,-.15),i.cardboard,{drop:3})),{group:t,update(o){let a=wt(o,...It.props);n.forEach((c,l)=>c.set(Qn(a,l,n.length,.62)))}}}function p0({workstation:i,stage:e,onChange:t=()=>{},onOpen:n=()=>{},isAvailable:r=()=>!0}){let s=i.target,o=s.bezel,a=new mt,c=new Ht({color:16760938,side:rn,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),l=new We(new no(o.w,o.h,o.d,2,.02),c);l.position.set(s.x,o.cy,o.z),l.visible=!1,s.group.add(l);let u=new I(0,1,0),h=new Ht({color:16773590,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new We(new Wi(.006,.006,1,6).translate(0,.5,0),h);f.visible=!1,f.frustumCulled=!1;let d=new Ht({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),g=new We(new Xi(.02,12,12),d);g.visible=!1,a.add(f,g);let v=document.createElement("button");v.className="lab-tag",v.type="button",v.disabled=!0,v.tabIndex=-1,v.setAttribute("aria-label","NeuroMaze: go to chapter 04, Creative works"),v.innerHTML='<span class="lab-tag__box"><i class="lab-tag__dot"></i><span class="lab-tag__name">NeuroMaze</span><span class="lab-tag__state">Up next \u2193</span></span>',e.parentElement.appendChild(v);let m=v.firstElementChild,p=!1,b=m.offsetWidth||190,x=()=>{if(p)return;let se=m.offsetWidth||190;se!==b&&(b=se,t())},y=typeof ResizeObserver<"u"?new ResizeObserver(x):null;y?.observe(m),y||window.addEventListener("resize",x,{passive:!0}),document.fonts?.ready.then(x),document.fonts?.addEventListener("loadingdone",x);let A=new I,E=new I,S=new I,R=new I,w=new I,_=new I,C=-1,V=!1,k=NaN,H=NaN,X=-1,q=-1,pe=-1,Q=!1,ee=0,ie=-1,Me=null,Le=null,Ve=!1,J=0,fe=null,Fe=null,ge=e.closest?.(".story")||e.parentElement,Xe=new Yi,ze=new ce,Ne=()=>!p&&Fe&&r()&&H>=It.hover[0],ct=()=>{ee++,t()},le=0,re=()=>{!Ne()||le||(s.preview.press(),v.classList.add("is-opening"),t(),le=setTimeout(()=>{le=0,v.classList.remove("is-opening"),p||n()},220))},L=se=>{se!==Me&&(Me=se,s.preview.setHover(se===!0),ge.style.cursor=se?"pointer":"",ct())};function Ke(se){if(!Ne())return!1;let ae=e.getBoundingClientRect();return!ae.width||!ae.height||(ze.set((se.clientX-ae.left)/ae.width*2-1,-(se.clientY-ae.top)/ae.height*2+1),Math.abs(ze.x)>1||Math.abs(ze.y)>1)?!1:(Xe.setFromCamera(ze,Fe),Xe.intersectObject(s.group,!0).some(He=>He.object.visible&&He.object!==l))}function xe(se){Le&&Math.hypot(se.clientX-Le.x,se.clientY-Le.y)>8&&(Le=null),!(se.pointerType==="touch"||!Ne())&&(fe={clientX:se.clientX,clientY:se.clientY},!J&&(J=requestAnimationFrame(()=>{J=0,!(!fe||!Ne())&&L(Ke(fe))})))}function be(){fe=null,L(null)}function ye(se){Ve=!1;let ae=v.contains(se.target);se.isPrimary===!1||se.pointerType!=="touch"&&se.button!==0||!Ne()||!ae&&!Ke(se)||(Le={id:se.pointerId,x:se.clientX,y:se.clientY,at:performance.now(),progress:H,label:ae})}function ot(se){let ae=Le;if(Le=null,!(!ae||se.pointerId!==ae.id||H!==ae.progress||performance.now()-ae.at>500||Math.hypot(se.clientX-ae.x,se.clientY-ae.y)>8||!(ae.label?v.contains(se.target):Ke(se)))){if(ae.label){Ve=!0;return}re()}}let je=()=>{Le=null,Ve=!1},P=se=>{se.detail>0&&"PointerEvent"in window&&!Ve||(Ve=!1,re())},T=se=>ae=>{v.contains(ae.target)||se(ae)},G=T(xe),B=T(ye),Y=T(ot),j=T(je);v.addEventListener("click",P),"PointerEvent"in window&&(ge.addEventListener("pointermove",G,{passive:!0}),ge.addEventListener("pointerleave",be,{passive:!0}),ge.addEventListener("pointerdown",B,{passive:!0}),ge.addEventListener("pointerup",Y,{passive:!0}),ge.addEventListener("pointercancel",j,{passive:!0}),v.addEventListener("pointermove",xe,{passive:!0}),v.addEventListener("pointerdown",ye,{passive:!0}),v.addEventListener("pointerup",ot,{passive:!0}),v.addEventListener("pointercancel",je,{passive:!0}));function _e(se,ae,He,Pe=!1){Fe=ae;let ve=r();if(!Pe&&se!==H&&(H=se,Le=null,Ve=!1,Me!==null&&(Me=null,s.preview.setHover(!1),ge.style.cursor="",ee++)),se===k&&He.w===X&&He.h===q&&b===pe&&ve===Q&&ee===ie)return!1;k=se,X=He.w,q=He.h,pe=b,Q=ve,ie=ee;let tt=se>=It.hover[0],nt=ln(wt(se,...It.select)),te=Math.max(nt,tt&&Me!==null?Number(Me):ln(wt(se,...It.hover))),we=.0035+.0015*nt;l.visible=te>.001,l.scale.set(1+2*we/o.w,1+2*we/o.h,1+2*we/o.d),c.opacity=.55*te-.15*nt,s.group.position.y=.045*nt,s.unityMat.color.setScalar(1+.16*nt),ae.matrixWorld.extractBasis(R,w,_),A.copy(ae.position).addScaledVector(R,.8).addScaledVector(w,-.55).addScaledVector(_,-.7),S.copy(s.center).setY(s.center.y+s.group.position.y),E.subVectors(S,A);let Ge=E.length();E.divideScalar(Ge);let ht=eo(te);f.visible=te>.001,f.position.copy(A),f.quaternion.setFromUnitVectors(u,E),f.scale.set(1,Ge*ht,1),h.opacity=.34*te*(1-nt),f.visible=f.visible&&nt<.999,g.visible=ht>.98&&nt<.999,g.position.copy(S),d.opacity=.9*te*(1-nt),g.scale.setScalar(1-.35*nt);let O=nt;v.style.opacity=String(O);let De=ve&&tt&&O>.001;if(v.disabled=!De,v.tabIndex=De?0:-1,v.classList.toggle("is-interactive",De),O>.001){V||x(),S.set(s.x+o.w/2,o.cy+o.h/2+s.group.position.y,o.z).project(ae);let de=(S.x*.5+.5)*He.w,D=(-S.y*.5+.5)*He.h,K=He.w-de-30-b-12<0;K&&(S.set(s.x,o.cy+o.h/2+s.group.position.y,o.z).project(ae),de=Math.min(He.w-b/2-12,Math.max(b/2+12,(S.x*.5+.5)*He.w)),D=(-S.y*.5+.5)*He.h),D=Math.max(K?140:96,D),v.classList.toggle("is-above",K),v.style.transform=`translate(${(de+(He.x||0)).toFixed(1)}px, ${(D+(He.y||0)).toFixed(1)}px)`}V=O>.001;let ne=Math.round(nt*100)/100;return ne!==C&&(C=ne,e.style.setProperty("--lab-focus",String(ne))),!0}return{group:a,update:_e,stats:()=>({manualHover:Me}),dispose(){p=!0,clearTimeout(le),ge.style.cursor="",y?.disconnect(),window.removeEventListener("resize",x),document.fonts?.removeEventListener("loadingdone",x),cancelAnimationFrame(J),ge.removeEventListener("pointermove",G),ge.removeEventListener("pointerleave",be),ge.removeEventListener("pointerdown",B),ge.removeEventListener("pointerup",Y),ge.removeEventListener("pointercancel",j),v.removeEventListener("pointermove",xe),v.removeEventListener("pointerdown",ye),v.removeEventListener("pointerup",ot),v.removeEventListener("pointercancel",je),v.removeEventListener("click",P),v.remove(),e.style.removeProperty("--lab-focus")}}}function g0({quality:i}){let e=new mt,t=m0([[0,"rgba(232,181,102,0.55)"],[.45,"rgba(201,113,63,0.18)"],[1,"rgba(201,113,63,0)"]]),n=new Ht({map:t,transparent:!0,opacity:0,blending:an,depthWrite:!1,toneMapped:!1}),r=new We(new Nt(30,30).rotateX(-Math.PI/2),n);r.position.y=-.72,r.renderOrder=-2,e.add(r);let s=i.low?110:240,o=new Float32Array(s*3),a=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s*3);for(let d=0;d<s;d++)o[d*3]=(Ji(d*3.1)-.5)*20,o[d*3+1]=-.5,o[d*3+2]=(Ji(d*5.7)-.5)*20,a[d]=Ji(d*7.3),c[d]=.012+Ji(d*11.9)*.02;let u=new Rt;u.setAttribute("position",new xt(l,3));let h=new as({size:.09,map:m0([[0,"rgba(255,240,215,1)"],[1,"rgba(255,240,215,0)"]]),color:Ei.champagne,transparent:!0,opacity:0,blending:an,depthWrite:!1,toneMapped:!1,sizeAttenuation:!0}),f=new On(u,h);return f.frustumCulled=!1,e.add(f),{group:e,update(d,g){let v=ln(wt(d,...It.slab));n.opacity=v*.12,h.opacity=v*.28;for(let m=0;m<s;m++){let p=(g*c[m]+a[m])%1;l[m*3]=o[m*3]+Math.sin(g*.15+a[m]*6.28)*.5,l[m*3+1]=o[m*3+1]+p*9,l[m*3+2]=o[m*3+2]+Math.cos(g*.12+a[m]*6.28)*.5}u.attributes.position.needsUpdate=!0}}}function m0(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);i.forEach(([s,o])=>n.addColorStop(s,o)),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Zn(e);return r.colorSpace=Wt,r}function Mw(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,t=i||e;return{low:t,maxDpr:2,shadowSize:t?1024:2048,bloom:!t}}function Ew(){return Tt.shadowmap_pars_fragment=Tt.shadowmap_pars_fragment.replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`),yc}async function v0({canvas:i,stage:e,state:t,pause:n=null}){performance.mark("hiwi:start");let r=Mw(),s=document.documentElement.classList.contains("has-story"),o=!1,a=!0,c=0,l=new Jn({canvas:i,antialias:!r.bloom,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!s});l.debug.checkShaderErrors=!1,l.outputColorSpace=Wt,l.toneMapping=ci,l.toneMappingExposure=1,l.shadowMap.enabled=!0;let u=!!window.SceneWeak;l.shadowMap.type=u?Ew():th,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.setClearColor(Ei.bg,1);let h=new mn;h.background=new et(Ei.bg),h.matrixWorldAutoUpdate=!1;let f=window.SceneIdle,d=Ee=>new Promise(Je=>setTimeout(Je,Ee));n||(n=(Ee=200,Je=900)=>f?f.quiet(Ee,Je):d(Ee));let g=t.buildLog=[],v=performance.now(),m=matchMedia("(pointer: coarse)").matches,p=performance.now(),b=async()=>{!m||performance.now()-p<6||t.visible||!f?.nextGap||(await f.nextGap(),p=performance.now())},x=async Ee=>{g.push({step:Ee,ms:Math.round(performance.now()-v)}),await n(),v=p=performance.now()},y=2.5,A=1.5,E=e.closest(".story"),S=(Ee=y,Je=A)=>{let gt=(E||e).getBoundingClientRect(),ft=window.innerHeight;return gt.top<ft*(1+Ee)&&gt.bottom>-ft*Je},R=typeof IntersectionObserver>"u"||S(),w=!R;w?l.setDrawingBufferSize(4,4,1):l.setDrawingBufferSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight),Math.min(window.devicePixelRatio||1,r.maxDpr)),await x("renderer");let _=Ep(),C=Dp(),{camera:V}=C,k=Ip(h,r),H=k.group.children.find(Ee=>Ee.castShadow&&Ee.shadow),X=new Float64Array(48).fill(NaN),q=H?[H.matrixWorld.elements,H.target.matrixWorld.elements,H.shadow.camera.projectionMatrix.elements]:[],pe=Op(),Q=t0({materials:_});await x("grid+floor");let ee=r0({materials:_});await x("walls");let ie=await s0({materials:_,rest:b});await x("desks");let Me=await o0({materials:_,rest:b});await x("storage");let Le=await a0({materials:_,rest:b});await x("island");let Ve=await f0({materials:_,rest:b});await x("workstation");let J=await d0({materials:_,rest:b});await x("props");let fe=g0({quality:r});Vp(),n0(),await x("atmosphere");let Fe=()=>{},ge=p0({workstation:Ve,stage:e,onChange:()=>Fe(),onOpen:()=>{if(window.WorksPlayer?.showShelf?.(0))return;let Ee=matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("chapter-work")?.scrollIntoView({behavior:Ee?"auto":"smooth",block:"start"})},isAvailable:()=>!o&&a&&!document.hidden&&(!s||Se())});[pe,fe,Q,ee,ie,Me,Le,Ve,J,ge].forEach(Ee=>h.add(Ee.group)),k.setPractical(ie.lampPositions[0],Ve.lampPosition);let ze=[...ie.bulbs,Ve.bulb];await x("assemble"),await n(250,800,!0),v=performance.now(),Sh(h,await Ap(l)),await x("environment");let Ne=r.bloom?kp(l,h,V):null,ct=!!Ne,le=Math.min(window.devicePixelRatio||1,r.maxDpr),re={w:0,h:0,x:0,y:0},L=0,Ke=new ce,xe=(Ee,Je,gt)=>(l.getDrawingBufferSize(Ke),Ke.x===Math.floor(Ee*gt)&&Ke.y===Math.floor(Je*gt)&&l.getPixelRatio()===gt);function be(){if(o)return;let Ee=Math.max(1,e.clientWidth),Je=Math.max(1,e.clientHeight),gt=w?[4,4,1]:[Ee,Je,le],ft=xe(...gt),qt=Ee===re.w&&Je===re.h;if(!(qt&&ft))return re.w=Ee,re.h=Je,re.x=e.offsetLeft,re.y=e.offsetTop,ft||l.setDrawingBufferSize(...gt),Ne?.setSize(...gt),qt||(C.resize(Ee,Je),L++),(!s||$>0&&N)&&De(),!0}let ye=0,ot=!1,je=()=>{o||w||R||ne||(clearTimeout(ye),ye=0,w=!0,be())};window.SceneIdle?.holds("lab",je);function P(){clearTimeout(ye),ye=0,o||window.SceneIdle?.claim("lab"),!(!w||o)&&(w=!1,s&&(Y=ke()),be(),s&&!N&&jn())}function T(){w&&ot&&S(.25,.25)&&(R=!0,P())}function G(){R?(window.SceneIdle?.claim("lab"),clearTimeout(ye),ye=0,ot&&w&&(f?f.quiet(120,400):Promise.resolve()).then(()=>{R&&P()})):!ne&&window.SceneIdle?.leaving("lab")?je():!w&&!ye&&(ye=setTimeout(()=>{if(ye=0,!o){if(ne){G();return}(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{o||w||R||ne||(w=!0,be())})}},3e3))}let B=typeof ResizeObserver<"u"?new ResizeObserver(be):null;B?.observe(e),B||window.addEventListener("resize",be,{passive:!0});let Y=0,j=0,_e=NaN,se=-1,ae=!1,He=!1,Pe=0,ve=0,tt=[];function nt(){let Ee=0,Je=!1,gt=ft=>{tt[Ee]!==ft&&(tt[Ee]=ft,Je=!0),Ee++};return h.traverseVisible(ft=>{if(!ft.isMesh||!ft.castShadow)return;gt(ft.id),ft.isInstancedMesh&&gt(ft.instanceMatrix.version);let qt=ft.matrixWorld.elements;for(let Bt=0;Bt<15;Bt++)Bt%4!==3&&gt(qt[Bt])}),tt.length!==Ee&&(tt.length=Ee,Je=!0),Je}function te(Ee,Je,gt=!1){let ft=Ee!==_e||se!==L,qt=ln(wt(Ee,...It.unity));ft&&pe.update(Ee),fe.update(Ee,Je),Ve.animate(Je),ft&&(Q.update(Ee),ee.update(Ee,Je),ie.update(Ee),Me.update(Ee),Le.update(Ee),Ve.update(Ee),J.update(Ee),ze.forEach(pn=>pn.mat.emissiveIntensity=.2+2.4*qt),C.update(Ee));let Bt=ge.update(Ee,V,re,gt);ft&&(k.update({unity:qt}),Ne?.setGrade(qt),_e=Ee,se=L),(ft||Bt)&&(h.updateMatrixWorld(),ve++,nt()&&(ae=!0)),ae&&(!u||He||!ft)?(l.shadowMap.needsUpdate=!0,ae=He=!1):He=ae}let we=!1;function Ge(){if(!H)return;H.updateWorldMatrix(!0,!1),H.target.updateWorldMatrix(!0,!1);let Ee=0;for(let Je of q)for(let gt of Je)gt!==X[Ee]&&(X[Ee]=gt,l.shadowMap.needsUpdate=!0),Ee++;H.shadow.needsUpdate&&(l.shadowMap.needsUpdate=!0)}function ht(){for(;;)try{Pp();return}catch(Ee){console.warn("HiWi lab: a picture could not be drawn \u2014",Ee)}}function O(Ee=!0){if(o||!a||w)return;ht(),Ge();let Je=l.shadowMap.enabled&&l.shadowMap.needsUpdate;Ne?Ne.render():l.render(h,V),Je&&Pe++,Ee&&!we&&(performance.mark("hiwi:live"),we=!0,e.classList.add("is-live"))}function De(){o||(te(Y,j),O())}let ne=!1,de=0,D=0,K=0,Te=!1,$=0,he=l.extensions.has("KHR_parallel_shader_compile"),N=!s,oe=!1,ue=()=>{},Ie=null,Ze=0,qe=()=>{},dt=0,F=0,me=e.parentElement,Re=()=>getComputedStyle(i).visibility!=="hidden"&&parseFloat(getComputedStyle(me).opacity)>.01,Ue=()=>typeof t.visible=="boolean"?t.visible:Re(),Se=()=>!o&&a&&Te&&!document.hidden&&Ue();function ke(){return typeof t.override=="number"?t.override:t.progress}Fe=()=>{o||!a||!ne&&(!s||Se())&&(Y=ke(),De())};function Oe(Ee){if(o||!ne)return;de=requestAnimationFrame(Oe);let Je=Ee-D,gt=Math.min(.05,Je/1e3||.016);if(D=Ee,j+=gt,!a||!Te||document.hidden||(typeof t.visible=="boolean"?!t.visible:K++%10===0&&!Re())){Be();return}let ft=Y;Y=ke(),Y!==ft&&(rt=Ee),z(Je),!(u&&Ee-rt>200&&Ee-Ye<27)&&(Ye=Ee,De(),$++)}let it=0,rt=0,Ye=0,M=0,U=!1,W=[];function Z(){if(U)return;U=!0;let Ee=[],Je=gt=>requestAnimationFrame(ft=>{gt&&Ee.push(ft-gt),Ee.length<30?Je(ft):M=Ee.sort((qt,Bt)=>qt-Bt)[3]});Je(0)}function z(Ee){if(u||!M||!(Ee>0)||Ee>250||W.push(Ee)<40)return;let Je=W.sort((ft,qt)=>ft-qt).slice(0,35);W.length=0,it=Je.reduce((ft,qt)=>ft+qt,0)/Je.length>Math.max(21,Math.min(M,34)*1.28)?it+1:0,!(it<2)&&(u=!0,window.SceneWeak=1)}function Ce(){if(!(o||!a||ne)){if(!N){if(oe)return;oe=!0,yt=!0,Dt();let Ee=c;te(ke(),j),jn().then(()=>{o||!a||Ee!==c||(performance.mark("hiwi:primed"),N=!0,oe=!1,ue())});return}P(),ne=!0,D=performance.now(),Y=ke(),de=requestAnimationFrame(Oe)}}function Be(){ne=!1,cancelAnimationFrame(de),de=0}if(s){let Ee=Be;qe=()=>{if(clearTimeout(Ze),Ze=0,o||!a||!Te||document.hidden){Ee();return}Se()?Ce():(Ee(),typeof t.visible!="boolean"&&(Ze=setTimeout(qe,200)))},document.addEventListener("visibilitychange",qe),ue=qe,Be=()=>{Ee(),o||qe()},typeof IntersectionObserver<"u"?(Ie=new IntersectionObserver(([Je])=>{o||(Te=Je.isIntersecting,Te?qe():Be())}),Ie.observe(e)):(Te=!0,qe()),E?.addEventListener("sceneprogress",qe)}else Y=1,t.progress=1,dt=requestAnimationFrame(()=>{dt=0,be()}),document.fonts?.ready.then(()=>{o||(F=requestAnimationFrame(()=>{F=0,De()}))});function at(Ee){o||(Ee.preventDefault(),a=!1,c++,N=!1,oe=!1,Kt=null,lt.length=0,Be())}function Ae(){o||(a=!0,Sh(h,Rp(l)),L++,l.shadowMap.needsUpdate=!0,s?ue():De())}i.addEventListener("webglcontextlost",at),i.addEventListener("webglcontextrestored",Ae),be(),g.push({step:"post+size",ms:Math.round(performance.now()-v)});let $e=new on(1,1),lt=[],Qe=t.prepareLog=[],yt=!1,Dt=()=>{},Ft=new Promise(Ee=>{Dt=Ee}),tn=(Ee,Je=4e3)=>yt?Promise.resolve():Promise.race([Ft,n(Ee,Je)]);function zt(Ee,Je,gt=null){let ft=Je?null:$e;if(!he)return Rc(l,{objects:Ee,camera:V,lights:gt,target:ft,gap:()=>f?.pauseUntil?f.pauseUntil(()=>yt,80,160):n(0,0)});let qt=l.getRenderTarget();l.setRenderTarget(ft);try{return l.compileAsync(Ee,V,gt)}finally{l.setRenderTarget(qt)}}function pt(){let Ee={[ri]:rn,[rn]:ri,[jt]:jt},Je=new mt,gt=new Set;return h.traverse(ft=>{if(!ft.isMesh||!(ft.castShadow||ft.userData.shadowCaster)||!ft.material||Array.isArray(ft.material))return;let qt=ft.material,Bt=qt.shadowSide??Ee[qt.side],pn=[Bt,!!qt.map,!!ft.isInstancedMesh,!!ft.instanceColor].join();if(gt.has(pn))return;gt.add(pn);let Ci=new No({depthPacking:mh,side:Bt,map:qt.map||null}),$i=ft.isInstancedMesh?new Ui(ft.geometry,Ci,1):new We(ft.geometry,Ci);ft.instanceColor&&($i.instanceColor=ft.instanceColor),Je.add($i)}),lt.push(Je),Je}let Tn=null;function Xt(Ee){let Je=new mt;Tn||(Tn=new Nt(2,2));for(let[gt,ft]of Ne.programs())ft===Ee&&Je.add(new We(Tn,gt));return lt.push(Je),Je}function ei(Ee){Ee.traverse(Je=>{let gt=Je.material?Array.isArray(Je.material)?Je.material:[Je.material]:[];for(let ft of gt)l.properties.get(ft).currentProgram?.getUniforms()})}function Mr(){let Ee=new Set;return h.traverse(Je=>{let gt=Je.material?Array.isArray(Je.material)?Je.material:[Je.material]:[];for(let ft of gt){let qt=[...Object.values(ft),...Object.values(ft.uniforms||{}).map(Bt=>Bt?.value)];for(let Bt of qt)Bt?.isTexture&&!Bt.isRenderTargetTexture&&Ee.add(Bt)}}),[...Ee]}async function Gn(Ee){if(we||m)return;let Je=new mn,gt=Ne?new on(8,8,{type:Cn}):null;Je.matrixWorldAutoUpdate=!1,Je.fog=h.fog,Je.environment=h.environment;let ft=[],qt=[],Bt=[],pn=new Set,Ci={visible:{value:!0},frustumCulled:{value:!1},children:{value:[]},matrixWorldAutoUpdate:{value:!1}};h.updateMatrixWorld(),h.traverse(nn=>{if(nn.isLight)ft.push(Object.create(nn,Ci));else if((nn.isMesh||nn.isPoints||nn.isLine||nn.isSprite)&&nn.material){let gs=Array.isArray(nn.material)?nn.material[0]:nn.material,Af=[l.properties.get(gs).currentProgram?.id,gs.side,gs.transparent,gs.blending,!!nn.castShadow].join();(pn.has(Af)?Bt:qt).push(Object.create(nn,Ci)),pn.add(Af)}});let $i=[];for(let nn=0;nn<qt.length;nn+=3)$i.push(qt.slice(nn,nn+3));for(let nn=0;nn<Bt.length;nn+=40)$i.push(Bt.slice(nn,nn+40));Er=$i.length;try{for(let nn of $i){if(!Ee())return;let gs=l.getRenderTarget();l.setRenderTarget(gt);try{Je.children=[...ft,...nn],l.shadowMap.needsUpdate=!0,l.render(Je,V)}finally{l.setRenderTarget(gs)}await ls(l,400),f?.nextGap&&await f.nextGap()}Ee()&&!we&&(Ne?.render(),await ls(l,400))}finally{Je.children=[],gt?.dispose(),l.shadowMap.needsUpdate=!0}}let Er=0,Kt=null;function jn(){if(Kt)return Kt;let Ee=c;return Kt=(async()=>{let Je=[...h.children.filter(Bt=>!Bt.isLight).map((Bt,pn)=>[`room${pn}`,()=>zt(Bt,!Ne,h),!0]),["room",()=>zt(h,!Ne)],["shadows",()=>zt(pt(),!1,h)],Ne&&["post",()=>zt(Xt(!1),!1).then(()=>zt(Xt(!0),!0))]].filter(Boolean),gt=[],ft=performance.now();for(let[Bt,pn,Ci]of Je){if(await tn(300),o||Ee!==c)return!1;let $i=performance.now(),nn=pn();if(Qe.push({step:Bt,sync:Math.round(performance.now()-$i)}),Ci&&he){gt.push(nn);continue}await Promise.all(gt.splice(0)),await nn,Qe.push({step:Bt,ms:Math.round(performance.now()-ft),programs:l.info.programs?.length})}for(let Bt of[h,...lt]){if(await tn(150,1500),o||Ee!==c)return!1;let pn=performance.now();ei(Bt),Qe.push({step:"firstUse",ms:Math.round(performance.now()-pn)})}for(let Bt of Mr()){if(await tn(150,1500),o||Ee!==c)return!1;let pn=performance.now();try{Cp(Bt)}catch(Ci){console.warn("HiWi lab: a picture could not be drawn \u2014",Ci)}l.initTexture(Bt),Qe.push({step:"texture",ms:Math.round(performance.now()-pn)})}Qe.push({step:"textures",programs:l.info.programs?.length}),await tn(150,1500);let qt=performance.now();try{await Gn(()=>!o&&a&&Ee===c)}catch(Bt){console.warn("HiWi lab: first drawing skipped \u2014",Bt)}return Qe.push({step:"firstDrawing",turns:Er,ms:Math.round(performance.now()-qt),programs:l.info.programs?.length}),!0})().catch(Je=>(o||console.warn("HiWi lab: shader preparation skipped \u2014",Je),!1)),Kt}let Sr=s?jn():Promise.resolve(!1);Sr.then(()=>{ot=!0,G()});let Ln=null;return typeof IntersectionObserver<"u"&&(Ln=new IntersectionObserver(Ee=>{R=Ee[Ee.length-1].isIntersecting,R&&Z(),G()},{rootMargin:`${A*100}% 0px ${y*100}% 0px`}),Ln.observe(E||e),window.addEventListener("scroll",T,{passive:!0})),{warm:Sr,renderer:l,scene:h,camera:V,quality:r,workstation:Ve,screenRect(){let Ee=Ve.target.preview.mesh,Je=e.getBoundingClientRect();Ee.geometry.boundingBox||Ee.geometry.computeBoundingBox();let gt=Ee.geometry.boundingBox;Ee.updateWorldMatrix(!0,!1);let ft=[gt.min.x,gt.max.x].flatMap(pn=>[gt.min.y,gt.max.y].map(Ci=>new I(pn,Ci,(gt.min.z+gt.max.z)/2).applyMatrix4(Ee.matrixWorld).project(V))),qt=ft.map(pn=>Je.left+(pn.x*.5+.5)*Je.width),Bt=ft.map(pn=>Je.top+(-pn.y*.5+.5)*Je.height);return{x:Math.min(...qt),y:Math.min(...Bt),width:Math.max(...qt)-Math.min(...qt),height:Math.max(...Bt)-Math.min(...Bt)}},stats:()=>({running:ne,inView:Te,drawn:$,dpr:le,bloom:ct,L:Y,shadowUpdates:Pe,matrixUpdates:ve,contextAvailable:a,parked:w,light:u,gap:M,manualInput:ge.stats()}),tune:({dpr:Ee,bloom:Je,shadows:gt}={})=>{o||(typeof Ee=="number"&&(le=Ee),typeof Je=="boolean"&&Ne&&(ct=Je,Ne.setBloom(Je)),typeof gt=="boolean"&&(l.shadowMap.enabled=gt,l.shadowMap.needsUpdate=!0,h.traverse(ft=>ft.material&&(ft.material.needsUpdate=!0))),!be()&&!ne&&(!s||$>0)&&De())},dispose(){o||(o=!0,Be(),clearTimeout(Ze),Dt(),$e.dispose(),cancelAnimationFrame(dt),cancelAnimationFrame(F),B?.disconnect(),window.removeEventListener("resize",be),Ie?.disconnect(),Ln?.disconnect(),window.removeEventListener("scroll",T),clearTimeout(ye),E?.removeEventListener("sceneprogress",qe),document.removeEventListener("visibilitychange",qe),i.removeEventListener("webglcontextlost",at),i.removeEventListener("webglcontextrestored",Ae),ge.dispose(),Ne?.dispose(),l.dispose())}}}var hi=li.clamp,zh=(i,e,t)=>{let n=hi((t-i)/(e-i),0,1);return n*n*(3-2*n)};function Sw(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(window.innerWidth,window.innerHeight)<721,t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||8,r=i||e||t<=4||n<=4;return{low:r,count:t<=2?3500:r?5500:12e3,maxDpr:t<=2?1:r?1.25:1.5,pointSize:r?1.8:1.7}}function b0(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Tw(i){let e=i.bounds,n=e?.min?.length===3&&e?.max?.length===3&&e.min.every((o,a)=>Number.isFinite(o)&&Number.isFinite(e.max[a])&&(a===2?e.max[a]>=o:e.max[a]>o))?new hn(new I().fromArray(e.min),new I().fromArray(e.max)):new hn().setFromBufferAttribute(new xt(i.positions,3)),r=n.getCenter(new I),s=n.getSize(new I);if(n.isEmpty()||!Number.isFinite(s.x+s.y)||s.x<=0||s.y<=0)throw new Error("Portrait geometry has no visible surface");return{center:r,size:s}}function Aw(i,e,t){let n=b0(6270189),r=i.positions,s=i.indices,o=Math.floor(s.length/3),a=new Float64Array(o),c=0;for(let v=0;v<o;v++){let m=s[v*3]*3,p=s[v*3+1]*3,b=s[v*3+2]*3,x=((r[m+1]+r[p+1]+r[b+1])/3-e.center.y)/e.size.y+.5,y=1+2.5*zh(.45,.82,x),A=Math.abs((r[p]-r[m])*(r[b+1]-r[m+1])-(r[p+1]-r[m+1])*(r[b]-r[m]));c+=A*y,a[v]=c}if(!Number.isFinite(c)||c<=0)throw new Error("Portrait geometry has no triangles");let l=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t*4),d=new et;for(let v=0;v<t;v++){let m=n()*c,p=0,b=o-1;for(;p<b;){let k=p+b>>>1;a[k]<m?p=k+1:b=k}let x=[s[p*3],s[p*3+1],s[p*3+2]],y=Math.sqrt(n()),A=n(),E=[1-y,y*(1-A),y*A],S=0,R=0,w=0,_=0,C=0;for(let k=0;k<3;k++){let H=x[k]*3,X=E[k];S+=r[H]*X,R+=r[H+1]*X,w+=i.colors[H]*X,_+=i.colors[H+1]*X,C+=i.colors[H+2]*X}l.set([S-e.center.x,R-e.center.y,0],v*3),d.setRGB(w,_,C,Wt),u.set([d.r,d.g,d.b],v*3),h.set([(n()-.5)*1.7,n(),n()-.5],v*3);let V=1-hi((R-e.center.y)/e.size.y+.5,0,1);f.set([n(),.55+Math.pow(n(),5)*1.4,n()<.045?1:0,V],v*4)}let g=new Rt;return g.setAttribute("position",new xt(l,3)),g.setAttribute("color",new xt(u,3)),g.setAttribute("aCloud",new xt(h,3)),g.setAttribute("aSeed",new xt(f,4)),g.setDrawRange(0,t),g}var Rw=`
  attribute vec3 color;
  attribute vec3 aCloud;
  attribute vec4 aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uMotionStrength;
  uniform float uPointerStrength;
  uniform float uPointSize;
  uniform float uPixelRatio;
  uniform float uPointLimit;
  uniform float uTargetScale;
  uniform float uBottomY;
  uniform float uPortraitHeight;
  uniform float uPortraitWidth;
  uniform float uExitProgress;
  uniform float uWorkProgress;
  uniform float uWorkMode;
  uniform vec2 uExitTarget;
  uniform vec2 uWorkTarget;
  uniform vec4 uWorkOrigin;
  uniform vec2 uTargetCenter;
  uniform vec2 uViewport;
  uniform vec2 uFieldCenter;
  uniform vec2 uPointer;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vAssembly;
  float ease(float t) {
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  }
  vec2 stir(vec2 point, float amount, vec4 seed, float extent) {
    float motion = amount * uMotionStrength;
    point += vec2(sin(uTime * 0.32 + seed.y * 6.1), cos(uTime * 0.27 + seed.z * 7.4))
      * clamp(extent * 0.006, 2.0, 4.0) * motion;
    vec2 delta = point - uPointer;
    float distance = length(delta);
    float influence = 1.0 - smoothstep(0.0, clamp(extent * 0.18, 80.0, 170.0), distance);
    vec2 outward = delta / max(1.0, distance);
    point += (outward * 0.78 + vec2(-outward.y, outward.x) * 0.36)
      * 12.0 * influence * influence * uPointerStrength * motion;
    return point;
  }
  void main() {
    float rise = ease(clamp((uProgress - aSeed.x * 0.045) / 0.35, 0.0, 1.0));
    float delay = aSeed.x * 0.025 + aSeed.w * 0.030;
    float assembly = uProgress >= 0.90 ? 1.0 : ease(clamp((uProgress - 0.58 - delay) / 0.265, 0.0, 1.0));
    float depth = aCloud.z + 0.5;
    float extent = min(uViewport.x, uViewport.y);
    float along = 0.5 - aCloud.y;
    float across = aCloud.x / 0.85;
    across *= 0.35 + 0.65 * across * across;
    float curve = sin(aCloud.y * 5.4 + uProgress * 0.7 + aCloud.z * 0.22) * extent * 0.05;
    vec2 normal = normalize(vec2(-uViewport.y * 0.82, uViewport.x * 0.92));
    // Most stars share one gently curved diagonal: a dense spine with dusty
    // outer wings. A smaller field remains scattered around that Milky Way.
    vec2 band = vec2(along * uViewport.x * 0.92 + curve, along * uViewport.y * 0.82)
      + normal * (across * extent * 0.115 + aCloud.z * extent * 0.008);
    vec2 field = vec2(aCloud.x * uViewport.x * 0.58, along * uViewport.y * 0.97);
    float surroundingField = step(0.82, aSeed.x);
    vec2 destination = mix(band, field, surroundingField);
    // A few persistent surrounding stars begin inside the lower glass and
    // fade in softly; the main Milky Way still rises from below its edge.
    float firstY = mix(-uViewport.y * (0.52 + aCloud.y * 0.45),
      uViewport.y * (-0.50 + aCloud.y * 0.34
        + sin(aCloud.x * 4.0 + aCloud.z * 3.0) * 0.06), surroundingField);
    vec3 galaxy = vec3(
      destination.x + uFieldCenter.x,
      mix(firstY, destination.y, rise) + uFieldCenter.y,
      aCloud.z * uViewport.y * 0.15
    );
    vec3 target = vec3(uTargetCenter + position.xy * uTargetScale, 0.0);
    vec3 assembled = mix(galaxy, target, assembly);
    // A restrained curl connects rising ribbons to photographed features.
    // It is driven only by scroll and vanishes exactly at both endpoints.
    assembled.xy += vec2(aCloud.y - 0.5, -aCloud.x)
      * assembly * (1.0 - assembly) * min(uViewport.x, uViewport.y) * 0.48;
    // Ambient flow and pointer influence are decorative offsets, independent
    // of the scroll formation. They become exactly zero at the photo endpoint.
    float motion = uMotionStrength * (1.0 - assembly);
    float flowPhase = aCloud.y * 6.1 + aCloud.z * 2.4;
    vec2 flow = vec2(sin(uTime * 0.32 + flowPhase), cos(uTime * 0.27 + flowPhase * 1.17));
    assembled.xy += flow * clamp(extent * 0.009, 2.5, 6.0) * motion;
    vec2 delta = assembled.xy - uPointer;
    float distance = length(delta);
    float reach = clamp(extent * 0.18, 80.0, 170.0);
    float influence = 1.0 - smoothstep(0.0, reach, distance);
    vec2 outward = delta / max(1.0, distance);
    vec2 tangent = vec2(-outward.y, outward.x);
    assembled.xy += (outward * 0.78 + tangent * 0.36)
      * clamp(extent * 0.025, 10.0, 16.0) * influence * influence * uPointerStrength * motion;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(assembled, 1.0);
    float starSize = uPointSize * aSeed.y * (0.55 + depth * 0.65);
    // The stars stay stars: they never settle into a dotted copy of his face. Each one
    // goes out as it arrives at its place, while the photograph comes up through them
    // (js/face/boot.js), so what is left at the end is simply the portrait.
    gl_PointSize = min(uPointLimit, starSize * uPixelRatio);
    vec3 white = vec3(0.74, 0.82, 0.90);
    vec3 boschRed = vec3(0.42, 0.017, 0.026);
    vec3 starColor = mix(white, boschRed, aSeed.z);
    vColor = starColor;
    float bottomFade = smoothstep(uBottomY, uBottomY + uPortraitHeight * 0.085, position.y);
    vAlpha = smoothstep(0.0, 0.065, uProgress)
      * mix(0.55 + depth * 0.35, bottomFade, assembly)
      * (1.0 - smoothstep(0.45, 0.92, assembly));
    vAlpha *= mix(1.0, 0.94 + 0.06 * sin(uTime * 0.70 + flowPhase), motion);
    vAssembly = 0.0; // soft star sprites all the way (never the hard portrait dots)
    if (uExitProgress > 0.0 && uWorkMode < 0.5) {
      float normalizedX = clamp(position.x / uPortraitWidth + 0.5, 0.0, 1.0);
      float release = smoothstep(0.0, 1.0, (uExitProgress - (1.0 - normalizedX) * 0.35) / 0.65);
      float travel = ease(clamp((release - 0.12) / 0.88, 0.0, 1.0));
      vec2 destination = uExitTarget + vec2(aCloud.x, aCloud.y - 0.5) * extent * 0.08;
      vec2 departure = mix(target.xy, destination, travel);
      departure += vec2(aCloud.x * extent * 0.12, sin(aCloud.y * 6.0) * extent * 0.08)
        * sin(travel * 3.14159265);
      departure = stir(departure, sin(travel * 3.14159265) * 0.65, aSeed, extent);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(departure, 0.0, 1.0);
      gl_PointSize = min(uPointLimit, uPointSize * mix(1.0, 0.8, travel) * uPixelRatio);
      vColor = mix(color, white, travel * 0.8);
      vAlpha = bottomFade * release * (1.0 - smoothstep(0.60, 1.0, release));
      vAssembly = 1.0;
    }
    if (uWorkMode > 0.5) {
      float travel = ease(clamp((uWorkProgress - aSeed.x * 0.05) / 0.85, 0.0, 1.0));
      vec2 origin = uWorkOrigin.xy + vec2(aCloud.x * uWorkOrigin.z * 0.40,
        (aCloud.y - 0.5) * uWorkOrigin.w * 0.75);
      vec2 destination = uWorkTarget + vec2(aCloud.x, aCloud.y - 0.5) * extent * 0.05;
      vec2 stream = mix(origin, destination, travel)
        + vec2(aCloud.x * extent * 0.08, extent * 0.12) * sin(travel * 3.14159265);
      stream = stir(stream, sin(travel * 3.14159265) * 0.65, aSeed, extent);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(stream, 0.0, 1.0);
      gl_PointSize = min(uPointLimit, uPointSize * 0.75 * aSeed.y * uPixelRatio);
      vColor = starColor;
      vAlpha = smoothstep(0.0, 0.08, uWorkProgress) * (1.0 - smoothstep(0.55, 0.85, uWorkProgress));
      vAssembly = 0.7;
    }
  }
`,x0=`
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vAssembly;
  void main() {
    float radius = length(gl_PointCoord - vec2(0.5));
    float core = 1.0 - smoothstep(0.08, 0.31, radius);
    float halo = (1.0 - smoothstep(0.15, 0.5, radius)) * 0.13 * (1.0 - vAssembly);
    float sharpDot = 1.0 - smoothstep(0.37, 0.5, radius);
    float sprite = mix(core + halo, sharpDot, vAssembly);
    float alpha = min(1.0, sprite) * vAlpha * uOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vColor, alpha);
    #include <colorspace_fragment>
  }
`;function Cw(i){let e=i.groupIds.length,t=new Float32Array(i.colors.length),n=new Float32Array(e*4),r=new et,s=b0(2119680269);for(let a=0;a<e;a++)r.setRGB(i.colors[a*3],i.colors[a*3+1],i.colors[a*3+2],Wt),t.set([r.r,r.g,r.b],a*3),n.set([s(),s(),s(),s()],a*4);let o=new Rt;return o.setAttribute("position",new xt(i.positions,3)),o.setAttribute("color",new xt(t,3)),o.setAttribute("aGroup",new xt(i.groupIds,1)),o.setAttribute("aSeed",new xt(n,4)),o}var Pw=`
  attribute vec3 color;
  attribute float aGroup;
  attribute vec4 aSeed;
  uniform vec4 uTextProgress;
  uniform vec4 uTextOpacity;
  uniform vec2 uTextOffsets[4];
  uniform vec2 uTextBounds[4];
  uniform vec2 uCanvas;
  uniform vec2 uFieldCenter;
  uniform vec2 uFieldSize;
  uniform vec2 uExitTarget;
  uniform vec4 uWorkOrigin;
  uniform vec2 uPointer;
  uniform float uExitProgress;
  uniform float uWorkMode;
  uniform float uTime;
  uniform float uMotionStrength;
  uniform float uPointerStrength;
  uniform float uPointSize;
  uniform float uPixelRatio;
  uniform float uPointLimit;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vAssembly;
  float ease(float t) {
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  }
  vec2 stir(vec2 point, float amount, vec4 seed, float extent) {
    float motion = amount * uMotionStrength;
    point += vec2(sin(uTime * 0.32 + seed.y * 6.1), cos(uTime * 0.27 + seed.z * 7.4))
      * clamp(extent * 0.006, 2.0, 4.0) * motion;
    vec2 delta = point - uPointer;
    float distance = length(delta);
    float influence = 1.0 - smoothstep(0.0, clamp(extent * 0.18, 80.0, 170.0), distance);
    vec2 outward = delta / max(1.0, distance);
    point += (outward * 0.78 + vec2(-outward.y, outward.x) * 0.36)
      * 12.0 * influence * influence * uPointerStrength * motion;
    return point;
  }
  void main() {
    // Constant array indices also work on older WebGL mobile drivers.
    vec2 offset = uTextOffsets[0];
    vec2 bounds = uTextBounds[0];
    float progress = uTextProgress.x;
    float opacity = uTextOpacity.x;
    if (aGroup > 0.5) { offset = uTextOffsets[1]; bounds = uTextBounds[1]; progress = uTextProgress.y; opacity = uTextOpacity.y; }
    if (aGroup > 1.5) { offset = uTextOffsets[2]; bounds = uTextBounds[2]; progress = uTextProgress.z; opacity = uTextOpacity.z; }
    if (aGroup > 2.5) { offset = uTextOffsets[3]; bounds = uTextBounds[3]; progress = uTextProgress.w; opacity = uTextOpacity.w; }
    float isWork = step(2.5, aGroup);
    float enabled = mix(1.0 - uWorkMode, uWorkMode, isWork);
    float assembly = progress >= 1.0 ? 1.0 : ease(clamp((progress - aSeed.x * 0.07) / 0.90, 0.0, 1.0));
    float extent = min(uCanvas.x, uCanvas.y);
    vec2 target = vec2(offset.x + position.x - uCanvas.x * 0.5,
      uCanvas.y * 0.5 - offset.y - position.y);
    float along = aSeed.y - 0.5;
    vec2 normal = normalize(vec2(-uFieldSize.y * 0.82, uFieldSize.x * 0.92));
    vec2 origin = uFieldCenter + vec2(along * uFieldSize.x * 0.92, along * uFieldSize.y * 0.82)
      + normal * (aSeed.z - 0.5) * extent * 0.20;
    origin = mix(origin, uWorkOrigin.xy + vec2((aSeed.y - 0.5) * uWorkOrigin.z * 0.80,
      (aSeed.z - 0.5) * uWorkOrigin.w * 0.75), isWork);
    vec2 formed = mix(origin, target, assembly);
    formed += vec2(aSeed.y - 0.5, aSeed.z - 0.5) * sin(assembly * 3.14159265) * extent * 0.25;
    float motion = uMotionStrength * (1.0 - assembly);
    formed += vec2(sin(uTime * 0.32 + aSeed.w * 6.2), cos(uTime * 0.27 + aSeed.w * 7.4))
      * clamp(extent * 0.009, 2.5, 6.0) * motion;
    vec2 delta = formed - uPointer;
    float distance = length(delta);
    float influence = 1.0 - smoothstep(0.0, clamp(extent * 0.18, 80.0, 170.0), distance);
    vec2 outward = delta / max(1.0, distance);
    formed += (outward * 0.78 + vec2(-outward.y, outward.x) * 0.36)
      * 16.0 * influence * influence * uPointerStrength * motion;
    vec3 white = vec3(0.74, 0.82, 0.90);
    vColor = mix(white, color, smoothstep(0.60, 0.98, assembly));
    vAlpha = smoothstep(0.0, 0.08, progress) * (1.0 - opacity) * enabled;
    if (uExitProgress > 0.0 && isWork < 0.5) {
      float normalizedX = clamp(position.x / max(1.0, bounds.x), 0.0, 1.0);
      float release = smoothstep(0.0, 1.0, (uExitProgress - (1.0 - normalizedX) * 0.35) / 0.65);
      float travel = ease(clamp((release - 0.12) / 0.88, 0.0, 1.0));
      vec2 destination = uExitTarget + vec2(aSeed.y - 0.5, aSeed.z - 0.5) * extent * 0.08;
      formed = mix(target, destination, travel)
        + vec2((aSeed.y - 0.5) * extent * 0.12, sin(aSeed.z * 6.0) * extent * 0.08)
        * sin(travel * 3.14159265);
      formed = stir(formed, sin(travel * 3.14159265) * 0.65, aSeed, extent);
      vColor = mix(color, white, travel * 0.8);
      vAlpha = release * (1.0 - smoothstep(0.60, 1.0, release)) * enabled;
      assembly = 1.0;
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(formed, 0.0, 1.0);
    gl_PointSize = min(uPointLimit, uPointSize * mix(0.75 + aSeed.w * 0.4, 1.0, assembly) * uPixelRatio);
    vAssembly = assembly;
  }
`;function y0({canvas:i,container:e=i?.parentElement,state:t,portraitData:n,assetUrl:r,loadPortraitData:s,onError:o,settle:a}){if(!i||!e||!t)throw new Error("Portrait requires canvas, container, and state");let c=Sw(),l=new Jn({canvas:i,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});l.debug.checkShaderErrors=!1,l.outputColorSpace=Wt,l.toneMapping=vi,l.setClearColor(0,0),l.autoClear=!1,l.debug.onShaderError=(N,oe,ue,Ie)=>{let Ze=N.getProgramInfoLog(oe)||N.getShaderInfoLog(ue)||N.getShaderInfoLog(Ie);throw new Error(`Portrait shader compilation failed: ${Ze||"unknown driver error"}`)};let u=new mn,h=new bi(-1,1,1,-1,.1,2e3);h.position.z=1e3;let f=N=>l.extensions.has("KHR_parallel_shader_compile")?l.compileAsync(N,h):Promise.resolve(l.compile(N,h)),d=Math.min(window.devicePixelRatio||1,c.maxDpr),g=c.count,v,m,p,b,x=64,y=0,A=0,E=0,S=!1,R=!1,w=!1,_=!0,C=0,V=!0,k=!1,H=!1,X=0,q=0,pe=0,Q=0,ee=0,ie=0,Me=0,Le=0,Ve=[],J=matchMedia("(prefers-reduced-motion: reduce)"),fe=!J.matches,Fe=1e3/(c.low?30:45),ge=0,Xe=0,ze=0,Ne=new ce,ct=new ce,le=!1,re=0,L=!1,Ke=0;function xe(){return!R&&!w&&S&&_&&!document.hidden}function be(){return hi(Number(t.exitProgress)||0,0,1)}function ye(){return hi(Number(t.workProgress)||0,0,1)}function ot(N){return t.textEnabled!==!1&&b&&(Number(t.textProgress?.[N])||0)>0&&(Number(t.textOpacity?.[N])||0)<1}function je(){if(t.workActive)return ye()>0&&ye()<.85;let N=be();return N>0?N<1:(Number(t.progress)||0)>0&&(Number(t.photoOpacity)||0)<1}function P(){if(!p||t.textEnabled===!1)return!1;if(t.workActive)return ye()>0&&(Number(t.workOpacity)||0)<1;let N=be();return N>0?N<1:[0,1,2].some(ot)}function T(){return xe()&&t.visible&&(je()||P())}function G(){if(!T()||!fe)return!1;let N=Number(t.progress)||0;return t.workActive?ye()>0&&ye()<.98:be()>0?be()<.99:N>.035&&N<.9||[0,1,2].some(oe=>ot(oe)&&(Number(t.textProgress[oe])||0)<.98)}function B(){!C&&xe()&&(V&&T()||k||G())&&(C=requestAnimationFrame(He))}function Y(N=!1){if(R)return;let oe=t.frame,ue=t.viewport,Ie=t.portal,Ze=[t.progress,t.visible,t.photoOpacity,t.interactive,oe?.x,oe?.y,oe?.width,oe?.height,ue?.width,ue?.height,Ie?.x,Ie?.y,Ie?.width,Ie?.height,Ie?.mix,t.exitProgress,t.exitTarget?.x,t.exitTarget?.y,t.workActive,t.textEnabled,t.workProgress,t.workOpacity,t.workOrigin?.x,t.workOrigin?.y,t.workOrigin?.width,t.workOrigin?.height,t.workOffset?.x,t.workOffset?.y,...[0,1,2].flatMap(qe=>[t.textProgress?.[qe],t.textOpacity?.[qe],t.textOffsets?.[qe]?.x,t.textOffsets?.[qe]?.y])];(N||Ze.some((qe,dt)=>qe!==Ve[dt]))&&(V=!0),Ve=Ze,T()||(C&&cancelAnimationFrame(C),C=0,pe=0,Xe=0,ge=0,k=H,re=0,ve()),t.interactive===!1&&ve(),ue&&(ue.width!==X||ue.height!==q)&&j(),B()}function j(){if(R)return;let N=e.getBoundingClientRect(),oe=t.viewport,ue=Math.max(1,Math.round(oe?.width||N.width||window.innerWidth)),Ie=Math.max(1,Math.round(oe?.height||N.height||window.innerHeight));(ue!==X||Ie!==q||l.getPixelRatio()!==d)&&(X=ue,q=Ie,l.setPixelRatio(d),l.setSize(X,q,!1),h.left=-X/2,h.right=X/2,h.top=q/2,h.bottom=-q/2,h.updateProjectionMatrix(),V=!0),B()}function _e(){let N=t.frame||{x:0,y:0,width:X,height:q},oe=Number.isFinite(N.x)?N.x:0,ue=Number.isFinite(N.y)?N.y:0,Ie=Math.max(1,Number.isFinite(N.width)?N.width:X),Ze=Math.max(1,Number.isFinite(N.height)?N.height:q),qe=Math.max(v.size.y,v.size.x/(Ie/Ze))*.55,dt=m.material.uniforms;dt.uTargetScale.value=Ze/(2*qe),dt.uTargetCenter.value.set(oe+Ie/2-X/2,q/2-ue-Ze/2);let F=t.portal,me=F&&[F.x,F.y,F.width,F.height].every(Number.isFinite)&&F.width>0&&F.height>0,Re=me?hi(Number(F.mix)||0,0,1):1,Ue=me?li.lerp(F.width,X,Re):X,Se=me?li.lerp(F.height,q,Re):q,ke=me?F.x*(1-Re):0,Oe=me?F.y*(1-Re):0;dt.uViewport.value.set(Ue,Se),dt.uFieldCenter.value.set(ke+Ue/2-X/2,q/2-Oe-Se/2);let it=t.exitTarget||{x:X/2,y:q/2};dt.uExitTarget.value.set(it.x-X/2,q/2-it.y);let rt=t.workOrigin||{x:X/2,y:q/2,width:X*.4,height:q*.3};dt.uWorkOrigin.value.set(rt.x+rt.width/2-X/2,q/2-rt.y-rt.height/2,rt.width,rt.height);let Ye=t.workOffset||{x:X/2,y:q/2},M=b?.groupBounds?.[3]||{width:1,height:1};if(dt.uWorkTarget.value.set(Ye.x+M.width/2-X/2,q/2-Ye.y-M.height/2),p){let U=p.material.uniforms;U.uCanvas.value.set(X,q),U.uFieldCenter.value.copy(dt.uFieldCenter.value),U.uFieldSize.value.copy(dt.uViewport.value),U.uExitTarget.value.copy(dt.uExitTarget.value),U.uWorkOrigin.value.copy(dt.uWorkOrigin.value),U.uTextProgress.value.set(...[0,1,2].map(W=>hi(Number(t.textProgress?.[W])||0,0,1)),ye()),U.uTextOpacity.value.set(...[0,1,2].map(W=>hi(Number(t.textOpacity?.[W])||0,0,1)),hi(Number(t.workOpacity)||0,0,1)),U.uTextOffsets.value.forEach((W,Z)=>{let z=Z===3?Ye:t.textOffsets?.[Z];W.set(Number(z?.x)||0,Number(z?.y)||0)})}}function se(){l.setViewport(0,0,X,q),l.clear(!0,!1,!1),H=!1,k=!1,Me=0}function ae(){t.noAdapt||ie>=2||(g=Math.max(2400,Math.floor(g*.72)),m.geometry.setDrawRange(0,g),d=Math.max(.8,d-.2),ie++,j(),Q=0)}function He(N){if(C=0,!xe()){pe=0,Xe=0,ge=0;return}if(!T()){k&&se(),V=!1,pe=0,Xe=0,ge=0;return}let oe=G(),ue=V;if(!ue&&(!oe||N<ge-.5)){oe&&B();return}let Ie=Xe?Math.min(.06,Math.max(0,(N-Xe)/1e3)):0;Xe=N,oe&&(ze+=Ie),L&&N>=Ke&&(L=!1),Ne.lerp(ct,1-Math.exp(-Ie*14));let Ze=L&&oe&&t.interactive!==!1?1:0;re+=(Ze-re)*(1-Math.exp(-Ie*(Ze?14:4.3))),re<.001&&!Ze&&(re=0);let qe=hi(Number(t.progress)||0,0,1),dt=t.workActive||be()>0?1:1-hi(Number(t.photoOpacity)||0,0,1),F=m.material.uniforms;if(F.uProgress.value=qe,F.uPixelRatio.value=d,F.uOpacity.value=dt,F.uTime.value=ze,F.uMotionStrength.value=fe?t.workActive||be()>0?1:zh(.035,.12,qe)*(1-zh(.74,.9,qe)):0,F.uPointer.value.copy(Ne),F.uPointerStrength.value=re,F.uExitProgress.value=be(),F.uWorkProgress.value=ye(),F.uWorkMode.value=t.workActive?1:0,m.visible=je(),m.geometry.setDrawRange(0,t.workActive?Math.min(g,c.low?280:480):g),p){let ke=p.material.uniforms;ke.uTime.value=ze,ke.uPixelRatio.value=d,ke.uMotionStrength.value=fe?1:0,ke.uPointerStrength.value=re,ke.uPointer.value.copy(Ne),ke.uExitProgress.value=be(),ke.uWorkMode.value=t.workActive?1:0,p.visible=P()}_e();let me=performance.now();se();try{l.render(u,h)}catch(ke){$(),o?.(ke);return}Me=l.info.render.calls,H=m.visible||!!p?.visible,ee++,V=!1;let Re=N-pe,Ue=performance.now()-me,Se=ue?1e3/60:Fe;pe&&Re<150&&(oe||Math.abs(qe-Le)>5e-4)&&(Q=Re>Se*1.8||Ue>20?Q+1:Math.max(0,Q-2),Q>=18&&ae()),pe=N,Le=qe,ge=ue||!ge?N+Fe:Math.max(ge+Fe,N+1),(V||oe)&&B()}function Pe(N){return!!N?.closest?.('nav, .nav-wrap, a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable], [data-no-particles]')}function ve(){L=!1,Ke=0}function tt(N,oe,ue,Ie=!1){if(!G()||t.interactive===!1||Pe(N.target)){ve();return}ct.set(oe-X/2,q/2-ue),(!le||re<.001)&&Ne.copy(ct),le=!0,L=!0,Ke=Ie?1/0:performance.now()+700,V=!0,B()}function nt(N){if(N.isPrimary===!1||N.pointerType==="mouse"&&N.buttons>1){ve();return}tt(N,N.clientX,N.clientY,N.pointerType==="touch")}function te(N){!N.relatedTarget&&N.pointerType!=="touch"&&ve()}function we(N){if(N.touches.length!==1){ve();return}let oe=N.touches[0];tt(N,oe.clientX,oe.clientY,!0)}function Ge(){fe=!J.matches,ve(),re=0,Xe=0,ge=0,Y(!0)}function ht(){pe=0,Y(!0)}function O(N){N.preventDefault(),w=!0,Y(),o?.(new Error("Portrait WebGL context was lost"))}function De(){w=!1,Y(!0)}window.addEventListener("pointermove",nt,{passive:!0}),window.addEventListener("pointerdown",nt,{passive:!0}),window.addEventListener("pointerup",ve,{passive:!0}),window.addEventListener("pointercancel",ve,{passive:!0}),window.addEventListener("pointerout",te,{passive:!0}),window.addEventListener("touchstart",we,{passive:!0}),window.addEventListener("touchmove",we,{passive:!0}),window.addEventListener("touchend",ve,{passive:!0}),window.addEventListener("touchcancel",ve,{passive:!0}),window.addEventListener("blur",ve),J.addEventListener?J.addEventListener("change",Ge):J.addListener(Ge),document.addEventListener("visibilitychange",ht),i.addEventListener("webglcontextlost",O),i.addEventListener("webglcontextrestored",De);let ne=typeof ResizeObserver<"u"?new ResizeObserver(j):null;ne?.observe(e),ne||window.addEventListener("resize",j);let de=typeof IntersectionObserver<"u"?new IntersectionObserver(N=>{_=N.some(oe=>oe.isIntersecting),Y(!0)}):null;de?.observe(i),j();let D=Promise.resolve().then(()=>n??s?.(r)).then(async N=>{if(R)throw new Error("Portrait was disposed before loading finished");if(!N?.positions?.length||N.positions.length%3||!N.indices?.length||N.indices.length%3||N.colors?.length!==N.positions.length)throw new Error("Portrait asset must include matching positions/colors and triangle indices");v=Tw(N),E=N.indices.length/3;let oe=Aw(N,v,c.count),ue=l.getContext();if(x=ue.getParameter(ue.ALIASED_POINT_SIZE_RANGE)[1],m=new On(oe,new _t({uniforms:{uProgress:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uOpacity:{value:0},uPointSize:{value:c.pointSize},uPixelRatio:{value:d},uPointLimit:{value:x},uTargetScale:{value:1},uBottomY:{value:-v.size.y*.5},uPortraitHeight:{value:v.size.y},uPortraitWidth:{value:v.size.x},uExitProgress:{value:0},uWorkProgress:{value:0},uWorkMode:{value:0},uExitTarget:{value:new ce},uWorkTarget:{value:new ce},uWorkOrigin:{value:new At},uTargetCenter:{value:new ce},uViewport:{value:new ce(X,q)},uFieldCenter:{value:new ce},uPointer:{value:new ce}},vertexShader:Rw,fragmentShader:x0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),m.frustumCulled=!1,u.add(m),j(),_e(),await f(u),await a?.(),R)throw new Error("Portrait was disposed before shader preparation finished");return se(),l.render(u,h),S=!0,Y(!0),he}).catch(N=>{throw R||($(),o?.(N)),N});async function K(N){if(await D,R)throw new Error("Portrait has been disposed");if(!N?.positions?.length||N.positions.length%3||N.colors?.length!==N.positions.length||N.groupIds?.length!==N.positions.length/3||N.groupBounds?.length!==4)throw new Error("Text targets require matching positions/colors/groups and four group bounds");let oe=++A,ue=c.low?1800:4e3;if(N.groupIds.length>ue)throw new Error(`Text targets exceed the ${ue}-point device budget`);let Ie=Cw(N),Ze=new _t({uniforms:{uTextProgress:{value:new At},uTextOpacity:{value:new At(1,1,1,1)},uTextOffsets:{value:Array.from({length:4},()=>new ce)},uTextBounds:{value:N.groupBounds.map(F=>new ce(F.width,F.height))},uCanvas:{value:new ce(X,q)},uFieldCenter:{value:new ce},uFieldSize:{value:new ce(X,q)},uExitTarget:{value:new ce},uWorkOrigin:{value:new At},uPointer:{value:new ce},uExitProgress:{value:0},uWorkMode:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uPointSize:{value:c.low?1.65:1.6},uPixelRatio:{value:d},uPointLimit:{value:x},uOpacity:{value:1}},vertexShader:Pw,fragmentShader:x0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),qe=new On(Ie,Ze);qe.frustumCulled=!1,qe.visible=!1;let dt=new mn;dt.add(qe);try{if(qe.visible=!0,await f(dt),qe.visible=!1,await a?.(),R)throw new Error("Portrait disposed while preparing text")}catch(F){throw dt.remove(qe),Ie.dispose(),Ze.dispose(),F}return dt.remove(qe),oe!==A?(Ie.dispose(),Ze.dispose(),N.groupBounds):(u.add(qe),p&&(u.remove(p),p.geometry.dispose(),p.material.dispose()),p=qe,b=N,y=N.groupIds.length,_e(),Y(!0),N.groupBounds)}function Te(){let N=hi(Number(t.progress)||0,0,1),oe=hi(Number(t.photoOpacity)||0,0,1),ue=t.visible?t.workActive?"work-title":be()>0&&be()<1?"intro-disintegration":P()&&oe===1?"text-assembly":oe===1?"photo":N<=.005?"waiting":N<.58?"rising-stars":N<.9?"face-assembly":N<.94?"settled-dots":"photo-crossfade":"hidden";return{ready:S,visible:!!t.visible,running:!!C,particles:g,textParticles:y,textBudget:c.low?1800:4e3,textEnabled:t.textEnabled!==!1,textGroups:b?.groupBounds.map(Ie=>Ie.count)||[],textProgress:[0,1,2].map(Ie=>Number(t.textProgress?.[Ie])||0),textOpacity:[0,1,2].map(Ie=>Number(t.textOpacity?.[Ie])||0),exitProgress:be(),workActive:!!t.workActive,workProgress:ye(),workOpacity:hi(Number(t.workOpacity)||0,0,1),dpr:d,drawCalls:Me,renderedFrames:ee,qualityReductions:ie,sourceTriangles:E,geometries:l.info.memory.geometries,textures:l.info.memory.textures,kind:"photographic-particles",interactive:G()&&t.interactive!==!1,motionActive:G(),motionEnabled:fe,ambientFps:c.low?30:45,motionTime:ze,pointerStrength:re,pointerActive:L,portalFramed:!!t.portal,progress:N,photoOpacity:oe,phase:ue}}function $(){R||(R=!0,C&&cancelAnimationFrame(C),C=0,ne?.disconnect(),de?.disconnect(),window.removeEventListener("resize",j),window.removeEventListener("pointermove",nt),window.removeEventListener("pointerdown",nt),window.removeEventListener("pointerup",ve),window.removeEventListener("pointercancel",ve),window.removeEventListener("pointerout",te),window.removeEventListener("touchstart",we),window.removeEventListener("touchmove",we),window.removeEventListener("touchend",ve),window.removeEventListener("touchcancel",ve),window.removeEventListener("blur",ve),J.removeEventListener?J.removeEventListener("change",Ge):J.removeListener(Ge),document.removeEventListener("visibilitychange",ht),i.removeEventListener("webglcontextlost",O),i.removeEventListener("webglcontextrestored",De),m?.geometry.dispose(),m?.material.dispose(),p?.geometry.dispose(),p?.material.dispose(),l.dispose(),l.forceContextLoss())}let he={ready:D,update:Y,resize:j,setTextTargets:K,stats:Te,dispose:$};return he}var Bc=new Map,Iw=[[439,49],[446,57],[454,61],[457,65],[464,69],[477,73],[515,77],[527,81],[529,85],[531,89],[534,93],[563,97],[570,101],[573,105],[573,109],[572,113],[570,117],[569,121],[569,125],[569,129],[572,133],[573,137],[571,141],[573,145],[575,149],[576,153],[576,157],[576,161],[576,165],[575,169],[575,173],[575,177],[574,181],[576,185],[574,189],[583,193],[588,197],[588,201],[588,205],[588,209],[587,213],[583,217],[580,221],[578,225],[578,229],[577,233],[574,237],[572,241],[570,245],[567,249],[562,253],[561,257],[566,261],[570,265],[572,269],[572,273],[572,277],[572,281],[570,285],[566,289],[559,293],[559,297],[560,301],[559,305],[551,309],[548,313],[546,317],[543,321],[540,325],[538,329],[533,333],[528,337],[517,341],[517,345],[517,349],[517,353],[518,357],[520,361],[522,365],[527,369],[530,373],[532,377],[535,381],[541,385],[545,389],[550,393],[555,397],[559,401],[565,405],[571,409],[577,413],[584,417],[592,421],[598,425],[605,429],[611,433],[618,437],[624,441],[630,445],[636,449],[642,453],[647,457],[652,461],[658,465],[662,469],[667,473],[673,477],[678,481],[682,485],[686,489],[689,493],[692,497],[694,501],[697,505],[699,509],[701,513],[703,517],[705,521],[707,525],[709,529],[710,533],[710,537],[711,541],[711,545],[711,549],[711,553],[711,557],[711,561],[712,565],[712,569],[712,573],[713,577],[714,581],[714,585],[714,589],[714,593],[715,597],[715,601],[715,605],[714,609],[714,613],[713,617],[712,621],[711,625],[710,629],[709,633],[708,637],[707,641],[707,645],[706,649],[705,653],[704,657],[702,661],[701,665],[699,669],[697,673],[696,677],[694,681],[693,685],[692,689],[691,693],[689,697],[689,700],[150,700],[150,697],[150,693],[150,689],[150,685],[150,681],[150,677],[150,673],[150,669],[150,665],[150,661],[150,657],[150,653],[150,649],[150,645],[150,641],[151,637],[153,633],[156,629],[157,625],[157,621],[158,617],[157,613],[157,609],[157,605],[158,601],[159,597],[161,593],[163,589],[165,585],[167,581],[168,577],[169,573],[171,569],[173,565],[175,561],[176,557],[177,553],[178,549],[181,545],[183,541],[185,537],[188,533],[190,529],[193,525],[196,521],[198,517],[200,513],[204,509],[207,505],[211,501],[215,497],[216,493],[218,489],[220,485],[224,481],[231,477],[243,473],[253,469],[262,465],[271,461],[279,457],[290,453],[298,449],[305,445],[314,441],[321,437],[326,433],[332,429],[340,425],[351,421],[358,417],[363,413],[368,409],[373,405],[376,401],[377,397],[377,393],[377,389],[377,385],[376,381],[376,377],[376,373],[376,369],[375,365],[374,361],[375,357],[373,353],[368,349],[364,345],[361,341],[358,337],[357,333],[354,329],[351,325],[351,321],[349,317],[348,313],[346,309],[345,305],[340,301],[333,297],[339,293],[332,289],[327,285],[321,281],[319,277],[330,273],[327,269],[325,265],[325,261],[323,257],[326,253],[328,249],[327,245],[326,241],[325,237],[323,233],[321,229],[318,225],[314,221],[298,217],[295,213],[295,209],[296,205],[297,201],[301,197],[298,193],[299,189],[300,185],[309,181],[311,177],[318,173],[316,169],[308,165],[308,161],[307,157],[305,153],[302,149],[302,145],[303,141],[305,137],[307,133],[310,129],[312,125],[316,121],[333,117],[335,113],[336,109],[344,105],[350,101],[349,97],[359,93],[361,89],[362,85],[368,81],[377,77],[378,73],[395,69],[405,65],[418,61],[423,57],[430,49]];function Lw(i,e){let t=[];for(let n=0;n<i.length;n++){let r=i[(n+i.length-1)%i.length],s=i[n],o=r[1]<=e,a=s[1]<=e;if(o!==a){let c=(e-r[1])/(s[1]-r[1]);t.push([r[0]+(s[0]-r[0])*c,e])}a&&t.push(s.slice())}return t}function Dw(i,e=1.25){let t=i.map((o,a)=>{let c=i[(a+i.length-1)%i.length],l=i[(a+1)%i.length],u=Math.hypot(o[0]-c[0],o[1]-c[1]),h=Math.hypot(l[0]-o[0],l[1]-o[1]),f=Math.min(e,u*.35,h*.35);return{point:o,enter:o.map((d,g)=>d+(c[g]-d)*f/u),leave:o.map((d,g)=>d+(l[g]-d)*f/h)}}),n=[],r=o=>o.map(a=>Number(a.toFixed(3))).join(","),s=[`M${r(t[0].enter)}`];for(let{point:o,enter:a,leave:c}of t){s.push(`L${r(a)}Q${r(o)} ${r(c)}`),n.push(a);for(let l of[.25,.5,.75,1])n.push(o.map((u,h)=>(1-l)**2*a[h]+2*(1-l)*l*u+l**2*c[h]))}return{samples:n,path:s.join("")+"Z"}}var M0=Dw(Iw),E0=Lw(M0.samples,700),Zi={left:150,top:37,width:662.9574468085107,height:663},{left:S0,top:T0}=Zi,w0=E0.map(([i,e])=>[(i-S0)/Zi.width,(e-T0)/Zi.height]),Fw=`<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${M0.path}"/></svg>`,Nw=`url("data:image/svg+xml,${encodeURIComponent(Fw)}")`,Bh=Object.freeze({sourceWidth:1672,sourceHeight:941,sourceRect:Zi,sourceContour:E0,normalizedContour:w0,maskImage:Nw,aspect:Zi.width/Zi.height,clipPath:`polygon(${w0.map(([i,e])=>`${(i*100).toFixed(6)}% ${(e*100).toFixed(6)}%`).join(",")})`,imageCss:{width:`${(1672/Zi.width*100).toFixed(6)}%`,height:`${(941/Zi.height*100).toFixed(6)}%`,left:`${(-S0/Zi.width*100).toFixed(6)}%`,top:`${(-T0/Zi.height*100).toFixed(6)}%`}});function ta(i){return i.reason||new DOMException("Portrait loading was cancelled.","AbortError")}function Uw(i,e){return e?e.aborted?Promise.reject(ta(e)):new Promise((t,n)=>{let r=()=>n(ta(e));e.addEventListener("abort",r,{once:!0}),i.then(t,n).finally(()=>e.removeEventListener("abort",r))}):i}function kw(i){if(Bc.has(i.href))return Bc.get(i.href);let e=new Promise((t,n)=>{let r=document.createElement("script");r.async=!0,r.src=i.href,r.onload=()=>{r.remove();let s=globalThis.PortraitEmbeddedData;if(s?.version!==7||s.encoding!=="base64"||typeof s.data!="string"){n(new Error("Invalid embedded portrait asset."));return}try{let o=atob(s.data),a=new Uint8Array(o.length);for(let c=0;c<o.length;c++)a[c]=o.charCodeAt(c);globalThis.PortraitEmbeddedData===s&&delete globalThis.PortraitEmbeddedData,t(a.buffer)}catch(o){n(o)}},r.onerror=()=>{r.remove(),n(new Error("Embedded portrait asset unavailable."))},document.head.append(r)});return Bc.set(i.href,e),e.catch(()=>Bc.delete(i.href)),e}function _0(i,{textureUrl:e=""}={}){let t=new DataView(i);if(i.byteLength<40||t.getUint32(0,!1)!==1380208689)throw new Error("Invalid portrait asset.");let n=t.getUint32(4,!0),r=t.getUint32(8,!0);if(t.getUint32(36,!0)!==1||!n||n>=65536||r%3||i.byteLength!==40+n*13+r*2)throw new Error("Unsupported portrait asset layout.");let o=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),a=[0,1,2].map(d=>t.getFloat32(24+d*4,!0));if(o.some((d,g)=>!Number.isFinite(d)||!Number.isFinite(a[g])||a[g]<=d))throw new Error("Invalid portrait bounds.");let c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),h=new Uint16Array(r),f=40;for(let d=0;d<c.length;d++){let g=d%3;c[d]=o[g]+t.getUint16(f,!0)/65535*(a[g]-o[g]),f+=2}for(let d=0;d<u.length;d++)u[d]=t.getUint16(f,!0)/65535,f+=2;for(let d=0;d<l.length;d++)l[d]=t.getUint8(f++)/255;for(let d=0;d<r;d++)if(h[d]=t.getUint16(f,!0),f+=2,h[d]>=n)throw new Error("Invalid portrait triangle.");return{positions:c,colors:l,uvs:u,indices:h,textureUrl:e,bounds:{min:o,max:a},presentation:Bh,kind:"photo-depth-approximation"}}async function A0({signal:i,baseUrl:e}={}){let t=new URL(e||"assets/face/",document.baseURI),n=new URL("portrait-depth.bin.gz?v=7",t),r=new URL("portrait-depth.bin?v=7",t),s=new URL("../roshan-portrait.webp",t).href;if(i?.aborted)throw ta(i);if(t.protocol==="file:"){let u=new URL("portrait-data.js?v=7",t),h=await Uw(kw(u),i);if(i?.aborted)throw ta(i);return _0(h,{textureUrl:s})}let a=await fetch(typeof DecompressionStream=="function"?n:r,{signal:i,cache:"force-cache"});if(!a.ok)throw new Error(`Portrait asset unavailable (${a.status}).`);let c=await a.arrayBuffer(),l=new Uint8Array(c,0,Math.min(c.byteLength,2));if(l[0]===31&&l[1]===139&&(c=await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i?.aborted)throw ta(i);return _0(c,{textureUrl:s})}function Ow(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zw(i){let e=i.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);return e?[Number(e[1])/255,Number(e[2])/255,Number(e[3])/255]:[.9,.91,.94]}function Bw(i,e){return e.textTransform==="uppercase"?i.toUpperCase():e.textTransform==="lowercase"?i.toLowerCase():i}function Hw(i,e){if(!i)return null;let t=i.getBoundingClientRect(),n=t.width,r=t.height;if(n<=0||r<=0||t.width<=0||t.height<=0)return null;let s=t.width/n,o=t.height/r,a=3,c=Math.min(1,4096/(n+a*2),4096/(r+a*2)),l=document.createElement("canvas");l.width=Math.max(1,Math.ceil((n+a*2)*c)),l.height=Math.max(1,Math.ceil((r+a*2)*c));let u=l.getContext("2d",{willReadFrequently:!0});if(!u)return null;u.scale(c,c),u.textBaseline="alphabetic";let h=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),f=document.createRange(),d;for(;d=h.nextNode();){let p=d.parentElement;if(!p||p.closest('[aria-hidden="true"], [data-particle-decoration], script, style'))continue;let b=getComputedStyle(p);if(b.display==="none")continue;u.font=`${b.fontStyle} ${b.fontWeight} ${b.fontSize} ${b.fontFamily}`,u.fillStyle=b.color;let x=u.measureText("Hg"),y=parseFloat(b.fontSize)||16,A=x.fontBoundingBoxAscent??x.actualBoundingBoxAscent??y*.8,E=x.fontBoundingBoxDescent??x.actualBoundingBoxDescent??y*.2;for(let S=0;S<d.length;){let w=d.textContent.codePointAt(S)>65535?2:1,_=d.textContent.slice(S,S+w);f.setStart(d,S),f.setEnd(d,S+w);let C=f.getBoundingClientRect();if(S+=w,!_.trim()||C.width<=0||C.height<=0)continue;let V=(C.left-t.left)/s,k=(C.top-t.top)/o,H=C.height/o,X=k+(H-A-E)*.5+A;u.fillText(Bw(_,b),V+a,X+a)}}f.detach?.();let g=u.getImageData(0,0,l.width,l.height).data,v=[],m=Math.max(1,Math.round(c*1.7));for(let p=0;p<l.height;p+=m)for(let b=0;b<l.width;b+=m){let x=(p*l.width+b)*4;g[x+3]<80||v.push([(b+.5)/c-a,(p+.5)/c-a,g[x]/255,g[x+1]/255,g[x+2]/255])}return{group:e,width:n,height:r,candidates:v,color:zw(getComputedStyle(i).color)}}async function R0(i,{maxPoints:e=4e3}={}){await document.fonts?.ready;let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<721||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,n=Math.max(0,Math.min(t?1800:4e3,Math.floor(e))),r=Array.from({length:4},(v,m)=>Hw(i[m],m)),s=r.reduce((v,m)=>v+(m?.candidates.length||0),0),o=r.map(v=>Math.sqrt(v?.candidates.length||0)),a=o.reduce((v,m)=>v+m,0),c=r.map(v=>({width:v?.width||1,height:v?.height||1,count:0})),l=[],u=Math.min(n,s),h=Ow(2119695054);r.forEach((v,m)=>{if(!v?.candidates.length||!u)return;let p=o.slice(m).reduce((x,y)=>x+y,0),b=Math.min(v.candidates.length,p>0?Math.max(1,Math.round(u*o[m]/p)):0);for(let x=0;x<b;x++){let y=Math.min(v.candidates.length-1,Math.floor((x+h())*v.candidates.length/b));l.push({group:m,value:v.candidates[y]})}c[m].count=b,u-=b});let f=new Float32Array(l.length*3),d=new Float32Array(l.length*3),g=new Float32Array(l.length);return l.forEach(({group:v,value:m},p)=>{f.set([m[0],m[1],0],p*3),d.set(m.slice(2,5),p*3),g[p]=v}),{positions:f,colors:d,groupIds:g,groupBounds:c,count:l.length,colorSpace:"srgb",totalWeight:a}}var Qi=class extends gr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new cf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Hr.extractUrlBase(e);o=Hr.resolveURL(l,this.path)}else o=Hr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new jo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===D0){try{o[Gt.KHR_BINARY_GLTF]=new lf(e)}catch(h){r&&r(h);return}s=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new gf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Gt.KHR_MATERIALS_UNLIT:o[h]=new Xh;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[h]=new uf(s,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[h]=new hf;break;case Gt.KHR_MESH_QUANTIZATION:o[h]=new ff;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Vw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wh=class{constructor(e){this.parser=e,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new et(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],zn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Mi(u),l.distance=h;break;case"spot":l=new Br(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,br(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Xh=class{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let r=[];e.color=new et(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],zn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Wt))}return Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(a,a)}return Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new et(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],zn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Wt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new et().setRGB(a[0],a[1],a[2],zn),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new et().setRGB(a[0],a[1],a[2],zn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Wt)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},sf=class{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},of=class{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},af=class{constructor(e){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},cf=class{constructor(e){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==Ti.TRIANGLES&&l.mode!==Ti.TRIANGLE_STRIP&&l.mode!==Ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let v=new Et,m=new I,p=new kn,b=new I(1,1,1),x=new Ui(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,v.compose(m,p,b));for(let y in c)if(y==="_COLOR_0"){let A=c[y];x.instanceColor=new Gi(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);cn.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},D0="glTF",na=12,C0={JSON:1313821514,BIN:5130562},lf=class{constructor(e){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,na),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==D0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-na,s=new DataView(e,na),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===C0.JSON){let l=new Uint8Array(e,na+o,a);this.content=n.decode(l)}else if(c===C0.BIN){let l=na+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},uf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=pf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=pf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=oo[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let g in d.attributes){let v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(d)},a,l,zn,f)})})}},hf=class{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ff=class{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}},Hc=class extends kr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,v=g-l,m=-2*d+3*f,p=d-f,b=1-m,x=p-f+h;for(let y=0;y!==a;y++){let A=o[v+y+a],E=o[v+y+c]*u,S=o[g+y+a],R=o[g+y]*u;s[y]=b*A+x*E+m*S+p*R}return s}},Gw=new kn,df=class extends Hc{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Gw.fromArray(s).normalize().toArray(s),s}},Ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},P0={9728:Un,9729:_n,9984:ch,9985:So,9986:Ls,9987:ii},I0={33071:cr,33648:Po,10497:Ni},Hh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ww={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},Vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function br(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qw(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function jw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yw(i){let e,t=i.extensions&&i.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gh(t.attributes):e=i.indices+":"+Gh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Gh(i.targets[n]);return e}function Gh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function mf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Jw=new Et,gf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Vw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new vc(this.options.manager):this.textureLoader=new xc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return fs(s,a,r),br(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Hr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Hh[r.type],a=oo[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new xt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Hh[r.type],l=oo[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,v,m;if(d&&d!==h){let p=Math.floor(f/d),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(b);x||(v=new l(a,p*d,r.count*d/u),x=new Uo(v,d/u),t.cache.add(b,x)),m=new ko(x,c,f%d/u,g)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),m=new xt(v,c,g);if(r.sparse!==void 0){let p=Hh.SCALAR,b=oo[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,A=new b(o[1],x,r.sparse.count*p),E=new l(o[2],y,r.sparse.count*c);a!==null&&(m=new xt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,R=A.length;S<R;S++){let w=A[S];if(m.setX(w,E[S*c]),c>=2&&m.setY(w,E[S*c+1]),c>=3&&m.setZ(w,E[S*c+2]),c>=4&&m.setW(w,E[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=P0[f.magFilter]||_n,u.minFilter=P0[f.minFilter]||ii,u.wrapS=I0[f.wrapS]||Ni,u.wrapT=I0[f.wrapT]||Ni,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Un&&u.minFilter!==_n,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Rn(v);m.needsUpdate=!0,f(m)}),t.load(Hr.resolveURL(h,s.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),br(h,o),h.userData.mimeType=o.mimeType||Kw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new as,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ss,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Sn}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Gt.KHR_MATERIALS_UNLIT]){let h=r[Gt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new et(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],zn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Wt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=jt);let u=s.alphaMode||Vh.OPAQUE;if(u===Vh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Vh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ht&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ce(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Ht&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ht){let h=s.emissiveFactor;a.emissive=new et().setRGB(h[0],h[1],h[2],zn)}return s.emissiveTexture!==void 0&&o!==Ht&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Wt)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),br(h,s),t.associations.set(h,{materials:e}),s.extensions&&fs(r,h,s),h})}createUniqueName(e){let t=sn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return L0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Yw(l),h=r[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=L0(new Rt,l,t),r[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Xw(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let v=u[d],m=o[d],p,b=l[d];if(m.mode===Ti.TRIANGLES||m.mode===Ti.TRIANGLE_STRIP||m.mode===Ti.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new ec(v,b):new We(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ti.TRIANGLE_STRIP?p.geometry=Ch(p.geometry,_c):m.mode===Ti.TRIANGLE_FAN&&(p.geometry=Ch(p.geometry,Jo));else if(m.mode===Ti.LINES)p=new os(v,b);else if(m.mode===Ti.LINE_STRIP)p=new Ks(v,b);else if(m.mode===Ti.LINE_LOOP)p=new rc(v,b);else if(m.mode===Ti.POINTS)p=new On(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&jw(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),br(p,s),m.extensions&&fs(r,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&fs(r,h[0],s),h[0];let f=new mt;s.extensions&&fs(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(li.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new bi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),br(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Et;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new tc(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],g=r.samplers[d.sampler],v=d.target,m=v.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,b=r.parameters!==void 0?r.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let b=0,x=f.length;b<x;b++){let y=f[b],A=d[b],E=g[b],S=v[b],R=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let w=n._createAnimationTracks(y,A,E,S,R);if(w)for(let _=0;_<w.length;_++)p.push(w[_])}return new gc(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Jw)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new Oo:l.length>1?u=new mt:l.length===1?u=l[0]:u=new cn,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),br(u,s),s.extensions&&fs(n,u,s),s.matrix!==void 0){let h=new Et;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new mt;n.name&&(s.name=r.createUniqueName(n.name)),br(s,n),n.extensions&&fs(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Yn||f instanceof Rn)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];Xr[s.path]===Xr.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Xr[s.path]){case Xr.weights:l=dr;break;case Xr.rotation:l=pr;break;case Xr.position:case Xr.scale:l=mr;break;default:n.itemSize===1?l=dr:l=mr;break}let u=r.interpolation!==void 0?Ww[r.interpolation]:qs,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+Xr[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=mf(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof pr?df:Hc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Zw(i,e,t){let n=e.attributes,r=new hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=mf(oo[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new I,c=new I;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=mf(oo[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new si;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function L0(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=pf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return kt.workingColorSpace!==zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${kt.workingColorSpace}" not supported.`),br(i,e),Zw(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?qw(i,e.targets,t):i})}var F0=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?e:i,s,o=WebAssembly.instantiate(a(r),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function a(p){for(var b=new Uint8Array(p.length),x=0;x<p.length;++x){var y=p.charCodeAt(x);b[x]=y>96?y-97:y>64?y-39:y+4}for(var A=0,x=0;x<p.length;++x)b[A++]=b[x]<60?n[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,A)}function c(p,b,x,y,A,E){var S=s.exports.sbrk,R=x+3&-4,w=S(R*y),_=S(A.length),C=new Uint8Array(s.exports.memory.buffer);C.set(A,_);var V=p(w,x,y,_,A.length);if(V==0&&E&&E(w,R,y),b.set(C.subarray(w,w+x*y)),S(w-S(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(x){var y=x.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function g(p){for(var b="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(r))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),x=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(x),A=0;A<p;++A)h[A]=d(y);URL.revokeObjectURL(y)}function v(p,b,x,y,A){for(var E=h[0],S=1;S<h.length;++S)h[S].pending<E.pending&&(E=h[S]);return new Promise(function(R,w){var _=new Uint8Array(x),C=f++;E.pending+=p,E.requests[C]={resolve:R,reject:w},E.object.postMessage({id:C,count:p,size:b,source:_,mode:y,filter:A},[_.buffer])})}function m(p){o.then(function(){var b=p.data;try{var x=new Uint8Array(b.count*b.size);c(s.exports[b.mode],x,b.count,b.size,b.source,s.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,x,y,A){c(s.exports.meshopt_decodeVertexBuffer,p,b,x,y,s.exports[l[A]])},decodeIndexBuffer:function(p,b,x,y){c(s.exports.meshopt_decodeIndexBuffer,p,b,x,y)},decodeIndexSequence:function(p,b,x,y){c(s.exports.meshopt_decodeIndexSequence,p,b,x,y)},decodeGltfBuffer:function(p,b,x,y,A,E){c(s.exports[u[A]],p,b,x,y,s.exports[l[E]])},decodeGltfBufferAsync:function(p,b,x,y,A){return h.length>0?v(p,b,x,u[y],l[A]):o.then(function(){var E=new Uint8Array(p*b);return c(s.exports[u[y]],E,p,b,x,s.exports[l[A]]),E})}}})();var ia=new I(1,0,0),N0=new I(0,1,0),Qw=i=>Math.min(1,Math.max(0,i)),$w=i=>{let e=Qw(i);return e*e*e*(e*(6*e-15)+10)},qr=(i,e,t)=>[[i,t],[e,[t[0],[-t[1][0],t[1][1],t[1][2]],(t[2]||[]).map(([n,r,s])=>[n,n===ia?r:-r,[-s[0],s[1],s[2]]])]]],e_=[[1,[[0,.5],[0,.6,.1],[[ia,-.13,[0,.95,.65]]]]],[5,[[.06,.55],[0,-.03,.62]]],...qr(20,21,[[.16,.62],[.1,.02,.36]]),...qr(12,13,[[.1,.62],[.66,0,.04],[[ia,.9,[.75,.375,1.3]],[N0,.22,[.75,.375,1.3]]]]),...qr(14,15,[[.2,.72],[.62,0,-.04],[[ia,.9,[.75,.375,-1.51]]]]),...qr(16,17,[[.2,.7],[.27,0,.02]]),...qr(18,19,[[.28,.78],[.25,0,-.02]]),...qr(10,11,[[.2,.68],[.27,.05,.1]]),...qr(2,3,[[.16,.7],[.5,.02,0],[[N0,-.1,[.8,.7,.66]]]]),[28,[[.36,.95],[0,.3,.02]]],[7,[[.3,.85],[0,.34,-.02]]],[8,[[.24,.76],[0,.26,.14]]],[9,[[.28,.8],[0,.24,-.16]]],[4,[[.2,.7],[0,.3,-.36],[[ia,.12,[0,1.05,-1.95]]]]],[6,[[.16,.66],[0,-.03,-.5]]],...qr(22,23,[[.26,.72],[.07,.02,-.24]])],t_=new I(0,Math.sin(.275),-Math.cos(.275)),U0=[24,[.419,.961,.423]],n_=i=>-(4.6*Math.min(1,i/6)+.741*i)*Math.PI/180,Vc=30,vf=.7;function k0(){let i=Array.from({length:Vc},()=>new At(0,0,0,1)),e=Array.from({length:Vc},()=>new I),t=new kn,n=new kn,r=new I,s=new I,o=(c,l,u)=>{n.setFromAxisAngle(c,l),r.set(...u),s.sub(r).applyQuaternion(n).add(r),t.premultiply(n)},a=c=>{i[c].set(t.x,t.y,t.z,t.w),e[c].copy(s)};return{turns:i,moves:e,pose(c,l){for(let[u,[[h,f],d,g=[]]]of e_){let v=c<=0?0:$w((c-h)/(f-h));if(t.identity(),s.set(0,0,0),v){for(let[m,p,b]of g)o(m,p*v,b);s.x+=d[0]*v,s.y+=d[1]*v,s.z+=d[2]*v}a(u)}t.identity(),s.set(0,0,0),l&&o(t_,n_(l),U0[1]),a(U0[0])}}}var O0=`
attribute vec2 _part; uniform vec4 uTurn[${Vc}]; uniform vec3 uMove[${Vc}]; uniform float uSeat;
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * uSeat; return p; }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 moved(vec3 p) { int i = int(_part.x + 0.5); return turned(uTurn[i], p) + uMove[i]; }
`;var z0=`
vec3 chance(vec3 cell) {
  uvec3 v = uvec3(ivec3(floor(cell)) + 65536) * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) / 2147483648.0 - 1.0;
}
// flakes under a millimetre across. From farther away several of them count as one, and lie more
// evenly together: the paint shimmers close by, is smooth from afar, and never flickers
vec3 flakes(vec3 p) {
  float size = max(1.0, length(fwidth(p)) * 0.85 / 0.0008), l = log2(size), f = fract(l), k = exp2(floor(l));
  return mix(chance(p / (0.0008 * k)), chance(p / (0.0016 * k)), f) * pow(size, -0.85);
}
// The same flakes under a magnifying glass: each a small flat mirror of its own, lying a little askew
// in the lacquer. (Which one is nearest, and how near its edge is.)
vec4 flake(vec3 p) {
  vec3 g = floor(p), f = p - g, id = g; float d1 = 9.0, d2 = 9.0;
  for (int k = 0; k < 27; k++) {
    vec3 c = vec3(k % 3, (k / 3) % 3, k / 9) - 1.0, o = c + 0.5 + 0.42 * chance(g + c + 0.5) - f; float d = dot(o, o);
    if (d < d1) { d2 = d1; d1 = d; id = g + c; } else if (d < d2) d2 = d;
  }
  return vec4(chance(id + 0.5), sqrt(d2) - sqrt(d1));
}
uniform float uFlake;   // (how large they are shown, in metres)
// Beads of water: in every small cube of space there may be a ball, and where the surface cuts it, a
// drop stands. So they lie on any shape, with no seams. (How the water's surface leans, and how far
// from the drop's middle this is, 0..1; more: outside.)
vec4 bead(vec3 p, vec3 n, float cell, float seed, float grown) {
  // (the cubes stand askew, so that no rows of drops show)
  const mat3 askew = mat3(0.7544, -0.5133, 0.4092, 0.6493, 0.6920, -0.3155, -0.1212, 0.5037, 0.8553);
  p = askew * p; n = askew * n;
  vec3 g = floor(p / cell + seed), h = chance(g + 0.5), k = chance(g + 7.5);
  float R = cell * mix(0.17, 0.40, k.x * k.x) * grown * step(k.y, 0.8);
  vec3 d = p - (g - seed + 0.5 + h * 0.15) * cell; float off = dot(d, n), r2 = R * R - off * off;
  if (r2 < cell * cell * 0.0016) return vec4(0.0, 0.0, 0.0, 9.0);
  d -= n * off; float r = sqrt(r2), q = length(d) / r;
  return vec4((d / r) * askew, q);
}
vec3 coatN; float gloss, flaked, tile, shown, coated; vec4 drop;
`,B0=`
  {
    vec3 n = inverseTransformDirection(normal, viewMatrix), at = vHome; float px = length(fwidth(at));
    vec4 on = layered() ? passed(at) : vec4(step(uLayer.w, -4.0));
    coatN = n; coated = on.z; gloss = on.w; flaked = on.z; tile = 1.0; shown = 0.0; drop = vec4(0.0, 0.0, 0.0, 9.0);
    float face = clamp(dot(n, normalize(cameraPosition - vSpot)), 0.0, 1.0);
    vec3 deep = mix(vec3(0.004, 0.030, 0.115), vec3(0.006, 0.112, 0.40), pow(face, 1.6));
    diffuseColor.rgb = mix(diffuseColor.rgb, deep, coated);
    roughnessFactor = mix(roughnessFactor, 0.36, coated); metalnessFactor = mix(metalnessFactor, 0.88, coated);
    if (coated > 0.0 && layered() && along(at) - uLayer.w < 0.22) {
      vec4 f = flake(at / uFlake);
      // (as many as fall on one pixel show as one: from afar they melt into a sheen)
      // (under the clear coat they are seen a little farther, as through glass)
      shown = smoothstep(0.9, 0.3, px / uFlake) * coated * (1.0 - gloss * smoothstep(0.0, 0.22, along(at) - uLayer.w));
      n = normalize(mix(n, normalize(n + f.xyz * 0.32), shown));
      tile = mix(1.0, mix(0.62, 1.0, smoothstep(0.0, 0.10, f.w)), shown);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.17, 0.40) * (1.0 + 0.5 * f.y) + vec3(0.14, 0.15, 0.17) * max(0.0, f.x), shown);
      roughnessFactor = mix(roughnessFactor, 0.22, shown); metalnessFactor = mix(metalnessFactor, 1.0, shown);
    }
    if (flaked > 0.0) n = normalize(n + flakes(at) * 0.11 * flaked * (1.0 - shown));
    if (uWet.z > 0.0) {
      // (they grow behind the edge the water comes with, and shrink away behind the one it dries with)
      float s = along(at), grown = smoothstep(0.0, 0.10, s - uWet.x) * smoothstep(0.0, 0.25, uWet.y - s + 0.12 * chance(floor(at / 0.03)).x);
      if (grown > 0.0) {
        vec4 a = px < 0.0055 ? bead(at, coatN, 0.034, 0.0, grown) : vec4(9.0), b = px < 0.0032 ? bead(at, coatN, 0.019, 3.3, grown) : vec4(9.0), c = px < 0.0017 ? bead(at, coatN, 0.0105, 5.7, grown) : vec4(9.0);
        drop = a.w < 1.3 ? a : b.w < 1.3 ? b : c;
      }
    }
    normal = normalize((viewMatrix * vec4(n, 0.0)).xyz);
  }
`,H0=`
  {
    vec3 n = inverseTransformDirection(normal, viewMatrix), i = normalize(vSpot - cameraPosition);
    float f = fresnel(i, coatN), bare = layered() ? passed(vHome).x * (1.0 - coated) : 0.0, black = 1.0 - max(coated, bare);
    // (and a panel's folded edge lies in the gap to the next one: dark, not a bright line)
    float open = hollow() * (1.0 - 0.85 * smoothstep(0.3, 0.9, length(fwidth(vNormal))));
    outgoingLight = (outgoingLight + diffuseColor.rgb * 0.16 * shown) * open * tile;
    // the lights overhead: in black, in the hard clear coat; in the flakes, spread; in blue, both
    vec3 hard = shine(coatN, layered() ? mix(0.2, 0.08, gloss) : 0.2) * f;
    vec3 spread = (black < 1.0) ? shine(n, mix(0.42, 0.24, max(shown, bare))) * diffuseColor.rgb * 0.62 : vec3(0.0);
    outgoingLight += (hard * max(black, gloss) + spread * (1.0 - black) * tile) * open * hollow();
    #ifdef USE_ENVMAP
      if (gloss > 0.0) {
        vec3 v = normalize(vViewPosition), c = normalize((viewMatrix * vec4(coatN, 0.0)).xyz);
        outgoingLight = outgoingLight * (1.0 - 0.6 * f * gloss) + getIBLRadiance(v, c, 0.06) * f * gloss * open;
      }
    #endif
    if (drop.w < 1.3) {
      // a drop is a small lens: dark towards the light, bright where it gathers it on the far side,
      // with a sharp picture of the lights on it and a soft shadow round its foot
      float q = drop.w, in_ = smoothstep(1.0 + fwidth(q), 1.0 - fwidth(q), q); vec3 sky = normalize(vec3(0.25, 1.0, 0.1)); sky = normalize(sky - coatN * dot(sky, coatN) + 1e-4);
      vec3 w = normalize(coatN + drop.xyz * 0.85 / sqrt(max(0.12, 1.12 - q * q)));
      float lens = mix(0.5, 2.1, smoothstep(0.75, -0.85, dot(drop.xyz, sky)));
      vec3 c = outgoingLight * lens + diffuseColor.rgb * 0.05 * smoothstep(0.2, -0.9, dot(drop.xyz, sky));
      float g = fresnel(i, w);
      c += shine(w, 0.12) * g * open;
      #ifdef USE_ENVMAP
        c += getIBLRadiance(normalize(vViewPosition), normalize((viewMatrix * vec4(w, 0.0)).xyz), 0.05) * g * open;
      #endif
      outgoingLight = mix(outgoingLight * mix(0.55, 1.0, smoothstep(0.95, 1.3, q)), c, in_);
    }
  }
`;var V0=`
uniform vec4 uLayer; uniform vec3 uWet;
flat varying vec3 vCorner;   // (the same for a whole triangle)
float along(vec3 p) { return p.z + 0.32 * (p.y - 0.7) + 0.12 * abs(p.x); }   // (raked as the windscreen is, and swept back a little)
vec4 passed(vec3 p) { float s = along(p), w = 0.7 * fwidth(s) + 0.0004; return smoothstep(-w, w, vec4(s) - uLayer); }
bool layered() { return uLayer.x < 4.0 && uLayer.w > -4.0; }
vec3 facet(vec3 p) { vec3 f = normalize(cross(dFdx(p), dFdy(p))); return dot(f, cameraPosition - p) < 0.0 ? -f : f; }
`,xf=`
  { vec3 f_ = facet(vSpot); if (layered()) {
    vec4 on_ = passed(vHome); float bare = on_.x * (1.0 - on_.z);
    // (each turned by a hair, and its own shade of the metal, so that one tells it from the next)
    vec3 own = fract(sin(vec3(dot(vCorner, vec3(127.1, 311.7, 74.7)), dot(vCorner, vec3(269.5, 183.3, 246.1)), dot(vCorner, vec3(113.5, 271.9, 124.6))) * 7.0 + dot(floor(f_ * 60.0 + 0.5), vec3(0.37, 0.71, 0.13))) * 43758.5453);
    normal = normalize(mix(normal, (viewMatrix * vec4(normalize(f_ + (own - 0.5) * 0.16), 0.0)).xyz, step(0.5, bare)));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.31, 0.33) * (0.55 + 0.9 * own.x), bare); metalnessFactor = mix(metalnessFactor, 0.72, bare); roughnessFactor = mix(roughnessFactor, 0.42, bare);
  } }`,G0=i=>`
  { vec3 n_ = ${i}; if (layered()) {
    vec4 on_ = passed(vHome); float open_ = pow(max(0.0, 1.0 - vDark), 1.3), s_ = along(vHome);
    vec3 c = (viewMatrix * vec4(n_, 0.0)).xyz * 0.5 + 0.5; c = pow(c, vec3(1.45)); c = mix(vec3(dot(c, vec3(0.33))), c, 0.78) * 0.66 * mix(0.12, 1.0, open_);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, c, on_.y * (1.0 - on_.z) * step(0.9, diffuseColor.a));   // (not on the windows)
    // each coat has a thickness: its edge catches the light, and shades the one below
    float px = fwidth(s_); vec4 d = vec4(s_) - uLayer;
    vec4 lip = smoothstep(vec4(0.006 + px), vec4(0.0), abs(d - 0.004)) * step(-0.5 * px, d), under = exp(-max(-d, vec4(0.0)) / 0.02) * step(d, vec4(0.0));
    gl_FragColor.rgb *= 1.0 - 0.5 * max(max(under.x, under.y), max(under.z, under.w));
    gl_FragColor.rgb += vec3(0.5, 0.53, 0.58) * max(max(lip.x, lip.y), max(lip.z, lip.w)) * 0.34 * open_;
  } }`;function W0(){let e=new Uint16Array(65536),t=(s,o)=>{let a=Float32Array.from({length:s*s},(c,l)=>{let u=Math.sin(l%s*127.1+Math.floor(l/s)*311.7+o*74.7)*43758.5453;return u-Math.floor(u)});return(c,l)=>{let u=c*s/256,h=l*s/256,f=Math.floor(u),d=Math.floor(h),g=u-f,v=h-d,m=g*g*g*(g*(g*6-15)+10),p=v*v*v*(v*(v*6-15)+10),b=(f+1)%s,x=(d+1)%s,y=a[d*s+f]*(1-m)+a[d*s+b]*m,A=a[x*s+f]*(1-m)+a[x*s+b]*m;return y*(1-p)+A*p}},n=[5,11,23,47,91].map((s,o)=>t(s,o+1));for(let s=0;s<256;s++)for(let o=0;o<256;o++){let a=0,c=.5,l=1;for(let u of n){let h=1-Math.abs(2*u(o,s)-1),f=h*h;a+=f*c*l,l=Math.min(1,f*1.6),c*=.48}e[s*256+o]=dp.toHalfFloat(a)}let r=new Ur(e,256,256,Ko,Cn);return r.wrapS=r.wrapT=Ni,r.magFilter=r.minFilter=_n,r.needsUpdate=!0,r}var X0=`
uniform vec4 uLand; uniform sampler2D uRelief;   // (uLand: how far it has come up; how far ahead it has its detail; how far we have come; how far it lies flat again)
const float HORIZON = 0.42;
float bend(float z) { return 0.85 * sin(z * 0.21) + 0.45 * sin(z * 0.47 + 1.0); }
float height(vec2 p) {
  float off = abs(p.x - bend(p.y)), a = textureLod(uRelief, p / 21.0, 0.0).r, b = textureLod(uRelief, p / 5.7 + 0.37, 0.0).r;
  b = mix(0.35, b, exp(-0.09 * max(0.0, p.y - uLand.z - 3.0)));   // (far off, no finer than a pixel shows)
  return (a * 3.1 + b * 0.55 * (0.3 + a)) * smoothstep(0.1, 5.2, off) + 0.03 * b;
}
// (in large triangles: the height at their corners, and flat in between)
float rough_(vec2 p) {
  const float C = 0.85; vec2 g = floor(p / C), f = p / C - g; float d = height((g + vec2(1.0, 0.0)) * C), e = height((g + vec2(0.0, 1.0)) * C);
  return f.x + f.y < 1.0 ? mix(mix(height(g * C), d, f.x / max(1e-4, 1.0 - f.y)), e, f.y) : mix(mix(height((g + 1.0) * C), e, (1.0 - f.x) / max(1e-4, f.y)), d, 1.0 - f.y);
}
float ground(vec2 p) { return (p.y - uLand.z > uLand.y ? rough_(p) : height(p)) * uLand.x * (1.0 - uLand.w); }
// (what a place on it looks like)
vec3 lit(vec3 o, vec3 d, float t, float px) {
  vec3 p = o + d * t; float e = 0.03 + 0.013 * t, ahead = p.z - uLand.z - uLand.y; bool plain = ahead > 0.0;
  vec3 n; if (plain) e = 0.02;
  float h = ground(p.xz);
  if (plain) { vec2 c = (floor(p.xz / 0.85) + (fract(p.x / 0.85) + fract(p.z / 0.85) < 1.0 ? 0.3 : 0.7)) * 0.85; n = normalize(vec3(ground(c - vec2(e, 0.0)) - ground(c + vec2(e, 0.0)), 2.0 * e, ground(c - vec2(0.0, e)) - ground(c + vec2(0.0, e)))); }
  else n = normalize(vec3(ground(p.xz - vec2(e, 0.0)) - ground(p.xz + vec2(e, 0.0)), 2.0 * e, ground(p.xz - vec2(0.0, e)) - ground(p.xz + vec2(0.0, e))));
  // the moon, low ahead on the left; the sky; and darkness in the folds
  float moon = max(0.0, dot(n, normalize(vec3(-0.72, 0.42, 0.50)))), sky = 0.5 + 0.5 * n.y, wide = ground(p.xz + n.xz * 0.5) - h;
  float open = clamp(1.0 - 0.55 * max(0.0, wide), 0.25, 1.0);
  vec3 c = vec3(0.17, 0.19, 0.225) * (0.30 * sky * sky * open + 3.4 * moon * moon * open);
  float edge = pow(1.0 - abs(dot(n, d)), 3.0); c += vec3(0.05, 0.065, 0.09) * edge * open;
  // the road: the red of the light along the dashboard, and what it throws on the ground beside it
  float off = abs(p.x - bend(p.z)) , w = t * px * 1.6;
  float line = smoothstep(0.026 + w, max(0.0, 0.026 - w * 0.3), off) * min(1.0, 0.05 / max(w, 0.001)), done = smoothstep(0.4, -0.4, ahead);
  c += (vec3(1.0, 0.05, 0.03) * line * 1.1 + vec3(0.6, 0.02, 0.012) * exp(-off * 5.5) * 0.30 + vec3(1.0, 0.35, 0.25) * line * line * 0.25) * done;
  return mix(vec3(0.016, 0.022, 0.036), c, exp(-0.052 * t));
}
// (its colour; and how much of the pixel it covers. A ridge that a ray only just clears is laid over
// what lies behind it by how close that was: so every edge is soft, and none of them flickers)
vec4 land(vec2 uv, float px) {
  float z0 = uLand.z; vec3 o = vec3(bend(z0 + 0.6), 0.62, z0);
  float turn = (bend(z0 + 4.2) - o.x) / 4.2 * 0.8;
  vec3 d = normalize(vec3((uv.x - 0.5) * 1.859 * 1.12, (uv.y - HORIZON) * 1.12, 1.0)); d = vec3(d.x + d.z * turn, d.y, d.z - d.x * turn); d /= length(d);
  float t = 0.35, was = 0.35, before = 0.35, last = 9.0, crest = 0.0, at = 0.0; bool hit = false, falling = false;
  for (int k = 0; k < 72; k++) {
    vec3 p = o + d * t; float gap = p.y - ground(p.xz), q = gap / t;
    if (gap < 0.0) { hit = true; break; }
    if (falling && q > last && last < 0.02 && crest < 1.0) {   // (it has just passed close over a ridge: how close, exactly?)
      float a = before, b = t;
      for (int i = 0; i < 7; i++) { float m = mix(a, b, 0.38), n = mix(a, b, 0.62); if ((o.y + d.y * m - ground(o.xz + d.xz * m)) / m < (o.y + d.y * n - ground(o.xz + d.xz * n)) / n) b = n; else a = m; }
      float m = 0.5 * (a + b), c = 1.0 - smoothstep(-0.3 * px, px * 1.3, (o.y + d.y * m - ground(o.xz + d.xz * m)) / m); if (c > crest) { crest = c; at = m; }
    }
    falling = q < last; last = q; before = was; was = t; t += max(0.022 * t, gap * 0.42); if (t > 34.0) break;
  }
  vec4 seen = vec4(0.0);
  if (hit && crest < 1.0) { for (int k = 0; k < 6; k++) { float m = 0.5 * (was + t); vec3 p = o + d * m; if (p.y < ground(p.xz)) t = m; else was = m; } seen = vec4(lit(o, d, t, px), 1.0); }
  if (crest > 0.0) { vec3 c = lit(o, d, at, px); seen = vec4(mix(c, seen.rgb, seen.a * (1.0 - crest)), 1.0 - (1.0 - seen.a) * (1.0 - crest)); }
  return seen;
}`;var q0=[.218,1.15,-.5];function j0(i,e){let t=new mt,n=.00635,r=(l,u=0)=>(l.setAttribute("_part",new vt(new Array(l.attributes.position.count).fill(0).flatMap(()=>[0,u]),2)),l),o=(l=>r(new Ho(l.map(([u,h])=>new ce(u/1e3,h/1e3)),72)))([[0,0],[5,0],[6,-.35],[6.6,-1.2],[6.6,-9.6],[6.45,-9.9],[5.9,-10],[5.9,-10.7],[6.35,-10.9],[6.35,-15.4],[6.1,-15.7],[6.1,-16.5],[6.35,-16.8],[6.35,-84],[6,-85],[5.2,-86],[5.2,-89],[4.7,-90],[4.7,-98],[3.6,-100],[2.4,-112],[2.4,-114]].reverse()),a=new We(o,i);t.add(a);let c=new wi([[0,-.108,0],[0,-.125,-.001],[.012,-.145,-.02],[.05,-.15,-.06],[.09,-.15,-.085],[.13,-.15,-.09]].map(l=>new I(...l)));return t.add(new We(r(new Zs(c,60,.0034,14)),e)),t.position.set(...q0),t}var Y0=`
  {
    vec3 at = vHome - vec3(${q0.map(i=>i.toFixed(4)).join(", ")}); float r = length(at.xz), a = atan(at.z, at.x), w;
    float turn = a / 6.2831853 * 26.0; w = fwidth(turn); w = w > 0.5 ? 0.06 : w;
    float slit = smoothstep(0.27 + w, 0.27 - w, abs(fract(turn) - 0.5)) * smoothstep(-0.0090, -0.0086, at.y) * smoothstep(-0.0018, -0.0022, at.y);
    float across = at.x / 0.0019; w = fwidth(across);
    float top = smoothstep(0.25 + w, 0.25 - w, abs(fract(across) - 0.5)) * smoothstep(0.0049, 0.0045, r) * step(-0.0006, at.y);
    float hole = max(slit, top), ring = smoothstep(0.0006, 0.0004, abs(at.y + 0.0205));
    diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(0.05, 0.32, 0.95), ring), vec3(0.004), hole);
    metalnessFactor *= 1.0 - hole; roughnessFactor = mix(roughnessFactor, 0.9, hole);
  }
`,K0=`${X0}
uniform vec4 uRun; uniform sampler2D uSigns;   // (uRun: how far the run has got, 0..1; how much of the graph is on; how red the line is)
const float LINE = 0.291;   // (where the line in the Bosch picture is)
float loud(float x) { return 0.29 + 0.44 * log(1.0 + 1.4 * x) / 0.8755 + 0.012 * sin(x * 11.0 + 0.6) * sin(x * 5.0 + 1.0); }
// (as a ridge, later, it is as rough as a mountain's)
float virtual_(float x) { return loud(x) + 0.0045 * sin(x * 8.0 + 1.0) + (1.0 - uRun.y) * (0.0085 * sin(x * 23.0 + 0.95) * sin(x * 7.0 + 1.15) + 0.0055 * sin(x * 57.0 + 0.5) + 0.0035 * sin(x * 120.0)); }
float stroke(float y, float at, float slope, float w) { float d = abs(y - at) / sqrt(1.0 + slope * slope), a = max(fwidth(y), 0.0012); return smoothstep(w + a, w - a, d) * min(1.0, w / a + 0.35); }
// (what is on the display: that; later the land, with the line as its farthest ridge)
vec3 shown_(vec2 uv) {
  float x = (uv.x - 0.085) / 0.83, y = uv.y, inside = smoothstep(-0.002, 0.002, x) * smoothstep(1.002, 0.998, x), e = 0.004, only = uRun.y, px = fwidth(uv.y);
  vec3 c = vec3(0.012, 0.014, 0.019) + vec3(0.02, 0.026, 0.04) * exp(-dot(uv - vec2(0.5, 0.35), uv - vec2(0.5, 0.35)) * 5.0) * (1.0 - uLand.w);
  for (int k = 0; k < 4; k++) c += vec3(0.055, 0.06, 0.07) * stroke(y, 0.24 + 0.17 * float(k), 0.0, 0.0012) * inside * only;
  c += vec3(0.022, 0.034, 0.060) * exp(-abs(y - 0.40) * 5.0) * (1.0 - only) * (1.0 - uLand.w);   // (the sky, lightest above the land)
  float flat_ = uLand.w, far = clamp(x, -0.12, 1.12);
  float a = loud(x), b = mix(virtual_(far), LINE, flat_), sa = (loud(x + e) - a) / e / 0.83 / 1.859, sb = (virtual_(far + e) - virtual_(far)) / e / 0.83 / 1.859 * (1.0 - flat_);
  float all_ = mix(1.0, inside, only), gone = smoothstep(uRun.x + 0.002, uRun.x - 0.002, x) * inside * step(0.0005, uRun.x); gone = mix(1.0, gone, only);
  // (under the line that is being measured, a little of its light; as a ridge, a far mountain's side)
  c += vec3(0.03, 0.13, 0.36) * smoothstep(0.2, b, y) * step(y, b) * gone * 0.55 * only;
  float below = smoothstep(b + px, b - px, y);
  c = mix(c, vec3(0.020, 0.028, 0.045) * mix(0.5, 1.0, smoothstep(0.0, b, y)), below * (1.0 - only) * (1.0 - flat_));
  c = mix(c, vec3(0.62, 0.66, 0.73), stroke(y, a, sa, 0.0200) * inside * 0.50 * only);
  vec3 blue = mix(mix(vec3(0.16, 0.50, 1.0), vec3(0.20, 0.30, 0.46), (1.0 - only) * (1.0 - flat_)), vec3(1.0, 0.055, 0.03), uRun.z);
  c = mix(c, blue, stroke(y, b, sb, mix(0.0058, mix(0.0022, 0.004, flat_), 1.0 - only)) * gone);
  vec2 h = (uv - vec2(0.085 + 0.83 * uRun.x, virtual_(uRun.x))) * vec2(1.859, 1.0); float d = length(h);
  float on = smoothstep(0.0, 0.02, uRun.x) * only;
  c += (vec3(0.10, 0.34, 0.9) * exp(-d * d / 0.0035) * 0.8 + vec3(0.8, 0.92, 1.0) * smoothstep(0.017 + fwidth(d), 0.017 - fwidth(d), d)) * on;
  c += vec3(0.62, 0.66, 0.72) * texture2D(uSigns, uv).r * only;
  if (uLand.x > 0.001 && uLand.w < 0.999) { vec4 l = land(uv, px); c = mix(c, l.rgb, l.a * smoothstep(0.0, 0.12, uLand.x) * smoothstep(1.0, 0.8, uLand.w)); }
  return c;
}`;function J0(){let i=document.createElement("canvas"),e=1024,t=551;i.width=e,i.height=t;let n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,e,t),n.fillStyle="#fff",n.font="500 72px 'Inter', sans-serif",n.textBaseline="alphabetic",n.textAlign="left",n.fillText("50",87,512),n.fillText("dB",87,100),n.textAlign="right",n.fillText("120 km/h",937,512);let r=new Zn(i);return r.anisotropy=4,r}var i_=[[8.6,.7],[6.6,.7],[5.4,.7],[4.2,.7],[3.1,.715],[2.45,.78],[2,.875],[1.6,.975],[1.1,1.05],[.72,1.11],[.42,1.245],[.15,1.385],[-.15,1.455],[-.6,1.475],[-1,1.455],[-1.4,1.385],[-1.8,1.275],[-2.2,1.19],[-2.7,1.13],[-3.4,1.06],[-4.3,.98]],r_=[[8.6,.8,.7],[6.6,.8,.7],[5.4,.8,.7],[4,.8,.71],[2.9,.81,.77],[2.2,.85,.9],[1.5,.93,.99],[.95,.98,1.035],[.45,1.03,1.075],[.1,1,1.085],[-.4,.94,1.08],[-1,.92,1.05],[-1.7,.93,1],[-2.4,.86,.95],[-3.2,.76,.9],[-4.3,.7,.84]];function Z0(i,e){let t=[];for(let u of[-.6,-.3,0,.3,.6])t.push({tear:-2,wide:1,at:i_.map(([h,f])=>{let d=Math.max(0,1-Math.abs(h)/2.6),g=u*u;return new I(u*(.92+.14*d),f-g*(.32*d),h)})});for(let u of[-1,1])t.push({tear:.28,wide:.9,at:r_.map(([h,f,d])=>new I(f*u,d,h))});let n=210,r=[],s=[],o=[],a=[];t.forEach((u,h)=>{let f=new wi(u.at,!1,"centripetal"),d=new I,g=new I,v=r.length/3,m=0,p=new I;for(let b=0;b<=n;b++){f.getPoint(b/n,d),f.getTangent(b/n,g),b&&(m+=d.distanceTo(p)),p.copy(d);for(let x of[-1,1])r.push(d.x,d.y,d.z),s.push(g.x,g.y,g.z,x),o.push(m,h,Math.max(0,u.tear-d.z),u.wide);if(b){let x=v+b*2;a.push(x-2,x-1,x,x-1,x+1,x)}}});let c=new Rt;c.setAttribute("position",new vt(r,3)),c.setAttribute("along",new vt(s,4)),c.setAttribute("shape",new vt(o,4)),c.setIndex(a);let l=new We(c,new _t({uniforms:{uAir:i,uFrom:{value:8.2},uClouds:{value:e}},transparent:!0,depthWrite:!1,blending:an,side:jt,vertexShader:`attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
      void main() {
        vec3 p = position; float torn = shape.z, id = shape.y, s = shape.x - uAir.z;
        // behind where it tears, the thread wavers and curls, the more the farther it has come
        float wild = 0.11 * smoothstep(0.0, 2.2, torn);
        p.x += wild * (sin(s * 4.1 + id * 2.1) + 0.5 * sin(s * 8.7 + id)) * 0.6 + 0.004 * sin(s * 1.3 + id * 1.7);
        p.y += wild * (sin(s * 3.3 + id * 4.7) + 0.5 * sin(s * 7.1 + id * 3.0)) * 0.7;
        float w = (0.024 + 0.13 * smoothstep(0.0, 2.0, torn)) * shape.w;
        vec3 side = normalize(cross(along.xyz, p - cameraPosition));
        v = vec4(along.w, shape.x, id, torn); at = position.z;
        gl_Position = projectionMatrix * viewMatrix * vec4(p + side * w * along.w, 1.0);
      }`,fragmentShader:`varying vec4 v; varying float at; uniform vec4 uAir; uniform float uFrom; uniform sampler2D uClouds;
      void main() {
        float s = v.y - uAir.z, torn = smoothstep(0.0, 1.8, v.w);
        // (fine strands, drawn out along the way; broken up where it is torn)
        float strands = texture2D(uClouds, vec2(v.x * mix(0.05, 0.12, torn) + v.z * 0.37, s * mix(0.05, 0.16, torn))).g, puff = texture2D(uClouds, vec2(v.x * 0.03 + v.z * 0.19, s * 0.09 + 0.4)).r;
        float body = exp(-v.x * v.x * mix(5.5, 3.2, torn)) * smoothstep(1.0, 0.75, abs(v.x));
        float d = body * mix(0.65 + 0.5 * strands, 1.7 * strands * (0.35 + 0.9 * puff), torn) * mix(1.0, 0.42, torn);
        d *= smoothstep(uAir.x, uAir.x + 0.7, at) * smoothstep(uAir.y, uAir.y - 0.7, at) * smoothstep(uFrom, uFrom * 0.55 + 0.4, at) * smoothstep(-4.1, -2.9, at);
        gl_FragColor = vec4(vec3(0.62, 0.70, 0.80) * d * 0.44, 1.0);
      }`}));return l.frustumCulled=!1,l.renderOrder=4,l}var ds=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ut=(i,e,t)=>{let n=ds((t-i)/(e-i));return n*n*(3-2*n)},Qt=(i,e,t)=>i+(e-i)*t,Ot=(i,e,t)=>new I(i,e,t),em=(i,e,t,n,r,s)=>({at:Ot(i,e,t),to:Ot(i+Math.sin(n)*Math.cos(r)*s,e+Math.sin(r)*s,t+Math.cos(n)*Math.cos(r)*s)}),yr={...em(.16483,.72141,5.80415,3.17323,-.03225,4),f:2.08608,cx:.49992,cy:.96024},ps={...em(.06,1.1,-.62,-.06,-.03,1),f:.772,cx:.49636,cy:.94434},bf=.012,s_=[[.5625,.658,1.872,.0562,.0485,0],[.6925,.679,1.796,.0605,.0523,.123]],Gc={at:Ot(-.0085,1.084,.437),turn:.1305,lean:.22,w:.292,h:.157},yf=[[0,yr.at,yr.to,[1,0,0],[1,0,0]],[.03,yr.at,yr.to,[1,0,0],[1,0,0]],[.12,Ot(1,.8,5.75),Ot(.05,.62,1.55),[1,.12,.03],[1,0,.02]],[.17,Ot(1.75,.92,4.5),Ot(.16,.64,1.45),[1.04,.16,.05],[1.2,-.01,.05]],[.245,Ot(2.1,1.1,2.95),Ot(.55,.7,1.35),[.99,.18,.09],[1.2,-.02,.12]],[.315,Ot(2.22,1.13,2.83),Ot(.55,.7,1.29),[.99,.18,.09],[1.2,-.02,.12]],[.38,Ot(3.7,1.35,3.15),Ot(.05,.66,.35),[.95,.16,.05],[1.2,0,.05]],[.45,Ot(4.15,1.75,2.75),Ot(0,.72,.2),[.86,.16,.04],[1.12,0,.05]],[.56,Ot(4.6,1.6,.9),Ot(0,.68,0),[.86,.15,.04],[1.04,0,.05]],[.67,Ot(3.35,1.35,-4),Ot(0,.5,-.85),[1.03,.185,.04],[1.37,0,.1]],[.77,Ot(2.2,1.6,-5),Ot(0,.42,-1.5),[1.1,.18,.06],[1.56,.03,.135]],[.822,Ot(2.7,1.22,-2.5),Ot(.1,.95,-.1),[1,0,0],[1,0,0]],[.856,Ot(1.02,1.2,-1.28),Ot(.18,1.05,.2),[1,0,0],[1.1,0,0]],[.888,Ot(.275,1.2,-1.19),Ot(.155,1.085,.1),[1.25,.255,.1],[1.95,0,.13]],[.929,Ot(.27,1.198,-1.17),Ot(.152,1.084,.1),[1.25,.255,.1],[1.95,0,.13]],[.947,Ot(.07,1.13,-.6),Ot(.015,1.07,.44),[1.36,.14,.14],[2.1,0,.25]],[.965,Ot(.065,1.128,-.59),Ot(.015,1.07,.44),[1.36,.14,.14],[2.1,0,.25]],[.984,ps.at,ps.to,[1,0,0],[1,0,0]],[1,ps.at,ps.to,[1,0,0],[1,0,0]]],tm=[[.055,.155,.035],[.185,.365,.15],[.4,.6,.1],[.655,.785,.12,[.738,.755]],[.868,.922,.11,[.9055,.9115]],[.936,.974,.1]],Wc=[.212,.24],Q0=[...tm,[.976,.9935,.035]];function Xc(i){let e=yf.length,t=yf.map(s=>s[0]),n=yf.map(s=>Array.isArray(s[i])?Ot(...s[i]):s[i]),r=n.map((s,o)=>{if(o<2||o>=e-2)return Ot(0,0,0);let a=t[o]-t[o-1],c=t[o+1]-t[o],l=n[o].clone().sub(n[o-1]).divideScalar(a),u=n[o+1].clone().sub(n[o]).divideScalar(c);return l.multiplyScalar(c/(a+c)).add(u.multiplyScalar(a/(a+c)))});return(s,o)=>{let a=0;for(;a<e-2&&s>t[a+1];)a++;let c=t[a+1]-t[a],l=ds((s-t[a])/c),u=l*l,h=u*l;return o.set(0,0,0).addScaledVector(n[a],2*h-3*u+1).addScaledVector(r[a],(h-2*u+l)*c).addScaledVector(n[a+1],3*u-2*h).addScaledVector(r[a+1],(h-u)*c)}}var o_=Xc(1),a_=Xc(2),c_=Xc(3),l_=Xc(4),nm=`
uniform vec2 uBar;   // (a second bar, which passes over while the shaders are shown: where, its power)
float band(float x, float w, float s) { return smoothstep(w + s, w - s * 0.4, abs(x)) * w / (w + 0.35 * s); }
vec3 lights(vec3 from, vec3 r, vec2 soft) {
  if (r.y < 0.03) return vec3(0.0);
  float far = (2.9 - from.y) / r.y; vec2 at = from.xz + r.xz * far;
  vec2 s = soft.x + soft.y * far + 1.5 * fwidth(at);
  // (the bar is short while it waits over the nose, where it would only show on one of the corners)
  float half_ = mix(2.1, 1.05, smoothstep(0.7, 1.7, uBeam.w)), bar = band(at.y - uBeam.x, 0.17, s.y) * smoothstep(half_, half_ * 0.43, abs(at.x)) * uBeam.y;
  bar += band(at.y - uBar.x, 0.15, s.y) * smoothstep(2.1, 0.9, abs(at.x)) * uBar.y;
  float rails = band(abs(at.x) - 1.3, 0.1, s.x) * smoothstep(uBeam.z - 0.5, uBeam.z + 1.2, at.y) * smoothstep(8.0, 4.0, at.y) * min(1.0, uBeam.y);
  return (vec3(0.93, 0.97, 1.0) * bar * 13.0 + vec3(1.0, 0.985, 0.96) * rails * 7.0) * smoothstep(0.03, 0.12, r.y);
}`,_f=`
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`,u_=`
uniform vec4 uBeam; uniform vec2 uFlank; uniform float uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot; uniform float uOpen, uTail, uEar; uniform vec2 uOn;
// How far the light has come: from the car's nose, where it waits, to its tail. (uBeam: where the
// bar of light overhead is, its power, how far the long lights behind it are on, and how far back
// the car is out of the dark.)
float arrived() { return smoothstep(uBeam.w - 0.75, uBeam.w + 0.35, vSpot.z); }
${nm}
float fresnel(vec3 i, vec3 n) { return 0.045 + 0.955 * pow(1.0 - min(1.0, abs(dot(i, n))), 5.0); }
vec3 shine(vec3 n, float rough) {
  vec3 i = normalize(vSpot - cameraPosition);
  vec3 r = reflect(i, n), c = lights(vSpot, r, vec2(0.03, rough * rough * 1.1));
  // (and one along the car's side, which comes on from its nose to its tail as the camera passes)
  if (r.x > 0.05 && uFlank.y > 0.0) {
    float far = (4.6 - vSpot.x) / r.x; vec2 at = vSpot.yz + r.yz * far, s = 0.03 + rough * rough * 1.1 * far + 1.5 * fwidth(at);
    c += vec3(0.95, 0.975, 1.0) * band(at.x - 1.75, 0.07, s.x) * smoothstep(uFlank.x - 0.1, uFlank.x + 1.3, at.y) * smoothstep(7.0, 3.0, at.y) * uFlank.y * 9.0 * smoothstep(0.05, 0.2, r.x);
  }
  // (at the start a pair, one far out on either side: the car's two halves look the same)
  return c;
}
// The grade: the bodywork's greys are a little cool, its colours keep theirs.
vec3 graded(vec3 c) {
  float most = max(c.r, max(c.g, c.b)), least = min(c.r, min(c.g, c.b)), l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float grey = 1.0 - smoothstep(0.25, 0.6, (most - least) / max(most, 0.004));
  // (less of it in the highlights)
  vec3 tint = mix(uTint, mix(vec3(1.0), uTint, 0.4), smoothstep(0.2, 0.55, l));
  // (and what passes close by the lens, like the window's frame, falls into shadow)
  c *= mix(0.3, 1.0, smoothstep(0.15, 1.0, distance(vSpot, cameraPosition)));
  return c * mix(vec3(1.0), tint, grey);
}
// (the roof's middle and the mirror get less of the light: the chapter's title stands before them)
float reach() {
  float over = smoothstep(1.17, 1.3, vSpot.y), side = smoothstep(0.3, 0.6, abs(vSpot.x));
  float mirror = smoothstep(1.1, 1.16, vSpot.y) * smoothstep(0.41, 0.37, vSpot.z) * smoothstep(-0.1, 0.05, vSpot.z) * (1.0 - side);
  return mix(1.0, mix(0.35, 1.3, side), over) * mix(1.0, 0.45, mirror);
}
// (gaps, vents and hollows: the car keeps the light from them. Less so once it is open)
float hollow() { return mix(pow(max(0.0, 1.0 - vDark), 1.3), 1.0, 0.65 * uOpen); }
// The cabin at night: lit from the dashboard, darker the farther from it. It never changes.
vec3 cabined(vec3 c) {
  float off = length((vHome - vec3(0.02, 0.95, 0.4)) * vec3(0.85, 0.95, 0.8));
  // (and with the car open the lights overhead come in)
  c *= mix(0.1, 1.0, max(smoothstep(1.15, 0.3, off), 0.5 * uOpen)) * reach();
  c *= mix(0.3, 1.0, smoothstep(0.12, 0.6, distance(vSpot, cameraPosition)));
  return c * 1.75 * pow(max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.002), 0.16);
}
// The driver's seat from behind: two tall soft lights to the left and right of whoever looks, in its shell
// and along its edges, and the display's own light round its rim.
vec3 seen_(vec3 n) {
  vec3 i = normalize(vSpot - cameraPosition), r = reflect(i, n); float a = atan(r.x, -r.z), up = smoothstep(-0.75, 0.35, r.y);
  float lights_ = 1.3 * exp(-pow((a - 0.95) / 0.26, 2.0)) + exp(-pow((a + 1.05) / 0.22, 2.0)) + 0.16;
  float rim = pow(1.0 - min(1.0, abs(dot(i, n))), 3.0) * smoothstep(-0.2, 0.7, dot(n, normalize(vec3(-0.0085, 1.084, 0.437) - vSpot)));
  return (vec3(0.80, 0.89, 1.0) * lights_ * up * (0.13 + 1.1 * fresnel(i, n)) + vec3(0.30, 0.50, 1.0) * rim * 0.8) * smoothstep(0.55, 0.95, vSpot.y);
}
${_f}
${V0}`,h_=`
  float tone = 0.0;
  {
    vec2 at = vNormalMapUv * (vSeat > 0.5 ? 13.0 : 16.0), dx = dFdx(at) / 3.0, dy = dFdy(at) / 3.0;
    float far = smoothstep(0.3, 0.95, max(length(dx), length(dy))); vec3 mean = vec3(0.0);
    // (nine looks at every point, and their mean: from afar it neither crawls nor goes flat)
    for (int i = 0; i < 9; i++) {
      vec2 g = at + dx * float(i % 3 - 1) + dy * float(i / 3 - 1), c = floor(g), f = fract(g) - 0.5; float k = mod(c.x + c.y, 4.0);
      bool up = k < 2.0;
      float along = up ? k + f.y - 0.5 : k + f.x - 2.5, across = up ? f.x : f.y;
      mean += normalize(vec3(up ? vec2(across * 0.95, along * 0.3) : vec2(along * 0.3, across * 0.95), 1.0));
      tone += (up ? 1.3 : 0.78) * mix(0.3, 1.0, smoothstep(0.5, 0.38, abs(across)) * smoothstep(1.0, 0.84, abs(along)));
    }
    mean /= 9.0; tone = mix(tone / 9.0, 0.87, far);
    // (what the threads' slopes no longer show one by one, they still do to the shine: it is wider)
    float l = length(mean), spread = mix((1.0 - l) / l, 0.05, far);
    roughnessFactor = pow(pow(roughnessFactor, 4.0) + 2.0 * spread, 0.25);
    normal = normalize(tbn * normalize(vec3(mean.xy * (1.0 - far), mean.z)));
    diffuseColor.rgb *= tone;
  }
`,f_={body:"gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();",cabin:`gl_FragColor.rgb = cabined(gl_FragColor.rgb);
      #ifdef STANDARD
        gl_FragColor.rgb += vec3(0.05, 0.055, 0.066) * smoothstep(1.17, 1.27, vSpot.y) * smoothstep(-0.75, 0.25, vSpot.z)
          * (0.3 + 0.7 * max(0.0, -inverseTransformDirection(normal, viewMatrix).y));
        if (vSeat > 0.5 && uEar > 0.001) gl_FragColor.rgb += (0.85 * seen_(inverseTransformDirection(nonPerturbedNormal, viewMatrix)) + 0.4 * seen_(inverseTransformDirection(normal, viewMatrix))) * uEar * hollow();
      #endif
      gl_FragColor.rgb *= arrived();`,light:"gl_FragColor.rgb *= reach() * arrived();",mic:"gl_FragColor.rgb *= arrived();",strip:`{ vec3 side = normalize(cross(dFdx(vSpot), dFdy(vSpot))); float face = abs(dot(side, normalize(vSpot - cameraPosition)));
        gl_FragColor.rgb = (gl_FragColor.rgb * mix(0.6, 1.0, face) + vec3(0.0, 0.06, 0.05) * pow(face, 6.0)) * reach() * arrived(); }`,lamp:"",screen:`gl_FragColor.rgb = gl_FragColor.rgb * uOn.x + (uOn.y > 0.002 ? shown_(vMapUv) * uOn.y : vec3(0.0));
      gl_FragColor.rgb *= reach() * arrived();`,tail:`{ vec3 blade = normalize(cross(dFdx(vSpot), dFdy(vSpot))), look = normalize(vSpot - cameraPosition);
        float face = abs(dot(blade, look)), lit = mix(0.42, 1.2, pow(face, 2.5)) * (0.72 + 0.5 * pow(abs(look.z), 2.0));
        gl_FragColor.rgb = (vec3(0.045, 0.004, 0.004) * (0.4 + face) + vec3(1.0, 0.03 + 0.06 * face * face, 0.03) * uTail * lit) * arrived(); }`,logo:`if (abs(vSpot.z) < 1.0) gl_FragColor.rgb = cabined(gl_FragColor.rgb); else gl_FragColor.rgb = graded(gl_FragColor.rgb);
      float blue = clamp((gl_FragColor.b - gl_FragColor.r) * 2.5, 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`},d_=Tt.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","studio(worldNormal, 1.0)").replace("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","studio(reflectVec, roughness)"),p_=new Set(["body","paint","tail","logo","lamp"]);function wf(i,e,t="body"){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;`+O0).replace("#include <project_vertex>",`vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vHome; varying float vDark, vSeat;`+u_+(t==="paint"?z0:t==="screen"?K0:"")).replace("#include <envmap_physical_pars_fragment>",d_).replace("#include <normal_fragment_maps>",t==="weave"?h_:"#include <normal_fragment_maps>"+(t==="paint"?xf+B0:t==="mic"?Y0:t==="body"&&i.isMeshStandardMaterial?xf:"")).replace("#include <map_fragment>",t==="light"||t==="screen"?Tt.map_fragment.replace("vMapUv )","vMapUv, -0.8 )"):t==="sign"?`vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));`:"#include <map_fragment>").replace("#include <opaque_fragment>",(t==="paint"?H0:t==="body"&&i.isMeshStandardMaterial?`{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`:t==="weave"?"outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);":t==="cabin"&&i.isMeshStandardMaterial?"outgoingLight *= mix(1.0, hollow(), 0.3);":"")+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      { ${f_[{paint:"body",weave:"cabin",sign:"cabin"}[t]||t]}
        ${p_.has(t)?G0(t==="paint"?"coatN":i.isMeshStandardMaterial?"inverseTransformDirection(normal, viewMatrix)":"facet(vSpot)"):""}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`)},i.customProgramCacheKey=()=>`drive-${t}`,i}var m_=[[.7,11,2.6,5,0,9],[.35,9,-3.4,4.6,0,5],[9,.3,7,1.5,0,4.5,13290186],[5,.35,0,2.6,-7,5],[5,12,0,6,1,.5],[7,2.4,0,3.4,8,.32],[2.4,.22,2.2,2.2,7,3,13290186]],g_=[[7,1.1,0,3.4,2.2,3.2],[.35,5,-4.2,2.4,1.5,6],[.35,5,4.2,2.4,1.5,6],[6,5,0,4,-2.5,.8],[8,1.2,0,.7,-5,1]];function $0(i,e,t,n=0){let r=new mn;r.background=new et(n,n,n);for(let[a,c,l,u,h,f,d=15263976]of e){let g=new We(new Nt(a,c),new Ht({color:new et(d).multiplyScalar(f),side:jt}));g.position.set(l,u,h),g.lookAt(0,0,0),r.add(g)}let s=new Kn(i),o=s.fromScene(r,t).texture;return s.dispose(),r.traverse(a=>{a.geometry?.dispose(),a.material?.dispose()}),o}function im({canvas:i,state:e,model:t,display:n,low:r=!1,onFrame:s,onError:o,settle:a=()=>Promise.resolve()}){let c=new Jn({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.debug.checkShaderErrors=!1,c.setClearColor(0,0),c.toneMapping=ci;let l=new mn,u=new Zt(40,1,.03,30),h=!1,f=!1,d=0,g=e.progress,v=0,m=!1,p=!0,b=1,x=1,y=1,A=0,E=!0,S=!0,R=(F,me,Re=0,Ue={})=>new Sn({color:F,roughness:me,metalness:Re,...Ue}),w=(F,me)=>new Ht({color:new et(F).multiplyScalar(me),toneMapped:!1}),_=F=>{let me=new Zn(F);return me.generateMipmaps=!1,me.minFilter=_n,me},C={uBeam:{value:new At(3,1,9,1.8)},uFlank:{value:new ce(7,0)},uFrame:{value:0},uEven:{value:0},uWindow:{value:new At(0,0,1,1)},uFoot:{value:new ce(-1e5,1)},uTint:{value:new I(1,1,1)},uFlake:{value:.008},uLayer:{value:new At(9,9,9,9)},uWet:{value:new I(9,9,0)},uBar:{value:new ce(0,0)},uOpen:{value:0},uTail:{value:0},uTurn:{value:null},uMove:{value:null},uSeat:{value:vf},uEar:{value:0},uOn:{value:new ce(1,0)},uRun:{value:new At(0,1,0,0)},uLand:{value:new At(0,0,0,0)},uRelief:{value:W0()},uAir:{value:new At(9,9,0,0)},uSigns:{value:J0()}},V=k0();V.pose(0,0),C.uTurn.value=V.turns,C.uMove.value=V.moves;let k=null,H=[],X=0,q=0,pe=0,Q=3,ee=0,ie=F=>50+70*ut(.698,.742,F),Me=F=>(50*ut(.862,.882,F)+70*ut(.886,.905,F))*(1-ut(.966,.982,F)),Le={carbon:R(526344,.28,.3,{side:jt}),trim:R(460551,.5,.1,{side:jt}),metal:R(9671571,.26,1,{side:jt}),rim:R(2302756,.3,.85,{side:jt}),tyre:R(328965,.85,0,{side:jt}),caliper:R(7999247,.4,.2),glass:R(460551,.28,.2,{transparent:!0,opacity:.32,depthWrite:!1,side:jt}),brow:R(723982,.22,.2),lens:R(393730,.12,.1,{transparent:!0,opacity:.42,depthWrite:!1}),plastic:R(855310,.46,.1),alloy:R(7829884,.42,.95),under:R(1118739,.55,.6)},Ve=(F,me)=>{for(let Re of Object.values(me))wf(Re,C,F),Re.side=jt;return me};Ve("body",Le),Object.assign(Le,Ve("paint",{paint:R(789516,.2,.55)}),Ve("tail",{tail:w(16777215,1)})),Le.halo=w(15004671,1),Ve("lamp",{halo:Le.halo});let J=Ve("cabin",{cabin:R(855309,.6),leather:R(921102,.52),soft:R(657930,.8),gloss:R(657930,.36),steel:R(8158332,.3,1),mirror:R(1052690,.35,.6),stitch:R(8002588,.7,0,{transparent:!0,depthWrite:!1})});Object.assign(J,Ve("weave",{weave:R(1184275,.32,.35)}),Ve("sign",{symbols:new Ht({color:11842740,toneMapped:!1,transparent:!0,depthWrite:!1})})),Object.assign(Le,J,Ve("light",{needle:w(14689818,1)}),Ve("strip",{strip:w(16722460,1)}));let fe=new Mi(15332095,0,3,2);fe.position.set(0,.55,2.7);let Fe=[[16738908,.022,.42,-.012,.99,.2],[13902113,.05,.9,-.05,.5,.1]];for(let F of[-.5,-.28,.42])Fe.push([14688026,.012,.42,F,.88,.24]);for(let[F,me,Re,Ue,Se,ke]of Fe){let Oe=new Mi(F,me,Re,2);Oe.position.set(Ue,Se,ke),l.add(Oe)}l.add(fe);let ge=Ot(0,0,0),Xe=Ot(0,0,0),ze=Ot(1,0,0);function Ne(F){let me=e.source,Re=e.target,Ue=x>b;o_(F,ge),a_(F,Xe);let Se=ut(.06,Ue?.24:.2,F)*(1-ut(.775,.84,F)),ke=ut(.17,.245,F)*(1-ut(.315,.4,F)),Oe=1+(Ue?.42:.12)*Se*(1-ke);(Ue?l_:c_)(F,ze),ze.z+=b<600&&Ue?.11*ds((2-x/b)/.3,0,1.5):x<500?.07:0;let it=(Ue?b*1.02:Math.min(x*1.3,b*.8))*ze.x,rt=ut(.03,Ue?.24:.2,F),Ye=ut(.962,.984,F),M=(U,W,Z)=>Qt(Qt(U,W,rt),Z,Ye);return[ge.x*Oe,ge.y*(1+.12*(Ue?Se*(1-ke):0)),ge.z*Oe,Xe.x,Xe.y,Xe.z,M(Math.log(yr.f*me.width),Math.log(it),Math.log(ps.f*Re.width)),M(me.x+yr.cx*me.width,b*(.5+ze.y),Re.x+ps.cx*Re.width),M(me.y+yr.cy*me.width,x*(.5+ze.z),Re.y+ps.cy*Re.width)]}let ct=960,le=[],re=null,L=1;function Ke(){let F=Array.from({length:ct+1},(Ae,$e)=>Ne($e/ct)),me=(Ae,$e)=>Ae.map((lt,Qe)=>{let yt=Math.min($e,Qe,Ae.length-1-Qe),Dt=0,Ft=new Array(Ae[0].length).fill(0);for(let tn=-yt;tn<=yt;tn++){let zt=Math.cos(tn/(yt+1)*Math.PI/2)**2;Dt+=zt;let pt=Ae[Qe+tn];for(let Tn=0;Tn<Ft.length;Tn++)Ft[Tn]+=pt[Tn]*zt}return Ft.map(tn=>tn/Dt)}),Re=me(F,26),Ue=Ot(0,0,0),Se=[0],ke=null;re={soft:Re};for(let Ae=0;Ae<=ct;Ae+=4){be(Ae/ct),u.matrixWorldInverse.copy(u.matrixWorld).invert();let $e=le.map(lt=>(Ue.copy(lt).applyMatrix4(u.matrixWorldInverse),Ue.z>-.12?null:(Ue.applyMatrix4(u.projectionMatrix),Math.abs(Ue.x)<1&&Math.abs(Ue.y)<1?[Ue.x,Ue.y*x/b]:null)));if(ke){let lt=$e.map((Qe,yt)=>Qe&&ke[yt]?Math.hypot(Qe[0]-ke[yt][0],Qe[1]-ke[yt][1]):-1).filter(Qe=>Qe>=0).sort((Qe,yt)=>Qe-yt);Se.push(lt.length?lt[lt.length>>1]:0)}ke=$e}let Oe=me(Se.map(Ae=>[Ae]),5).map(Ae=>Ae[0]),it=Math.max(...Oe),rt=Oe.length-1,Ye=[0],M=Oe.map(Ae=>Math.max(Ae,it*.004)**.92),U=M.reduce((Ae,$e)=>Ae+$e),W=Q0.reduce((Ae,$e)=>Ae+$e[2],0);for(let[Ae,$e,lt]of Q0){let Qe=M.map((Dt,Ft)=>ut(Ae,Qt(Ae,$e,.35),Ft/rt)*(1-ut(Qt(Ae,$e,.65),$e,Ft/rt))),yt=Qe.reduce((Dt,Ft)=>Dt+Ft);Qe.forEach((Dt,Ft)=>{M[Ft]+=Dt/yt*U*lt/(1-W)})}for(let Ae=1;Ae<=rt;Ae++)Ye.push(Ye[Ae-1]+M[Ae]);let Z=Ae=>ut(-.02,.08,Ae)*(1-.6*ut(.9,1.03,Ae)),z=800,Ce=[0];for(let Ae=1;Ae<=z;Ae++)Ce.push(Ce[Ae-1]+Z((Ae-.5)/z));let Be=[];for(let Ae=0,$e=0;Ae<=z;Ae++){let lt=Ce[Ae]/Ce[z]*Ye[rt];for(;$e<rt-1&&Ye[$e+1]<lt;)$e++;Be.push([($e+ds((lt-Ye[$e])/(Ye[$e+1]-Ye[$e])))/rt])}let at=me(Be,8).map(Ae=>Ae[0]);re={soft:Re,when:at}}function xe(F){let me=ds(F)*(re.when.length-1),Re=Math.min(re.when.length-2,Math.floor(me));return Qt(re.when[Re],re.when[Re+1],me-Re)}function be(F){let me=ds(F)*ct,Re=Math.min(ct-1,Math.floor(me)),Ue=me-Re,Se=re.soft[Re],ke=re.soft[Re+1],Oe=Se.map((Ye,M)=>Ye+(ke[M]-Ye)*Ue);u.position.set(Oe[0],Oe[1],Oe[2]),u.lookAt(Oe[3],Oe[4],Oe[5]),u.updateMatrixWorld(!0),L=Math.exp(Oe[6]);let it=u.near,rt=it/L;u.projectionMatrix.makePerspective(-Oe[7]*rt,(b-Oe[7])*rt,Oe[8]*rt,-(x-Oe[8])*rt,it,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}function ye(F){let me=x>b?1:.6*ds((1.85-b/x)/.5),Re=[-3.9,Qt(.52,.35,me),Qt(.95,1,me),Qt(1.33,1.35,me),Qt(1.72,1.75,me)],Ue=ke=>F<.28?Qt(3.1,Re[ke],ut(Wc[0]+.009*ke,Wc[1]+.0085*ke,F)):Qt(Re[ke],-3.9,ut(.316+.004*ke,.348+.005*ke,F));F<.18?C.uLayer.value.set(9,9,9,9):F>.37?C.uLayer.value.set(-9,-9,-9,-9):C.uLayer.value.set(Ue(0),Ue(1),Ue(2),Ue(3)),C.uWet.value.set(Ue(4),Qt(3.6,-3.9,ut(.358,.392,F)),F>.2&&F<.392?1:0),q=ut(.205,.235,F)*(1-ut(.33,.365,F));let Se=pe%4.6/3.1;C.uBar.value.set(Qt(3.1,-1.3,Se),Se<1?1.1*q*ut(0,.12,Se)*(1-ut(.85,1,Se)):0)}function ot(F){let me=ut(.78,.87,F);l.environmentIntensity=Qt(Qt(.6,3.6,ut(.04,.2,F)),1.1,me),C.uEven.value=1-ut(.06,.2,F),l.environmentRotation.y=Le.glass.envMapRotation.y=Qt(-.5,.45,ut(0,.82,F)),Le.glass.opacity=Qt(.34,0,ut(.79,.832,F)),Le.glass.visible=Le.glass.opacity>.01,Le.glass.envMapIntensity=.45*l.environmentIntensity,fe.intensity=.7*(1-me);let Re=ut(.15,.85,F);C.uTint.value.set(Qt(.95,1,Re),1,Qt(.94,1,Re)),C.uBeam.value.set(Qt(3,-6,ut(.02,.21,F)),1-ut(.785,.845,F),Qt(9,-9,ut(.045,.27,F)),Qt(1.75,-3.4,ut(.03,.19,F))),C.uFlank.value.set(Qt(6,-8,ut(.13,.36,F)),ut(.12,.17,F)*(1-ut(.775,.825,F))),ye(F);let Ue=ut(.375,.5,F)*(1-ut(.52,.64,F));C.uOpen.value=Ue,C.uEar.value=ut(.85,.88,F)*(1-ut(.932,.95,F)),C.uSeat.value=Qt(vf,1,ut(.7,.76,F)*(1-ut(.938,.96,F))),V.pose(Qt(0,1,ut(.365,.49,F))*(F<.52?1:1-ut(.525,.645,F)),Me(F)),C.uRun.value.set(ut(.886,.905,F),1-ut(.927,.937,F),ut(.975,.982,F),0),C.uLand.value.set(ut(.93,.944,F),2.5+40*ut(.944,.974,F)**1.5,Q,ut(.968,.981,F)),C.uTail.value=ut(.6,.665,F)*(1-ut(.785,.83,F)),C.uOn.value.set(ut(.982,.99,F),ut(.785,.815,F)*(1-ut(.982,.99,F))),X=ut(.665,.7,F)*(1-ut(.765,.8,F)),C.uAir.value.set(Qt(8.4,-5,ut(.625,.705,F)),Qt(9.2,-5,ut(.755,.81,F)),ee,(ie(F)-50)/70),_e.material.uniforms.uFrom.value=x>b?8.2:4.4,_e.visible=F>.625&&F<.81,C.uFrame.value=Math.max(1-ut(.035,.11,F),ut(.955,.98,F));let Se=e.sourceFrame;F>=.5?C.uWindow.value.set(-1e5,-1e5,2e5,2e5):Se&&C.uWindow.value.set(Se.x*y,(x-Se.y-Se.height)*y,Se.width*y,Se.height*y),F<.5?C.uFoot.value.set(-1e5,1):C.uFoot.value.set((x-e.target.y-e.target.height)*y,e.target.height*y);for(let Oe of P){let it=Oe.position.distanceTo(u.position),rt=(u.position.z-Oe.position.z)/it,Ye=Oe.material.uniforms.uGlow;Ye.value=ut(Oe.position.x*u.position.x<0?.55:.1,.95,rt)*(1-ut(.02,.3,Ue)),Oe.visible=Ye.value>.004}for(let Oe of T){let it=Oe.position.distanceTo(u.position),rt=(Oe.position.z-u.position.z)/it,Ye=Oe.material.uniforms.uGlow;Ye.value=C.uTail.value*ut(Oe.position.x*u.position.x<0?.6:.15,.95,rt),Oe.visible=Ye.value>.004}let ke=j.material.uniforms;ke.uLight.value=ut(.04,.2,F),ke.uClear.value=1-ut(.785,.82,F),ke.uSound.value=X,ke.uTime.value=pe,ke.uTail.value=C.uTail.value,j.visible=F<.82,k&&(k.visible=F>.66),ae.material.uniforms.uLight.value=ut(.79,.875,F),ae.visible=F>.79}let je=(()=>{let F=[],me=[],Re=[],Ue=[],ke=[[-.0062,.36,.62,1],[-.0034,.82,.94,1],[0,1,1,1],[.0034,.82,.94,1],[.0062,.36,.62,1]];for(let Ye of[-1,1])for(let[M,U,W,Z,z,Ce]of s_){let Be=F.length/3,at=Math.atan(Ce);for(let Ae=0;Ae<=96;Ae++){let $e=Ae/96*Math.PI*2,lt=Math.cos($e-at),Qe=lt>.05?z/lt:9,yt=Math.max(.007-Math.abs(Z-Qe),0)/.007,Dt=Math.min(Z,Qe)-yt*yt*.007/4;for(let[Ft,...tn]of ke)F.push(Ye*(M+Math.sin($e)*(Dt+Ft)),U-Math.cos($e)*(Dt+Ft),W+.0016),me.push(...tn),Re.push(Ye>0?20:21,0)}for(let Ae=0;Ae<96;Ae++)for(let $e=0;$e<4;$e++){let lt=Be+Ae*5+$e;F[lt*3+1]<.701+.157*(Math.abs(F[lt*3])-.547)&&Ue.push(lt,lt+1,lt+5,lt+1,lt+6,lt+5)}}let Oe=new Rt;Oe.setAttribute("position",new vt(F,3)),Oe.setAttribute("color",new vt(me,3)),Oe.setAttribute("_part",new vt(Re,2)),Oe.setIndex(Ue);let it=new Ht({vertexColors:!0,toneMapped:!1});Ve("lamp",{m:it});let rt=new We(Oe,it);return l.add(rt),rt})(),P=[-1,1].map(F=>{let me=new We(new Nt(2.3,1.5),new _t({uniforms:{...C,uGlow:{value:1},uSide:{value:F}},depthWrite:!1,depthTest:!1,transparent:!0,blending:an,side:jt,vertexShader:"varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${_f}
        float ring(vec2 p, float r) { return abs(length(p) - r); }
        void main() {
          vec2 p = vec2(q.x * uSide, q.y);
          vec2 a = p - vec2(-0.0675, -0.012), b = p - vec2(0.0625, 0.009);
          float d1 = ring(a, 0.056), d2 = ring(b, 0.0605);
          vec2 e = p - vec2(-0.075, 0.034), f = vec2(0.215, 0.038); float d3 = length(e - f * clamp(dot(e, f) / dot(f, f), 0.0, 1.0));
          float near = (exp(-d1 / 0.011) + exp(-d2 / 0.011)) * smoothstep(0.012, -0.012, p.y - 0.045 - 0.157 * p.x) + 0.6 * exp(-d3 / 0.011);
          float d = length(p * vec2(0.86, 1.0)), wide = exp(-d * d / 0.022) * 0.2 + exp(-d / 0.13) * 0.17;
          // (gone before the edge of the chapter's picture)
          float edge = smoothstep(1.0, 0.45, length(q / vec2(1.15, 0.75))) * smoothstep(0.262, 0.1, p.x);
          vec3 c = vec3(0.42, 0.62, 1.0) * near * 0.34 + vec3(0.36, 0.54, 0.95) * wide;
          gl_FragColor = vec4(c * edge * uGlow * mix(1.0, theFrame(), uFrame) * SCREEN + grain() * edge, 1.0);
        }`}));return me.position.set(F*.63,.67,1.84),me.renderOrder=3,l.add(me),me});{let F=document.createElement("canvas");F.width=1040,F.height=224;let me=F.getContext("2d");me.fillStyle="#08090b",me.fillRect(0,0,1040,224),me.strokeStyle="#8d9198",me.lineWidth=6,me.beginPath(),me.roundRect(12,12,1016,200,20),me.stroke(),me.fillStyle="#e9ebee",me.font="600 138px 'Space Grotesk', 'Inter', sans-serif",me.textAlign="center",me.textBaseline="middle";let Re="ROSHAN",Ue=22,Se=[...Re].map(Ye=>me.measureText(Ye).width+Ue),ke=520-(Se.reduce((Ye,M)=>Ye+M)-Ue)/2;[...Re].forEach((Ye,M)=>{me.fillText(Ye,ke+(Se[M]-Ue)/2,120),ke+=Se[M]});let Oe=new Zn(F);Oe.colorSpace=Wt,Oe.anisotropy=8;let it=new Nt(.52,.112).rotateY(Math.PI).rotateX(.27).translate(0,.838,-2.424);it.setAttribute("_part",new vt(new Array(it.attributes.position.count).fill(0).flatMap(()=>[4,0]),2));let rt=new We(it,wf(R(16777215,.35,0,{map:Oe}),C,"body"));l.add(rt)}let T=[-1,1].map(F=>{let me=new We(new Nt(1.7,.9),new _t({uniforms:{uGlow:{value:0},uSide:{value:F}},depthWrite:!1,depthTest:!1,transparent:!0,blending:an,side:jt,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`}));return me.position.set(F*.6,.865,-2.36),me.renderOrder=3,l.add(me),me}),G=new Zt,B=new on(4,4,{generateMipmaps:!0,minFilter:ii,colorSpace:Wt});B.isXRRenderTarget=!0;let Y=(()=>{let me=new Uint8Array(262144),Re=(it,rt)=>{let Ye=(M,U)=>{let W=Math.sin(M%it*127.1+U%it*311.7+rt)*43758.5453;return W-Math.floor(W)};return(M,U)=>{let W=M*it/256,Z=U*it/256,z=Math.floor(W),Ce=Math.floor(Z),Be=ut(0,1,W-z),at=ut(0,1,Z-Ce);return Qt(Qt(Ye(z,Ce),Ye(z+1,Ce),Be),Qt(Ye(z,Ce+1),Ye(z+1,Ce+1),Be),at)}},Ue=Re(14,1),Se=Re(38,2),ke=Re(32,3);for(let it=0,rt=0;it<256;it++)for(let Ye=0;Ye<256;Ye++,rt+=4)me[rt]=255*ut(.22,.72,.65*Ue(Ye,it)+.35*Se(Ye,it)),me[rt+1]=255*ke(Ye,it),me[rt+3]=255;let Oe=new Ur(me,256,256);return Oe.wrapS=Oe.wrapT=Ni,Oe.magFilter=_n,Oe.minFilter=ii,Oe.generateMipmaps=!0,Oe.needsUpdate=!0,Oe})(),j=(()=>{let F=new We(new Nt(40,40),new _t({uniforms:{...C,uLight:{value:0},uPool:{value:B.texture},uClouds:{value:Y},uSize:{value:new ce(1,1)},uFocal:{value:1},uClear:{value:1},uSound:{value:0},uTime:{value:0},uTail:{value:0}},depthWrite:!1,transparent:!0,blending:an,vertexShader:"varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${_f}
        ${nm}
        float dot2(vec2 v) { return dot(v, v); }
        // The sound of the wind, in the water the car stands in: a wave from either side of its tail, where the
        // air tears off, in breaths, weaker the farther it gets; where the two meet, they add up or cancel
        // out. One from either mirror, above the water: wide at first, and narrower farther out.
        // The faster the wind, the higher they are and the closer together, and the more a finer one shows
        // on them, as wind sounds louder and brighter then. (Their slope, and their height.)
        vec3 waves(vec2 g) {
          vec3 sum = vec3(0.0);
          for (int k = 0; k < 4; k++) {
            bool tail = k < 2; float side = k == 0 || k == 2 ? 1.0 : -1.0, h = tail ? 0.0 : 0.4;
            vec2 d = g - vec2(side * (tail ? 0.36 : 0.98), tail ? -2.5 : 0.3); float r = length(d), l = sqrt(r * r + h * h);
            float breath = 0.6 + 0.4 * sin(l * 2.4 - uTime * 1.9), far = exp(-l * 0.24) / sqrt(0.3 + l) * (tail ? 0.9 : 0.8), seen = fwidth(l) * 19.0 / 6.283;
            float on = breath * far * (tail ? smoothstep(0.02, 0.3, r) : 1.0) * smoothstep(0.4, 0.15, seen), fine = 0.42 * smoothstep(0.25, 1.0, uAir.w) * smoothstep(0.22, 0.08, seen);
            float p = l * 19.0 - uTime * 6.0, p2 = l * 41.0 - uTime * 11.0, p0 = l * 10.0 - uTime * 3.6, quick = smoothstep(0.0, 0.75, uAir.w);
            sum.xy += d / max(l, 0.05) * (mix(0.62 * cos(p0), cos(p), quick) + fine * cos(p2)) * on;
            sum.z += (mix(sin(p0), sin(p), quick) + 0.46 * fine * sin(p2)) * on;
          }
          return sum * uSound * mix(0.6, 1.12, uAir.w);
        }
        void main() {
          vec2 g = vSpot.xz; vec3 i = vSpot - cameraPosition; float away = length(i); i /= away;
          // how far the car is from here, and so how high up it is mirrored
          vec2 q = abs(g - vec2(0.0, -0.05)) - vec2(0.8, 2.15);
          float d = length(max(q, 0.0)), rise = d / max(0.05, length(i.xz));
          float wet = texture2D(uClouds, g / 12.2 + 0.31).r, ripple = texture2D(uClouds, g / 1.55).g;
          float f = 0.025 + 0.975 * pow(1.0 - min(1.0, -i.y), 5.0);
          // the mirrored car, blurred up and down more than sideways, as on wet ground
          // (in the wind tunnel it stands in clear water: a sharp mirror)
          wet = mix(wet, 1.0, 0.85 * uSound); ripple = mix(ripple, 0.5, 0.8 * uSound);
          float blur = uFocal * (0.009 + 0.05 * rise * mix(1.5, 0.8, wet)) * mix(1.0, 0.5, uSound) / away;
          vec2 at = vec2(1.0 - gl_FragCoord.x / uSize.x, gl_FragCoord.y / uSize.y);
          at.y += (ripple - 0.5) * blur * 0.55 / uSize.y * 2.0;
          vec3 wave = uSound > 0.0 ? waves(g) : vec3(0.0); vec2 w = wave.xy, ahead = normalize(i.xz);
          // (a slope of the water turns what is mirrored there by twice as much)
          at += vec2(-dot(w, vec2(-ahead.y, ahead.x)), dot(w, ahead)) * 0.2 * uFocal * 2.0 * min(1.2, 0.25 + rise) / away / uSize;
          vec4 c = vec4(0.0); float sum = 0.0, lod = log2(max(1.0, blur * 0.55));
          for (int k = -2; k <= 2; k++) { float w = exp(-0.4 * float(k * k)); c += w * textureLod(uPool, at + vec2(0.0, float(k) * blur * 0.8 / uSize.y * 2.0), lod); sum += w; }
          c /= sum;
          vec3 mirrored = c.rgb * c.rgb * (0.6 + 0.4 * c.rgb);
          vec3 up = lights(vSpot, reflect(i, vec3(0.0, 1.0, 0.0)), vec2(0.28)) * 0.03 * (1.0 - c.a) * exp(-dot2(g * vec2(0.17, 0.13)));
          if (uSound > 0.0) up += lights(vSpot, reflect(i, normalize(vec3(-w.x * 0.2, 1.0, -w.y * 0.2))), vec2(0.05, 0.03)) * 0.12 * (1.0 - c.a) * min(1.0, length(w) * 2.5) * exp(-dot2((g - vec2(0.0, -2.6)) * vec2(0.3, 0.3)));
          // (and the crests catch the light: white from overhead, red close to the tail lights)
          if (uSound > 0.0) {
            float crest = max(0.0, dot(w, ahead)), d = length(g - vec2(0.0, -2.5)); crest *= mix(0.75, 1.15, smoothstep(0.1, 0.9, crest));
            up += crest * crest * (0.6 + 0.4 * wet) * (vec3(0.13, 0.155, 0.2) * exp(-d * 0.3) * 1.25 + vec3(0.5, 0.02, 0.012) * uTail * exp(-d * 0.75) * 0.62) * smoothstep(-1.4, -2.6, g.y + 0.35 * abs(g.x));
          }
          // What is under the water: the wind tunnel's turntable, dark steel, its rim and its marks. One looks
          // at it through the waves, so it wavers; and they gather the light on it, in bright lines.
          vec3 below = vec3(0.0);
          if (uSound > 0.0) {
            vec3 r = refract(i, normalize(vec3(-w.x * 0.2, 1.0, -w.y * 0.2)), 0.75); vec2 b = g + r.xz / max(0.2, -r.y) * 0.13;
            float R = length(b), a = atan(b.x, b.y) / 6.2831853, e = fwidth(R) + 0.002, turn = fwidth(a * 72.0);
            float groove = smoothstep(0.012 + e, 0.012, abs(R - 2.72)) * min(1.0, 0.024 / e) + 0.5 * smoothstep(0.004 + e, 0.004, abs(R - 2.50)) * min(1.0, 0.012 / e);
            float mark = smoothstep(0.03 + turn, 0.03, abs(fract(a * 72.0) - 0.5)) * step(turn, 0.6) * smoothstep(2.50, 2.50 + e, R) * smoothstep(2.72, 2.72 - e, R);
            float brushed = 0.75 + 0.5 * texture2D(uClouds, vec2(R * 2.3, a * 3.0)).g;
            float gather = pow(clamp(0.52 + 0.62 * wave.z, 0.0, 1.3), 3.0) * 3.4;
            float near = exp(-dot2((b - vec2(0.0, -1.4)) * vec2(0.24, 0.24)));
            float plate = mix(0.42, 1.0, smoothstep(2.72 + e, 2.72 - e, R));
            vec3 here = 2.6 * vec3(0.0036, 0.0044, 0.0058) + vec3(0.0105, 0.0006, 0.0004) * uTail * exp(-dot2((b - vec2(0.0, -2.9)) * vec2(0.8, 1.1)));
            below = here * (plate * brushed * (0.3 + 0.7 * gather) + (groove + mark * 0.35) * 1.3) * near * uSound * (1.0 - f);
          }
          // and each lamp's long streak towards whoever looks
          float streak = 0.0;
          if (cameraPosition.z > 1.95) for (int k = 0; k < 4; k++) {
            vec2 l = vec2((k < 2 ? 1.0 : -1.0) * (k == 0 || k == 2 ? 0.5625 : 0.6925), 1.85), t = cameraPosition.xz - l; float n = length(t); t /= n;
            float along = dot(g - l, t) / n, off = abs(dot(g - l, vec2(-t.y, t.x)));
            float w = 0.03 + 0.045 * along * n * 0.5, best = along - 0.64 / (0.64 + cameraPosition.y);
            streak += exp(-off * off / (w * w)) * exp(-best * best / (best < 0.0 ? 0.09 : 0.03)) * smoothstep(0.02, 0.16, along) * smoothstep(0.35, 0.85, t.y);
          }
          vec3 lamps = vec3(0.30, 0.46, 0.85) * streak * 0.1 * (0.82 + 0.36 * texture2D(uClouds, g / vec2(1.9, 3.5)).g);
          // (and the tail lights', red, trembling with the sound)
          if (uTail > 0.0 && cameraPosition.z < -1.0) {
            // how near the look, thrown back by the water here, passes by each of them
            vec3 r = reflect(i, normalize(vec3(-w.x * 0.2, 1.0, -w.y * 0.2)));
            for (int k = 0; k < 2; k++) {
              vec3 to = vec3(k == 0 ? 0.6 : -0.6, 0.865, -2.38) - vSpot; float n = max(dot(to, r), 0.0);
              vec3 by = (to - r * n) * vec3(0.55, mix(0.36, 0.75, min(1.0, uSound)), 0.5); float d = dot(by, by), size = 0.007 + 0.0022 * n;
              lamps += vec3(0.95, 0.04, 0.025) * (exp(-d / size) * 0.34 + exp(-d / (size * 7.0)) * 0.05) * uTail * step(0.001, n) * smoothstep(-2.3, -2.7, g.y);
            }
          }
          vec3 wide = (mirrored * 1.5 + lamps + up) * f * mix(0.45, 1.0, wet) * uClear;
          float under = smoothstep(-0.25, 0.7, length(max(abs(g - vec2(0.0, -0.05)) - vec2(0.62, 1.95), 0.0))); wide += below * mix(0.25, 1.0, under) * uClear;
          // the room's light and the lamps' on the ground itself, and the car's shadow
          float shade = smoothstep(-0.12, 1.0, length(max(abs(g - vec2(0.0, -0.05)) - vec2(0.62, 1.95), 0.0)));
          float room = exp(-dot2(g * vec2(0.3, 0.24)));
          vec2 h = g - vec2(0.0, 3.1); float beam = exp(-dot2(h * vec2(0.62, 0.55)));
          vec3 lit = (vec3(0.0030, 0.0033, 0.0036) * room + vec3(0.0022, 0.0029, 0.0042) * beam) * shade * mix(1.15, 0.7, wet) * uLight;
          vec3 o = pow(wide + lit, vec3(1.0 / 2.2));
          // (and it ends softly above the foot of the page, where a phone's browser has its bar)
          // (at first, above the foot of the chapter's picture, which on a phone ends before the page does)
          float near = smoothstep(0.40, 0.24, ${(yr.at.y-bf).toFixed(5)} / max(0.1, ${yr.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`}));return F.rotation.x=-Math.PI/2,F.position.y=bf,F.renderOrder=-1,l.add(F),F})(),_e=Z0(C.uAir,Y);l.add(_e);function se(F){if(!j.visible)return;let Re=u.matrixWorld.elements,Ue=G.matrix.elements;for(let Ye=0;Ye<4;Ye++)for(let M=0;M<4;M++)Ue[Ye*4+M]=Re[Ye*4+M]*(M===1?-1:1)*(Ye===0?-1:1);Ue[13]+=2*bf,G.matrixAutoUpdate=!1,G.matrixWorldNeedsUpdate=!0,G.near=u.near,G.far=u.far,G.projectionMatrix.copy(u.projectionMatrix),G.projectionMatrix.elements[8]*=-1,G.projectionMatrixInverse.copy(G.projectionMatrix).invert();let Se=.5,ke=Math.max(4,Math.round(b*y*Se)),Oe=Math.max(4,Math.round(x*y*Se));(B.width!==ke||B.height!==Oe)&&B.setSize(ke,Oe),j.material.uniforms.uSize.value.set(b*y,x*y),j.material.uniforms.uFocal.value=L*y*Se;let it=C.uFrame.value,rt=[j,ae,...H].filter(Ye=>Ye.visible);C.uFrame.value=0;for(let Ye of rt)Ye.visible=!1;c.setRenderTarget(B),c.clear(),c.render(l,G),c.setRenderTarget(null),C.uFrame.value=it;for(let Ye of rt)Ye.visible=!0}let ae=(()=>{let F=new We(new Nt(60,14),new _t({uniforms:{uLight:{value:0}},depthWrite:!1,transparent:!0,blending:an,vertexShader:"varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`}));return F.rotation.y=Math.PI,F.position.set(0,6,9),F.renderOrder=-2,l.add(F),F})(),He=new mt;function Pe(){let{w:F,h:me}=Gc,Re=(it,rt,Ye,M)=>{let U=new Js,W=it/2,Z=rt/2,z=Ye;return U.moveTo(-W+z,-Z),U.lineTo(W-z,-Z),U.absarc(W-z,-Z+z,z,-Math.PI/2,0),U.lineTo(W,Z-z),U.absarc(W-z,Z-z,z,0,Math.PI/2),U.lineTo(-W+z,Z),U.absarc(-W+z,Z-z,z,Math.PI/2,Math.PI),U.lineTo(-W,-Z+z),U.absarc(-W+z,-Z+z,z,Math.PI,Math.PI*1.5),M?new fc(U,{depth:M,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3,curveSegments:10}):new pc(U,10)},Ue=(it,rt,Ye)=>{let M=new We(it,rt);return M.position.z=Ye,He.add(M),M},Se=Ve("cabin",{rim:R(6184542,.4,1),glass:R(131586,.3)});Ue(Re(F+.022,me+.022,.011,.012),Se.rim,-.014),Ue(Re(F+.018,me+.018,.0095),Se.glass,4e-4),Ue(Re(.27,.05,.004,.006),Le.gloss,-.02).position.y=-me/2-.022;let ke=new Zn(n);ke.colorSpace=Wt,ke.anisotropy=4;let Oe=Ve("screen",{picture:new Ht({map:ke,toneMapped:!1})});Ue(new Nt(F,me),Oe.picture,.0012).name="picture",He.position.copy(Gc.at),He.rotation.set(-Gc.lean,Math.PI-Gc.turn,0,"YXZ"),l.add(He)}let ve=!1,tt=()=>Math.min(devicePixelRatio||1,r?E?Math.max(1.75,Math.min(2.25,Math.sqrt(24e5/(b*x)))):1.75:2);function nt(){let F=devicePixelRatio||1;return A?Math.min(F,r?1.75:2)*.7:S&&E?Math.max(tt(),Math.min(F,3,Math.sqrt(4e6/(b*x)))):tt()}function te(){ve=!1,re=null,b=Math.max(1,e.viewport.width),x=Math.max(1,e.viewport.height),y=nt(),c.setPixelRatio(y),c.setSize(b,x,!1),p=!0,qe()}function we(F){re||Ke();let me=xe(F);S=me>(S?.83:.86)||me<(S?.07:.05),Math.abs(nt()-y)>.01&&(y=nt(),c.setPixelRatio(y),p=!0)}function Ge(F){if(!re.rest){let me=re.soft[ct],Re=ct;for(;Re>.95*ct&&re.soft[Re-1].every((Ue,Se)=>Math.abs(Ue-me[Se])<(Se>6?.01:1e-5));)Re--;re.rest=Math.max(Re/ct,.992)}return xe(F)>=re.rest}function ht(F,me,Re){if(!e.source||!e.target)return;re||Ke();let Ue=me??xe(F);be(Ue),Re?.(u),ot(Ue),se(Ue),c.render(l,u);let Se=c.getContext();Se.colorMask(!1,!1,!1,!0),Se.clearColor(0,0,0,0),Se.clear(Se.COLOR_BUFFER_BIT),Se.colorMask(!0,!0,!0,!0),c.state.reset(),c.setClearColor(0,0)}let O=0,De=0,ne=0,de=0,D="",K=!1,Te=-1e9,$=0,he=0,N=0,oe=[];function ue(){if(K)return;K=!0;let F=[],me=0,Re=Ue=>{if(d||!f||h){K=!1;return}if(me&&F.push(Ue-me),me=Ue,F.length<9){requestAnimationFrame(Re);return}let Se=D;K=!1,D="",F.sort((ke,Oe)=>ke-Oe)[4]<26?(E=!1,Se!=="close"&&(A=1),te()):Te=Ue,Ie()&&qe()};requestAnimationFrame(Re)}let Ie=()=>X>.004||q>.004||C.uOn.value.y>.004&&C.uLand.value.x>.001&&C.uLand.value.w<.999;function Ze(F){if(d=0,!f||!m||h)return;let me=v,Re=me?F-me:16,Ue=Math.min(64,Re||16);if(v=F,me&&Re>2&&(oe.push(Re),oe.length>90&&oe.shift(),oe.length>45&&F-N>1e3)){N=F;let Z=1e3/[...oe].sort((Ce,Be)=>Ce-Be)[oe.length>>1],z=oe.length*1e3/oe.reduce((Ce,Be)=>Ce+Be);he=[60,75,80,90,120,144].find(Ce=>Math.abs(Z/Ce-1)<.05&&z>.95*Ce)||0}A||(De++,ne+=Re,Re>30&&O++,ne>700&&De>5&&(O>De/2&&(D||(D=y>Math.min(devicePixelRatio||1,r?1.75:2)+.01?"close":"all")),De=O=ne=0));let Se=e.progress,ke=15,Oe=Ue/1e3,it=g-Se,rt=Math.exp(-ke*Oe),Ye=(de+ke*it)*Oe,M=Se+(it+Ye)*rt;de=(de-ke*Ye)*rt,(Math.abs(it)>.5||(M-Se)*it<=0||Math.abs(M-Se)<4e-4&&Math.abs(de)<.02)&&(M=Se,de=0);let U=M!==g;g=M,we(g);let W=Ie();W&&(pe+=Ue/1e3,ee+=Ue/1e3*ie(xe(g))/34,Q+=Ue/1e3*Me(xe(g))/72),(U||p||W)&&((p||W||!Ge(g)||!Ge($))&&(p=!1,ht(g),$=g),s?.(g)),g!==e.progress||Ie()&&!(D&&!K&&F-Te>2e4)?d=requestAnimationFrame(Ze):(v=0,De=O=ne=0,D&&ue())}function qe(){f&&m&&!d&&!h&&(d=requestAnimationFrame(Ze))}let dt=(async()=>{l.environment=Le.glass.envMap=$0(c,m_,.012);let F=$0(c,g_,.04,.02);await a();let me=await new Promise((Se,ke)=>new Qi().setMeshoptDecoder(F0).parse(t,"",Se,ke));if(h)return;me.scene.updateMatrixWorld(!0),me.scene.traverse(Se=>{if(!Se.isMesh)return;let ke=[Se.name,Se.parent?.name].find(M=>M==="logo"||Le[M]),{map:Oe,normalMap:it}=Se.material;if(ke==="logo")Se.material=wf(R(16777215,.35,0,{map:Oe}),C,"logo");else{Se.material=Le[ke]||Le.trim;for(let M of[Oe,it])M&&(M.anisotropy=8);Oe&&(Se.material.map=Oe),it&&(Se.material.normalMap=it)}(ke==="symbols"||ke==="stitch")&&(Se.renderOrder=1),ke==="glass"&&(Se.renderOrder=2);let rt=Se.geometry.attributes.position,Ye=Math.max(1,Math.floor(rt.count/14));if(rt.count>300)for(let M=0;M<rt.count;M+=Ye)le.push(Ot(0,0,0).fromBufferAttribute(rt,M).applyMatrix4(Se.matrixWorld))}),l.add(me.scene),me.scene.traverse(Se=>{Se.isMesh&&Object.values(J).includes(Se.material)&&H.push(Se)});let Re=new Ht({color:0});for(let[Se,ke,Oe,it,rt]of[[0,.45,1.74,.92,.56],[-.64,.33,1.76,.36,.34],[.64,.33,1.76,.36,.34]]){let Ye=new We(new Nt(it,rt),Re);Ye.position.set(Se,ke,Oe),l.add(Ye)}for(let[Se,ke]of[[1.3,3.9],[1.5,3.3]]){let Oe=new We(new Nt(Se,ke),Re);Oe.rotation.x=Math.PI/2,Oe.position.set(0,.2,0),l.add(Oe)}H.push(He),Pe();let Ue=Ve("mic",{steel:R(11120050,.24,1),black:R(657931,.5)});Ue.steel.envMap=Ue.black.envMap=F,Ue.steel.envMapIntensity=2.2,k=j0(Ue.steel,Ue.black),H.push(k),l.add(k),l.traverse(Se=>{let ke=Se.material;ke?.isMeshStandardMaterial&&(Object.values(J).includes(ke)||Se.parent===He)&&(ke.envMap=F,ke.envMapIntensity=1.45)}),await a(),te(),await c.compileAsync(l,u),!h&&(await a(!0),ht(.5),ht(0),m=!0,qe())})();return dt.catch(F=>{h||o?.(F)}),{ready:dt,resize:te,wake:qe,get shown(){return g},get place(){return re||Ke(),xe(g)},when(F){re||Ke();let me=0,Re=1;for(let Ue=0;Ue<18;Ue++){let Se=(me+Re)/2;xe(Se)<F?me=Se:Re=Se}return(me+Re)/2},moments:tm,wind:ie,laid:F=>[0,1,2,3,4].map(me=>ut(Wc[0]+.009*me+.012,Wc[1]+.0085*me,F)),snap(F){g=F,de=0,p=!0,qe()},setActive(F){if(F===f){F&&qe();return}f=F,F?(ve&&te(),p=!0,v=0,qe()):d&&(cancelAnimationFrame(d),d=0)},release(){f||ve||(ve=!0,c.setSize(1,1,!1))},draw:ht,stand(F){re||Ke(),be(F),ot(F)},scene:l,camera:u,screen:He,indoors:H,uniforms:C,stats:()=>({q:g,dpr:y,slow:A,rate:he,triangles:c.info.render.triangles,calls:c.info.render.calls}),dispose(){h||(h=!0,d&&cancelAnimationFrame(d),l.traverse(F=>{F.geometry?.dispose();for(let me of[].concat(F.material||[]))me.map?.dispose(),me.dispose()}),B.dispose(),C.uSigns.value.dispose(),C.uRelief.value.dispose(),Y.dispose(),l.environment?.dispose(),c.dispose(),c.forceContextLoss())}}}var ms=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gn=(i,e,t)=>ms((i-e)/(t-e)),Pn=i=>i*i*(3-2*i),rm=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,ao=(i,e,t)=>i+(e-i)*t,wr=(i,e,t,n,r)=>Pn(gn(i,e,t))*(1-Pn(gn(i,n,r))),Vt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Ai=(i,e,t)=>new I(i,e,t);function qc(i,e){let t=i.length,n=[],r=[],s=new Array(t).fill(0);for(let o=0;o<t-1;o++)n[o]=i[o+1]-i[o],r[o]=(e[o+1]-e[o])/n[o];for(let o=1;o<t-1;o++){if(r[o-1]*r[o]<=0)continue;let a=2*n[o]+n[o-1],c=n[o]+2*n[o-1];s[o]=(a+c)/(a/r[o-1]+c/r[o])}return o=>{if(o<=i[0])return e[0];if(o>=i[t-1])return e[t-1];let a=0;for(;o>i[a+1];)a++;let c=(o-i[a])/n[a],l=c*c,u=l*c;return(2*u-3*l+1)*e[a]+(u-2*l+c)*n[a]*s[a]+(-2*u+3*l)*e[a+1]+(u-l)*n[a]*s[a+1]}}var ra=`
  varying float vPx, vS;
  float softPoint(float size, float e) {
    float sig = max(size * 0.19, 0.42);
    e = max(size * 0.19, e);
    vPx = max(size, sig * 5.0); vS = 1.0 / (2.0 * sig * sig);
    gl_PointSize = vPx;
    return (e * e) / (sig * sig);
  }`,sa=`
  varying float vPx, vS;
  float softPointA() { vec2 d = (gl_PointCoord - 0.5) * vPx; return exp(-dot(d, d) * vS); }`,v_=i=>ms(.35+.55*wr(i,.1,.18,.28,.34)+.35*wr(i,.66,.72,.77,.8)+.5*wr(i,.48,.52,.61,.64)+.4*Pn(gn(i,.92,.98))),jc="uniform float uOn, uBlack, uRe, uFl, uIn, uWakeR, uReach, uEdge, uJit, uNB, uSick; uniform vec2 uBad, uFrom; uniform vec3 uWake[6];",Yc=`
  // the blackout, 0 lit to 1 dark: a power cut, so whole blocks drop out together, outwards
  // from the block that failed, some holding on a moment longer than their neighbours
  float darkAt(vec2 p) {
    vec2 id = floor((p + 0.5) * uNB);
    float d = length(mix(p, (id + 0.5) / uNB - 0.5, 0.85) - uBad) + 0.13 * fract(sin(dot(id, vec2(27.7, 113.9))) * 2751.3);
    return smoothstep(d - 0.012, d + 0.012, uBlack * 1.08 - 0.04);
  }
  float cityLight(vec2 p) {
    float r = length(p);
    float on = smoothstep(r - 0.05, r + 0.03, uOn * 0.95);
    // (uSick: how well the block that fails first is holding, 1 to 0)
    float off = max(darkAt(p), (1.0 - uSick) * (1.0 - step(0.5, length(floor((p + 0.5) * uNB) - floor((uBad + 0.5) * uNB)))));
    // the light coming back: out from uFrom (the block, or where the visitor touched), each
    // block of the city a moment sooner or later than the next, brightest where it has just arrived
    vec2 id = floor((p + 0.5) * uNB);
    float f = length(p - uFrom) + uJit * 0.09 * fract(sin(dot(id, vec2(41.3, 289.1))) * 4375.5);
    float rad = uRe * (uReach + 0.03) - 0.03;
    float re = smoothstep(f - 0.03, f + 0.03, rad) * (1.1 + 1.3 * uEdge * exp(-max(0.0, rad - f) * 8.0));
    return max(on * (1.0 - off), re) * uFl;
  }
  // in the blackout, the visitor's own light: how awake the city is round where they touch it (0..1)
  float wakeAt(vec2 p) {
    if (uBlack < 0.01 || uWakeR <= 0.0) return 0.0;
    float w = 0.0;
    for (int i = 0; i < 6; i++) { float d = length(p - uWake[i].xy) / uWakeR; w = max(w, uWake[i].z * (1.0 - smoothstep(0.1, 1.0, d))); }
    return w * darkAt(p);
  }
  // the haze is lit by the city: warm while it is on, a cold trace of night when it goes dark
  vec3 haze() { return mix(vec3(0.09, 0.07, 0.06) * (0.3 + 0.7 * uOn), vec3(0.012, 0.016, 0.026), uBlack * (1.0 - uRe)); }
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`,x_=`
  float h31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }`;async function sm({pause:i,coarse:e}){let t=new mt;t.visible=!1;let n={uOn:{value:0},uBlack:{value:0},uRe:{value:0},uFl:{value:1},uIn:{value:1},uBad:{value:new ce},uFrom:{value:new ce},uSick:{value:1},uReach:{value:.97},uEdge:{value:0},uJit:{value:0},uNB:{value:e?9:11},uWakeR:{value:0},uWake:{value:Array.from({length:6},()=>Ai(0,0,0))}},r={uT:{value:0},uH:{value:400},uFog:{value:0}},s=e?9:11,o=1/s,a=.18,c=new Set;for(let D=0;D<40&&c.size<(e?4:6);D++){let K=Math.floor(Vt(D*13.7+2)*s),Te=Math.floor(Vt(D*17.3+5)*s);Math.hypot(K+.5-s/2,Te+.5-s/2)>1.6&&c.add(K*s+Te)}let l=[],u=[],h=[],f=[],d=0;for(let D=0;D<s;D++)for(let K=0;K<s;K++){let Te=-.5+D*o+o*a/2,$=-.5+K*o+o*a/2,he=o*(1-a);if(c.has(D*s+K)){for(let Ie=0;Ie<26;Ie++){let Ze=d++,qe=Te+Vt(Ze*2.9)*he,dt=$+Vt(Ze*3.7)*he;Math.abs(qe-(Te+he/2))<he*.06||f.push([qe,dt,.0035+Vt(Ze*4.1)*.003])}continue}let N=Vt(D*31+K*7),oe=N<.3?2:N<.75?3:4,ue=he/oe;for(let Ie=0;Ie<oe;Ie++)for(let Ze=0;Ze<oe;Ze++){let qe=d++,dt=Vt(qe*3.3+1);if(dt<.06)continue;let F=Te+(Ie+.5)*ue,me=$+(Ze+.5)*ue,Re=Math.hypot(F,me),Ue=(.012+Math.pow(Vt(qe*5.1),2.2)*.07)*(1.25-Re*.9),Se=ue*(.72+Vt(qe*7.7)*.18),ke=ue*(.72+Vt(qe*9.1)*.18);l.push({x:F,z:me,w:Se,d:ke,h:Ue,r:dt,k:qe})}}let g=l.reduce((D,K,Te)=>Math.hypot(K.x-.06,K.z+.04)<Math.hypot(l[D].x-.06,l[D].z+.04)?Te:D,0);l[g].h=.085,n.uBad.value.set(l[g].x,l[g].z),n.uFrom.value.copy(n.uBad.value),l.forEach(D=>{let K=D.k;if(D.h>.04&&Vt(K*11.3)>.35){let $=.55+Vt(K*12.1)*.2,he=D.h*(.25+Vt(K*12.9)*.2);u.push({x:D.x,z:D.z,w:D.w*$,d:D.d*$,y:D.h,h:he,r:Vt(K*13.3)}),D.h>.06&&Vt(K*14.1)>.5&&u.push({x:D.x,z:D.z,w:D.w*$*.6,d:D.d*$*.6,y:D.h+he,h:he*.6,r:Vt(K*14.7)}),D.h>.065&&h.push({x:D.x,z:D.z,w:.0012,d:.0012,y:D.h+he,h:.03,spire:1})}let Te=1+Math.floor(Vt(K*15.1)*3);for(let $=0;$<Te;$++){let he=D.w*(.15+Vt(K*16+$)*.2),N=D.d*(.15+Vt(K*17+$)*.2);h.push({x:D.x+(Vt(K*18+$)-.5)*(D.w-he)*.8,z:D.z+(Vt(K*19+$)-.5)*(D.d-N)*.8,w:he,d:N,y:D.h,h:.002+Vt(K*20+$)*.003})}});let v=new dn(1,1,1);v.translate(0,.5,0),v.deleteAttribute("uv");let m={...n,...r,uForm:{value:0}},p=new _t({uniforms:m,vertexShader:`attribute vec4 aB; attribute vec4 aY; uniform float uForm;
      varying vec3 vWP; varying vec3 vN; flat varying vec4 vB; varying vec4 vY; varying vec3 vLoc;
      void main() {
        float r = length(aB.xy);
        float rise = clamp((uForm * 1.8 - (r / 0.72) * 0.8 - fract(abs(aB.z) * 7.31) * 0.15) / 0.35, 0.0, 1.0);
        rise = rise * rise * (3.0 - 2.0 * rise);
        rise = max(1e-4, rise);
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        wp.y *= rise;                                   // the whole stack grows from the street
        vWP = wp.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); vB = aB; vY = aY; vLoc = position;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`${jc} ${Yc}
      uniform float uT, uFog; varying vec3 vWP; varying vec3 vN; flat varying vec4 vB; varying vec4 vY; varying vec3 vLoc;
      void main() {
        vec3 n = normalize(vN);
        float L = cityLight(vWP.xz);
        float side = 1.0 - step(0.5, abs(n.y)), roof = (1.0 - side) * step(0.0, n.y);
        vec3 V = normalize(cameraPosition - vWP);
        float style = vB.w, kind = vY.y;
        // concrete and glass under a night sky: cool from above, the street's warmth from below, darker at the foot
        vec3 base = mix(vec3(0.03, 0.033, 0.042), vec3(0.022, 0.03, 0.045), step(1.5, style));
        vec3 c = base * (0.75 + 0.25 * n.y) + vec3(0.045, 0.06, 0.095) * max(dot(n, normalize(vec3(-0.5, 0.8, 0.3))), 0.0) * 0.6;
        c *= 0.55 + 0.45 * smoothstep(0.0, 0.01, vWP.y);
        c += vec3(1.0, 0.6, 0.3) * L * 0.07 * (1.0 - smoothstep(0.0, 0.014, vWP.y)) * side;
        // glass catches the sky at a glance
        c += vec3(0.04, 0.055, 0.09) * pow(1.0 - max(dot(n, V), 0.0), 4.0) * side * (0.4 + 0.6 * step(1.5, style));
        if (kind < 0.5) {
          // windows, in the building's own rhythm: 0 punched grid, 1 ribbons, 2 curtain wall
          float dens = 360.0 + fract(abs(vB.z) * 41.0) * 220.0;
          float u = (abs(n.x) > 0.5 ? vWP.z : vWP.x) * dens, v = vWP.y * 520.0;
          float wx = style < 0.5 ? step(0.3, fract(u)) * step(fract(u), 0.72) : style < 1.5 ? step(0.08, fract(u * 0.25)) : step(0.06, fract(u));
          float wy = style < 1.5 ? step(0.32, fract(v)) * step(fract(v), 0.72) : step(0.1, fract(v));
          float w = wx * wy;
          float cellU = style < 1.5 && style > 0.5 ? floor(u * 0.25) : floor(u);
          float hw = hash3(vec3(cellU, floor(v), vB.z * 91.0));
          float floorLit = step(0.93, hash3(vec3(0.0, floor(v), vB.z * 13.0)));          // the odd fully lit floor
          float lit = max(step(1.0 - vY.w, hw), floorLit);
          vec3 warm = mix(vec3(1.0, 0.72, 0.42), vec3(0.74, 0.86, 1.0), step(0.9, hash3(vec3(cellU, floor(v), 3.0 + vB.z))));
          warm = mix(warm, vec3(1.0, 0.86, 0.66), step(1.5, style) * 0.5);
          c += warm * w * lit * side * L * (0.34 + 0.38 * fract(hw * 13.0));
          // someone is up: windows come on one by one, each at its own moment, nearest first
          float wk = wakeAt(vWP.xz) * (1.0 - min(L, 1.0)), at = fract(hw * 57.0) * 0.7;
          c += mix(warm, vec3(1.0, 0.7, 0.38), 0.75) * w * max(lit, step(0.45, hw)) * side * smoothstep(at, at + 0.12, wk) * (0.6 + 0.6 * fract(hw * 13.0));
          // mullions and a parapet line at the top
          c *= 1.0 - 0.25 * side * step(0.9, fract(u * 0.125)) * step(1.5, style);
          c += vec3(0.05, 0.05, 0.06) * side * smoothstep(0.985, 1.0, vLoc.y);
          // roofs: dark membrane, a few small lights
          vec2 rc = vWP.xz * 900.0;
          float rl = step(0.88, hash3(vec3(floor(rc), vB.z * 17.0))) * step(0.25, fract(rc.x)) * step(fract(rc.x), 0.75) * step(0.25, fract(rc.y)) * step(fract(rc.y), 0.75);
          c = mix(c, vec3(0.025, 0.026, 0.03) + vec3(1.0, 0.78, 0.5) * L * (0.015 + rl * 0.7), roof);
        } else if (kind < 1.5) {
          // rooftop plant: grey metal, catching the sky and a little of the city's glow
          c = vec3(0.05, 0.052, 0.058) * (0.6 + 0.4 * n.y) + vec3(1.0, 0.7, 0.4) * L * 0.02;
        } else {
          // a spire: dark, with a light at its tip that blinks red
          c = vec3(0.04, 0.042, 0.05);
          c += vec3(1.0, 0.08, 0.04) * smoothstep(0.92, 1.0, vLoc.y) * L * (0.6 + 1.6 * step(0.5, fract(uT * 0.45 + vB.z)));
        }
        float f = 1.0 - exp(-length(vWP - cameraPosition) * uFog);
        c = mix(c, haze(), f);
        gl_FragColor = vec4(c * uIn, 1.0);
      }`}),b=new Et,x=new kn,y=new oi;function A(D,K,Te,$){let he=v.clone(),N=new Float32Array(D.length*4),oe=new Float32Array(D.length*4);D.forEach((Ie,Ze)=>{N.set(K(Ie,Ze),Ze*4),oe.set(Te(Ie,Ze),Ze*4)}),he.setAttribute("aB",new Gi(N,4)),he.setAttribute("aY",new Gi(oe,4));let ue=new Ui(he,p,D.length);return ue.frustumCulled=!1,D.forEach((Ie,Ze)=>ue.setMatrixAt(Ze,$(Ie))),t.add(ue),ue}let E=D=>D<.45?0:D<.75?1:2;if(A(l,(D,K)=>[D.x,D.z,D.r,E(Vt(D.k*21.7))],D=>[0,0,0,.28+Vt(D.k*22.3)*.3],D=>b.compose(Ai(D.x,0,D.z),x.identity(),Ai(D.w,D.h,D.d))),A(u,D=>[D.x,D.z,D.r,E(Vt(D.r*99))],D=>[D.y,0,0,.3+D.r*.3],D=>b.compose(Ai(D.x,D.y,D.z),x.identity(),Ai(D.w,D.h,D.d))),A(h,D=>[D.x,D.z,Vt(D.x*77+D.z*31),0],D=>[D.y,D.spire?2:1,0,0],D=>b.compose(Ai(D.x,D.y,D.z),x.identity(),Ai(D.w,D.h,D.d))),await i(),f.length){let D=new dc(1,1);D.deleteAttribute("uv");let K=new Ui(D,new _t({uniforms:{...n,uForm:m.uForm},vertexShader:`uniform float uForm; varying vec3 vWP; varying vec3 vN;
        void main() { vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); wp.y *= smoothstep(0.3, 0.9, uForm); vWP = wp.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`${jc} ${Yc} varying vec3 vWP; varying vec3 vN;
        void main() { vec3 n = normalize(vN); float L = cityLight(vWP.xz);
          vec3 c = vec3(0.016, 0.03, 0.02) * (0.6 + 0.4 * n.y) + vec3(0.9, 0.6, 0.3) * L * 0.05 * max(-n.y + 0.4, 0.0) + vec3(0.02, 0.05, 0.03) * hash3(floor(vWP * 3000.0)) * (0.06 + 0.44 * min(L, 1.0));
          gl_FragColor = vec4(c * uIn, 1.0); }`}),f.length);f.forEach(([Te,$,he],N)=>K.setMatrixAt(N,b.compose(Ai(Te,he*1.1,$),x.identity(),Ai(he,he*.9,he)))),K.frustumCulled=!1,t.add(K)}let S=[...c].map(D=>new ce(Math.floor(D/s),D%s));for(;S.length<6;)S.push(new ce(-9,-9));let R={...n,...r,uChip:{value:0},uPads:{value:0},uParks:{value:S}},w=new We(new Nt(1.34,1.34),new _t({uniforms:R,vertexShader:"varying vec3 vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${jc} ${Yc}
      uniform float uT, uFog, uChip, uPads; uniform vec2 uParks[6]; varying vec3 vWP;
      void main() {
        vec2 p = vWP.xz; float L = max(cityLight(p), 0.8 * wakeAt(p));   // (and the street lamps under them)
        vec2 q = (p + 0.5) * ${s}.0, g = fract(q), gw = fwidth(q), id = floor(q);
        float sw = ${(a/2).toFixed(3)};
        float m = max(abs(p.x), abs(p.y)), fm = fwidth(m);
        float inside = 1.0 - smoothstep(0.5, 0.5 + fm, m);
        vec2 e = min(g, 1.0 - g);                                    // distance into the block from its edge
        float rx = 1.0 - smoothstep(sw - gw.x, sw + gw.x, e.x), ry = 1.0 - smoothstep(sw - gw.y, sw + gw.y, e.y);
        float road = max(rx, ry), xing = rx * ry;
        float park = 0.0; for (int i = 0; i < 6; i++) park = max(park, 1.0 - step(0.5, length(id - uParks[i])));
        vec3 c = vec3(0.014, 0.016, 0.022);
        // pavements: a slightly lighter strip round each block
        float pave = (1.0 - road) * (1.0 - smoothstep(sw + 0.035, sw + 0.035 + gw.x, min(e.x, e.y)));
        c += vec3(0.02, 0.02, 0.024) * pave;
        // parks: dark grass, a lit path
        c = mix(c, vec3(0.012, 0.022, 0.014), park * (1.0 - road) * (1.0 - pave));
        c += vec3(1.0, 0.7, 0.4) * park * L * 0.25 * (1.0 - smoothstep(0.0, 0.015 + gw.x, abs(g.x - 0.5)));
        // lane lines (dashed) and zebra crossings at every junction
        vec2 cl = abs(g - 0.5);
        float laneX = rx * (1.0 - ry) * (1.0 - smoothstep(0.0, gw.x * 1.2, abs(e.x))) * step(0.5, fract(q.y * 8.0));
        float laneY = ry * (1.0 - rx) * (1.0 - smoothstep(0.0, gw.y * 1.2, abs(e.y))) * step(0.5, fract(q.x * 8.0));
        float zx = rx * smoothstep(sw * 0.35, sw * 0.35 + gw.y, e.y) * (1.0 - smoothstep(sw - gw.y, sw, e.y)) * step(0.5, fract(q.x * 70.0));
        float zy = ry * smoothstep(sw * 0.35, sw * 0.35 + gw.x, e.x) * (1.0 - smoothstep(sw - gw.x, sw, e.x)) * step(0.5, fract(q.y * 70.0));
        c += vec3(0.5, 0.48, 0.42) * (laneX + laneY) * (0.05 + 0.25 * L) * inside;
        c += vec3(0.5, 0.5, 0.48) * (zx + zy) * (1.0 - xing) * (0.03 + 0.22 * L) * inside;
        // street lamps along each pavement edge, and the warm pools they throw
        float lampLine = max(1.0 - smoothstep(0.0, 0.02, abs(e.x - sw)), 1.0 - smoothstep(0.0, 0.02, abs(e.y - sw))) * (1.0 - xing);
        float spacing = abs(e.x - sw) < abs(e.y - sw) ? q.y : q.x;
        float ls = (fract(spacing * 4.0) - 0.5) * 6.0; float lamp = exp(-ls * ls);
        float pool = (1.0 - smoothstep(0.0, sw * 0.9, min(abs(e.x - sw), abs(e.y - sw)))) * (0.35 + 0.65 * lamp);
        c += vec3(1.0, 0.62, 0.3) * road * inside * L * (0.05 + 0.5 * pool);
        c += vec3(1.0, 0.78, 0.5) * inside * L * lampLine * lamp * 0.9;
        // the chip's border: a silver seal ring, then gold contacts all round
        float ring = smoothstep(0.508, 0.508 + fm, m) * (1.0 - smoothstep(0.522, 0.522 + fm, m));
        float band = smoothstep(0.545, 0.545 + fm, m) * (1.0 - smoothstep(0.6, 0.6 + fm, m));
        float along = abs(p.x) > abs(p.y) ? p.y : p.x;
        float pad = band * step(0.3, fract(along * 46.0)) * step(fract(along * 46.0), 0.78);
        float sx = (p.x + p.y) * 0.7 - (uChip * 2.6 - 1.3);
        float sweep = exp(-sx * sx * 30.0) * step(0.001, uChip);
        c += vec3(0.6, 0.64, 0.7) * ring * (0.05 + 0.25 * uChip + 0.6 * sweep);
        c += vec3(1.0, 0.74, 0.32) * pad * (0.08 + 0.12 * L + 0.55 * uChip + 1.2 * sweep + 0.75 * uPads);
        float f = 1.0 - exp(-length(vWP - cameraPosition) * uFog);
        c = mix(c, haze(), f);
        gl_FragColor = vec4(c * uIn, 1.0);
      }`}));w.rotation.x=-Math.PI/2,t.add(w);let _=new We(new dn(1.34,.04,1.34),new Ht({color:460811}));_.position.y=-.0202,t.add(_);let C=.6369,V={uA:{value:0}},k=new We(new Nt(C*2*.92,C*2*.92),new _t({uniforms:V,transparent:!0,depthTest:!1,depthWrite:!1,blending:an,vertexShader:"varying vec2 vD; void main(){ vD = position.xy / "+C.toFixed(4)+"; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec2 vD;
      void main() {
        vec2 d = vD, a = abs(d); float m = max(a.x, a.y);
        float pads = step(0.82, m) * step(m, 0.97) * step(0.45, fract((a.x > a.y ? d.y : d.x) * 9.0));
        vec2 g = fract(d * 5.5);
        float blocks = step(m, 0.74) * step(0.12, g.x) * step(g.x, 0.88) * step(0.12, g.y) * step(g.y, 0.88);
        float lit = fract(sin(dot(floor(d * 22.0), vec2(41.3, 17.7))) * 9137.0);
        vec3 c = vec3(1.0, 0.72, 0.36) * (0.045 + pads * 0.9 + blocks * step(0.86, lit) * 0.9) + vec3(0.32, 0.66, 1.0) * blocks * 0.06;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));k.rotation.x=-Math.PI/2,k.position.y=.002,k.renderOrder=9,t.add(k);let H=!1,X=D=>{H=D},q=e?500:1e3;{let D=new Float32Array(q*4);for(let $=0;$<q;$++)D.set([Math.floor(Vt($*1.7)*(s-1))+1,Vt($*2.3)<.5?0:1,Vt($*3.1),(.3+Vt($*4.7))*(Vt($*5.9)<.5?-1:1)],$*4);let K=new Rt;K.setAttribute("position",new xt(new Float32Array(q*3),3)),K.setAttribute("aC",new xt(D,4));let Te=new On(K,new _t({uniforms:{...n,...r},transparent:!0,depthWrite:!1,blending:an,vertexShader:`attribute vec4 aC; uniform float uT, uH; ${jc} varying float vA; varying vec3 vC; ${Yc} ${ra}
        void main() {
          float along = fract(aC.z + uT * aC.w * 0.04) - 0.5, lane = -0.5 + aC.x / ${s}.0 + (aC.w > 0.0 ? 0.004 : -0.004);
          vec3 p = aC.y < 0.5 ? vec3(along, 0.002, lane) : vec3(lane, 0.002, along);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          // cars fade in and out at the city's edge, rather than jumping from one side to the other
          vA = uIn * cityLight(p.xz) * (1.0 - smoothstep(0.46, 0.5, abs(along))); vC = aC.w > 0.0 ? vec3(1.0, 0.88, 0.66) : vec3(1.0, 0.2, 0.12);
          vA *= softPoint(min(0.0035 * projectionMatrix[1][1] * uH / -mv.z, 6.0), 0.42);
        }`,fragmentShader:`varying float vA; varying vec3 vC; ${sa} void main(){ float a = vA * softPointA(); if (a < 0.004) discard; gl_FragColor = vec4(vC * a * 1.4, 1.0); }`}));Te.frustumCulled=!1,t.add(Te)}let pe=e?8e3:14e3,Q={uK:{value:0},uA:{value:1},uH:r.uH},ee=(()=>{let D=new Float32Array(pe*3),K=new Float32Array(pe*3),Te=new Float32Array(pe);for(let N=0;N<pe;N++){let oe=l[N%l.length],ue=Math.floor(Vt(N*2.1)*4),Ie=Vt(N*2.7)-.5;D.set([oe.x+(ue===0?oe.w/2:ue===1?-oe.w/2:Ie*oe.w),Vt(N*1.9)*oe.h,oe.z+(ue===2?oe.d/2:ue===3?-oe.d/2:Ie*oe.d)],N*3);let Ze=Vt(N*3.3)*Math.PI*2,qe=Math.sqrt(Vt(N*4.4))*.75;K.set([Math.cos(Ze)*qe,.42+(Vt(N*5.5)-.5)*.12*(1-qe),Math.sin(Ze)*qe],N*3),Te[N]=Math.hypot(oe.x,oe.z)/.72*.7+Vt(N*6.6)*.3}let $=new Rt;$.setAttribute("position",new xt(D,3)),$.setAttribute("aFrom",new xt(K,3)),$.setAttribute("aR",new xt(Te,1));let he=new On($,new _t({uniforms:Q,transparent:!0,depthWrite:!1,blending:an,vertexShader:`attribute vec3 aFrom; attribute float aR; uniform float uK, uA, uH; varying float vA; ${ra}
        void main() {
          float k = clamp(uK * 1.8 - aR * 0.8, 0.0, 1.0); float e = 1.0 - (1.0 - k) * (1.0 - k) * (1.0 - k);
          vec3 p = mix(aFrom, position, e); p.y += sin(e * 3.14159) * 0.04;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vA = uA * (0.3 + 0.7 * (1.0 - e)) * (1.0 - smoothstep(0.85, 1.0, k) * 0.8);
          vA *= softPoint(min(0.0032 * projectionMatrix[1][1] * uH / -mv.z, 5.0), 0.42);
        }`,fragmentShader:`varying float vA; ${sa} void main(){ float a = vA * softPointA(); if (a < 0.003) discard; gl_FragColor = vec4(vec3(1.0, 0.84, 0.6) * a, 1.0); }`}));return he.frustumCulled=!1,t.add(he),he})();await i();let ie=2.2,Me=1,Le=.8,Ve=-.11-Le,J=1,fe=.95,Fe=.66,ge=-.3,Xe=J+fe*.78,ze=D=>D<J-.15?Fe:Fe*Math.sqrt(Math.max(0,1-((D-J+.15)/(Xe-J+.15))**2)),Ne=D=>ge+.24*(D/Fe)**2,ct=(D,K,Te)=>{if(Te<Ve+Le*.2)return[0,0];let $=K>Xe?-1:Math.min(ze(K)-Math.abs(D),K-Ne(D)),he=Pn(ms($/.1+.5)),N=($+.03)/.028,oe=Math.exp(-N*N)*(K<Xe-.1?1:0);return[he,oe]},le=(D,K)=>{let Te=1,$=0;if(D>J){let ue=Math.min(1,(D-J)/fe);Te=Math.sqrt(Math.max(0,1-ue*ue)),$=ue}let he=Math.exp(-(((D+2)/.45)**2)),N=1-.06*Pn(gn(D,-2.4,1.6))+.03*he,oe=Math.sin(K)<0?1+.12*Math.exp(-((D-.6)**2)*1.2):1;return[Me*N*Te*Math.cos(K),Ve+Le*N*Te*Math.sin(K)*oe,D,Te]},re={uLite:{value:0},uK:{value:0},uGlow:{value:0},uDim:{value:0},uT:r.uT},L=new mt;L.scale.setScalar(ie),t.add(L);let Ke=(ge+Xe)/2-.12;L.position.set(0,-.0402+.035*ie,-Ke*ie);{let D=e?140:220,K=e?96:150,Te=[],$=[],he=[],N=performance.now(),oe=()=>new Promise(Ze=>requestAnimationFrame(()=>setTimeout(()=>{N=performance.now(),Ze()},0)));for(let Ze=0;Ze<=D;Ze++){performance.now()-N>10&&await oe();let qe=Ze/D,dt=ao(-5.4,J+fe*.99999,1-Math.pow(1-qe,1.7));for(let F=0;F<=K;F++){let me=F/K*Math.PI*2,[Re,Ue,Se,ke]=le(dt,me),[Oe,it]=ct(Re,Se,Ue),rt=Math.max(.05,ze(Se)),Ye=(.022+.055*Math.max(0,1-(Re/rt)**2))*Oe*Math.min(1,ke*2.5)+.014*it,M=Re/(Me*Me),U=(Ue-Ve)/(Le*Le),W=Math.hypot(M,U)||1;Te.push(Re+M/W*Ye,Ue+U/W*Ye,Se),$.push(Re,Ue,Se)}}for(let Ze=0;Ze<D;Ze++)for(let qe=0;qe<K;qe++){let dt=Ze*(K+1)+qe,F=dt+K+1;he.push(dt,dt+1,F,F,dt+1,F+1)}await oe();let ue=new Rt;ue.setAttribute("position",new vt(Te,3)),ue.setAttribute("aNail",new vt($,3)),ue.setIndex(he),ue.computeVertexNormals(),await oe();let Ie=new We(ue,new _t({uniforms:re,vertexShader:`attribute vec3 aNail; varying vec3 vWP; varying vec3 vN; varying vec3 vL; varying vec3 vNail;
        void main(){ vL = position; vNail = aNail; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uK, uGlow, uDim, uT, uLite; varying vec3 vWP; varying vec3 vN; varying vec3 vL; varying vec3 vNail;
        // the nail's outline, worked out per pixel (the mesh alone left it saw-toothed): x inside it, y the fold round it
        vec2 nailAt(vec3 p) {
          float t = max(0.0, (p.z - ${(J-.15).toFixed(3)}) / ${(Xe-J+.15).toFixed(4)});
          float hw = ${Fe.toFixed(2)} * sqrt(max(0.0, 1.0 - t * t)), cx = p.x / ${Fe.toFixed(2)};
          float inside = min(hw - abs(p.x), p.z - (${ge.toFixed(2)} + 0.24 * cx * cx));
          inside = mix(inside, -1.0, step(${Xe.toFixed(4)}, p.z));
          float up = smoothstep(${(Ve+Le*.16).toFixed(4)}, ${(Ve+Le*.24).toFixed(4)}, p.y);
          float w = max(0.02, fwidth(p.x) + fwidth(p.z)), fz = (inside + 0.03) / 0.028;
          return vec2(smoothstep(-w, w, inside), exp(-fz * fz) * (1.0 - smoothstep(${(Xe-.2).toFixed(3)}, ${(Xe-.05).toFixed(3)}, p.z))) * up;
        }
        ${x_}
        vec3 bump(vec3 n, float h) {
          vec3 dpx = dFdx(vWP), dpy = dFdy(vWP); float dhx = dFdx(h), dhy = dFdy(h);
          vec3 r1 = cross(dpy, n), r2 = cross(n, dpx); float det = dot(dpx, r1);
          return normalize(abs(det) * n - sign(det) * (dhx * r1 + dhy * r2));
        }
        float wrap(float x, float w) { return max(0.0, (x + w) / (1.0 + w)); }
        void main() {
          // comes out of the dark: light runs along it from the tip back
          float front = mix(3.2, -5.6, uK), reveal = smoothstep(front - 1.4, front, vL.z);
          // black is black: nothing to work out (unless a neighbour needs this pixel for its slopes)
          float live = reveal * smoothstep(-4.9, -2.7, vL.z);
          if (live <= 0.0 && fwidth(live) <= 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
          vec2 nf = nailAt(vNail); float nail = nf.x, fold = nf.y;
          vec3 n = normalize(vN), V = normalize(cameraPosition - vWP);
          float top = smoothstep(-0.6, -0.2, vL.y);
          // skin relief: fine criss-cross lines and pores; the knuckle's folds
          float aa = 1.0 - smoothstep(0.4, 1.2, fwidth(vL.z * 60.0));         // lines fade out before they would shimmer
          float kz = (vL.z + 2.0) / 0.34, kx = vL.x / 0.7;
          float knk = exp(-kz * kz - kx * kx) * top;
          // each noise only where it shows (they are most of this picture's cost): four on the skin, two on
          // the nail. On a slow phone the pores go where they are finer than a pixel, then one set of lines.
          float poreAA = 1.0 - smoothstep(0.4, 1.2, fwidth(vL.z * 300.0));
          float lines = 0.0, pores = 0.0, tone = 0.5, streak = 0.0, slow = 0.5;
          if (nail < 0.99) {
            lines = vnoise(vec3((vL.x + vL.z) * 130.0, (vL.x - vL.z) * 12.0, vL.y * 20.0));
            lines = uLite < 1.5 ? (lines + vnoise(vec3((vL.x - vL.z) * 130.0, (vL.x + vL.z) * 12.0, vL.y * 20.0 + 7.0))) * 0.35 : lines * 0.7;
            float show = uLite > 0.5 ? poreAA : 1.0;
            if (show > 0.01) pores = vnoise(vL * 300.0) * 0.25 * show;
            tone = vnoise(vL * 3.0);
          }
          if (nail > 0.01) streak = vnoise(vec3(vL.x * 80.0, vL.z * 3.0, 0.0));
          if (nail > 0.01 || knk > 0.004) slow = vnoise(vL * 6.0);
          float folds = sin(vL.z * 55.0 + sin(vL.x * 6.0) * 1.6 + slow * 2.5) * 0.5 + 0.5;
          float h = (lines * aa + pores) * (1.0 - nail)
                  - knk * (0.5 + 0.9 * folds * aa)
                  + streak * 0.1 * nail;
          n = bump(n, h * 0.0045);
          // colours: peach skin, pinker at the tip and round the nail; a pink nail bed,
          // its pale half-moon at the base and the white free edge at the tip
          vec3 skin = vec3(0.74, 0.43, 0.31) * (0.92 + 0.16 * tone);
          skin = mix(skin, vec3(0.74, 0.37, 0.3), fold * 0.7 + smoothstep(0.6, 1.6, vL.z) * 0.35);
          skin *= 1.0 - 0.12 * knk;
          float free = smoothstep(${(Xe-.24).toFixed(3)}, ${(Xe-.14).toFixed(3)}, vL.z);
          float moon = (1.0 - smoothstep(0.26, 0.32, length(vec2(vL.x / ${Fe.toFixed(2)}, (vL.z - ${ge.toFixed(2)}) * 2.6)))) * (1.0 - free);
          vec3 plate = vec3(0.8, 0.47, 0.45) * (0.95 + 0.08 * slow);
          plate = mix(plate, vec3(0.86, 0.66, 0.63), moon * 0.7);
          plate = mix(plate, vec3(0.92, 0.85, 0.8), free);
          vec3 alb = mix(skin, plate, nail);
          // studio light: a soft key from above (warm white), a gentle fill, a faint rim; the chip's own glow
          vec3 K = normalize(vec3(-0.25, 0.9, 0.35)), F = normalize(vec3(0.85, 0.35, 0.2)), B = normalize(vec3(0.3, 0.4, -0.85));
          vec3 C = vec3(0.0, 0.03, 0.0) - vWP; float cd = length(C); C /= cd;
          float nk = dot(n, K);
          vec3 diff = vec3(wrap(nk, 0.5), wrap(nk, 0.26), wrap(nk, 0.18)) * vec3(1.0, 0.97, 0.93) * 0.6;
          diff += vec3(0.9, 0.95, 1.0) * wrap(dot(n, F), 0.3) * 0.16 + vec3(0.9, 0.95, 1.0) * 0.06;
          diff += vec3(1.0, 0.62, 0.32) * wrap(dot(n, C), 0.3) * uGlow * 0.3 / (1.0 + cd * cd * 3.0);
          vec3 c = alb * diff;
          float fr = 1.0 - max(dot(n, V), 0.0);
          c += vec3(0.85, 0.9, 1.0) * pow(fr, 3.0) * max(dot(n, B), 0.0) * 0.12;
          // skin: a soft sheen; the nail: glossy, with the long highlight of the key running down it
          vec3 R = reflect(-V, n); float rk = dot(R, K);
          c += vec3(1.0, 0.97, 0.94) * (1.0 - nail) * smoothstep(0.75, 0.98, rk) * 0.05;
          c += vec3(1.0, 0.98, 0.96) * nail * (smoothstep(0.985, 0.998, rk) * 0.42 + smoothstep(0.88, 0.99, rk) * 0.08 + pow(fr, 4.0) * 0.07);
          c += vec3(1.0, 0.65, 0.32) * nail * smoothstep(0.7, 0.95, dot(R, C)) * uGlow * 0.15;
          // the thin shadow where the skin tucks over the nail's edge
          c *= 1.0 - 0.45 * smoothstep(0.2, 0.7, fold) * (1.0 - smoothstep(0.1, 0.6, nail)) * (1.0 - smoothstep(0.75, 1.0, fold));
          c *= smoothstep(-4.9, -2.7, vL.z);                                      // into the dark, below the knuckle
          c *= reveal * (1.0 - 0.62 * uDim * smoothstep(0.62, 1.7, length(vWP.xz)));
          gl_FragColor = vec4(c, 1.0);
        }`}));Ie.frustumCulled=!1,L.add(Ie)}await i();let xe=0,be={on:!1,t:0,k:0,q0:0,black:1},ye=qc([0,.3,1.3,1.9,2.5],[.845,.855,.885,.905,.93]),ot=qc([0,.55,1.6,2.3],[.845,.857,.859,.88]),je=(D,K)=>D+Math.max(0,K(be.t)-D)*be.k;function P(D,K){be.on&&D<.765&&(be.on=!1),be.on?(be.t+=K,be.k=1):be.k=Math.max(0,be.k-K/.6)}let T=D=>Math.max(Pn(ms(be.t/3.4)),Pn(gn(D,be.q0,.965))),G=qc([.728,.735,.741,.747,.753,.758,.764],[1,.3,.95,.12,.75,.6,0]);function B(D,K){let Te=je(D,ye);if(r.uT.value=K,ee.visible=!1,m.uForm.value=gn(Te,0,.2),n.uOn.value=H?.3+.7*gn(Te,0,.2):gn(Te,.04,.26),n.uIn.value=H?Pn(gn(Te,0,.075)):1,V.uA.value=H?1-Pn(gn(Te,.03,.115)):0,k.visible=V.uA.value>.002,R.uPads.value=H?1-Pn(gn(Te,.03,.16)):0,n.uSick.value=Te<.8?G(Te):Pn(gn(Te,.88,.892)),n.uBlack.value=gn(Te,.768,.83)**1.35*(1-rm(gn(Te,.855,.885))),n.uRe.value=rm(gn(Te,.905,.98)),be.k>0){let $=T(D);n.uRe.value=$*Pn(be.k),n.uEdge.value=be.k*(1-Pn(gn($,.75,1))),n.uBlack.value=be.on?be.black*($<1?1:0):gn(D,.768,.83)**1.35}else n.uJit.value&&(n.uJit.value=0,n.uEdge.value=0,n.uReach.value=.97,n.uFrom.value.copy(n.uBad.value));n.uFl.value=1-.3*wr(Te,.76,.766,.768,.782),R.uChip.value=wr(Te,.44,.52,.6,.66),re.uK.value=Pn(gn(Te,.335,.43))*(1-Pn(gn(Te,.62,.68))),re.uGlow.value=n.uOn.value,re.uDim.value=wr(Te,.46,.55,.62,.68),L.visible=re.uK.value>.001,xe=1.6*wr(Te,.08,.16,.27,.33)+.5*wr(Te,.66,.72,.86,.95)}let Y=[[0,.85,.95,Math.log(1.75),0,0,0],[.1,.72,.42,Math.log(.78),.03,.01,-.03],[.2,.32,.12,Math.log(.45),0,.03,-.1],[.27,.18,.2,Math.log(.5),0,.02,-.08],[.4,.5,.92,Math.log(13.5),0,-1.1,-1.9],[.47,.45,1,Math.log(11),0,-.9,-1.4],[.55,.3,1.32,Math.log(2.3),0,0,0],[.64,.42,1.25,Math.log(2.1),0,0,0],[.71,.9,.62,Math.log(.95),.03,0,-.02],[.8,.95,.68,Math.log(.62),.05,.01,-.03],[.9,1,.7,Math.log(.64),.05,.01,-.03],[1,1.1,.78,Math.log(.92),0,0,0],[1.14,1.32,1,Math.log(1.55),0,0,0]],j=[1,2,3,4,5,6].map(D=>qc(Y.map(K=>K[0]),Y.map(K=>K[D]))),_e=Ai(0,0,0);function se(D,K,Te,$){be.k>0&&(D+=.1*Pn(ms(be.t/3.9))*Pn(be.k)*(1-gn(D,.85,1)));let he=Math.max(1,1.25/Math.max(.3,$)*Math.tan(li.degToRad(17))/Math.tan(li.degToRad(Te)/2));r.uFog.value=xe/ao(1,he,.85);let N=j[2](D)+Math.log(ao(1,he,.85));_e.set(j[3](D),j[4](D),j[5](D));let oe=j[0](D),ue=j[1](D);if(H&&D<.14){let Ze=1-Pn(gn(D,0,.14)),qe=.84*C/Math.tan(li.degToRad(Te)/2)+.002;N=ao(N,Math.log(qe),Ze),oe=ao(oe,0,Ze),ue=ao(ue,1.5607,Ze),_e.multiplyScalar(1-Ze)}let Ie=Math.exp(N);K.position.set(Math.sin(oe)*Math.cos(ue),Math.sin(ue),Math.cos(oe)*Math.cos(ue)).multiplyScalar(Ie).add(_e),K.up.set(0,1,0),K.lookAt(_e),K.near=Math.max(.002,Ie*.01),K.far=Ie*40+10}let ae=n.uWake.value,He=new Yi,Pe=new Nn(Ai(0,1,0),-.045),ve=Ai(0,0,0),tt=0,nt=D=>D>.829&&D<.872;function te(D,K,Te,$,he,N){let oe=-1;if(P(D,N),he&&Te&&!be.on&&be.k===0&&nt(D)){He.setFromCamera(Te,K);let ue=n.uFrom.value;ue.copy(n.uBad.value),He.ray.intersectPlane(Pe,ve)&&ue.set(ms(ve.x,-.46,.46),ms(ve.z,-.46,.46)),n.uReach.value=Math.hypot(.5+Math.abs(ue.x),.5+Math.abs(ue.y))+.13,n.uJit.value=1,Object.assign(be,{on:!0,t:0,k:1,q0:D,black:n.uBlack.value})}if(Te&&!be.on&&n.uBlack.value>.98&&(He.setFromCamera(Te,K),He.ray.intersectPlane(Pe,ve))){let ue=$*2*ve.distanceTo(K.position)*Math.tan(li.degToRad(K.fov)/2);n.uWakeR.value=ue,Math.hypot(ae[tt].x-ve.x,ae[tt].y-ve.z)>ue*.45&&(tt=ae.reduce((Ie,Ze,qe)=>Ze.z<ae[Ie].z?qe:Ie,0),ae[tt].set(ve.x,ve.z,0)),oe=tt}ae.forEach((ue,Ie)=>{ue.z=Ie===oe?Math.min(1,ue.z+N/.45):Math.max(0,ue.z-N/3.6)})}function we(D){r.uH.value=D}let Ge=D=>wr(D,.845,.855,.885,.895),ht=D=>Ge(D)*(1-be.k),O=D=>Ge(je(D,ye)),De=D=>je(D,ot);function ne(){t.traverse(D=>{D.visible=!0}),re.uK.value=1}return{group:t,update:B,cameraAt:se,setLite:D=>{re.uLite.value=D},wake:te,setSize:we,setFromDie:X,canUndo:nt,tintAt:ht,iconAt:O,wordsAt:De,brightAt:v_,showAll:ne}}var b_=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,y_=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  uniform float uThreshold;
  varying vec2 vUv;
  // every pixel of the 4x4 block is kept only if it is bright itself, before they are averaged, so a
  // small bright point (a lit window, a speck of light) still glows instead of being averaged away
  void main() {
    vec3 s = vec3(0.0);
    for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
      vec3 c = clamp(texture2D(tDiffuse, vUv + uTexel * vec2(float(i) - 1.5, float(j) - 1.5)).rgb, vec3(0.0), vec3(24.0));
      s += c * smoothstep(uThreshold, uThreshold + 0.08, dot(c, vec3(0.299, 0.587, 0.114)));
    }
    gl_FragColor = vec4(s * 0.0625, 1.0);
  }`,w_=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,__=`
  uniform sampler2D tDiffuse;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270270;
    c += texture2D(tDiffuse, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tDiffuse, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tDiffuse, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
    c += texture2D(tDiffuse, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }`,M_=`
  #include <tonemapping_pars_fragment>
  uniform sampler2D tDiffuse, tNear, tFar;
  uniform float uNear, uFar, uRew, uVig, uT;
  varying vec2 vUv;
  vec3 at(vec2 uv) { return clamp(texture2D(tDiffuse, uv).rgb, vec3(0.0), vec3(24.0)); }
  void main() {
    vec3 c;
    if (uRew > 0.001) {                       // the rewind: the colours drift apart a little
      vec2 o = vec2(0.0035 * uRew, 0.0);
      c = vec3(at(vUv + o).r, at(vUv).g, at(vUv - o).b);
    } else c = at(vUv);
    c += texture2D(tNear, vUv).rgb * uNear + texture2D(tFar, vUv).rgb * uFar;
    // the rewind's cold, ghosted picture
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(c, vec3(l) * vec3(0.78, 0.92, 1.12), 0.75 * uRew);
    c *= 1.0 - 0.06 * uRew * (0.5 + 0.5 * sin(vUv.y * 900.0 + uT * 40.0));
    // inside the lens: a soft vignette, and a little film grain, so the dark reads as a picture
    vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.9 * uVig;
    c += (fract(sin(dot(vUv * vec2(1931.0, 1213.0) + uT, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.012 * uVig;
    c = max(c, vec3(0.0));
    #if defined(ACES_FILMIC_TONE_MAPPING)
      c = ACESFilmicToneMapping(c);
    #endif
    vec4 o = vec4(c, 1.0);
    #ifdef SRGB_TRANSFER
      o = sRGBTransferOETF(o);
    #endif
    gl_FragColor = o;
  }`,E_=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 luma = vec3(0.299, 0.587, 0.114);
    vec3 rgbNW = texture2D(tDiffuse, vUv + vec2(-1.0, -1.0) * uTexel).rgb;
    vec3 rgbNE = texture2D(tDiffuse, vUv + vec2( 1.0, -1.0) * uTexel).rgb;
    vec3 rgbSW = texture2D(tDiffuse, vUv + vec2(-1.0,  1.0) * uTexel).rgb;
    vec3 rgbSE = texture2D(tDiffuse, vUv + vec2( 1.0,  1.0) * uTexel).rgb;
    vec3 rgbM = texture2D(tDiffuse, vUv).rgb;
    float lNW = dot(rgbNW, luma), lNE = dot(rgbNE, luma), lSW = dot(rgbSW, luma), lSE = dot(rgbSE, luma), lM = dot(rgbM, luma);
    float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
    float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.25 * (1.0 / 8.0), 1.0 / 128.0);
    float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
    dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * uTexel;
    vec3 a = 0.5 * (texture2D(tDiffuse, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tDiffuse, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
    vec3 b = a * 0.5 + 0.25 * (texture2D(tDiffuse, vUv + dir * -0.5).rgb + texture2D(tDiffuse, vUv + dir * 0.5).rgb);
    float lB = dot(b, luma);
    gl_FragColor = vec4((lB < lMin || lB > lMax) ? a : b, 1.0);
  }`,oa=(i,e)=>new _t({vertexShader:b_,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function Kc(i){let e=E=>new on(4,4,{type:Cn,depthBuffer:E}),t=new Map,n=[4,4],r=E=>{if(!t.has(E)){let S=e(!0);S.samples=E,S.setSize(n[0],n[1]),t.set(E,S)}return t.get(E)},s=r(0),o=[e(!1),e(!1)],a=[e(!1),e(!1)],c=new on(4,4,{depthBuffer:!1}),l=oa(y_,{tDiffuse:{value:s.texture},uTexel:{value:new ce},uThreshold:{value:1}}),u=oa(w_,{tDiffuse:{value:null},uTexel:{value:new ce}}),h=oa(__,{tDiffuse:{value:null},uDir:{value:new ce}}),f=oa(M_,{tDiffuse:{value:s.texture},tNear:{value:o[0].texture},tFar:{value:a[0].texture},uNear:{value:0},uFar:{value:0},uRew:{value:0},uVig:{value:0},uT:{value:0}});f.defines={ACES_FILMIC_TONE_MAPPING:""},kt.getTransfer(i.outputColorSpace)===Yt&&(f.defines.SRGB_TRANSFER="");let d=oa(E_,{tDiffuse:{value:c.texture},uTexel:{value:new ce}}),g=new Gr(l),v=!0,m=!0,p=0,b=()=>{let[E,S]=v?n:[4,4];(c.width!==E||c.height!==S)&&c.setSize(E,S)},x=(E,S)=>{g.material=E,i.setRenderTarget(S),g.render(i)},y=([E,S])=>{h.uniforms.uDir.value.set(1/E.width,0),h.uniforms.tDiffuse.value=E.texture,x(h,S),h.uniforms.uDir.value.set(0,1/E.height),h.uniforms.tDiffuse.value=S.texture,x(h,E)},A=f.uniforms;return{uniforms:A,setGlow(E,S,R){l.uniforms.uThreshold.value=R;let w=_=>_+(1.2-2*_)*S;A.uNear.value=E*(w(1)+w(.8)),A.uFar.value=E*(w(.6)+w(.4)+w(.2)),m=E>.001},render(E,S){i.setRenderTarget(s),i.render(E,S),m?(l.uniforms.uTexel.value.set(1/s.width,1/s.height),x(l,o[0]),y(o),u.uniforms.tDiffuse.value=o[0].texture,u.uniforms.uTexel.value.set(1/o[0].width,1/o[0].height),x(u,a[0]),y(a),y(a)):A.uNear.value=A.uFar.value=0,x(f,v?c:null),v&&x(d,null)},setSize(E,S,R){let w=Math.max(1,Math.round(E*R)),_=Math.max(1,Math.round(S*R));n=[w,_],t.forEach(C=>C.setSize(w,_)),o.forEach(C=>C.setSize(Math.max(2,Math.round(w/4)),Math.max(2,Math.round(_/4)))),a.forEach(C=>C.setSize(Math.max(2,Math.round(w/16)),Math.max(2,Math.round(_/16)))),v=p===0,b(),d.uniforms.uTexel.value.set(1/w,1/_)},programs:()=>[[l,!1],[u,!1],[h,!1],[f,!1],[f,!0],[d,!0]],setSamples(E){if(E===p)return;let S=p,R=t.get(S);p=E,s=r(E),l.uniforms.tDiffuse.value=f.uniforms.tDiffuse.value=s.texture,v=p===0,b(),R&&(t.delete(S),R.dispose())},dispose(){t.forEach(E=>E.dispose()),t.clear(),[...o,...a,c].forEach(E=>E.dispose()),[l,u,h,f,d].forEach(E=>E.dispose()),g.dispose()}}}var jr=class extends mn{constructor(){super();let e=new dn;e.deleteAttribute("uv");let t=new Sn({side:rn}),n=new Sn,r=new Mi(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new We(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new We(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new We(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new We(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new We(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new We(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new We(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new We(e,co(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new We(e,co(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new We(e,co(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new We(e,co(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new We(e,co(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new We(e,co(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function co(i){let e=new Ht;return e.color.setScalar(i),e}var Mf=new WeakMap;function lo(i){if(Mf.has(i))return Mf.get(i);let e=S_(i);return Mf.set(i,e),e}function S_(i){let e=new DataView(i),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),r=n.extensions&&n.extensions.RM_packed;if(!r)return i;let s=28+t,o=new Uint8Array(i,s+n.bufferViews[r.view].byteOffset,n.bufferViews[r.view].byteLength),a=r.vertices,c=r.triangles,l=0,u=ie=>{let Me=o.subarray(l,l+ie);return l+=ie,Me},h=u(c),f=u(r.refs),d=u(r.refs),g=r.widths.map(ie=>Array.from({length:ie},()=>u(a))),v=new Uint16Array(c*3),m=r.widths.map(()=>new Int32Array(a)),p=0,b=0;for(let ie=0;ie<c;ie++){let Me=h[ie],Le=Me!==255,Ve=ie*3,J=-1;if(Le){let fe=(ie-1-Math.floor(Me/3))*3,Fe=Me%3;v[Ve]=v[fe+(Fe+1)%3],v[Ve+1]=v[fe+Fe],J=v[fe+(Fe+2)%3]}for(let fe=Le?2:0;fe<3;fe++){let Fe=f[b]|d[b]<<8;if(b++,Fe){v[Ve+fe]=p-Fe;continue}let ge=fe>=1?v[Ve]:p-1,Xe=fe===2?v[Ve+1]:-1;for(let ze=0;ze<7;ze++){let Ne=m[ze],ct=g[ze],le=ct[0][p]|ct[1][p]<<8;ct.length>2&&(le|=ct[2][p]<<16);let re=le&1?-(le+1>>1):le>>1,L=ge<0?0:Xe<0?Ne[ge]:Le&&ze!==3&&ze!==4?Ne[ge]+Ne[Xe]-Ne[J]:Ne[ge]+Ne[Xe]>>1;Ne[p]=L+re}v[Ve+fe]=p++}}let x=n.images.map(ie=>n.bufferViews[ie.bufferView]),y=ie=>ie+3&-4,A=[a*12,a*12,a*8,c*6,...x.map(ie=>ie.byteLength)],E=0,S=A.map(ie=>{let Me={buffer:0,byteOffset:E,byteLength:ie};return E+=y(ie),Me}),R={...n,bufferViews:S,buffers:[{byteLength:E}],images:n.images.map((ie,Me)=>({...ie,bufferView:4+Me})),accessors:[{bufferView:0,componentType:5126,count:a,type:"VEC3",min:r.min,max:r.max},{bufferView:1,componentType:5126,count:a,type:"VEC3"},{bufferView:2,componentType:5126,count:a,type:"VEC2"},{bufferView:3,componentType:5123,count:c*3,type:"SCALAR"}],meshes:[{...n.meshes[0],primitives:[{...n.meshes[0].primitives[0],attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3}]}]};delete R.extensions,delete R.extensionsUsed,delete R.extensionsRequired;let w=new TextEncoder().encode(JSON.stringify(R)),_=y(w.length),C=new ArrayBuffer(28+_+E),V=new DataView(C),k=28+_;new Uint8Array(C,20,_).fill(32),new Uint8Array(C,20).set(w),[1179937895,2,C.byteLength,_,1313821514].forEach((ie,Me)=>V.setUint32(Me*4,ie,!0)),V.setUint32(20+_,E,!0),V.setUint32(24+_,5130562,!0);let H=new Float32Array(C,k+S[0].byteOffset,a*3),X=new Float32Array(C,k+S[1].byteOffset,a*3),q=new Float32Array(C,k+S[2].byteOffset,a*2),pe=r.size/(2**r.bits.p-1),Q=2/(2**r.bits.n-1),ee=1/(2**r.bits.u-1);for(let ie=0;ie<a;ie++){H[ie*3]=r.lo[0]+m[0][ie]*pe,H[ie*3+1]=r.lo[1]+m[1][ie]*pe,H[ie*3+2]=r.lo[2]+m[2][ie]*pe;let Me=m[3][ie]*Q-1,Le=m[4][ie]*Q-1,Ve=1-Math.abs(Me)-Math.abs(Le);if(Ve<0){let fe=(1-Math.abs(Le))*(Me>=0?1:-1);Le=(1-Math.abs(Me))*(Le>=0?1:-1),Me=fe}let J=Math.hypot(Me,Le,Ve)||1;X[ie*3]=Me/J,X[ie*3+1]=Le/J,X[ie*3+2]=Ve/J,q[ie*2]=m[5][ie]*ee,q[ie*2+1]=m[6][ie]*ee}return new Uint16Array(C,k+S[3].byteOffset,c*3).set(v),x.forEach((ie,Me)=>new Uint8Array(C,k+S[4+Me].byteOffset,ie.byteLength).set(new Uint8Array(i,s+ie.byteOffset,ie.byteLength))),C}var om=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),$n=(i,e,t)=>om((i-e)/(t-e)),fi=i=>i*i*(3-2*i),uo=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,di=(i,e,t)=>i+(e-i)*t,ho=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Mt=(i,e,t)=>new I(i,e,t),zi="vec3(0.32, 0.66, 1.0)",Jc="vec3(1.0, 0.72, 0.36)",am=`
  uniform float uA, uScan, uT;
  uniform vec3 uScanAx;
  varying vec3 vN, vW;
  // > 0 once the scan has passed (revealed), with a soft edge
  float scanned() { return smoothstep(-0.006, 0.006, uScan - dot(vW, uScanAx)); }
  // the scan's own line of light, where it is now
  float scanLine() { return exp(-abs(uScan - dot(vW, uScanAx)) * 160.0); }`,T_=`
  varying vec3 vN, vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;function fo({color:i=zi,fill:e=.05,rim:t=.9,power:n=2.4,extra:r="",uniforms:s={}}){return new _t({uniforms:s,vertexShader:T_,fragmentShader:`${am}
      ${r.includes("uniform"),""}
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
        float f = pow(1.0 - abs(dot(n, v)), ${n.toFixed(2)});
        float s = scanned();
        // faint horizontal scan rows, like a real X-ray screen
        float rows = 0.86 + 0.14 * sin(vW.y * 2400.0);
        vec3 c = ${i} * (${e.toFixed(3)} + ${t.toFixed(3)} * f) * rows;
        ${r}
        c *= s * uA;
        c += ${zi} * scanLine() * 0.6 * uA * (0.3 + f);
        gl_FragColor = vec4(c, 1.0);
      }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:an,side:jt})}async function cm({quest:i,renderer:e,pause:t,coarse:n}){let r=new mt,s={uA:{value:0},uScan:{value:-1},uT:{value:0},uScanAx:{value:Mt(1,.18,.1).normalize()}},o=lo(i);await t();let a=await new Promise((te,we)=>new Qi().parse(o,"",Ge=>te(Ge.scene),we));await t(),a.updateMatrixWorld(!0);let c=[];a.traverse(te=>{te.isMesh&&c.push(te)});let l=new hn().setFromObject(a),u=l.getCenter(Mt(0,0,0));a.position.sub(u),a.updateMatrixWorld(!0),l.translate(u.clone().negate());let h=l.getSize(Mt(0,0,0)),f=-1e9;for(let te of c){let we=te.geometry.attributes.position;for(let Ge=0;Ge<we.count;Ge+=7)f=Math.max(f,Mt(0,0,0).fromBufferAttribute(we,Ge).applyMatrix4(te.matrixWorld).z)}let d=new hn;for(let te of c){let we=te.geometry.attributes.position;for(let Ge=0;Ge<we.count;Ge+=3){let ht=Mt(0,0,0).fromBufferAttribute(we,Ge).applyMatrix4(te.matrixWorld);ht.z>f-.075&&d.expandByPoint(ht)}}let g=d.getCenter(Mt(0,0,0)),v=d.getSize(Mt(0,0,0));await t();let m=(te=0)=>({value:te}),p={...s,uA:m()},b={...s,uA:m()},x={...s,uA:m()},y=fo({color:zi,fill:0,rim:.22,power:3.2,uniforms:p}),A=new mt;for(let te of c){let we=te.geometry.clone();we.applyMatrix4(te.matrixWorld),we.attributes.normal||we.computeVertexNormals(),A.add(new We(we,y))}A.renderOrder=1,r.add(A),await t(!0);let E=await Cc(e,new jr,.04);await t();let S=new Set;for(let te of c){let we=te.material;S.has(we)||(S.add(we),we.envMap=E,we.envMapIntensity=.12,we.roughness!==void 0&&(we.roughness=Math.max(we.roughness,.42)),we.onBeforeCompile=Ge=>{Ge.uniforms.uScan=s.uScan,Ge.uniforms.uScanAx=s.uScanAx,Ge.vertexShader=Ge.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Ge.fragmentShader=Ge.fragmentShader.replace("void main() {",`uniform float uScan; uniform vec3 uScanAx; varying vec3 vScW;
        void main() {
          float scS = (uScan - dot(vScW, uScanAx)) / 0.008;
          float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (grain < clamp(scS * 0.5 + 0.5, 0.0, 1.0)) discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          gl_FragColor.rgb += ${zi} * 0.9 * exp(-abs(scS) * 0.6);`)},we.customProgramCacheKey=()=>"now-xray-solid")}r.add(a);let R=.42,w=te=>te.applyAxisAngle(Mt(0,1,0),-R),_=new mt;r.add(_);let C=new Br(16773602,1.15,4,.55,1,1.4);C.position.copy(w(Mt(Math.sin(-.62)*.85,.55,Math.cos(-.62)*.85))),C.target.position.set(0,-.02,0),_.add(C,C.target);for(let[te,we,Ge]of[[16777215,Mt(.05,.62,.42),.09],[14411519,Mt(-.55,.25,-.45),.26],[14411519,Mt(.55,.25,-.45),.26]]){let ht=new qn(te,Ge);ht.position.copy(w(we)),ht.target.position.set(0,.02,0),_.add(ht,ht.target)}_.add(new ji(14673648,1446927,.04)),await t(!0);let V=g.y-.022,k=new Yi,H=[];for(let te of[-.032,.032])k.set(Mt(g.x+te,V,-1),Mt(0,0,1)),H.push(k.intersectObjects(c,!1).map(we=>we.point).filter(we=>we.z>d.min.z-.03)[0]||Mt(g.x+te,V,d.min.z+.01)),await t();let X={uK:{value:1},uT:s.uT,uScan:s.uScan,uScanAx:s.uScanAx},q=new _t({uniforms:X,vertexShader:"varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uK, uT, uScan; uniform vec3 uScanAx; varying vec2 vUv; varying vec3 vW;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      void main() {
        if (uScan - dot(vW, uScanAx) > 0.0) discard;
        vec2 d = vUv - 0.5; float r = length(d) * 2.0, a = atan(d.y, d.x) / 6.2831853 + 0.5;
        vec3 c = vec3(0.010, 0.012, 0.016) + vec3(0.05, 0.06, 0.07) * smoothstep(0.8, 1.0, r);
        // dust in rings that run outwards (in log radius: slow in the middle, rushing at the rim)
        float lr = log(max(r, 0.015)) * 6.0 - uT * 3.0;
        vec2 cell = vec2(floor(a * 110.0), floor(lr));
        float h = h21(cell);
        vec2 f = vec2(fract(a * 110.0), fract(lr)) - 0.5 - (vec2(h21(cell + 7.1), h21(cell + 3.3)) - 0.5) * 0.5;
        float dust = step(0.62, h) * exp(-dot(f, f) * 70.0) * smoothstep(0.03, 0.3, r) * (0.5 + 0.5 * h21(cell + 1.7));
        c += vec3(1.0, 0.76, 0.48) * dust * 2.4 * uK;
        gl_FragColor = vec4(c, 1.0);
      }`}),pe=new mt;r.add(pe);for(let te of H){let we=new We(new fr(.02,64),q);we.position.copy(te).add(Mt(0,0,-.004)),we.rotation.y=Math.PI,pe.add(we)}await t();let Q=v.x,ee=v.y,ie=f-.016,Me=new mt;Me.renderOrder=2,Me.position.set(g.x,g.y,0),r.add(Me);let Le=g.x,Ve=g.y,J=(te,we,Ge,ht,O,De=0,ne=0,de=0)=>{let D=new We(te,we);return D.position.set(Ge,ht,O),D.rotation.set(De,ne,de),D.frustumCulled=!1,Me.add(D),D},fe=Q*.5,Fe=ee*.46,ge=fo({color:zi,fill:.025,rim:.2,power:1.5,uniforms:x,extra:`
        // traces: in each cell of a fine grid, a run along x or along y (or nothing), with vias at the ends
        vec2 uv = vW.xy / 0.0016;
        vec2 cell = floor(uv), fc = fract(uv);
        float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
        float hx = step(0.5, h) * step(h, 0.82), hy = step(0.82, h);
        float lx = hx * (1.0 - smoothstep(0.06, 0.14, abs(fc.y - 0.5)));
        float ly = hy * (1.0 - smoothstep(0.06, 0.14, abs(fc.x - 0.5)));
        float via = step(0.93, fract(h * 17.0)) * (1.0 - smoothstep(0.12, 0.22, length(fc - 0.5)));
        float trace = max(max(lx, ly), via);
        // signals: pulses of gold running along the traces, towards the main chip
        float run = fract(length(vW.xy - vec2(${Le.toFixed(4)}, ${(Ve+ee*.05).toFixed(4)})) * 60.0 - uT * 0.9 + h * 0.3);
        float pulse = pow(run, 14.0) * step(0.35, h);
        c += ${zi} * trace * 0.3 + ${Jc} * trace * pulse * 1.6;
        // the board's edge is soft: it reads as a board inside, never as a card in front
        vec2 e = (vW.xy - vec2(${Le.toFixed(4)}, ${(Ve+ee*.04).toFixed(4)})) / vec2(${(fe*.5).toFixed(5)}, ${(Fe*.5).toFixed(5)});
        c *= 1.0 - smoothstep(0.7, 1.0, max(abs(e.x), abs(e.y)));`});J(new Nt(fe,Fe),ge,0,ee*.04,ie);let Xe=fo({color:zi,fill:.07,rim:.5,power:1.6,uniforms:b}),ze=Mt(0,ee*.05,ie+.0012),Ne=Math.min(fe,Fe)*.26,ct=fo({color:Jc,fill:.05,rim:.4,power:1.4,uniforms:s,extra:`
        // the die: a grid of blocks with a gold ring of contacts round it, like the city's chip from above
        vec2 d = (vW.xy - vec2(${(Le+ze.x).toFixed(4)}, ${(Ve+ze.y).toFixed(4)})) / ${(Ne*.5).toFixed(5)};
        float ring = step(0.82, max(abs(d.x), abs(d.y))) * step(max(abs(d.x), abs(d.y)), 0.97);
        float pads = ring * step(0.45, fract((abs(d.x) > abs(d.y) ? d.y : d.x) * 9.0));
        vec2 g = fract(d * 5.5);
        float blocks = step(max(abs(d.x), abs(d.y)), 0.74) * step(0.12, g.x) * step(g.x, 0.88) * step(0.12, g.y) * step(g.y, 0.88);
        float lit = fract(sin(dot(floor(d * 22.0), vec2(41.3, 17.7))) * 9137.0);
        c += ${Jc} * (pads * 0.9 + blocks * step(0.86, lit) * 0.9) + ${zi} * blocks * 0.06;`});J(new dn(Ne,Ne,.0016),Xe,ze.x,ze.y,ze.z);let le=J(new Nt(Ne*.92,Ne*.92),ct,ze.x,ze.y,ze.z+9e-4);for(let te=0;te<2;te++)J(new dn(Ne*.55,Ne*.85,.0012),Xe,ze.x+(te?1:-1)*Ne*.95,ze.y,ze.z);for(let te=0;te<10;te++){let we=Ne*(.15+ho(te*3.1)*.25);J(new dn(we,we*(.6+ho(te*4.3)),8e-4),Xe,(ho(te*1.3)-.5)*fe*.86,ee*.04+(ho(te*2.7)-.5)*Fe*.8,ie+6e-4)}let re=fo({color:zi,fill:.02,rim:.6,power:2,uniforms:b});for(let[te,we]of[[-Q*.36,ee*.18],[Q*.36,ee*.18],[-Q*.3,-ee*.2],[Q*.3,-ee*.2]])J(new Wi(.0045,.0045,.006,24,1,!0),re,te,we,f-.004,Math.PI/2);let L=f-.05;for(let te of[-.032,.032])J(new qi(.02,.0016,10,48),re,te,-ee*.12,L),J(new Wi(.019,.019,.012,40,1,!0),re,te,-ee*.12,L+.006,Math.PI/2);let Ke=fo({color:zi,fill:.04,rim:.45,power:1.8,uniforms:b});for(let te=0;te<2;te++)J(new Wi(.009,.009,Q*.28,24),Ke,(te?1:-1)*Q*.16,-ee*.3,ie-.012,0,0,Math.PI/2);let xe=new mt;xe.position.set(0,ee*.3,ie-.01),Me.add(xe),xe.add(new We(new qi(.011,8e-4,8,40),re));for(let te=0;te<9;te++){let we=new We(new Nt(.0085,.0028),Ke);we.rotation.z=te/9*Math.PI*2,we.position.set(Math.cos(we.rotation.z)*.0055,Math.sin(we.rotation.z)*.0055,0),we.rotation.y=.5,xe.add(we)}xe.traverse(te=>{te.frustumCulled=!1});let be=new _t({uniforms:b,vertexShader:`varying vec2 vUv; varying vec3 vW, vN;
      void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${am} varying vec2 vUv;
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
        float f = pow(1.0 - abs(dot(n, v)), 1.5);
        float pulse = pow(fract(vUv.x * 3.0 - uT * 0.55), 10.0);
        vec3 c = ${zi} * (0.08 + 0.35 * f) + ${Jc} * pulse * 2.0;
        c *= scanned() * uA;
        gl_FragColor = vec4(c, 1.0);
      }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:an});[[Mt(-Q*.36,ee*.18,f-.007),Mt(-fe*.3,ee*.1,ie)],[Mt(Q*.36,ee*.18,f-.007),Mt(fe*.3,ee*.1,ie)],[Mt(-Q*.3,-ee*.2,f-.007),Mt(-fe*.25,-ee*.12,ie)],[Mt(Q*.3,-ee*.2,f-.007),Mt(fe*.25,-ee*.12,ie)],[Mt(-.032,-ee*.12,L+.012),Mt(-Ne*1.2,ze.y-Ne,ie)],[Mt(.032,-ee*.12,L+.012),Mt(Ne*1.2,ze.y-Ne,ie)],[Mt(-Q*.16,-ee*.3,ie-.012),Mt(-fe*.1,-Fe*.4,ie)],[Mt(Q*.16,-ee*.3,ie-.012),Mt(fe*.1,-Fe*.4,ie)],[Mt(0,ee*.3,ie-.01),Mt(0,Fe*.45,ie)],[Mt(l.min.x+.01-Le,0,l.min.z+h.z*.3),Mt(-fe*.48,0,ie)],[Mt(l.max.x-.01-Le,0,l.min.z+h.z*.3),Mt(fe*.48,0,ie)]].forEach(([te,we],Ge)=>{let ht=te.clone().lerp(we,.5).add(Mt((ho(Ge*7.1)-.5)*.02,(ho(Ge*8.3)-.5)*.02,-.006)),O=new wi([te,te.clone().lerp(ht,.5).add(Mt(0,0,-.003)),ht,we]),De=new We(new Zs(O,48,Ge<9?7e-4:.0011,6,!1),be);De.frustumCulled=!1,De.renderOrder=3,Me.add(De)}),await t();let ot=-h.x*.62,je=h.x*.62;function P(te,we){s.uT.value=we,X.uK.value=1-fi($n(te,.05,.2));let Ge=$n(te,.38,.56);s.uScan.value=Ge<=0?-1:di(ot,je,uo(Ge)),a.visible=pe.visible=_.visible=Ge<1;let ht=fi($n(te,.38,.44));s.uA.value=ht,p.uA.value=ht*(1-fi($n(te,.62,.78))),b.uA.value=ht*(1-fi($n(te,.74,.9))),x.uA.value=ht*(1-fi($n(te,.86,.99))),A.visible=Me.visible=s.uA.value>.002,xe.rotation.z=we*3}let T=Mt(0,0,0),G=Mt(0,0,0),B=ze.clone().add(Mt(Le,Ve,0)),Y=Mt(0,0,0),j=H[1],_e=Mt(0,-.006,0),se=null,ae="";function He(te,we){let Ge=te?.17:.12,ht=-(j.z-Ge),O=[Mt(j.x,V,j.z-.016),Mt(g.x*.5,V,j.z-Ge)];for(let ne=1;ne<=6;ne++){let de=ne/6,D=Math.PI+(Math.PI-R)*fi(de),K=di(ht,we,fi(de))+.16*Math.sin(Math.PI*de);O.push(Mt(Math.sin(D)*K,di(V,.03,fi(de)),Math.cos(D)*K))}let De=new wi(O,!1,"centripetal");return De.arcLengthDivisions=600,De.updateArcLengths(),{c:De}}function Pe(te,we,Ge,ht){let O=ht<1,De=Math.tan(li.degToRad(Ge)/2),ne=De*ht,de=O?Math.max(.62,.1212/(ne*.96)+.0334):.44,D=`${O}|${de.toFixed(2)}`;D!==ae&&(ae=D,se=He(O,de));let K=0;if(te<.34){let Re=uo($n(te,0,.34));we.position.copy(se.c.getPointAt(Re));let Ue=fi($n(Re,.1,.8));return Y.set(di(j.x,_e.x,Ue),di(V,_e.y,Ue),di(j.z+.3,_e.z,Ue)),we.up.set(0,1,0),we.lookAt(Y),we.near=.0015,we.far=20,{dive:K}}let Te=Math.max(h.x*.62/ne,h.y*.8/De)+h.z*.5,$=O?1.45:1,he=se.c.getPointAt(1),N=he.distanceTo(_e),oe=Math.atan2(he.x-_e.x,he.z-_e.z),ue=Math.asin((he.y-_e.y)/N),Ie=fi($n(te,.38,.56));K=$n(te,.6,1);let Ze=di(N,Te*.64*$,Ie),qe=Ne*.42/De+9e-4,dt=Math.exp(di(Math.log(Ze),Math.log(qe),uo(K))),F=di(oe,-.28,Ie)*(1-uo(K)),me=di(ue,.12,Ie)*(1-uo(K));return T.copy(_e).lerp(g,Ie).lerp(B,uo($n(te,.5,.9))),G.set(Math.sin(F)*Math.cos(me),Math.sin(me),Math.cos(F)*Math.cos(me)),we.position.copy(T).addScaledVector(G,dt),we.up.set(0,1,0),we.lookAt(T),we.near=Math.max(2e-4,dt*.02),we.far=dt*20+1,{dive:K}}let ve=te=>om(.35+.3*fi($n(te,.38,.5))+.4*fi($n(te,.8,.95))),tt=te=>{let we=fi($n(te,.38,.5));return[di(.34,.7,we),di(.3,.55,we),di(.9,.42,we)]};function nt(){a.visible=pe.visible=_.visible=A.visible=Me.visible=!0}return{group:r,update:P,cameraAt:Pe,brightAt:ve,glowAt:tt,showAll:nt,die:le}}var Ef=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),A_=(i,e,t)=>Ef((i-e)/(t-e)),R_=i=>i*i*(3-2*i),Zc=(i,e,t)=>i+(e-i)*t,lm=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));async function um({canvas:i,stage:e,state:t,ui:n,words:r,quest:s,pause:o=lm}){let a=B=>performance.mark(`now:${B}`),c=performance.now(),l=()=>window.scheduler?.yield?window.scheduler.yield():new Promise(B=>setTimeout(B,0)),u=async()=>{performance.now()-c>8&&(await l(),c=performance.now())},h=new Jn({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});h.debug.checkShaderErrors=!1;let f=matchMedia("(pointer: coarse)").matches,d=Math.min(devicePixelRatio||1,f?3:2);h.setPixelRatio(d),h.toneMapping=ci,a("renderer"),await o();let g=new mn;g.background=new et(197380);let v=new Zt(40,1,.02,60),m=await sm({pause:o,coarse:f}),p=m.group;p.visible=!0,g.add(p),a("city"),await o(!0);let b=null;if(s)try{b=await cm({quest:s,renderer:h,pause:o,coarse:f}),g.add(b.group)}catch(B){console.warn("Now chapter: no X-ray \u2014",B),b=null}m.setFromDie(!!b),b||r.noHeadset(),a("xray"),await o();let x=Kc(h);x.setGlow(.55,.5,.5),x.uniforms.uVig.value=1;let y=1,A=1,E=r.Q_END,S=-1,R=!1,w={on:!1,x:0,y:0,touch:!1,go:0},_=new ce,C=(B,Y,j)=>{!j&&w.on&&(w.go+=Math.hypot(B-w.x,Y-w.y)/220),w.on=!0,w.x=B,w.y=Y,w.touch=j},V=B=>{let Y=B.touches[0];B.type==="touchstart"&&(w.go=1),Y?C(Y.clientX,Y.clientY,!0):w.on=!1};for(let B of["touchstart","touchmove","touchend","touchcancel"])window.addEventListener(B,V,{passive:!0});window.addEventListener("pointermove",B=>{B.pointerType==="mouse"&&C(B.clientX,B.clientY,!1)},{passive:!0}),document.documentElement.addEventListener("mouseleave",()=>{w.touch||(w.on=!1)});let k=0,H={t:0};function X(B=!0){let Y=H.t,j=r.clock(),_e=!!b&&j<1,se=Ef(j),ae=Ef(j-1,0,E),He=y/A<1?50:34;if(p.visible=!_e,b&&(b.group.visible=!!_e),_e)b.update(se,Y),b.cameraAt(se,v,He,y/A),x.setGlow(...b.glowAt(se));else{m.update(Math.min(ae,1),Y),m.cameraAt(ae,v,He,y/A);let Pe=b?1-R_(A_(ae,0,.1)):0;x.setGlow(Zc(.55,.7,Pe),Zc(.5,.55,Pe),Zc(.5,.42,Pe))}if(v.fov=He,v.updateProjectionMatrix(),v.updateMatrixWorld(),!_e){let Pe=w.go>=1,ve=w.on||Pe?i.getBoundingClientRect():null;ve&&_.set((w.x-ve.left)/ve.width*2-1,1-(w.y-(w.touch?34:0)-ve.top)/ve.height*2);let tt=Math.min(.1,Math.max(0,Y-k));m.canUndo(ae)?w.on&&w.touch&&(w.go+=tt/.4):w.go=0,m.wake(ae,v,ve?_:null,(w.touch?185:200)/A,Pe,tt)}if(k=Y,x.uniforms.uRew.value=_e?0:m.tintAt(ae),x.uniforms.uT.value=Y,n){let Pe=S<0?1:Math.min(.1,Math.max(0,Y-S));S=Y;let ve=_e?j:1+m.wordsAt(ae),tt=r.draw(ve,Pe);n.scrim&&(n.scrim.style.opacity=(tt*Zc(.45,.95,_e?b.brightAt(se):m.brightAt(Math.min(ve-1,1)))).toFixed(3)),n.rew&&(n.rew.style.opacity=(_e?0:m.iconAt(ae)).toFixed(3))}B&&x.render(g,v)}let q=()=>{try{let B=h.getContext(),Y=B.getExtension("WEBGL_debug_renderer_info");return String(Y?B.getParameter(Y.UNMASKED_RENDERER_WEBGL):B.getParameter(B.RENDERER))}catch{return""}},pe=f?[{samples:2,lite:0},{samples:2,lite:1},{samples:2,lite:2}]:[{samples:4},{samples:2},{samples:0}],Q=f&&window.SceneWeak?1:0,ee={level:Q,top:Q,good:0,slow:0,blocked:new Map,fails:new Map},ie=()=>pe[ee.level],Me="",Le=!0,Ve=0;function J(){y=Math.max(1,e.clientWidth),A=Math.max(1,e.clientHeight),v.aspect=y/A,m.setSize(A*d*.5),x.setSamples(ie().samples);let[B,Y,j]=Le?[4,4,1]:[y,A,d],_e=`${B}x${Y}@${j}`;_e!==Me&&(Me=_e,h.setDrawingBufferSize(B,Y,j),x.setSize(B,Y,j))}function fe(){t.visible||t.soon||Le||(clearTimeout(Ve),Le=!0,J())}function Fe(){if(clearTimeout(Ve),t.visible||t.soon){if(window.SceneIdle?.claim("now"),!Le)return;Le=!1,J(),R&&X()}else window.SceneIdle?.leaving("now")?fe():Le||(Ve=setTimeout(()=>{(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{t.visible||t.soon||Le||(Le=!0,J())})},3e3))}window.SceneIdle?.holds("now",fe);let ge=0,Xe=new ResizeObserver(()=>{clearTimeout(ge),ge=setTimeout(()=>{J(),R&&!Le&&X()},120)});await ls(h),J();let ze={best:1e3,n:0,buf:new Array(40).fill(0)};function Ne(B,Y){if(!(B>0)||B>250||(ze.best=Math.min(ze.best,Math.max(B,4)),ze.buf[ze.n++]=B,ze.n<ze.buf.length))return;ze.n=0;let j=ze.buf.slice().sort((ae,He)=>ae-He).slice(0,-3),_e=Math.max(ze.best,16.4),se=j.reduce((ae,He)=>ae+He,0)/j.length;if(ze.m=se,f){if(!(se>20&&ze.best<28&&ee.level<pe.length-1)){ee.slow=0;return}if(++ee.slow<2)return;ee.slow=0,ee.level++,m.setLite(ie().lite),window.SceneWeak=1;return}if(ee.trial){let ae=ee.trial;if(ee.trial=null,se>ae.m*.85){ee.miss=(ee.miss||0)+1,ee.hold=ee.miss>=3?1/0:Y+6e4*4**(ee.miss-1),ee.level=ae.from,ee.good=0,J();return}}if(se>20&&ee.level<pe.length-1&&Y>(ee.hold||0)){let ae=(ee.fails.get(ee.level)||0)+1;ee.fails.set(ee.level,ae),ee.blocked.set(ee.level,Y+3e4*2**(ae-1)),ee.trial={from:ee.level,m:se},ee.level++,ee.good=0,J()}else se<_e*1.05&&ee.level>ee.top?++ee.good>=3&&Y>(ee.blocked.get(ee.level-1)||0)&&(ee.level--,ee.good=0,J()):ee.good=0}let ct=0,le=0,re=0;function L(B){if(ct=0,!t.visible)return;ct=requestAnimationFrame(L);let Y=le?B-le:0,j=Math.min(.05,Y/1e3);le=B,H.t+=j,R&&!document.hidden&&Ne(Y,B);let _e=ie().lite!==2||B-re>30;_e&&(re=B),X(_e)}function Ke(){!ct&&t.visible&&(le=0,ct=requestAnimationFrame(L))}let xe=new on(1,1),be=!!h.extensions.get("KHR_parallel_shader_compile"),ye=(B,Y,j=!1,_e=null)=>{let se=j?null:xe;if(!be)return Rc(h,{objects:B,camera:Y,lights:_e,target:se,gap:()=>window.SceneIdle?.pauseUntil?window.SceneIdle.pauseUntil(()=>t.visible,80,160):lm()});h.setRenderTarget(se);try{return h.compileAsync(B,Y,_e)}finally{h.setRenderTarget(null)}},ot=new Nt(2,2),je=B=>{let Y=new mt;for(let[j,_e]of x.programs())_e===B&&Y.add(new We(ot,j));return Y};m.showAll(),m.update(.45,0),m.showAll(),m.cameraAt(.45,v,34,y/A),v.updateProjectionMatrix(),v.updateMatrixWorld(),b&&b.showAll();let P=[["city",()=>ye(p,v,!1,g)],...b?[["xray",()=>ye(b.group,v)]]:[],["post",()=>ye(je(!1),v).then(()=>ye(je(!0),v,!0))]],T=[];for(let[B,Y]of P){let j=Y().then(()=>a(`compiled-${B}`));t.visible?T.push(j):await j,await o()}await Promise.all(T);for(let B of h.info.programs.slice())B.getUniforms(),await u();a("first-use");let G=new Set;g.traverse(B=>{for(let Y of B.material?Array.isArray(B.material)?B.material:[B.material]:[])for(let j of[...Object.values(Y),...Object.values(Y.uniforms||{}).map(_e=>_e&&_e.value)])j&&j.isTexture&&!j.isRenderTargetTexture&&G.add(j)});for(let B of G)h.initTexture(B),await u();a("textures"),await o(!0);for(let B of new Set(pe.slice(ee.top,ee.top+1).map(Y=>Y.samples)))x.setSamples(B),x.render(g,v),await ls(h),await o();return x.setSamples(ie().samples),m.setLite(ie().lite||0),Fe(),Xe.observe(e),X(),a("ready"),R=!0,{wake:Ke,fit:Fe,render:X,renderer:h,view:H,stats:()=>({frameMs:ze.m,dpr:d,level:ee.level,samples:ie().samples,gpu:q(),programs:h.info.programs.length})}}var hm=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),wn=(i,e,t)=>new I(i,e,t),po=Math.PI,_r=[[0,wn(.02,-.3,-.36),.35,.5],[.24,wn(0,-.045,-.29),.18,.32],[.4,wn(0,-.042,-.28),.14,.18],[.62,wn(0,-.04,-.25),-.05,po*.62],[.78,wn(0,-.02,-.15),-.12,po],[.95,wn(0,-.003,-.075),-.02,po],[1,wn(0,0,-.068),0,po]];async function fm({canvas:i,quest:e,pause:t=()=>Promise.resolve()}){let n=new Jn({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.setClearColor(0,0),n.toneMapping=ci,n.toneMappingExposure=.8,n.outputColorSpace=Wt,n.localClippingEnabled=!0;let r=new mn,s=new Zt(50,16/9,.005,20);{let k=new Kn(n);r.environment=k.fromScene(new jr,.04).texture,k.dispose()}r.environmentIntensity=.22,await t();let o=new qn(11128831,2.4);o.position.set(-.5,.5,-1.2);let a=new qn(11128831,1.5);a.position.set(.6,.6,-1.2);let c=new qn(14674175,.9);c.position.set(-.4,1,.7);let l=new ji(10465480,263430,.12);r.add(o,a,c,l);let u=await new Promise((k,H)=>new Qi().parse(lo(e),"",k,H));await t();let h=u.scene,f=new hn().setFromObject(h),d=wn(0,-.03,.075);h.position.sub(f.getCenter(wn(0,0,0))).sub(d);let g=new mt;g.add(h);let v=new mt;v.add(g),r.add(v);let m=[new Nn,new Nn,new Nn,new Nn],p=[[wn(0,0,1),wn(0,0,-.08)],[wn(0,-1,0),wn(0,.05,0)],[wn(1,0,0),wn(-.09,0,0)],[wn(-1,0,0),wn(.09,0,0)]];h.traverse(k=>{if(k.isMesh)for(let H of[].concat(k.material))H.clippingPlanes=m,H.side=jt});let b=wn(0,0,0),x=wn(0,0,0);function y(){v.updateMatrixWorld(!0),p.forEach(([k,H],X)=>m[X].setFromNormalAndCoplanarPoint(b.copy(k).transformDirection(g.matrixWorld),x.copy(H).applyMatrix4(g.matrixWorld)))}let A=_r.map(k=>k[0]),E=new wi(_r.map(k=>k[1]),!1,"centripetal"),S=_r.length,R=k=>k*k*(3-2*k),w=1;function _(k,H,X){let q=Math.max(1,k),pe=Math.max(1,H);n.setPixelRatio(Math.min(X,2)),n.setSize(q,pe,!1),s.aspect=q/pe;let Q=2*Math.atan(Math.tan(50/2*po/180)*(16/9));s.fov=s.aspect>=16/9?50:Math.min(100,2*Math.atan(Math.tan(Q/2)/s.aspect)*180/po),s.updateProjectionMatrix(),w=s.aspect<1?.7:1}y(),await n.compileAsync(r,s),await t();let C=wn(0,0,0);function V(k){let H=hm(k),X=0;for(;X<S-2&&H>A[X+1];)X++;let q=R(hm((H-A[X])/(A[X+1]-A[X])));E.getPoint((X+q)/(S-1),C),v.position.set(C.x,C.y*(.6+.4*w),C.z*w),v.rotation.set(_r[X][2]+(_r[X+1][2]-_r[X][2])*q,0,.04*(1-H)),g.rotation.y=_r[X][3]+(_r[X+1][3]-_r[X][3])*q,y(),n.render(r,s)}return{render:V,resize:_}}var fn=new Hi,Qc=new I,dm=new ce,pm=new ce,mm=new ce,aa=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,s=new Float32Array(r);for(let c=0;c<r;c++){let l=1,u=3*c,h=3*c+1,f=3*c+2;e&&(u=e.getX(u),h=e.getX(h),f=e.getX(f)),n&&(l=n.getX(u)+n.getX(h)+n.getX(f)),fn.a.fromBufferAttribute(t,u),fn.b.fromBufferAttribute(t,h),fn.c.fromBufferAttribute(t,f),l*=fn.getArea(),s[c]=l}let o=new Float32Array(r),a=0;for(let c=0;c<r;c++)a+=s[c],o[c]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let s=this.sampleFaceIndex();return this.sampleFace(s,e,t,n,r)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,r=t.length-1,s=-1;for(;n<=r;){let o=Math.ceil((n+r)/2);if(o===0||t[o-1]<=e&&t[o]>e){s=o;break}else e<t[o]?r=o-1:n=o+1}return s}sampleFace(e,t,n,r,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let c=this.indexAttribute,l=e*3,u=e*3+1,h=e*3+2;return c&&(l=c.getX(l),u=c.getX(u),h=c.getX(h)),fn.a.fromBufferAttribute(this.positionAttribute,l),fn.b.fromBufferAttribute(this.positionAttribute,u),fn.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(fn.a,o).addScaledVector(fn.b,a).addScaledVector(fn.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(fn.a.fromBufferAttribute(this.normalAttribute,l),fn.b.fromBufferAttribute(this.normalAttribute,u),fn.c.fromBufferAttribute(this.normalAttribute,h),n.set(0,0,0).addScaledVector(fn.a,o).addScaledVector(fn.b,a).addScaledVector(fn.c,1-(o+a)).normalize()):fn.getNormal(n)),r!==void 0&&this.colorAttribute!==void 0&&(fn.a.fromBufferAttribute(this.colorAttribute,l),fn.b.fromBufferAttribute(this.colorAttribute,u),fn.c.fromBufferAttribute(this.colorAttribute,h),Qc.set(0,0,0).addScaledVector(fn.a,o).addScaledVector(fn.b,a).addScaledVector(fn.c,1-(o+a)),r.r=Qc.x,r.g=Qc.y,r.b=Qc.z),s!==void 0&&this.uvAttribute!==void 0&&(dm.fromBufferAttribute(this.uvAttribute,l),pm.fromBufferAttribute(this.uvAttribute,u),mm.fromBufferAttribute(this.uvAttribute,h),s.set(0,0).addScaledVector(dm,o).addScaledVector(pm,a).addScaledVector(mm,1-(o+a))),this}};var Tf=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vn=(i,e,t)=>Tf((i-e)/(t-e)),In=i=>i*i*(3-2*i),Sf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Ri=(i,e,t)=>i+(e-i)*t,pi=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},$t=(i,e,t)=>new I(i,e,t);function gm(i,e,t){let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t}async function vm(i){let e={};try{return await C_(i,e)}catch(t){let n=e.renderer;throw n&&(e.post?.dispose?.(),n.dispose(),n.forceContextLoss()),t}}async function C_({canvas:i,quest:e,pause:t=()=>Promise.resolve(),mark:n=()=>{}},r){let s=matchMedia("(pointer: coarse)").matches,o=r.renderer=new Jn({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});o.debug.checkShaderErrors=!1;let a=Math.min(devicePixelRatio||1,3);o.toneMapping=ci;let c=(()=>{try{let $=o.getContext(),he=$.getExtension("WEBGL_debug_renderer_info");return String(he?$.getParameter(he.UNMASKED_RENDERER_WEBGL):$.getParameter($.RENDERER))}catch{return""}})(),l=/intel|iris|uhd|hd graphics|swiftshader|llvmpipe|basic render/i.test(c)&&!/nvidia|geforce|quadro|radeon (rx|pro)/i.test(c),u=s||l?2:4,h=u>2?2:0,f=!!window.SceneWeak,d=new Kn(o),g=d.fromScene(new jr,.04).texture;d.dispose();let v=o.capabilities.getMaxAnisotropy();n("env");let m=24,p=new mn;p.background=new et(197380);let b=new Zt(40,1,.005,30),x=new mt;p.add(x);let y=await e;await t();let A=await new Promise(($,he)=>new Qi().parse(lo(y),"",N=>$(N.scene),he));n("parsed"),await t(),A.updateMatrixWorld(!0);let E=[],S={uF:{value:10},uAx:{value:$t(.86,-.36,.36).normalize()},uW:{value:.05},uCut:{value:10},uCutL:{value:-10},uHsInv:{value:new Et}},R=`
    float sweepN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      float h000 = fract(sin(dot(i, vec3(12.99, 78.23, 37.72))) * 43758.55), h100 = fract(sin(dot(i + vec3(1,0,0), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h010 = fract(sin(dot(i + vec3(0,1,0), vec3(12.99, 78.23, 37.72))) * 43758.55), h110 = fract(sin(dot(i + vec3(1,1,0), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h001 = fract(sin(dot(i + vec3(0,0,1), vec3(12.99, 78.23, 37.72))) * 43758.55), h101 = fract(sin(dot(i + vec3(1,0,1), vec3(12.99, 78.23, 37.72))) * 43758.55);
      float h011 = fract(sin(dot(i + vec3(0,1,1), vec3(12.99, 78.23, 37.72))) * 43758.55), h111 = fract(sin(dot(i + vec3(1,1,1), vec3(12.99, 78.23, 37.72))) * 43758.55);
      return mix(mix(mix(h000, h100, f.x), mix(h010, h110, f.x), f.y), mix(mix(h001, h101, f.x), mix(h011, h111, f.x), f.y), f.z); }
    // > 0 behind the seam (revealed), < 0 ahead of it, in units of the seam's width
    // (its unevenness is worked out only where the seam is: anywhere else it changes nothing, and
    // at every point of the headset it was most of what a budget phone had to do)
    float sweepAt(vec3 w) {
      float s = (uSwF - dot(w, uSwAx)) / uSwW;
      if (abs(s) < 6.0) s += (sweepN(w * 40.0) - 0.5) * 0.3;
      return s;
    }`,w=new Set;A.traverse($=>{if($.isMesh){E.push($),w.has($.material)||(w.add($.material),$.material.onBeforeCompile=he=>{he.uniforms.uSwF=S.uF,he.uniforms.uSwAx=S.uAx,he.uniforms.uSwW=S.uW,he.uniforms.uCut=S.uCut,he.uniforms.uCutL=S.uCutL,he.uniforms.uHsInv=S.uHsInv,he.vertexShader=he.vertexShader.replace("void main() {",`varying vec3 vSwW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vSwW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),he.fragmentShader=he.fragmentShader.replace("void main() {",`uniform float uSwF, uSwW, uCut, uCutL; uniform vec3 uSwAx; uniform mat4 uHsInv; varying vec3 vSwW;
          ${R}
          void main() {
            float swS = sweepAt(vSwW);
            float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            // a soft band, not a line: across it the surface comes in as a fine grain of light
            if (grain > clamp(swS * 0.5 + 0.5, 0.0, 1.0)) discard;
            // and as you come in to put it on, the back of the strap (towards you) goes back to light
            // (and before that, from the moment you ask, the strap goes to light from its back
            // forward, along both sides at once, in the headset's own frame, where you see it go)
            float cutW = (uCut - vSwW.z) / 0.022, cutL = ((uHsInv * vec4(vSwW, 1.0)).z - uCutL) / 0.022;
            if (abs(min(cutW, cutL)) < 6.0) { float cutN = (sweepN(vSwW * 50.0) - 0.5) * 0.012 / 0.022; cutW += cutN; cutL += cutN; }
            float cutS = min(cutW, cutL);
            if (grain > clamp(cutS * 0.5 + 0.5, 0.0, 1.0)) discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
            gl_FragColor.rgb += vec3(1.0, 0.84, 0.62) * 0.22 * exp(-max(swS + 1.0, 0.0) * 1.2) * step(-9.0, -uSwF);
            gl_FragColor.rgb += vec3(1.0, 0.8, 0.52) * 0.7 * max(exp(-max(cutW + 1.0, 0.0) * 1.1) * step(-9.0, -uCut), exp(-max(cutL + 1.0, 0.0) * 1.1) * step(-9.0, uCutL));`)},$.material.customProgramCacheKey=()=>"opening-sweep"),$.material.envMap=g,$.material.envMapIntensity=.12,$.material.roughness!==void 0&&($.material.roughness=Math.max($.material.roughness,.42));for(let he of["map","normalMap","roughnessMap","aoMap"])$.material[he]&&($.material[he].anisotropy=f?Math.min(2,v):v)}});let _=new hn;{let $=-1e9,he=[];for(let N of E){let oe=N.geometry.attributes.position;for(let ue=0;ue<oe.count;ue++){let Ie=$t(0,0,0).fromBufferAttribute(oe,ue).applyMatrix4(N.matrixWorld);he.push(Ie),$=Math.max($,Ie.z)}}for(let N of he)N.z>$-.075&&_.expandByPoint(N)}let C=_.getCenter($t(0,0,0));A.position.sub(C),x.add(A),x.updateMatrixWorld(!0),_.translate(C.clone().negate());let V=new hn().setFromObject(A),k=new Yi;function H($,he,N){k.set($t($,he,N?1:-1),$t(0,0,N?-1:1));let oe=k.intersectObjects(E,!1).map(ue=>ue.point);return N?oe[0]:oe.filter(ue=>ue.z>_.min.z-.03)[0]}n("centred");let X=-.022,q=.02,pe=[-.032,.032].map($=>H($,X,!1)||$t($,X,-.01)),Q=new Sn({color:461068,roughness:.1,metalness:0,envMap:g,envMapIntensity:.7});Q.onBeforeCompile=E[0].material.onBeforeCompile,Q.customProgramCacheKey=()=>"opening-sweep";for(let $ of pe){let he=new We(new fr(q,64),Q);he.position.copy($).add($t(0,0,-.004)),he.rotation.y=Math.PI,x.add(he)}let ee=($,he=256,N=256)=>{let oe=document.createElement("canvas");oe.width=he,oe.height=N,$(oe.getContext("2d"),he,N);let ue=new Zn(oe);return ue.colorSpace=Wt,ue},ie=$=>(he,N,oe)=>{let ue=he.createRadialGradient(N/2,oe/2,0,N/2,oe/2,N/2);$.forEach(([Ie,Ze])=>ue.addColorStop(Ie,Ze)),he.fillStyle=ue,he.fillRect(0,0,N,oe)},Me=new Sn({color:1776671,roughness:.72,metalness:0,alphaMap:ee(ie([[0,"#fff"],[.45,"#bbb"],[1,"#000"]])),transparent:!0}),Le=new We(new fr(1.8,96),Me);Le.rotation.x=-Math.PI/2,Le.position.y=-.16,p.add(Le);let Ve=new We(new Nt(.42,.42),new Ht({map:ee(ie([[0,"rgba(0,0,0,.75)"],[.45,"rgba(0,0,0,.35)"],[1,"rgba(0,0,0,0)"]])),transparent:!0,depthWrite:!1}));Ve.rotation.x=-Math.PI/2,Ve.position.set(0,-.159,-.04),Ve.scale.set(1,1.25,1),p.add(Ve);let J={uA:{value:0}},fe=new We(new Xi(4,48,24),new _t({side:rn,depthWrite:!1,uniforms:J,vertexShader:"varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec3 vD;
      void main() {
        float h = vD.y;
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), (1.0 - smoothstep(-0.05, 0.75, h)) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * (1.0 - smoothstep(0.05, 0.7, h));
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));fe.renderOrder=-1,p.add(fe);let Fe=new Br(16773602,0,4,.55,1,1.4);p.add(Fe,Fe.target),Fe.target.position.set(0,-.02,0);let ge=($,he)=>{let N=new qn($,0);return N.position.copy(he),N.target.position.set(0,.02,0),p.add(N,N.target),N},Xe=ge(16777215,$t(.05,.62,.42)),ze=ge(14411519,$t(-.55,.25,-.45)),Ne=ge(14411519,$t(.55,.25,-.45)),ct=new ji(14673648,1446927,0);p.add(ct);let le=s?26e3:46e3,re=new _t({uniforms:{uForm:{value:0},uFade:{value:0},uIn:{value:0},uT:{value:0},uH:{value:500},uRing:{value:1},uYaw:{value:0},uSwF:S.uF,uSwAx:S.uAx,uSwW:S.uW},transparent:!0,depthWrite:!1,blending:an,vertexShader:`attribute float aD, aR; attribute vec3 aS, aN;
      uniform float uForm, uFade, uIn, uT, uH, uRing, uYaw, uSwF, uSwW; uniform vec3 uSwAx; varying float vA; varying vec3 vC;
      ${ra}
      ${R}
      void main() {
        // each point travels for 60% of the formation, eased in and out (no sudden starts)
        float k = clamp((uForm - aD * 0.4) / 0.6, 0.0, 1.0);
        float e = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
        // From its place on the slowly turning ring it glides in towards where it lands, and the
        // whole inflow turns as one, a soft vortex unwinding as it settles: every point the same
        // way round, every path a smooth curve.
        float a0 = aS.x + uT * (0.06 + 0.02 * aR);
        float R = aS.y * uRing;
        // Worked out level with the room (the headset itself turns as it forms), about the
        // headset's centre: the ring, tipped so you look down onto it; where it lands; and on the
        // way a gentle swirl, the same way round for every point, gone at both ends.
        vec3 c = vec3(${V.getCenter($t(0,0,0)).x.toFixed(4)}, 0.0, ${V.getCenter($t(0,0,0)).z.toFixed(4)});
        float cy = cos(uYaw), sy = sin(uYaw);
        vec3 l = position - c;
        vec3 land = vec3(l.x * cy + l.z * sy, position.y, -l.x * sy + l.z * cy);
        vec3 ring = vec3(cos(a0) * R, aS.z - sin(a0) * R * 0.42, sin(a0) * R);
        vec3 q = mix(ring, land, e);
        float spin = 2.4 * e * (1.0 - e) * (1.0 - e);
        float cs = cos(spin), sn = sin(spin);
        q = vec3(q.x * cs + q.z * sn, q.y, -q.x * sn + q.z * cs);
        vec3 p = c + vec3(q.x * cy - q.z * sy, q.y, q.x * sy + q.z * cy);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        mv.xyz *= mix(1.0, 0.994, e);
        gl_Position = projectionMatrix * mv;
        vec3 n = normalize(normalMatrix * aN), v = normalize(-mv.xyz);
        float edge = pow(clamp(1.0 - abs(dot(n, v)), 0.0, 1.0), 2.2);
        // a soft brightening as it settles, rising over its last stretch and fading after
        float settle = smoothstep(0.8, 1.0, k) * exp(-max(uForm - (aD * 0.4 + 0.6), 0.0) * 9.0);
        // the shimmer is slow and slight: light, not static
        float glint = smoothstep(0.96, 0.985, aR) * (0.55 + 0.45 * sin(uT * 0.9 + aR * 90.0));
        float tw = 0.92 + 0.08 * sin(uT * 1.3 + aR * 40.0);
        // dust on the ring is a little larger and softer (no pixel-sized specks crawling as it turns)
        float size = (0.00045 + 0.0004 * fract(aR * 7.31) + 0.00025 * settle + 0.0008 * (1.0 - e)) * projectionMatrix[1][1] * uH / -mv.z;
        float on = mix(0.17 + 0.2 * fract(aR * 3.7), 0.2 + 0.95 * edge + 0.6 * glint, e) + 0.35 * settle;
        // the seam: a point brightens and warms as it nears it, and is gone once it is behind it
        float sw = sweepAt((modelMatrix * vec4(p, 1.0)).xyz);
        float ahead = 1.0 - smoothstep(-0.6, 1.2, sw), near = exp(-sw * sw * 0.5);
        vA = uFade * uIn * smoothstep(0.0, 0.5, uIn * 1.4 - aR * 0.4) * (on + 0.35 * near) * ahead * tw * softPoint(size, min(size * 0.4, 0.42));
        vC = mix(vec3(1.0, 0.8, 0.52), mix(vec3(0.62, 0.76, 1.0), vec3(0.95, 0.97, 1.0), clamp(edge + settle + glint, 0.0, 1.0)), e);
        vC = mix(vC, vec3(1.0, 0.86, 0.66), near * 0.6);
      }`,fragmentShader:`varying float vA; varying vec3 vC;
      ${sa}
      void main() {
        float a = vA * softPointA();
        if (a < 0.002) discard;
        gl_FragColor = vec4(vC * a, 1.0);
      }`}),L=await(async()=>{let $=new Float32Array(le*3),he=new Float32Array(le*3),N=new Float32Array(le*3),oe=new Float32Array(le),ue=new Float32Array(le),Ie=E.map(Oe=>{let it=new aa(Oe).build(),rt=Oe.matrixWorld.getMaxScaleOnAxis();return{m:Oe,s:it,nm:new Ct().getNormalMatrix(Oe.matrixWorld),area:it.distribution[it.distribution.length-1]*rt*rt}});await t();let Ze=Ie.reduce((Oe,it)=>Oe+it.area,0),qe=$t(0,0,0),dt=$t(0,0,0),F=$t(0,0,0),me=V.getCenter($t(0,0,0)),Re=0,Ue=performance.now();for(let Oe of Ie){let it=Oe===Ie[Ie.length-1]?le-Re:Math.round(le*Oe.area/Ze);for(let rt=0;rt<it&&Re<le;rt++,Re++){for(let U=0;U<8&&(Oe.s.sample(qe,dt),qe.applyMatrix4(Oe.m.matrixWorld),dt.applyMatrix3(Oe.nm).normalize(),!(dt.dot(F.subVectors(qe,me))>0));U++);$.set([qe.x,qe.y,qe.z],Re*3),N.set([dt.x,dt.y,dt.z],Re*3);let Ye=pi(Re);ue[Re]=Ye;let M=.1+.04*Math.sqrt(pi(Re+7));he.set([pi(Re+3)*Math.PI*2,M,me.y-.02+(pi(Re+13)-.5)*.02],Re*3),oe[Re]=Tf(.65*(M-.1)/.04+.35*pi(Re+17)),performance.now()-Ue>m&&(await t(),Ue=performance.now())}}let Se=new Rt;Se.setAttribute("position",new xt($,3)),Se.setAttribute("aS",new xt(he,3)),Se.setAttribute("aN",new xt(N,3)),Se.setAttribute("aD",new xt(oe,1)),Se.setAttribute("aR",new xt(ue,1));let ke=new On(Se,re);return ke.frustumCulled=!1,ke.renderOrder=3,ke})();x.add(L),n("points");let Ke={uA:{value:0}},xe=new We(new Nt(2,2),new _t({uniforms:Ke,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uA; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uA); }"}));xe.frustumCulled=!1,xe.renderOrder=20,xe.visible=!1,p.add(xe);let be=s?1600:2800,ye={uA:{value:0},uRun:{value:0},uT:{value:0},uH:re.uniforms.uH,uAsp:{value:1},uLA:{value:new I(0,0,1)},uLB:{value:new I(0,0,1)},uHalf:{value:new ce(1,1)},uOpen:{value:0},uRush:{value:0}},ot=(()=>{let $=new Float32Array(be*4);for(let oe=0;oe<be;oe++)$.set([pi(oe+101)*Math.PI*2,.18+.82*Math.sqrt(pi(oe+211)),pi(oe+307),pi(oe+409)],oe*4);let he=new Rt;he.setAttribute("position",new xt(new Float32Array(be*3),3)),he.setAttribute("aF",new xt($,4));let N=new On(he,new _t({uniforms:ye,transparent:!0,depthTest:!1,depthWrite:!1,blending:an,vertexShader:`attribute vec4 aF; uniform float uA, uRun, uT, uH, uAsp, uOpen, uRush; uniform vec3 uLA, uLB; uniform vec2 uHalf; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        ${ra}
        void main() {
          // each point travels down a long tunnel towards you, wrapping round to the far end
          float L = 2.4, z = -0.06 - L * (1.0 - fract(aF.z + uRun * (0.6 + 0.5 * aF.w)));
          float ang = aF.x + uT * 0.04 * (aF.w - 0.5);
          float R = (0.09 + 0.07 * aF.y) * mix(1.0, uAsp, 0.35);
          vec3 p = vec3(cos(ang) * R, sin(ang) * R * 0.78, z);   // a little flattened, like the ring the name forms from
          gl_Position = projectionMatrix * vec4(p, 1.0);
          // Seen through the lenses first: the stream, made small, sits inside each lens's glass
          // (most of the points in the lens the camera goes through, the rest in the other), and
          // as the camera goes through that lens it opens out to the whole picture.
          float A = step(aF.w, 0.7);
          vec3 Ln = mix(uLB, uLA, A);
          vec2 px = gl_Position.xy / gl_Position.w * uHalf;
          // (never magnified past its own scale, even with the lens wider than the screen: the
          // stream keeps one size all the way through, so it flows on into the name unchanged)
          float sc = min(Ln.z / (uHalf.y * 0.9), 1.0);
          float open = uOpen * A;
          vec2 at = mix(Ln.xy + px * sc, px, open);
          float inside = 1.0 - smoothstep(Ln.z * 0.86, Ln.z * 0.98, length(at - Ln.xy));
          gl_Position.xy = at / uHalf * gl_Position.w;
          // out of the dark far away, gone just before it reaches you
          float life = smoothstep(-L, -L * 0.55, z) * (1.0 - smoothstep(-0.35, -0.08, z));
          float size = (0.0028 + 0.0028 * aF.w) * projectionMatrix[1][1] * uH / -z * mix(clamp(sc, 0.4, 1.0), 1.0, open);
          size *= 1.0 + 0.6 * uRush;
          // Each is a flake of dust: a tiny flat mirror tumbling as it flies, lit a little whichever
          // way it faces and flashing only as its face turns between the light and you, as dust in
          // a beam of light does (the name's dust, js/hero-flow.js, is lit the same way)
          float azL = 0.6 + uT * 0.06;
          vec3 lightL = normalize(vec3(cos(azL) * 0.8, sin(azL) * 0.5 + 0.55, 0.75));
          float tumbleL = uT * 1.4 * (0.6 + 0.8 * fract(aF.y * 9.1));
          float thL = aF.x * 6.2832 + tumbleL;
          float phL = aF.w * 6.2832 + tumbleL * 0.73 * (fract(aF.z * 3.3) > 0.5 ? 1.0 : -1.0);
          vec3 normalL = vec3(sin(thL) * cos(phL), sin(thL) * sin(phL), cos(thL));
          float glintL = pow(abs(dot(normalL, normalize(lightL + vec3(0.0, 0.0, 1.0)))), 40.0);
          float diffuseL = abs(dot(normalL, lightL));
          float shineL = 0.2 + 0.8 * diffuseL * diffuseL + 3.6 * glintL;
          // crisp: its own edge, antialiased to the pixel (one finer than a pixel is a pixel, dimmer);
          // a speck is never more than a pixel or two across: a larger one is a near one, out of
          // focus, its light spread wider and fainter, never a big hard disc
          float coreR = min(0.3 * min(size, 9.0), 1.2);
          float spreadR = sqrt(max(0.09 * min(size, 9.0) * min(size, 9.0) - coreR * coreR, 0.0));
          vR = max(sqrt(coreR * coreR + spreadR * spreadR), 0.5);
          vE = 1.0 + 0.6 * spreadR;
          gl_PointSize = 2.0 * vR + 2.0 + spreadR;
          vA = 1.3 * (1.0 + 0.5 * uRush) * uA * life * mix(inside, 1.0, uOpen) * (1.0 - uOpen * (1.0 - A)) * shineL
            * min(1.0, coreR * coreR * 4.0) * pow(coreR / vR, 1.6);
          vC = mix(vec3(1.0, 0.76, 0.48), vec3(1.0, 0.9, 0.75), step(0.85, aF.w));   // the same warm gold as the name's dust
          vC = mix(vC, vec3(1.0, 0.96, 0.9), clamp(glintL * 0.7, 0.0, 1.0));
        }`,fragmentShader:`varying float vA; varying vec3 vC; ${sa}
        varying float vR, vE;
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return N.frustumCulled=!1,N.renderOrder=21,N.visible=!1,N})();p.add(ot);let je=.42,P=0,T=$=>{let he=vn($,P,.38);return Ri(-.226,-.095,1-(1-he)*(1-he))},G={z:-.1,a:V.max.x,b:-.1-V.min.z,end:1.66},B=s?5e3:6500,Y={uD:{value:0},uT:{value:0},uH:re.uniforms.uH,uA:{value:0}},j=await(async()=>{let $=new Float32Array(B*3),he=new Float32Array(B*4),N=new Float32Array(B*3),oe=new Float32Array(B*2),ue=new aa(E[0]).build();await t();let Ie=$t(0,0,0),Ze=ke=>Ri(.25,.095,In(vn(ke,.06,.38))),qe=ke=>gm(je,Math.PI,In(vn(ke,0,.36))),dt=(ke,Oe)=>{for(let it=P+.002;it<=.4;it+=.002){let rt=qe(it);if(Oe<T(it)||-Math.sin(rt)*ke+Math.cos(rt)*Oe>Ze(it))return it}return-1},F=0,me=0,Re=performance.now();for(;F<B&&me<B*40;){me++,ue.sample(Ie),Ie.applyMatrix4(E[0].matrixWorld);let ke=Ie.x/G.a,Oe=(Ie.z-G.z)/G.b,it=Math.hypot(ke,Oe),rt=it<.86;if(rt&&Ie.y<.03||Ie.z>-.098)continue;let Ye=dt(Ie.x,Ie.z);if(Ye<0)continue;let M=pi(F+901),U=pi(F+977),W=pi(F+1031),Z=pi(F+1103),z=Math.atan2(ke,Oe),Ce=pe[Ie.x<0?0:1],Be=U*Math.PI*2,at=q*.78*Math.sqrt(W),Ae=Math.max(Ye+.13,.47+.16*M);$.set([Ie.x,Ie.y,Ie.z],F*3),he.set([z,it-.06,Ye,Ae],F*4),N.set([Ce.x+Math.cos(Be)*at,Ce.y+Math.sin(Be)*at,Ce.z-.005],F*3),oe.set([Z,rt?1:0],F*2),F++,performance.now()-Re>m&&(await t(),Re=performance.now())}let Ue=new Rt;Ue.setAttribute("position",new xt($.subarray(0,F*3),3)),Ue.setAttribute("aJ",new xt(he.subarray(0,F*4),4)),Ue.setAttribute("aT",new xt(N.subarray(0,F*3),3)),Ue.setAttribute("aK",new xt(oe.subarray(0,F*2),2));let Se=new On(Ue,new _t({uniforms:Y,transparent:!0,depthWrite:!1,blending:an,vertexShader:`attribute vec4 aJ; attribute vec3 aT; attribute vec2 aK;
        uniform float uD, uT, uH, uA; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        const float ZH = ${G.z.toFixed(4)}, EA = ${G.a.toFixed(4)}, EB = ${G.b.toFixed(4)}, PE = ${G.end.toFixed(3)};
        // the band runs a little lower as it nears the headset
        float band(float a) { return 0.016 * smoothstep(1.31, 2.36, abs(a)); }
        vec3 rail(float a, float r, float y) { return vec3(EA * r * sin(a), y, ZH + EB * r * cos(a)); }
        float top(float z) { return 0.098 - 5.5 * (z + 0.125) * (z + 0.125); }
        void main() {
          float tau = clamp((uD - aJ.z) / (aJ.w - aJ.z), 0.0, 1.0);
          // under way from the moment it comes off (never from a standstill), easing into the glass
          float u = mix(tau, tau * tau * (3.0 - 2.0 * tau), 0.75);
          vec3 p, A, tA; float u1;
          if (aK.y < 0.5) {
          // (dust from the strap's front, past where the others leave it, sets off from where it is)
          float side = sign(aJ.x), psiS = aJ.x, psiE = side * min(PE, abs(psiS));
          float rhoS = length(vec2(position.x / EA, (position.z - ZH) / EB));
          float L1 = abs(psiS - psiE) * 0.105, L2 = 0.1; u1 = L1 / (L1 + L2);
          float rhoA = mix(rhoS, aJ.y, clamp(L1 / 0.03, 0.0, 1.0));
          float yA = position.y + band(psiE) - band(psiS);
          A = rail(psiE, rhoA, yA);
          // along the strap, then in over the facial interface to the lens: one path, one even pace
          // (leaving the strap the way it was going: forward along it, a little inward)
          tA = normalize(vec3(-side * EA * cos(psiE), 0.0, EB * sin(abs(psiE))));
          if (u < u1) {
            float w = u / u1;
            float a = mix(psiS, psiE, w);
            p = rail(a, mix(rhoS, rhoA, smoothstep(0.0, 0.3, w)), position.y + band(a) - band(psiS));
          }
          } else {
          // the strap over the top: an arch (highest a little behind the middle of the head),
          // narrowing as it comes forward; the dust runs forward along its underside, then down
          // over the facial interface, as the dust from the sides comes in round it
          float zJ = -0.075, yS = top(position.z), drop = -0.006;
          float L1 = max(zJ - position.z, 0.0) * 1.1, L2 = 0.13; u1 = L1 / (L1 + L2);
          A = vec3(position.x * 0.3, top(zJ) + position.y - yS + drop, zJ);
          tA = normalize(vec3(0.0, -11.0 * (zJ + 0.125), 1.0));
          if (u < u1) {
            float w = u / u1, z = mix(position.z, zJ, w);
            p = vec3(position.x * mix(1.0, 0.3, w), top(z) + position.y - yS + drop * smoothstep(0.0, 0.3, w), z);
          }
          }
          if (u >= u1) {
            float w = (u - u1) / (1.0 - u1), iw = 1.0 - w;
            vec3 c1 = A + tA * 0.03, c2 = aT + vec3(0.0, 0.0, -0.055);
            p = iw * iw * iw * A + 3.0 * iw * iw * w * c1 + 3.0 * iw * w * w * c2 + w * w * w * aT;
          }
          // air in it: it drifts as it goes, settled at both ends; flakes near each other drift
          // together (a slow swirl through the cloud, as smoke turns), each with a little of its own
          float k = aK.x * 40.0, env = sin(3.14159 * u);
          vec3 q = p * 70.0 + vec3(uT * 0.5, uT * 0.37, -uT * 0.43);
          vec3 swirl = vec3(sin(q.y + 1.7 * sin(q.z)), sin(q.z + 1.3 * sin(q.x)), sin(q.x + 1.9 * sin(q.y)));
          p += (swirl * 0.0045 + vec3(sin(k + u * 9.0), 0.6 * sin(k * 1.7 + u * 7.0), cos(k * 2.3 + u * 8.0)) * 0.0018) * env;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float size = min((0.00018 + 0.00014 * fract(aK.x * 7.31)) * projectionMatrix[1][1] * uH / -mv.z, 9.0);
          // lit as the stream's dust is: a flake tumbling in the light, flashing as it turns
          float azL = 0.6 + uT * 0.06;
          vec3 lightL = normalize(vec3(cos(azL) * 0.8, sin(azL) * 0.5 + 0.55, 0.75));
          float tumbleL = (uT * 1.4 + 6.0 * u) * (0.6 + 0.8 * fract(aK.x * 9.1));
          float thL = aK.x * 37.7 + tumbleL;
          float phL = fract(aK.x * 5.3) * 6.2832 + tumbleL * 0.73 * (fract(aK.x * 3.3) > 0.5 ? 1.0 : -1.0);
          vec3 normalL = vec3(sin(thL) * cos(phL), sin(thL) * sin(phL), cos(thL));
          float glintL = pow(abs(dot(normalL, normalize(lightL + vec3(0.0, 0.0, 1.0)))), 40.0);
          float diffuseL = abs(dot(normalL, lightL));
          float shineL = 0.2 + 0.8 * diffuseL * diffuseL + 3.6 * glintL;
          float coreR = min(0.3 * size, 1.2);
          float spreadR = sqrt(max(0.09 * size * size - coreR * coreR, 0.0));
          vR = max(sqrt(coreR * coreR + spreadR * spreadR), 0.5);
          vE = 1.0 + 0.6 * spreadR;
          gl_PointSize = 2.0 * vR + 2.0 + spreadR;
          // there from the moment the cut reaches it, brightest as it comes off (it is the cut's
          // light); as it settles in the glass it catches the light once more, then is gone into it
          // (times itself, not pow(): the power of a negative number is undefined, and some phones'
          // graphics drew holes for it)
          float lz = (tau - 0.93) / 0.035, land = exp(-lz * lz);
          float life = step(aJ.z, uD) * smoothstep(0.0, 0.04, tau) * (1.0 - smoothstep(0.95, 1.0, tau)) * (1.0 + 1.4 * exp(-tau * 14.0) + 2.4 * land);
          vA = 1.5 * uA * life * shineL * min(1.0, coreR * coreR * 4.0) * pow(coreR / vR, 1.6);
          vC = mix(vec3(1.0, 0.8, 0.52), vec3(1.0, 0.76, 0.48), smoothstep(0.0, 0.2, tau));
          vC = mix(vC, vec3(1.0, 0.9, 0.75), step(0.85, fract(aK.x * 13.7)));
          vC = mix(vC, vec3(1.0, 0.96, 0.9), clamp(glintL * 0.7, 0.0, 1.0));
        }`,fragmentShader:`varying float vA; varying vec3 vC; varying float vR, vE;
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return Se.frustumCulled=!1,Se.renderOrder=4,Se.visible=!1,Se})();x.add(j),n("dust");let _e=r.post=Kc(o);_e.setSamples(f?h:u);function se(){if(f)return;f=!0,_e.setSamples(h);let $=o.getContext(),he=$.getExtension("EXT_texture_filter_anisotropic");if(!he)return;let N=new Set;for(let oe of E)for(let ue of["map","normalMap","roughnessMap","aoMap"]){let Ie=oe.material[ue],Ze=Ie&&o.properties.get(Ie).__webglTexture;!Ze||N.has(Ze)||(N.add(Ze),Ie.anisotropy=Math.min(2,v),o.state.bindTexture($.TEXTURE_2D,Ze),$.texParameterf($.TEXTURE_2D,he.TEXTURE_MAX_ANISOTROPY_EXT,Ie.anisotropy))}}let ae=1,He=1,Pe=40,ve={p0:$t(0,0,.35),p1:$t(0,0,.1),p1b:$t(0,0,.1),p2:$t(0,0,0),l0:$t(0,0,0),l1:$t(0,0,0),l2:$t(0,0,0)};function tt(){let $=ae/He<1,he=(pe[0].z+pe[1].z)/2,N=(V.max.y+V.min.y)/2,oe=$?.16:.115,ue=-he+.004,Ie=-pe[1].x;ve.p0.set(0,N+.03,$?.46:.35),ve.l0.set(0,N-.006,0),ve.p1.set(0,X,ue+oe),ve.l1.set(0,X,-.3),ve.p1b.set(0,X,ue+oe*.82),ve.p2.set(Ie,X,ue+.0015),ve.l2.set(Ie,X,-.3)}let nt="";function te($,he){ae=Math.max(1,$),He=Math.max(1,he);let N=`${ae}x${He}`;N!==nt&&(nt=N,o.setDrawingBufferSize(ae,He,a),_e.setSize(ae,He,a),re.uniforms.uH.value=He*a*.5,b.aspect=ae/He,Pe=ae/He<1?62:40,ye.uAsp.value=Math.max(1,ae/He),re.uniforms.uRing.value=ae/He<1?.68:1,tt())}let we=$t(0,0,0),Ge=$t(0,0,0),ht=$t(0,0,0),O=$t(0,0,0),De=$t(0,0,0),ne=$t(0,0,0),de=0;function D({t:$=0,intro:he=1,form:N=1,reveal:oe=1,d:ue=0,p:Ie=ue,run:Ze,w:qe=0}={}){de=ue;let dt=je-.55*(1-Sf(Tf(N*.6+oe*.4)))+.035*Math.sin($*.4)*(1-In(vn(ue,0,.1))),F=In(vn(ue,0,.36)),me=Sf(vn(ue,.18,.56)),Re=In(vn(ue,.5,.78)),Ue=In(vn(ue,.74,1)),Se=In(vn(ue,.06,.38));S.uCut.value=Se<=0?10:Ri(.25,.095,Se),S.uCutL.value=ue<=P?-10:T(ue),x.rotation.y=gm(dt,Math.PI,F),x.updateMatrixWorld(!0),S.uHsInv.value.copy(x.matrixWorld).invert();let ke=In(vn(oe,.05,.9)),Oe=.17,it=S.uAx.value.dot(V.getCenter(ht));S.uF.value=ke>=1?10:it+Ri(-Oe-.1,Oe+.1,ke),A.visible=ke>0,re.uniforms.uYaw.value=x.rotation.y;let rt=1-In(vn(oe,.8,.95));re.uniforms.uForm.value=N,re.uniforms.uIn.value=he,re.uniforms.uFade.value=rt,re.uniforms.uT.value=$,L.visible=rt>.001&&he>0;let Ye=In(vn(oe,0,.2)),M=In(vn(oe,.15,1)),U=1-In(vn(ue,.74,.86)),W=1-In(vn(ue,.77,.92)),Z=Ri(1.35,-.62,Sf(vn(oe,.05,1)));Fe.position.set(Math.sin(Z)*.85,.55,Math.cos(Z)*.85);let z=Ri(.6,1,W)*(1-In(vn(ue,.84,.95)));Fe.intensity=1.15*Ye*Ri(.1,1,U)*W,Xe.intensity=.09*Ye*U*W,ze.intensity=Ne.intensity=.26*Ye*U*W,ct.intensity=.04*M*U*W;for(let Ce of E)Ce.material.envMapIntensity=.12*Ye*z;if(Q.envMapIntensity=.5*Ri(.9,1,W),Ke.uA.value=Ri(.6*In(vn(ue,.76,.94)),1,In(vn(ue,.86,.95))),xe.visible=Ke.uA.value>0,ye.uA.value=In(vn(ue,.48,.66)),ye.uOpen.value=In(vn(ue,.88,.99)),ye.uRun.value=Ze??2.6*Ie+2.5*Ie*Ie*Ie,ye.uT.value=$,ye.uRush.value=qe,ot.visible=ye.uA.value>0,Y.uD.value=ue,Y.uT.value=$,Y.uA.value=1,j.visible=ue>P&&ue<.72,J.uA.value=.45*M*W,Me.opacity=.7*M*W,Ve.material.opacity=Ye*W,_e.setGlow(Ri(.34,.3,Ye),Ri(.3,.15,Ye),Ri(.9,1,Ye)),_e.uniforms.uVig.value=0,_e.uniforms.uRew.value=0,_e.uniforms.uT.value=$,b.position.lerpVectors(ve.p0,ve.p1,me),Ge.lerpVectors(ve.l0,ve.l1,me),b.position.lerp(ve.p1b,Re),b.position.lerp(ve.p2,Ue),Ge.lerp(ve.l2,Ue),b.up.set(0,1,0),b.lookAt(Ge),b.fov=Pe,b.updateProjectionMatrix(),b.updateMatrixWorld(),ot.visible){let Ce=(Be,at)=>{O.set(Be.x,Be.y,Be.z-.004).applyMatrix4(x.matrixWorld).project(b),De.set(Be.x+q,Be.y,Be.z-.004).applyMatrix4(x.matrixWorld).project(b);let Ae=O.x*ae/2,$e=O.y*He/2;at.set(Ae,$e,Math.hypot(De.x*ae/2-Ae,De.y*He/2-$e))};Ce(pe[1],ye.uLA.value),Ce(pe[0],ye.uLB.value),ye.uHalf.value.set(ae/2,He/2)}}function K($){D($),_e.render(p,b)}K.pose=D;function Te(){let $=pe[0],he=(F,me,Re)=>F.set($.x+me,$.y+Re,$.z-.0015).applyMatrix4(x.matrixWorld).project(b);he(O,0,0),he(De,q,0),he(ne,0,q);let N=F=>[(F.x*.5+.5)*ae,(.5-F.y*.5)*He],[oe,ue]=N(O),[Ie,Ze]=N(De),[qe,dt]=N(ne);return{x:oe,y:ue,rx:Math.hypot(Ie-oe,Ze-ue),ry:Math.hypot(qe-oe,dt-ue),d:de}}te(i.clientWidth||innerWidth,i.clientHeight||innerHeight),K.pose({t:0,intro:1,form:.5,reveal:.5,d:0});{let $=new on(1,1,{type:Cn}),he=new Nt(2,2),N=ue=>{let Ie=new mt;for(let[Ze,qe]of _e.programs())qe===ue&&Ie.add(new We(he,Ze));return Ie},oe=[[p,b,$],[N(!1),b,$],[N(!0),b,null]].map(([ue,Ie,Ze])=>{o.setRenderTarget(Ze);try{return o.compileAsync(ue,Ie)}finally{o.setRenderTarget(null)}});await Promise.all(oe),$.dispose(),he.dispose(),await t()}n("compiled");for(let $ of[{form:.5,reveal:.5},{reveal:1,d:.3},{reveal:1,d:.65},{reveal:1,d:.9},{intro:1,form:0,reveal:0}])K($),await t();return n("warm"),{render:K,resize:te,lens:Te,lighten:se,renderer:o,dispose(){p.traverse($=>{$.geometry?.dispose?.();for(let he of[].concat($.material||[])){for(let N of[...Object.values(he),...Object.values(he.uniforms||{}).map(oe=>oe&&oe.value)])N&&N.isTexture&&N.dispose();he.dispose()}}),g.dispose(),_e.dispose?.(),o.dispose(),o.forceContextLoss()}}}return Mm(P_);})();
