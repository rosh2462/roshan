/*! Lab and portrait — built from js/scene-3d.js; includes Three.js r170 (MIT, Copyright 2010-2024 Three.js authors). Do not edit: rebuild from source. */
var HiWiLabBundle=(()=>{var il=Object.defineProperty;var xm=Object.getOwnPropertyDescriptor;var bm=Object.getOwnPropertyNames;var ym=Object.prototype.hasOwnProperty;var wm=(i,e)=>{for(var t in e)il(i,t,{get:e[t],enumerable:!0})},_m=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of bm(e))!ym.call(i,s)&&s!==t&&il(i,s,{get:()=>e[s],enumerable:!(n=xm(e,s))||n.enumerable});return i};var Mm=i=>_m(il({},"__esModule",{value:!0}),i);var C_={};wm(C_,{loadPortraitAsset:()=>L0,portraitPresentation:()=>qh,sampleTextTargets:()=>D0,startBMWDrive:()=>im,startLab:()=>_0,startNow:()=>um,startOpening:()=>vm,startPortrait:()=>S0,startWear:()=>fm});var Em=0,Ff=1,Sm=2;var _c=1,oh=2,cs=3,ri=0,sn=1,jt=2,Xi=0,Or=1,cn=2,Nf=3,Uf=4,Tm=5,sr=100,Am=101,Rm=102,Cm=103,Pm=104,Im=200,Lm=201,Dm=202,Fm=203,zl=204,Hl=205,Nm=206,Um=207,km=208,Om=209,Bm=210,zm=211,Hm=212,Vm=213,Gm=214,Vl=0,Gl=1,Wl=2,Gr=3,Xl=4,ql=5,jl=6,Yl=7,ah=0,Wm=1,Xm=2,yi=0,ch=1,lh=2,uh=3,li=4,qm=5,hh=6,fh=7,kf="attached",jm="detached",rp=300,Wr=301,Xr=302,Kl=303,Jl=304,Mc=306,fs=1e3,ls=1001,Do=1002,Un=1003,dh=1004;var Nr=1005;var In=1006,Ro=1007;var si=1008;var ds=1009,op=1010,ap=1011,Fo=1012,ph=1013,or=1014,ki=1015,Bn=1016,mh=1017,gh=1018,qr=1020,cp=35902,lp=1021,up=1022,bi=1023,hp=1024,fp=1025,Br=1026,jr=1027,vh=1028,xh=1029,dp=1030,bh=1031;var yh=1033,Va=33776,Ga=33777,Wa=33778,Xa=33779,Zl=35840,Ql=35841,$l=35842,eu=35843,tu=36196,nu=37492,iu=37496,su=37808,ru=37809,ou=37810,au=37811,cu=37812,lu=37813,uu=37814,hu=37815,fu=37816,du=37817,pu=37818,mu=37819,gu=37820,vu=37821,qa=36492,xu=36494,bu=36495,pp=36283,yu=36284,wu=36285,_u=36286;var Yr=2300,Kr=2301,sl=2302,Of=2400,Bf=2401,zf=2402,Ym=2500;var mp=0,Ec=1,Zo=2,Km=3200,wh=3201;var _h=0,Jm=1,Ds="",Wt="srgb",zn="srgb-linear",Sc="linear",Yt="srgb";var yr=7680;var Hf=519,Zm=512,Qm=513,$m=514,gp=515,eg=516,tg=517,ng=518,ig=519,Mu=35044;var Vf="300 es",us=2e3,ja=2001,Us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,zr=Math.PI/180,Jr=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function _n(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function sg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rg(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function og(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function ag(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function cg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ug(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hg(i,e){return i+Math.random()*(e-i)}function fg(i){return i*(.5-Math.random())}function dg(i){i!==void 0&&(Gf=i);let e=Gf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pg(i){return i*zr}function mg(i){return i*Jr}function gg(i){return(i&i-1)===0&&i!==0}function vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ui={DEG2RAD:zr,RAD2DEG:Jr,generateUUID:wi,clamp:_n,euclideanModulo:Mh,mapLinear:sg,inverseLerp:rg,lerp:Co,damp:og,pingpong:ag,smoothstep:cg,smootherstep:lg,randInt:ug,randFloat:hg,randFloatSpread:fg,seededRandom:dg,degToRad:pg,radToDeg:mg,isPowerOfTwo:gg,ceilPowerOfTwo:vg,floorPowerOfTwo:xg,setQuaternionFromProperEuler:bg,normalize:$t,denormalize:Ui},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],x=s[4],b=s[7],A=s[2],E=s[5],S=s[8];return r[0]=o*v+a*y+c*A,r[3]=o*m+a*x+c*E,r[6]=o*p+a*b+c*S,r[1]=l*v+u*y+h*A,r[4]=l*m+u*x+h*E,r[7]=l*p+u*b+h*S,r[2]=f*v+d*y+g*A,r[5]=f*m+d*x+g*E,r[8]=f*p+d*b+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rl.makeScale(e,t)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rl=new Ct;function vp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yg(){let i=No("canvas");return i.style.display="block",i}var Wf={};function To(i){i in Wf||(Wf[i]=!0,console.warn(i))}function wg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _g(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ot={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Yt&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Yt&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ds?Sc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xf=[.64,.33,.3,.6,.15,.06],qf=[.2126,.7152,.0722],jf=[.3127,.329],Yf=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ot.define({[zn]:{primaries:Xf,whitePoint:jf,transfer:Sc,toXYZ:Yf,fromXYZ:Kf,luminanceCoefficients:qf,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:Xf,whitePoint:jf,transfer:Yt,toXYZ:Yf,fromXYZ:Kf,luminanceCoefficients:qf,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}});var wr,Eu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wr===void 0&&(wr=No("canvas")),wr.width=e.width,wr.height=e.height;let n=wr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,Ya=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ol(s[o].image)):r.push(ol(s[o]))}else r=ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sg=0,Rn=class i extends Us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ls,s=ls,r=In,o=si,a=bi,c=ds,l=i.DEFAULT_ANISOTROPY,u=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=wi(),this.name="",this.source=new Ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=rp;Rn.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(d+1)/2,A=(p+1)/2,E=(u+f)/4,S=(h+v)/4,R=(g+m)/4;return x>b&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=S/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=S/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Su=class extends Us{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ya(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ka=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tu=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),E=Math.atan2(A,p*y);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let b=a*y;if(c=c*m+f*b,l=l*m+d*b,u=u*m+g*b,h=h*m+v*b,m===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new C,Jf=new kn,hn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),ua.subVectors(this.max,xo),_r.subVectors(e.a,xo),Mr.subVectors(e.b,xo),Er.subVectors(e.c,xo),As.subVectors(Mr,_r),Rs.subVectors(Er,Mr),Zs.subVectors(_r,Er);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-Zs.z,Zs.y,As.z,0,-As.x,Rs.z,0,-Rs.x,Zs.z,0,-Zs.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-Zs.y,Zs.x,0];return!cl(t,_r,Mr,Er,ua)||(t=[1,0,0,0,1,0,0,0,1],!cl(t,_r,Mr,Er,ua))?!1:(ha.crossVectors(As,Rs),t=[ha.x,ha.y,ha.z],cl(t,_r,Mr,Er,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ns=[new C,new C,new C,new C,new C,new C,new C,new C],Di=new C,la=new hn,_r=new C,Mr=new C,Er=new C,As=new C,Rs=new C,Zs=new C,xo=new C,ua=new C,ha=new C,Qs=new C;function cl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qs.fromArray(i,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),c=e.dot(Qs),l=t.dot(Qs),u=n.dot(Qs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Tg=new hn,bo=new C,ll=new C,oi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(ll)),this.expandByPoint(bo.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new C,ul=new C,fa=new C,Cs=new C,hl=new C,da=new C,fl=new C,ar=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ul.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(ul);let r=e.distanceTo(t)*.5,o=-this.direction.dot(fa),a=Cs.dot(this.direction),c=-Cs.dot(fa),l=Cs.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ul).addScaledVector(fa,f),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){hl.subVectors(t,e),da.subVectors(n,e),fl.crossVectors(hl,da);let o=this.direction.dot(fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,e);let c=a*this.direction.dot(da.crossVectors(Cs,da));if(c<0)return null;let l=a*this.direction.dot(hl.cross(Cs));if(l<0||c+l>o)return null;let u=-a*Cs.dot(fl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,v,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),o=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Rg)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ps.crossVectors(n,ni),Ps.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ps.crossVectors(n,ni)),Ps.normalize(),pa.crossVectors(ni,Ps),s[0]=Ps.x,s[4]=pa.x,s[8]=ni.x,s[1]=Ps.y,s[5]=pa.y,s[9]=ni.y,s[2]=Ps.z,s[6]=pa.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],b=n[11],A=n[15],E=s[0],S=s[4],R=s[8],w=s[12],_=s[1],I=s[5],k=s[9],O=s[13],X=s[2],V=s[6],W=s[10],de=s[14],Z=s[3],ee=s[7],te=s[11],Ae=s[15];return r[0]=o*E+a*_+c*X+l*Z,r[4]=o*S+a*I+c*V+l*ee,r[8]=o*R+a*k+c*W+l*te,r[12]=o*w+a*O+c*de+l*Ae,r[1]=u*E+h*_+f*X+d*Z,r[5]=u*S+h*I+f*V+d*ee,r[9]=u*R+h*k+f*W+d*te,r[13]=u*w+h*O+f*de+d*Ae,r[2]=g*E+v*_+m*X+p*Z,r[6]=g*S+v*I+m*V+p*ee,r[10]=g*R+v*k+m*W+p*te,r[14]=g*w+v*O+m*de+p*Ae,r[3]=y*E+x*_+b*X+A*Z,r[7]=y*S+x*I+b*V+A*ee,r[11]=y*R+x*k+b*W+A*te,r[15]=y*w+x*O+b*de+A*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,x=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,b=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,A=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,E=t*y+n*x+s*b+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=y*S,e[1]=(v*f*r-h*m*r-v*s*d+n*m*d+h*s*p-n*f*p)*S,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*S,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*S,e[4]=x*S,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*S,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=b*S,e[9]=(g*h*r-u*v*r-g*n*d+t*v*d+u*n*p-t*h*p)*S,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*S,e[12]=A*S,e[13]=(u*v*s-g*h*s+g*n*f-t*v*f-u*n*m+t*h*m)*S,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*S,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,v=o*u,m=o*h,p=a*h,y=c*l,x=c*u,b=c*h,A=n.x,E=n.y,S=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+b)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(f+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+x)*S,s[9]=(m-y)*S,s[10]=(1-(f+v))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),a=Sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fi.copy(this);let l=1/r,u=1/o,h=1/a;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,t.setFromRotationMatrix(Fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=us){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===us)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ja)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=us){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,d=(n+s)*u,g,v;if(a===us)g=(o+r)*h,v=-2*h;else if(a===ja)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new C,Fi=new Et,Ag=new C(0,0,0),Rg=new C(1,1,1),Ps=new C,pa=new C,ni=new C,Zf=new Et,Qf=new kn,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,$f=new C,Tr=new kn,ss=new Et,ma=new C,yo=new C,Pg=new C,Ig=new kn,ed=new C(1,0,0),td=new C(0,1,0),nd=new C(0,0,1),id={type:"added"},Lg={type:"removed"},Ar={type:"childadded",child:null},dl={type:"childremoved",child:null},ln=class i extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new ai,n=new kn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ct}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return $f.copy(e).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(yo,ma,this.up):ss.lookAt(ma,yo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(ss),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new C(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new C,rs=new C,pl=new C,os=new C,Rr=new C,Cr=new C,sd=new C,ml=new C,gl=new C,vl=new C,xl=new At,bl=new At,yl=new At,Wi=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ni.subVectors(s,t),rs.subVectors(n,t),pl.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(rs),c=Ni.dot(pl),l=rs.dot(rs),u=rs.dot(pl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return xl.setScalar(0),bl.setScalar(0),yl.setScalar(0),xl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xl,r.x),o.addScaledVector(bl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),rs.subVectors(e,t),Ni.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ni.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,n),Cr.subVectors(r,n),ml.subVectors(e,n);let c=Rr.dot(ml),l=Cr.dot(ml);if(c<=0&&l<=0)return t.copy(n);gl.subVectors(e,s);let u=Rr.dot(gl),h=Cr.dot(gl);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Rr,o);vl.subVectors(e,r);let d=Rr.dot(vl),g=Cr.dot(vl);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Cr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return sd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(sd,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},ga={h:0,s:0,l:0};function wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=Mh(e,1),t=_n(t,0,1),n=_n(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wl(o,r,e+1/3),this.g=wl(o,r,e),this.b=wl(o,r,e-1/3)}return Ot.toWorkingColorSpace(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Ot.fromWorkingColorSpace(Fn.copy(this),e),Math.round(_n(Fn.r*255,0,255))*65536+Math.round(_n(Fn.g*255,0,255))*256+Math.round(_n(Fn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Wt){Ot.fromWorkingColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(ga);let n=Co(Is.h,ga.h,t),s=Co(Is.s,ga.s,t),r=Co(Is.l,ga.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new nt;nt.NAMES=xp;var Dg=0,Yn=class extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=wi(),this.name="",this.blending=Or,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Hl,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Hl&&(n.blendDst=this.blendDst),this.blendEquation!==sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bt=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xn=new C,va=new le,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mu&&(e.usage=this.usage),e}};var Ja=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Za=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fg=0,xi=new Et,_l=new ln,Pr=new C,ii=new hn,wo=new hn,An=new C,Rt=class i extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vp(e)?Za:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ii.min,wo.min),ii.expandByPoint(An),An.addVectors(ii.max,wo.max),ii.expandByPoint(An)):(ii.expandByPoint(wo.min),ii.expandByPoint(wo.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)An.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(An));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)An.fromBufferAttribute(a,l),c&&(Pr.fromBufferAttribute(e,l),An.add(Pr)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new C,c[R]=new C;let l=new C,u=new C,h=new C,f=new le,d=new le,g=new le,v=new C,m=new C;function p(R,w,_){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[R].add(v),a[w].add(v),a[_].add(v),c[R].add(m),c[w].add(m),c[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,w=y.length;R<w;++R){let _=y[R],I=_.start,k=_.count;for(let O=I,X=I+k;O<X;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new C,b=new C,A=new C,E=new C;function S(R){A.fromBufferAttribute(s,R),E.copy(A);let w=a[R];x.copy(w),x.sub(A.multiplyScalar(A.dot(w))).normalize(),b.crossVectors(E,w);let I=b.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,I)}for(let R=0,w=y.length;R<w;++R){let _=y[R],I=_.start,k=_.count;for(let O=I,X=I+k;O<X;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,u=new C,h=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new yt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new Et,$s=new ar,xa=new oi,od=new C,ba=new C,ya=new C,wa=new C,Ml=new C,_a=new C,ad=new C,Ma=new C,qe=class extends ln{constructor(e=new Rt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Ml.fromBufferAttribute(h,e),o?_a.addScaledVector(Ml,u):_a.addScaledVector(Ml.sub(t),u))}t.add(_a)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(xa.containsPoint($s.origin)===!1&&($s.intersectSphere(xa,od)===null||$s.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(rd.copy(r).invert(),$s.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=x;b<A;b+=3){let E=a.getX(b),S=a.getX(b+1),R=a.getX(b+2);s=Ea(this,p,e,n,l,u,h,E,S,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);s=Ea(this,o,e,n,l,u,h,y,x,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=x;b<A;b+=3){let E=b,S=b+1,R=b+2;s=Ea(this,p,e,n,l,u,h,E,S,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=m,x=m+1,b=m+2;s=Ea(this,o,e,n,l,u,h,y,x,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ng(i,e,t,n,s,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ri,a),c===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ma);return l<t.near||l>t.far?null:{distance:l,point:Ma.clone(),object:i}}function Ea(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ba),i.getVertexPosition(c,ya),i.getVertexPosition(l,wa);let u=Ng(i,e,t,n,ba,ya,wa,ad);if(u){let h=new C;Wi.getBarycoord(ad,ba,ya,wa,h),s&&(u.uv=Wi.getInterpolatedAttribute(s,a,c,l,h,new le)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,a,c,l,h,new le)),o&&(u.normal=Wi.getInterpolatedAttribute(o,a,c,l,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new C,materialIndex:0};Wi.getNormal(ba,ya,wa,f.normal),u.face=f,u.barycoord=h}return u}var dn=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function g(v,m,p,y,x,b,A,E,S,R,w){let _=b/S,I=A/R,k=b/2,O=A/2,X=E/2,V=S+1,W=R+1,de=0,Z=0,ee=new C;for(let te=0;te<W;te++){let Ae=te*I-O;for(let Ue=0;Ue<V;Ue++){let je=Ue*_-k;ee[v]=je*y,ee[m]=Ae*x,ee[p]=X,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[p]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Ue/S),h.push(1-te/R),de+=1}}for(let te=0;te<R;te++)for(let Ae=0;Ae<S;Ae++){let Ue=f+Ae+V*te,je=f+Ae+V*(te+1),j=f+(Ae+1)+V*(te+1),ue=f+(Ae+1)+V*te;c.push(Ue,je,ue),c.push(je,j,ue),Z+=6}a.addGroup(d,Z,w),d+=Z,f+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Zr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ug(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var Eh={clone:Zr,merge:Xn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=Ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qa=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new C,cd=new le,ld=new le,Kt=class extends Qa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ld),t.subVectors(ld,cd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Lr=1,Au=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Ir,Lr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let c=new Kt(Ir,Lr,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Ir,Lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$a=class extends Rn{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Wr,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ru=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:In}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Xi});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=In),new Au(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},El=new C,Bg=new C,zg=new Ct,Nn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=El.subVectors(n,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(El),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zg.getNormalMatrix(e),s=this.coplanarPoint(El).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new oi,Sa=new C,ko=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=us){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],x=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,m-d,b-p).normalize(),n[1].setComponents(c+r,f+l,m+d,b+p).normalize(),n[2].setComponents(c+o,f+u,m+g,b+y).normalize(),n[3].setComponents(c-o,f-u,m-g,b-y).normalize(),n[4].setComponents(c-a,f-h,m-v,b-x).normalize(),t===us)n[5].setComponents(c+a,f+h,m+v,b+x).normalize();else if(t===ja)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Hg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Nt=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let y=p*f-o;for(let x=0;x<l;x++){let b=x*h-r;g.push(b,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let x=y+l*p,b=y+l*(p+1),A=y+1+l*(p+1),E=y+1+l*p;d.push(x,b,E),d.push(b,A,E)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tv=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hv=`#define PI 3.141592653589793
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
} // validated`,fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dv=`vec3 transformedNormal = objectNormal;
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
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cv=`#ifdef USE_GRADIENTMAP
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
}`,Pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dv=`uniform bool receiveShadow;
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
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bv=`PhysicalMaterial material;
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
#endif`,zv=`struct PhysicalMaterial {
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
}`,Hv=`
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,Qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Kx=`#define DISTANCE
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
}`,Jx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,eb=`uniform vec3 diffuse;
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
}`,tb=`#include <common>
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
}`,nb=`uniform vec3 diffuse;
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
}`,ib=`#define LAMBERT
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
}`,sb=`#define LAMBERT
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
}`,rb=`#define MATCAP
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
}`,ob=`#define MATCAP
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
}`,ab=`#define NORMAL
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
}`,cb=`#define NORMAL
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
}`,lb=`#define PHONG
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
}`,ub=`#define PHONG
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
}`,hb=`#define STANDARD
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
}`,fb=`#define STANDARD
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
}`,db=`#define TOON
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
}`,pb=`#define TOON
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
}`,mb=`uniform float size;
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
}`,gb=`uniform vec3 diffuse;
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
}`,vb=`#include <common>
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
}`,xb=`uniform vec3 color;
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
}`,bb=`uniform float rotation;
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
}`,yb=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:jg,aomap_fragment:Yg,aomap_pars_fragment:Kg,batching_pars_vertex:Jg,batching_vertex:Zg,begin_vertex:Qg,beginnormal_vertex:$g,bsdfs:ev,iridescence_fragment:tv,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:rv,clipping_planes_vertex:ov,color_fragment:av,color_pars_fragment:cv,color_pars_vertex:lv,color_vertex:uv,common:hv,cube_uv_reflection_fragment:fv,defaultnormal_vertex:dv,displacementmap_pars_vertex:pv,displacementmap_vertex:mv,emissivemap_fragment:gv,emissivemap_pars_fragment:vv,colorspace_fragment:xv,colorspace_pars_fragment:bv,envmap_fragment:yv,envmap_common_pars_fragment:wv,envmap_pars_fragment:_v,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Fv,envmap_vertex:Ev,fog_vertex:Sv,fog_pars_vertex:Tv,fog_fragment:Av,fog_pars_fragment:Rv,gradientmap_pars_fragment:Cv,lightmap_pars_fragment:Pv,lights_lambert_fragment:Iv,lights_lambert_pars_fragment:Lv,lights_pars_begin:Dv,lights_toon_fragment:Nv,lights_toon_pars_fragment:Uv,lights_phong_fragment:kv,lights_phong_pars_fragment:Ov,lights_physical_fragment:Bv,lights_physical_pars_fragment:zv,lights_fragment_begin:Hv,lights_fragment_maps:Vv,lights_fragment_end:Gv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:Xv,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:jv,map_fragment:Yv,map_pars_fragment:Kv,map_particle_fragment:Jv,map_particle_pars_fragment:Zv,metalnessmap_fragment:Qv,metalnessmap_pars_fragment:$v,morphinstance_vertex:ex,morphcolor_vertex:tx,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ox,normal_pars_fragment:ax,normal_pars_vertex:cx,normal_vertex:lx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:dx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:vx,project_vertex:xx,dithering_fragment:bx,dithering_pars_fragment:yx,roughnessmap_fragment:wx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Sx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ax,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Fx,transmission_fragment:Nx,transmission_pars_fragment:Ux,uv_pars_fragment:kx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:zx,background_vert:Hx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:jx,depth_frag:Yx,distanceRGBA_vert:Kx,distanceRGBA_frag:Jx,equirect_vert:Zx,equirect_frag:Qx,linedashed_vert:$x,linedashed_frag:eb,meshbasic_vert:tb,meshbasic_frag:nb,meshlambert_vert:ib,meshlambert_frag:sb,meshmatcap_vert:rb,meshmatcap_frag:ob,meshnormal_vert:ab,meshnormal_frag:cb,meshphong_vert:lb,meshphong_frag:ub,meshphysical_vert:hb,meshphysical_frag:fb,meshtoon_vert:db,meshtoon_frag:pb,points_vert:mb,points_frag:gb,shadow_vert:vb,shadow_frag:xb,sprite_vert:bb,sprite_frag:yb},ot={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Gi={basic:{uniforms:Xn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Xn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new nt(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Xn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Xn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Xn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new nt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Xn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Xn([ot.points,ot.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Xn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Xn([ot.common,ot.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Xn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Xn([ot.sprite,ot.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Xn([ot.common,ot.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Xn([ot.lights,ot.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Gi.physical={uniforms:Xn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Ta={r:0,b:0,g:0},tr=new ai,wb=new Et;function _b(i,e,t,n,s,r,o){let a=new nt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===Mc)?(u===void 0&&(u=new qe(new dn(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Zr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),tr.copy(x.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wb.makeRotationFromEuler(tr)),u.material.toneMapped=Ot.getTransfer(b.colorSpace)!==Yt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new qe(new Nt(2,2),new _t({name:"BackgroundMaterial",uniforms:Zr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(b.colorSpace)!==Yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Ta,bp(i)),n.buffers.color.setClear(Ta.r,Ta.g,Ta.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m}}function Mb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,I,k,O,X){let V=!1,W=h(O,k,I);r!==W&&(r=W,l(r.object)),V=d(_,O,k,X),V&&g(_,O,k,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,b(_,I,k,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,I,k){let O=k.wireframe===!0,X=n[_.id];X===void 0&&(X={},n[_.id]=X);let V=X[I.id];V===void 0&&(V={},X[I.id]=V);let W=V[O];return W===void 0&&(W=f(c()),V[O]=W),W}function f(_){let I=[],k=[],O=[];for(let X=0;X<t;X++)I[X]=0,k[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:_,attributes:{},index:null}}function d(_,I,k,O){let X=r.attributes,V=I.attributes,W=0,de=k.getAttributes();for(let Z in de)if(de[Z].location>=0){let te=X[Z],Ae=V[Z];if(Ae===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(Ae=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(Ae=_.instanceColor)),te===void 0||te.attribute!==Ae||Ae&&te.data!==Ae.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(_,I,k,O){let X={},V=I.attributes,W=0,de=k.getAttributes();for(let Z in de)if(de[Z].location>=0){let te=V[Z];te===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(te=_.instanceColor));let Ae={};Ae.attribute=te,te&&te.data&&(Ae.data=te.data),X[Z]=Ae,W++}r.attributes=X,r.attributesNum=W,r.index=O}function v(){let _=r.newAttributes;for(let I=0,k=_.length;I<k;I++)_[I]=0}function m(_){p(_,0)}function p(_,I){let k=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;k[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),X[_]!==I&&(i.vertexAttribDivisor(_,I),X[_]=I)}function y(){let _=r.newAttributes,I=r.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==_[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function x(_,I,k,O,X,V,W){W===!0?i.vertexAttribIPointer(_,I,k,X,V):i.vertexAttribPointer(_,I,k,O,X,V)}function b(_,I,k,O){v();let X=O.attributes,V=k.getAttributes(),W=I.defaultAttributeValues;for(let de in V){let Z=V[de];if(Z.location>=0){let ee=X[de];if(ee===void 0&&(de==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),de==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let te=ee.normalized,Ae=ee.itemSize,Ue=e.get(ee);if(Ue===void 0)continue;let je=Ue.buffer,j=Ue.type,ue=Ue.bytesPerElement,ke=j===i.INT||j===i.UNSIGNED_INT||ee.gpuType===ph;if(ee.isInterleavedBufferAttribute){let _e=ee.data,He=_e.stride,Fe=ee.offset;if(_e.isInstancedInterleavedBuffer){for(let Xe=0;Xe<Z.locationSize;Xe++)p(Z.location+Xe,_e.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Xe=0;Xe<Z.locationSize;Xe++)m(Z.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,je);for(let Xe=0;Xe<Z.locationSize;Xe++)x(Z.location+Xe,Ae/Z.locationSize,j,te,He*ue,(Fe+Ae/Z.locationSize*Xe)*ue,ke)}else{if(ee.isInstancedBufferAttribute){for(let _e=0;_e<Z.locationSize;_e++)p(Z.location+_e,ee.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<Z.locationSize;_e++)m(Z.location+_e);i.bindBuffer(i.ARRAY_BUFFER,je);for(let _e=0;_e<Z.locationSize;_e++)x(Z.location+_e,Ae/Z.locationSize,j,te,Ae*ue,Ae/Z.locationSize*_e*ue,ke)}}else if(W!==void 0){let te=W[de];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(Z.location,te);break;case 3:i.vertexAttrib3fv(Z.location,te);break;case 4:i.vertexAttrib4fv(Z.location,te);break;default:i.vertexAttrib1fv(Z.location,te)}}}}y()}function A(){R();for(let _ in n){let I=n[_];for(let k in I){let O=I[k];for(let X in O)u(O[X].object),delete O[X];delete I[k]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let k in I){let O=I[k];for(let X in O)u(O[X].object),delete O[X];delete I[k]}delete n[_.id]}function S(_){for(let I in n){let k=n[I];if(k[_.id]===void 0)continue;let O=k[_.id];for(let X in O)u(O[X].object),delete O[X];delete k[_.id]}}function R(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Eb(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==bi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==ds&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ki&&!R)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:A,maxSamples:E}}function Tb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Nn,a=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,x=y*4,b=p.clippingState||null;c.value=b,b=u(g,f,x,d);for(let A=0;A!==x;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=d;x!==v;++x,b+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ab(i){let e=new WeakMap;function t(o,a){return a===Kl?o.mapping=Wr:a===Jl&&(o.mapping=Xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kl||a===Jl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ru(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _i=class extends Qa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ur=4,ud=[.125,.215,.35,.446,.526,.582],rr=20,Sl=new _i,hd=new nt,Tl=null,Al=0,Rl=0,Cl=!1,ir=(1+Math.sqrt(5))/2,Dr=1/ir,fd=[new C(-ir,Dr,0),new C(ir,Dr,0),new C(-Dr,0,ir),new C(Dr,0,ir),new C(0,ir,-Dr),new C(0,ir,Dr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Kn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tl,Al,Rl),this._renderer.xr.enabled=Cl,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wr||e.mapping===Xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Bn,format:bi,colorSpace:zn,depthBuffer:!1},s=dd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rb(r)),this._blurMaterial=Cb(r,e,t)}return s}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,Sl)}_sceneToCubeUV(e,t,n,s){let a=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(hd),u.toneMapping=yi,u.autoClear=!1;let d=new Bt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new qe(new dn,d),v=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(hd),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;Aa(s,y*x,p>2?x:0,x,x),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Wr||e.mapping===Xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Aa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Sl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fd[(s-r-1)%fd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new qe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rr-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):rr;m>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);let p=[],y=0;for(let S=0;S<rr;++S){let R=S/v,w=Math.exp(-R*R/2);p.push(w),S===0?y+=w:S<m&&(y+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let b=this._sizeLods[s],A=3*b*(s>x-Ur?s-x+Ur:0),E=4*(this._cubeSize-b);Aa(t,A,E,3*b,2*b),c.setRenderTarget(t),c.render(h,Sl)}};function Rb(i){let e=[],t=[],n=[],s=i,r=i-Ur+1+ud.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ur?c=ud[o-i+Ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),x=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let E=0;E<d;E++){let S=E%3*2/3-1,R=E>2?0:-1,w=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];y.set(w,v*g*E),x.set(f,m*g*E);let _=[E,E,E,E,E,E];b.set(_,p*g*E)}let A=new Rt;A.setAttribute("position",new yt(y,v)),A.setAttribute("uv",new yt(x,m)),A.setAttribute("faceIndex",new yt(b,p)),e.push(A),s>Ur&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dd(i,e,t){let n=new an(i,e,t);return n.texture.mapping=Mc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cb(i,e,t){let n=new Float32Array(rr),s=new C(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function pd(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function md(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function Pb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Kl||c===Jl,u=c===Wr||c===Xr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Kn(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Kn(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ib(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&To("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lb(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let x=0,b=y.length;x<b;x+=3){let A=y[x+0],E=y[x+1],S=y[x+2];f.push(A,E,E,S,S,A)}}else if(g!==void 0){let y=g.array;v=g.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let A=x+0,E=x+1,S=x+2;f.push(A,E,E,S,S,A)}}else return;let m=new(vp(f)?Za:Ja)(f,1);m.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Db(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Fb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Nb(i,e,t){let n=new WeakMap,s=new At;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let b=a.attributes.position.count*x,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*A*4*h),S=new Ka(E,b,A,h);S.type=ki,S.needsUpdate=!0;let R=x*4;for(let _=0;_<h;_++){let I=m[_],k=p[_],O=y[_],X=b*A*4*_;for(let V=0;V<I.count;V++){let W=V*R;d===!0&&(s.fromBufferAttribute(I,V),E[X+W+0]=s.x,E[X+W+1]=s.y,E[X+W+2]=s.z,E[X+W+3]=0),g===!0&&(s.fromBufferAttribute(k,V),E[X+W+4]=s.x,E[X+W+5]=s.y,E[X+W+6]=s.z,E[X+W+7]=0),v===!0&&(s.fromBufferAttribute(O,V),E[X+W+8]=s.x,E[X+W+9]=s.y,E[X+W+10]=s.z,E[X+W+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new le(b,A)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ub(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ec=class extends Rn{constructor(e,t,n,s,r,o,a,c,l,u=Br){if(u!==Br&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Br&&(n=or),n===void 0&&u===jr&&(n=qr),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Un,this.minFilter=c!==void 0?c:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wp=new Rn,gd=new ec(1,1),_p=new Ka,Mp=new Tu,Ep=new $a,vd=[],xd=[],bd=new Float32Array(16),yd=new Float32Array(9),wd=new Float32Array(4);function no(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function Bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function Hb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;wd.set(n),i.uniformMatrix2fv(this.addr,!1,wd),En(t,n)}}function Vb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),En(t,n)}}function Gb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,n))return;bd.set(n),i.uniformMatrix4fv(this.addr,!1,bd),En(t,n)}}function Wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Yb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function Jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function Zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function Qb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gd.compareFunction=gp,r=gd):r=wp,t.setTexture2D(e||r,s)}function $b(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mp,s)}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ep,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_p,s)}function n1(i){switch(i){case 5126:return kb;case 35664:return Ob;case 35665:return Bb;case 35666:return zb;case 35674:return Hb;case 35675:return Vb;case 35676:return Gb;case 5124:case 35670:return Wb;case 35667:case 35671:return Xb;case 35668:case 35672:return qb;case 35669:case 35673:return jb;case 5125:return Yb;case 36294:return Kb;case 36295:return Jb;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}function i1(i,e){i.uniform1fv(this.addr,e)}function s1(i,e){let t=no(e,this.size,2);i.uniform2fv(this.addr,t)}function r1(i,e){let t=no(e,this.size,3);i.uniform3fv(this.addr,t)}function o1(i,e){let t=no(e,this.size,4);i.uniform4fv(this.addr,t)}function a1(i,e){let t=no(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c1(i,e){let t=no(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l1(i,e){let t=no(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u1(i,e){i.uniform1iv(this.addr,e)}function h1(i,e){i.uniform2iv(this.addr,e)}function f1(i,e){i.uniform3iv(this.addr,e)}function d1(i,e){i.uniform4iv(this.addr,e)}function p1(i,e){i.uniform1uiv(this.addr,e)}function m1(i,e){i.uniform2uiv(this.addr,e)}function g1(i,e){i.uniform3uiv(this.addr,e)}function v1(i,e){i.uniform4uiv(this.addr,e)}function x1(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||wp,r[o])}function b1(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mp,r[o])}function y1(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ep,r[o])}function w1(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_p,r[o])}function _1(i){switch(i){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return o1;case 35674:return a1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return h1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return w1}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n1(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_1(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function _d(i,e){i.seq.push(e),i.map[e.id]=e}function M1(i,e,t){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),o=Pl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_d(t,l===void 0?new Cu(a,i,e):new Pu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Iu(a),_d(t,h)),t=h}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);M1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Md(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var E1=37297,S1=0;function T1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ed=new Ct;function A1(i){Ot._getMatrix(Ed,Ot.workingColorSpace,i);let e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case Sc:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+T1(i.getShaderSource(e),o)}else return s}function R1(i,e){let t=A1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C1(i,e){let t;switch(e){case ch:t="Linear";break;case lh:t="Reinhard";break;case uh:t="Cineon";break;case li:t="ACESFilmic";break;case hh:t="AgX";break;case fh:t="Neutral";break;case qm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ra=new C;function P1(){Ot.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function L1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ao(i){return i!==""}function Td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(F1,U1)}var N1=new Map;function U1(i,e){let t=Tt[e];if(t===void 0){let n=N1.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lu(t)}var k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(k1,O1)}function O1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function B1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===oh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function z1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wr:case Xr:e="ENVMAP_TYPE_CUBE";break;case Mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function H1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xr&&(e="ENVMAP_MODE_REFRACTION"),e}function V1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ah:e="ENVMAP_BLENDING_MULTIPLY";break;case Wm:e="ENVMAP_BLENDING_MIX";break;case Xm:e="ENVMAP_BLENDING_ADD";break}return e}function G1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=B1(t),l=z1(t),u=H1(t),h=V1(t),f=G1(t),d=I1(t),g=L1(r),v=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ao).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ao).join(`
`),p.length>0&&(p+=`
`)):(m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),p=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==yi?C1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,R1("linearToOutputTexel",t.outputColorSpace),P1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),o=Lu(o),o=Td(o,t),o=Ad(o,t),a=Lu(a),a=Td(a,t),a=Ad(a,t),o=Rd(o),a=Rd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+m+o,b=y+p+a,A=Md(s,s.VERTEX_SHADER,x),E=Md(s,s.FRAGMENT_SHADER,b);s.attachShader(v,A),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(A).trim(),X=s.getShaderInfoLog(E).trim(),V=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,E);else{let de=Sd(s,A,"vertex"),Z=Sd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+de+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||X==="")&&(W=!1);W&&(I.diagnostics={runnable:V,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(A),s.deleteShader(E),R=new Vr(s,v),w=D1(s,v)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,E1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}var X1=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=X1++,this.code=e,this.usedTimes=0}};function q1(i,e,t,n,s,r,o){let a=new Uo,c=new Du,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,_,I,k,O){let X=k.fog,V=O.geometry,W=w.isMeshStandardMaterial?k.environment:null,de=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),Z=de&&de.mapping===Mc?de.image.height:null,ee=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ae=te!==void 0?te.length:0,Ue=0;V.morphAttributes.position!==void 0&&(Ue=1),V.morphAttributes.normal!==void 0&&(Ue=2),V.morphAttributes.color!==void 0&&(Ue=3);let je,j,ue,ke;if(ee){let N=Gi[ee];je=N.vertexShader,j=N.fragmentShader}else je=w.vertexShader,j=w.fragmentShader,c.update(w),ue=c.getVertexShaderID(w),ke=c.getFragmentShaderID(w);let _e=i.getRenderTarget(),He=i.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,Xe=O.isBatchedMesh===!0,dt=!!w.map,ne=!!w.matcap,me=!!de,L=!!w.aoMap,Ye=!!w.lightMap,xe=!!w.bumpMap,be=!!w.normalMap,Me=!!w.displacementMap,rt=!!w.emissiveMap,Be=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,Y=w.clearcoat>0,H=w.dispersion>0,$=w.iridescence>0,q=w.sheen>0,ge=w.transmission>0,Le=T&&!!w.anisotropyMap,ye=Y&&!!w.clearcoatMap,Ee=Y&&!!w.clearcoatNormalMap,he=Y&&!!w.clearcoatRoughnessMap,oe=$&&!!w.iridescenceMap,$e=$&&!!w.iridescenceThicknessMap,ct=q&&!!w.sheenColorMap,ie=q&&!!w.sheenRoughnessMap,we=!!w.specularMap,Ge=!!w.specularColorMap,it=!!w.specularIntensityMap,B=ge&&!!w.transmissionMap,Oe=ge&&!!w.thicknessMap,re=!!w.gradientMap,pe=!!w.alphaMap,D=w.alphaTest>0,Q=!!w.alphaHash,Se=!!w.extensions,K=yi;w.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(K=i.toneMapping);let se={shaderID:ee,shaderType:w.type,shaderName:w.name,vertexShader:je,fragmentShader:j,defines:w.defines,customVertexShaderID:ue,customFragmentShaderID:ke,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Xe,batchingColor:Xe&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:zn,alphaToCoverage:!!w.alphaToCoverage,map:dt,matcap:ne,envMap:me,envMapMode:me&&de.mapping,envMapCubeUVHeight:Z,aoMap:L,lightMap:Ye,bumpMap:xe,normalMap:be,displacementMap:f&&Me,emissiveMap:rt,normalMapObjectSpace:be&&w.normalMapType===Jm,normalMapTangentSpace:be&&w.normalMapType===_h,metalnessMap:Be,roughnessMap:P,anisotropy:T,anisotropyMap:Le,clearcoat:Y,clearcoatMap:ye,clearcoatNormalMap:Ee,clearcoatRoughnessMap:he,dispersion:H,iridescence:$,iridescenceMap:oe,iridescenceThicknessMap:$e,sheen:q,sheenColorMap:ct,sheenRoughnessMap:ie,specularMap:we,specularColorMap:Ge,specularIntensityMap:it,transmission:ge,transmissionMap:B,thicknessMap:Oe,gradientMap:re,opaque:w.transparent===!1&&w.blending===Or&&w.alphaToCoverage===!1,alphaMap:pe,alphaTest:D,alphaHash:Q,combine:w.combine,mapUv:dt&&v(w.map.channel),aoMapUv:L&&v(w.aoMap.channel),lightMapUv:Ye&&v(w.lightMap.channel),bumpMapUv:xe&&v(w.bumpMap.channel),normalMapUv:be&&v(w.normalMap.channel),displacementMapUv:Me&&v(w.displacementMap.channel),emissiveMapUv:rt&&v(w.emissiveMap.channel),metalnessMapUv:Be&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:Le&&v(w.anisotropyMap.channel),clearcoatMapUv:ye&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(w.sheenRoughnessMap.channel),specularMapUv:we&&v(w.specularMap.channel),specularColorMapUv:Ge&&v(w.specularColorMap.channel),specularIntensityMapUv:it&&v(w.specularIntensityMap.channel),transmissionMapUv:B&&v(w.transmissionMap.channel),thicknessMapUv:Oe&&v(w.thicknessMap.channel),alphaMapUv:pe&&v(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(be||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(dt||pe),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:He,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ue,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:dt&&w.map.isVideoTexture===!0&&Ot.getTransfer(w.map.colorSpace)===Yt,decodeVideoTextureEmissive:rt&&w.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(w.emissiveMap.colorSpace)===Yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===jt,flipSided:w.side===sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Se&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&w.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function p(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)_.push(I),_.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(_,w),x(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function y(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function x(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function b(w){let _=g[w.type],I;if(_){let k=Gi[_];I=Eh.clone(k.uniforms)}else I=w.uniforms;return I}function A(w,_){let I;for(let k=0,O=u.length;k<O;k++){let X=u[k];if(X.cacheKey===_){I=X,++I.usedTimes;break}}return I===void 0&&(I=new W1(i,_,w,r),u.push(I)),I}function E(w){if(--w.usedTimes===0){let _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:E,releaseShaderCache:S,programs:u,dispose:R}}function j1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Y1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||Y1),n.length>1&&n.sort(f||Pd),s.length>1&&s.sort(f||Pd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function K1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Id,i.set(n,[o])):s>=r.length?(o=new Id,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function J1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new nt};break;case"SpotLight":t={position:new C,direction:new C,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Q1=0;function $1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ey(i){let e=new J1,t=Z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new Et,o=new Et;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,x=0,b=0,A=0,E=0,S=0;l.sort($1);for(let w=0,_=l.length;w<_;w++){let I=l[w],k=I.color,O=I.intensity,X=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=k.r*O,h+=k.g*O,f+=k.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],O);S++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let de=I.shadow,Z=t.get(I);Z.shadowIntensity=de.intensity,Z.shadowBias=de.bias,Z.shadowNormalBias=de.normalBias,Z.shadowRadius=de.radius,Z.shadowMapSize=de.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=W,d++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(k).multiplyScalar(O),W.distance=X,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[v]=W;let de=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,de.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[v]=de.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=de.intensity,Z.shadowBias=de.bias,Z.shadowNormalBias=de.normalBias,Z.shadowRadius=de.radius,Z.shadowMapSize=de.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=V,b++}v++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(k).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let de=I.shadow,Z=t.get(I);Z.shadowIntensity=de.intensity,Z.shadowBias=de.bias,Z.shadowNormalBias=de.normalBias,Z.shadowRadius=de.radius,Z.shadowMapSize=de.mapSize,Z.shadowCameraNear=de.camera.near,Z.shadowCameraFar=de.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==b||R.numSpotMaps!==A||R.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=b,R.numSpotMaps=A,R.numLightProbes=S,n.version=Q1++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let x=l[p];if(x.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(x.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Ld(i){let e=new ey(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ty(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ld(i),e.set(s,[a])):r>=o.length?(a=new Ld(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Oo=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nu=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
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
}`;function sy(i,e,t){let n=new ko,s=new le,r=new le,o=new At,a=new Oo({depthPacking:wh}),c=new Nu,l={},u=t.maxTextureSize,h={[ri]:sn,[sn]:ri,[jt]:jt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(E,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Xi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=p!==cs&&this.type===cs,X=p===cs&&this.type!==cs;for(let V=0,W=E.length;V<W;V++){let de=E[V],Z=de.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ee=Z.getFrameExtents();if(s.multiply(ee),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,Z.mapSize.y=r.y)),Z.map===null||O===!0||X===!0){let Ae=this.type!==cs?{minFilter:Un,magFilter:Un}:{};Z.map!==null&&Z.map.dispose(),Z.map=new an(s.x,s.y,Ae),Z.map.texture.name=de.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let te=Z.getViewportCount();for(let Ae=0;Ae<te;Ae++){let Ue=Z.getViewport(Ae);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),k.viewport(o),Z.updateMatrices(de,Ae),n=Z.getFrustum(),b(S,R,Z.camera,de,this.type)}Z.isPointLightShadow!==!0&&this.type===cs&&y(Z,R),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,_,I)};function y(E,S){let R=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new an(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,R,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,R,d,v,null)}function x(E,S,R,w){let _=null,I=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)_=I;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let k=_.uuid,O=S.uuid,X=l[k];X===void 0&&(X={},l[k]=X);let V=X[O];V===void 0&&(V=_.clone(),X[O]=V,S.addEventListener("dispose",A)),_=V}if(_.visible=S.visible,_.wireframe=S.wireframe,w===cs?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:h[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=i.properties.get(_);k.light=R}return _}function b(E,S,R,w,_){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===cs)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let O=e.update(E),X=E.material;if(Array.isArray(X)){let V=O.groups;for(let W=0,de=V.length;W<de;W++){let Z=V[W],ee=X[Z.materialIndex];if(ee&&ee.visible){let te=x(E,ee,w,_);E.onBeforeShadow(i,E,S,R,O,te,Z),i.renderBufferDirect(R,null,O,te,E,Z),E.onAfterShadow(i,E,S,R,O,te,Z)}}}else if(X.visible){let V=x(E,X,w,_);E.onBeforeShadow(i,E,S,R,O,V,null),i.renderBufferDirect(R,null,O,V,E,null),E.onAfterShadow(i,E,S,R,O,V,null)}}let k=E.children;for(let O=0,X=k.length;O<X;O++)b(k[O],S,R,w,_)}function A(E){E.target.removeEventListener("dispose",A);for(let R in l){let w=l[R],_=E.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var ry={[Vl]:Gl,[Wl]:jl,[Xl]:Yl,[Gr]:ql,[Gl]:Vl,[jl]:Wl,[Yl]:Xl,[ql]:Gr};function oy(i,e){function t(){let B=!1,Oe=new At,re=null,pe=new At(0,0,0,0);return{setMask:function(D){re!==D&&!B&&(i.colorMask(D,D,D,D),re=D)},setLocked:function(D){B=D},setClear:function(D,Q,Se,K,se){se===!0&&(D*=K,Q*=K,Se*=K),Oe.set(D,Q,Se,K),pe.equals(Oe)===!1&&(i.clearColor(D,Q,Se,K),pe.copy(Oe))},reset:function(){B=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let B=!1,Oe=!1,re=null,pe=null,D=null;return{setReversed:function(Q){if(Oe!==Q){let Se=e.get("EXT_clip_control");Oe?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT);let K=D;D=null,this.setClear(K)}Oe=Q},getReversed:function(){return Oe},setTest:function(Q){Q?_e(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(Q){re!==Q&&!B&&(i.depthMask(Q),re=Q)},setFunc:function(Q){if(Oe&&(Q=ry[Q]),pe!==Q){switch(Q){case Vl:i.depthFunc(i.NEVER);break;case Gl:i.depthFunc(i.ALWAYS);break;case Wl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Xl:i.depthFunc(i.EQUAL);break;case ql:i.depthFunc(i.GEQUAL);break;case jl:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Q}},setLocked:function(Q){B=Q},setClear:function(Q){D!==Q&&(Oe&&(Q=1-Q),i.clearDepth(Q),D=Q)},reset:function(){B=!1,re=null,pe=null,D=null,Oe=!1}}}function s(){let B=!1,Oe=null,re=null,pe=null,D=null,Q=null,Se=null,K=null,se=null;return{setTest:function(N){B||(N?_e(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(N){Oe!==N&&!B&&(i.stencilMask(N),Oe=N)},setFunc:function(N,ae,fe){(re!==N||pe!==ae||D!==fe)&&(i.stencilFunc(N,ae,fe),re=N,pe=ae,D=fe)},setOp:function(N,ae,fe){(Q!==N||Se!==ae||K!==fe)&&(i.stencilOp(N,ae,fe),Q=N,Se=ae,K=fe)},setLocked:function(N){B=N},setClear:function(N){se!==N&&(i.clearStencil(N),se=N)},reset:function(){B=!1,Oe=null,re=null,pe=null,D=null,Q=null,Se=null,K=null,se=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,x=null,b=null,A=null,E=null,S=new nt(0,0,0),R=0,w=!1,_=null,I=null,k=null,O=null,X=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,de=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=de>=1):Z.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=de>=2);let ee=null,te={},Ae=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),je=new At().fromArray(Ae),j=new At().fromArray(Ue);function ue(B,Oe,re,pe){let D=new Uint8Array(4),Q=i.createTexture();i.bindTexture(B,Q),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<re;Se++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Oe,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(Oe+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return Q}let ke={};ke[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(Gr),xe(!1),be(Ff),_e(i.CULL_FACE),L(Xi);function _e(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function He(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Fe(B,Oe){return h[B]!==Oe?(i.bindFramebuffer(B,Oe),h[B]=Oe,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Oe),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Oe),!0):!1}function Xe(B,Oe){let re=d,pe=!1;if(B){re=f.get(Oe),re===void 0&&(re=[],f.set(Oe,re));let D=B.textures;if(re.length!==D.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Se=D.length;Q<Se;Q++)re[Q]=i.COLOR_ATTACHMENT0+Q;re.length=D.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function dt(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let ne={[sr]:i.FUNC_ADD,[Am]:i.FUNC_SUBTRACT,[Rm]:i.FUNC_REVERSE_SUBTRACT};ne[Cm]=i.MIN,ne[Pm]=i.MAX;let me={[Im]:i.ZERO,[Lm]:i.ONE,[Dm]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[Bm]:i.SRC_ALPHA_SATURATE,[km]:i.DST_COLOR,[Nm]:i.DST_ALPHA,[Fm]:i.ONE_MINUS_SRC_COLOR,[Hl]:i.ONE_MINUS_SRC_ALPHA,[Om]:i.ONE_MINUS_DST_COLOR,[Um]:i.ONE_MINUS_DST_ALPHA,[zm]:i.CONSTANT_COLOR,[Hm]:i.ONE_MINUS_CONSTANT_COLOR,[Vm]:i.CONSTANT_ALPHA,[Gm]:i.ONE_MINUS_CONSTANT_ALPHA};function L(B,Oe,re,pe,D,Q,Se,K,se,N){if(B===Xi){v===!0&&(He(i.BLEND),v=!1);return}if(v===!1&&(_e(i.BLEND),v=!0),B!==Tm){if(B!==m||N!==w){if((p!==sr||b!==sr)&&(i.blendEquation(i.FUNC_ADD),p=sr,b=sr),N)switch(B){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.ONE,i.ONE);break;case Nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,x=null,A=null,E=null,S.set(0,0,0),R=0,m=B,w=N}return}D=D||Oe,Q=Q||re,Se=Se||pe,(Oe!==p||D!==b)&&(i.blendEquationSeparate(ne[Oe],ne[D]),p=Oe,b=D),(re!==y||pe!==x||Q!==A||Se!==E)&&(i.blendFuncSeparate(me[re],me[pe],me[Q],me[Se]),y=re,x=pe,A=Q,E=Se),(K.equals(S)===!1||se!==R)&&(i.blendColor(K.r,K.g,K.b,se),S.copy(K),R=se),m=B,w=!1}function Ye(B,Oe){B.side===jt?He(i.CULL_FACE):_e(i.CULL_FACE);let re=B.side===sn;Oe&&(re=!re),xe(re),B.blending===Or&&B.transparent===!1?L(Xi):L(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let pe=B.stencilWrite;a.setTest(pe),pe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),rt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function be(B){B!==Em?(_e(i.CULL_FACE),B!==I&&(B===Ff?i.cullFace(i.BACK):B===Sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),I=B}function Me(B){B!==k&&(W&&i.lineWidth(B),k=B)}function rt(B,Oe,re){B?(_e(i.POLYGON_OFFSET_FILL),(O!==Oe||X!==re)&&(i.polygonOffset(Oe,re),O=Oe,X=re)):He(i.POLYGON_OFFSET_FILL)}function Be(B){B?_e(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+V-1),ee!==B&&(i.activeTexture(B),ee=B)}function T(B,Oe,re){re===void 0&&(ee===null?re=i.TEXTURE0+V-1:re=ee);let pe=te[re];pe===void 0&&(pe={type:void 0,texture:void 0},te[re]=pe),(pe.type!==B||pe.texture!==Oe)&&(ee!==re&&(i.activeTexture(re),ee=re),i.bindTexture(B,Oe||ke[B]),pe.type=B,pe.texture=Oe)}function Y(){let B=te[ee];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $e(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(B){je.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),je.copy(B))}function ie(B){j.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),j.copy(B))}function we(B,Oe){let re=l.get(Oe);re===void 0&&(re=new WeakMap,l.set(Oe,re));let pe=re.get(B);pe===void 0&&(pe=i.getUniformBlockIndex(Oe,B.name),re.set(B,pe))}function Ge(B,Oe){let pe=l.get(Oe).get(B);c.get(Oe)!==pe&&(i.uniformBlockBinding(Oe,pe,B.__bindingPointIndex),c.set(Oe,pe))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,te={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,x=null,b=null,A=null,E=null,S=new nt(0,0,0),R=0,w=!1,_=null,I=null,k=null,O=null,X=null,je.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:He,bindFramebuffer:Fe,drawBuffers:Xe,useProgram:dt,setBlending:L,setMaterial:Ye,setFlipSided:xe,setCullFace:be,setLineWidth:Me,setPolygonOffset:rt,setScissorTest:Be,activeTexture:P,bindTexture:T,unbindTexture:Y,compressedTexImage2D:H,compressedTexImage3D:$,texImage2D:oe,texImage3D:$e,updateUBOMapping:we,uniformBlockBinding:Ge,texStorage2D:Ee,texStorage3D:he,texSubImage2D:q,texSubImage3D:ge,compressedTexSubImage2D:Le,compressedTexSubImage3D:ye,scissor:ct,viewport:ie,reset:it}}function Dd(i,e,t,n){let s=ay(n);switch(t){case lp:return i*e;case hp:return i*e;case fp:return i*e*2;case vh:return i*e/s.components*s.byteLength;case xh:return i*e/s.components*s.byteLength;case dp:return i*e*2/s.components*s.byteLength;case bh:return i*e*2/s.components*s.byteLength;case up:return i*e*3/s.components*s.byteLength;case bi:return i*e*4/s.components*s.byteLength;case yh:return i*e*4/s.components*s.byteLength;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:case eu:return Math.max(i,16)*Math.max(e,8)/4;case Zl:case $l:return Math.max(i,8)*Math.max(e,8)/2;case tu:case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qa:case xu:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pp:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wu:case _u:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ay(i){switch(i){case ds:case op:return{byteLength:1,components:1};case Fo:case ap:case Bn:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case or:case ph:case ki:return{byteLength:4,components:1};case cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function cy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):No("canvas")}function v(P,T,Y){let H=1,$=Be(P);if(($.width>Y||$.height>Y)&&(H=Y/Math.max($.width,$.height)),H<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let q=Math.floor(H*$.width),ge=Math.floor(H*$.height);h===void 0&&(h=g(q,ge));let Le=T?g(q,ge):h;return Le.width=q,Le.height=ge,Le.getContext("2d").drawImage(P,0,0,q,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+ge+")."),Le}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,Y,H,$=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=T;if(T===i.RED&&(Y===i.FLOAT&&(q=i.R32F),Y===i.HALF_FLOAT&&(q=i.R16F),Y===i.UNSIGNED_BYTE&&(q=i.R8)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.R8UI),Y===i.UNSIGNED_SHORT&&(q=i.R16UI),Y===i.UNSIGNED_INT&&(q=i.R32UI),Y===i.BYTE&&(q=i.R8I),Y===i.SHORT&&(q=i.R16I),Y===i.INT&&(q=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(q=i.RG32F),Y===i.HALF_FLOAT&&(q=i.RG16F),Y===i.UNSIGNED_BYTE&&(q=i.RG8)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RG8UI),Y===i.UNSIGNED_SHORT&&(q=i.RG16UI),Y===i.UNSIGNED_INT&&(q=i.RG32UI),Y===i.BYTE&&(q=i.RG8I),Y===i.SHORT&&(q=i.RG16I),Y===i.INT&&(q=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(q=i.RGB16UI),Y===i.UNSIGNED_INT&&(q=i.RGB32UI),Y===i.BYTE&&(q=i.RGB8I),Y===i.SHORT&&(q=i.RGB16I),Y===i.INT&&(q=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),Y===i.UNSIGNED_INT&&(q=i.RGBA32UI),Y===i.BYTE&&(q=i.RGBA8I),Y===i.SHORT&&(q=i.RGBA16I),Y===i.INT&&(q=i.RGBA32I)),T===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),T===i.RGBA){let ge=$?Sc:Ot.getTransfer(H);Y===i.FLOAT&&(q=i.RGBA32F),Y===i.HALF_FLOAT&&(q=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(q=ge===Yt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(P,T){let Y;return P?T===null||T===or||T===qr?Y=i.DEPTH24_STENCIL8:T===ki?Y=i.DEPTH32F_STENCIL8:T===Fo&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===or||T===qr?Y=i.DEPTH_COMPONENT24:T===ki?Y=i.DEPTH_COMPONENT32F:T===Fo&&(Y=i.DEPTH_COMPONENT16),Y}function A(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==In?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){let T=P.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&u.delete(T)}function S(P){let T=P.target;T.removeEventListener("dispose",S),_(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Y=P.source,H=f.get(Y);if(H){let $=H[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(P),Object.keys(H).length===0&&f.delete(Y)}n.remove(P)}function w(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let Y=P.source,H=f.get(Y);delete H[T.__cacheKey],o.memory.textures--}function _(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(T.__webglFramebuffer[H]))for(let $=0;$<T.__webglFramebuffer[H].length;$++)i.deleteFramebuffer(T.__webglFramebuffer[H][$]);else i.deleteFramebuffer(T.__webglFramebuffer[H]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[H])}else{if(Array.isArray(T.__webglFramebuffer))for(let H=0;H<T.__webglFramebuffer.length;H++)i.deleteFramebuffer(T.__webglFramebuffer[H]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let H=0;H<T.__webglColorRenderbuffer.length;H++)T.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[H]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=P.textures;for(let H=0,$=Y.length;H<$;H++){let q=n.get(Y[H]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(Y[H])}n.remove(P)}let I=0;function k(){I=0}function O(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function X(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function V(P,T){let Y=n.get(P);if(P.isVideoTexture&&Me(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let H=P.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(Y,P,T);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function W(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){j(Y,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function de(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){j(Y,P,T);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function Z(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ue(Y,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let ee={[fs]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},te={[Un]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},Ae={[Zm]:i.NEVER,[ig]:i.ALWAYS,[Qm]:i.LESS,[gp]:i.LEQUAL,[$m]:i.EQUAL,[ng]:i.GEQUAL,[eg]:i.GREATER,[tg]:i.NOTEQUAL};function Ue(P,T){if(T.type===ki&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===In||T.magFilter===Ro||T.magFilter===Nr||T.magFilter===si||T.minFilter===In||T.minFilter===Ro||T.minFilter===Nr||T.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Un||T.minFilter!==Nr&&T.minFilter!==si||T.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function je(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));let H=T.source,$=f.get(H);$===void 0&&($={},f.set(H,$));let q=X(T);if(q!==P.__cacheKey){$[q]===void 0&&($[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),$[q].usedTimes++;let ge=$[P.__cacheKey];ge!==void 0&&($[P.__cacheKey].usedTimes--,ge.usedTimes===0&&w(T)),P.__cacheKey=q,P.__webglTexture=$[q].texture}return Y}function j(P,T,Y){let H=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(H=i.TEXTURE_3D);let $=je(P,T),q=T.source;t.bindTexture(H,P.__webglTexture,i.TEXTURE0+Y);let ge=n.get(q);if(q.version!==ge.__version||$===!0){t.activeTexture(i.TEXTURE0+Y);let Le=Ot.getPrimaries(Ot.workingColorSpace),ye=T.colorSpace===Ds?null:Ot.getPrimaries(T.colorSpace),Ee=T.colorSpace===Ds||Le===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let he=v(T.image,!1,s.maxTextureSize);he=rt(T,he);let oe=r.convert(T.format,T.colorSpace),$e=r.convert(T.type),ct=x(T.internalFormat,oe,$e,T.colorSpace,T.isVideoTexture);Ue(H,T);let ie,we=T.mipmaps,Ge=T.isVideoTexture!==!0,it=ge.__version===void 0||$===!0,B=q.dataReady,Oe=A(T,he);if(T.isDepthTexture)ct=b(T.format===jr,T.type),it&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,ct,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ct,he.width,he.height,0,oe,$e,null));else if(T.isDataTexture)if(we.length>0){Ge&&it&&t.texStorage2D(i.TEXTURE_2D,Oe,ct,we[0].width,we[0].height);for(let re=0,pe=we.length;re<pe;re++)ie=we[re],Ge?B&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ie.width,ie.height,oe,$e,ie.data):t.texImage2D(i.TEXTURE_2D,re,ct,ie.width,ie.height,0,oe,$e,ie.data);T.generateMipmaps=!1}else Ge?(it&&t.texStorage2D(i.TEXTURE_2D,Oe,ct,he.width,he.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,oe,$e,he.data)):t.texImage2D(i.TEXTURE_2D,0,ct,he.width,he.height,0,oe,$e,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ge&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ct,we[0].width,we[0].height,he.depth);for(let re=0,pe=we.length;re<pe;re++)if(ie=we[re],T.format!==bi)if(oe!==null)if(Ge){if(B)if(T.layerUpdates.size>0){let D=Dd(ie.width,ie.height,T.format,T.type);for(let Q of T.layerUpdates){let Se=ie.data.subarray(Q*D/ie.data.BYTES_PER_ELEMENT,(Q+1)*D/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Q,ie.width,ie.height,1,oe,Se)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ie.width,ie.height,he.depth,oe,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ct,ie.width,ie.height,he.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ie.width,ie.height,he.depth,oe,$e,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ct,ie.width,ie.height,he.depth,0,oe,$e,ie.data)}else{Ge&&it&&t.texStorage2D(i.TEXTURE_2D,Oe,ct,we[0].width,we[0].height);for(let re=0,pe=we.length;re<pe;re++)ie=we[re],T.format!==bi?oe!==null?Ge?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,ie.width,ie.height,oe,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ct,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?B&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ie.width,ie.height,oe,$e,ie.data):t.texImage2D(i.TEXTURE_2D,re,ct,ie.width,ie.height,0,oe,$e,ie.data)}else if(T.isDataArrayTexture)if(Ge){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ct,he.width,he.height,he.depth),B)if(T.layerUpdates.size>0){let re=Dd(he.width,he.height,T.format,T.type);for(let pe of T.layerUpdates){let D=he.data.subarray(pe*re/he.data.BYTES_PER_ELEMENT,(pe+1)*re/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,he.width,he.height,1,oe,$e,D)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,oe,$e,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,he.width,he.height,he.depth,0,oe,$e,he.data);else if(T.isData3DTexture)Ge?(it&&t.texStorage3D(i.TEXTURE_3D,Oe,ct,he.width,he.height,he.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,oe,$e,he.data)):t.texImage3D(i.TEXTURE_3D,0,ct,he.width,he.height,he.depth,0,oe,$e,he.data);else if(T.isFramebufferTexture){if(it)if(Ge)t.texStorage2D(i.TEXTURE_2D,Oe,ct,he.width,he.height);else{let re=he.width,pe=he.height;for(let D=0;D<Oe;D++)t.texImage2D(i.TEXTURE_2D,D,ct,re,pe,0,oe,$e,null),re>>=1,pe>>=1}}else if(we.length>0){if(Ge&&it){let re=Be(we[0]);t.texStorage2D(i.TEXTURE_2D,Oe,ct,re.width,re.height)}for(let re=0,pe=we.length;re<pe;re++)ie=we[re],Ge?B&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,oe,$e,ie):t.texImage2D(i.TEXTURE_2D,re,ct,oe,$e,ie);T.generateMipmaps=!1}else if(Ge){if(it){let re=Be(he);t.texStorage2D(i.TEXTURE_2D,Oe,ct,re.width,re.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,$e,he)}else t.texImage2D(i.TEXTURE_2D,0,ct,oe,$e,he);m(T)&&p(H),ge.__version=q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ue(P,T,Y){if(T.image.length!==6)return;let H=je(P,T),$=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let q=n.get($);if($.version!==q.__version||H===!0){t.activeTexture(i.TEXTURE0+Y);let ge=Ot.getPrimaries(Ot.workingColorSpace),Le=T.colorSpace===Ds?null:Ot.getPrimaries(T.colorSpace),ye=T.colorSpace===Ds||ge===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let pe=0;pe<6;pe++)!Ee&&!he?oe[pe]=v(T.image[pe],!0,s.maxCubemapSize):oe[pe]=he?T.image[pe].image:T.image[pe],oe[pe]=rt(T,oe[pe]);let $e=oe[0],ct=r.convert(T.format,T.colorSpace),ie=r.convert(T.type),we=x(T.internalFormat,ct,ie,T.colorSpace),Ge=T.isVideoTexture!==!0,it=q.__version===void 0||H===!0,B=$.dataReady,Oe=A(T,$e);Ue(i.TEXTURE_CUBE_MAP,T);let re;if(Ee){Ge&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,we,$e.width,$e.height);for(let pe=0;pe<6;pe++){re=oe[pe].mipmaps;for(let D=0;D<re.length;D++){let Q=re[D];T.format!==bi?ct!==null?Ge?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D,0,0,Q.width,Q.height,ct,Q.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D,we,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D,0,0,Q.width,Q.height,ct,ie,Q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D,we,Q.width,Q.height,0,ct,ie,Q.data)}}}else{if(re=T.mipmaps,Ge&&it){re.length>0&&Oe++;let pe=Be(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,we,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(he){Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,oe[pe].width,oe[pe].height,ct,ie,oe[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,we,oe[pe].width,oe[pe].height,0,ct,ie,oe[pe].data);for(let D=0;D<re.length;D++){let Se=re[D].image[pe].image;Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D+1,0,0,Se.width,Se.height,ct,ie,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D+1,we,Se.width,Se.height,0,ct,ie,Se.data)}}else{Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ct,ie,oe[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,we,ct,ie,oe[pe]);for(let D=0;D<re.length;D++){let Q=re[D];Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D+1,0,0,ct,ie,Q.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,D+1,we,ct,ie,Q.image[pe])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),q.__version=$.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ke(P,T,Y,H,$,q){let ge=r.convert(Y.format,Y.colorSpace),Le=r.convert(Y.type),ye=x(Y.internalFormat,ge,Le,Y.colorSpace),Ee=n.get(T),he=n.get(Y);if(he.__renderTarget=T,!Ee.__hasExternalTextures){let oe=Math.max(1,T.width>>q),$e=Math.max(1,T.height>>q);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,q,ye,oe,$e,T.depth,0,ge,Le,null):t.texImage2D($,q,ye,oe,$e,0,ge,Le,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,$,he.__webglTexture,0,xe(T)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,$,he.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(P,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let H=T.depthTexture,$=H&&H.isDepthTexture?H.type:null,q=b(T.stencilBuffer,$),ge=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=xe(T);be(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,q,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,P)}else{let H=T.textures;for(let $=0;$<H.length;$++){let q=H[$],ge=r.convert(q.format,q.colorSpace),Le=r.convert(q.type),ye=x(q.internalFormat,ge,Le,q.colorSpace),Ee=xe(T);Y&&be(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,ye,T.width,T.height):be(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,ye,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ye,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(T.depthTexture);H.__renderTarget=T,(!H.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let $=H.__webglTexture,q=xe(T);if(T.depthTexture.format===Br)be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(T.depthTexture.format===jr)be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Fe(P){let T=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let H=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),H){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,H.removeEventListener("dispose",$)};H.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=H}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");He(T.__webglFramebuffer,P)}else if(Y){T.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[H]),T.__webglDepthbuffer[H]===void 0)T.__webglDepthbuffer[H]=i.createRenderbuffer(),_e(T.__webglDepthbuffer[H],P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),_e(T.__webglDepthbuffer,P,!1);else{let H=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(P,T,Y){let H=n.get(P);T!==void 0&&ke(H.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Fe(P)}function dt(P){let T=P.texture,Y=n.get(P),H=n.get(T);P.addEventListener("dispose",S);let $=P.textures,q=P.isWebGLCubeRenderTarget===!0,ge=$.length>1;if(ge||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=T.version,o.memory.textures++),q){Y.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[Le]=[];for(let ye=0;ye<T.mipmaps.length;ye++)Y.__webglFramebuffer[Le][ye]=i.createFramebuffer()}else Y.__webglFramebuffer[Le]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Le=0;Le<T.mipmaps.length;Le++)Y.__webglFramebuffer[Le]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ge)for(let Le=0,ye=$.length;Le<ye;Le++){let Ee=n.get($[Le]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&be(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Le=0;Le<$.length;Le++){let ye=$[Le];Y.__webglColorRenderbuffer[Le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Le]);let Ee=r.convert(ye.format,ye.colorSpace),he=r.convert(ye.type),oe=x(ye.internalFormat,Ee,he,ye.colorSpace,P.isXRRenderTarget===!0),$e=xe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,oe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Le])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,T);for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)ke(Y.__webglFramebuffer[Le][ye],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ye);else ke(Y.__webglFramebuffer[Le],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let Le=0,ye=$.length;Le<ye;Le++){let Ee=$[Le],he=n.get(Ee);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),Ue(i.TEXTURE_2D,Ee),ke(Y.__webglFramebuffer,P,Ee,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,0),m(Ee)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Le=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,H.__webglTexture),Ue(Le,T),T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)ke(Y.__webglFramebuffer[ye],P,T,i.COLOR_ATTACHMENT0,Le,ye);else ke(Y.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Le,0);m(T)&&p(Le),t.unbindTexture()}P.depthBuffer&&Fe(P)}function ne(P){let T=P.textures;for(let Y=0,H=T.length;Y<H;Y++){let $=T[Y];if(m($)){let q=y(P),ge=n.get($).__webglTexture;t.bindTexture(q,ge),p(q),t.unbindTexture()}}}let me=[],L=[];function Ye(P){if(P.samples>0){if(be(P)===!1){let T=P.textures,Y=P.width,H=P.height,$=i.COLOR_BUFFER_BIT,q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(P),Le=T.length>1;if(Le)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let Ee=n.get(T[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,Y,H,0,0,Y,H,$,i.NEAREST),c===!0&&(me.length=0,L.length=0,me.push(i.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.resolveDepthBuffer===!1&&(me.push(q),L.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Le)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let Ee=n.get(T[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xe(P){return Math.min(s.maxSamples,P.samples)}function be(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Me(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function rt(P,T){let Y=P.colorSpace,H=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==zn&&Y!==Ds&&(Ot.getTransfer(Y)===Yt?(H!==bi||$!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=de,this.setTextureCube=Z,this.rebindTextures=Xe,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=be}function ly(i,e){function t(n,s=Ds){let r,o=Ot.getTransfer(s);if(n===ds)return i.UNSIGNED_BYTE;if(n===mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===op)return i.BYTE;if(n===ap)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===ph)return i.INT;if(n===or)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===lp)return i.ALPHA;if(n===up)return i.RGB;if(n===bi)return i.RGBA;if(n===hp)return i.LUMINANCE;if(n===fp)return i.LUMINANCE_ALPHA;if(n===Br)return i.DEPTH_COMPONENT;if(n===jr)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===xh)return i.RED_INTEGER;if(n===dp)return i.RG;if(n===bh)return i.RG_INTEGER;if(n===yh)return i.RGBA_INTEGER;if(n===Va||n===Ga||n===Wa||n===Xa)if(o===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zl||n===Ql||n===$l||n===eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tu||n===nu||n===iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tu||n===nu)return o===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===iu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===su||n===ru||n===ou||n===au||n===cu||n===lu||n===uu||n===hu||n===fu||n===du||n===pu||n===mu||n===gu||n===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===su)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ru)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ou)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===au)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===du)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===xu||n===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return o===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pp||n===yu||n===wu||n===_u)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_u)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Uu=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},uy={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:hy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends Us{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,v=new ku,m=t.getContextAttributes(),p=null,y=null,x=[],b=[],A=new le,E=null,S=new Kt;S.viewport=new At;let R=new Kt;R.viewport=new At;let w=[S,R],_=new Uu,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ue=x[j];return ue===void 0&&(ue=new Po,x[j]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(j){let ue=x[j];return ue===void 0&&(ue=new Po,x[j]=ue),ue.getGripSpace()},this.getHand=function(j){let ue=x[j];return ue===void 0&&(ue=new Po,x[j]=ue),ue.getHandSpace()};function O(j){let ue=b.indexOf(j.inputSource);if(ue===-1)return;let ke=x[ue];ke!==void 0&&(ke.update(j.inputSource,j.frame,l||o),ke.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",V);for(let j=0;j<x.length;j++){let ue=b[j];ue!==null&&(b[j]=null,x[j].disconnect(ue))}I=null,k=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,y=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new an(d.framebufferWidth,d.framebufferHeight,{format:bi,type:ds,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,ke=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?jr:Br,ke=m.stencil?qr:or);let He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new an(f.textureWidth,f.textureHeight,{format:bi,type:ds,depthTexture:new ec(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(j){for(let ue=0;ue<j.removed.length;ue++){let ke=j.removed[ue],_e=b.indexOf(ke);_e>=0&&(b[_e]=null,x[_e].disconnect(ke))}for(let ue=0;ue<j.added.length;ue++){let ke=j.added[ue],_e=b.indexOf(ke);if(_e===-1){for(let Fe=0;Fe<x.length;Fe++)if(Fe>=b.length){b.push(ke),_e=Fe;break}else if(b[Fe]===null){b[Fe]=ke,_e=Fe;break}if(_e===-1)break}let He=x[_e];He&&He.connect(ke)}}let W=new C,de=new C;function Z(j,ue,ke){W.setFromMatrixPosition(ue.matrixWorld),de.setFromMatrixPosition(ke.matrixWorld);let _e=W.distanceTo(de),He=ue.projectionMatrix.elements,Fe=ke.projectionMatrix.elements,Xe=He[14]/(He[10]-1),dt=He[14]/(He[10]+1),ne=(He[9]+1)/He[5],me=(He[9]-1)/He[5],L=(He[8]-1)/He[0],Ye=(Fe[8]+1)/Fe[0],xe=Xe*L,be=Xe*Ye,Me=_e/(-L+Ye),rt=Me*-L;if(ue.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(rt),j.translateZ(Me),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),He[10]===-1)j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Be=Xe+Me,P=dt+Me,T=xe-rt,Y=be+(_e-rt),H=ne*dt/P*Be,$=me*dt/P*Be;j.projectionMatrix.makePerspective(T,Y,H,$,Be,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ee(j,ue){ue===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ue.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ue=j.near,ke=j.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(ke=v.depthFar)),_.near=R.near=S.near=ue,_.far=R.far=S.far=ke,(I!==_.near||k!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,k=_.far),S.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,_.layers.mask=S.layers.mask|R.layers.mask;let _e=j.parent,He=_.cameras;ee(_,_e);for(let Fe=0;Fe<He.length;Fe++)ee(He[Fe],_e);He.length===2?Z(_,S,R):_.projectionMatrix.copy(S.projectionMatrix),te(j,_,_e)};function te(j,ue,ke){ke===null?j.matrix.copy(ue.matrixWorld):(j.matrix.copy(ke.matrixWorld),j.matrix.invert(),j.matrix.multiply(ue.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Jr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Ae=null;function Ue(j,ue){if(u=ue.getViewerPose(l||o),g=ue,u!==null){let ke=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let _e=!1;ke.length!==_.cameras.length&&(_.cameras.length=0,_e=!0);for(let Fe=0;Fe<ke.length;Fe++){let Xe=ke[Fe],dt=null;if(d!==null)dt=d.getViewport(Xe);else{let me=h.getViewSubImage(f,Xe);dt=me.viewport,Fe===0&&(e.setRenderTargetTextures(y,me.colorTexture,f.ignoreDepthValues?void 0:me.depthStencilTexture),e.setRenderTarget(y))}let ne=w[Fe];ne===void 0&&(ne=new Kt,ne.layers.enable(Fe),ne.viewport=new At,w[Fe]=ne),ne.matrix.fromArray(Xe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Xe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(dt.x,dt.y,dt.width,dt.height),Fe===0&&(_.matrix.copy(ne.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),_e===!0&&_.cameras.push(ne)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")){let Fe=h.getDepthInformation(ke[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(e,Fe,s.renderState)}}for(let ke=0;ke<x.length;ke++){let _e=b[ke],He=x[ke];_e!==null&&He!==void 0&&He.update(_e,ue,l||o)}Ae&&Ae(j,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let je=new yp;je.setAnimationLoop(Ue),this.setAnimationLoop=function(j){Ae=j},this.dispose=function(){}}},nr=new ai,dy=new Et;function py(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),x=y.envMap,b=y.envMapRotation;x&&(m.envMap.value=x,nr.copy(b),nr.x*=-1,nr.y*=-1,nr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(nr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function my(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function l(y,x){let b=s[y.id];b===void 0&&(g(y),b=u(y),s[y.id]=b,y.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function u(y){let x=h();y.__bindingPointIndex=x;let b=i.createBuffer(),A=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=s[y.id],b=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,S=b.length;E<S;E++){let R=Array.isArray(b[E])?b[E]:[b[E]];for(let w=0,_=R.length;w<_;w++){let I=R[w];if(d(I,E,w,A)===!0){let k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],X=0;for(let V=0;V<O.length;V++){let W=O[V],de=v(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,k+X,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,X),X+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,b,A){let E=y.value,S=x+"_"+b;if(A[S]===void 0)return typeof E=="number"||typeof E=="boolean"?A[S]=E:A[S]=E.clone(),!0;{let R=A[S];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[S]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(y){let x=y.uniforms,b=0,A=16;for(let S=0,R=x.length;S<R;S++){let w=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,I=w.length;_<I;_++){let k=w[_],O=Array.isArray(k.value)?k.value:[k.value];for(let X=0,V=O.length;X<V;X++){let W=O[X],de=v(W),Z=b%A,ee=Z%de.boundary,te=Z+ee;b+=ee,te!==0&&A-te<de.storage&&(b+=A-te),k.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=de.storage}}}let E=b%A;return E>0&&(b+=A-E),y.__size=b,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Jn=class{constructor(e={}){let{canvas:t=yg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this.toneMapping=yi,this.toneMappingExposure=1;let b=this,A=!1,E=0,S=0,R=null,w=-1,_=null,I=new At,k=new At,O=null,X=new nt(0),V=0,W=t.width,de=t.height,Z=1,ee=null,te=null,Ae=new At(0,0,W,de),Ue=new At(0,0,W,de),je=!1,j=new ko,ue=!1,ke=!1,_e=new Et,He=new Et,Fe=new C,Xe=new At,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function me(){return R===null?Z:1}let L=n;function Ye(M,U){return t.getContext(M,U)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",Q,!1),L===null){let U="webgl2";if(L=Ye(U,M),L===null)throw Ye(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let xe,be,Me,rt,Be,P,T,Y,H,$,q,ge,Le,ye,Ee,he,oe,$e,ct,ie,we,Ge,it,B;function Oe(){xe=new Ib(L),xe.init(),Ge=new ly(L,xe),be=new Sb(L,xe,e,Ge),Me=new oy(L,xe),be.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),rt=new Fb(L),Be=new j1,P=new cy(L,xe,Me,Be,be,Ge,rt),T=new Ab(b),Y=new Pb(b),H=new Hg(L),it=new Mb(L,H),$=new Lb(L,H,rt,it),q=new Ub(L,$,H,rt),ct=new Nb(L,be,P),he=new Tb(Be),ge=new q1(b,T,Y,xe,be,it,he),Le=new py(b,Be),ye=new K1,Ee=new ty(xe),$e=new _b(b,T,Y,Me,q,d,c),oe=new sy(b,q,be),B=new my(L,rt,be,Me),ie=new Eb(L,xe,rt),we=new Db(L,xe,rt),rt.programs=ge.programs,b.capabilities=be,b.extensions=xe,b.properties=Be,b.renderLists=ye,b.shadowMap=oe,b.state=Me,b.info=rt}Oe();let re=new Ou(b,L);this.xr=re,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=xe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=xe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(M){M!==void 0&&(Z=M,this.setSize(W,de,!1))},this.getSize=function(M){return M.set(W,de)},this.setSize=function(M,U,G=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,de=U,t.width=Math.floor(M*Z),t.height=Math.floor(U*Z),G===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(W*Z,de*Z).floor()},this.setDrawingBufferSize=function(M,U,G){W=M,de=U,Z=G,t.width=Math.floor(M*G),t.height=Math.floor(U*G),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(Ae)},this.setViewport=function(M,U,G,J){M.isVector4?Ae.set(M.x,M.y,M.z,M.w):Ae.set(M,U,G,J),Me.viewport(I.copy(Ae).multiplyScalar(Z).round())},this.getScissor=function(M){return M.copy(Ue)},this.setScissor=function(M,U,G,J){M.isVector4?Ue.set(M.x,M.y,M.z,M.w):Ue.set(M,U,G,J),Me.scissor(k.copy(Ue).multiplyScalar(Z).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(M){Me.setScissorTest(je=M)},this.setOpaqueSort=function(M){ee=M},this.setTransparentSort=function(M){te=M},this.getClearColor=function(M){return M.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(M=!0,U=!0,G=!0){let J=0;if(M){let z=!1;if(R!==null){let De=R.texture.format;z=De===yh||De===bh||De===xh}if(z){let De=R.texture.type,We=De===ds||De===or||De===Fo||De===qr||De===mh||De===gh,at=$e.getClearColor(),Pe=$e.getClearAlpha(),tt=at.r,ut=at.g,st=at.b;We?(g[0]=tt,g[1]=ut,g[2]=st,g[3]=Pe,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=tt,v[1]=ut,v[2]=st,v[3]=Pe,L.clearBufferiv(L.COLOR,0,v))}else J|=L.COLOR_BUFFER_BIT}U&&(J|=L.DEPTH_BUFFER_BIT),G&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),ye.dispose(),Ee.dispose(),Be.dispose(),T.dispose(),Y.dispose(),q.dispose(),it.dispose(),B.dispose(),ge.dispose(),re.dispose(),re.removeEventListener("sessionstart",Te),re.removeEventListener("sessionend",Je),Ze.stop()};function pe(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=rt.autoReset,U=oe.enabled,G=oe.autoUpdate,J=oe.needsUpdate,z=oe.type;Oe(),rt.autoReset=M,oe.enabled=U,oe.autoUpdate=G,oe.needsUpdate=J,oe.type=z}function Q(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Se(M){let U=M.target;U.removeEventListener("dispose",Se),K(U)}function K(M){se(M),Be.remove(M)}function se(M){let U=Be.get(M).programs;U!==void 0&&(U.forEach(function(G){ge.releaseProgram(G)}),M.isShaderMaterial&&ge.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,G,J,z,De){U===null&&(U=dt);let We=z.isMesh&&z.matrixWorld.determinant()<0,at=Qe(M,U,G,J,z);Me.setMaterial(J,We);let Pe=G.index,tt=1;if(J.wireframe===!0){if(Pe=$.getWireframeAttribute(G),Pe===void 0)return;tt=2}let ut=G.drawRange,st=G.attributes.position,vt=ut.start*tt,kt=(ut.start+ut.count)*tt;De!==null&&(vt=Math.max(vt,De.start*tt),kt=Math.min(kt,(De.start+De.count)*tt)),Pe!==null?(vt=Math.max(vt,0),kt=Math.min(kt,Pe.count)):st!=null&&(vt=Math.max(vt,0),kt=Math.min(kt,st.count));let It=kt-vt;if(It<0||It===1/0)return;it.setup(z,J,at,G,Pe);let rn,zt=ie;if(Pe!==null&&(rn=H.get(Pe),zt=we,zt.setIndex(rn)),z.isMesh)J.wireframe===!0?(Me.setLineWidth(J.wireframeLinewidth*me()),zt.setMode(L.LINES)):zt.setMode(L.TRIANGLES);else if(z.isLine){let ft=J.linewidth;ft===void 0&&(ft=1),Me.setLineWidth(ft*me()),z.isLineSegments?zt.setMode(L.LINES):z.isLineLoop?zt.setMode(L.LINE_LOOP):zt.setMode(L.LINE_STRIP)}else z.isPoints?zt.setMode(L.POINTS):z.isSprite&&zt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)zt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))zt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ft=z._multiDrawStarts,Tn=z._multiDrawCounts,qt=z._multiDrawCount,ei=Pe?H.get(Pe).bytesPerElement:1,Pi=Be.get(J).currentProgram.getUniforms();for(let wn=0;wn<qt;wn++)Pi.setValue(L,"_gl_DrawID",wn),zt.render(ft[wn]/ei,Tn[wn])}else if(z.isInstancedMesh)zt.renderInstances(vt,It,z.count);else if(G.isInstancedBufferGeometry){let ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Tn=Math.min(G.instanceCount,ft);zt.renderInstances(vt,It,Tn)}else zt.render(vt,It)};function N(M,U,G){M.transparent===!0&&M.side===jt&&M.forceSinglePass===!1?(M.side=sn,M.needsUpdate=!0,Ce(M,U,G),M.side=ri,M.needsUpdate=!0,Ce(M,U,G),M.side=jt):Ce(M,U,G)}this.compile=function(M,U,G=null){G===null&&(G=M),p=Ee.get(G),p.init(U),x.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),M!==G&&M.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let J=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let De=z.material;if(De)if(Array.isArray(De))for(let We=0;We<De.length;We++){let at=De[We];N(at,G,z),J.add(at)}else N(De,G,z),J.add(De)}),x.pop(),p=null,J},this.compileAsync=function(M,U,G=null){let J=this.compile(M,U,G);return new Promise(z=>{function De(){if(J.forEach(function(We){Be.get(We).currentProgram.isReady()&&J.delete(We)}),J.size===0){z(M);return}setTimeout(De,10)}xe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let ae=null;function fe(M){ae&&ae(M)}function Te(){Ze.stop()}function Je(){Ze.start()}let Ze=new yp;Ze.setAnimationLoop(fe),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(M){ae=M,re.setAnimationLoop(M),M===null?Ze.stop():Ze.start()},re.addEventListener("sessionstart",Te),re.addEventListener("sessionend",Je),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),M.isScene===!0&&M.onBeforeRender(b,M,U,R),p=Ee.get(M,x.length),p.init(U),x.push(p),He.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(He),ke=this.localClippingEnabled,ue=he.init(this.clippingPlanes,ke),m=ye.get(M,y.length),m.init(),y.push(m),re.enabled===!0&&re.isPresenting===!0){let De=b.xr.getDepthSensingMesh();De!==null&&pt(De,U,-1/0,b.sortObjects)}pt(M,U,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ee,te),ne=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ne&&$e.addToRenderList(m,M),this.info.render.frame++,ue===!0&&he.beginShadows();let G=p.state.shadowsArray;oe.render(G,M,U),ue===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,z=m.transmissive;if(p.setupLights(),U.isArrayCamera){let De=U.cameras;if(z.length>0)for(let We=0,at=De.length;We<at;We++){let Pe=De[We];ce(J,z,M,Pe)}ne&&$e.render(M);for(let We=0,at=De.length;We<at;We++){let Pe=De[We];F(m,M,Pe,Pe.viewport)}}else z.length>0&&ce(J,z,M,U),ne&&$e.render(M),F(m,M,U);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),M.isScene===!0&&M.onAfterRender(b,M,U),it.resetDefaultState(),w=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],ue===!0&&he.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function pt(M,U,G,J){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||j.intersectsSprite(M)){J&&Xe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(He);let We=q.update(M),at=M.material;at.visible&&m.push(M,We,at,G,Xe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||j.intersectsObject(M))){let We=q.update(M),at=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Xe.copy(M.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Xe.copy(We.boundingSphere.center)),Xe.applyMatrix4(M.matrixWorld).applyMatrix4(He)),Array.isArray(at)){let Pe=We.groups;for(let tt=0,ut=Pe.length;tt<ut;tt++){let st=Pe[tt],vt=at[st.materialIndex];vt&&vt.visible&&m.push(M,We,vt,G,Xe.z,st)}}else at.visible&&m.push(M,We,at,G,Xe.z,null)}}let De=M.children;for(let We=0,at=De.length;We<at;We++)pt(De[We],U,G,J)}function F(M,U,G,J){let z=M.opaque,De=M.transmissive,We=M.transparent;p.setupLightsView(G),ue===!0&&he.setGlobalState(b.clippingPlanes,G),J&&Me.viewport(I.copy(J)),z.length>0&&Re(z,U,G),De.length>0&&Re(De,U,G),We.length>0&&Re(We,U,G),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ce(M,U,G,J){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new an(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Bn:ds,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let De=p.state.transmissionRenderTarget[J.id],We=J.viewport||I;De.setSize(We.z,We.w);let at=b.getRenderTarget();b.setRenderTarget(De),b.getClearColor(X),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),ne&&$e.render(G);let Pe=b.toneMapping;b.toneMapping=yi;let tt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ue===!0&&he.setGlobalState(b.clippingPlanes,J),Re(M,G,J),P.updateMultisampleRenderTarget(De),P.updateRenderTargetMipmap(De),xe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let st=0,vt=U.length;st<vt;st++){let kt=U[st],It=kt.object,rn=kt.geometry,zt=kt.material,ft=kt.group;if(zt.side===jt&&It.layers.test(J.layers)){let Tn=zt.side;zt.side=sn,zt.needsUpdate=!0,ve(It,G,J,rn,zt,ft),zt.side=Tn,zt.needsUpdate=!0,ut=!0}}ut===!0&&(P.updateMultisampleRenderTarget(De),P.updateRenderTargetMipmap(De))}b.setRenderTarget(at),b.setClearColor(X,V),tt!==void 0&&(J.viewport=tt),b.toneMapping=Pe}function Re(M,U,G){let J=U.isScene===!0?U.overrideMaterial:null;for(let z=0,De=M.length;z<De;z++){let We=M[z],at=We.object,Pe=We.geometry,tt=J===null?We.material:J,ut=We.group;at.layers.test(G.layers)&&ve(at,U,G,Pe,tt,ut)}}function ve(M,U,G,J,z,De){M.onBeforeRender(b,U,G,J,z,De),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(b,U,G,J,M,De),z.transparent===!0&&z.side===jt&&z.forceSinglePass===!1?(z.side=sn,z.needsUpdate=!0,b.renderBufferDirect(G,U,J,z,M,De),z.side=ri,z.needsUpdate=!0,b.renderBufferDirect(G,U,J,z,M,De),z.side=jt):b.renderBufferDirect(G,U,J,z,M,De),M.onAfterRender(b,U,G,J,z,De)}function Ce(M,U,G){U.isScene!==!0&&(U=dt);let J=Be.get(M),z=p.state.lights,De=p.state.shadowsArray,We=z.state.version,at=ge.getParameters(M,z.state,De,U,G),Pe=ge.getProgramCacheKey(at),tt=J.programs;J.environment=M.isMeshStandardMaterial?U.environment:null,J.fog=U.fog,J.envMap=(M.isMeshStandardMaterial?Y:T).get(M.envMap||J.environment),J.envMapRotation=J.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,tt===void 0&&(M.addEventListener("dispose",Se),tt=new Map,J.programs=tt);let ut=tt.get(Pe);if(ut!==void 0){if(J.currentProgram===ut&&J.lightsStateVersion===We)return Ne(M,at),ut}else at.uniforms=ge.getUniforms(M),M.onBeforeCompile(at,b),ut=ge.acquireProgram(at,Pe),tt.set(Pe,ut),J.uniforms=at.uniforms;let st=J.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(st.clippingPlanes=he.uniform),Ne(M,at),J.needsLights=Ve(M),J.lightsStateVersion=We,J.needsLights&&(st.ambientLightColor.value=z.state.ambient,st.lightProbe.value=z.state.probe,st.directionalLights.value=z.state.directional,st.directionalLightShadows.value=z.state.directionalShadow,st.spotLights.value=z.state.spot,st.spotLightShadows.value=z.state.spotShadow,st.rectAreaLights.value=z.state.rectArea,st.ltc_1.value=z.state.rectAreaLTC1,st.ltc_2.value=z.state.rectAreaLTC2,st.pointLights.value=z.state.point,st.pointLightShadows.value=z.state.pointShadow,st.hemisphereLights.value=z.state.hemi,st.directionalShadowMap.value=z.state.directionalShadowMap,st.directionalShadowMatrix.value=z.state.directionalShadowMatrix,st.spotShadowMap.value=z.state.spotShadowMap,st.spotLightMatrix.value=z.state.spotLightMatrix,st.spotLightMap.value=z.state.spotLightMap,st.pointShadowMap.value=z.state.pointShadowMap,st.pointShadowMatrix.value=z.state.pointShadowMatrix),J.currentProgram=ut,J.uniformsList=null,ut}function ze(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Vr.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Ne(M,U){let G=Be.get(M);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function Qe(M,U,G,J,z){U.isScene!==!0&&(U=dt),P.resetTextureUnits();let De=U.fog,We=J.isMeshStandardMaterial?U.environment:null,at=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:zn,Pe=(J.isMeshStandardMaterial?Y:T).get(J.envMap||We),tt=J.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ut=!!G.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),st=!!G.morphAttributes.position,vt=!!G.morphAttributes.normal,kt=!!G.morphAttributes.color,It=yi;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(It=b.toneMapping);let rn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,zt=rn!==void 0?rn.length:0,ft=Be.get(J),Tn=p.state.lights;if(ue===!0&&(ke===!0||M!==_)){let jn=M===_&&J.id===w;he.setState(J,M,jn)}let qt=!1;J.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Tn.state.version||ft.outputColorSpace!==at||z.isBatchedMesh&&ft.batching===!1||!z.isBatchedMesh&&ft.batching===!0||z.isBatchedMesh&&ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ft.instancing===!1||!z.isInstancedMesh&&ft.instancing===!0||z.isSkinnedMesh&&ft.skinning===!1||!z.isSkinnedMesh&&ft.skinning===!0||z.isInstancedMesh&&ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ft.instancingMorph===!1&&z.morphTexture!==null||ft.envMap!==Pe||J.fog===!0&&ft.fog!==De||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==he.numPlanes||ft.numIntersection!==he.numIntersection)||ft.vertexAlphas!==tt||ft.vertexTangents!==ut||ft.morphTargets!==st||ft.morphNormals!==vt||ft.morphColors!==kt||ft.toneMapping!==It||ft.morphTargetsCount!==zt)&&(qt=!0):(qt=!0,ft.__version=J.version);let ei=ft.currentProgram;qt===!0&&(ei=Ce(J,U,z));let Pi=!1,wn=!1,Ks=!1,Qt=ei.getUniforms(),ti=ft.uniforms;if(Me.useProgram(ei.program)&&(Pi=!0,wn=!0,Ks=!0),J.id!==w&&(w=J.id,wn=!0),Pi||_!==M){Me.buffers.depth.getReversed()?(_e.copy(M.projectionMatrix),_g(_e),Mg(_e),Qt.setValue(L,"projectionMatrix",_e)):Qt.setValue(L,"projectionMatrix",M.projectionMatrix),Qt.setValue(L,"viewMatrix",M.matrixWorldInverse);let Vi=Qt.map.cameraPosition;Vi!==void 0&&Vi.setValue(L,Fe.setFromMatrixPosition(M.matrixWorld)),be.logarithmicDepthBuffer&&Qt.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Qt.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,wn=!0,Ks=!0)}if(z.isSkinnedMesh){Qt.setOptional(L,z,"bindMatrix"),Qt.setOptional(L,z,"bindMatrixInverse");let jn=z.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Qt.setValue(L,"boneTexture",jn.boneTexture,P))}z.isBatchedMesh&&(Qt.setOptional(L,z,"batchingTexture"),Qt.setValue(L,"batchingTexture",z._matricesTexture,P),Qt.setOptional(L,z,"batchingIdTexture"),Qt.setValue(L,"batchingIdTexture",z._indirectTexture,P),Qt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Qt.setValue(L,"batchingColorTexture",z._colorsTexture,P));let Js=G.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0)&&ct.update(z,G,ei),(wn||ft.receiveShadow!==z.receiveShadow)&&(ft.receiveShadow=z.receiveShadow,Qt.setValue(L,"receiveShadow",z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ti.envMap.value=Pe,ti.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&U.environment!==null&&(ti.envMapIntensity.value=U.environmentIntensity),wn&&(Qt.setValue(L,"toneMappingExposure",b.toneMappingExposure),ft.needsLights&&et(ti,Ks),De&&J.fog===!0&&Le.refreshFogUniforms(ti,De),Le.refreshMaterialUniforms(ti,J,Z,de,p.state.transmissionRenderTarget[M.id]),Vr.upload(L,ze(ft),ti,P)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Vr.upload(L,ze(ft),ti,P),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Qt.setValue(L,"center",z.center),Qt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Qt.setValue(L,"normalMatrix",z.normalMatrix),Qt.setValue(L,"modelMatrix",z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let jn=J.uniformsGroups;for(let Vi=0,Ii=jn.length;Vi<Ii;Vi++){let Ts=jn[Vi];B.update(Ts,ei),B.bind(Ts,ei)}}return ei}function et(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Ve(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(M,U,G){Be.get(M.texture).__webglTexture=U,Be.get(M.depthTexture).__webglTexture=G;let J=Be.get(M);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=G===void 0,J.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){let G=Be.get(M);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,G=0){R=M,E=U,S=G;let J=!0,z=null,De=!1,We=!1;if(M){let Pe=Be.get(M);if(Pe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Pe.__webglFramebuffer===void 0)P.setupRenderTarget(M);else if(Pe.__hasExternalTextures)P.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let st=M.depthTexture;if(Pe.__boundDepthTexture!==st){if(st!==null&&Be.has(st)&&(M.width!==st.image.width||M.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(M)}}let tt=M.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(We=!0);let ut=Be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ut[U])?z=ut[U][G]:z=ut[U],De=!0):M.samples>0&&P.useMultisampledRTT(M)===!1?z=Be.get(M).__webglMultisampledFramebuffer:Array.isArray(ut)?z=ut[G]:z=ut,I.copy(M.viewport),k.copy(M.scissor),O=M.scissorTest}else I.copy(Ae).multiplyScalar(Z).floor(),k.copy(Ue).multiplyScalar(Z).floor(),O=je;if(Me.bindFramebuffer(L.FRAMEBUFFER,z)&&J&&Me.drawBuffers(M,z),Me.viewport(I),Me.scissor(k),Me.setScissorTest(O),De){let Pe=Be.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,G)}else if(We){let Pe=Be.get(M.texture),tt=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.__webglTexture,G||0,tt)}w=-1},this.readRenderTargetPixels=function(M,U,G,J,z,De,We){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&We!==void 0&&(at=at[We]),at){Me.bindFramebuffer(L.FRAMEBUFFER,at);try{let Pe=M.texture,tt=Pe.format,ut=Pe.type;if(!be.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-J&&G>=0&&G<=M.height-z&&L.readPixels(U,G,J,z,Ge.convert(tt),Ge.convert(ut),De)}finally{let Pe=R!==null?Be.get(R).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(M,U,G,J,z,De,We){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&We!==void 0&&(at=at[We]),at){let Pe=M.texture,tt=Pe.format,ut=Pe.type;if(!be.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-J&&G>=0&&G<=M.height-z){Me.bindFramebuffer(L.FRAMEBUFFER,at);let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,De.byteLength,L.STREAM_READ),L.readPixels(U,G,J,z,Ge.convert(tt),Ge.convert(ut),0);let vt=R!==null?Be.get(R).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,vt);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wg(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,De),L.deleteBuffer(st),L.deleteSync(kt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,G=0){M.isTexture!==!0&&(To("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);let J=Math.pow(2,-G),z=Math.floor(M.image.width*J),De=Math.floor(M.image.height*J),We=U!==null?U.x:0,at=U!==null?U.y:0;P.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,We,at,z,De),Me.unbindTexture()},this.copyTextureToTexture=function(M,U,G=null,J=null,z=0){M.isTexture!==!0&&(To("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,M=arguments[1],U=arguments[2],z=arguments[3]||0,G=null);let De,We,at,Pe,tt,ut,st,vt,kt,It=M.isCompressedTexture?M.mipmaps[z]:M.image;G!==null?(De=G.max.x-G.min.x,We=G.max.y-G.min.y,at=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,tt=G.min.y,ut=G.isBox3?G.min.z:0):(De=It.width,We=It.height,at=It.depth||1,Pe=0,tt=0,ut=0),J!==null?(st=J.x,vt=J.y,kt=J.z):(st=0,vt=0,kt=0);let rn=Ge.convert(U.format),zt=Ge.convert(U.type),ft;U.isData3DTexture?(P.setTexture3D(U,0),ft=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),ft=L.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let Tn=L.getParameter(L.UNPACK_ROW_LENGTH),qt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ei=L.getParameter(L.UNPACK_SKIP_PIXELS),Pi=L.getParameter(L.UNPACK_SKIP_ROWS),wn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pe),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ut);let Ks=M.isDataArrayTexture||M.isData3DTexture,Qt=U.isDataArrayTexture||U.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let ti=Be.get(M),Js=Be.get(U),jn=Be.get(ti.__renderTarget),Vi=Be.get(Js.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,jn.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Ii=0;Ii<at;Ii++)Ks&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,z,ut+Ii),M.isDepthTexture?(Qt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.get(U).__webglTexture,z,kt+Ii),L.blitFramebuffer(Pe,tt,De,We,st,vt,De,We,L.DEPTH_BUFFER_BIT,L.NEAREST)):Qt?L.copyTexSubImage3D(ft,z,st,vt,kt+Ii,Pe,tt,De,We):L.copyTexSubImage2D(ft,z,st,vt,kt+Ii,Pe,tt,De,We);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qt?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(ft,z,st,vt,kt,De,We,at,rn,zt,It.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(ft,z,st,vt,kt,De,We,at,rn,It.data):L.texSubImage3D(ft,z,st,vt,kt,De,We,at,rn,zt,It):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,z,st,vt,De,We,rn,zt,It.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,z,st,vt,It.width,It.height,rn,It.data):L.texSubImage2D(L.TEXTURE_2D,z,st,vt,De,We,rn,zt,It);L.pixelStorei(L.UNPACK_ROW_LENGTH,Tn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ei),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wn),z===0&&U.generateMipmaps&&L.generateMipmap(ft),Me.unbindTexture()},this.copyTextureToTexture3D=function(M,U,G=null,J=null,z=0){return M.isTexture!==!0&&(To("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,J=arguments[1]||null,M=arguments[2],U=arguments[3],z=arguments[4]||0),To('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,G,J,z)},this.initRenderTarget=function(M){Be.get(M).__webglFramebuffer===void 0&&P.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?P.setTextureCube(M,0):M.isData3DTexture?P.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?P.setTexture2DArray(M,0):P.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){E=0,S=0,R=null,Me.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var mn=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mu,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new C,zo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fd=new C,Nd=new At,Ud=new At,gy=new C,kd=new Et,Ca=new C,Il=new oi,Od=new Et,Ll=new ar,tc=class extends qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kf,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(s),e.ray.intersectsSphere(Il)!==!1&&(Od.copy(s).invert(),Ll.copy(e.ray).applyMatrix4(Od),!(this.boundingBox!==null&&Ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Nd.fromBufferAttribute(s.attributes.skinIndex,e),Ud.fromBufferAttribute(s.attributes.skinWeight,e),Fd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ud.getComponent(r);if(o!==0){let a=Nd.getComponent(r);kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(gy.copy(Fd).applyMatrix4(kd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ho=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qr=class extends Rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Un,u=Un,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bd=new Et,vy=new Et,nc=class i{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:vy;Bd.multiplyMatrices(a,t[r]),Bd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qr(t,e,e,bi,ki);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ho),this.bones.push(o),this.boneInverses.push(new Et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},qi=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new Et,zd=new Et,Pa=[],Hd=new hn,xy=new Et,_o=new qe,Mo=new oi,Oi=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Hd.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Mo.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),e.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),zd.multiplyMatrices(n,Fr),_o.matrixWorld=zd,_o.raycast(e,Pa);for(let o=0,a=Pa.length;o<a;o++){let c=Pa[o];c.instanceId=r,c.object=this,t.push(c)}Pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,vh,ki));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cr=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new C,sc=new C,Vd=new Et,Eo=new ar,Ia=new oi,Dl=new C,Gd=new C,$r=class extends ln{constructor(e=new Rt,t=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ic.fromBufferAttribute(t,s-1),sc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ic.distanceTo(sc);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Vd.copy(s).invert(),Eo.copy(e.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=u.getX(v),y=u.getX(v+1),x=La(this,e,Eo,c,p,y);x&&t.push(x)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),p=La(this,e,Eo,c,v,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=La(this,e,Eo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=La(this,e,Eo,c,g-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ic.fromBufferAttribute(o,s),sc.fromBufferAttribute(o,r),t.distanceSqToSegment(ic,sc,Dl,Gd)>n)return;Dl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dl);if(!(c<e.near||c>e.far))return{distance:c,point:Gd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Wd=new C,Xd=new C,lr=class extends $r{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wd.fromBufferAttribute(t,s),Xd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wd.distanceTo(Xd);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rc=class extends $r{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ur=class extends Yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qd=new Et,Bu=new ar,Da=new oi,Fa=new C,On=class extends ln{constructor(e=new Rt,t=new ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;qd.copy(s).invert(),Bu.copy(e.ray).applyMatrix4(qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);Fa.fromBufferAttribute(h,m),jd(Fa,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Fa.fromBufferAttribute(h,g),jd(Fa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jd(i,e,t,n,s,r,o){let a=Bu.distanceSqToPoint(i);if(a<t){let c=new C;Bu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zn=class extends Rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new le:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],o=[],a=new C,c=new Et;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_n(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(_n(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vo=class extends Mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zu=class extends Vo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Na=new C,Fl=new Th,Nl=new Th,Ul=new Th,ji=class extends Mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Na.subVectors(s[0],s[1]).add(s[0]),l=Na);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Na.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Fl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Nl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Ul.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Nl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ul.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Fl.calc(c),Nl.calc(c),Ul.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function by(i,e){let t=1-i;return t*t*e}function yy(i,e){return 2*(1-i)*i*e}function wy(i,e){return i*i*e}function Io(i,e,t,n){return by(i,e)+yy(i,t)+wy(i,n)}function _y(i,e){let t=1-i;return t*t*t*e}function My(i,e){let t=1-i;return 3*t*t*i*e}function Ey(i,e){return 3*(1-i)*i*i*e}function Sy(i,e){return i*i*i*e}function Lo(i,e,t,n,s){return _y(i,e)+My(i,t)+Ey(i,n)+Sy(i,s)}var oc=class extends Mi{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(e,s.x,r.x,o.x,a.x),Lo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hu=class extends Mi{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(e,s.x,r.x,o.x,a.x),Lo(e,s.y,r.y,o.y,a.y),Lo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Mi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vu=class extends Mi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Mi{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,s.x,r.x,o.x),Io(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Mi{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,s.x,r.x,o.x),Io(e,s.y,r.y,o.y),Io(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Yd(a,c.x,l.x,u.x,h.x),Yd(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:ji,CubicBezierCurve:oc,CubicBezierCurve3:Hu,EllipseCurve:Vo,LineCurve:ac,LineCurve3:Vu,QuadraticBezierCurve:cc,QuadraticBezierCurve3:lc,SplineCurve:uc}),Gu=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hc[s.type]().fromJSON(s))}return this}},Go=class extends Gu{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ac(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new cc(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new oc(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Vo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wu=class i extends Rt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_n(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new C,f=new le,d=new C,g=new C,v=new C,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=t;y++){let x=n+y*u*s,b=Math.sin(x),A=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*b,h.y=e[E].y,h.z=e[E].x*A,o.push(h.x,h.y,h.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let S=c[3*E+0]*b,R=c[3*E+1],w=c[3*E+0]*A;l.push(S,R,w)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,A=b,E=b+e.length,S=b+e.length+1,R=b+1;r.push(A,E,R),r.push(S,R,E)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fc=class i extends Wu{constructor(e=1,t=1,n=4,s=8){let r=new Go;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ps=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new C,u=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yi=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(d,2));function y(){let b=new C,A=new C,E=0,S=(t-e)/n;for(let R=0;R<=r;R++){let w=[],_=R/r,I=_*(t-e)+e;for(let k=0;k<=s;k++){let O=k/s,X=O*c+a,V=Math.sin(X),W=Math.cos(X);A.x=I*V,A.y=-_*n+m,A.z=I*W,h.push(A.x,A.y,A.z),b.set(V,S,W).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-_),w.push(g++)}v.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let _=v[w][R],I=v[w+1][R],k=v[w+1][R+1],O=v[w][R+1];(e>0||w!==0)&&(u.push(_,I,O),E+=3),(t>0||w!==r-1)&&(u.push(I,k,O),E+=3)}l.addGroup(p,E,0),p+=E}function x(b){let A=g,E=new le,S=new C,R=0,w=b===!0?e:t,_=b===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let I=g;for(let k=0;k<=s;k++){let X=k/s*c+a,V=Math.cos(X),W=Math.sin(X);S.x=w*W,S.y=m*_,S.z=w*V,h.push(S.x,S.y,S.z),f.push(0,_,0),E.x=V*.5+.5,E.y=W*.5*_+.5,d.push(E.x,E.y),g++}for(let k=0;k<s;k++){let O=A+k,X=I+k;b===!0?u.push(X,X+1,O):u.push(X+1,X,O),R+=3}l.addGroup(p,R,b===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xu=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new C,b=new C,A=new C;for(let E=0;E<t.length;E+=3)d(t[E+0],x),d(t[E+1],b),d(t[E+2],A),c(x,b,A,y)}function c(y,x,b,A){let E=A+1,S=[];for(let R=0;R<=E;R++){S[R]=[];let w=y.clone().lerp(b,R/E),_=x.clone().lerp(b,R/E),I=E-R;for(let k=0;k<=I;k++)k===0&&R===E?S[R][k]=w:S[R][k]=w.clone().lerp(_,k/I)}for(let R=0;R<E;R++)for(let w=0;w<2*(E-R)-1;w++){let _=Math.floor(w/2);w%2===0?(f(S[R][_+1]),f(S[R+1][_]),f(S[R][_])):(f(S[R][_+1]),f(S[R+1][_+1]),f(S[R+1][_]))}}function l(y){let x=new C;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function u(){let y=new C;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(b,1-A)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let x=o[y+0],b=o[y+2],A=o[y+4],E=Math.max(x,b,A),S=Math.min(x,b,A);E>.9&&S<.1&&(x<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){let b=y*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function g(){let y=new C,x=new C,b=new C,A=new C,E=new le,S=new le,R=new le;for(let w=0,_=0;w<r.length;w+=9,_+=6){y.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),E.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),A.copy(y).add(x).add(b).divideScalar(3);let I=m(A);v(E,_+0,y,I),v(S,_+2,x,I),v(R,_+4,b,I)}}function v(y,x,b,A){A<0&&y.x===1&&(o[x]=y.x-1),b.x===0&&b.z===0&&(o[x]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ua=new C,ka=new C,kl=new C,Oa=new Wi,Wo=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(zr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:v,b:m,c:p}=Oa;if(v.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Oa.getNormal(kl),h[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let x=(y+1)%3,b=h[y],A=h[x],E=Oa[u[y]],S=Oa[u[x]],R=`${b}_${A}`,w=`${A}_${b}`;w in f&&f[w]?(kl.dot(f[w].normal)<=r&&(d.push(E.x,E.y,E.z),d.push(S.x,S.y,S.z)),f[w]=null):R in f||(f[R]={index0:l[y],index1:l[x],normal:kl.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];Ua.fromBufferAttribute(a,v),ka.fromBufferAttribute(a,m),d.push(Ua.x,Ua.y,Ua.z),d.push(ka.x,ka.y,ka.z)}this.setAttribute("position",new xt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},eo=class extends Go{constructor(e){super(e),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Go().fromJSON(s))}return this}},Ty={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Sp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,f,d;if(n&&(r=Iy(i,e,r,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let g=t;g<s;g+=t)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Xo(r,o,t,a,c,d,0),o}};function Sp(i,e,t,n,s){let r,o;if(s===Vy(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Kd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Kd(r,i[r],i[r+1],o);return o&&Ac(o,o.next)&&(jo(o),o=o.next),o}function hr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ac(t,t.next)||un(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Uy(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Ry(i,n,s,r):Ay(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),jo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Cy(hr(i),e,t),Xo(i,e,t,n,s,r,2)):o===2&&Py(i,e,t,n,s,r):Xo(hr(i),e,t,n,s,r,1);break}}}function Ay(i){let e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&kr(s,a,r,c,o,l,g.x,g.y)&&un(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ry(i,e,t,n){let s=i.prev,r=i,o=i.next;if(un(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=qu(d,g,e,t,n),y=qu(v,m,e,t,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=p&&b&&b.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&kr(a,u,c,h,l,f,x.x,x.y)&&un(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&kr(a,u,c,h,l,f,b.x,b.y)&&un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&kr(a,u,c,h,l,f,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&kr(a,u,c,h,l,f,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cy(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ac(s,r)&&Tp(s,n,n.next,r)&&qo(s,r)&&qo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),jo(n),jo(n.next),n=i=r),n=n.next}while(n!==i);return hr(n)}function Py(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&By(o,a)){let c=Ap(o,a);o=hr(o,o.next),c=hr(c,c.next),Xo(o,e,t,n,s,r,0),Xo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Iy(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Sp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Oy(l));for(s.sort(Ly),r=0;r<s.length;r++)t=Dy(s[r],t);return t}function Ly(i,e){return i.x-e.x}function Dy(i,e){let t=Fy(i,e);if(!t)return e;let n=Ap(t,i);return hr(n,n.next),hr(t,t.next)}function Fy(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&kr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),qo(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Ny(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function Ny(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function Uy(i,e,t,n){let s=i;do s.z===0&&(s.z=qu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ky(s)}function ky(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function qu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Oy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function By(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zy(i,e)&&(qo(i,e)&&qo(e,i)&&Hy(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||Ac(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ac(i,e){return i.x===e.x&&i.y===e.y}function Tp(i,e,t,n){let s=za(un(i,e,t)),r=za(un(i,e,n)),o=za(un(t,n,i)),a=za(un(t,n,e));return!!(s!==r&&o!==a||s===0&&Ba(i,t,e)||r===0&&Ba(i,n,e)||o===0&&Ba(t,i,n)||a===0&&Ba(t,e,n))}function Ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function zy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qo(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function Hy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ap(i,e){let t=new ju(i.i,i.x,i.y),n=new ju(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kd(i,e,t,n){let s=new ju(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ju(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ns=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Jd(e),Zd(n,e);let o=e.length;t.forEach(Jd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Zd(n,t[c]);let a=Ty.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Jd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dc=class i extends Rt{constructor(e=new eo([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Gy,x,b=!1,A,E,S,R;p&&(x=p.getSpacedPoints(u),b=!0,f=!1,A=p.computeFrenetFrames(u,!1),E=new C,S=new C,R=new C),f||(m=0,d=0,g=0,v=0);let w=a.extractPoints(l),_=w.shape,I=w.holes;if(!Ns.isClockWise(_)){_=_.reverse();for(let ne=0,me=I.length;ne<me;ne++){let L=I[ne];Ns.isClockWise(L)&&(I[ne]=L.reverse())}}let O=Ns.triangulateShape(_,I),X=_;for(let ne=0,me=I.length;ne<me;ne++){let L=I[ne];_=_.concat(L)}function V(ne,me,L){return me||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(me,L)}let W=_.length,de=O.length;function Z(ne,me,L){let Ye,xe,be,Me=ne.x-me.x,rt=ne.y-me.y,Be=L.x-ne.x,P=L.y-ne.y,T=Me*Me+rt*rt,Y=Me*P-rt*Be;if(Math.abs(Y)>Number.EPSILON){let H=Math.sqrt(T),$=Math.sqrt(Be*Be+P*P),q=me.x-rt/H,ge=me.y+Me/H,Le=L.x-P/$,ye=L.y+Be/$,Ee=((Le-q)*P-(ye-ge)*Be)/(Me*P-rt*Be);Ye=q+Me*Ee-ne.x,xe=ge+rt*Ee-ne.y;let he=Ye*Ye+xe*xe;if(he<=2)return new le(Ye,xe);be=Math.sqrt(he/2)}else{let H=!1;Me>Number.EPSILON?Be>Number.EPSILON&&(H=!0):Me<-Number.EPSILON?Be<-Number.EPSILON&&(H=!0):Math.sign(rt)===Math.sign(P)&&(H=!0),H?(Ye=-rt,xe=Me,be=Math.sqrt(T)):(Ye=Me,xe=rt,be=Math.sqrt(T/2))}return new le(Ye/be,xe/be)}let ee=[];for(let ne=0,me=X.length,L=me-1,Ye=ne+1;ne<me;ne++,L++,Ye++)L===me&&(L=0),Ye===me&&(Ye=0),ee[ne]=Z(X[ne],X[L],X[Ye]);let te=[],Ae,Ue=ee.concat();for(let ne=0,me=I.length;ne<me;ne++){let L=I[ne];Ae=[];for(let Ye=0,xe=L.length,be=xe-1,Me=Ye+1;Ye<xe;Ye++,be++,Me++)be===xe&&(be=0),Me===xe&&(Me=0),Ae[Ye]=Z(L[Ye],L[be],L[Me]);te.push(Ae),Ue=Ue.concat(Ae)}for(let ne=0;ne<m;ne++){let me=ne/m,L=d*Math.cos(me*Math.PI/2),Ye=g*Math.sin(me*Math.PI/2)+v;for(let xe=0,be=X.length;xe<be;xe++){let Me=V(X[xe],ee[xe],Ye);_e(Me.x,Me.y,-L)}for(let xe=0,be=I.length;xe<be;xe++){let Me=I[xe];Ae=te[xe];for(let rt=0,Be=Me.length;rt<Be;rt++){let P=V(Me[rt],Ae[rt],Ye);_e(P.x,P.y,-L)}}}let je=g+v;for(let ne=0;ne<W;ne++){let me=f?V(_[ne],Ue[ne],je):_[ne];b?(S.copy(A.normals[0]).multiplyScalar(me.x),E.copy(A.binormals[0]).multiplyScalar(me.y),R.copy(x[0]).add(S).add(E),_e(R.x,R.y,R.z)):_e(me.x,me.y,0)}for(let ne=1;ne<=u;ne++)for(let me=0;me<W;me++){let L=f?V(_[me],Ue[me],je):_[me];b?(S.copy(A.normals[ne]).multiplyScalar(L.x),E.copy(A.binormals[ne]).multiplyScalar(L.y),R.copy(x[ne]).add(S).add(E),_e(R.x,R.y,R.z)):_e(L.x,L.y,h/u*ne)}for(let ne=m-1;ne>=0;ne--){let me=ne/m,L=d*Math.cos(me*Math.PI/2),Ye=g*Math.sin(me*Math.PI/2)+v;for(let xe=0,be=X.length;xe<be;xe++){let Me=V(X[xe],ee[xe],Ye);_e(Me.x,Me.y,h+L)}for(let xe=0,be=I.length;xe<be;xe++){let Me=I[xe];Ae=te[xe];for(let rt=0,Be=Me.length;rt<Be;rt++){let P=V(Me[rt],Ae[rt],Ye);b?_e(P.x,P.y+x[u-1].y,x[u-1].x+L):_e(P.x,P.y,h+L)}}}j(),ue();function j(){let ne=s.length/3;if(f){let me=0,L=W*me;for(let Ye=0;Ye<de;Ye++){let xe=O[Ye];He(xe[2]+L,xe[1]+L,xe[0]+L)}me=u+m*2,L=W*me;for(let Ye=0;Ye<de;Ye++){let xe=O[Ye];He(xe[0]+L,xe[1]+L,xe[2]+L)}}else{for(let me=0;me<de;me++){let L=O[me];He(L[2],L[1],L[0])}for(let me=0;me<de;me++){let L=O[me];He(L[0]+W*u,L[1]+W*u,L[2]+W*u)}}n.addGroup(ne,s.length/3-ne,0)}function ue(){let ne=s.length/3,me=0;ke(X,me),me+=X.length;for(let L=0,Ye=I.length;L<Ye;L++){let xe=I[L];ke(xe,me),me+=xe.length}n.addGroup(ne,s.length/3-ne,1)}function ke(ne,me){let L=ne.length;for(;--L>=0;){let Ye=L,xe=L-1;xe<0&&(xe=ne.length-1);for(let be=0,Me=u+m*2;be<Me;be++){let rt=W*be,Be=W*(be+1),P=me+Ye+rt,T=me+xe+rt,Y=me+xe+Be,H=me+Ye+Be;Fe(P,T,Y,H)}}}function _e(ne,me,L){c.push(ne),c.push(me),c.push(L)}function He(ne,me,L){Xe(ne),Xe(me),Xe(L);let Ye=s.length/3,xe=y.generateTopUV(n,s,Ye-3,Ye-2,Ye-1);dt(xe[0]),dt(xe[1]),dt(xe[2])}function Fe(ne,me,L,Ye){Xe(ne),Xe(me),Xe(Ye),Xe(me),Xe(L),Xe(Ye);let xe=s.length/3,be=y.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);dt(be[0]),dt(be[1]),dt(be[3]),dt(be[1]),dt(be[2]),dt(be[3])}function Xe(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function dt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hc[s.type]().fromJSON(s)),new i(n,e.options)}},Gy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new le(r,o),new le(a,c),new le(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new le(o,1-c),new le(l,1-h),new le(f,1-g),new le(v,1-p)]:[new le(a,1-c),new le(u,1-h),new le(d,1-g),new le(m,1-p)]}};function Wy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pc=class i extends Xu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var mc=class i extends Rt{constructor(e=new eo([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(o,2));function l(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Ns.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Ns.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=Ns.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){let y=v[m],x=y[0]+h,b=y[1]+h,A=y[2]+h;n.push(x,b,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Xy(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Xy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ki=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new C,f=new C,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let E=A/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(E+b,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=u[p][y+1],b=u[p][y],A=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&d.push(x,b,E),(p!==n-1||c<Math.PI)&&d.push(b,A,E)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ji=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new C,h=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gc=class i extends Rt{constructor(e=new lc(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new le,u=new C,h=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(d,2));function v(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),y(),p()}function m(x){u=e.getPointAt(x/t,u);let b=o.normals[x],A=o.binormals[x];for(let E=0;E<=s;E++){let S=E/s*Math.PI*2,R=Math.sin(S),w=-Math.cos(S);c.x=w*b.x+R*A.x,c.y=w*b.y+R*A.y,c.z=w*b.z+R*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let b=1;b<=s;b++){let A=(s+1)*(x-1)+(b-1),E=(s+1)*x+(b-1),S=(s+1)*x+b,R=(s+1)*(x-1)+b;g.push(A,E,R),g.push(E,S,R)}}function y(){for(let x=0;x<=t;x++)for(let b=0;b<=s;b++)l.x=x/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Sn=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends Sn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yo=class extends Yn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Rp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yu=class extends ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Of,endingEnd:Of}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bf:r=e,a=2*t-n;break;case zf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bf:o=e,c=2*n-t;break;case zf:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,b=d*m-d*v;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+y*o[l+A]+x*o[c+A]+b*o[h+A];return r}},Ku=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Ju=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&qy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=Kr;var Os=class extends Ei{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Yr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Ei{};vc.prototype.ValueTypeName="color";var ms=class extends Ei{};ms.prototype.ValueTypeName="number";var Zu=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},gs=class extends Ei{InterpolantFactoryMethodLinear(e){return new Zu(this.times,this.values,this.getValueSize(),e)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Ei{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Yr;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Ei{};vs.prototype.ValueTypeName="vector";var xc=class{constructor(e="",t=-1,n=[],s=Ym){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ky(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ei.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=jy(c);c=Qd(c,1,u),l=Qd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ms(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,v){if(d.length!==0){let m=[],p=[];Rp(d,m,p,g),m.length!==0&&v.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let x=f[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}s.push(new ms(".morphTargetInfluence["+v+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(vs,d+".position",f,"pos",s),n(gs,d+".quaternion",f,"rot",s),n(vs,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Yy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return vs;case"color":return vc;case"quaternion":return gs;case"bool":case"boolean":return Os;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ky(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yy(i.type);if(i.times===void 0){let t=[],n=[];Rp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Fs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Qu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},Jy=new Qu,xs=class{constructor(e){this.manager=e!==void 0?e:Jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},$u=class extends Error{constructor(e,t){super(e),this.response=t}},Ko=class extends xs{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=as[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:x,value:b})=>{if(x)p.close();else{v+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let E=0,S=u.length;E<S;E++){let R=u[E];R.onProgress&&R.onProgress(A)}p.enqueue(b),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new $u(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Fs.add(e,l);let u=as[e];delete as[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=as[e];if(u===void 0)throw this.manager.itemError(e),l;delete as[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var eh=class extends xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=No("img");function c(){u(),Fs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var bc=class extends xs{constructor(e){super(e)}load(e,t,n,s){let r=new Rn,o=new eh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},to=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zi=class extends to{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ol=new Et,$d=new C,ep=new C,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ep),t.updateMatrixWorld(),Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},th=class extends Jo{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Jr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},zs=class extends to{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tp=new Et,So=new C,Bl=new C,nh=class extends Jo{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),So.setFromMatrixPosition(e.matrixWorld),n.position.copy(So),Bl.copy(n.position),Bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bl),n.updateMatrixWorld(),s.makeTranslation(-So.x,-So.y,-So.z),tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tp)}},Si=class extends to{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ih=class extends Jo{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var yc=class extends xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fs.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Fs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Fs.add(e,c),r.manager.itemStart(e)}};var wc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=np(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=np();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function np(){return performance.now()}var Ah="\\[\\]\\.:\\/",Zy=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",Qy="[^"+Ah.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",Rh),ew=/(WCOD+)?/.source.replace("WCOD",Qy),tw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),nw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),iw=new RegExp("^"+$y+ew+tw+nw+"$"),sw=["material","materials","bones","map"],sh=class{constructor(e,t,n){let s=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},on=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zy,"")}static parseTrackName(e){let t=iw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sw.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=sh;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var ip=new Et,Qi=class{constructor(e,t,n=0,s=1/0){this.ray=new ar(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ip.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ip),this}intersectObject(e,t=!0,n=[]){return rh(e,this,n,t),n.sort(sp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rh(e[s],this,n,t);return n.sort(sp),n}};function sp(i,e){return i.distance-e.distance}function rh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var hi={bg:526607,amber:15250790,champagne:16043918,ember:13201727,ice:9419007,iceHi:14478335},Rc={half:5,wallH:3.4,wallT:.3},bn={workstation:[.9,0,.7],tableTop:.76,monitorRel:[.35,-.38],island:[.9,0,-2.7],deskX:-4.5,deskStations:[-2.7,-.55,1.6]},Lt={grid:[0,.1],slab:[.03,.12],trim:[.1,.16],tiles:[.08,.22],rug:[.2,.27],wallA:[.15,.25],wallB:[.19,.29],corner:[.24,.3],glazing:[.27,.34],desks:[.24,.37],storage:[.28,.39],island:[.3,.4],workstation:[.33,.43],props:[.36,.5],unity:[.53,.67],screens:[.57,.63],approach:[.72,.9],hover:[.89,.93],select:[.93,.97],preview:[.935,.975]},bs={fov:[[0,22],[.5,22],[.7,22],[.9,40],[1,42]],az:[[0,64],[.22,55],[.5,45],[.7,47],[.82,28],[.9,12],[1,8]],el:[[0,46],[.25,38],[.5,33],[.7,31],[.82,24],[.9,15],[1,13]],dist:[[0,1.22],[.25,1.1],[.5,1],[.7,.97],[.82,.33],[.9,.085],[1,.075]],tx:[[0,0],[.5,0],[.7,0],[.82,.8],[.9,1.15],[1,1.2]],ty:[[0,.4],[.3,1.1],[.5,1.3],[.7,1.3],[.9,1.3],[1,1.3]],tz:[[0,0],[.5,0],[.7,0],[.82,.4],[.9,.35],[1,.35]]},ys={label:[0,.3],lights:[0,.55],glow:[.3,.75],az:2,el:7,closer:.62};var rw=i=>i<0?0:i>1?1:i,fi=(i,e,t)=>i+(e-i)*t,bt=(i,e,t)=>rw((i-e)/(t-e)),en=i=>i*i*(3-2*i),io=i=>1-(1-i)**3,Ch=i=>1-(1-i)**4,Cc=(i,e=1.5)=>1+(e+1)*(i-1)**3+e*(i-1)**2,$i=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Vs(i){let e=i.length,t=i.map(o=>o[0]),n=i.map(o=>o[1]),s=[];for(let o=0;o<e-1;o++)s[o]=(n[o+1]-n[o])/(t[o+1]-t[o]);let r=new Array(e);r[0]=s[0],r[e-1]=s[e-2];for(let o=1;o<e-1;o++)r[o]=s[o-1]*s[o]<=0?0:(s[o-1]+s[o])/2;for(let o=0;o<e-1;o++){if(s[o]===0){r[o]=r[o+1]=0;continue}let a=r[o]/s[o],c=r[o+1]/s[o],l=a*a+c*c;if(l>9){let u=3/Math.sqrt(l);r[o]=u*a*s[o],r[o+1]=u*c*s[o]}}return o=>{if(o<=t[0])return n[0];if(o>=t[e-1])return n[e-1];let a=0;for(;o>t[a+1];)a++;let c=t[a+1]-t[a],l=(o-t[a])/c,u=l*l,h=u*l;return(2*h-3*u+1)*n[a]+(h-2*u+l)*c*r[a]+(-2*h+3*u)*n[a+1]+(h-u)*c*r[a+1]}}async function Pc(i,{objects:e,camera:t,lights:n=null,target:s=null,gap:r}){let o=new Set,a=new Set(i.info.programs),c=[];e.traverse(u=>{if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite)||!u.material)return;let f=[...(Array.isArray(u.material)?u.material:[u.material]).map(d=>d.uuid),!!u.isInstancedMesh,!!u.instanceColor].join();o.has(f)||(o.add(f),c.push(u))});let l=performance.now();for(let u of c){let h=i.getRenderTarget();i.setRenderTarget(s);try{i.compile({traverse:d=>d(u),traverseVisible(){}},t,n||e)}finally{i.setRenderTarget(h)}let f=!1;for(let d of i.info.programs.slice())a.has(d)||(a.add(d),f=!0,d.getUniforms());(f||performance.now()-l>10)&&(await r(),l=performance.now())}}async function Ic(i,e,t){let n=new Kn(i),s=[];if(i.extensions.has("KHR_parallel_shader_compile")&&n._allocateTargets&&n._setSize)try{n._setSize(256);let o=n._allocateTargets();s.push(o);let a=new Kt(90,1,.1,100),c=new _i,l=new qe(new dn,new Bt({side:sn,depthWrite:!1,depthTest:!1}));s.push(l.geometry,l.material);let u=i.getRenderTarget(),h=i.toneMapping;i.toneMapping=yi,i.setRenderTarget(o);let f;try{f=Promise.all([i.compileAsync(e,a),i.compileAsync(l,a),i.compileAsync(new qe(n._lodPlanes[0],n._blurMaterial),c)])}finally{i.setRenderTarget(u),i.toneMapping=h}await Promise.race([f,new Promise(d=>setTimeout(d,1500))]),await fr(i,1500)}catch{}let{texture:r}=n.fromScene(e,t);n.dispose();for(let o of s)o.dispose();return r}function fr(i,e=2500){let t=i.getContext(),n=t.fenceSync?.(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n)return Promise.resolve();t.flush();let s=performance.now()+e;return new Promise(r=>{let o=()=>{let a=t.isContextLost();if(!a&&performance.now()<s&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(o,12);return}a||t.deleteSync(n),r()};setTimeout(o,12)})}function Cp(i=null){let e=(n,s={})=>new Yo({color:n,...s}),t=(n,s=.6,r=.05,o={})=>new Sn({color:n,roughness:s,metalness:r,envMap:i,envMapIntensity:.55,userData:{reflects:!0},...o});return{paint:e(12433582),wainscot:e(6650250),baseboard:e(2829878),slab:e(1052950),tile:e(16777215),brass:t(14263889,.32,.85),rug:e(3422534),wood:e(13082478),woodDark:e(7622970),laminate:e(15131612),steel:t(10134189,.42,.35),steelDark:t(3093308,.5,.4),plastic:t(1184536,.45,.05),plasticWhite:t(14869479,.4),fabric:e(2961986),fabricBlue:e(4022159),paper:e(15789799),cardboard:e(11636322),pot:e(11692619),tape:e(14857535),vertex:e(16777215,{vertexColors:!0}),lampBulb:new Sn({color:1709064,emissive:16763274,emissiveIntensity:2.2,roughness:.4}),glass:new Sn({color:11126510,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})}}function Pp(){let i=new mn;i.add(new qe(new Ki(60,32,16),new Bt({color:460813,side:sn})));let e=(t,n,s,r,o)=>{let a=new qe(new Nt(t,n),new Bt({color:new nt(s).multiplyScalar(r),side:jt}));a.position.set(...o),a.lookAt(0,0,0),i.add(a)};return e(30,16,hi.champagne,4.5,[-24,26,18]),e(10,26,hi.ice,2.6,[30,10,-14]),e(14,14,16777215,1.8,[0,40,2]),i}function Ip(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}async function Lp(i){let e=Pp();try{return await Ic(i,e,.04)}finally{Ip(e)}}function Dp(i){let e=Pp(),t=new Kn(i),{texture:n}=t.fromScene(e,.04);return t.dispose(),Ip(e),n}function Ih(i,e){i.traverse(t=>{let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let s of n)!s.userData.reflects||s.envMap===e||(s.envMap=e,s.needsUpdate=!0)})}var Ph=new Set;function Hn(i,e=512,t=512,{anisotropy:n=4,redraw:s=!1}={}){let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d"),a=new Zn(r);a.colorSpace=Wt,a.anisotropy=n,a.needsUpdate=!1;let c=!1;return a.userData.paint=()=>{c||(c=!0,Ph.delete(a),i(o,e,t),a.needsUpdate=!0)},Ph.add(a),s&&document.fonts&&document.fonts.ready.then(()=>{c&&(o.clearRect(0,0,e,t),i(o,e,t),a.needsUpdate=!0)}),a}var Fp=i=>i.userData.paint?.();function Np(){for(let i of[...Ph])i.userData.paint()}function ws(i,e=.55,t=.1){return t<.15?new Yo({map:i}):new Sn({map:i,roughness:e,metalness:t})}function di(i,e=1){return new Bt({map:i,color:new nt().setScalar(e),userData:{picture:e}})}function Up(i,e){let t=new gt,n=new Zi(11123932,3420202,1.5);t.add(n);let s=new qn(15988479,1.5);s.position.set(-7,15,10),s.castShadow=!0;let r=e.shadowSize;s.shadow.mapSize.set(r,r);let o=s.shadow.camera;o.left=-9,o.right=9,o.top=9,o.bottom=-9,o.near=2,o.far=42,s.shadow.bias=-4e-4,s.shadow.normalBias=.035,t.add(s,s.target);let a=new qn(9416938,.35);a.position.set(11,7,-5),t.add(a);let c=new Si(16763274,0,4,2),l=new Si(16763274,0,3.5,2);t.add(c,l),i.add(t);let u=new C,h=l.color.clone(),f=new nt(15988479),d=new nt(16765856),g=new nt(16734805),v="intensity"in s.shadow;return{group:t,setPractical(m,p){c.position.copy(m),u.copy(p)},update({unity:m=0,out:p=0,glow:y=0,glowAt:x=null}={}){let b=1-p;n.intensity=fi(1.5,.62,m)*(.04+.96*b),s.color.copy(f).lerp(d,m),s.intensity=fi(2.3,3.4,m)*b,v&&(s.shadow.intensity=fi(.5,1,m)),a.intensity=fi(.35,.7,m)*(.06+.94*b),c.intensity=6*m*b;let A=y>0&&x;l.position.copy(A?x:u),l.color.copy(A?g:h),l.intensity=A?.9*y:5*m*Math.max(0,1-p*2)}}}var kp=bs.fov[0][1],dr={fov:Vs(bs.fov),az:Vs(bs.az),el:Vs(bs.el),logDist:Vs(bs.dist.map(([i,e])=>[i,Math.log(e)])),tx:Vs(bs.tx),ty:Vs(bs.ty),tz:Vs(bs.tz)},Lh=Math.PI/180;function Op(i=null){let e=new Kt(kp,1,.5,160),t=40,n=!1;function s(c,l){let u=c/Math.max(1,l);e.aspect=u,n=u<.9;let h=Math.tan(kp*Lh/2),f=n?8.8:9.25,d=n?7.5:9.2;t=Math.max(f/h,d/(h*u)),e.setViewOffset(c,l,0,-Math.round(l*(n?.01:.075)),c,l),e.updateProjectionMatrix()}let r=new C,o=-1;function a(c,l=0){let u=en(l),h=fi(dr.az(c),ys.az,u)*Lh,f=fi(dr.el(c),ys.el,u)*Lh,d=Math.exp(dr.logDist(c)+Math.log(ys.closer)*u)*t;r.set(dr.tx(c),dr.ty(c),dr.tz(c)),i&&u&&r.lerp(i,u),e.position.set(r.x+d*Math.cos(f)*Math.sin(h),r.y+d*Math.sin(f),r.z+d*Math.cos(f)*Math.cos(h));let g=en(bt(c,...Lt.approach))*(1-en(bt(c,Lt.approach[1]-.03,Lt.approach[1]+.02)));e.position.y+=(n?0:.015)*g*Math.sin(c*260),e.lookAt(r);let v=dr.fov(c)*(n?1+.25*bt(c,...Lt.approach):1);Math.abs(v-o)>.01&&(o=v,e.fov=v,e.updateProjectionMatrix()),e.updateMatrixWorld()}return{camera:e,resize:s,update:a}}var Bp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ow=new _i(-1,1,1,-1,0,1),Dh=class extends Rt{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},aw=new Dh,Gs=class{constructor(e){this._mesh=new qe(aw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ow)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var so=class extends Bi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof _t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Eh.clone(e.uniforms),this.material=new _t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Gs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Qo=class extends Bi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Lc=class extends Bi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Dc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new so(Bp),this.copyPass.material.blending=Xi,this.clock=new wc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qo!==void 0&&(o instanceof Qo?n=!0:o instanceof Lc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fc=class extends Bi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new nt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var cw=`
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
  }`,lw=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,uw=`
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
  }`,hw=`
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
  }`,fw={uniforms:{tDiffuse:{value:null},resolution:{value:new le(1/1024,1/512)}},vertexShader:`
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
    }`},dw=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Nc=(i,e)=>new _t({vertexShader:dw,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}),Fh=class extends Bi{constructor({strength:e=.32,threshold:t=1,knee:n=.5}={}){super();let s=()=>new an(4,4,{type:Bn,depthBuffer:!1});this.near=[s(),s()],this.far=[s(),s()],this.bright=Nc(cw,{tDiffuse:{value:null},uTexel:{value:new le},uThreshold:{value:t},uKnee:{value:n}}),this.down=Nc(lw,{tDiffuse:{value:null},uTexel:{value:new le}}),this.blur=Nc(uw,{tDiffuse:{value:null},uDir:{value:new le}}),this.composite=Nc(hw,{tDiffuse:{value:null},tNear:{value:null},tFar:{value:null},uStrength:{value:e},uGrade:{value:0}}),this.composite.toneMapped=!1,this.quad=new Gs(this.bright)}setSize(e,t){let n=Math.max(2,Math.round(e/4)),s=Math.max(2,Math.round(t/4)),r=Math.max(2,Math.round(e/16)),o=Math.max(2,Math.round(t/16));this.near.forEach(a=>a.setSize(n,s)),this.far.forEach(a=>a.setSize(r,o)),this.srcSize=[e,t]}_run(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}_blur(e,t,n,s){let[r,o]=t;this.blur.uniforms.uDir.value.set(1/n,0),this.blur.uniforms.tDiffuse.value=r.texture,this._run(e,this.blur,o),this.blur.uniforms.uDir.value.set(0,1/s),this.blur.uniforms.tDiffuse.value=o.texture,this._run(e,this.blur,r)}render(e,t,n){let[s,r]=this.srcSize,[o,a]=[this.near[0].width,this.near[0].height],[c,l]=[this.far[0].width,this.far[0].height];this.bright.uniforms.tDiffuse.value=n.texture,this.bright.uniforms.uTexel.value.set(1/s,1/r),this._run(e,this.bright,this.near[0]),this._blur(e,this.near,o,a),this.down.uniforms.tDiffuse.value=this.near[0].texture,this.down.uniforms.uTexel.value.set(1/o,1/a),this._run(e,this.down,this.far[0]),this._blur(e,this.far,c,l),this._blur(e,this.far,c,l);let u=this.composite.uniforms;u.tDiffuse.value=n.texture,u.tNear.value=this.near[0].texture,u.tFar.value=this.far[0].texture,this._run(e,this.composite,this.renderToScreen?null:t)}dispose(){[...this.near,...this.far].forEach(e=>e.dispose()),[this.bright,this.down,this.blur,this.composite].forEach(e=>e.dispose()),this.quad.dispose()}},zp={[ch]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[li]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING"};function Hp(i,e){let t=`${e.toneMapping}|${e.outputColorSpace}`;i.userData.outputKey!==t&&(i.userData.outputKey=t,i.defines={},Ot.getTransfer(e.outputColorSpace)===Yt&&(i.defines.SRGB_TRANSFER=""),zp[e.toneMapping]&&(i.defines[zp[e.toneMapping]]=""),i.needsUpdate=!0)}function Vp(i,e,t){let n=new an(4,4,{type:Bn,samples:0}),s=new Dc(i,n);s.addPass(new Fc(e,t));let r=new Fh;s.addPass(r),Hp(r.composite,i);let o=new so(fw);return s.addPass(o),{render:()=>s.render(),sceneTarget:n,programs(){return Hp(r.composite,i),[[r.bright,!1],[r.down,!1],[r.blur,!1],[r.composite,!o.enabled],[o.material,!0]]},setSize(a,c,l){s.setPixelRatio(l),s.setSize(a,c),o.enabled=l<1.75,o.material.uniforms.resolution.value.set(1/(a*l),1/(c*l))},setBloom:a=>r.enabled=a,setGrade:a=>r.composite.uniforms.uGrade.value=a,dispose:()=>s.dispose()}}function Gp(){let i=new _t({transparent:!0,depthWrite:!1,blending:cn,uniforms:{uOpacity:{value:0},uReveal:{value:0},uColor:{value:new nt(hi.amber)}},vertexShader:`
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
      }`}),e=new qe(new Nt(140,140),i);return e.rotation.x=-Math.PI/2,e.position.y=-.62,e.renderOrder=-1,e.frustumCulled=!1,{group:e,update(t){i.uniforms.uReveal.value=fi(0,60,en(bt(t,...Lt.grid)));let n=fi(1,.22,en(bt(t,.14,.3)));i.uniforms.uOpacity.value=n*(1-en(bt(t,...Lt.unity)))}}}var $o=new C;function Ti(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;$o.copy(e),$o[n]=0,$o.normalize();let l=.5*o/(o+a),u=1-$o.angleTo(i)/c;return Math.sign($o[t])===1?u*l:a/(o+a)+l+l*(1-u)}var ro=class extends dn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,l=new C(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new C,v=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Ti(g,c,"z","y",r,n),f[p+1]=1-Ti(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-Ti(g,c,"z","y",r,n),f[p+1]=1-Ti(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-Ti(g,c,"x","z",r,e),f[p+1]=Ti(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Ti(g,c,"x","z",r,e),f[p+1]=1-Ti(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-Ti(g,c,"x","y",r,e),f[p+1]=1-Ti(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=Ti(g,c,"x","y",r,e),f[p+1]=1-Ti(g,c,"y","x",r,t);break}}};function Xp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Rt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Wp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let g=Wp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Wp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new yt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Nh(i,e){if(e===mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Zo||e===Ec){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Zo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Uh=new Map;function kh(i,e,t,n,s){let r=`${i},${e},${t},${n},${s}`,o=Uh.get(r);return o||Uh.set(r,o=new ro(i,e,t,n,s)),new Rt().copy(o)}function jp(){Uh.clear()}var qp=()=>new cr({color:hi.amber,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});function Ut({size:i,at:e=[0,0,0],material:t,radius:n=.04,wire:s=!0,keepWire:r=0,fx:o="drop",drop:a=3,dir:c=new C(0,-3,0),geometry:l=null,shadow:u=!0}){let[h,f,d]=i,g=l;if(!g){let A=Math.max(.004,Math.min(n,Math.min(h,f,d)/2-.002));g=kh(h,f,d,A>.03?3:2,A),g.translate(0,f/2,0)}let v=t.clone();v.alphaHash=!0,v.transparent=!1,v.opacity=0;let m=new qe(g,v);m.receiveShadow=!0,m.userData.shadowCaster=u;let p=new gt;p.add(m),p.position.set(e[0],e[1],e[2]),p.visible=!1;let y=null;if(s==="edges")y=new lr(new Wo(g,25),qp()),p.add(y);else if(s){let A=new dn(h,f,d).translate(0,f/2,0);y=new lr(new Wo(A),qp()),A.dispose(),p.add(y)}let x=p.position.clone();function b(A){let E=A>5e-4;if(p.visible=E,!E)return;let S=bt(A,.06,.8);switch(o){case"drop":{p.position.y=x.y+a*(1-Ch(S));let R=Math.sin(Math.PI*bt(A,.62,.9));p.scale.y=1-.035*R;break}case"rise":p.scale.y=Math.max(.001,io(bt(A,.04,.85)));break;case"slide":p.position.copy(x).addScaledVector(c,1-Ch(S));break;case"pop":p.scale.setScalar(Math.max(.001,Cc(bt(A,.04,.8),1.2)));break}if(v.opacity=en(bt(A,.34,.8)),m.castShadow=u&&A>.6,y){let R=en(bt(A,.02,.2)),w=en(bt(A,.68,1));y.material.opacity=R*(1-(1-r)*w)*.9}}return{root:p,mesh:m,mat:v,set:b,rest:x}}function wt(i,e,t={}){return Ut({size:[1,1,1],geometry:i,material:e,wire:!1,fx:"drop",drop:2.4,shadow:!1,...t})}function Vn(i){let e=Xp(i.map(t=>t.index?t.toNonIndexed():t));return i.forEach(t=>t.dispose()),e}function Qn(i,e,t,n=.55){let s=t>1?e/(t-1)*n:0;return bt(i,s,s+1-n)}var Yp={blender:{color:"#E87D0D",path:"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"},unity:{color:"#FFFFFF",path:"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"}};var pw='"Inter", "Segoe UI", system-ui, sans-serif';function Kp(i,e,t,n,s,r=1){let o=Yp[e];i.save(),i.translate(t,n),i.scale(s/24,s/24),i.globalAlpha=r,i.fillStyle=o.color,i.fill(new Path2D(o.path)),i.restore()}var Jp=(i,e,t,n,s,r)=>{if(i.roundRect){i.roundRect(e,t,n,s,r);return}r=Math.min(r,n/2,s/2),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()},Pt=(i,e,t,n,s,r,o=0)=>{i.fillStyle=r,o?(i.beginPath(),Jp(i,e,t,n,s,o),i.fill()):i.fillRect(e,t,n,s)},Gn=(i,e,t,n,s,r,o=500,a="left")=>{i.font=`${o} ${s}px ${pw}`,i.fillStyle=r,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)};function Zp(i,e,t,n,{fill:s,line:r,outline:o,lit:a}){let c=(u,h,f)=>[e+(u-f)*n*.866,t+(u+f)*n*.5-h*n],l=(u,h,f,d=1.5)=>{i.beginPath(),u.forEach(([g,v],m)=>m?i.lineTo(g,v):i.moveTo(g,v)),i.closePath(),h&&(i.fillStyle=h,i.fill()),f&&(i.strokeStyle=f,i.lineWidth=d,i.stroke())};l([c(-1,0,-1),c(1,0,-1),c(1,0,1),c(-1,0,1)],s.floor,r),l([c(-1,0,-1),c(1,0,-1),c(1,1,-1),c(-1,1,-1)],s.wallB,r),l([c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1)],s.wallA,r),l([c(-.95,0,-.6),c(-.8,0,-.6),c(-.8,.3,-.6),c(-.95,.3,-.6)],null,null),l([c(-.95,.28,-.6),c(-.8,.28,-.6),c(-.8,.28,.6),c(-.95,.28,.6)],s.desk,r),l([c(-.3,.28,.1),c(.4,.28,.1),c(.4,.28,.6),c(-.3,.28,.6)],s.desk,o||r,o?2.6:1.5),a&&(i.fillStyle=a,i.beginPath(),i.arc(...c(0,.5,.4),n*.05,0,7),i.fill())}function oo(){return Hn((i,e,t)=>{Pt(i,0,0,e,t,"#232323"),Pt(i,0,0,e,40,"#1d1d1d"),Kp(i,"blender",12,7,26),["File","Edit","Render","Window","Help"].forEach((c,l)=>Gn(i,c,56+l*62,20,15,"#c9c9c9")),["Layout","Modeling","Sculpting","Shading"].forEach((c,l)=>{Pt(i,e-380+l*92,8,84,26,l===1?"#3f3f3f":"#2b2b2b",6),Gn(i,c,e-338+l*92,21,13,l===1?"#f0f0f0":"#a8a8a8",500,"center")});let n=50,s=46,r=e-50-270,o=t-46-90,a=i.createLinearGradient(0,s,0,s+o);a.addColorStop(0,"#404040"),a.addColorStop(1,"#565656"),i.fillStyle=a,i.fillRect(n,s,r,o),i.save(),i.beginPath(),i.rect(n,s,r,o),i.clip(),i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=1;for(let c=-14;c<=14;c++)i.beginPath(),i.moveTo(n+r/2+c*60,s+o*.52),i.lineTo(n+r/2+c*200,s+o),i.stroke();for(let c=0;c<9;c++){let l=s+o*.52+c*c*o*.5/60;i.beginPath(),i.moveTo(n,l),i.lineTo(n+r,l),i.stroke()}i.strokeStyle="rgba(203,68,68,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(n,s+o*.78),i.lineTo(n+r,s+o*.7),i.stroke(),i.strokeStyle="rgba(112,171,58,0.85)",i.beginPath(),i.moveTo(n+r*.52,s+o*.5),i.lineTo(n+r*.62,s+o),i.stroke(),Zp(i,n+r*.5,s+o*.5,150,{fill:{floor:"#6a6a6a",wallA:"#7a7a7a",wallB:"#8b8b8b",desk:"#a0a0a0"},line:"rgba(30,30,30,0.9)",outline:"#f5a623"}),i.restore(),Gn(i,"User Perspective",n+12,s+16,12,"rgba(255,255,255,0.7)"),Gn(i,"(1) Lab",n+12,s+32,11,"rgba(255,255,255,0.5)");for(let c=0;c<9;c++)Pt(i,10,54+c*42,30,30,c===1?"#4772b3":"#333",5);Pt(i,e-264,46,264,210,"#282828"),Gn(i,"Scene Collection",e-250,62,13,"#dcdcdc",600),["Lab","Walls","Desks","Chairs","Workstation","Monitor","Headset"].forEach((c,l)=>{Pt(i,e-250+(l?14:0),82+l*22,6,6,l===5?"#f5a623":"#7a7a7a",3),Gn(i,c,e-236+(l?14:0),86+l*22,12,l===5?"#f5a623":"#bcbcbc")}),Pt(i,e-264,262,264,t-262-90,"#2b2b2b"),["Location","Rotation","Scale"].forEach((c,l)=>{Gn(i,c,e-250,286+l*60,12,"#c4c4c4",600);for(let u=0;u<3;u++)Pt(i,e-250+u*78,298+l*60,72,22,"#3d3d3d",4)}),Pt(i,0,t-84,e,84,"#262626");for(let c=0;c<40;c++)Pt(i,60+c*22,t-60,1,c%5?8:16,"#555");[180,320,470,640].forEach(c=>{i.save(),i.translate(c,t-30),i.rotate(Math.PI/4),Pt(i,-6,-6,12,12,"#f5a623"),i.restore()})},1024,640)}function Uc(){return Hn((i,e,t)=>{Pt(i,0,0,e,t,"#383838"),Pt(i,0,0,e,44,"#282828"),Kp(i,"unity",12,8,28),["File","Edit","Assets","GameObject","Window"].forEach((c,l)=>Gn(i,c,56+l*70,22,14,"#cfcfcf")),Pt(i,e/2-70,8,44,28,"#4c8be6",5),i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2-55,15),i.lineTo(e/2-55,29),i.lineTo(e/2-43,22),i.fill(),Pt(i,e/2-20,8,44,28,"#4a4a4a",5),Pt(i,e/2+28,8,44,28,"#4a4a4a",5),Pt(i,0,44,200,t-44-190,"#2f2f2f"),Gn(i,"Hierarchy",12,62,13,"#e0e0e0",600),[["SampleScene",0],["Lab",1],["Walls",2],["Desks",2],["XR Origin",1],["Workstation",1],["Monitor",2],["Headset",2]].forEach(([c,l],u)=>{c==="Monitor"&&Pt(i,0,78+u*24,200,24,"#2c5d87"),Gn(i,c,16+l*16,91+u*24,13,c==="Monitor"?"#ffffff":"#c8c8c8")});let s=204,r=e-204-270,o=t-44-190,a=i.createLinearGradient(0,44,0,44+o);a.addColorStop(0,"#4b6f97"),a.addColorStop(1,"#a9bccd"),i.fillStyle=a,i.fillRect(s,44,r,o),i.save(),i.beginPath(),i.rect(s,44,r,o),i.clip(),Zp(i,s+r*.5,44+o*.55,165,{fill:{floor:"#6f747e",wallA:"#c9c2b6",wallB:"#d6cfc2",desk:"#c79f6e"},line:"rgba(20,24,32,0.55)",outline:"#ff9f1a",lit:"#ffd28a"}),i.restore(),Gn(i,"Scene",s+10,62,13,"#e6e6e6",600),i.strokeStyle="#e04b4b",i.lineWidth=3,i.beginPath(),i.moveTo(s+r-60,96),i.lineTo(s+r-30,108),i.stroke(),i.strokeStyle="#7fc043",i.beginPath(),i.moveTo(s+r-60,96),i.lineTo(s+r-60,62),i.stroke(),i.strokeStyle="#4c8be6",i.beginPath(),i.moveTo(s+r-60,96),i.lineTo(s+r-88,110),i.stroke(),Pt(i,e-266,44,266,t-44-190,"#2f2f2f"),Gn(i,"Inspector",e-254,62,13,"#e0e0e0",600),Gn(i,"Monitor",e-254,92,15,"#ffffff",600),["Transform","Mesh Renderer","XR Simple Interactable"].forEach((c,l)=>{Pt(i,e-258,112+l*88,250,26,"#3c3c3c",3),Pt(i,e-250,121+l*88,8,8,"#4c8be6",2),Gn(i,c,e-234,126+l*88,12,"#dcdcdc",600);for(let u=0;u<3;u++)Pt(i,e-250,146+l*88+u*18,232-u*40,9,"#454545",2)}),Pt(i,0,t-186,e,186,"#2b2b2b"),Gn(i,"Project",12,t-168,13,"#e0e0e0",600),["Models","Materials","Scenes","Scripts","Prefabs","XR"].forEach((c,l)=>{Pt(i,20+l*130,t-138,100,70,"#3a3a3a",6),Pt(i,20+l*130+28,t-128,44,34,"#7f8a99",4),Gn(i,c,70+l*130,t-50,12,"#cfcfcf",500,"center")})},1024,640)}function ao(i=0){return Hn((e,t,n)=>{Pt(e,0,0,t,n,"#1e1f24"),Pt(e,0,0,t,34,"#2a2b31"),Pt(e,0,34,220,n-34,"#232429");for(let r=0;r<14;r++)Pt(e,18+r%3*14,56+r*24,90+(r*37+i*11)%90,8,r===4?"#5b8fd9":"#4a4d57",3);let s=["#c586c0","#9cdcfe","#dcdcaa","#569cd6","#ce9178","#6a9955"];for(let r=0;r<24;r++){let o=250+(r%4===2?30:0)+(r%7===3?30:0);for(let a=0;a<3+(r+i)%3;a++){let c=40+((r+1)*(a+3)*37+i*17)%120;Pt(e,o,60+r*22,c,9,s[(r+a+i)%s.length],3),o+=c+12}}},1024,640)}function Qp(){return Hn((i,e,t)=>{Pt(i,0,0,e,t,"#f3f3ef");let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(0,0,0,0.05)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.lineCap="round",i.lineJoin="round",[[90,"Blender","#d0701a"],[380,"Unity","#2a2f3a"],[670,"XR","#2c6db4"]].forEach(([r,o,a])=>{i.strokeStyle=a,i.lineWidth=5,i.beginPath(),Jp(i,r,130,220,110,14),i.stroke(),i.font='600 44px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.fillText(o,r+110,188)}),i.strokeStyle="#333",i.lineWidth=5,[[318,372],[608,662]].forEach(([r,o])=>{i.beginPath(),i.moveTo(r,186),i.lineTo(o,186),i.moveTo(o-16,170),i.lineTo(o,186),i.lineTo(o-16,202),i.stroke()}),i.strokeStyle="#3a7a3a",i.lineWidth=4,i.strokeRect(120,300,220,150),i.beginPath(),i.moveTo(120,360),i.lineTo(230,360),i.lineTo(230,450),i.moveTo(230,300),i.lineTo(230,330),i.stroke(),i.strokeStyle="#a33",i.lineWidth=3;for(let r=0;r<4;r++)i.beginPath(),i.moveTo(440,330+r*34),i.lineTo(600+r*53%110,330+r*34+(r%2*6-3)),i.stroke();i.fillStyle="#f7e27a",i.fillRect(760,300,130,120),i.strokeStyle="rgba(0,0,0,0.35)",i.lineWidth=3;for(let r=0;r<4;r++)i.beginPath(),i.moveTo(776,332+r*20),i.lineTo(870-r%2*28,332+r*20),i.stroke()},1024,460,{redraw:!0})}function $p(){return Hn((i,e,t)=>{let n=e/2;i.fillStyle="#f4f2ec",i.beginPath(),i.arc(n,n,n,0,7),i.fill(),i.strokeStyle="#2c2f38";for(let s=0;s<12;s++){let r=s/12*Math.PI*2;i.lineWidth=s%3?4:8,i.beginPath(),i.moveTo(n+Math.sin(r)*n*.78,n-Math.cos(r)*n*.78),i.lineTo(n+Math.sin(r)*n*.9,n-Math.cos(r)*n*.9),i.stroke()}i.lineCap="round",i.lineWidth=9,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(-1.05)*n*.5,n-Math.cos(-1.05)*n*.5),i.stroke(),i.lineWidth=6,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(.35)*n*.72,n-Math.cos(.35)*n*.72),i.stroke()},256,256)}function e0(i="#8f9bab"){return Hn((e,t,n)=>{Pt(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=4,e.strokeRect(6,6,t/2-9,n-12),e.strokeRect(t/2+3,6,t/2-9,n-12),e.fillStyle="rgba(0,0,0,0.42)";for(let s=0;s<2;s++)for(let r=0;r<6;r++)Pt(e,24+s*(t/2),34+r*12,t/2-48,5,"rgba(0,0,0,0.42)",2);Pt(e,t/2-22,n*.5,10,70,"#d9dbe0",4),Pt(e,t/2+12,n*.5,10,70,"#d9dbe0",4)},256,640)}function t0(i="#dedbd3"){return Hn((e,t,n)=>{Pt(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=4;for(let s=0;s<3;s++){let r=8+s*(n/3);e.strokeRect(8,r,t-16,n/3-12),Pt(e,t/2-40,r+(n/3-12)/2-4,80,8,"#8a8f99",4)}},256,256)}function n0(){return Hn((i,e,t)=>{for(let n=0;n<9;n++){let s=n/9*t;Pt(i,0,s,e,t/9-8,"#e6e2d8"),Pt(i,0,s+t/9-8,e,8,"rgba(60,55,45,0.55)")}},128,512)}function kc(){return Hn((i,e,t)=>{Pt(i,0,0,e,t,"#1b1c21");for(let n=0;n<5;n++)for(let s=0;s<16;s++)Pt(i,14+s*30,14+n*26,26,22,"#2e3038",4);Pt(i,110,118,260,22,"#2e3038",4)},512,160)}function i0(){return Hn((i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5f86b8"),n.addColorStop(.55,"#a9c1dc"),n.addColorStop(1,"#f0d9b5"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(70,86,100,0.55)";for(let s=0;s<14;s++){let r=40+s*53%60,o=24+s*37%70;i.fillRect(s*(e/14),t-o,r,o)}},1024,256)}function s0(){return Hn((i,e,t)=>{Pt(i,0,0,e,t,"#eef0f2"),i.strokeStyle="#3d6db0",i.lineWidth=2,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t*.45),i.lineTo(e*.55,t*.45),i.lineTo(e*.55,t-30),i.moveTo(e*.55,30),i.lineTo(e*.55,t*.22),i.stroke(),i.strokeStyle="#8fa8c8",i.lineWidth=1;for(let n=1;n<12;n++)i.beginPath(),i.moveTo(30+n*((e-60)/12),30),i.lineTo(30+n*((e-60)/12),t-30),i.stroke();i.fillStyle="#3d6db0",[[70,60],[150,60],[230,60],[e*.7,t*.7]].forEach(([n,s])=>i.fillRect(n,s,34,22))},512,320)}function r0(){return Hn((i,e,t)=>{i.strokeStyle="rgba(226,181,63,0.95)",i.lineWidth=16,i.lineCap="butt";let n=20,s=130;[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([r,o,a,c])=>{i.beginPath(),i.moveTo(r+a*s,o),i.lineTo(r,o),i.lineTo(r,o+c*s),i.stroke()})},512,512)}function o0({materials:i}){let e=new gt,t=Rc.half*2,n=Ut({size:[t+.4,.5,t+.4],at:[0,-.6,0],material:i.slab,radius:.08,fx:"slide",dir:new C(0,-6,0),shadow:!1}),s=Ut({size:[t+.46,.05,t+.46],at:[0,-.42,0],material:i.brass,radius:.012,fx:"slide",dir:new C(0,0,0),wire:!1,shadow:!1});e.add(n.root,s.root);let r=t,o=r*r,a=new dn(.985,.06,.985).translate(0,.03,0),c=new Oi(a,i.tile,o);c.receiveShadow=!0,c.frustumCulled=!1;let l=new Float32Array(o),u=[],h=new nt(5659496),f=new nt(6580856),d=new nt;for(let b=0;b<r;b++)for(let A=0;A<r;A++){let E=b*r+A,S=b-r/2+.5,R=A-r/2+.5;u.push([S,R]),l[E]=Math.hypot(S-bn.workstation[0],R-bn.workstation[2])/9*.6+$i(E)*.06,d.copy(h).lerp(f,((b+A)%2?.5:.1)+$i(E+9)*.35),c.setColorAt(E,d)}e.add(c);let g=new ln,v=-1;function m(b){if(b!==v){v=b;for(let A=0;A<o;A++){let E=bt(b,l[A],l[A]+.4),[S,R]=u[A],w=E<=0?1e-4:Math.max(1e-4,Cc(E,1.1));g.position.set(S,-.06-1.3*(1-io(E)),R),g.scale.set(w,w,w),g.updateMatrix(),c.setMatrixAt(A,g.matrix)}c.instanceMatrix.needsUpdate=!0}}let p=Ut({size:[3.9,.02,3.3],at:[bn.workstation[0],0,bn.workstation[2]+.55],material:i.rug,radius:.008,fx:"drop",drop:2.2,wire:!1,shadow:!1});e.add(p.root);let y=new Bt({map:r0(),transparent:!0,opacity:0,depthWrite:!1,color:12566463}),x=new qe(new Nt(2.9,2.9),y);return x.rotation.x=-Math.PI/2,x.position.set(3.4,.004,3),x.renderOrder=1,e.add(x),{group:e,update(b){n.set(bt(b,...Lt.slab)),s.set(bt(b,...Lt.trim)),m(bt(b,...Lt.tiles));let A=bt(b,...Lt.rug);p.set(A),y.opacity=en(bt(A,.4,1))*.85}}}function Dt(i,e,t,n=[0,0,0],s=.012,r=null){let o=Math.max(.003,Math.min(s,Math.min(i,e,t)/2-.001)),a=kh(i,e,t,o>.03?3:o>.012?2:1,o).translate(0,e/2,0);return r&&(r[0]&&a.rotateX(r[0]),r[1]&&a.rotateY(r[1]),r[2]&&a.rotateZ(r[2])),a.translate(n[0],n[1],n[2])}function zi(i,e,t,n=[0,0,0],s=20){return new Yi(i,e,t,s).translate(0,t/2,0).translate(n[0],n[1],n[2])}function Oh(i,e=[0,0,0],t=10){return new Ki(i,t,Math.max(6,t-2)).translate(e[0],e[1],e[2])}function Oc(i,e){let t=new nt(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([t.r,t.g,t.b],r*3);return i.setAttribute("color",new yt(s,3)),i}function St(i,e,t,n,s=0){return s&&i.rotateY(s),i.translate(e,t,n)}function pr(i,e,t,n,s=0){let r=new Nt(i.screen.w,i.screen.h).translate(0,i.screen.y,i.screen.z);return St(r,e,t,n,s)}var ea=null;function co(){return ea||(ea=mw()),{base:ea.base.clone(),fabric:ea.fabric.clone()}}function a0(){ea=null}function mw(){let i=[];for(let n=0;n<5;n++){let s=n/5*Math.PI*2,r=Dt(.34,.03,.05,[.17,.07,0],.01);r.rotateY(s),i.push(r);let o=Math.cos(s)*.34,a=-Math.sin(s)*.34;i.push(zi(.035,.035,.05,[o,0,a],10))}let e=Vn([...i,zi(.032,.032,.34,[0,.08,0],12),Dt(.44,.03,.4,[0,.4,0],.01),Dt(.04,.24,.05,[0,.4,-.26],.01),Dt(.05,.04,.34,[-.29,.62,-.05],.015),Dt(.05,.04,.34,[.29,.62,-.05],.015),Dt(.03,.2,.03,[-.29,.44,-.05],.008),Dt(.03,.2,.03,[.29,.44,-.05],.008)]),t=Vn([Dt(.5,.09,.48,[0,.42,.02],.04),Dt(.46,.5,.07,[0,.66,-.27],.04,[-.12,0,0])]);return{base:e,fabric:t}}function ta(i,e){return{body:Vn([Dt(i+.06,e+.06,.045,[0,.15,0],.02),Dt(.09,.16999999999999998,.05,[0,0,-.045],.01),Dt(.34,.02,.22,[0,0,0],.01)]),screen:{w:i,h:e,y:.15+.03+e/2,z:.0235},top:.15+e+.06}}var Bc=()=>Dt(.46,.022,.16,[0,0,0],.008),zc=()=>Dt(.06,.028,.1,[0,0,0],.025);function Bh(){return{base:Dt(.5,.02,.34,[0,0,0],.01),lid:Dt(.5,.33,.015,[0,.02,-.16],.008,[-.22,0,0])}}var Ws=()=>Vn([zi(.045,.04,.1,[0,0,0],14),Dt(.02,.06,.03,[.06,.02,0],.008)]);function Hc(){return{body:Vn([zi(.09,.1,.02,[0,0,0],16),Dt(.025,.42,.025,[0,.02,0],.008,[.15,0,0]),Dt(.025,.36,.025,[.04,.4,.06],.008,[-.75,0,0]),zi(.02,.11,.14,[.04,.6,-.16],16).rotateX(0)]),bulb:Oh(.035,[.04,.6,-.14],10)}}function zh(i=1){let e=i,t=[],n=[5144395,6066002,4288066,6922330];for(let s=0;s<9;s++){let r=s/9*Math.PI*2+s*.7,o=(.1+s%3*.05)*e,a=Oh(.13*e,[Math.cos(r)*o,(.32+s%4*.08)*e,Math.sin(r)*o],8);a.scale(1,1.25,1),t.push(Oc(a,n[s%n.length]))}return t.push(Oc(Oh(.16*e,[0,.5*e,0],8),n[1])),{pot:Vn([zi(.15*e,.11*e,.24*e,[0,0,0],16),zi(.155*e,.155*e,.03*e,[0,.24*e,0],16)]),leaves:Vn(t)}}function c0(){return{shell:Vn([Dt(.4,.22,.26,[0,.02,0],.07),Dt(.46,.05,.04,[0,.13,-.12],.02)]),dark:Vn([Dt(.33,.14,.02,[0,.06,.135],.03),Dt(.3,.13,.05,[0,.055,-.15],.04),new Ji(.17,.018,8,24,Math.PI).rotateX(Math.PI/2).translate(0,.14,-.28)])}}var Hh=()=>Vn([new Ji(.05,.011,8,20).rotateX(-.9).translate(0,.07,.03),new fc(.022,.09,4,10).rotateX(Math.PI/2-.25).translate(0,.03,-.03)]);function l0({materials:i}){let e=new gt,t=Rc.wallH,n=x=>(e.add(x.root),x),s=n(Ut({size:[.3,t,10.3],at:[-5.15,0,-.15],material:i.paint,radius:.02,fx:"rise"})),r=n(Ut({size:[10,t,.3],at:[0,0,-5.15],material:i.paint,radius:.02,fx:"rise"})),o=[],a=(x,b,A)=>{n(x),o.push({p:x,wallKey:b,order:A})},c=new C(.6,0,0),l=new C(0,0,.6);a(Ut({size:[.06,1.05,10],at:[-4.97,0,0],material:i.wainscot,radius:.015,fx:"slide",dir:c,wire:!1}),"wallA",0),a(Ut({size:[9.94,1.05,.06],at:[.03,0,-4.97],material:i.wainscot,radius:.015,fx:"slide",dir:l,wire:!1}),"wallB",0),a(Ut({size:[.09,.03,10],at:[-4.955,1.05,0],material:i.brass,radius:.01,fx:"slide",dir:c,wire:!1,shadow:!1}),"wallA",1),a(Ut({size:[9.94,.03,.09],at:[.03,1.05,-4.955],material:i.brass,radius:.01,fx:"slide",dir:l,wire:!1,shadow:!1}),"wallB",1),a(Ut({size:[.04,.12,10],at:[-4.93,0,0],material:i.baseboard,radius:.01,fx:"slide",dir:c,wire:!1}),"wallA",1),a(Ut({size:[9.94,.12,.04],at:[.03,0,-4.93],material:i.baseboard,radius:.01,fx:"slide",dir:l,wire:!1}),"wallB",1),a(Ut({size:[.36,.05,10.36],at:[-5.15,t,-.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallA",2),a(Ut({size:[10.06,.05,.36],at:[0,t,-5.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallB",2);let u=n(Ut({size:[.4,t+.06,.4],at:[-4.8,0,-4.8],material:i.paint,radius:.03,fx:"rise"})),h=di(i0(),.9),f=[],d=x=>(f.push(n(x)),x),g=d(Ut({size:[.02,1.62,6],at:[-4.985,1.1,-.7],material:h,radius:.004,fx:"slide",dir:new C(.4,0,0),wire:!1,shadow:!1})),v=(x,b,A=i.plasticWhite)=>d(Ut({size:x,at:b,material:A,radius:.01,fx:"drop",drop:1.2,wire:!1}));v([.1,.06,6.2],[-4.95,2.72,-.7]),v([.1,.05,6.2],[-4.95,1.08,-.7]),[-3.7,-1.7,.3,2.3].forEach(x=>v([.1,1.66,.07],[-4.95,1.08,x])),v([.26,.04,6.4],[-4.88,1.04,-.7],i.laminate),d(Ut({size:[.03,.62,6],at:[-4.93,2.1,-.7],material:di(n0(),.95),radius:.004,fx:"drop",drop:1,wire:!1,shadow:!1})),v([.1,.08,6.1],[-4.93,2.72,-.7],i.plasticWhite),d(Ut({size:[3,1.4,.03],at:[1.1,.95,-4.97],material:di(Qp(),1),radius:.008,fx:"slide",dir:new C(0,0,.5),wire:!1,shadow:!1})),v([3.1,1.5,.02],[1.1,.9,-4.99],i.steel),v([3,.04,.09],[1.1,.9,-4.93],i.steel),d(Ut({size:[.6,.6,.01],at:[3.95,2.72,-4.985],geometry:new ps(.3,40),material:di($p(),1),fx:"drop",drop:1,wire:!1,shadow:!1})),d(Ut({size:[.66,.66,.05],at:[3.95,2.72,-4.975],geometry:new Ji(.31,.03,8,40),material:i.brass,fx:"drop",drop:1,wire:!1,shadow:!1})),d(Ut({size:[1.3,2.2,.04],at:[3.85,0,-4.98],material:i.slab,radius:.006,fx:"slide",dir:new C(0,0,.5),wire:!1,shadow:!1})),v([.09,2.24,.14],[3.2,0,-4.93],i.woodDark),v([.09,2.24,.14],[4.5,0,-4.93],i.woodDark),v([1.4,.09,.14],[3.85,2.2,-4.93],i.woodDark);let m=d(Ut({size:[1.02,2.1,.05],at:[4.42,0,-4.86],geometry:Dt(1.02,2.1,.05,[-.51,0,0],.012),material:i.wood,radius:.012,fx:"drop",drop:1.4,wire:!1}));m.root.rotation.y=.62;let p=d(Ut({size:[.12,.04,.09],at:[4.42,1,-4.86],geometry:Dt(.12,.04,.09,[-.9,0,0],.01),material:i.brass,radius:.01,fx:"drop",drop:1.4,wire:!1,shadow:!1}));p.root.rotation.y=.62;let y={wallA:Lt.wallA,wallB:Lt.wallB,corner:Lt.corner};return{group:e,update(x){let b=S=>bt(x,...y[S]);s.set(b("wallA")),r.set(b("wallB")),u.set(b("corner"));for(let{p:S,wallKey:R,order:w}of o)S.set(bt(b(R),.35+w*.12,.85+w*.08));let A=bt(x,...Lt.glazing);f.forEach((S,R)=>S.set(Qn(A,R,f.length,.7)));let E=en(bt(x,...Lt.unity));g.mat.color.setScalar(g.mat.userData.picture=fi(.8,1.15,E))}}}async function u0({materials:i,rest:e}){let t=new gt,n=bn.deskX,s=[],r=[],o=x=>(t.add(x.root),s.push(x),x),a=x=>(t.add(x.root),r.push(x),x),c=x=>o(Ut({size:[.76,.72,.04],at:[n,0,x],material:i.laminate,radius:.008,fx:"drop",drop:3.2})),l=ws(t0(),.6),u=x=>o(Ut({size:[.5,.68,.7],at:[n-.15,0,x],material:l,radius:.012,fx:"drop",drop:3.2}));c(2.67),u(1.9),c(.55),c(-1.65),u(-3.45),c(-3.97),o(Ut({size:[.84,.04,6.7],at:[n,.72,-.65],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1})),await e();let h=[{tex:oo(),gain:.85},{tex:ao(1),gain:.85},{tex:Uc(),gain:.85}],f=[-.12,.28,-.3],d=[-2.3,-.55,.95],g=kc(),v=[],m=[];for(let[x,b]of bn.deskStations.entries()){await e();let A=ta(.86,.52);a(wt(St(A.body,n-.05,.76,b,Math.PI/2),i.plastic,{shadow:!0})),a(wt(pr(A,n-.05,.76,b,Math.PI/2),di(h[x].tex,h[x].gain),{shadow:!1})),a(wt(St(Bc(),n+.3,.76,b,Math.PI/2),ws(g,.5))),a(wt(St(zc(),n+.3,.76,b+.36),i.plastic)),a(wt(St(Dt(.22,.48,.46,[0,0,0],.02),n-.05,0,d[x],Math.PI/2),i.plastic,{drop:3})),await e();let E=co();await e();let S=-Math.PI/2+f[x];a(wt(St(E.base,n+1.15,0,b+.1,S),i.steelDark,{drop:3.4,shadow:!0})),a(wt(St(E.fabric,n+1.15,0,b+.1,S),x===1?i.fabricBlue:i.fabric,{drop:3.4,shadow:!0}))}await e();let p=Hc();a(wt(St(p.body,n-.22,.76,bn.deskStations[0]-.62,Math.PI/2),i.steelDark));let y=a(wt(St(p.bulb,n-.22,.76,bn.deskStations[0]-.62,Math.PI/2),i.lampBulb.clone(),{shadow:!1}));return v.push(y),m.push(new C(n-.02,1.35,bn.deskStations[0]-.5)),a(wt(St(Ws(),n+.28,.76,bn.deskStations[1]-.5),i.plasticWhite)),a(wt(St(Dt(.22,.03,.3,[0,0,0],.004),n+.3,.76,bn.deskStations[1]+.55,.3),i.paper)),a(wt(St(Ws(),n+.25,.76,bn.deskStations[2]-.5,1.2),i.pot)),{group:t,lampPositions:m,bulbs:v,update(x){let b=bt(x,...Lt.desks);s.forEach((E,S)=>E.set(Qn(b,S,s.length,.6)));let A=bt(x,...Lt.props);r.forEach((E,S)=>E.set(Qn(A,S,r.length,.62)))}}}async function h0({materials:i,rest:e}){let t=new gt,n=[],s=[];[[-4.4,"#8593a6"],[-3.55,"#7c8f9c"]].forEach(([p,y])=>{let x=Ut({size:[.8,2,.55],at:[p,0,-4.68],material:ws(e0(y),.5,.25),radius:.015,fx:"rise"});t.add(x.root),n.push(x)}),await e();let r=-2.05,o=-4.76,a=[.02,.55,1.05,1.55,2.03],c=Vn([Dt(.04,2.06,.38,[-.83,0,0],.006),Dt(.04,2.06,.38,[.83,0,0],.006),...a.map(p=>Dt(1.66,.03,.38,[0,p,0],.006))]),l=Ut({size:[1.7,2.06,.38],at:[r,0,o],geometry:c,material:i.steel,fx:"rise"});t.add(l.root),n.push(l),await e();let u=[9187129,3103372,3042127,8092546,13672762,3356223,13222836],h=[11636322,10846810,12294768],f=[5597834,7304320,4942691],d=[],g=0,v=()=>$i(g++*1.37+3.1);for(let[p,y]of a.slice(0,4).entries()){let x=-.78,b=y+.03;for(;x<.7;){let A,E,S,R;if(p===0?(A=.28+v()*.12,E=.26+v()*.1,S=.3,R=f[Math.floor(v()*f.length)]):p===2&&v()>.4?(A=.28+v()*.14,E=.3+v()*.12,S=.32,R=h[Math.floor(v()*h.length)]):(A=.05+v()*.04,E=.3+v()*.12,S=.27,R=u[Math.floor(v()*u.length)]),x+A>.8)break;d.push(Oc(Dt(A,E,S,[x+A/2,b,0],.004),R)),x+=A+(p===0||p===2?.04:.005),p>=1&&v()>.9&&(x+=.16),await e()}}let m=Ut({size:[1.7,1.7,.38],at:[r,0,o],geometry:Vn(d),material:i.vertex,radius:.01,fx:"drop",drop:2.6,wire:!1});return t.add(m.root),s.push(m),{group:t,update(p){let y=bt(p,...Lt.storage);n.forEach((x,b)=>x.set(Qn(y,b,n.length,.5))),s.forEach(x=>x.set(bt(y,.55,1)))}}}async function f0({materials:i,rest:e}){let[t,,n]=bn.island,s=new gt,r=[],o=[],a=d=>(s.add(d.root),r.push(d),d),c=d=>(s.add(d.root),o.push(d),d);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([d,g])=>a(Ut({size:[.07,.71,.07],at:[t+d,0,n+g],material:i.steelDark,radius:.012,fx:"drop",drop:3.2,wire:!1}))),a(Ut({size:[3.2,.05,1.1],at:[t,.71,n],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1}));let l=(d,g,v,m)=>{let p=new Nt(.46,.3).translate(0,.165,.009).rotateX(-.22).translate(0,.02,-.16);return St(p,d,g,v,m)};await e();let u=.76;c(wt(St(Dt(1.5,.006,.95,[0,0,0],.002),t-.25,u,n,.12),ws(s0(),.9,0)));let h=Bh(),f=Bh();await e(),c(wt(St(h.base,t-1.1,u,n+.28),i.steel)),c(wt(St(h.lid,t-1.1,u,n+.28),i.steel)),c(wt(l(t-1.1,u,n+.28,0),di(ao(3),.85),{shadow:!1})),await e(),c(wt(St(f.base,t+1.15,u,n-.22,Math.PI),i.steel)),c(wt(St(f.lid,t+1.15,u,n-.22,Math.PI),i.steel)),c(wt(l(t+1.15,u,n-.22,Math.PI),di(oo(),.85),{shadow:!1})),await e(),c(wt(St(Ws(),t+.55,u,n+.32,.8),i.plasticWhite)),c(wt(St(Ws(),t-.1,u,n-.36,2.1),i.pot));for(let[d,g,v,m]of[[t-.45,n+1.1,Math.PI-.2,i.fabric],[t+.75,n+1,Math.PI+.4,i.fabricBlue],[t+.2,n-1.05,.15,i.fabric]]){await e();let p=co();await e(),c(wt(St(p.base,d,0,g,v),i.steelDark,{drop:3.4,shadow:!0})),c(wt(St(p.fabric,d,0,g,v),m,{drop:3.4,shadow:!0}))}return{group:s,update(d){let g=bt(d,...Lt.island);r.forEach((m,p)=>m.set(Qn(g,p,r.length,.5)));let v=bt(d,...Lt.props);o.forEach((m,p)=>m.set(Qn(v,p,o.length,.62)))}}}var d0="data:image/webp;base64,UklGRrhHAABXRUJQVlA4IKxHAACwuAGdASogA+ABPlUokEajojEkpHOaQiAKiWc6NmFnQfWTvBRtUDdphHqU9xpDhr3wobqmaDR5jUUY6XeSc9lyDkD8z7uvOzscf+T9n/e9+sv+57hf69epn/y/sZ8H/6v/4/Uj/Mv8V+1nvEf9/1vf5z1AP6n/suuB9Ajy7/3P+Hb+1f+P91Pay///sAf//26NUhSHoED+vyf7nakOoo/k/Lx6tPhq1Ef2GH6am1DmePUC+bTcfphslW0fsXNJAFO2vaE8l9FEez9/Sg4mOmDDbfMf2gojCfUDihO637mWVY1yIc09fRxav8UbvBFyT3TuLelIHFhOM/S71sv+6deinclRMRKRkkhr80J2bllEp/9lyE3bsl5jtRh0twq0u/iBxLMJ5ZPJoT0eEUaKzCWKGd+HdM85X7Mzs/R6iYqevuaanbuuFCuP1ld/LeOOBI9wT/UhSLdDl8ir6z6uJhK/F6+mslMxSVTj/WoIPazAMBL4fPohelAb34bJH3pzAP7nBv3JtPN8b4PCwEaPB+uDrx/bX8mdwOiBkCHTWm40zmpf9nIHVkxihrY0b6/aeI3ntvjRXuvji5nWP5mXgyCf6Dr4JZQn5btxzWHnP8QVgJ3Zk9nUkyYXQ32z6hqFanPulbG/Viq1avj9hueGyTnlLRRWS+FjVY4EfcaB3e3HSskmrMbd2KpDv31LPGzR9/GCKO3wJ7l3mSugdgklPq/PX5FqKK4Qqgl6QXvvRI1YkDQqcMw60U4+AlB4TSyi6M4QIUp9qQTR9KqvN32gWk6TzLMEyFjQuB08R1choXEnEdJSRRdCDxqrYdNZrZtLfQoVqHLtY9A7v1FBZPzo/410cUZUUPK8l7TxNO3Mubvlf0dmUNrDsJBpH3Bt8dXASyMcd1l0fFUIK3YmvICsCtlVBflV8cajMlCkFdqzqJJG+04di2Zk+AI8xWicl883VBbE30hEraarX3dFqflWtAxynjT8OodSbBJ+jVPlar8yOSUmV7AugyXFVprBWX/mr1QfR+M91RHMME6ojndpBBSnO/WYcePDbJjfIs0X7HYYCQ7JpKcR1ZGESdAhClgTwBMmILshQ0TjKtzk9K2Fj3InC04F0Ho838arOF3DH1kLGluAEWv0LiFbZZxAGBsJJHzYb1hf6k7lQv1f/BS7vG/NWqMAHtManGZO7b47omwey2Bnsn7qETDt7sXP9Qzwo/SmvR1tY17llAIK6snEOlG2jIhlf1w7U5oWOB4e9y9+Bo3Q/XDyhNn6CDOieHi7dnV6MZtO6JZO2QYzsQyx0zCWQhxVbb2O5XZvdwqSDHiIuLawHF3yJuvVIsSKVsImft5eOFZ8ah/muD3cBcygqHUNoXDbhMluFH0ZEUvzVM16o5VwCgd9R2vVv7++3HUidCvhrkn7aZ6VXXBE2WZTvD6Rf1sgOx6R/KQSC3abiPj9xuUjZGMoZ/zaeFAYfsNdqDQaG3RR9v1EuvpnWuiRQ02M6MN38JaBmZPvQd1IxxyzaIsraDaLWFP4DOtcRnJrCTiBknX+Q4OIPWz524AhGPztNQ0hk3ZcO7+EguhY9AWsU6Jiu0E2ENVj/nEYsaUtqp5N34z5wN++F0x6cl+oyxDEIaLkZcpY8xDFEXBqIrhussHc/N+t8OsoxedMVI/krpccfMJ+M4C7bhFJfFkV+ZDx+ZsJNJGK3BAAzB7poAVqAMpaclWO6IY/irrZ847WR7c2Ezsc3Y1PtS4nvhM8XXvfbDnb8dFPbhyWtLuPAlfRFXp/7YKVaxIH07cMFYPQVo9cjyaEERvXATDRd3WEv2mSWXJ4ZwPPcAgLNr5YpuOt4XI0ISmdIu0TeuDFIWKLPmW2k7ZM4h4kEhDEqNQSap8KHo0BjiUI54ehGWfGx3/mD3sYS72LChdGTC8jtG+FOMaF6WIl4VULnZ09RChkjG01wGwf33OCtkSBpa8ZNr5N0xTR23jzFfyn7PUoKhfDNJTJzhNHQOJcwI1Xn1CjwcC51i7muaWy2Vd75K/TzXLg/HsmNZspVnyPcpGu0yM/TUJv7lMvxXUOZ/H0ShfABNilTNdAo9ONy6YrkA++wGU0T0XINzJ60A+vzQtjZLX+onjvoyVMMIE4sbW3wrYqJ5qZWYiMHfUfwe6zg9960g22xKbbm6S+bNNpndYEKURdzHpxTim1B8LwemaPsifUd9ePouRKSQabwhtDq9bJpWJP5bwhdRfRNNPKzL6KYNd/+xgiMs4qQhqWZJSysbdk/MaPa190pTQ9SP2iAplCQpjP14rIxbreUOgnCjxTICs5BqtQOHM0A57gU645dr5x8IwGUBttEt89vmJ6sBo9LmkyoQEn6cSc2iY/RW7m1y2q6Li1R0E7tCDSCfGmE/FKO62ixpof5YJYoMZTqmcBCk2HMHjRTASCbl37yRbeBF9SGVuaX8dTu4EAw7XFUBh4vxGDBrhwdagoRqF+vGLsNpcX2UCZSoFnf5X1l3y0BmNYDv4YuU3S4IhpL75OoTpdtkBZpqhOim91RJ9VKIvETyWu/QhuTeBdrkArQEktPUtA4UzpmsRTT/z23Ssxop44V8LZfdSTOmkEfc3c0HYW3A0qy4uMvAra6IJvRBzAxfoUJPYRRGofh3ASKlwX2OYhIN4bngY96N3VtQDESoqZgGOio1FN8ki3YUovTtwJZsNFGCWI7zZAus7tJVMK2Ve3nYAg8Tliy4Oad9wp3OdySb5RSfzf0YZqhcw13GoCo+Z69nslMr1I8rz3Maxor9SBT6tm6ogRimDJoBx+9XO0A+dARz+7MgTxvxUqLI7eU1D1/IANagPX0/yM84YqdOJCrN9XHOQgIPyLIoNer9enXGrCluZiaQ/Yjoi9g+AHR8OgMNO5QqvGsKy5mWjDX7Xk7WiyxsFLOw2350C9kh+zRG1JOM9BjtG106x9pRtTYBhWr0Sm79gu8izcsw7Uum/aFsMAVOoNEkp64bV7Cu0AMpxY5aYfjo9BRF1onPzwhR12rEgnBmUwSaNGirmNQqgWtOpwzOvPI5Mek6NcCChUzlfudVbYb9NEBZC2uc4UuJt5Wl7nKlTZC35JWtENBdRmACud2rr0M+9G0xylJ8uoRSCPQoOM//4DcLoMP6W08F9rX2V8/zBMBIhPuNvrC/xTx3jYi2F/YU0E6tq/kR1+XNCn/GbYUOxUT0ipJTRCXlzcjVJKPQ2JwFkGLSZJ3jZBRe2Nftu0NzZDIfVg8O+muH0wT6a6OK9PvmOO/aeWcvh8uxYaVDtOez/l7yBjoCR4QYuICFNltPqq08VClatxzZWCRhm5ScXE+/jnS9zpAiFc2ObXaQ3cXQNguIuCbmRE32lI8oaUTBVI/amlgpxaF2iWXCX8bEBWiviAGHPlRRu9dwPzt2UTGKOstze2OR/HcqyXctE4ef/bfVQNMbiOmzk6/UJZ819fnSIy37lF0QA9Xpr6vHVGa1RRFybzKxLvAw0ARCqFfKswPCOr4IPXvXzKxucimQak9R1nkPiWHP/vxZNKm0UHFUQsfaKUWm4RLTs+S5dB90f6Vmv0qLew6i5g4cy09T0SQ22LZDY0ksxNLALt12pOEkWaCyj+/+QAWtLihhVKJ/ylyCL4gofld0surXDbftjnQWkk2xpg79omVHfAaunvGi6950g+Su00vpM1nC4E7xaD1kU61BDwad4JCIHKGhId9Hj96bYo2qxitemIKVZNzd3vtH//6siNSfY3037aWhwgzfPeVW4cn7mEmx7VGQsiogfCsX3BeoeHoPI6Wg8+d4IqH1Y7ROKj8pymqHsRIrGHOPbYl+KpT9D0MoDdkyBt1bCworOPsv/vNIkdmukQ7DvuVj7SPYso9ej5IwSEUEHiQuy2D+dsLiHzCkJLEnxd1xVo6WGdN4GTZQ0UwqMeEFAyC99vbIL/5T4DDtWii9Sizz3eaCCtBHR2oxgWhav0c/zHwn6zamBqiFGfW97tSR1Hxjfo5GQBWCA9zcsuYCeOgy/Cf86tm6mGiGKF2S8p0o28+XYc9iW4GApYeNCpw0WpeAkCOhMsicB91z9KTwAmI9s/Ce2mK4zhqN66u2GQ9wbNv1VKApTvbo4OWSa225zMbjsvEIXC8FBf7ZMgqWSS511Q1Hw2wONKnipJo4jE+zsbAbjR4wLaB697mYCfs3nO9JX3Annl5eXVkIZP3qMwPMe555WUeGhZdz2ErPkKMY4qYQFNpnOm6+fGTAM4xEpxrvFnL6ZOoPtuVlY18KZ/HAY+vAdYEd67/2LamDJhcjn+NbhGN5YGHWWct/xwQHtwBBhCL4gnSobCJEiIq+oYcjIoqHAtkdEA1rJplSjLAFHpOhmMi0jOu2K9+2G6q8kCgU0dQi/SxI7O8HX8n7GOYtw9kP4ULSabf/Aitc9KrXw8KKwRQn7mD/kN990w3tqOLToysiGdyjIPIgeHRNxLCa78baqzn58sZsfdme3GiPoxJMk5oh373G/3l3gcoclb4OGyj8fgJRK2kcL4cfc+0KrTA7Xcz8b+3NSwN7xPM050irOQcpP4DK46i5n26vA6IlBl7RSPuF8KuLOx3wjCInac1GEYEDE1ioYZa/tR5wGPbk65ENgIFUqDlMkBg5GqDunfnW+LixIj4yHOZS0hT3uvq4lCDrRPOonNwvKT+no1v93TkiLR87gLVeBfjiggMW+nqlOOZ5aW9RfOh5NqLAAsZxuZpnAA/v2lBMSjNuqvYuwRQWW+VWoPpjIKM4JDRUm7LuFt3QkShG2s9T8GfAytWP2TwMoFIeMAfyA4E0PaMu/gNcpimtPAG3JOldXlCcj+0MpWtPEFm0rCcxrQFUdmxZoy73zWmi4wo0U9HCQolt2mPc1SqliJbR8J4igMC3xjU5HdnjdweHc9lNVSgZXuuaUX4T5Va68269fEwV7+7OrHGL/gFPohlcuikm7YzGLiAVPqGs/Es0evcQHPrFEL1Zjqj9RvVbXiypXBKihPp5ReVLvsXCF4+1ck4F89e+1Stlux9y56ZEa/5c8imSsw0S74oa2ZBObpXPdbRwC4wtiUrlUOGJqP18At/0BcQaKvciFI6TojO+/2W2Q6N3+Apv1xEbgonF4BUK9HDS/gbWBrt4gqhnOV1p0MO2mYTWa1q7K764k345fNbhqmqDKxbkQwzhF7GCrRyw1ZsFsilvp7fud/9y5C8rKGhdVq0VEmnb/FJ6Ivllo7hrLeIQIE7bvRcMYNAjdYKwj1NRJkUJEcSdGrCt6Fnsi3WJNYO5Xyx6vsMy329ctUK4/yYS9FG8jv70N7RhRIdWaF+2GXHjSXGmkoyEHSlfQsVDkwJ4Feq5m+4MysVHgL9IlLOj5rhr+zXaJh1MDRIVhJVZv3RCyCh1f37I2gUIwW2+J/kfieTJthSzFY8uJLfbjFekWG2Fw7htO25vGiH8o/axonGpMxE38NQdATmWifQmoM/wWkoTY8PWr/Ehaf9V3GNfDE+FsLsPDviS+PW4eBsRidWyzmFAMagB6MHMsZ0IWudmKYp8djzdLDuoff1PobQLDwswE/Elx7e/JP7OybrnSjqHjYNtehIADiVqC0ghJ57jC2DdesSxFTSqwl06dASeIl0yJLrQupSngC4ouTsFKHQoYeSB/QZYsBRmxjw+A4piSpBPJv3Rh4pasCylHvWkimMwpwXOLWVmBxE72LV6SX5aTQQdQG3VC4KTbw4etWY+TAbQaPPIKhdCtGzJZmi69SDUmKRZCfyBKP+8yEJF4IR+vedLn56ejePdC7q3z6gV/Zr3SnwBjdtuaN20LFIcgBfXuHGxNc0zaEPaapENU9Wh0ZzsL8C3ZTnTjvUL2wF2anKvfsVHR1T87tTqrrqf3K4c20nPQIW/Z4tFCF0cN/BZ0vJZ/4DVM9TbvI5krlCojyUSZXWnUz/sCzf5UNNmWKAZbsK3o9Bn6N8F+FDeje5vhFghs9jMjfrIXA9AdWw4f+JtLw+ahtBAglRhMCMfgC0YiStB5fGIr95gihklRCoFXAqM6YB1roeXUJUqogoEE1wI9xHeYu3g0kTOJiBKOLOqP2foR1LHPRhP9wGP0zmHlSStOivaZnu7DALjAWhPWTBScfAFE7sm5OJbHa9hb80oLOZU0X0B7B+Xhy3NTVNVYXcmRnP+E0aN2yPzu55ovhywyngG6b9OsoFlVPzu6hNAVf0Hwm66TI2O7D6U3DQKRAtla9LH6XtoQQ686ZjsjDldaaD7Kz25YgZTHvZJcZ8XG5KJeJtfF3lBTawh9MKd7AKUNdAHv8NuysjJSrwtIrdKB+qQRQ3uM7lFztxS6igOVElLh9BJMbS3dx8f5RHWnG9dpTP9hEUEFyx7qyoJYR3AHNylzUXfFuvkSBNmiciWWnsvFwNFU5bE96Iis1vLBECfng7ZQs5ud6qHdEumWXtYh+c957Q/Ieg6xyO34FcckNOIOupcDQ+0sSGB4835I0yoCEjTYbObCuGIsJlnKYVBvUSYDCQqcrJ3eWAnmoJberpIJTwD3ET2Xr7Imo6kk8A0YZIKFAOFuGdc2ukucRcGjBlH1FkOATuB0n8WIk6UPCBto0GRe775qtu0TLq6LQ3QjtK5mjyZE7Wqf8ssxPT7LI6D0VHf1Kx/SPg9toQ564Y26jQ756QgKnjLZKCqRwMYLzpoJqDPRe4nUdSVUb2Lfpdg73g3PnuUtsJtfcZTay3nUwt1uF4VDtHO439auta8hXg9W8nXdz+H3CFA3cggnbZuOqVC9ChQBnsWdXZlArtWlc1vI57/kiyvNZSzc173/YDVUqXV2v0Xqbtar7iggHrw7XRFyiju57tJUCePS7Mhuq6fQ66UFAR4vsdwNLXWpHqIap8WsYxihJjtUkCe+oD2f5m99byVyNm032OuHdZrbBLTrwa0rr17gaJA/pFB9gCxofNHL1rOP6DRXctSl2PXNxgWd1fwgT9oXuAftsav/dRu/RkwxFv/kOcFSX84vB6asy+NQJBqQpW1a65hQq99gev5Vq3gxWXv0GA3tuhwq4Cl7UGtH6vSL9UmUWOTKSWmc42FoGz9vZ+faeN3GKp9lp6Iu9uH2ihddXzifHnLKMpx6vJgRUoHvrtsFQ7USNOpAh+zIW0I0x8F47nJZrpLlDYhPK+dXkdqvsFtvOo1Aq2YiFJ098ANdYxbEYJJoFGPz33pV/c1px2L6JAjKoUB2d1xlgikmSjzbwDaKxsGvFD+Ttpb2VLdcG+I4UoyHMTeRMsyQyDeQoijuFUfcknRBPXmPCaEXgXkQvckkzeS7WycIue/HirTjjv7s9LBPwwqfJelQpczHYkDOipfRqljvR1VfV8Cw+nXMEqeYs2UDy0YIm1Vrx6Dylvnu6jxeSYQrqKuKNhnB0eFWyMLYK95pBNHhSvwM26e1NuW+7KcNF7CBdoQlCbwognEW5q27w7pVIyepaFyQh1BdsB7ALI23CQ+0ZROyTucJsZeTtaHueLUxh6pMFQQOmp1jM0l6671EfYTtLCjqP5I1Uy5wkM5ypRs4AQaekQvDme0pa6RO4aQbrZ1dba9x7H/+Bm8rR+yU6VxSKz5fsHJISy+ufIEl8xY6qYClQSw90L3QoA45rDU9hC8tnaQn/4Zj/waYFn/GqkVnCUJpAroLNp3Z1rGcl0ufwAxSCAbJsqTIjr+vHSCbNCfF6HUJHuVVhNuza2neRSXh0yqrgAW2v7pec5n5ppfLWv++uTG55K/AX64c75o9HjRqwsrRR1si6a/6m0a1uaGpoDmSB1Ltrg6HyxAHsk4HeEP4xwU+cIoEnOmP/ra/FACUnH8TyT7ecdIRu9565uQT1ge7B9V1nAKoHLm4jWyjN/U4mC1EJtlvR2vxKFxLBgo3qHmo+GZd3u1pMxgu7Td2laaWU4VPG+1OCocX9wJkzL6OV4dt1xBAQvVywZJP9fYBNahwC29uXzQm5camaJMe20JwTE3RStvz07IDnG6p49dFYVQATr1I/pgDlvitvFrczXPiebVomR6qTe6KIxpSakntweItA5+U+9V4bcrWNYGAiScdwFmYqB/eJ+c+TTc0ADKs3DHSAVShJLihttdIjZVJjxxt2rWEL8XO8/lFtdE6rHognO/Y+SlySTmq3WOI/BVVx6fwxAtirZgn9HPdPBOCppZLMdHq+BbYeOeUF3OTSXiTtC5FdQ+8WkxMekVza4XDeJxd8hbf4a2C1TA++dftNpXxn3QjJmAIz1fn2rggFNFXUqcNUtBs3azickwDonkA6qOt0eNjev+3Vc/zDgqcmrFTIkoyspN8cQJarKQMGD8QIciZhAK6FdXPFWK7+7rQ5aH2+XZYkfV5Z1f1XKOibJpMlFGJ3ABPPuucwe0zW1pR8M0FwJYgiLMbccD1aT08/9SESvpsXu9pdVtpE9QneYDIJc+G8/WVVA1sdUxxTfKOGhggZoI6aY/hK6fNVc0eA4nSqXy9te7ySWDWZPfgveLibhm0kx+a12MPfjXHtZtZVPrGXz31PRNWwKKdOEFXPlCO623oYr16BZ1vrC5zTKmu+9cRRqzvxxnjC5As5onvtkoemEUYQRk+4ujOqVBeRtdcxNCVGS17FC/J53kpH5OWSWDwPALMTuXaODhpkzV/Ei9bnkOX24PGDAYBJaiRok4wpL4TyJO3yhDgJMWz2Py3lCgL2X5n/uFOOPzjAFjpgEbKvnH6kDpeD2H+ZLql3ed0cidN3Xgg4V1ZCo2Xob1ZStQhO/JINmEHcCqeDaYCVYUalE/fw/anV1X3fdNNsP9To+5HzHA3bjjhsiE4lJ0l0cC4Evgd4FakC/qRcYhCqKIzLeZo2HxloBkrTBQkl3ErmiwtqIKpPKU4/y7ZkOd8C16Vwr9TJq4oIFbcjsfvA0QcTiRUMb9LXSB3DHevA8ATqUkpZNqT/34uSp+hFrEs84OpiegGOOT2OevXDjlHSvvUNyjfck6tSseBbgmDTeNLajec7cRgtZj3wnx7A3zOUFRcCR1EksbL+mEtpHd8H+bk86jMCZST/RBCNFMbtTEsHcxz10h+YjaJJJ3mlq4B9v0LPTMWKRNZ8TO3nrYLdbxzvM1KgfCwZIfkvxD1ON5NGu5IlhwsTQt++YzxTtD7xZavdVV2+G6Lm9r3LHNa5fTpaR/sCEZxS4PkEndITyptl7D/f1p+qkikOS7ilr14cxh0NsJr4XycCXB6ek5XlOLd8MWU+ePnZ3sDFNEJcss3KfrKDdaT3/ic5UYS35D9adk8wan2i6JDKOiqPXOzuC4BHOiXUNC5j4fhSjQ0Ev7y0+9TlftTGk16XAOlRiTNaDpJ3nBBbBXT7k2hym3Ay7M99fjRvK7E8ATmqVcxe+dLp/W1jRs+5fIpXgJDuO6ptKQeYqLENrrOHbWGRlYmfL/Az2dIg0Gvk6vNJDOCrZp7WzzZD0fD02lctRKNA4JyizAKnCFogNhdS9yiQw9dwYnLhE0L9Bup6d4pAZy7gvjXW4LeKpm9qDZUvIzoK15f5xdZV4UotEW6r8tkb4ZdZUw/VyJUiZELuFm2J9s428aamaTSvpoRhdwDKN7Fcc4lu5KEYPNinqr66LixMU68qKY2M2mCV1jEv5S41C6iLc/hakOKTgaYE/DyTQkXLbndEljdIifBuHNw+enb3sbxXjQpt6YpNqv/YQBXJk2wOka/kPPazhCa537m9XLENKEa8e+FU1qwohqNwJbCvvIoLuKduTEXFJrJbZ72t7AkFezC5DQOttBOq9mCcTmletPAtXqAl45Jc0f2Toz6U+/2RwTxLSxyt2mAsmK+bcb2xfgtvorJdE0lRGzp78nerKL1Toq+0PF5MraP5LYbrvEy9ZEZ88/mLip5YjDu5rNSdjrh2QPDTeIyCu5pHPBlkZnkrt9n+jbYA42x2JGdtD19GKzzbElWUaRUJFgYJI1jYaFwFV1HuUeufA+vgQ28+9+ZjTfweMblvn0WhjPByNh3o6E27zc408+xI8hP73+ZhuB0h3fUXPcyP9NEVr1WzAuZssuPNsL4FroswQ/1Op17s7ya4STyTWXDCfN9cI/oZnr6Q3vX1gUMqsdt40oqIj7pZl642oe+ON7jTZIpYHgK2scTR1dkdOeNgA/gnFXyObtj+n8bP335bBsocNzcabMoZI7vaqGGi+2KwLuPhJNED3euRAu6gAoXuTEO5zQudZTqLCbE7cpVanZRhbdCpMQKTB4Y1CVoLc1D+nTgMqufqB/V6JkfWQR6nQTRDS4y1S18uvOH8kpA75Td1xEqd7X4hJc5Ll3te16y9Nw8IenIlJGgiHeMPCsmwEcSyv7G7/koetII5otR2Zb3uG2AscRDN6+yCnTFGt+LtA+JU95BhPOLWp94CN1KZTrBU5wYU51zoklTRCA/tI7BApYDxAFsgKXzX7HDrvx5UkFp2tPDs+3gO/2b1WuctC9PrjncjE3VYETIYG1DkfagFP+yJAjsALOBjxST+aQ3nITFH1flyl1Xooa/fISvmHmKD+djyQ2fLIr8C6ofrQgY2yZ/JWfTVtQdmZwp0qgMz48lhfG3f1WWkd6mQmb8SCCoKL4B+lGNmZhHvn1xcfDm0kuniAhNOYHYYEhQOsYpdK0jrAwRhu9oXo5/kuqR56yDTJlaUomfTM8aS6fQ2+KanulrE6gzNoGvstgZhGjBYNFYhayMA53nQn1isUmfxf4/NqAjib4rvfoYdbJvgZN9NjaENIccXupQ0aFWma4qZt1C4VJKWMpUpWucxasphy4uoKTOdSYzcD56G6zKoNN9gxcjR1Y2253+mjXnE1B6/EFvtVI7+sEMTYmPCO0llroDfKSaWX4v6WIP7xsV50SwcedqWtZtQ4xGh6kIxQOkDqXgKq5lvGk8LFr7FgTDpRrJbA2cQIvE5a4Lk5WW1vS3B0Jbzpp74Dyjy5pQuTgY9n9FOIrCeTeo/jhvpUNnYWdstBpp32vu7xSNDIbXv88c+iz7q0ai1n3jVIGsrQpFW2X4IS3Vp5vNlxpx4zuOddtCBCFYR7Slj4yLb0qy4Nsi2Aery6PKhGqcKJYY6r8ep9SgeJo3Bb/hVhwg72PyoWd4JbI6DE8/8+FM/JGKch+wWY3m3oSF1hHXaFOnPWKOlWXLhpIZLZlUgRxf1+x+kMTcgSP624NMOd4rnWmty5/O7IcvfAdNcohccfa2f7KdEn8d874U/7cVC822/v6nbTbIZjHPb9xuI9RXdKu2d4xgb0+wQveNoT4wtQskCKvmZuRkYW6H/SxwX7eIdMxAJugp7mMjp3LOx0EH5+EkzNGdDu7ZWbIr3zZ9CwRquPPcCwFXPGR6FVTYLw9u+xPom3A6FVI8roY5+w2BUusNw8NW6fbndwS9qdMIB9TB2qCfOna4Sejt7exSLbli7dUUJsKAVtKVVDhsSOt5UxrEF2Mo33+M3MJsqnFmbSTkir/RJk/bXr19LngpIHkJVHpLQX0VtMBzIIQ9Z1NaYsctdAu0rED9ZW5ZyR7rywGFilehAdRidn+83R4lOC5/fEBDRx053wFbGFewWMZ1c7RkjzOqDyeW5p9h+y6fKNjnyUoQG5lyifKiR58w3xNPoNcvVgx7YhK1KsFNIGFn1JKzmTl8heqHYQyILHMENTGmL8UkQzKvluhxaF0IpG+3KqYzkauNdgQ89G54HKkW4Kmh2Ik7qDVE8d3Rltuwc/WNkqvbJIT74cx9HonBQHKrhIn2YzhygSgwubRl/0pcenYNSK51eUkhK8IFsXef5e2w3U+tGEY6N0NUZVygf7vXHcDNnPBfpMs2F7KWQSj5GpSU9i97eF86SFdHdgHQfBJFZZe1hdXcvSWtDOGehr+nrqJZZunI87TMDARzBk7BiEC09pdqwFpxXLZ0MLt1H7+C5Uddm4HwZ93nFWoFjP2utLv4w1uffY5aqFUnbcgN4DQWqnhGBvq5NFlkuAANpgaTecl898VWy8PY/6J5VNLvBFe0ceORqzixqHISNGvPJK+hgUxxjwe0UU3eSRbFYr6/0516/FYqWkfJgqELRxoxVfqcVcAiwUD1DsXNPloX8QqNNwioVmaiEQs//V2whbXD7UvlbbWF9BeROiQAoX3vRBuEhRAA9Hxj6qJTMKBCPtaM3OOQ/O+tAQbCWgMZ2fSZ3sGVi0kEgf9vo5oEYElg+TO1/DQF+biad0/y2PKNQGxLCPStVXJeRE/87nGmaB494Xsxe2aAGAvJh3lngyFTOGqn1nEsXaD9Eij5wb9F4b/7E6fNruJ1ZWRBjYNsE024x6WWMoDzRtU6j3kKhyj6JtPXs/NIeB0SXwW6PDkJ5t90d8bOJ7RwWSDANPOP6i0OSWSny9CkLZfHqrRgNbBpDI6FQb/bvQgUe+f1HUwZJetMF74x9fY65JCkts+44V9yJs4DmbRX6mxm/uKG/o1OJzAgEzDiXW4QuKsmTbZmN8AUTIdLdoCMWxXr/q5+mxzMyxkcftI++3pGvlBzu/vRz83SwTIguWkF9yZlj+0G3s4Ujoo9quKjJ8DyjNol8aPS5WJO+SW1jTJ2Chm6+bIYX6RyvNisP0vdvx89olgI8I1oNliqVIufyGcC/XQuB21Nkx4WVtSoHKccvWpTmOseC0nTyQWuxCsuF47mMw4m7QMJlLiD/ARTe+7QNLHpJ8QU7H6uOrZMKqtWIgloVV0VgJ2qr4qhdSPReKmiTdOJJ55bSJkJuNkjD+Avel0EZj8vZkZ9ZGx42pEYY9XeEsx3lP1Vik4Ax4SX7XzwO2hgNqG7Y6tLzSlwIg+o3oK9VRZI+iRE93CXmXZNInffTz5nJUEScfEdn1wwhF+ajeKLnzg04PpObeiaQtYGVC47QWVs0uXlANCGEaBoHURyLp8gL0B7xiOIuKObZODRQW822MfHyYGF/QFAAIjvLev/Y566mTh7Jkbnpq4ztj5DD3pN5QLux7U/HW/Su7uMvQQ+cmcU4FoIqvBOv54UnPfEfZRVbhrNXJBftsvrAtxEKPwd8ujhwtaILPlokSdLn/k0ysu1JJUoh+fUMBvkmJ+ixuZJN4C9fQsEMeLUwqzVGqyyq0mlewDgVA5bn7p/PayrnbPRqg1adfXfjzHg1ZxQ0PheofL1+pE1oJYxCJP2X6gUlTgu2rNxseJE1eN3kB01HiqhIvAjd0ARSfeso6STd0TfG079w5WrR3/g7Uzkkq4kHn7V5whxmzYCpe9cWD9xmBbiS5SdswAzKz7yXgODO3/6tlsZT3yvex6faaXtPpyF5lSNugHtZK+NLSn4rRXktVW56TVKe5OTtB6eGTZe9R1FUaoV/qZyulxLybQIQNQQkobw7Huy+ZlGPbCTz0IhJOj2IZsLIHLneD6IX5dxNBkdJa8h1FZCaTy+t6V1EopJDhhs2o3Q6tvS6lccqFfEZw36zfPUZRrZ8lT+NVdVPglyCt7H93AZmZV7FQjUx/I1Z30oKOzgGIupPCVbGFkdAF5KsgOoeEXms7HuxDdknSou93y89YAjrlaCe0IvpIXOadENFLxso3AAcKd4/lzXYDrXP6oxF4j0CCiVEbB8yoFa+awNX28y0gng8OXaq01lEuvjqMEmRxdRE8YLsAQCuZGrNe3DecDkJtAssDgnWjl2JE7CypRXYcNFX5UGvKNgIha83Cbpco0iJeYR5CX3hlFolpK6ed2xV5GvKQgbBmh+gNjkGIBihAEI/pXyOH9kcoC2jFBPeJhiRrqwO+poUEIyg5uSHc4pQPXcpopv+9ACG/+9LU5oILTqcPGC8dXAE7XN0mYYXrYLiZStUjpqIJQyHdXx8RFtgV4hRwmq+MGg1S7gu5eTkjD3iLj9i/07IeIJcGi/2WxVOSOKj+i5kJPMzgoNQFOeekaXLMkioTaLOkm5SGPZelvA8qpgeMxppFRg69rexMrhJZCmwPy2kPuVd52mT8r7MHY1SqEr1aiLTe8XytcvH8HF1Wb52WctPDYwXI85PTrYcilBMBDCljZXeGh+x4nofYTqKFdKaqysGBG7ImiJnMTNJb2sSGvVphmyGihu+fO9XKSaMjIln45ZZoZS0Dqc6a6NS6YgYAcf8gc2inj3ayYfpyzuOLTwDLAlRBtkkjACwMAEZFOYqpYbeNjVIwvHoW4bXRoH/TI/NDgwuWh8ItScSnM5bE9e+ScywjgoHjj6T3SnJuQSUOLEzHcf8RCCV2KaHXwfeEF2kriFOYlW20W9i8mVnInuC4KaGqH5nMQnmQ05Q2cgCwwRSqxRB2kSV1etcIX/rwYLbbPnNKMQiUPXrQPeGeVP0GEkHFdFwREhjKaYw4ZNx5fSsLIRhIx5jQYo9TtNtEFMqExmk68O66tHLXoEwArn6LiiU83RCmQskZCEcdqNphJowQR4AGYg+Nylqjp6V1vBZwWFBb8qUVLoKk22TaeH4ioqWvrCWAhBnmAABlbGrR0IXWmD0/hSnTN6dXIYmYkvy8vRW+Ug/oz4e6EZ8NCRqMkGjylt13BzJlCBXdjikDi67wBH2qVHZ+NSDYOfl+HEAqqOOhxMRquOPe2bsX5B1j8nDi7ccnnIW95mD5D81baA5K+ghv8AwZapnUu5a50sWQq78vaDUw9cC7AxZMqUC2asnvNm7fKYXGOXIFhsYJt7qh6aLb6hTk/zBV72sNKjVgLM+v3ggQ9FraTTqlV6+F4sH7zPPlB2NGNTsFlq2UlCwgJRTuoaUe87iwPOxRRulZfV+ZJ1kyMmubWjKtDLT1x5J/1h085FOnYl1vzZTdBYsWf3OvOZbmeE5o/+/SWOmRtRIM7pAlZDQs05LJSb3dr4G7zznU4Q8zngBN0OarE9RCUh/aICDZ5jXEqExErC3qxc0q7XrauVgH4KkT3iXTwzfLWCsImSBpzQ/jyFwqe9IJRwMupwPHfrNgBkltYaGHCG4XRJZl+VcVR+y2b6W6/5L/pDoGAys+GFFCfCAstQy7+FtP1PHrsk8lQ9HG7GvuTj/w4VmueBs4wQ2NkQYhEm+C5BesBDv6jaOOLTe+fz019E1juAgIxcKBziu8B6UgJVtTB/Ocrxj6SiUEhczzm0fYWiW6NlF488hoZlSFRcHR6umdhs5pp5JcnSpDG35uIdSRPQyHFk6g3qMuA1IyRPMI/rQwH934m/6YTEB3UcIfNDwJBr5J2yDSlSrrSlzZ855fzd9xx2fvVuLA/v2Fr7Xud5rxW/sGjkZ7Rvf2eYBqA90EwUW5mW3X9OAJT63g3SoU+ruujxkhqcmJjiBiebIgpQ52Hd31CqEmzmrgOpMfeaKt35etPA4o00+FfbOmjx6RqPu159s0RczhnvkoLwKzZPGkExZMrR9R2PYpKZ6P0iUEAbUFjmdRBaOHe32McHur87UYxkde69t1etpMODqyF5S5zzjcOE4ec1f44mY1xdUq/gn/zd4jiV0Uf34JdmLilAgUYQWJaGkSino2lijygGx4MMy5MadF/zuhao8ck5egrwzYjd2voweyEP/rCWL8m3kuUWyGCnOquUZLkGs077C2noEcbKS8vmN1oNmHuT+VJ0OW+O8EV2Poww6qKEP/4/Kn5AD32GFYj2xjFZwuwZmT2DccHE0r8KZb7IHsKhAJA9G8alFSqInLWWnub6giW7iBWJlCkgyzdjOqhRIgTWUMhSXeCrDBy5+NjDN2yKBRpZ7GVa0Gmzp7U5lbqvVASut5vSZJUsmSAmSUyxEtwKTBT/nA3OIpnAbklVIRpYIYBRcDWB9Qm4txAlX9ozfYXnIHAJUakk9Ow1I/llcvcQU9nM8uOi/8FsjieuBNslMSsy/u5sgertCrLNK3451xVADqk2FBbp7kHMn3d1L2SQPmeq/FffDlvi15TjpyGwNHZflI53GaN1B0JQqWD170/toL30UOSiy+tehz3A8htfBN49cas9vGdXssgtsUXajIBIxLt94QuUTSYYge2uqO3zk/R8RRrrvJ29gg0+YzZ//K2ptopIvg5PH2ridexLTsPkq4OJYZmYzbJ/VtRXgZl74uPibwmUyDtApmUiFXd0NMDakR4T5ijt35EVQs2XDnXl97/nM5+zkPbgG9V8Jwm30IVcDvdB9/39H7Yuf+CyNXnDshlkghHYbWQiGmufMmYmFWMlk/HbE91i6p3sbeFq3SLL1qUlrco1DgkpUrA9bclj+fTfeu72a40ws2KQ1H4CAKx/IqX5ddkfMTgTB0POTBtMVh8pZMb1HF8zrp85ydJ8kU6eKDbiOByB53+waaxHwMIh0sUZDAVX6D00dNP9VeANXiE609+/lIv0MAHbb9yL6LXE+kP/83H/wFYZk2GF8DQ+7rH2zvJfyYua3x8kqxG9Pyh0vPH4jt2TiZgUgwZhlIAHZBscQPjIQ/fB/PeLOWSaB9bdRJeOnpb268LC7HkQ8GyKc+jMhzWunseKtnSQnDH5gH+BWj6Yq41nAoVc5C0LEGRN6FKrOkuE/tJ9hfB1YSz81LHnFuYhgFbHSgGBElBZALoGtdDFvysG0eNyZGPEln3RNUtUYcrRcCrREGitoemLxu/oa4m3vMUhi40u7QLqbXKg42R7DHpv8QUn3fvyHxrO2yoEFwGEfd65zhOsNvznFod8h6YfHqhS7BLftL/zKeelOxrZ76oOasNN8PcnSkGOVhrOChL7nEGzwxLiKzOuD4srP97Dpj/Os76u1FHNnd2NOORQAeiQi/CVlO1ww0vyhMUzBPfFUJhnGjVDXHZaHxSCdpB1hUi+j41MI+k25fsm4wPb4bHpW4gHnYy3cGfxnP83WinAz2JrMn2sN8BMTuJAm+sUsC/L45oc923M+p8VQR/QE9PYOZPK0UPT1IzkWGBT16SsK4dei8+oiLYhhiac8dK/ld8WykF2lEw30cGkJXExhjJD6CbKH2qFvVQozvnF1XTpXTD1kIG7ObL5DPIOXFCIyD5uUraUlUv/VFYcdqenBkbybeNiI4Uw0A0ODqsrPgd0COpvImx4E9xpIrH6snCyGhV219TqRoDB8cT6mABxKWnEmE1qQB0EzKFpefPUvbqXMlIUcGjsIcZYrLLPXSibTchrOQHJLroLnEIKXyJxXzZ+j74igvLA+KDkgGIkSNSNqMqXEdFXg8g+bhRbLwR1oFHCijOJatlHnKYC/SIQz9zvhAxWArDs2lf7myRTgHGiSPvRLZrlZOIGwmppixwS5oGED10UqukrHtMr3OEnV+mqbFLX9ifFskh1K33XEe95+o4lWe8E75rl8KNevr+NuKnbXHISLrEF0v3WXrmI/jjGcPuxA/QwR/QqNpJEzBug6/Y6egKBbQLHRrcZCPph8IjzUExXu3yC27ySE3s2VzG40EKA/HueacLonPNiGjBx8VEJ4onLUpuvLBoed2LeMtS0E9wo9nnthegiuOVbavZSouPs/KlfFzQ1tMgDMx2bPN8Y2o6nQzL1UdEldWs/p5fZPar3pNAF38rckxd0BuQ4Ds59AZVP0udJLFuQyE6vTomr5E35aQbcDety3YfKkrYG54X/KR6RKJCN5uVZy3BK+oSJqnfjmCmKHUyeOOy5SPpWzpB45YCZvM0rq8XdW9rLqQccWBXF2YV4MJW01BxMDUydVjqhMyiKb1R2rAKy8cs8iAQ+rxRdfRid7zXkWKB8QmFHDfpNtjJh/3XGTdAMX/7tsa2fE8YsTp1tSdrDuR3kzirRSHNA2QqWs082+QNdyci3F1kqUJ+7ot3saECcXlJYRPy4X8SXC0udLA5YCEg+JWyDeh/yw6h8r5QmRymons0prVGfBCOqsjahQx+7v1TwLHkuRh1VCky0keCZ84TVEUJ2raLMLgFjgTGei2TLTxSwzNQIBr5chSN9FYQK6EIFoBsW11j8/pr7I/U3iW2tVFXLBBn2ENFFB3qXu5ya2GgkM5sre22agUnnyw06jy7MKG+6gpTqetw4KspDHbG7rWTc5kevaGrFrrxHPDQqWcJVkv0NqtWTG6aDiH9tjyMUvMQChToKi1FaUD5vw1fCJqsHMj/Dhqi0p5mAt9aRNrYz/LvodbJllOwEC7xCkHPsoUxLwhhBwk/GHtDIq5IRHvsjjXROsR+/EDMuUstrwTPY7uLDf572gB7lTrrIeooC2CSUK1iLbCmZzYNeDzWQeabiG7rEwEsUUCJhcU72QTfXWybdt9RPTeMWeSmItzmiZaOVjDeeuX2AlJOvTY+8m2hGUsm7x71c0DGbY9lwXarxpPUuOr/2fYuqiwC1g7MuRMO1hfl09MMeY+sOZRj7pfE6c53SCYRUH3/ajfKvIhGu8S3ulEyPp3ydTwVSz45cbmjIw9VMh6kX3cV03rsRCUAtraTLRrQvGTj8D96ZazZWeY/OF10CVSxSueFJqqcm5fAM1XsqOb1pBdJiEG1tsbLSS/J6XxpuW0M8I2c18H8AtUD6f3988sJJxNoNEZqO+PkryrkvN4bdcYMivKZe8nsXNHJvOKS37JCV2hxlXXaZKBf5lfbnqomJAu2/3+QbNRleP4usx7Z53a6UN9vPPVwiIUZP/N5Rh9Ms1UmpIu8KPDH9LWhU8SHRgplh0oS4m+i2gs/YubcWIVrOz0P5OLroh9tygWUM1CoLMVnaX1p5VdL4BPBOS//OlzizZxBJLxoaKeuAhQV7nlndvB0Fc7kpfDpjDYqAsEucg2KvMt+8xKa7KQLIcJ6FXFrhnHJ502Xpn6zv8f8z20oWDDyYgP7f/pJbZn68vZyals7NcUmzYvQCgAL2bIGtiDkGDgdkNuMBQlrF1vJ2PI/nUd5/sArv4MIycowF5sExKs19IP8/tqlr7y2VrVuDXTFlqYT8CJPU3Lx4C00ugU2cxGdep4XCVjhzhgjV223gQIoylxuiErY1VW+tjjhoKdMdfiidxfJLDxrMsm6f08e0c5QtCg0xOyfkrPYwrDrzi0QOFnR4X9AiWo3hcNAVCCbg3GHOQMjxNk9OaoiGaGyNLp3o9ntJVsfcjlFqkV1wH1pl4/RDKFqiqKJwnoylnuGFTrrNXlQrZQr0m+0zvVtfWTTPKZYwIzexpQQeFnloWDPygoMOCKN82WwVOQxD5scKIe22v8LJihIP6rnuvKsfKZZrFtN62niXtNS1edJprqaGhI+pNZH7j0pfAVG76OoFIKutl/aJDGk6XCN7Lqj1OSod6I5oCbhKV0bQ75J/ltQluJF9DzUudVxiurZmtXx7hbd7kU8cjSXNZlAmhrTGLUWTgVQ5sEHMFmq87TzQxEvblAwWZzsewRyF4rIfBsvgRu+cTCiKVG/aye4Eup9NV5PAPQ3nhUbiTA+8copO/FMItCwA6Fb7p+JFZxQO5r3yRulsY4lb8q3gBaXwgNj0FJF96JvI+0Q5Pe6aRB6HJdmo2Ox3M0c1J3qtEfZyjjfW2xGNtQxZGqcHsw7ZKSYJYHEnF477009tPKUxy23xfEJ/X+zC0ziiI3Ceq1WgTKjPLDDxaASlcHoKvJqmf0uPgBkIORZaWx56H5xAu+GJfoHrjTMK6eovnkqkRPQYl/px5hlph2/Wz2DqOpnKDCKdH7clgsnbbDWrd4Tboq1LkLZHuRQKFOHszrs9F1yjYHQuvg/2ln454umBfCgsdGPVRHlJnDcTWvwFk7xIh8xm0jktSnOvng1IsRYO0W2VGcRi/JVuvOPgf/uNzm0Q4Z8zMDBkSA1CO84eSCGl7RIVbKp9+uLrWi47+HePH+3YAqTj9tmXhZCCHPlbV1jxvVzRVQaK723vsnQXIa9JRuDdx3naJ1r6CrZVOL1l2477dBjGNvZiGCadtIpqHxm2gAahkp6Exlv9Zklntnmtrgjb3tMQPMwIJaKkWO9JOA4lKVv/PoD7k4ixLL1wAAOuPzd7w4MgsOdRo6laZvxBWs1nkIDQsy0BNOfP6rQHahf9bJk96olQPEPNfaKCHLOkKXqFC2tJ4x+HJdOFZmFWWxQyL83GPBZaEnN0M6N8e6Qg6muNuxRFGQT1u6Q1ZcoFLI7JnvgvA/vowaWAtg4c4yIm2srYA8SMPAdttxfHe/qi14Qi+swwZZ32+qz3lewZoKO+HE6lqzAVzsBQQpDslzIAclKwNEKQ+N3hgRnjRk+RKbRCC80mjsYcSEmmbJlOuCDiG/Q9HZ1wh0ys/6WWDh2/iu7NsrtahxxgZJOkFvzsvHuQs8OBt6Y8TNn5CgamQ+oFQqdK8cHObrKpe1Cp9gmh8DXbMvSPT47x2NEortXASntNy1lUe3m6DtMAvuwddx/NaglU3aTp6AIU/7ntqPFj7JKF43/ZBMyRM5HRew612sp5zcfGl1uXde3+x2HL/c5Q5VKcpji/2nPQC/zfmAV87h6/iEI5+9sIkDLaqxmQJ5R7P2tuEhgbuZ7ituQjRw1YEBRHkpKrqvA0k5W+pavCfAZOoIWfv2w+KirMybbvaV2veg20Yv1ilnYD0SOK0ALABa3Je5qWN8UmNqVfpDe294gX0p7PyM5qhFknCpMDvl0zr9XqwSGZWC1jVTkTBlRjnHUGmCQYxaw66kANxWN7gHheUMcU12T81HaZE/fbbqeqHA1dZXiIXRbQgTlXS712ar790LYqGSomPWuuIYv0B9YLP/GFmkImQ/5sGVCxXKaCzA8vcNceLOlyMH2ONAgnT0Fd1If8InLMcMn1Jn10npF0goy0LMJzmaQzLYpzxuQz/Kh743Xl6holEHQU4smalwl52PAU0uiFZUfbXShTs0cAC690gtFJoHrWFYCNav5KdMlvC3xywm6Kfd0ZQpw4tKc8HesbvKMEcEv7RrIS7uStLmYsiz19StbUWLnXpyLZmxXnVePrGSivvJnkZ5dhgfWPqsZRih/Zq6zDAMjyURU67hXHZaBnpgAZzGXaumoulbRRK5ek1y18VQ8A7bgKH+fEastXJKyxU605wBuOmKl8AcEpZMfDPaNFKfxyZ6uH5LFzhYLNo6FbTvSNgb2xkRKJBgaPAFwc77XZnK6PHeiUR2Rp4W5Yf7nzdJitJ/MaSPou5cip8PJkZ5Phe0Fu/4nr1cjKX9pSV26+vuQXMZDjxnt74fV2AiWV7w3sRZ1qyET5bI/KNqx+G4yPz/yAKG0ZSuX0Wwh5iEee/1wUoDyE0doNYVhu4F/A3mToTIi6Qd5jQbpvNuDKDDfvvMxl+Z3CB3BgyNb+xQaUPkZBUALnNvtsbEURPMjWHl8cc7qj5BN+tOoogkP1Ib/JoFe/6a0Ii7HA+DxgRT5e0CQT3n1KJDSUaGuvndRemuF8Hl0Pr4kM8y7LfB/eNf9v7RACAiO3MdqfzMC3PGk3jOImv71NHwV4z9RkSlGRUrhBz73I+sTwI0PiJ8dBaORhqMhBsPKceh7O6c7lARFjL4+Z0qRPs7BidzeJAJXCLHj6OoclJJQPiMKz5VmvxzD+KAAG4hmeYF0nsHvVuR1hrDoAv5zRo1ne1tdKUt0AAAI2oddQ1kafTRzyzVbFYpZfP2Sg2r2GG9BnXRw6YVXcX2tIEk0If3ucQfuWeyCRg5Owyc4UB6q5eVhpGuTLSl5v3EQdY3HKxNJaXHyszHyWibML+EVO0xclxPttaNzzM6IXRioMFILfvAI1bz+xy/VARC1NnXf89QfjmET8RYWAPpnjEZyVw+A++5ta1lBxxZWUQATK0q8qPdoAi+g6NpDKzf1vQMDIg76cHymaIiODNKE/J0b023FB9XTGIZliRgm0mjy5bycWLxwjnQCGhaf4yZa9e/k6yAqDMQAYkO0DsyqJrypyuzHtfLXbQHWb0Okx70HP1qILwhocsquc+9ZpMK0yV7kWO5MlKCALjUWhbFi676pUyPZJAPYtQB/FNykhop9oIlHw/i9VQwQ2gqml+F24NHdcDbm4gtDKPxy010Xt8wn/NceumfSwM1pxVIkgrxdp+5Owe1AfGgb3ynaDYi/K78hlVyGpfnv89okEZbhJOgnR/gYDEX/jkln/ufVG95uPRfhmP+4qnUizUXXviX+yUzmIxPdxadPzxk/SiFV5wFGNWgzm/p2/2fwxmh5XoxpWuLxFhDhZZTQhJU9/ozsFJ1dwmQthGtSkv2lTBKIWid3eym5FAiUny9P2i39+HdK3LPbud2QZgtqqt0i9NtYhgdOedVjwxzCBvBY+fWedaQC+P4NDRVFXjrbfWLAyO+69USKWpB0w0zm7d+T/5T36/83wEarVfvg1H6LIWDv6uIHXFRI6C3DKy7/DJ8//OjAQdEDqBFpIryi5IuuB4ghyirPYpbYeMrDI94gCcdLY9utcT7bhA/Vof+7lpfj1bKb2eSg0CL/RdqtiXobPXB5sz/Bn1NbfhiEm8E+5dCJ6+CuJftfrGKWrMOaWWm+LfjPHcDGKpvWp7n2Fzj0ryfujyhzl8me0EkO/aXFNZF6r/HfjSWSw+0mFjvyko/oerJj2/Evd5dPBOSWqYe2WbUz/pev10Xl/VzeXDCFv4LvFpUjx7ETAun1Tg4Gt4jNakNwkR/GWX0jMVmG5f+U0gSkWIYM8OATrsPJ9RjMENZWP3HFQrQxZA8Ek8cvk4o66mhWr3l0QUnLj2ywfd+VLr9Ez13uWy0Mx/rwvxUnlwiJQo+/ChoDYz/B/JPWcT5j7XMp/uiI0cbX9J/iDd9SiVXtM5fwiV6+P7IgjYFsKgJhKuCU1V7jr/V60habWlOJf9HpCUPXp0BUHDshD+/XXka8gy+wspwl17DaaO9ysQ6vbNxhiI6sQs4Vv1LoXMqlOkRajyRp5XRWCinh5r50+hHs/it57hyK6uIym37B/dGtTzqw/Q+3q3UB3RR8T/tOs3GyAM9Vkah0ucTfhj5F0aRkVi/o70OsObOEmYKSH1M43+oir/n1lkjsmxSxJ+vfBqI6UaBqaXV3xq+2+iDZfVFdFQRe7283v3p3hyF15/yjUUidmP8xCw5bbXRe8RtMdRyVyBZ6tVwa8saBYsi3vcg9c62RaU12lun43Cg3uzccyflWfV08NKIa0CQexaAQSNBtGzw8T3ub+/zEdNQGwXfulnbqwoEw/UXXvFgTocgiCwBVGED8Woe4c+CQ9if8VPCnE4aGpuQan0zX+ao4ZKEyoveWOB89ruM37w/nF+9Yy9+TaUOiyt5WFjmsRYPsR/7hnaq3ilEPKo3m5hv8mue8DMUJ/24nYQl3vUlouQPQJw+NSBY1X8+m/RQF1xSBr020YMrVCcSfek3hm9VPtql8jw2OEjwxioMaUhOxXTJVvRdK8vj/zPeQKSXZvM2chiCBduSx/AX2YlxJ+uSaND67aInDiO7xdewCavfm15YNdlTCyQ19FH6LzsTqHRa/P7fEK+PZ38+B6AYF5V2IklxnedgYkZFxui65JfbS/j8vqPMZ8qh31jm3FA6JlnFK9KfUvnyM1njm5mGpdGumARbEJine8CHU7kUN5kdxQLM/ZnpvaEjz3rxqPbqNmRjVRXcECH3sAn7xWjHnpc7LeZ2WF1/vG/TTKGbe+Bnptc0vZqBTigt++gOYPuYtfOF8gskk+ajNxac7AX66g0dS30SqT8iW53GPI2hzO3smemUKx/PcsoPQABq3U3T5trEeGaqfhP992OM8UGluI8KBuRIaUPH4AbQYla4KyZ9I7PXJAedLQYYb7wRNWtnxlJ90AAC4Tx2/pMvdQp3F4vMXyf9ZISUNu4Hw4V4PsQtszjIqC+dxDtfF+FX7kkouP4E9EQkyjT1y39upcsvSBwPYRHSALnmUGkyGrWJf6RXQ985b8gYwrz/zPkhqcRVW11oYavr8ky/SgjGi+vMmbWIEto8/dDkU0cY1c1fYmGvy2O7NUqYgIQS5AfWR0dPsgmTNouXotaQ3dmbTcVFX/ex4/yaFnbjC7FkzxnrRaGZPXvkjc8Vg+cUoURcJB43QVxB9Xht1RhoamHVHfwAAAAAjfgDqxyZ15ltL06ExloThHDENUV4NywGWAKphwInlzKapDliBeaGt4ixKxBFwUTW+sl8ltK1vtRPVa3pzeBsZd92tDfScfMXd7NCr/D3arsCRTojVQvXBJKmuGLjxet2ZScRNQqBuxAqsecySB5WrcW+rgbGnumyjZhor8Qxw4hEOXpIZydkhv7GpyetLcFziS/4jJ6Kx3hOYTZoAm9Dq45sOTP/7tznB1VrjKpVYgVn+2VlcQkesoLHl4g8oyzYp7Ntggn46tguEABlc8O6EGsdIMDBTZrLysWlNIUwbeEVB2QPHnRnbCtJz/bIqumiq3Y+BKTBqtrIJvX/ndz1qN3xlN6akYV0L+b1UpkfvYnpDNbP5x3U0hbYtMPJwgkS8kjkzN3Wi4C/oAvCPX9iQ20zfM16wKEeeemIAX1tnWFjRns64AoAClc9SY7hs9cC8DENO8JK1vBtARJXbLoQO2ZLFYWnkgJufH0ZmeK9nDPhIh/WPLHCpeKjukyOAwzB7O4m8lXNfcXzerGEPPINynvFDl0z1dix9LJqk/U0TAVPn7+izVzCX7GT6ISooVjJdrqBiIHhkLyyFQPijZUbDflegZefWVb/opYT+sdtY9AAATms/c9pkRTWeuQAAA=";var p0='"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif',Vh=1024,Gh=614,Wh={x:.5,y:.58,r:.1};function gw(i,e,t,n,s,r="left"){let o=[...e].map(l=>i.measureText(l).width),a=o.reduce((l,u)=>l+u,0)+s*(e.length-1),c=r==="center"?t-a/2:r==="right"?t-a:t;[...e].forEach((l,u)=>{i.fillText(l,c,n),c+=o[u]+s})}function m0(i,e,t,n){if(i.fillStyle="#130c10",i.fillRect(0,0,e,t),n.complete&&n.naturalWidth){let o=Math.max(e/n.naturalWidth,t/n.naturalHeight),a=n.naturalWidth*o,c=n.naturalHeight*o;i.drawImage(n,(e-a)/2,(t-c)/2,a,c)}let s=i.createLinearGradient(0,0,0,t);s.addColorStop(0,"rgba(8,3,4,0.35)"),s.addColorStop(.26,"rgba(8,3,4,0)"),s.addColorStop(.58,"rgba(8,3,4,0)"),s.addColorStop(1,"rgba(8,3,4,0.7)"),i.fillStyle=s,i.fillRect(0,0,e,t);let r=i.createRadialGradient(e/2,t/2,t*.3,e/2,t/2,e*.62);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.4)"),i.fillStyle=r,i.fillRect(0,0,e,t)}function vw(i,e,t){i.textBaseline="alphabetic",i.fillStyle="#ff3355",i.beginPath(),i.arc(50,56,10,0,Math.PI*2),i.fill(),i.font=`700 28px ${p0}`,i.fillStyle="rgba(255,240,240,0.92)",gw(i,"REC",70,66,4),i.save(),i.font=`700 92px ${p0}`,i.shadowColor="rgba(255,51,85,0.75)",i.shadowBlur=28,i.fillStyle="#fff3f3",i.fillText("NeuroMaze",40,t-48),i.restore()}var xw=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,bw=`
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
`;function g0(i){let e=new Image,t=Hn((u,h,f)=>m0(u,h,f,e),Vh,Gh),n=Hn((u,h,f)=>vw(u,h,f),Vh,Gh,{redraw:!0});e.onload=()=>{m0(t.image.getContext("2d"),Vh,Gh,e),t.needsUpdate=!0},e.src=d0;let s={uPicture:{value:t},uChrome:{value:n},uOn:{value:0},uTime:{value:0},uHover:{value:0},uTap:{value:0},uChromeOpacity:{value:1},uButton:{value:new C(Wh.x,Wh.y,Wh.r)}},r=new _t({uniforms:s,vertexShader:xw,fragmentShader:bw}),o=new qe(i,r);o.renderOrder=3;let a=0,c=-1,l=0;return{mesh:o,setOn(u){s.uOn.value=u},setHover(u){a=u?1:0},press(){c=performance.now()},animate(u){let h=Math.min(.05,Math.max(0,u-l));l=u,s.uTime.value=u,s.uHover.value+=(a-s.uHover.value)*(1-Math.exp(-h*10)),s.uTap.value=c<0?0:Math.min(1,(performance.now()-c)/520),s.uTap.value>=1&&(c=-1)}}}async function v0({materials:i,rest:e}){let[t,,n]=bn.workstation,s=bn.tableTop,r=new gt,o=[],a=(S,R=r)=>(R.add(S.root),o.push(S),S);a(Ut({size:[2.8,.05,1.3],at:[t,s-.05,n],material:i.wood,radius:.012,fx:"drop",drop:2.6,keepWire:.1})),[-1.32,1.32].forEach(S=>a(Ut({size:[.05,s-.05,1.1],at:[t+S,0,n],material:i.laminate,radius:.01,fx:"drop",drop:3.2}))),a(Ut({size:[2.56,.42,.03],at:[t,.26,n-.5],material:i.laminate,radius:.008,fx:"drop",drop:3.2,wire:!1})),await e();let[c,l]=bn.monitorRel,u=t+c,h=n+l,f=ta(1,.6),d=new gt;r.add(d),a(wt(St(f.body,u,s,h),i.plastic,{shadow:!0}),d),a(wt(pr(f,u,s,h),di(oo(),.9),{shadow:!1}),d);let g=new Bt({map:Uc(),transparent:!0,opacity:0,depthWrite:!1}),v=new qe(pr(f,u,s,h),g);v.position.z=.0015,v.renderOrder=2,v.visible=!1,d.add(v);let m=g0(pr(f,u,s,h));m.mesh.position.z=.003,d.add(m.mesh),await e();let p=ta(.86,.52);a(wt(St(p.body,t-.8,s,n-.38,.25),i.plastic,{shadow:!0})),a(wt(pr(p,t-.8,s,n-.38,.25),di(ao(2),.85),{shadow:!1})),await e(),a(wt(St(Bc(),t-.15,s,n+.12),ws(kc(),.5))),a(wt(St(zc(),t+.34,s,n+.14,.1),i.plastic)),await e();let y=c0();await e(),a(wt(St(y.shell,t+1.02,s,n+.1,-.5),i.plasticWhite)),a(wt(St(y.dark,t+1.02,s,n+.1,-.5),i.plastic)),await e(),a(wt(St(Hh(),t+.9,s,n+.47,.6),i.plasticWhite)),a(wt(St(Hh(),t+1.1,s,n+.42,1.05),i.plasticWhite)),await e();let x=Hc();a(wt(St(x.body,t-1.2,s,n-.42,.5),i.steelDark));let b=a(wt(St(x.bulb,t-1.2,s,n-.42,.5),i.lampBulb.clone(),{shadow:!1}));await e(),a(wt(St(Ws(),t-1.02,s,n+.2,.4),i.plasticWhite)),a(wt(St(Dt(.22,.025,.3,[0,0,0],.004),t-.62,s,n+.32,.25),i.paper)),a(wt(St(Dt(.22,.48,.46,[0,0,0],.02),t+1,0,n-.22,-.2),i.plastic,{drop:3}));for(let[S,R,w,_]of[[t+.5,n+1.35,Math.PI+.3,i.fabric],[t-.85,n+1.7,Math.PI-.55,i.fabricBlue]]){await e();let I=co();await e(),a(wt(St(I.base,S,0,R,w),i.steelDark,{drop:3.4,shadow:!0})),a(wt(St(I.fabric,S,0,R,w),_,{drop:3.4,shadow:!0}))}let A=f.top-.15,E={group:d,unityMat:g,preview:m,center:new C(u,s+.15+.03+.3,h+.03),bezel:{w:1.06,h:A,d:.045,cy:s+.15+A/2,z:h},x:u};return{group:r,target:E,lampPosition:new C(t-1.1,s+.75,n-.5),bulb:b,update(S){let R=bt(S,...Lt.workstation);o.forEach((_,I)=>_.set(Qn(R,I,o.length,.68)));let w=en(bt(S,...Lt.screens));v.visible=w>.001,g.opacity=w,m.setOn(en(bt(S,...Lt.preview)))},animate(S){m.animate(S)}}}async function x0({materials:i,rest:e}){let t=new gt,n=[],s=o=>(t.add(o.root),n.push(o),o);for(let[o,a]of[[-2,.7],[.9,.62]]){await e();let c=zh(a);s(wt(St(c.pot,-4.85,1.08,o),i.pot)),s(wt(St(c.leaves,-4.85,1.08,o),i.vertex))}await e();let r=zh(1.7);return s(wt(St(r.pot,-4.2,0,3.9),i.pot,{drop:3})),s(wt(St(r.leaves,-4.2,0,3.9),i.vertex,{drop:3})),await e(),s(wt(zi(.17,.15,.4,[2.75,0,-4.6],18),i.steelDark,{drop:3})),s(wt(Vn([zi(.075,.075,.42,[3.02,.35,-4.72],14),zi(.03,.03,.08,[3.02,.77,-4.72],10)]),i.tape,{drop:3})),s(wt(St(Dt(.55,.42,.5,[0,0,0],.01),4.6,0,-4.45,.1),i.cardboard,{drop:3})),s(wt(St(Dt(.42,.3,.4,[0,0,0],.01),4.62,.42,-4.42,-.15),i.cardboard,{drop:3})),{group:t,update(o){let a=bt(o,...Lt.props);n.forEach((c,l)=>c.set(Qn(a,l,n.length,.62)))}}}function b0({workstation:i,stage:e,onChange:t=()=>{},onOpen:n=()=>{},isAvailable:s=()=>!0}){let r=i.target,o=r.bezel,a=new gt,c=new Bt({color:16760938,side:sn,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),l=new qe(new ro(o.w,o.h,o.d,2,.02),c);l.position.set(r.x,o.cy,o.z),l.visible=!1,r.group.add(l);let u=new C(0,1,0),h=new Bt({color:16773590,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new qe(new Yi(.006,.006,1,6).translate(0,.5,0),h);f.visible=!1,f.frustumCulled=!1;let d=new Bt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),g=new qe(new Ki(.02,12,12),d);g.visible=!1,a.add(f,g);let v=document.createElement("button");v.className="lab-tag",v.type="button",v.disabled=!0,v.tabIndex=-1,v.setAttribute("aria-label","NeuroMaze: go to chapter 04, Creative works"),v.innerHTML='<span class="lab-tag__box"><i class="lab-tag__dot"></i><span class="lab-tag__name">NeuroMaze</span><span class="lab-tag__state">Up next \u2193</span></span>',e.parentElement.appendChild(v);let m=v.firstElementChild,p=!1,y=m.offsetWidth||190,x=()=>{if(p)return;let Ee=m.offsetWidth||190;Ee!==y&&(y=Ee,t())},b=typeof ResizeObserver<"u"?new ResizeObserver(x):null;b?.observe(m),b||window.addEventListener("resize",x,{passive:!0}),document.fonts?.ready.then(x),document.fonts?.addEventListener("loadingdone",x);let A=new C,E=new C,S=new C,R=new C,w=new C,_=new C,I=-1,k=!1,O=!1,X=NaN,V=0,W=NaN,de=-1,Z=-1,ee=-1,te=!1,Ae=0,Ue=-1,je=null,j=null,ue=!1,ke=0,_e=null,He=null,Fe=e.closest?.(".story")||e.parentElement,Xe=new Qi,dt=new le,ne=()=>!p&&He&&s()&&W>=Lt.hover[0],me=()=>{Ae++,t()},L=0,Ye=()=>{!ne()||L||(r.preview.press(),v.classList.add("is-opening"),t(),L=setTimeout(()=>{L=0,v.classList.remove("is-opening"),p||n()},220))},xe=Ee=>{Ee!==je&&(je=Ee,r.preview.setHover(Ee===!0),Fe.style.cursor=Ee?"pointer":"",me())};function be(Ee){if(!ne())return!1;let he=e.getBoundingClientRect();return!he.width||!he.height||(dt.set((Ee.clientX-he.left)/he.width*2-1,-(Ee.clientY-he.top)/he.height*2+1),Math.abs(dt.x)>1||Math.abs(dt.y)>1)?!1:(Xe.setFromCamera(dt,He),Xe.intersectObject(r.group,!0).some(oe=>oe.object.visible&&oe.object!==l))}function Me(Ee){j&&Math.hypot(Ee.clientX-j.x,Ee.clientY-j.y)>8&&(j=null),!(Ee.pointerType==="touch"||!ne())&&(_e={clientX:Ee.clientX,clientY:Ee.clientY},!ke&&(ke=requestAnimationFrame(()=>{ke=0,!(!_e||!ne())&&xe(be(_e))})))}function rt(){_e=null,xe(null)}function Be(Ee){ue=!1;let he=v.contains(Ee.target);Ee.isPrimary===!1||Ee.pointerType!=="touch"&&Ee.button!==0||!ne()||!he&&!be(Ee)||(j={id:Ee.pointerId,x:Ee.clientX,y:Ee.clientY,at:performance.now(),progress:W,label:he})}function P(Ee){let he=j;if(j=null,!(!he||Ee.pointerId!==he.id||W!==he.progress||performance.now()-he.at>500||Math.hypot(Ee.clientX-he.x,Ee.clientY-he.y)>8||!(he.label?v.contains(Ee.target):be(Ee)))){if(he.label){ue=!0;return}Ye()}}let T=()=>{j=null,ue=!1},Y=Ee=>{Ee.detail>0&&"PointerEvent"in window&&!ue||(ue=!1,Ye())},H=Ee=>he=>{v.contains(he.target)||Ee(he)},$=H(Me),q=H(Be),ge=H(P),Le=H(T);v.addEventListener("click",Y),"PointerEvent"in window&&(Fe.addEventListener("pointermove",$,{passive:!0}),Fe.addEventListener("pointerleave",rt,{passive:!0}),Fe.addEventListener("pointerdown",q,{passive:!0}),Fe.addEventListener("pointerup",ge,{passive:!0}),Fe.addEventListener("pointercancel",Le,{passive:!0}),v.addEventListener("pointermove",Me,{passive:!0}),v.addEventListener("pointerdown",Be,{passive:!0}),v.addEventListener("pointerup",P,{passive:!0}),v.addEventListener("pointercancel",T,{passive:!0}));function ye(Ee,he,oe,$e=!1,ct=0){He=he;let ie=s();if(!$e&&Ee!==W&&(W=Ee,j=null,ue=!1,je!==null&&(je=null,r.preview.setHover(!1),Fe.style.cursor="",Ae++)),Ee===X&&ct===V&&oe.w===de&&oe.h===Z&&y===ee&&ie===te&&Ae===Ue)return!1;X=Ee,V=ct;let we=oe.w!==de;de=oe.w,Z=oe.h,ee=y,te=ie,Ue=Ae;let Ge=Ee>=Lt.hover[0],it=en(bt(Ee,...Lt.select)),B=Math.max(it,Ge&&je!==null?Number(je):en(bt(Ee,...Lt.hover))),Oe=.0035+.0015*it;l.visible=B>.001,l.scale.set(1+2*Oe/o.w,1+2*Oe/o.h,1+2*Oe/o.d);let re=1-en(bt(ct,...ys.label));c.opacity=(.55*B-.15*it)*re,r.group.position.y=.045*it,r.unityMat.color.setScalar(1+.16*it),he.matrixWorld.extractBasis(R,w,_),A.copy(he.position).addScaledVector(R,.8).addScaledVector(w,-.55).addScaledVector(_,-.7),S.copy(r.center).setY(r.center.y+r.group.position.y),E.subVectors(S,A);let pe=E.length();E.divideScalar(pe);let D=io(B);f.visible=B>.001,f.position.copy(A),f.quaternion.setFromUnitVectors(u,E),f.scale.set(1,pe*D,1),h.opacity=.34*B*(1-it),f.visible=f.visible&&it<.999,g.visible=D>.98&&it<.999,g.position.copy(S),d.opacity=.9*B*(1-it),g.scale.setScalar(1-.35*it);let Q=it*re;v.style.opacity=String(Q);let Se=ie&&Ge&&Q>.001;if(v.disabled=!Se,v.tabIndex=Se?0:-1,v.classList.toggle("is-interactive",Se),Q>.001){k||x(),S.set(r.x+o.w/2,o.cy+o.h/2+r.group.position.y,o.z).project(he);let se=(S.x*.5+.5)*oe.w,N=(-S.y*.5+.5)*oe.h;(!ct||!k||we)&&(O=oe.w-se-30-y-12<0),O?(S.set(r.x,o.cy+o.h/2+r.group.position.y,o.z).project(he),se=Math.min(oe.w-y/2-12,Math.max(y/2+12,(S.x*.5+.5)*oe.w)),N=(-S.y*.5+.5)*oe.h):se=Math.min(se,oe.w-42-y),N=Math.max(O?140:96,N),v.classList.toggle("is-above",O),v.style.transform=`translate(${(se+(oe.x||0)).toFixed(1)}px, ${(N+(oe.y||0)).toFixed(1)}px)`}k=Q>.001;let K=Math.round(it*100)/100;return K!==I&&(I=K,e.style.setProperty("--lab-focus",String(K))),!0}return{group:a,update:ye,stats:()=>({manualHover:je}),dispose(){p=!0,clearTimeout(L),Fe.style.cursor="",b?.disconnect(),window.removeEventListener("resize",x),document.fonts?.removeEventListener("loadingdone",x),cancelAnimationFrame(ke),Fe.removeEventListener("pointermove",$),Fe.removeEventListener("pointerleave",rt),Fe.removeEventListener("pointerdown",q),Fe.removeEventListener("pointerup",ge),Fe.removeEventListener("pointercancel",Le),v.removeEventListener("pointermove",Me),v.removeEventListener("pointerdown",Be),v.removeEventListener("pointerup",P),v.removeEventListener("pointercancel",T),v.removeEventListener("click",Y),v.remove(),e.style.removeProperty("--lab-focus")}}}function w0({quality:i}){let e=new gt,t=y0([[0,"rgba(232,181,102,0.55)"],[.45,"rgba(201,113,63,0.18)"],[1,"rgba(201,113,63,0)"]]),n=new Bt({map:t,transparent:!0,opacity:0,blending:cn,depthWrite:!1,toneMapped:!1}),s=new qe(new Nt(30,30).rotateX(-Math.PI/2),n);s.position.y=-.72,s.renderOrder=-2,e.add(s);let r=i.low?110:240,o=new Float32Array(r*3),a=new Float32Array(r),c=new Float32Array(r),l=new Float32Array(r*3);for(let d=0;d<r;d++)o[d*3]=($i(d*3.1)-.5)*20,o[d*3+1]=-.5,o[d*3+2]=($i(d*5.7)-.5)*20,a[d]=$i(d*7.3),c[d]=.012+$i(d*11.9)*.02;let u=new Rt;u.setAttribute("position",new yt(l,3));let h=new ur({size:.09,map:y0([[0,"rgba(255,240,215,1)"],[1,"rgba(255,240,215,0)"]]),color:hi.champagne,transparent:!0,opacity:0,blending:cn,depthWrite:!1,toneMapped:!1,sizeAttenuation:!0}),f=new On(u,h);return f.frustumCulled=!1,e.add(f),{group:e,update(d,g){let v=en(bt(d,...Lt.slab));n.opacity=v*.12,h.opacity=v*.28;for(let m=0;m<r;m++){let p=(g*c[m]+a[m])%1;l[m*3]=o[m*3]+Math.sin(g*.15+a[m]*6.28)*.5,l[m*3+1]=o[m*3+1]+p*9,l[m*3+2]=o[m*3+2]+Math.cos(g*.12+a[m]*6.28)*.5}u.attributes.position.needsUpdate=!0}}}function y0(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);i.forEach(([r,o])=>n.addColorStop(r,o)),t.fillStyle=n,t.fillRect(0,0,128,128);let s=new Zn(e);return s.colorSpace=Wt,s}function yw(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,t=i||e;return{low:t,maxDpr:2,shadowSize:t?1024:2048,bloom:!t}}function ww(){return Tt.shadowmap_pars_fragment=Tt.shadowmap_pars_fragment.replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`),_c}async function _0({canvas:i,stage:e,state:t,pause:n=null}){performance.mark("hiwi:start");let s=yw(),r=document.documentElement.classList.contains("has-story"),o=!1,a=!0,c=0,l=new Jn({canvas:i,antialias:!s.bloom,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!r});l.debug.checkShaderErrors=!1,l.outputColorSpace=Wt,l.toneMapping=li,l.toneMappingExposure=1,l.shadowMap.enabled=!0;let u=!!window.SceneWeak;l.shadowMap.type=u?ww():oh,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.setClearColor(hi.bg,1);let h=new mn;h.background=new nt(hi.bg),h.matrixWorldAutoUpdate=!1;let f=window.SceneIdle,d=Ie=>new Promise(Ke=>setTimeout(Ke,Ie));n||(n=(Ie=200,Ke=900)=>f?f.quiet(Ie,Ke):d(Ie));let g=t.buildLog=[],v=performance.now(),m=matchMedia("(pointer: coarse)").matches,p=performance.now(),y=async()=>{!m||performance.now()-p<6||t.visible||!f?.nextGap||(await f.nextGap(),p=performance.now())},x=async Ie=>{g.push({step:Ie,ms:Math.round(performance.now()-v)}),await n(),v=p=performance.now()},b=2.5,A=1.5,E=e.closest(".story"),S=(Ie=b,Ke=A)=>{let mt=(E||e).getBoundingClientRect(),ht=window.innerHeight;return mt.top<ht*(1+Ie)&&mt.bottom>-ht*Ke},R=typeof IntersectionObserver>"u"||S(),w=!R;w?l.setDrawingBufferSize(4,4,1):l.setDrawingBufferSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight),Math.min(window.devicePixelRatio||1,s.maxDpr)),await x("renderer");let _=Cp(),I=new C,k=Op(I),{camera:O}=k,X=Up(h,s),V=X.group.children.find(Ie=>Ie.castShadow&&Ie.shadow),W=new Float64Array(48).fill(NaN),de=V?[V.matrixWorld.elements,V.target.matrixWorld.elements,V.shadow.camera.projectionMatrix.elements]:[],Z=Gp(),ee=o0({materials:_});await x("grid+floor");let te=l0({materials:_});await x("walls");let Ae=await u0({materials:_,rest:y});await x("desks");let Ue=await h0({materials:_,rest:y});await x("storage");let je=await f0({materials:_,rest:y});await x("island");let j=await v0({materials:_,rest:y});await x("workstation");let ue=await x0({materials:_,rest:y});await x("props");let ke=w0({quality:s});jp(),a0(),await x("atmosphere");let _e=()=>{},He=b0({workstation:j,stage:e,onChange:()=>_e(),onOpen:()=>{if(window.WorksPlayer?.showShelf?.(0))return;let Ie=matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("chapter-work")?.scrollIntoView({behavior:Ie?"auto":"smooth",block:"start"})},isAvailable:()=>!o&&a&&!document.hidden&&(!r||M())});[Z,ke,ee,te,Ae,Ue,je,j,ue,He].forEach(Ie=>h.add(Ie.group)),X.setPractical(Ae.lampPositions[0],j.lampPosition),I.copy(j.target.center);let Xe=I.clone().add(new C(0,-.12,.42)),dt=[...Ae.bulbs,j.bulb];await x("assemble"),await n(250,800,!0),v=performance.now(),Ih(h,await Lp(l)),await x("environment");let ne=s.bloom?Vp(l,h,O):null,me=!!ne,L=Math.min(window.devicePixelRatio||1,s.maxDpr),Ye={w:0,h:0,x:0,y:0},xe=0,be=new le,Me=(Ie,Ke,mt)=>(l.getDrawingBufferSize(be),be.x===Math.floor(Ie*mt)&&be.y===Math.floor(Ke*mt)&&l.getPixelRatio()===mt);function rt(){if(o)return;let Ie=Math.max(1,e.clientWidth),Ke=Math.max(1,e.clientHeight),mt=w?[4,4,1]:[Ie,Ke,L],ht=Me(...mt),Xt=Ie===Ye.w&&Ke===Ye.h;if(!(Xt&&ht))return Ye.w=Ie,Ye.h=Ke,Ye.x=e.offsetLeft,Ye.y=e.offsetTop,ht||l.setDrawingBufferSize(...mt),ne?.setSize(...mt),Xt||(k.resize(Ie,Ke),xe++),(!r||Je>0&&pt)&&K(),!0}let Be=0,P=!1,T=()=>{o||w||R||se||(clearTimeout(Be),Be=0,w=!0,rt())};window.SceneIdle?.holds("lab",T);function Y(){clearTimeout(Be),Be=0,o||window.SceneIdle?.claim("lab"),!(!w||o)&&(w=!1,r&&(ge=U()),rt(),r&&!pt&&tl())}function H(){w&&P&&S(.25,.25)&&(R=!0,Y())}function $(){R?(window.SceneIdle?.claim("lab"),clearTimeout(Be),Be=0,P&&w&&(f?f.quiet(120,400):Promise.resolve()).then(()=>{R&&Y()})):!se&&window.SceneIdle?.leaving("lab")?T():!w&&!Be&&(Be=setTimeout(()=>{if(Be=0,!o){if(se){$();return}(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{o||w||R||se||(w=!0,rt())})}},3e3))}let q=typeof ResizeObserver<"u"?new ResizeObserver(rt):null;q?.observe(e),q||window.addEventListener("resize",rt,{passive:!0});let ge=0,Le=0,ye=NaN,Ee=-1,he=0,oe=!1,$e=!1,ct=0,ie=0,we=[];function Ge(){let Ie=0,Ke=!1,mt=ht=>{we[Ie]!==ht&&(we[Ie]=ht,Ke=!0),Ie++};return h.traverseVisible(ht=>{if(!ht.isMesh||!ht.castShadow)return;mt(ht.id),ht.isInstancedMesh&&mt(ht.instanceMatrix.version);let Xt=ht.matrixWorld.elements;for(let Ft=0;Ft<15;Ft++)Ft%4!==3&&mt(Xt[Ft])}),we.length!==Ie&&(we.length=Ie,Ke=!0),Ke}let it=null,B=0;function Oe(Ie){if(!(Ie===B&&!Ie)){if(B=Ie,!it){let Ke=new Set;h.traverse(mt=>{mt.material&&!Array.isArray(mt.material)&&Ke.add(mt.material)}),it=[...Ke].filter(mt=>mt.userData.picture||mt.userData.reflects)}for(let Ke of it)Ke.userData.picture?Ke.color.setScalar(Ke.userData.picture*(1-Ie)):Ke.envMapIntensity=.55*(1-.9*Ie)}}function re(Ie,Ke,mt=!1){let ht=t.leave||0,Xt=Ie!==ye||Ee!==xe||ht!==he,Ft=en(bt(Ie,...Lt.unity));if(Xt&&Z.update(Ie),ke.update(Ie,Ke),j.animate(Ke),Xt){ee.update(Ie),te.update(Ie,Ke),Ae.update(Ie),Ue.update(Ie),je.update(Ie),j.update(Ie),ue.update(Ie);let Ln=en(bt(ht,...ys.lights));dt.forEach(Li=>Li.mat.emissiveIntensity=(.2+2.4*Ft)*(1-Ln)),Oe(Ln),h.background.setHex(hi.bg).multiplyScalar(1-Ln),k.update(Ie,ht),X.update({unity:Ft,out:Ln,glow:en(bt(ht,...ys.glow)),glowAt:Xe}),he=ht}let pn=He.update(Ie,O,Ye,mt,ht);Xt&&(ne?.setGrade(Ft),ye=Ie,Ee=xe),(Xt||pn)&&(h.updateMatrixWorld(),ie++,Ge()&&(oe=!0)),oe&&(!u||$e||!Xt)?(l.shadowMap.needsUpdate=!0,oe=$e=!1):$e=oe}let pe=!1;function D(){if(!V)return;V.updateWorldMatrix(!0,!1),V.target.updateWorldMatrix(!0,!1);let Ie=0;for(let Ke of de)for(let mt of Ke)mt!==W[Ie]&&(W[Ie]=mt,l.shadowMap.needsUpdate=!0),Ie++;V.shadow.needsUpdate&&(l.shadowMap.needsUpdate=!0)}function Q(){for(;;)try{Np();return}catch(Ie){console.warn("HiWi lab: a picture could not be drawn \u2014",Ie)}}function Se(Ie=!0){if(o||!a||w)return;Q(),D();let Ke=l.shadowMap.enabled&&l.shadowMap.needsUpdate;ne?ne.render():l.render(h,O),Ke&&ct++,Ie&&!pe&&(performance.mark("hiwi:live"),pe=!0,e.classList.add("is-live"))}function K(){o||(re(ge,Le),Se())}let se=!1,N=0,ae=0,fe=0,Te=!1,Je=0,Ze=l.extensions.has("KHR_parallel_shader_compile"),pt=!r,F=!1,ce=()=>{},Re=null,ve=0,Ce=()=>{},ze=0,Ne=0,Qe=e.parentElement,et=()=>getComputedStyle(i).visibility!=="hidden"&&parseFloat(getComputedStyle(Qe).opacity)>.01,Ve=()=>typeof t.visible=="boolean"?t.visible:et(),M=()=>!o&&a&&Te&&!document.hidden&&Ve();function U(){return typeof t.override=="number"?t.override:t.progress}_e=()=>{o||!a||!se&&(!r||M())&&(ge=U(),K())};function G(Ie){if(o||!se)return;N=requestAnimationFrame(G);let Ke=Ie-ae,mt=Math.min(.05,Ke/1e3||.016);if(ae=Ie,Le+=mt,!a||!Te||document.hidden||(typeof t.visible=="boolean"?!t.visible:fe++%10===0&&!et())){vt();return}let ht=ge;ge=U(),ge!==ht&&(z=Ie),ut(Ke),!(u&&Ie-z>200&&Ie-De<27)&&(De=Ie,K(),Je++)}let J=0,z=0,De=0,We=0,at=!1,Pe=[];function tt(){if(at)return;at=!0;let Ie=[],Ke=mt=>requestAnimationFrame(ht=>{mt&&Ie.push(ht-mt),Ie.length<30?Ke(ht):We=Ie.sort((Xt,Ft)=>Xt-Ft)[3]});Ke(0)}function ut(Ie){if(u||!We||!(Ie>0)||Ie>250||Pe.push(Ie)<40)return;let Ke=Pe.sort((ht,Xt)=>ht-Xt).slice(0,35);Pe.length=0,J=Ke.reduce((ht,Xt)=>ht+Xt,0)/Ke.length>Math.max(21,Math.min(We,34)*1.28)?J+1:0,!(J<2)&&(u=!0,window.SceneWeak=1)}function st(){if(!(o||!a||se)){if(!pt){if(F)return;F=!0,Tn=!0,qt();let Ie=c;re(U(),Le),tl().then(()=>{o||!a||Ie!==c||(performance.mark("hiwi:primed"),pt=!0,F=!1,ce())});return}Y(),se=!0,ae=performance.now(),ge=U(),N=requestAnimationFrame(G)}}function vt(){se=!1,cancelAnimationFrame(N),N=0}if(r){let Ie=vt;Ce=()=>{if(clearTimeout(ve),ve=0,o||!a||!Te||document.hidden){Ie();return}M()?st():(Ie(),typeof t.visible!="boolean"&&(ve=setTimeout(Ce,200)))},document.addEventListener("visibilitychange",Ce),ce=Ce,vt=()=>{Ie(),o||Ce()},typeof IntersectionObserver<"u"?(Re=new IntersectionObserver(([Ke])=>{o||(Te=Ke.isIntersecting,Te?Ce():vt())}),Re.observe(e)):(Te=!0,Ce()),E?.addEventListener("sceneprogress",Ce)}else ge=1,t.progress=1,ze=requestAnimationFrame(()=>{ze=0,rt()}),document.fonts?.ready.then(()=>{o||(Ne=requestAnimationFrame(()=>{Ne=0,K()}))});function kt(Ie){o||(Ie.preventDefault(),a=!1,c++,pt=!1,F=!1,Ts=null,zt.length=0,vt())}function It(){o||(a=!0,Ih(h,Dp(l)),xe++,l.shadowMap.needsUpdate=!0,r?ce():K())}i.addEventListener("webglcontextlost",kt),i.addEventListener("webglcontextrestored",It),rt(),g.push({step:"post+size",ms:Math.round(performance.now()-v)});let rn=new an(1,1),zt=[],ft=t.prepareLog=[],Tn=!1,qt=()=>{},ei=new Promise(Ie=>{qt=Ie}),Pi=(Ie,Ke=4e3)=>Tn?Promise.resolve():Promise.race([ei,n(Ie,Ke)]);function wn(Ie,Ke,mt=null){let ht=Ke?null:rn;if(!Ze)return Pc(l,{objects:Ie,camera:O,lights:mt,target:ht,gap:()=>f?.pauseUntil?f.pauseUntil(()=>Tn,80,160):n(0,0)});let Xt=l.getRenderTarget();l.setRenderTarget(ht);try{return l.compileAsync(Ie,O,mt)}finally{l.setRenderTarget(Xt)}}function Ks(){let Ie={[ri]:sn,[sn]:ri,[jt]:jt},Ke=new gt,mt=new Set;return h.traverse(ht=>{if(!ht.isMesh||!(ht.castShadow||ht.userData.shadowCaster)||!ht.material||Array.isArray(ht.material))return;let Xt=ht.material,Ft=Xt.shadowSide??Ie[Xt.side],pn=[Ft,!!Xt.map,!!ht.isInstancedMesh,!!ht.instanceColor].join();if(mt.has(pn))return;mt.add(pn);let Ln=new Oo({depthPacking:wh,side:Ft,map:Xt.map||null}),Li=ht.isInstancedMesh?new Oi(ht.geometry,Ln,1):new qe(ht.geometry,Ln);ht.instanceColor&&(Li.instanceColor=ht.instanceColor),Ke.add(Li)}),zt.push(Ke),Ke}let Qt=null;function ti(Ie){let Ke=new gt;Qt||(Qt=new Nt(2,2));for(let[mt,ht]of ne.programs())ht===Ie&&Ke.add(new qe(Qt,mt));return zt.push(Ke),Ke}function Js(Ie){Ie.traverse(Ke=>{let mt=Ke.material?Array.isArray(Ke.material)?Ke.material:[Ke.material]:[];for(let ht of mt)l.properties.get(ht).currentProgram?.getUniforms()})}function jn(){let Ie=new Set;return h.traverse(Ke=>{let mt=Ke.material?Array.isArray(Ke.material)?Ke.material:[Ke.material]:[];for(let ht of mt){let Xt=[...Object.values(ht),...Object.values(ht.uniforms||{}).map(Ft=>Ft?.value)];for(let Ft of Xt)Ft?.isTexture&&!Ft.isRenderTargetTexture&&Ie.add(Ft)}}),[...Ie]}async function Vi(Ie){if(pe||m)return;let Ke=new mn,mt=ne?new an(8,8,{type:Bn}):null;Ke.matrixWorldAutoUpdate=!1,Ke.fog=h.fog,Ke.environment=h.environment;let ht=[],Xt=[],Ft=[],pn=new Set,Ln={visible:{value:!0},frustumCulled:{value:!1},children:{value:[]},matrixWorldAutoUpdate:{value:!1}};h.updateMatrixWorld(),h.traverse(nn=>{if(nn.isLight)ht.push(Object.create(nn,Ln));else if((nn.isMesh||nn.isPoints||nn.isLine||nn.isSprite)&&nn.material){let br=Array.isArray(nn.material)?nn.material[0]:nn.material,Df=[l.properties.get(br).currentProgram?.id,br.side,br.transparent,br.blending,!!nn.castShadow].join();(pn.has(Df)?Ft:Xt).push(Object.create(nn,Ln)),pn.add(Df)}});let Li=[];for(let nn=0;nn<Xt.length;nn+=3)Li.push(Xt.slice(nn,nn+3));for(let nn=0;nn<Ft.length;nn+=40)Li.push(Ft.slice(nn,nn+40));Ii=Li.length;try{for(let nn of Li){if(!Ie())return;let br=l.getRenderTarget();l.setRenderTarget(mt);try{Ke.children=[...ht,...nn],l.shadowMap.needsUpdate=!0,l.render(Ke,O)}finally{l.setRenderTarget(br)}await fr(l,400),f?.nextGap&&await f.nextGap()}Ie()&&!pe&&(ne?.render(),await fr(l,400))}finally{Ke.children=[],mt?.dispose(),l.shadowMap.needsUpdate=!0}}let Ii=0,Ts=null;function tl(){if(Ts)return Ts;let Ie=c;return Ts=(async()=>{let Ke=[...h.children.filter(Ft=>!Ft.isLight).map((Ft,pn)=>[`room${pn}`,()=>wn(Ft,!ne,h),!0]),["room",()=>wn(h,!ne)],["shadows",()=>wn(Ks(),!1,h)],ne&&["post",()=>wn(ti(!1),!1).then(()=>wn(ti(!0),!0))]].filter(Boolean),mt=[],ht=performance.now();for(let[Ft,pn,Ln]of Ke){if(await Pi(300),o||Ie!==c)return!1;let Li=performance.now(),nn=pn();if(ft.push({step:Ft,sync:Math.round(performance.now()-Li)}),Ln&&Ze){mt.push(nn);continue}await Promise.all(mt.splice(0)),await nn,ft.push({step:Ft,ms:Math.round(performance.now()-ht),programs:l.info.programs?.length})}for(let Ft of[h,...zt]){if(await Pi(150,1500),o||Ie!==c)return!1;let pn=performance.now();Js(Ft),ft.push({step:"firstUse",ms:Math.round(performance.now()-pn)})}for(let Ft of jn()){if(await Pi(150,1500),o||Ie!==c)return!1;let pn=performance.now();try{Fp(Ft)}catch(Ln){console.warn("HiWi lab: a picture could not be drawn \u2014",Ln)}l.initTexture(Ft),ft.push({step:"texture",ms:Math.round(performance.now()-pn)})}ft.push({step:"textures",programs:l.info.programs?.length}),await Pi(150,1500);let Xt=performance.now();try{await Vi(()=>!o&&a&&Ie===c)}catch(Ft){console.warn("HiWi lab: first drawing skipped \u2014",Ft)}return ft.push({step:"firstDrawing",turns:Ii,ms:Math.round(performance.now()-Xt),programs:l.info.programs?.length}),!0})().catch(Ke=>(o||console.warn("HiWi lab: shader preparation skipped \u2014",Ke),!1)),Ts}let Lf=r?tl():Promise.resolve(!1);Lf.then(()=>{P=!0,$()});let nl=null;return typeof IntersectionObserver<"u"&&(nl=new IntersectionObserver(Ie=>{R=Ie[Ie.length-1].isIntersecting,R&&tt(),$()},{rootMargin:`${A*100}% 0px ${b*100}% 0px`}),nl.observe(E||e),window.addEventListener("scroll",H,{passive:!0})),{warm:Lf,renderer:l,scene:h,camera:O,quality:s,workstation:j,screenRect(){let Ie=j.target.preview.mesh,Ke=e.getBoundingClientRect();Ie.geometry.boundingBox||Ie.geometry.computeBoundingBox();let mt=Ie.geometry.boundingBox;Ie.updateWorldMatrix(!0,!1);let ht=[mt.min.x,mt.max.x].flatMap(pn=>[mt.min.y,mt.max.y].map(Ln=>new C(pn,Ln,(mt.min.z+mt.max.z)/2).applyMatrix4(Ie.matrixWorld).project(O))),Xt=ht.map(pn=>Ke.left+(pn.x*.5+.5)*Ke.width),Ft=ht.map(pn=>Ke.top+(-pn.y*.5+.5)*Ke.height);return{x:Math.min(...Xt),y:Math.min(...Ft),width:Math.max(...Xt)-Math.min(...Xt),height:Math.max(...Ft)-Math.min(...Ft)}},stats:()=>({running:se,inView:Te,drawn:Je,dpr:L,bloom:me,L:ge,shadowUpdates:ct,matrixUpdates:ie,contextAvailable:a,parked:w,light:u,gap:We,manualInput:He.stats()}),tune:({dpr:Ie,bloom:Ke,shadows:mt}={})=>{o||(typeof Ie=="number"&&(L=Ie),typeof Ke=="boolean"&&ne&&(me=Ke,ne.setBloom(Ke)),typeof mt=="boolean"&&(l.shadowMap.enabled=mt,l.shadowMap.needsUpdate=!0,h.traverse(ht=>ht.material&&(ht.material.needsUpdate=!0))),!rt()&&!se&&(!r||Je>0)&&K())},dispose(){o||(o=!0,vt(),clearTimeout(ve),qt(),rn.dispose(),cancelAnimationFrame(ze),cancelAnimationFrame(Ne),q?.disconnect(),window.removeEventListener("resize",rt),Re?.disconnect(),nl?.disconnect(),window.removeEventListener("scroll",H),clearTimeout(Be),E?.removeEventListener("sceneprogress",Ce),document.removeEventListener("visibilitychange",Ce),i.removeEventListener("webglcontextlost",kt),i.removeEventListener("webglcontextrestored",It),He.dispose(),ne?.dispose(),l.dispose())}}}var pi=ui.clamp,Xh=(i,e,t)=>{let n=pi((t-i)/(e-i),0,1);return n*n*(3-2*n)};function _w(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(window.innerWidth,window.innerHeight)<721,t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||8,s=i||e||t<=4||n<=4;return{low:s,count:t<=2?3500:s?5500:12e3,maxDpr:t<=2?1:s?1.25:1.5,pointSize:s?1.8:1.7}}function E0(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Mw(i){let e=i.bounds,n=e?.min?.length===3&&e?.max?.length===3&&e.min.every((o,a)=>Number.isFinite(o)&&Number.isFinite(e.max[a])&&(a===2?e.max[a]>=o:e.max[a]>o))?new hn(new C().fromArray(e.min),new C().fromArray(e.max)):new hn().setFromBufferAttribute(new yt(i.positions,3)),s=n.getCenter(new C),r=n.getSize(new C);if(n.isEmpty()||!Number.isFinite(r.x+r.y)||r.x<=0||r.y<=0)throw new Error("Portrait geometry has no visible surface");return{center:s,size:r}}function Ew(i,e,t){let n=E0(6270189),s=i.positions,r=i.indices,o=Math.floor(r.length/3),a=new Float64Array(o),c=0;for(let v=0;v<o;v++){let m=r[v*3]*3,p=r[v*3+1]*3,y=r[v*3+2]*3,x=((s[m+1]+s[p+1]+s[y+1])/3-e.center.y)/e.size.y+.5,b=1+2.5*Xh(.45,.82,x),A=Math.abs((s[p]-s[m])*(s[y+1]-s[m+1])-(s[p+1]-s[m+1])*(s[y]-s[m]));c+=A*b,a[v]=c}if(!Number.isFinite(c)||c<=0)throw new Error("Portrait geometry has no triangles");let l=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t*4),d=new nt;for(let v=0;v<t;v++){let m=n()*c,p=0,y=o-1;for(;p<y;){let O=p+y>>>1;a[O]<m?p=O+1:y=O}let x=[r[p*3],r[p*3+1],r[p*3+2]],b=Math.sqrt(n()),A=n(),E=[1-b,b*(1-A),b*A],S=0,R=0,w=0,_=0,I=0;for(let O=0;O<3;O++){let X=x[O]*3,V=E[O];S+=s[X]*V,R+=s[X+1]*V,w+=i.colors[X]*V,_+=i.colors[X+1]*V,I+=i.colors[X+2]*V}l.set([S-e.center.x,R-e.center.y,0],v*3),d.setRGB(w,_,I,Wt),u.set([d.r,d.g,d.b],v*3),h.set([(n()-.5)*1.7,n(),n()-.5],v*3);let k=1-pi((R-e.center.y)/e.size.y+.5,0,1);f.set([n(),.55+Math.pow(n(),5)*1.4,n()<.045?1:0,k],v*4)}let g=new Rt;return g.setAttribute("position",new yt(l,3)),g.setAttribute("color",new yt(u,3)),g.setAttribute("aCloud",new yt(h,3)),g.setAttribute("aSeed",new yt(f,4)),g.setDrawRange(0,t),g}var Sw=`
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
`,M0=`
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
`;function Tw(i){let e=i.groupIds.length,t=new Float32Array(i.colors.length),n=new Float32Array(e*4),s=new nt,r=E0(2119680269);for(let a=0;a<e;a++)s.setRGB(i.colors[a*3],i.colors[a*3+1],i.colors[a*3+2],Wt),t.set([s.r,s.g,s.b],a*3),n.set([r(),r(),r(),r()],a*4);let o=new Rt;return o.setAttribute("position",new yt(i.positions,3)),o.setAttribute("color",new yt(t,3)),o.setAttribute("aGroup",new yt(i.groupIds,1)),o.setAttribute("aSeed",new yt(n,4)),o}var Aw=`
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
`;function S0({canvas:i,container:e=i?.parentElement,state:t,portraitData:n,assetUrl:s,loadPortraitData:r,onError:o,settle:a}){if(!i||!e||!t)throw new Error("Portrait requires canvas, container, and state");let c=_w(),l=new Jn({canvas:i,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});l.debug.checkShaderErrors=!1,l.outputColorSpace=Wt,l.toneMapping=yi,l.setClearColor(0,0),l.autoClear=!1,l.debug.onShaderError=(N,ae,fe,Te)=>{let Je=N.getProgramInfoLog(ae)||N.getShaderInfoLog(fe)||N.getShaderInfoLog(Te);throw new Error(`Portrait shader compilation failed: ${Je||"unknown driver error"}`)};let u=new mn,h=new _i(-1,1,1,-1,.1,2e3);h.position.z=1e3;let f=N=>l.extensions.has("KHR_parallel_shader_compile")?l.compileAsync(N,h):Promise.resolve(l.compile(N,h)),d=Math.min(window.devicePixelRatio||1,c.maxDpr),g=c.count,v,m,p,y,x=64,b=0,A=0,E=0,S=!1,R=!1,w=!1,_=!0,I=0,k=!0,O=!1,X=!1,V=0,W=0,de=0,Z=0,ee=0,te=0,Ae=0,Ue=0,je=[],j=matchMedia("(prefers-reduced-motion: reduce)"),ue=!j.matches,ke=1e3/(c.low?30:45),_e=0,He=0,Fe=0,Xe=new le,dt=new le,ne=!1,me=0,L=!1,Ye=0;function xe(){return!R&&!w&&S&&_&&!document.hidden}function be(){return pi(Number(t.exitProgress)||0,0,1)}function Me(){return pi(Number(t.workProgress)||0,0,1)}function rt(N){return t.textEnabled!==!1&&y&&(Number(t.textProgress?.[N])||0)>0&&(Number(t.textOpacity?.[N])||0)<1}function Be(){if(t.workActive)return Me()>0&&Me()<.85;let N=be();return N>0?N<1:(Number(t.progress)||0)>0&&(Number(t.photoOpacity)||0)<1}function P(){if(!p||t.textEnabled===!1)return!1;if(t.workActive)return Me()>0&&(Number(t.workOpacity)||0)<1;let N=be();return N>0?N<1:[0,1,2].some(rt)}function T(){return xe()&&t.visible&&(Be()||P())}function Y(){if(!T()||!ue)return!1;let N=Number(t.progress)||0;return t.workActive?Me()>0&&Me()<.98:be()>0?be()<.99:N>.035&&N<.9||[0,1,2].some(ae=>rt(ae)&&(Number(t.textProgress[ae])||0)<.98)}function H(){!I&&xe()&&(k&&T()||O||Y())&&(I=requestAnimationFrame(Ee))}function $(N=!1){if(R)return;let ae=t.frame,fe=t.viewport,Te=t.portal,Je=[t.progress,t.visible,t.photoOpacity,t.interactive,ae?.x,ae?.y,ae?.width,ae?.height,fe?.width,fe?.height,Te?.x,Te?.y,Te?.width,Te?.height,Te?.mix,t.exitProgress,t.exitTarget?.x,t.exitTarget?.y,t.workActive,t.textEnabled,t.workProgress,t.workOpacity,t.workOrigin?.x,t.workOrigin?.y,t.workOrigin?.width,t.workOrigin?.height,t.workOffset?.x,t.workOffset?.y,...[0,1,2].flatMap(Ze=>[t.textProgress?.[Ze],t.textOpacity?.[Ze],t.textOffsets?.[Ze]?.x,t.textOffsets?.[Ze]?.y])];(N||Je.some((Ze,pt)=>Ze!==je[pt]))&&(k=!0),je=Je,T()||(I&&cancelAnimationFrame(I),I=0,de=0,He=0,_e=0,O=X,me=0,oe()),t.interactive===!1&&oe(),fe&&(fe.width!==V||fe.height!==W)&&q(),H()}function q(){if(R)return;let N=e.getBoundingClientRect(),ae=t.viewport,fe=Math.max(1,Math.round(ae?.width||N.width||window.innerWidth)),Te=Math.max(1,Math.round(ae?.height||N.height||window.innerHeight));(fe!==V||Te!==W||l.getPixelRatio()!==d)&&(V=fe,W=Te,l.setPixelRatio(d),l.setSize(V,W,!1),h.left=-V/2,h.right=V/2,h.top=W/2,h.bottom=-W/2,h.updateProjectionMatrix(),k=!0),H()}function ge(){let N=t.frame||{x:0,y:0,width:V,height:W},ae=Number.isFinite(N.x)?N.x:0,fe=Number.isFinite(N.y)?N.y:0,Te=Math.max(1,Number.isFinite(N.width)?N.width:V),Je=Math.max(1,Number.isFinite(N.height)?N.height:W),Ze=Math.max(v.size.y,v.size.x/(Te/Je))*.55,pt=m.material.uniforms;pt.uTargetScale.value=Je/(2*Ze),pt.uTargetCenter.value.set(ae+Te/2-V/2,W/2-fe-Je/2);let F=t.portal,ce=F&&[F.x,F.y,F.width,F.height].every(Number.isFinite)&&F.width>0&&F.height>0,Re=ce?pi(Number(F.mix)||0,0,1):1,ve=ce?ui.lerp(F.width,V,Re):V,Ce=ce?ui.lerp(F.height,W,Re):W,ze=ce?F.x*(1-Re):0,Ne=ce?F.y*(1-Re):0;pt.uViewport.value.set(ve,Ce),pt.uFieldCenter.value.set(ze+ve/2-V/2,W/2-Ne-Ce/2);let Qe=t.exitTarget||{x:V/2,y:W/2};pt.uExitTarget.value.set(Qe.x-V/2,W/2-Qe.y);let et=t.workOrigin||{x:V/2,y:W/2,width:V*.4,height:W*.3};pt.uWorkOrigin.value.set(et.x+et.width/2-V/2,W/2-et.y-et.height/2,et.width,et.height);let Ve=t.workOffset||{x:V/2,y:W/2},M=y?.groupBounds?.[3]||{width:1,height:1};if(pt.uWorkTarget.value.set(Ve.x+M.width/2-V/2,W/2-Ve.y-M.height/2),p){let U=p.material.uniforms;U.uCanvas.value.set(V,W),U.uFieldCenter.value.copy(pt.uFieldCenter.value),U.uFieldSize.value.copy(pt.uViewport.value),U.uExitTarget.value.copy(pt.uExitTarget.value),U.uWorkOrigin.value.copy(pt.uWorkOrigin.value),U.uTextProgress.value.set(...[0,1,2].map(G=>pi(Number(t.textProgress?.[G])||0,0,1)),Me()),U.uTextOpacity.value.set(...[0,1,2].map(G=>pi(Number(t.textOpacity?.[G])||0,0,1)),pi(Number(t.workOpacity)||0,0,1)),U.uTextOffsets.value.forEach((G,J)=>{let z=J===3?Ve:t.textOffsets?.[J];G.set(Number(z?.x)||0,Number(z?.y)||0)})}}function Le(){l.setViewport(0,0,V,W),l.clear(!0,!1,!1),X=!1,O=!1,Ae=0}function ye(){t.noAdapt||te>=2||(g=Math.max(2400,Math.floor(g*.72)),m.geometry.setDrawRange(0,g),d=Math.max(.8,d-.2),te++,q(),Z=0)}function Ee(N){if(I=0,!xe()){de=0,He=0,_e=0;return}if(!T()){O&&Le(),k=!1,de=0,He=0,_e=0;return}let ae=Y(),fe=k;if(!fe&&(!ae||N<_e-.5)){ae&&H();return}let Te=He?Math.min(.06,Math.max(0,(N-He)/1e3)):0;He=N,ae&&(Fe+=Te),L&&N>=Ye&&(L=!1),Xe.lerp(dt,1-Math.exp(-Te*14));let Je=L&&ae&&t.interactive!==!1?1:0;me+=(Je-me)*(1-Math.exp(-Te*(Je?14:4.3))),me<.001&&!Je&&(me=0);let Ze=pi(Number(t.progress)||0,0,1),pt=t.workActive||be()>0?1:1-pi(Number(t.photoOpacity)||0,0,1),F=m.material.uniforms;if(F.uProgress.value=Ze,F.uPixelRatio.value=d,F.uOpacity.value=pt,F.uTime.value=Fe,F.uMotionStrength.value=ue?t.workActive||be()>0?1:Xh(.035,.12,Ze)*(1-Xh(.74,.9,Ze)):0,F.uPointer.value.copy(Xe),F.uPointerStrength.value=me,F.uExitProgress.value=be(),F.uWorkProgress.value=Me(),F.uWorkMode.value=t.workActive?1:0,m.visible=Be(),m.geometry.setDrawRange(0,t.workActive?Math.min(g,c.low?280:480):g),p){let ze=p.material.uniforms;ze.uTime.value=Fe,ze.uPixelRatio.value=d,ze.uMotionStrength.value=ue?1:0,ze.uPointerStrength.value=me,ze.uPointer.value.copy(Xe),ze.uExitProgress.value=be(),ze.uWorkMode.value=t.workActive?1:0,p.visible=P()}ge();let ce=performance.now();Le();try{l.render(u,h)}catch(ze){K(),o?.(ze);return}Ae=l.info.render.calls,X=m.visible||!!p?.visible,ee++,k=!1;let Re=N-de,ve=performance.now()-ce,Ce=fe?1e3/60:ke;de&&Re<150&&(ae||Math.abs(Ze-Ue)>5e-4)&&(Z=Re>Ce*1.8||ve>20?Z+1:Math.max(0,Z-2),Z>=18&&ye()),de=N,Ue=Ze,_e=fe||!_e?N+ke:Math.max(_e+ke,N+1),(k||ae)&&H()}function he(N){return!!N?.closest?.('nav, .nav-wrap, a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable], [data-no-particles]')}function oe(){L=!1,Ye=0}function $e(N,ae,fe,Te=!1){if(!Y()||t.interactive===!1||he(N.target)){oe();return}dt.set(ae-V/2,W/2-fe),(!ne||me<.001)&&Xe.copy(dt),ne=!0,L=!0,Ye=Te?1/0:performance.now()+700,k=!0,H()}function ct(N){if(N.isPrimary===!1||N.pointerType==="mouse"&&N.buttons>1){oe();return}$e(N,N.clientX,N.clientY,N.pointerType==="touch")}function ie(N){!N.relatedTarget&&N.pointerType!=="touch"&&oe()}function we(N){if(N.touches.length!==1){oe();return}let ae=N.touches[0];$e(N,ae.clientX,ae.clientY,!0)}function Ge(){ue=!j.matches,oe(),me=0,He=0,_e=0,$(!0)}function it(){de=0,$(!0)}function B(N){N.preventDefault(),w=!0,$(),o?.(new Error("Portrait WebGL context was lost"))}function Oe(){w=!1,$(!0)}window.addEventListener("pointermove",ct,{passive:!0}),window.addEventListener("pointerdown",ct,{passive:!0}),window.addEventListener("pointerup",oe,{passive:!0}),window.addEventListener("pointercancel",oe,{passive:!0}),window.addEventListener("pointerout",ie,{passive:!0}),window.addEventListener("touchstart",we,{passive:!0}),window.addEventListener("touchmove",we,{passive:!0}),window.addEventListener("touchend",oe,{passive:!0}),window.addEventListener("touchcancel",oe,{passive:!0}),window.addEventListener("blur",oe),j.addEventListener?j.addEventListener("change",Ge):j.addListener(Ge),document.addEventListener("visibilitychange",it),i.addEventListener("webglcontextlost",B),i.addEventListener("webglcontextrestored",Oe);let re=typeof ResizeObserver<"u"?new ResizeObserver(q):null;re?.observe(e),re||window.addEventListener("resize",q);let pe=typeof IntersectionObserver<"u"?new IntersectionObserver(N=>{_=N.some(ae=>ae.isIntersecting),$(!0)}):null;pe?.observe(i),q();let D=Promise.resolve().then(()=>n??r?.(s)).then(async N=>{if(R)throw new Error("Portrait was disposed before loading finished");if(!N?.positions?.length||N.positions.length%3||!N.indices?.length||N.indices.length%3||N.colors?.length!==N.positions.length)throw new Error("Portrait asset must include matching positions/colors and triangle indices");v=Mw(N),E=N.indices.length/3;let ae=Ew(N,v,c.count),fe=l.getContext();if(x=fe.getParameter(fe.ALIASED_POINT_SIZE_RANGE)[1],m=new On(ae,new _t({uniforms:{uProgress:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uOpacity:{value:0},uPointSize:{value:c.pointSize},uPixelRatio:{value:d},uPointLimit:{value:x},uTargetScale:{value:1},uBottomY:{value:-v.size.y*.5},uPortraitHeight:{value:v.size.y},uPortraitWidth:{value:v.size.x},uExitProgress:{value:0},uWorkProgress:{value:0},uWorkMode:{value:0},uExitTarget:{value:new le},uWorkTarget:{value:new le},uWorkOrigin:{value:new At},uTargetCenter:{value:new le},uViewport:{value:new le(V,W)},uFieldCenter:{value:new le},uPointer:{value:new le}},vertexShader:Sw,fragmentShader:M0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),m.frustumCulled=!1,u.add(m),q(),ge(),await f(u),await a?.(),R)throw new Error("Portrait was disposed before shader preparation finished");return Le(),l.render(u,h),S=!0,$(!0),se}).catch(N=>{throw R||(K(),o?.(N)),N});async function Q(N){if(await D,R)throw new Error("Portrait has been disposed");if(!N?.positions?.length||N.positions.length%3||N.colors?.length!==N.positions.length||N.groupIds?.length!==N.positions.length/3||N.groupBounds?.length!==4)throw new Error("Text targets require matching positions/colors/groups and four group bounds");let ae=++A,fe=c.low?1800:4e3;if(N.groupIds.length>fe)throw new Error(`Text targets exceed the ${fe}-point device budget`);let Te=Tw(N),Je=new _t({uniforms:{uTextProgress:{value:new At},uTextOpacity:{value:new At(1,1,1,1)},uTextOffsets:{value:Array.from({length:4},()=>new le)},uTextBounds:{value:N.groupBounds.map(F=>new le(F.width,F.height))},uCanvas:{value:new le(V,W)},uFieldCenter:{value:new le},uFieldSize:{value:new le(V,W)},uExitTarget:{value:new le},uWorkOrigin:{value:new At},uPointer:{value:new le},uExitProgress:{value:0},uWorkMode:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uPointSize:{value:c.low?1.65:1.6},uPixelRatio:{value:d},uPointLimit:{value:x},uOpacity:{value:1}},vertexShader:Aw,fragmentShader:M0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ze=new On(Te,Je);Ze.frustumCulled=!1,Ze.visible=!1;let pt=new mn;pt.add(Ze);try{if(Ze.visible=!0,await f(pt),Ze.visible=!1,await a?.(),R)throw new Error("Portrait disposed while preparing text")}catch(F){throw pt.remove(Ze),Te.dispose(),Je.dispose(),F}return pt.remove(Ze),ae!==A?(Te.dispose(),Je.dispose(),N.groupBounds):(u.add(Ze),p&&(u.remove(p),p.geometry.dispose(),p.material.dispose()),p=Ze,y=N,b=N.groupIds.length,ge(),$(!0),N.groupBounds)}function Se(){let N=pi(Number(t.progress)||0,0,1),ae=pi(Number(t.photoOpacity)||0,0,1),fe=t.visible?t.workActive?"work-title":be()>0&&be()<1?"intro-disintegration":P()&&ae===1?"text-assembly":ae===1?"photo":N<=.005?"waiting":N<.58?"rising-stars":N<.9?"face-assembly":N<.94?"settled-dots":"photo-crossfade":"hidden";return{ready:S,visible:!!t.visible,running:!!I,particles:g,textParticles:b,textBudget:c.low?1800:4e3,textEnabled:t.textEnabled!==!1,textGroups:y?.groupBounds.map(Te=>Te.count)||[],textProgress:[0,1,2].map(Te=>Number(t.textProgress?.[Te])||0),textOpacity:[0,1,2].map(Te=>Number(t.textOpacity?.[Te])||0),exitProgress:be(),workActive:!!t.workActive,workProgress:Me(),workOpacity:pi(Number(t.workOpacity)||0,0,1),dpr:d,drawCalls:Ae,renderedFrames:ee,qualityReductions:te,sourceTriangles:E,geometries:l.info.memory.geometries,textures:l.info.memory.textures,kind:"photographic-particles",interactive:Y()&&t.interactive!==!1,motionActive:Y(),motionEnabled:ue,ambientFps:c.low?30:45,motionTime:Fe,pointerStrength:me,pointerActive:L,portalFramed:!!t.portal,progress:N,photoOpacity:ae,phase:fe}}function K(){R||(R=!0,I&&cancelAnimationFrame(I),I=0,re?.disconnect(),pe?.disconnect(),window.removeEventListener("resize",q),window.removeEventListener("pointermove",ct),window.removeEventListener("pointerdown",ct),window.removeEventListener("pointerup",oe),window.removeEventListener("pointercancel",oe),window.removeEventListener("pointerout",ie),window.removeEventListener("touchstart",we),window.removeEventListener("touchmove",we),window.removeEventListener("touchend",oe),window.removeEventListener("touchcancel",oe),window.removeEventListener("blur",oe),j.removeEventListener?j.removeEventListener("change",Ge):j.removeListener(Ge),document.removeEventListener("visibilitychange",it),i.removeEventListener("webglcontextlost",B),i.removeEventListener("webglcontextrestored",Oe),m?.geometry.dispose(),m?.material.dispose(),p?.geometry.dispose(),p?.material.dispose(),l.dispose(),l.forceContextLoss())}let se={ready:D,update:$,resize:q,setTextTargets:Q,stats:Se,dispose:K};return se}var Vc=new Map,Rw=[[439,49],[446,57],[454,61],[457,65],[464,69],[477,73],[515,77],[527,81],[529,85],[531,89],[534,93],[563,97],[570,101],[573,105],[573,109],[572,113],[570,117],[569,121],[569,125],[569,129],[572,133],[573,137],[571,141],[573,145],[575,149],[576,153],[576,157],[576,161],[576,165],[575,169],[575,173],[575,177],[574,181],[576,185],[574,189],[583,193],[588,197],[588,201],[588,205],[588,209],[587,213],[583,217],[580,221],[578,225],[578,229],[577,233],[574,237],[572,241],[570,245],[567,249],[562,253],[561,257],[566,261],[570,265],[572,269],[572,273],[572,277],[572,281],[570,285],[566,289],[559,293],[559,297],[560,301],[559,305],[551,309],[548,313],[546,317],[543,321],[540,325],[538,329],[533,333],[528,337],[517,341],[517,345],[517,349],[517,353],[518,357],[520,361],[522,365],[527,369],[530,373],[532,377],[535,381],[541,385],[545,389],[550,393],[555,397],[559,401],[565,405],[571,409],[577,413],[584,417],[592,421],[598,425],[605,429],[611,433],[618,437],[624,441],[630,445],[636,449],[642,453],[647,457],[652,461],[658,465],[662,469],[667,473],[673,477],[678,481],[682,485],[686,489],[689,493],[692,497],[694,501],[697,505],[699,509],[701,513],[703,517],[705,521],[707,525],[709,529],[710,533],[710,537],[711,541],[711,545],[711,549],[711,553],[711,557],[711,561],[712,565],[712,569],[712,573],[713,577],[714,581],[714,585],[714,589],[714,593],[715,597],[715,601],[715,605],[714,609],[714,613],[713,617],[712,621],[711,625],[710,629],[709,633],[708,637],[707,641],[707,645],[706,649],[705,653],[704,657],[702,661],[701,665],[699,669],[697,673],[696,677],[694,681],[693,685],[692,689],[691,693],[689,697],[689,700],[150,700],[150,697],[150,693],[150,689],[150,685],[150,681],[150,677],[150,673],[150,669],[150,665],[150,661],[150,657],[150,653],[150,649],[150,645],[150,641],[151,637],[153,633],[156,629],[157,625],[157,621],[158,617],[157,613],[157,609],[157,605],[158,601],[159,597],[161,593],[163,589],[165,585],[167,581],[168,577],[169,573],[171,569],[173,565],[175,561],[176,557],[177,553],[178,549],[181,545],[183,541],[185,537],[188,533],[190,529],[193,525],[196,521],[198,517],[200,513],[204,509],[207,505],[211,501],[215,497],[216,493],[218,489],[220,485],[224,481],[231,477],[243,473],[253,469],[262,465],[271,461],[279,457],[290,453],[298,449],[305,445],[314,441],[321,437],[326,433],[332,429],[340,425],[351,421],[358,417],[363,413],[368,409],[373,405],[376,401],[377,397],[377,393],[377,389],[377,385],[376,381],[376,377],[376,373],[376,369],[375,365],[374,361],[375,357],[373,353],[368,349],[364,345],[361,341],[358,337],[357,333],[354,329],[351,325],[351,321],[349,317],[348,313],[346,309],[345,305],[340,301],[333,297],[339,293],[332,289],[327,285],[321,281],[319,277],[330,273],[327,269],[325,265],[325,261],[323,257],[326,253],[328,249],[327,245],[326,241],[325,237],[323,233],[321,229],[318,225],[314,221],[298,217],[295,213],[295,209],[296,205],[297,201],[301,197],[298,193],[299,189],[300,185],[309,181],[311,177],[318,173],[316,169],[308,165],[308,161],[307,157],[305,153],[302,149],[302,145],[303,141],[305,137],[307,133],[310,129],[312,125],[316,121],[333,117],[335,113],[336,109],[344,105],[350,101],[349,97],[359,93],[361,89],[362,85],[368,81],[377,77],[378,73],[395,69],[405,65],[418,61],[423,57],[430,49]];function Cw(i,e){let t=[];for(let n=0;n<i.length;n++){let s=i[(n+i.length-1)%i.length],r=i[n],o=s[1]<=e,a=r[1]<=e;if(o!==a){let c=(e-s[1])/(r[1]-s[1]);t.push([s[0]+(r[0]-s[0])*c,e])}a&&t.push(r.slice())}return t}function Pw(i,e=1.25){let t=i.map((o,a)=>{let c=i[(a+i.length-1)%i.length],l=i[(a+1)%i.length],u=Math.hypot(o[0]-c[0],o[1]-c[1]),h=Math.hypot(l[0]-o[0],l[1]-o[1]),f=Math.min(e,u*.35,h*.35);return{point:o,enter:o.map((d,g)=>d+(c[g]-d)*f/u),leave:o.map((d,g)=>d+(l[g]-d)*f/h)}}),n=[],s=o=>o.map(a=>Number(a.toFixed(3))).join(","),r=[`M${s(t[0].enter)}`];for(let{point:o,enter:a,leave:c}of t){r.push(`L${s(a)}Q${s(o)} ${s(c)}`),n.push(a);for(let l of[.25,.5,.75,1])n.push(o.map((u,h)=>(1-l)**2*a[h]+2*(1-l)*l*u+l**2*c[h]))}return{samples:n,path:r.join("")+"Z"}}var R0=Pw(Rw),C0=Cw(R0.samples,700),es={left:150,top:37,width:662.9574468085107,height:663},{left:P0,top:I0}=es,T0=C0.map(([i,e])=>[(i-P0)/es.width,(e-I0)/es.height]),Iw=`<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${R0.path}"/></svg>`,Lw=`url("data:image/svg+xml,${encodeURIComponent(Iw)}")`,qh=Object.freeze({sourceWidth:1672,sourceHeight:941,sourceRect:es,sourceContour:C0,normalizedContour:T0,maskImage:Lw,aspect:es.width/es.height,clipPath:`polygon(${T0.map(([i,e])=>`${(i*100).toFixed(6)}% ${(e*100).toFixed(6)}%`).join(",")})`,imageCss:{width:`${(1672/es.width*100).toFixed(6)}%`,height:`${(941/es.height*100).toFixed(6)}%`,left:`${(-P0/es.width*100).toFixed(6)}%`,top:`${(-I0/es.height*100).toFixed(6)}%`}});function na(i){return i.reason||new DOMException("Portrait loading was cancelled.","AbortError")}function Dw(i,e){return e?e.aborted?Promise.reject(na(e)):new Promise((t,n)=>{let s=()=>n(na(e));e.addEventListener("abort",s,{once:!0}),i.then(t,n).finally(()=>e.removeEventListener("abort",s))}):i}function Fw(i){if(Vc.has(i.href))return Vc.get(i.href);let e=new Promise((t,n)=>{let s=document.createElement("script");s.async=!0,s.src=i.href,s.onload=()=>{s.remove();let r=globalThis.PortraitEmbeddedData;if(r?.version!==7||r.encoding!=="base64"||typeof r.data!="string"){n(new Error("Invalid embedded portrait asset."));return}try{let o=atob(r.data),a=new Uint8Array(o.length);for(let c=0;c<o.length;c++)a[c]=o.charCodeAt(c);globalThis.PortraitEmbeddedData===r&&delete globalThis.PortraitEmbeddedData,t(a.buffer)}catch(o){n(o)}},s.onerror=()=>{s.remove(),n(new Error("Embedded portrait asset unavailable."))},document.head.append(s)});return Vc.set(i.href,e),e.catch(()=>Vc.delete(i.href)),e}function A0(i,{textureUrl:e=""}={}){let t=new DataView(i);if(i.byteLength<40||t.getUint32(0,!1)!==1380208689)throw new Error("Invalid portrait asset.");let n=t.getUint32(4,!0),s=t.getUint32(8,!0);if(t.getUint32(36,!0)!==1||!n||n>=65536||s%3||i.byteLength!==40+n*13+s*2)throw new Error("Unsupported portrait asset layout.");let o=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),a=[0,1,2].map(d=>t.getFloat32(24+d*4,!0));if(o.some((d,g)=>!Number.isFinite(d)||!Number.isFinite(a[g])||a[g]<=d))throw new Error("Invalid portrait bounds.");let c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),h=new Uint16Array(s),f=40;for(let d=0;d<c.length;d++){let g=d%3;c[d]=o[g]+t.getUint16(f,!0)/65535*(a[g]-o[g]),f+=2}for(let d=0;d<u.length;d++)u[d]=t.getUint16(f,!0)/65535,f+=2;for(let d=0;d<l.length;d++)l[d]=t.getUint8(f++)/255;for(let d=0;d<s;d++)if(h[d]=t.getUint16(f,!0),f+=2,h[d]>=n)throw new Error("Invalid portrait triangle.");return{positions:c,colors:l,uvs:u,indices:h,textureUrl:e,bounds:{min:o,max:a},presentation:qh,kind:"photo-depth-approximation"}}async function L0({signal:i,baseUrl:e}={}){let t=new URL(e||"assets/face/",document.baseURI),n=new URL("portrait-depth.bin.gz?v=7",t),s=new URL("portrait-depth.bin?v=7",t),r=new URL("../roshan-portrait.webp",t).href;if(i?.aborted)throw na(i);if(t.protocol==="file:"){let u=new URL("portrait-data.js?v=7",t),h=await Dw(Fw(u),i);if(i?.aborted)throw na(i);return A0(h,{textureUrl:r})}let a=await fetch(typeof DecompressionStream=="function"?n:s,{signal:i,cache:"force-cache"});if(!a.ok)throw new Error(`Portrait asset unavailable (${a.status}).`);let c=await a.arrayBuffer(),l=new Uint8Array(c,0,Math.min(c.byteLength,2));if(l[0]===31&&l[1]===139&&(c=await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i?.aborted)throw na(i);return A0(c,{textureUrl:r})}function Nw(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Uw(i){let e=i.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);return e?[Number(e[1])/255,Number(e[2])/255,Number(e[3])/255]:[.9,.91,.94]}function kw(i,e){return e.textTransform==="uppercase"?i.toUpperCase():e.textTransform==="lowercase"?i.toLowerCase():i}function Ow(i,e){if(!i)return null;let t=i.getBoundingClientRect(),n=t.width,s=t.height;if(n<=0||s<=0||t.width<=0||t.height<=0)return null;let r=t.width/n,o=t.height/s,a=3,c=Math.min(1,4096/(n+a*2),4096/(s+a*2)),l=document.createElement("canvas");l.width=Math.max(1,Math.ceil((n+a*2)*c)),l.height=Math.max(1,Math.ceil((s+a*2)*c));let u=l.getContext("2d",{willReadFrequently:!0});if(!u)return null;u.scale(c,c),u.textBaseline="alphabetic";let h=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),f=document.createRange(),d;for(;d=h.nextNode();){let p=d.parentElement;if(!p||p.closest('[aria-hidden="true"], [data-particle-decoration], script, style'))continue;let y=getComputedStyle(p);if(y.display==="none")continue;u.font=`${y.fontStyle} ${y.fontWeight} ${y.fontSize} ${y.fontFamily}`,u.fillStyle=y.color;let x=u.measureText("Hg"),b=parseFloat(y.fontSize)||16,A=x.fontBoundingBoxAscent??x.actualBoundingBoxAscent??b*.8,E=x.fontBoundingBoxDescent??x.actualBoundingBoxDescent??b*.2;for(let S=0;S<d.length;){let w=d.textContent.codePointAt(S)>65535?2:1,_=d.textContent.slice(S,S+w);f.setStart(d,S),f.setEnd(d,S+w);let I=f.getBoundingClientRect();if(S+=w,!_.trim()||I.width<=0||I.height<=0)continue;let k=(I.left-t.left)/r,O=(I.top-t.top)/o,X=I.height/o,V=O+(X-A-E)*.5+A;u.fillText(kw(_,y),k+a,V+a)}}f.detach?.();let g=u.getImageData(0,0,l.width,l.height).data,v=[],m=Math.max(1,Math.round(c*1.7));for(let p=0;p<l.height;p+=m)for(let y=0;y<l.width;y+=m){let x=(p*l.width+y)*4;g[x+3]<80||v.push([(y+.5)/c-a,(p+.5)/c-a,g[x]/255,g[x+1]/255,g[x+2]/255])}return{group:e,width:n,height:s,candidates:v,color:Uw(getComputedStyle(i).color)}}async function D0(i,{maxPoints:e=4e3}={}){await document.fonts?.ready;let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<721||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,n=Math.max(0,Math.min(t?1800:4e3,Math.floor(e))),s=Array.from({length:4},(v,m)=>Ow(i[m],m)),r=s.reduce((v,m)=>v+(m?.candidates.length||0),0),o=s.map(v=>Math.sqrt(v?.candidates.length||0)),a=o.reduce((v,m)=>v+m,0),c=s.map(v=>({width:v?.width||1,height:v?.height||1,count:0})),l=[],u=Math.min(n,r),h=Nw(2119695054);s.forEach((v,m)=>{if(!v?.candidates.length||!u)return;let p=o.slice(m).reduce((x,b)=>x+b,0),y=Math.min(v.candidates.length,p>0?Math.max(1,Math.round(u*o[m]/p)):0);for(let x=0;x<y;x++){let b=Math.min(v.candidates.length-1,Math.floor((x+h())*v.candidates.length/y));l.push({group:m,value:v.candidates[b]})}c[m].count=y,u-=y});let f=new Float32Array(l.length*3),d=new Float32Array(l.length*3),g=new Float32Array(l.length);return l.forEach(({group:v,value:m},p)=>{f.set([m[0],m[1],0],p*3),d.set(m.slice(2,5),p*3),g[p]=v}),{positions:f,colors:d,groupIds:g,groupBounds:c,count:l.length,colorSpace:"srgb",totalWeight:a}}var ts=class extends xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $h(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Hs.extractUrlBase(e);o=Hs.resolveURL(l,this.path)}else o=Hs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ko(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===O0){try{o[Gt.KHR_BINARY_GLTF]=new mf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new _f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Gt.KHR_MATERIALS_UNLIT:o[h]=new Zh;break;case Gt.KHR_DRACO_MESH_COMPRESSION:o[h]=new gf(r,this.dracoLoader);break;case Gt.KHR_TEXTURE_TRANSFORM:o[h]=new vf;break;case Gt.KHR_MESH_QUANTIZATION:o[h]=new xf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Bw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jh=class{constructor(e){this.parser=e,this.name=Gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new nt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],zn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Si(u),l.distance=h;break;case"spot":l=new zs(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,_s(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Zh=class{constructor(){this.name=Gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new nt(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],zn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Wt))}return Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},$h=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(a,a)}return Promise.all(r)}},ef=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},tf=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},nf=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new nt(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],zn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Wt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},sf=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},rf=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new nt().setRGB(a[0],a[1],a[2],zn),Promise.all(r)}},of=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new nt().setRGB(a[0],a[1],a[2],zn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Wt)),Promise.all(r)}},cf=class{constructor(e){this.parser=e,this.name=Gt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},lf=class{constructor(e){this.parser=e,this.name=Gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},uf=class{constructor(e){this.parser=e,this.name=Gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},hf=class{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ff=class{constructor(e){this.parser=e,this.name=Gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},df=class{constructor(e){this.name=Gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},pf=class{constructor(e){this.name=Gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ai.TRIANGLES&&l.mode!==Ai.TRIANGLE_STRIP&&l.mode!==Ai.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let v=new Et,m=new C,p=new kn,y=new C(1,1,1),x=new Oi(g.geometry,g.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,v.compose(m,p,y));for(let b in c)if(b==="_COLOR_0"){let A=c[b];x.instanceColor=new qi(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);ln.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},O0="glTF",ia=12,F0={JSON:1313821514,BIN:5130562},mf=class{constructor(e){this.name=Gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==O0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ia,r=new DataView(e,ia),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===F0.JSON){let l=new Uint8Array(e,ia+o,a);this.content=n.decode(l)}else if(c===F0.BIN){let l=ia+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=yf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=yf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=lo[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(d)},a,l,zn,f)})})}},vf=class{constructor(){this.name=Gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xf=class{constructor(){this.name=Gt.KHR_MESH_QUANTIZATION}},Gc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,v=g-l,m=-2*d+3*f,p=d-f,y=1-m,x=p-f+h;for(let b=0;b!==a;b++){let A=o[v+b+a],E=o[v+b+c]*u,S=o[g+b+a],R=o[g+b]*u;r[b]=y*A+x*E+m*S+p*R}return r}},zw=new kn,bf=class extends Gc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return zw.fromArray(r).normalize().toArray(r),r}},Ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},lo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},N0={9728:Un,9729:In,9984:dh,9985:Ro,9986:Nr,9987:si},U0={33071:ls,33648:Do,10497:fs},jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hw={CUBICSPLINE:void 0,LINEAR:Kr,STEP:Yr},Yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function mr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _s(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gw(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ww(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xw(i){let e,t=i.extensions&&i.extensions[Gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Kh(t.attributes):e=i.indices+":"+Kh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Kh(i.targets[n]);return e}function Kh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jw=new Et,_f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new bc(this.options.manager):this.textureLoader=new yc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ko(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return mr(r,a,s),_s(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Hs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=jh[s.type],a=lo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new yt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=jh[s.type],l=lo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(d&&d!==h){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(y);x||(v=new l(a,p*d,s.count*d/u),x=new Bo(v,d/u),t.cache.add(y,x)),m=new zo(x,c,f%d/u,g)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),m=new yt(v,c,g);if(s.sparse!==void 0){let p=jh.SCALAR,y=lo[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new y(o[1],x,s.sparse.count*p),E=new l(o[2],b,s.sparse.count*c);a!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,R=A.length;S<R;S++){let w=A[S];if(m.setX(w,E[S*c]),c>=2&&m.setY(w,E[S*c+1]),c>=3&&m.setZ(w,E[S*c+2]),c>=4&&m.setW(w,E[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=N0[f.magFilter]||In,u.minFilter=N0[f.minFilter]||si,u.wrapS=U0[f.wrapS]||fs,u.wrapT=U0[f.wrapT]||fs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Un&&u.minFilter!==In,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Rn(v);m.needsUpdate=!0,f(m)}),t.load(Hs.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),_s(h,o),h.userData.mimeType=o.mimeType||qw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ur,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new cr,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Gt.KHR_MATERIALS_UNLIT]){let h=s[Gt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new nt(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],zn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Wt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=jt);let u=r.alphaMode||Yh.OPAQUE;if(u===Yh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Yh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){let h=r.emissiveFactor;a.emissive=new nt().setRGB(h[0],h[1],h[2],zn)}return r.emissiveTexture!==void 0&&o!==Bt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Wt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),_s(h,r),t.associations.set(h,{materials:e}),r.extensions&&mr(s,h,r),h})}createUniqueName(e){let t=on.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return k0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Xw(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Gt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=k0(new Rt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Vw(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let v=u[d],m=o[d],p,y=l[d];if(m.mode===Ai.TRIANGLES||m.mode===Ai.TRIANGLE_STRIP||m.mode===Ai.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new tc(v,y):new qe(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ai.TRIANGLE_STRIP?p.geometry=Nh(p.geometry,Ec):m.mode===Ai.TRIANGLE_FAN&&(p.geometry=Nh(p.geometry,Zo));else if(m.mode===Ai.LINES)p=new lr(v,y);else if(m.mode===Ai.LINE_STRIP)p=new $r(v,y);else if(m.mode===Ai.LINE_LOOP)p=new rc(v,y);else if(m.mode===Ai.POINTS)p=new On(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ww(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),_s(p,r),m.extensions&&mr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&mr(s,h[0],r),h[0];let f=new gt;r.extensions&&mr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(ui.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new _i(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_s(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Et;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new nc(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],v=d.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let y=0,x=f.length;y<x;y++){let b=f[y],A=d[y],E=g[y],S=v[y],R=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,A,E,S,R);if(w)for(let _=0;_<w.length;_++)p.push(w[_])}return new xc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jw)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Ho:l.length>1?u=new gt:l.length===1?u=l[0]:u=new ln,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),_s(u,r),r.extensions&&mr(n,u,r),r.matrix!==void 0){let h=new Et;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new gt;n.name&&(r.name=s.createUniqueName(n.name)),_s(r,n),n.extensions&&mr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Yn||f instanceof Rn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Xs[r.path]===Xs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Xs[r.path]){case Xs.weights:l=ms;break;case Xs.rotation:l=gs;break;case Xs.position:case Xs.scale:l=vs;break;default:n.itemSize===1?l=ms:l=vs;break}let u=s.interpolation!==void 0?Hw[s.interpolation]:Kr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+Xs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gs?bf:Gc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Yw(i,e,t){let n=e.attributes,s=new hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let u=wf(lo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=wf(lo[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new oi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function k0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=yf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ot.workingColorSpace!==zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ot.workingColorSpace}" not supported.`),_s(i,e),Yw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Gw(i,e.targets,t):i})}var B0=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,o=WebAssembly.instantiate(a(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var y=new Uint8Array(p.length),x=0;x<p.length;++x){var b=p.charCodeAt(x);y[x]=b>96?b-97:b>64?b-39:b+4}for(var A=0,x=0;x<p.length;++x)y[A++]=y[x]<60?n[y[x]]:(y[x]-60)*64+y[++x];return y.buffer.slice(0,A)}function c(p,y,x,b,A,E){var S=r.exports.sbrk,R=x+3&-4,w=S(R*b),_=S(A.length),I=new Uint8Array(r.exports.memory.buffer);I.set(A,_);var k=p(w,x,b,_,A.length);if(k==0&&E&&E(w,R,b),y.set(I.subarray(w,w+x*b)),S(w-S(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(x){var b=x.data;y.pending-=b.count,y.requests[b.id][b.action](b.value),delete y.requests[b.id]},y}function g(p){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),x=new Blob([y],{type:"text/javascript"}),b=URL.createObjectURL(x),A=0;A<p;++A)h[A]=d(b);URL.revokeObjectURL(b)}function v(p,y,x,b,A){for(var E=h[0],S=1;S<h.length;++S)h[S].pending<E.pending&&(E=h[S]);return new Promise(function(R,w){var _=new Uint8Array(x),I=f++;E.pending+=p,E.requests[I]={resolve:R,reject:w},E.object.postMessage({id:I,count:p,size:y,source:_,mode:b,filter:A},[_.buffer])})}function m(p){o.then(function(){var y=p.data;try{var x=new Uint8Array(y.count*y.size);c(r.exports[y.mode],x,y.count,y.size,y.source,r.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(b){self.postMessage({id:y.id,count:y.count,action:"reject",value:b})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,x,b,A){c(r.exports.meshopt_decodeVertexBuffer,p,y,x,b,r.exports[l[A]])},decodeIndexBuffer:function(p,y,x,b){c(r.exports.meshopt_decodeIndexBuffer,p,y,x,b)},decodeIndexSequence:function(p,y,x,b){c(r.exports.meshopt_decodeIndexSequence,p,y,x,b)},decodeGltfBuffer:function(p,y,x,b,A,E){c(r.exports[u[A]],p,y,x,b,r.exports[l[E]])},decodeGltfBufferAsync:function(p,y,x,b,A){return h.length>0?v(p,y,x,u[b],l[A]):o.then(function(){var E=new Uint8Array(p*y);return c(r.exports[u[b]],E,p,y,x,r.exports[l[A]]),E})}}})();var sa=new C(1,0,0),z0=new C(0,1,0),Kw=i=>Math.min(1,Math.max(0,i)),Jw=i=>{let e=Kw(i);return e*e*e*(e*(6*e-15)+10)},qs=(i,e,t)=>[[i,t],[e,[t[0],[-t[1][0],t[1][1],t[1][2]],(t[2]||[]).map(([n,s,r])=>[n,n===sa?s:-s,[-r[0],r[1],r[2]]])]]],Zw=[[1,[[0,.5],[0,.6,.1],[[sa,-.13,[0,.95,.65]]]]],[5,[[.06,.55],[0,-.03,.62]]],...qs(20,21,[[.16,.62],[.1,.02,.36]]),...qs(12,13,[[.1,.62],[.66,0,.04],[[sa,.9,[.75,.375,1.3]],[z0,.22,[.75,.375,1.3]]]]),...qs(14,15,[[.2,.72],[.62,0,-.04],[[sa,.9,[.75,.375,-1.51]]]]),...qs(16,17,[[.2,.7],[.27,0,.02]]),...qs(18,19,[[.28,.78],[.25,0,-.02]]),...qs(10,11,[[.2,.68],[.27,.05,.1]]),...qs(2,3,[[.16,.7],[.5,.02,0],[[z0,-.1,[.8,.7,.66]]]]),[28,[[.36,.95],[0,.3,.02]]],[7,[[.3,.85],[0,.34,-.02]]],[8,[[.24,.76],[0,.26,.14]]],[9,[[.28,.8],[0,.24,-.16]]],[4,[[.2,.7],[0,.3,-.36],[[sa,.12,[0,1.05,-1.95]]]]],[6,[[.16,.66],[0,-.03,-.5]]],...qs(22,23,[[.26,.72],[.07,.02,-.24]])],Qw=new C(0,Math.sin(.275),-Math.cos(.275)),H0=[24,[.419,.961,.423]],$w=i=>-(4.6*Math.min(1,i/6)+.741*i)*Math.PI/180,Wc=30,e_=.7;function V0(){let i=Array.from({length:Wc},()=>new At(0,0,0,1)),e=Array.from({length:Wc},()=>new C),t=new kn,n=new kn,s=new C,r=new C,o=(c,l,u)=>{n.setFromAxisAngle(c,l),s.set(...u),r.sub(s).applyQuaternion(n).add(s),t.premultiply(n)},a=c=>{i[c].set(t.x,t.y,t.z,t.w),e[c].copy(r)};return{turns:i,moves:e,pose(c,l){for(let[u,[[h,f],d,g=[]]]of Zw){let v=c<=0?0:Jw((c-h)/(f-h));if(t.identity(),r.set(0,0,0),v){for(let[m,p,y]of g)o(m,p*v,y);r.x+=d[0]*v,r.y+=d[1]*v,r.z+=d[2]*v}a(u)}t.identity(),r.set(0,0,0),l&&o(Qw,$w(l),H0[1]),a(H0[0])}}}var G0=`
attribute vec2 _part; uniform vec4 uTurn[${Wc}]; uniform vec3 uMove[${Wc}];
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * ${e_.toFixed(1)}; return p; }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 moved(vec3 p) { int i = int(_part.x + 0.5); return turned(uTurn[i], p) + uMove[i]; }
`;var W0=`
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
`,X0=`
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
`,q0=`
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
`;var j0=`
uniform vec4 uLayer; uniform vec3 uWet;
flat varying vec3 vCorner;   // (the same for a whole triangle)
float along(vec3 p) { return p.z + 0.32 * (p.y - 0.7) + 0.12 * abs(p.x); }   // (raked as the windscreen is, and swept back a little)
vec4 passed(vec3 p) { float s = along(p), w = 0.7 * fwidth(s) + 0.0004; return smoothstep(-w, w, vec4(s) - uLayer); }
bool layered() { return uLayer.x < 4.0 && uLayer.w > -4.0; }
vec3 facet(vec3 p) { vec3 f = normalize(cross(dFdx(p), dFdy(p))); return dot(f, cameraPosition - p) < 0.0 ? -f : f; }
`,Mf=`
  { vec3 f_ = facet(vSpot); if (layered()) {
    vec4 on_ = passed(vHome); float bare = on_.x * (1.0 - on_.z);
    // (each turned by a hair, and its own shade of the metal, so that one tells it from the next)
    vec3 own = fract(sin(vec3(dot(vCorner, vec3(127.1, 311.7, 74.7)), dot(vCorner, vec3(269.5, 183.3, 246.1)), dot(vCorner, vec3(113.5, 271.9, 124.6))) * 7.0 + dot(floor(f_ * 60.0 + 0.5), vec3(0.37, 0.71, 0.13))) * 43758.5453);
    normal = normalize(mix(normal, (viewMatrix * vec4(normalize(f_ + (own - 0.5) * 0.16), 0.0)).xyz, step(0.5, bare)));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.31, 0.33) * (0.55 + 0.9 * own.x), bare); metalnessFactor = mix(metalnessFactor, 0.72, bare); roughnessFactor = mix(roughnessFactor, 0.42, bare);
  } }`,Y0=i=>`
  { vec3 n_ = ${i}; if (layered()) {
    vec4 on_ = passed(vHome); float open_ = pow(max(0.0, 1.0 - vDark), 1.3), s_ = along(vHome);
    vec3 c = (viewMatrix * vec4(n_, 0.0)).xyz * 0.5 + 0.5; c = pow(c, vec3(1.45)); c = mix(vec3(dot(c, vec3(0.33))), c, 0.78) * 0.66 * mix(0.12, 1.0, open_);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, c, on_.y * (1.0 - on_.z) * step(0.9, diffuseColor.a));   // (not on the windows)
    // each coat has a thickness: its edge catches the light, and shades the one below
    float px = fwidth(s_); vec4 d = vec4(s_) - uLayer;
    vec4 lip = smoothstep(vec4(0.006 + px), vec4(0.0), abs(d - 0.004)) * step(-0.5 * px, d), under = exp(-max(-d, vec4(0.0)) / 0.02) * step(d, vec4(0.0));
    gl_FragColor.rgb *= 1.0 - 0.5 * max(max(under.x, under.y), max(under.z, under.w));
    gl_FragColor.rgb += vec3(0.5, 0.53, 0.58) * max(max(lip.x, lip.y), max(lip.z, lip.w)) * 0.34 * open_;
  } }`;var js=[["What am I hearing?","The wind, at 120 km/h."],["Who built you?","Roshan did."]],t_=i=>Math.min(1,Math.max(0,i));function K0(){let i=document.createElement("canvas"),e=1280,t=689;i.width=e,i.height=t*js.length;let n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,e,i.height),n.textBaseline="alphabetic",n.textAlign="left",n.globalCompositeOperation="lighter";let s=js.map((a,c)=>a.map((l,u)=>{n.font=`${u?600:500} ${u?104:70}px 'Space Grotesk', 'Inter', sans-serif`,n.fillStyle=u?"#0f0":"#f00";let h=(e-n.measureText(l).width)/2;return n.fillText(l,h,c*t+(u?352:196)),[h,...l.split(" ").map((f,d,g)=>h+n.measureText(g.slice(0,d+1).join(" ")).width+(d<g.length-1?12:42))].map(f=>f/e)})),r=new Zn(i);return r.anisotropy=4,{map:r,written:(a,c,l)=>{let u=s[a][c],h=t_(l)*(u.length-1),f=Math.min(u.length-2,Math.floor(h)),d=h-f;return l<=0?-1:u[f]+(u[f+1]-u[f])*d*d*(3-2*d)}}}var J0=`
uniform vec4 uSaid[${js.length}]; uniform sampler2D uWords;   // (uSaid, for each question: how far across the display it is written, and its answer; how far both have gone, up and out of the display)
const float LINE = 0.291;   // (where the line in the Bosch picture is)
// (one of the voice's strands: its height at x; and a stroke along it, as thick wherever it goes)
float strand(float x, float k) {
  float t = uVoice.y, on = smoothstep(0.02, 0.5, x) * smoothstep(0.98, 0.5, x);
  float swing = sin(x * (13.0 + 3.7 * k) - t * (5.2 + 0.9 * k) + k * 1.7) * (0.62 + 0.38 * sin(x * 5.3 + t * (1.7 + 0.35 * k) + k * 2.9));
  return LINE + uVoice.x * on * on * (0.19 - 0.034 * k) * swing;
}
float stroke(float y, float at, float slope, float w) { float d = abs(y - at) / sqrt(1.0 + slope * slope), a = max(fwidth(y), 0.0012); return smoothstep(w + a, w - a, d) * min(1.0, w / a + 0.35); }
vec3 shown_(vec2 uv) {
  vec3 pale = mix(vec3(0.60, 0.68, 0.84), vec3(1.0, 0.055, 0.03), uVoice.z);
  vec2 from = uv - vec2(0.5, LINE); from.x *= 0.62;
  vec3 c = vec3(0.012, 0.014, 0.019) * (1.0 - uVoice.w) + pale * exp(-dot(from, from) * 26.0) * 0.16 * uVoice.x;
  for (int k = 4; k >= 0; k--) {
    float n = float(k), y = strand(uv.x, n), slope = (strand(uv.x + 0.003, n) - y) / 0.003 / 1.859, there = k == 0 ? 1.0 : smoothstep(0.0, 0.12, uVoice.x) * (0.62 - 0.11 * n);
    float d = abs(uv.y - y) / sqrt(1.0 + slope * slope);
    c += pale * (stroke(uv.y, y, slope, k == 0 ? 0.004 : 0.0026) + exp(-d / 0.014) * 0.34 * smoothstep(0.0, 0.2, uVoice.x)) * there;
    if (k == 0) c += vec3(0.75, 0.62, 0.62) * stroke(uv.y, y, slope, 0.0022) * smoothstep(0.05, 0.4, uVoice.x);
  }
  vec2 dx = dFdx(uv) * vec2(0.7, ${(.7/js.length).toFixed(3)}), dy = dFdy(uv) * vec2(0.7, ${(.7/js.length).toFixed(3)});   // (a little sharper than usual)
  for (int k = 0; k < ${js.length}; k++) {
    vec4 s = uSaid[k]; if (s.x < 0.0 || s.z > 0.999) continue;
    float y = uv.y - 0.72 * s.z; if (y < 0.36) continue;
    vec2 at = vec2(uv.x, (y + float(${js.length-1} - k)) / ${js.length}.0);
    vec2 w = textureGrad(uWords, at, dx, dy).rg;
    w *= vec2(smoothstep(s.x, s.x - 0.03, uv.x), smoothstep(s.y, s.y - 0.03, uv.x)) * smoothstep(0.985, 0.955, uv.y);
    c += vec3(0.66, 0.70, 0.78) * w.x + vec3(0.95, 0.96, 1.0) * w.y;
  }
  return c;
}`;var n_=[[8.6,.7],[6.6,.7],[5.4,.7],[4.2,.7],[3.1,.715],[2.45,.78],[2,.875],[1.6,.975],[1.1,1.05],[.72,1.11],[.42,1.245],[.15,1.385],[-.15,1.455],[-.6,1.475],[-1,1.455],[-1.4,1.385],[-1.8,1.275],[-2.2,1.19],[-2.7,1.13],[-3.4,1.06],[-4.3,.98]],i_=[[8.6,.8,.7],[6.6,.8,.7],[5.4,.8,.7],[4,.8,.71],[2.9,.81,.77],[2.2,.85,.9],[1.5,.93,.99],[.95,.98,1.035],[.45,1.03,1.075],[.1,1,1.085],[-.4,.94,1.08],[-1,.92,1.05],[-1.7,.93,1],[-2.4,.86,.95],[-3.2,.76,.9],[-4.3,.7,.84]];function Z0(i,e){let t=[];for(let u of[-.6,-.3,0,.3,.6])t.push({tear:-2,wide:1,at:n_.map(([h,f])=>{let d=Math.max(0,1-Math.abs(h)/2.6),g=u*u;return new C(u*(.92+.14*d),f-g*(.32*d),h)})});for(let u of[-1,1])t.push({tear:.28,wide:.9,at:i_.map(([h,f,d])=>new C(f*u,d,h))});let n=210,s=[],r=[],o=[],a=[];t.forEach((u,h)=>{let f=new ji(u.at,!1,"centripetal"),d=new C,g=new C,v=s.length/3,m=0,p=new C;for(let y=0;y<=n;y++){f.getPoint(y/n,d),f.getTangent(y/n,g),y&&(m+=d.distanceTo(p)),p.copy(d);for(let x of[-1,1])s.push(d.x,d.y,d.z),r.push(g.x,g.y,g.z,x),o.push(m,h,Math.max(0,u.tear-d.z),u.wide);if(y){let x=v+y*2;a.push(x-2,x-1,x,x-1,x+1,x)}}});let c=new Rt;c.setAttribute("position",new xt(s,3)),c.setAttribute("along",new xt(r,4)),c.setAttribute("shape",new xt(o,4)),c.setIndex(a);let l=new qe(c,new _t({uniforms:{uAir:i,uFrom:{value:8.2},uClouds:{value:e}},transparent:!0,depthWrite:!1,blending:cn,side:jt,vertexShader:`attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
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
      }`}));return l.frustumCulled=!1,l.renderOrder=4,l}var gr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),lt=(i,e,t)=>{let n=gr((t-i)/(e-i));return n*n*(3-2*n)},tn=(i,e,t)=>i+(e-i)*t,Ht=(i,e,t)=>new C(i,e,t),em=(i,e,t,n,s,r)=>({at:Ht(i,e,t),to:Ht(i+Math.sin(n)*Math.cos(s)*r,e+Math.sin(s)*r,t+Math.cos(n)*Math.cos(s)*r)}),Ms={...em(.16483,.72141,5.80415,3.17323,-.03225,4),f:2.08608,cx:.49992,cy:.96024},vr={...em(.06,1.1,-.62,-.06,-.03,1),f:.772,cx:.49636,cy:.94434},Ef=.012,s_=[[.5625,.658,1.872,.0562,.0485,0],[.6925,.679,1.796,.0605,.0523,.123]],Xc={at:Ht(-.0085,1.084,.437),turn:.1305,lean:.22,w:.292,h:.157},Sf=[[0,Ms.at,Ms.to,[1,0,0],[1,0,0]],[.03,Ms.at,Ms.to,[1,0,0],[1,0,0]],[.12,Ht(1,.8,5.75),Ht(.05,.62,1.55),[1,.12,.03],[1,0,.02]],[.17,Ht(1.75,.92,4.5),Ht(.16,.64,1.45),[1.04,.16,.05],[1.2,-.01,.05]],[.245,Ht(2.1,1.1,2.95),Ht(.55,.7,1.35),[.99,.18,.09],[1.2,-.02,.12]],[.315,Ht(2.22,1.13,2.83),Ht(.55,.7,1.29),[.99,.18,.09],[1.2,-.02,.12]],[.38,Ht(3.7,1.35,3.15),Ht(.05,.66,.35),[.95,.16,.05],[1.2,0,.05]],[.45,Ht(4.15,1.75,2.75),Ht(0,.72,.2),[.86,.16,.04],[1.12,0,.05]],[.56,Ht(4.6,1.6,.9),Ht(0,.68,0),[.86,.15,.04],[1.04,0,.05]],[.67,Ht(3.35,1.35,-4),Ht(0,.5,-.85),[1.03,.185,.04],[1.37,0,.1]],[.77,Ht(2.2,1.6,-5),Ht(0,.42,-1.5),[1.1,.18,.06],[1.56,.03,.135]],[.822,Ht(2.7,1.22,-2.5),Ht(.1,.95,-.1),[1,0,0],[1,0,0]],[.856,Ht(1.02,1.2,-1.28),Ht(.18,1.05,.2),[1,0,0],[1.1,0,0]],[.882,Ht(.25,1.19,-1.05),Ht(.06,1.08,.4),[1.3,.1,.07],[1.9,0,.12]],[.905,Ht(.07,1.14,-.64),Ht(0,1.075,.44),[1.42,.18,.1],[2.25,0,.14]],[.968,Ht(.06,1.135,-.61),Ht(0,1.075,.44),[1.45,.18,.1],[2.3,0,.14]],[.984,vr.at,vr.to,[1,0,0],[1,0,0]],[1,vr.at,vr.to,[1,0,0],[1,0,0]]],tm=[[.185,.365,.165],[.4,.6,.11],[.655,.785,.13,[.738,.755]],[.886,.974,.21,[.945,.957]]],qc=[.212,.24],Q0=[...tm,[.976,.9935,.035]];function jc(i){let e=Sf.length,t=Sf.map(r=>r[0]),n=Sf.map(r=>Array.isArray(r[i])?Ht(...r[i]):r[i]),s=n.map((r,o)=>{if(o<2||o>=e-2)return Ht(0,0,0);let a=t[o]-t[o-1],c=t[o+1]-t[o],l=n[o].clone().sub(n[o-1]).divideScalar(a),u=n[o+1].clone().sub(n[o]).divideScalar(c);return l.multiplyScalar(c/(a+c)).add(u.multiplyScalar(a/(a+c)))});return(r,o)=>{let a=0;for(;a<e-2&&r>t[a+1];)a++;let c=t[a+1]-t[a],l=gr((r-t[a])/c),u=l*l,h=u*l;return o.set(0,0,0).addScaledVector(n[a],2*h-3*u+1).addScaledVector(s[a],(h-2*u+l)*c).addScaledVector(n[a+1],3*u-2*h).addScaledVector(s[a+1],(h-u)*c)}}var r_=jc(1),o_=jc(2),a_=jc(3),c_=jc(4),nm=`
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
}`,Af=`
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`,l_=`
uniform vec4 uBeam; uniform vec2 uFlank; uniform float uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot; uniform float uOpen, uTail; uniform vec2 uOn;
// (the voice of the AI character: how loud, its time, how much it is its own and not the asker's, how far it has fallen silent)
uniform vec4 uVoice;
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
${Af}
${j0}`,u_=`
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
`,h_={body:"gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();",cabin:`gl_FragColor.rgb = cabined(gl_FragColor.rgb);
      #ifdef STANDARD
        gl_FragColor.rgb += vec3(0.05, 0.055, 0.066) * smoothstep(1.17, 1.27, vSpot.y) * smoothstep(-0.75, 0.25, vSpot.z)
          * (0.3 + 0.7 * max(0.0, -inverseTransformDirection(normal, viewMatrix).y));
      #endif
      gl_FragColor.rgb *= arrived();`,light:"gl_FragColor.rgb *= reach() * arrived();",strip:`{ vec3 side = normalize(cross(dFdx(vSpot), dFdy(vSpot))); float face = abs(dot(side, normalize(vSpot - cameraPosition)));
        gl_FragColor.rgb = (gl_FragColor.rgb * mix(0.6, 1.0, face) + vec3(0.0, 0.06, 0.05) * pow(face, 6.0)) * reach() * arrived()
          * (1.0 + 1.5 * uVoice.x * uVoice.z * (0.45 + 0.55 * sin(abs(vSpot.x) * 9.0 - uVoice.y * 6.0))); }`,lamp:"",screen:`gl_FragColor.rgb = gl_FragColor.rgb * uOn.x + (uOn.y > 0.002 ? shown_(vMapUv) * uOn.y : vec3(0.0));
      gl_FragColor.rgb *= reach() * arrived();`,tail:`{ vec3 blade = normalize(cross(dFdx(vSpot), dFdy(vSpot))), look = normalize(vSpot - cameraPosition);
        float face = abs(dot(blade, look)), lit = mix(0.42, 1.2, pow(face, 2.5)) * (0.72 + 0.5 * pow(abs(look.z), 2.0));
        gl_FragColor.rgb = (vec3(0.045, 0.004, 0.004) * (0.4 + face) + vec3(1.0, 0.03 + 0.06 * face * face, 0.03) * uTail * lit) * arrived(); }`,logo:`if (abs(vSpot.z) < 1.0) gl_FragColor.rgb = cabined(gl_FragColor.rgb); else gl_FragColor.rgb = graded(gl_FragColor.rgb);
      float blue = clamp((gl_FragColor.b - gl_FragColor.r) * 2.5, 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`},f_=Tt.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","studio(worldNormal, 1.0)").replace("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","studio(reflectVec, roughness)"),d_=new Set(["body","paint","tail","logo","lamp"]);function Tf(i,e,t="body"){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;`+G0).replace("#include <project_vertex>",`vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vHome; varying float vDark, vSeat;`+l_+(t==="paint"?W0:t==="screen"?J0:"")).replace("#include <envmap_physical_pars_fragment>",f_).replace("#include <normal_fragment_maps>",t==="weave"?u_:"#include <normal_fragment_maps>"+(t==="paint"?Mf+X0:t==="body"&&i.isMeshStandardMaterial?Mf:"")).replace("#include <map_fragment>",t==="light"||t==="screen"?Tt.map_fragment.replace("vMapUv )","vMapUv, -0.8 )"):t==="sign"?`vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));`:"#include <map_fragment>").replace("#include <opaque_fragment>",(t==="paint"?q0:t==="body"&&i.isMeshStandardMaterial?`{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`:t==="weave"?"outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);":t==="cabin"&&i.isMeshStandardMaterial?"outgoingLight *= mix(1.0, hollow(), 0.3);":"")+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      { ${h_[{paint:"body",weave:"cabin",sign:"cabin"}[t]||t]}
        ${d_.has(t)?Y0(t==="paint"?"coatN":i.isMeshStandardMaterial?"inverseTransformDirection(normal, viewMatrix)":"facet(vSpot)"):""}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`)},i.customProgramCacheKey=()=>`drive-${t}`,i}var p_=[[.7,11,2.6,5,0,9],[.35,9,-3.4,4.6,0,5],[9,.3,7,1.5,0,4.5,13290186],[5,.35,0,2.6,-7,5],[5,12,0,6,1,.5],[7,2.4,0,3.4,8,.32],[2.4,.22,2.2,2.2,7,3,13290186]],m_=[[7,1.1,0,3.4,2.2,3.2],[.35,5,-4.2,2.4,1.5,6],[.35,5,4.2,2.4,1.5,6],[6,5,0,4,-2.5,.8],[8,1.2,0,.7,-5,1]];function $0(i,e,t,n=0){let s=new mn;s.background=new nt(n,n,n);for(let[a,c,l,u,h,f,d=15263976]of e){let g=new qe(new Nt(a,c),new Bt({color:new nt(d).multiplyScalar(f),side:jt}));g.position.set(l,u,h),g.lookAt(0,0,0),s.add(g)}let r=new Kn(i),o=r.fromScene(s,t).texture;return r.dispose(),s.traverse(a=>{a.geometry?.dispose(),a.material?.dispose()}),o}function im({canvas:i,state:e,model:t,display:n,low:s=!1,onFrame:r,onError:o,settle:a=()=>Promise.resolve()}){let c=new Jn({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.debug.checkShaderErrors=!1,c.setClearColor(0,0),c.toneMapping=li;let l=new mn,u=new Kt(40,1,.03,30),h=!1,f=!1,d=0,g=e.progress,v=0,m=!1,p=!0,y=1,x=1,b=1,A=0,E=!0,S=!0,R=(F,ce,Re=0,ve={})=>new Sn({color:F,roughness:ce,metalness:Re,...ve}),w=(F,ce)=>new Bt({color:new nt(F).multiplyScalar(ce),toneMapped:!1}),_=F=>{let ce=new Zn(F);return ce.generateMipmaps=!1,ce.minFilter=In,ce},I=K0(),k={uBeam:{value:new At(3,1,9,1.8)},uFlank:{value:new le(7,0)},uFrame:{value:0},uEven:{value:0},uWindow:{value:new At(0,0,1,1)},uFoot:{value:new le(-1e5,1)},uTint:{value:new C(1,1,1)},uFlake:{value:.008},uLayer:{value:new At(9,9,9,9)},uWet:{value:new C(9,9,0)},uBar:{value:new le(0,0)},uOpen:{value:0},uTail:{value:0},uTurn:{value:null},uMove:{value:null},uOn:{value:new le(1,0)},uVoice:{value:new At(0,0,0,0)},uSaid:{value:[new At(-1,-1,0,0),new At(-1,-1,0,0)]},uWords:{value:I.map},uAir:{value:new At(9,9,0,0)}},O=V0();O.pose(0,0),k.uTurn.value=O.turns,k.uMove.value=O.moves;let X=[],V=0,W=0,de=0,Z=0,ee=0,te=F=>50+70*lt(.698,.742,F),Ae=F=>(50*lt(.665,.698,F)+te(F)-50)*(1-lt(.92,.936,F)),Ue={carbon:R(526344,.28,.3,{side:jt}),trim:R(460551,.5,.1,{side:jt}),metal:R(9671571,.26,1,{side:jt}),rim:R(2302756,.3,.85,{side:jt}),tyre:R(328965,.85,0,{side:jt}),caliper:R(7999247,.4,.2),glass:R(460551,.28,.2,{transparent:!0,opacity:.32,depthWrite:!1,side:jt}),brow:R(723982,.22,.2),lens:R(393730,.12,.1,{transparent:!0,opacity:.42,depthWrite:!1}),plastic:R(855310,.46,.1),alloy:R(7829884,.42,.95),under:R(1118739,.55,.6)},je=(F,ce)=>{for(let Re of Object.values(ce))Tf(Re,k,F),Re.side=jt;return ce};je("body",Ue),Object.assign(Ue,je("paint",{paint:R(789516,.2,.55)}),je("tail",{tail:w(16777215,1)})),Ue.halo=w(15004671,1),je("lamp",{halo:Ue.halo});let j=je("cabin",{cabin:R(855309,.6),leather:R(921102,.52),soft:R(657930,.8),gloss:R(657930,.36),steel:R(8158332,.3,1),mirror:R(1052690,.35,.6),stitch:R(8002588,.7,0,{transparent:!0,depthWrite:!1})});Object.assign(j,je("weave",{weave:R(1184275,.32,.35)}),je("sign",{symbols:new Bt({color:11842740,toneMapped:!1,transparent:!0,depthWrite:!1})})),Object.assign(Ue,j,je("light",{needle:w(14689818,1)}),je("strip",{strip:w(16722460,1)}));let ue=new Si(15332095,0,3,2);ue.position.set(0,.55,2.7);let ke=[[16738908,.022,.42,-.012,.99,.2],[13902113,.05,.9,-.05,.5,.1]];for(let F of[-.5,-.28,.42])ke.push([14688026,.012,.42,F,.88,.24]);let _e=[];for(let[F,ce,Re,ve,Ce,ze]of ke){let Ne=new Si(F,ce,Re,2);Ne.position.set(ve,Ce,ze),l.add(Ne),F!==16738908&&_e.push([Ne,ce])}l.add(ue);let He=Ht(0,0,0),Fe=Ht(0,0,0),Xe=Ht(1,0,0);function dt(F){let ce=e.source,Re=e.target,ve=x>y;r_(F,He),o_(F,Fe);let Ce=lt(.06,ve?.24:.2,F)*(1-lt(.775,.84,F)),ze=lt(.17,.245,F)*(1-lt(.315,.4,F)),Ne=1+(ve?.42:.12)*Ce*(1-ze);(ve?c_:a_)(F,Xe),Xe.z+=y<600&&ve?.11*gr((2-x/y)/.3,0,1.5):x<500?.07:0;let Qe=(ve?y*1.02:Math.min(x*1.3,y*.8))*Xe.x,et=lt(.03,ve?.24:.2,F),Ve=lt(.962,.984,F),M=(U,G,J)=>tn(tn(U,G,et),J,Ve);return[He.x*Ne,He.y*(1+.12*(ve?Ce*(1-ze):0)),He.z*Ne,Fe.x,Fe.y,Fe.z,M(Math.log(Ms.f*ce.width),Math.log(Qe),Math.log(vr.f*Re.width)),M(ce.x+Ms.cx*ce.width,y*(.5+Xe.y),Re.x+vr.cx*Re.width),M(ce.y+Ms.cy*ce.width,x*(.5+Xe.z),Re.y+vr.cy*Re.width)]}let ne=960,me=[],L=null,Ye=1;function xe(){let F=Array.from({length:ne+1},(Pe,tt)=>dt(tt/ne)),ce=(Pe,tt)=>Pe.map((ut,st)=>{let vt=Math.min(tt,st,Pe.length-1-st),kt=0,It=new Array(Pe[0].length).fill(0);for(let rn=-vt;rn<=vt;rn++){let zt=Math.cos(rn/(vt+1)*Math.PI/2)**2;kt+=zt;let ft=Pe[st+rn];for(let Tn=0;Tn<It.length;Tn++)It[Tn]+=ft[Tn]*zt}return It.map(rn=>rn/kt)}),Re=ce(F,26),ve=Ht(0,0,0),Ce=[0],ze=null;L={soft:Re};for(let Pe=0;Pe<=ne;Pe+=4){Me(Pe/ne),u.matrixWorldInverse.copy(u.matrixWorld).invert();let tt=me.map(ut=>(ve.copy(ut).applyMatrix4(u.matrixWorldInverse),ve.z>-.12?null:(ve.applyMatrix4(u.projectionMatrix),Math.abs(ve.x)<1&&Math.abs(ve.y)<1?[ve.x,ve.y*x/y]:null)));if(ze){let ut=tt.map((st,vt)=>st&&ze[vt]?Math.hypot(st[0]-ze[vt][0],st[1]-ze[vt][1]):-1).filter(st=>st>=0).sort((st,vt)=>st-vt);Ce.push(ut.length?ut[ut.length>>1]:0)}ze=tt}let Ne=ce(Ce.map(Pe=>[Pe]),5).map(Pe=>Pe[0]),Qe=Math.max(...Ne),et=Ne.length-1,Ve=[0],M=Ne.map(Pe=>Math.max(Pe,Qe*.004)**.92),U=M.reduce((Pe,tt)=>Pe+tt),G=Q0.reduce((Pe,tt)=>Pe+tt[2],0);for(let[Pe,tt,ut]of Q0){let st=M.map((kt,It)=>lt(Pe,tn(Pe,tt,.35),It/et)*(1-lt(tn(Pe,tt,.65),tt,It/et))),vt=st.reduce((kt,It)=>kt+It);st.forEach((kt,It)=>{M[It]+=kt/vt*U*ut/(1-G)})}for(let Pe=1;Pe<=et;Pe++)Ve.push(Ve[Pe-1]+M[Pe]);let J=Pe=>lt(-.02,.08,Pe)*(1-.6*lt(.9,1.03,Pe)),z=800,De=[0];for(let Pe=1;Pe<=z;Pe++)De.push(De[Pe-1]+J((Pe-.5)/z));let We=[];for(let Pe=0,tt=0;Pe<=z;Pe++){let ut=De[Pe]/De[z]*Ve[et];for(;tt<et-1&&Ve[tt+1]<ut;)tt++;We.push([(tt+gr((ut-Ve[tt])/(Ve[tt+1]-Ve[tt])))/et])}let at=ce(We,8).map(Pe=>Pe[0]);L={soft:Re,when:at}}function be(F){let ce=gr(F)*(L.when.length-1),Re=Math.min(L.when.length-2,Math.floor(ce));return tn(L.when[Re],L.when[Re+1],ce-Re)}function Me(F){let ce=gr(F)*ne,Re=Math.min(ne-1,Math.floor(ce)),ve=ce-Re,Ce=L.soft[Re],ze=L.soft[Re+1],Ne=Ce.map((Ve,M)=>Ve+(ze[M]-Ve)*ve);u.position.set(Ne[0],Ne[1],Ne[2]),u.lookAt(Ne[3],Ne[4],Ne[5]),u.updateMatrixWorld(!0),Ye=Math.exp(Ne[6]);let Qe=u.near,et=Qe/Ye;u.projectionMatrix.makePerspective(-Ne[7]*et,(y-Ne[7])*et,Ne[8]*et,-(x-Ne[8])*et,Qe,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}function rt(F){let ce=x>y?1:.6*gr((1.85-y/x)/.5),Re=[-3.9,tn(.52,.35,ce),tn(.95,1,ce),tn(1.33,1.35,ce),tn(1.72,1.75,ce)],ve=ze=>F<.28?tn(3.1,Re[ze],lt(qc[0]+.009*ze,qc[1]+.0085*ze,F)):tn(Re[ze],-3.9,lt(.316+.004*ze,.348+.005*ze,F));F<.18?k.uLayer.value.set(9,9,9,9):F>.37?k.uLayer.value.set(-9,-9,-9,-9):k.uLayer.value.set(ve(0),ve(1),ve(2),ve(3)),k.uWet.value.set(ve(4),tn(3.6,-3.9,lt(.358,.392,F)),F>.2&&F<.392?1:0),W=lt(.205,.235,F)*(1-lt(.33,.365,F));let Ce=Z%4.6/3.1;k.uBar.value.set(tn(3.1,-1.3,Ce),Ce<1?1.1*W*lt(0,.12,Ce)*(1-lt(.85,1,Ce)):0)}let Be=[[.887,.898,.902,.913,.921,.926],[.926,.934,.938,.944,.963,.971]];function P(F){let ce=0,Re=0,ve=0;Be.forEach(([Ne,Qe,et,Ve,M,U],G)=>{let J=lt(M-(U-M),U,F)**2;k.uSaid.value[G].set(I.written(G,0,(F-Ne)/(Qe-Ne)),I.written(G,1,(F-et)/(Ve-et)),F<Ne?1:J,0),ce+=lt(Ne-.003,Ne+.003,F)*(1-lt(Qe-.001,et,F)),Re+=lt(et-.002,et+.003,F)*(1-lt(Ve,M+.002,F)*.55)*(1-J),ve+=lt(Qe,et,F)*(G===Be.length-1?1:1-lt(M,U,F))});let Ce=lt(.835,.87,F)*(1-lt(.968,.98,F)),ze=.78+.22*Math.sin(Z*3.1)*Math.sin(Z*1.3+1);de=Ce*(.1+(.5*Math.min(1,ce)+.88*Math.min(1,Re))*ze),k.uVoice.value.set(de,Z,ve,lt(.968,.98,F));for(let[Ne,Qe]of _e)Ne.intensity=Qe*(1+1.1*de*ve)}function T(F){let ce=lt(.78,.87,F);l.environmentIntensity=tn(tn(.6,3.6,lt(.04,.2,F)),1.1,ce),k.uEven.value=1-lt(.06,.2,F),l.environmentRotation.y=Ue.glass.envMapRotation.y=tn(-.5,.45,lt(0,.82,F)),Ue.glass.opacity=tn(.34,0,lt(.79,.832,F)),Ue.glass.visible=Ue.glass.opacity>.01,Ue.glass.envMapIntensity=.45*l.environmentIntensity,ue.intensity=.7*(1-ce);let Re=lt(.15,.85,F);k.uTint.value.set(tn(.95,1,Re),1,tn(.94,1,Re)),k.uBeam.value.set(tn(3,-6,lt(.02,.21,F)),1-lt(.785,.845,F),tn(9,-9,lt(.045,.27,F)),tn(1.75,-3.4,lt(.03,.19,F))),k.uFlank.value.set(tn(6,-8,lt(.13,.36,F)),lt(.12,.17,F)*(1-lt(.775,.825,F))),rt(F);let ve=lt(.375,.5,F)*(1-lt(.52,.64,F));k.uOpen.value=ve,O.pose(tn(0,1,lt(.365,.49,F))*(F<.52?1:1-lt(.525,.645,F)),Ae(F)),P(F),k.uTail.value=lt(.6,.665,F)*(1-lt(.785,.83,F)),k.uOn.value.set(lt(.982,.99,F),lt(.785,.815,F)*(1-lt(.982,.99,F))),V=lt(.665,.7,F)*(1-lt(.765,.8,F)),k.uAir.value.set(tn(8.4,-5,lt(.625,.705,F)),tn(9.2,-5,lt(.755,.81,F)),ee,(te(F)-50)/70),Ee.material.uniforms.uFrom.value=x>y?8.2:4.4,Ee.visible=F>.625&&F<.81,k.uFrame.value=Math.max(1-lt(.035,.11,F),lt(.955,.98,F));let Ce=e.sourceFrame;F>=.5?k.uWindow.value.set(-1e5,-1e5,2e5,2e5):Ce&&k.uWindow.value.set(Ce.x*b,(x-Ce.y-Ce.height)*b,Ce.width*b,Ce.height*b),F<.5?k.uFoot.value.set(-1e5,1):k.uFoot.value.set((x-e.target.y-e.target.height)*b,e.target.height*b);for(let Ne of H){let Qe=Ne.position.distanceTo(u.position),et=(u.position.z-Ne.position.z)/Qe,Ve=Ne.material.uniforms.uGlow;Ve.value=lt(Ne.position.x*u.position.x<0?.55:.1,.95,et)*(1-lt(.02,.3,ve)),Ne.visible=Ve.value>.004}for(let Ne of $){let Qe=Ne.position.distanceTo(u.position),et=(Ne.position.z-u.position.z)/Qe,Ve=Ne.material.uniforms.uGlow;Ve.value=k.uTail.value*lt(Ne.position.x*u.position.x<0?.6:.15,.95,et),Ne.visible=Ve.value>.004}let ze=ye.material.uniforms;ze.uLight.value=lt(.04,.2,F),ze.uClear.value=1-lt(.785,.82,F),ze.uSound.value=V,ze.uTime.value=Z,ze.uTail.value=k.uTail.value,ye.visible=F<.82,oe.material.uniforms.uLight.value=lt(.79,.875,F),oe.visible=F>.79}let Y=(()=>{let F=[],ce=[],Re=[],ve=[],ze=[[-.0062,.36,.62,1],[-.0034,.82,.94,1],[0,1,1,1],[.0034,.82,.94,1],[.0062,.36,.62,1]];for(let Ve of[-1,1])for(let[M,U,G,J,z,De]of s_){let We=F.length/3,at=Math.atan(De);for(let Pe=0;Pe<=96;Pe++){let tt=Pe/96*Math.PI*2,ut=Math.cos(tt-at),st=ut>.05?z/ut:9,vt=Math.max(.007-Math.abs(J-st),0)/.007,kt=Math.min(J,st)-vt*vt*.007/4;for(let[It,...rn]of ze)F.push(Ve*(M+Math.sin(tt)*(kt+It)),U-Math.cos(tt)*(kt+It),G+.0016),ce.push(...rn),Re.push(Ve>0?20:21,0)}for(let Pe=0;Pe<96;Pe++)for(let tt=0;tt<4;tt++){let ut=We+Pe*5+tt;F[ut*3+1]<.701+.157*(Math.abs(F[ut*3])-.547)&&ve.push(ut,ut+1,ut+5,ut+1,ut+6,ut+5)}}let Ne=new Rt;Ne.setAttribute("position",new xt(F,3)),Ne.setAttribute("color",new xt(ce,3)),Ne.setAttribute("_part",new xt(Re,2)),Ne.setIndex(ve);let Qe=new Bt({vertexColors:!0,toneMapped:!1});je("lamp",{m:Qe});let et=new qe(Ne,Qe);return l.add(et),et})(),H=[-1,1].map(F=>{let ce=new qe(new Nt(2.3,1.5),new _t({uniforms:{...k,uGlow:{value:1},uSide:{value:F}},depthWrite:!1,depthTest:!1,transparent:!0,blending:cn,side:jt,vertexShader:"varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${Af}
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
        }`}));return ce.position.set(F*.63,.67,1.84),ce.renderOrder=3,l.add(ce),ce});{let F=document.createElement("canvas");F.width=1040,F.height=224;let ce=F.getContext("2d");ce.fillStyle="#08090b",ce.fillRect(0,0,1040,224),ce.strokeStyle="#8d9198",ce.lineWidth=6,ce.beginPath(),ce.roundRect(12,12,1016,200,20),ce.stroke(),ce.fillStyle="#e9ebee",ce.font="600 138px 'Space Grotesk', 'Inter', sans-serif",ce.textAlign="center",ce.textBaseline="middle";let Re="ROSHAN",ve=22,Ce=[...Re].map(Ve=>ce.measureText(Ve).width+ve),ze=520-(Ce.reduce((Ve,M)=>Ve+M)-ve)/2;[...Re].forEach((Ve,M)=>{ce.fillText(Ve,ze+(Ce[M]-ve)/2,120),ze+=Ce[M]});let Ne=new Zn(F);Ne.colorSpace=Wt,Ne.anisotropy=8;let Qe=new Nt(.52,.112).rotateY(Math.PI).rotateX(.27).translate(0,.838,-2.424);Qe.setAttribute("_part",new xt(new Array(Qe.attributes.position.count).fill(0).flatMap(()=>[4,0]),2));let et=new qe(Qe,Tf(R(16777215,.35,0,{map:Ne}),k,"body"));l.add(et)}let $=[-1,1].map(F=>{let ce=new qe(new Nt(1.7,.9),new _t({uniforms:{uGlow:{value:0},uSide:{value:F}},depthWrite:!1,depthTest:!1,transparent:!0,blending:cn,side:jt,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`}));return ce.position.set(F*.6,.865,-2.36),ce.renderOrder=3,l.add(ce),ce}),q=new Kt,ge=new an(4,4,{generateMipmaps:!0,minFilter:si,colorSpace:Wt});ge.isXRRenderTarget=!0;let Le=(()=>{let ce=new Uint8Array(262144),Re=(Qe,et)=>{let Ve=(M,U)=>{let G=Math.sin(M%Qe*127.1+U%Qe*311.7+et)*43758.5453;return G-Math.floor(G)};return(M,U)=>{let G=M*Qe/256,J=U*Qe/256,z=Math.floor(G),De=Math.floor(J),We=lt(0,1,G-z),at=lt(0,1,J-De);return tn(tn(Ve(z,De),Ve(z+1,De),We),tn(Ve(z,De+1),Ve(z+1,De+1),We),at)}},ve=Re(14,1),Ce=Re(38,2),ze=Re(32,3);for(let Qe=0,et=0;Qe<256;Qe++)for(let Ve=0;Ve<256;Ve++,et+=4)ce[et]=255*lt(.22,.72,.65*ve(Ve,Qe)+.35*Ce(Ve,Qe)),ce[et+1]=255*ze(Ve,Qe),ce[et+3]=255;let Ne=new Qr(ce,256,256);return Ne.wrapS=Ne.wrapT=fs,Ne.magFilter=In,Ne.minFilter=si,Ne.generateMipmaps=!0,Ne.needsUpdate=!0,Ne})(),ye=(()=>{let F=new qe(new Nt(40,40),new _t({uniforms:{...k,uLight:{value:0},uPool:{value:ge.texture},uClouds:{value:Le},uSize:{value:new le(1,1)},uFocal:{value:1},uClear:{value:1},uSound:{value:0},uTime:{value:0},uTail:{value:0}},depthWrite:!1,transparent:!0,blending:cn,vertexShader:"varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${Af}
        ${nm}
        float dot2(vec2 v) { return dot(v, v); }
        // The sound of the wind, in the water the car stands in: one wave all round it, as the whole car
        // sounds, in breaths, weaker the farther it gets. The faster the wind, the higher it is and the
        // closer together, and the more a finer one shows on it, as wind sounds louder and brighter then.
        // (Its slope, and its height.)
        vec3 waves(vec2 g) {
          vec2 p = g - vec2(0.0, -0.05), q = abs(p) - vec2(0.35, 1.70), o = max(q, 0.0); float l = length(o) + min(max(q.x, q.y), 0.0) - 0.45;
          vec2 out_ = o.x + o.y > 0.0 ? normalize(o) * sign(p) : vec2(0.0); float seen = fwidth(l) * 15.0 / 6.283;
          float on = (0.62 + 0.38 * sin(l * 2.1 - uTime * 1.9)) * exp(-max(l, 0.0) * 0.42) * smoothstep(-0.1, 0.35, l) * smoothstep(0.4, 0.15, seen), fine = 0.30 * smoothstep(0.25, 1.0, uAir.w) * smoothstep(0.22, 0.08, seen);
          float a = l * 15.0 - uTime * 6.0, a2 = l * 34.0 - uTime * 11.0, a0 = l * 8.5 - uTime * 3.6, quick = smoothstep(0.0, 0.75, uAir.w);
          return vec3(out_ * (mix(0.62 * cos(a0), cos(a), quick) + fine * cos(a2)), mix(sin(a0), sin(a), quick) + 0.46 * fine * sin(a2)) * on * uSound * mix(0.6, 1.12, uAir.w);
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
          at += vec2(-dot(w, vec2(-ahead.y, ahead.x)), dot(w, ahead)) * 0.1 * uFocal * 2.0 * min(1.2, 0.25 + rise) / away / uSize;
          vec4 c = vec4(0.0); float sum = 0.0, lod = log2(max(1.0, blur * 0.55));
          for (int k = -2; k <= 2; k++) { float w = exp(-0.4 * float(k * k)); c += w * textureLod(uPool, at + vec2(0.0, float(k) * blur * 0.8 / uSize.y * 2.0), lod); sum += w; }
          c /= sum;
          vec3 mirrored = c.rgb * c.rgb * (0.6 + 0.4 * c.rgb);
          vec3 up = lights(vSpot, reflect(i, vec3(0.0, 1.0, 0.0)), vec2(0.28)) * 0.03 * (1.0 - c.a) * exp(-dot2(g * vec2(0.17, 0.13)));
          if (uSound > 0.0) up += lights(vSpot, reflect(i, normalize(vec3(-w.x * 0.2, 1.0, -w.y * 0.2))), vec2(0.05, 0.03)) * 0.12 * (1.0 - c.a) * min(1.0, length(w) * 2.5) * exp(-dot2((g - vec2(0.0, -2.6)) * vec2(0.3, 0.3)));
          // (and the crests catch the light: white from overhead, red close to the tail lights)
          if (uSound > 0.0) {
            float crest = max(0.0, dot(w, ahead)), d = length(g - vec2(0.0, -2.5)); crest *= mix(0.75, 1.15, smoothstep(0.1, 0.9, crest));
            up += crest * crest * (0.6 + 0.4 * wet) * (vec3(0.13, 0.155, 0.2) * exp(-d * 0.3) * 1.25 + vec3(0.5, 0.02, 0.012) * uTail * exp(-d * 0.75) * 0.2) * smoothstep(-1.4, -2.6, g.y + 0.35 * abs(g.x));
          }
          // What is under the water: the wind tunnel's turntable, dark steel, and its rim. One looks
          // at it through the waves, so it wavers; and they gather the light on it, in bright lines.
          vec3 below = vec3(0.0);
          if (uSound > 0.0) {
            vec3 r = refract(i, normalize(vec3(-w.x * 0.2, 1.0, -w.y * 0.2)), 0.75); vec2 b = g + r.xz / max(0.2, -r.y) * 0.13;
            float R = length(b), a = atan(b.x, b.y) / 6.2831853, e = fwidth(R) + 0.002;
            float groove = smoothstep(0.012 + e, 0.012, abs(R - 2.72)) * min(1.0, 0.024 / e);
            float brushed = 0.75 + 0.5 * texture2D(uClouds, vec2(R * 2.3, a * 3.0)).g;
            float gather = pow(clamp(0.52 + 0.62 * wave.z, 0.0, 1.3), 3.0) * 3.4;
            float near = exp(-dot2((b - vec2(0.0, -1.4)) * vec2(0.24, 0.24)));
            float plate = mix(0.42, 1.0, smoothstep(2.72 + e, 2.72 - e, R));
            vec3 here = 2.6 * vec3(0.0036, 0.0044, 0.0058) + vec3(0.0105, 0.0006, 0.0004) * uTail * exp(-dot2((b - vec2(0.0, -2.9)) * vec2(0.8, 1.1)));
            below = here * (plate * brushed * (0.3 + 0.7 * gather) + groove * 0.7) * near * uSound * (1.0 - f);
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
          float near = smoothstep(0.40, 0.24, ${(Ms.at.y-Ef).toFixed(5)} / max(0.1, ${Ms.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`}));return F.rotation.x=-Math.PI/2,F.position.y=Ef,F.renderOrder=-1,l.add(F),F})(),Ee=Z0(k.uAir,Le);l.add(Ee);function he(F){if(!ye.visible)return;let Re=u.matrixWorld.elements,ve=q.matrix.elements;for(let Ve=0;Ve<4;Ve++)for(let M=0;M<4;M++)ve[Ve*4+M]=Re[Ve*4+M]*(M===1?-1:1)*(Ve===0?-1:1);ve[13]+=2*Ef,q.matrixAutoUpdate=!1,q.matrixWorldNeedsUpdate=!0,q.near=u.near,q.far=u.far,q.projectionMatrix.copy(u.projectionMatrix),q.projectionMatrix.elements[8]*=-1,q.projectionMatrixInverse.copy(q.projectionMatrix).invert();let Ce=.5,ze=Math.max(4,Math.round(y*b*Ce)),Ne=Math.max(4,Math.round(x*b*Ce));(ge.width!==ze||ge.height!==Ne)&&ge.setSize(ze,Ne),ye.material.uniforms.uSize.value.set(y*b,x*b),ye.material.uniforms.uFocal.value=Ye*b*Ce;let Qe=k.uFrame.value,et=[ye,oe,...X].filter(Ve=>Ve.visible);k.uFrame.value=0;for(let Ve of et)Ve.visible=!1;c.setRenderTarget(ge),c.clear(),c.render(l,q),c.setRenderTarget(null),k.uFrame.value=Qe;for(let Ve of et)Ve.visible=!0}let oe=(()=>{let F=new qe(new Nt(60,14),new _t({uniforms:{uLight:{value:0}},depthWrite:!1,transparent:!0,blending:cn,vertexShader:"varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`}));return F.rotation.y=Math.PI,F.position.set(0,6,9),F.renderOrder=-2,l.add(F),F})(),$e=new gt;function ct(){let{w:F,h:ce}=Xc,Re=(Qe,et,Ve,M)=>{let U=new eo,G=Qe/2,J=et/2,z=Ve;return U.moveTo(-G+z,-J),U.lineTo(G-z,-J),U.absarc(G-z,-J+z,z,-Math.PI/2,0),U.lineTo(G,J-z),U.absarc(G-z,J-z,z,0,Math.PI/2),U.lineTo(-G+z,J),U.absarc(-G+z,J-z,z,Math.PI/2,Math.PI),U.lineTo(-G,-J+z),U.absarc(-G+z,-J+z,z,Math.PI,Math.PI*1.5),M?new dc(U,{depth:M,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3,curveSegments:10}):new mc(U,10)},ve=(Qe,et,Ve)=>{let M=new qe(Qe,et);return M.position.z=Ve,$e.add(M),M},Ce=je("cabin",{rim:R(6184542,.4,1),glass:R(131586,.3)});ve(Re(F+.022,ce+.022,.011,.012),Ce.rim,-.014),ve(Re(F+.018,ce+.018,.0095),Ce.glass,4e-4),ve(Re(.27,.05,.004,.006),Ue.gloss,-.02).position.y=-ce/2-.022;let ze=new Zn(n);ze.colorSpace=Wt,ze.anisotropy=4;let Ne=je("screen",{picture:new Bt({map:ze,toneMapped:!1})});ve(new Nt(F,ce),Ne.picture,.0012).name="picture",$e.position.copy(Xc.at),$e.rotation.set(-Xc.lean,Math.PI-Xc.turn,0,"YXZ"),l.add($e)}let ie=!1,we=()=>Math.min(devicePixelRatio||1,s?E?Math.max(1.75,Math.min(2.25,Math.sqrt(24e5/(y*x)))):1.75:2);function Ge(){let F=devicePixelRatio||1;return A?Math.min(F,s?1.75:2)*.7:S&&E?Math.max(we(),Math.min(F,3,Math.sqrt(4e6/(y*x)))):we()}function it(){ie=!1,L=null,y=Math.max(1,e.viewport.width),x=Math.max(1,e.viewport.height),b=Ge(),c.setPixelRatio(b),c.setSize(y,x,!1),p=!0,Ze()}function B(F){L||xe();let ce=be(F);S=ce>(S?.83:.86)||ce<(S?.07:.05),Math.abs(Ge()-b)>.01&&(b=Ge(),c.setPixelRatio(b),p=!0)}function Oe(F){if(!L.rest){let ce=L.soft[ne],Re=ne;for(;Re>.95*ne&&L.soft[Re-1].every((ve,Ce)=>Math.abs(ve-ce[Ce])<(Ce>6?.01:1e-5));)Re--;L.rest=Math.max(Re/ne,.992)}return be(F)>=L.rest}function re(F,ce,Re){if(!e.source||!e.target)return;L||xe();let ve=ce??be(F);Me(ve),Re?.(u),T(ve),he(ve),c.render(l,u);let Ce=c.getContext();Ce.colorMask(!1,!1,!1,!0),Ce.clearColor(0,0,0,0),Ce.clear(Ce.COLOR_BUFFER_BIT),Ce.colorMask(!0,!0,!0,!0),c.state.reset(),c.setClearColor(0,0)}let pe=0,D=0,Q=0,Se=0,K="",se=!1,N=-1e9,ae=0;function fe(){if(se)return;se=!0;let F=[],ce=0,Re=ve=>{if(d||!f||h){se=!1;return}if(ce&&F.push(ve-ce),ce=ve,F.length<9){requestAnimationFrame(Re);return}let Ce=K;se=!1,K="",F.sort((ze,Ne)=>ze-Ne)[4]<26?(E=!1,Ce!=="close"&&(A=1),it()):N=ve,Te()&&Ze()};requestAnimationFrame(Re)}let Te=()=>V>.004||W>.004||de>.004;function Je(F){if(d=0,!f||!m||h)return;let ce=v,Re=ce?F-ce:16,ve=Math.min(64,Re||16);v=F,A||(D++,Q+=Re,Re>30&&pe++,Q>700&&D>5&&(pe>D/2&&(K||(K=b>Math.min(devicePixelRatio||1,s?1.75:2)+.01?"close":"all")),D=pe=Q=0));let Ce=e.progress,ze=15,Ne=ve/1e3,Qe=g-Ce,et=Math.exp(-ze*Ne),Ve=(Se+ze*Qe)*Ne,M=Ce+(Qe+Ve)*et;Se=(Se-ze*Ve)*et,(Math.abs(Qe)>.5||(M-Ce)*Qe<=0||Math.abs(M-Ce)<4e-4&&Math.abs(Se)<.02)&&(M=Ce,Se=0);let U=M!==g;g=M,B(g);let G=Te();G&&(Z+=ve/1e3,ee+=ve/1e3*te(be(g))/34),(U||p||G)&&((p||G||!Oe(g)||!Oe(ae))&&(p=!1,re(g),ae=g),r?.(g)),g!==e.progress||Te()&&!(K&&!se&&F-N>2e4)?d=requestAnimationFrame(Je):(v=0,D=pe=Q=0,K&&fe())}function Ze(){f&&m&&!d&&!h&&(d=requestAnimationFrame(Je))}let pt=(async()=>{l.environment=Ue.glass.envMap=$0(c,p_,.012);let F=$0(c,m_,.04,.02);await a();let ce=await new Promise((ve,Ce)=>new ts().setMeshoptDecoder(B0).parse(t,"",ve,Ce));if(h)return;ce.scene.updateMatrixWorld(!0),ce.scene.traverse(ve=>{if(!ve.isMesh)return;let Ce=[ve.name,ve.parent?.name].find(Ve=>Ve==="logo"||Ue[Ve]),{map:ze,normalMap:Ne}=ve.material;if(Ce==="logo")ve.material=Tf(R(16777215,.35,0,{map:ze}),k,"logo");else{ve.material=Ue[Ce]||Ue.trim;for(let Ve of[ze,Ne])Ve&&(Ve.anisotropy=8);ze&&(ve.material.map=ze),Ne&&(ve.material.normalMap=Ne)}(Ce==="symbols"||Ce==="stitch")&&(ve.renderOrder=1),Ce==="glass"&&(ve.renderOrder=2);let Qe=ve.geometry.attributes.position,et=Math.max(1,Math.floor(Qe.count/14));if(Qe.count>300)for(let Ve=0;Ve<Qe.count;Ve+=et)me.push(Ht(0,0,0).fromBufferAttribute(Qe,Ve).applyMatrix4(ve.matrixWorld))}),l.add(ce.scene),ce.scene.traverse(ve=>{ve.isMesh&&Object.values(j).includes(ve.material)&&X.push(ve)});let Re=new Bt({color:0});for(let[ve,Ce,ze,Ne,Qe]of[[0,.45,1.74,.92,.56],[-.64,.33,1.76,.36,.34],[.64,.33,1.76,.36,.34]]){let et=new qe(new Nt(Ne,Qe),Re);et.position.set(ve,Ce,ze),l.add(et)}for(let[ve,Ce]of[[1.3,3.9],[1.5,3.3]]){let ze=new qe(new Nt(ve,Ce),Re);ze.rotation.x=Math.PI/2,ze.position.set(0,.2,0),l.add(ze)}X.push($e),ct(),l.traverse(ve=>{let Ce=ve.material;Ce?.isMeshStandardMaterial&&(Object.values(j).includes(Ce)||ve.parent===$e)&&(Ce.envMap=F,Ce.envMapIntensity=1.45)}),await a(),it(),await c.compileAsync(l,u),!h&&(await a(!0),re(.5),re(0),m=!0,Ze())})();return pt.catch(F=>{h||o?.(F)}),{ready:pt,resize:it,wake:Ze,get shown(){return g},get place(){return L||xe(),be(g)},when(F){L||xe();let ce=0,Re=1;for(let ve=0;ve<18;ve++){let Ce=(ce+Re)/2;be(Ce)<F?ce=Ce:Re=Ce}return(ce+Re)/2},moments:tm,wind:te,laid:F=>[0,1,2,3,4].map(ce=>lt(qc[0]+.009*ce+.012,qc[1]+.0085*ce,F)),snap(F){g=F,Se=0,p=!0,Ze()},setActive(F){if(F===f){F&&Ze();return}f=F,F?(ie&&it(),p=!0,v=0,Ze()):d&&(cancelAnimationFrame(d),d=0)},release(){f||ie||(ie=!0,c.setSize(1,1,!1))},draw:re,stand(F){L||xe(),Me(F),T(F)},scene:l,camera:u,screen:$e,indoors:X,uniforms:k,stats:()=>({q:g,dpr:b,slow:A,triangles:c.info.render.triangles,calls:c.info.render.calls}),dispose(){h||(h=!0,d&&cancelAnimationFrame(d),l.traverse(F=>{F.geometry?.dispose();for(let ce of[].concat(F.material||[]))ce.map?.dispose(),ce.dispose()}),ge.dispose(),I.map.dispose(),Le.dispose(),l.environment?.dispose(),c.dispose(),c.forceContextLoss())}}}var xr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gn=(i,e,t)=>xr((i-e)/(t-e)),Cn=i=>i*i*(3-2*i),sm=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,uo=(i,e,t)=>i+(e-i)*t,Es=(i,e,t,n,s)=>Cn(gn(i,e,t))*(1-Cn(gn(i,n,s))),Vt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Ri=(i,e,t)=>new C(i,e,t);function Yc(i,e){let t=i.length,n=[],s=[],r=new Array(t).fill(0);for(let o=0;o<t-1;o++)n[o]=i[o+1]-i[o],s[o]=(e[o+1]-e[o])/n[o];for(let o=1;o<t-1;o++){if(s[o-1]*s[o]<=0)continue;let a=2*n[o]+n[o-1],c=n[o]+2*n[o-1];r[o]=(a+c)/(a/s[o-1]+c/s[o])}return o=>{if(o<=i[0])return e[0];if(o>=i[t-1])return e[t-1];let a=0;for(;o>i[a+1];)a++;let c=(o-i[a])/n[a],l=c*c,u=l*c;return(2*u-3*l+1)*e[a]+(u-2*l+c)*n[a]*r[a]+(-2*u+3*l)*e[a+1]+(u-l)*n[a]*r[a+1]}}var ra=`
  varying float vPx, vS;
  float softPoint(float size, float e) {
    float sig = max(size * 0.19, 0.42);
    e = max(size * 0.19, e);
    vPx = max(size, sig * 5.0); vS = 1.0 / (2.0 * sig * sig);
    gl_PointSize = vPx;
    return (e * e) / (sig * sig);
  }`,oa=`
  varying float vPx, vS;
  float softPointA() { vec2 d = (gl_PointCoord - 0.5) * vPx; return exp(-dot(d, d) * vS); }`,g_=i=>xr(.35+.55*Es(i,.1,.18,.28,.34)+.35*Es(i,.66,.72,.77,.8)+.5*Es(i,.48,.52,.61,.64)+.4*Cn(gn(i,.92,.98))),Kc="uniform float uOn, uBlack, uRe, uFl, uIn, uWakeR, uReach, uEdge, uJit, uNB, uSick; uniform vec2 uBad, uFrom; uniform vec3 uWake[6];",Jc=`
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
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`,v_=`
  float h31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }`;async function rm({pause:i,coarse:e}){let t=new gt;t.visible=!1;let n={uOn:{value:0},uBlack:{value:0},uRe:{value:0},uFl:{value:1},uIn:{value:1},uBad:{value:new le},uFrom:{value:new le},uSick:{value:1},uReach:{value:.97},uEdge:{value:0},uJit:{value:0},uNB:{value:e?9:11},uWakeR:{value:0},uWake:{value:Array.from({length:6},()=>Ri(0,0,0))}},s={uT:{value:0},uH:{value:400},uFog:{value:0}},r=e?9:11,o=1/r,a=.18,c=new Set;for(let D=0;D<40&&c.size<(e?4:6);D++){let Q=Math.floor(Vt(D*13.7+2)*r),Se=Math.floor(Vt(D*17.3+5)*r);Math.hypot(Q+.5-r/2,Se+.5-r/2)>1.6&&c.add(Q*r+Se)}let l=[],u=[],h=[],f=[],d=0;for(let D=0;D<r;D++)for(let Q=0;Q<r;Q++){let Se=-.5+D*o+o*a/2,K=-.5+Q*o+o*a/2,se=o*(1-a);if(c.has(D*r+Q)){for(let Te=0;Te<26;Te++){let Je=d++,Ze=Se+Vt(Je*2.9)*se,pt=K+Vt(Je*3.7)*se;Math.abs(Ze-(Se+se/2))<se*.06||f.push([Ze,pt,.0035+Vt(Je*4.1)*.003])}continue}let N=Vt(D*31+Q*7),ae=N<.3?2:N<.75?3:4,fe=se/ae;for(let Te=0;Te<ae;Te++)for(let Je=0;Je<ae;Je++){let Ze=d++,pt=Vt(Ze*3.3+1);if(pt<.06)continue;let F=Se+(Te+.5)*fe,ce=K+(Je+.5)*fe,Re=Math.hypot(F,ce),ve=(.012+Math.pow(Vt(Ze*5.1),2.2)*.07)*(1.25-Re*.9),Ce=fe*(.72+Vt(Ze*7.7)*.18),ze=fe*(.72+Vt(Ze*9.1)*.18);l.push({x:F,z:ce,w:Ce,d:ze,h:ve,r:pt,k:Ze})}}let g=l.reduce((D,Q,Se)=>Math.hypot(Q.x-.06,Q.z+.04)<Math.hypot(l[D].x-.06,l[D].z+.04)?Se:D,0);l[g].h=.085,n.uBad.value.set(l[g].x,l[g].z),n.uFrom.value.copy(n.uBad.value),l.forEach(D=>{let Q=D.k;if(D.h>.04&&Vt(Q*11.3)>.35){let K=.55+Vt(Q*12.1)*.2,se=D.h*(.25+Vt(Q*12.9)*.2);u.push({x:D.x,z:D.z,w:D.w*K,d:D.d*K,y:D.h,h:se,r:Vt(Q*13.3)}),D.h>.06&&Vt(Q*14.1)>.5&&u.push({x:D.x,z:D.z,w:D.w*K*.6,d:D.d*K*.6,y:D.h+se,h:se*.6,r:Vt(Q*14.7)}),D.h>.065&&h.push({x:D.x,z:D.z,w:.0012,d:.0012,y:D.h+se,h:.03,spire:1})}let Se=1+Math.floor(Vt(Q*15.1)*3);for(let K=0;K<Se;K++){let se=D.w*(.15+Vt(Q*16+K)*.2),N=D.d*(.15+Vt(Q*17+K)*.2);h.push({x:D.x+(Vt(Q*18+K)-.5)*(D.w-se)*.8,z:D.z+(Vt(Q*19+K)-.5)*(D.d-N)*.8,w:se,d:N,y:D.h,h:.002+Vt(Q*20+K)*.003})}});let v=new dn(1,1,1);v.translate(0,.5,0),v.deleteAttribute("uv");let m={...n,...s,uForm:{value:0}},p=new _t({uniforms:m,vertexShader:`attribute vec4 aB; attribute vec4 aY; uniform float uForm;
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
      }`,fragmentShader:`${Kc} ${Jc}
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
      }`}),y=new Et,x=new kn,b=new ai;function A(D,Q,Se,K){let se=v.clone(),N=new Float32Array(D.length*4),ae=new Float32Array(D.length*4);D.forEach((Te,Je)=>{N.set(Q(Te,Je),Je*4),ae.set(Se(Te,Je),Je*4)}),se.setAttribute("aB",new qi(N,4)),se.setAttribute("aY",new qi(ae,4));let fe=new Oi(se,p,D.length);return fe.frustumCulled=!1,D.forEach((Te,Je)=>fe.setMatrixAt(Je,K(Te))),t.add(fe),fe}let E=D=>D<.45?0:D<.75?1:2;if(A(l,(D,Q)=>[D.x,D.z,D.r,E(Vt(D.k*21.7))],D=>[0,0,0,.28+Vt(D.k*22.3)*.3],D=>y.compose(Ri(D.x,0,D.z),x.identity(),Ri(D.w,D.h,D.d))),A(u,D=>[D.x,D.z,D.r,E(Vt(D.r*99))],D=>[D.y,0,0,.3+D.r*.3],D=>y.compose(Ri(D.x,D.y,D.z),x.identity(),Ri(D.w,D.h,D.d))),A(h,D=>[D.x,D.z,Vt(D.x*77+D.z*31),0],D=>[D.y,D.spire?2:1,0,0],D=>y.compose(Ri(D.x,D.y,D.z),x.identity(),Ri(D.w,D.h,D.d))),await i(),f.length){let D=new pc(1,1);D.deleteAttribute("uv");let Q=new Oi(D,new _t({uniforms:{...n,uForm:m.uForm},vertexShader:`uniform float uForm; varying vec3 vWP; varying vec3 vN;
        void main() { vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); wp.y *= smoothstep(0.3, 0.9, uForm); vWP = wp.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`${Kc} ${Jc} varying vec3 vWP; varying vec3 vN;
        void main() { vec3 n = normalize(vN); float L = cityLight(vWP.xz);
          vec3 c = vec3(0.016, 0.03, 0.02) * (0.6 + 0.4 * n.y) + vec3(0.9, 0.6, 0.3) * L * 0.05 * max(-n.y + 0.4, 0.0) + vec3(0.02, 0.05, 0.03) * hash3(floor(vWP * 3000.0)) * (0.06 + 0.44 * min(L, 1.0));
          gl_FragColor = vec4(c * uIn, 1.0); }`}),f.length);f.forEach(([Se,K,se],N)=>Q.setMatrixAt(N,y.compose(Ri(Se,se*1.1,K),x.identity(),Ri(se,se*.9,se)))),Q.frustumCulled=!1,t.add(Q)}let S=[...c].map(D=>new le(Math.floor(D/r),D%r));for(;S.length<6;)S.push(new le(-9,-9));let R={...n,...s,uChip:{value:0},uPads:{value:0},uParks:{value:S}},w=new qe(new Nt(1.34,1.34),new _t({uniforms:R,vertexShader:"varying vec3 vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${Kc} ${Jc}
      uniform float uT, uFog, uChip, uPads; uniform vec2 uParks[6]; varying vec3 vWP;
      void main() {
        vec2 p = vWP.xz; float L = max(cityLight(p), 0.8 * wakeAt(p));   // (and the street lamps under them)
        vec2 q = (p + 0.5) * ${r}.0, g = fract(q), gw = fwidth(q), id = floor(q);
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
      }`}));w.rotation.x=-Math.PI/2,t.add(w);let _=new qe(new dn(1.34,.04,1.34),new Bt({color:460811}));_.position.y=-.0202,t.add(_);let I=.6369,k={uA:{value:0}},O=new qe(new Nt(I*2*.92,I*2*.92),new _t({uniforms:k,transparent:!0,depthTest:!1,depthWrite:!1,blending:cn,vertexShader:"varying vec2 vD; void main(){ vD = position.xy / "+I.toFixed(4)+"; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec2 vD;
      void main() {
        vec2 d = vD, a = abs(d); float m = max(a.x, a.y);
        float pads = step(0.82, m) * step(m, 0.97) * step(0.45, fract((a.x > a.y ? d.y : d.x) * 9.0));
        vec2 g = fract(d * 5.5);
        float blocks = step(m, 0.74) * step(0.12, g.x) * step(g.x, 0.88) * step(0.12, g.y) * step(g.y, 0.88);
        float lit = fract(sin(dot(floor(d * 22.0), vec2(41.3, 17.7))) * 9137.0);
        vec3 c = vec3(1.0, 0.72, 0.36) * (0.045 + pads * 0.9 + blocks * step(0.86, lit) * 0.9) + vec3(0.32, 0.66, 1.0) * blocks * 0.06;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));O.rotation.x=-Math.PI/2,O.position.y=.002,O.renderOrder=9,t.add(O);let X=!1,V=D=>{X=D},W=e?500:1e3;{let D=new Float32Array(W*4);for(let K=0;K<W;K++)D.set([Math.floor(Vt(K*1.7)*(r-1))+1,Vt(K*2.3)<.5?0:1,Vt(K*3.1),(.3+Vt(K*4.7))*(Vt(K*5.9)<.5?-1:1)],K*4);let Q=new Rt;Q.setAttribute("position",new yt(new Float32Array(W*3),3)),Q.setAttribute("aC",new yt(D,4));let Se=new On(Q,new _t({uniforms:{...n,...s},transparent:!0,depthWrite:!1,blending:cn,vertexShader:`attribute vec4 aC; uniform float uT, uH; ${Kc} varying float vA; varying vec3 vC; ${Jc} ${ra}
        void main() {
          float along = fract(aC.z + uT * aC.w * 0.04) - 0.5, lane = -0.5 + aC.x / ${r}.0 + (aC.w > 0.0 ? 0.004 : -0.004);
          vec3 p = aC.y < 0.5 ? vec3(along, 0.002, lane) : vec3(lane, 0.002, along);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          // cars fade in and out at the city's edge, rather than jumping from one side to the other
          vA = uIn * cityLight(p.xz) * (1.0 - smoothstep(0.46, 0.5, abs(along))); vC = aC.w > 0.0 ? vec3(1.0, 0.88, 0.66) : vec3(1.0, 0.2, 0.12);
          vA *= softPoint(min(0.0035 * projectionMatrix[1][1] * uH / -mv.z, 6.0), 0.42);
        }`,fragmentShader:`varying float vA; varying vec3 vC; ${oa} void main(){ float a = vA * softPointA(); if (a < 0.004) discard; gl_FragColor = vec4(vC * a * 1.4, 1.0); }`}));Se.frustumCulled=!1,t.add(Se)}let de=e?8e3:14e3,Z={uK:{value:0},uA:{value:1},uH:s.uH},ee=(()=>{let D=new Float32Array(de*3),Q=new Float32Array(de*3),Se=new Float32Array(de);for(let N=0;N<de;N++){let ae=l[N%l.length],fe=Math.floor(Vt(N*2.1)*4),Te=Vt(N*2.7)-.5;D.set([ae.x+(fe===0?ae.w/2:fe===1?-ae.w/2:Te*ae.w),Vt(N*1.9)*ae.h,ae.z+(fe===2?ae.d/2:fe===3?-ae.d/2:Te*ae.d)],N*3);let Je=Vt(N*3.3)*Math.PI*2,Ze=Math.sqrt(Vt(N*4.4))*.75;Q.set([Math.cos(Je)*Ze,.42+(Vt(N*5.5)-.5)*.12*(1-Ze),Math.sin(Je)*Ze],N*3),Se[N]=Math.hypot(ae.x,ae.z)/.72*.7+Vt(N*6.6)*.3}let K=new Rt;K.setAttribute("position",new yt(D,3)),K.setAttribute("aFrom",new yt(Q,3)),K.setAttribute("aR",new yt(Se,1));let se=new On(K,new _t({uniforms:Z,transparent:!0,depthWrite:!1,blending:cn,vertexShader:`attribute vec3 aFrom; attribute float aR; uniform float uK, uA, uH; varying float vA; ${ra}
        void main() {
          float k = clamp(uK * 1.8 - aR * 0.8, 0.0, 1.0); float e = 1.0 - (1.0 - k) * (1.0 - k) * (1.0 - k);
          vec3 p = mix(aFrom, position, e); p.y += sin(e * 3.14159) * 0.04;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vA = uA * (0.3 + 0.7 * (1.0 - e)) * (1.0 - smoothstep(0.85, 1.0, k) * 0.8);
          vA *= softPoint(min(0.0032 * projectionMatrix[1][1] * uH / -mv.z, 5.0), 0.42);
        }`,fragmentShader:`varying float vA; ${oa} void main(){ float a = vA * softPointA(); if (a < 0.003) discard; gl_FragColor = vec4(vec3(1.0, 0.84, 0.6) * a, 1.0); }`}));return se.frustumCulled=!1,t.add(se),se})();await i();let te=2.2,Ae=1,Ue=.8,je=-.11-Ue,j=1,ue=.95,ke=.66,_e=-.3,He=j+ue*.78,Fe=D=>D<j-.15?ke:ke*Math.sqrt(Math.max(0,1-((D-j+.15)/(He-j+.15))**2)),Xe=D=>_e+.24*(D/ke)**2,dt=(D,Q,Se)=>{if(Se<je+Ue*.2)return[0,0];let K=Q>He?-1:Math.min(Fe(Q)-Math.abs(D),Q-Xe(D)),se=Cn(xr(K/.1+.5)),N=(K+.03)/.028,ae=Math.exp(-N*N)*(Q<He-.1?1:0);return[se,ae]},ne=(D,Q)=>{let Se=1,K=0;if(D>j){let fe=Math.min(1,(D-j)/ue);Se=Math.sqrt(Math.max(0,1-fe*fe)),K=fe}let se=Math.exp(-(((D+2)/.45)**2)),N=1-.06*Cn(gn(D,-2.4,1.6))+.03*se,ae=Math.sin(Q)<0?1+.12*Math.exp(-((D-.6)**2)*1.2):1;return[Ae*N*Se*Math.cos(Q),je+Ue*N*Se*Math.sin(Q)*ae,D,Se]},me={uLite:{value:0},uK:{value:0},uGlow:{value:0},uDim:{value:0},uT:s.uT},L=new gt;L.scale.setScalar(te),t.add(L);let Ye=(_e+He)/2-.12;L.position.set(0,-.0402+.035*te,-Ye*te);{let D=e?140:220,Q=e?96:150,Se=[],K=[],se=[],N=performance.now(),ae=()=>new Promise(Je=>requestAnimationFrame(()=>setTimeout(()=>{N=performance.now(),Je()},0)));for(let Je=0;Je<=D;Je++){performance.now()-N>10&&await ae();let Ze=Je/D,pt=uo(-5.4,j+ue*.99999,1-Math.pow(1-Ze,1.7));for(let F=0;F<=Q;F++){let ce=F/Q*Math.PI*2,[Re,ve,Ce,ze]=ne(pt,ce),[Ne,Qe]=dt(Re,Ce,ve),et=Math.max(.05,Fe(Ce)),Ve=(.022+.055*Math.max(0,1-(Re/et)**2))*Ne*Math.min(1,ze*2.5)+.014*Qe,M=Re/(Ae*Ae),U=(ve-je)/(Ue*Ue),G=Math.hypot(M,U)||1;Se.push(Re+M/G*Ve,ve+U/G*Ve,Ce),K.push(Re,ve,Ce)}}for(let Je=0;Je<D;Je++)for(let Ze=0;Ze<Q;Ze++){let pt=Je*(Q+1)+Ze,F=pt+Q+1;se.push(pt,pt+1,F,F,pt+1,F+1)}await ae();let fe=new Rt;fe.setAttribute("position",new xt(Se,3)),fe.setAttribute("aNail",new xt(K,3)),fe.setIndex(se),fe.computeVertexNormals(),await ae();let Te=new qe(fe,new _t({uniforms:me,vertexShader:`attribute vec3 aNail; varying vec3 vWP; varying vec3 vN; varying vec3 vL; varying vec3 vNail;
        void main(){ vL = position; vNail = aNail; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uK, uGlow, uDim, uT, uLite; varying vec3 vWP; varying vec3 vN; varying vec3 vL; varying vec3 vNail;
        // the nail's outline, worked out per pixel (the mesh alone left it saw-toothed): x inside it, y the fold round it
        vec2 nailAt(vec3 p) {
          float t = max(0.0, (p.z - ${(j-.15).toFixed(3)}) / ${(He-j+.15).toFixed(4)});
          float hw = ${ke.toFixed(2)} * sqrt(max(0.0, 1.0 - t * t)), cx = p.x / ${ke.toFixed(2)};
          float inside = min(hw - abs(p.x), p.z - (${_e.toFixed(2)} + 0.24 * cx * cx));
          inside = mix(inside, -1.0, step(${He.toFixed(4)}, p.z));
          float up = smoothstep(${(je+Ue*.16).toFixed(4)}, ${(je+Ue*.24).toFixed(4)}, p.y);
          float w = max(0.02, fwidth(p.x) + fwidth(p.z)), fz = (inside + 0.03) / 0.028;
          return vec2(smoothstep(-w, w, inside), exp(-fz * fz) * (1.0 - smoothstep(${(He-.2).toFixed(3)}, ${(He-.05).toFixed(3)}, p.z))) * up;
        }
        ${v_}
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
          float free = smoothstep(${(He-.24).toFixed(3)}, ${(He-.14).toFixed(3)}, vL.z);
          float moon = (1.0 - smoothstep(0.26, 0.32, length(vec2(vL.x / ${ke.toFixed(2)}, (vL.z - ${_e.toFixed(2)}) * 2.6)))) * (1.0 - free);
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
        }`}));Te.frustumCulled=!1,L.add(Te)}await i();let xe=0,be={on:!1,t:0,k:0,q0:0,black:1},Me=Yc([0,.3,1.3,1.9,2.5],[.845,.855,.885,.905,.93]),rt=Yc([0,.55,1.6,2.3],[.845,.857,.859,.88]),Be=(D,Q)=>D+Math.max(0,Q(be.t)-D)*be.k;function P(D,Q){be.on&&D<.765&&(be.on=!1),be.on?(be.t+=Q,be.k=1):be.k=Math.max(0,be.k-Q/.6)}let T=D=>Math.max(Cn(xr(be.t/3.4)),Cn(gn(D,be.q0,.965))),Y=Yc([.728,.735,.741,.747,.753,.758,.764],[1,.3,.95,.12,.75,.6,0]);function H(D,Q){let Se=Be(D,Me);if(s.uT.value=Q,ee.visible=!1,m.uForm.value=gn(Se,0,.2),n.uOn.value=X?.3+.7*gn(Se,0,.2):gn(Se,.04,.26),n.uIn.value=X?Cn(gn(Se,0,.075)):1,k.uA.value=X?1-Cn(gn(Se,.03,.115)):0,O.visible=k.uA.value>.002,R.uPads.value=X?1-Cn(gn(Se,.03,.16)):0,n.uSick.value=Se<.8?Y(Se):Cn(gn(Se,.88,.892)),n.uBlack.value=gn(Se,.768,.83)**1.35*(1-sm(gn(Se,.855,.885))),n.uRe.value=sm(gn(Se,.905,.98)),be.k>0){let K=T(D);n.uRe.value=K*Cn(be.k),n.uEdge.value=be.k*(1-Cn(gn(K,.75,1))),n.uBlack.value=be.on?be.black*(K<1?1:0):gn(D,.768,.83)**1.35}else n.uJit.value&&(n.uJit.value=0,n.uEdge.value=0,n.uReach.value=.97,n.uFrom.value.copy(n.uBad.value));n.uFl.value=1-.3*Es(Se,.76,.766,.768,.782),R.uChip.value=Es(Se,.44,.52,.6,.66),me.uK.value=Cn(gn(Se,.335,.43))*(1-Cn(gn(Se,.62,.68))),me.uGlow.value=n.uOn.value,me.uDim.value=Es(Se,.46,.55,.62,.68),L.visible=me.uK.value>.001,xe=1.6*Es(Se,.08,.16,.27,.33)+.5*Es(Se,.66,.72,.86,.95)}let $=[[0,.85,.95,Math.log(1.75),0,0,0],[.1,.72,.42,Math.log(.78),.03,.01,-.03],[.2,.32,.12,Math.log(.45),0,.03,-.1],[.27,.18,.2,Math.log(.5),0,.02,-.08],[.4,.5,.92,Math.log(13.5),0,-1.1,-1.9],[.47,.45,1,Math.log(11),0,-.9,-1.4],[.55,.3,1.32,Math.log(2.3),0,0,0],[.64,.42,1.25,Math.log(2.1),0,0,0],[.71,.9,.62,Math.log(.95),.03,0,-.02],[.8,.95,.68,Math.log(.62),.05,.01,-.03],[.9,1,.7,Math.log(.64),.05,.01,-.03],[1,1.1,.78,Math.log(.92),0,0,0],[1.14,1.32,1,Math.log(1.55),0,0,0]],q=[1,2,3,4,5,6].map(D=>Yc($.map(Q=>Q[0]),$.map(Q=>Q[D]))),ge=Ri(0,0,0);function Le(D,Q,Se,K){be.k>0&&(D+=.1*Cn(xr(be.t/3.9))*Cn(be.k)*(1-gn(D,.85,1)));let se=Math.max(1,1.25/Math.max(.3,K)*Math.tan(ui.degToRad(17))/Math.tan(ui.degToRad(Se)/2));s.uFog.value=xe/uo(1,se,.85);let N=q[2](D)+Math.log(uo(1,se,.85));ge.set(q[3](D),q[4](D),q[5](D));let ae=q[0](D),fe=q[1](D);if(X&&D<.14){let Je=1-Cn(gn(D,0,.14)),Ze=.84*I/Math.tan(ui.degToRad(Se)/2)+.002;N=uo(N,Math.log(Ze),Je),ae=uo(ae,0,Je),fe=uo(fe,1.5607,Je),ge.multiplyScalar(1-Je)}let Te=Math.exp(N);Q.position.set(Math.sin(ae)*Math.cos(fe),Math.sin(fe),Math.cos(ae)*Math.cos(fe)).multiplyScalar(Te).add(ge),Q.up.set(0,1,0),Q.lookAt(ge),Q.near=Math.max(.002,Te*.01),Q.far=Te*40+10}let ye=n.uWake.value,Ee=new Qi,he=new Nn(Ri(0,1,0),-.045),oe=Ri(0,0,0),$e=0,ct=D=>D>.829&&D<.872;function ie(D,Q,Se,K,se,N){let ae=-1;if(P(D,N),se&&Se&&!be.on&&be.k===0&&ct(D)){Ee.setFromCamera(Se,Q);let fe=n.uFrom.value;fe.copy(n.uBad.value),Ee.ray.intersectPlane(he,oe)&&fe.set(xr(oe.x,-.46,.46),xr(oe.z,-.46,.46)),n.uReach.value=Math.hypot(.5+Math.abs(fe.x),.5+Math.abs(fe.y))+.13,n.uJit.value=1,Object.assign(be,{on:!0,t:0,k:1,q0:D,black:n.uBlack.value})}if(Se&&!be.on&&n.uBlack.value>.98&&(Ee.setFromCamera(Se,Q),Ee.ray.intersectPlane(he,oe))){let fe=K*2*oe.distanceTo(Q.position)*Math.tan(ui.degToRad(Q.fov)/2);n.uWakeR.value=fe,Math.hypot(ye[$e].x-oe.x,ye[$e].y-oe.z)>fe*.45&&($e=ye.reduce((Te,Je,Ze)=>Je.z<ye[Te].z?Ze:Te,0),ye[$e].set(oe.x,oe.z,0)),ae=$e}ye.forEach((fe,Te)=>{fe.z=Te===ae?Math.min(1,fe.z+N/.45):Math.max(0,fe.z-N/3.6)})}function we(D){s.uH.value=D}let Ge=D=>Es(D,.845,.855,.885,.895),it=D=>Ge(D)*(1-be.k),B=D=>Ge(Be(D,Me)),Oe=D=>Be(D,rt);function re(){t.traverse(D=>{D.visible=!0}),me.uK.value=1}return{group:t,update:H,cameraAt:Le,setLite:D=>{me.uLite.value=D},wake:ie,setSize:we,setFromDie:V,canUndo:ct,tintAt:it,iconAt:B,wordsAt:Oe,brightAt:g_,showAll:re}}var x_=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,b_=`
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
  }`,y_=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,w_=`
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
  }`,__=`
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
  }`,M_=`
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
  }`,aa=(i,e)=>new _t({vertexShader:x_,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function Zc(i){let e=E=>new an(4,4,{type:Bn,depthBuffer:E}),t=new Map,n=[4,4],s=E=>{if(!t.has(E)){let S=e(!0);S.samples=E,S.setSize(n[0],n[1]),t.set(E,S)}return t.get(E)},r=s(0),o=[e(!1),e(!1)],a=[e(!1),e(!1)],c=new an(4,4,{depthBuffer:!1}),l=aa(b_,{tDiffuse:{value:r.texture},uTexel:{value:new le},uThreshold:{value:1}}),u=aa(y_,{tDiffuse:{value:null},uTexel:{value:new le}}),h=aa(w_,{tDiffuse:{value:null},uDir:{value:new le}}),f=aa(__,{tDiffuse:{value:r.texture},tNear:{value:o[0].texture},tFar:{value:a[0].texture},uNear:{value:0},uFar:{value:0},uRew:{value:0},uVig:{value:0},uT:{value:0}});f.defines={ACES_FILMIC_TONE_MAPPING:""},Ot.getTransfer(i.outputColorSpace)===Yt&&(f.defines.SRGB_TRANSFER="");let d=aa(M_,{tDiffuse:{value:c.texture},uTexel:{value:new le}}),g=new Gs(l),v=!0,m=!0,p=0,y=()=>{let[E,S]=v?n:[4,4];(c.width!==E||c.height!==S)&&c.setSize(E,S)},x=(E,S)=>{g.material=E,i.setRenderTarget(S),g.render(i)},b=([E,S])=>{h.uniforms.uDir.value.set(1/E.width,0),h.uniforms.tDiffuse.value=E.texture,x(h,S),h.uniforms.uDir.value.set(0,1/E.height),h.uniforms.tDiffuse.value=S.texture,x(h,E)},A=f.uniforms;return{uniforms:A,setGlow(E,S,R){l.uniforms.uThreshold.value=R;let w=_=>_+(1.2-2*_)*S;A.uNear.value=E*(w(1)+w(.8)),A.uFar.value=E*(w(.6)+w(.4)+w(.2)),m=E>.001},render(E,S){i.setRenderTarget(r),i.render(E,S),m?(l.uniforms.uTexel.value.set(1/r.width,1/r.height),x(l,o[0]),b(o),u.uniforms.tDiffuse.value=o[0].texture,u.uniforms.uTexel.value.set(1/o[0].width,1/o[0].height),x(u,a[0]),b(a),b(a)):A.uNear.value=A.uFar.value=0,x(f,v?c:null),v&&x(d,null)},setSize(E,S,R){let w=Math.max(1,Math.round(E*R)),_=Math.max(1,Math.round(S*R));n=[w,_],t.forEach(I=>I.setSize(w,_)),o.forEach(I=>I.setSize(Math.max(2,Math.round(w/4)),Math.max(2,Math.round(_/4)))),a.forEach(I=>I.setSize(Math.max(2,Math.round(w/16)),Math.max(2,Math.round(_/16)))),v=p===0,y(),d.uniforms.uTexel.value.set(1/w,1/_)},programs:()=>[[l,!1],[u,!1],[h,!1],[f,!1],[f,!0],[d,!0]],setSamples(E){if(E===p)return;let S=p,R=t.get(S);p=E,r=s(E),l.uniforms.tDiffuse.value=f.uniforms.tDiffuse.value=r.texture,v=p===0,y(),R&&(t.delete(S),R.dispose())},dispose(){t.forEach(E=>E.dispose()),t.clear(),[...o,...a,c].forEach(E=>E.dispose()),[l,u,h,f,d].forEach(E=>E.dispose()),g.dispose()}}}var Ys=class extends mn{constructor(){super();let e=new dn;e.deleteAttribute("uv");let t=new Sn({side:sn}),n=new Sn,s=new Si(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new qe(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new qe(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new qe(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new qe(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new qe(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new qe(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new qe(e,ho(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new qe(e,ho(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new qe(e,ho(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new qe(e,ho(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new qe(e,ho(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new qe(e,ho(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ho(i){let e=new Bt;return e.color.setScalar(i),e}var Rf=new WeakMap;function fo(i){if(Rf.has(i))return Rf.get(i);let e=E_(i);return Rf.set(i,e),e}function E_(i){let e=new DataView(i),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),s=n.extensions&&n.extensions.RM_packed;if(!s)return i;let r=28+t,o=new Uint8Array(i,r+n.bufferViews[s.view].byteOffset,n.bufferViews[s.view].byteLength),a=s.vertices,c=s.triangles,l=0,u=te=>{let Ae=o.subarray(l,l+te);return l+=te,Ae},h=u(c),f=u(s.refs),d=u(s.refs),g=s.widths.map(te=>Array.from({length:te},()=>u(a))),v=new Uint16Array(c*3),m=s.widths.map(()=>new Int32Array(a)),p=0,y=0;for(let te=0;te<c;te++){let Ae=h[te],Ue=Ae!==255,je=te*3,j=-1;if(Ue){let ue=(te-1-Math.floor(Ae/3))*3,ke=Ae%3;v[je]=v[ue+(ke+1)%3],v[je+1]=v[ue+ke],j=v[ue+(ke+2)%3]}for(let ue=Ue?2:0;ue<3;ue++){let ke=f[y]|d[y]<<8;if(y++,ke){v[je+ue]=p-ke;continue}let _e=ue>=1?v[je]:p-1,He=ue===2?v[je+1]:-1;for(let Fe=0;Fe<7;Fe++){let Xe=m[Fe],dt=g[Fe],ne=dt[0][p]|dt[1][p]<<8;dt.length>2&&(ne|=dt[2][p]<<16);let me=ne&1?-(ne+1>>1):ne>>1,L=_e<0?0:He<0?Xe[_e]:Ue&&Fe!==3&&Fe!==4?Xe[_e]+Xe[He]-Xe[j]:Xe[_e]+Xe[He]>>1;Xe[p]=L+me}v[je+ue]=p++}}let x=n.images.map(te=>n.bufferViews[te.bufferView]),b=te=>te+3&-4,A=[a*12,a*12,a*8,c*6,...x.map(te=>te.byteLength)],E=0,S=A.map(te=>{let Ae={buffer:0,byteOffset:E,byteLength:te};return E+=b(te),Ae}),R={...n,bufferViews:S,buffers:[{byteLength:E}],images:n.images.map((te,Ae)=>({...te,bufferView:4+Ae})),accessors:[{bufferView:0,componentType:5126,count:a,type:"VEC3",min:s.min,max:s.max},{bufferView:1,componentType:5126,count:a,type:"VEC3"},{bufferView:2,componentType:5126,count:a,type:"VEC2"},{bufferView:3,componentType:5123,count:c*3,type:"SCALAR"}],meshes:[{...n.meshes[0],primitives:[{...n.meshes[0].primitives[0],attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3}]}]};delete R.extensions,delete R.extensionsUsed,delete R.extensionsRequired;let w=new TextEncoder().encode(JSON.stringify(R)),_=b(w.length),I=new ArrayBuffer(28+_+E),k=new DataView(I),O=28+_;new Uint8Array(I,20,_).fill(32),new Uint8Array(I,20).set(w),[1179937895,2,I.byteLength,_,1313821514].forEach((te,Ae)=>k.setUint32(Ae*4,te,!0)),k.setUint32(20+_,E,!0),k.setUint32(24+_,5130562,!0);let X=new Float32Array(I,O+S[0].byteOffset,a*3),V=new Float32Array(I,O+S[1].byteOffset,a*3),W=new Float32Array(I,O+S[2].byteOffset,a*2),de=s.size/(2**s.bits.p-1),Z=2/(2**s.bits.n-1),ee=1/(2**s.bits.u-1);for(let te=0;te<a;te++){X[te*3]=s.lo[0]+m[0][te]*de,X[te*3+1]=s.lo[1]+m[1][te]*de,X[te*3+2]=s.lo[2]+m[2][te]*de;let Ae=m[3][te]*Z-1,Ue=m[4][te]*Z-1,je=1-Math.abs(Ae)-Math.abs(Ue);if(je<0){let ue=(1-Math.abs(Ue))*(Ae>=0?1:-1);Ue=(1-Math.abs(Ae))*(Ue>=0?1:-1),Ae=ue}let j=Math.hypot(Ae,Ue,je)||1;V[te*3]=Ae/j,V[te*3+1]=Ue/j,V[te*3+2]=je/j,W[te*2]=m[5][te]*ee,W[te*2+1]=m[6][te]*ee}return new Uint16Array(I,O+S[3].byteOffset,c*3).set(v),x.forEach((te,Ae)=>new Uint8Array(I,O+S[4+Ae].byteOffset,te.byteLength).set(new Uint8Array(i,r+te.byteOffset,te.byteLength))),I}var om=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),$n=(i,e,t)=>om((i-e)/(t-e)),mi=i=>i*i*(3-2*i),po=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,gi=(i,e,t)=>i+(e-i)*t,mo=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Mt=(i,e,t)=>new C(i,e,t),Hi="vec3(0.32, 0.66, 1.0)",Qc="vec3(1.0, 0.72, 0.36)",am=`
  uniform float uA, uScan, uT;
  uniform vec3 uScanAx;
  varying vec3 vN, vW;
  // > 0 once the scan has passed (revealed), with a soft edge
  float scanned() { return smoothstep(-0.006, 0.006, uScan - dot(vW, uScanAx)); }
  // the scan's own line of light, where it is now
  float scanLine() { return exp(-abs(uScan - dot(vW, uScanAx)) * 160.0); }`,S_=`
  varying vec3 vN, vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;function go({color:i=Hi,fill:e=.05,rim:t=.9,power:n=2.4,extra:s="",uniforms:r={}}){return new _t({uniforms:r,vertexShader:S_,fragmentShader:`${am}
      ${s.includes("uniform"),""}
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
        float f = pow(1.0 - abs(dot(n, v)), ${n.toFixed(2)});
        float s = scanned();
        // faint horizontal scan rows, like a real X-ray screen
        float rows = 0.86 + 0.14 * sin(vW.y * 2400.0);
        vec3 c = ${i} * (${e.toFixed(3)} + ${t.toFixed(3)} * f) * rows;
        ${s}
        c *= s * uA;
        c += ${Hi} * scanLine() * 0.6 * uA * (0.3 + f);
        gl_FragColor = vec4(c, 1.0);
      }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:cn,side:jt})}async function cm({quest:i,renderer:e,pause:t,coarse:n}){let s=new gt,r={uA:{value:0},uScan:{value:-1},uT:{value:0},uScanAx:{value:Mt(1,.18,.1).normalize()}},o=fo(i);await t();let a=await new Promise((ie,we)=>new ts().parse(o,"",Ge=>ie(Ge.scene),we));await t(),a.updateMatrixWorld(!0);let c=[];a.traverse(ie=>{ie.isMesh&&c.push(ie)});let l=new hn().setFromObject(a),u=l.getCenter(Mt(0,0,0));a.position.sub(u),a.updateMatrixWorld(!0),l.translate(u.clone().negate());let h=l.getSize(Mt(0,0,0)),f=-1e9;for(let ie of c){let we=ie.geometry.attributes.position;for(let Ge=0;Ge<we.count;Ge+=7)f=Math.max(f,Mt(0,0,0).fromBufferAttribute(we,Ge).applyMatrix4(ie.matrixWorld).z)}let d=new hn;for(let ie of c){let we=ie.geometry.attributes.position;for(let Ge=0;Ge<we.count;Ge+=3){let it=Mt(0,0,0).fromBufferAttribute(we,Ge).applyMatrix4(ie.matrixWorld);it.z>f-.075&&d.expandByPoint(it)}}let g=d.getCenter(Mt(0,0,0)),v=d.getSize(Mt(0,0,0));await t();let m=(ie=0)=>({value:ie}),p={...r,uA:m()},y={...r,uA:m()},x={...r,uA:m()},b=go({color:Hi,fill:0,rim:.22,power:3.2,uniforms:p}),A=new gt;for(let ie of c){let we=ie.geometry.clone();we.applyMatrix4(ie.matrixWorld),we.attributes.normal||we.computeVertexNormals(),A.add(new qe(we,b))}A.renderOrder=1,s.add(A),await t(!0);let E=await Ic(e,new Ys,.04);await t();let S=new Set;for(let ie of c){let we=ie.material;S.has(we)||(S.add(we),we.envMap=E,we.envMapIntensity=.12,we.roughness!==void 0&&(we.roughness=Math.max(we.roughness,.42)),we.onBeforeCompile=Ge=>{Ge.uniforms.uScan=r.uScan,Ge.uniforms.uScanAx=r.uScanAx,Ge.vertexShader=Ge.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Ge.fragmentShader=Ge.fragmentShader.replace("void main() {",`uniform float uScan; uniform vec3 uScanAx; varying vec3 vScW;
        void main() {
          float scS = (uScan - dot(vScW, uScanAx)) / 0.008;
          float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (grain < clamp(scS * 0.5 + 0.5, 0.0, 1.0)) discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          gl_FragColor.rgb += ${Hi} * 0.9 * exp(-abs(scS) * 0.6);`)},we.customProgramCacheKey=()=>"now-xray-solid")}s.add(a);let R=.42,w=ie=>ie.applyAxisAngle(Mt(0,1,0),-R),_=new gt;s.add(_);let I=new zs(16773602,1.15,4,.55,1,1.4);I.position.copy(w(Mt(Math.sin(-.62)*.85,.55,Math.cos(-.62)*.85))),I.target.position.set(0,-.02,0),_.add(I,I.target);for(let[ie,we,Ge]of[[16777215,Mt(.05,.62,.42),.09],[14411519,Mt(-.55,.25,-.45),.26],[14411519,Mt(.55,.25,-.45),.26]]){let it=new qn(ie,Ge);it.position.copy(w(we)),it.target.position.set(0,.02,0),_.add(it,it.target)}_.add(new Zi(14673648,1446927,.04)),await t(!0);let k=g.y-.022,O=new Qi,X=[];for(let ie of[-.032,.032])O.set(Mt(g.x+ie,k,-1),Mt(0,0,1)),X.push(O.intersectObjects(c,!1).map(we=>we.point).filter(we=>we.z>d.min.z-.03)[0]||Mt(g.x+ie,k,d.min.z+.01)),await t();let V={uK:{value:1},uT:r.uT,uScan:r.uScan,uScanAx:r.uScanAx},W=new _t({uniforms:V,vertexShader:"varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uK, uT, uScan; uniform vec3 uScanAx; varying vec2 vUv; varying vec3 vW;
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
      }`}),de=new gt;s.add(de);for(let ie of X){let we=new qe(new ps(.02,64),W);we.position.copy(ie).add(Mt(0,0,-.004)),we.rotation.y=Math.PI,de.add(we)}await t();let Z=v.x,ee=v.y,te=f-.016,Ae=new gt;Ae.renderOrder=2,Ae.position.set(g.x,g.y,0),s.add(Ae);let Ue=g.x,je=g.y,j=(ie,we,Ge,it,B,Oe=0,re=0,pe=0)=>{let D=new qe(ie,we);return D.position.set(Ge,it,B),D.rotation.set(Oe,re,pe),D.frustumCulled=!1,Ae.add(D),D},ue=Z*.5,ke=ee*.46,_e=go({color:Hi,fill:.025,rim:.2,power:1.5,uniforms:x,extra:`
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
        float run = fract(length(vW.xy - vec2(${Ue.toFixed(4)}, ${(je+ee*.05).toFixed(4)})) * 60.0 - uT * 0.9 + h * 0.3);
        float pulse = pow(run, 14.0) * step(0.35, h);
        c += ${Hi} * trace * 0.3 + ${Qc} * trace * pulse * 1.6;
        // the board's edge is soft: it reads as a board inside, never as a card in front
        vec2 e = (vW.xy - vec2(${Ue.toFixed(4)}, ${(je+ee*.04).toFixed(4)})) / vec2(${(ue*.5).toFixed(5)}, ${(ke*.5).toFixed(5)});
        c *= 1.0 - smoothstep(0.7, 1.0, max(abs(e.x), abs(e.y)));`});j(new Nt(ue,ke),_e,0,ee*.04,te);let He=go({color:Hi,fill:.07,rim:.5,power:1.6,uniforms:y}),Fe=Mt(0,ee*.05,te+.0012),Xe=Math.min(ue,ke)*.26,dt=go({color:Qc,fill:.05,rim:.4,power:1.4,uniforms:r,extra:`
        // the die: a grid of blocks with a gold ring of contacts round it, like the city's chip from above
        vec2 d = (vW.xy - vec2(${(Ue+Fe.x).toFixed(4)}, ${(je+Fe.y).toFixed(4)})) / ${(Xe*.5).toFixed(5)};
        float ring = step(0.82, max(abs(d.x), abs(d.y))) * step(max(abs(d.x), abs(d.y)), 0.97);
        float pads = ring * step(0.45, fract((abs(d.x) > abs(d.y) ? d.y : d.x) * 9.0));
        vec2 g = fract(d * 5.5);
        float blocks = step(max(abs(d.x), abs(d.y)), 0.74) * step(0.12, g.x) * step(g.x, 0.88) * step(0.12, g.y) * step(g.y, 0.88);
        float lit = fract(sin(dot(floor(d * 22.0), vec2(41.3, 17.7))) * 9137.0);
        c += ${Qc} * (pads * 0.9 + blocks * step(0.86, lit) * 0.9) + ${Hi} * blocks * 0.06;`});j(new dn(Xe,Xe,.0016),He,Fe.x,Fe.y,Fe.z);let ne=j(new Nt(Xe*.92,Xe*.92),dt,Fe.x,Fe.y,Fe.z+9e-4);for(let ie=0;ie<2;ie++)j(new dn(Xe*.55,Xe*.85,.0012),He,Fe.x+(ie?1:-1)*Xe*.95,Fe.y,Fe.z);for(let ie=0;ie<10;ie++){let we=Xe*(.15+mo(ie*3.1)*.25);j(new dn(we,we*(.6+mo(ie*4.3)),8e-4),He,(mo(ie*1.3)-.5)*ue*.86,ee*.04+(mo(ie*2.7)-.5)*ke*.8,te+6e-4)}let me=go({color:Hi,fill:.02,rim:.6,power:2,uniforms:y});for(let[ie,we]of[[-Z*.36,ee*.18],[Z*.36,ee*.18],[-Z*.3,-ee*.2],[Z*.3,-ee*.2]])j(new Yi(.0045,.0045,.006,24,1,!0),me,ie,we,f-.004,Math.PI/2);let L=f-.05;for(let ie of[-.032,.032])j(new Ji(.02,.0016,10,48),me,ie,-ee*.12,L),j(new Yi(.019,.019,.012,40,1,!0),me,ie,-ee*.12,L+.006,Math.PI/2);let Ye=go({color:Hi,fill:.04,rim:.45,power:1.8,uniforms:y});for(let ie=0;ie<2;ie++)j(new Yi(.009,.009,Z*.28,24),Ye,(ie?1:-1)*Z*.16,-ee*.3,te-.012,0,0,Math.PI/2);let xe=new gt;xe.position.set(0,ee*.3,te-.01),Ae.add(xe),xe.add(new qe(new Ji(.011,8e-4,8,40),me));for(let ie=0;ie<9;ie++){let we=new qe(new Nt(.0085,.0028),Ye);we.rotation.z=ie/9*Math.PI*2,we.position.set(Math.cos(we.rotation.z)*.0055,Math.sin(we.rotation.z)*.0055,0),we.rotation.y=.5,xe.add(we)}xe.traverse(ie=>{ie.frustumCulled=!1});let be=new _t({uniforms:y,vertexShader:`varying vec2 vUv; varying vec3 vW, vN;
      void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${am} varying vec2 vUv;
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
        float f = pow(1.0 - abs(dot(n, v)), 1.5);
        float pulse = pow(fract(vUv.x * 3.0 - uT * 0.55), 10.0);
        vec3 c = ${Hi} * (0.08 + 0.35 * f) + ${Qc} * pulse * 2.0;
        c *= scanned() * uA;
        gl_FragColor = vec4(c, 1.0);
      }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:cn});[[Mt(-Z*.36,ee*.18,f-.007),Mt(-ue*.3,ee*.1,te)],[Mt(Z*.36,ee*.18,f-.007),Mt(ue*.3,ee*.1,te)],[Mt(-Z*.3,-ee*.2,f-.007),Mt(-ue*.25,-ee*.12,te)],[Mt(Z*.3,-ee*.2,f-.007),Mt(ue*.25,-ee*.12,te)],[Mt(-.032,-ee*.12,L+.012),Mt(-Xe*1.2,Fe.y-Xe,te)],[Mt(.032,-ee*.12,L+.012),Mt(Xe*1.2,Fe.y-Xe,te)],[Mt(-Z*.16,-ee*.3,te-.012),Mt(-ue*.1,-ke*.4,te)],[Mt(Z*.16,-ee*.3,te-.012),Mt(ue*.1,-ke*.4,te)],[Mt(0,ee*.3,te-.01),Mt(0,ke*.45,te)],[Mt(l.min.x+.01-Ue,0,l.min.z+h.z*.3),Mt(-ue*.48,0,te)],[Mt(l.max.x-.01-Ue,0,l.min.z+h.z*.3),Mt(ue*.48,0,te)]].forEach(([ie,we],Ge)=>{let it=ie.clone().lerp(we,.5).add(Mt((mo(Ge*7.1)-.5)*.02,(mo(Ge*8.3)-.5)*.02,-.006)),B=new ji([ie,ie.clone().lerp(it,.5).add(Mt(0,0,-.003)),it,we]),Oe=new qe(new gc(B,48,Ge<9?7e-4:.0011,6,!1),be);Oe.frustumCulled=!1,Oe.renderOrder=3,Ae.add(Oe)}),await t();let rt=-h.x*.62,Be=h.x*.62;function P(ie,we){r.uT.value=we,V.uK.value=1-mi($n(ie,.05,.2));let Ge=$n(ie,.38,.56);r.uScan.value=Ge<=0?-1:gi(rt,Be,po(Ge)),a.visible=de.visible=_.visible=Ge<1;let it=mi($n(ie,.38,.44));r.uA.value=it,p.uA.value=it*(1-mi($n(ie,.62,.78))),y.uA.value=it*(1-mi($n(ie,.74,.9))),x.uA.value=it*(1-mi($n(ie,.86,.99))),A.visible=Ae.visible=r.uA.value>.002,xe.rotation.z=we*3}let T=Mt(0,0,0),Y=Mt(0,0,0),H=Fe.clone().add(Mt(Ue,je,0)),$=Mt(0,0,0),q=X[1],ge=Mt(0,-.006,0),Le=null,ye="";function Ee(ie,we){let Ge=ie?.17:.12,it=-(q.z-Ge),B=[Mt(q.x,k,q.z-.016),Mt(g.x*.5,k,q.z-Ge)];for(let re=1;re<=6;re++){let pe=re/6,D=Math.PI+(Math.PI-R)*mi(pe),Q=gi(it,we,mi(pe))+.16*Math.sin(Math.PI*pe);B.push(Mt(Math.sin(D)*Q,gi(k,.03,mi(pe)),Math.cos(D)*Q))}let Oe=new ji(B,!1,"centripetal");return Oe.arcLengthDivisions=600,Oe.updateArcLengths(),{c:Oe}}function he(ie,we,Ge,it){let B=it<1,Oe=Math.tan(ui.degToRad(Ge)/2),re=Oe*it,pe=B?Math.max(.62,.1212/(re*.96)+.0334):.44,D=`${B}|${pe.toFixed(2)}`;D!==ye&&(ye=D,Le=Ee(B,pe));let Q=0;if(ie<.34){let Re=po($n(ie,0,.34));we.position.copy(Le.c.getPointAt(Re));let ve=mi($n(Re,.1,.8));return $.set(gi(q.x,ge.x,ve),gi(k,ge.y,ve),gi(q.z+.3,ge.z,ve)),we.up.set(0,1,0),we.lookAt($),we.near=.0015,we.far=20,{dive:Q}}let Se=Math.max(h.x*.62/re,h.y*.8/Oe)+h.z*.5,K=B?1.45:1,se=Le.c.getPointAt(1),N=se.distanceTo(ge),ae=Math.atan2(se.x-ge.x,se.z-ge.z),fe=Math.asin((se.y-ge.y)/N),Te=mi($n(ie,.38,.56));Q=$n(ie,.6,1);let Je=gi(N,Se*.64*K,Te),Ze=Xe*.42/Oe+9e-4,pt=Math.exp(gi(Math.log(Je),Math.log(Ze),po(Q))),F=gi(ae,-.28,Te)*(1-po(Q)),ce=gi(fe,.12,Te)*(1-po(Q));return T.copy(ge).lerp(g,Te).lerp(H,po($n(ie,.5,.9))),Y.set(Math.sin(F)*Math.cos(ce),Math.sin(ce),Math.cos(F)*Math.cos(ce)),we.position.copy(T).addScaledVector(Y,pt),we.up.set(0,1,0),we.lookAt(T),we.near=Math.max(2e-4,pt*.02),we.far=pt*20+1,{dive:Q}}let oe=ie=>om(.35+.3*mi($n(ie,.38,.5))+.4*mi($n(ie,.8,.95))),$e=ie=>{let we=mi($n(ie,.38,.5));return[gi(.34,.7,we),gi(.3,.55,we),gi(.9,.42,we)]};function ct(){a.visible=de.visible=_.visible=A.visible=Ae.visible=!0}return{group:s,update:P,cameraAt:he,brightAt:oe,glowAt:$e,showAll:ct,die:ne}}var Cf=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),T_=(i,e,t)=>Cf((i-e)/(t-e)),A_=i=>i*i*(3-2*i),$c=(i,e,t)=>i+(e-i)*t,lm=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));async function um({canvas:i,stage:e,state:t,ui:n,words:s,quest:r,pause:o=lm}){let a=H=>performance.mark(`now:${H}`),c=performance.now(),l=()=>window.scheduler?.yield?window.scheduler.yield():new Promise(H=>setTimeout(H,0)),u=async()=>{performance.now()-c>8&&(await l(),c=performance.now())},h=new Jn({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});h.debug.checkShaderErrors=!1;let f=matchMedia("(pointer: coarse)").matches,d=Math.min(devicePixelRatio||1,f?3:2);h.setPixelRatio(d),h.toneMapping=li,a("renderer"),await o();let g=new mn;g.background=new nt(197380);let v=new Kt(40,1,.02,60),m=await rm({pause:o,coarse:f}),p=m.group;p.visible=!0,g.add(p),a("city"),await o(!0);let y=null;if(r)try{y=await cm({quest:r,renderer:h,pause:o,coarse:f}),g.add(y.group)}catch(H){console.warn("Now chapter: no X-ray \u2014",H),y=null}m.setFromDie(!!y),y||s.noHeadset(),a("xray"),await o();let x=Zc(h);x.setGlow(.55,.5,.5),x.uniforms.uVig.value=1;let b=1,A=1,E=s.Q_END,S=-1,R=!1,w={on:!1,x:0,y:0,touch:!1,go:0},_=new le,I=(H,$,q)=>{!q&&w.on&&(w.go+=Math.hypot(H-w.x,$-w.y)/220),w.on=!0,w.x=H,w.y=$,w.touch=q},k=H=>{let $=H.touches[0];H.type==="touchstart"&&(w.go=1),$?I($.clientX,$.clientY,!0):w.on=!1};for(let H of["touchstart","touchmove","touchend","touchcancel"])window.addEventListener(H,k,{passive:!0});window.addEventListener("pointermove",H=>{H.pointerType==="mouse"&&I(H.clientX,H.clientY,!1)},{passive:!0}),document.documentElement.addEventListener("mouseleave",()=>{w.touch||(w.on=!1)});let O=0,X={t:0};function V(H=!0){let $=X.t,q=s.clock(),ge=!!y&&q<1,Le=Cf(q),ye=Cf(q-1,0,E),Ee=b/A<1?50:34;if(p.visible=!ge,y&&(y.group.visible=!!ge),ge)y.update(Le,$),y.cameraAt(Le,v,Ee,b/A),x.setGlow(...y.glowAt(Le));else{m.update(Math.min(ye,1),$),m.cameraAt(ye,v,Ee,b/A);let he=y?1-A_(T_(ye,0,.1)):0;x.setGlow($c(.55,.7,he),$c(.5,.55,he),$c(.5,.42,he))}if(v.fov=Ee,v.updateProjectionMatrix(),v.updateMatrixWorld(),!ge){let he=w.go>=1,oe=w.on||he?i.getBoundingClientRect():null;oe&&_.set((w.x-oe.left)/oe.width*2-1,1-(w.y-(w.touch?34:0)-oe.top)/oe.height*2);let $e=Math.min(.1,Math.max(0,$-O));m.canUndo(ye)?w.on&&w.touch&&(w.go+=$e/.4):w.go=0,m.wake(ye,v,oe?_:null,(w.touch?185:200)/A,he,$e)}if(O=$,x.uniforms.uRew.value=ge?0:m.tintAt(ye),x.uniforms.uT.value=$,n){let he=S<0?1:Math.min(.1,Math.max(0,$-S));S=$;let oe=ge?q:1+m.wordsAt(ye),$e=s.draw(oe,he);n.scrim&&(n.scrim.style.opacity=($e*$c(.45,.95,ge?y.brightAt(Le):m.brightAt(Math.min(oe-1,1)))).toFixed(3)),n.rew&&(n.rew.style.opacity=(ge?0:m.iconAt(ye)).toFixed(3))}H&&x.render(g,v)}let W=()=>{try{let H=h.getContext(),$=H.getExtension("WEBGL_debug_renderer_info");return String($?H.getParameter($.UNMASKED_RENDERER_WEBGL):H.getParameter(H.RENDERER))}catch{return""}},de=f?[{samples:2,lite:0},{samples:2,lite:1},{samples:2,lite:2}]:[{samples:4},{samples:2},{samples:0}],Z=f&&window.SceneWeak?1:0,ee={level:Z,top:Z,good:0,slow:0,blocked:new Map,fails:new Map},te=()=>de[ee.level],Ae="",Ue=!0,je=0;function j(){b=Math.max(1,e.clientWidth),A=Math.max(1,e.clientHeight),v.aspect=b/A,m.setSize(A*d*.5),x.setSamples(te().samples);let[H,$,q]=Ue?[4,4,1]:[b,A,d],ge=`${H}x${$}@${q}`;ge!==Ae&&(Ae=ge,h.setDrawingBufferSize(H,$,q),x.setSize(H,$,q))}function ue(){t.visible||t.soon||Ue||(clearTimeout(je),Ue=!0,j())}function ke(){if(clearTimeout(je),t.visible||t.soon){if(window.SceneIdle?.claim("now"),!Ue)return;Ue=!1,j(),R&&V()}else window.SceneIdle?.leaving("now")?ue():Ue||(je=setTimeout(()=>{(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{t.visible||t.soon||Ue||(Ue=!0,j())})},3e3))}window.SceneIdle?.holds("now",ue);let _e=0,He=new ResizeObserver(()=>{clearTimeout(_e),_e=setTimeout(()=>{j(),R&&!Ue&&V()},120)});await fr(h),j();let Fe={best:1e3,n:0,buf:new Array(40).fill(0)};function Xe(H,$){if(!(H>0)||H>250||(Fe.best=Math.min(Fe.best,Math.max(H,4)),Fe.buf[Fe.n++]=H,Fe.n<Fe.buf.length))return;Fe.n=0;let q=Fe.buf.slice().sort((ye,Ee)=>ye-Ee).slice(0,-3),ge=Math.max(Fe.best,16.4),Le=q.reduce((ye,Ee)=>ye+Ee,0)/q.length;if(Fe.m=Le,f){if(!(Le>20&&Fe.best<28&&ee.level<de.length-1)){ee.slow=0;return}if(++ee.slow<2)return;ee.slow=0,ee.level++,m.setLite(te().lite),window.SceneWeak=1;return}if(ee.trial){let ye=ee.trial;if(ee.trial=null,Le>ye.m*.85){ee.miss=(ee.miss||0)+1,ee.hold=ee.miss>=3?1/0:$+6e4*4**(ee.miss-1),ee.level=ye.from,ee.good=0,j();return}}if(Le>20&&ee.level<de.length-1&&$>(ee.hold||0)){let ye=(ee.fails.get(ee.level)||0)+1;ee.fails.set(ee.level,ye),ee.blocked.set(ee.level,$+3e4*2**(ye-1)),ee.trial={from:ee.level,m:Le},ee.level++,ee.good=0,j()}else Le<ge*1.05&&ee.level>ee.top?++ee.good>=3&&$>(ee.blocked.get(ee.level-1)||0)&&(ee.level--,ee.good=0,j()):ee.good=0}let dt=0,ne=0,me=0;function L(H){if(dt=0,!t.visible)return;dt=requestAnimationFrame(L);let $=ne?H-ne:0,q=Math.min(.05,$/1e3);ne=H,X.t+=q,R&&!document.hidden&&Xe($,H);let ge=te().lite!==2||H-me>30;ge&&(me=H),V(ge)}function Ye(){!dt&&t.visible&&(ne=0,dt=requestAnimationFrame(L))}let xe=new an(1,1),be=!!h.extensions.get("KHR_parallel_shader_compile"),Me=(H,$,q=!1,ge=null)=>{let Le=q?null:xe;if(!be)return Pc(h,{objects:H,camera:$,lights:ge,target:Le,gap:()=>window.SceneIdle?.pauseUntil?window.SceneIdle.pauseUntil(()=>t.visible,80,160):lm()});h.setRenderTarget(Le);try{return h.compileAsync(H,$,ge)}finally{h.setRenderTarget(null)}},rt=new Nt(2,2),Be=H=>{let $=new gt;for(let[q,ge]of x.programs())ge===H&&$.add(new qe(rt,q));return $};m.showAll(),m.update(.45,0),m.showAll(),m.cameraAt(.45,v,34,b/A),v.updateProjectionMatrix(),v.updateMatrixWorld(),y&&y.showAll();let P=[["city",()=>Me(p,v,!1,g)],...y?[["xray",()=>Me(y.group,v)]]:[],["post",()=>Me(Be(!1),v).then(()=>Me(Be(!0),v,!0))]],T=[];for(let[H,$]of P){let q=$().then(()=>a(`compiled-${H}`));t.visible?T.push(q):await q,await o()}await Promise.all(T);for(let H of h.info.programs.slice())H.getUniforms(),await u();a("first-use");let Y=new Set;g.traverse(H=>{for(let $ of H.material?Array.isArray(H.material)?H.material:[H.material]:[])for(let q of[...Object.values($),...Object.values($.uniforms||{}).map(ge=>ge&&ge.value)])q&&q.isTexture&&!q.isRenderTargetTexture&&Y.add(q)});for(let H of Y)h.initTexture(H),await u();a("textures"),await o(!0);for(let H of new Set(de.slice(ee.top,ee.top+1).map($=>$.samples)))x.setSamples(H),x.render(g,v),await fr(h),await o();return x.setSamples(te().samples),m.setLite(te().lite||0),ke(),He.observe(e),V(),a("ready"),R=!0,{wake:Ye,fit:ke,render:V,renderer:h,view:X,stats:()=>({frameMs:Fe.m,dpr:d,level:ee.level,samples:te().samples,gpu:W(),programs:h.info.programs.length})}}var hm=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),yn=(i,e,t)=>new C(i,e,t),vo=Math.PI,Ss=[[0,yn(.02,-.3,-.36),.35,.5],[.24,yn(0,-.045,-.29),.18,.32],[.4,yn(0,-.042,-.28),.14,.18],[.62,yn(0,-.04,-.25),-.05,vo*.62],[.78,yn(0,-.02,-.15),-.12,vo],[.95,yn(0,-.003,-.075),-.02,vo],[1,yn(0,0,-.068),0,vo]];async function fm({canvas:i,quest:e,pause:t=()=>Promise.resolve()}){let n=new Jn({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.setClearColor(0,0),n.toneMapping=li,n.toneMappingExposure=.8,n.outputColorSpace=Wt,n.localClippingEnabled=!0;let s=new mn,r=new Kt(50,16/9,.005,20);{let O=new Kn(n);s.environment=O.fromScene(new Ys,.04).texture,O.dispose()}s.environmentIntensity=.22,await t();let o=new qn(11128831,2.4);o.position.set(-.5,.5,-1.2);let a=new qn(11128831,1.5);a.position.set(.6,.6,-1.2);let c=new qn(14674175,.9);c.position.set(-.4,1,.7);let l=new Zi(10465480,263430,.12);s.add(o,a,c,l);let u=await new Promise((O,X)=>new ts().parse(fo(e),"",O,X));await t();let h=u.scene,f=new hn().setFromObject(h),d=yn(0,-.03,.075);h.position.sub(f.getCenter(yn(0,0,0))).sub(d);let g=new gt;g.add(h);let v=new gt;v.add(g),s.add(v);let m=[new Nn,new Nn,new Nn,new Nn],p=[[yn(0,0,1),yn(0,0,-.08)],[yn(0,-1,0),yn(0,.05,0)],[yn(1,0,0),yn(-.09,0,0)],[yn(-1,0,0),yn(.09,0,0)]];h.traverse(O=>{if(O.isMesh)for(let X of[].concat(O.material))X.clippingPlanes=m,X.side=jt});let y=yn(0,0,0),x=yn(0,0,0);function b(){v.updateMatrixWorld(!0),p.forEach(([O,X],V)=>m[V].setFromNormalAndCoplanarPoint(y.copy(O).transformDirection(g.matrixWorld),x.copy(X).applyMatrix4(g.matrixWorld)))}let A=Ss.map(O=>O[0]),E=new ji(Ss.map(O=>O[1]),!1,"centripetal"),S=Ss.length,R=O=>O*O*(3-2*O),w=1;function _(O,X,V){let W=Math.max(1,O),de=Math.max(1,X);n.setPixelRatio(Math.min(V,2)),n.setSize(W,de,!1),r.aspect=W/de;let Z=2*Math.atan(Math.tan(50/2*vo/180)*(16/9));r.fov=r.aspect>=16/9?50:Math.min(100,2*Math.atan(Math.tan(Z/2)/r.aspect)*180/vo),r.updateProjectionMatrix(),w=r.aspect<1?.7:1}b(),await n.compileAsync(s,r),await t();let I=yn(0,0,0);function k(O){let X=hm(O),V=0;for(;V<S-2&&X>A[V+1];)V++;let W=R(hm((X-A[V])/(A[V+1]-A[V])));E.getPoint((V+W)/(S-1),I),v.position.set(I.x,I.y*(.6+.4*w),I.z*w),v.rotation.set(Ss[V][2]+(Ss[V+1][2]-Ss[V][2])*W,0,.04*(1-X)),g.rotation.y=Ss[V][3]+(Ss[V+1][3]-Ss[V][3])*W,b(),n.render(s,r)}return{render:k,resize:_}}var fn=new Wi,el=new C,dm=new le,pm=new le,mm=new le,ca=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,s=e?e.count/3:t.count/3,r=new Float32Array(s);for(let c=0;c<s;c++){let l=1,u=3*c,h=3*c+1,f=3*c+2;e&&(u=e.getX(u),h=e.getX(h),f=e.getX(f)),n&&(l=n.getX(u)+n.getX(h)+n.getX(f)),fn.a.fromBufferAttribute(t,u),fn.b.fromBufferAttribute(t,h),fn.c.fromBufferAttribute(t,f),l*=fn.getArea(),r[c]=l}let o=new Float32Array(s),a=0;for(let c=0;c<s;c++)a+=r[c],o[c]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,s){let r=this.sampleFaceIndex();return this.sampleFace(r,e,t,n,s)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,s=t.length-1,r=-1;for(;n<=s;){let o=Math.ceil((n+s)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?s=o-1:n=o+1}return r}sampleFace(e,t,n,s,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let c=this.indexAttribute,l=e*3,u=e*3+1,h=e*3+2;return c&&(l=c.getX(l),u=c.getX(u),h=c.getX(h)),fn.a.fromBufferAttribute(this.positionAttribute,l),fn.b.fromBufferAttribute(this.positionAttribute,u),fn.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(fn.a,o).addScaledVector(fn.b,a).addScaledVector(fn.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(fn.a.fromBufferAttribute(this.normalAttribute,l),fn.b.fromBufferAttribute(this.normalAttribute,u),fn.c.fromBufferAttribute(this.normalAttribute,h),n.set(0,0,0).addScaledVector(fn.a,o).addScaledVector(fn.b,a).addScaledVector(fn.c,1-(o+a)).normalize()):fn.getNormal(n)),s!==void 0&&this.colorAttribute!==void 0&&(fn.a.fromBufferAttribute(this.colorAttribute,l),fn.b.fromBufferAttribute(this.colorAttribute,u),fn.c.fromBufferAttribute(this.colorAttribute,h),el.set(0,0,0).addScaledVector(fn.a,o).addScaledVector(fn.b,a).addScaledVector(fn.c,1-(o+a)),s.r=el.x,s.g=el.y,s.b=el.z),r!==void 0&&this.uvAttribute!==void 0&&(dm.fromBufferAttribute(this.uvAttribute,l),pm.fromBufferAttribute(this.uvAttribute,u),mm.fromBufferAttribute(this.uvAttribute,h),r.set(0,0).addScaledVector(dm,o).addScaledVector(pm,a).addScaledVector(mm,1-(o+a))),this}};var If=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vn=(i,e,t)=>If((i-e)/(t-e)),Pn=i=>i*i*(3-2*i),Pf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Ci=(i,e,t)=>i+(e-i)*t,vi=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Zt=(i,e,t)=>new C(i,e,t);function gm(i,e,t){let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t}async function vm(i){let e={};try{return await R_(i,e)}catch(t){let n=e.renderer;throw n&&(e.post?.dispose?.(),n.dispose(),n.forceContextLoss()),t}}async function R_({canvas:i,quest:e,pause:t=()=>Promise.resolve(),mark:n=()=>{}},s){let r=matchMedia("(pointer: coarse)").matches,o=s.renderer=new Jn({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});o.debug.checkShaderErrors=!1;let a=Math.min(devicePixelRatio||1,3);o.toneMapping=li;let c=(()=>{try{let K=o.getContext(),se=K.getExtension("WEBGL_debug_renderer_info");return String(se?K.getParameter(se.UNMASKED_RENDERER_WEBGL):K.getParameter(K.RENDERER))}catch{return""}})(),l=/intel|iris|uhd|hd graphics|swiftshader|llvmpipe|basic render/i.test(c)&&!/nvidia|geforce|quadro|radeon (rx|pro)/i.test(c),u=r||l?2:4,h=u>2?2:0,f=!!window.SceneWeak,d=new Kn(o),g=d.fromScene(new Ys,.04).texture;d.dispose();let v=o.capabilities.getMaxAnisotropy();n("env");let m=24,p=new mn;p.background=new nt(197380);let y=new Kt(40,1,.005,30),x=new gt;p.add(x);let b=await e;await t();let A=await new Promise((K,se)=>new ts().parse(fo(b),"",N=>K(N.scene),se));n("parsed"),await t(),A.updateMatrixWorld(!0);let E=[],S={uF:{value:10},uAx:{value:Zt(.86,-.36,.36).normalize()},uW:{value:.05},uCut:{value:10},uCutL:{value:-10},uHsInv:{value:new Et}},R=`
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
    }`,w=new Set;A.traverse(K=>{if(K.isMesh){E.push(K),w.has(K.material)||(w.add(K.material),K.material.onBeforeCompile=se=>{se.uniforms.uSwF=S.uF,se.uniforms.uSwAx=S.uAx,se.uniforms.uSwW=S.uW,se.uniforms.uCut=S.uCut,se.uniforms.uCutL=S.uCutL,se.uniforms.uHsInv=S.uHsInv,se.vertexShader=se.vertexShader.replace("void main() {",`varying vec3 vSwW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vSwW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),se.fragmentShader=se.fragmentShader.replace("void main() {",`uniform float uSwF, uSwW, uCut, uCutL; uniform vec3 uSwAx; uniform mat4 uHsInv; varying vec3 vSwW;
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
            gl_FragColor.rgb += vec3(1.0, 0.8, 0.52) * 0.7 * max(exp(-max(cutW + 1.0, 0.0) * 1.1) * step(-9.0, -uCut), exp(-max(cutL + 1.0, 0.0) * 1.1) * step(-9.0, uCutL));`)},K.material.customProgramCacheKey=()=>"opening-sweep"),K.material.envMap=g,K.material.envMapIntensity=.12,K.material.roughness!==void 0&&(K.material.roughness=Math.max(K.material.roughness,.42));for(let se of["map","normalMap","roughnessMap","aoMap"])K.material[se]&&(K.material[se].anisotropy=f?Math.min(2,v):v)}});let _=new hn;{let K=-1e9,se=[];for(let N of E){let ae=N.geometry.attributes.position;for(let fe=0;fe<ae.count;fe++){let Te=Zt(0,0,0).fromBufferAttribute(ae,fe).applyMatrix4(N.matrixWorld);se.push(Te),K=Math.max(K,Te.z)}}for(let N of se)N.z>K-.075&&_.expandByPoint(N)}let I=_.getCenter(Zt(0,0,0));A.position.sub(I),x.add(A),x.updateMatrixWorld(!0),_.translate(I.clone().negate());let k=new hn().setFromObject(A),O=new Qi;function X(K,se,N){O.set(Zt(K,se,N?1:-1),Zt(0,0,N?-1:1));let ae=O.intersectObjects(E,!1).map(fe=>fe.point);return N?ae[0]:ae.filter(fe=>fe.z>_.min.z-.03)[0]}n("centred");let V=-.022,W=.02,de=[-.032,.032].map(K=>X(K,V,!1)||Zt(K,V,-.01)),Z=new Sn({color:461068,roughness:.1,metalness:0,envMap:g,envMapIntensity:.7});Z.onBeforeCompile=E[0].material.onBeforeCompile,Z.customProgramCacheKey=()=>"opening-sweep";for(let K of de){let se=new qe(new ps(W,64),Z);se.position.copy(K).add(Zt(0,0,-.004)),se.rotation.y=Math.PI,x.add(se)}let ee=(K,se=256,N=256)=>{let ae=document.createElement("canvas");ae.width=se,ae.height=N,K(ae.getContext("2d"),se,N);let fe=new Zn(ae);return fe.colorSpace=Wt,fe},te=K=>(se,N,ae)=>{let fe=se.createRadialGradient(N/2,ae/2,0,N/2,ae/2,N/2);K.forEach(([Te,Je])=>fe.addColorStop(Te,Je)),se.fillStyle=fe,se.fillRect(0,0,N,ae)},Ae=new Sn({color:1776671,roughness:.72,metalness:0,alphaMap:ee(te([[0,"#fff"],[.45,"#bbb"],[1,"#000"]])),transparent:!0}),Ue=new qe(new ps(1.8,96),Ae);Ue.rotation.x=-Math.PI/2,Ue.position.y=-.16,p.add(Ue);let je=new qe(new Nt(.42,.42),new Bt({map:ee(te([[0,"rgba(0,0,0,.75)"],[.45,"rgba(0,0,0,.35)"],[1,"rgba(0,0,0,0)"]])),transparent:!0,depthWrite:!1}));je.rotation.x=-Math.PI/2,je.position.set(0,-.159,-.04),je.scale.set(1,1.25,1),p.add(je);let j={uA:{value:0}},ue=new qe(new Ki(4,48,24),new _t({side:sn,depthWrite:!1,uniforms:j,vertexShader:"varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec3 vD;
      void main() {
        float h = vD.y;
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), (1.0 - smoothstep(-0.05, 0.75, h)) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * (1.0 - smoothstep(0.05, 0.7, h));
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));ue.renderOrder=-1,p.add(ue);let ke=new zs(16773602,0,4,.55,1,1.4);p.add(ke,ke.target),ke.target.position.set(0,-.02,0);let _e=(K,se)=>{let N=new qn(K,0);return N.position.copy(se),N.target.position.set(0,.02,0),p.add(N,N.target),N},He=_e(16777215,Zt(.05,.62,.42)),Fe=_e(14411519,Zt(-.55,.25,-.45)),Xe=_e(14411519,Zt(.55,.25,-.45)),dt=new Zi(14673648,1446927,0);p.add(dt);let ne=r?26e3:46e3,me=new _t({uniforms:{uForm:{value:0},uFade:{value:0},uIn:{value:0},uT:{value:0},uH:{value:500},uRing:{value:1},uYaw:{value:0},uSwF:S.uF,uSwAx:S.uAx,uSwW:S.uW},transparent:!0,depthWrite:!1,blending:cn,vertexShader:`attribute float aD, aR; attribute vec3 aS, aN;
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
        vec3 c = vec3(${k.getCenter(Zt(0,0,0)).x.toFixed(4)}, 0.0, ${k.getCenter(Zt(0,0,0)).z.toFixed(4)});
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
      ${oa}
      void main() {
        float a = vA * softPointA();
        if (a < 0.002) discard;
        gl_FragColor = vec4(vC * a, 1.0);
      }`}),L=await(async()=>{let K=new Float32Array(ne*3),se=new Float32Array(ne*3),N=new Float32Array(ne*3),ae=new Float32Array(ne),fe=new Float32Array(ne),Te=E.map(Ne=>{let Qe=new ca(Ne).build(),et=Ne.matrixWorld.getMaxScaleOnAxis();return{m:Ne,s:Qe,nm:new Ct().getNormalMatrix(Ne.matrixWorld),area:Qe.distribution[Qe.distribution.length-1]*et*et}});await t();let Je=Te.reduce((Ne,Qe)=>Ne+Qe.area,0),Ze=Zt(0,0,0),pt=Zt(0,0,0),F=Zt(0,0,0),ce=k.getCenter(Zt(0,0,0)),Re=0,ve=performance.now();for(let Ne of Te){let Qe=Ne===Te[Te.length-1]?ne-Re:Math.round(ne*Ne.area/Je);for(let et=0;et<Qe&&Re<ne;et++,Re++){for(let U=0;U<8&&(Ne.s.sample(Ze,pt),Ze.applyMatrix4(Ne.m.matrixWorld),pt.applyMatrix3(Ne.nm).normalize(),!(pt.dot(F.subVectors(Ze,ce))>0));U++);K.set([Ze.x,Ze.y,Ze.z],Re*3),N.set([pt.x,pt.y,pt.z],Re*3);let Ve=vi(Re);fe[Re]=Ve;let M=.1+.04*Math.sqrt(vi(Re+7));se.set([vi(Re+3)*Math.PI*2,M,ce.y-.02+(vi(Re+13)-.5)*.02],Re*3),ae[Re]=If(.65*(M-.1)/.04+.35*vi(Re+17)),performance.now()-ve>m&&(await t(),ve=performance.now())}}let Ce=new Rt;Ce.setAttribute("position",new yt(K,3)),Ce.setAttribute("aS",new yt(se,3)),Ce.setAttribute("aN",new yt(N,3)),Ce.setAttribute("aD",new yt(ae,1)),Ce.setAttribute("aR",new yt(fe,1));let ze=new On(Ce,me);return ze.frustumCulled=!1,ze.renderOrder=3,ze})();x.add(L),n("points");let Ye={uA:{value:0}},xe=new qe(new Nt(2,2),new _t({uniforms:Ye,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uA; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uA); }"}));xe.frustumCulled=!1,xe.renderOrder=20,xe.visible=!1,p.add(xe);let be=r?1600:2800,Me={uA:{value:0},uRun:{value:0},uT:{value:0},uH:me.uniforms.uH,uAsp:{value:1},uLA:{value:new C(0,0,1)},uLB:{value:new C(0,0,1)},uHalf:{value:new le(1,1)},uOpen:{value:0},uRush:{value:0}},rt=(()=>{let K=new Float32Array(be*4);for(let ae=0;ae<be;ae++)K.set([vi(ae+101)*Math.PI*2,.18+.82*Math.sqrt(vi(ae+211)),vi(ae+307),vi(ae+409)],ae*4);let se=new Rt;se.setAttribute("position",new yt(new Float32Array(be*3),3)),se.setAttribute("aF",new yt(K,4));let N=new On(se,new _t({uniforms:Me,transparent:!0,depthTest:!1,depthWrite:!1,blending:cn,vertexShader:`attribute vec4 aF; uniform float uA, uRun, uT, uH, uAsp, uOpen, uRush; uniform vec3 uLA, uLB; uniform vec2 uHalf; varying float vA; varying vec3 vC; varying float vR; varying float vE;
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
        }`,fragmentShader:`varying float vA; varying vec3 vC; ${oa}
        varying float vR, vE;
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return N.frustumCulled=!1,N.renderOrder=21,N.visible=!1,N})();p.add(rt);let Be=.42,P=0,T=K=>{let se=vn(K,P,.38);return Ci(-.226,-.095,1-(1-se)*(1-se))},Y={z:-.1,a:k.max.x,b:-.1-k.min.z,end:1.66},H=r?5e3:6500,$={uD:{value:0},uT:{value:0},uH:me.uniforms.uH,uA:{value:0}},q=await(async()=>{let K=new Float32Array(H*3),se=new Float32Array(H*4),N=new Float32Array(H*3),ae=new Float32Array(H*2),fe=new ca(E[0]).build();await t();let Te=Zt(0,0,0),Je=ze=>Ci(.25,.095,Pn(vn(ze,.06,.38))),Ze=ze=>gm(Be,Math.PI,Pn(vn(ze,0,.36))),pt=(ze,Ne)=>{for(let Qe=P+.002;Qe<=.4;Qe+=.002){let et=Ze(Qe);if(Ne<T(Qe)||-Math.sin(et)*ze+Math.cos(et)*Ne>Je(Qe))return Qe}return-1},F=0,ce=0,Re=performance.now();for(;F<H&&ce<H*40;){ce++,fe.sample(Te),Te.applyMatrix4(E[0].matrixWorld);let ze=Te.x/Y.a,Ne=(Te.z-Y.z)/Y.b,Qe=Math.hypot(ze,Ne),et=Qe<.86;if(et&&Te.y<.03||Te.z>-.098)continue;let Ve=pt(Te.x,Te.z);if(Ve<0)continue;let M=vi(F+901),U=vi(F+977),G=vi(F+1031),J=vi(F+1103),z=Math.atan2(ze,Ne),De=de[Te.x<0?0:1],We=U*Math.PI*2,at=W*.78*Math.sqrt(G),Pe=Math.max(Ve+.13,.47+.16*M);K.set([Te.x,Te.y,Te.z],F*3),se.set([z,Qe-.06,Ve,Pe],F*4),N.set([De.x+Math.cos(We)*at,De.y+Math.sin(We)*at,De.z-.005],F*3),ae.set([J,et?1:0],F*2),F++,performance.now()-Re>m&&(await t(),Re=performance.now())}let ve=new Rt;ve.setAttribute("position",new yt(K.subarray(0,F*3),3)),ve.setAttribute("aJ",new yt(se.subarray(0,F*4),4)),ve.setAttribute("aT",new yt(N.subarray(0,F*3),3)),ve.setAttribute("aK",new yt(ae.subarray(0,F*2),2));let Ce=new On(ve,new _t({uniforms:$,transparent:!0,depthWrite:!1,blending:cn,vertexShader:`attribute vec4 aJ; attribute vec3 aT; attribute vec2 aK;
        uniform float uD, uT, uH, uA; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        const float ZH = ${Y.z.toFixed(4)}, EA = ${Y.a.toFixed(4)}, EB = ${Y.b.toFixed(4)}, PE = ${Y.end.toFixed(3)};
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
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return Ce.frustumCulled=!1,Ce.renderOrder=4,Ce.visible=!1,Ce})();x.add(q),n("dust");let ge=s.post=Zc(o);ge.setSamples(f?h:u);function Le(){if(f)return;f=!0,ge.setSamples(h);let K=o.getContext(),se=K.getExtension("EXT_texture_filter_anisotropic");if(!se)return;let N=new Set;for(let ae of E)for(let fe of["map","normalMap","roughnessMap","aoMap"]){let Te=ae.material[fe],Je=Te&&o.properties.get(Te).__webglTexture;!Je||N.has(Je)||(N.add(Je),Te.anisotropy=Math.min(2,v),o.state.bindTexture(K.TEXTURE_2D,Je),K.texParameterf(K.TEXTURE_2D,se.TEXTURE_MAX_ANISOTROPY_EXT,Te.anisotropy))}}let ye=1,Ee=1,he=40,oe={p0:Zt(0,0,.35),p1:Zt(0,0,.1),p1b:Zt(0,0,.1),p2:Zt(0,0,0),l0:Zt(0,0,0),l1:Zt(0,0,0),l2:Zt(0,0,0)};function $e(){let K=ye/Ee<1,se=(de[0].z+de[1].z)/2,N=(k.max.y+k.min.y)/2,ae=K?.16:.115,fe=-se+.004,Te=-de[1].x;oe.p0.set(0,N+.03,K?.46:.35),oe.l0.set(0,N-.006,0),oe.p1.set(0,V,fe+ae),oe.l1.set(0,V,-.3),oe.p1b.set(0,V,fe+ae*.82),oe.p2.set(Te,V,fe+.0015),oe.l2.set(Te,V,-.3)}let ct="";function ie(K,se){ye=Math.max(1,K),Ee=Math.max(1,se);let N=`${ye}x${Ee}`;N!==ct&&(ct=N,o.setDrawingBufferSize(ye,Ee,a),ge.setSize(ye,Ee,a),me.uniforms.uH.value=Ee*a*.5,y.aspect=ye/Ee,he=ye/Ee<1?62:40,Me.uAsp.value=Math.max(1,ye/Ee),me.uniforms.uRing.value=ye/Ee<1?.68:1,$e())}let we=Zt(0,0,0),Ge=Zt(0,0,0),it=Zt(0,0,0),B=Zt(0,0,0),Oe=Zt(0,0,0),re=Zt(0,0,0),pe=0;function D({t:K=0,intro:se=1,form:N=1,reveal:ae=1,d:fe=0,p:Te=fe,run:Je,w:Ze=0}={}){pe=fe;let pt=Be-.55*(1-Pf(If(N*.6+ae*.4)))+.035*Math.sin(K*.4)*(1-Pn(vn(fe,0,.1))),F=Pn(vn(fe,0,.36)),ce=Pf(vn(fe,.18,.56)),Re=Pn(vn(fe,.5,.78)),ve=Pn(vn(fe,.74,1)),Ce=Pn(vn(fe,.06,.38));S.uCut.value=Ce<=0?10:Ci(.25,.095,Ce),S.uCutL.value=fe<=P?-10:T(fe),x.rotation.y=gm(pt,Math.PI,F),x.updateMatrixWorld(!0),S.uHsInv.value.copy(x.matrixWorld).invert();let ze=Pn(vn(ae,.05,.9)),Ne=.17,Qe=S.uAx.value.dot(k.getCenter(it));S.uF.value=ze>=1?10:Qe+Ci(-Ne-.1,Ne+.1,ze),A.visible=ze>0,me.uniforms.uYaw.value=x.rotation.y;let et=1-Pn(vn(ae,.8,.95));me.uniforms.uForm.value=N,me.uniforms.uIn.value=se,me.uniforms.uFade.value=et,me.uniforms.uT.value=K,L.visible=et>.001&&se>0;let Ve=Pn(vn(ae,0,.2)),M=Pn(vn(ae,.15,1)),U=1-Pn(vn(fe,.74,.86)),G=1-Pn(vn(fe,.77,.92)),J=Ci(1.35,-.62,Pf(vn(ae,.05,1)));ke.position.set(Math.sin(J)*.85,.55,Math.cos(J)*.85);let z=Ci(.6,1,G)*(1-Pn(vn(fe,.84,.95)));ke.intensity=1.15*Ve*Ci(.1,1,U)*G,He.intensity=.09*Ve*U*G,Fe.intensity=Xe.intensity=.26*Ve*U*G,dt.intensity=.04*M*U*G;for(let De of E)De.material.envMapIntensity=.12*Ve*z;if(Z.envMapIntensity=.5*Ci(.9,1,G),Ye.uA.value=Ci(.6*Pn(vn(fe,.76,.94)),1,Pn(vn(fe,.86,.95))),xe.visible=Ye.uA.value>0,Me.uA.value=Pn(vn(fe,.48,.66)),Me.uOpen.value=Pn(vn(fe,.88,.99)),Me.uRun.value=Je??2.6*Te+2.5*Te*Te*Te,Me.uT.value=K,Me.uRush.value=Ze,rt.visible=Me.uA.value>0,$.uD.value=fe,$.uT.value=K,$.uA.value=1,q.visible=fe>P&&fe<.72,j.uA.value=.45*M*G,Ae.opacity=.7*M*G,je.material.opacity=Ve*G,ge.setGlow(Ci(.34,.3,Ve),Ci(.3,.15,Ve),Ci(.9,1,Ve)),ge.uniforms.uVig.value=0,ge.uniforms.uRew.value=0,ge.uniforms.uT.value=K,y.position.lerpVectors(oe.p0,oe.p1,ce),Ge.lerpVectors(oe.l0,oe.l1,ce),y.position.lerp(oe.p1b,Re),y.position.lerp(oe.p2,ve),Ge.lerp(oe.l2,ve),y.up.set(0,1,0),y.lookAt(Ge),y.fov=he,y.updateProjectionMatrix(),y.updateMatrixWorld(),rt.visible){let De=(We,at)=>{B.set(We.x,We.y,We.z-.004).applyMatrix4(x.matrixWorld).project(y),Oe.set(We.x+W,We.y,We.z-.004).applyMatrix4(x.matrixWorld).project(y);let Pe=B.x*ye/2,tt=B.y*Ee/2;at.set(Pe,tt,Math.hypot(Oe.x*ye/2-Pe,Oe.y*Ee/2-tt))};De(de[1],Me.uLA.value),De(de[0],Me.uLB.value),Me.uHalf.value.set(ye/2,Ee/2)}}function Q(K){D(K),ge.render(p,y)}Q.pose=D;function Se(){let K=de[0],se=(F,ce,Re)=>F.set(K.x+ce,K.y+Re,K.z-.0015).applyMatrix4(x.matrixWorld).project(y);se(B,0,0),se(Oe,W,0),se(re,0,W);let N=F=>[(F.x*.5+.5)*ye,(.5-F.y*.5)*Ee],[ae,fe]=N(B),[Te,Je]=N(Oe),[Ze,pt]=N(re);return{x:ae,y:fe,rx:Math.hypot(Te-ae,Je-fe),ry:Math.hypot(Ze-ae,pt-fe),d:pe}}ie(i.clientWidth||innerWidth,i.clientHeight||innerHeight),Q.pose({t:0,intro:1,form:.5,reveal:.5,d:0});{let K=new an(1,1,{type:Bn}),se=new Nt(2,2),N=fe=>{let Te=new gt;for(let[Je,Ze]of ge.programs())Ze===fe&&Te.add(new qe(se,Je));return Te},ae=[[p,y,K],[N(!1),y,K],[N(!0),y,null]].map(([fe,Te,Je])=>{o.setRenderTarget(Je);try{return o.compileAsync(fe,Te)}finally{o.setRenderTarget(null)}});await Promise.all(ae),K.dispose(),se.dispose(),await t()}n("compiled");for(let K of[{form:.5,reveal:.5},{reveal:1,d:.3},{reveal:1,d:.65},{reveal:1,d:.9},{intro:1,form:0,reveal:0}])Q(K),await t();return n("warm"),{render:Q,resize:ie,lens:Se,lighten:Le,renderer:o,dispose(){p.traverse(K=>{K.geometry?.dispose?.();for(let se of[].concat(K.material||[])){for(let N of[...Object.values(se),...Object.values(se.uniforms||{}).map(ae=>ae&&ae.value)])N&&N.isTexture&&N.dispose();se.dispose()}}),g.dispose(),ge.dispose?.(),o.dispose(),o.forceContextLoss()}}}return Mm(C_);})();
