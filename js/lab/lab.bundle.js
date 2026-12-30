/*! Lab and portrait — built from js/scene-3d.js; includes Three.js r170 (MIT, Copyright 2010-2024 Three.js authors). Do not edit: rebuild from source. */
var HiWiLabBundle=(()=>{var Hl=Object.defineProperty;var Ag=Object.getOwnPropertyDescriptor;var Rg=Object.getOwnPropertyNames;var Cg=Object.prototype.hasOwnProperty;var Pg=(i,e)=>{for(var t in e)Hl(i,t,{get:e[t],enumerable:!0})},Ig=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Rg(e))!Cg.call(i,r)&&r!==t&&Hl(i,r,{get:()=>e[r],enumerable:!(n=Ag(e,r))||n.enumerable});return i};var Lg=i=>Ig(Hl({},"__esModule",{value:!0}),i);var hM={};Pg(hM,{loadPortraitAsset:()=>Tm,portraitPresentation:()=>Pf,sampleTextTargets:()=>Am,startBMWDrive:()=>Km,startLab:()=>gm,startNow:()=>pg,startOpening:()=>Mg,startPortrait:()=>bm,startWear:()=>gg});var Dg=0,Cd=1,Fg=2;var sl=1,Gh=2,_r=3,$n=0,ln=1,Dt=2,rr=0,ho=1,vn=2,Pd=3,Id=4,ol=5,Ss=100,Ng=101,Ug=102,Og=103,kg=104,zg=200,Na=201,Bg=202,Hg=203,Eu=204,ma=205,Vg=206,Gg=207,Wg=208,qg=209,Xg=210,jg=211,Yg=212,Kg=213,Zg=214,Su=0,Tu=1,ga=2,vo=3,Au=4,Ru=5,Cu=6,Pu=7,Wh=0,Jg=1,Qg=2,Fi=0,qh=1,Xh=2,jh=3,Ei=4,$g=5,Yh=6,Kh=7,Ld="attached",ev="detached",ep=300,xo=301,bo=302,Iu=303,Lu=304,al=306,bi=1e3,Mr=1001,va=1002,qn=1003,Zh=1004;var co=1005;var Fn=1006,ua=1007;var An=1008;var Tr=1009,tp=1010,np=1011,xa=1012,Jh=1013,sr=1014,Ji=1015,Mn=1016,Qh=1017,$h=1018,yo=1020,ip=35902,rp=1021,sp=1022,Di=1023,op=1024,ap=1025,fo=1026,wo=1027,ef=1028,tf=1029,cp=1030,nf=1031;var rf=1033,Cc=33776,Pc=33777,Ic=33778,Lc=33779,Du=35840,Fu=35841,Nu=35842,Uu=35843,Ou=36196,ku=37492,zu=37496,Bu=37808,Hu=37809,Vu=37810,Gu=37811,Wu=37812,qu=37813,Xu=37814,ju=37815,Yu=37816,Ku=37817,Zu=37818,Ju=37819,Qu=37820,$u=37821,Dc=36492,eh=36494,th=36495,lp=36283,nh=36284,ih=36285,rh=36286;var _o=2300,Mo=2301,Vl=2302,Dd=2400,Fd=2401,Nd=2402,tv=2500;var up=0,cl=1,Ua=2,nv=3200,sf=3201;var of=0,iv=1,Kr="",Yt="srgb",Xn="srgb-linear",ll="linear",Qt="srgb";var js=7680;var Ud=519,rv=512,sv=513,ov=514,ul=515,av=516,cv=517,lv=518,uv=519,sh=35044;var Od="300 es",Er=2e3,Fc=2001,Qr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,po=Math.PI/180,Eo=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Dn(i,e,t){return Math.max(e,Math.min(t,i))}function af(i,e){return(i%e+e)%e}function hv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function fv(i,e,t){return i!==e?(t-i)/(e-i):0}function ha(i,e,t){return(1-t)*i+t*e}function dv(i,e,t,n){return ha(i,e,1-Math.exp(-t*n))}function pv(i,e=1){return e-Math.abs(af(i,e*2)-e)}function mv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xv(i,e){return i+Math.random()*(e-i)}function bv(i){return i*(.5-Math.random())}function yv(i){i!==void 0&&(kd=i);let e=kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wv(i){return i*po}function _v(i){return i*Eo}function Mv(i){return(i&i-1)===0&&i!==0}function Ev(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tv(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zi={DEG2RAD:po,RAD2DEG:Eo,generateUUID:Ni,clamp:Dn,euclideanModulo:af,mapLinear:hv,inverseLerp:fv,lerp:ha,damp:dv,pingpong:pv,smoothstep:mv,smootherstep:gv,randInt:vv,randFloat:xv,randFloatSpread:bv,seededRandom:yv,degToRad:wv,radToDeg:_v,isPowerOfTwo:Mv,ceilPowerOfTwo:Ev,floorPowerOfTwo:Sv,setQuaternionFromProperEuler:Tv,normalize:sn,denormalize:Zi},ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=r[0],g=r[3],p=r[6],b=r[1],x=r[4],y=r[7],A=r[2],S=r[5],w=r[8];return s[0]=o*v+a*b+c*A,s[3]=o*g+a*x+c*S,s[6]=o*p+a*y+c*w,s[1]=l*v+u*b+h*A,s[4]=l*g+u*x+h*S,s[7]=l*p+u*y+h*w,s[2]=f*v+d*b+m*A,s[5]=f*g+d*x+m*S,s[8]=f*p+d*y+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,m=t*h+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new Ut;function hp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Av(){let i=ba("canvas");return i.style.display="block",i}var zd={};function ca(i){i in zd||(zd[i]=!0,console.warn(i))}function Rv(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Cv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Vt={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Qt&&(i.r=Sr(i.r),i.g=Sr(i.g),i.b=Sr(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Qt&&(i.r=mo(i.r),i.g=mo(i.g),i.b=mo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kr?ll:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bd=[.64,.33,.3,.6,.15,.06],Hd=[.2126,.7152,.0722],Vd=[.3127,.329],Gd=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[Xn]:{primaries:Bd,whitePoint:Vd,transfer:ll,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:Hd,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:Bd,whitePoint:Vd,transfer:Qt,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:Hd,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}});var Ys,oh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ys===void 0&&(Ys=ba("canvas")),Ys.width=e.width,Ys.height=e.height;let n=Ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Sr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sr(t[n]/255)*255):t[n]=Sr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Iv=0,Nc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Wl(r[o].image)):s.push(Wl(r[o]))}else s=Wl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lv=0,Bn=class i extends Qr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mr,r=Mr,s=Fn,o=An,a=Di,c=Tr,l=i.DEFAULT_ANISOTROPY,u=Kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=Ni(),this.name="",this.source=new Nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ep)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=ep;Bn.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(d+1)/2,A=(p+1)/2,S=(u+f)/4,w=(h+v)/4,E=(m+g)/4;return x>y&&x>A?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=S/n,s=w/n):y>A?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=S/r,s=E/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=w/s,r=E/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(h-v)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends Qr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Bn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Nc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends ah{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uc=class extends Bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ch=class extends Bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*v,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),S=Math.atan2(A,p*b);g=Math.sin(g*S)/A,a=Math.sin(a*S)/A}let y=a*b;if(c=c*g+f*y,l=l*g+d*y,u=u*g+m*y,h=h*g+v*y,g===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new I,qd=new si,xn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(s,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ea),Ja.subVectors(this.max,ea),Ks.subVectors(e.a,ea),Zs.subVectors(e.b,ea),Js.subVectors(e.c,ea),Gr.subVectors(Zs,Ks),Wr.subVectors(Js,Zs),xs.subVectors(Ks,Js);let t=[0,-Gr.z,Gr.y,0,-Wr.z,Wr.y,0,-xs.z,xs.y,Gr.z,0,-Gr.x,Wr.z,0,-Wr.x,xs.z,0,-xs.x,-Gr.y,Gr.x,0,-Wr.y,Wr.x,0,-xs.y,xs.x,0];return!Xl(t,Ks,Zs,Js,Ja)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,Ks,Zs,Js,Ja))?!1:(Qa.crossVectors(Gr,Wr),t=[Qa.x,Qa.y,Qa.z],Xl(t,Ks,Zs,Js,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gr=[new I,new I,new I,new I,new I,new I,new I,new I],ji=new I,Za=new xn,Ks=new I,Zs=new I,Js=new I,Gr=new I,Wr=new I,xs=new I,ea=new I,Ja=new I,Qa=new I,bs=new I;function Xl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){bs.fromArray(i,s);let a=r.x*Math.abs(bs.x)+r.y*Math.abs(bs.y)+r.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Dv=new xn,ta=new I,jl=new I,yi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);let t=ta.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ta,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(jl)),this.expandByPoint(ta.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vr=new I,Yl=new I,$a=new I,qr=new I,Kl=new I,ec=new I,Zl=new I,As=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Yl.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(Yl);let s=e.distanceTo(t)*.5,o=-this.direction.dot($a),a=qr.dot(this.direction),c=-qr.dot($a),l=qr.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=s*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Yl).addScaledVector($a,f),d}intersectSphere(e,t){vr.subVectors(e.center,this.origin);let n=vr.dot(this.direction),r=vr.dot(vr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,r,s){Kl.subVectors(t,e),ec.subVectors(n,e),Zl.crossVectors(Kl,ec);let o=this.direction.dot(Zl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qr.subVectors(this.origin,e);let c=a*this.direction.dot(ec.crossVectors(qr,ec));if(c<0)return null;let l=a*this.direction.dot(Kl.cross(qr));if(l<0||c+l>o)return null;let u=-a*qr.dot(Zl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Qs.setFromMatrixColumn(e,0).length(),s=1/Qs.setFromMatrixColumn(e,1).length(),o=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fv,e,Nv)}lookAt(e,t,n){let r=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Xr.crossVectors(n,vi),Xr.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Xr.crossVectors(n,vi)),Xr.normalize(),tc.crossVectors(vi,Xr),r[0]=Xr.x,r[4]=tc.x,r[8]=vi.x,r[1]=Xr.y,r[5]=tc.y,r[9]=vi.y,r[2]=Xr.z,r[6]=tc.z,r[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],b=n[3],x=n[7],y=n[11],A=n[15],S=r[0],w=r[4],E=r[8],M=r[12],_=r[1],C=r[5],D=r[9],L=r[13],k=r[2],U=r[6],B=r[10],J=r[14],X=r[3],se=r[7],$=r[11],me=r[15];return s[0]=o*S+a*_+c*k+l*X,s[4]=o*w+a*C+c*U+l*se,s[8]=o*E+a*D+c*B+l*$,s[12]=o*M+a*L+c*J+l*me,s[1]=u*S+h*_+f*k+d*X,s[5]=u*w+h*C+f*U+d*se,s[9]=u*E+h*D+f*B+d*$,s[13]=u*M+h*L+f*J+d*me,s[2]=m*S+v*_+g*k+p*X,s[6]=m*w+v*C+g*U+p*se,s[10]=m*E+v*D+g*B+p*$,s[14]=m*M+v*L+g*J+p*me,s[3]=b*S+x*_+y*k+A*X,s[7]=b*w+x*C+y*U+A*se,s[11]=b*E+x*D+y*B+A*$,s[15]=b*M+x*L+y*J+A*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+g*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],b=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,x=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,y=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,A=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,S=t*b+n*x+r*y+s*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=b*w,e[1]=(v*f*s-h*g*s-v*r*d+n*g*d+h*r*p-n*f*p)*w,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*p+n*c*p)*w,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*w,e[4]=x*w,e[5]=(u*g*s-m*f*s+m*r*d-t*g*d-u*r*p+t*f*p)*w,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*w,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*w,e[8]=y*w,e[9]=(m*h*s-u*v*s-m*n*d+t*v*d+u*n*p-t*h*p)*w,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*p+t*a*p)*w,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*w,e[12]=A*w,e[13]=(u*v*r-m*h*r+m*n*f-t*v*f-u*n*g+t*h*g)*w,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*g-t*a*g)*w,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,m=s*h,v=o*u,g=o*h,p=a*h,b=c*l,x=c*u,y=c*h,A=n.x,S=n.y,w=n.z;return r[0]=(1-(v+p))*A,r[1]=(d+y)*A,r[2]=(m-x)*A,r[3]=0,r[4]=(d-y)*S,r[5]=(1-(f+p))*S,r[6]=(g+b)*S,r[7]=0,r[8]=(m+x)*w,r[9]=(g-b)*w,r[10]=(1-(f+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Qs.set(r[0],r[1],r[2]).length(),o=Qs.set(r[4],r[5],r[6]).length(),a=Qs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yi.copy(this);let l=1/s,u=1/o,h=1/a;return Yi.elements[0]*=l,Yi.elements[1]*=l,Yi.elements[2]*=l,Yi.elements[4]*=u,Yi.elements[5]*=u,Yi.elements[6]*=u,Yi.elements[8]*=h,Yi.elements[9]*=h,Yi.elements[10]*=h,t.setFromRotationMatrix(Yi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Er){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,m;if(a===Er)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Fc)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Er){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,d=(n+r)*u,m,v;if(a===Er)m=(o+s)*h,v=-2*h;else if(a===Fc)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qs=new I,Yi=new gt,Fv=new I(0,0,0),Nv=new I(1,1,1),Xr=new I,tc=new I,vi=new I,Xd=new gt,jd=new si,oi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Dn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jd.setFromEuler(this),this.setFromQuaternion(jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uv=0,Yd=new I,$s=new si,xr=new gt,nc=new I,na=new I,Ov=new I,kv=new si,Kd=new I(1,0,0),Zd=new I(0,1,0),Jd=new I(0,0,1),Qd={type:"added"},zv={type:"removed"},eo={type:"childadded",child:null},Jl={type:"childremoved",child:null},dn=class i extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new oi,n=new si,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ut}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nc.copy(e):nc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(na,nc,this.up):xr.lookAt(nc,na,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),$s.setFromRotationMatrix(xr),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zv),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Ov),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,kv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};dn.DEFAULT_UP=new I(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new I,br=new I,Ql=new I,yr=new I,to=new I,no=new I,$d=new I,$l=new I,eu=new I,tu=new I,nu=new Et,iu=new Et,ru=new Et,ir=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ki.subVectors(e,t),r.cross(Ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ki.subVectors(r,t),br.subVectors(n,t),Ql.subVectors(e,t);let o=Ki.dot(Ki),a=Ki.dot(br),c=Ki.dot(Ql),l=br.dot(br),u=br.dot(Ql),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,yr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yr.x),c.addScaledVector(o,yr.y),c.addScaledVector(a,yr.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return nu.setScalar(0),iu.setScalar(0),ru.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(nu,s.x),o.addScaledVector(iu,s.y),o.addScaledVector(ru,s.z),o}static isFrontFacing(e,t,n,r){return Ki.subVectors(n,t),br.subVectors(e,t),Ki.cross(br).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),br.subVectors(this.a,this.b),Ki.cross(br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;to.subVectors(r,n),no.subVectors(s,n),$l.subVectors(e,n);let c=to.dot($l),l=no.dot($l);if(c<=0&&l<=0)return t.copy(n);eu.subVectors(e,r);let u=to.dot(eu),h=no.dot(eu);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(to,o);tu.subVectors(e,s);let d=to.dot(tu),m=no.dot(tu);if(m>=0&&d<=m)return t.copy(s);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(no,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return $d.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector($d,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},ic={h:0,s:0,l:0};function su(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Vt.workingColorSpace){if(e=af(e,1),t=Dn(t,0,1),n=Dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=su(o,s,e+1/3),this.g=su(o,s,e),this.b=su(o,s,e-1/3)}return Vt.toWorkingColorSpace(this,r),this}setStyle(e,t=Yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=fp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Vt.fromWorkingColorSpace(Wn.copy(this),e),Math.round(Dn(Wn.r*255,0,255))*65536+Math.round(Dn(Wn.g*255,0,255))*256+Math.round(Dn(Wn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Wn.copy(this),t);let n=Wn.r,r=Wn.g,s=Wn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Yt){Vt.fromWorkingColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,r=Wn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(ic);let n=ha(jr.h,ic.h,t),r=ha(jr.s,ic.s,t),s=ha(jr.l,ic.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new st;st.NAMES=fp;var Bv=0,ai=class extends Qr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Ni(),this.name="",this.blending=ho,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=ma,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eu&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ud&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tn=new I,rc=new ae,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}};var Oc=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var kc=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hv=0,Li=new gt,ou=new dn,io=new I,xi=new xn,ia=new xn,zn=new I,Rt=class i extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hp(e)?kc:Oc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ut().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,n){return Li.makeTranslation(e,t,n),this.applyMatrix4(Li),this}scale(e,t,n){return Li.makeScale(e,t,n),this.applyMatrix4(Li),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xi.setFromBufferAttribute(s),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(zn.addVectors(xi.min,ia.min),xi.expandByPoint(zn),zn.addVectors(xi.max,ia.max),xi.expandByPoint(zn)):(xi.expandByPoint(ia.min),xi.expandByPoint(ia.max))}xi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)zn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(zn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)zn.fromBufferAttribute(a,l),c&&(io.fromBufferAttribute(e,l),zn.add(io)),r=Math.max(r,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new I,c[E]=new I;let l=new I,u=new I,h=new I,f=new ae,d=new ae,m=new ae,v=new I,g=new I;function p(E,M,_){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,M),m.fromBufferAttribute(s,_),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[E].add(v),a[M].add(v),a[_].add(v),c[E].add(g),c[M].add(g),c[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,M=b.length;E<M;++E){let _=b[E],C=_.start,D=_.count;for(let L=C,k=C+D;L<k;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new I,y=new I,A=new I,S=new I;function w(E){A.fromBufferAttribute(r,E),S.copy(A);let M=a[E];x.copy(M),x.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(S,M);let C=y.dot(c[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,M=b.length;E<M;++E){let _=b[E],C=_.start,D=_.count;for(let L=C,k=C+D;L<k;L+=3)w(e.getX(L+0)),w(e.getX(L+1)),w(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Ft(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},e0=new gt,ys=new As,sc=new yi,t0=new I,oc=new I,ac=new I,cc=new I,au=new I,lc=new I,n0=new I,uc=new I,ke=class extends dn{constructor(e=new Rt,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){lc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(au.fromBufferAttribute(h,e),o?lc.addScaledVector(au,u):lc.addScaledVector(au.sub(t),u))}t.add(lc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(s),ys.copy(e.ray).recast(e.near),!(sc.containsPoint(ys.origin)===!1&&(ys.intersectSphere(sc,t0)===null||ys.origin.distanceToSquared(t0)>(e.far-e.near)**2))&&(e0.copy(s).invert(),ys.copy(e.ray).applyMatrix4(e0),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,A=x;y<A;y+=3){let S=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);r=hc(this,p,e,n,l,u,h,S,w,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);r=hc(this,o,e,n,l,u,h,b,x,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,A=x;y<A;y+=3){let S=y,w=y+1,E=y+2;r=hc(this,p,e,n,l,u,h,S,w,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=g,x=g+1,y=g+2;r=hc(this,o,e,n,l,u,h,b,x,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Vv(i,e,t,n,r,s,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===$n,a),c===null)return null;uc.copy(a),uc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(uc);return l<t.near||l>t.far?null:{distance:l,point:uc.clone(),object:i}}function hc(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,oc),i.getVertexPosition(c,ac),i.getVertexPosition(l,cc);let u=Vv(i,e,t,n,oc,ac,cc,n0);if(u){let h=new I;ir.getBarycoord(n0,oc,ac,cc,h),r&&(u.uv=ir.getInterpolatedAttribute(r,a,c,l,h,new ae)),s&&(u.uv1=ir.getInterpolatedAttribute(s,a,c,l,h,new ae)),o&&(u.normal=ir.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};ir.getNormal(oc,ac,cc,f.normal),u.face=f,u.barycoord=h}return u}var ei=class i extends Rt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function m(v,g,p,b,x,y,A,S,w,E,M){let _=y/w,C=A/E,D=y/2,L=A/2,k=S/2,U=w+1,B=E+1,J=0,X=0,se=new I;for(let $=0;$<B;$++){let me=$*C-L;for(let Ye=0;Ye<U;Ye++){let Qe=Ye*_-D;se[v]=Qe*b,se[g]=me*x,se[p]=k,l.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[p]=S>0?1:-1,u.push(se.x,se.y,se.z),h.push(Ye/w),h.push(1-$/E),J+=1}}for(let $=0;$<E;$++)for(let me=0;me<w;me++){let Ye=f+me+U*$,Qe=f+me+U*($+1),Q=f+(me+1)+U*($+1),ue=f+(me+1)+U*$;c.push(Ye,Qe,ue),c.push(Qe,Q,ue),X+=6}a.addGroup(d,X,M),d+=X,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function So(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Qn(i){let e={};for(let t=0;t<i.length;t++){let n=So(i[t]);for(let r in n)e[r]=n[r]}return e}function Gv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var cf={clone:So,merge:Qn},Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=Gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zc=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Er}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yr=new I,i0=new ae,r0=new ae,Zt=class extends zc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yr.x,Yr.y).multiplyScalar(-e/Yr.z)}getViewSize(e,t){return this.getViewBounds(e,i0,r0),t.subVectors(r0,i0)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ro=-90,so=1,lh=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(ro,so,e,t);r.layers=this.layers,this.add(r);let s=new Zt(ro,so,e,t);s.layers=this.layers,this.add(s);let o=new Zt(ro,so,e,t);o.layers=this.layers,this.add(o);let a=new Zt(ro,so,e,t);a.layers=this.layers,this.add(a);let c=new Zt(ro,so,e,t);c.layers=this.layers,this.add(c);let l=new Zt(ro,so,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Er)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bc=class extends Bn{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:xo,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uh=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ei(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:rr});s.uniforms.tEquirect.value=t;let o=new ke(r,s),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Fn),new lh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},cu=new I,Xv=new I,jv=new Ut,ri=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cu.subVectors(n,t).cross(Xv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jv.getNormalMatrix(e),r=this.coplanarPoint(cu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new yi,fc=new I,wa=class{constructor(e=new ri,t=new ri,n=new ri,r=new ri,s=new ri,o=new ri){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Er){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],b=r[13],x=r[14],y=r[15];if(n[0].setComponents(c-s,f-l,g-d,y-p).normalize(),n[1].setComponents(c+s,f+l,g+d,y+p).normalize(),n[2].setComponents(c+o,f+u,g+m,y+b).normalize(),n[3].setComponents(c-o,f-u,g-m,y-b).normalize(),n[4].setComponents(c-a,f-h,g-v,y-x).normalize(),t===Er)n[5].setComponents(c+a,f+h,g+v,y+x).normalize();else if(t===Fc)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fc.x=r.normal.x>0?e.max.x:e.min.x,fc.y=r.normal.y>0?e.max.y:e.min.y,fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Yv(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Bt=class i extends Rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let b=p*f-o;for(let x=0;x<l;x++){let y=x*h-s;m.push(y,-b,0),v.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let x=b+l*p,y=b+l*(p+1),A=b+1+l*(p+1),S=b+1+l*p;d.push(x,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zv=`#ifdef USE_ALPHAHASH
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
#endif`,Jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cx=`#ifdef USE_IRIDESCENCE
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
#endif`,lx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,bx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yx=`vec3 transformedNormal = objectNormal;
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
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Yx=`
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,F1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,k1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K1=`uniform sampler2D t2D;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`#include <common>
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
}`,tb=`#if DEPTH_PACKING == 3200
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
}`,nb=`#define DISTANCE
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
}`,ib=`#define DISTANCE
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ob=`uniform float scale;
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
}`,ab=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,lb=`uniform vec3 diffuse;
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
}`,ub=`#define LAMBERT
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
}`,hb=`#define LAMBERT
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
}`,fb=`#define MATCAP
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
}`,db=`#define MATCAP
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
}`,pb=`#define NORMAL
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
}`,mb=`#define NORMAL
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
}`,gb=`#define PHONG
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
}`,vb=`#define PHONG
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
}`,xb=`#define STANDARD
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
}`,bb=`#define STANDARD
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
}`,yb=`#define TOON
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
}`,wb=`#define TOON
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
}`,_b=`uniform float size;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Sb=`uniform vec3 color;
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
}`,Tb=`uniform float rotation;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Kv,alphahash_pars_fragment:Zv,alphamap_fragment:Jv,alphamap_pars_fragment:Qv,alphatest_fragment:$v,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:rx,begin_vertex:sx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:cx,bumpmap_pars_fragment:lx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:fx,clipping_planes_vertex:dx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:vx,common:xx,cube_uv_reflection_fragment:bx,defaultnormal_vertex:yx,displacementmap_pars_vertex:wx,displacementmap_vertex:_x,emissivemap_fragment:Mx,emissivemap_pars_fragment:Ex,colorspace_fragment:Sx,colorspace_pars_fragment:Tx,envmap_fragment:Ax,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Cx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Hx,envmap_vertex:Ix,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Fx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Ox,lights_lambert_fragment:kx,lights_lambert_pars_fragment:zx,lights_pars_begin:Bx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Wx,lights_phong_pars_fragment:qx,lights_physical_fragment:Xx,lights_physical_pars_fragment:jx,lights_fragment_begin:Yx,lights_fragment_maps:Kx,lights_fragment_end:Zx,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:r1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:o1,morphinstance_vertex:a1,morphcolor_vertex:c1,morphnormal_vertex:l1,morphtarget_pars_vertex:u1,morphtarget_vertex:h1,normal_fragment_begin:f1,normal_fragment_maps:d1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:w1,opaque_fragment:_1,packing:M1,premultiplied_alpha_fragment:E1,project_vertex:S1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:I1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:F1,skinning_pars_vertex:N1,skinning_vertex:U1,skinnormal_vertex:O1,specularmap_fragment:k1,specularmap_pars_fragment:z1,tonemapping_fragment:B1,tonemapping_pars_fragment:H1,transmission_fragment:V1,transmission_pars_fragment:G1,uv_pars_fragment:W1,uv_pars_vertex:q1,uv_vertex:X1,worldpos_vertex:j1,background_vert:Y1,background_frag:K1,backgroundCube_vert:Z1,backgroundCube_frag:J1,cube_vert:Q1,cube_frag:$1,depth_vert:eb,depth_frag:tb,distanceRGBA_vert:nb,distanceRGBA_frag:ib,equirect_vert:rb,equirect_frag:sb,linedashed_vert:ob,linedashed_frag:ab,meshbasic_vert:cb,meshbasic_frag:lb,meshlambert_vert:ub,meshlambert_frag:hb,meshmatcap_vert:fb,meshmatcap_frag:db,meshnormal_vert:pb,meshnormal_frag:mb,meshphong_vert:gb,meshphong_frag:vb,meshphysical_vert:xb,meshphysical_frag:bb,meshtoon_vert:yb,meshtoon_frag:wb,points_vert:_b,points_frag:Mb,shadow_vert:Eb,shadow_frag:Sb,sprite_vert:Tb,sprite_frag:Ab},ut={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},nr={basic:{uniforms:Qn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Qn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new st(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Qn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Qn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Qn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new st(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Qn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Qn([ut.points,ut.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Qn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Qn([ut.common,ut.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Qn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Qn([ut.sprite,ut.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:Qn([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:Qn([ut.lights,ut.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};nr.physical={uniforms:Qn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var dc={r:0,b:0,g:0},_s=new oi,Rb=new gt;function Cb(i,e,t,n,r,s,o){let a=new st(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1,y=m(b);y===null?p(a,c):y&&y.isColor&&(p(y,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,x){let y=m(x);y&&(y.isCubeTexture||y.mapping===al)?(u===void 0&&(u=new ke(new ei(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:So(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),_s.copy(x.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(_s)),u.material.toneMapped=Vt.getTransfer(y.colorSpace)!==Qt,(h!==y||f!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ke(new Bt(2,2),new yt({name:"BackgroundMaterial",uniforms:So(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(y.colorSpace)!==Qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,x){b.getRGB(dc,dp(i)),n.buffers.color.setClear(dc.r,dc.g,dc.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:v,addToRenderList:g}}function Pb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,C,D,L,k){let U=!1,B=h(L,D,C);s!==B&&(s=B,l(s.object)),U=d(_,L,D,k),U&&m(_,L,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(_,C,D,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,C,D){let L=D.wireframe===!0,k=n[_.id];k===void 0&&(k={},n[_.id]=k);let U=k[C.id];U===void 0&&(U={},k[C.id]=U);let B=U[L];return B===void 0&&(B=f(c()),U[L]=B),B}function f(_){let C=[],D=[],L=[];for(let k=0;k<t;k++)C[k]=0,D[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,C,D,L){let k=s.attributes,U=C.attributes,B=0,J=D.getAttributes();for(let X in J)if(J[X].location>=0){let $=k[X],me=U[X];if(me===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(me=_.instanceColor)),$===void 0||$.attribute!==me||me&&$.data!==me.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function m(_,C,D,L){let k={},U=C.attributes,B=0,J=D.getAttributes();for(let X in J)if(J[X].location>=0){let $=U[X];$===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&($=_.instanceColor));let me={};me.attribute=$,$&&$.data&&(me.data=$.data),k[X]=me,B++}s.attributes=k,s.attributesNum=B,s.index=L}function v(){let _=s.newAttributes;for(let C=0,D=_.length;C<D;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){let D=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;D[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),k[_]!==C&&(i.vertexAttribDivisor(_,C),k[_]=C)}function b(){let _=s.newAttributes,C=s.enabledAttributes;for(let D=0,L=C.length;D<L;D++)C[D]!==_[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function x(_,C,D,L,k,U,B){B===!0?i.vertexAttribIPointer(_,C,D,k,U):i.vertexAttribPointer(_,C,D,L,k,U)}function y(_,C,D,L){v();let k=L.attributes,U=D.getAttributes(),B=C.defaultAttributeValues;for(let J in U){let X=U[J];if(X.location>=0){let se=k[J];if(se===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){let $=se.normalized,me=se.itemSize,Ye=e.get(se);if(Ye===void 0)continue;let Qe=Ye.buffer,Q=Ye.type,ue=Ye.bytesPerElement,Fe=Q===i.INT||Q===i.UNSIGNED_INT||se.gpuType===Jh;if(se.isInterleavedBufferAttribute){let ye=se.data,He=ye.stride,Te=se.offset;if(ye.isInstancedInterleavedBuffer){for(let we=0;we<X.locationSize;we++)p(X.location+we,ye.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let we=0;we<X.locationSize;we++)g(X.location+we);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let we=0;we<X.locationSize;we++)x(X.location+we,me/X.locationSize,Q,$,He*ue,(Te+me/X.locationSize*we)*ue,Fe)}else{if(se.isInstancedBufferAttribute){for(let ye=0;ye<X.locationSize;ye++)p(X.location+ye,se.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ye=0;ye<X.locationSize;ye++)g(X.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let ye=0;ye<X.locationSize;ye++)x(X.location+ye,me/X.locationSize,Q,$,me*ue,me/X.locationSize*ye*ue,Fe)}}else if(B!==void 0){let $=B[J];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(X.location,$);break;case 3:i.vertexAttrib3fv(X.location,$);break;case 4:i.vertexAttrib4fv(X.location,$);break;default:i.vertexAttrib1fv(X.location,$)}}}}b()}function A(){E();for(let _ in n){let C=n[_];for(let D in C){let L=C[D];for(let k in L)u(L[k].object),delete L[k];delete C[D]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let C=n[_.id];for(let D in C){let L=C[D];for(let k in L)u(L[k].object),delete L[k];delete C[D]}delete n[_.id]}function w(_){for(let C in n){let D=n[C];if(D[_.id]===void 0)continue;let L=D[_.id];for(let k in L)u(L[k].object),delete L[k];delete D[_.id]}}function E(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Ib(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Di&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Tr&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ji&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function Db(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ri,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let b=s?0:n,x=b*4,y=p.clippingState||null;c.value=y,y=u(m,f,x,d);for(let A=0;A!==x;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(h[x]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Fb(i){let e=new WeakMap;function t(o,a){return a===Iu?o.mapping=xo:a===Lu&&(o.mapping=bo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Iu||a===Lu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new uh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ci=class extends zc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lo=4,s0=[.125,.215,.35,.446,.526,.582],Ts=20,lu=new ci,o0=new st,uu=null,hu=0,fu=0,du=!1,Es=(1+Math.sqrt(5))/2,oo=1/Es,a0=[new I(-Es,oo,0),new I(Es,oo,0),new I(-oo,0,Es),new I(oo,0,Es),new I(0,Es,-oo),new I(0,Es,oo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],li=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){uu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,hu,fu),this._renderer.xr.enabled=du,e.scissorTest=!1,pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xo||e.mapping===bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Mn,format:Di,colorSpace:Xn,depthBuffer:!1},r=c0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nb(s)),this._blurMaterial=Ub(s,e,t)}return r}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,lu)}_sceneToCubeUV(e,t,n,r){let a=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(o0),u.toneMapping=Fi,u.autoClear=!1;let d=new Gt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new ke(new ei,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(o0),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;pc(r,b*x,p>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===xo||e.mapping===bo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=l0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;pc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,lu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=a0[(r-s-1)%a0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ke(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):Ts;g>Ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let p=[],b=0;for(let w=0;w<Ts;++w){let E=w/v,M=Math.exp(-E*E/2);p.push(M),w===0?b+=M:w<g&&(b+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let y=this._sizeLods[r],A=3*y*(r>x-lo?r-x+lo:0),S=4*(this._cubeSize-y);pc(t,A,S,3*y,2*y),c.setRenderTarget(t),c.render(h,lu)}};function Nb(i){let e=[],t=[],n=[],r=i,s=i-lo+1+s0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-lo?c=s0[o-i+lo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*d),x=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,E=S>2?0:-1,M=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];b.set(M,v*m*S),x.set(f,g*m*S);let _=[S,S,S,S,S,S];y.set(_,p*m*S)}let A=new Rt;A.setAttribute("position",new Ft(b,v)),A.setAttribute("uv",new Ft(x,g)),A.setAttribute("faceIndex",new Ft(y,p)),e.push(A),r>lo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function c0(i,e,t){let n=new $t(i,e,t);return n.texture.mapping=al,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ub(i,e,t){let n=new Float32Array(Ts),r=new I(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:lf(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function l0(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function u0(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function lf(){return`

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
	`}function Ob(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Iu||c===Lu,u=c===xo||c===bo;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new li(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new li(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ca("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function zb(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let x=0,y=b.length;x<y;x+=3){let A=b[x+0],S=b[x+1],w=b[x+2];f.push(A,S,S,w,w,A)}}else if(m!==void 0){let b=m.array;v=m.version;for(let x=0,y=b.length/3-1;x<y;x+=3){let A=x+0,S=x+1,w=x+2;f.push(A,S,S,w,w,A)}}else return;let g=new(hp(f)?kc:Oc)(f,1);g.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Bb(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*v[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Vb(i,e,t){let n=new WeakMap,r=new Et;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*h),w=new Uc(S,y,A,h);w.type=Ji,w.needsUpdate=!0;let E=x*4;for(let _=0;_<h;_++){let C=g[_],D=p[_],L=b[_],k=y*A*4*_;for(let U=0;U<C.count;U++){let B=U*E;d===!0&&(r.fromBufferAttribute(C,U),S[k+B+0]=r.x,S[k+B+1]=r.y,S[k+B+2]=r.z,S[k+B+3]=0),m===!0&&(r.fromBufferAttribute(D,U),S[k+B+4]=r.x,S[k+B+5]=r.y,S[k+B+6]=r.z,S[k+B+7]=0),v===!0&&(r.fromBufferAttribute(L,U),S[k+B+8]=r.x,S[k+B+9]=r.y,S[k+B+10]=r.z,S[k+B+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new ae(y,A)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Gb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Rs=class extends Bn{constructor(e,t,n,r,s,o,a,c,l,u=fo){if(u!==fo&&u!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fo&&(n=sr),n===void 0&&u===wo&&(n=yo),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:qn,this.minFilter=c!==void 0?c:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mp=new Bn,h0=new Rs(1,1),gp=new Uc,vp=new ch,xp=new Bc,f0=[],d0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function Lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=f0[r];if(s===void 0&&(s=new Float32Array(r),f0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hl(i,e){let t=d0[e];t===void 0&&(t=new Int32Array(e),d0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2fv(this.addr,e),Un(t,e)}}function Xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;i.uniform3fv(this.addr,e),Un(t,e)}}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4fv(this.addr,e),Un(t,e)}}function Yb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;g0.set(n),i.uniformMatrix2fv(this.addr,!1,g0),Un(t,n)}}function Kb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;m0.set(n),i.uniformMatrix3fv(this.addr,!1,m0),Un(t,n)}}function Zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;p0.set(n),i.uniformMatrix4fv(this.addr,!1,p0),Un(t,n)}}function Jb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2iv(this.addr,e),Un(t,e)}}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3iv(this.addr,e),Un(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4iv(this.addr,e),Un(t,e)}}function ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2uiv(this.addr,e),Un(t,e)}}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3uiv(this.addr,e),Un(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4uiv(this.addr,e),Un(t,e)}}function sy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(h0.compareFunction=ul,s=h0):s=mp,t.setTexture2D(e||s,r)}function oy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||vp,r)}function ay(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||xp,r)}function cy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||gp,r)}function ly(i){switch(i){case 5126:return Wb;case 35664:return qb;case 35665:return Xb;case 35666:return jb;case 35674:return Yb;case 35675:return Kb;case 35676:return Zb;case 5124:case 35670:return Jb;case 35667:case 35671:return Qb;case 35668:case 35672:return $b;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(i,e){i.uniform1fv(this.addr,e)}function hy(i,e){let t=Lo(e,this.size,2);i.uniform2fv(this.addr,t)}function fy(i,e){let t=Lo(e,this.size,3);i.uniform3fv(this.addr,t)}function dy(i,e){let t=Lo(e,this.size,4);i.uniform4fv(this.addr,t)}function py(i,e){let t=Lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function my(i,e){let t=Lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gy(i,e){let t=Lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vy(i,e){i.uniform1iv(this.addr,e)}function xy(i,e){i.uniform2iv(this.addr,e)}function by(i,e){i.uniform3iv(this.addr,e)}function yy(i,e){i.uniform4iv(this.addr,e)}function wy(i,e){i.uniform1uiv(this.addr,e)}function _y(i,e){i.uniform2uiv(this.addr,e)}function My(i,e){i.uniform3uiv(this.addr,e)}function Ey(i,e){i.uniform4uiv(this.addr,e)}function Sy(i,e,t){let n=this.cache,r=e.length,s=hl(t,r);Nn(n,s)||(i.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||mp,s[o])}function Ty(i,e,t){let n=this.cache,r=e.length,s=hl(t,r);Nn(n,s)||(i.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||vp,s[o])}function Ay(i,e,t){let n=this.cache,r=e.length,s=hl(t,r);Nn(n,s)||(i.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||xp,s[o])}function Ry(i,e,t){let n=this.cache,r=e.length,s=hl(t,r);Nn(n,s)||(i.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||gp,s[o])}function Cy(i){switch(i){case 5126:return uy;case 35664:return hy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return vy;case 35667:case 35671:return xy;case 35668:case 35672:return by;case 35669:case 35673:return yy;case 5125:return wy;case 36294:return _y;case 36295:return My;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ly(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cy(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function v0(i,e){i.seq.push(e),i.map[e.id]=e}function Py(i,e,t){let n=i.name,r=n.length;for(pu.lastIndex=0;;){let s=pu.exec(n),o=pu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){v0(t,l===void 0?new hh(a,i,e):new fh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new dh(a),v0(t,h)),t=h}}}var go=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Py(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function x0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Iy=37297,Ly=0;function Dy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var b0=new Ut;function Fy(i){Vt._getMatrix(b0,Vt.workingColorSpace,i);let e=`mat3( ${b0.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(i)){case ll:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function y0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Dy(i.getShaderSource(e),o)}else return r}function Ny(i,e){let t=Fy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Uy(i,e){let t;switch(e){case qh:t="Linear";break;case Xh:t="Reinhard";break;case jh:t="Cineon";break;case Ei:t="ACESFilmic";break;case Yh:t="AgX";break;case Kh:t="Neutral";break;case $g:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new I;function Oy(){Vt.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function zy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function By(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function la(i){return i!==""}function w0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(Hy,Gy)}var Vy=new Map;function Gy(i,e){let t=Lt[e];if(t===void 0){let n=Vy.get(e);if(n!==void 0)t=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ph(t)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(i){return i.replace(Wy,qy)}function qy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function E0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Xy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_r&&(e="SHADOWMAP_TYPE_VSM"),e}function jy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xo:case bo:e="ENVMAP_TYPE_CUBE";break;case al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bo&&(e="ENVMAP_MODE_REFRACTION"),e}function Ky(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wh:e="ENVMAP_BLENDING_MULTIPLY";break;case Jg:e="ENVMAP_BLENDING_MIX";break;case Qg:e="ENVMAP_BLENDING_ADD";break}return e}function Zy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jy(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Xy(t),l=jy(t),u=Yy(t),h=Ky(t),f=Zy(t),d=ky(t),m=zy(s),v=r.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),p.length>0&&(p+=`
`)):(g=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Uy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Ny("linearToOutputTexel",t.outputColorSpace),Oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=ph(o),o=w0(o,t),o=_0(o,t),a=ph(a),a=w0(a,t),a=_0(a,t),o=M0(o),a=M0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+g+o,y=b+p+a,A=x0(r,r.VERTEX_SHADER,x),S=x0(r,r.FRAGMENT_SHADER,y);r.attachShader(v,A),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(v).trim(),L=r.getShaderInfoLog(A).trim(),k=r.getShaderInfoLog(S).trim(),U=!0,B=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,A,S);else{let J=y0(r,A,"vertex"),X=y0(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+J+`
`+X)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||k==="")&&(B=!1);B&&(C.diagnostics={runnable:U,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:k,prefix:p}})}r.deleteShader(A),r.deleteShader(S),E=new go(r,v),M=By(r,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Iy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ly++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}var Qy=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gh(e),t.set(e,n)),n}},gh=class{constructor(e){this.id=Qy++,this.code=e,this.usedTimes=0}};function $y(i,e,t,n,r,s,o){let a=new ya,c=new mh,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,C,D,L){let k=D.fog,U=L.geometry,B=M.isMeshStandardMaterial?D.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),X=J&&J.mapping===al?J.image.height:null,se=m[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,me=$!==void 0?$.length:0,Ye=0;U.morphAttributes.position!==void 0&&(Ye=1),U.morphAttributes.normal!==void 0&&(Ye=2),U.morphAttributes.color!==void 0&&(Ye=3);let Qe,Q,ue,Fe;if(se){let W=nr[se];Qe=W.vertexShader,Q=W.fragmentShader}else Qe=M.vertexShader,Q=M.fragmentShader,c.update(M),ue=c.getVertexShaderID(M),Fe=c.getFragmentShaderID(M);let ye=i.getRenderTarget(),He=i.state.buffers.depth.getReversed(),Te=L.isInstancedMesh===!0,we=L.isBatchedMesh===!0,et=!!M.map,ee=!!M.matcap,de=!!J,F=!!M.aoMap,Ne=!!M.lightMap,Me=!!M.bumpMap,Ue=!!M.normalMap,Re=!!M.displacementMap,rt=!!M.emissiveMap,Ie=!!M.metalnessMap,P=!!M.roughnessMap,T=M.anisotropy>0,K=M.clearcoat>0,oe=M.dispersion>0,he=M.iridescence>0,ce=M.sheen>0,Ge=M.transmission>0,Pe=T&&!!M.anisotropyMap,Ve=K&&!!M.clearcoatMap,Le=K&&!!M.clearcoatNormalMap,pe=K&&!!M.clearcoatRoughnessMap,xe=he&&!!M.iridescenceMap,dt=he&&!!M.iridescenceThicknessMap,ct=ce&&!!M.sheenColorMap,Xe=ce&&!!M.sheenRoughnessMap,wt=!!M.specularMap,mt=!!M.specularColorMap,bt=!!M.specularIntensityMap,V=Ge&&!!M.transmissionMap,Oe=Ge&&!!M.thicknessMap,te=!!M.gradientMap,ge=!!M.alphaMap,Ke=M.alphaTest>0,We=!!M.alphaHash,vt=!!M.extensions,Se=Fi;M.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Se=i.toneMapping);let _e={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:Qe,fragmentShader:Q,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:Fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:we,batchingColor:we&&L._colorsTexture!==null,instancing:Te,instancingColor:Te&&L.instanceColor!==null,instancingMorph:Te&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Xn,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:ee,envMap:de,envMapMode:de&&J.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:Ne,bumpMap:Me,normalMap:Ue,displacementMap:f&&Re,emissiveMap:rt,normalMapObjectSpace:Ue&&M.normalMapType===iv,normalMapTangentSpace:Ue&&M.normalMapType===of,metalnessMap:Ie,roughnessMap:P,anisotropy:T,anisotropyMap:Pe,clearcoat:K,clearcoatMap:Ve,clearcoatNormalMap:Le,clearcoatRoughnessMap:pe,dispersion:oe,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:dt,sheen:ce,sheenColorMap:ct,sheenRoughnessMap:Xe,specularMap:wt,specularColorMap:mt,specularIntensityMap:bt,transmission:Ge,transmissionMap:V,thicknessMap:Oe,gradientMap:te,opaque:M.transparent===!1&&M.blending===ho&&M.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ke,alphaHash:We,combine:M.combine,mapUv:et&&v(M.map.channel),aoMapUv:F&&v(M.aoMap.channel),lightMapUv:Ne&&v(M.lightMap.channel),bumpMapUv:Me&&v(M.bumpMap.channel),normalMapUv:Ue&&v(M.normalMap.channel),displacementMapUv:Re&&v(M.displacementMap.channel),emissiveMapUv:rt&&v(M.emissiveMap.channel),metalnessMapUv:Ie&&v(M.metalnessMap.channel),roughnessMapUv:P&&v(M.roughnessMap.channel),anisotropyMapUv:Pe&&v(M.anisotropyMap.channel),clearcoatMapUv:Ve&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Le&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&v(M.sheenRoughnessMap.channel),specularMapUv:wt&&v(M.specularMap.channel),specularColorMapUv:mt&&v(M.specularColorMap.channel),specularIntensityMapUv:bt&&v(M.specularIntensityMap.channel),transmissionMapUv:V&&v(M.transmissionMap.channel),thicknessMapUv:Oe&&v(M.thicknessMap.channel),alphaMapUv:ge&&v(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ue||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(et||ge),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:He,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ye,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&Vt.getTransfer(M.map.colorSpace)===Qt,decodeVideoTextureEmissive:rt&&M.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(M.emissiveMap.colorSpace)===Qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Dt,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)_.push(C),_.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(_,M),x(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function x(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let _=m[M.type],C;if(_){let D=nr[_];C=cf.clone(D.uniforms)}else C=M.uniforms;return C}function A(M,_){let C;for(let D=0,L=u.length;D<L;D++){let k=u[D];if(k.cacheKey===_){C=k,++C.usedTimes;break}}return C===void 0&&(C=new Jy(i,_,M,s),u.push(C)),C}function S(M){if(--M.usedTimes===0){let _=u.indexOf(M);u[_]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:E}}function ew(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function tw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function S0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function T0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||tw),n.length>1&&n.sort(f||S0),r.length>1&&r.sort(f||S0)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function nw(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new T0,i.set(n,[o])):r>=s.length?(o=new T0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function iw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new st};break;case"SpotLight":t={position:new I,direction:new I,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function rw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var sw=0;function ow(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function aw(i){let e=new iw,t=rw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let r=new I,s=new gt,o=new gt;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,b=0,x=0,y=0,A=0,S=0,w=0;l.sort(ow);for(let M=0,_=l.length;M<_;M++){let C=l[M],D=C.color,L=C.intensity,k=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*L,h+=D.g*L,f+=D.b*L;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],L);w++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,X=t.get(C);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=C.shadow.matrix,b++}n.directional[d]=B,d++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(D).multiplyScalar(L),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[v]=B;let J=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,J.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=J.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=U,y++}v++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(D).multiplyScalar(L),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=B,g++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let J=C.shadow,X=t.get(C);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=C.shadow.matrix,x++}n.point[m]=B,m++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(L),B.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==x||E.numSpotShadows!==y||E.numSpotMaps!==A||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,E.directionalLength=d,E.pointLength=m,E.spotLength=v,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=x,E.numSpotShadows=y,E.numSpotMaps=A,E.numLightProbes=w,n.version=sw++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let x=l[p];if(x.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function A0(i){let e=new aw(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function cw(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new A0(i),e.set(r,[a])):s>=o.length?(a=new A0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var _a=class extends ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vh=class extends ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},lw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uw=`uniform sampler2D shadow_pass;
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
}`;function hw(i,e,t){let n=new wa,r=new ae,s=new ae,o=new Et,a=new _a({depthPacking:sf}),c=new vh,l={},u=t.maxTextureSize,h={[$n]:ln,[ln]:$n,[Dt]:Dt},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:lw,fragmentShader:uw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ke(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let p=this.type;this.render=function(S,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(rr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==_r&&this.type===_r,k=p===_r&&this.type!==_r;for(let U=0,B=S.length;U<B;U++){let J=S[U],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let se=X.getFrameExtents();if(r.multiply(se),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,X.mapSize.y=s.y)),X.map===null||L===!0||k===!0){let me=this.type!==_r?{minFilter:qn,magFilter:qn}:{};X.map!==null&&X.map.dispose(),X.map=new $t(r.x,r.y,me),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let $=X.getViewportCount();for(let me=0;me<$;me++){let Ye=X.getViewport(me);o.set(s.x*Ye.x,s.y*Ye.y,s.x*Ye.z,s.y*Ye.w),D.viewport(o),X.updateMatrices(J,me),n=X.getFrustum(),y(w,E,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===_r&&b(X,E),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,_,C)};function b(S,w){let E=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new $t(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,E,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,E,d,v,null)}function x(S,w,E,M){let _=null,C=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)_=C;else if(_=E.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=_.uuid,L=w.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let U=k[L];U===void 0&&(U=_.clone(),k[L]=U,w.addEventListener("dispose",A)),_=U}if(_.visible=w.visible,_.wireframe=w.wireframe,M===_r?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:h[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=E}return _}function y(S,w,E,M,_){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===_r)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let L=e.update(S),k=S.material;if(Array.isArray(k)){let U=L.groups;for(let B=0,J=U.length;B<J;B++){let X=U[B],se=k[X.materialIndex];if(se&&se.visible){let $=x(S,se,M,_);S.onBeforeShadow(i,S,w,E,L,$,X),i.renderBufferDirect(E,null,L,$,S,X),S.onAfterShadow(i,S,w,E,L,$,X)}}}else if(k.visible){let U=x(S,k,M,_);S.onBeforeShadow(i,S,w,E,L,U,null),i.renderBufferDirect(E,null,L,U,S,null),S.onAfterShadow(i,S,w,E,L,U,null)}}let D=S.children;for(let L=0,k=D.length;L<k;L++)y(D[L],w,E,M,_)}function A(S){S.target.removeEventListener("dispose",A);for(let E in l){let M=l[E],_=S.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var fw={[Su]:Tu,[ga]:Cu,[Au]:Pu,[vo]:Ru,[Tu]:Su,[Cu]:ga,[Pu]:Au,[Ru]:vo};function dw(i,e){function t(){let V=!1,Oe=new Et,te=null,ge=new Et(0,0,0,0);return{setMask:function(Ke){te!==Ke&&!V&&(i.colorMask(Ke,Ke,Ke,Ke),te=Ke)},setLocked:function(Ke){V=Ke},setClear:function(Ke,We,vt,Se,_e){_e===!0&&(Ke*=Se,We*=Se,vt*=Se),Oe.set(Ke,We,vt,Se),ge.equals(Oe)===!1&&(i.clearColor(Ke,We,vt,Se),ge.copy(Oe))},reset:function(){V=!1,te=null,ge.set(-1,0,0,0)}}}function n(){let V=!1,Oe=!1,te=null,ge=null,Ke=null;return{setReversed:function(We){if(Oe!==We){let vt=e.get("EXT_clip_control");Oe?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT);let Se=Ke;Ke=null,this.setClear(Se)}Oe=We},getReversed:function(){return Oe},setTest:function(We){We?ye(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(We){te!==We&&!V&&(i.depthMask(We),te=We)},setFunc:function(We){if(Oe&&(We=fw[We]),ge!==We){switch(We){case Su:i.depthFunc(i.NEVER);break;case Tu:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case Au:i.depthFunc(i.EQUAL);break;case Ru:i.depthFunc(i.GEQUAL);break;case Cu:i.depthFunc(i.GREATER);break;case Pu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=We}},setLocked:function(We){V=We},setClear:function(We){Ke!==We&&(Oe&&(We=1-We),i.clearDepth(We),Ke=We)},reset:function(){V=!1,te=null,ge=null,Ke=null,Oe=!1}}}function r(){let V=!1,Oe=null,te=null,ge=null,Ke=null,We=null,vt=null,Se=null,_e=null;return{setTest:function(W){V||(W?ye(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(W){Oe!==W&&!V&&(i.stencilMask(W),Oe=W)},setFunc:function(W,N,Y){(te!==W||ge!==N||Ke!==Y)&&(i.stencilFunc(W,N,Y),te=W,ge=N,Ke=Y)},setOp:function(W,N,Y){(We!==W||vt!==N||Se!==Y)&&(i.stencilOp(W,N,Y),We=W,vt=N,Se=Y)},setLocked:function(W){V=W},setClear:function(W){_e!==W&&(i.clearStencil(W),_e=W)},reset:function(){V=!1,Oe=null,te=null,ge=null,Ke=null,We=null,vt=null,Se=null,_e=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,x=null,y=null,A=null,S=null,w=new st(0,0,0),E=0,M=!1,_=null,C=null,D=null,L=null,k=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=J>=2);let se=null,$={},me=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),Qe=new Et().fromArray(me),Q=new Et().fromArray(Ye);function ue(V,Oe,te,ge){let Ke=new Uint8Array(4),We=i.createTexture();i.bindTexture(V,We),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<te;vt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Oe,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ke):i.texImage2D(Oe+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ke);return We}let Fe={};Fe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(i.DEPTH_TEST),o.setFunc(vo),Me(!1),Ue(Cd),ye(i.CULL_FACE),F(rr);function ye(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function He(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Te(V,Oe){return h[V]!==Oe?(i.bindFramebuffer(V,Oe),h[V]=Oe,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Oe),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Oe),!0):!1}function we(V,Oe){let te=d,ge=!1;if(V){te=f.get(Oe),te===void 0&&(te=[],f.set(Oe,te));let Ke=V.textures;if(te.length!==Ke.length||te[0]!==i.COLOR_ATTACHMENT0){for(let We=0,vt=Ke.length;We<vt;We++)te[We]=i.COLOR_ATTACHMENT0+We;te.length=Ke.length,ge=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ge=!0);ge&&i.drawBuffers(te)}function et(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let ee={[Ss]:i.FUNC_ADD,[Ng]:i.FUNC_SUBTRACT,[Ug]:i.FUNC_REVERSE_SUBTRACT};ee[Og]=i.MIN,ee[kg]=i.MAX;let de={[zg]:i.ZERO,[Na]:i.ONE,[Bg]:i.SRC_COLOR,[Eu]:i.SRC_ALPHA,[Xg]:i.SRC_ALPHA_SATURATE,[Wg]:i.DST_COLOR,[Vg]:i.DST_ALPHA,[Hg]:i.ONE_MINUS_SRC_COLOR,[ma]:i.ONE_MINUS_SRC_ALPHA,[qg]:i.ONE_MINUS_DST_COLOR,[Gg]:i.ONE_MINUS_DST_ALPHA,[jg]:i.CONSTANT_COLOR,[Yg]:i.ONE_MINUS_CONSTANT_COLOR,[Kg]:i.CONSTANT_ALPHA,[Zg]:i.ONE_MINUS_CONSTANT_ALPHA};function F(V,Oe,te,ge,Ke,We,vt,Se,_e,W){if(V===rr){v===!0&&(He(i.BLEND),v=!1);return}if(v===!1&&(ye(i.BLEND),v=!0),V!==ol){if(V!==g||W!==M){if((p!==Ss||y!==Ss)&&(i.blendEquation(i.FUNC_ADD),p=Ss,y=Ss),W)switch(V){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.ONE,i.ONE);break;case Pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,x=null,A=null,S=null,w.set(0,0,0),E=0,g=V,M=W}return}Ke=Ke||Oe,We=We||te,vt=vt||ge,(Oe!==p||Ke!==y)&&(i.blendEquationSeparate(ee[Oe],ee[Ke]),p=Oe,y=Ke),(te!==b||ge!==x||We!==A||vt!==S)&&(i.blendFuncSeparate(de[te],de[ge],de[We],de[vt]),b=te,x=ge,A=We,S=vt),(Se.equals(w)===!1||_e!==E)&&(i.blendColor(Se.r,Se.g,Se.b,_e),w.copy(Se),E=_e),g=V,M=!1}function Ne(V,Oe){V.side===Dt?He(i.CULL_FACE):ye(i.CULL_FACE);let te=V.side===ln;Oe&&(te=!te),Me(te),V.blending===ho&&V.transparent===!1?F(rr):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let ge=V.stencilWrite;a.setTest(ge),ge&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),rt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(V){_!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),_=V)}function Ue(V){V!==Dg?(ye(i.CULL_FACE),V!==C&&(V===Cd?i.cullFace(i.BACK):V===Fg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),C=V}function Re(V){V!==D&&(B&&i.lineWidth(V),D=V)}function rt(V,Oe,te){V?(ye(i.POLYGON_OFFSET_FILL),(L!==Oe||k!==te)&&(i.polygonOffset(Oe,te),L=Oe,k=te)):He(i.POLYGON_OFFSET_FILL)}function Ie(V){V?ye(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function P(V){V===void 0&&(V=i.TEXTURE0+U-1),se!==V&&(i.activeTexture(V),se=V)}function T(V,Oe,te){te===void 0&&(se===null?te=i.TEXTURE0+U-1:te=se);let ge=$[te];ge===void 0&&(ge={type:void 0,texture:void 0},$[te]=ge),(ge.type!==V||ge.texture!==Oe)&&(se!==te&&(i.activeTexture(te),se=te),i.bindTexture(V,Oe||Fe[V]),ge.type=V,ge.texture=Oe)}function K(){let V=$[se];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function oe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ge(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(V){Qe.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Qe.copy(V))}function Xe(V){Q.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Q.copy(V))}function wt(V,Oe){let te=l.get(Oe);te===void 0&&(te=new WeakMap,l.set(Oe,te));let ge=te.get(V);ge===void 0&&(ge=i.getUniformBlockIndex(Oe,V.name),te.set(V,ge))}function mt(V,Oe){let ge=l.get(Oe).get(V);c.get(Oe)!==ge&&(i.uniformBlockBinding(Oe,ge,V.__bindingPointIndex),c.set(Oe,ge))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,$={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,x=null,y=null,A=null,S=null,w=new st(0,0,0),E=0,M=!1,_=null,C=null,D=null,L=null,k=null,Qe.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:He,bindFramebuffer:Te,drawBuffers:we,useProgram:et,setBlending:F,setMaterial:Ne,setFlipSided:Me,setCullFace:Ue,setLineWidth:Re,setPolygonOffset:rt,setScissorTest:Ie,activeTexture:P,bindTexture:T,unbindTexture:K,compressedTexImage2D:oe,compressedTexImage3D:he,texImage2D:xe,texImage3D:dt,updateUBOMapping:wt,uniformBlockBinding:mt,texStorage2D:Le,texStorage3D:pe,texSubImage2D:ce,texSubImage3D:Ge,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ve,scissor:ct,viewport:Xe,reset:bt}}function R0(i,e,t,n){let r=pw(n);switch(t){case rp:return i*e;case op:return i*e;case ap:return i*e*2;case ef:return i*e/r.components*r.byteLength;case tf:return i*e/r.components*r.byteLength;case cp:return i*e*2/r.components*r.byteLength;case nf:return i*e*2/r.components*r.byteLength;case sp:return i*e*3/r.components*r.byteLength;case Di:return i*e*4/r.components*r.byteLength;case rf:return i*e*4/r.components*r.byteLength;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fu:case Uu:return Math.max(i,16)*Math.max(e,8)/4;case Du:case Nu:return Math.max(i,8)*Math.max(e,8)/2;case Ou:case ku:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ju:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $u:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dc:case eh:case th:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lp:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ih:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pw(i){switch(i){case Tr:case tp:return{byteLength:1,components:1};case xa:case np:case Mn:return{byteLength:2,components:1};case Qh:case $h:return{byteLength:2,components:4};case sr:case Jh:case Ji:return{byteLength:4,components:1};case ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function mw(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):ba("canvas")}function v(P,T,K){let oe=1,he=Ie(P);if((he.width>K||he.height>K)&&(oe=K/Math.max(he.width,he.height)),oe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ce=Math.floor(oe*he.width),Ge=Math.floor(oe*he.height);h===void 0&&(h=m(ce,Ge));let Pe=T?m(ce,Ge):h;return Pe.width=ce,Pe.height=Ge,Pe.getContext("2d").drawImage(P,0,0,ce,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ce+"x"+Ge+")."),Pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,K,oe,he=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ce=T;if(T===i.RED&&(K===i.FLOAT&&(ce=i.R32F),K===i.HALF_FLOAT&&(ce=i.R16F),K===i.UNSIGNED_BYTE&&(ce=i.R8)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.R8UI),K===i.UNSIGNED_SHORT&&(ce=i.R16UI),K===i.UNSIGNED_INT&&(ce=i.R32UI),K===i.BYTE&&(ce=i.R8I),K===i.SHORT&&(ce=i.R16I),K===i.INT&&(ce=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ce=i.RG32F),K===i.HALF_FLOAT&&(ce=i.RG16F),K===i.UNSIGNED_BYTE&&(ce=i.RG8)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RG8UI),K===i.UNSIGNED_SHORT&&(ce=i.RG16UI),K===i.UNSIGNED_INT&&(ce=i.RG32UI),K===i.BYTE&&(ce=i.RG8I),K===i.SHORT&&(ce=i.RG16I),K===i.INT&&(ce=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),K===i.UNSIGNED_INT&&(ce=i.RGB32UI),K===i.BYTE&&(ce=i.RGB8I),K===i.SHORT&&(ce=i.RGB16I),K===i.INT&&(ce=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),K===i.UNSIGNED_INT&&(ce=i.RGBA32UI),K===i.BYTE&&(ce=i.RGBA8I),K===i.SHORT&&(ce=i.RGBA16I),K===i.INT&&(ce=i.RGBA32I)),T===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),T===i.RGBA){let Ge=he?ll:Vt.getTransfer(oe);K===i.FLOAT&&(ce=i.RGBA32F),K===i.HALF_FLOAT&&(ce=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ce=Ge===Qt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(P,T){let K;return P?T===null||T===sr||T===yo?K=i.DEPTH24_STENCIL8:T===Ji?K=i.DEPTH32F_STENCIL8:T===xa&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===sr||T===yo?K=i.DEPTH_COMPONENT24:T===Ji?K=i.DEPTH_COMPONENT32F:T===xa&&(K=i.DEPTH_COMPONENT16),K}function A(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==qn&&P.minFilter!==Fn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&u.delete(T)}function w(P){let T=P.target;T.removeEventListener("dispose",w),_(T)}function E(P){let T=n.get(P);if(T.__webglInit===void 0)return;let K=P.source,oe=f.get(K);if(oe){let he=oe[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(P),Object.keys(oe).length===0&&f.delete(K)}n.remove(P)}function M(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let K=P.source,oe=f.get(K);delete oe[T.__cacheKey],o.memory.textures--}function _(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let he=0;he<T.__webglFramebuffer[oe].length;he++)i.deleteFramebuffer(T.__webglFramebuffer[oe][he]);else i.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[oe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let K=P.textures;for(let oe=0,he=K.length;oe<he;oe++){let ce=n.get(K[oe]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(K[oe])}n.remove(P)}let C=0;function D(){C=0}function L(){let P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function k(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function U(P,T){let K=n.get(P);if(P.isVideoTexture&&Re(P),P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){let oe=P.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(K,P,T);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function B(P,T){let K=n.get(P);if(P.version>0&&K.__version!==P.version){Q(K,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function J(P,T){let K=n.get(P);if(P.version>0&&K.__version!==P.version){Q(K,P,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function X(P,T){let K=n.get(P);if(P.version>0&&K.__version!==P.version){ue(K,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let se={[bi]:i.REPEAT,[Mr]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},$={[qn]:i.NEAREST,[Zh]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[ua]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},me={[rv]:i.NEVER,[uv]:i.ALWAYS,[sv]:i.LESS,[ul]:i.LEQUAL,[ov]:i.EQUAL,[lv]:i.GEQUAL,[av]:i.GREATER,[cv]:i.NOTEQUAL};function Ye(P,T){if(T.type===Ji&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Fn||T.magFilter===ua||T.magFilter===co||T.magFilter===An||T.minFilter===Fn||T.minFilter===ua||T.minFilter===co||T.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,se[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,se[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,se[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,$[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qn||T.minFilter!==co&&T.minFilter!==An||T.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Qe(P,T){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let oe=T.source,he=f.get(oe);he===void 0&&(he={},f.set(oe,he));let ce=k(T);if(ce!==P.__cacheKey){he[ce]===void 0&&(he[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),he[ce].usedTimes++;let Ge=he[P.__cacheKey];Ge!==void 0&&(he[P.__cacheKey].usedTimes--,Ge.usedTimes===0&&M(T)),P.__cacheKey=ce,P.__webglTexture=he[ce].texture}return K}function Q(P,T,K){let oe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=i.TEXTURE_3D);let he=Qe(P,T),ce=T.source;t.bindTexture(oe,P.__webglTexture,i.TEXTURE0+K);let Ge=n.get(ce);if(ce.version!==Ge.__version||he===!0){t.activeTexture(i.TEXTURE0+K);let Pe=Vt.getPrimaries(Vt.workingColorSpace),Ve=T.colorSpace===Kr?null:Vt.getPrimaries(T.colorSpace),Le=T.colorSpace===Kr||Pe===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let pe=v(T.image,!1,r.maxTextureSize);pe=rt(T,pe);let xe=s.convert(T.format,T.colorSpace),dt=s.convert(T.type),ct=x(T.internalFormat,xe,dt,T.colorSpace,T.isVideoTexture);Ye(oe,T);let Xe,wt=T.mipmaps,mt=T.isVideoTexture!==!0,bt=Ge.__version===void 0||he===!0,V=ce.dataReady,Oe=A(T,pe);if(T.isDepthTexture)ct=y(T.format===wo,T.type),bt&&(mt?t.texStorage2D(i.TEXTURE_2D,1,ct,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ct,pe.width,pe.height,0,xe,dt,null));else if(T.isDataTexture)if(wt.length>0){mt&&bt&&t.texStorage2D(i.TEXTURE_2D,Oe,ct,wt[0].width,wt[0].height);for(let te=0,ge=wt.length;te<ge;te++)Xe=wt[te],mt?V&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Xe.width,Xe.height,xe,dt,Xe.data):t.texImage2D(i.TEXTURE_2D,te,ct,Xe.width,Xe.height,0,xe,dt,Xe.data);T.generateMipmaps=!1}else mt?(bt&&t.texStorage2D(i.TEXTURE_2D,Oe,ct,pe.width,pe.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,xe,dt,pe.data)):t.texImage2D(i.TEXTURE_2D,0,ct,pe.width,pe.height,0,xe,dt,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){mt&&bt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ct,wt[0].width,wt[0].height,pe.depth);for(let te=0,ge=wt.length;te<ge;te++)if(Xe=wt[te],T.format!==Di)if(xe!==null)if(mt){if(V)if(T.layerUpdates.size>0){let Ke=R0(Xe.width,Xe.height,T.format,T.type);for(let We of T.layerUpdates){let vt=Xe.data.subarray(We*Ke/Xe.data.BYTES_PER_ELEMENT,(We+1)*Ke/Xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,We,Xe.width,Xe.height,1,xe,vt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Xe.width,Xe.height,pe.depth,xe,Xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ct,Xe.width,Xe.height,pe.depth,0,Xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Xe.width,Xe.height,pe.depth,xe,dt,Xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ct,Xe.width,Xe.height,pe.depth,0,xe,dt,Xe.data)}else{mt&&bt&&t.texStorage2D(i.TEXTURE_2D,Oe,ct,wt[0].width,wt[0].height);for(let te=0,ge=wt.length;te<ge;te++)Xe=wt[te],T.format!==Di?xe!==null?mt?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Xe.width,Xe.height,xe,Xe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ct,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?V&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Xe.width,Xe.height,xe,dt,Xe.data):t.texImage2D(i.TEXTURE_2D,te,ct,Xe.width,Xe.height,0,xe,dt,Xe.data)}else if(T.isDataArrayTexture)if(mt){if(bt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ct,pe.width,pe.height,pe.depth),V)if(T.layerUpdates.size>0){let te=R0(pe.width,pe.height,T.format,T.type);for(let ge of T.layerUpdates){let Ke=pe.data.subarray(ge*te/pe.data.BYTES_PER_ELEMENT,(ge+1)*te/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,pe.width,pe.height,1,xe,dt,Ke)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,xe,dt,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,pe.width,pe.height,pe.depth,0,xe,dt,pe.data);else if(T.isData3DTexture)mt?(bt&&t.texStorage3D(i.TEXTURE_3D,Oe,ct,pe.width,pe.height,pe.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,xe,dt,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ct,pe.width,pe.height,pe.depth,0,xe,dt,pe.data);else if(T.isFramebufferTexture){if(bt)if(mt)t.texStorage2D(i.TEXTURE_2D,Oe,ct,pe.width,pe.height);else{let te=pe.width,ge=pe.height;for(let Ke=0;Ke<Oe;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,ct,te,ge,0,xe,dt,null),te>>=1,ge>>=1}}else if(wt.length>0){if(mt&&bt){let te=Ie(wt[0]);t.texStorage2D(i.TEXTURE_2D,Oe,ct,te.width,te.height)}for(let te=0,ge=wt.length;te<ge;te++)Xe=wt[te],mt?V&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,xe,dt,Xe):t.texImage2D(i.TEXTURE_2D,te,ct,xe,dt,Xe);T.generateMipmaps=!1}else if(mt){if(bt){let te=Ie(pe);t.texStorage2D(i.TEXTURE_2D,Oe,ct,te.width,te.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,dt,pe)}else t.texImage2D(i.TEXTURE_2D,0,ct,xe,dt,pe);g(T)&&p(oe),Ge.__version=ce.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ue(P,T,K){if(T.image.length!==6)return;let oe=Qe(P,T),he=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let ce=n.get(he);if(he.version!==ce.__version||oe===!0){t.activeTexture(i.TEXTURE0+K);let Ge=Vt.getPrimaries(Vt.workingColorSpace),Pe=T.colorSpace===Kr?null:Vt.getPrimaries(T.colorSpace),Ve=T.colorSpace===Kr||Ge===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Le=T.isCompressedTexture||T.image[0].isCompressedTexture,pe=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let ge=0;ge<6;ge++)!Le&&!pe?xe[ge]=v(T.image[ge],!0,r.maxCubemapSize):xe[ge]=pe?T.image[ge].image:T.image[ge],xe[ge]=rt(T,xe[ge]);let dt=xe[0],ct=s.convert(T.format,T.colorSpace),Xe=s.convert(T.type),wt=x(T.internalFormat,ct,Xe,T.colorSpace),mt=T.isVideoTexture!==!0,bt=ce.__version===void 0||oe===!0,V=he.dataReady,Oe=A(T,dt);Ye(i.TEXTURE_CUBE_MAP,T);let te;if(Le){mt&&bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,wt,dt.width,dt.height);for(let ge=0;ge<6;ge++){te=xe[ge].mipmaps;for(let Ke=0;Ke<te.length;Ke++){let We=te[Ke];T.format!==Di?ct!==null?mt?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,We.width,We.height,ct,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,wt,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,We.width,We.height,ct,Xe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,wt,We.width,We.height,0,ct,Xe,We.data)}}}else{if(te=T.mipmaps,mt&&bt){te.length>0&&Oe++;let ge=Ie(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,wt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(pe){mt?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,xe[ge].width,xe[ge].height,ct,Xe,xe[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,wt,xe[ge].width,xe[ge].height,0,ct,Xe,xe[ge].data);for(let Ke=0;Ke<te.length;Ke++){let vt=te[Ke].image[ge].image;mt?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,vt.width,vt.height,ct,Xe,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,wt,vt.width,vt.height,0,ct,Xe,vt.data)}}else{mt?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ct,Xe,xe[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,wt,ct,Xe,xe[ge]);for(let Ke=0;Ke<te.length;Ke++){let We=te[Ke];mt?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,ct,Xe,We.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,wt,ct,Xe,We.image[ge])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),ce.__version=he.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Fe(P,T,K,oe,he,ce){let Ge=s.convert(K.format,K.colorSpace),Pe=s.convert(K.type),Ve=x(K.internalFormat,Ge,Pe,K.colorSpace),Le=n.get(T),pe=n.get(K);if(pe.__renderTarget=T,!Le.__hasExternalTextures){let xe=Math.max(1,T.width>>ce),dt=Math.max(1,T.height>>ce);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ce,Ve,xe,dt,T.depth,0,Ge,Pe,null):t.texImage2D(he,ce,Ve,xe,dt,0,Ge,Pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,he,pe.__webglTexture,0,Me(T)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,he,pe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(P,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let oe=T.depthTexture,he=oe&&oe.isDepthTexture?oe.type:null,ce=y(T.stencilBuffer,he),Ge=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=Me(T);Ue(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,ce,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ce,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,P)}else{let oe=T.textures;for(let he=0;he<oe.length;he++){let ce=oe[he],Ge=s.convert(ce.format,ce.colorSpace),Pe=s.convert(ce.type),Ve=x(ce.internalFormat,Ge,Pe,ce.colorSpace),Le=Me(T);K&&Ue(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Ve,T.width,T.height):Ue(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Ve,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(T.depthTexture);oe.__renderTarget=T,(!oe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let he=oe.__webglTexture,ce=Me(T);if(T.depthTexture.format===fo)Ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(T.depthTexture.format===wo)Ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Te(P){let T=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let oe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){let he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",he)};oe.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=oe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");He(T.__webglFramebuffer,P)}else if(K){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=i.createRenderbuffer(),ye(T.__webglDepthbuffer[oe],P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ye(T.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(P,T,K){let oe=n.get(P);T!==void 0&&Fe(oe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Te(P)}function et(P){let T=P.texture,K=n.get(P),oe=n.get(T);P.addEventListener("dispose",w);let he=P.textures,ce=P.isWebGLCubeRenderTarget===!0,Ge=he.length>1;if(Ge||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=T.version,o.memory.textures++),ce){K.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[Pe]=[];for(let Ve=0;Ve<T.mipmaps.length;Ve++)K.__webglFramebuffer[Pe][Ve]=i.createFramebuffer()}else K.__webglFramebuffer[Pe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)K.__webglFramebuffer[Pe]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let Pe=0,Ve=he.length;Pe<Ve;Pe++){let Le=n.get(he[Pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Ue(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Pe=0;Pe<he.length;Pe++){let Ve=he[Pe];K.__webglColorRenderbuffer[Pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Pe]);let Le=s.convert(Ve.format,Ve.colorSpace),pe=s.convert(Ve.type),xe=x(Ve.internalFormat,Le,pe,Ve.colorSpace,P.isXRRenderTarget===!0),dt=Me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,xe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,K.__webglColorRenderbuffer[Pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,T);for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ve=0;Ve<T.mipmaps.length;Ve++)Fe(K.__webglFramebuffer[Pe][Ve],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ve);else Fe(K.__webglFramebuffer[Pe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Pe=0,Ve=he.length;Pe<Ve;Pe++){let Le=he[Pe],pe=n.get(Le);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),Ye(i.TEXTURE_2D,Le),Fe(K.__webglFramebuffer,P,Le,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,0),g(Le)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Pe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Pe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,oe.__webglTexture),Ye(Pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ve=0;Ve<T.mipmaps.length;Ve++)Fe(K.__webglFramebuffer[Ve],P,T,i.COLOR_ATTACHMENT0,Pe,Ve);else Fe(K.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Pe,0);g(T)&&p(Pe),t.unbindTexture()}P.depthBuffer&&Te(P)}function ee(P){let T=P.textures;for(let K=0,oe=T.length;K<oe;K++){let he=T[K];if(g(he)){let ce=b(P),Ge=n.get(he).__webglTexture;t.bindTexture(ce,Ge),p(ce),t.unbindTexture()}}}let de=[],F=[];function Ne(P){if(P.samples>0){if(Ue(P)===!1){let T=P.textures,K=P.width,oe=P.height,he=i.COLOR_BUFFER_BIT,ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(P),Pe=T.length>1;if(Pe)for(let Ve=0;Ve<T.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ve=0;Ve<T.length;Ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ve]);let Le=n.get(T[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,K,oe,0,0,K,oe,he,i.NEAREST),c===!0&&(de.length=0,F.length=0,de.push(i.COLOR_ATTACHMENT0+Ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(de.push(ce),F.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pe)for(let Ve=0;Ve<T.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ve]);let Le=n.get(T[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Me(P){return Math.min(r.maxSamples,P.samples)}function Ue(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Re(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function rt(P,T){let K=P.colorSpace,oe=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Xn&&K!==Kr&&(Vt.getTransfer(K)===Qt?(oe!==Di||he!==Tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function Ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=we,this.setupRenderTarget=et,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Ue}function gw(i,e){function t(n,r=Kr){let s,o=Vt.getTransfer(r);if(n===Tr)return i.UNSIGNED_BYTE;if(n===Qh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ip)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tp)return i.BYTE;if(n===np)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===Jh)return i.INT;if(n===sr)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===rp)return i.ALPHA;if(n===sp)return i.RGB;if(n===Di)return i.RGBA;if(n===op)return i.LUMINANCE;if(n===ap)return i.LUMINANCE_ALPHA;if(n===fo)return i.DEPTH_COMPONENT;if(n===wo)return i.DEPTH_STENCIL;if(n===ef)return i.RED;if(n===tf)return i.RED_INTEGER;if(n===cp)return i.RG;if(n===nf)return i.RG_INTEGER;if(n===rf)return i.RGBA_INTEGER;if(n===Cc||n===Pc||n===Ic||n===Lc)if(o===Qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Cc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Cc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ic)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Du||n===Fu||n===Nu||n===Uu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Du)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ou||n===ku||n===zu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ou||n===ku)return o===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===zu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bu||n===Hu||n===Vu||n===Gu||n===Wu||n===qu||n===Xu||n===ju||n===Yu||n===Ku||n===Zu||n===Ju||n===Qu||n===$u)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ju)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ku)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ju)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qu)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$u)return o===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===eh||n===th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Dc)return o===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lp||n===nh||n===ih||n===rh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Dc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ih)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xh=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vw={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vw)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bw=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Bn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:xw,fragmentShader:bw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends Qr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=new bh,g=t.getContextAttributes(),p=null,b=null,x=[],y=[],A=new ae,S=null,w=new Zt;w.viewport=new Et;let E=new Zt;E.viewport=new Et;let M=[w,E],_=new xh,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ue=x[Q];return ue===void 0&&(ue=new fa,x[Q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Q){let ue=x[Q];return ue===void 0&&(ue=new fa,x[Q]=ue),ue.getGripSpace()},this.getHand=function(Q){let ue=x[Q];return ue===void 0&&(ue=new fa,x[Q]=ue),ue.getHandSpace()};function L(Q){let ue=y.indexOf(Q.inputSource);if(ue===-1)return;let Fe=x[ue];Fe!==void 0&&(Fe.update(Q.inputSource,Q.frame,l||o),Fe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",U);for(let Q=0;Q<x.length;Q++){let ue=y[Q];ue!==null&&(y[Q]=null,x[Q].disconnect(ue))}C=null,D=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,r=null,b=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",k),r.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),r.renderState.layers===void 0){let ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new $t(d.framebufferWidth,d.framebufferHeight,{format:Di,type:Tr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ue=null,Fe=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=g.stencil?wo:fo,Fe=g.stencil?yo:sr);let He={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(He),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new $t(f.textureWidth,f.textureHeight,{format:Di,type:Tr,depthTexture:new Rs(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(Q){for(let ue=0;ue<Q.removed.length;ue++){let Fe=Q.removed[ue],ye=y.indexOf(Fe);ye>=0&&(y[ye]=null,x[ye].disconnect(Fe))}for(let ue=0;ue<Q.added.length;ue++){let Fe=Q.added[ue],ye=y.indexOf(Fe);if(ye===-1){for(let Te=0;Te<x.length;Te++)if(Te>=y.length){y.push(Fe),ye=Te;break}else if(y[Te]===null){y[Te]=Fe,ye=Te;break}if(ye===-1)break}let He=x[ye];He&&He.connect(Fe)}}let B=new I,J=new I;function X(Q,ue,Fe){B.setFromMatrixPosition(ue.matrixWorld),J.setFromMatrixPosition(Fe.matrixWorld);let ye=B.distanceTo(J),He=ue.projectionMatrix.elements,Te=Fe.projectionMatrix.elements,we=He[14]/(He[10]-1),et=He[14]/(He[10]+1),ee=(He[9]+1)/He[5],de=(He[9]-1)/He[5],F=(He[8]-1)/He[0],Ne=(Te[8]+1)/Te[0],Me=we*F,Ue=we*Ne,Re=ye/(-F+Ne),rt=Re*-F;if(ue.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(rt),Q.translateZ(Re),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),He[10]===-1)Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Ie=we+Re,P=et+Re,T=Me-rt,K=Ue+(ye-rt),oe=ee*et/P*Ie,he=de*et/P*Ie;Q.projectionMatrix.makePerspective(T,K,oe,he,Ie,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function se(Q,ue){ue===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ue.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let ue=Q.near,Fe=Q.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(Fe=v.depthFar)),_.near=E.near=w.near=ue,_.far=E.far=w.far=Fe,(C!==_.near||D!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,D=_.far),w.layers.mask=Q.layers.mask|2,E.layers.mask=Q.layers.mask|4,_.layers.mask=w.layers.mask|E.layers.mask;let ye=Q.parent,He=_.cameras;se(_,ye);for(let Te=0;Te<He.length;Te++)se(He[Te],ye);He.length===2?X(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),$(Q,_,ye)};function $(Q,ue,Fe){Fe===null?Q.matrix.copy(ue.matrixWorld):(Q.matrix.copy(Fe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ue.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Eo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let me=null;function Ye(Q,ue){if(u=ue.getViewerPose(l||o),m=ue,u!==null){let Fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ye=!1;Fe.length!==_.cameras.length&&(_.cameras.length=0,ye=!0);for(let Te=0;Te<Fe.length;Te++){let we=Fe[Te],et=null;if(d!==null)et=d.getViewport(we);else{let de=h.getViewSubImage(f,we);et=de.viewport,Te===0&&(e.setRenderTargetTextures(b,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),e.setRenderTarget(b))}let ee=M[Te];ee===void 0&&(ee=new Zt,ee.layers.enable(Te),ee.viewport=new Et,M[Te]=ee),ee.matrix.fromArray(we.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(we.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(et.x,et.y,et.width,et.height),Te===0&&(_.matrix.copy(ee.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ye===!0&&_.cameras.push(ee)}let He=r.enabledFeatures;if(He&&He.includes("depth-sensing")){let Te=h.getDepthInformation(Fe[0]);Te&&Te.isValid&&Te.texture&&v.init(e,Te,r.renderState)}}for(let Fe=0;Fe<x.length;Fe++){let ye=y[Fe],He=x[Fe];ye!==null&&He!==void 0&&He.update(ye,ue,l||o)}me&&me(Q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}let Qe=new pp;Qe.setAnimationLoop(Ye),this.setAnimationLoop=function(Q){me=Q},this.dispose=function(){}}},Ms=new oi,yw=new gt;function ww(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,dp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,b,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,y=b.envMapRotation;x&&(g.envMap.value=x,Ms.copy(y),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(yw.makeRotationFromEuler(Ms)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _w(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,x){let y=x.program;n.uniformBlockBinding(b,y)}function l(b,x){let y=r[b.id];y===void 0&&(m(b),y=u(b),r[b.id]=y,b.addEventListener("dispose",g));let A=x.program;n.updateUBOMapping(b,A);let S=e.render.frame;s[b.id]!==S&&(f(b),s[b.id]=S)}function u(b){let x=h();b.__bindingPointIndex=x;let y=i.createBuffer(),A=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let x=r[b.id],y=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,w=y.length;S<w;S++){let E=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,_=E.length;M<_;M++){let C=E[M];if(d(C,S,M,A)===!0){let D=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],k=0;for(let U=0;U<L.length;U++){let B=L[U],J=v(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+k,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,k),k+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,x,y,A){let S=b.value,w=x+"_"+y;if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:A[w]=S.clone(),!0;{let E=A[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return A[w]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function m(b){let x=b.uniforms,y=0,A=16;for(let w=0,E=x.length;w<E;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let _=0,C=M.length;_<C;_++){let D=M[_],L=Array.isArray(D.value)?D.value:[D.value];for(let k=0,U=L.length;k<U;k++){let B=L[k],J=v(B),X=y%A,se=X%J.boundary,$=X+se;y+=se,$!==0&&A-$<J.storage&&(y+=A-$),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=J.storage}}}let S=y%A;return S>0&&(y+=A-S),b.__size=y,b.__cache={},this}function v(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var ui=class{constructor(e={}){let{canvas:t=Av(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this.toneMapping=Fi,this.toneMappingExposure=1;let y=this,A=!1,S=0,w=0,E=null,M=-1,_=null,C=new Et,D=new Et,L=null,k=new st(0),U=0,B=t.width,J=t.height,X=1,se=null,$=null,me=new Et(0,0,B,J),Ye=new Et(0,0,B,J),Qe=!1,Q=new wa,ue=!1,Fe=!1,ye=new gt,He=new gt,Te=new I,we=new Et,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function de(){return E===null?X:1}let F=n;function Ne(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",We,!1),F===null){let H="webgl2";if(F=Ne(H,R),F===null)throw Ne(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Me,Ue,Re,rt,Ie,P,T,K,oe,he,ce,Ge,Pe,Ve,Le,pe,xe,dt,ct,Xe,wt,mt,bt,V;function Oe(){Me=new kb(F),Me.init(),mt=new gw(F,Me),Ue=new Lb(F,Me,e,mt),Re=new dw(F,Me),Ue.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),rt=new Hb(F),Ie=new ew,P=new mw(F,Me,Re,Ie,Ue,mt,rt),T=new Fb(y),K=new Ob(y),oe=new Yv(F),bt=new Pb(F,oe),he=new zb(F,oe,rt,bt),ce=new Gb(F,he,oe,rt),ct=new Vb(F,Ue,P),pe=new Db(Ie),Ge=new $y(y,T,K,Me,Ue,bt,pe),Pe=new ww(y,Ie),Ve=new nw,Le=new cw(Me),dt=new Cb(y,T,K,Re,ce,d,c),xe=new hw(y,ce,Ue),V=new _w(F,rt,Ue,Re),Xe=new Ib(F,Me,rt),wt=new Bb(F,Me,rt),rt.programs=Ge.programs,y.capabilities=Ue,y.extensions=Me,y.properties=Ie,y.renderLists=Ve,y.shadowMap=xe,y.state=Re,y.info=rt}Oe();let te=new yh(y,F);this.xr=te,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=Me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(B,J,!1))},this.getSize=function(R){return R.set(B,J)},this.setSize=function(R,H,z=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,J=H,t.width=Math.floor(R*X),t.height=Math.floor(H*X),z===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(B*X,J*X).floor()},this.setDrawingBufferSize=function(R,H,z){B=R,J=H,X=z,t.width=Math.floor(R*z),t.height=Math.floor(H*z),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(me)},this.setViewport=function(R,H,z,j){R.isVector4?me.set(R.x,R.y,R.z,R.w):me.set(R,H,z,j),Re.viewport(C.copy(me).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(Ye)},this.setScissor=function(R,H,z,j){R.isVector4?Ye.set(R.x,R.y,R.z,R.w):Ye.set(R,H,z,j),Re.scissor(D.copy(Ye).multiplyScalar(X).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(R){Re.setScissorTest(Qe=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(R=!0,H=!0,z=!0){let j=0;if(R){let G=!1;if(E!==null){let ve=E.texture.format;G=ve===rf||ve===nf||ve===tf}if(G){let ve=E.texture.type,le=ve===Tr||ve===sr||ve===xa||ve===yo||ve===Qh||ve===$h,Ze=dt.getClearColor(),je=dt.getClearAlpha(),ft=Ze.r,Tt=Ze.g,nt=Ze.b;le?(m[0]=ft,m[1]=Tt,m[2]=nt,m[3]=je,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=ft,v[1]=Tt,v[2]=nt,v[3]=je,F.clearBufferiv(F.COLOR,0,v))}else j|=F.COLOR_BUFFER_BIT}H&&(j|=F.DEPTH_BUFFER_BIT),z&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Ve.dispose(),Le.dispose(),Ie.dispose(),T.dispose(),K.dispose(),ce.dispose(),bt.dispose(),V.dispose(),Ge.dispose(),te.dispose(),te.removeEventListener("sessionstart",ie),te.removeEventListener("sessionend",fe),q.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ke(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=rt.autoReset,H=xe.enabled,z=xe.autoUpdate,j=xe.needsUpdate,G=xe.type;Oe(),rt.autoReset=R,xe.enabled=H,xe.autoUpdate=z,xe.needsUpdate=j,xe.type=G}function We(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function vt(R){let H=R.target;H.removeEventListener("dispose",vt),Se(H)}function Se(R){_e(R),Ie.remove(R)}function _e(R){let H=Ie.get(R).programs;H!==void 0&&(H.forEach(function(z){Ge.releaseProgram(z)}),R.isShaderMaterial&&Ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,z,j,G,ve){H===null&&(H=et);let le=G.isMesh&&G.matrixWorld.determinant()<0,Ze=at(R,H,z,j,G);Re.setMaterial(j,le);let je=z.index,ft=1;if(j.wireframe===!0){if(je=he.getWireframeAttribute(z),je===void 0)return;ft=2}let Tt=z.drawRange,nt=z.attributes.position,Mt=Tt.start*ft,qt=(Tt.start+Tt.count)*ft;ve!==null&&(Mt=Math.max(Mt,ve.start*ft),qt=Math.min(qt,(ve.start+ve.count)*ft)),je!==null?(Mt=Math.max(Mt,0),qt=Math.min(qt,je.count)):nt!=null&&(Mt=Math.max(Mt,0),qt=Math.min(qt,nt.count));let jt=qt-Mt;if(jt<0||jt===1/0)return;bt.setup(G,j,Ze,z,je);let cn,Nt=Xe;if(je!==null&&(cn=oe.get(je),Nt=wt,Nt.setIndex(cn)),G.isMesh)j.wireframe===!0?(Re.setLineWidth(j.wireframeLinewidth*de()),Nt.setMode(F.LINES)):Nt.setMode(F.TRIANGLES);else if(G.isLine){let it=j.linewidth;it===void 0&&(it=1),Re.setLineWidth(it*de()),G.isLineSegments?Nt.setMode(F.LINES):G.isLineLoop?Nt.setMode(F.LINE_LOOP):Nt.setMode(F.LINE_STRIP)}else G.isPoints?Nt.setMode(F.POINTS):G.isSprite&&Nt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Nt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let it=G._multiDrawStarts,Sn=G._multiDrawCounts,Wt=G._multiDrawCount,kn=je?oe.get(je).bytesPerElement:1,ni=Ie.get(j).currentProgram.getUniforms();for(let wn=0;wn<Wt;wn++)ni.setValue(F,"_gl_DrawID",wn),Nt.render(it[wn]/kn,Sn[wn])}else if(G.isInstancedMesh)Nt.renderInstances(Mt,jt,G.count);else if(z.isInstancedBufferGeometry){let it=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Sn=Math.min(z.instanceCount,it);Nt.renderInstances(Mt,jt,Sn)}else Nt.render(Mt,jt)};function W(R,H,z){R.transparent===!0&&R.side===Dt&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,De(R,H,z),R.side=$n,R.needsUpdate=!0,De(R,H,z),R.side=Dt):De(R,H,z)}this.compile=function(R,H,z=null){z===null&&(z=R),p=Le.get(z),p.init(H),x.push(p),z.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==z&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let j=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ve=G.material;if(ve)if(Array.isArray(ve))for(let le=0;le<ve.length;le++){let Ze=ve[le];W(Ze,z,G),j.add(Ze)}else W(ve,z,G),j.add(ve)}),x.pop(),p=null,j},this.compileAsync=function(R,H,z=null){let j=this.compile(R,H,z);return new Promise(G=>{function ve(){if(j.forEach(function(le){Ie.get(le).currentProgram.isReady()&&j.delete(le)}),j.size===0){G(R);return}setTimeout(ve,10)}Me.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let N=null;function Y(R){N&&N(R)}function ie(){q.stop()}function fe(){q.start()}let q=new pp;q.setAnimationLoop(Y),typeof self<"u"&&q.setContext(self),this.setAnimationLoop=function(R){N=R,te.setAnimationLoop(R),R===null?q.stop():q.start()},te.addEventListener("sessionstart",ie),te.addEventListener("sessionend",fe),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(H),H=te.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,E),p=Le.get(R,x.length),p.init(H),x.push(p),He.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix(He),Fe=this.localClippingEnabled,ue=pe.init(this.clippingPlanes,Fe),g=Ve.get(R,b.length),g.init(),b.push(g),te.enabled===!0&&te.isPresenting===!0){let ve=y.xr.getDepthSensingMesh();ve!==null&&re(ve,H,-1/0,y.sortObjects)}re(R,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(se,$),ee=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ee&&dt.addToRenderList(g,R),this.info.render.frame++,ue===!0&&pe.beginShadows();let z=p.state.shadowsArray;xe.render(z,R,H),ue===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,G=g.transmissive;if(p.setupLights(),H.isArrayCamera){let ve=H.cameras;if(G.length>0)for(let le=0,Ze=ve.length;le<Ze;le++){let je=ve[le];ze(j,G,R,je)}ee&&dt.render(R);for(let le=0,Ze=ve.length;le<Ze;le++){let je=ve[le];Z(g,R,je,je.viewport)}}else G.length>0&&ze(j,G,R,H),ee&&dt.render(R),Z(g,R,H);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(y,R,H),bt.resetDefaultState(),M=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],ue===!0&&pe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function re(R,H,z,j){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){j&&we.setFromMatrixPosition(R.matrixWorld).applyMatrix4(He);let le=ce.update(R),Ze=R.material;Ze.visible&&g.push(R,le,Ze,z,we.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){let le=ce.update(R),Ze=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),we.copy(R.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),we.copy(le.boundingSphere.center)),we.applyMatrix4(R.matrixWorld).applyMatrix4(He)),Array.isArray(Ze)){let je=le.groups;for(let ft=0,Tt=je.length;ft<Tt;ft++){let nt=je[ft],Mt=Ze[nt.materialIndex];Mt&&Mt.visible&&g.push(R,le,Mt,z,we.z,nt)}}else Ze.visible&&g.push(R,le,Ze,z,we.z,null)}}let ve=R.children;for(let le=0,Ze=ve.length;le<Ze;le++)re(ve[le],H,z,j)}function Z(R,H,z,j){let G=R.opaque,ve=R.transmissive,le=R.transparent;p.setupLightsView(z),ue===!0&&pe.setGlobalState(y.clippingPlanes,z),j&&Re.viewport(C.copy(j)),G.length>0&&Ce(G,H,z),ve.length>0&&Ce(ve,H,z),le.length>0&&Ce(le,H,z),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ze(R,H,z,j){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new $t(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Mn:Tr,minFilter:An,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let ve=p.state.transmissionRenderTarget[j.id],le=j.viewport||C;ve.setSize(le.z,le.w);let Ze=y.getRenderTarget();y.setRenderTarget(ve),y.getClearColor(k),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),ee&&dt.render(z);let je=y.toneMapping;y.toneMapping=Fi;let ft=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ue===!0&&pe.setGlobalState(y.clippingPlanes,j),Ce(R,z,j),P.updateMultisampleRenderTarget(ve),P.updateRenderTargetMipmap(ve),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let nt=0,Mt=H.length;nt<Mt;nt++){let qt=H[nt],jt=qt.object,cn=qt.geometry,Nt=qt.material,it=qt.group;if(Nt.side===Dt&&jt.layers.test(j.layers)){let Sn=Nt.side;Nt.side=ln,Nt.needsUpdate=!0,Ee(jt,z,j,cn,Nt,it),Nt.side=Sn,Nt.needsUpdate=!0,Tt=!0}}Tt===!0&&(P.updateMultisampleRenderTarget(ve),P.updateRenderTargetMipmap(ve))}y.setRenderTarget(Ze),y.setClearColor(k,U),ft!==void 0&&(j.viewport=ft),y.toneMapping=je}function Ce(R,H,z){let j=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ve=R.length;G<ve;G++){let le=R[G],Ze=le.object,je=le.geometry,ft=j===null?le.material:j,Tt=le.group;Ze.layers.test(z.layers)&&Ee(Ze,H,z,je,ft,Tt)}}function Ee(R,H,z,j,G,ve){R.onBeforeRender(y,H,z,j,G,ve),R.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,H,z,j,R,ve),G.transparent===!0&&G.side===Dt&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,y.renderBufferDirect(z,H,j,G,R,ve),G.side=$n,G.needsUpdate=!0,y.renderBufferDirect(z,H,j,G,R,ve),G.side=Dt):y.renderBufferDirect(z,H,j,G,R,ve),R.onAfterRender(y,H,z,j,G,ve)}function De(R,H,z){H.isScene!==!0&&(H=et);let j=Ie.get(R),G=p.state.lights,ve=p.state.shadowsArray,le=G.state.version,Ze=Ge.getParameters(R,G.state,ve,H,z),je=Ge.getProgramCacheKey(Ze),ft=j.programs;j.environment=R.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(R.isMeshStandardMaterial?K:T).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,ft===void 0&&(R.addEventListener("dispose",vt),ft=new Map,j.programs=ft);let Tt=ft.get(je);if(Tt!==void 0){if(j.currentProgram===Tt&&j.lightsStateVersion===le)return qe(R,Ze),Tt}else Ze.uniforms=Ge.getUniforms(R),R.onBeforeCompile(Ze,y),Tt=Ge.acquireProgram(Ze,je),ft.set(je,Tt),j.uniforms=Ze.uniforms;let nt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(nt.clippingPlanes=pe.uniform),qe(R,Ze),j.needsLights=ot(R),j.lightsStateVersion=le,j.needsLights&&(nt.ambientLightColor.value=G.state.ambient,nt.lightProbe.value=G.state.probe,nt.directionalLights.value=G.state.directional,nt.directionalLightShadows.value=G.state.directionalShadow,nt.spotLights.value=G.state.spot,nt.spotLightShadows.value=G.state.spotShadow,nt.rectAreaLights.value=G.state.rectArea,nt.ltc_1.value=G.state.rectAreaLTC1,nt.ltc_2.value=G.state.rectAreaLTC2,nt.pointLights.value=G.state.point,nt.pointLightShadows.value=G.state.pointShadow,nt.hemisphereLights.value=G.state.hemi,nt.directionalShadowMap.value=G.state.directionalShadowMap,nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,nt.spotShadowMap.value=G.state.spotShadowMap,nt.spotLightMatrix.value=G.state.spotLightMatrix,nt.spotLightMap.value=G.state.spotLightMap,nt.pointShadowMap.value=G.state.pointShadowMap,nt.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=Tt,j.uniformsList=null,Tt}function Je(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=go.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function qe(R,H){let z=Ie.get(R);z.outputColorSpace=H.outputColorSpace,z.batching=H.batching,z.batchingColor=H.batchingColor,z.instancing=H.instancing,z.instancingColor=H.instancingColor,z.instancingMorph=H.instancingMorph,z.skinning=H.skinning,z.morphTargets=H.morphTargets,z.morphNormals=H.morphNormals,z.morphColors=H.morphColors,z.morphTargetsCount=H.morphTargetsCount,z.numClippingPlanes=H.numClippingPlanes,z.numIntersection=H.numClipIntersection,z.vertexAlphas=H.vertexAlphas,z.vertexTangents=H.vertexTangents,z.toneMapping=H.toneMapping}function at(R,H,z,j,G){H.isScene!==!0&&(H=et),P.resetTextureUnits();let ve=H.fog,le=j.isMeshStandardMaterial?H.environment:null,Ze=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Xn,je=(j.isMeshStandardMaterial?K:T).get(j.envMap||le),ft=j.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Tt=!!z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),nt=!!z.morphAttributes.position,Mt=!!z.morphAttributes.normal,qt=!!z.morphAttributes.color,jt=Fi;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(jt=y.toneMapping);let cn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Nt=cn!==void 0?cn.length:0,it=Ie.get(j),Sn=p.state.lights;if(ue===!0&&(Fe===!0||R!==_)){let mn=R===_&&j.id===M;pe.setState(j,R,mn)}let Wt=!1;j.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Sn.state.version||it.outputColorSpace!==Ze||G.isBatchedMesh&&it.batching===!1||!G.isBatchedMesh&&it.batching===!0||G.isBatchedMesh&&it.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&it.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&it.instancing===!1||!G.isInstancedMesh&&it.instancing===!0||G.isSkinnedMesh&&it.skinning===!1||!G.isSkinnedMesh&&it.skinning===!0||G.isInstancedMesh&&it.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&it.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&it.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&it.instancingMorph===!1&&G.morphTexture!==null||it.envMap!==je||j.fog===!0&&it.fog!==ve||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==pe.numPlanes||it.numIntersection!==pe.numIntersection)||it.vertexAlphas!==ft||it.vertexTangents!==Tt||it.morphTargets!==nt||it.morphNormals!==Mt||it.morphColors!==qt||it.toneMapping!==jt||it.morphTargetsCount!==Nt)&&(Wt=!0):(Wt=!0,it.__version=j.version);let kn=it.currentProgram;Wt===!0&&(kn=De(j,H,G));let ni=!1,wn=!1,tr=!1,en=kn.getUniforms(),Zn=it.uniforms;if(Re.useProgram(kn.program)&&(ni=!0,wn=!0,tr=!0),j.id!==M&&(M=j.id,wn=!0),ni||_!==R){Re.buffers.depth.getReversed()?(ye.copy(R.projectionMatrix),Cv(ye),Pv(ye),en.setValue(F,"projectionMatrix",ye)):en.setValue(F,"projectionMatrix",R.projectionMatrix),en.setValue(F,"viewMatrix",R.matrixWorldInverse);let Pi=en.map.cameraPosition;Pi!==void 0&&Pi.setValue(F,Te.setFromMatrixPosition(R.matrixWorld)),Ue.logarithmicDepthBuffer&&en.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&en.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,wn=!0,tr=!0)}if(G.isSkinnedMesh){en.setOptional(F,G,"bindMatrix"),en.setOptional(F,G,"bindMatrixInverse");let mn=G.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),en.setValue(F,"boneTexture",mn.boneTexture,P))}G.isBatchedMesh&&(en.setOptional(F,G,"batchingTexture"),en.setValue(F,"batchingTexture",G._matricesTexture,P),en.setOptional(F,G,"batchingIdTexture"),en.setValue(F,"batchingIdTexture",G._indirectTexture,P),en.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&en.setValue(F,"batchingColorTexture",G._colorsTexture,P));let mr=z.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0)&&ct.update(G,z,kn),(wn||it.receiveShadow!==G.receiveShadow)&&(it.receiveShadow=G.receiveShadow,en.setValue(F,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Zn.envMap.value=je,Zn.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Zn.envMapIntensity.value=H.environmentIntensity),wn&&(en.setValue(F,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&Be(Zn,tr),ve&&j.fog===!0&&Pe.refreshFogUniforms(Zn,ve),Pe.refreshMaterialUniforms(Zn,j,X,J,p.state.transmissionRenderTarget[R.id]),go.upload(F,Je(it),Zn,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(go.upload(F,Je(it),Zn,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&en.setValue(F,"center",G.center),en.setValue(F,"modelViewMatrix",G.modelViewMatrix),en.setValue(F,"normalMatrix",G.normalMatrix),en.setValue(F,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let mn=j.uniformsGroups;for(let Pi=0,ii=mn.length;Pi<ii;Pi++){let Xi=mn[Pi];V.update(Xi,kn),V.bind(Xi,kn)}}return kn}function Be(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function ot(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,H,z){Ie.get(R.texture).__webglTexture=H,Ie.get(R.depthTexture).__webglTexture=z;let j=Ie.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=z===void 0,j.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let z=Ie.get(R);z.__webglFramebuffer=H,z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,z=0){E=R,S=H,w=z;let j=!0,G=null,ve=!1,le=!1;if(R){let je=Ie.get(R);if(je.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(F.FRAMEBUFFER,null),j=!1;else if(je.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(je.__hasExternalTextures)P.rebindTextures(R,Ie.get(R.texture).__webglTexture,Ie.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let nt=R.depthTexture;if(je.__boundDepthTexture!==nt){if(nt!==null&&Ie.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let ft=R.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(le=!0);let Tt=Ie.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Tt[H])?G=Tt[H][z]:G=Tt[H],ve=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?G=Ie.get(R).__webglMultisampledFramebuffer:Array.isArray(Tt)?G=Tt[z]:G=Tt,C.copy(R.viewport),D.copy(R.scissor),L=R.scissorTest}else C.copy(me).multiplyScalar(X).floor(),D.copy(Ye).multiplyScalar(X).floor(),L=Qe;if(Re.bindFramebuffer(F.FRAMEBUFFER,G)&&j&&Re.drawBuffers(R,G),Re.viewport(C),Re.scissor(D),Re.setScissorTest(L),ve){let je=Ie.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,je.__webglTexture,z)}else if(le){let je=Ie.get(R.texture),ft=H||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.__webglTexture,z||0,ft)}M=-1},this.readRenderTargetPixels=function(R,H,z,j,G,ve,le){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&le!==void 0&&(Ze=Ze[le]),Ze){Re.bindFramebuffer(F.FRAMEBUFFER,Ze);try{let je=R.texture,ft=je.format,Tt=je.type;if(!Ue.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-j&&z>=0&&z<=R.height-G&&F.readPixels(H,z,j,G,mt.convert(ft),mt.convert(Tt),ve)}finally{let je=E!==null?Ie.get(E).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,H,z,j,G,ve,le){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&le!==void 0&&(Ze=Ze[le]),Ze){let je=R.texture,ft=je.format,Tt=je.type;if(!Ue.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-j&&z>=0&&z<=R.height-G){Re.bindFramebuffer(F.FRAMEBUFFER,Ze);let nt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,nt),F.bufferData(F.PIXEL_PACK_BUFFER,ve.byteLength,F.STREAM_READ),F.readPixels(H,z,j,G,mt.convert(ft),mt.convert(Tt),0);let Mt=E!==null?Ie.get(E).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,Mt);let qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rv(F,qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,nt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ve),F.deleteBuffer(nt),F.deleteSync(qt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,z=0){R.isTexture!==!0&&(ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let j=Math.pow(2,-z),G=Math.floor(R.image.width*j),ve=Math.floor(R.image.height*j),le=H!==null?H.x:0,Ze=H!==null?H.y:0;P.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,le,Ze,G,ve),Re.unbindTexture()},this.copyTextureToTexture=function(R,H,z=null,j=null,G=0){R.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],H=arguments[2],G=arguments[3]||0,z=null);let ve,le,Ze,je,ft,Tt,nt,Mt,qt,jt=R.isCompressedTexture?R.mipmaps[G]:R.image;z!==null?(ve=z.max.x-z.min.x,le=z.max.y-z.min.y,Ze=z.isBox3?z.max.z-z.min.z:1,je=z.min.x,ft=z.min.y,Tt=z.isBox3?z.min.z:0):(ve=jt.width,le=jt.height,Ze=jt.depth||1,je=0,ft=0,Tt=0),j!==null?(nt=j.x,Mt=j.y,qt=j.z):(nt=0,Mt=0,qt=0);let cn=mt.convert(H.format),Nt=mt.convert(H.type),it;H.isData3DTexture?(P.setTexture3D(H,0),it=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),it=F.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),it=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let Sn=F.getParameter(F.UNPACK_ROW_LENGTH),Wt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),kn=F.getParameter(F.UNPACK_SKIP_PIXELS),ni=F.getParameter(F.UNPACK_SKIP_ROWS),wn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,jt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,je),F.pixelStorei(F.UNPACK_SKIP_ROWS,ft),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Tt);let tr=R.isDataArrayTexture||R.isData3DTexture,en=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Zn=Ie.get(R),mr=Ie.get(H),mn=Ie.get(Zn.__renderTarget),Pi=Ie.get(mr.__renderTarget);Re.bindFramebuffer(F.READ_FRAMEBUFFER,mn.__webglFramebuffer),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let ii=0;ii<Ze;ii++)tr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(R).__webglTexture,G,Tt+ii),R.isDepthTexture?(en&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(H).__webglTexture,G,qt+ii),F.blitFramebuffer(je,ft,ve,le,nt,Mt,ve,le,F.DEPTH_BUFFER_BIT,F.NEAREST)):en?F.copyTexSubImage3D(it,G,nt,Mt,qt+ii,je,ft,ve,le):F.copyTexSubImage2D(it,G,nt,Mt,qt+ii,je,ft,ve,le);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else en?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(it,G,nt,Mt,qt,ve,le,Ze,cn,Nt,jt.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(it,G,nt,Mt,qt,ve,le,Ze,cn,jt.data):F.texSubImage3D(it,G,nt,Mt,qt,ve,le,Ze,cn,Nt,jt):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,G,nt,Mt,ve,le,cn,Nt,jt.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,G,nt,Mt,jt.width,jt.height,cn,jt.data):F.texSubImage2D(F.TEXTURE_2D,G,nt,Mt,ve,le,cn,Nt,jt);F.pixelStorei(F.UNPACK_ROW_LENGTH,Sn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Wt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,kn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ni),F.pixelStorei(F.UNPACK_SKIP_IMAGES,wn),G===0&&H.generateMipmaps&&F.generateMipmap(it),Re.unbindTexture()},this.copyTextureToTexture3D=function(R,H,z=null,j=null,G=0){return R.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,j=arguments[1]||null,R=arguments[2],H=arguments[3],G=arguments[4]||0),ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,z,j,G)},this.initRenderTarget=function(R){Ie.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),Re.unbindTexture()},this.resetState=function(){S=0,w=0,E=null,Re.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var hn=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jn=new I,Ea=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),r=sn(r,this.array),s=sn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var C0=new I,P0=new Et,I0=new Et,Mw=new I,L0=new gt,gc=new I,mu=new yi,D0=new gt,gu=new As,Hc=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ld,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingBox.expandByPoint(gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gc),this.boundingSphere.expandByPoint(gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mu.copy(this.boundingSphere),mu.applyMatrix4(r),e.ray.intersectsSphere(mu)!==!1&&(D0.copy(r).invert(),gu.copy(e.ray).applyMatrix4(D0),!(this.boundingBox!==null&&gu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ev?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;P0.fromBufferAttribute(r.attributes.skinIndex,e),I0.fromBufferAttribute(r.attributes.skinWeight,e),C0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=I0.getComponent(s);if(o!==0){let a=P0.getComponent(s);L0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Mw.copy(C0).applyMatrix4(L0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Sa=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},$r=class extends Bn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=qn,u=qn,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},F0=new gt,Ew=new gt,Vc=class i{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Ew;F0.multiplyMatrices(a,t[s]),F0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $r(t,e,e,Di,Ji);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Sa),this.bones.push(o),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},or=class extends Ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ao=new gt,N0=new gt,vc=[],U0=new xn,Sw=new gt,ra=new ke,sa=new yi,es=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Sw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),U0.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(U0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),sa.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ao),N0.multiplyMatrices(n,ao),ra.matrixWorld=N0,ra.raycast(e,vc);for(let o=0,a=vc.length;o<a;o++){let c=vc[o];c.instanceId=s,c.object=this,t.push(c)}vc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(r*this.count),r,this.count,ef,Ji));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cs=class extends ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gc=new I,Wc=new I,O0=new gt,oa=new As,xc=new yi,vu=new I,k0=new I,To=class extends dn{constructor(e=new Rt,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Gc.fromBufferAttribute(t,r-1),Wc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Gc.distanceTo(Wc);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),xc.radius+=s,e.ray.intersectsSphere(xc)===!1)return;O0.copy(r).invert(),oa.copy(e.ray).applyMatrix4(O0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=u.getX(v),b=u.getX(v+1),x=bc(this,e,oa,c,p,b);x&&t.push(x)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),p=bc(this,e,oa,c,v,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=bc(this,e,oa,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=bc(this,e,oa,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function bc(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Gc.fromBufferAttribute(o,r),Wc.fromBufferAttribute(o,s),t.distanceSqToSegment(Gc,Wc,vu,k0)>n)return;vu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vu);if(!(c<e.near||c>e.far))return{distance:c,point:k0.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var z0=new I,B0=new I,Ps=class extends To{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)z0.fromBufferAttribute(t,r),B0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+z0.distanceTo(B0);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qc=class extends To{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Is=class extends ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},H0=new gt,wh=new As,yc=new yi,wc=new I,wi=class extends dn{constructor(e=new Rt,t=new Is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),yc.radius+=s,e.ray.intersectsSphere(yc)===!1)return;H0.copy(r).invert(),wh.copy(e.ray).applyMatrix4(H0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);wc.fromBufferAttribute(h,g),V0(wc,g,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)wc.fromBufferAttribute(h,m),V0(wc,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function V0(i,e,t,n,r,s,o){let a=wh.distanceSqToPoint(i);if(a<t){let c=new I;wh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ti=class extends Bn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ae:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,r=[],s=[],o=[],a=new I,c=new gt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Dn(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Dn(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ta=class extends Ui{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_h=class extends Ta{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uf(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var _c=new I,xu=new uf,bu=new uf,yu=new uf,Ls=class extends Ui{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(_c.subVectors(r[0],r[1]).add(r[0]),l=_c);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(_c.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=_c),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),xu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),bu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),yu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(xu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),bu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),yu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(xu.calc(c),bu.calc(c),yu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function G0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Tw(i,e){let t=1-i;return t*t*e}function Aw(i,e){return 2*(1-i)*i*e}function Rw(i,e){return i*i*e}function da(i,e,t,n){return Tw(i,e)+Aw(i,t)+Rw(i,n)}function Cw(i,e){let t=1-i;return t*t*t*e}function Pw(i,e){let t=1-i;return 3*t*t*i*e}function Iw(i,e){return 3*(1-i)*i*i*e}function Lw(i,e){return i*i*i*e}function pa(i,e,t,n,r){return Cw(i,e)+Pw(i,t)+Iw(i,n)+Lw(i,r)}var Xc=class extends Ui{constructor(e=new ae,t=new ae,n=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ae){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(pa(e,r.x,s.x,o.x,a.x),pa(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mh=class extends Ui{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(pa(e,r.x,s.x,o.x,a.x),pa(e,r.y,s.y,o.y,a.y),pa(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jc=class extends Ui{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eh=class extends Ui{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends Ui{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(da(e,r.x,s.x,o.x),da(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends Ui{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(da(e,r.x,s.x,o.x),da(e,r.y,s.y,o.y),da(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(G0(a,c.x,l.x,u.x,h.x),G0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},Th=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:Ls,CubicBezierCurve:Xc,CubicBezierCurve3:Mh,EllipseCurve:Ta,LineCurve:jc,LineCurve3:Eh,QuadraticBezierCurve:Yc,QuadraticBezierCurve3:Sh,SplineCurve:Kc}),Ah=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Th[r.type]().fromJSON(r))}return this}},Aa=class extends Ah{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new jc(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Yc(this.currentPoint.clone(),new ae(e,t),new ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Xc(this.currentPoint.clone(),new ae(e,t),new ae(n,r),new ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Kc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new Ta(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rh=class i extends Rt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Dn(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new I,f=new ae,d=new I,m=new I,v=new I,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let b=0;b<=t;b++){let x=n+b*u*r,y=Math.sin(x),A=Math.cos(x);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*y,h.y=e[S].y,h.z=e[S].x*A,o.push(h.x,h.y,h.z),f.x=b/t,f.y=S/(e.length-1),a.push(f.x,f.y);let w=c[3*S+0]*y,E=c[3*S+1],M=c[3*S+0]*A;l.push(w,E,M)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let y=x+b*e.length,A=y,S=y+e.length,w=y+e.length+1,E=y+1;s.push(A,S,E),s.push(w,E,S)}this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Zc=class i extends Rh{constructor(e=1,t=1,n=4,r=8){let s=new Aa;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ds=class i extends Rt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new I,u=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ao=class i extends Rt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function b(){let y=new I,A=new I,S=0,w=(t-e)/n;for(let E=0;E<=s;E++){let M=[],_=E/s,C=_*(t-e)+e;for(let D=0;D<=r;D++){let L=D/r,k=L*c+a,U=Math.sin(k),B=Math.cos(k);A.x=C*U,A.y=-_*n+g,A.z=C*B,h.push(A.x,A.y,A.z),y.set(U,w,B).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-_),M.push(m++)}v.push(M)}for(let E=0;E<r;E++)for(let M=0;M<s;M++){let _=v[M][E],C=v[M+1][E],D=v[M+1][E+1],L=v[M][E+1];(e>0||M!==0)&&(u.push(_,C,L),S+=3),(t>0||M!==s-1)&&(u.push(C,D,L),S+=3)}l.addGroup(p,S,0),p+=S}function x(y){let A=m,S=new ae,w=new I,E=0,M=y===!0?e:t,_=y===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let C=m;for(let D=0;D<=r;D++){let k=D/r*c+a,U=Math.cos(k),B=Math.sin(k);w.x=M*B,w.y=g*_,w.z=M*U,h.push(w.x,w.y,w.z),f.push(0,_,0),S.x=U*.5+.5,S.y=B*.5*_+.5,d.push(S.x,S.y),m++}for(let D=0;D<r;D++){let L=A+D,k=C+D;y===!0?u.push(k,k+1,L):u.push(k+1,k,L),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mc=new I,Ec=new I,wu=new I,Sc=new ir,Ra=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(po*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=Sc;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Sc.getNormal(wu),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){let x=(b+1)%3,y=h[b],A=h[x],S=Sc[u[b]],w=Sc[u[x]],E=`${y}_${A}`,M=`${A}_${y}`;M in f&&f[M]?(wu.dot(f[M].normal)<=s&&(d.push(S.x,S.y,S.z),d.push(w.x,w.y,w.z)),f[M]=null):E in f||(f[E]={index0:l[b],index1:l[x],normal:wu.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];Mc.fromBufferAttribute(a,v),Ec.fromBufferAttribute(a,g),d.push(Mc.x,Mc.y,Mc.z),d.push(Ec.x,Ec.y,Ec.z)}this.setAttribute("position",new pt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ro=class extends Aa{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Aa().fromJSON(r))}return this}},Dw={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=bp(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,d;if(n&&(s=kw(i,e,s,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let m=t;m<r;m+=t)h=i[m],f=i[m+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Ca(s,o,t,a,c,d,0),o}};function bp(i,e,t,n,r){let s,o;if(r===Kw(i,e,t,n)>0)for(s=e;s<t;s+=n)o=W0(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=W0(s,i[s],i[s+1],o);return o&&fl(o,o.next)&&(Ia(o),o=o.next),o}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fl(t,t.next)||gn(t.prev,t,t.next)===0)){if(Ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ca(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Gw(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Nw(i,n,r,s):Fw(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ia(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Uw(Fs(i),e,t),Ca(i,e,t,n,r,s,2)):o===2&&Ow(i,e,t,n,r,s):Ca(Fs(i),e,t,n,r,s,1);break}}}function Fw(i){let e=i.prev,t=i,n=i.next;if(gn(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&uo(r,a,s,c,o,l,m.x,m.y)&&gn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Nw(i,e,t,n){let r=i.prev,s=i,o=i.next;if(gn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,g=u>h?u>f?u:f:h>f?h:f,p=Ch(d,m,e,t,n),b=Ch(v,g,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&uo(a,u,c,h,l,f,x.x,x.y)&&gn(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&uo(a,u,c,h,l,f,y.x,y.y)&&gn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&uo(a,u,c,h,l,f,x.x,x.y)&&gn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&uo(a,u,c,h,l,f,y.x,y.y)&&gn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Uw(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!fl(r,s)&&yp(r,n,n.next,s)&&Pa(r,s)&&Pa(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ia(n),Ia(n.next),n=i=s),n=n.next}while(n!==i);return Fs(n)}function Ow(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xw(o,a)){let c=wp(o,a);o=Fs(o,o.next),c=Fs(c,c.next),Ca(o,e,t,n,r,s,0),Ca(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function kw(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=bp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(qw(l));for(r.sort(zw),s=0;s<r.length;s++)t=Bw(r[s],t);return t}function zw(i,e){return i.x-e.x}function Bw(i,e){let t=Hw(i,e);if(!t)return e;let n=wp(t,i);return Fs(n,n.next),Fs(t,t.next)}function Hw(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&uo(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),Pa(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&Vw(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function Vw(i,e){return gn(i.prev,i,e.prev)<0&&gn(e.next,i,i.next)<0}function Gw(i,e,t,n){let r=i;do r.z===0&&(r.z=Ch(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ww(r)}function Ww(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function Ch(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qw(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uo(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Xw(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jw(i,e)&&(Pa(i,e)&&Pa(e,i)&&Yw(i,e)&&(gn(i.prev,i,e.prev)||gn(i,e.prev,e))||fl(i,e)&&gn(i.prev,i,i.next)>0&&gn(e.prev,e,e.next)>0)}function gn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fl(i,e){return i.x===e.x&&i.y===e.y}function yp(i,e,t,n){let r=Ac(gn(i,e,t)),s=Ac(gn(i,e,n)),o=Ac(gn(t,n,i)),a=Ac(gn(t,n,e));return!!(r!==s&&o!==a||r===0&&Tc(i,t,e)||s===0&&Tc(i,n,e)||o===0&&Tc(t,i,n)||a===0&&Tc(t,e,n))}function Tc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ac(i){return i>0?1:i<0?-1:0}function jw(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pa(i,e){return gn(i.prev,i,i.next)<0?gn(i,e,i.next)>=0&&gn(i,i.prev,e)>=0:gn(i,e,i.prev)<0||gn(i,i.next,e)<0}function Yw(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wp(i,e){let t=new Ph(i.i,i.x,i.y),n=new Ph(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function W0(i,e,t,n){let r=new Ph(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Kw(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Jr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];q0(e),X0(n,e);let o=e.length;t.forEach(q0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,X0(n,t[c]);let a=Dw.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function q0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function X0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jc=class i extends Rt{constructor(e=new Ro([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new pt(r,3)),this.setAttribute("uv",new pt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Zw,x,y=!1,A,S,w,E;p&&(x=p.getSpacedPoints(u),y=!0,f=!1,A=p.computeFrenetFrames(u,!1),S=new I,w=new I,E=new I),f||(g=0,d=0,m=0,v=0);let M=a.extractPoints(l),_=M.shape,C=M.holes;if(!Jr.isClockWise(_)){_=_.reverse();for(let ee=0,de=C.length;ee<de;ee++){let F=C[ee];Jr.isClockWise(F)&&(C[ee]=F.reverse())}}let L=Jr.triangulateShape(_,C),k=_;for(let ee=0,de=C.length;ee<de;ee++){let F=C[ee];_=_.concat(F)}function U(ee,de,F){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,F)}let B=_.length,J=L.length;function X(ee,de,F){let Ne,Me,Ue,Re=ee.x-de.x,rt=ee.y-de.y,Ie=F.x-ee.x,P=F.y-ee.y,T=Re*Re+rt*rt,K=Re*P-rt*Ie;if(Math.abs(K)>Number.EPSILON){let oe=Math.sqrt(T),he=Math.sqrt(Ie*Ie+P*P),ce=de.x-rt/oe,Ge=de.y+Re/oe,Pe=F.x-P/he,Ve=F.y+Ie/he,Le=((Pe-ce)*P-(Ve-Ge)*Ie)/(Re*P-rt*Ie);Ne=ce+Re*Le-ee.x,Me=Ge+rt*Le-ee.y;let pe=Ne*Ne+Me*Me;if(pe<=2)return new ae(Ne,Me);Ue=Math.sqrt(pe/2)}else{let oe=!1;Re>Number.EPSILON?Ie>Number.EPSILON&&(oe=!0):Re<-Number.EPSILON?Ie<-Number.EPSILON&&(oe=!0):Math.sign(rt)===Math.sign(P)&&(oe=!0),oe?(Ne=-rt,Me=Re,Ue=Math.sqrt(T)):(Ne=Re,Me=rt,Ue=Math.sqrt(T/2))}return new ae(Ne/Ue,Me/Ue)}let se=[];for(let ee=0,de=k.length,F=de-1,Ne=ee+1;ee<de;ee++,F++,Ne++)F===de&&(F=0),Ne===de&&(Ne=0),se[ee]=X(k[ee],k[F],k[Ne]);let $=[],me,Ye=se.concat();for(let ee=0,de=C.length;ee<de;ee++){let F=C[ee];me=[];for(let Ne=0,Me=F.length,Ue=Me-1,Re=Ne+1;Ne<Me;Ne++,Ue++,Re++)Ue===Me&&(Ue=0),Re===Me&&(Re=0),me[Ne]=X(F[Ne],F[Ue],F[Re]);$.push(me),Ye=Ye.concat(me)}for(let ee=0;ee<g;ee++){let de=ee/g,F=d*Math.cos(de*Math.PI/2),Ne=m*Math.sin(de*Math.PI/2)+v;for(let Me=0,Ue=k.length;Me<Ue;Me++){let Re=U(k[Me],se[Me],Ne);ye(Re.x,Re.y,-F)}for(let Me=0,Ue=C.length;Me<Ue;Me++){let Re=C[Me];me=$[Me];for(let rt=0,Ie=Re.length;rt<Ie;rt++){let P=U(Re[rt],me[rt],Ne);ye(P.x,P.y,-F)}}}let Qe=m+v;for(let ee=0;ee<B;ee++){let de=f?U(_[ee],Ye[ee],Qe):_[ee];y?(w.copy(A.normals[0]).multiplyScalar(de.x),S.copy(A.binormals[0]).multiplyScalar(de.y),E.copy(x[0]).add(w).add(S),ye(E.x,E.y,E.z)):ye(de.x,de.y,0)}for(let ee=1;ee<=u;ee++)for(let de=0;de<B;de++){let F=f?U(_[de],Ye[de],Qe):_[de];y?(w.copy(A.normals[ee]).multiplyScalar(F.x),S.copy(A.binormals[ee]).multiplyScalar(F.y),E.copy(x[ee]).add(w).add(S),ye(E.x,E.y,E.z)):ye(F.x,F.y,h/u*ee)}for(let ee=g-1;ee>=0;ee--){let de=ee/g,F=d*Math.cos(de*Math.PI/2),Ne=m*Math.sin(de*Math.PI/2)+v;for(let Me=0,Ue=k.length;Me<Ue;Me++){let Re=U(k[Me],se[Me],Ne);ye(Re.x,Re.y,h+F)}for(let Me=0,Ue=C.length;Me<Ue;Me++){let Re=C[Me];me=$[Me];for(let rt=0,Ie=Re.length;rt<Ie;rt++){let P=U(Re[rt],me[rt],Ne);y?ye(P.x,P.y+x[u-1].y,x[u-1].x+F):ye(P.x,P.y,h+F)}}}Q(),ue();function Q(){let ee=r.length/3;if(f){let de=0,F=B*de;for(let Ne=0;Ne<J;Ne++){let Me=L[Ne];He(Me[2]+F,Me[1]+F,Me[0]+F)}de=u+g*2,F=B*de;for(let Ne=0;Ne<J;Ne++){let Me=L[Ne];He(Me[0]+F,Me[1]+F,Me[2]+F)}}else{for(let de=0;de<J;de++){let F=L[de];He(F[2],F[1],F[0])}for(let de=0;de<J;de++){let F=L[de];He(F[0]+B*u,F[1]+B*u,F[2]+B*u)}}n.addGroup(ee,r.length/3-ee,0)}function ue(){let ee=r.length/3,de=0;Fe(k,de),de+=k.length;for(let F=0,Ne=C.length;F<Ne;F++){let Me=C[F];Fe(Me,de),de+=Me.length}n.addGroup(ee,r.length/3-ee,1)}function Fe(ee,de){let F=ee.length;for(;--F>=0;){let Ne=F,Me=F-1;Me<0&&(Me=ee.length-1);for(let Ue=0,Re=u+g*2;Ue<Re;Ue++){let rt=B*Ue,Ie=B*(Ue+1),P=de+Ne+rt,T=de+Me+rt,K=de+Me+Ie,oe=de+Ne+Ie;Te(P,T,K,oe)}}}function ye(ee,de,F){c.push(ee),c.push(de),c.push(F)}function He(ee,de,F){we(ee),we(de),we(F);let Ne=r.length/3,Me=b.generateTopUV(n,r,Ne-3,Ne-2,Ne-1);et(Me[0]),et(Me[1]),et(Me[2])}function Te(ee,de,F,Ne){we(ee),we(de),we(Ne),we(de),we(F),we(Ne);let Me=r.length/3,Ue=b.generateSideWallUV(n,r,Me-6,Me-3,Me-2,Me-1);et(Ue[0]),et(Ue[1]),et(Ue[3]),et(Ue[1]),et(Ue[2]),et(Ue[3])}function we(ee){r.push(c[ee*3+0]),r.push(c[ee*3+1]),r.push(c[ee*3+2])}function et(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jw(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Th[r.type]().fromJSON(r)),new i(n,e.options)}},Zw={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new ae(s,o),new ae(a,c),new ae(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-h),new ae(f,1-m),new ae(v,1-p)]:[new ae(a,1-c),new ae(u,1-h),new ae(d,1-m),new ae(g,1-p)]}};function Jw(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qc=class i extends Rt{constructor(e=new Ro([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(s,3)),this.setAttribute("uv",new pt(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;Jr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];Jr.isClockWise(b)===!0&&(m[g]=b.reverse())}let v=Jr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];d=d.concat(b)}for(let g=0,p=d.length;g<p;g++){let b=d[g];r.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=v.length;g<p;g++){let b=v[g],x=b[0]+h,y=b[1]+h,A=b[2]+h;n.push(x,y,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qw(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function Qw(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var ar=class i extends Rt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new I,f=new I,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let b=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let S=A/t;h.x=-e*Math.cos(r+S*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+S*s)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(S+y,1-x),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let x=u[p][b+1],y=u[p][b],A=u[p+1][b],S=u[p+1][b+1];(p!==0||o>0)&&d.push(x,y,S),(p!==n-1||c<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ns=class i extends Rt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new I,h=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,b=(r+1)*d+m;o.push(v,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var On=class extends ai{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_i=class extends On{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var La=class extends ai{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Rc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $w(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function e2(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function j0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function _p(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var ts=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ih=class extends ts{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fd:s=e,a=2*t-n;break;case Nd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fd:o=e,c=2*n-t;break;case Nd:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,b=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let A=0;A!==a;++A)s[A]=p*o[u+A]+b*o[l+A]+x*o[c+A]+y*o[h+A];return s}},Lh=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Dh=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rc(t,this.TimeBufferType),this.values=Rc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rc(e.times,Array),values:Rc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ih(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&$w(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Mo;var ns=class extends Oi{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=_o;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Oi{};$c.prototype.ValueTypeName="color";var Ar=class extends Oi{};Ar.prototype.ValueTypeName="number";var Fh=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)si.slerpFlat(s,0,o,l-a,o,l,c);return s}},Rr=class extends Oi{InterpolantFactoryMethodLinear(e){return new Fh(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Oi{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=_o;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Oi{};Cr.prototype.ValueTypeName="vector";var el=class{constructor(e="",t=-1,n=[],r=tv){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ni(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(n2(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Oi.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=e2(c);c=j0(c,1,u),l=j0(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Ar(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,v){if(d.length!==0){let g=[],p=[];_p(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let b=0;b!==f[m].morphTargets.length;++b){let x=f[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}r.push(new Ar(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Cr,d+".position",f,"pos",r),n(Rr,d+".quaternion",f,"rot",r),n(Cr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function t2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ar;case"vector":case"vector2":case"vector3":case"vector4":return Cr;case"color":return $c;case"quaternion":return Rr;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function n2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=t2(i.type);if(i.times===void 0){let t=[],n=[];_p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nh=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},i2=new Nh,Pr=class{constructor(e){this.manager=e!==void 0?e:i2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr={},Uh=class extends Error{constructor(e,t){super(e),this.response=t}},Da=class extends Pr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Zr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(wr[e]!==void 0){wr[e].push({onLoad:t,onProgress:n,onError:r});return}wr[e]=[],wr[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=wr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){b();function b(){h.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let S=0,w=u.length;S<w;S++){let E=u[S];E.onProgress&&E.onProgress(A)}p.enqueue(y),b()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Uh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Zr.add(e,l);let u=wr[e];delete wr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=wr[e];if(u===void 0)throw this.manager.itemError(e),l;delete wr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Oh=class extends Pr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Zr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ba("img");function c(){u(),Zr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var tl=class extends Pr{constructor(e){super(e)}load(e,t,n,r){let s=new Bn,o=new Oh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Co=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},cr=class extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_u=new gt,Y0=new I,K0=new I,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Y0.setFromMatrixPosition(e.matrixWorld),t.position.copy(Y0),K0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(K0),t.updateMatrixWorld(),_u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kh=class extends Fa{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Eo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Po=class extends Co{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Z0=new gt,aa=new I,Mu=new I,zh=class extends Fa{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),aa.setFromMatrixPosition(e.matrixWorld),n.position.copy(aa),Mu.copy(n.position),Mu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Mu),n.updateMatrixWorld(),r.makeTranslation(-aa.x,-aa.y,-aa.z),Z0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Z0)}},ki=class extends Co{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bh=class extends Fa{constructor(){super(new ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},nl=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var il=class extends Pr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Zr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Zr.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Zr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Zr.add(e,c),s.manager.itemStart(e)}};var rl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=J0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=J0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function J0(){return performance.now()}var hf="\\[\\]\\.:\\/",r2=new RegExp("["+hf+"]","g"),ff="[^"+hf+"]",s2="[^"+hf.replace("\\.","")+"]",o2=/((?:WC+[\/:])*)/.source.replace("WC",ff),a2=/(WCOD+)?/.source.replace("WCOD",s2),c2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ff),l2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ff),u2=new RegExp("^"+o2+a2+c2+l2+"$"),h2=["material","materials","bones","map"],Hh=class{constructor(e,t,n){let r=n||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},un=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r2,"")}static parseTrackName(e){let t=u2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);h2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Hh;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);var Q0=new gt,Io=class{constructor(e,t,n=0,r=1/0){this.ray=new As(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Q0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Q0),this}intersectObject(e,t=!0,n=[]){return Vh(e,this,n,t),n.sort($0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Vh(e[r],this,n,t);return n.sort($0),n}};function $0(i,e){return i.distance-e.distance}function Vh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Vh(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Si={bg:526607,amber:15250790,champagne:16043918,ember:13201727,ice:9419007,iceHi:14478335},dl={half:5,wallH:3.4,wallT:.3},Rn={workstation:[.9,0,.7],tableTop:.76,monitorRel:[.35,-.38],island:[.9,0,-2.7],deskX:-4.5,deskStations:[-2.7,-.55,1.6]},kt={grid:[0,.1],slab:[.03,.12],trim:[.1,.16],tiles:[.08,.22],rug:[.2,.27],wallA:[.15,.25],wallB:[.19,.29],corner:[.24,.3],glazing:[.27,.34],desks:[.24,.37],storage:[.28,.39],island:[.3,.4],workstation:[.33,.43],props:[.36,.5],unity:[.53,.67],screens:[.57,.63],approach:[.72,.9],hover:[.89,.93],select:[.93,.97],preview:[.935,.975]},Ir={fov:[[0,22],[.5,22],[.7,22],[.9,40],[1,42]],az:[[0,64],[.22,55],[.5,45],[.7,47],[.82,28],[.9,12],[1,8]],el:[[0,46],[.25,38],[.5,33],[.7,31],[.82,24],[.9,15],[1,13]],dist:[[0,1.22],[.25,1.1],[.5,1],[.7,.97],[.82,.33],[.9,.085],[1,.075]],tx:[[0,0],[.5,0],[.7,0],[.82,.8],[.9,1.15],[1,1.2]],ty:[[0,.4],[.3,1.1],[.5,1.3],[.7,1.3],[.9,1.3],[1,1.3]],tz:[[0,0],[.5,0],[.7,0],[.82,.4],[.9,.35],[1,.35]]},Lr={label:[0,.3],lights:[0,.55],glow:[.3,.75],az:2,el:7,closer:.62};var f2=i=>i<0?0:i>1?1:i,Ti=(i,e,t)=>i+(e-i)*t,St=(i,e,t)=>f2((i-e)/(t-e)),on=i=>i*i*(3-2*i),Do=i=>1-(1-i)**3,df=i=>1-(1-i)**4,pl=(i,e=1.5)=>1+(e+1)*(i-1)**3+e*(i-1)**2,lr=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function ss(i){let e=i.length,t=i.map(o=>o[0]),n=i.map(o=>o[1]),r=[];for(let o=0;o<e-1;o++)r[o]=(n[o+1]-n[o])/(t[o+1]-t[o]);let s=new Array(e);s[0]=r[0],s[e-1]=r[e-2];for(let o=1;o<e-1;o++)s[o]=r[o-1]*r[o]<=0?0:(r[o-1]+r[o])/2;for(let o=0;o<e-1;o++){if(r[o]===0){s[o]=s[o+1]=0;continue}let a=s[o]/r[o],c=s[o+1]/r[o],l=a*a+c*c;if(l>9){let u=3/Math.sqrt(l);s[o]=u*a*r[o],s[o+1]=u*c*r[o]}}return o=>{if(o<=t[0])return n[0];if(o>=t[e-1])return n[e-1];let a=0;for(;o>t[a+1];)a++;let c=t[a+1]-t[a],l=(o-t[a])/c,u=l*l,h=u*l;return(2*h-3*u+1)*n[a]+(h-2*u+l)*c*s[a]+(-2*h+3*u)*n[a+1]+(h-u)*c*s[a+1]}}async function ml(i,{objects:e,camera:t,lights:n=null,target:r=null,gap:s}){let o=new Set,a=new Set(i.info.programs),c=[];e.traverse(u=>{if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite)||!u.material)return;let f=[...(Array.isArray(u.material)?u.material:[u.material]).map(d=>d.uuid),!!u.isInstancedMesh,!!u.instanceColor].join();o.has(f)||(o.add(f),c.push(u))});let l=performance.now();for(let u of c){let h=i.getRenderTarget();i.setRenderTarget(r);try{i.compile({traverse:d=>d(u),traverseVisible(){}},t,n||e)}finally{i.setRenderTarget(h)}let f=!1;for(let d of i.info.programs.slice())a.has(d)||(a.add(d),f=!0,d.getUniforms());(f||performance.now()-l>10)&&(await s(),l=performance.now())}}async function gl(i,e,t){let n=new li(i),r=[];if(i.extensions.has("KHR_parallel_shader_compile")&&n._allocateTargets&&n._setSize)try{n._setSize(256);let o=n._allocateTargets();r.push(o);let a=new Zt(90,1,.1,100),c=new ci,l=new ke(new ei,new Gt({side:ln,depthWrite:!1,depthTest:!1}));r.push(l.geometry,l.material);let u=i.getRenderTarget(),h=i.toneMapping;i.toneMapping=Fi,i.setRenderTarget(o);let f;try{f=Promise.all([i.compileAsync(e,a),i.compileAsync(l,a),i.compileAsync(new ke(n._lodPlanes[0],n._blurMaterial),c)])}finally{i.setRenderTarget(u),i.toneMapping=h}await Promise.race([f,new Promise(d=>setTimeout(d,1500))]),await Dr(i,1500)}catch{}let{texture:s}=n.fromScene(e,t);n.dispose();for(let o of r)o.dispose();return s}function Dr(i,e=2500){let t=i.getContext(),n=t.fenceSync?.(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n)return Promise.resolve();t.flush();let r=performance.now()+e;return new Promise(s=>{let o=()=>{let a=t.isContextLost();if(!a&&performance.now()<r&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(o,12);return}a||t.deleteSync(n),s()};setTimeout(o,12)})}function Mp(i=null){let e=(n,r={})=>new La({color:n,...r}),t=(n,r=.6,s=.05,o={})=>new On({color:n,roughness:r,metalness:s,envMap:i,envMapIntensity:.55,userData:{reflects:!0},...o});return{paint:e(12433582),wainscot:e(6650250),baseboard:e(2829878),slab:e(1052950),tile:e(16777215),brass:t(14263889,.32,.85),rug:e(3422534),wood:e(13082478),woodDark:e(7622970),laminate:e(15131612),steel:t(10134189,.42,.35),steelDark:t(3093308,.5,.4),plastic:t(1184536,.45,.05),plasticWhite:t(14869479,.4),fabric:e(2961986),fabricBlue:e(4022159),paper:e(15789799),cardboard:e(11636322),pot:e(11692619),tape:e(14857535),vertex:e(16777215,{vertexColors:!0}),lampBulb:new On({color:1709064,emissive:16763274,emissiveIntensity:2.2,roughness:.4}),glass:new On({color:11126510,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})}}function Ep(){let i=new hn;i.add(new ke(new ar(60,32,16),new Gt({color:460813,side:ln})));let e=(t,n,r,s,o)=>{let a=new ke(new Bt(t,n),new Gt({color:new st(r).multiplyScalar(s),side:Dt}));a.position.set(...o),a.lookAt(0,0,0),i.add(a)};return e(30,16,Si.champagne,4.5,[-24,26,18]),e(10,26,Si.ice,2.6,[30,10,-14]),e(14,14,16777215,1.8,[0,40,2]),i}function Sp(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}async function Tp(i){let e=Ep();try{return await gl(i,e,.04)}finally{Sp(e)}}function Ap(i){let e=Ep(),t=new li(i),{texture:n}=t.fromScene(e,.04);return t.dispose(),Sp(e),n}function mf(i,e){i.traverse(t=>{let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let r of n)!r.userData.reflects||r.envMap===e||(r.envMap=e,r.needsUpdate=!0)})}var pf=new Set;function jn(i,e=512,t=512,{anisotropy:n=4,redraw:r=!1}={}){let s=document.createElement("canvas");s.width=e,s.height=t;let o=s.getContext("2d"),a=new ti(s);a.colorSpace=Yt,a.anisotropy=n,a.needsUpdate=!1;let c=!1;return a.userData.paint=()=>{c||(c=!0,pf.delete(a),i(o,e,t),a.needsUpdate=!0)},pf.add(a),r&&document.fonts&&document.fonts.ready.then(()=>{c&&(o.clearRect(0,0,e,t),i(o,e,t),a.needsUpdate=!0)}),a}var Rp=i=>i.userData.paint?.();function Cp(){for(let i of[...pf])i.userData.paint()}function Fr(i,e=.55,t=.1){return t<.15?new La({map:i}):new On({map:i,roughness:e,metalness:t})}function Ai(i,e=1){return new Gt({map:i,color:new st().setScalar(e),userData:{picture:e}})}function Pp(i,e){let t=new xt,n=new cr(11123932,3420202,1.5);t.add(n);let r=new Mi(15988479,1.5);r.position.set(-7,15,10),r.castShadow=!0;let s=e.shadowSize;r.shadow.mapSize.set(s,s);let o=r.shadow.camera;o.left=-9,o.right=9,o.top=9,o.bottom=-9,o.near=2,o.far=42,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,t.add(r,r.target);let a=new Mi(9416938,.35);a.position.set(11,7,-5),t.add(a);let c=new ki(16763274,0,4,2),l=new ki(16763274,0,3.5,2);t.add(c,l),i.add(t);let u=new I,h=l.color.clone(),f=new st(15988479),d=new st(16765856),m=new st(16734805),v="intensity"in r.shadow;return{group:t,setPractical(g,p){c.position.copy(g),u.copy(p)},update({unity:g=0,out:p=0,glow:b=0,glowAt:x=null}={}){let y=1-p;n.intensity=Ti(1.5,.62,g)*(.04+.96*y),r.color.copy(f).lerp(d,g),r.intensity=Ti(2.3,3.4,g)*y,v&&(r.shadow.intensity=Ti(.5,1,g)),a.intensity=Ti(.35,.7,g)*(.06+.94*y),c.intensity=6*g*y;let A=b>0&&x;l.position.copy(A?x:u),l.color.copy(A?m:h),l.intensity=A?.9*b:5*g*Math.max(0,1-p*2)}}}var Ip=Ir.fov[0][1],Us={fov:ss(Ir.fov),az:ss(Ir.az),el:ss(Ir.el),logDist:ss(Ir.dist.map(([i,e])=>[i,Math.log(e)])),tx:ss(Ir.tx),ty:ss(Ir.ty),tz:ss(Ir.tz)},gf=Math.PI/180;function Lp(i=null){let e=new Zt(Ip,1,.5,160),t=40,n=!1;function r(c,l){let u=c/Math.max(1,l);e.aspect=u,n=u<.9;let h=Math.tan(Ip*gf/2),f=n?8.8:9.25,d=n?7.5:9.2;t=Math.max(f/h,d/(h*u)),e.setViewOffset(c,l,0,-Math.round(l*(n?.01:.075)),c,l),e.updateProjectionMatrix()}let s=new I,o=-1;function a(c,l=0){let u=on(l),h=Ti(Us.az(c),Lr.az,u)*gf,f=Ti(Us.el(c),Lr.el,u)*gf,d=Math.exp(Us.logDist(c)+Math.log(Lr.closer)*u)*t;s.set(Us.tx(c),Us.ty(c),Us.tz(c)),i&&u&&s.lerp(i,u),e.position.set(s.x+d*Math.cos(f)*Math.sin(h),s.y+d*Math.sin(f),s.z+d*Math.cos(f)*Math.cos(h));let m=on(St(c,...kt.approach))*(1-on(St(c,kt.approach[1]-.03,kt.approach[1]+.02)));e.position.y+=(n?0:.015)*m*Math.sin(c*260),e.lookAt(s);let v=Us.fov(c)*(n?1+.25*St(c,...kt.approach):1);Math.abs(v-o)>.01&&(o=v,e.fov=v,e.updateProjectionMatrix()),e.updateMatrixWorld()}return{camera:e,resize:r,update:a}}var Dp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Qi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},d2=new ci(-1,1,1,-1,0,1),vf=class extends Rt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},p2=new vf,os=class{constructor(e){this._mesh=new ke(p2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,d2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Fo=class extends Qi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cf.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new os(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Oa=class extends Qi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},vl=class extends Qi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var xl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fo(Dp),this.copyPass.material.blending=rr,this.clock=new rl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Oa!==void 0&&(o instanceof Oa?n=!0:o instanceof vl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bl=class extends Qi{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new st}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var m2=`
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
  }`,g2=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,v2=`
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
  }`,x2=`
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
  }`,b2={uniforms:{tDiffuse:{value:null},resolution:{value:new ae(1/1024,1/512)}},vertexShader:`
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
    }`},y2=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,yl=(i,e)=>new yt({vertexShader:y2,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}),xf=class extends Qi{constructor({strength:e=.32,threshold:t=1,knee:n=.5}={}){super();let r=()=>new $t(4,4,{type:Mn,depthBuffer:!1});this.near=[r(),r()],this.far=[r(),r()],this.bright=yl(m2,{tDiffuse:{value:null},uTexel:{value:new ae},uThreshold:{value:t},uKnee:{value:n}}),this.down=yl(g2,{tDiffuse:{value:null},uTexel:{value:new ae}}),this.blur=yl(v2,{tDiffuse:{value:null},uDir:{value:new ae}}),this.composite=yl(x2,{tDiffuse:{value:null},tNear:{value:null},tFar:{value:null},uStrength:{value:e},uGrade:{value:0}}),this.composite.toneMapped=!1,this.quad=new os(this.bright)}setSize(e,t){let n=Math.max(2,Math.round(e/4)),r=Math.max(2,Math.round(t/4)),s=Math.max(2,Math.round(e/16)),o=Math.max(2,Math.round(t/16));this.near.forEach(a=>a.setSize(n,r)),this.far.forEach(a=>a.setSize(s,o)),this.srcSize=[e,t]}_run(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}_blur(e,t,n,r){let[s,o]=t;this.blur.uniforms.uDir.value.set(1/n,0),this.blur.uniforms.tDiffuse.value=s.texture,this._run(e,this.blur,o),this.blur.uniforms.uDir.value.set(0,1/r),this.blur.uniforms.tDiffuse.value=o.texture,this._run(e,this.blur,s)}render(e,t,n){let[r,s]=this.srcSize,[o,a]=[this.near[0].width,this.near[0].height],[c,l]=[this.far[0].width,this.far[0].height];this.bright.uniforms.tDiffuse.value=n.texture,this.bright.uniforms.uTexel.value.set(1/r,1/s),this._run(e,this.bright,this.near[0]),this._blur(e,this.near,o,a),this.down.uniforms.tDiffuse.value=this.near[0].texture,this.down.uniforms.uTexel.value.set(1/o,1/a),this._run(e,this.down,this.far[0]),this._blur(e,this.far,c,l),this._blur(e,this.far,c,l);let u=this.composite.uniforms;u.tDiffuse.value=n.texture,u.tNear.value=this.near[0].texture,u.tFar.value=this.far[0].texture,this._run(e,this.composite,this.renderToScreen?null:t)}dispose(){[...this.near,...this.far].forEach(e=>e.dispose()),[this.bright,this.down,this.blur,this.composite].forEach(e=>e.dispose()),this.quad.dispose()}},Fp={[qh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Ei]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING"};function Np(i,e){let t=`${e.toneMapping}|${e.outputColorSpace}`;i.userData.outputKey!==t&&(i.userData.outputKey=t,i.defines={},Vt.getTransfer(e.outputColorSpace)===Qt&&(i.defines.SRGB_TRANSFER=""),Fp[e.toneMapping]&&(i.defines[Fp[e.toneMapping]]=""),i.needsUpdate=!0)}function Up(i,e,t){let n=new $t(4,4,{type:Mn,samples:0}),r=new xl(i,n);r.addPass(new bl(e,t));let s=new xf;r.addPass(s),Np(s.composite,i);let o=new Fo(b2);return r.addPass(o),{render:()=>r.render(),sceneTarget:n,programs(){return Np(s.composite,i),[[s.bright,!1],[s.down,!1],[s.blur,!1],[s.composite,!o.enabled],[o.material,!0]]},setSize(a,c,l){r.setPixelRatio(l),r.setSize(a,c),o.enabled=l<1.75,o.material.uniforms.resolution.value.set(1/(a*l),1/(c*l))},setBloom:a=>s.enabled=a,setGrade:a=>s.composite.uniforms.uGrade.value=a,dispose:()=>r.dispose()}}function Op(){let i=new yt({transparent:!0,depthWrite:!1,blending:vn,uniforms:{uOpacity:{value:0},uReveal:{value:0},uColor:{value:new st(Si.amber)}},vertexShader:`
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
      }`}),e=new ke(new Bt(140,140),i);return e.rotation.x=-Math.PI/2,e.position.y=-.62,e.renderOrder=-1,e.frustumCulled=!1,{group:e,update(t){i.uniforms.uReveal.value=Ti(0,60,on(St(t,...kt.grid)));let n=Ti(1,.22,on(St(t,.14,.3)));i.uniforms.uOpacity.value=n*(1-on(St(t,...kt.unity)))}}}var ka=new I;function Bi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;ka.copy(e),ka[n]=0,ka.normalize();let l=.5*o/(o+a),u=1-ka.angleTo(i)/c;return Math.sign(ka[t])===1?u*l:a/(o+a)+l+l*(1-u)}var No=class extends ei{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,m=new I,v=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*s,u[g+1]=l.y*Math.sign(a.y)+c.y*s,u[g+2]=l.z*Math.sign(a.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=Bi(m,c,"z","y",s,n),f[p+1]=1-Bi(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),f[p+0]=1-Bi(m,c,"z","y",s,n),f[p+1]=1-Bi(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),f[p+0]=1-Bi(m,c,"x","z",s,e),f[p+1]=Bi(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Bi(m,c,"x","z",s,e),f[p+1]=1-Bi(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),f[p+0]=1-Bi(m,c,"x","y",s,e),f[p+1]=1-Bi(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),f[p+0]=Bi(m,c,"x","y",s,e),f[p+1]=1-Bi(m,c,"y","x",s,t);break}}};function zp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Rt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=kp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let m=kp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function kp(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Ft(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function bf(i,e){if(e===up)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ua||e===cl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Ua)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var yf=new Map;function wf(i,e,t,n,r){let s=`${i},${e},${t},${n},${r}`,o=yf.get(s);return o||yf.set(s,o=new No(i,e,t,n,r)),new Rt().copy(o)}function Hp(){yf.clear()}var Bp=()=>new Cs({color:Si.amber,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});function Ht({size:i,at:e=[0,0,0],material:t,radius:n=.04,wire:r=!0,keepWire:s=0,fx:o="drop",drop:a=3,dir:c=new I(0,-3,0),geometry:l=null,shadow:u=!0}){let[h,f,d]=i,m=l;if(!m){let A=Math.max(.004,Math.min(n,Math.min(h,f,d)/2-.002));m=wf(h,f,d,A>.03?3:2,A),m.translate(0,f/2,0)}let v=t.clone();v.alphaHash=!0,v.transparent=!1,v.opacity=0;let g=new ke(m,v);g.receiveShadow=!0,g.userData.shadowCaster=u;let p=new xt;p.add(g),p.position.set(e[0],e[1],e[2]),p.visible=!1;let b=null;if(r==="edges")b=new Ps(new Ra(m,25),Bp()),p.add(b);else if(r){let A=new ei(h,f,d).translate(0,f/2,0);b=new Ps(new Ra(A),Bp()),A.dispose(),p.add(b)}let x=p.position.clone();function y(A){let S=A>5e-4;if(p.visible=S,!S)return;let w=St(A,.06,.8);switch(o){case"drop":{p.position.y=x.y+a*(1-df(w));let E=Math.sin(Math.PI*St(A,.62,.9));p.scale.y=1-.035*E;break}case"rise":p.scale.y=Math.max(.001,Do(St(A,.04,.85)));break;case"slide":p.position.copy(x).addScaledVector(c,1-df(w));break;case"pop":p.scale.setScalar(Math.max(.001,pl(St(A,.04,.8),1.2)));break}if(v.opacity=on(St(A,.34,.8)),g.castShadow=u&&A>.6,b){let E=on(St(A,.02,.2)),M=on(St(A,.68,1));b.material.opacity=E*(1-(1-s)*M)*.9}}return{root:p,mesh:g,mat:v,set:y,rest:x}}function At(i,e,t={}){return Ht({size:[1,1,1],geometry:i,material:e,wire:!1,fx:"drop",drop:2.4,shadow:!1,...t})}function Yn(i){let e=zp(i.map(t=>t.index?t.toNonIndexed():t));return i.forEach(t=>t.dispose()),e}function hi(i,e,t,n=.55){let r=t>1?e/(t-1)*n:0;return St(i,r,r+1-n)}var Vp={blender:{color:"#E87D0D",path:"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"},unity:{color:"#FFFFFF",path:"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"}};var w2='"Inter", "Segoe UI", system-ui, sans-serif';function Gp(i,e,t,n,r,s=1){let o=Vp[e];i.save(),i.translate(t,n),i.scale(r/24,r/24),i.globalAlpha=s,i.fillStyle=o.color,i.fill(new Path2D(o.path)),i.restore()}var Wp=(i,e,t,n,r,s)=>{if(i.roundRect){i.roundRect(e,t,n,r,s);return}s=Math.min(s,n/2,r/2),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()},Ot=(i,e,t,n,r,s,o=0)=>{i.fillStyle=s,o?(i.beginPath(),Wp(i,e,t,n,r,o),i.fill()):i.fillRect(e,t,n,r)},Kn=(i,e,t,n,r,s,o=500,a="left")=>{i.font=`${o} ${r}px ${w2}`,i.fillStyle=s,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)};function qp(i,e,t,n,{fill:r,line:s,outline:o,lit:a}){let c=(u,h,f)=>[e+(u-f)*n*.866,t+(u+f)*n*.5-h*n],l=(u,h,f,d=1.5)=>{i.beginPath(),u.forEach(([m,v],g)=>g?i.lineTo(m,v):i.moveTo(m,v)),i.closePath(),h&&(i.fillStyle=h,i.fill()),f&&(i.strokeStyle=f,i.lineWidth=d,i.stroke())};l([c(-1,0,-1),c(1,0,-1),c(1,0,1),c(-1,0,1)],r.floor,s),l([c(-1,0,-1),c(1,0,-1),c(1,1,-1),c(-1,1,-1)],r.wallB,s),l([c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1)],r.wallA,s),l([c(-.95,0,-.6),c(-.8,0,-.6),c(-.8,.3,-.6),c(-.95,.3,-.6)],null,null),l([c(-.95,.28,-.6),c(-.8,.28,-.6),c(-.8,.28,.6),c(-.95,.28,.6)],r.desk,s),l([c(-.3,.28,.1),c(.4,.28,.1),c(.4,.28,.6),c(-.3,.28,.6)],r.desk,o||s,o?2.6:1.5),a&&(i.fillStyle=a,i.beginPath(),i.arc(...c(0,.5,.4),n*.05,0,7),i.fill())}function Uo(){return jn((i,e,t)=>{Ot(i,0,0,e,t,"#232323"),Ot(i,0,0,e,40,"#1d1d1d"),Gp(i,"blender",12,7,26),["File","Edit","Render","Window","Help"].forEach((c,l)=>Kn(i,c,56+l*62,20,15,"#c9c9c9")),["Layout","Modeling","Sculpting","Shading"].forEach((c,l)=>{Ot(i,e-380+l*92,8,84,26,l===1?"#3f3f3f":"#2b2b2b",6),Kn(i,c,e-338+l*92,21,13,l===1?"#f0f0f0":"#a8a8a8",500,"center")});let n=50,r=46,s=e-50-270,o=t-46-90,a=i.createLinearGradient(0,r,0,r+o);a.addColorStop(0,"#404040"),a.addColorStop(1,"#565656"),i.fillStyle=a,i.fillRect(n,r,s,o),i.save(),i.beginPath(),i.rect(n,r,s,o),i.clip(),i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=1;for(let c=-14;c<=14;c++)i.beginPath(),i.moveTo(n+s/2+c*60,r+o*.52),i.lineTo(n+s/2+c*200,r+o),i.stroke();for(let c=0;c<9;c++){let l=r+o*.52+c*c*o*.5/60;i.beginPath(),i.moveTo(n,l),i.lineTo(n+s,l),i.stroke()}i.strokeStyle="rgba(203,68,68,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(n,r+o*.78),i.lineTo(n+s,r+o*.7),i.stroke(),i.strokeStyle="rgba(112,171,58,0.85)",i.beginPath(),i.moveTo(n+s*.52,r+o*.5),i.lineTo(n+s*.62,r+o),i.stroke(),qp(i,n+s*.5,r+o*.5,150,{fill:{floor:"#6a6a6a",wallA:"#7a7a7a",wallB:"#8b8b8b",desk:"#a0a0a0"},line:"rgba(30,30,30,0.9)",outline:"#f5a623"}),i.restore(),Kn(i,"User Perspective",n+12,r+16,12,"rgba(255,255,255,0.7)"),Kn(i,"(1) Lab",n+12,r+32,11,"rgba(255,255,255,0.5)");for(let c=0;c<9;c++)Ot(i,10,54+c*42,30,30,c===1?"#4772b3":"#333",5);Ot(i,e-264,46,264,210,"#282828"),Kn(i,"Scene Collection",e-250,62,13,"#dcdcdc",600),["Lab","Walls","Desks","Chairs","Workstation","Monitor","Headset"].forEach((c,l)=>{Ot(i,e-250+(l?14:0),82+l*22,6,6,l===5?"#f5a623":"#7a7a7a",3),Kn(i,c,e-236+(l?14:0),86+l*22,12,l===5?"#f5a623":"#bcbcbc")}),Ot(i,e-264,262,264,t-262-90,"#2b2b2b"),["Location","Rotation","Scale"].forEach((c,l)=>{Kn(i,c,e-250,286+l*60,12,"#c4c4c4",600);for(let u=0;u<3;u++)Ot(i,e-250+u*78,298+l*60,72,22,"#3d3d3d",4)}),Ot(i,0,t-84,e,84,"#262626");for(let c=0;c<40;c++)Ot(i,60+c*22,t-60,1,c%5?8:16,"#555");[180,320,470,640].forEach(c=>{i.save(),i.translate(c,t-30),i.rotate(Math.PI/4),Ot(i,-6,-6,12,12,"#f5a623"),i.restore()})},1024,640)}function wl(){return jn((i,e,t)=>{Ot(i,0,0,e,t,"#383838"),Ot(i,0,0,e,44,"#282828"),Gp(i,"unity",12,8,28),["File","Edit","Assets","GameObject","Window"].forEach((c,l)=>Kn(i,c,56+l*70,22,14,"#cfcfcf")),Ot(i,e/2-70,8,44,28,"#4c8be6",5),i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2-55,15),i.lineTo(e/2-55,29),i.lineTo(e/2-43,22),i.fill(),Ot(i,e/2-20,8,44,28,"#4a4a4a",5),Ot(i,e/2+28,8,44,28,"#4a4a4a",5),Ot(i,0,44,200,t-44-190,"#2f2f2f"),Kn(i,"Hierarchy",12,62,13,"#e0e0e0",600),[["SampleScene",0],["Lab",1],["Walls",2],["Desks",2],["XR Origin",1],["Workstation",1],["Monitor",2],["Headset",2]].forEach(([c,l],u)=>{c==="Monitor"&&Ot(i,0,78+u*24,200,24,"#2c5d87"),Kn(i,c,16+l*16,91+u*24,13,c==="Monitor"?"#ffffff":"#c8c8c8")});let r=204,s=e-204-270,o=t-44-190,a=i.createLinearGradient(0,44,0,44+o);a.addColorStop(0,"#4b6f97"),a.addColorStop(1,"#a9bccd"),i.fillStyle=a,i.fillRect(r,44,s,o),i.save(),i.beginPath(),i.rect(r,44,s,o),i.clip(),qp(i,r+s*.5,44+o*.55,165,{fill:{floor:"#6f747e",wallA:"#c9c2b6",wallB:"#d6cfc2",desk:"#c79f6e"},line:"rgba(20,24,32,0.55)",outline:"#ff9f1a",lit:"#ffd28a"}),i.restore(),Kn(i,"Scene",r+10,62,13,"#e6e6e6",600),i.strokeStyle="#e04b4b",i.lineWidth=3,i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-30,108),i.stroke(),i.strokeStyle="#7fc043",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-60,62),i.stroke(),i.strokeStyle="#4c8be6",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-88,110),i.stroke(),Ot(i,e-266,44,266,t-44-190,"#2f2f2f"),Kn(i,"Inspector",e-254,62,13,"#e0e0e0",600),Kn(i,"Monitor",e-254,92,15,"#ffffff",600),["Transform","Mesh Renderer","XR Simple Interactable"].forEach((c,l)=>{Ot(i,e-258,112+l*88,250,26,"#3c3c3c",3),Ot(i,e-250,121+l*88,8,8,"#4c8be6",2),Kn(i,c,e-234,126+l*88,12,"#dcdcdc",600);for(let u=0;u<3;u++)Ot(i,e-250,146+l*88+u*18,232-u*40,9,"#454545",2)}),Ot(i,0,t-186,e,186,"#2b2b2b"),Kn(i,"Project",12,t-168,13,"#e0e0e0",600),["Models","Materials","Scenes","Scripts","Prefabs","XR"].forEach((c,l)=>{Ot(i,20+l*130,t-138,100,70,"#3a3a3a",6),Ot(i,20+l*130+28,t-128,44,34,"#7f8a99",4),Kn(i,c,70+l*130,t-50,12,"#cfcfcf",500,"center")})},1024,640)}function Oo(i=0){return jn((e,t,n)=>{Ot(e,0,0,t,n,"#1e1f24"),Ot(e,0,0,t,34,"#2a2b31"),Ot(e,0,34,220,n-34,"#232429");for(let s=0;s<14;s++)Ot(e,18+s%3*14,56+s*24,90+(s*37+i*11)%90,8,s===4?"#5b8fd9":"#4a4d57",3);let r=["#c586c0","#9cdcfe","#dcdcaa","#569cd6","#ce9178","#6a9955"];for(let s=0;s<24;s++){let o=250+(s%4===2?30:0)+(s%7===3?30:0);for(let a=0;a<3+(s+i)%3;a++){let c=40+((s+1)*(a+3)*37+i*17)%120;Ot(e,o,60+s*22,c,9,r[(s+a+i)%r.length],3),o+=c+12}}},1024,640)}function Xp(){return jn((i,e,t)=>{Ot(i,0,0,e,t,"#f3f3ef");let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(0,0,0,0.05)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.lineCap="round",i.lineJoin="round",[[90,"Blender","#d0701a"],[380,"Unity","#2a2f3a"],[670,"XR","#2c6db4"]].forEach(([s,o,a])=>{i.strokeStyle=a,i.lineWidth=5,i.beginPath(),Wp(i,s,130,220,110,14),i.stroke(),i.font='600 44px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.fillText(o,s+110,188)}),i.strokeStyle="#333",i.lineWidth=5,[[318,372],[608,662]].forEach(([s,o])=>{i.beginPath(),i.moveTo(s,186),i.lineTo(o,186),i.moveTo(o-16,170),i.lineTo(o,186),i.lineTo(o-16,202),i.stroke()}),i.strokeStyle="#3a7a3a",i.lineWidth=4,i.strokeRect(120,300,220,150),i.beginPath(),i.moveTo(120,360),i.lineTo(230,360),i.lineTo(230,450),i.moveTo(230,300),i.lineTo(230,330),i.stroke(),i.strokeStyle="#a33",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(440,330+s*34),i.lineTo(600+s*53%110,330+s*34+(s%2*6-3)),i.stroke();i.fillStyle="#f7e27a",i.fillRect(760,300,130,120),i.strokeStyle="rgba(0,0,0,0.35)",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(776,332+s*20),i.lineTo(870-s%2*28,332+s*20),i.stroke()},1024,460,{redraw:!0})}function jp(){return jn((i,e,t)=>{let n=e/2;i.fillStyle="#f4f2ec",i.beginPath(),i.arc(n,n,n,0,7),i.fill(),i.strokeStyle="#2c2f38";for(let r=0;r<12;r++){let s=r/12*Math.PI*2;i.lineWidth=r%3?4:8,i.beginPath(),i.moveTo(n+Math.sin(s)*n*.78,n-Math.cos(s)*n*.78),i.lineTo(n+Math.sin(s)*n*.9,n-Math.cos(s)*n*.9),i.stroke()}i.lineCap="round",i.lineWidth=9,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(-1.05)*n*.5,n-Math.cos(-1.05)*n*.5),i.stroke(),i.lineWidth=6,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(.35)*n*.72,n-Math.cos(.35)*n*.72),i.stroke()},256,256)}function Yp(i="#8f9bab"){return jn((e,t,n)=>{Ot(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=4,e.strokeRect(6,6,t/2-9,n-12),e.strokeRect(t/2+3,6,t/2-9,n-12),e.fillStyle="rgba(0,0,0,0.42)";for(let r=0;r<2;r++)for(let s=0;s<6;s++)Ot(e,24+r*(t/2),34+s*12,t/2-48,5,"rgba(0,0,0,0.42)",2);Ot(e,t/2-22,n*.5,10,70,"#d9dbe0",4),Ot(e,t/2+12,n*.5,10,70,"#d9dbe0",4)},256,640)}function Kp(i="#dedbd3"){return jn((e,t,n)=>{Ot(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=4;for(let r=0;r<3;r++){let s=8+r*(n/3);e.strokeRect(8,s,t-16,n/3-12),Ot(e,t/2-40,s+(n/3-12)/2-4,80,8,"#8a8f99",4)}},256,256)}function Zp(){return jn((i,e,t)=>{for(let n=0;n<9;n++){let r=n/9*t;Ot(i,0,r,e,t/9-8,"#e6e2d8"),Ot(i,0,r+t/9-8,e,8,"rgba(60,55,45,0.55)")}},128,512)}function _l(){return jn((i,e,t)=>{Ot(i,0,0,e,t,"#1b1c21");for(let n=0;n<5;n++)for(let r=0;r<16;r++)Ot(i,14+r*30,14+n*26,26,22,"#2e3038",4);Ot(i,110,118,260,22,"#2e3038",4)},512,160)}function Jp(){return jn((i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5f86b8"),n.addColorStop(.55,"#a9c1dc"),n.addColorStop(1,"#f0d9b5"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(70,86,100,0.55)";for(let r=0;r<14;r++){let s=40+r*53%60,o=24+r*37%70;i.fillRect(r*(e/14),t-o,s,o)}},1024,256)}function Qp(){return jn((i,e,t)=>{Ot(i,0,0,e,t,"#eef0f2"),i.strokeStyle="#3d6db0",i.lineWidth=2,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t*.45),i.lineTo(e*.55,t*.45),i.lineTo(e*.55,t-30),i.moveTo(e*.55,30),i.lineTo(e*.55,t*.22),i.stroke(),i.strokeStyle="#8fa8c8",i.lineWidth=1;for(let n=1;n<12;n++)i.beginPath(),i.moveTo(30+n*((e-60)/12),30),i.lineTo(30+n*((e-60)/12),t-30),i.stroke();i.fillStyle="#3d6db0",[[70,60],[150,60],[230,60],[e*.7,t*.7]].forEach(([n,r])=>i.fillRect(n,r,34,22))},512,320)}function $p(){return jn((i,e,t)=>{i.strokeStyle="rgba(226,181,63,0.95)",i.lineWidth=16,i.lineCap="butt";let n=20,r=130;[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([s,o,a,c])=>{i.beginPath(),i.moveTo(s+a*r,o),i.lineTo(s,o),i.lineTo(s,o+c*r),i.stroke()})},512,512)}function em({materials:i}){let e=new xt,t=dl.half*2,n=Ht({size:[t+.4,.5,t+.4],at:[0,-.6,0],material:i.slab,radius:.08,fx:"slide",dir:new I(0,-6,0),shadow:!1}),r=Ht({size:[t+.46,.05,t+.46],at:[0,-.42,0],material:i.brass,radius:.012,fx:"slide",dir:new I(0,0,0),wire:!1,shadow:!1});e.add(n.root,r.root);let s=t,o=s*s,a=new ei(.985,.06,.985).translate(0,.03,0),c=new es(a,i.tile,o);c.receiveShadow=!0,c.frustumCulled=!1;let l=new Float32Array(o),u=[],h=new st(5659496),f=new st(6580856),d=new st;for(let y=0;y<s;y++)for(let A=0;A<s;A++){let S=y*s+A,w=y-s/2+.5,E=A-s/2+.5;u.push([w,E]),l[S]=Math.hypot(w-Rn.workstation[0],E-Rn.workstation[2])/9*.6+lr(S)*.06,d.copy(h).lerp(f,((y+A)%2?.5:.1)+lr(S+9)*.35),c.setColorAt(S,d)}e.add(c);let m=new dn,v=-1;function g(y){if(y!==v){v=y;for(let A=0;A<o;A++){let S=St(y,l[A],l[A]+.4),[w,E]=u[A],M=S<=0?1e-4:Math.max(1e-4,pl(S,1.1));m.position.set(w,-.06-1.3*(1-Do(S)),E),m.scale.set(M,M,M),m.updateMatrix(),c.setMatrixAt(A,m.matrix)}c.instanceMatrix.needsUpdate=!0}}let p=Ht({size:[3.9,.02,3.3],at:[Rn.workstation[0],0,Rn.workstation[2]+.55],material:i.rug,radius:.008,fx:"drop",drop:2.2,wire:!1,shadow:!1});e.add(p.root);let b=new Gt({map:$p(),transparent:!0,opacity:0,depthWrite:!1,color:12566463}),x=new ke(new Bt(2.9,2.9),b);return x.rotation.x=-Math.PI/2,x.position.set(3.4,.004,3),x.renderOrder=1,e.add(x),{group:e,update(y){n.set(St(y,...kt.slab)),r.set(St(y,...kt.trim)),g(St(y,...kt.tiles));let A=St(y,...kt.rug);p.set(A),b.opacity=on(St(A,.4,1))*.85}}}function zt(i,e,t,n=[0,0,0],r=.012,s=null){let o=Math.max(.003,Math.min(r,Math.min(i,e,t)/2-.001)),a=wf(i,e,t,o>.03?3:o>.012?2:1,o).translate(0,e/2,0);return s&&(s[0]&&a.rotateX(s[0]),s[1]&&a.rotateY(s[1]),s[2]&&a.rotateZ(s[2])),a.translate(n[0],n[1],n[2])}function $i(i,e,t,n=[0,0,0],r=20){return new Ao(i,e,t,r).translate(0,t/2,0).translate(n[0],n[1],n[2])}function _f(i,e=[0,0,0],t=10){return new ar(i,t,Math.max(6,t-2)).translate(e[0],e[1],e[2])}function Ml(i,e){let t=new st(e),n=i.attributes.position.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r.set([t.r,t.g,t.b],s*3);return i.setAttribute("color",new Ft(r,3)),i}function It(i,e,t,n,r=0){return r&&i.rotateY(r),i.translate(e,t,n)}function Os(i,e,t,n,r=0){let s=new Bt(i.screen.w,i.screen.h).translate(0,i.screen.y,i.screen.z);return It(s,e,t,n,r)}var za=null;function ko(){return za||(za=_2()),{base:za.base.clone(),fabric:za.fabric.clone()}}function tm(){za=null}function _2(){let i=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2,s=zt(.34,.03,.05,[.17,.07,0],.01);s.rotateY(r),i.push(s);let o=Math.cos(r)*.34,a=-Math.sin(r)*.34;i.push($i(.035,.035,.05,[o,0,a],10))}let e=Yn([...i,$i(.032,.032,.34,[0,.08,0],12),zt(.44,.03,.4,[0,.4,0],.01),zt(.04,.24,.05,[0,.4,-.26],.01),zt(.05,.04,.34,[-.29,.62,-.05],.015),zt(.05,.04,.34,[.29,.62,-.05],.015),zt(.03,.2,.03,[-.29,.44,-.05],.008),zt(.03,.2,.03,[.29,.44,-.05],.008)]),t=Yn([zt(.5,.09,.48,[0,.42,.02],.04),zt(.46,.5,.07,[0,.66,-.27],.04,[-.12,0,0])]);return{base:e,fabric:t}}function Ba(i,e){return{body:Yn([zt(i+.06,e+.06,.045,[0,.15,0],.02),zt(.09,.16999999999999998,.05,[0,0,-.045],.01),zt(.34,.02,.22,[0,0,0],.01)]),screen:{w:i,h:e,y:.15+.03+e/2,z:.0235},top:.15+e+.06}}var El=()=>zt(.46,.022,.16,[0,0,0],.008),Sl=()=>zt(.06,.028,.1,[0,0,0],.025);function Mf(){return{base:zt(.5,.02,.34,[0,0,0],.01),lid:zt(.5,.33,.015,[0,.02,-.16],.008,[-.22,0,0])}}var as=()=>Yn([$i(.045,.04,.1,[0,0,0],14),zt(.02,.06,.03,[.06,.02,0],.008)]);function Tl(){return{body:Yn([$i(.09,.1,.02,[0,0,0],16),zt(.025,.42,.025,[0,.02,0],.008,[.15,0,0]),zt(.025,.36,.025,[.04,.4,.06],.008,[-.75,0,0]),$i(.02,.11,.14,[.04,.6,-.16],16).rotateX(0)]),bulb:_f(.035,[.04,.6,-.14],10)}}function Ef(i=1){let e=i,t=[],n=[5144395,6066002,4288066,6922330];for(let r=0;r<9;r++){let s=r/9*Math.PI*2+r*.7,o=(.1+r%3*.05)*e,a=_f(.13*e,[Math.cos(s)*o,(.32+r%4*.08)*e,Math.sin(s)*o],8);a.scale(1,1.25,1),t.push(Ml(a,n[r%n.length]))}return t.push(Ml(_f(.16*e,[0,.5*e,0],8),n[1])),{pot:Yn([$i(.15*e,.11*e,.24*e,[0,0,0],16),$i(.155*e,.155*e,.03*e,[0,.24*e,0],16)]),leaves:Yn(t)}}function nm(){return{shell:Yn([zt(.4,.22,.26,[0,.02,0],.07),zt(.46,.05,.04,[0,.13,-.12],.02)]),dark:Yn([zt(.33,.14,.02,[0,.06,.135],.03),zt(.3,.13,.05,[0,.055,-.15],.04),new Ns(.17,.018,8,24,Math.PI).rotateX(Math.PI/2).translate(0,.14,-.28)])}}var Sf=()=>Yn([new Ns(.05,.011,8,20).rotateX(-.9).translate(0,.07,.03),new Zc(.022,.09,4,10).rotateX(Math.PI/2-.25).translate(0,.03,-.03)]);function im({materials:i}){let e=new xt,t=dl.wallH,n=x=>(e.add(x.root),x),r=n(Ht({size:[.3,t,10.3],at:[-5.15,0,-.15],material:i.paint,radius:.02,fx:"rise"})),s=n(Ht({size:[10,t,.3],at:[0,0,-5.15],material:i.paint,radius:.02,fx:"rise"})),o=[],a=(x,y,A)=>{n(x),o.push({p:x,wallKey:y,order:A})},c=new I(.6,0,0),l=new I(0,0,.6);a(Ht({size:[.06,1.05,10],at:[-4.97,0,0],material:i.wainscot,radius:.015,fx:"slide",dir:c,wire:!1}),"wallA",0),a(Ht({size:[9.94,1.05,.06],at:[.03,0,-4.97],material:i.wainscot,radius:.015,fx:"slide",dir:l,wire:!1}),"wallB",0),a(Ht({size:[.09,.03,10],at:[-4.955,1.05,0],material:i.brass,radius:.01,fx:"slide",dir:c,wire:!1,shadow:!1}),"wallA",1),a(Ht({size:[9.94,.03,.09],at:[.03,1.05,-4.955],material:i.brass,radius:.01,fx:"slide",dir:l,wire:!1,shadow:!1}),"wallB",1),a(Ht({size:[.04,.12,10],at:[-4.93,0,0],material:i.baseboard,radius:.01,fx:"slide",dir:c,wire:!1}),"wallA",1),a(Ht({size:[9.94,.12,.04],at:[.03,0,-4.93],material:i.baseboard,radius:.01,fx:"slide",dir:l,wire:!1}),"wallB",1),a(Ht({size:[.36,.05,10.36],at:[-5.15,t,-.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallA",2),a(Ht({size:[10.06,.05,.36],at:[0,t,-5.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallB",2);let u=n(Ht({size:[.4,t+.06,.4],at:[-4.8,0,-4.8],material:i.paint,radius:.03,fx:"rise"})),h=Ai(Jp(),.9),f=[],d=x=>(f.push(n(x)),x),m=d(Ht({size:[.02,1.62,6],at:[-4.985,1.1,-.7],material:h,radius:.004,fx:"slide",dir:new I(.4,0,0),wire:!1,shadow:!1})),v=(x,y,A=i.plasticWhite)=>d(Ht({size:x,at:y,material:A,radius:.01,fx:"drop",drop:1.2,wire:!1}));v([.1,.06,6.2],[-4.95,2.72,-.7]),v([.1,.05,6.2],[-4.95,1.08,-.7]),[-3.7,-1.7,.3,2.3].forEach(x=>v([.1,1.66,.07],[-4.95,1.08,x])),v([.26,.04,6.4],[-4.88,1.04,-.7],i.laminate),d(Ht({size:[.03,.62,6],at:[-4.93,2.1,-.7],material:Ai(Zp(),.95),radius:.004,fx:"drop",drop:1,wire:!1,shadow:!1})),v([.1,.08,6.1],[-4.93,2.72,-.7],i.plasticWhite),d(Ht({size:[3,1.4,.03],at:[1.1,.95,-4.97],material:Ai(Xp(),1),radius:.008,fx:"slide",dir:new I(0,0,.5),wire:!1,shadow:!1})),v([3.1,1.5,.02],[1.1,.9,-4.99],i.steel),v([3,.04,.09],[1.1,.9,-4.93],i.steel),d(Ht({size:[.6,.6,.01],at:[3.95,2.72,-4.985],geometry:new Ds(.3,40),material:Ai(jp(),1),fx:"drop",drop:1,wire:!1,shadow:!1})),d(Ht({size:[.66,.66,.05],at:[3.95,2.72,-4.975],geometry:new Ns(.31,.03,8,40),material:i.brass,fx:"drop",drop:1,wire:!1,shadow:!1})),d(Ht({size:[1.3,2.2,.04],at:[3.85,0,-4.98],material:i.slab,radius:.006,fx:"slide",dir:new I(0,0,.5),wire:!1,shadow:!1})),v([.09,2.24,.14],[3.2,0,-4.93],i.woodDark),v([.09,2.24,.14],[4.5,0,-4.93],i.woodDark),v([1.4,.09,.14],[3.85,2.2,-4.93],i.woodDark);let g=d(Ht({size:[1.02,2.1,.05],at:[4.42,0,-4.86],geometry:zt(1.02,2.1,.05,[-.51,0,0],.012),material:i.wood,radius:.012,fx:"drop",drop:1.4,wire:!1}));g.root.rotation.y=.62;let p=d(Ht({size:[.12,.04,.09],at:[4.42,1,-4.86],geometry:zt(.12,.04,.09,[-.9,0,0],.01),material:i.brass,radius:.01,fx:"drop",drop:1.4,wire:!1,shadow:!1}));p.root.rotation.y=.62;let b={wallA:kt.wallA,wallB:kt.wallB,corner:kt.corner};return{group:e,update(x){let y=w=>St(x,...b[w]);r.set(y("wallA")),s.set(y("wallB")),u.set(y("corner"));for(let{p:w,wallKey:E,order:M}of o)w.set(St(y(E),.35+M*.12,.85+M*.08));let A=St(x,...kt.glazing);f.forEach((w,E)=>w.set(hi(A,E,f.length,.7)));let S=on(St(x,...kt.unity));m.mat.color.setScalar(m.mat.userData.picture=Ti(.8,1.15,S))}}}async function rm({materials:i,rest:e}){let t=new xt,n=Rn.deskX,r=[],s=[],o=x=>(t.add(x.root),r.push(x),x),a=x=>(t.add(x.root),s.push(x),x),c=x=>o(Ht({size:[.76,.72,.04],at:[n,0,x],material:i.laminate,radius:.008,fx:"drop",drop:3.2})),l=Fr(Kp(),.6),u=x=>o(Ht({size:[.5,.68,.7],at:[n-.15,0,x],material:l,radius:.012,fx:"drop",drop:3.2}));c(2.67),u(1.9),c(.55),c(-1.65),u(-3.45),c(-3.97),o(Ht({size:[.84,.04,6.7],at:[n,.72,-.65],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1})),await e();let h=[{tex:Uo(),gain:.85},{tex:Oo(1),gain:.85},{tex:wl(),gain:.85}],f=[-.12,.28,-.3],d=[-2.3,-.55,.95],m=_l(),v=[],g=[];for(let[x,y]of Rn.deskStations.entries()){await e();let A=Ba(.86,.52);a(At(It(A.body,n-.05,.76,y,Math.PI/2),i.plastic,{shadow:!0})),a(At(Os(A,n-.05,.76,y,Math.PI/2),Ai(h[x].tex,h[x].gain),{shadow:!1})),a(At(It(El(),n+.3,.76,y,Math.PI/2),Fr(m,.5))),a(At(It(Sl(),n+.3,.76,y+.36),i.plastic)),a(At(It(zt(.22,.48,.46,[0,0,0],.02),n-.05,0,d[x],Math.PI/2),i.plastic,{drop:3})),await e();let S=ko();await e();let w=-Math.PI/2+f[x];a(At(It(S.base,n+1.15,0,y+.1,w),i.steelDark,{drop:3.4,shadow:!0})),a(At(It(S.fabric,n+1.15,0,y+.1,w),x===1?i.fabricBlue:i.fabric,{drop:3.4,shadow:!0}))}await e();let p=Tl();a(At(It(p.body,n-.22,.76,Rn.deskStations[0]-.62,Math.PI/2),i.steelDark));let b=a(At(It(p.bulb,n-.22,.76,Rn.deskStations[0]-.62,Math.PI/2),i.lampBulb.clone(),{shadow:!1}));return v.push(b),g.push(new I(n-.02,1.35,Rn.deskStations[0]-.5)),a(At(It(as(),n+.28,.76,Rn.deskStations[1]-.5),i.plasticWhite)),a(At(It(zt(.22,.03,.3,[0,0,0],.004),n+.3,.76,Rn.deskStations[1]+.55,.3),i.paper)),a(At(It(as(),n+.25,.76,Rn.deskStations[2]-.5,1.2),i.pot)),{group:t,lampPositions:g,bulbs:v,update(x){let y=St(x,...kt.desks);r.forEach((S,w)=>S.set(hi(y,w,r.length,.6)));let A=St(x,...kt.props);s.forEach((S,w)=>S.set(hi(A,w,s.length,.62)))}}}async function sm({materials:i,rest:e}){let t=new xt,n=[],r=[];[[-4.4,"#8593a6"],[-3.55,"#7c8f9c"]].forEach(([p,b])=>{let x=Ht({size:[.8,2,.55],at:[p,0,-4.68],material:Fr(Yp(b),.5,.25),radius:.015,fx:"rise"});t.add(x.root),n.push(x)}),await e();let s=-2.05,o=-4.76,a=[.02,.55,1.05,1.55,2.03],c=Yn([zt(.04,2.06,.38,[-.83,0,0],.006),zt(.04,2.06,.38,[.83,0,0],.006),...a.map(p=>zt(1.66,.03,.38,[0,p,0],.006))]),l=Ht({size:[1.7,2.06,.38],at:[s,0,o],geometry:c,material:i.steel,fx:"rise"});t.add(l.root),n.push(l),await e();let u=[9187129,3103372,3042127,8092546,13672762,3356223,13222836],h=[11636322,10846810,12294768],f=[5597834,7304320,4942691],d=[],m=0,v=()=>lr(m++*1.37+3.1);for(let[p,b]of a.slice(0,4).entries()){let x=-.78,y=b+.03;for(;x<.7;){let A,S,w,E;if(p===0?(A=.28+v()*.12,S=.26+v()*.1,w=.3,E=f[Math.floor(v()*f.length)]):p===2&&v()>.4?(A=.28+v()*.14,S=.3+v()*.12,w=.32,E=h[Math.floor(v()*h.length)]):(A=.05+v()*.04,S=.3+v()*.12,w=.27,E=u[Math.floor(v()*u.length)]),x+A>.8)break;d.push(Ml(zt(A,S,w,[x+A/2,y,0],.004),E)),x+=A+(p===0||p===2?.04:.005),p>=1&&v()>.9&&(x+=.16),await e()}}let g=Ht({size:[1.7,1.7,.38],at:[s,0,o],geometry:Yn(d),material:i.vertex,radius:.01,fx:"drop",drop:2.6,wire:!1});return t.add(g.root),r.push(g),{group:t,update(p){let b=St(p,...kt.storage);n.forEach((x,y)=>x.set(hi(b,y,n.length,.5))),r.forEach(x=>x.set(St(b,.55,1)))}}}async function om({materials:i,rest:e}){let[t,,n]=Rn.island,r=new xt,s=[],o=[],a=d=>(r.add(d.root),s.push(d),d),c=d=>(r.add(d.root),o.push(d),d);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([d,m])=>a(Ht({size:[.07,.71,.07],at:[t+d,0,n+m],material:i.steelDark,radius:.012,fx:"drop",drop:3.2,wire:!1}))),a(Ht({size:[3.2,.05,1.1],at:[t,.71,n],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1}));let l=(d,m,v,g)=>{let p=new Bt(.46,.3).translate(0,.165,.009).rotateX(-.22).translate(0,.02,-.16);return It(p,d,m,v,g)};await e();let u=.76;c(At(It(zt(1.5,.006,.95,[0,0,0],.002),t-.25,u,n,.12),Fr(Qp(),.9,0)));let h=Mf(),f=Mf();await e(),c(At(It(h.base,t-1.1,u,n+.28),i.steel)),c(At(It(h.lid,t-1.1,u,n+.28),i.steel)),c(At(l(t-1.1,u,n+.28,0),Ai(Oo(3),.85),{shadow:!1})),await e(),c(At(It(f.base,t+1.15,u,n-.22,Math.PI),i.steel)),c(At(It(f.lid,t+1.15,u,n-.22,Math.PI),i.steel)),c(At(l(t+1.15,u,n-.22,Math.PI),Ai(Uo(),.85),{shadow:!1})),await e(),c(At(It(as(),t+.55,u,n+.32,.8),i.plasticWhite)),c(At(It(as(),t-.1,u,n-.36,2.1),i.pot));for(let[d,m,v,g]of[[t-.45,n+1.1,Math.PI-.2,i.fabric],[t+.75,n+1,Math.PI+.4,i.fabricBlue],[t+.2,n-1.05,.15,i.fabric]]){await e();let p=ko();await e(),c(At(It(p.base,d,0,m,v),i.steelDark,{drop:3.4,shadow:!0})),c(At(It(p.fabric,d,0,m,v),g,{drop:3.4,shadow:!0}))}return{group:r,update(d){let m=St(d,...kt.island);s.forEach((g,p)=>g.set(hi(m,p,s.length,.5)));let v=St(d,...kt.props);o.forEach((g,p)=>g.set(hi(v,p,o.length,.62)))}}}var am="data:image/webp;base64,UklGRrhHAABXRUJQVlA4IKxHAACwuAGdASogA+ABPlUokEajojEkpHOaQiAKiWc6NmFnQfWTvBRtUDdphHqU9xpDhr3wobqmaDR5jUUY6XeSc9lyDkD8z7uvOzscf+T9n/e9+sv+57hf69epn/y/sZ8H/6v/4/Uj/Mv8V+1nvEf9/1vf5z1AP6n/suuB9Ajy7/3P+Hb+1f+P91Pay///sAf//26NUhSHoED+vyf7nakOoo/k/Lx6tPhq1Ef2GH6am1DmePUC+bTcfphslW0fsXNJAFO2vaE8l9FEez9/Sg4mOmDDbfMf2gojCfUDihO637mWVY1yIc09fRxav8UbvBFyT3TuLelIHFhOM/S71sv+6deinclRMRKRkkhr80J2bllEp/9lyE3bsl5jtRh0twq0u/iBxLMJ5ZPJoT0eEUaKzCWKGd+HdM85X7Mzs/R6iYqevuaanbuuFCuP1ld/LeOOBI9wT/UhSLdDl8ir6z6uJhK/F6+mslMxSVTj/WoIPazAMBL4fPohelAb34bJH3pzAP7nBv3JtPN8b4PCwEaPB+uDrx/bX8mdwOiBkCHTWm40zmpf9nIHVkxihrY0b6/aeI3ntvjRXuvji5nWP5mXgyCf6Dr4JZQn5btxzWHnP8QVgJ3Zk9nUkyYXQ32z6hqFanPulbG/Viq1avj9hueGyTnlLRRWS+FjVY4EfcaB3e3HSskmrMbd2KpDv31LPGzR9/GCKO3wJ7l3mSugdgklPq/PX5FqKK4Qqgl6QXvvRI1YkDQqcMw60U4+AlB4TSyi6M4QIUp9qQTR9KqvN32gWk6TzLMEyFjQuB08R1choXEnEdJSRRdCDxqrYdNZrZtLfQoVqHLtY9A7v1FBZPzo/410cUZUUPK8l7TxNO3Mubvlf0dmUNrDsJBpH3Bt8dXASyMcd1l0fFUIK3YmvICsCtlVBflV8cajMlCkFdqzqJJG+04di2Zk+AI8xWicl883VBbE30hEraarX3dFqflWtAxynjT8OodSbBJ+jVPlar8yOSUmV7AugyXFVprBWX/mr1QfR+M91RHMME6ojndpBBSnO/WYcePDbJjfIs0X7HYYCQ7JpKcR1ZGESdAhClgTwBMmILshQ0TjKtzk9K2Fj3InC04F0Ho838arOF3DH1kLGluAEWv0LiFbZZxAGBsJJHzYb1hf6k7lQv1f/BS7vG/NWqMAHtManGZO7b47omwey2Bnsn7qETDt7sXP9Qzwo/SmvR1tY17llAIK6snEOlG2jIhlf1w7U5oWOB4e9y9+Bo3Q/XDyhNn6CDOieHi7dnV6MZtO6JZO2QYzsQyx0zCWQhxVbb2O5XZvdwqSDHiIuLawHF3yJuvVIsSKVsImft5eOFZ8ah/muD3cBcygqHUNoXDbhMluFH0ZEUvzVM16o5VwCgd9R2vVv7++3HUidCvhrkn7aZ6VXXBE2WZTvD6Rf1sgOx6R/KQSC3abiPj9xuUjZGMoZ/zaeFAYfsNdqDQaG3RR9v1EuvpnWuiRQ02M6MN38JaBmZPvQd1IxxyzaIsraDaLWFP4DOtcRnJrCTiBknX+Q4OIPWz524AhGPztNQ0hk3ZcO7+EguhY9AWsU6Jiu0E2ENVj/nEYsaUtqp5N34z5wN++F0x6cl+oyxDEIaLkZcpY8xDFEXBqIrhussHc/N+t8OsoxedMVI/krpccfMJ+M4C7bhFJfFkV+ZDx+ZsJNJGK3BAAzB7poAVqAMpaclWO6IY/irrZ847WR7c2Ezsc3Y1PtS4nvhM8XXvfbDnb8dFPbhyWtLuPAlfRFXp/7YKVaxIH07cMFYPQVo9cjyaEERvXATDRd3WEv2mSWXJ4ZwPPcAgLNr5YpuOt4XI0ISmdIu0TeuDFIWKLPmW2k7ZM4h4kEhDEqNQSap8KHo0BjiUI54ehGWfGx3/mD3sYS72LChdGTC8jtG+FOMaF6WIl4VULnZ09RChkjG01wGwf33OCtkSBpa8ZNr5N0xTR23jzFfyn7PUoKhfDNJTJzhNHQOJcwI1Xn1CjwcC51i7muaWy2Vd75K/TzXLg/HsmNZspVnyPcpGu0yM/TUJv7lMvxXUOZ/H0ShfABNilTNdAo9ONy6YrkA++wGU0T0XINzJ60A+vzQtjZLX+onjvoyVMMIE4sbW3wrYqJ5qZWYiMHfUfwe6zg9960g22xKbbm6S+bNNpndYEKURdzHpxTim1B8LwemaPsifUd9ePouRKSQabwhtDq9bJpWJP5bwhdRfRNNPKzL6KYNd/+xgiMs4qQhqWZJSysbdk/MaPa190pTQ9SP2iAplCQpjP14rIxbreUOgnCjxTICs5BqtQOHM0A57gU645dr5x8IwGUBttEt89vmJ6sBo9LmkyoQEn6cSc2iY/RW7m1y2q6Li1R0E7tCDSCfGmE/FKO62ixpof5YJYoMZTqmcBCk2HMHjRTASCbl37yRbeBF9SGVuaX8dTu4EAw7XFUBh4vxGDBrhwdagoRqF+vGLsNpcX2UCZSoFnf5X1l3y0BmNYDv4YuU3S4IhpL75OoTpdtkBZpqhOim91RJ9VKIvETyWu/QhuTeBdrkArQEktPUtA4UzpmsRTT/z23Ssxop44V8LZfdSTOmkEfc3c0HYW3A0qy4uMvAra6IJvRBzAxfoUJPYRRGofh3ASKlwX2OYhIN4bngY96N3VtQDESoqZgGOio1FN8ki3YUovTtwJZsNFGCWI7zZAus7tJVMK2Ve3nYAg8Tliy4Oad9wp3OdySb5RSfzf0YZqhcw13GoCo+Z69nslMr1I8rz3Maxor9SBT6tm6ogRimDJoBx+9XO0A+dARz+7MgTxvxUqLI7eU1D1/IANagPX0/yM84YqdOJCrN9XHOQgIPyLIoNer9enXGrCluZiaQ/Yjoi9g+AHR8OgMNO5QqvGsKy5mWjDX7Xk7WiyxsFLOw2350C9kh+zRG1JOM9BjtG106x9pRtTYBhWr0Sm79gu8izcsw7Uum/aFsMAVOoNEkp64bV7Cu0AMpxY5aYfjo9BRF1onPzwhR12rEgnBmUwSaNGirmNQqgWtOpwzOvPI5Mek6NcCChUzlfudVbYb9NEBZC2uc4UuJt5Wl7nKlTZC35JWtENBdRmACud2rr0M+9G0xylJ8uoRSCPQoOM//4DcLoMP6W08F9rX2V8/zBMBIhPuNvrC/xTx3jYi2F/YU0E6tq/kR1+XNCn/GbYUOxUT0ipJTRCXlzcjVJKPQ2JwFkGLSZJ3jZBRe2Nftu0NzZDIfVg8O+muH0wT6a6OK9PvmOO/aeWcvh8uxYaVDtOez/l7yBjoCR4QYuICFNltPqq08VClatxzZWCRhm5ScXE+/jnS9zpAiFc2ObXaQ3cXQNguIuCbmRE32lI8oaUTBVI/amlgpxaF2iWXCX8bEBWiviAGHPlRRu9dwPzt2UTGKOstze2OR/HcqyXctE4ef/bfVQNMbiOmzk6/UJZ819fnSIy37lF0QA9Xpr6vHVGa1RRFybzKxLvAw0ARCqFfKswPCOr4IPXvXzKxucimQak9R1nkPiWHP/vxZNKm0UHFUQsfaKUWm4RLTs+S5dB90f6Vmv0qLew6i5g4cy09T0SQ22LZDY0ksxNLALt12pOEkWaCyj+/+QAWtLihhVKJ/ylyCL4gofld0surXDbftjnQWkk2xpg79omVHfAaunvGi6950g+Su00vpM1nC4E7xaD1kU61BDwad4JCIHKGhId9Hj96bYo2qxitemIKVZNzd3vtH//6siNSfY3037aWhwgzfPeVW4cn7mEmx7VGQsiogfCsX3BeoeHoPI6Wg8+d4IqH1Y7ROKj8pymqHsRIrGHOPbYl+KpT9D0MoDdkyBt1bCworOPsv/vNIkdmukQ7DvuVj7SPYso9ej5IwSEUEHiQuy2D+dsLiHzCkJLEnxd1xVo6WGdN4GTZQ0UwqMeEFAyC99vbIL/5T4DDtWii9Sizz3eaCCtBHR2oxgWhav0c/zHwn6zamBqiFGfW97tSR1Hxjfo5GQBWCA9zcsuYCeOgy/Cf86tm6mGiGKF2S8p0o28+XYc9iW4GApYeNCpw0WpeAkCOhMsicB91z9KTwAmI9s/Ce2mK4zhqN66u2GQ9wbNv1VKApTvbo4OWSa225zMbjsvEIXC8FBf7ZMgqWSS511Q1Hw2wONKnipJo4jE+zsbAbjR4wLaB697mYCfs3nO9JX3Annl5eXVkIZP3qMwPMe555WUeGhZdz2ErPkKMY4qYQFNpnOm6+fGTAM4xEpxrvFnL6ZOoPtuVlY18KZ/HAY+vAdYEd67/2LamDJhcjn+NbhGN5YGHWWct/xwQHtwBBhCL4gnSobCJEiIq+oYcjIoqHAtkdEA1rJplSjLAFHpOhmMi0jOu2K9+2G6q8kCgU0dQi/SxI7O8HX8n7GOYtw9kP4ULSabf/Aitc9KrXw8KKwRQn7mD/kN990w3tqOLToysiGdyjIPIgeHRNxLCa78baqzn58sZsfdme3GiPoxJMk5oh373G/3l3gcoclb4OGyj8fgJRK2kcL4cfc+0KrTA7Xcz8b+3NSwN7xPM050irOQcpP4DK46i5n26vA6IlBl7RSPuF8KuLOx3wjCInac1GEYEDE1ioYZa/tR5wGPbk65ENgIFUqDlMkBg5GqDunfnW+LixIj4yHOZS0hT3uvq4lCDrRPOonNwvKT+no1v93TkiLR87gLVeBfjiggMW+nqlOOZ5aW9RfOh5NqLAAsZxuZpnAA/v2lBMSjNuqvYuwRQWW+VWoPpjIKM4JDRUm7LuFt3QkShG2s9T8GfAytWP2TwMoFIeMAfyA4E0PaMu/gNcpimtPAG3JOldXlCcj+0MpWtPEFm0rCcxrQFUdmxZoy73zWmi4wo0U9HCQolt2mPc1SqliJbR8J4igMC3xjU5HdnjdweHc9lNVSgZXuuaUX4T5Va68269fEwV7+7OrHGL/gFPohlcuikm7YzGLiAVPqGs/Es0evcQHPrFEL1Zjqj9RvVbXiypXBKihPp5ReVLvsXCF4+1ck4F89e+1Stlux9y56ZEa/5c8imSsw0S74oa2ZBObpXPdbRwC4wtiUrlUOGJqP18At/0BcQaKvciFI6TojO+/2W2Q6N3+Apv1xEbgonF4BUK9HDS/gbWBrt4gqhnOV1p0MO2mYTWa1q7K764k345fNbhqmqDKxbkQwzhF7GCrRyw1ZsFsilvp7fud/9y5C8rKGhdVq0VEmnb/FJ6Ivllo7hrLeIQIE7bvRcMYNAjdYKwj1NRJkUJEcSdGrCt6Fnsi3WJNYO5Xyx6vsMy329ctUK4/yYS9FG8jv70N7RhRIdWaF+2GXHjSXGmkoyEHSlfQsVDkwJ4Feq5m+4MysVHgL9IlLOj5rhr+zXaJh1MDRIVhJVZv3RCyCh1f37I2gUIwW2+J/kfieTJthSzFY8uJLfbjFekWG2Fw7htO25vGiH8o/axonGpMxE38NQdATmWifQmoM/wWkoTY8PWr/Ehaf9V3GNfDE+FsLsPDviS+PW4eBsRidWyzmFAMagB6MHMsZ0IWudmKYp8djzdLDuoff1PobQLDwswE/Elx7e/JP7OybrnSjqHjYNtehIADiVqC0ghJ57jC2DdesSxFTSqwl06dASeIl0yJLrQupSngC4ouTsFKHQoYeSB/QZYsBRmxjw+A4piSpBPJv3Rh4pasCylHvWkimMwpwXOLWVmBxE72LV6SX5aTQQdQG3VC4KTbw4etWY+TAbQaPPIKhdCtGzJZmi69SDUmKRZCfyBKP+8yEJF4IR+vedLn56ejePdC7q3z6gV/Zr3SnwBjdtuaN20LFIcgBfXuHGxNc0zaEPaapENU9Wh0ZzsL8C3ZTnTjvUL2wF2anKvfsVHR1T87tTqrrqf3K4c20nPQIW/Z4tFCF0cN/BZ0vJZ/4DVM9TbvI5krlCojyUSZXWnUz/sCzf5UNNmWKAZbsK3o9Bn6N8F+FDeje5vhFghs9jMjfrIXA9AdWw4f+JtLw+ahtBAglRhMCMfgC0YiStB5fGIr95gihklRCoFXAqM6YB1roeXUJUqogoEE1wI9xHeYu3g0kTOJiBKOLOqP2foR1LHPRhP9wGP0zmHlSStOivaZnu7DALjAWhPWTBScfAFE7sm5OJbHa9hb80oLOZU0X0B7B+Xhy3NTVNVYXcmRnP+E0aN2yPzu55ovhywyngG6b9OsoFlVPzu6hNAVf0Hwm66TI2O7D6U3DQKRAtla9LH6XtoQQ686ZjsjDldaaD7Kz25YgZTHvZJcZ8XG5KJeJtfF3lBTawh9MKd7AKUNdAHv8NuysjJSrwtIrdKB+qQRQ3uM7lFztxS6igOVElLh9BJMbS3dx8f5RHWnG9dpTP9hEUEFyx7qyoJYR3AHNylzUXfFuvkSBNmiciWWnsvFwNFU5bE96Iis1vLBECfng7ZQs5ud6qHdEumWXtYh+c957Q/Ieg6xyO34FcckNOIOupcDQ+0sSGB4835I0yoCEjTYbObCuGIsJlnKYVBvUSYDCQqcrJ3eWAnmoJberpIJTwD3ET2Xr7Imo6kk8A0YZIKFAOFuGdc2ukucRcGjBlH1FkOATuB0n8WIk6UPCBto0GRe775qtu0TLq6LQ3QjtK5mjyZE7Wqf8ssxPT7LI6D0VHf1Kx/SPg9toQ564Y26jQ756QgKnjLZKCqRwMYLzpoJqDPRe4nUdSVUb2Lfpdg73g3PnuUtsJtfcZTay3nUwt1uF4VDtHO439auta8hXg9W8nXdz+H3CFA3cggnbZuOqVC9ChQBnsWdXZlArtWlc1vI57/kiyvNZSzc173/YDVUqXV2v0Xqbtar7iggHrw7XRFyiju57tJUCePS7Mhuq6fQ66UFAR4vsdwNLXWpHqIap8WsYxihJjtUkCe+oD2f5m99byVyNm032OuHdZrbBLTrwa0rr17gaJA/pFB9gCxofNHL1rOP6DRXctSl2PXNxgWd1fwgT9oXuAftsav/dRu/RkwxFv/kOcFSX84vB6asy+NQJBqQpW1a65hQq99gev5Vq3gxWXv0GA3tuhwq4Cl7UGtH6vSL9UmUWOTKSWmc42FoGz9vZ+faeN3GKp9lp6Iu9uH2ihddXzifHnLKMpx6vJgRUoHvrtsFQ7USNOpAh+zIW0I0x8F47nJZrpLlDYhPK+dXkdqvsFtvOo1Aq2YiFJ098ANdYxbEYJJoFGPz33pV/c1px2L6JAjKoUB2d1xlgikmSjzbwDaKxsGvFD+Ttpb2VLdcG+I4UoyHMTeRMsyQyDeQoijuFUfcknRBPXmPCaEXgXkQvckkzeS7WycIue/HirTjjv7s9LBPwwqfJelQpczHYkDOipfRqljvR1VfV8Cw+nXMEqeYs2UDy0YIm1Vrx6Dylvnu6jxeSYQrqKuKNhnB0eFWyMLYK95pBNHhSvwM26e1NuW+7KcNF7CBdoQlCbwognEW5q27w7pVIyepaFyQh1BdsB7ALI23CQ+0ZROyTucJsZeTtaHueLUxh6pMFQQOmp1jM0l6671EfYTtLCjqP5I1Uy5wkM5ypRs4AQaekQvDme0pa6RO4aQbrZ1dba9x7H/+Bm8rR+yU6VxSKz5fsHJISy+ufIEl8xY6qYClQSw90L3QoA45rDU9hC8tnaQn/4Zj/waYFn/GqkVnCUJpAroLNp3Z1rGcl0ufwAxSCAbJsqTIjr+vHSCbNCfF6HUJHuVVhNuza2neRSXh0yqrgAW2v7pec5n5ppfLWv++uTG55K/AX64c75o9HjRqwsrRR1si6a/6m0a1uaGpoDmSB1Ltrg6HyxAHsk4HeEP4xwU+cIoEnOmP/ra/FACUnH8TyT7ecdIRu9565uQT1ge7B9V1nAKoHLm4jWyjN/U4mC1EJtlvR2vxKFxLBgo3qHmo+GZd3u1pMxgu7Td2laaWU4VPG+1OCocX9wJkzL6OV4dt1xBAQvVywZJP9fYBNahwC29uXzQm5camaJMe20JwTE3RStvz07IDnG6p49dFYVQATr1I/pgDlvitvFrczXPiebVomR6qTe6KIxpSakntweItA5+U+9V4bcrWNYGAiScdwFmYqB/eJ+c+TTc0ADKs3DHSAVShJLihttdIjZVJjxxt2rWEL8XO8/lFtdE6rHognO/Y+SlySTmq3WOI/BVVx6fwxAtirZgn9HPdPBOCppZLMdHq+BbYeOeUF3OTSXiTtC5FdQ+8WkxMekVza4XDeJxd8hbf4a2C1TA++dftNpXxn3QjJmAIz1fn2rggFNFXUqcNUtBs3azickwDonkA6qOt0eNjev+3Vc/zDgqcmrFTIkoyspN8cQJarKQMGD8QIciZhAK6FdXPFWK7+7rQ5aH2+XZYkfV5Z1f1XKOibJpMlFGJ3ABPPuucwe0zW1pR8M0FwJYgiLMbccD1aT08/9SESvpsXu9pdVtpE9QneYDIJc+G8/WVVA1sdUxxTfKOGhggZoI6aY/hK6fNVc0eA4nSqXy9te7ySWDWZPfgveLibhm0kx+a12MPfjXHtZtZVPrGXz31PRNWwKKdOEFXPlCO623oYr16BZ1vrC5zTKmu+9cRRqzvxxnjC5As5onvtkoemEUYQRk+4ujOqVBeRtdcxNCVGS17FC/J53kpH5OWSWDwPALMTuXaODhpkzV/Ei9bnkOX24PGDAYBJaiRok4wpL4TyJO3yhDgJMWz2Py3lCgL2X5n/uFOOPzjAFjpgEbKvnH6kDpeD2H+ZLql3ed0cidN3Xgg4V1ZCo2Xob1ZStQhO/JINmEHcCqeDaYCVYUalE/fw/anV1X3fdNNsP9To+5HzHA3bjjhsiE4lJ0l0cC4Evgd4FakC/qRcYhCqKIzLeZo2HxloBkrTBQkl3ErmiwtqIKpPKU4/y7ZkOd8C16Vwr9TJq4oIFbcjsfvA0QcTiRUMb9LXSB3DHevA8ATqUkpZNqT/34uSp+hFrEs84OpiegGOOT2OevXDjlHSvvUNyjfck6tSseBbgmDTeNLajec7cRgtZj3wnx7A3zOUFRcCR1EksbL+mEtpHd8H+bk86jMCZST/RBCNFMbtTEsHcxz10h+YjaJJJ3mlq4B9v0LPTMWKRNZ8TO3nrYLdbxzvM1KgfCwZIfkvxD1ON5NGu5IlhwsTQt++YzxTtD7xZavdVV2+G6Lm9r3LHNa5fTpaR/sCEZxS4PkEndITyptl7D/f1p+qkikOS7ilr14cxh0NsJr4XycCXB6ek5XlOLd8MWU+ePnZ3sDFNEJcss3KfrKDdaT3/ic5UYS35D9adk8wan2i6JDKOiqPXOzuC4BHOiXUNC5j4fhSjQ0Ev7y0+9TlftTGk16XAOlRiTNaDpJ3nBBbBXT7k2hym3Ay7M99fjRvK7E8ATmqVcxe+dLp/W1jRs+5fIpXgJDuO6ptKQeYqLENrrOHbWGRlYmfL/Az2dIg0Gvk6vNJDOCrZp7WzzZD0fD02lctRKNA4JyizAKnCFogNhdS9yiQw9dwYnLhE0L9Bup6d4pAZy7gvjXW4LeKpm9qDZUvIzoK15f5xdZV4UotEW6r8tkb4ZdZUw/VyJUiZELuFm2J9s428aamaTSvpoRhdwDKN7Fcc4lu5KEYPNinqr66LixMU68qKY2M2mCV1jEv5S41C6iLc/hakOKTgaYE/DyTQkXLbndEljdIifBuHNw+enb3sbxXjQpt6YpNqv/YQBXJk2wOka/kPPazhCa537m9XLENKEa8e+FU1qwohqNwJbCvvIoLuKduTEXFJrJbZ72t7AkFezC5DQOttBOq9mCcTmletPAtXqAl45Jc0f2Toz6U+/2RwTxLSxyt2mAsmK+bcb2xfgtvorJdE0lRGzp78nerKL1Toq+0PF5MraP5LYbrvEy9ZEZ88/mLip5YjDu5rNSdjrh2QPDTeIyCu5pHPBlkZnkrt9n+jbYA42x2JGdtD19GKzzbElWUaRUJFgYJI1jYaFwFV1HuUeufA+vgQ28+9+ZjTfweMblvn0WhjPByNh3o6E27zc408+xI8hP73+ZhuB0h3fUXPcyP9NEVr1WzAuZssuPNsL4FroswQ/1Op17s7ya4STyTWXDCfN9cI/oZnr6Q3vX1gUMqsdt40oqIj7pZl642oe+ON7jTZIpYHgK2scTR1dkdOeNgA/gnFXyObtj+n8bP335bBsocNzcabMoZI7vaqGGi+2KwLuPhJNED3euRAu6gAoXuTEO5zQudZTqLCbE7cpVanZRhbdCpMQKTB4Y1CVoLc1D+nTgMqufqB/V6JkfWQR6nQTRDS4y1S18uvOH8kpA75Td1xEqd7X4hJc5Ll3te16y9Nw8IenIlJGgiHeMPCsmwEcSyv7G7/koetII5otR2Zb3uG2AscRDN6+yCnTFGt+LtA+JU95BhPOLWp94CN1KZTrBU5wYU51zoklTRCA/tI7BApYDxAFsgKXzX7HDrvx5UkFp2tPDs+3gO/2b1WuctC9PrjncjE3VYETIYG1DkfagFP+yJAjsALOBjxST+aQ3nITFH1flyl1Xooa/fISvmHmKD+djyQ2fLIr8C6ofrQgY2yZ/JWfTVtQdmZwp0qgMz48lhfG3f1WWkd6mQmb8SCCoKL4B+lGNmZhHvn1xcfDm0kuniAhNOYHYYEhQOsYpdK0jrAwRhu9oXo5/kuqR56yDTJlaUomfTM8aS6fQ2+KanulrE6gzNoGvstgZhGjBYNFYhayMA53nQn1isUmfxf4/NqAjib4rvfoYdbJvgZN9NjaENIccXupQ0aFWma4qZt1C4VJKWMpUpWucxasphy4uoKTOdSYzcD56G6zKoNN9gxcjR1Y2253+mjXnE1B6/EFvtVI7+sEMTYmPCO0llroDfKSaWX4v6WIP7xsV50SwcedqWtZtQ4xGh6kIxQOkDqXgKq5lvGk8LFr7FgTDpRrJbA2cQIvE5a4Lk5WW1vS3B0Jbzpp74Dyjy5pQuTgY9n9FOIrCeTeo/jhvpUNnYWdstBpp32vu7xSNDIbXv88c+iz7q0ai1n3jVIGsrQpFW2X4IS3Vp5vNlxpx4zuOddtCBCFYR7Slj4yLb0qy4Nsi2Aery6PKhGqcKJYY6r8ep9SgeJo3Bb/hVhwg72PyoWd4JbI6DE8/8+FM/JGKch+wWY3m3oSF1hHXaFOnPWKOlWXLhpIZLZlUgRxf1+x+kMTcgSP624NMOd4rnWmty5/O7IcvfAdNcohccfa2f7KdEn8d874U/7cVC822/v6nbTbIZjHPb9xuI9RXdKu2d4xgb0+wQveNoT4wtQskCKvmZuRkYW6H/SxwX7eIdMxAJugp7mMjp3LOx0EH5+EkzNGdDu7ZWbIr3zZ9CwRquPPcCwFXPGR6FVTYLw9u+xPom3A6FVI8roY5+w2BUusNw8NW6fbndwS9qdMIB9TB2qCfOna4Sejt7exSLbli7dUUJsKAVtKVVDhsSOt5UxrEF2Mo33+M3MJsqnFmbSTkir/RJk/bXr19LngpIHkJVHpLQX0VtMBzIIQ9Z1NaYsctdAu0rED9ZW5ZyR7rywGFilehAdRidn+83R4lOC5/fEBDRx053wFbGFewWMZ1c7RkjzOqDyeW5p9h+y6fKNjnyUoQG5lyifKiR58w3xNPoNcvVgx7YhK1KsFNIGFn1JKzmTl8heqHYQyILHMENTGmL8UkQzKvluhxaF0IpG+3KqYzkauNdgQ89G54HKkW4Kmh2Ik7qDVE8d3Rltuwc/WNkqvbJIT74cx9HonBQHKrhIn2YzhygSgwubRl/0pcenYNSK51eUkhK8IFsXef5e2w3U+tGEY6N0NUZVygf7vXHcDNnPBfpMs2F7KWQSj5GpSU9i97eF86SFdHdgHQfBJFZZe1hdXcvSWtDOGehr+nrqJZZunI87TMDARzBk7BiEC09pdqwFpxXLZ0MLt1H7+C5Uddm4HwZ93nFWoFjP2utLv4w1uffY5aqFUnbcgN4DQWqnhGBvq5NFlkuAANpgaTecl898VWy8PY/6J5VNLvBFe0ceORqzixqHISNGvPJK+hgUxxjwe0UU3eSRbFYr6/0516/FYqWkfJgqELRxoxVfqcVcAiwUD1DsXNPloX8QqNNwioVmaiEQs//V2whbXD7UvlbbWF9BeROiQAoX3vRBuEhRAA9Hxj6qJTMKBCPtaM3OOQ/O+tAQbCWgMZ2fSZ3sGVi0kEgf9vo5oEYElg+TO1/DQF+biad0/y2PKNQGxLCPStVXJeRE/87nGmaB494Xsxe2aAGAvJh3lngyFTOGqn1nEsXaD9Eij5wb9F4b/7E6fNruJ1ZWRBjYNsE024x6WWMoDzRtU6j3kKhyj6JtPXs/NIeB0SXwW6PDkJ5t90d8bOJ7RwWSDANPOP6i0OSWSny9CkLZfHqrRgNbBpDI6FQb/bvQgUe+f1HUwZJetMF74x9fY65JCkts+44V9yJs4DmbRX6mxm/uKG/o1OJzAgEzDiXW4QuKsmTbZmN8AUTIdLdoCMWxXr/q5+mxzMyxkcftI++3pGvlBzu/vRz83SwTIguWkF9yZlj+0G3s4Ujoo9quKjJ8DyjNol8aPS5WJO+SW1jTJ2Chm6+bIYX6RyvNisP0vdvx89olgI8I1oNliqVIufyGcC/XQuB21Nkx4WVtSoHKccvWpTmOseC0nTyQWuxCsuF47mMw4m7QMJlLiD/ARTe+7QNLHpJ8QU7H6uOrZMKqtWIgloVV0VgJ2qr4qhdSPReKmiTdOJJ55bSJkJuNkjD+Avel0EZj8vZkZ9ZGx42pEYY9XeEsx3lP1Vik4Ax4SX7XzwO2hgNqG7Y6tLzSlwIg+o3oK9VRZI+iRE93CXmXZNInffTz5nJUEScfEdn1wwhF+ajeKLnzg04PpObeiaQtYGVC47QWVs0uXlANCGEaBoHURyLp8gL0B7xiOIuKObZODRQW822MfHyYGF/QFAAIjvLev/Y566mTh7Jkbnpq4ztj5DD3pN5QLux7U/HW/Su7uMvQQ+cmcU4FoIqvBOv54UnPfEfZRVbhrNXJBftsvrAtxEKPwd8ujhwtaILPlokSdLn/k0ysu1JJUoh+fUMBvkmJ+ixuZJN4C9fQsEMeLUwqzVGqyyq0mlewDgVA5bn7p/PayrnbPRqg1adfXfjzHg1ZxQ0PheofL1+pE1oJYxCJP2X6gUlTgu2rNxseJE1eN3kB01HiqhIvAjd0ARSfeso6STd0TfG079w5WrR3/g7Uzkkq4kHn7V5whxmzYCpe9cWD9xmBbiS5SdswAzKz7yXgODO3/6tlsZT3yvex6faaXtPpyF5lSNugHtZK+NLSn4rRXktVW56TVKe5OTtB6eGTZe9R1FUaoV/qZyulxLybQIQNQQkobw7Huy+ZlGPbCTz0IhJOj2IZsLIHLneD6IX5dxNBkdJa8h1FZCaTy+t6V1EopJDhhs2o3Q6tvS6lccqFfEZw36zfPUZRrZ8lT+NVdVPglyCt7H93AZmZV7FQjUx/I1Z30oKOzgGIupPCVbGFkdAF5KsgOoeEXms7HuxDdknSou93y89YAjrlaCe0IvpIXOadENFLxso3AAcKd4/lzXYDrXP6oxF4j0CCiVEbB8yoFa+awNX28y0gng8OXaq01lEuvjqMEmRxdRE8YLsAQCuZGrNe3DecDkJtAssDgnWjl2JE7CypRXYcNFX5UGvKNgIha83Cbpco0iJeYR5CX3hlFolpK6ed2xV5GvKQgbBmh+gNjkGIBihAEI/pXyOH9kcoC2jFBPeJhiRrqwO+poUEIyg5uSHc4pQPXcpopv+9ACG/+9LU5oILTqcPGC8dXAE7XN0mYYXrYLiZStUjpqIJQyHdXx8RFtgV4hRwmq+MGg1S7gu5eTkjD3iLj9i/07IeIJcGi/2WxVOSOKj+i5kJPMzgoNQFOeekaXLMkioTaLOkm5SGPZelvA8qpgeMxppFRg69rexMrhJZCmwPy2kPuVd52mT8r7MHY1SqEr1aiLTe8XytcvH8HF1Wb52WctPDYwXI85PTrYcilBMBDCljZXeGh+x4nofYTqKFdKaqysGBG7ImiJnMTNJb2sSGvVphmyGihu+fO9XKSaMjIln45ZZoZS0Dqc6a6NS6YgYAcf8gc2inj3ayYfpyzuOLTwDLAlRBtkkjACwMAEZFOYqpYbeNjVIwvHoW4bXRoH/TI/NDgwuWh8ItScSnM5bE9e+ScywjgoHjj6T3SnJuQSUOLEzHcf8RCCV2KaHXwfeEF2kriFOYlW20W9i8mVnInuC4KaGqH5nMQnmQ05Q2cgCwwRSqxRB2kSV1etcIX/rwYLbbPnNKMQiUPXrQPeGeVP0GEkHFdFwREhjKaYw4ZNx5fSsLIRhIx5jQYo9TtNtEFMqExmk68O66tHLXoEwArn6LiiU83RCmQskZCEcdqNphJowQR4AGYg+Nylqjp6V1vBZwWFBb8qUVLoKk22TaeH4ioqWvrCWAhBnmAABlbGrR0IXWmD0/hSnTN6dXIYmYkvy8vRW+Ug/oz4e6EZ8NCRqMkGjylt13BzJlCBXdjikDi67wBH2qVHZ+NSDYOfl+HEAqqOOhxMRquOPe2bsX5B1j8nDi7ccnnIW95mD5D81baA5K+ghv8AwZapnUu5a50sWQq78vaDUw9cC7AxZMqUC2asnvNm7fKYXGOXIFhsYJt7qh6aLb6hTk/zBV72sNKjVgLM+v3ggQ9FraTTqlV6+F4sH7zPPlB2NGNTsFlq2UlCwgJRTuoaUe87iwPOxRRulZfV+ZJ1kyMmubWjKtDLT1x5J/1h085FOnYl1vzZTdBYsWf3OvOZbmeE5o/+/SWOmRtRIM7pAlZDQs05LJSb3dr4G7zznU4Q8zngBN0OarE9RCUh/aICDZ5jXEqExErC3qxc0q7XrauVgH4KkT3iXTwzfLWCsImSBpzQ/jyFwqe9IJRwMupwPHfrNgBkltYaGHCG4XRJZl+VcVR+y2b6W6/5L/pDoGAys+GFFCfCAstQy7+FtP1PHrsk8lQ9HG7GvuTj/w4VmueBs4wQ2NkQYhEm+C5BesBDv6jaOOLTe+fz019E1juAgIxcKBziu8B6UgJVtTB/Ocrxj6SiUEhczzm0fYWiW6NlF488hoZlSFRcHR6umdhs5pp5JcnSpDG35uIdSRPQyHFk6g3qMuA1IyRPMI/rQwH934m/6YTEB3UcIfNDwJBr5J2yDSlSrrSlzZ855fzd9xx2fvVuLA/v2Fr7Xud5rxW/sGjkZ7Rvf2eYBqA90EwUW5mW3X9OAJT63g3SoU+ruujxkhqcmJjiBiebIgpQ52Hd31CqEmzmrgOpMfeaKt35etPA4o00+FfbOmjx6RqPu159s0RczhnvkoLwKzZPGkExZMrR9R2PYpKZ6P0iUEAbUFjmdRBaOHe32McHur87UYxkde69t1etpMODqyF5S5zzjcOE4ec1f44mY1xdUq/gn/zd4jiV0Uf34JdmLilAgUYQWJaGkSino2lijygGx4MMy5MadF/zuhao8ck5egrwzYjd2voweyEP/rCWL8m3kuUWyGCnOquUZLkGs077C2noEcbKS8vmN1oNmHuT+VJ0OW+O8EV2Poww6qKEP/4/Kn5AD32GFYj2xjFZwuwZmT2DccHE0r8KZb7IHsKhAJA9G8alFSqInLWWnub6giW7iBWJlCkgyzdjOqhRIgTWUMhSXeCrDBy5+NjDN2yKBRpZ7GVa0Gmzp7U5lbqvVASut5vSZJUsmSAmSUyxEtwKTBT/nA3OIpnAbklVIRpYIYBRcDWB9Qm4txAlX9ozfYXnIHAJUakk9Ow1I/llcvcQU9nM8uOi/8FsjieuBNslMSsy/u5sgertCrLNK3451xVADqk2FBbp7kHMn3d1L2SQPmeq/FffDlvi15TjpyGwNHZflI53GaN1B0JQqWD170/toL30UOSiy+tehz3A8htfBN49cas9vGdXssgtsUXajIBIxLt94QuUTSYYge2uqO3zk/R8RRrrvJ29gg0+YzZ//K2ptopIvg5PH2ridexLTsPkq4OJYZmYzbJ/VtRXgZl74uPibwmUyDtApmUiFXd0NMDakR4T5ijt35EVQs2XDnXl97/nM5+zkPbgG9V8Jwm30IVcDvdB9/39H7Yuf+CyNXnDshlkghHYbWQiGmufMmYmFWMlk/HbE91i6p3sbeFq3SLL1qUlrco1DgkpUrA9bclj+fTfeu72a40ws2KQ1H4CAKx/IqX5ddkfMTgTB0POTBtMVh8pZMb1HF8zrp85ydJ8kU6eKDbiOByB53+waaxHwMIh0sUZDAVX6D00dNP9VeANXiE609+/lIv0MAHbb9yL6LXE+kP/83H/wFYZk2GF8DQ+7rH2zvJfyYua3x8kqxG9Pyh0vPH4jt2TiZgUgwZhlIAHZBscQPjIQ/fB/PeLOWSaB9bdRJeOnpb268LC7HkQ8GyKc+jMhzWunseKtnSQnDH5gH+BWj6Yq41nAoVc5C0LEGRN6FKrOkuE/tJ9hfB1YSz81LHnFuYhgFbHSgGBElBZALoGtdDFvysG0eNyZGPEln3RNUtUYcrRcCrREGitoemLxu/oa4m3vMUhi40u7QLqbXKg42R7DHpv8QUn3fvyHxrO2yoEFwGEfd65zhOsNvznFod8h6YfHqhS7BLftL/zKeelOxrZ76oOasNN8PcnSkGOVhrOChL7nEGzwxLiKzOuD4srP97Dpj/Os76u1FHNnd2NOORQAeiQi/CVlO1ww0vyhMUzBPfFUJhnGjVDXHZaHxSCdpB1hUi+j41MI+k25fsm4wPb4bHpW4gHnYy3cGfxnP83WinAz2JrMn2sN8BMTuJAm+sUsC/L45oc923M+p8VQR/QE9PYOZPK0UPT1IzkWGBT16SsK4dei8+oiLYhhiac8dK/ld8WykF2lEw30cGkJXExhjJD6CbKH2qFvVQozvnF1XTpXTD1kIG7ObL5DPIOXFCIyD5uUraUlUv/VFYcdqenBkbybeNiI4Uw0A0ODqsrPgd0COpvImx4E9xpIrH6snCyGhV219TqRoDB8cT6mABxKWnEmE1qQB0EzKFpefPUvbqXMlIUcGjsIcZYrLLPXSibTchrOQHJLroLnEIKXyJxXzZ+j74igvLA+KDkgGIkSNSNqMqXEdFXg8g+bhRbLwR1oFHCijOJatlHnKYC/SIQz9zvhAxWArDs2lf7myRTgHGiSPvRLZrlZOIGwmppixwS5oGED10UqukrHtMr3OEnV+mqbFLX9ifFskh1K33XEe95+o4lWe8E75rl8KNevr+NuKnbXHISLrEF0v3WXrmI/jjGcPuxA/QwR/QqNpJEzBug6/Y6egKBbQLHRrcZCPph8IjzUExXu3yC27ySE3s2VzG40EKA/HueacLonPNiGjBx8VEJ4onLUpuvLBoed2LeMtS0E9wo9nnthegiuOVbavZSouPs/KlfFzQ1tMgDMx2bPN8Y2o6nQzL1UdEldWs/p5fZPar3pNAF38rckxd0BuQ4Ds59AZVP0udJLFuQyE6vTomr5E35aQbcDety3YfKkrYG54X/KR6RKJCN5uVZy3BK+oSJqnfjmCmKHUyeOOy5SPpWzpB45YCZvM0rq8XdW9rLqQccWBXF2YV4MJW01BxMDUydVjqhMyiKb1R2rAKy8cs8iAQ+rxRdfRid7zXkWKB8QmFHDfpNtjJh/3XGTdAMX/7tsa2fE8YsTp1tSdrDuR3kzirRSHNA2QqWs082+QNdyci3F1kqUJ+7ot3saECcXlJYRPy4X8SXC0udLA5YCEg+JWyDeh/yw6h8r5QmRymons0prVGfBCOqsjahQx+7v1TwLHkuRh1VCky0keCZ84TVEUJ2raLMLgFjgTGei2TLTxSwzNQIBr5chSN9FYQK6EIFoBsW11j8/pr7I/U3iW2tVFXLBBn2ENFFB3qXu5ya2GgkM5sre22agUnnyw06jy7MKG+6gpTqetw4KspDHbG7rWTc5kevaGrFrrxHPDQqWcJVkv0NqtWTG6aDiH9tjyMUvMQChToKi1FaUD5vw1fCJqsHMj/Dhqi0p5mAt9aRNrYz/LvodbJllOwEC7xCkHPsoUxLwhhBwk/GHtDIq5IRHvsjjXROsR+/EDMuUstrwTPY7uLDf572gB7lTrrIeooC2CSUK1iLbCmZzYNeDzWQeabiG7rEwEsUUCJhcU72QTfXWybdt9RPTeMWeSmItzmiZaOVjDeeuX2AlJOvTY+8m2hGUsm7x71c0DGbY9lwXarxpPUuOr/2fYuqiwC1g7MuRMO1hfl09MMeY+sOZRj7pfE6c53SCYRUH3/ajfKvIhGu8S3ulEyPp3ydTwVSz45cbmjIw9VMh6kX3cV03rsRCUAtraTLRrQvGTj8D96ZazZWeY/OF10CVSxSueFJqqcm5fAM1XsqOb1pBdJiEG1tsbLSS/J6XxpuW0M8I2c18H8AtUD6f3988sJJxNoNEZqO+PkryrkvN4bdcYMivKZe8nsXNHJvOKS37JCV2hxlXXaZKBf5lfbnqomJAu2/3+QbNRleP4usx7Z53a6UN9vPPVwiIUZP/N5Rh9Ms1UmpIu8KPDH9LWhU8SHRgplh0oS4m+i2gs/YubcWIVrOz0P5OLroh9tygWUM1CoLMVnaX1p5VdL4BPBOS//OlzizZxBJLxoaKeuAhQV7nlndvB0Fc7kpfDpjDYqAsEucg2KvMt+8xKa7KQLIcJ6FXFrhnHJ502Xpn6zv8f8z20oWDDyYgP7f/pJbZn68vZyals7NcUmzYvQCgAL2bIGtiDkGDgdkNuMBQlrF1vJ2PI/nUd5/sArv4MIycowF5sExKs19IP8/tqlr7y2VrVuDXTFlqYT8CJPU3Lx4C00ugU2cxGdep4XCVjhzhgjV223gQIoylxuiErY1VW+tjjhoKdMdfiidxfJLDxrMsm6f08e0c5QtCg0xOyfkrPYwrDrzi0QOFnR4X9AiWo3hcNAVCCbg3GHOQMjxNk9OaoiGaGyNLp3o9ntJVsfcjlFqkV1wH1pl4/RDKFqiqKJwnoylnuGFTrrNXlQrZQr0m+0zvVtfWTTPKZYwIzexpQQeFnloWDPygoMOCKN82WwVOQxD5scKIe22v8LJihIP6rnuvKsfKZZrFtN62niXtNS1edJprqaGhI+pNZH7j0pfAVG76OoFIKutl/aJDGk6XCN7Lqj1OSod6I5oCbhKV0bQ75J/ltQluJF9DzUudVxiurZmtXx7hbd7kU8cjSXNZlAmhrTGLUWTgVQ5sEHMFmq87TzQxEvblAwWZzsewRyF4rIfBsvgRu+cTCiKVG/aye4Eup9NV5PAPQ3nhUbiTA+8copO/FMItCwA6Fb7p+JFZxQO5r3yRulsY4lb8q3gBaXwgNj0FJF96JvI+0Q5Pe6aRB6HJdmo2Ox3M0c1J3qtEfZyjjfW2xGNtQxZGqcHsw7ZKSYJYHEnF477009tPKUxy23xfEJ/X+zC0ziiI3Ceq1WgTKjPLDDxaASlcHoKvJqmf0uPgBkIORZaWx56H5xAu+GJfoHrjTMK6eovnkqkRPQYl/px5hlph2/Wz2DqOpnKDCKdH7clgsnbbDWrd4Tboq1LkLZHuRQKFOHszrs9F1yjYHQuvg/2ln454umBfCgsdGPVRHlJnDcTWvwFk7xIh8xm0jktSnOvng1IsRYO0W2VGcRi/JVuvOPgf/uNzm0Q4Z8zMDBkSA1CO84eSCGl7RIVbKp9+uLrWi47+HePH+3YAqTj9tmXhZCCHPlbV1jxvVzRVQaK723vsnQXIa9JRuDdx3naJ1r6CrZVOL1l2477dBjGNvZiGCadtIpqHxm2gAahkp6Exlv9Zklntnmtrgjb3tMQPMwIJaKkWO9JOA4lKVv/PoD7k4ixLL1wAAOuPzd7w4MgsOdRo6laZvxBWs1nkIDQsy0BNOfP6rQHahf9bJk96olQPEPNfaKCHLOkKXqFC2tJ4x+HJdOFZmFWWxQyL83GPBZaEnN0M6N8e6Qg6muNuxRFGQT1u6Q1ZcoFLI7JnvgvA/vowaWAtg4c4yIm2srYA8SMPAdttxfHe/qi14Qi+swwZZ32+qz3lewZoKO+HE6lqzAVzsBQQpDslzIAclKwNEKQ+N3hgRnjRk+RKbRCC80mjsYcSEmmbJlOuCDiG/Q9HZ1wh0ys/6WWDh2/iu7NsrtahxxgZJOkFvzsvHuQs8OBt6Y8TNn5CgamQ+oFQqdK8cHObrKpe1Cp9gmh8DXbMvSPT47x2NEortXASntNy1lUe3m6DtMAvuwddx/NaglU3aTp6AIU/7ntqPFj7JKF43/ZBMyRM5HRew612sp5zcfGl1uXde3+x2HL/c5Q5VKcpji/2nPQC/zfmAV87h6/iEI5+9sIkDLaqxmQJ5R7P2tuEhgbuZ7ituQjRw1YEBRHkpKrqvA0k5W+pavCfAZOoIWfv2w+KirMybbvaV2veg20Yv1ilnYD0SOK0ALABa3Je5qWN8UmNqVfpDe294gX0p7PyM5qhFknCpMDvl0zr9XqwSGZWC1jVTkTBlRjnHUGmCQYxaw66kANxWN7gHheUMcU12T81HaZE/fbbqeqHA1dZXiIXRbQgTlXS712ar790LYqGSomPWuuIYv0B9YLP/GFmkImQ/5sGVCxXKaCzA8vcNceLOlyMH2ONAgnT0Fd1If8InLMcMn1Jn10npF0goy0LMJzmaQzLYpzxuQz/Kh743Xl6holEHQU4smalwl52PAU0uiFZUfbXShTs0cAC690gtFJoHrWFYCNav5KdMlvC3xywm6Kfd0ZQpw4tKc8HesbvKMEcEv7RrIS7uStLmYsiz19StbUWLnXpyLZmxXnVePrGSivvJnkZ5dhgfWPqsZRih/Zq6zDAMjyURU67hXHZaBnpgAZzGXaumoulbRRK5ek1y18VQ8A7bgKH+fEastXJKyxU605wBuOmKl8AcEpZMfDPaNFKfxyZ6uH5LFzhYLNo6FbTvSNgb2xkRKJBgaPAFwc77XZnK6PHeiUR2Rp4W5Yf7nzdJitJ/MaSPou5cip8PJkZ5Phe0Fu/4nr1cjKX9pSV26+vuQXMZDjxnt74fV2AiWV7w3sRZ1qyET5bI/KNqx+G4yPz/yAKG0ZSuX0Wwh5iEee/1wUoDyE0doNYVhu4F/A3mToTIi6Qd5jQbpvNuDKDDfvvMxl+Z3CB3BgyNb+xQaUPkZBUALnNvtsbEURPMjWHl8cc7qj5BN+tOoogkP1Ib/JoFe/6a0Ii7HA+DxgRT5e0CQT3n1KJDSUaGuvndRemuF8Hl0Pr4kM8y7LfB/eNf9v7RACAiO3MdqfzMC3PGk3jOImv71NHwV4z9RkSlGRUrhBz73I+sTwI0PiJ8dBaORhqMhBsPKceh7O6c7lARFjL4+Z0qRPs7BidzeJAJXCLHj6OoclJJQPiMKz5VmvxzD+KAAG4hmeYF0nsHvVuR1hrDoAv5zRo1ne1tdKUt0AAAI2oddQ1kafTRzyzVbFYpZfP2Sg2r2GG9BnXRw6YVXcX2tIEk0If3ucQfuWeyCRg5Owyc4UB6q5eVhpGuTLSl5v3EQdY3HKxNJaXHyszHyWibML+EVO0xclxPttaNzzM6IXRioMFILfvAI1bz+xy/VARC1NnXf89QfjmET8RYWAPpnjEZyVw+A++5ta1lBxxZWUQATK0q8qPdoAi+g6NpDKzf1vQMDIg76cHymaIiODNKE/J0b023FB9XTGIZliRgm0mjy5bycWLxwjnQCGhaf4yZa9e/k6yAqDMQAYkO0DsyqJrypyuzHtfLXbQHWb0Okx70HP1qILwhocsquc+9ZpMK0yV7kWO5MlKCALjUWhbFi676pUyPZJAPYtQB/FNykhop9oIlHw/i9VQwQ2gqml+F24NHdcDbm4gtDKPxy010Xt8wn/NceumfSwM1pxVIkgrxdp+5Owe1AfGgb3ynaDYi/K78hlVyGpfnv89okEZbhJOgnR/gYDEX/jkln/ufVG95uPRfhmP+4qnUizUXXviX+yUzmIxPdxadPzxk/SiFV5wFGNWgzm/p2/2fwxmh5XoxpWuLxFhDhZZTQhJU9/ozsFJ1dwmQthGtSkv2lTBKIWid3eym5FAiUny9P2i39+HdK3LPbud2QZgtqqt0i9NtYhgdOedVjwxzCBvBY+fWedaQC+P4NDRVFXjrbfWLAyO+69USKWpB0w0zm7d+T/5T36/83wEarVfvg1H6LIWDv6uIHXFRI6C3DKy7/DJ8//OjAQdEDqBFpIryi5IuuB4ghyirPYpbYeMrDI94gCcdLY9utcT7bhA/Vof+7lpfj1bKb2eSg0CL/RdqtiXobPXB5sz/Bn1NbfhiEm8E+5dCJ6+CuJftfrGKWrMOaWWm+LfjPHcDGKpvWp7n2Fzj0ryfujyhzl8me0EkO/aXFNZF6r/HfjSWSw+0mFjvyko/oerJj2/Evd5dPBOSWqYe2WbUz/pev10Xl/VzeXDCFv4LvFpUjx7ETAun1Tg4Gt4jNakNwkR/GWX0jMVmG5f+U0gSkWIYM8OATrsPJ9RjMENZWP3HFQrQxZA8Ek8cvk4o66mhWr3l0QUnLj2ywfd+VLr9Ez13uWy0Mx/rwvxUnlwiJQo+/ChoDYz/B/JPWcT5j7XMp/uiI0cbX9J/iDd9SiVXtM5fwiV6+P7IgjYFsKgJhKuCU1V7jr/V60habWlOJf9HpCUPXp0BUHDshD+/XXka8gy+wspwl17DaaO9ysQ6vbNxhiI6sQs4Vv1LoXMqlOkRajyRp5XRWCinh5r50+hHs/it57hyK6uIym37B/dGtTzqw/Q+3q3UB3RR8T/tOs3GyAM9Vkah0ucTfhj5F0aRkVi/o70OsObOEmYKSH1M43+oir/n1lkjsmxSxJ+vfBqI6UaBqaXV3xq+2+iDZfVFdFQRe7283v3p3hyF15/yjUUidmP8xCw5bbXRe8RtMdRyVyBZ6tVwa8saBYsi3vcg9c62RaU12lun43Cg3uzccyflWfV08NKIa0CQexaAQSNBtGzw8T3ub+/zEdNQGwXfulnbqwoEw/UXXvFgTocgiCwBVGED8Woe4c+CQ9if8VPCnE4aGpuQan0zX+ao4ZKEyoveWOB89ruM37w/nF+9Yy9+TaUOiyt5WFjmsRYPsR/7hnaq3ilEPKo3m5hv8mue8DMUJ/24nYQl3vUlouQPQJw+NSBY1X8+m/RQF1xSBr020YMrVCcSfek3hm9VPtql8jw2OEjwxioMaUhOxXTJVvRdK8vj/zPeQKSXZvM2chiCBduSx/AX2YlxJ+uSaND67aInDiO7xdewCavfm15YNdlTCyQ19FH6LzsTqHRa/P7fEK+PZ38+B6AYF5V2IklxnedgYkZFxui65JfbS/j8vqPMZ8qh31jm3FA6JlnFK9KfUvnyM1njm5mGpdGumARbEJine8CHU7kUN5kdxQLM/ZnpvaEjz3rxqPbqNmRjVRXcECH3sAn7xWjHnpc7LeZ2WF1/vG/TTKGbe+Bnptc0vZqBTigt++gOYPuYtfOF8gskk+ajNxac7AX66g0dS30SqT8iW53GPI2hzO3smemUKx/PcsoPQABq3U3T5trEeGaqfhP992OM8UGluI8KBuRIaUPH4AbQYla4KyZ9I7PXJAedLQYYb7wRNWtnxlJ90AAC4Tx2/pMvdQp3F4vMXyf9ZISUNu4Hw4V4PsQtszjIqC+dxDtfF+FX7kkouP4E9EQkyjT1y39upcsvSBwPYRHSALnmUGkyGrWJf6RXQ985b8gYwrz/zPkhqcRVW11oYavr8ky/SgjGi+vMmbWIEto8/dDkU0cY1c1fYmGvy2O7NUqYgIQS5AfWR0dPsgmTNouXotaQ3dmbTcVFX/ex4/yaFnbjC7FkzxnrRaGZPXvkjc8Vg+cUoURcJB43QVxB9Xht1RhoamHVHfwAAAAAjfgDqxyZ15ltL06ExloThHDENUV4NywGWAKphwInlzKapDliBeaGt4ixKxBFwUTW+sl8ltK1vtRPVa3pzeBsZd92tDfScfMXd7NCr/D3arsCRTojVQvXBJKmuGLjxet2ZScRNQqBuxAqsecySB5WrcW+rgbGnumyjZhor8Qxw4hEOXpIZydkhv7GpyetLcFziS/4jJ6Kx3hOYTZoAm9Dq45sOTP/7tznB1VrjKpVYgVn+2VlcQkesoLHl4g8oyzYp7Ntggn46tguEABlc8O6EGsdIMDBTZrLysWlNIUwbeEVB2QPHnRnbCtJz/bIqumiq3Y+BKTBqtrIJvX/ndz1qN3xlN6akYV0L+b1UpkfvYnpDNbP5x3U0hbYtMPJwgkS8kjkzN3Wi4C/oAvCPX9iQ20zfM16wKEeeemIAX1tnWFjRns64AoAClc9SY7hs9cC8DENO8JK1vBtARJXbLoQO2ZLFYWnkgJufH0ZmeK9nDPhIh/WPLHCpeKjukyOAwzB7O4m8lXNfcXzerGEPPINynvFDl0z1dix9LJqk/U0TAVPn7+izVzCX7GT6ISooVjJdrqBiIHhkLyyFQPijZUbDflegZefWVb/opYT+sdtY9AAATms/c9pkRTWeuQAAA=";var cm='"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif',Tf=1024,Af=614,Rf={x:.5,y:.58,r:.1};function M2(i,e,t,n,r,s="left"){let o=[...e].map(l=>i.measureText(l).width),a=o.reduce((l,u)=>l+u,0)+r*(e.length-1),c=s==="center"?t-a/2:s==="right"?t-a:t;[...e].forEach((l,u)=>{i.fillText(l,c,n),c+=o[u]+r})}function lm(i,e,t,n){if(i.fillStyle="#130c10",i.fillRect(0,0,e,t),n.complete&&n.naturalWidth){let o=Math.max(e/n.naturalWidth,t/n.naturalHeight),a=n.naturalWidth*o,c=n.naturalHeight*o;i.drawImage(n,(e-a)/2,(t-c)/2,a,c)}let r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"rgba(8,3,4,0.35)"),r.addColorStop(.26,"rgba(8,3,4,0)"),r.addColorStop(.58,"rgba(8,3,4,0)"),r.addColorStop(1,"rgba(8,3,4,0.7)"),i.fillStyle=r,i.fillRect(0,0,e,t);let s=i.createRadialGradient(e/2,t/2,t*.3,e/2,t/2,e*.62);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.4)"),i.fillStyle=s,i.fillRect(0,0,e,t)}function E2(i,e,t){i.textBaseline="alphabetic",i.fillStyle="#ff3355",i.beginPath(),i.arc(50,56,10,0,Math.PI*2),i.fill(),i.font=`700 28px ${cm}`,i.fillStyle="rgba(255,240,240,0.92)",M2(i,"REC",70,66,4),i.save(),i.font=`700 92px ${cm}`,i.shadowColor="rgba(255,51,85,0.75)",i.shadowBlur=28,i.fillStyle="#fff3f3",i.fillText("NeuroMaze",40,t-48),i.restore()}var S2=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,T2=`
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
`;function um(i){let e=new Image,t=jn((u,h,f)=>lm(u,h,f,e),Tf,Af),n=jn((u,h,f)=>E2(u,h,f),Tf,Af,{redraw:!0});e.onload=()=>{lm(t.image.getContext("2d"),Tf,Af,e),t.needsUpdate=!0},e.src=am;let r={uPicture:{value:t},uChrome:{value:n},uOn:{value:0},uTime:{value:0},uHover:{value:0},uTap:{value:0},uChromeOpacity:{value:1},uButton:{value:new I(Rf.x,Rf.y,Rf.r)}},s=new yt({uniforms:r,vertexShader:S2,fragmentShader:T2}),o=new ke(i,s);o.renderOrder=3;let a=0,c=-1,l=0;return{mesh:o,setOn(u){r.uOn.value=u},setHover(u){a=u?1:0},press(){c=performance.now()},animate(u){let h=Math.min(.05,Math.max(0,u-l));l=u,r.uTime.value=u,r.uHover.value+=(a-r.uHover.value)*(1-Math.exp(-h*10)),r.uTap.value=c<0?0:Math.min(1,(performance.now()-c)/520),r.uTap.value>=1&&(c=-1)}}}async function hm({materials:i,rest:e}){let[t,,n]=Rn.workstation,r=Rn.tableTop,s=new xt,o=[],a=(w,E=s)=>(E.add(w.root),o.push(w),w);a(Ht({size:[2.8,.05,1.3],at:[t,r-.05,n],material:i.wood,radius:.012,fx:"drop",drop:2.6,keepWire:.1})),[-1.32,1.32].forEach(w=>a(Ht({size:[.05,r-.05,1.1],at:[t+w,0,n],material:i.laminate,radius:.01,fx:"drop",drop:3.2}))),a(Ht({size:[2.56,.42,.03],at:[t,.26,n-.5],material:i.laminate,radius:.008,fx:"drop",drop:3.2,wire:!1})),await e();let[c,l]=Rn.monitorRel,u=t+c,h=n+l,f=Ba(1,.6),d=new xt;s.add(d),a(At(It(f.body,u,r,h),i.plastic,{shadow:!0}),d),a(At(Os(f,u,r,h),Ai(Uo(),.9),{shadow:!1}),d);let m=new Gt({map:wl(),transparent:!0,opacity:0,depthWrite:!1}),v=new ke(Os(f,u,r,h),m);v.position.z=.0015,v.renderOrder=2,v.visible=!1,d.add(v);let g=um(Os(f,u,r,h));g.mesh.position.z=.003,d.add(g.mesh),await e();let p=Ba(.86,.52);a(At(It(p.body,t-.8,r,n-.38,.25),i.plastic,{shadow:!0})),a(At(Os(p,t-.8,r,n-.38,.25),Ai(Oo(2),.85),{shadow:!1})),await e(),a(At(It(El(),t-.15,r,n+.12),Fr(_l(),.5))),a(At(It(Sl(),t+.34,r,n+.14,.1),i.plastic)),await e();let b=nm();await e(),a(At(It(b.shell,t+1.02,r,n+.1,-.5),i.plasticWhite)),a(At(It(b.dark,t+1.02,r,n+.1,-.5),i.plastic)),await e(),a(At(It(Sf(),t+.9,r,n+.47,.6),i.plasticWhite)),a(At(It(Sf(),t+1.1,r,n+.42,1.05),i.plasticWhite)),await e();let x=Tl();a(At(It(x.body,t-1.2,r,n-.42,.5),i.steelDark));let y=a(At(It(x.bulb,t-1.2,r,n-.42,.5),i.lampBulb.clone(),{shadow:!1}));await e(),a(At(It(as(),t-1.02,r,n+.2,.4),i.plasticWhite)),a(At(It(zt(.22,.025,.3,[0,0,0],.004),t-.62,r,n+.32,.25),i.paper)),a(At(It(zt(.22,.48,.46,[0,0,0],.02),t+1,0,n-.22,-.2),i.plastic,{drop:3}));for(let[w,E,M,_]of[[t+.5,n+1.35,Math.PI+.3,i.fabric],[t-.85,n+1.7,Math.PI-.55,i.fabricBlue]]){await e();let C=ko();await e(),a(At(It(C.base,w,0,E,M),i.steelDark,{drop:3.4,shadow:!0})),a(At(It(C.fabric,w,0,E,M),_,{drop:3.4,shadow:!0}))}let A=f.top-.15,S={group:d,unityMat:m,preview:g,center:new I(u,r+.15+.03+.3,h+.03),bezel:{w:1.06,h:A,d:.045,cy:r+.15+A/2,z:h},x:u};return{group:s,target:S,lampPosition:new I(t-1.1,r+.75,n-.5),bulb:y,update(w){let E=St(w,...kt.workstation);o.forEach((_,C)=>_.set(hi(E,C,o.length,.68)));let M=on(St(w,...kt.screens));v.visible=M>.001,m.opacity=M,g.setOn(on(St(w,...kt.preview)))},animate(w){g.animate(w)}}}async function fm({materials:i,rest:e}){let t=new xt,n=[],r=o=>(t.add(o.root),n.push(o),o);for(let[o,a]of[[-2,.7],[.9,.62]]){await e();let c=Ef(a);r(At(It(c.pot,-4.85,1.08,o),i.pot)),r(At(It(c.leaves,-4.85,1.08,o),i.vertex))}await e();let s=Ef(1.7);return r(At(It(s.pot,-4.2,0,3.9),i.pot,{drop:3})),r(At(It(s.leaves,-4.2,0,3.9),i.vertex,{drop:3})),await e(),r(At($i(.17,.15,.4,[2.75,0,-4.6],18),i.steelDark,{drop:3})),r(At(Yn([$i(.075,.075,.42,[3.02,.35,-4.72],14),$i(.03,.03,.08,[3.02,.77,-4.72],10)]),i.tape,{drop:3})),r(At(It(zt(.55,.42,.5,[0,0,0],.01),4.6,0,-4.45,.1),i.cardboard,{drop:3})),r(At(It(zt(.42,.3,.4,[0,0,0],.01),4.62,.42,-4.42,-.15),i.cardboard,{drop:3})),{group:t,update(o){let a=St(o,...kt.props);n.forEach((c,l)=>c.set(hi(a,l,n.length,.62)))}}}function dm({workstation:i,stage:e,onChange:t=()=>{},onOpen:n=()=>{},isAvailable:r=()=>!0}){let s=i.target,o=s.bezel,a=new xt,c=new Gt({color:16760938,side:ln,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),l=new ke(new No(o.w,o.h,o.d,2,.02),c);l.position.set(s.x,o.cy,o.z),l.visible=!1,s.group.add(l);let u=new I(0,1,0),h=new Gt({color:16773590,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new ke(new Ao(.006,.006,1,6).translate(0,.5,0),h);f.visible=!1,f.frustumCulled=!1;let d=new Gt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),m=new ke(new ar(.02,12,12),d);m.visible=!1,a.add(f,m);let v=document.createElement("button");v.className="lab-tag",v.type="button",v.disabled=!0,v.tabIndex=-1,v.setAttribute("aria-label","NeuroMaze: go to chapter 04, Creative works"),v.innerHTML='<span class="lab-tag__box"><i class="lab-tag__dot"></i><span class="lab-tag__name">NeuroMaze</span><span class="lab-tag__state">Up next \u2193</span></span>',e.parentElement.appendChild(v);let g=v.firstElementChild,p=!1,b=g.offsetWidth||190,x=()=>{if(p)return;let Le=g.offsetWidth||190;Le!==b&&(b=Le,t())},y=typeof ResizeObserver<"u"?new ResizeObserver(x):null;y?.observe(g),y||window.addEventListener("resize",x,{passive:!0}),document.fonts?.ready.then(x),document.fonts?.addEventListener("loadingdone",x);let A=new I,S=new I,w=new I,E=new I,M=new I,_=new I,C=-1,D=!1,L=!1,k=NaN,U=0,B=NaN,J=-1,X=-1,se=-1,$=!1,me=0,Ye=-1,Qe=null,Q=null,ue=!1,Fe=0,ye=null,He=null,Te=e.closest?.(".story")||e.parentElement,we=new Io,et=new ae,ee=()=>!p&&He&&r()&&B>=kt.hover[0],de=()=>{me++,t()},F=0,Ne=()=>{!ee()||F||(s.preview.press(),v.classList.add("is-opening"),t(),F=setTimeout(()=>{F=0,v.classList.remove("is-opening"),p||n()},220))},Me=Le=>{Le!==Qe&&(Qe=Le,s.preview.setHover(Le===!0),Te.style.cursor=Le?"pointer":"",de())};function Ue(Le){if(!ee())return!1;let pe=e.getBoundingClientRect();return!pe.width||!pe.height||(et.set((Le.clientX-pe.left)/pe.width*2-1,-(Le.clientY-pe.top)/pe.height*2+1),Math.abs(et.x)>1||Math.abs(et.y)>1)?!1:(we.setFromCamera(et,He),we.intersectObject(s.group,!0).some(xe=>xe.object.visible&&xe.object!==l))}function Re(Le){Q&&Math.hypot(Le.clientX-Q.x,Le.clientY-Q.y)>8&&(Q=null),!(Le.pointerType==="touch"||!ee())&&(ye={clientX:Le.clientX,clientY:Le.clientY},!Fe&&(Fe=requestAnimationFrame(()=>{Fe=0,!(!ye||!ee())&&Me(Ue(ye))})))}function rt(){ye=null,Me(null)}function Ie(Le){ue=!1;let pe=v.contains(Le.target);Le.isPrimary===!1||Le.pointerType!=="touch"&&Le.button!==0||!ee()||!pe&&!Ue(Le)||(Q={id:Le.pointerId,x:Le.clientX,y:Le.clientY,at:performance.now(),progress:B,label:pe})}function P(Le){let pe=Q;if(Q=null,!(!pe||Le.pointerId!==pe.id||B!==pe.progress||performance.now()-pe.at>500||Math.hypot(Le.clientX-pe.x,Le.clientY-pe.y)>8||!(pe.label?v.contains(Le.target):Ue(Le)))){if(pe.label){ue=!0;return}Ne()}}let T=()=>{Q=null,ue=!1},K=Le=>{Le.detail>0&&"PointerEvent"in window&&!ue||(ue=!1,Ne())},oe=Le=>pe=>{v.contains(pe.target)||Le(pe)},he=oe(Re),ce=oe(Ie),Ge=oe(P),Pe=oe(T);v.addEventListener("click",K),"PointerEvent"in window&&(Te.addEventListener("pointermove",he,{passive:!0}),Te.addEventListener("pointerleave",rt,{passive:!0}),Te.addEventListener("pointerdown",ce,{passive:!0}),Te.addEventListener("pointerup",Ge,{passive:!0}),Te.addEventListener("pointercancel",Pe,{passive:!0}),v.addEventListener("pointermove",Re,{passive:!0}),v.addEventListener("pointerdown",Ie,{passive:!0}),v.addEventListener("pointerup",P,{passive:!0}),v.addEventListener("pointercancel",T,{passive:!0}));function Ve(Le,pe,xe,dt=!1,ct=0){He=pe;let Xe=r();if(!dt&&Le!==B&&(B=Le,Q=null,ue=!1,Qe!==null&&(Qe=null,s.preview.setHover(!1),Te.style.cursor="",me++)),Le===k&&ct===U&&xe.w===J&&xe.h===X&&b===se&&Xe===$&&me===Ye)return!1;k=Le,U=ct;let wt=xe.w!==J;J=xe.w,X=xe.h,se=b,$=Xe,Ye=me;let mt=Le>=kt.hover[0],bt=on(St(Le,...kt.select)),V=Math.max(bt,mt&&Qe!==null?Number(Qe):on(St(Le,...kt.hover))),Oe=.0035+.0015*bt;l.visible=V>.001,l.scale.set(1+2*Oe/o.w,1+2*Oe/o.h,1+2*Oe/o.d);let te=1-on(St(ct,...Lr.label));c.opacity=(.55*V-.15*bt)*te,s.group.position.y=.045*bt,s.unityMat.color.setScalar(1+.16*bt),pe.matrixWorld.extractBasis(E,M,_),A.copy(pe.position).addScaledVector(E,.8).addScaledVector(M,-.55).addScaledVector(_,-.7),w.copy(s.center).setY(s.center.y+s.group.position.y),S.subVectors(w,A);let ge=S.length();S.divideScalar(ge);let Ke=Do(V);f.visible=V>.001,f.position.copy(A),f.quaternion.setFromUnitVectors(u,S),f.scale.set(1,ge*Ke,1),h.opacity=.34*V*(1-bt),f.visible=f.visible&&bt<.999,m.visible=Ke>.98&&bt<.999,m.position.copy(w),d.opacity=.9*V*(1-bt),m.scale.setScalar(1-.35*bt);let We=bt*te;v.style.opacity=String(We);let vt=Xe&&mt&&We>.001;if(v.disabled=!vt,v.tabIndex=vt?0:-1,v.classList.toggle("is-interactive",vt),We>.001){D||x(),w.set(s.x+o.w/2,o.cy+o.h/2+s.group.position.y,o.z).project(pe);let _e=(w.x*.5+.5)*xe.w,W=(-w.y*.5+.5)*xe.h;(!ct||!D||wt)&&(L=xe.w-_e-30-b-12<0),L?(w.set(s.x,o.cy+o.h/2+s.group.position.y,o.z).project(pe),_e=Math.min(xe.w-b/2-12,Math.max(b/2+12,(w.x*.5+.5)*xe.w)),W=(-w.y*.5+.5)*xe.h):_e=Math.min(_e,xe.w-42-b),W=Math.max(L?140:96,W),v.classList.toggle("is-above",L),v.style.transform=`translate(${(_e+(xe.x||0)).toFixed(1)}px, ${(W+(xe.y||0)).toFixed(1)}px)`}D=We>.001;let Se=Math.round(bt*100)/100;return Se!==C&&(C=Se,e.style.setProperty("--lab-focus",String(Se))),!0}return{group:a,update:Ve,stats:()=>({manualHover:Qe}),dispose(){p=!0,clearTimeout(F),Te.style.cursor="",y?.disconnect(),window.removeEventListener("resize",x),document.fonts?.removeEventListener("loadingdone",x),cancelAnimationFrame(Fe),Te.removeEventListener("pointermove",he),Te.removeEventListener("pointerleave",rt),Te.removeEventListener("pointerdown",ce),Te.removeEventListener("pointerup",Ge),Te.removeEventListener("pointercancel",Pe),v.removeEventListener("pointermove",Re),v.removeEventListener("pointerdown",Ie),v.removeEventListener("pointerup",P),v.removeEventListener("pointercancel",T),v.removeEventListener("click",K),v.remove(),e.style.removeProperty("--lab-focus")}}}function mm({quality:i}){let e=new xt,t=pm([[0,"rgba(232,181,102,0.55)"],[.45,"rgba(201,113,63,0.18)"],[1,"rgba(201,113,63,0)"]]),n=new Gt({map:t,transparent:!0,opacity:0,blending:vn,depthWrite:!1,toneMapped:!1}),r=new ke(new Bt(30,30).rotateX(-Math.PI/2),n);r.position.y=-.72,r.renderOrder=-2,e.add(r);let s=i.low?110:240,o=new Float32Array(s*3),a=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s*3);for(let d=0;d<s;d++)o[d*3]=(lr(d*3.1)-.5)*20,o[d*3+1]=-.5,o[d*3+2]=(lr(d*5.7)-.5)*20,a[d]=lr(d*7.3),c[d]=.012+lr(d*11.9)*.02;let u=new Rt;u.setAttribute("position",new Ft(l,3));let h=new Is({size:.09,map:pm([[0,"rgba(255,240,215,1)"],[1,"rgba(255,240,215,0)"]]),color:Si.champagne,transparent:!0,opacity:0,blending:vn,depthWrite:!1,toneMapped:!1,sizeAttenuation:!0}),f=new wi(u,h);return f.frustumCulled=!1,e.add(f),{group:e,update(d,m){let v=on(St(d,...kt.slab));n.opacity=v*.12,h.opacity=v*.28;for(let g=0;g<s;g++){let p=(m*c[g]+a[g])%1;l[g*3]=o[g*3]+Math.sin(m*.15+a[g]*6.28)*.5,l[g*3+1]=o[g*3+1]+p*9,l[g*3+2]=o[g*3+2]+Math.cos(m*.12+a[g]*6.28)*.5}u.attributes.position.needsUpdate=!0}}}function pm(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);i.forEach(([s,o])=>n.addColorStop(s,o)),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new ti(e);return r.colorSpace=Yt,r}function A2(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,t=i||e;return{low:t,maxDpr:2,shadowSize:t?1024:2048,bloom:!t}}function R2(){return Lt.shadowmap_pars_fragment=Lt.shadowmap_pars_fragment.replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`),sl}async function gm({canvas:i,stage:e,state:t,pause:n=null}){performance.mark("hiwi:start");let r=A2(),s=document.documentElement.classList.contains("has-story"),o=!1,a=!0,c=0,l=new ui({canvas:i,antialias:!r.bloom,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!s});l.debug.checkShaderErrors=!1,l.outputColorSpace=Yt,l.toneMapping=Ei,l.toneMappingExposure=1,l.shadowMap.enabled=!0;let u=!!window.SceneWeak;l.shadowMap.type=u?R2():Gh,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.setClearColor(Si.bg,1);let h=new hn;h.background=new st(Si.bg),h.matrixWorldAutoUpdate=!1;let f=window.SceneIdle,d=O=>new Promise(ne=>setTimeout(ne,O));n||(n=(O=200,ne=900)=>f?f.quiet(O,ne):d(O));let m=t.buildLog=[],v=performance.now(),g=matchMedia("(pointer: coarse)").matches,p=performance.now(),b=async()=>{!g||performance.now()-p<6||t.visible||!f?.nextGap||(await f.nextGap(),p=performance.now())},x=async O=>{m.push({step:O,ms:Math.round(performance.now()-v)}),await n(),v=p=performance.now()},y=2.5,A=1.5,S=e.closest(".story"),w=(O=y,ne=A)=>{let Ae=(S||e).getBoundingClientRect(),be=window.innerHeight;return Ae.top<be*(1+O)&&Ae.bottom>-be*ne},E=typeof IntersectionObserver>"u"||w(),M=!E;M?l.setDrawingBufferSize(4,4,1):l.setDrawingBufferSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight),Math.min(window.devicePixelRatio||1,r.maxDpr)),await x("renderer");let _=Mp(),C=new I,D=Lp(C),{camera:L}=D,k=Pp(h,r),U=k.group.children.find(O=>O.castShadow&&O.shadow),B=new Float64Array(48).fill(NaN),J=U?[U.matrixWorld.elements,U.target.matrixWorld.elements,U.shadow.camera.projectionMatrix.elements]:[],X=Op(),se=em({materials:_});await x("grid+floor");let $=im({materials:_});await x("walls");let me=await rm({materials:_,rest:b});await x("desks");let Ye=await sm({materials:_,rest:b});await x("storage");let Qe=await om({materials:_,rest:b});await x("island");let Q=await hm({materials:_,rest:b});await x("workstation");let ue=await fm({materials:_,rest:b});await x("props");let Fe=mm({quality:r});Hp(),tm(),await x("atmosphere");let ye=()=>{},He=dm({workstation:Q,stage:e,onChange:()=>ye(),onOpen:()=>{if(window.WorksPlayer?.showShelf?.(0))return;let O=matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("chapter-work")?.scrollIntoView({behavior:O?"auto":"smooth",block:"start"})},isAvailable:()=>!o&&a&&!document.hidden&&(!s||R())});[X,Fe,se,$,me,Ye,Qe,Q,ue,He].forEach(O=>h.add(O.group)),k.setPractical(me.lampPositions[0],Q.lampPosition),C.copy(Q.target.center);let we=C.clone().add(new I(0,-.12,.42)),et=[...me.bulbs,Q.bulb];await x("assemble"),await n(250,800,!0),v=performance.now(),mf(h,await Tp(l)),await x("environment");let ee=r.bloom?Up(l,h,L):null,de=!!ee,F=Math.min(window.devicePixelRatio||1,r.maxDpr),Ne={w:0,h:0,x:0,y:0},Me=0,Ue=new ae,Re=(O,ne,Ae)=>(l.getDrawingBufferSize(Ue),Ue.x===Math.floor(O*Ae)&&Ue.y===Math.floor(ne*Ae)&&l.getPixelRatio()===Ae);function rt(){if(o)return;let O=Math.max(1,e.clientWidth),ne=Math.max(1,e.clientHeight),Ae=M?[4,4,1]:[O,ne,F],be=Re(...Ae),tt=O===Ne.w&&ne===Ne.h;if(!(tt&&be))return Ne.w=O,Ne.h=ne,Ne.x=e.offsetLeft,Ne.y=e.offsetTop,be||l.setDrawingBufferSize(...Ae),ee?.setSize(...Ae),tt||(D.resize(O,ne),Me++),(!s||fe>0&&re)&&Se(),!0}let Ie=0,P=!1,T=()=>{o||M||E||_e||(clearTimeout(Ie),Ie=0,M=!0,rt())};window.SceneIdle?.holds("lab",T);function K(){clearTimeout(Ie),Ie=0,o||window.SceneIdle?.claim("lab"),!(!M||o)&&(M=!1,s&&(Ge=H()),rt(),s&&!re&&Jo())}function oe(){M&&P&&w(.25,.25)&&(E=!0,K())}function he(){E?(window.SceneIdle?.claim("lab"),clearTimeout(Ie),Ie=0,P&&M&&(f?f.quiet(120,400):Promise.resolve()).then(()=>{E&&K()})):!_e&&window.SceneIdle?.leaving("lab")?T():!M&&!Ie&&(Ie=setTimeout(()=>{if(Ie=0,!o){if(_e){he();return}(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{o||M||E||_e||(M=!0,rt())})}},3e3))}let ce=typeof ResizeObserver<"u"?new ResizeObserver(rt):null;ce?.observe(e),ce||window.addEventListener("resize",rt,{passive:!0});let Ge=0,Pe=0,Ve=NaN,Le=-1,pe=0,xe=!1,dt=!1,ct=0,Xe=0,wt=[];function mt(){let O=0,ne=!1,Ae=be=>{wt[O]!==be&&(wt[O]=be,ne=!0),O++};return h.traverseVisible(be=>{if(!be.isMesh||!be.castShadow)return;Ae(be.id),be.isInstancedMesh&&Ae(be.instanceMatrix.version);let tt=be.matrixWorld.elements;for(let ht=0;ht<15;ht++)ht%4!==3&&Ae(tt[ht])}),wt.length!==O&&(wt.length=O,ne=!0),ne}let bt=null,V=0;function Oe(O){if(!(O===V&&!O)){if(V=O,!bt){let ne=new Set;h.traverse(Ae=>{Ae.material&&!Array.isArray(Ae.material)&&ne.add(Ae.material)}),bt=[...ne].filter(Ae=>Ae.userData.picture||Ae.userData.reflects)}for(let ne of bt)ne.userData.picture?ne.color.setScalar(ne.userData.picture*(1-O)):ne.envMapIntensity=.55*(1-.9*O)}}function te(O,ne,Ae=!1){let be=t.leave||0,tt=O!==Ve||Le!==Me||be!==pe,ht=on(St(O,...kt.unity));if(tt&&X.update(O),Fe.update(O,ne),Q.animate(ne),tt){se.update(O),$.update(O,ne),me.update(O),Ye.update(O),Qe.update(O),Q.update(O),ue.update(O);let lt=on(St(be,...Lr.lights));et.forEach(Ct=>Ct.mat.emissiveIntensity=(.2+2.4*ht)*(1-lt)),Oe(lt),h.background.setHex(Si.bg).multiplyScalar(1-lt),D.update(O,be),k.update({unity:ht,out:lt,glow:on(St(be,...Lr.glow)),glowAt:we}),pe=be}let $e=He.update(O,L,Ne,Ae,be);tt&&(ee?.setGrade(ht),Ve=O,Le=Me),(tt||$e)&&(h.updateMatrixWorld(),Xe++,mt()&&(xe=!0)),xe&&(!u||dt||!tt)?(l.shadowMap.needsUpdate=!0,xe=dt=!1):dt=xe}let ge=!1;function Ke(){if(!U)return;U.updateWorldMatrix(!0,!1),U.target.updateWorldMatrix(!0,!1);let O=0;for(let ne of J)for(let Ae of ne)Ae!==B[O]&&(B[O]=Ae,l.shadowMap.needsUpdate=!0),O++;U.shadow.needsUpdate&&(l.shadowMap.needsUpdate=!0)}function We(){for(;;)try{Cp();return}catch(O){console.warn("HiWi lab: a picture could not be drawn \u2014",O)}}function vt(O=!0){if(o||!a||M)return;We(),Ke();let ne=l.shadowMap.enabled&&l.shadowMap.needsUpdate;ee?ee.render():l.render(h,L),ne&&ct++,O&&!ge&&(performance.mark("hiwi:live"),ge=!0,e.classList.add("is-live"))}function Se(){o||(te(Ge,Pe),vt())}let _e=!1,W=0,N=0,Y=0,ie=!1,fe=0,q=l.extensions.has("KHR_parallel_shader_compile"),re=!s,Z=!1,ze=()=>{},Ce=null,Ee=0,De=()=>{},Je=0,qe=0,at=e.parentElement,Be=()=>getComputedStyle(i).visibility!=="hidden"&&parseFloat(getComputedStyle(at).opacity)>.01,ot=()=>typeof t.visible=="boolean"?t.visible:Be(),R=()=>!o&&a&&ie&&!document.hidden&&ot();function H(){return typeof t.override=="number"?t.override:t.progress}ye=()=>{o||!a||!_e&&(!s||R())&&(Ge=H(),Se())};function z(O){if(o||!_e)return;W=requestAnimationFrame(z);let ne=O-N,Ae=Math.min(.05,ne/1e3||.016);if(N=O,Pe+=Ae,!a||!ie||document.hidden||(typeof t.visible=="boolean"?!t.visible:Y++%10===0&&!Be())){Mt();return}let be=Ge;Ge=H(),Ge!==be&&(G=O),Tt(ne),!(u&&O-G>200&&O-ve<27)&&(ve=O,Se(),fe++)}let j=0,G=0,ve=0,le=0,Ze=!1,je=[];function ft(){if(Ze)return;Ze=!0;let O=[],ne=Ae=>requestAnimationFrame(be=>{Ae&&O.push(be-Ae),O.length<30?ne(be):le=O.sort((tt,ht)=>tt-ht)[3]});ne(0)}function Tt(O){if(u||!le||!(O>0)||O>250||je.push(O)<40)return;let ne=je.sort((be,tt)=>be-tt).slice(0,35);je.length=0,j=ne.reduce((be,tt)=>be+tt,0)/ne.length>Math.max(21,Math.min(le,34)*1.28)?j+1:0,!(j<2)&&(u=!0,window.SceneWeak=1)}function nt(){if(!(o||!a||_e)){if(!re){if(Z)return;Z=!0,Sn=!0,Wt();let O=c;te(H(),Pe),Jo().then(()=>{o||!a||O!==c||(performance.mark("hiwi:primed"),re=!0,Z=!1,ze())});return}K(),_e=!0,N=performance.now(),Ge=H(),W=requestAnimationFrame(z)}}function Mt(){_e=!1,cancelAnimationFrame(W),W=0}if(s){let O=Mt;De=()=>{if(clearTimeout(Ee),Ee=0,o||!a||!ie||document.hidden){O();return}R()?nt():(O(),typeof t.visible!="boolean"&&(Ee=setTimeout(De,200)))},document.addEventListener("visibilitychange",De),ze=De,Mt=()=>{O(),o||De()},typeof IntersectionObserver<"u"?(Ce=new IntersectionObserver(([ne])=>{o||(ie=ne.isIntersecting,ie?De():Mt())}),Ce.observe(e)):(ie=!0,De()),S?.addEventListener("sceneprogress",De)}else Ge=1,t.progress=1,Je=requestAnimationFrame(()=>{Je=0,rt()}),document.fonts?.ready.then(()=>{o||(qe=requestAnimationFrame(()=>{qe=0,Se()}))});function qt(O){o||(O.preventDefault(),a=!1,c++,re=!1,Z=!1,Xi=null,Nt.length=0,Mt())}function jt(){o||(a=!0,mf(h,Ap(l)),Me++,l.shadowMap.needsUpdate=!0,s?ze():Se())}i.addEventListener("webglcontextlost",qt),i.addEventListener("webglcontextrestored",jt),rt(),m.push({step:"post+size",ms:Math.round(performance.now()-v)});let cn=new $t(1,1),Nt=[],it=t.prepareLog=[],Sn=!1,Wt=()=>{},kn=new Promise(O=>{Wt=O}),ni=(O,ne=4e3)=>Sn?Promise.resolve():Promise.race([kn,n(O,ne)]);function wn(O,ne,Ae=null){let be=ne?null:cn;if(!q)return ml(l,{objects:O,camera:L,lights:Ae,target:be,gap:()=>f?.pauseUntil?f.pauseUntil(()=>Sn,80,160):n(0,0)});let tt=l.getRenderTarget();l.setRenderTarget(be);try{return l.compileAsync(O,L,Ae)}finally{l.setRenderTarget(tt)}}function tr(){let O={[$n]:ln,[ln]:$n,[Dt]:Dt},ne=new xt,Ae=new Set;return h.traverse(be=>{if(!be.isMesh||!(be.castShadow||be.userData.shadowCaster)||!be.material||Array.isArray(be.material))return;let tt=be.material,ht=tt.shadowSide??O[tt.side],$e=[ht,!!tt.map,!!be.isInstancedMesh,!!be.instanceColor].join();if(Ae.has($e))return;Ae.add($e);let lt=new _a({depthPacking:sf,side:ht,map:tt.map||null}),Ct=be.isInstancedMesh?new es(be.geometry,lt,1):new ke(be.geometry,lt);be.instanceColor&&(Ct.instanceColor=be.instanceColor),ne.add(Ct)}),Nt.push(ne),ne}let en=null;function Zn(O){let ne=new xt;en||(en=new Bt(2,2));for(let[Ae,be]of ee.programs())be===O&&ne.add(new ke(en,Ae));return Nt.push(ne),ne}function mr(O){O.traverse(ne=>{let Ae=ne.material?Array.isArray(ne.material)?ne.material:[ne.material]:[];for(let be of Ae)l.properties.get(be).currentProgram?.getUniforms()})}function mn(){let O=new Set;return h.traverse(ne=>{let Ae=ne.material?Array.isArray(ne.material)?ne.material:[ne.material]:[];for(let be of Ae){let tt=[...Object.values(be),...Object.values(be.uniforms||{}).map(ht=>ht?.value)];for(let ht of tt)ht?.isTexture&&!ht.isRenderTargetTexture&&O.add(ht)}}),[...O]}async function Pi(O){if(ge||g)return;let ne=new hn,Ae=ee?new $t(8,8,{type:Mn}):null;ne.matrixWorldAutoUpdate=!1,ne.fog=h.fog,ne.environment=h.environment;let be=[],tt=[],ht=[],$e=new Set,lt={visible:{value:!0},frustumCulled:{value:!1},children:{value:[]},matrixWorldAutoUpdate:{value:!1}};h.updateMatrixWorld(),h.traverse(Pt=>{if(Pt.isLight)be.push(Object.create(Pt,lt));else if((Pt.isMesh||Pt.isPoints||Pt.isLine||Pt.isSprite)&&Pt.material){let fn=Array.isArray(Pt.material)?Pt.material[0]:Pt.material,Xs=[l.properties.get(fn).currentProgram?.id,fn.side,fn.transparent,fn.blending,!!Pt.castShadow].join();($e.has(Xs)?ht:tt).push(Object.create(Pt,lt)),$e.add(Xs)}});let Ct=[];for(let Pt=0;Pt<tt.length;Pt+=3)Ct.push(tt.slice(Pt,Pt+3));for(let Pt=0;Pt<ht.length;Pt+=40)Ct.push(ht.slice(Pt,Pt+40));ii=Ct.length;try{for(let Pt of Ct){if(!O())return;let fn=l.getRenderTarget();l.setRenderTarget(Ae);try{ne.children=[...be,...Pt],l.shadowMap.needsUpdate=!0,l.render(ne,L)}finally{l.setRenderTarget(fn)}await Dr(l,400),f?.nextGap&&await f.nextGap()}O()&&!ge&&(ee?.render(),await Dr(l,400))}finally{ne.children=[],Ae?.dispose(),l.shadowMap.needsUpdate=!0}}let ii=0,Xi=null;function Jo(){if(Xi)return Xi;let O=c;return Xi=(async()=>{let ne=[...h.children.filter(ht=>!ht.isLight).map((ht,$e)=>[`room${$e}`,()=>wn(ht,!ee,h),!0]),["room",()=>wn(h,!ee)],["shadows",()=>wn(tr(),!1,h)],ee&&["post",()=>wn(Zn(!1),!1).then(()=>wn(Zn(!0),!0))]].filter(Boolean),Ae=[],be=performance.now();for(let[ht,$e,lt]of ne){if(await ni(300),o||O!==c)return!1;let Ct=performance.now(),Pt=$e();if(it.push({step:ht,sync:Math.round(performance.now()-Ct)}),lt&&q){Ae.push(Pt);continue}await Promise.all(Ae.splice(0)),await Pt,it.push({step:ht,ms:Math.round(performance.now()-be),programs:l.info.programs?.length})}for(let ht of[h,...Nt]){if(await ni(150,1500),o||O!==c)return!1;let $e=performance.now();mr(ht),it.push({step:"firstUse",ms:Math.round(performance.now()-$e)})}for(let ht of mn()){if(await ni(150,1500),o||O!==c)return!1;let $e=performance.now();try{Rp(ht)}catch(lt){console.warn("HiWi lab: a picture could not be drawn \u2014",lt)}l.initTexture(ht),it.push({step:"texture",ms:Math.round(performance.now()-$e)})}it.push({step:"textures",programs:l.info.programs?.length}),await ni(150,1500);let tt=performance.now();try{await Pi(()=>!o&&a&&O===c)}catch(ht){console.warn("HiWi lab: first drawing skipped \u2014",ht)}return it.push({step:"firstDrawing",turns:ii,ms:Math.round(performance.now()-tt),programs:l.info.programs?.length}),!0})().catch(ne=>(o||console.warn("HiWi lab: shader preparation skipped \u2014",ne),!1)),Xi}let Qo=s?Jo():Promise.resolve(!1);Qo.then(()=>{P=!0,he()});let qs=null;return typeof IntersectionObserver<"u"&&(qs=new IntersectionObserver(O=>{E=O[O.length-1].isIntersecting,E&&ft(),he()},{rootMargin:`${A*100}% 0px ${y*100}% 0px`}),qs.observe(S||e),window.addEventListener("scroll",oe,{passive:!0})),{warm:Qo,renderer:l,scene:h,camera:L,quality:r,workstation:Q,screenRect(){let O=Q.target.preview.mesh,ne=e.getBoundingClientRect();O.geometry.boundingBox||O.geometry.computeBoundingBox();let Ae=O.geometry.boundingBox;O.updateWorldMatrix(!0,!1);let be=[Ae.min.x,Ae.max.x].flatMap($e=>[Ae.min.y,Ae.max.y].map(lt=>new I($e,lt,(Ae.min.z+Ae.max.z)/2).applyMatrix4(O.matrixWorld).project(L))),tt=be.map($e=>ne.left+($e.x*.5+.5)*ne.width),ht=be.map($e=>ne.top+(-$e.y*.5+.5)*ne.height);return{x:Math.min(...tt),y:Math.min(...ht),width:Math.max(...tt)-Math.min(...tt),height:Math.max(...ht)-Math.min(...ht)}},stats:()=>({running:_e,inView:ie,drawn:fe,dpr:F,bloom:de,L:Ge,shadowUpdates:ct,matrixUpdates:Xe,contextAvailable:a,parked:M,light:u,gap:le,manualInput:He.stats()}),tune:({dpr:O,bloom:ne,shadows:Ae}={})=>{o||(typeof O=="number"&&(F=O),typeof ne=="boolean"&&ee&&(de=ne,ee.setBloom(ne)),typeof Ae=="boolean"&&(l.shadowMap.enabled=Ae,l.shadowMap.needsUpdate=!0,h.traverse(be=>be.material&&(be.material.needsUpdate=!0))),!rt()&&!_e&&(!s||fe>0)&&Se())},dispose(){o||(o=!0,Mt(),clearTimeout(Ee),Wt(),cn.dispose(),cancelAnimationFrame(Je),cancelAnimationFrame(qe),ce?.disconnect(),window.removeEventListener("resize",rt),Ce?.disconnect(),qs?.disconnect(),window.removeEventListener("scroll",oe),clearTimeout(Ie),S?.removeEventListener("sceneprogress",De),document.removeEventListener("visibilitychange",De),i.removeEventListener("webglcontextlost",qt),i.removeEventListener("webglcontextrestored",jt),He.dispose(),ee?.dispose(),l.dispose())}}}var Ri=zi.clamp,Cf=(i,e,t)=>{let n=Ri((t-i)/(e-i),0,1);return n*n*(3-2*n)};function C2(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(window.innerWidth,window.innerHeight)<721,t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||8,r=i||e||t<=4||n<=4;return{low:r,count:t<=2?3500:r?5500:12e3,maxDpr:t<=2?1:r?1.25:1.5,pointSize:r?1.8:1.7}}function xm(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function P2(i){let e=i.bounds,n=e?.min?.length===3&&e?.max?.length===3&&e.min.every((o,a)=>Number.isFinite(o)&&Number.isFinite(e.max[a])&&(a===2?e.max[a]>=o:e.max[a]>o))?new xn(new I().fromArray(e.min),new I().fromArray(e.max)):new xn().setFromBufferAttribute(new Ft(i.positions,3)),r=n.getCenter(new I),s=n.getSize(new I);if(n.isEmpty()||!Number.isFinite(s.x+s.y)||s.x<=0||s.y<=0)throw new Error("Portrait geometry has no visible surface");return{center:r,size:s}}function I2(i,e,t){let n=xm(6270189),r=i.positions,s=i.indices,o=Math.floor(s.length/3),a=new Float64Array(o),c=0;for(let v=0;v<o;v++){let g=s[v*3]*3,p=s[v*3+1]*3,b=s[v*3+2]*3,x=((r[g+1]+r[p+1]+r[b+1])/3-e.center.y)/e.size.y+.5,y=1+2.5*Cf(.45,.82,x),A=Math.abs((r[p]-r[g])*(r[b+1]-r[g+1])-(r[p+1]-r[g+1])*(r[b]-r[g]));c+=A*y,a[v]=c}if(!Number.isFinite(c)||c<=0)throw new Error("Portrait geometry has no triangles");let l=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t*4),d=new st;for(let v=0;v<t;v++){let g=n()*c,p=0,b=o-1;for(;p<b;){let L=p+b>>>1;a[L]<g?p=L+1:b=L}let x=[s[p*3],s[p*3+1],s[p*3+2]],y=Math.sqrt(n()),A=n(),S=[1-y,y*(1-A),y*A],w=0,E=0,M=0,_=0,C=0;for(let L=0;L<3;L++){let k=x[L]*3,U=S[L];w+=r[k]*U,E+=r[k+1]*U,M+=i.colors[k]*U,_+=i.colors[k+1]*U,C+=i.colors[k+2]*U}l.set([w-e.center.x,E-e.center.y,0],v*3),d.setRGB(M,_,C,Yt),u.set([d.r,d.g,d.b],v*3),h.set([(n()-.5)*1.7,n(),n()-.5],v*3);let D=1-Ri((E-e.center.y)/e.size.y+.5,0,1);f.set([n(),.55+Math.pow(n(),5)*1.4,n()<.045?1:0,D],v*4)}let m=new Rt;return m.setAttribute("position",new Ft(l,3)),m.setAttribute("color",new Ft(u,3)),m.setAttribute("aCloud",new Ft(h,3)),m.setAttribute("aSeed",new Ft(f,4)),m.setDrawRange(0,t),m}var L2=`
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
`,vm=`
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
`;function D2(i){let e=i.groupIds.length,t=new Float32Array(i.colors.length),n=new Float32Array(e*4),r=new st,s=xm(2119680269);for(let a=0;a<e;a++)r.setRGB(i.colors[a*3],i.colors[a*3+1],i.colors[a*3+2],Yt),t.set([r.r,r.g,r.b],a*3),n.set([s(),s(),s(),s()],a*4);let o=new Rt;return o.setAttribute("position",new Ft(i.positions,3)),o.setAttribute("color",new Ft(t,3)),o.setAttribute("aGroup",new Ft(i.groupIds,1)),o.setAttribute("aSeed",new Ft(n,4)),o}var F2=`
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
`;function bm({canvas:i,container:e=i?.parentElement,state:t,portraitData:n,assetUrl:r,loadPortraitData:s,onError:o,settle:a}){if(!i||!e||!t)throw new Error("Portrait requires canvas, container, and state");let c=C2(),l=new ui({canvas:i,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});l.debug.checkShaderErrors=!1,l.outputColorSpace=Yt,l.toneMapping=Fi,l.setClearColor(0,0),l.autoClear=!1,l.debug.onShaderError=(W,N,Y,ie)=>{let fe=W.getProgramInfoLog(N)||W.getShaderInfoLog(Y)||W.getShaderInfoLog(ie);throw new Error(`Portrait shader compilation failed: ${fe||"unknown driver error"}`)};let u=new hn,h=new ci(-1,1,1,-1,.1,2e3);h.position.z=1e3;let f=W=>l.extensions.has("KHR_parallel_shader_compile")?l.compileAsync(W,h):Promise.resolve(l.compile(W,h)),d=Math.min(window.devicePixelRatio||1,c.maxDpr),m=c.count,v,g,p,b,x=64,y=0,A=0,S=0,w=!1,E=!1,M=!1,_=!0,C=0,D=!0,L=!1,k=!1,U=0,B=0,J=0,X=0,se=0,$=0,me=0,Ye=0,Qe=[],Q=matchMedia("(prefers-reduced-motion: reduce)"),ue=!Q.matches,Fe=1e3/(c.low?30:45),ye=0,He=0,Te=0,we=new ae,et=new ae,ee=!1,de=0,F=!1,Ne=0;function Me(){return!E&&!M&&w&&_&&!document.hidden}function Ue(){return Ri(Number(t.exitProgress)||0,0,1)}function Re(){return Ri(Number(t.workProgress)||0,0,1)}function rt(W){return t.textEnabled!==!1&&b&&(Number(t.textProgress?.[W])||0)>0&&(Number(t.textOpacity?.[W])||0)<1}function Ie(){if(t.workActive)return Re()>0&&Re()<.85;let W=Ue();return W>0?W<1:(Number(t.progress)||0)>0&&(Number(t.photoOpacity)||0)<1}function P(){if(!p||t.textEnabled===!1)return!1;if(t.workActive)return Re()>0&&(Number(t.workOpacity)||0)<1;let W=Ue();return W>0?W<1:[0,1,2].some(rt)}function T(){return Me()&&t.visible&&(Ie()||P())}function K(){if(!T()||!ue)return!1;let W=Number(t.progress)||0;return t.workActive?Re()>0&&Re()<.98:Ue()>0?Ue()<.99:W>.035&&W<.9||[0,1,2].some(N=>rt(N)&&(Number(t.textProgress[N])||0)<.98)}function oe(){!C&&Me()&&(D&&T()||L||K())&&(C=requestAnimationFrame(Le))}function he(W=!1){if(E)return;let N=t.frame,Y=t.viewport,ie=t.portal,fe=[t.progress,t.visible,t.photoOpacity,t.interactive,N?.x,N?.y,N?.width,N?.height,Y?.width,Y?.height,ie?.x,ie?.y,ie?.width,ie?.height,ie?.mix,t.exitProgress,t.exitTarget?.x,t.exitTarget?.y,t.workActive,t.textEnabled,t.workProgress,t.workOpacity,t.workOrigin?.x,t.workOrigin?.y,t.workOrigin?.width,t.workOrigin?.height,t.workOffset?.x,t.workOffset?.y,...[0,1,2].flatMap(q=>[t.textProgress?.[q],t.textOpacity?.[q],t.textOffsets?.[q]?.x,t.textOffsets?.[q]?.y])];(W||fe.some((q,re)=>q!==Qe[re]))&&(D=!0),Qe=fe,T()||(C&&cancelAnimationFrame(C),C=0,J=0,He=0,ye=0,L=k,de=0,xe()),t.interactive===!1&&xe(),Y&&(Y.width!==U||Y.height!==B)&&ce(),oe()}function ce(){if(E)return;let W=e.getBoundingClientRect(),N=t.viewport,Y=Math.max(1,Math.round(N?.width||W.width||window.innerWidth)),ie=Math.max(1,Math.round(N?.height||W.height||window.innerHeight));(Y!==U||ie!==B||l.getPixelRatio()!==d)&&(U=Y,B=ie,l.setPixelRatio(d),l.setSize(U,B,!1),h.left=-U/2,h.right=U/2,h.top=B/2,h.bottom=-B/2,h.updateProjectionMatrix(),D=!0),oe()}function Ge(){let W=t.frame||{x:0,y:0,width:U,height:B},N=Number.isFinite(W.x)?W.x:0,Y=Number.isFinite(W.y)?W.y:0,ie=Math.max(1,Number.isFinite(W.width)?W.width:U),fe=Math.max(1,Number.isFinite(W.height)?W.height:B),q=Math.max(v.size.y,v.size.x/(ie/fe))*.55,re=g.material.uniforms;re.uTargetScale.value=fe/(2*q),re.uTargetCenter.value.set(N+ie/2-U/2,B/2-Y-fe/2);let Z=t.portal,ze=Z&&[Z.x,Z.y,Z.width,Z.height].every(Number.isFinite)&&Z.width>0&&Z.height>0,Ce=ze?Ri(Number(Z.mix)||0,0,1):1,Ee=ze?zi.lerp(Z.width,U,Ce):U,De=ze?zi.lerp(Z.height,B,Ce):B,Je=ze?Z.x*(1-Ce):0,qe=ze?Z.y*(1-Ce):0;re.uViewport.value.set(Ee,De),re.uFieldCenter.value.set(Je+Ee/2-U/2,B/2-qe-De/2);let at=t.exitTarget||{x:U/2,y:B/2};re.uExitTarget.value.set(at.x-U/2,B/2-at.y);let Be=t.workOrigin||{x:U/2,y:B/2,width:U*.4,height:B*.3};re.uWorkOrigin.value.set(Be.x+Be.width/2-U/2,B/2-Be.y-Be.height/2,Be.width,Be.height);let ot=t.workOffset||{x:U/2,y:B/2},R=b?.groupBounds?.[3]||{width:1,height:1};if(re.uWorkTarget.value.set(ot.x+R.width/2-U/2,B/2-ot.y-R.height/2),p){let H=p.material.uniforms;H.uCanvas.value.set(U,B),H.uFieldCenter.value.copy(re.uFieldCenter.value),H.uFieldSize.value.copy(re.uViewport.value),H.uExitTarget.value.copy(re.uExitTarget.value),H.uWorkOrigin.value.copy(re.uWorkOrigin.value),H.uTextProgress.value.set(...[0,1,2].map(z=>Ri(Number(t.textProgress?.[z])||0,0,1)),Re()),H.uTextOpacity.value.set(...[0,1,2].map(z=>Ri(Number(t.textOpacity?.[z])||0,0,1)),Ri(Number(t.workOpacity)||0,0,1)),H.uTextOffsets.value.forEach((z,j)=>{let G=j===3?ot:t.textOffsets?.[j];z.set(Number(G?.x)||0,Number(G?.y)||0)})}}function Pe(){l.setViewport(0,0,U,B),l.clear(!0,!1,!1),k=!1,L=!1,me=0}function Ve(){t.noAdapt||$>=2||(m=Math.max(2400,Math.floor(m*.72)),g.geometry.setDrawRange(0,m),d=Math.max(.8,d-.2),$++,ce(),X=0)}function Le(W){if(C=0,!Me()){J=0,He=0,ye=0;return}if(!T()){L&&Pe(),D=!1,J=0,He=0,ye=0;return}let N=K(),Y=D;if(!Y&&(!N||W<ye-.5)){N&&oe();return}let ie=He?Math.min(.06,Math.max(0,(W-He)/1e3)):0;He=W,N&&(Te+=ie),F&&W>=Ne&&(F=!1),we.lerp(et,1-Math.exp(-ie*14));let fe=F&&N&&t.interactive!==!1?1:0;de+=(fe-de)*(1-Math.exp(-ie*(fe?14:4.3))),de<.001&&!fe&&(de=0);let q=Ri(Number(t.progress)||0,0,1),re=t.workActive||Ue()>0?1:1-Ri(Number(t.photoOpacity)||0,0,1),Z=g.material.uniforms;if(Z.uProgress.value=q,Z.uPixelRatio.value=d,Z.uOpacity.value=re,Z.uTime.value=Te,Z.uMotionStrength.value=ue?t.workActive||Ue()>0?1:Cf(.035,.12,q)*(1-Cf(.74,.9,q)):0,Z.uPointer.value.copy(we),Z.uPointerStrength.value=de,Z.uExitProgress.value=Ue(),Z.uWorkProgress.value=Re(),Z.uWorkMode.value=t.workActive?1:0,g.visible=Ie(),g.geometry.setDrawRange(0,t.workActive?Math.min(m,c.low?280:480):m),p){let Je=p.material.uniforms;Je.uTime.value=Te,Je.uPixelRatio.value=d,Je.uMotionStrength.value=ue?1:0,Je.uPointerStrength.value=de,Je.uPointer.value.copy(we),Je.uExitProgress.value=Ue(),Je.uWorkMode.value=t.workActive?1:0,p.visible=P()}Ge();let ze=performance.now();Pe();try{l.render(u,h)}catch(Je){Se(),o?.(Je);return}me=l.info.render.calls,k=g.visible||!!p?.visible,se++,D=!1;let Ce=W-J,Ee=performance.now()-ze,De=Y?1e3/60:Fe;J&&Ce<150&&(N||Math.abs(q-Ye)>5e-4)&&(X=Ce>De*1.8||Ee>20?X+1:Math.max(0,X-2),X>=18&&Ve()),J=W,Ye=q,ye=Y||!ye?W+Fe:Math.max(ye+Fe,W+1),(D||N)&&oe()}function pe(W){return!!W?.closest?.('nav, .nav-wrap, a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable], [data-no-particles]')}function xe(){F=!1,Ne=0}function dt(W,N,Y,ie=!1){if(!K()||t.interactive===!1||pe(W.target)){xe();return}et.set(N-U/2,B/2-Y),(!ee||de<.001)&&we.copy(et),ee=!0,F=!0,Ne=ie?1/0:performance.now()+700,D=!0,oe()}function ct(W){if(W.isPrimary===!1||W.pointerType==="mouse"&&W.buttons>1){xe();return}dt(W,W.clientX,W.clientY,W.pointerType==="touch")}function Xe(W){!W.relatedTarget&&W.pointerType!=="touch"&&xe()}function wt(W){if(W.touches.length!==1){xe();return}let N=W.touches[0];dt(W,N.clientX,N.clientY,!0)}function mt(){ue=!Q.matches,xe(),de=0,He=0,ye=0,he(!0)}function bt(){J=0,he(!0)}function V(W){W.preventDefault(),M=!0,he(),o?.(new Error("Portrait WebGL context was lost"))}function Oe(){M=!1,he(!0)}window.addEventListener("pointermove",ct,{passive:!0}),window.addEventListener("pointerdown",ct,{passive:!0}),window.addEventListener("pointerup",xe,{passive:!0}),window.addEventListener("pointercancel",xe,{passive:!0}),window.addEventListener("pointerout",Xe,{passive:!0}),window.addEventListener("touchstart",wt,{passive:!0}),window.addEventListener("touchmove",wt,{passive:!0}),window.addEventListener("touchend",xe,{passive:!0}),window.addEventListener("touchcancel",xe,{passive:!0}),window.addEventListener("blur",xe),Q.addEventListener?Q.addEventListener("change",mt):Q.addListener(mt),document.addEventListener("visibilitychange",bt),i.addEventListener("webglcontextlost",V),i.addEventListener("webglcontextrestored",Oe);let te=typeof ResizeObserver<"u"?new ResizeObserver(ce):null;te?.observe(e),te||window.addEventListener("resize",ce);let ge=typeof IntersectionObserver<"u"?new IntersectionObserver(W=>{_=W.some(N=>N.isIntersecting),he(!0)}):null;ge?.observe(i),ce();let Ke=Promise.resolve().then(()=>n??s?.(r)).then(async W=>{if(E)throw new Error("Portrait was disposed before loading finished");if(!W?.positions?.length||W.positions.length%3||!W.indices?.length||W.indices.length%3||W.colors?.length!==W.positions.length)throw new Error("Portrait asset must include matching positions/colors and triangle indices");v=P2(W),S=W.indices.length/3;let N=I2(W,v,c.count),Y=l.getContext();if(x=Y.getParameter(Y.ALIASED_POINT_SIZE_RANGE)[1],g=new wi(N,new yt({uniforms:{uProgress:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uOpacity:{value:0},uPointSize:{value:c.pointSize},uPixelRatio:{value:d},uPointLimit:{value:x},uTargetScale:{value:1},uBottomY:{value:-v.size.y*.5},uPortraitHeight:{value:v.size.y},uPortraitWidth:{value:v.size.x},uExitProgress:{value:0},uWorkProgress:{value:0},uWorkMode:{value:0},uExitTarget:{value:new ae},uWorkTarget:{value:new ae},uWorkOrigin:{value:new Et},uTargetCenter:{value:new ae},uViewport:{value:new ae(U,B)},uFieldCenter:{value:new ae},uPointer:{value:new ae}},vertexShader:L2,fragmentShader:vm,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),g.frustumCulled=!1,u.add(g),ce(),Ge(),await f(u),await a?.(),E)throw new Error("Portrait was disposed before shader preparation finished");return Pe(),l.render(u,h),w=!0,he(!0),_e}).catch(W=>{throw E||(Se(),o?.(W)),W});async function We(W){if(await Ke,E)throw new Error("Portrait has been disposed");if(!W?.positions?.length||W.positions.length%3||W.colors?.length!==W.positions.length||W.groupIds?.length!==W.positions.length/3||W.groupBounds?.length!==4)throw new Error("Text targets require matching positions/colors/groups and four group bounds");let N=++A,Y=c.low?1800:4e3;if(W.groupIds.length>Y)throw new Error(`Text targets exceed the ${Y}-point device budget`);let ie=D2(W),fe=new yt({uniforms:{uTextProgress:{value:new Et},uTextOpacity:{value:new Et(1,1,1,1)},uTextOffsets:{value:Array.from({length:4},()=>new ae)},uTextBounds:{value:W.groupBounds.map(Z=>new ae(Z.width,Z.height))},uCanvas:{value:new ae(U,B)},uFieldCenter:{value:new ae},uFieldSize:{value:new ae(U,B)},uExitTarget:{value:new ae},uWorkOrigin:{value:new Et},uPointer:{value:new ae},uExitProgress:{value:0},uWorkMode:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uPointSize:{value:c.low?1.65:1.6},uPixelRatio:{value:d},uPointLimit:{value:x},uOpacity:{value:1}},vertexShader:F2,fragmentShader:vm,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),q=new wi(ie,fe);q.frustumCulled=!1,q.visible=!1;let re=new hn;re.add(q);try{if(q.visible=!0,await f(re),q.visible=!1,await a?.(),E)throw new Error("Portrait disposed while preparing text")}catch(Z){throw re.remove(q),ie.dispose(),fe.dispose(),Z}return re.remove(q),N!==A?(ie.dispose(),fe.dispose(),W.groupBounds):(u.add(q),p&&(u.remove(p),p.geometry.dispose(),p.material.dispose()),p=q,b=W,y=W.groupIds.length,Ge(),he(!0),W.groupBounds)}function vt(){let W=Ri(Number(t.progress)||0,0,1),N=Ri(Number(t.photoOpacity)||0,0,1),Y=t.visible?t.workActive?"work-title":Ue()>0&&Ue()<1?"intro-disintegration":P()&&N===1?"text-assembly":N===1?"photo":W<=.005?"waiting":W<.58?"rising-stars":W<.9?"face-assembly":W<.94?"settled-dots":"photo-crossfade":"hidden";return{ready:w,visible:!!t.visible,running:!!C,particles:m,textParticles:y,textBudget:c.low?1800:4e3,textEnabled:t.textEnabled!==!1,textGroups:b?.groupBounds.map(ie=>ie.count)||[],textProgress:[0,1,2].map(ie=>Number(t.textProgress?.[ie])||0),textOpacity:[0,1,2].map(ie=>Number(t.textOpacity?.[ie])||0),exitProgress:Ue(),workActive:!!t.workActive,workProgress:Re(),workOpacity:Ri(Number(t.workOpacity)||0,0,1),dpr:d,drawCalls:me,renderedFrames:se,qualityReductions:$,sourceTriangles:S,geometries:l.info.memory.geometries,textures:l.info.memory.textures,kind:"photographic-particles",interactive:K()&&t.interactive!==!1,motionActive:K(),motionEnabled:ue,ambientFps:c.low?30:45,motionTime:Te,pointerStrength:de,pointerActive:F,portalFramed:!!t.portal,progress:W,photoOpacity:N,phase:Y}}function Se(){E||(E=!0,C&&cancelAnimationFrame(C),C=0,te?.disconnect(),ge?.disconnect(),window.removeEventListener("resize",ce),window.removeEventListener("pointermove",ct),window.removeEventListener("pointerdown",ct),window.removeEventListener("pointerup",xe),window.removeEventListener("pointercancel",xe),window.removeEventListener("pointerout",Xe),window.removeEventListener("touchstart",wt),window.removeEventListener("touchmove",wt),window.removeEventListener("touchend",xe),window.removeEventListener("touchcancel",xe),window.removeEventListener("blur",xe),Q.removeEventListener?Q.removeEventListener("change",mt):Q.removeListener(mt),document.removeEventListener("visibilitychange",bt),i.removeEventListener("webglcontextlost",V),i.removeEventListener("webglcontextrestored",Oe),g?.geometry.dispose(),g?.material.dispose(),p?.geometry.dispose(),p?.material.dispose(),l.dispose(),l.forceContextLoss())}let _e={ready:Ke,update:he,resize:ce,setTextTargets:We,stats:vt,dispose:Se};return _e}var Al=new Map,N2=[[439,49],[446,57],[454,61],[457,65],[464,69],[477,73],[515,77],[527,81],[529,85],[531,89],[534,93],[563,97],[570,101],[573,105],[573,109],[572,113],[570,117],[569,121],[569,125],[569,129],[572,133],[573,137],[571,141],[573,145],[575,149],[576,153],[576,157],[576,161],[576,165],[575,169],[575,173],[575,177],[574,181],[576,185],[574,189],[583,193],[588,197],[588,201],[588,205],[588,209],[587,213],[583,217],[580,221],[578,225],[578,229],[577,233],[574,237],[572,241],[570,245],[567,249],[562,253],[561,257],[566,261],[570,265],[572,269],[572,273],[572,277],[572,281],[570,285],[566,289],[559,293],[559,297],[560,301],[559,305],[551,309],[548,313],[546,317],[543,321],[540,325],[538,329],[533,333],[528,337],[517,341],[517,345],[517,349],[517,353],[518,357],[520,361],[522,365],[527,369],[530,373],[532,377],[535,381],[541,385],[545,389],[550,393],[555,397],[559,401],[565,405],[571,409],[577,413],[584,417],[592,421],[598,425],[605,429],[611,433],[618,437],[624,441],[630,445],[636,449],[642,453],[647,457],[652,461],[658,465],[662,469],[667,473],[673,477],[678,481],[682,485],[686,489],[689,493],[692,497],[694,501],[697,505],[699,509],[701,513],[703,517],[705,521],[707,525],[709,529],[710,533],[710,537],[711,541],[711,545],[711,549],[711,553],[711,557],[711,561],[712,565],[712,569],[712,573],[713,577],[714,581],[714,585],[714,589],[714,593],[715,597],[715,601],[715,605],[714,609],[714,613],[713,617],[712,621],[711,625],[710,629],[709,633],[708,637],[707,641],[707,645],[706,649],[705,653],[704,657],[702,661],[701,665],[699,669],[697,673],[696,677],[694,681],[693,685],[692,689],[691,693],[689,697],[689,700],[150,700],[150,697],[150,693],[150,689],[150,685],[150,681],[150,677],[150,673],[150,669],[150,665],[150,661],[150,657],[150,653],[150,649],[150,645],[150,641],[151,637],[153,633],[156,629],[157,625],[157,621],[158,617],[157,613],[157,609],[157,605],[158,601],[159,597],[161,593],[163,589],[165,585],[167,581],[168,577],[169,573],[171,569],[173,565],[175,561],[176,557],[177,553],[178,549],[181,545],[183,541],[185,537],[188,533],[190,529],[193,525],[196,521],[198,517],[200,513],[204,509],[207,505],[211,501],[215,497],[216,493],[218,489],[220,485],[224,481],[231,477],[243,473],[253,469],[262,465],[271,461],[279,457],[290,453],[298,449],[305,445],[314,441],[321,437],[326,433],[332,429],[340,425],[351,421],[358,417],[363,413],[368,409],[373,405],[376,401],[377,397],[377,393],[377,389],[377,385],[376,381],[376,377],[376,373],[376,369],[375,365],[374,361],[375,357],[373,353],[368,349],[364,345],[361,341],[358,337],[357,333],[354,329],[351,325],[351,321],[349,317],[348,313],[346,309],[345,305],[340,301],[333,297],[339,293],[332,289],[327,285],[321,281],[319,277],[330,273],[327,269],[325,265],[325,261],[323,257],[326,253],[328,249],[327,245],[326,241],[325,237],[323,233],[321,229],[318,225],[314,221],[298,217],[295,213],[295,209],[296,205],[297,201],[301,197],[298,193],[299,189],[300,185],[309,181],[311,177],[318,173],[316,169],[308,165],[308,161],[307,157],[305,153],[302,149],[302,145],[303,141],[305,137],[307,133],[310,129],[312,125],[316,121],[333,117],[335,113],[336,109],[344,105],[350,101],[349,97],[359,93],[361,89],[362,85],[368,81],[377,77],[378,73],[395,69],[405,65],[418,61],[423,57],[430,49]];function U2(i,e){let t=[];for(let n=0;n<i.length;n++){let r=i[(n+i.length-1)%i.length],s=i[n],o=r[1]<=e,a=s[1]<=e;if(o!==a){let c=(e-r[1])/(s[1]-r[1]);t.push([r[0]+(s[0]-r[0])*c,e])}a&&t.push(s.slice())}return t}function O2(i,e=1.25){let t=i.map((o,a)=>{let c=i[(a+i.length-1)%i.length],l=i[(a+1)%i.length],u=Math.hypot(o[0]-c[0],o[1]-c[1]),h=Math.hypot(l[0]-o[0],l[1]-o[1]),f=Math.min(e,u*.35,h*.35);return{point:o,enter:o.map((d,m)=>d+(c[m]-d)*f/u),leave:o.map((d,m)=>d+(l[m]-d)*f/h)}}),n=[],r=o=>o.map(a=>Number(a.toFixed(3))).join(","),s=[`M${r(t[0].enter)}`];for(let{point:o,enter:a,leave:c}of t){s.push(`L${r(a)}Q${r(o)} ${r(c)}`),n.push(a);for(let l of[.25,.5,.75,1])n.push(o.map((u,h)=>(1-l)**2*a[h]+2*(1-l)*l*u+l**2*c[h]))}return{samples:n,path:s.join("")+"Z"}}var _m=O2(N2),Mm=U2(_m.samples,700),ur={left:150,top:37,width:662.9574468085107,height:663},{left:Em,top:Sm}=ur,ym=Mm.map(([i,e])=>[(i-Em)/ur.width,(e-Sm)/ur.height]),k2=`<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${_m.path}"/></svg>`,z2=`url("data:image/svg+xml,${encodeURIComponent(k2)}")`,Pf=Object.freeze({sourceWidth:1672,sourceHeight:941,sourceRect:ur,sourceContour:Mm,normalizedContour:ym,maskImage:z2,aspect:ur.width/ur.height,clipPath:`polygon(${ym.map(([i,e])=>`${(i*100).toFixed(6)}% ${(e*100).toFixed(6)}%`).join(",")})`,imageCss:{width:`${(1672/ur.width*100).toFixed(6)}%`,height:`${(941/ur.height*100).toFixed(6)}%`,left:`${(-Em/ur.width*100).toFixed(6)}%`,top:`${(-Sm/ur.height*100).toFixed(6)}%`}});function Ha(i){return i.reason||new DOMException("Portrait loading was cancelled.","AbortError")}function B2(i,e){return e?e.aborted?Promise.reject(Ha(e)):new Promise((t,n)=>{let r=()=>n(Ha(e));e.addEventListener("abort",r,{once:!0}),i.then(t,n).finally(()=>e.removeEventListener("abort",r))}):i}function H2(i){if(Al.has(i.href))return Al.get(i.href);let e=new Promise((t,n)=>{let r=document.createElement("script");r.async=!0,r.src=i.href,r.onload=()=>{r.remove();let s=globalThis.PortraitEmbeddedData;if(s?.version!==7||s.encoding!=="base64"||typeof s.data!="string"){n(new Error("Invalid embedded portrait asset."));return}try{let o=atob(s.data),a=new Uint8Array(o.length);for(let c=0;c<o.length;c++)a[c]=o.charCodeAt(c);globalThis.PortraitEmbeddedData===s&&delete globalThis.PortraitEmbeddedData,t(a.buffer)}catch(o){n(o)}},r.onerror=()=>{r.remove(),n(new Error("Embedded portrait asset unavailable."))},document.head.append(r)});return Al.set(i.href,e),e.catch(()=>Al.delete(i.href)),e}function wm(i,{textureUrl:e=""}={}){let t=new DataView(i);if(i.byteLength<40||t.getUint32(0,!1)!==1380208689)throw new Error("Invalid portrait asset.");let n=t.getUint32(4,!0),r=t.getUint32(8,!0);if(t.getUint32(36,!0)!==1||!n||n>=65536||r%3||i.byteLength!==40+n*13+r*2)throw new Error("Unsupported portrait asset layout.");let o=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),a=[0,1,2].map(d=>t.getFloat32(24+d*4,!0));if(o.some((d,m)=>!Number.isFinite(d)||!Number.isFinite(a[m])||a[m]<=d))throw new Error("Invalid portrait bounds.");let c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),h=new Uint16Array(r),f=40;for(let d=0;d<c.length;d++){let m=d%3;c[d]=o[m]+t.getUint16(f,!0)/65535*(a[m]-o[m]),f+=2}for(let d=0;d<u.length;d++)u[d]=t.getUint16(f,!0)/65535,f+=2;for(let d=0;d<l.length;d++)l[d]=t.getUint8(f++)/255;for(let d=0;d<r;d++)if(h[d]=t.getUint16(f,!0),f+=2,h[d]>=n)throw new Error("Invalid portrait triangle.");return{positions:c,colors:l,uvs:u,indices:h,textureUrl:e,bounds:{min:o,max:a},presentation:Pf,kind:"photo-depth-approximation"}}async function Tm({signal:i,baseUrl:e}={}){let t=new URL(e||"assets/face/",document.baseURI),n=new URL("portrait-depth.bin.gz?v=7",t),r=new URL("portrait-depth.bin?v=7",t),s=new URL("../roshan-portrait.webp",t).href;if(i?.aborted)throw Ha(i);if(t.protocol==="file:"){let u=new URL("portrait-data.js?v=7",t),h=await B2(H2(u),i);if(i?.aborted)throw Ha(i);return wm(h,{textureUrl:s})}let a=await fetch(typeof DecompressionStream=="function"?n:r,{signal:i,cache:"force-cache"});if(!a.ok)throw new Error(`Portrait asset unavailable (${a.status}).`);let c=await a.arrayBuffer(),l=new Uint8Array(c,0,Math.min(c.byteLength,2));if(l[0]===31&&l[1]===139&&(c=await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i?.aborted)throw Ha(i);return wm(c,{textureUrl:s})}function V2(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function G2(i){let e=i.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);return e?[Number(e[1])/255,Number(e[2])/255,Number(e[3])/255]:[.9,.91,.94]}function W2(i,e){return e.textTransform==="uppercase"?i.toUpperCase():e.textTransform==="lowercase"?i.toLowerCase():i}function q2(i,e){if(!i)return null;let t=i.getBoundingClientRect(),n=t.width,r=t.height;if(n<=0||r<=0||t.width<=0||t.height<=0)return null;let s=t.width/n,o=t.height/r,a=3,c=Math.min(1,4096/(n+a*2),4096/(r+a*2)),l=document.createElement("canvas");l.width=Math.max(1,Math.ceil((n+a*2)*c)),l.height=Math.max(1,Math.ceil((r+a*2)*c));let u=l.getContext("2d",{willReadFrequently:!0});if(!u)return null;u.scale(c,c),u.textBaseline="alphabetic";let h=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),f=document.createRange(),d;for(;d=h.nextNode();){let p=d.parentElement;if(!p||p.closest('[aria-hidden="true"], [data-particle-decoration], script, style'))continue;let b=getComputedStyle(p);if(b.display==="none")continue;u.font=`${b.fontStyle} ${b.fontWeight} ${b.fontSize} ${b.fontFamily}`,u.fillStyle=b.color;let x=u.measureText("Hg"),y=parseFloat(b.fontSize)||16,A=x.fontBoundingBoxAscent??x.actualBoundingBoxAscent??y*.8,S=x.fontBoundingBoxDescent??x.actualBoundingBoxDescent??y*.2;for(let w=0;w<d.length;){let M=d.textContent.codePointAt(w)>65535?2:1,_=d.textContent.slice(w,w+M);f.setStart(d,w),f.setEnd(d,w+M);let C=f.getBoundingClientRect();if(w+=M,!_.trim()||C.width<=0||C.height<=0)continue;let D=(C.left-t.left)/s,L=(C.top-t.top)/o,k=C.height/o,U=L+(k-A-S)*.5+A;u.fillText(W2(_,b),D+a,U+a)}}f.detach?.();let m=u.getImageData(0,0,l.width,l.height).data,v=[],g=Math.max(1,Math.round(c*1.7));for(let p=0;p<l.height;p+=g)for(let b=0;b<l.width;b+=g){let x=(p*l.width+b)*4;m[x+3]<80||v.push([(b+.5)/c-a,(p+.5)/c-a,m[x]/255,m[x+1]/255,m[x+2]/255])}return{group:e,width:n,height:r,candidates:v,color:G2(getComputedStyle(i).color)}}async function Am(i,{maxPoints:e=4e3}={}){await document.fonts?.ready;let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<721||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,n=Math.max(0,Math.min(t?1800:4e3,Math.floor(e))),r=Array.from({length:4},(v,g)=>q2(i[g],g)),s=r.reduce((v,g)=>v+(g?.candidates.length||0),0),o=r.map(v=>Math.sqrt(v?.candidates.length||0)),a=o.reduce((v,g)=>v+g,0),c=r.map(v=>({width:v?.width||1,height:v?.height||1,count:0})),l=[],u=Math.min(n,s),h=V2(2119695054);r.forEach((v,g)=>{if(!v?.candidates.length||!u)return;let p=o.slice(g).reduce((x,y)=>x+y,0),b=Math.min(v.candidates.length,p>0?Math.max(1,Math.round(u*o[g]/p)):0);for(let x=0;x<b;x++){let y=Math.min(v.candidates.length-1,Math.floor((x+h())*v.candidates.length/b));l.push({group:g,value:v.candidates[y]})}c[g].count=b,u-=b});let f=new Float32Array(l.length*3),d=new Float32Array(l.length*3),m=new Float32Array(l.length);return l.forEach(({group:v,value:g},p)=>{f.set([g[0],g[1],0],p*3),d.set(g.slice(2,5),p*3),m[p]=v}),{positions:f,colors:d,groupIds:m,groupBounds:c,count:l.length,colorSpace:"srgb",totalWeight:a}}var hr=class extends Pr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Of(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Jf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=rs.extractUrlBase(e);o=rs.resolveURL(l,this.path)}else o=rs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Da(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Lm){try{o[Xt.KHR_BINARY_GLTF]=new Qf(e)}catch(h){r&&r(h);return}s=JSON.parse(o[Xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new sd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Xt.KHR_MATERIALS_UNLIT:o[h]=new Nf;break;case Xt.KHR_DRACO_MESH_COMPRESSION:o[h]=new $f(s,this.dracoLoader);break;case Xt.KHR_TEXTURE_TRANSFORM:o[h]=new ed;break;case Xt.KHR_MESH_QUANTIZATION:o[h]=new td;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function X2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ff=class{constructor(e){this.parser=e,this.name=Xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new st(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Xn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Mi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ki(u),l.distance=h;break;case"spot":l=new Po(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Nr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Nf=class{constructor(){this.name=Xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){let r=[];e.color=new st(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Yt))}return Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Of=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},zf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Yt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(a[0],a[1],a[2],Xn),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Wf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(a[0],a[1],a[2],Xn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Yt)),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=Xt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=Xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=Xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Yf=class{constructor(e){this.parser=e,this.name=Xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Kf=class{constructor(e){this.parser=e,this.name=Xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zf=class{constructor(e){this.name=Xt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Jf=class{constructor(e){this.name=Xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==Hi.TRIANGLES&&l.mode!==Hi.TRIANGLE_STRIP&&l.mode!==Hi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let v=new gt,g=new I,p=new si,b=new I(1,1,1),x=new es(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,v.compose(g,p,b));for(let y in c)if(y==="_COLOR_0"){let A=c[y];x.instanceColor=new or(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);dn.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Lm="glTF",Va=12,Rm={JSON:1313821514,BIN:5130562},Qf=class{constructor(e){this.name=Xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Va,s=new DataView(e,Va),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Rm.JSON){let l=new Uint8Array(e,Va+o,a);this.content=n.decode(l)}else if(c===Rm.BIN){let l=Va+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$f=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=id[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=id[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=zo[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(d)},a,l,Xn,f)})})}},ed=class{constructor(){this.name=Xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},td=class{constructor(){this.name=Xt.KHR_MESH_QUANTIZATION}},Rl=class extends ts{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,b=1-g,x=p-f+h;for(let y=0;y!==a;y++){let A=o[v+y+a],S=o[v+y+c]*u,w=o[m+y+a],E=o[m+y]*u;s[y]=b*A+x*S+g*w+p*E}return s}},j2=new si,nd=class extends Rl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return j2.fromArray(s).normalize().toArray(s),s}},Hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cm={9728:qn,9729:Fn,9984:Zh,9985:ua,9986:co,9987:An},Pm={33071:Mr,33648:va,10497:bi},If={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},id={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Y2={CUBICSPLINE:void 0,LINEAR:Mo,STEP:_o},Lf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new On({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),i.DefaultMaterial}function ks(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Nr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Z2(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function J2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Q2(i){let e,t=i.extensions&&i.extensions[Xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Df(t.attributes):e=i.indices+":"+Df(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Df(i.targets[n]);return e}function Df(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function rd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var e_=new gt,sd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new X2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new tl(this.options.manager):this.textureLoader=new il(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Da(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return ks(s,a,r),Nr(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(rs.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=If[r.type],a=zo[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Ft(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=If[r.type],l=zo[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,v,g;if(d&&d!==h){let p=Math.floor(f/d),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(b);x||(v=new l(a,p*d,r.count*d/u),x=new Ma(v,d/u),t.cache.add(b,x)),g=new Ea(x,c,f%d/u,m)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),g=new Ft(v,c,m);if(r.sparse!==void 0){let p=If.SCALAR,b=zo[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,A=new b(o[1],x,r.sparse.count*p),S=new l(o[2],y,r.sparse.count*c);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,E=A.length;w<E;w++){let M=A[w];if(g.setX(M,S[w*c]),c>=2&&g.setY(M,S[w*c+1]),c>=3&&g.setZ(M,S[w*c+2]),c>=4&&g.setW(M,S[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=Cm[f.magFilter]||Fn,u.minFilter=Cm[f.minFilter]||An,u.wrapS=Pm[f.wrapS]||bi,u.wrapT=Pm[f.wrapT]||bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==qn&&u.minFilter!==Fn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new Bn(v);g.needsUpdate=!0,f(g)}),t.load(rs.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Nr(h,o),h.userData.mimeType=o.mimeType||$2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Is,ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Cs,ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return On}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Xt.KHR_MATERIALS_UNLIT]){let h=r[Xt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new st(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Yt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Dt);let u=s.alphaMode||Lf.OPAQUE;if(u===Lf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Lf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Gt&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ae(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Gt&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Gt){let h=s.emissiveFactor;a.emissive=new st().setRGB(h[0],h[1],h[2],Xn)}return s.emissiveTexture!==void 0&&o!==Gt&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Yt)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Nr(h,s),t.associations.set(h,{materials:e}),s.extensions&&ks(r,h,s),h})}createUniqueName(e){let t=un.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Im(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Q2(l),h=r[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Xt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=Im(new Rt,l,t),r[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?K2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],g=o[d],p,b=l[d];if(g.mode===Hi.TRIANGLES||g.mode===Hi.TRIANGLE_STRIP||g.mode===Hi.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Hc(v,b):new ke(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Hi.TRIANGLE_STRIP?p.geometry=bf(p.geometry,cl):g.mode===Hi.TRIANGLE_FAN&&(p.geometry=bf(p.geometry,Ua));else if(g.mode===Hi.LINES)p=new Ps(v,b);else if(g.mode===Hi.LINE_STRIP)p=new To(v,b);else if(g.mode===Hi.LINE_LOOP)p=new qc(v,b);else if(g.mode===Hi.POINTS)p=new wi(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&J2(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Nr(p,s),g.extensions&&ks(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&ks(r,h[0],s),h[0];let f=new xt;s.extensions&&ks(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(zi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ci(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Nr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new gt;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Vc(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],m=r.samplers[d.sampler],v=d.target,g=v.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,b=r.parameters!==void 0?r.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let b=0,x=f.length;b<x;b++){let y=f[b],A=d[b],S=m[b],w=v[b],E=g[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,A,S,w,E);if(M)for(let _=0;_<M.length;_++)p.push(M[_])}return new el(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,e_)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new Sa:l.length>1?u=new xt:l.length===1?u=l[0]:u=new dn,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Nr(u,s),s.extensions&&ks(n,u,s),s.matrix!==void 0){let h=new gt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new xt;n.name&&(s.name=r.createUniqueName(n.name)),Nr(s,n),n.extensions&&ks(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof ai||f instanceof Bn)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];cs[s.path]===cs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(cs[s.path]){case cs.weights:l=Ar;break;case cs.rotation:l=Rr;break;case cs.position:case cs.scale:l=Cr;break;default:n.itemSize===1?l=Ar:l=Cr;break}let u=r.interpolation!==void 0?Y2[r.interpolation]:Mo,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+cs[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=rd(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Rr?nd:Rl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function t_(i,e,t){let n=e.attributes,r=new xn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=rd(zo[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new I,c=new I;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=rd(zo[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new yi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Im(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=id[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Vt.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Vt.workingColorSpace}" not supported.`),Nr(i,e),t_(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Z2(i,e.targets,t):i})}var Dm=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?e:i,s,o=WebAssembly.instantiate(a(r),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function a(p){for(var b=new Uint8Array(p.length),x=0;x<p.length;++x){var y=p.charCodeAt(x);b[x]=y>96?y-97:y>64?y-39:y+4}for(var A=0,x=0;x<p.length;++x)b[A++]=b[x]<60?n[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,A)}function c(p,b,x,y,A,S){var w=s.exports.sbrk,E=x+3&-4,M=w(E*y),_=w(A.length),C=new Uint8Array(s.exports.memory.buffer);C.set(A,_);var D=p(M,x,y,_,A.length);if(D==0&&S&&S(M,E,y),b.set(C.subarray(M,M+x*y)),w(M-w(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(x){var y=x.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function m(p){for(var b="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(r))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),x=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(x),A=0;A<p;++A)h[A]=d(y);URL.revokeObjectURL(y)}function v(p,b,x,y,A){for(var S=h[0],w=1;w<h.length;++w)h[w].pending<S.pending&&(S=h[w]);return new Promise(function(E,M){var _=new Uint8Array(x),C=f++;S.pending+=p,S.requests[C]={resolve:E,reject:M},S.object.postMessage({id:C,count:p,size:b,source:_,mode:y,filter:A},[_.buffer])})}function g(p){o.then(function(){var b=p.data;try{var x=new Uint8Array(b.count*b.size);c(s.exports[b.mode],x,b.count,b.size,b.source,s.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,b,x,y,A){c(s.exports.meshopt_decodeVertexBuffer,p,b,x,y,s.exports[l[A]])},decodeIndexBuffer:function(p,b,x,y){c(s.exports.meshopt_decodeIndexBuffer,p,b,x,y)},decodeIndexSequence:function(p,b,x,y){c(s.exports.meshopt_decodeIndexSequence,p,b,x,y)},decodeGltfBuffer:function(p,b,x,y,A,S){c(s.exports[u[A]],p,b,x,y,s.exports[l[S]])},decodeGltfBufferAsync:function(p,b,x,y,A){return h.length>0?v(p,b,x,u[y],l[A]):o.then(function(){var S=new Uint8Array(p*b);return c(s.exports[u[y]],S,p,b,x,s.exports[l[A]]),S})}}})();var Ga=new I(1,0,0),Fm=new I(0,1,0),n_=i=>Math.min(1,Math.max(0,i)),i_=i=>{let e=n_(i);return e*e*e*(e*(6*e-15)+10)},ls=(i,e,t)=>[[i,t],[e,[t[0],[-t[1][0],t[1][1],t[1][2]],(t[2]||[]).map(([n,r,s])=>[n,n===Ga?r:-r,[-s[0],s[1],s[2]]])]]],r_=[[1,[[0,.5],[0,.6,.1],[[Ga,-.13,[0,.95,.65]]]]],[5,[[.06,.55],[0,-.03,.62]]],...ls(20,21,[[.16,.62],[.1,.02,.36]]),...ls(12,13,[[.1,.62],[.66,0,.04],[[Ga,.9,[.75,.375,1.3]],[Fm,.22,[.75,.375,1.3]]]]),...ls(14,15,[[.2,.72],[.62,0,-.04],[[Ga,.9,[.75,.375,-1.51]]]]),...ls(16,17,[[.2,.7],[.27,0,.02]]),...ls(18,19,[[.28,.78],[.25,0,-.02]]),...ls(10,11,[[.2,.68],[.27,.05,.1]]),...ls(2,3,[[.16,.7],[.5,.02,0],[[Fm,-.1,[.8,.7,.66]]]]),[28,[[.36,.95],[0,.3,.02]]],[7,[[.3,.85],[0,.34,-.02]]],[8,[[.24,.76],[0,.26,.14]]],[9,[[.28,.8],[0,.24,-.16]]],[4,[[.2,.7],[0,.3,-.36],[[Ga,.12,[0,1.05,-1.95]]]]],[6,[[.16,.66],[0,-.03,-.5]]],...ls(22,23,[[.26,.72],[.07,.02,-.24]])],s_=new I(0,Math.sin(.275),-Math.cos(.275)),Nm=[24,[.419,.961,.423]],o_=i=>-(4.6*Math.min(1,i/6)+.741*i)*Math.PI/180,Cl=30,a_=.7;function Um(){let i=Array.from({length:Cl},()=>new Et(0,0,0,1)),e=Array.from({length:Cl},()=>new I),t=new si,n=new si,r=new I,s=new I,o=(c,l,u)=>{n.setFromAxisAngle(c,l),r.set(...u),s.sub(r).applyQuaternion(n).add(r),t.premultiply(n)},a=c=>{i[c].set(t.x,t.y,t.z,t.w),e[c].copy(s)};return{turns:i,moves:e,pose(c,l){for(let[u,[[h,f],d,m=[]]]of r_){let v=c<=0?0:i_((c-h)/(f-h));if(t.identity(),s.set(0,0,0),v){for(let[g,p,b]of m)o(g,p*v,b);s.x+=d[0]*v,s.y+=d[1]*v,s.z+=d[2]*v}a(u)}t.identity(),s.set(0,0,0),l&&o(s_,o_(l),Nm[1]),a(Nm[0])}}}var Om=`
attribute vec2 _part; uniform vec4 uTurn[${Cl}]; uniform vec3 uMove[${Cl}];
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * ${a_.toFixed(1)}; return p; }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 moved(vec3 p) { int i = int(_part.x + 0.5); return turned(uTurn[i], p) + uMove[i]; }
`;var km=`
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
`,zm=`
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
`,Bm=`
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
`;var Hm=`
uniform vec4 uLayer; uniform vec3 uWet;
flat varying vec3 vCorner;   // (the same for a whole triangle)
float along(vec3 p) { return p.z + 0.32 * (p.y - 0.7) + 0.12 * abs(p.x); }   // (raked as the windscreen is, and swept back a little)
vec4 passed(vec3 p) { float s = along(p), w = 0.7 * fwidth(s) + 0.0004; return smoothstep(-w, w, vec4(s) - uLayer); }
bool layered() { return uLayer.x < 4.0 && uLayer.w > -4.0; }
vec3 facet(vec3 p) { vec3 f = normalize(cross(dFdx(p), dFdy(p))); return dot(f, cameraPosition - p) < 0.0 ? -f : f; }
`,od=`
  { vec3 f_ = facet(vSpot); if (layered()) {
    vec4 on_ = passed(vHome); float bare = on_.x * (1.0 - on_.z);
    // (each turned by a hair, and its own shade of the metal, so that one tells it from the next)
    vec3 own = fract(sin(vec3(dot(vCorner, vec3(127.1, 311.7, 74.7)), dot(vCorner, vec3(269.5, 183.3, 246.1)), dot(vCorner, vec3(113.5, 271.9, 124.6))) * 7.0 + dot(floor(f_ * 60.0 + 0.5), vec3(0.37, 0.71, 0.13))) * 43758.5453);
    normal = normalize(mix(normal, (viewMatrix * vec4(normalize(f_ + (own - 0.5) * 0.16), 0.0)).xyz, step(0.5, bare)));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.31, 0.33) * (0.55 + 0.9 * own.x), bare); metalnessFactor = mix(metalnessFactor, 0.72, bare); roughnessFactor = mix(roughnessFactor, 0.42, bare);
  } }`,Vm=i=>`
  { vec3 n_ = ${i}; if (layered()) {
    vec4 on_ = passed(vHome); float open_ = pow(max(0.0, 1.0 - vDark), 1.3), s_ = along(vHome);
    vec3 c = (viewMatrix * vec4(n_, 0.0)).xyz * 0.5 + 0.5; c = pow(c, vec3(1.45)); c = mix(vec3(dot(c, vec3(0.33))), c, 0.78) * 0.66 * mix(0.12, 1.0, open_);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, c, on_.y * (1.0 - on_.z) * step(0.9, diffuseColor.a));   // (not on the windows)
    // each coat has a thickness: its edge catches the light, and shades the one below
    float px = fwidth(s_); vec4 d = vec4(s_) - uLayer;
    vec4 lip = smoothstep(vec4(0.006 + px), vec4(0.0), abs(d - 0.004)) * step(-0.5 * px, d), under = exp(-max(-d, vec4(0.0)) / 0.02) * step(d, vec4(0.0));
    gl_FragColor.rgb *= 1.0 - 0.5 * max(max(under.x, under.y), max(under.z, under.w));
    gl_FragColor.rgb += vec3(0.5, 0.53, 0.58) * max(max(lip.x, lip.y), max(lip.z, lip.w)) * 0.34 * open_;
  } }`;var c_=[[8.6,.7],[6.6,.7],[5.4,.7],[4.2,.7],[3.1,.715],[2.45,.78],[2,.875],[1.6,.975],[1.1,1.05],[.72,1.11],[.42,1.245],[.15,1.385],[-.15,1.455],[-.6,1.475],[-1,1.455],[-1.4,1.385],[-1.8,1.275],[-2.2,1.19],[-2.7,1.13],[-3.4,1.06],[-4.3,.98]],l_=[[8.6,.8,.7],[6.6,.8,.7],[5.4,.8,.7],[4,.8,.71],[2.9,.81,.77],[2.2,.85,.9],[1.5,.93,.99],[.95,.98,1.035],[.45,1.03,1.075],[.1,1,1.085],[-.4,.94,1.08],[-1,.92,1.05],[-1.7,.93,1],[-2.4,.86,.95],[-3.2,.76,.9],[-4.3,.7,.84]];function Gm(i,e){let t=[];for(let u of[-.6,-.3,0,.3,.6])t.push({tear:-2,wide:1,at:c_.map(([h,f])=>{let d=Math.max(0,1-Math.abs(h)/2.6),m=u*u;return new I(u*(.92+.14*d),f-m*(.32*d),h)})});for(let u of[-1,1])t.push({tear:.28,wide:.9,at:l_.map(([h,f,d])=>new I(f*u,d,h))});let n=210,r=[],s=[],o=[],a=[];t.forEach((u,h)=>{let f=new Ls(u.at,!1,"centripetal"),d=new I,m=new I,v=r.length/3,g=0,p=new I;for(let b=0;b<=n;b++){f.getPoint(b/n,d),f.getTangent(b/n,m),b&&(g+=d.distanceTo(p)),p.copy(d);for(let x of[-1,1])r.push(d.x,d.y,d.z),s.push(m.x,m.y,m.z,x),o.push(g,h,Math.max(0,u.tear-d.z),u.wide);if(b){let x=v+b*2;a.push(x-2,x-1,x,x-1,x+1,x)}}});let c=new Rt;c.setAttribute("position",new pt(r,3)),c.setAttribute("along",new pt(s,4)),c.setAttribute("shape",new pt(o,4)),c.setIndex(a);let l=new ke(c,new yt({uniforms:{uAir:i,uFrom:{value:8.2},uClouds:{value:e}},transparent:!0,depthWrite:!1,blending:vn,side:Dt,vertexShader:`attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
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
      }`}));return l.frustumCulled=!1,l.renderOrder=4,l}var zs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),_t=(i,e,t)=>{let n=zs((t-i)/(e-i));return n*n*(3-2*n)},an=(i,e,t)=>i+(e-i)*t,Kt=(i,e,t)=>new I(i,e,t),Xm=(i,e,t,n,r,s)=>({at:Kt(i,e,t),to:Kt(i+Math.sin(n)*Math.cos(r)*s,e+Math.sin(r)*s,t+Math.cos(n)*Math.cos(r)*s)}),Ur={...Xm(.16483,.72141,5.80415,3.17323,-.03225,4),f:2.08608,cx:.49992,cy:.96024},Bs={...Xm(.06,1.1,-.62,-.06,-.03,1),f:.772,cx:.49636,cy:.94434},ad=.012,u_=[[.5625,.658,1.872,.0562,.0485,0],[.6925,.679,1.796,.0605,.0523,.123]],Pl={at:Kt(-.0085,1.084,.437),turn:.1305,lean:.22,w:.292,h:.157},cd=[[0,Ur.at,Ur.to,[1,0,0],[1,0,0]],[.03,Ur.at,Ur.to,[1,0,0],[1,0,0]],[.12,Kt(1,.8,5.75),Kt(.05,.62,1.55),[1,.12,.03],[1,0,.02]],[.17,Kt(1.75,.92,4.5),Kt(.16,.64,1.45),[1.04,.16,.05],[1.2,-.01,.05]],[.245,Kt(2.1,1.1,2.95),Kt(.55,.7,1.35),[.99,.18,.09],[1.2,-.02,.12]],[.315,Kt(2.22,1.13,2.83),Kt(.55,.7,1.29),[.99,.18,.09],[1.2,-.02,.12]],[.38,Kt(3.7,1.35,3.15),Kt(.05,.66,.35),[.95,.16,.05],[1.2,0,.05]],[.45,Kt(4.15,1.75,2.75),Kt(0,.72,.2),[.86,.16,.04],[1.12,0,.05]],[.56,Kt(4.6,1.6,.9),Kt(0,.68,0),[.86,.15,.04],[1.04,0,.05]],[.67,Kt(3.35,1.35,-4),Kt(0,.5,-.85),[1.03,.185,.04],[1.37,0,.1]],[.77,Kt(2.2,1.6,-5),Kt(0,.42,-1.5),[1.1,.18,.06],[1.56,.03,.135]],[.822,Kt(2.7,1.22,-2.5),Kt(.1,.95,-.1),[1,0,0],[1,0,0]],[.856,Kt(1.02,1.2,-1.28),Kt(.18,1.05,.2),[1,0,0],[1.1,0,0]],[.895,Kt(.36,1.2,-1.1),Kt(.08,1.07,.35),[1,0,0],[1.06,0,0]],[.94,Kt(.12,1.15,-.84),Kt(.02,1.07,.4),[1,0,0],[1,0,0]],[.984,Bs.at,Bs.to,[1,0,0],[1,0,0]],[1,Bs.at,Bs.to,[1,0,0],[1,0,0]]],jm=[[.185,.365,.209],[.4,.6,.139],[.655,.785,.165,[.738,.755]]],Il=[.212,.24],Wm=[...jm,[.976,.9935,.044]];function Ll(i){let e=cd.length,t=cd.map(s=>s[0]),n=cd.map(s=>Array.isArray(s[i])?Kt(...s[i]):s[i]),r=n.map((s,o)=>{if(o<2||o>=e-2)return Kt(0,0,0);let a=t[o]-t[o-1],c=t[o+1]-t[o],l=n[o].clone().sub(n[o-1]).divideScalar(a),u=n[o+1].clone().sub(n[o]).divideScalar(c);return l.multiplyScalar(c/(a+c)).add(u.multiplyScalar(a/(a+c)))});return(s,o)=>{let a=0;for(;a<e-2&&s>t[a+1];)a++;let c=t[a+1]-t[a],l=zs((s-t[a])/c),u=l*l,h=u*l;return o.set(0,0,0).addScaledVector(n[a],2*h-3*u+1).addScaledVector(r[a],(h-2*u+l)*c).addScaledVector(n[a+1],3*u-2*h).addScaledVector(r[a+1],(h-u)*c)}}var h_=Ll(1),f_=Ll(2),d_=Ll(3),p_=Ll(4),Ym=`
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
}`,ud=`
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`,m_=`
uniform vec4 uBeam; uniform vec2 uFlank; uniform float uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot; uniform float uOpen, uTail; uniform vec2 uOn;
// How far the light has come: from the car's nose, where it waits, to its tail. (uBeam: where the
// bar of light overhead is, its power, how far the long lights behind it are on, and how far back
// the car is out of the dark.)
float arrived() { return smoothstep(uBeam.w - 0.75, uBeam.w + 0.35, vSpot.z); }
${Ym}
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
${ud}
${Hm}`,g_=`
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
`,v_={body:"gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();",cabin:`gl_FragColor.rgb = cabined(gl_FragColor.rgb);
      #ifdef STANDARD
        gl_FragColor.rgb += vec3(0.05, 0.055, 0.066) * smoothstep(1.17, 1.27, vSpot.y) * smoothstep(-0.75, 0.25, vSpot.z)
          * (0.3 + 0.7 * max(0.0, -inverseTransformDirection(normal, viewMatrix).y));
      #endif
      gl_FragColor.rgb *= arrived();`,light:"gl_FragColor.rgb *= reach() * arrived();",strip:`{ vec3 side = normalize(cross(dFdx(vSpot), dFdy(vSpot))); float face = abs(dot(side, normalize(vSpot - cameraPosition)));
        gl_FragColor.rgb = (gl_FragColor.rgb * mix(0.6, 1.0, face) + vec3(0.0, 0.06, 0.05) * pow(face, 6.0)) * reach() * arrived(); }`,lamp:"",screen:`{ float off = abs(vMapUv.x - 0.5), head = smoothstep(uOn.x * 0.62, uOn.x * 0.62 - 0.12, off), line = smoothstep(0.022, 0.006, abs(vMapUv.y - 0.291));
        gl_FragColor.rgb *= max(uOn.y, head * line * min(1.0, uOn.x * 8.0)); }
      gl_FragColor.rgb *= reach() * arrived();`,tail:`{ vec3 blade = normalize(cross(dFdx(vSpot), dFdy(vSpot))), look = normalize(vSpot - cameraPosition);
        float face = abs(dot(blade, look)), lit = mix(0.42, 1.2, pow(face, 2.5)) * (0.72 + 0.5 * pow(abs(look.z), 2.0));
        gl_FragColor.rgb = (vec3(0.045, 0.004, 0.004) * (0.4 + face) + vec3(1.0, 0.03 + 0.06 * face * face, 0.03) * uTail * lit) * arrived(); }`,logo:`if (abs(vSpot.z) < 1.0) gl_FragColor.rgb = cabined(gl_FragColor.rgb); else gl_FragColor.rgb = graded(gl_FragColor.rgb);
      float blue = clamp((gl_FragColor.b - gl_FragColor.r) * 2.5, 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`},x_=Lt.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","studio(worldNormal, 1.0)").replace("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","studio(reflectVec, roughness)"),b_=new Set(["body","paint","tail","logo","lamp"]);function ld(i,e,t="body"){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;`+Om).replace("#include <project_vertex>",`vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vHome; varying float vDark, vSeat;`+m_+(t==="paint"?km:"")).replace("#include <envmap_physical_pars_fragment>",x_).replace("#include <normal_fragment_maps>",t==="weave"?g_:"#include <normal_fragment_maps>"+(t==="paint"?od+zm:t==="body"&&i.isMeshStandardMaterial?od:"")).replace("#include <map_fragment>",t==="light"||t==="screen"?Lt.map_fragment.replace("vMapUv )","vMapUv, -0.8 )"):t==="sign"?`vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));`:"#include <map_fragment>").replace("#include <opaque_fragment>",(t==="paint"?Bm:t==="body"&&i.isMeshStandardMaterial?`{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`:t==="weave"?"outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);":t==="cabin"&&i.isMeshStandardMaterial?"outgoingLight *= mix(1.0, hollow(), 0.3);":"")+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      { ${v_[{paint:"body",weave:"cabin",sign:"cabin"}[t]||t]}
        ${b_.has(t)?Vm(t==="paint"?"coatN":i.isMeshStandardMaterial?"inverseTransformDirection(normal, viewMatrix)":"facet(vSpot)"):""}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`)},i.customProgramCacheKey=()=>`drive-${t}`,i}var y_=[[.7,11,2.6,5,0,9],[.35,9,-3.4,4.6,0,5],[9,.3,7,1.5,0,4.5,13290186],[5,.35,0,2.6,-7,5],[5,12,0,6,1,.5],[7,2.4,0,3.4,8,.32],[2.4,.22,2.2,2.2,7,3,13290186]],w_=[[7,1.1,0,3.4,2.2,3.2],[.35,5,-4.2,2.4,1.5,6],[.35,5,4.2,2.4,1.5,6],[6,5,0,4,-2.5,.8],[8,1.2,0,.7,-5,1]];function qm(i,e,t,n=0){let r=new hn;r.background=new st(n,n,n);for(let[a,c,l,u,h,f,d=15263976]of e){let m=new ke(new Bt(a,c),new Gt({color:new st(d).multiplyScalar(f),side:Dt}));m.position.set(l,u,h),m.lookAt(0,0,0),r.add(m)}let s=new li(i),o=s.fromScene(r,t).texture;return s.dispose(),r.traverse(a=>{a.geometry?.dispose(),a.material?.dispose()}),o}function Km({canvas:i,state:e,model:t,display:n,low:r=!1,onFrame:s,onError:o,settle:a=()=>Promise.resolve()}){let c=new ui({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.debug.checkShaderErrors=!1,c.setClearColor(0,0),c.toneMapping=Ei;let l=new hn,u=new Zt(40,1,.03,30),h=!1,f=!1,d=0,m=e.progress,v=0,g=!1,p=!0,b=1,x=1,y=1,A=0,S=!0,w=!0,E=(N,Y,ie=0,fe={})=>new On({color:N,roughness:Y,metalness:ie,...fe}),M=(N,Y)=>new Gt({color:new st(N).multiplyScalar(Y),toneMapped:!1}),_={uBeam:{value:new Et(3,1,9,1.8)},uFlank:{value:new ae(7,0)},uFrame:{value:0},uEven:{value:0},uWindow:{value:new Et(0,0,1,1)},uFoot:{value:new ae(-1e5,1)},uTint:{value:new I(1,1,1)},uFlake:{value:.008},uLayer:{value:new Et(9,9,9,9)},uWet:{value:new I(9,9,0)},uBar:{value:new ae(0,0)},uOpen:{value:0},uTail:{value:0},uTurn:{value:null},uMove:{value:null},uOn:{value:new ae(0,0)},uAir:{value:new Et(9,9,0,0)}},C=Um();C.pose(0,0),_.uTurn.value=C.turns,_.uMove.value=C.moves;let D=[],L=0,k=0,U=0,B=0,J=N=>50+70*_t(.698,.742,N),X=N=>(50*_t(.665,.698,N)+J(N)-50)*(1-_t(.87,.95,N)),se={carbon:E(526344,.28,.3,{side:Dt}),trim:E(460551,.5,.1,{side:Dt}),metal:E(9671571,.26,1,{side:Dt}),rim:E(2302756,.3,.85,{side:Dt}),tyre:E(328965,.85,0,{side:Dt}),caliper:E(7999247,.4,.2),glass:E(460551,.28,.2,{transparent:!0,opacity:.32,depthWrite:!1,side:Dt}),brow:E(723982,.22,.2),lens:E(393730,.12,.1,{transparent:!0,opacity:.42,depthWrite:!1}),plastic:E(855310,.46,.1),alloy:E(7829884,.42,.95),under:E(1118739,.55,.6)},$=(N,Y)=>{for(let ie of Object.values(Y))ld(ie,_,N),ie.side=Dt;return Y};$("body",se),Object.assign(se,$("paint",{paint:E(789516,.2,.55)}),$("tail",{tail:M(16777215,1)})),se.halo=M(15004671,1),$("lamp",{halo:se.halo});let me=$("cabin",{cabin:E(855309,.6),leather:E(921102,.52),soft:E(657930,.8),gloss:E(657930,.36),steel:E(8158332,.3,1),mirror:E(1052690,.35,.6),stitch:E(8002588,.7,0,{transparent:!0,depthWrite:!1})});Object.assign(me,$("weave",{weave:E(1184275,.32,.35)}),$("sign",{symbols:new Gt({color:11842740,toneMapped:!1,transparent:!0,depthWrite:!1})})),Object.assign(se,me,$("light",{needle:M(14689818,1)}),$("strip",{strip:M(16722460,1)}));let Ye=new ki(15332095,0,3,2);Ye.position.set(0,.55,2.7);let Qe=[[16738908,.022,.42,-.012,.99,.2],[13902113,.05,.9,-.05,.5,.1]];for(let N of[-.5,-.28,.42])Qe.push([14688026,.012,.42,N,.88,.24]);for(let[N,Y,ie,fe,q,re]of Qe){let Z=new ki(N,Y,ie,2);Z.position.set(fe,q,re),l.add(Z)}l.add(Ye);let Q=Kt(0,0,0),ue=Kt(0,0,0),Fe=Kt(1,0,0);function ye(N){let Y=e.source,ie=e.target,fe=x>b;h_(N,Q),f_(N,ue);let q=_t(.06,fe?.24:.2,N)*(1-_t(.775,.84,N)),re=_t(.17,.245,N)*(1-_t(.315,.4,N)),Z=1+(fe?.42:.12)*q*(1-re);(fe?p_:d_)(N,Fe),Fe.z+=b<600&&fe?.11*zs((2-x/b)/.3,0,1.5):x<500?.07:0;let ze=(fe?b*1.02:Math.min(x*1.3,b*.8))*Fe.x,Ce=_t(.03,fe?.24:.2,N),Ee=_t(.962,.984,N),De=(Je,qe,at)=>an(an(Je,qe,Ce),at,Ee);return[Q.x*Z,Q.y*(1+.12*(fe?q*(1-re):0)),Q.z*Z,ue.x,ue.y,ue.z,De(Math.log(Ur.f*Y.width),Math.log(ze),Math.log(Bs.f*ie.width)),De(Y.x+Ur.cx*Y.width,b*(.5+Fe.y),ie.x+Bs.cx*ie.width),De(Y.y+Ur.cy*Y.width,x*(.5+Fe.z),ie.y+Bs.cy*ie.width)]}let He=960,Te=[],we=null,et=1;function ee(){let N=Array.from({length:He+1},(z,j)=>ye(j/He)),Y=(z,j)=>z.map((G,ve)=>{let le=Math.min(j,ve,z.length-1-ve),Ze=0,je=new Array(z[0].length).fill(0);for(let ft=-le;ft<=le;ft++){let Tt=Math.cos(ft/(le+1)*Math.PI/2)**2;Ze+=Tt;let nt=z[ve+ft];for(let Mt=0;Mt<je.length;Mt++)je[Mt]+=nt[Mt]*Tt}return je.map(ft=>ft/Ze)}),ie=Y(N,26),fe=Kt(0,0,0),q=[0],re=null;we={soft:ie};for(let z=0;z<=He;z+=4){F(z/He),u.matrixWorldInverse.copy(u.matrixWorld).invert();let j=Te.map(G=>(fe.copy(G).applyMatrix4(u.matrixWorldInverse),fe.z>-.12?null:(fe.applyMatrix4(u.projectionMatrix),Math.abs(fe.x)<1&&Math.abs(fe.y)<1?[fe.x,fe.y*x/b]:null)));if(re){let G=j.map((ve,le)=>ve&&re[le]?Math.hypot(ve[0]-re[le][0],ve[1]-re[le][1]):-1).filter(ve=>ve>=0).sort((ve,le)=>ve-le);q.push(G.length?G[G.length>>1]:0)}re=j}let Z=Y(q.map(z=>[z]),5).map(z=>z[0]),ze=Math.max(...Z),Ce=Z.length-1,Ee=[0],De=Z.map(z=>Math.max(z,ze*.004)**.92),Je=De.reduce((z,j)=>z+j),qe=Wm.reduce((z,j)=>z+j[2],0);for(let[z,j,G]of Wm){let ve=De.map((Ze,je)=>_t(z,an(z,j,.35),je/Ce)*(1-_t(an(z,j,.65),j,je/Ce))),le=ve.reduce((Ze,je)=>Ze+je);ve.forEach((Ze,je)=>{De[je]+=Ze/le*Je*G/(1-qe)})}for(let z=1;z<=Ce;z++)Ee.push(Ee[z-1]+De[z]);let at=z=>_t(-.02,.08,z)*(1-.6*_t(.9,1.03,z)),Be=800,ot=[0];for(let z=1;z<=Be;z++)ot.push(ot[z-1]+at((z-.5)/Be));let R=[];for(let z=0,j=0;z<=Be;z++){let G=ot[z]/ot[Be]*Ee[Ce];for(;j<Ce-1&&Ee[j+1]<G;)j++;R.push([(j+zs((G-Ee[j])/(Ee[j+1]-Ee[j])))/Ce])}let H=Y(R,8).map(z=>z[0]);we={soft:ie,when:H}}function de(N){let Y=zs(N)*(we.when.length-1),ie=Math.min(we.when.length-2,Math.floor(Y));return an(we.when[ie],we.when[ie+1],Y-ie)}function F(N){let Y=zs(N)*He,ie=Math.min(He-1,Math.floor(Y)),fe=Y-ie,q=we.soft[ie],re=we.soft[ie+1],Z=q.map((Ee,De)=>Ee+(re[De]-Ee)*fe);u.position.set(Z[0],Z[1],Z[2]),u.lookAt(Z[3],Z[4],Z[5]),u.updateMatrixWorld(!0),et=Math.exp(Z[6]);let ze=u.near,Ce=ze/et;u.projectionMatrix.makePerspective(-Z[7]*Ce,(b-Z[7])*Ce,Z[8]*Ce,-(x-Z[8])*Ce,ze,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}function Ne(N){let Y=x>b?1:.6*zs((1.85-b/x)/.5),ie=[-3.9,an(.52,.35,Y),an(.95,1,Y),an(1.33,1.35,Y),an(1.72,1.75,Y)],fe=re=>N<.28?an(3.1,ie[re],_t(Il[0]+.009*re,Il[1]+.0085*re,N)):an(ie[re],-3.9,_t(.316+.004*re,.348+.005*re,N));N<.18?_.uLayer.value.set(9,9,9,9):N>.37?_.uLayer.value.set(-9,-9,-9,-9):_.uLayer.value.set(fe(0),fe(1),fe(2),fe(3)),_.uWet.value.set(fe(4),an(3.6,-3.9,_t(.358,.392,N)),N>.2&&N<.392?1:0),k=_t(.205,.235,N)*(1-_t(.33,.365,N));let q=U%4.6/3.1;_.uBar.value.set(an(3.1,-1.3,q),q<1?1.1*k*_t(0,.12,q)*(1-_t(.85,1,q)):0)}function Me(N){let Y=_t(.78,.87,N);l.environmentIntensity=an(an(.6,3.6,_t(.04,.2,N)),1.1,Y),_.uEven.value=1-_t(.06,.2,N),l.environmentRotation.y=se.glass.envMapRotation.y=an(-.5,.45,_t(0,.82,N)),se.glass.opacity=an(.34,0,_t(.79,.832,N)),se.glass.visible=se.glass.opacity>.01,se.glass.envMapIntensity=.45*l.environmentIntensity,Ye.intensity=.7*(1-Y);let ie=_t(.15,.85,N);_.uTint.value.set(an(.95,1,ie),1,an(.94,1,ie)),_.uBeam.value.set(an(3,-6,_t(.02,.21,N)),1-_t(.785,.845,N),an(9,-9,_t(.045,.27,N)),an(1.75,-3.4,_t(.03,.19,N))),_.uFlank.value.set(an(6,-8,_t(.13,.36,N)),_t(.12,.17,N)*(1-_t(.775,.825,N))),Ne(N);let fe=_t(.375,.5,N)*(1-_t(.52,.64,N));_.uOpen.value=fe,C.pose(an(0,1,_t(.365,.49,N))*(N<.52?1:1-_t(.525,.645,N)),X(N)),_.uTail.value=_t(.6,.665,N)*(1-_t(.785,.83,N)),_.uOn.value.set(_t(.89,.965,N),_t(.968,.987,N)),L=_t(.665,.7,N)*(1-_t(.765,.8,N)),_.uAir.value.set(an(8.4,-5,_t(.625,.705,N)),an(9.2,-5,_t(.755,.81,N)),B,(J(N)-50)/70),oe.material.uniforms.uFrom.value=x>b?8.2:4.4,oe.visible=N>.625&&N<.81,_.uFrame.value=Math.max(1-_t(.035,.11,N),_t(.955,.98,N));let q=e.sourceFrame;N>=.5?_.uWindow.value.set(-1e5,-1e5,2e5,2e5):q&&_.uWindow.value.set(q.x*y,(x-q.y-q.height)*y,q.width*y,q.height*y),N<.5?_.uFoot.value.set(-1e5,1):_.uFoot.value.set((x-e.target.y-e.target.height)*y,e.target.height*y);for(let Z of Re){let ze=Z.position.distanceTo(u.position),Ce=(u.position.z-Z.position.z)/ze,Ee=Z.material.uniforms.uGlow;Ee.value=_t(Z.position.x*u.position.x<0?.55:.1,.95,Ce)*(1-_t(.02,.3,fe)),Z.visible=Ee.value>.004}for(let Z of rt){let ze=Z.position.distanceTo(u.position),Ce=(Z.position.z-u.position.z)/ze,Ee=Z.material.uniforms.uGlow;Ee.value=_.uTail.value*_t(Z.position.x*u.position.x<0?.6:.15,.95,Ce),Z.visible=Ee.value>.004}let re=K.material.uniforms;re.uLight.value=_t(.04,.2,N),re.uClear.value=1-_t(.785,.82,N),re.uSound.value=L,re.uTime.value=U,re.uTail.value=_.uTail.value,K.visible=N<.82,ce.material.uniforms.uLight.value=_t(.79,.875,N),ce.visible=N>.79}let Ue=(()=>{let N=[],Y=[],ie=[],fe=[],re=[[-.0062,.36,.62,1],[-.0034,.82,.94,1],[0,1,1,1],[.0034,.82,.94,1],[.0062,.36,.62,1]];for(let Ee of[-1,1])for(let[De,Je,qe,at,Be,ot]of u_){let R=N.length/3,H=Math.atan(ot);for(let z=0;z<=96;z++){let j=z/96*Math.PI*2,G=Math.cos(j-H),ve=G>.05?Be/G:9,le=Math.max(.007-Math.abs(at-ve),0)/.007,Ze=Math.min(at,ve)-le*le*.007/4;for(let[je,...ft]of re)N.push(Ee*(De+Math.sin(j)*(Ze+je)),Je-Math.cos(j)*(Ze+je),qe+.0016),Y.push(...ft),ie.push(Ee>0?20:21,0)}for(let z=0;z<96;z++)for(let j=0;j<4;j++){let G=R+z*5+j;N[G*3+1]<.701+.157*(Math.abs(N[G*3])-.547)&&fe.push(G,G+1,G+5,G+1,G+6,G+5)}}let Z=new Rt;Z.setAttribute("position",new pt(N,3)),Z.setAttribute("color",new pt(Y,3)),Z.setAttribute("_part",new pt(ie,2)),Z.setIndex(fe);let ze=new Gt({vertexColors:!0,toneMapped:!1});$("lamp",{m:ze});let Ce=new ke(Z,ze);return l.add(Ce),Ce})(),Re=[-1,1].map(N=>{let Y=new ke(new Bt(2.3,1.5),new yt({uniforms:{..._,uGlow:{value:1},uSide:{value:N}},depthWrite:!1,depthTest:!1,transparent:!0,blending:vn,side:Dt,vertexShader:"varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${ud}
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
        }`}));return Y.position.set(N*.63,.67,1.84),Y.renderOrder=3,l.add(Y),Y});{let N=document.createElement("canvas");N.width=1040,N.height=224;let Y=N.getContext("2d");Y.fillStyle="#08090b",Y.fillRect(0,0,1040,224),Y.strokeStyle="#8d9198",Y.lineWidth=6,Y.beginPath(),Y.roundRect(12,12,1016,200,20),Y.stroke(),Y.fillStyle="#e9ebee",Y.font="600 138px 'Space Grotesk', 'Inter', sans-serif",Y.textAlign="center",Y.textBaseline="middle";let ie="ROSHAN",fe=22,q=[...ie].map(Ee=>Y.measureText(Ee).width+fe),re=520-(q.reduce((Ee,De)=>Ee+De)-fe)/2;[...ie].forEach((Ee,De)=>{Y.fillText(Ee,re+(q[De]-fe)/2,120),re+=q[De]});let Z=new ti(N);Z.colorSpace=Yt,Z.anisotropy=8;let ze=new Bt(.52,.112).rotateY(Math.PI).rotateX(.27).translate(0,.838,-2.424);ze.setAttribute("_part",new pt(new Array(ze.attributes.position.count).fill(0).flatMap(()=>[4,0]),2));let Ce=new ke(ze,ld(E(16777215,.35,0,{map:Z}),_,"body"));l.add(Ce)}let rt=[-1,1].map(N=>{let Y=new ke(new Bt(1.7,.9),new yt({uniforms:{uGlow:{value:0},uSide:{value:N}},depthWrite:!1,depthTest:!1,transparent:!0,blending:vn,side:Dt,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`}));return Y.position.set(N*.6,.865,-2.36),Y.renderOrder=3,l.add(Y),Y}),Ie=new Zt,P=new $t(4,4,{generateMipmaps:!0,minFilter:An,colorSpace:Yt});P.isXRRenderTarget=!0;let T=(()=>{let Y=new Uint8Array(262144),ie=(ze,Ce)=>{let Ee=(De,Je)=>{let qe=Math.sin(De%ze*127.1+Je%ze*311.7+Ce)*43758.5453;return qe-Math.floor(qe)};return(De,Je)=>{let qe=De*ze/256,at=Je*ze/256,Be=Math.floor(qe),ot=Math.floor(at),R=_t(0,1,qe-Be),H=_t(0,1,at-ot);return an(an(Ee(Be,ot),Ee(Be+1,ot),R),an(Ee(Be,ot+1),Ee(Be+1,ot+1),R),H)}},fe=ie(14,1),q=ie(38,2),re=ie(32,3);for(let ze=0,Ce=0;ze<256;ze++)for(let Ee=0;Ee<256;Ee++,Ce+=4)Y[Ce]=255*_t(.22,.72,.65*fe(Ee,ze)+.35*q(Ee,ze)),Y[Ce+1]=255*re(Ee,ze),Y[Ce+3]=255;let Z=new $r(Y,256,256);return Z.wrapS=Z.wrapT=bi,Z.magFilter=Fn,Z.minFilter=An,Z.generateMipmaps=!0,Z.needsUpdate=!0,Z})(),K=(()=>{let N=new ke(new Bt(40,40),new yt({uniforms:{..._,uLight:{value:0},uPool:{value:P.texture},uClouds:{value:T},uSize:{value:new ae(1,1)},uFocal:{value:1},uClear:{value:1},uSound:{value:0},uTime:{value:0},uTail:{value:0}},depthWrite:!1,transparent:!0,blending:vn,vertexShader:"varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${ud}
        ${Ym}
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
          float near = smoothstep(0.40, 0.24, ${(Ur.at.y-ad).toFixed(5)} / max(0.1, ${Ur.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`}));return N.rotation.x=-Math.PI/2,N.position.y=ad,N.renderOrder=-1,l.add(N),N})(),oe=Gm(_.uAir,T);l.add(oe);function he(N){if(!K.visible)return;let ie=u.matrixWorld.elements,fe=Ie.matrix.elements;for(let Ee=0;Ee<4;Ee++)for(let De=0;De<4;De++)fe[Ee*4+De]=ie[Ee*4+De]*(De===1?-1:1)*(Ee===0?-1:1);fe[13]+=2*ad,Ie.matrixAutoUpdate=!1,Ie.matrixWorldNeedsUpdate=!0,Ie.near=u.near,Ie.far=u.far,Ie.projectionMatrix.copy(u.projectionMatrix),Ie.projectionMatrix.elements[8]*=-1,Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert();let q=.5,re=Math.max(4,Math.round(b*y*q)),Z=Math.max(4,Math.round(x*y*q));(P.width!==re||P.height!==Z)&&P.setSize(re,Z),K.material.uniforms.uSize.value.set(b*y,x*y),K.material.uniforms.uFocal.value=et*y*q;let ze=_.uFrame.value,Ce=[K,ce,...D].filter(Ee=>Ee.visible);_.uFrame.value=0;for(let Ee of Ce)Ee.visible=!1;c.setRenderTarget(P),c.clear(),c.render(l,Ie),c.setRenderTarget(null),_.uFrame.value=ze;for(let Ee of Ce)Ee.visible=!0}let ce=(()=>{let N=new ke(new Bt(60,14),new yt({uniforms:{uLight:{value:0}},depthWrite:!1,transparent:!0,blending:vn,vertexShader:"varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`}));return N.rotation.y=Math.PI,N.position.set(0,6,9),N.renderOrder=-2,l.add(N),N})(),Ge=new xt;function Pe(){let{w:N,h:Y}=Pl,ie=(ze,Ce,Ee,De)=>{let Je=new Ro,qe=ze/2,at=Ce/2,Be=Ee;return Je.moveTo(-qe+Be,-at),Je.lineTo(qe-Be,-at),Je.absarc(qe-Be,-at+Be,Be,-Math.PI/2,0),Je.lineTo(qe,at-Be),Je.absarc(qe-Be,at-Be,Be,0,Math.PI/2),Je.lineTo(-qe+Be,at),Je.absarc(-qe+Be,at-Be,Be,Math.PI/2,Math.PI),Je.lineTo(-qe,-at+Be),Je.absarc(-qe+Be,-at+Be,Be,Math.PI,Math.PI*1.5),De?new Jc(Je,{depth:De,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3,curveSegments:10}):new Qc(Je,10)},fe=(ze,Ce,Ee)=>{let De=new ke(ze,Ce);return De.position.z=Ee,Ge.add(De),De},q=$("cabin",{rim:E(6184542,.4,1),glass:E(131586,.3)});fe(ie(N+.022,Y+.022,.011,.012),q.rim,-.014),fe(ie(N+.018,Y+.018,.0095),q.glass,4e-4),fe(ie(.27,.05,.004,.006),se.gloss,-.02).position.y=-Y/2-.022;let re=new ti(n);re.colorSpace=Yt,re.anisotropy=4;let Z=$("screen",{picture:new Gt({map:re,toneMapped:!1})});fe(new Bt(N,Y),Z.picture,.0012).name="picture",Ge.position.copy(Pl.at),Ge.rotation.set(-Pl.lean,Math.PI-Pl.turn,0,"YXZ"),l.add(Ge)}let Ve=!1,Le=()=>Math.min(devicePixelRatio||1,r?S?Math.max(1.75,Math.min(2.25,Math.sqrt(24e5/(b*x)))):1.75:2);function pe(){let N=devicePixelRatio||1;return A?Math.min(N,r?1.75:2)*.7:w&&S?Math.max(Le(),Math.min(N,3,Math.sqrt(4e6/(b*x)))):Le()}function xe(){Ve=!1,we=null,b=Math.max(1,e.viewport.width),x=Math.max(1,e.viewport.height),y=pe(),c.setPixelRatio(y),c.setSize(b,x,!1),p=!0,_e()}function dt(N){we||ee();let Y=de(N);w=Y>(w?.83:.86)||Y<(w?.07:.05),Math.abs(pe()-y)>.01&&(y=pe(),c.setPixelRatio(y),p=!0)}function ct(N){if(!we.rest){let Y=we.soft[He],ie=He;for(;ie>.95*He&&we.soft[ie-1].every((fe,q)=>Math.abs(fe-Y[q])<(q>6?.01:1e-5));)ie--;we.rest=Math.max(ie/He,.992)}return de(N)>=we.rest}function Xe(N,Y,ie){if(!e.source||!e.target)return;we||ee();let fe=Y??de(N);F(fe),ie?.(u),Me(fe),he(fe),c.render(l,u);let q=c.getContext();q.colorMask(!1,!1,!1,!0),q.clearColor(0,0,0,0),q.clear(q.COLOR_BUFFER_BIT),q.colorMask(!0,!0,!0,!0),c.state.reset(),c.setClearColor(0,0)}let wt=0,mt=0,bt=0,V=0,Oe="",te=!1,ge=-1e9,Ke=0;function We(){if(te)return;te=!0;let N=[],Y=0,ie=fe=>{if(d||!f||h){te=!1;return}if(Y&&N.push(fe-Y),Y=fe,N.length<9){requestAnimationFrame(ie);return}let q=Oe;te=!1,Oe="",N.sort((re,Z)=>re-Z)[4]<26?(S=!1,q!=="close"&&(A=1),xe()):ge=fe,vt()&&_e()};requestAnimationFrame(ie)}let vt=()=>L>.004||k>.004;function Se(N){if(d=0,!f||!g||h)return;let Y=v,ie=Y?N-Y:16,fe=Math.min(64,ie||16);v=N,A||(mt++,bt+=ie,ie>30&&wt++,bt>700&&mt>5&&(wt>mt/2&&(Oe||(Oe=y>Math.min(devicePixelRatio||1,r?1.75:2)+.01?"close":"all")),mt=wt=bt=0));let q=e.progress,re=15,Z=fe/1e3,ze=m-q,Ce=Math.exp(-re*Z),Ee=(V+re*ze)*Z,De=q+(ze+Ee)*Ce;V=(V-re*Ee)*Ce,(Math.abs(ze)>.5||(De-q)*ze<=0||Math.abs(De-q)<4e-4&&Math.abs(V)<.02)&&(De=q,V=0);let Je=De!==m;m=De,dt(m);let qe=vt();qe&&(U+=fe/1e3,B+=fe/1e3*J(de(m))/34),(Je||p||qe)&&((p||qe||!ct(m)||!ct(Ke))&&(p=!1,Xe(m),Ke=m),s?.(m)),m!==e.progress||vt()&&!(Oe&&!te&&N-ge>2e4)?d=requestAnimationFrame(Se):(v=0,mt=wt=bt=0,Oe&&We())}function _e(){f&&g&&!d&&!h&&(d=requestAnimationFrame(Se))}let W=(async()=>{l.environment=se.glass.envMap=qm(c,y_,.012);let N=qm(c,w_,.04,.02);await a();let Y=await new Promise((fe,q)=>new hr().setMeshoptDecoder(Dm).parse(t,"",fe,q));if(h)return;Y.scene.updateMatrixWorld(!0),Y.scene.traverse(fe=>{if(!fe.isMesh)return;let q=[fe.name,fe.parent?.name].find(Ee=>Ee==="logo"||se[Ee]),{map:re,normalMap:Z}=fe.material;if(q==="logo")fe.material=ld(E(16777215,.35,0,{map:re}),_,"logo");else{fe.material=se[q]||se.trim;for(let Ee of[re,Z])Ee&&(Ee.anisotropy=8);re&&(fe.material.map=re),Z&&(fe.material.normalMap=Z)}(q==="symbols"||q==="stitch")&&(fe.renderOrder=1),q==="glass"&&(fe.renderOrder=2);let ze=fe.geometry.attributes.position,Ce=Math.max(1,Math.floor(ze.count/14));if(ze.count>300)for(let Ee=0;Ee<ze.count;Ee+=Ce)Te.push(Kt(0,0,0).fromBufferAttribute(ze,Ee).applyMatrix4(fe.matrixWorld))}),l.add(Y.scene),Y.scene.traverse(fe=>{fe.isMesh&&Object.values(me).includes(fe.material)&&D.push(fe)});let ie=new Gt({color:0});for(let[fe,q,re,Z,ze]of[[0,.45,1.74,.92,.56],[-.64,.33,1.76,.36,.34],[.64,.33,1.76,.36,.34]]){let Ce=new ke(new Bt(Z,ze),ie);Ce.position.set(fe,q,re),l.add(Ce)}for(let[fe,q]of[[1.3,3.9],[1.5,3.3]]){let re=new ke(new Bt(fe,q),ie);re.rotation.x=Math.PI/2,re.position.set(0,.2,0),l.add(re)}D.push(Ge),Pe(),l.traverse(fe=>{let q=fe.material;q?.isMeshStandardMaterial&&(Object.values(me).includes(q)||fe.parent===Ge)&&(q.envMap=N,q.envMapIntensity=1.45)}),await a(),xe(),await c.compileAsync(l,u),!h&&(await a(!0),Xe(.5),Xe(0),g=!0,_e())})();return W.catch(N=>{h||o?.(N)}),{ready:W,resize:xe,wake:_e,get shown(){return m},get place(){return we||ee(),de(m)},when(N){we||ee();let Y=0,ie=1;for(let fe=0;fe<18;fe++){let q=(Y+ie)/2;de(q)<N?Y=q:ie=q}return(Y+ie)/2},moments:jm,wind:J,laid:N=>[0,1,2,3,4].map(Y=>_t(Il[0]+.009*Y+.012,Il[1]+.0085*Y,N)),snap(N){m=N,V=0,p=!0,_e()},setActive(N){if(N===f){N&&_e();return}f=N,N?(Ve&&xe(),p=!0,v=0,_e()):d&&(cancelAnimationFrame(d),d=0)},release(){f||Ve||(Ve=!0,c.setSize(1,1,!1))},draw:Xe,stand(N){we||ee(),F(N),Me(N)},scene:l,camera:u,screen:Ge,indoors:D,uniforms:_,stats:()=>({q:m,dpr:y,slow:A,triangles:c.info.render.triangles,calls:c.info.render.calls}),dispose(){h||(h=!0,d&&cancelAnimationFrame(d),l.traverse(N=>{N.geometry?.dispose();for(let Y of[].concat(N.material||[]))Y.map?.dispose(),Y.dispose()}),P.dispose(),T.dispose(),l.environment?.dispose(),c.dispose(),c.forceContextLoss())}}}var __=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,M_=`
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
  }`,E_=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,S_=`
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
  }`,T_=`
  #include <tonemapping_pars_fragment>
  uniform sampler2D tDiffuse, tNear, tFar;
  uniform float uNear, uFar, uVig, uGrain;
  uniform vec4 uLine;    // the line of light: where its middle is, half its width, its two ends (in the page's own pixels)
  uniform vec2 uGlow;    // how far its glow reaches (there too), and how strong the whole line is
  uniform vec2 uSize; uniform vec3 uBlack;
  varying vec2 vUv;
  vec3 at(vec2 uv) { return clamp(texture2D(tDiffuse, uv).rgb, vec3(0.0), vec3(24.0)); }
  void main() {
    vec3 c = at(vUv) + texture2D(tNear, vUv).rgb * uNear + texture2D(tFar, vUv).rgb * uFar;
    vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.9 * uVig;   // (a soft vignette)
    #if defined(ACES_FILMIC_TONE_MAPPING)
      c = ACESFilmicToneMapping(c);
    #endif
    vec4 o = vec4(c, 1.0);
    #ifdef SRGB_TRANSFER
      o = sRGBTransferOETF(o);
    #endif
    // (never darker than the black of the stage it stands on)
    o.rgb = uBlack + o.rgb * (1.0 - uBlack);
    // (a step's worth of noise, the same one every time: the soft light in the dark has no bands)
    vec3 k = fract(vec3(gl_FragCoord.xyx) * 0.1031); k += dot(k, k.yzx + 33.33); o.rgb += (fract((k.x + k.y) * k.z) - 0.5) * uGrain / 170.0;
    // the line of light, exactly as the page itself draws it (.light-line, css/style.css): the one takes over from the other
    if (uGlow.y > 0.0) {
      vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uSize; float x = abs(p.x - uLine.x), ends = clamp((p.y - uLine.z) / (0.015 * uSize.y), 0.0, 1.0) * clamp((uLine.w - p.y) / (0.015 * uSize.y), 0.0, 1.0) * uGlow.y;
      o.rgb = mix(o.rgb, vec3(1.0, 0.8392, 0.6314), 0.22 * exp(-x / uGlow.x) * ends);
      o.rgb = mix(o.rgb, vec3(1.0, 0.9529, 0.8627), clamp(uLine.y + 0.5 - x, 0.0, 1.0) * ends);
    }
    gl_FragColor = o;
  }`,A_=`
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
  }`,Bo=(i,e)=>new yt({vertexShader:__,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function Dl(i){let e=w=>new $t(4,4,{type:Mn,depthBuffer:w}),t=new Map,n=[4,4],r=w=>{if(!t.has(w)){let E=e(!0);E.samples=w,E.setSize(n[0],n[1]),t.set(w,E)}return t.get(w)},s=r(0),o=[e(!1),e(!1)],a=[e(!1),e(!1)],c=new $t(4,4,{depthBuffer:!1}),l=Bo(M_,{tDiffuse:{value:s.texture},uTexel:{value:new ae},uThreshold:{value:1}}),u=Bo(E_,{tDiffuse:{value:null},uTexel:{value:new ae}}),h=Bo(S_,{tDiffuse:{value:null},uDir:{value:new ae}}),f=Bo(T_,{tDiffuse:{value:s.texture},tNear:{value:o[0].texture},tFar:{value:a[0].texture},uNear:{value:0},uFar:{value:0},uVig:{value:0},uGrain:{value:0},uLine:{value:new Et},uGlow:{value:new ae(1,0)},uSize:{value:new ae(1,1)},uBlack:{value:new I}});f.defines={ACES_FILMIC_TONE_MAPPING:""},Vt.getTransfer(i.outputColorSpace)===Qt&&(f.defines.SRGB_TRANSFER="");let d=Bo("uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = texture2D(tDiffuse, vUv); }",{tDiffuse:{value:null}}),m=Bo(A_,{tDiffuse:{value:c.texture},uTexel:{value:new ae}}),v=new os(l),g=!0,p=!0,b=0,x=()=>{let[w,E]=g?n:[4,4];(c.width!==w||c.height!==E)&&c.setSize(w,E)},y=(w,E)=>{v.material=w,i.setRenderTarget(E),v.render(i)},A=([w,E])=>{h.uniforms.uDir.value.set(1/w.width,0),h.uniforms.tDiffuse.value=w.texture,y(h,E),h.uniforms.uDir.value.set(0,1/w.height),h.uniforms.tDiffuse.value=E.texture,y(h,w)},S=f.uniforms;return{uniforms:S,setGlow(w,E,M){l.uniforms.uThreshold.value=M;let _=C=>C+(1.2-2*C)*E;S.uNear.value=w*(_(1)+_(.8)),S.uFar.value=w*(_(.6)+_(.4)+_(.2)),p=w>.001},render(w,E,M=null){if(i.setRenderTarget(s),M){let[_,C]=n,[D,L,k,U]=M.box;i.clear(),i.autoClear=!1,s.scissor.set(Math.floor(D*_),Math.floor(L*C),Math.ceil(k*_)+1,Math.ceil(U*C)+1),s.scissorTest=!0,i.setRenderTarget(s),i.render(w,E),s.scissor.set(0,0,_,C),s.scissorTest=!1,i.setRenderTarget(s),i.clearDepth(),M.first(),i.render(M.scene,M.camera),i.autoClear=!0}else i.render(w,E);p?(l.uniforms.uTexel.value.set(1/s.width,1/s.height),y(l,o[0]),A(o),u.uniforms.tDiffuse.value=o[0].texture,u.uniforms.uTexel.value.set(1/o[0].width,1/o[0].height),y(u,a[0]),A(a),A(a)):S.uNear.value=S.uFar.value=0,y(f,g?c:null),g&&y(m,null)},keep(w,E,M){i.setRenderTarget(s),i.render(w,E),d.uniforms.tDiffuse.value=s.texture,y(d,M)},setSize(w,E,M){let _=Math.max(1,Math.round(w*M)),C=Math.max(1,Math.round(E*M));n=[_,C],t.forEach(D=>D.setSize(_,C)),o.forEach(D=>D.setSize(Math.max(2,Math.round(_/4)),Math.max(2,Math.round(C/4)))),a.forEach(D=>D.setSize(Math.max(2,Math.round(_/16)),Math.max(2,Math.round(C/16)))),g=b===0,x(),m.uniforms.uTexel.value.set(1/_,1/C)},programs:()=>[[l,!1],[u,!1],[h,!1],[d,!1],[f,!1],[f,!0],[m,!0]],setSamples(w){if(w===b)return;let E=b,M=t.get(E);b=w,s=r(w),l.uniforms.tDiffuse.value=f.uniforms.tDiffuse.value=s.texture,g=b===0,x(),M&&(t.delete(E),M.dispose())},dispose(){t.forEach(w=>w.dispose()),t.clear(),[...o,...a,c].forEach(w=>w.dispose()),[l,u,h,d,f,m].forEach(w=>w.dispose()),v.dispose()}}}var us=class extends hn{constructor(){super();let e=new ei;e.deleteAttribute("uv");let t=new On({side:ln}),n=new On,r=new ki(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ke(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new ke(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ke(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new ke(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ke(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new ke(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new ke(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new ke(e,Ho(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new ke(e,Ho(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new ke(e,Ho(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new ke(e,Ho(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new ke(e,Ho(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new ke(e,Ho(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ho(i){let e=new Gt;return e.color.setScalar(i),e}var hd=new WeakMap;function Vo(i){if(hd.has(i))return hd.get(i);let e=R_(i);return hd.set(i,e),e}function R_(i){let e=new DataView(i),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),r=n.extensions&&n.extensions.RM_packed;if(!r)return i;let s=28+t,o=new Uint8Array(i,s+n.bufferViews[r.view].byteOffset,n.bufferViews[r.view].byteLength),a=r.vertices,c=r.triangles,l=0,u=$=>{let me=o.subarray(l,l+$);return l+=$,me},h=u(c),f=u(r.refs),d=u(r.refs),m=r.widths.map($=>Array.from({length:$},()=>u(a))),v=new Uint16Array(c*3),g=r.widths.map(()=>new Int32Array(a)),p=0,b=0;for(let $=0;$<c;$++){let me=h[$],Ye=me!==255,Qe=$*3,Q=-1;if(Ye){let ue=($-1-Math.floor(me/3))*3,Fe=me%3;v[Qe]=v[ue+(Fe+1)%3],v[Qe+1]=v[ue+Fe],Q=v[ue+(Fe+2)%3]}for(let ue=Ye?2:0;ue<3;ue++){let Fe=f[b]|d[b]<<8;if(b++,Fe){v[Qe+ue]=p-Fe;continue}let ye=ue>=1?v[Qe]:p-1,He=ue===2?v[Qe+1]:-1;for(let Te=0;Te<7;Te++){let we=g[Te],et=m[Te],ee=et[0][p]|et[1][p]<<8;et.length>2&&(ee|=et[2][p]<<16);let de=ee&1?-(ee+1>>1):ee>>1,F=ye<0?0:He<0?we[ye]:Ye&&Te!==3&&Te!==4?we[ye]+we[He]-we[Q]:we[ye]+we[He]>>1;we[p]=F+de}v[Qe+ue]=p++}}let x=n.images.map($=>n.bufferViews[$.bufferView]),y=$=>$+3&-4,A=[a*12,a*12,a*8,c*6,...x.map($=>$.byteLength)],S=0,w=A.map($=>{let me={buffer:0,byteOffset:S,byteLength:$};return S+=y($),me}),E={...n,bufferViews:w,buffers:[{byteLength:S}],images:n.images.map(($,me)=>({...$,bufferView:4+me})),accessors:[{bufferView:0,componentType:5126,count:a,type:"VEC3",min:r.min,max:r.max},{bufferView:1,componentType:5126,count:a,type:"VEC3"},{bufferView:2,componentType:5126,count:a,type:"VEC2"},{bufferView:3,componentType:5123,count:c*3,type:"SCALAR"}],meshes:[{...n.meshes[0],primitives:[{...n.meshes[0].primitives[0],attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3}]}]};delete E.extensions,delete E.extensionsUsed,delete E.extensionsRequired;let M=new TextEncoder().encode(JSON.stringify(E)),_=y(M.length),C=new ArrayBuffer(28+_+S),D=new DataView(C),L=28+_;new Uint8Array(C,20,_).fill(32),new Uint8Array(C,20).set(M),[1179937895,2,C.byteLength,_,1313821514].forEach(($,me)=>D.setUint32(me*4,$,!0)),D.setUint32(20+_,S,!0),D.setUint32(24+_,5130562,!0);let k=new Float32Array(C,L+w[0].byteOffset,a*3),U=new Float32Array(C,L+w[1].byteOffset,a*3),B=new Float32Array(C,L+w[2].byteOffset,a*2),J=r.size/(2**r.bits.p-1),X=2/(2**r.bits.n-1),se=1/(2**r.bits.u-1);for(let $=0;$<a;$++){k[$*3]=r.lo[0]+g[0][$]*J,k[$*3+1]=r.lo[1]+g[1][$]*J,k[$*3+2]=r.lo[2]+g[2][$]*J;let me=g[3][$]*X-1,Ye=g[4][$]*X-1,Qe=1-Math.abs(me)-Math.abs(Ye);if(Qe<0){let ue=(1-Math.abs(Ye))*(me>=0?1:-1);Ye=(1-Math.abs(me))*(Ye>=0?1:-1),me=ue}let Q=Math.hypot(me,Ye,Qe)||1;U[$*3]=me/Q,U[$*3+1]=Ye/Q,U[$*3+2]=Qe/Q,B[$*2]=g[5][$]*se,B[$*2+1]=g[6][$]*se}return new Uint16Array(C,L+w[3].byteOffset,c*3).set(v),x.forEach(($,me)=>new Uint8Array(C,L+w[4+me].byteOffset,$.byteLength).set(new Uint8Array(i,s+$.byteOffset,$.byteLength))),C}var hs=(i,e,t)=>new I(i,e,t);function Zm(){let i=()=>[hs(0,0,0),hs(0,0,0),hs(0,0,0)],e={lC:{value:i()},lU:{value:i()},lV:{value:i()},lE:{value:i()},bA:{value:i()},bB:{value:i()},bR:{value:hs(0,0,0)},uRoom:{value:1}},t={uMid:{value:new Et(0,0,1,1)},uWall:{value:0},uPx:{value:new ae(1,1)}},n=hs(0,0,0),r=hs(0,0,0),s=hs(0,1,0),o=hs(0,0,1);return{U:e,wall:t,set(a,c,l,u,h,f,d,m=0){let v=e.lC.value[a].copy(c),g=n.copy(l).sub(v).normalize(),p=r.crossVectors(Math.abs(g.y)>.98?o:s,g).normalize(),b=e.lV.value[a].crossVectors(g,p),x=Math.cos(m),y=Math.sin(m),A=p.x*x+b.x*y,S=p.y*x+b.y*y,w=p.z*x+b.z*y;b.set(b.x*x-p.x*y,b.y*x-p.y*y,b.z*x-p.z*y).multiplyScalar(h/2),e.lU.value[a].set(A,S,w).multiplyScalar(u/2),e.lE.value[a].set(f[0],f[1],f[2]).multiplyScalar(d)},bar(a,c,l,u){e.bA.value[a].copy(c),e.bB.value[a].copy(l),e.bR.value.setComponent(a,u)}}}var Fl=`
uniform vec4 uMid; uniform float uWall; uniform vec2 uPx;
vec3 wall() { vec2 d = (gl_FragCoord.xy / uPx * 2.0 - 1.0 - uMid.xy) * uMid.zw; return vec3(0.0160, 0.0172, 0.0205) * uWall * exp(-dot(d, d)); }
`,Vi=`
uniform vec3 lC[3], lU[3], lV[3], lE[3], bA[3], bB[3], bR;
uniform float uRoom;
// how much of a light of half-width 1 is seen by a look that is w wide, x from its middle
float across(float x, float w) { vec2 q = clamp(vec2(1.0 - x, 1.0 + x) * 0.72 / w, -1.0, 1.0); q *= 1.5 - 0.5 * q * q; return 0.5 * (q.x + q.y); }
// what is mirrored of one light, from p along r, on a surface this rough
vec3 lamp(int i, vec3 p, vec3 r, vec2 rough) {
  vec3 n = cross(lU[i], lV[i]); float d = dot(r, n);
  if (d > -1e-9) return vec3(0.0);
  float t = dot(lC[i] - p, n) / d;
  if (t <= 0.0) return vec3(0.0);
  vec3 q = p + r * t - lC[i]; vec2 h = vec2(length(lU[i]), length(lV[i])), at = vec2(dot(q, lU[i]), dot(q, lV[i])) / (h * h);
  vec2 s = (rough * t + 0.006) / h;
  // (a soft box is a little brighter in its middle)
  float a = across(at.x, s.x) * across(at.y, s.y) * (1.0 - 0.28 * min(1.0, dot(at, at) * 0.5));
  return lE[i] * a;
}
// the room itself: next to nothing, a little more overhead
vec3 room(vec3 r) { return vec3(0.0100, 0.0104, 0.0112) * uRoom * (0.35 + 1.5 * smoothstep(-0.3, 1.0, r.y)); }
vec3 mirrored(vec3 p, vec3 r, vec2 rough) { return lamp(0, p, r, rough) + lamp(1, p, r, rough) + lamp(2, p, r, rough) + room(r); }
// what falls on a matt surface from one light (the exact share of its view the light's four corners enclose)
// (one side of it: the angle over its sine, by a fit; Heitz and Hill's)
float side_(vec3 a, vec3 b, vec3 n) {
  float x = dot(a, b), y = abs(x), v = (0.8543985 + (0.4965155 + 0.0145206 * y) * y) / (3.4175940 + (4.1616724 + y) * y);
  return dot(n, cross(a, b)) * (x > 0.0 ? v : 0.5 * inversesqrt(max(1.0 - x * x, 1e-7)) - v);
}
float falls(int i, vec3 p, vec3 n) {
  if (dot(lE[i], vec3(1.0)) < 1e-4) return 0.0;
  vec3 c = lC[i] - p; if (dot(c, cross(lU[i], lV[i])) > 0.0) return 0.0;
  vec3 a = normalize(c - lU[i] - lV[i]), b = normalize(c + lU[i] - lV[i]), d = normalize(c + lU[i] + lV[i]), e = normalize(c - lU[i] + lV[i]);
  return max(0.0, side_(b, a, n) + side_(d, b, n) + side_(e, d, n) + side_(a, e, n));
}
// how much of a look from o along d (which opens by k) one of the machine's bars covers; and how far away
float bar(vec3 o, vec3 d, int i, float r, float k, out float t) {
  vec3 ba = bB[i] - bA[i], oa = o - bA[i]; float oad = dot(oa, d), dba = dot(d, ba), l = dot(ba, ba), oba = dot(oa, ba);
  float h = clamp((oba - oad * dba) / max(l - dba * dba, 1e-7), 0.0, 1.0);
  vec3 q = bA[i] + ba * h; t = dot(q - o, d);
  if (t <= 0.0) return 0.0;
  float w = k * t + 0.0004; return smoothstep(r + w, r - w, length(o + d * t - q)) * min(1.0, r / w * 1.2);
}
float barred(vec3 o, vec3 d, float k) {
  float t, c = bar(o, d, 0, bR.x, k, t);
  c = max(c, bar(o, d, 1, bR.y, k, t));
  return max(c, bar(o, d, 2, bR.z, k, t));
}
float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
`;var Cn=.15,Or=.0011,kr=.012,Nl=-Math.PI/2,Go=2,Wo=4,Qm=Math.PI*2,kl=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646);async function C_(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d",{alpha:!1}),r=kl(4211),s=(D,L,k)=>{n.fillStyle=`rgb(${D*255|0},${L*255|0},${k*255|0})`},o=(D,L,k,U)=>{let B=Math.round(D*i),J=Math.round(L*i);n.fillRect(B,J,Math.max(1,Math.round((D+k)*i)-B),Math.max(1,Math.round((L+U)*i)-J))};s(.24,.5,0),n.fillRect(0,0,i,i);let a=.011;s(.62,.62,0),o(a,a,1-2*a,1-2*a),s(.2,.45,.35),o(a+.004,a+.004,1-2*a-.008,1-2*a-.008);for(let D=0;D<2;D++)for(let L=0;L<62;L++){let k=.036+(L+.5*D)*.015,U=.0205+D*.0135,B=.0088;k>.955||(s(.86+.1*r(),.1,.05),o(k,U,B,B),o(k,1-U-B,B,B),o(U,k,B,B),o(1-U-B,k,B,B))}await e();let c=(D,L,k,U,B,J,X,se,$=.6)=>{s(.16,X,se*.6),o(D,L,k,U);let me=k/B,Ye=U/J,Qe=Math.min(me,Ye)*.07;for(let Q=0;Q<J;Q++)for(let ue=0;ue<B;ue++){let Fe=$*(.94+.12*r()),ye=D+ue*me+Qe,He=L+Q*Ye+Qe,Te=me-2*Qe,we=Ye-2*Qe;s(Fe,X,se),o(ye,He,Te,we),s(Fe*.55,X+.06,se),Te>we?o(ye+Te*.485,He,Te*.03,we):o(ye,He+we*.485,Te,we*.03),s(Fe*.8,X,se);for(let et=1;et<4;et++)Te>we?o(ye+Te*et/4-4e-4,He,8e-4,we):o(ye,He+we*et/4-4e-4,Te,8e-4)}},l=(D,L,k,U,B,J,X=.36)=>{s(X*.8,B,J),o(D,L,k,U);let se=Math.max(4,Math.round(U/.0032)),$=U/se,me=[r()*9,r()*9,14+r()*16,10+r()*18];for(let Ye=0;Ye<se;Ye++)for(let Qe=D;Qe<D+k-8e-4;){let Q=Math.min(D+k-Qe,.0014+r()*r()*.012),ue=L+Ye*$,Fe=.5+.5*Math.sin(Qe*me[2]*3+me[0])*Math.sin(ue*me[3]*3+me[1]);s(X*(.5+.6*r()+.45*Fe),B+.12*(Fe-.5),J*(.7+.3*Fe)),o(Qe,ue,Q*.94,$*.86),Qe+=Q}},u=.056,h=.944,f=h-u;s(.13,.5,.3),o(u-.004,u-.004,f+.008,f+.008);for(let D of[u,h-.05])for(let L=0;L<8;L++){let k=u+L*f/8;l(D,k+.002,.03,f/8-.004,.72,.75,.5),c(D+(D<.5?.032:-0),k+.002,.016,f/8-.004,1,6,.3,.9,.7)}await e();let d=u+.058,m=h-.058,v=m-d,g=.232,p=(v-.018)/4;for(let D=0;D<4;D++){let L=d+D*(p+.006),k=u,U=(B,J,X,se,$,...me)=>B(L+J*p,k+X*g,se*p,$*g,...me);U(l,0,0,.44,.4,.42,.55,.42),U(l,.46,0,.54,.24,.56,.5,.38),U(c,.46,.26,.26,.3,2,5,.22,.85,.54),U(l,.74,.26,.26,.3,.38,.6,.4),U(c,0,.42,.44,.14,5,1,.26,.8,.52),U(c,0,.58,1,.42,7,5,.12,.95,.6),await e()}let b=u+g+.01,x=.118;c(d,b,v*.485,x,14,5,.05,1,.64),c(d+v*.515,b,v*.485,x,14,5,.05,1,.64),l(d+v*.488,b,v*.024,x,.6,.3,.5),await e();let y=b+x+.01,A=h-y,S=d+v*.56,w=(m-S-.006)/2,E=A/5;for(let D=0;D<5;D++)for(let L=0;L<2;L++){let k=S+L*(w+.006),U=y+D*E;l(k,U,w*.62,E-.005,.86,.4,.42),c(k+w*.64,U,w*.36,E-.005,3,6,.94,.75,.52)}await e();let M=v*.55/7;for(let D=0;D<3;D++)for(let L=0;L<7;L++)c(d+L*M,h-(D+1)*M,M*.95,M*.95,5,5,.34,.65,.5);await e();let _=(D,L,k,U,B)=>{if(!B||Math.max(k,U)<.05){let X=r(),se=.002;if(X<.36)c(D+se,L+se,k-2*se,U-2*se,Math.max(1,Math.round(k/.022)),Math.max(1,Math.round(U/.018)),r(),.6+.4*r(),.44+.16*r());else if(X<.92)l(D+se,L+se,k-2*se,U-2*se,r(),.3+.5*r(),.3+.16*r());else{s(.4,.6,.1),o(D+se,L+se,k-2*se,U-2*se),s(.66,.2,.1);for(let $=0;$<6;$++)o(D+k*(.1+$*.14),L+U*.15,k*.08,U*.7)}return}let J=.32+.36*r();k>U?(_(D,L,k*J,U,B-1),_(D+k*J,L,k*(1-J),U,B-1)):(_(D,L,k,U*J,B-1),_(D,L+U*J,k,U*(1-J),B-1))};_(d,y,v*.55,A-3*M-.004,5),await e(),n.globalAlpha=.16,s(.75,.25,.4);for(let D=0;D<34;D++)o(u+D*f/34,u,.0011,f);for(let D=0;D<34;D++)o(u,u+D*f/34,f,.0011);n.globalAlpha=1;let C=new ti(t);return C.wrapS=C.wrapT=bi,C.anisotropy=8,C.generateMipmaps=!0,C.minFilter=An,C}var Ol=.0042;function $m(i){let e=[],t=Math.asin(Ol/Cn)*1.12;for(let a=0;a<=i;a++){let c=Nl+t+(Qm-2*t)*(a/i);e.push([Math.cos(c)*Cn,Math.sin(c)*Cn])}let n=Math.cos(Nl)*Cn,r=Math.sin(Nl)*Cn,s=Nl-Math.PI/2,o=9;for(let a=1;a<o;a++){let c=s-Math.PI*(a/o);e.push([n+Math.cos(c)*Ol,r+Math.sin(c)*Ol])}return e}function Ul(i,e,t,n,r){let s=[];for(let o=0;o<i.length;o++){let a=i[o],c=i[(o+1)%i.length],l=(a[0]-e)*n+(a[1]-t)*r,u=(c[0]-e)*n+(c[1]-t)*r;if(l>=0&&s.push(a),l>0&&u<0||l<0&&u>0){let h=l/(l-u);s.push([a[0]+(c[0]-a[0])*h,a[1]+(c[1]-a[1])*h])}}return s}var fd=i=>{let e=0;for(let t=0;t<i.length;t++){let n=i[t],r=i[(t+1)%i.length];e+=n[0]*r[1]-r[0]*n[1]}return Math.abs(e)/2},dd=i=>{let e=0,t=0;for(let n of i)e+=n[0],t+=n[1];return[e/i.length,t/i.length]};function P_(i,e){let t=kl(977),n=[Math.cos(i)*Cn,Math.sin(i)*Cn],r=[$m(150)],s=i+Math.PI,o=11;for(let a=0;a<o;a++){let c=s+((a+.5+(t()-.5)*.7)/o-.5)*2.7,l=-Math.sin(c),u=Math.cos(c),h=n[0]+(t()-.5)*.004,f=n[1]+(t()-.5)*.004;r=r.flatMap(d=>[Ul(d,h,f,l,u),Ul(d,h,f,-l,-u)].filter(m=>m.length>2&&fd(m)>2e-7))}for(;r.length<e;){let a=0,c=0;r.forEach((p,b)=>{let x=dd(p),y=Math.hypot(x[0]-n[0],x[1]-n[1]),A=fd(p)/(.001+y*y*.35+y*.012);A>a&&(a=A,c=b)});let l=r[c],u=dd(l),h=0,f=0;for(let p of l)for(let b of l){let x=Math.hypot(p[0]-b[0],p[1]-b[1]);x>h&&(h=x,f=Math.atan2(b[1]-p[1],b[0]-p[0]))}let d=f+(t()-.5)*1.3,m=u[0]+(t()-.5)*h*.25,v=u[1]+(t()-.5)*h*.25,g=[Ul(l,m,v,Math.cos(d),Math.sin(d)),Ul(l,m,v,-Math.cos(d),-Math.sin(d))].filter(p=>p.length>2&&fd(p)>1e-8);if(g.length<2){r.push(l);break}r.splice(c,1,...g)}return{pieces:r,hit:n}}function Jm(i,e){let t=[],n=[],r=[],s=[],o=[],a=kl(311),c=f=>Math.hypot(f[0],f[1])>Cn-2e-5||Math.hypot(f[0],f[1]+Cn)<Ol*1.02,l=5e-4,u=f=>{let d=Math.hypot(f[0],f[1]);return c(f)?[f[0]*(1-l/d),f[1]*(1-l/d)]:f};for(let f of i){let d=f.pts||f,m=dd(d),v=[a(),a(),a(),f.tiny?1:0],g=t.length/3,p=0;for(let E=0;E<d.length;E++){let M=d[E],_=d[(E+1)%d.length];p+=M[0]*_[1]-_[0]*M[1]}let b=p<0?d.slice().reverse():d,x=(E,M,_,C,D,L,k)=>(t.push(E,M,_),n.push(C,D,L),r.push(m[0],m[1],k),s.push(...v),t.length/3-1),y=x(m[0],m[1],0,0,0,1,0),A=b.map(E=>{let M=u(E);return x(M[0],M[1],0,0,0,1,0)}),S=x(m[0],m[1],-Or,0,0,-1,1),w=b.map(E=>{let M=u(E);return x(M[0],M[1],-Or,0,0,-1,1)});for(let E=0;E<b.length;E++){let M=(E+1)%b.length;o.push(y,A[E],A[M],S,w[M],w[E]);let _=b[E],C=b[M];if(c(_)&&c(C)){let L=[_[0]/Cn,_[1]/Cn],k=[C[0]/Cn,C[1]/Cn],U=u(_),B=u(C),J=Or/2,X=[x(U[0],U[1],0,L[0]*.5,L[1]*.5,.86,3),x(B[0],B[1],0,k[0]*.5,k[1]*.5,.86,3),x(_[0],_[1],-J,L[0],L[1],0,3),x(C[0],C[1],-J,k[0],k[1],0,3),x(U[0],U[1],-Or,L[0]*.5,L[1]*.5,-.86,3),x(B[0],B[1],-Or,k[0]*.5,k[1]*.5,-.86,3)];o.push(X[0],X[2],X[1],X[1],X[2],X[3],X[2],X[4],X[3],X[3],X[4],X[5])}else{let L=Math.hypot(C[0]-_[0],C[1]-_[1])||1,k=(C[1]-_[1])/L,U=-(C[0]-_[0])/L,B=u(_),J=u(C),X=[x(B[0],B[1],0,k,U,0,2),x(J[0],J[1],0,k,U,0,2),x(B[0],B[1],-Or,k,U,0,2),x(J[0],J[1],-Or,k,U,0,2)];o.push(X[0],X[2],X[1],X[1],X[2],X[3])}}if(g>65e3)break}let h=new Rt;return h.setAttribute("position",new pt(t,3)),h.setAttribute("normal",new pt(n,3)),h.setAttribute("aC",new pt(r,3)),h.setAttribute("aS",new pt(s,4)),h.setIndex(o),h}var I_=`
attribute vec3 aC; attribute vec4 aS;
uniform float uBreak, uFloor, uFlip; uniform vec2 uHit;
varying vec3 vP, vN, vT; varying vec3 vH;   // (vH: where on the disc, and which kind of face)
mat3 turn(vec3 a, float w) { float c = cos(w), s = sin(w), d = 1.0 - c; return mat3(c + a.x * a.x * d, a.x * a.y * d + a.z * s, a.x * a.z * d - a.y * s, a.x * a.y * d - a.z * s, c + a.y * a.y * d, a.y * a.z * d + a.x * s, a.x * a.z * d + a.y * s, a.y * a.z * d - a.x * s, c + a.z * a.z * d); }
void main() {
  vec3 p = position, n = normal, t = vec3(1.0, 0.0, 0.0), go = vec3(0.0);
  vH = vec3(position.xy, aC.z);
  if (uBreak > 0.0) {
    vec2 away = aC.xy - uHit; float d = length(away), late = d * 0.10;   // (the cuts run through it, far ones a little later)
    float k = max(0.0, uBreak - late) / max(0.05, 1.0 - late), near = exp(-d * 11.0);
    vec3 h = aS.xyz - 0.5;
    vec3 a = normalize(vec3(h.y * 2.0 + away.y * 4.0, h.z * 2.0 - away.x * 4.0, h.x * 0.8) + 1e-4);
    mat3 m = turn(a, k * (0.55 + 3.0 * near * (0.35 + aS.y) + aS.w * 5.0) * (aS.z > 0.5 ? 1.0 : -1.0) * (0.5 + aS.x));
    p = m * (p - vec3(aC.xy, 0.0)); n = m * n; t = m * t;
    if (aS.w > 0.5) p *= smoothstep(0.0, 0.06, k);
    // out from where it hit, some to the front and some to the back; the top of it hardly at all
    vec2 dir = away / max(d, 1e-4);
    float speed = 0.050 + 0.150 * near * (0.45 + aS.x) + aS.w * 0.24 * aS.x;
    go = vec3(dir * speed + h.yx * 0.085 * (0.25 + near), (aS.y - 0.40) * (0.17 + 0.36 * near + aS.w * 0.22)) * k;
    p += vec3(aC.xy, 0.0) + go;
  }
  vec4 w = modelMatrix * vec4(p, 1.0);
  if (uBreak > 0.0) {   // (none of them sinks into the floor)
    float mid = (modelMatrix * vec4(vec3(aC.xy, 0.0) + go, 1.0)).y, lift = max(0.0, uFloor + 0.004 + 0.02 * aS.z * uBreak - mid);
    w.y += lift; w.y = max(w.y, uFloor + 0.0004);
  }
  vP = w.xyz; vN = mat3(modelMatrix) * n; vT = mat3(modelMatrix) * t;
  if (uFlip > 0.5) w.y = 2.0 * uFloor - w.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,L_=`
#define ORDERS 2
${Vi}
uniform sampler2D tChip; uniform float uFloor, uFlip, uFlat, uBow, uPrism, uLit, uGloss, uWork, uStep; uniform vec2 uOff, uFrom; uniform vec3 uLens;   // (uLens: the last glass over it, its height and its half-width)
uniform vec2 uAxis; uniform float uStay;
const vec3 PRINT = vec3(0.88, 0.84, 1.0);
varying vec3 vP, vN, vT; varying vec3 vH;
vec3 hump(vec3 x, vec3 y) { return clamp(1.0 - x * x - y, 0.0, 1.0); }
vec3 colour(float l) {   // (of light with waves this long, in thousandths of a millimetre)
  float w = clamp((l - 0.395) / 0.31, 0.0, 1.0);
  return hump(vec3(3.546, 2.932, 2.416) * (w - vec3(0.695, 0.492, 0.277)), vec3(0.023, 0.152, 0.526)) + hump(vec3(3.903, 3.212, 3.966) * (w - vec3(0.117, 0.868, 0.661)), vec3(0.849, 0.884, 0.739));
}
// lines side by side along g, d thousandths of a millimetre apart, seen in light i
vec3 rainbow(int i, vec3 p, vec3 n, vec3 v, vec3 g, vec3 k, float d) {
  vec3 a = lC[i] - p, ax = dot(lV[i], lV[i]) > dot(lU[i], lU[i]) ? lV[i] : lU[i], wd = dot(lV[i], lV[i]) > dot(lU[i], lU[i]) ? lU[i] : lV[i];
  float vk = dot(v, k), bk = dot(ax, k), ak = dot(a, k), len = length(a), t = 0.0;
  // (where on it the light comes from. Of one that lies along the lines, all of it at once: then its colours run into each other, to white)
  float soft = bk / (bk * bk + 0.012), all = 0.09 * abs(dot(ax, g)) / (abs(bk) + 0.09);
  for (int j = 0; j < 2; j++) { t = clamp((-vk * len - ak) * soft, -1.0, 1.0); len = length(a + ax * t); }
  vec3 l = (a + ax * t) / len; float off = dot(l + v, k), u = abs(dot(l + v, g)), c = max(0.0, dot(l, n));
  vec3 s = vec3(0.0); float wide = length(wd) / len;
  for (int m = 1; m <= ORDERS; m++) {
    float q = d / float(m), z = wide * q * 0.5, w = z + all * q / len, x = u * q;
    vec3 white = vec3(0.42) * max(0.0, min(x + w, 0.705) - max(x - w, 0.395)) / w;
    s += mix(colour(x - z) + colour(x + z), white, smoothstep(0.05, 0.25, w - z)) * (m == 1 ? 0.5 : 0.24);
  }
  return lE[i] * s * exp(-off * off * 26.0) * c;
}
void main() {
  if (uFlip > 0.5 && vP.y < uFloor) discard;
  vec3 v = normalize(cameraPosition - vP);
  if (uFlip > 0.5) { v = cameraPosition; v.y = 2.0 * uFloor - v.y; v = normalize(v - vP); }
  vec3 n = normalize(vN), tx = normalize(vT), ty = cross(n, tx), c; int kind = int(vH.z + 0.5);
  if (kind == 0) {
    vec2 g = vH.xy / TILE + uOff, gx = dFdx(g), gy = dFdy(g); float px = max(length(gx), length(gy));
    vec3 chip = textureGrad(tChip, g, gx, gy).rgb;
    // the finest lines, once the camera is near enough to tell them apart
    float far = length(vH.xy), rim = smoothstep(RADIUS - 0.0019, RADIUS - 0.0023, far);
    float fine = smoothstep(0.0011, 0.0003, px), rows = chip.b > 0.5 ? g.y : g.x;
    chip.r *= 1.0 + fine * 0.35 * (smoothstep(0.25, 0.4, abs(fract(rows * 640.0) - 0.5)) - 0.45) * step(0.3, chip.b);
    // (a disc this thin is never quite flat)
    vec3 nb = normalize(n + (tx * vH.x + ty * vH.y) / RADIUS * uBow * (1.0 - uFlat));
    float cosv = max(0.0, dot(n, v)), F = 0.34 + 0.66 * pow(1.0 - cosv, 5.0);
    vec3 r = reflect(-v, nb);
    // what the polished silicon mirrors, tinted by the coats on it
    float tone = mix(0.62, chip.r, rim);
    vec3 film = 0.5 + 0.5 * cos(6.2832 * (chip.g * 1.7 * (0.75 + 0.25 * cosv) + vec3(0.02, 0.36, 0.70)));
    vec3 tint = mix(vec3(1.0), 0.55 + 0.75 * film, 0.62 * rim);
    vec3 seen = mirrored(vP, r, vec2(0.03)) * uGloss;
    if (uLens.z > 0.0) {
      seen *= 1.0 - 0.96 * barred(vP, r, 0.03);
      // (the lens' last glass, full of light, is mirrored round the chips it prints)
      float t = (uLens.x - vP.y) / max(r.y, 1e-3); float q = length(vP.xz + r.xz * t - uAxis) / uLens.y;
      seen += PRINT * uWork * 0.8 * (0.3 + 1.2 * exp(-q * q * 4.0)) * smoothstep(1.12, 0.92, q);
    }
    c = seen * F * (0.22 + 1.05 * tone) * tint;
    // and the rainbows: the memory's even fields have the strongest
    float dx = mix(1.05, 1.75, chip.b), dy = mix(1.35, 2.1, chip.g), power = uPrism * rim * (0.12 + chip.b) * (0.25 + tone);
    vec3 pr = vec3(0.0);
    for (int i = 0; i < LAMPS; i++) pr += rainbow(i, vP, nb, v, tx, ty, dx) + 0.8 * rainbow(i, vP, nb, v, ty, tx, dy);
    c += pr * power;
    // (a little of everything is scattered, so no chip is ever quite black)
    c += (falls(0, vP, n) * lE[0] + falls(1, vP, n) * lE[1]) * (0.014 + 0.05 * tone * tone) * mix(vec3(0.92, 0.95, 1.0), film, 0.35);
    // its rounded edge, a hair wide: drawn here as well, as wide as a pixel at least, so that it never breaks up into dots
    float hair = fwidth(far), edge = smoothstep(RADIUS - 0.0009 - hair * 2.2, RADIUS - 0.0008 - hair * 0.6, far);
    if (edge > 0.0) { vec3 o = normalize(n * 0.75 + (tx * vH.x + ty * vH.y) / far); // (never very bright: a dot of it would show as a white one)
      c = mix(min(c, mix(vec3(9.0), vec3(0.45), edge)), min((mirrored(vP, reflect(-v, o), vec2(0.30)) + 0.05) * 0.55, vec3(0.30)), edge); }
    c *= uLit;
    // the light it is printed with: a few chips at a time, and what is printed keeps a little of it
    if (uStep > -0.5 && uFlip < 0.5) {
      vec2 h = g / FIELD, id = floor(h) - uFrom; float n_ = id.y * ROW + (mod(id.y, 2.0) < 0.5 ? id.x : ROW - 1.0 - id.x), ago = uStep - n_;
      float has = step(-0.5, id.x) * step(id.x, ROW - 0.5) * step(-0.5, id.y) * step(-0.25, ago);
      vec2 f = abs(fract(h) - 0.5), w = 0.7 * fwidth(h) + 0.002; float sq = smoothstep(0.491 + w.x, 0.491 - w.x, f.x) * smoothstep(0.491 + w.y, 0.491 - w.y, f.y);
      float now_ = has * step(ago, 0.5) * uWork, late = has * step(0.5, ago) * (0.55 * exp(-(ago - 1.0) * 0.9) + 0.45) * uStay;
      c += sq * late * (c * 0.9 + PRINT * (0.05 + 0.55 * chip.r * chip.r));
      c += PRINT * sq * now_ * (0.45 + 3.0 * chip.r * chip.r);
      float d = length(vP.xz - uAxis); c += PRINT * uWork * (0.10 + 0.25 * tone) * (exp(-d / 0.0065) * 0.55 + exp(-d / 0.024) * 0.07);
    }
  } else {
    float rough = kind == 3 ? 0.22 : kind == 2 ? 0.55 : 0.32; vec3 al = kind == 3 ? vec3(0.42, 0.43, 0.45) : kind == 2 ? vec3(0.30, 0.305, 0.315) : vec3(0.24, 0.245, 0.255);
    vec3 r = reflect(-v, n); float F = pow(1.0 - max(0.0, dot(n, v)), 5.0);
    c = mirrored(vP, r, vec2(rough)) * mix(al * (kind == 2 ? 0.35 : 0.8), vec3(1.0), F * 0.5);
    if (kind != 3) for (int i = 0; i < 3; i++) c += falls(i, vP, n) * lE[i] * al * 0.3;
    if (kind == 3) c = min(c + 0.02, vec3(0.30));
    c *= uLit;
  }
  if (uFlip > 0.5) c *= 0.34 * exp(-max(0.0, vP.y - uFloor) * 7.0);
  gl_FragColor = vec4(c, 1.0);
}`;async function eg({studio:i,coarse:e,pause:t,hit:n,off:r}){let s=await C_(e?1024:2048,t),o={...i.U,tChip:{value:s},uFloor:{value:-9},uFlat:{value:0},uBow:{value:.035},uPrism:{value:1.12},uLit:{value:1},uGloss:{value:1},uOff:{value:r},uBreak:{value:0},uHit:{value:new ae(Math.cos(n)*Cn,Math.sin(n)*Cn)},uWork:{value:0},uStep:{value:-1},uFrom:{value:new ae},uStay:{value:1},uAxis:{value:new ae},uLens:{value:new I}},a=A=>new yt({uniforms:{...o,uFlip:{value:A}},vertexShader:I_,fragmentShader:L_,side:Dt,defines:{TILE:kr.toFixed(4),RADIUS:Cn.toFixed(3),LAMPS:3,FIELD:Go.toFixed(1),ROW:Wo.toFixed(1)}}),c=a(0),l=a(1),u=new ke(Jm([$m(300)]),c);await t();let{pieces:h,hit:f}=P_(n,e?90:140),d=kl(71),m=[];for(let A=0;A<(e?90:190);A++){let S=.004+d()*d()*.16,w=n+Math.PI+(d()-.5)*2.4,E=f[0]+Math.cos(w)*S,M=f[1]+Math.sin(w)*S;if(Math.hypot(E,M)>Cn-.003)continue;let _=6e-4+d()*d()*.0024,C=d()*Qm;m.push({tiny:!0,pts:[0,1,2].map(D=>[E+Math.cos(C+D*2.1)*_*(.5+d()),M+Math.sin(C+D*2.1)*_*(.3+d())])})}let v=new ke(Jm([...h,...m]),c),g=new xt,p=new xt,b=new ke(u.geometry,l),x=new ke(v.geometry,l);g.add(u,v),p.add(b,x);for(let A of[u,v,b,x])A.frustumCulled=!1;g.matrixAutoUpdate=p.matrixAutoUpdate=!1;function y(A,S){g.matrix.copy(A),p.matrix.copy(A),g.matrixWorldNeedsUpdate=p.matrixWorldNeedsUpdate=!0,o.uBreak.value=S,u.visible=b.visible=S<=0,v.visible=x.visible=S>0}return{group:g,under:p,U:o,place:y,mat:c,chip:s}}var fi=Math.PI*2,_n=Math.PI/2,tn=(i,e)=>{let t=e[1]-i[1],n=-(e[0]-i[0]),r=Math.hypot(t,n)||1;return[[i[0],i[1],t/r,n/r],[e[0],e[1],t/r,n/r]]},di=(i,e,t,n,r,s=5)=>Array.from({length:s+1},(o,a)=>{let c=n+(r-n)*(a/s);return[i+Math.cos(c)*t,e+Math.sin(c)*t,Math.cos(c),Math.sin(c)]}),bn=(i,e,t=0)=>[[t,i,1,0],[t,e,1,0]],Vn=(i,e)=>[.2,.4,.6,.8,1].map(t=>{let n=t*_n;return[i*(1-Math.cos(n)),e-i+i*Math.sin(n),Math.cos(n),Math.sin(n)]}),fs=(i,e)=>[1,.75,.5,.25].map(t=>{let n=t*_n;return[i*(1-Math.cos(n)),e+i-i*Math.sin(n),Math.cos(n),-Math.sin(n)]});function ds(){let i=[],e=[],t=[],n=[],r=[],s=(f,d,m,v,g,p,b,x=0)=>(i.push(f,d,m),e.push(v,g,p),t.push(b),n.push(x),i.length/3-1),o=(f,d,m=0,v=0,g=96)=>{let p=i.length/3;f.forEach(([b,x,y,A],S)=>{let w=f[S-1],E=w&&A>.99&&w[1]===x?Math.abs(b-w[0]):0;for(let M=0;M<=g;M++){let _=M/g*fi,C=Math.cos(_),D=Math.sin(_);s(m+C*b,x,v+D*b,C*y,A,D*y,d,E)}});for(let b=0;b<f.length-1;b++)if(!(Math.abs(f[b][0]-f[b+1][0])+Math.abs(f[b][1]-f[b+1][1])<1e-7))for(let x=0;x<g;x++){let y=p+b*(g+1)+x,A=y+g+1;r.push(y,A,y+1,y+1,A,A+1)}},a=(f,d,m)=>{let v=i.length/3,g=f.length;for(let[x,y,A,S]of d)for(let[w,E,M,_]of f)s(w-M*x,y,E-_*x,M*A,S,_*A,m);for(let x=0;x<d.length-1;x++)for(let y=0;y<g;y++){let A=(y+1)%g,S=v+x*g+y,w=v+x*g+A,E=S+g,M=w+g;r.push(S,E,w,w,E,M)}let p=0,b=0;for(let[x,y]of f)p+=x/g,b+=y/g;for(let[x,y,A]of[[v+(d.length-1)*g,d[d.length-1][1],1],[v,d[0][1],-1]]){let S=[];for(let w=0;w<g;w++)S.push(s(i[(x+w)*3],y,i[(x+w)*3+2],0,A,0,m));for(let w=0;w<g;w++){let E=S[w]*3,M=S[(w+1)%g]*3,_=i[M]-i[E],C=i[M+2]-i[E+2];r.push(s(p,y,b,0,A,0,m,Math.abs((p-i[E])*C-(b-i[E+2])*_)/(Math.hypot(_,C)||1)),M/3,E/3)}}};return{lathe:o,pull:a,slab:(f,d,m,v,g,p=0,b=0,x=8)=>{let y=[];for(let[A,S,w]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let E=0;E<=x;E++){let M=(w+E/x)*_n,_=Math.cos(M),C=Math.sin(M);y.push([p+A*(f/2-m)+_*m,b+S*(d/2-m)+C*m,_,C])}a(y,v,g)},ribbon:(f,d,m,v)=>{let g=i.length/3;f.forEach(([p,b],x)=>{let y=f[Math.max(0,x-1)],A=f[Math.min(f.length-1,x+1)],S=Math.hypot(A[0]-y[0],A[1]-y[1])||1,w=-(A[1]-y[1])/S,E=(A[0]-y[0])/S;s(p,b,d,w,E,0,v),s(p,b,m,w,E,0,v)});for(let p=0;p<f.length-1;p++){let b=g+p*2;r.push(b,b+2,b+1,b+1,b+2,b+3)}},screw:(f,d,m,v)=>o([...tn([v,m-.004],[v,m-8e-4]),...di(v-8e-4,m-8e-4,8e-4,0,_n,3),...tn([v-8e-4,m],[v*.56,m]),...tn([v*.56,m],[v*.5,m-.003]),...tn([v*.5,m-.003],[0,m-.003])],3,f,d,28),done:()=>{let f=new Rt;return f.setAttribute("position",new pt(i,3)),f.setAttribute("normal",new pt(e,3)),f.setAttribute("aKind",new pt(t,1)),f.setAttribute("aIn",new pt(n,1)),f.setIndex(r),f}}}var ps=(i,e,t)=>new I(i,e,t),tg=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646),pd="vec3(1.0, 0.93, 0.80)",D_=[[-.0316,.12389,-.036],[1e-4,.12592,0],[.0317,.1239,.036]],F_=-.0229,N_=.31,ms=.069,Hs=.0372,Gi=[0,.0085],fr=.025,U_=[[-.0245,.0085],[.0245,.0085]],qo=[[-.047,.007,.0185,.0235],[.047,.007,.0185,.0235]],ng=[-.032,0,.032];async function O_(i,e){let t=Math.round(i*Hs/ms),n=document.createElement("canvas");n.width=i,n.height=t;let r=n.getContext("2d",{alpha:!1}),s=tg(90211),o=i/(2*ms),a=m=>(m+ms)*o,c=m=>(Hs-m)*o,l=(m,v)=>{r.fillStyle=r.strokeStyle=`rgb(${m*255|0},${v*255|0},0)`};l(0,.3),r.fillRect(0,0,i,t);for(let m=0;m<26;m++){l(0,.36+.12*s());let v=.006+s()*.024,g=.004+s()*.014;r.fillRect(a((s()-.5)*2*ms),c((s()-.5)*2*Hs),v*o,g*o)}await e();let u=(m,v,g,p,b,x,y=!1,A=.34)=>{l(A,.62),r.lineWidth=Math.max(1,x*.46*o),r.lineJoin="round";for(let S=0;S<b;S++){let w=(S-(b-1)/2)*x,E=[m,v],M=[g,p];y&&(E=[v,m],M=[p,g]);let _=M[0]-E[0],C=M[1]-E[1],D=Math.abs(C),L=Math.sign(_)||1,k=Math.sign(C)||1,U=(Math.abs(_)-D)/2;if(U<0)continue;let B=-L*k*w*.4142,J=[[E[0],E[1]+w],[E[0]+L*U+B,E[1]+w],[E[0]+L*(U+D)+B,M[1]+w],[M[0],M[1]+w]];r.beginPath(),J.forEach(([X,se],$)=>{let[me,Ye]=y?[se,X]:[X,se];$?r.lineTo(a(me),c(Ye)):r.moveTo(a(me),c(Ye))}),r.stroke();for(let[X,se]of[J[0],J[3]]){let[$,me]=y?[se,X]:[X,se];l(.95,.5),r.beginPath(),r.arc(a($),c(me),Math.max(1.2,x*.42*o),0,fi),r.fill(),l(A,.62)}}},h=fr/2;for(let m of[-1,1])u(m*(h-.001),.0125,m*.056,.0215,16,36e-5),u(m*(h-.001),.003,m*.06,-.0065,18,36e-5),u(m*(h-.001),.0085,m*.0185,.0085,26,4e-4),u(m*.004,Gi[1]-h,m*.029,-.0135,14,36e-5,!1),u(m*.018,.018,m*.033,.0305,12,36e-5),u(-.005,m*.0075,-.013,m*.031,11,36e-5,!0),u(m*.034,-.0225,m*.056,-.0135,10,36e-5),u(m*.009,-.0235,m*.024,-.0225,9,36e-5),u(m*.046,-.006,m*.062,-.002,9,36e-5),await e();u(.0205,.006,.03,0,13,36e-5,!0),u(-.005,.0045,-.017,.001,13,36e-5,!0);for(let m=0;m<i*.42;m++){let v=(s()-.5)*2*ms,g=(s()-.5)*2*Hs,p=1e-4+s()*12e-5;l(.75,.5),r.beginPath(),r.arc(a(v),c(g),Math.max(.9,p*o),0,fi),r.fill(),l(0,.2),r.beginPath(),r.arc(a(v),c(g),Math.max(.4,p*.45*o),0,fi),r.fill()}await e();let f=(m,v,g,p,b,x,y=.6)=>{l(1,.5);for(let A=0;A<x;A++)for(let S=0;S<b;S++)r.fillRect(a(m+(S+(1-y)/2)*g/b),c(v-(A+(1-y)/2)*p/x),Math.max(1,g/b*y*o),Math.max(1,p/x*y*o))};for(let m of[-1,1])f(m*.015-.004,.0335,.008,.0016,14,1),f(m*.061-.0012,.001,.0024,.01,1,12),f(m*.047-.0035,-.0115,.007,.003,8,3),f(m*.0165-.003,-.0065,.006,.004,6,4);r.lineWidth=9e-4*o,l(1,.5);for(let[m,v,g,p]of qo)r.strokeRect(a(m-g/2-4e-4),c(v+p/2+4e-4),(g+8e-4)*o,(p+8e-4)*o);for(let m of ng)r.beginPath(),r.arc(a(m),c(-.0168),.0074*o,Math.PI,fi),r.arc(a(m),c(-.0276),.0074*o,0,Math.PI),r.closePath(),r.stroke();let d=new ti(n);return d.anisotropy=8,d}function k_(){let i=ds(),{lathe:e,slab:t,pull:n,ribbon:r}=i,s=tg(5113),o=(h,f,d,m,v,g,p=3e-4,b=12e-5,x=3)=>t(d,m,p,[...bn(0,v-b),...Vn(b,v)],g,h,-f,x),a=[];for(let h=0;h<120;h++){let f=h/120*fi,d=Math.cos(f),m=Math.sin(f),v=2/2.7,g=Math.sign(d)*Math.abs(d)**v*ms,p=Math.sign(m)*Math.abs(m)**v*Hs,b=Math.sign(d)*Math.abs(d)**(2-v)/ms,x=Math.sign(m)*Math.abs(m)**(2-v)/Hs,y=Math.hypot(b,x)||1;a.push([g,p,b/y,x/y])}n(a,[...bn(-.0012,-1e-4),[1e-4,0,.6,.8]],0),o(...Gi,fr,fr,.001,9,6e-4);let c=fr/2+4e-4;for(let[h,f,d,m]of[[0,c,fr+.0024,8e-4],[0,-c,fr+.0024,8e-4],[c,0,8e-4,fr],[-c,0,8e-4,fr]])o(Gi[0]+h,Gi[1]+f,d,m,.0013,2,2e-4,1e-4,2);for(let[h,f]of U_)o(h,f,.0125,.015,.0011,1,2e-4);for(let[h,f,d,m]of qo)o(h,f,d,m,.0022,2,.0012,5e-4,6);for(let[h,f,d,m]of[[-.033,.0275,.013,.0075],[.033,.0275,.013,.0075],[-.047,-.013,.0095,.007],[.047,-.013,.0095,.007],[0,.03,.01,.0055],[-.016,-.013,.006,.006],[.016,-.013,.006,.006]])o(h,f,d,m,9e-4,1,2e-4);for(let h=0;h<6;h++)o(-.01+h*.004,-.0083,.0031,.0031,.0017,6,5e-4,3e-4);for(let h of[-1,1]){o(h*.015,.0333,.011,.003,.0012,6,4e-4);for(let d=0;d<16;d++)for(let m of[.0327,.0339])o(h*.015-.0046+d*613e-6,m,3e-4,7e-4,.00145,3,5e-5,5e-5,1);o(h*.06,-.004,.0036,.012,.0013,6,4e-4);let f=[];for(let d=0;d<=14;d++){let m=d/14*_n*1.15;f.push([h*(.0605+Math.sin(m)*.0085),.002-(1-Math.cos(m))*.0085])}f.push([h*.0705,-.023]),r([[h*.0585,.002],...f],-.001+2e-4,.0088,8)}for(let h of ng){t(.014,.0248,.007,[...bn(0,.0026),...Vn(6e-4,.0032)],6,h,.0222,10);for(let f of[-.0165,-.0279])e([...tn([.0052,.003],[.0052,.006]),...di(.0047,.006,5e-4,0,_n,4),...tn([.0047,.0065],[.0036,.0065]),...tn([.0036,.0065],[.0032,.0056])],2,h,-f,40),e(di(0,.0056-.006,.0068,.49*Math.PI,Math.PI/2,1).concat(tn([.0034,.0057],[0,.0062])),5,h,-f,32)}let l=(h,f,d,m=.001,v=55e-5)=>{let g=m*.24,p=m-2*g,b=v*.95,x=(y,A,S,w)=>o(h+(d?0:y),f+(d?y:0),d?v:A,d?A:v,w,S,6e-5,5e-5,1);x(-(p+g)/2,g,7,b),x((p+g)/2,g,7,b),x(0,p,4,b*.94)};for(let h of[-1,1])for(let f=0;f<9;f++)Math.abs(f-4)<4&&l(h*(fr/2-.0014),Gi[1]-.0088+f*.0022,!0),l(-.0088+f*.0022,Gi[1]+h*(fr/2-.0014),!1);for(let[h,f,d,m]of[[-.036,.019,4,2],[.033,.019,4,2],[-.0225,-.005,5,2],[.018,-.005,5,2],[-.0345,.001,2,6],[.033,.001,2,6],[-.057,.0215,3,3],[.054,.0215,3,3],[-.0185,-.0275,3,5],[.014,-.0275,3,5],[-.048,-.023,5,3],[.043,-.023,5,3],[-.0075,.0255,7,1],[-.027,-.011,4,2],[.022,-.011,4,2]])for(let v=0;v<m;v++)for(let g=0;g<d;g++)s()>.14&&l(h+g*.0016,f-v*.0012,s()>.86);let u=i.done();return u.rotateX(_n),u}var ig=`
vec3 camera(vec3 p, vec3 v, vec2 q) {
  float d = length(q); vec3 m = normalize(vec3(q * 0.62, 1.0)), k = normalize(vec3(-q * 0.80, 1.0));
  vec3 c = mirrored(p, reflect(-v, m), vec2(0.05)) * vec3(0.17, 0.10, 0.24) + mirrored(p, reflect(-v, k), vec2(0.12)) * vec3(0.030, 0.055, 0.040);
  c *= smoothstep(1.02, 0.90, d); c += vec3(0.010, 0.008, 0.014) * smoothstep(0.35, 0.95, d);
  return c * (1.0 - 0.75 * smoothstep(0.50, 0.46, d) * smoothstep(0.38, 0.42, d));
}`,z_="attribute float aKind; varying vec3 vP, vN, vL; varying float vKind; void main() { vL = position; vKind = aKind; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",B_=`
${Vi}
${ig}
uniform sampler2D tBoard; uniform float uLit; varying vec3 vP, vN, vL; varying float vKind;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 r = reflect(-v, n), c, matt = vec3(0.0); int kind = int(vKind + 0.5);
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i]; matt += room(n) * 2.0;
  float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0), low = smoothstep(0.0, 0.0012, vL.z), up = step(0.7, n.z);
  if (kind == 0) {
    // lacquer over copper; where the lacquer is left out, gold
    vec3 t = texture2D(tBoard, vec2(vL.x / ${(2*ms).toFixed(4)} + 0.5, vL.y / ${(2*Hs).toFixed(4)} + 0.5)).rgb; float bare = smoothstep(0.55, 0.85, t.r) * up;
    c = matt * mix(vec3(0.026, 0.030, 0.033) * (0.3 + 1.6 * t.g), vec3(0.44, 0.25, 0.090), smoothstep(0.1, 0.4, t.r) * 0.62) + mirrored(vP, r, vec2(0.10)) * F * 0.7;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.75 + matt * vec3(0.34, 0.20, 0.07), bare);
  } else if (kind == 1) c = matt * vec3(0.022, 0.0225, 0.024) + mirrored(vP, r, vec2(0.34)) * (F * 0.7 + 0.012);
  else if (kind == 2) {
    // (the shields: drawn from sheet, with a step near the edge and a few rows of holes)
    vec2 q = vec2(abs(vL.x) - ${qo[1][0].toFixed(4)}, vL.y - ${qo[1][1].toFixed(4)}), g = abs(q) - vec2(${(qo[1][2]/2).toFixed(5)}, ${(qo[1][3]/2).toFixed(5)}), h = q / 0.0029; float e = max(g.x, g.y), px = fwidth(e), tin = step(e, 0.0) * step(0.0018, vL.z) * up, hole = 0.0;
    vec3 m = n;
    if (tin > 0.5) {
      m = normalize(n + (g.x > g.y ? vec3(sign(q.x), 0.0, 0.0) : vec3(0.0, sign(q.y), 0.0)) * smoothstep(0.0004 + px, 0.0, abs(e + 0.0019)) * 0.55);
      vec2 o = floor(h + 0.5); hole = step(abs(o.x), 2.1) * step(abs(o.y), 2.1) * smoothstep(0.17 + px / 0.0029, 0.17 - px / 0.0029, length(h - o));
    }
    c = (mirrored(vP, reflect(-v, m), vec2(0.24)) * mix(0.52, 0.30, tin) + matt * mix(0.16, 0.12, tin)) * vec3(1.0, 1.0, 0.985) * (1.0 - 0.93 * hole);
  }
  else if (kind == 3) c = mirrored(vP, r, vec2(0.16)) * vec3(1.0, 0.71, 0.34) * 0.9 + matt * vec3(0.32, 0.19, 0.07);
  else if (kind == 4) c = matt * vec3(0.33, 0.235, 0.15) + mirrored(vP, r, vec2(0.22)) * F * 0.6;
  else if (kind == 5) c = camera(vP, v, vec2(vL.x - 0.032 * floor(vL.x / 0.032 + 0.5), abs(vL.y + 0.0222) - 0.0057) / 0.0034);
  else if (kind == 6) c = matt * vec3(0.016, 0.0165, 0.018) + mirrored(vP, r, vec2(0.22)) * F * 0.8;
  else if (kind == 7) c = mirrored(vP, r, vec2(0.20)) * vec3(0.66, 0.66, 0.64) + matt * 0.12;
  else if (kind == 8) { float l = abs(fract(vL.y / 0.00062) - 0.5), w = fwidth(vL.y / 0.00062); c = matt * mix(vec3(0.30, 0.150, 0.030), vec3(0.62, 0.36, 0.11), smoothstep(0.22 + w, 0.22 - w, l) * (1.0 - smoothstep(0.4, 1.2, w))) + mirrored(vP, r, vec2(0.08)) * F * 1.2; }
  else {
    // the piece the main chip sits on: dark green laminate, with a fine field of gold round the chip
    vec2 q = vL.xy - vec2(${Gi[0].toFixed(4)}, ${Gi[1].toFixed(4)}), g = q / 0.00046; float px = length(fwidth(g)), d = length(fract(g) - 0.5), m = max(abs(q.x), abs(q.y));
    float dot_ = smoothstep(0.27 + px * 0.7, 0.27 - px * 0.7, d) * smoothstep(1.4, 0.5, px) * step(0.0068, m) * step(m, 0.0098) * up;
    c = matt * vec3(0.012, 0.030, 0.024) + mirrored(vP, r, vec2(0.12)) * F;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.8 + matt * vec3(0.32, 0.19, 0.07), dot_);
    c *= 1.0 - 0.7 * smoothstep(0.0016, 0.0, m - ${(kr/2).toFixed(4)});
  }
  c *= mix(0.55, 1.0, max(low, up)) * uLit * 2.6;   // (it is lit from close by, more than what stands in the studio)
  c /= 1.0 + 0.35 * max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c, 1.0);
}`,H_=`
${Vi}
${ig}
uniform float uScan, uLamp, uBoxes; uniform vec3 uScanAx, uLampA, uLampB; varying vec3 vP, vN, vL, vE;
void main() {
  if (dot(vP, uScanAx) < uScan) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), r = reflect(-v, n); float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec2 q = vL.xy - vE.xy / vE.z * 0.0022; q.y = abs(q.y) - 0.0057; q /= 0.0044; float d = length(q);
  vec3 c = vec3(0.0025) + uBoxes * (d < 0.80 ? camera(vP, v, q / 0.80) * 1.3
    : (mirrored(vP, reflect(-v, normalize(vec3(q / d * (d < 0.92 ? -0.5 : 0.45), 1.0))), vec2(0.35)) * 0.045 + 0.004) * smoothstep(1.03, 0.99, d));
  c += mirrored(vP, r, vec2(0.015 + min(0.6, length(fwidth(n))))) * F * 1.4 * uBoxes;
  // (and the tall lamp, as it goes by)
  vec3 a = uLampA - vP, ab = uLampB - uLampA; float ra = dot(r, ab), t = clamp((dot(r, a) * ra - dot(a, ab)) / max(dot(ab, ab) - ra * ra, 1e-6), 0.0, 1.0);
  c += ${pd} * uLamp * F * 9.0 * smoothstep(0.99990, 0.99998, dot(normalize(a + ab * t), r));
  gl_FragColor = vec4(c, 1.0);
}`,V_=`
${Vi}
uniform float uScan, uClear; uniform vec3 uScanAx; varying vec3 vP, vN;
void main() {
  float s = uScan - dot(vP, uScanAx); if (s < 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float e = 1.0 - max(0.0, dot(n, v)), F = 0.035 + 0.965 * e * e * e * e * e;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.10)) * F * 0.55 + vec3(0.92, 0.95, 1.0) * 0.085 * e * e * e;
  c += ${pd} * exp(-s / max(0.06, 1.0 - abs(dot(n, uScanAx))) * 1000.0) * 0.8;
  gl_FragColor = vec4(c * uClear, 1.0);
}`;async function rg({quest:i,renderer:e,pause:t,coarse:n,studio:r,wafer:s}){let o=new xt,a={uLampA:{value:ps(0,0,1)},uLampB:{value:ps(0,1,1)},uLamp:{value:0},uScan:{value:-1},uScanAx:{value:ps(1,.16,.06).normalize()},uClear:{value:1},uBoxes:{value:0},uLit:{value:1}},c=Vo(i);await t();let l=await new Promise((Te,we)=>new hr().parse(c,"",et=>Te(et.scene),we));await t(),l.updateMatrixWorld(!0);let u=[];l.traverse(Te=>{Te.isMesh&&u.push(Te)});let h=new xn().setFromObject(l),f=h.getCenter(ps(0,0,0)),d=ps(0,0,0);l.position.sub(f),l.updateMatrixWorld(!0),h.translate(f.clone().negate());let m=h.getSize(ps(0,0,0)),v=-1e9,g=new xn,p=(Te,we)=>{for(let et of u){let ee=et.geometry.attributes.position;for(let de=0;de<ee.count;de+=Te)we(d.fromBufferAttribute(ee,de).applyMatrix4(et.matrixWorld))}};p(7,Te=>{v=Math.max(v,Te.z)}),p(3,Te=>{Te.z>v-.03&&Te.y<.012&&Math.abs(Te.x)<.0835&&g.expandByPoint(Te)});let b=g.getCenter(ps(0,0,0));await t();let x=new yt({uniforms:{...r.U,...a},vertexShader:"varying vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:V_,transparent:!0,depthWrite:!1,blending:vn,side:n?$n:Dt}),y=new xt;for(let Te of u){let we=new ke(Te.geometry,x);Te.matrixWorld.decompose(we.position,we.quaternion,we.scale),we.renderOrder=5,y.add(we)}o.add(y),await t(!0);let A=await gl(e,new us,.04);await t();let S=new Set;for(let Te of u){let we=Te.material;S.has(we)||(S.add(we),we.envMap=A,we.envMapIntensity=0,we.roughness!==void 0&&(we.roughness=Math.max(we.roughness,.42)),we.onBeforeCompile=et=>{Object.assign(et.uniforms,r.U,a),et.vertexShader=et.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),et.fragmentShader=et.fragmentShader.replace("void main() {",`${Vi}
        uniform float uScan, uLamp, uBoxes; uniform vec3 uScanAx, uLampA, uLampB; varying vec3 vScW;
        // a tall thin lamp: what falls on a surface from four places along it, and its long shine
        vec3 lamplight(vec3 p, vec3 n, vec3 v, vec3 matt, vec3 f0, float rough) {
          vec3 a = uLampA - p, ab = uLampB - uLampA; float d = 0.0;
          for (int i = 0; i < 4; i++) { vec3 l = a + ab * (float(i) + 0.5) * 0.25; float q = dot(l, l); d += max(0.0, dot(l, n)) / (q * sqrt(q)); }
          d *= length(ab) * 0.25;
          vec3 r = reflect(-v, n); float ra = dot(r, ab), t = clamp((dot(r, a) * ra - dot(a, ab)) / max(dot(ab, ab) - ra * ra, 1e-6), 0.0, 1.0);
          vec3 l = a + ab * t; float far = length(l); l /= far; vec3 h = normalize(l + v);
          float k = rough * rough, nh = max(0.0, dot(n, h)), q = nh * nh * (k * k - 1.0) + 1.0, nl = max(0.0, dot(n, l));
          float f = pow(1.0 - max(0.0, dot(h, v)), 5.0);
          return (matt * d * 0.034 + (f0 + (1.0 - f0) * f) * min(k / (q * q), 26.0) * nl * 0.026 / far) * uLamp;
        }
        void main() {
          float scS = dot(vScW, uScanAx) - uScan; if (scS < 0.0) discard;`).replace("#include <opaque_fragment>",`vec3 scN = inverseTransformDirection(normal, viewMatrix), scV = normalize(cameraPosition - vScW), scF = material.specularColor + (1.0 - material.specularColor) * pow(1.0 - max(0.0, dot(scN, scV)), 5.0) * 0.6;
          outgoingLight += lamplight(vScW, scN, scV, material.diffuseColor, material.specularColor, max(material.roughness * 0.5, 0.2));
          // the studio's three soft boxes, as they fall on it and as it mirrors them
          vec3 scL = mirrored(vScW, reflect(-scV, scN), vec2(material.roughness * material.roughness * 0.9 + 0.04)) * scF;
          for (int i = 0; i < 3; i++) scL += material.diffuseColor * lE[i] * falls(i, vScW, scN);
          outgoingLight += scL * uBoxes;
          outgoingLight += ${pd} * exp(-scS / max(0.06, 1.0 - abs(dot(scN, uScanAx))) * 900.0) * 0.9;
          #include <opaque_fragment>`)},we.customProgramCacheKey=()=>"now-headset")}o.add(l);let w=ds();w.slab(.0139,.0287,.00694,[...bn(-.001,2e-4),...Vn(3e-4,5e-4)],0,0,0,18);let E=w.done();E.rotateX(_n);let M=new yt({uniforms:{...r.U,...a},fragmentShader:H_,vertexShader:"varying vec3 vP, vN, vL, vE; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; vE = transpose(mat3(modelMatrix)) * (cameraPosition - vP); gl_Position = projectionMatrix * viewMatrix * w; }"}),_=new xt;o.add(_);for(let[Te,we,et]of D_){let ee=new ke(E,M);ee.position.set(b.x+Te,b.y+F_,we),ee.rotation.set(N_,et,0,"YXZ"),_.add(ee)}let C=new xt,D=[];o.add(C),((Te,we)=>{D.push([Te,we]),C.add(Te)})(new cr(15330802,1710099,1),.035);let k=new xt;k.position.set(b.x,b.y,v-.0225),o.add(k);let U=await O_(n?2048:3072,t);await t();let B=new yt({uniforms:{...r.U,tBoard:{value:U},uLit:a.uLit},vertexShader:z_,fragmentShader:B_,side:Dt}),J=new ke(k_(),B);J.frustumCulled=!1,k.add(J);let X=ps(b.x+Gi[0],b.y+Gi[1],k.position.z+.0018),se=kr/2,$=new Rt;$.setAttribute("position",new pt([-se,-se,0,se,-se,0,se,se,0,-se,se,0],3)),$.setAttribute("normal",new pt([0,0,1,0,0,1,0,0,1,0,0,1],3)),$.setAttribute("aC",new pt(new Array(12).fill(0),3)),$.setAttribute("aS",new pt(new Array(16).fill(0),4)),$.setIndex([0,1,2,0,2,3]);let me=new ke($,s.mat);me.position.copy(X),me.frustumCulled=!1,o.add(me);let Ye=ds();Ye.slab(kr,kr,1e-4,bn(9e-4,.00178),1,Gi[0],-Gi[1],1);let Qe=Ye.done();Qe.rotateX(_n);let Q=new ke(Qe,B);Q.frustumCulled=!1,k.add(Q),await t();let ue=-m.x*.62,Fe=m.x*.62;function ye(Te,we,et,ee){a.uScan.value=Te<=0?-1:ue+(Fe-ue)*Te,a.uClear.value=we,a.uLamp.value=ee,a.uBoxes.value=et,l.visible=_.visible=Te<1,y.visible=Te>0&&we>.002,k.visible=me.visible=Te>0;for(let[de,F]of D)de.intensity=F*et;for(let de of S)de.envMapIntensity=.12*et}function He(){l.visible=_.visible=y.visible=k.visible=me.visible=!0}return{group:o,update:ye,showAll:He,U:a,SOCW:X,q3:l,panes:_}}var Xo=.186,dr=.027,Wi=.0195,gs=.3,Wa=.166,Pn=-.058,pr=-.205,qa=.224;function G_(){let i=ds(),{lathe:e,slab:t,screw:n}=i;t(.54,.8,.034,[...fs(.004,Pn-.112),...bn(Pn-.108,Pn-.005),...Vn(.005,Pn)],6,0,.115);for(let s of[-.2,.2])for(let o of[-.22,.45])e(tn([.03,-Xo],[.03,Pn-.11]),2,s,o,32);for(let s of[-qa,qa])t(.022,.76,.0025,[...bn(Pn-.001,Pn+.0065),[.0035,Pn+.0085,1,0],[.0035,Pn+.0105,1,0],...bn(Pn+.0125,Pn+.0155),...Vn(.0012,Pn+.017)],3,s,.112,3);t(.232,.15,.022,[...bn(Pn-.001,Pn+.011),...Vn(.003,Pn+.014)],1,0,pr);for(let s of[-.098,.098])for(let o of[-.055,.055])n(s,pr+o,Pn+.0165,.0058);t(.156,.098,.016,[...bn(Pn+.013,.452),...Vn(.005,.457)],1,0,pr);for(let s of[-.046,.046])t(.012,.008,.0038,[...bn(Pn+.02,.44),...Vn(.001,.441)],3,s,pr+.051);t(.12,.14,.012,[...fs(.003,.15),...bn(.153,.1715),...Vn(.003,.1745)],2,0,pr+.11),t(.07,.12,.01,[...fs(.003,.274),...bn(.277,.285),...Vn(.003,.288)],2,0,pr+.095),t(.074,.16,.012,[...fs(.003,.39),...bn(.393,.42),...Vn(.003,.423)],2,0,pr+.115),e([...tn([0,dr+.0012],[Wi,dr+.0012]),...tn([Wi,dr+.0012],[Wi+5e-4,dr-6e-4])],5,0,0,72),e([...tn([Wi+5e-4,dr+.001],[Wi+.0015,dr-.001]),...di(Wi+.0048,dr+6e-4,.0016,-_n,0,3),...tn([Wi+.0064,dr+6e-4],[Wi+.0064,.035])],3,0,0,96),e([...tn([Wi+.0072,.035],[.044,.059]),...tn([.044,.059],[.044,.064])],2,0,0,96);let r=(s,o,a,c,l=.0014)=>e([...tn([s-.008,o],[s-l,o]),...di(s-l,o+l,l,-_n,0,3),...tn([s,o+l],[s,a-l]),...di(s-l,a-l,l,0,_n,3),...tn([s-l,a],[s-.012,a])],c,0,0,128);r(.052,.064,.072,3),r(.0495,.072,.1,2);for(let s=0;s<3;s++)r(.0508,.0765+s*.0072,.08+s*.0072,2,6e-4);r(.059,.1,.15,3,.002),r(.073,.15,.158,3,.0018);for(let s=0;s<12;s++){let o=(s+.5)/12*fi;n(Math.cos(o)*.0665,Math.sin(o)*.0665,.1605,.0034)}r(.06,.158,.2045,2,.0016),r(.086,.204,.21,3,.0016),r(.0555,.21,.226,2),e([...tn([.0555,.226],[.0455,.244])],2,0,0,96),r(.048,.244,.252,3),e(tn([.04,.2505],[0,.2505]),5,0,0,64);for(let s of[-.055,.055])for(let o of[-.055,.055])e(tn([.005,.21],[.005,.2885]),3,s,o,24);for(let[s,o,a,c]of[[0,.0585,.134,.017],[0,-.0585,.134,.017],[.0585,0,.017,.1],[-.0585,0,.017,.1]])t(a,c,.0025,[...fs(.0012,.288),...bn(.2892,.2968),...Vn(.0012,.298)],1,s,o,4);return t(.106,.106,.0015,[...bn(.2982,.3042)],7,0,0,3),e([...tn([0,.3625],[.0285,.3625])],5,0,0,64),r(.037,.36,.369,3),e([...tn([.035,.369],[.048,.386]),...tn([.048,.386],[.048,.426]),...di(.044,.426,.004,0,_n),...tn([.044,.43],[0,.43])],2,0,0,96),i.done()}function W_(){let i=ds(),{lathe:e,slab:t,screw:n}=i;e([...tn([.06,-.026],[.06,-.014]),...tn([.06,-.014],[Wa-.003,-.014]),...di(Wa-.003,-.011,.003,-_n,0),...di(Wa-.0022,-.0022,.0022,0,_n),...tn([Wa-.0022,0],[0,0])],0,0,0,160),t(.392,.372,.03,[...fs(.003,-.0562),...bn(-.0532,-.04),[.0015,-.0392,.5,.86],[.0015,-.0374,.5,-.86],...bn(-.0366,-.026),...Vn(.004,-.022)],1);for(let r of[-.176,.176])for(let s of[-.166,.166])n(r,s,-.0195,.0062);for(let r of[-qa+.004,qa-.004])for(let s of[-.122,.122]){t(.052,.084,.005,[...fs(.002,Pn+.004),...bn(Pn+.006,-.029),...Vn(.0025,-.0262)],2,r,s);for(let o of[-.028,.028])n(r+Math.sign(r)*.01,s+o,-.024,.004)}for(let r of[-.1855,.1855])t(.013,.262,.0012,[...bn(-.0222,-.0085),...Vn(.001,-.0075)],3,r,0,3);return i.done()}var sg=`
attribute float aKind, aIn; uniform float uFlip, uFloor;
varying vec3 vP, vN, vL; varying float vKind, vIn;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0); vL = position; vP = w.xyz; vN = normal; vKind = aKind; vIn = aIn;
  if (uFlip > 0.5) w.y = 2.0 * uFloor - w.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,og=`
${Vi}
uniform float uFlip, uFloor, uEdge, uLit, uWork, uGrown, uLayer; uniform vec3 uAt, uStage, uField;
varying vec3 vP, vN, vL; varying float vKind, vIn;
float grain(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3.0 - 2.0 * f); float n = i.x + i.y * 57.0; return mix(mix(hash1(n), hash1(n + 1.0), f.x), mix(hash1(n + 57.0), hash1(n + 58.0), f.x), f.y); }
// (on a tall screen the words stand over it: its light ends under them. uTop: how high up the screen, and how soon)
uniform vec2 uTop; float clear() { float k = clamp((uTop.x - gl_FragCoord.y) * uTop.y, 0.0, 1.0); return k * k * (3.0 - 2.0 * k); }
float edge(vec3 q) { return q.x + 0.13 * q.y + 0.10 * q.z - uEdge; }
`,q_=`
${og}
${Fl}
uniform vec4 uDisc; uniform vec3 uDiscN, uSpot; uniform float uDim;
// how much of a look the wafer covers (o, d; the look opens by k)
float wafer(vec3 o, vec3 d, float k) {
  float e = dot(d, uDiscN); if (abs(e) < 1e-3) return 0.0;
  float t = dot(uDisc.xyz - o, uDiscN) / e; if (t < 0.0004) return 0.0;
  float w = k * t + 0.0005; return smoothstep(uDisc.w + w, uDisc.w - w, distance(o + d * t, uDisc.xyz));
}
float bend = 0.0;   // (where a shape turns within a pixel it mirrors more of the room: no glitter)
vec3 seen(vec3 p, vec3 r, float rough, float w) {
  vec3 l = mirrored(p, r, vec2(rough + bend)); if (w > 0.5) l = mix(l, vec3(0.05, 0.051, 0.054), wafer(p, r, rough));
  // (and two wide pale walls far behind the camera, which are what black metal shows its shape by)
  float far = max(0.0, dot(r, vec3(-0.58, 0.30, 0.757))), side = max(0.0, dot(r, vec3(0.62, 0.12, 0.775))); return l + vec3(0.125, 0.129, 0.139) * (far * far + 1.3 * side * side * side);
}
// a mirror drawn out one way, as turned and brushed steel are: several looks along g
vec3 brushed(vec3 p, vec3 v, vec3 n, vec3 g, float wide, float rough, float bars, float w) {
  vec3 c = vec3(0.0);
  for (int i = 0; i < TAPS; i++) {
    float o = (float(i) + 0.5) / float(TAPS) * 2.0 - 1.0; vec3 m = normalize(n + g * o * abs(o) * wide), r = reflect(-v, m);
    vec3 l = seen(p, r, rough, w); if (bars > 0.5) l *= 1.0 - 0.94 * barred(p, r, rough);
    c += l * (1.15 - 0.45 * abs(o));
  }
  return c / (float(TAPS) * 0.92);
}
// the mark: a small arrow let into the rim, which the wafer's notch has to meet
float mark(vec3 at, float r) { float px = 0.7 * fwidth(r), w = (r - 0.1528) * 0.42; return smoothstep(w + px, w - px, abs(at.x)) * smoothstep(0.1628 + px, 0.1628 - px, r) * step(0.1528, r) * step(0.0, at.z); }
void main() {
  if (vP.y > uGrown) discard;   // (not printed yet)
  vec3 v = normalize((uFlip > 0.5 ? vec3(cameraPosition.x, 2.0 * uFloor - cameraPosition.y, cameraPosition.z) : cameraPosition) - vP);
  vec3 n = normalize(vN), at = vL, big = vP - uAt; int kind = int(vKind + 0.5);
  bend = min(0.7, length(fwidth(n)) * 0.9);
  if (dot(n, v) < 0.0) n = -n;
  float r = length(at.xz), y = at.y, top = step(0.7, n.y); vec3 e = vec3(at.x, 0.0, at.z) / max(r, 1e-4);
  bool stage = STAGE > 0.5, low = stage || kind == 6;
  // what stands in its own way: under the plate, round the stage and the tower on the granite, down by the floor
  float shade = 1.0;
  if (stage && kind == 1) shade = top > 0.5 ? (r < PLATE_R ? 0.12 : 1.0 - 0.72 * exp(-(r - PLATE_R) / 0.011)) : mix(0.35, 1.0, smoothstep(-0.056, -0.030, y)) * (1.0 - 0.8 * smoothstep(0.0020, 0.0006, abs(y + 0.0383)));
  if (kind == 0 && y < -0.0008) shade = 0.35 + 0.65 * smoothstep(-0.014, 0.0, y);
  if (stage && kind == 3) shade = mix(0.35, 1.0, smoothstep(-0.022, -0.012, y));
  if (kind == 6) {
    if (top > 0.5) {
      vec2 q = abs(big.xz - uStage.xz) - vec2(0.166, 0.156); float d = length(max(q, 0.0)) - 0.030, far = max(0.0, d);
      shade = (1.0 - 0.80 * exp(-far / 0.010)) * (1.0 - 0.42 * exp(-far / 0.060)) * step(-0.004, d);
      q = abs(big.xz - vec2(0.0, BACK_Z)) - vec2(0.094, 0.053); shade *= 1.0 - 0.7 * exp(-max(0.0, length(max(q, 0.0)) - 0.022) / 0.014);
      q = abs(vec2(abs(big.x) - RAIL_X, big.z - 0.112)) - vec2(0.011, 0.380); shade *= 1.0 - 0.6 * exp(-max(0.0, length(max(q, 0.0))) / 0.007);
    } else shade = mix(0.35, 1.0, smoothstep(-0.170, -0.070, y));
  }
  if (!stage && kind != 6 && y < 0.0) shade = mix(0.5, 1.0, smoothstep(-0.058, 0.0, y));
  // what falls on it, less what the lens, the tower and the wafer keep away
  vec3 keep = vec3(1.0, 1.0, 1.0); float w = low ? 1.0 : 0.0, open_ = 1.0;
  if (low) {
    for (int i = 0; i < 2; i++) { vec3 l = normalize(lC[i] - vP); keep[i] = 1.0 - max(barred(vP + n * 0.0006, l, 0.20) * 0.85, wafer(vP + n * 0.0004, l, 0.30)); }
    open_ = 1.0 - 0.75 * wafer(vP, n, 0.9);
  }
  // the light it prints with, thrown back by the wafer
  vec3 fl = uField - vP; float fd = dot(fl, fl); vec3 fn = fl * inversesqrt(fd);
  vec3 thrown = vec3(0.86, 0.83, 1.0) * uWork * max(0.0, dot(n, fn)) * max(0.0, -fn.y) * 0.00030 / (fd + 0.00008);
  float s_ = edge(big), wide_ = 0.7 * fwidth(s_) + 1e-5, real = smoothstep(-wide_, wide_, s_);
  vec3 c = vec3(0.0);
  if (real > 0.0) {
    vec3 matt = room(n) * 2.0; for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i] * keep[i]; matt *= open_;
    if (kind == 0) {
      if (top > 0.5) {
        // turned: fine rings, each cut a hair differently; and a few deeper ones that hold a wafer down
        float px = fwidth(r), k = r / 0.00042, f = smoothstep(0.9, 0.25, px / 0.00042), lean = (hash1(floor(k)) - 0.5) * 0.05 * f + (hash1(floor(r / 0.0045) + 9.0) - 0.5) * 0.012;
        float deep = 0.0; for (int i = 0; i < 4; i++) { float q = abs(r - (0.026 + 0.0375 * float(i))); deep = max(deep, smoothstep(0.0011 + px, 0.0011 - px * 0.5, q)); }
        float mk = mark(at, r);
        c = brushed(vP, v, normalize(n + e * lean), e, 0.17, 0.035, 1.0, 1.0) * vec3(0.63, 0.615, 0.59) * (1.0 - 0.8 * deep) + matt * 0.10;
        c = mix(c, vec3(1.0, 0.70, 0.26) * (0.035 + 0.95 * dot(matt, vec3(0.33))), mk);
      } else c = brushed(vP, v, n, vec3(0.0, 1.0, 0.0), 0.12, 0.05, 1.0, 1.0) * vec3(0.62, 0.61, 0.59) + matt * 0.06;
      c += thrown * 0.3;
    } else if (kind == 1) {
      // satin steel, brushed along
      vec3 g = top > 0.5 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0); float k = (top > 0.5 ? at.z : at.y) / 0.00055, f = smoothstep(0.9, 0.25, fwidth(k)), q = top > 0.5 ? at.x : at.x + at.z;
      float lean = (hash1(floor(k) + floor(q * 9.0 + hash1(floor(k)) * 7.0) * 3.7) - 0.5) * 0.045 * f;
      c = brushed(vP, v, normalize(n + g * lean), g, 0.30, 0.13, w, w) * vec3(0.42, 0.425, 0.435) + (matt + thrown) * vec3(0.150, 0.152, 0.156);
    } else if (kind == 2) {
      float F = 0.045 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
      c = (stage || y < 0.0 ? seen(vP, reflect(-v, n), 0.2, 0.0) : brushed(vP, v, n, vec3(0.0, 1.0, 0.0), 0.35, 0.14, 0.0, 0.0)) * (0.115 + 0.5 * F) + (matt + thrown * 1.6) * vec3(0.024, 0.0245, 0.0260);
    } else if (kind == 5) {
      // glass, deep and coated; and full of soft light while it prints
      vec3 rr = reflect(-v, n); float q = y > 0.3 ? r / 0.0285 : y > 0.2 ? r / 0.040 : r / GLASS_R; q = min(q, 1.0);
      c = seen(vP, rr, 0.03, 0.0) * vec3(0.16, 0.10, 0.20) + vec3(0.004, 0.003, 0.006);
      c += vec3(0.86, 0.82, 1.0) * uWork * (y > 0.2 ? 0.5 : 1.0) * (0.35 + 1.5 * exp(-q * q * 5.0)) * smoothstep(1.02, 0.86, q);
    } else if (kind == 6) {
      // dark granite, polished: pale and black crystals under a hard shine (told apart only from near)
      vec2 g = (top > 0.5 ? big.xz : vec2(big.x + big.z, big.y)) / 0.0010; float px = length(fwidth(g));
      float grit = 1.0 + smoothstep(1.1, 0.35, px) * (smoothstep(0.62, 0.95, grain(g)) * 1.1 - smoothstep(0.50, 0.90, grain(g * 0.71 + 31.0)) * 0.55) + smoothstep(3.0, 1.0, px) * (grain(g * 0.31 + 7.0) - 0.5) * 0.22;
      vec3 rr = reflect(-v, n); float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
      c = matt * vec3(0.075, 0.077, 0.082) * grit + vec3(0.42, 0.44, 0.49) * exp(-rr.y * rr.y * 7.0) * max(0.0, -rr.z) * F + (seen(vP, rr, 0.05, 1.0) - lamp(2, vP, rr, vec2(0.05))) * (1.0 - 0.9 * barred(vP, rr, 0.05)) * F * 1.3 + thrown * 0.05;
    } else if (kind == 3) {
      vec3 g = top > 0.5 ? e : vec3(0.0, 1.0, 0.0);
      c = brushed(vP, v, n, g, 0.13, 0.05, w, w) * vec3(0.60, 0.59, 0.575) + (matt + thrown * 2.0) * 0.07;
    } else discard;   // (the clear mask is drawn by itself)
  }
  vec3 p = vec3(0.0);
  if (real < 1.0) {
    // printed: a thread of plastic, laid down layer by layer. On the walls the layers lie on each other
    // like cords, on a slope they show as steps; on top the thread goes three times round the edge and
    // then to and fro between
    float up = abs(n.y), k = at.y / uLayer, px = fwidth(k), a = fract(k) - 0.5, fa = smoothstep(0.40, 0.15, px) * (1.0 - smoothstep(0.93, 0.995, up));
    vec3 dx = dFdx(vP), dy = dFdy(vP), ex = cross(dy, n), ey = cross(n, dx), in_ = dFdx(vIn) * ex + dFdy(vIn) * ey; in_ *= sign(dot(dx, ex)) / max(length(in_), 1e-9);
    float round_ = step(vIn, 3.0 * THREAD), row = mix((at.x + at.z) * 0.7071, vIn, round_) / THREAD, pr = length(vec2(dot(dx, vec3(0.7071, 0.0, 0.7071)), dot(dy, vec3(0.7071, 0.0, 0.7071)))) / THREAD;
    float b = fract(row) - 0.5, flat_ = smoothstep(0.97, 0.999, up), fb = smoothstep(0.42, 0.16, pr) * flat_;
    vec3 across_ = mix(vec3(0.7071, 0.0, 0.7071), in_, round_), g = mix(vec3(0.0, 1.0, 0.0), across_, flat_);
    // (round again to flat over the last pixel of each, or its edge would run in steps on a coarse screen)
    vec3 m = normalize(n + vec3(0.0, 1.0, 0.0) * a * smoothstep(0.5, 0.5 - 1.5 * px, abs(a)) * 1.7 * fa + across_ * b * smoothstep(0.5, 0.5 - 1.5 * pr, abs(b)) * 0.9 * fb);
    float seam = 1.0 - 0.55 * fa * smoothstep(0.24 - 0.5 * px, 0.5 + 0.5 * px, abs(a)) - 0.38 * fb * smoothstep(0.28 - 0.5 * pr, 0.5 + 0.5 * pr, abs(b));
    vec3 l = vec3(0.0); for (int i = 0; i < 3; i++) l += falls(i, vP, m) * lE[i] * keep[i] * (i == 1 ? 1.25 : i == 2 ? 0.55 : 1.0);
    l = (l + room(n) * 1.2) * open_;
    float own = 1.0 + 0.10 * (hash1(floor(k)) - 0.5) * fa + 0.07 * (hash1(floor(row) + 40.0 * round_) - 0.5) * fb;   // (no two are quite alike)
    p = (l + vec3(0.095, 0.098, 0.106) * max(0.0, dot(m, vec3(-0.40, 0.25, 0.88)))) * vec3(0.90, 0.885, 0.86) * seam * own;
    if (kind == 0 && up > 0.7) p = mix(p, l * vec3(1.0, 0.52, 0.06), mark(at, r));
    // (and each cord shines a little, so a wall of them has the sheen of silk)
    p += seen(vP, reflect(-v, normalize(m - g * dot(m, g) * 0.8)), 0.40, 0.0) * (0.055 + 0.5 * pow(1.0 - max(0.0, dot(n, v)), 5.0)) * seam;
    // the layers just laid are still warm
    float fresh = uGrown - vP.y; p += vec3(1.0, 0.62, 0.30) * (exp(-fresh / 0.016) * 0.16 + exp(-fresh / 0.0022) * 0.9) * step(uGrown - uAt.y, 0.46);
  }
  c = mix(p, c, real) * shade;
  // it stands in a pool of light, round where the wafer is; the rest of it goes off into the dark
  c *= mix(0.10, 1.0, exp(-dot(vP - uSpot, vP - uSpot) * uDim));
  // where one gives way to the other: an edge as of a cut, which catches the light
  float px = fwidth(s_), lip = smoothstep(0.0011 + px, 0.0, abs(s_ - 0.0008)), under = exp(-max(0.0, -s_) / 0.006) * step(s_, 0.0);
  c *= 1.0 - 0.45 * under; c += vec3(1.0, 0.93, 0.82) * lip * 0.34 * (0.25 + 0.75 * shade);
  // (where it is not lit it is no black shape before the wall either: it isn't there yet)
  float there = uLit * (low ? 1.0 : clear());
  if (uFlip > 0.5) c *= there * 0.26 * exp(-max(0.0, vP.y - uFloor) * 9.0);
  else c = mix(wall(), c, there);
  gl_FragColor = vec4(c, 1.0);
}`,X_=`
${og}
uniform sampler2D tChip;
void main() {
  if (edge(vP - uAt) < 0.0 || vP.y > uGrown) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float F = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 c = mirrored(vP, reflect(-v, n), vec2(0.03)) * F;
  if (n.y > 0.7) {
    vec2 q = vL.xz / 0.094 + 0.5; float in_ = step(abs(q.x - 0.5), 0.5) * step(abs(q.y - 0.5), 0.5);
    vec3 t = texture2D(tChip, vec2(q.x, 1.0 - q.y) * FIELD).rgb; float open_ = smoothstep(0.36, 0.56, t.r);
    c += in_ * (vec3(0.86, 0.82, 1.0) * uWork * (0.05 + 0.85 * open_) * (0.55 + 0.45 * exp(-dot(vL.xz, vL.xz) * 900.0)) + (1.0 - open_) * mirrored(vP, reflect(-v, n), vec2(0.08)) * 0.20);
  } else c += vec3(0.50, 0.55, 0.56) * (falls(0, vP, vec3(0.0, 1.0, 0.0)) * 0.5 + 0.05) + vec3(0.80, 0.78, 1.0) * uWork * 0.30;   // (its cut edge gathers the light)
  gl_FragColor = vec4(c * uLit * clear(), 1.0);
}`,j_=`
${Vi}
uniform float uFloor, uLit, uPool; uniform vec4 uFoot; varying vec3 vP;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = vec3(0.0, 1.0, 0.0); float F = 0.04 + 0.6 * pow(1.0 - v.y, 5.0);
  vec2 q = abs(vP.xz - uFoot.xy) - uFoot.zw; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float foot = uFoot.z > 0.0 ? smoothstep(-0.01, 0.16, d) * 0.85 + 0.15 : 1.0;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.36)) * F * 0.55, l = vec3(0.0);
  for (int i = 0; i < 2; i++) l += falls(i, vP, n) * lE[i];
  c += l * 0.030; c *= foot * uPool * exp(-dot(vP.xz - uFoot.xy, vP.xz - uFoot.xy) * 3.2);
  gl_FragColor = vec4(c, 1.0);
}`;function ag({studio:i,coarse:e,chip:t}){let n=()=>new I,r={...i.U,...i.wall,uFloor:{value:0},uEdge:{value:-9},uLit:{value:1},uWork:{value:0},uGrown:{value:1e3},uLayer:{value:.003},uAt:{value:n()},uStage:{value:n()},uField:{value:n()},uSpot:{value:n()},uDim:{value:5},uTop:{value:new ae(1e6,1)},uDisc:{value:new Et(0,9,0,.15)},uDiscN:{value:new I(0,1,0)}},s=(x,y)=>new yt({uniforms:{...r,uFlip:{value:y}},vertexShader:sg,fragmentShader:q_,side:Dt,defines:{TAPS:e?4:6,STAGE:x?"1.0":"0.0",PLATE_R:Wa.toFixed(4),GLASS_R:Wi.toFixed(4),BACK_Z:pr.toFixed(4),RAIL_X:qa.toFixed(4),THREAD:"0.0034"}}),o=new xt,a=new xt,c=G_(),l=W_(),u=[],h=[];for(let[x,y,A]of[[c,u,!1],[l,h,!0]])for(let S of[0,1]){let w=new ke(x,s(A,S));w.frustumCulled=!1,(S?a:o).add(w),y.push(w)}let f=ds();f.slab(.106,.106,.0015,[...bn(.2982,.3042)],7,0,0,3);let d=new ke(f.done(),new yt({uniforms:{...r,uFlip:{value:0},tChip:{value:t}},vertexShader:sg,fragmentShader:X_,defines:{FIELD:Go.toFixed(1)},side:Dt,transparent:!0,depthWrite:!1,blending:vn}));d.frustumCulled=!1,o.add(d),u.push(d);let m={...i.U,uFloor:r.uFloor,uLit:r.uLit,uPool:{value:1},uFoot:{value:new Et(0,0,0,0)}},v=new ke(new Bt(6,6),new yt({uniforms:m,blending:vn,depthWrite:!1,vertexShader:"varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:j_}));v.rotation.x=-_n;let g=n(),p=n();function b(x,y,A){let{x:S,y:w,z:E}=x;r.uAt.value.copy(x),r.uStage.value.set(y,0,A),r.uField.value.set(S,w+.0012,E);for(let M of u)M.position.set(S,w,E);for(let M of h)M.position.set(S+y,w,E+A);r.uFloor.value=w-Xo,v.position.set(S,w-Xo,E),m.uFoot.value.set(S,E+.115,.27,.4),i.bar(0,g.set(S,w+.108,E),p.set(S,w+.41,E),.054),i.bar(1,g.set(S,w+.052,E),p.set(S,w+.09,E),.03),i.bar(2,g.set(S,w-.05,E+pr),p.set(S,w+.44,E+pr),.08)}return{group:o,under:a,ground:v,groundU:m,U:r,place:b}}var pi=(i,e,t)=>new I(i,e,t),Gs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Y_=(i,e,t)=>Gs((i-e)/(t-e)),vd=i=>i*i*(3-2*i),zr=(i,e,t)=>i+(e-i)*t,Vs=(i,e,t)=>vd(Y_(i,e,t)),In=[.0366,-.0386],mi=.0745,md=.112,Yo=.04,xd=.034,jo=-.125,lg=.62,gd=[25.88,.051,.285,-.733,-.715,.22,.345,-.046,-.491,-.013,.061],cg=(i,e)=>{let t=e>0?i:Math.PI-i,n=gd[0];for(let r=1;r<6;r++)n+=gd[2*r-1]*Math.cos(r*t)+gd[2*r]*Math.sin(r*t);return n/1e3};function K_(i,e,t){let n=new Map,r=new Uint32Array(i.count),s=[],o=[];for(let c=0;c<i.count;c++){let l=i.getX(c),u=i.getY(c),h=i.getZ(c),f=`${Math.round(l/t)},${Math.round(u/t)},${Math.round(h/t)}`,d=n.get(f);d===void 0&&(d=s.length/3,n.set(f,d),s.push(l,u,h)),r[c]=d}let a=new Set;for(let c=0;c<e.count;c+=3){let l=r[e.getX(c)],u=r[e.getX(c+1)],h=r[e.getX(c+2)];if(l===u||u===h||l===h)continue;let f=[l,u,h].sort((d,m)=>d-m).join();a.has(f)||(a.add(f),o.push(l,u,h))}return[s,o]}var Xa=`
${Vi}
uniform vec3 uEyeA, uEyeB, uEyeN, uGlow;
// the light that comes out of the two lenses
vec3 eyes(vec3 p, vec3 n) {
  float s = 0.0;
  for (int i = 0; i < 2; i++) { vec3 l = (i == 0 ? uEyeA : uEyeB) - p; float d = dot(l, l); l *= inversesqrt(d); s += max(0.0, dot(n, l)) * max(0.0, dot(-l, uEyeN)) / (d + 0.0005); }
  return uGlow * s * 0.0055;
}
// the room it stands in: dark, with a breath of the lamp's warmth on the wall behind it
uniform vec3 uWarm; uniform float uRoomLit;
vec3 around(vec3 d) {
  float k = max(0.0, dot(normalize(vec3(d.x, d.y * 1.5 - 0.10, d.z)), uWarm));
  return (vec3(0.0105, 0.0090, 0.0084) * (1.0 + 0.5 * exp(-d.y * d.y * 9.0)) + vec3(0.085, 0.050, 0.027) * k * k * k * k) * uRoomLit * smoothstep(-0.25, 0.25, d.y + 0.12);
}`,Z_="uniform mat4 uOwn; centroid varying vec3 vP, vN, vL; centroid varying vec2 vUv2; void main() { vUv2 = uv; vL = (uOwn * vec4(position, 1.0)).xyz; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",J_=`
${Xa}
uniform sampler2D tMap, tOrm, tNor; uniform vec2 uNor; uniform highp sampler2DShadow tKey; uniform mat4 uKeyM, uKeyV; uniform float uTable;
// (centroid: at its edges as well, only what is on it is looked up)
centroid varying vec3 vP, vN, vL; centroid varying vec2 vUv2;
// how much of the lamp gets here (each look is tilted as the surface is, or it would shade itself)
float reaches(vec3 p, vec3 n) {
  vec3 q = (uKeyM * vec4(p + n * 0.0010, 1.0)).xyz, m = (uKeyV * vec4(n, 0.0)).xyz; vec2 tilt = m.xy / max(m.z, 0.12) * (0.38 / 1.2); float s = 0.0, a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 1.6;
  for (int i = 0; i < 18; i++) { float r = sqrt((float(i) + 0.5) / 18.0), t = a + float(i) * 2.39996; vec2 o = vec2(cos(t), sin(t)) * r * 0.0125; s += texture(tKey, vec3(q.xy + o, q.z + min(0.0, dot(tilt, o)) - 0.0009)); }
  return s / 18.0;
}
void main() {
  // (the soft part round the face reaches a little over the lenses in the model: here it leaves them free)
  vec2 off = vec2(abs(vL.x) - EX, vL.y - EY); if (vL.z < LZ + 0.112 * off.y + 0.004 && vL.z > 0.0 && dot(off, off) < 0.0272 * 0.0272) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); float side = gl_FrontFacing ? 1.0 : -1.0;
  // the fine relief of its picture (three's way: from how the place and the picture change over the screen)
  vec3 q0 = dFdx(vP), q1 = dFdy(vP), q1p = cross(q1, n), q0p = cross(n, q0); vec2 s0 = dFdx(vUv2), s1 = dFdy(vUv2);
  vec3 T = q1p * s0.x + q0p * s1.x, B = q1p * s0.y + q0p * s1.y; float det = max(dot(T, T), dot(B, B)), k0 = det == 0.0 ? 0.0 : inversesqrt(det);
    vec3 orm = texture2D(tOrm, vUv2, 3.0).rgb, base = texture2D(tMap, vUv2).rgb; orm.r = texture2D(tOrm, vUv2).r;
  // (the straps lie at the left of its picture: soft woven stuff, the rest is plastic)
  float strap = max(step(vUv2.x, 0.372) * step(0.53, vUv2.y), step(vUv2.x, 0.172) * step(vUv2.y, 0.36)) * step(0.3, base.g), rough = orm.g;
  vec3 nm = texture2D(tNor, vUv2).xyz * 2.0 - 1.0; nm.xy *= uNor;
  if (strap > 0.5) { orm.r = texture2D(tOrm, vUv2, 4.0).r; rough = 0.62; nm = texture2D(tNor, vUv2, 3.0).xyz * 2.0 - 1.0; nm.xy *= 0.3; }
  n = normalize(T * nm.x * k0 + B * nm.y * k0 + n * nm.z) * side;
  // (and what shows between that and a lens is black, as all of it is in there)
  float behind = smoothstep(0.1, 0.4, dot(v, uEyeN)) * step(0.0, vL.z), inside = smoothstep(0.046, 0.040, length(off)) * behind; base *= 1.0 - 0.96 * inside * smoothstep(0.1, 0.2, base.g);
  float open_ = mix(0.35, 1.0, orm.r), metal = orm.b * (1.0 - strap); vec3 r = reflect(-v, n);
  float h = vP.y - uTable, near = 1.0 - 0.72 * exp(-max(0.0, h) / 0.022) * (0.5 - 0.5 * n.y);
  float key = reaches(vP, normalize(vN) * side) * mix(0.2, 1.0, smoothstep(0.25, 0.60, orm.r));   // (no lamp shines into a groove)
  vec3 matt = lE[0] * falls(0, vP, n) * key + (lE[1] * falls(1, vP, n) + lE[2] * falls(2, vP, n)) * mix(0.55, 1.0, open_) * near;
  matt += (around(n) * 1.6 + vec3(0.020, 0.012, 0.007) * uRoomLit * max(0.0, 0.5 - 0.5 * n.y)) * open_ * near + eyes(vP, n);
  float F = pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 f0 = mix(vec3(0.04), base, metal), f = f0 + (vec3(1.0) - f0) * F * (1.0 - 0.72 * rough);
  vec2 wide = vec2(rough * rough * 0.9 + 0.04);
  vec3 seen = lamp(0, vP, r, wide) * key + lamp(1, vP, r, wide) + lamp(2, vP, r, wide) * open_ + around(r) * open_;
  if (r.y < 0.0) seen = mix(seen, vec3(0.030, 0.018, 0.010) * lE[0] * 0.10, smoothstep(0.0, -0.3, r.y));
  vec3 c = base * (1.0 - metal) * matt + seen * f;
  gl_FragColor = vec4(c * (1.0 - 0.85 * behind * smoothstep(0.0325, 0.0300, length(off))), 1.0);
}`,Q_="attribute float aKind; attribute vec2 aOff; varying vec3 vP, vN; varying vec2 vO; varying float vK; void main() { vK = aKind; vO = aOff; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",$_=`
${Xa}
uniform sampler2D tPicture; uniform float uNear; varying vec3 vP, vN; varying vec2 vO; varying float vK;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n; vec3 r = reflect(-v, n);
  float F = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec3 c = (lamp(0, vP, r, vec2(0.16)) + lamp(1, vP, r, vec2(0.16)) + lamp(2, vP, r, vec2(0.16)) + room(r) * 0.4) * (0.04 + 0.5 * F) + (lE[0] * falls(0, vP, n) + lE[1] * falls(1, vP, n)) * 0.007;
  c += (textureLod(tPicture, vec2(-vO.x, vO.y) * KEEP_ + 0.5, 4.6).rgb * 0.55 + 0.004) * vK * vK;   // (its inner side stands in the light of the picture)
  gl_FragColor = vec4(c * uNear, 1.0);
}`,eM="attribute vec3 aAt; attribute float aSide; varying vec3 vP, vL, vN, vAt; varying float vSide; void main() { vL = position; vAt = aAt; vSide = aSide; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",tM=`
${Xa}
uniform sampler2D tPicture; uniform vec3 uCam; uniform float uLive, uSoft, uNear, uBend; varying vec3 vP, vL, vN, vAt; varying float vSide;
void main() {
  vec3 d = normalize(vL - uCam), v = normalize(cameraPosition - vP), n = normalize(vN);
  float rim = 1.0 - smoothstep(1.0 - uSoft, 1.0, vAt.z), aside = smoothstep(0.50, 0.90, d.z);
  vec2 hit = vL.xy + d.xy * (${(mi+Yo).toFixed(4)} - vL.z) / max(0.08, d.z) - vec2(vSide * ${In[0]}, ${In[1]}), q = vec2(-hit.x, hit.y) / ${xd.toFixed(4)};
  q *= 1.0 + uBend * 0.06 * dot(q, q);
  vec3 c = vec3(0.0); float a = 1.0;
  if (uLive > 0.5 && vSide < 0.0) a = 1.0 - rim * aside;
  else {
    vec2 out_ = smoothstep(vec2(1.0), vec2(0.90), abs(q)); float k = uBend * 0.010 * dot(q, q);
    c = vec3(texture2D(tPicture, q * (0.5 - k) + 0.5).r, texture2D(tPicture, q * 0.5 + 0.5).g, texture2D(tPicture, q * (0.5 + k) + 0.5).b);
    c *= rim * aside * out_.x * out_.y;
  }
  // the coats on it mirror the lights violet and green
  float F = 0.03 + 0.97 * pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 r = reflect(-v, n), m = reflect(-v, normalize(n * vec3(-0.6, -0.6, 1.0)));
  c += (mirrored(vP, r, vec2(0.03)) * vec3(0.92, 0.82, 1.05) * F * 0.36 + mirrored(vP, m, vec2(0.10)) * vec3(0.006, 0.014, 0.011)) * uNear;
  c += vec3(0.006, 0.0055, 0.008) * uNear * (1.0 - aside);
  gl_FragColor = vec4(c, a);
}`,nM=`
attribute vec4 aRay; attribute vec3 aAdd; uniform float uTable, uCount; varying vec3 vAdd;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float h = p.y - uTable, w = 1.0; vec2 at = p.xz; vAdd = aAdd; vec4 ray = aRay;
  if (ray.w > 1.5) ray = vec4((modelMatrix * vec4(ray.xyz, 1.0)).xyz, 1.0);
  if (ray.w > 0.5) { float H = ray.y - uTable; w = H - h; at = ray.xz * w + (p.xz - ray.xz) * H; }
  else at -= ray.xz * h / ray.y;
  gl_Position = vec4(at / ${lg.toFixed(3)}, (0.9 - 1.8 * (float(gl_InstanceID) + 0.5) / uCount) * w, w);
}`,iM="varying vec3 vAdd; void main() { gl_FragColor = vec4(vAdd, 1.0); }",rM=`
${Xa}
uniform sampler2D tNoise, tMirror, tLaid; uniform sampler2D tHigh; uniform mat4 uMirrorM; uniform vec2 uMirrorPx, uMirrorS; uniform vec3 uFocus; uniform float uTable, uCoc;
varying vec3 vP;
vec4 noise(vec2 p, float blur) { return texture2D(tNoise, p, blur); }
void main() {
  vec3 v = normalize(cameraPosition - vP), n = vec3(0.0, 1.0, 0.0); float far = distance(cameraPosition, vP);
  // sharp where the headset stands, softer before and behind it, as through a camera
  float blur = min(4.5, uCoc * abs(1.0 / far - 1.0 / uFocus.x) * uFocus.x);
  // walnut boards, lying nearly along the picture
  const mat2 turned = mat2(${Math.cos(.3).toFixed(4)}, ${(-Math.sin(.3)).toFixed(4)}, ${Math.sin(.3).toFixed(4)}, ${Math.cos(.3).toFixed(4)});
  vec2 p = turned * vP.xz + vec2(3.0, 0.043);
  float board = floor(p.y / 0.158), y = p.y - (board + 0.5) * 0.158, own = hash1(board + 4.0); p.x += own * 7.3;
  vec4 slow = noise(vec2(p.x * 0.31, own * 3.1 + y * 0.7), 0.0), mid = noise(vec2(p.x * 0.9, p.y * 5.0), blur), low = noise(vec2(p.x * 0.55, p.y * 17.0), blur);
  // its yearly rings, cut nearly along the trunk: long, steep and never twice as wide
  float deep = 0.010 + 0.125 * slow.r * slow.r, c0 = (own - 0.5) * 0.09, away = sqrt((y - c0) * (y - c0) + deep * deep), ring = away / 0.0050 + (mid.r - 0.5) * 1.5 + (low.g - 0.5) * 0.7, px = fwidth(ring) * (1.0 + blur);
  float f = fract(ring), one = hash1(floor(ring)), late = smoothstep(0.15, 0.93, f) * (1.0 - smoothstep(0.93, 1.0, f)); late = mix(late * (0.35 + 0.9 * one), 0.32, smoothstep(0.25, 0.8, px));
  float fibre = noise(vec2(p.x * 2.3, p.y * 58.0), blur + 0.2).g * 0.5 + noise(vec2(p.x * 6.0, p.y * 150.0), blur + 0.2).b * 0.5;
  float pore = smoothstep(0.60, 0.82, noise(vec2(p.x * 7.0, p.y * 175.0), blur + 0.2).a) * (0.45 + 0.55 * late);
  float tone = 0.44 + 0.75 * (low.r - 0.5) + 0.55 * (slow.g - 0.5) + 0.26 * (own - 0.5) - 0.30 * (late - 0.32) + 1.05 * (fibre - 0.5);
  vec3 wood = mix(vec3(0.040, 0.0215, 0.0125), vec3(0.180, 0.104, 0.058), clamp(tone, 0.0, 1.0)); wood *= 1.0 - 0.55 * pore;
  // (fibres that lie a little up or down take the light differently: soft bars across the grain)
  wood *= 1.0 + 0.34 * (noise(vec2(p.x * 4.5, p.y * 1.3 + own), blur).r - 0.5);
  float seam = abs(abs(y) - 0.079), sp = fwidth(p.y) * (1.0 + blur); float gap = smoothstep(0.0007 + sp, 0.0, seam) * min(1.0, 0.0009 / sp); wood *= 1.0 - 0.85 * gap;
  // the light on it, less what the headset keeps away
  vec2 at = vP.xz / ${lg.toFixed(3)} * 0.5 + 0.5; vec3 kept = vec3(0.0);
  vec2 e = abs(at - 0.5); float in_ = smoothstep(0.5, 0.46, max(e.x, e.y));
  for (int i = 0; i < 5; i++) { float a = float(i) * 1.2566 + 0.4; kept += texture2D(tLaid, at + vec2(cos(a), sin(a)) * 0.0020).rgb; } kept *= 0.2 * in_;
  float key = 1.0 - kept.r, sky = 1.0 - kept.g; sky *= sky * 0.35 + 0.65;
  vec3 matt = lE[0] * falls(0, vP, n) * key + (lE[1] * falls(1, vP, n) + lE[2] * falls(2, vP, n)) * sky + vec3(0.016, 0.0125, 0.0105) * uRoomLit * sky + eyes(vP, n) * (1.0 - kept.b);
  // varnish: a soft shine, broken by the grain, in which the headset stands once more
  vec3 m = normalize(vec3((fibre - 0.5) * 0.020 + (late - 0.36) * 0.006, 1.0, (fibre - 0.5) * 0.050)), r = reflect(-v, m); float F = 0.040 + 0.96 * pow(1.0 - max(0.0, dot(m, v)), 5.0);
  vec3 seen = mirrored(vP, r, vec2(0.24, 0.24)) + around(r);
  // (how high what is mirrored here stands over the table says how soft it is)
  vec4 q = uMirrorM * vec4(vP, 1.0); vec2 u = q.xy / q.w * 0.5 + 0.5, high = textureLod(tHigh, u, 2.0).rg + textureLod(tHigh, u, 4.0).rg * 0.02 + vec2(0.0003, 0.001);
  float t = min(0.3, high.x / high.y / max(0.12, r.y));
  q = uMirrorM * vec4(vP + vec3(m.x, 0.0, m.z) * t, 1.0); u = q.xy / q.w * 0.5 + 0.5;
  vec2 wide = (0.007 + t * 0.17) / far * uMirrorS; vec4 img = vec4(0.0); float lod = clamp(log2(1.0 + wide.x * 0.42 / uMirrorPx.x), 0.0, 6.0);
  for (int i = 0; i < 10; i++) { float a = float(i) * 2.39996, k = sqrt((float(i) + 0.5) / 10.0); img += textureLod(tMirror, u + vec2(cos(a), sin(a) * 1.5) * wide * k, lod); } img /= 10.0;
  vec2 o = smoothstep(vec2(0.5), vec2(0.42), abs(u - 0.5)); img *= o.x * o.y;
  seen = seen * (1.0 - img.a) + img.rgb;
  vec3 c = wood * matt * (1.0 - 0.5 * F) + seen * F * (1.0 - 0.6 * pore - 0.8 * gap) * mix(0.25, 1.0, sky);
  // the table goes off into the dark
  float gone = smoothstep(1.35, 0.30, length(vP.xz - vec2(0.10, -0.05))); c *= gone; c += around(vec3(-v.x, max(0.0, -v.y), -v.z)) * (1.0 - gone) * 0.9;
  gl_FragColor = vec4(c, 1.0);
}`,sM=`
${Xa}
varying vec3 vD; void main() { gl_FragColor = vec4(around(normalize(vD)), 1.0); }`;function oM(i=256){let e=new Uint8Array(i*i*4),t=(a,c)=>{let l=c,u=new Float32Array(a*a);for(let h=0;h<u.length;h++)l=l*16807%2147483647,u[h]=l/2147483647;return u},n=[[4,5],[8,7],[16,11],[32,13],[64,17],[128,19]].map(([a,c])=>[a,t(a,c*7919),t(a,c*104729)]),r=(a,c,l,u)=>{let h=l/i*c,f=u/i*c,d=Math.floor(h),m=Math.floor(f),v=vd(h-d),g=vd(f-m),p=(d+1)%c,b=(m+1)%c;return zr(zr(a[m*c+d],a[m*c+p],v),zr(a[b*c+d],a[b*c+p],v),g)},s=(a,c,l,u)=>{let h=0,f=0;return n.forEach((d,m)=>{l[m]&&(h+=r(d[u],d[0],a,c)*l[m],f+=l[m])}),Gs((h/f-.5)*1.7+.5)*255};for(let a=0;a<i;a++)for(let c=0;c<i;c++){let l=(a*i+c)*4;e[l]=s(c,a,[1,.6,.35,.15,0,0],1),e[l+1]=s(c,a,[0,.4,.7,1,.8,.5],1),e[l+2]=s(c,a,[0,0,.3,.6,1,1],2),e[l+3]=s(c,a,[0,0,0,.5,1,.8],1)}let o=new $r(e,i,i);return o.wrapS=o.wrapT=bi,o.magFilter=Fn,o.minFilter=An,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}async function ug({xr:i,renderer:e,pause:t,coarse:n,studio:r,through:s}){let o=new hn,a=new Zt(34,1,.004,12),c=new xt;o.add(c),c.matrixAutoUpdate=!1;let l={...r.U,uEyeA:{value:pi(0,0,0)},uEyeB:{value:pi(0,0,0)},uEyeN:{value:pi(0,0,-1)},uGlow:{value:pi(0,0,0)},uWarm:{value:pi(.55,.05,-.83).normalize()},uRoomLit:{value:1},uTable:{value:jo},uNear:{value:0},uKeyM:{value:new gt},uKeyV:{value:new gt}},u=null;i.q3.traverse(q=>{q.isMesh&&(u=q)});let h=u.material,f=u.geometry,d=new gt().copy(u.matrixWorld),m=(q,re)=>(q.matrixAutoUpdate=!1,q.matrix.copy(re),q.frustumCulled=!1,c.add(q),q),v=n?768:1024,g=new Rs(v,v,sr);g.compareFunction=ul,g.minFilter=g.magFilter=Fn;let p=new $t(v,v,{depthTexture:g,generateMipmaps:!1}),b=new yt({uniforms:{...l,tMap:{value:h.map},tOrm:{value:h.roughnessMap},tNor:{value:h.normalMap},uNor:{value:h.normalScale},uOwn:{value:d},tKey:{value:g}},vertexShader:Z_,fragmentShader:J_,side:Dt,defines:{EX:In[0].toFixed(5),EY:`(${In[1].toFixed(5)})`,LZ:mi.toFixed(5)}}),x=m(new ke(f,b),d),y=i.panes.children[0].material,A=new yt({uniforms:{...y.uniforms,uScan:{value:-9},uLamp:{value:0},uBoxes:{value:1}},vertexShader:y.vertexShader,fragmentShader:y.fragmentShader,defines:y.defines,side:y.side});for(let q of i.panes.children)q.updateMatrixWorld(!0),m(new ke(q.geometry,A),q.matrixWorld);await t();let S=96,w=new gt,E=new Rt,M=new Rt;{let q=[[1.125,.0052,-.8,.6],[.985,4e-4,-.8,.6],...di(.95,4e-4,.015,0,_n,4).map(([De,Je,qe,at])=>[De,4e-4+(Je-4e-4)*.05,qe,at]),...di(.905,4e-4,.015,_n,Math.PI,4).map(([De,Je,qe,at])=>[De,4e-4+(Je-4e-4)*.05,qe,at]),[.89,4e-4,-.55,.83],[.8,-.0018,-.55,.83]],re=[],Z=[],ze=[],Ce=[],Ee=[];for(let De of[-1,1]){let Je=re.length/3;q.forEach(([qe,at,Be,ot],R)=>{for(let H=0;H<=S;H++){let z=H/S*fi,j=cg(z,De)*qe,G=Math.cos(z)*j,ve=Math.sin(z)*j;re.push(De*In[0]+G,In[1]+ve,mi+4e-4-at+md*ve),Z.push(Math.cos(z)*Be,Math.sin(z)*Be,-ot),ze.push(R>q.length-2?1:R>q.length-3?.3:0),Ce.push(G,ve)}});for(let qe=0;qe<q.length-1;qe++)for(let at=0;at<S;at++){let Be=Je+qe*(S+1)+at,ot=Be+S+1;Ee.push(Be,ot,Be+1,Be+1,ot,ot+1)}}E.setAttribute("position",new pt(re,3)),E.setAttribute("normal",new pt(Z,3)),E.setAttribute("aKind",new pt(ze,1)),E.setAttribute("aOff",new pt(Ce,2)),E.setIndex(Ee)}{let q=[],re=[],Z=[],ze=[],Ce=[];for(let De of[-1,1]){let Je=q.length/3;for(let qe=0;qe<=10;qe++)for(let at=0;at<=S;at++){let Be=qe/10,ot=at/S*fi,R=cg(ot,De)*.842*Be,H=Math.cos(ot)*R,z=Math.sin(ot)*R,j=pi(H/.026,z/.026-md,-1).normalize();q.push(De*In[0]+H,In[1]+z,mi-3e-4+md*z+.003*Be*Be),re.push(j.x,j.y,j.z),Z.push(H,z,Be*.842/.81),ze.push(De)}for(let qe=0;qe<10;qe++)for(let at=0;at<S;at++){let Be=Je+qe*(S+1)+at,ot=Be+S+1;Ce.push(Be,Be+1,ot,Be+1,ot+1,ot)}}M.setAttribute("position",new pt(q,3)),M.setAttribute("normal",new pt(re,3)),M.setAttribute("aAt",new pt(Z,3)),M.setAttribute("aSide",new pt(ze,1)),M.setIndex(Ce)}let _=new $t(n?704:896,n?704:896,{type:Mn,depthBuffer:!1,generateMipmaps:!0,minFilter:An});_.texture.anisotropy=4;let C=m(new ke(E,new yt({uniforms:{...l,tPicture:{value:_.texture}},defines:{KEEP_:(.42/xd).toFixed(3)},vertexShader:Q_,fragmentShader:$_,side:Dt})),w),D={...l,tPicture:{value:_.texture},uCam:{value:pi(0,0,0)},uLive:{value:0},uSoft:{value:.2},uBend:{value:0}},L=m(new ke(M,new yt({uniforms:D,vertexShader:eM,fragmentShader:tM,side:Dt,transparent:!0,depthWrite:!1,blending:ol,blendSrc:Na,blendDst:ma})),w),k=new Rt;k.setAttribute("position",M.attributes.position),k.setIndex([...M.index.array.slice(0,M.index.count/2)]);let U=m(new ke(k,new Gt({colorWrite:!1,side:Dt})),new gt().makeTranslation(0,0,2e-4));U.renderOrder=-10,await t();let B=f.attributes.position,J=pi(0,0,0),X=-.3633,se=[];{let q=new Float32Array(B.count),re=new Float32Array(B.count);for(let Z=0;Z<B.count;Z++)J.fromBufferAttribute(B,Z).applyMatrix4(d),q[Z]=J.y,re[Z]=J.z;for(let Z=0;Z<=12;Z++){let ze=X*Z/12,Ce=Math.cos(ze),Ee=Math.sin(ze),De=9;for(let Je=0;Je<q.length;Je++){let qe=Ce*q[Je]-Ee*re[Je];qe<De&&(De=qe)}se.push(De)}}await t();let $=q=>{let re=Gs(q)*12,Z=Math.min(11,Math.floor(re));return zr(se[Z],se[Z+1],re-Z)},[me,Ye]=K_(B,f.index,.0042/d.getMaxScaleOnAxis()),Qe=new $t(n?512:768,n?512:768,{type:Mn}),Q={uTable:l.uTable,uCount:{value:1}},ue=new nl;ue.setAttribute("position",new pt(me,3)),ue.setIndex(Ye);let Fe=q=>[(.5+q*.7548776662)%1,(.5+q*.569840291)%1],ye=n?[24,32,8]:[32,48,16],He=ye[0]+ye[1]+ye[2],Te=new or(new Float32Array(He*4),4),we=new or(new Float32Array(He*3),3);ue.setAttribute("aRay",Te),ue.setAttribute("aAdd",we),ue.instanceCount=Q.uCount.value=He;let et=new gt().copy(d).invert();for(let q=0;q<He;q++){let re=q<ye[0]?0:q<ye[0]+ye[1]?1:2,[Z,ze]=Fe(q);if(re===1){let Ce=Math.sqrt(Z)*.985,Ee=ze*fi;Te.setXYZW(q,Math.cos(Ee)*Ce,Math.sqrt(1-Ce*Ce),Math.sin(Ee)*Ce,0)}if(re===2){let Ce=Math.sqrt(Z)*.018,Ee=ze*fi;J.set((q%2?1:-1)*In[0]+Math.cos(Ee)*Ce,In[1]+Math.sin(Ee)*Ce,mi-.004).applyMatrix4(et),Te.setXYZW(q,J.x,J.y,J.z,2)}we.setXYZ(q,re===0?1/ye[0]:0,re===1?1/ye[1]:0,re===2?1/ye[2]:0)}let ee=new ke(ue,new yt({uniforms:Q,vertexShader:nM,fragmentShader:iM,side:Dt,blending:ol,blendSrc:Na,blendDst:Na,depthFunc:ga}));ee.frustumCulled=!1,ee.matrixAutoUpdate=!1;let de=new hn;de.add(ee),await t();let F=new $t(512,512,{type:Mn,generateMipmaps:!0,minFilter:An,depthTexture:new Rs(512,512,sr)}),Ne=new Zt,Me=new $t(128,128,{type:Mn,depthBuffer:!1,generateMipmaps:!0,minFilter:An}),Ue=new gt,Re=new hn,rt=new ke(new Bt(2,2),new yt({uniforms:{tFar:{value:F.depthTexture},uMirrorI:{value:Ue},uTable:l.uTable},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform highp sampler2D tFar; uniform mat4 uMirrorI; uniform float uTable; varying vec2 vUv; void main() { vec2 s = vec2(0.0);
      for (int i = 0; i < 16; i++) { vec2 u = vUv + (vec2(i % 4, i / 4) - 1.5) / 512.0; float z = texture2D(tFar, u).r; if (z < 1.0) { vec4 q = uMirrorI * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); s += vec2(max(0.0, q.y / q.w - uTable), 1.0); } }
      gl_FragColor = vec4(s / 16.0, 0.0, 1.0); }`}));rt.frustumCulled=!1,Re.add(rt);let Ie={...l,tNoise:{value:oM()},tMirror:{value:F.texture},tLaid:{value:Qe.texture},uMirrorM:{value:new gt},tHigh:{value:Me.texture},uMirrorPx:{value:new ae(1/512,1/512)},uMirrorS:{value:new ae(1,1)},uFocus:{value:pi(1,0,0)},uCoc:{value:5}},P=new ke(new Bt(8,8),new yt({uniforms:Ie,vertexShader:"varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:rM}));P.rotation.x=-_n,P.position.y=jo,P.renderOrder=4,o.add(P);let T=new ke(new Bt(2,2),new yt({uniforms:{...l,uInv:{value:new gt}},depthWrite:!1,vertexShader:"uniform mat4 uInv; varying vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vD = a.xyz / a.w - cameraPosition; gl_Position = vec4(position.xy, 0.99999, 1.0); }",fragmentShader:sM}));T.renderOrder=5,T.frustumCulled=!1,o.add(T),await t();let K=[pi(.62,.36,-.62),pi(0,-.05,0)],oe=[1,.78,.54],he=new ci(-.19,.19,.19,-.19,.5,1.7);he.position.copy(K[0]),he.lookAt(K[1]),he.updateMatrixWorld(),l.uKeyM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(he.projectionMatrix).multiply(he.matrixWorldInverse),l.uKeyV.value.copy(he.matrixWorldInverse);let ce=new hn,Ge=new ke(f,new Gt({colorWrite:!1,side:Dt}));Ge.matrixAutoUpdate=!1,Ge.frustumCulled=!1,ce.add(Ge);function Pe(q,re){let Z=zr(.55,1,Vs(q,.12,.55));r.set(0,K[0],K[1],.4,.4,oe,19*Z),r.set(1,J.set(-.75,.7,.95),K[1],.9,.5,[1,.94,.88],.95*Vs(q,.3,.66)),r.set(2,J.set(-.95,.55,-1.55),K[1],1.7,.42,[1,.8,.62],1.7*Z),l.uGlow.value.set(.84,.91,1).multiplyScalar(re)}r.set(0,K[0],K[1],.4,.4,oe,1);for(let q=0;q<ye[0];q++){let[re,Z]=Fe(q);J.copy(r.U.lC.value[0]).addScaledVector(r.U.lU.value[0],re*2-1).addScaledVector(r.U.lV.value[0],Z*2-1),Te.setXYZW(q,J.x,J.y,J.z,1)}let Ve=[.5,.215,-.058],Le=pi(0,0,0),pe=new gt,xe="",dt=null,ct=.03,Xe=[.5,1,0,1];function wt(q){Xe=q,xe=""}function mt(q,re){let Z=`${q}|${re.toFixed(3)}`;if(Z===xe)return;xe=Z;let ze=Math.tan(zi.degToRad(q)/2),Ce=ze*re,Ee=re<1,[De,Je,qe,at]=Xe;ct=.0166/Math.hypot(ze,Ce);let Be=-In[0],ot=In[1],[R,H,z]=Ve,j=(Je-De)*(Ee?.96:.74),G=Ee?(at-qe)*.9:.44,ve=.8,le=0,Ze=0;Se(1),ge.multiplyMatrices(te,d);for(let nt=0;nt<4;nt++){let Mt=9,qt=-9,jt=9,cn=-9;Le.set(Math.sin(R)*Math.cos(H)*ve,z+Math.sin(H)*ve,Math.cos(R)*Math.cos(H)*ve),pe.lookAt(Le,Oe.set(0,z,0),a.up).setPosition(Le).invert().multiply(ge);for(let Nt=0;Nt<me.length;Nt+=3){J.set(me[Nt],me[Nt+1],me[Nt+2]).applyMatrix4(pe);let it=-J.x/J.z,Sn=-J.y/J.z;it<Mt&&(Mt=it),it>qt&&(qt=it),Sn<jt&&(jt=Sn),Sn>cn&&(cn=Sn)}ve*=Math.max((qt-Mt)/(2*Ce*j),(cn-jt)/(2*ze*G)),le=(Mt+qt)/2/Ce,Ze=(jt+cn)/2/ze}let je=Math.max(.36,.118/Ce),ft=[[0,Be,ot,mi,Math.PI,0,ct,0],[.05,Be,ot,mi,Math.PI,0,ct*1.16,0],[.13,Be,ot,mi,Math.PI,0,Math.max(.066,ct*1.9),0],[.2,Be*.93,ot,mi,Math.PI,0,Math.max(.115,ct*3),0],[.27,Be*.55,ot-.001,mi-.01,Math.PI,0,zr(.115,je,.42),0],[.35,0,-.04,mi-.04,Math.PI-.1,.03,je,0],[.46,.004,-.03,0,Math.PI-.95,.1,zr(je,ve,.55),.1],[.58,.004,-.038,0,1.22,.17,zr(je,ve,.88),.55],[.72,0,z,0,R,H,ve,1],[1,0,z,0,R,H,ve,1]],Tt=ft.map(nt=>nt[0]);dt=[1,2,3,4,5,6,7].map(nt=>s(Tt,ft.map(Mt=>nt===6?Math.log(Mt[nt]):Mt[nt]))),dt.put=[De+Je-1-le,(Ee?1-qe-at:-.09)-Ze]}function bt(q,re){mt(q,re);let Z=Math.tan(zi.degToRad(q)/2)*(ct+Yo)/xd;return[Z*re,Z]}let V={live:!1,k:1,x:0,y:0,u:0},Oe=pi(0,0,0),te=new gt,ge=new gt,Ke=new gt,We="",vt="";function Se(q){let re=Vs(q,.44,.71),Z=Math.pow(re,1.25),ze=.0397*(1-Vs(q,.4,.645));ge.makeRotationX(X*Z),te.makeTranslation(0,jo-$(Z)+ze,0).multiply(ge),c.matrix.copy(te),c.matrixWorldNeedsUpdate=!0}function _e(q,re,Z,ze=1){mt(re,Z),Se(q);let Ce=dt.map(Ze=>Ze(q)),Ee=Math.exp(Ce[5]),De=Ce[3],Je=Ce[4],qe=Math.tan(zi.degToRad(re)/2);Oe.set(Ce[0],Ce[1],Ce[2]),a.fov=re,a.aspect=Z,a.near=Math.min(.02,Ee*.2),a.far=9,a.position.set(Oe.x+Math.sin(De)*Math.cos(Je)*Ee,Oe.y+Math.sin(Je)*Ee,Oe.z+Math.cos(De)*Math.cos(Je)*Ee),a.up.set(0,1,0),a.lookAt(Oe),a.updateProjectionMatrix();let at=a.projectionMatrix.elements;at[8]=-dt.put[0]*Ce[6],at[9]=-dt.put[1]*Ce[6],a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld();let Be=mi-a.position.z;V.live=q<.2,V.u=q,V.k=(ct+Yo)/(Be+Yo),V.x=(a.position.x+In[0])/((Be+Yo)*qe*Z),V.y=(In[1]-a.position.y)/((Be+Yo)*qe);let ot=.0225/(Be*qe*Z),R=.0235/(Be*qe),H=(a.position.x+In[0])/(Be*qe*Z),z=(In[1]-a.position.y)/(Be*qe),j=Gs((H-ot+1)/2),G=Gs((H+ot+1)/2),ve=Gs((z-R+1)/2),le=Gs((z+R+1)/2);return V.box=[j,ve,G-j,le-ve],D.uLive.value=V.live?1:0,U.visible=V.live,D.uSoft.value=zr(.2,.05,Vs(Be,.05,.22)),l.uNear.value=Vs(Be,.045,.16),D.uBend.value=Vs(q,.2,.3),D.uCam.value.copy(a.position).applyMatrix4(Ke.copy(te).invert()),l.uEyeA.value.set(-In[0],In[1],mi-.002).applyMatrix4(te),l.uEyeB.value.set(In[0],In[1],mi-.002).applyMatrix4(te),l.uEyeN.value.set(0,0,-1).transformDirection(te),Pe(q,ze),Ie.uFocus.value.x=a.position.distanceTo(Y),T.material.uniforms.uInv.value.copy(a.matrixWorld).multiply(a.projectionMatrixInverse),V}function W(){let q=9,re=-9,Z=9,ze=-9,Ce=ge.multiplyMatrices(Ne.projectionMatrix,Ne.matrixWorldInverse).multiply(te),Ee=N;for(let ot=0;ot<8;ot++){if(Ee.set(ot&1?.1:-.1,ot&2?.088:-.087,ot&4?.13:-.134,1).applyMatrix4(Ce),Ee.w<.03){q=Z=-1,re=ze=1;break}q=Math.min(q,Ee.x/Ee.w),re=Math.max(re,Ee.x/Ee.w),Z=Math.min(Z,Ee.y/Ee.w),ze=Math.max(ze,Ee.y/Ee.w)}q=Math.max(-1.3,q-.03),re=Math.min(1.3,re+.03),Z=Math.max(-1.3,Z-.03),ze=Math.min(1.3,ze+.03);let De=2/Math.max(.1,re-q),Je=2/Math.max(.1,ze-Z),qe=-(q+re)/2*De,at=-(Z+ze)/2*Je,Be=Ne.projectionMatrix.elements;Ie.uMirrorS.value.set(De*Be[0]*.5,Je*Be[5]*.5);for(let ot=0;ot<16;ot+=4)Be[ot]=Be[ot]*De+Be[ot+3]*qe,Be[ot+1]=Be[ot+1]*Je+Be[ot+3]*at;Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert()}let N=new Et,Y=pi(0,jo+.05,0);function ie(){let q=te.elements.map(Z=>Z.toFixed(5)).join();if(e.setClearColor(0,0),q!==vt&&(vt=q,ee.matrix.multiplyMatrices(te,d),Ge.matrix.copy(ee.matrix),e.setRenderTarget(Qe),e.render(de,a),e.setRenderTarget(p),e.render(ce,he)),V.live)return;Ne.position.set(a.position.x,2*jo-a.position.y,a.position.z),Ne.up.set(0,-1,0),Ne.lookAt(Oe.x,2*jo-Oe.y,Oe.z),Ne.near=a.near,Ne.far=a.far,Ne.projectionMatrix.copy(a.projectionMatrix),Ne.projectionMatrix.elements[8]*=-1,Ne.projectionMatrix.elements[9]*=-1,Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.updateMatrixWorld(),W(),Ie.uMirrorM.value.multiplyMatrices(Ne.projectionMatrix,Ne.matrixWorldInverse),Ue.copy(Ie.uMirrorM.value).invert();let re=[U.visible,D.uLive.value,D.uCam.value.clone()];P.visible=T.visible=U.visible=!1,D.uLive.value=0,D.uCam.value.copy(Ne.position).applyMatrix4(Ke),e.setRenderTarget(F),e.render(o,Ne),e.setRenderTarget(Me),e.render(Re,Ne),P.visible=T.visible=!0,U.visible=re[0],D.uLive.value=re[1],D.uCam.value.copy(re[2])}function fe(){vt="";for(let q of[_,p,Qe,F,Me])q.dispose()}return{scene:o,camera:a,share:bt,place:wt,letGo:fe,update:_e,light:Pe,before:ie,picture:_,mirrorRT:F,laidRT:Qe,tableU:Ie,headMat:b,glassU:D,U:l,scenes:[o,de,ce,Re]}}var zl=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gi=(i,e,t)=>zl((i-e)/(t-e)),Ko=i=>i*i*(3-2*i),pn=(i,e,t)=>i+(e-i)*t,nn=(i,e,t)=>Ko(gi(i,e,t)),er=(i,e,t)=>new I(i,e,t),hg=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));function ja(i,e){let t=i.length,n=[],r=[],s=new Array(t).fill(0);for(let o=0;o<t-1;o++)n[o]=i[o+1]-i[o],r[o]=(e[o+1]-e[o])/n[o];for(let o=1;o<t-1;o++)if(r[o-1]*r[o]>0){let a=2*n[o]+n[o-1],c=n[o]+2*n[o-1];s[o]=(a+c)/(a/r[o-1]+c/r[o])}return o=>{if(o<=i[0])return e[0];if(o>=i[t-1])return e[t-1];let a=0;for(;o>i[a+1];)a++;let c=(o-i[a])/n[a],l=c*c,u=l*c;return(2*u-3*l+1)*e[a]+(u-2*l+c)*n[a]*s[a]+(-2*u+3*l)*e[a+1]+(u-l)*n[a]*s[a+1]}}var Br=.05,Ws=[1.42,1.8],Ya=[2.62,2.86],bd=[2.86,3.06],fg=[3.32,3.58],yd=[3.46,3.8],vs=[4.08,4.56],aM=[4.3,4.74],dg=[4.85,4.94],cM=[4.02,4.6],wd=[5,5.24],Hr=[5.06,5.38,5.58,5.84],_d=[5.32,5.42],lM=.088,Md=6.3;async function pg({canvas:i,stage:e,state:t,words:n,quest:r,pause:s=hg}){let o=O=>performance.mark(`now:${O}`),a=performance.now(),c=()=>window.scheduler?.yield?window.scheduler.yield():new Promise(O=>setTimeout(O,0)),l=async()=>{performance.now()-a>8&&(await c(),a=performance.now())},u=new ui({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});u.debug.checkShaderErrors=!1;let h=matchMedia("(pointer: coarse)").matches,f=Math.min(devicePixelRatio||1,2);u.setPixelRatio(f),u.toneMapping=Ei,o("renderer"),await s();let d=new hn;d.background=new st(0);let m=new Zt(40,1,.02,60),v=Zm(),g=-1.9,p=await eg({studio:v,coarse:h,pause:s,hit:g,off:new ae(.5,.5)});o("wafer"),await s(!0);let b=null;if(r)try{b=await rg({quest:r,renderer:u,pause:s,coarse:h,studio:v,wafer:p}),d.add(b.group)}catch(O){console.warn("Now chapter: no headset \u2014",O),b=null}b||n.noHeadset(),o("xray"),await s(!0);let x=ag({studio:v,coarse:h,chip:p.chip});x.under.renderOrder=-3,p.under.renderOrder=-2,x.ground.renderOrder=-1,d.add(x.under,p.under,x.ground,x.group,p.group),x.ground.onBeforeRender=()=>u.clearDepth();let y=new ke(new Bt(2,2),new yt({uniforms:v.wall,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${Fl} void main() { gl_FragColor = vec4(wall(), 1.0); }`})),A=new xt;A.renderOrder=-10,A.add(y),y.frustumCulled=!1,d.add(A),o("machine"),await s();let S=b?await ug({xr:b,renderer:u,pause:s,coarse:h,studio:v,through:ja}):null;o("rest"),await s();let w=b?b.SOCW.clone():er(0,-.029,.109),E=er(w.x,w.y-.42,w.z-.98),M=E.y-Xo,_=[-2,-1];p.U.uFloor.value=M,p.U.uAxis.value.set(E.x,E.z),p.U.uFrom.value.set(_[0],_[1]);let C=er(w.x,M+Cn*Math.cos(.22)+.001,w.z),D=er(w.x,w.y-.16,w.z),L={on:!1,x:0,y:0,sx:0,sy:0},k=O=>{let ne=O.touches[0];L.on=!!ne,ne&&(L.x=ne.clientX,L.y=ne.clientY)};for(let O of["touchstart","touchmove","touchend","touchcancel"])window.addEventListener(O,k,{passive:!0});window.addEventListener("pointermove",O=>{O.pointerType==="mouse"&&(L.on=!0,L.x=O.clientX,L.y=O.clientY)},{passive:!0}),document.documentElement.addEventListener("mouseleave",()=>{L.on=!1});let U=er(0,0,0),B=new oi(0,0,0,"YXZ"),J=new gt,X=new gt,se=new oi,$=er(0,0,0),me=ja([1.8,2.32,2.62,2.86,3.32,3.8,4.08,4.5,4.72,dg[1],Md],[0,-.2,-.21,-.22,-.22,-.16,-.18,-Math.PI/2+.13,-Math.PI/2+.05,-Math.PI/2,-Math.PI/2]),Ye=ja([1.8,2.32,2.62,2.86,3.32,3.8,4.08,4.5,Md],[0,.5,.6,.5,.5,.42,.66,0,0]),Qe=ja([1.8,2.32,2.62,2.86,3.32,3.8,4.08,4.4,4.74,4.84],[0,.1,.12,-Math.PI/2-g,-Math.PI/2-g,.62,.66,.92,-.075,0]),Q=O=>Math.min(9.3,Math.max(0,(O-_d[0]-.02)/lM)),ue=O=>(O*Go+(Go-1)/2)*kr,Fe=O=>{let ne=O%Wo,Ae=Math.floor(O/Wo);return ue((Ae%2?Wo-1-ne:ne)+_[0])},ye=O=>ue(Math.floor(O/Wo)+_[1]),He=0,Te=0,we=0,et=0,ee=-1;function de(O){let ne=Q(O),Ae=Math.floor(ne),be=ne-Ae,tt=Ko(gi(be,.76,1)),ht=pn(Fe(Ae),Fe(Ae+1),tt),$e=pn(ye(Ae),ye(Ae+1),tt),lt=1-nn(O,...wd);He=-ht,Te=pn($e,gs,lt),et=nn(O,..._d),we=et*(1-Ko(gi(be,.7,.78))+Ko(gi(be,.94,1))),ee=be>.86?Ae+1:Ae}function F(O){let ne=0;if(U.copy(w),O>Ya[0]){let be=gi(O,...Ya);U.lerp(C,be*be)}if(O>bd[0]&&(ne=(.32*(1-(1-gi(O,...bd))**3)+.07*gi(O,bd[1],fg[0]))*(1-Ko(gi(O,...fg)))),O>yd[0]&&U.lerp(D,nn(O,...yd)),O>vs[0]){let be=nn(O,...vs);$.set(E.x+He,E.y+pn(.15,.018,nn(O,...aM))*(1-nn(O,...dg)),E.z+Te),U.lerp($,be)}B.set(me(O),Ye(O),Qe(O)),J.makeRotationFromEuler(B);let Ae=nn(O,4.24,4.46)*(1-nn(O,4.58,4.76));Ae>0&&J.premultiply(X.makeRotationFromEuler(se.set(Math.max(L.sy,L.sy*.3)*-.13*Ae,0,L.sx*-.13*Ae))),J.setPosition(U.x,U.y+(O>vs[0]?Or*nn(O,...vs):0),U.z),p.place(J,ne)}let Ne=[[0,[0,-.004,0],-.47,.07,[.112,.092],.1,1,0],[.95,[0,-.004,0],-.4,.08,[.11,.09],.1,1,0],[1.2,[0,-.012,.02],-.3,.1,[.106,.078],.1,1,0,{put:.6}],[Ws[0],[0,-.018,.04],-.2,.1,[.1,.07],.09,1,.004,{put:.55}],[Ws[1],[w.x,w.y,w.z],0,0,null,0,0,0],[2.31,[w.x,w.y,w.z],-.06,.02,[.144,.156],.02,1,0,{put:.56}],[2.62,[w.x,w.y,w.z],-.02,.03,[.142,.153],.02,1,0,{put:.56}],[2.74,[w.x,w.y-.095,w.z],.01,.05,[.165,.165],.03,1,0,{put:.56}],[2.86,[w.x,M+.175,w.z],.03,.09,[.19,.18],.03,1,0,{put:.58}],[3.02,[w.x,M+.128,w.z],.05,.11,[.215,.186],.05,1,0,{put:.6}],[3.32,[w.x,M+.132,w.z],.1,.11,[.205,.18],.05,1,0,{put:.6}],[3.48,[w.x,M+.148,w.z],.08,.1,[.186,.174],.04,1,0,{put:.58}],[3.64,[w.x,M+.302,w.z],.05,.07,[.172,.166],.03,1,0,{put:.56}],[3.8,[D.x,D.y,D.z],.02,.05,[.146,.157],.02,1,0,{put:.56}],[4.08,[D.x,D.y,D.z],-.04,.05,[.143,.153],.02,1,0,{put:.62}],[4.52,[E.x+.03,E.y+.015,E.z+gs],.26,.5,[.18,.15],.13,1,0,{put:1.12}],[4.96,[E.x+.03,E.y,E.z+gs],.32,.56,[.162,.13],.13,1,0,{put:1.12}],[5.34,[E.x,E.y+.172,E.z+.02],-.52,.26,[.205,.262],.16,1,0,{at:[E.x,E.y+.115,E.z+.02],az:-.46,el:.25,fit:[.15,.145]}],[5.62,[E.x,E.y+.166,E.z+.02],-.47,.27,[.2,.252],.16,1,0,{at:[E.x,E.y+.115,E.z+.02],az:-.42,el:.26,fit:[.146,.141]}],[5.98,[E.x,E.y+.122,E.z+.02],-.44,.32,[.186,.226],.16,1,0,{at:[E.x,E.y+.12,E.z+.02],az:-.42,el:.29,fit:[.143,.14],put:.86}],[6.2,[E.x,E.y+.078,E.z+.02],-.42,.34,null,0,0,0,{put:.42}]];b||(Ne[5][8].put=.9);let Me=1,Ue=1,Re=.3,rt=.4,Ie=34,P=null,T=0,K=0;function oe(){let O=Me/Ue<1;Ie=O?50:34,Re=Math.tan(zi.degToRad(Ie)/2),rt=Re*Me/Ue;let ne=O?.96:.6,Ae=O?zl((1.93-2*n.low())/2.21,.36,.56):.88;T=O?0:.37,K=O?Ae-.96:-.01;let be=O?Ne.map(lt=>{let Ct=lt[8]||{};return[lt[0],Ct.at||lt[1],Ct.az??lt[2],Ct.el??lt[3],Ct.fit||lt[4],lt[5],Ct.put??lt[6],lt[7]]}):Ne,tt=be.map(([lt,,,,Ct,Pt])=>Ct?Math.max(Ct[0]/(rt*ne),Ct[1]/(Re*Ae))+Pt:lt<3?.455*kr/Math.max(Re,rt):Math.min(.72,.215/rt+.12)),ht=be.map(lt=>lt[0]),$e=lt=>ja(ht,be.map(lt));x.U.uLayer.value=Math.max(.003,9*Re*tt[Ne.findIndex(lt=>lt[0]===5.34)]/(Ue*f)),P={x:$e(lt=>lt[1][0]),y:$e(lt=>lt[1][1]),z:$e(lt=>lt[1][2]),az:$e(lt=>lt[2]),el:$e(lt=>lt[3]),d:$e((lt,Ct)=>Math.log(tt[Ct])),put:$e(lt=>lt[6]),lean:$e(lt=>lt[7]),far:tt,low:O?[5,6,7].map(lt=>n.low(`:nth-child(${lt})`)):null}}let he=er(0,0,0);function ce(O){let ne=Math.exp(P.d(O)),Ae=P.az(O),be=P.el(O);if(he.set(P.x(O),P.y(O),P.z(O)),O>Ws[0]&&O<Ws[1]){let lt=P.far[3],Ct=P.far[4],Pt=(ne-Ct)/(lt-Ct),fn=Ne[3][1];he.set(pn(w.x,fn[0],Pt),pn(w.y,fn[1],Pt),pn(w.z,fn[2],Pt))}m.fov=Ie,m.aspect=Me/Ue,m.near=Math.max(3e-4,ne*.03),m.far=ne*12+3,m.position.set(he.x+Math.sin(Ae)*Math.cos(be)*ne,he.y+Math.sin(be)*ne,he.z+Math.cos(Ae)*Math.cos(be)*ne),m.up.set(0,1,0),m.lookAt(he),m.rotateZ(P.lean(O));let tt=T*P.put(O),ht=K*P.put(O),$e=Math.min(1,Me/Ue);Ge(tt,ht),v.wall.uMid.value.set(tt,ht+.12,1.15*Math.max(1,$e),1/Math.max(.62,$e))}function Ge(O,ne){m.updateProjectionMatrix(),m.projectionMatrix.elements[8]=-O,m.projectionMatrix.elements[9]=-ne,m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),m.updateMatrixWorld()}let Pe=(O,ne,Ae,be)=>[O.x+ne,O.y+Ae,O.z+be],Ve=[w.x,w.y,w.z],Le=[D.x,D.y,D.z],pe=[C.x,C.y,C.z],xe=[E.x,E.y+.12,E.z],dt=Pe(E,0,0,gs),ct=[[Pe(w,-1.05,.4,-.3),Ve,.45,1.5,5],[Pe(w,.9,.45,.8),Ve,.75,1.5,3.6],[Pe(w,0,1,.1),Ve,1.5,.45,2.8]],Xe=[[Pe(w,-1,.9,.2),Ve,.4,1.8,2.2],[Pe(w,.9,.9,.9),Ve,1.6,.12,2],[Pe(w,1.3,.2,-.3),Ve,.2,1.4,2]],wt=[Xe[0],[Pe(w,.35,.42,1),Ve,1.9,.9,1.5],Xe[2]],mt=[[Pe(C,-1,.9,.2),pe,.4,1.8,2.2],[Pe(C,.9,.9,.9),pe,1.6,.12,2],[Pe(C,1.3,.2,-.3),pe,.2,1.4,2]],bt=[[Pe(D,-1,.8,.35),Le,.4,1.8,2.2],[Pe(D,.9,.9,.9),Le,1.6,.12,2],[Pe(D,1.3,.2,-.3),Le,.2,1.4,2]],V=[[Pe(E,0,1.3,gs-.9),dt,2.2,.6,2.7],[Pe(E,-1.2,.55,gs-.05),dt,.5,2,4.6],[Pe(E,1.1,.3,gs-.35),dt,.3,2.2,3]],Oe=[[...V[0].slice(0,4),.8],V[1],V[2]],te=[[Pe(E,.1,1.3,-.9),xe,1.7,.7,3.3],[Pe(E,-1.1,.2,.75),xe,.4,2.4,3],[Pe(E,1.1,.2,-.35),xe,.3,2.4,4]],ge=[[.9,ct],[1.2,ct],[1.42,[Xe[0],[Pe(w,.55,.35,1.1),Ve,.5,1.4,2.2],Xe[2]]],[1.74,wt],[1.86,wt],[2.26,Xe],[2.62,Xe],[2.9,mt],[3.36,mt],[3.8,bt],[4.2,bt],[4.42,Oe],[4.54,V],[4.98,V],[5.36,te],[Md,te]],Ke=[[1,.95,.88],[1,.97,.93],[.92,.96,1]],We=er(0,0,0),vt=er(0,0,0);function Se(O,ne,Ae){let be=1-Math.exp(-Ae*3.5);L.sx+=((L.on?zl(L.x/Me*2-1,-1,1):0)-L.sx)*be,L.sy+=((L.on?zl(1-L.y/Ue*2,-1,1):0)-L.sy)*be;let tt=0;for(;tt<ge.length-2&&O>ge[tt+1][0];)tt++;let ht=ge[tt],$e=ge[tt+1],lt=nn(O,ht[0],$e[0]);for(let Ct=0;Ct<3;Ct++){let Pt=ht[1][Ct],fn=$e[1][Ct];We.set(pn(Pt[0][0],fn[0][0],lt),pn(Pt[0][1],fn[0][1],lt),pn(Pt[0][2],fn[0][2],lt)),vt.set(pn(Pt[1][0],fn[1][0],lt),pn(Pt[1][1],fn[1][1],lt),pn(Pt[1][2],fn[1][2],lt)),We.x+=Math.sin(ne*.31+Ct*2.1)*.045+L.sx*.24,We.y+=Math.sin(ne*.23+Ct*1.3)*.035+L.sy*.16,v.set(Ct,We,vt,pn(Pt[2],fn[2],lt),pn(Pt[3],fn[3],lt),Ke[Ct],pn(Pt[4],fn[4],lt))}}let _e=Dl(u),W=_e.uniforms;_e.setGlow(.3,.45,.9),W.uBlack.value.set(5.2/255,5.2/255,7.2/255);let N=er(0,0,0),Y=er(0,0,0),ie=.36;function fe(O){let ne=gi(O,Br,.47),Ae=ne*ne*(1.9-.9*ne),be=1+.2*Ae,tt=pn(0,1.34,Ae),ht=-m.projectionMatrix.elements[8],$e=-m.projectionMatrix.elements[9],lt=ie*P.lamp,Ct=Ue,Pt=Math.max(1.25,.0016*Ct)*be;if(W.uLine.value.set((tt*.5+.5)*Me,Pt,Ct*(.5-.28*be),Ct*(.5+.28*be)),W.uGlow.value.set(.018*Ct*be,tt<1.3&&O>=Br?1:0),!b)return 0;let fn=(tt-ht)*rt*lt;return N.set(fn,(.56*be-$e)*Re*lt,-lt).applyMatrix4(m.matrixWorld),Y.set(fn,(-.56*be-$e)*Re*lt,-lt).applyMatrix4(m.matrixWorld),b.U.uLampA.value.copy(Y),b.U.uLampB.value.copy(N),Ko(gi(O,Br,.2))*(1-nn(O,.42,.6))}let q=new Et;function re(O,ne,Ae,be){let tt=m.projectionMatrix.elements;for(let $e=0;$e<16;$e+=4)tt[$e]=tt[$e]*O+tt[$e+3]*Ae,tt[$e+1]=tt[$e+1]*ne+tt[$e+3]*be;m.projectionMatrixInverse.copy(m.projectionMatrix).invert();let ht=v.wall.uMid.value;q.copy(ht),ht.set(ht.x*O+Ae,ht.y*ne+be,ht.z/O,ht.w/ne)}function Z(){m.projectionMatrix.copy(ze),m.projectionMatrixInverse.copy(ze).invert(),v.wall.uMid.value.copy(q)}let ze=new gt,Ce=!1;function Ee(O,ne){if(ze.copy(m.projectionMatrix),!Ce&&O>.004&&O<.76){Ce=!0;let[be,tt]=S.share(Ie,Me/Ue);re(be,tt,0,0),_e.keep(d,m,S.picture),Z()}let Ae=S.update(O,Ie,Me/Ue,De.now);S.before(),Ae.live?(ne(),re(Ae.k,Ae.k,Ae.x,Ae.y),_e.render(d,m,{scene:S.scene,camera:S.camera,box:Ae.box,first:()=>S.light(O,De.now)}),Z()):_e.render(S.scene,S.camera)}let De={now:1},Je={t:0},qe="1",at=-1,Be=-1,ot=0,R=-1,H=1;function z(O=!0){let ne=Je.t,Ae=at<0?1:Math.max(0,ne-at);at=ne;let be=n.clock(Ae),tt=S&&t.exit||0;if(n.draw(be),n.line(be<Br),!S){let Ii=(1-.9*nn(t.exit||0,.2,.6)).toFixed(3);Ii!==qe&&(i.style.opacity=qe=Ii)}if(!O||be<Br&&Be===0)return;let ht=t.reached?2.4:1;if(De.now+=(ht-De.now)*(1-Math.exp(-Ae*(t.reached?7:2.2))),Math.abs(De.now-ht)<.004&&(De.now=ht),tt>0){if(ot+=Ae,tt===R&&De.now===H)return;R>0||S.place(n.room())}R=tt,H=De.now;let $e=b||be>2.34?be:2.34-(2.34-be)*.04;de($e),F($e),ce($e),Se($e,ne-ot,tt>0?0:Ae);let lt=$e<Ws[1],Ct=be<Br?0:1,Pt=b?1:nn(be,Br,.45),fn=fe(be);b&&(b.group.visible=lt&&Ct>0,lt&&b.update(nn($e,.94,1.22),1-nn($e,Ws[0]+.02,Ws[0]+.17),nn(be,.18,.48),fn)),p.group.visible=Ct>0&&(!lt||!b),p.U.uLit.value=Pt,p.U.uGloss.value=1-.88*nn($e,4.08,4.17)*(1-nn($e,5.04,5.3)),v.wall.uWall.value=Ct*nn(be,.1,.6);let Xs=$e>Ya[0]-.1,$o=$e>vs[0]-.02;if(p.under.visible=Xs&&$e<vs[1],x.ground.visible=Xs,x.groundU.uPool.value=nn($e,Ya[0]-.1,Ya[1])*pn(1.5,1,nn($e,yd[0],vs[1])),x.group.visible=x.under.visible=$o,Xs&&x.place(E,He,Te),$o||x.groundU.uFoot.value.set(C.x,C.z,0,0),$o){let Ii=x.U,Td=gi($e,...cM);if(Ii.uLit.value=nn($e,vs[0],4.3),Ii.uGrown.value=Td<1?M+(Xo+.458)*Td:1e3,Ii.uDisc.value.set(U.x,U.y,U.z,Math.max(1e-4,Cn*nn($e,4.16,4.36))),Ii.uSpot.value.set(E.x+He*.6,E.y+.05,E.z+Te*.8),Ii.uDim.value=pn(5,3.2,nn($e,wd[0],Hr[1])),P.low){let Ad=u.domElement.height,[Eg,Rd,Sg]=P.low,Tg=pn(pn(pn(Eg,Rd+.04*(1-nn($e,5.18,5.32)),nn($e,5.02,5.16)),Math.min(Rd,Sg+.05),nn($e,5.62,5.76)),-.2,nn($e,5.99,6.16));Ii.uTop.value.set(Ad*(1-Tg),1/(.07*Ad))}else Ii.uTop.value.set(1e6,1);Ii.uEdge.value=$e<Hr[1]?pn(.8,.005,1-(1-gi($e,Hr[0],Hr[1]))**2):$e<Hr[2]?pn(.005,-.045,gi($e,Hr[1],Hr[2])):pn(-.045,-.95,gi($e,Hr[2],Hr[3])**1.6),Ii.uWork.value=et*(.7+.3*we)}p.U.uWork.value=$o?we:0,p.U.uStep.value=$o&&$e>_d[0]?ee:-1,p.U.uLens.value.set(E.y+dr,Wi,$e>wd[0]?1:0),W.uVig.value=Ct*nn(be,Br,.4),W.uGrain.value=Ct*nn(be,Br,.3),Be=Ct,tt>0?Ee(tt,()=>Se($e,ne-ot,0)):(Ce=!1,_e.render(d,m))}let j=()=>{try{let O=u.getContext(),ne=O.getExtension("WEBGL_debug_renderer_info");return String(ne?O.getParameter(ne.UNMASKED_RENDERER_WEBGL):O.getParameter(O.RENDERER))}catch{return""}},G=h?[{samples:2},{samples:2,dpr:1.6},{samples:2,dpr:1.6,half:!0}]:[{samples:4},{samples:2},{samples:0}],ve=h&&window.SceneWeak?1:0,le={level:ve,top:ve,good:0,slow:0,blocked:new Map,fails:new Map},Ze=()=>G[le.level],je="",ft=!0,Tt=0;function nt(){Me=Math.max(1,e.clientWidth),Ue=Math.max(1,e.clientHeight),oe(),P.lamp=P.far[0]/.62,_e.setSamples(Ze().samples);let[O,ne,Ae]=ft?[4,4,1]:[Me,Ue,Math.min(f,Ze().dpr||9)];W.uSize.value.set(Me,Ue);let be=`${O}x${ne}@${Ae}`;be!==je&&(je=be,Be=R=-1,Ce=!1,ft&&S?.letGo(),u.setDrawingBufferSize(O,ne,Ae),_e.setSize(O,ne,Ae),v.wall.uPx.value.set(u.domElement.width,u.domElement.height))}function Mt(){t.visible||t.soon||ft||(clearTimeout(Tt),ft=!0,nt())}function qt(){if(clearTimeout(Tt),t.visible||t.soon){if(window.SceneIdle?.claim("now"),!ft)return;ft=!1,nt(),cn&&z()}else window.SceneIdle?.leaving("now")?Mt():ft||(Tt=setTimeout(()=>{(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{t.visible||t.soon||ft||(ft=!0,nt())})},3e3))}window.SceneIdle?.holds("now",Mt);let jt=0,cn=!1,Nt=new ResizeObserver(()=>{clearTimeout(jt),jt=setTimeout(()=>{nt(),cn&&!ft&&z()},120)});await Dr(u),nt();let it={best:1e3,n:0,buf:new Array(40).fill(0)};function Sn(O,ne){if(!(O>0)||O>250||(it.best=Math.min(it.best,Math.max(O,4)),it.buf[it.n++]=O,it.n<it.buf.length))return;it.n=0;let Ae=it.buf.slice().sort((ht,$e)=>ht-$e).slice(0,-3),be=Math.max(it.best,16.4),tt=Ae.reduce((ht,$e)=>ht+$e,0)/Ae.length;if(it.m=tt,h){if(!(tt>20&&it.best<28&&le.level<G.length-1)){le.slow=0;return}if(++le.slow<2)return;le.slow=0,le.level++,nt(),window.SceneWeak=1;return}if(le.trial){let ht=le.trial;if(le.trial=null,tt>ht.m*.85){le.miss=(le.miss||0)+1,le.hold=le.miss>=3?1/0:ne+6e4*4**(le.miss-1),le.level=ht.from,le.good=0,nt();return}}if(tt>20&&le.level<G.length-1&&ne>(le.hold||0)){let ht=(le.fails.get(le.level)||0)+1;le.fails.set(le.level,ht),le.blocked.set(le.level,ne+3e4*2**(ht-1)),le.trial={from:le.level,m:tt},le.level++,le.good=0,nt()}else tt<be*1.05&&le.level>le.top?++le.good>=3&&ne>(le.blocked.get(le.level-1)||0)&&(le.level--,le.good=0,nt()):le.good=0}let Wt=0,kn=0,ni=0,wn=0;function tr(O){if(Wt=0,!t.visible)return;Wt=requestAnimationFrame(tr);let ne=kn?O-kn:0,Ae=Math.min(ne/1e3,Math.max(.05,wn));wn=Math.min(.5,ne/1e3),kn=O,Je.t+=Ae,cn&&!document.hidden&&Sn(ne,O);let be=!(Ze().half||h&&n.still())||O-ni>30;be&&(ni=O),z(be)}function en(){!Wt&&t.visible&&(kn=0,Wt=requestAnimationFrame(tr))}let Zn=new $t(1,1),mr=!!u.extensions.get("KHR_parallel_shader_compile"),mn=(O,ne,Ae=!1,be=null)=>{let tt=Ae?null:Zn;if(!mr)return ml(u,{objects:O,camera:ne,lights:be,target:tt,gap:()=>window.SceneIdle?.pauseUntil?window.SceneIdle.pauseUntil(()=>t.visible,80,160):hg()});u.setRenderTarget(tt);try{return u.compileAsync(O,ne,be)}finally{u.setRenderTarget(null)}},Pi=new Bt(2,2),ii=O=>{let ne=new xt;for(let[Ae,be]of _e.programs())be===O&&ne.add(new ke(Pi,Ae));return ne},Xi=()=>{d.traverse(O=>{O.visible=!0}),de(1),F(3),ce(1),Se(1,0,1),x.place(E,0,0),d.traverse(O=>{O.visible=!0})};Xi();let Jo=[...b?[["xray",()=>mn(b.group,m,!1,d)]]:[],["wafer",()=>mn(p.group,m,!1,d)],["machine",()=>mn(x.group,m,!1,d)],...S?S.scenes.map(O=>["rest",()=>mn(O,S.camera)]):[],["floor",()=>mn(x.ground,m,!1,d)],["wall",()=>mn(y,m,!1,d)],["post",()=>mn(ii(!1),m).then(()=>mn(ii(!0),m,!0))]],Qo=[];for(let[O,ne]of Jo){let Ae=ne().then(()=>o(`compiled-${O}`));t.visible?Qo.push(Ae):await Ae,await s()}await Promise.all(Qo);for(let O of u.info.programs.slice())O.getUniforms(),await l();o("first-use");let qs=new Set;d.traverse(O=>{for(let ne of O.material?Array.isArray(O.material)?O.material:[O.material]:[])for(let Ae of[...Object.values(ne),...Object.values(ne.uniforms||{}).map(be=>be&&be.value)])Ae&&Ae.isTexture&&!Ae.isRenderTargetTexture&&qs.add(Ae)});for(let O of qs)u.initTexture(O),await l();return o("textures"),await s(!0),_e.setSamples(Ze().samples),Xi(),_e.render(d,m),await Dr(u),await s(),S&&(Ee(.1,()=>{}),await Dr(u),await s(),Ee(.6),await Dr(u),Ce=!1,await s()),qt(),Nt.observe(e),cn=!0,Be=-1,z(),o("ready"),{rest:S,wake:en,fit:qt,render:z,renderer:u,view:Je,scene:d,camera:m,stats:()=>({frameMs:it.m,dpr:f,level:le.level,samples:Ze().samples,gpu:j(),programs:u.info.programs.length})}}var mg=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ln=(i,e,t)=>new I(i,e,t),Zo=Math.PI,Vr=[[0,Ln(.02,-.3,-.36),.35,.5],[.24,Ln(0,-.045,-.29),.18,.32],[.4,Ln(0,-.042,-.28),.14,.18],[.62,Ln(0,-.04,-.25),-.05,Zo*.62],[.78,Ln(0,-.02,-.15),-.12,Zo],[.95,Ln(0,-.003,-.075),-.02,Zo],[1,Ln(0,0,-.068),0,Zo]];async function gg({canvas:i,quest:e,pause:t=()=>Promise.resolve()}){let n=new ui({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.setClearColor(0,0),n.toneMapping=Ei,n.toneMappingExposure=.8,n.outputColorSpace=Yt,n.localClippingEnabled=!0;let r=new hn,s=new Zt(50,16/9,.005,20);{let L=new li(n);r.environment=L.fromScene(new us,.04).texture,L.dispose()}r.environmentIntensity=.22,await t();let o=new Mi(11128831,2.4);o.position.set(-.5,.5,-1.2);let a=new Mi(11128831,1.5);a.position.set(.6,.6,-1.2);let c=new Mi(14674175,.9);c.position.set(-.4,1,.7);let l=new cr(10465480,263430,.12);r.add(o,a,c,l);let u=await new Promise((L,k)=>new hr().parse(Vo(e),"",L,k));await t();let h=u.scene,f=new xn().setFromObject(h),d=Ln(0,-.03,.075);h.position.sub(f.getCenter(Ln(0,0,0))).sub(d);let m=new xt;m.add(h);let v=new xt;v.add(m),r.add(v);let g=[new ri,new ri,new ri,new ri],p=[[Ln(0,0,1),Ln(0,0,-.08)],[Ln(0,-1,0),Ln(0,.05,0)],[Ln(1,0,0),Ln(-.09,0,0)],[Ln(-1,0,0),Ln(.09,0,0)]];h.traverse(L=>{if(L.isMesh)for(let k of[].concat(L.material))k.clippingPlanes=g,k.side=Dt});let b=Ln(0,0,0),x=Ln(0,0,0);function y(){v.updateMatrixWorld(!0),p.forEach(([L,k],U)=>g[U].setFromNormalAndCoplanarPoint(b.copy(L).transformDirection(m.matrixWorld),x.copy(k).applyMatrix4(m.matrixWorld)))}let A=Vr.map(L=>L[0]),S=new Ls(Vr.map(L=>L[1]),!1,"centripetal"),w=Vr.length,E=L=>L*L*(3-2*L),M=1;function _(L,k,U){let B=Math.max(1,L),J=Math.max(1,k);n.setPixelRatio(Math.min(U,2)),n.setSize(B,J,!1),s.aspect=B/J;let X=2*Math.atan(Math.tan(50/2*Zo/180)*(16/9));s.fov=s.aspect>=16/9?50:Math.min(100,2*Math.atan(Math.tan(X/2)/s.aspect)*180/Zo),s.updateProjectionMatrix(),M=s.aspect<1?.7:1}y(),await n.compileAsync(r,s),await t();let C=Ln(0,0,0);function D(L){let k=mg(L),U=0;for(;U<w-2&&k>A[U+1];)U++;let B=E(mg((k-A[U])/(A[U+1]-A[U])));S.getPoint((U+B)/(w-1),C),v.position.set(C.x,C.y*(.6+.4*M),C.z*M),v.rotation.set(Vr[U][2]+(Vr[U+1][2]-Vr[U][2])*B,0,.04*(1-k)),m.rotation.y=Vr[U][3]+(Vr[U+1][3]-Vr[U][3])*B,y(),n.render(r,s)}return{render:D,resize:_}}var yn=new ir,Bl=new I,vg=new ae,xg=new ae,bg=new ae,Ka=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,s=new Float32Array(r);for(let c=0;c<r;c++){let l=1,u=3*c,h=3*c+1,f=3*c+2;e&&(u=e.getX(u),h=e.getX(h),f=e.getX(f)),n&&(l=n.getX(u)+n.getX(h)+n.getX(f)),yn.a.fromBufferAttribute(t,u),yn.b.fromBufferAttribute(t,h),yn.c.fromBufferAttribute(t,f),l*=yn.getArea(),s[c]=l}let o=new Float32Array(r),a=0;for(let c=0;c<r;c++)a+=s[c],o[c]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let s=this.sampleFaceIndex();return this.sampleFace(s,e,t,n,r)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,r=t.length-1,s=-1;for(;n<=r;){let o=Math.ceil((n+r)/2);if(o===0||t[o-1]<=e&&t[o]>e){s=o;break}else e<t[o]?r=o-1:n=o+1}return s}sampleFace(e,t,n,r,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let c=this.indexAttribute,l=e*3,u=e*3+1,h=e*3+2;return c&&(l=c.getX(l),u=c.getX(u),h=c.getX(h)),yn.a.fromBufferAttribute(this.positionAttribute,l),yn.b.fromBufferAttribute(this.positionAttribute,u),yn.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(yn.a,o).addScaledVector(yn.b,a).addScaledVector(yn.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(yn.a.fromBufferAttribute(this.normalAttribute,l),yn.b.fromBufferAttribute(this.normalAttribute,u),yn.c.fromBufferAttribute(this.normalAttribute,h),n.set(0,0,0).addScaledVector(yn.a,o).addScaledVector(yn.b,a).addScaledVector(yn.c,1-(o+a)).normalize()):yn.getNormal(n)),r!==void 0&&this.colorAttribute!==void 0&&(yn.a.fromBufferAttribute(this.colorAttribute,l),yn.b.fromBufferAttribute(this.colorAttribute,u),yn.c.fromBufferAttribute(this.colorAttribute,h),Bl.set(0,0,0).addScaledVector(yn.a,o).addScaledVector(yn.b,a).addScaledVector(yn.c,1-(o+a)),r.r=Bl.x,r.g=Bl.y,r.b=Bl.z),s!==void 0&&this.uvAttribute!==void 0&&(vg.fromBufferAttribute(this.uvAttribute,l),xg.fromBufferAttribute(this.uvAttribute,u),bg.fromBufferAttribute(this.uvAttribute,h),s.set(0,0).addScaledVector(vg,o).addScaledVector(xg,a).addScaledVector(bg,1-(o+a))),this}};var Sd=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),En=(i,e,t)=>Sd((i-e)/(t-e)),Hn=i=>i*i*(3-2*i),Ed=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,qi=(i,e,t)=>i+(e-i)*t,Ci=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},rn=(i,e,t)=>new I(i,e,t),yg=`
  varying float vPx, vS;
  float softPoint(float size, float e) {
    float sig = max(size * 0.19, 0.42);
    e = max(size * 0.19, e);
    vPx = max(size, sig * 5.0); vS = 1.0 / (2.0 * sig * sig);
    gl_PointSize = vPx;
    return (e * e) / (sig * sig);
  }`,wg=`
  varying float vPx, vS;
  float softPointA() { vec2 d = (gl_PointCoord - 0.5) * vPx; return exp(-dot(d, d) * vS); }`;function _g(i,e,t){let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t}async function Mg(i){let e={};try{return await uM(i,e)}catch(t){let n=e.renderer;throw n&&(e.post?.dispose?.(),n.dispose(),n.forceContextLoss()),t}}async function uM({canvas:i,quest:e,pause:t=()=>Promise.resolve(),mark:n=()=>{}},r){let s=matchMedia("(pointer: coarse)").matches,o=r.renderer=new ui({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});o.debug.checkShaderErrors=!1;let a=Math.min(devicePixelRatio||1,3);o.toneMapping=Ei;let c=(()=>{try{let Se=o.getContext(),_e=Se.getExtension("WEBGL_debug_renderer_info");return String(_e?Se.getParameter(_e.UNMASKED_RENDERER_WEBGL):Se.getParameter(Se.RENDERER))}catch{return""}})(),l=/intel|iris|uhd|hd graphics|swiftshader|llvmpipe|basic render/i.test(c)&&!/nvidia|geforce|quadro|radeon (rx|pro)/i.test(c),u=s||l?2:4,h=u>2?2:0,f=!!window.SceneWeak,d=new li(o),m=d.fromScene(new us,.04).texture;d.dispose();let v=o.capabilities.getMaxAnisotropy();n("env");let g=24,p=new hn;p.background=new st(197380);let b=new Zt(40,1,.005,30),x=new xt;p.add(x);let y=await e;await t();let A=await new Promise((Se,_e)=>new hr().parse(Vo(y),"",W=>Se(W.scene),_e));n("parsed"),await t(),A.updateMatrixWorld(!0);let S=[],w={uF:{value:10},uAx:{value:rn(.86,-.36,.36).normalize()},uW:{value:.05},uCut:{value:10},uCutL:{value:-10},uHsInv:{value:new gt}},E=`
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
    }`,M=new Set;A.traverse(Se=>{if(Se.isMesh){S.push(Se),M.has(Se.material)||(M.add(Se.material),Se.material.onBeforeCompile=_e=>{_e.uniforms.uSwF=w.uF,_e.uniforms.uSwAx=w.uAx,_e.uniforms.uSwW=w.uW,_e.uniforms.uCut=w.uCut,_e.uniforms.uCutL=w.uCutL,_e.uniforms.uHsInv=w.uHsInv,_e.vertexShader=_e.vertexShader.replace("void main() {",`varying vec3 vSwW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vSwW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),_e.fragmentShader=_e.fragmentShader.replace("void main() {",`uniform float uSwF, uSwW, uCut, uCutL; uniform vec3 uSwAx; uniform mat4 uHsInv; varying vec3 vSwW;
          ${E}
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
            gl_FragColor.rgb += vec3(1.0, 0.8, 0.52) * 0.7 * max(exp(-max(cutW + 1.0, 0.0) * 1.1) * step(-9.0, -uCut), exp(-max(cutL + 1.0, 0.0) * 1.1) * step(-9.0, uCutL));`)},Se.material.customProgramCacheKey=()=>"opening-sweep"),Se.material.envMap=m,Se.material.envMapIntensity=.12,Se.material.roughness!==void 0&&(Se.material.roughness=Math.max(Se.material.roughness,.42));for(let _e of["map","normalMap","roughnessMap","aoMap"])Se.material[_e]&&(Se.material[_e].anisotropy=f?Math.min(2,v):v)}});let _=new xn;{let Se=-1e9,_e=[];for(let W of S){let N=W.geometry.attributes.position;for(let Y=0;Y<N.count;Y++){let ie=rn(0,0,0).fromBufferAttribute(N,Y).applyMatrix4(W.matrixWorld);_e.push(ie),Se=Math.max(Se,ie.z)}}for(let W of _e)W.z>Se-.075&&_.expandByPoint(W)}let C=_.getCenter(rn(0,0,0));A.position.sub(C),x.add(A),x.updateMatrixWorld(!0),_.translate(C.clone().negate());let D=new xn().setFromObject(A),L=new Io;function k(Se,_e,W){L.set(rn(Se,_e,W?1:-1),rn(0,0,W?-1:1));let N=L.intersectObjects(S,!1).map(Y=>Y.point);return W?N[0]:N.filter(Y=>Y.z>_.min.z-.03)[0]}n("centred");let U=-.022,B=.02,J=[-.032,.032].map(Se=>k(Se,U,!1)||rn(Se,U,-.01)),X=new On({color:461068,roughness:.1,metalness:0,envMap:m,envMapIntensity:.7});X.onBeforeCompile=S[0].material.onBeforeCompile,X.customProgramCacheKey=()=>"opening-sweep";for(let Se of J){let _e=new ke(new Ds(B,64),X);_e.position.copy(Se).add(rn(0,0,-.004)),_e.rotation.y=Math.PI,x.add(_e)}let se=(Se,_e=256,W=256)=>{let N=document.createElement("canvas");N.width=_e,N.height=W,Se(N.getContext("2d"),_e,W);let Y=new ti(N);return Y.colorSpace=Yt,Y},$=Se=>(_e,W,N)=>{let Y=_e.createRadialGradient(W/2,N/2,0,W/2,N/2,W/2);Se.forEach(([ie,fe])=>Y.addColorStop(ie,fe)),_e.fillStyle=Y,_e.fillRect(0,0,W,N)},me=new On({color:1776671,roughness:.72,metalness:0,alphaMap:se($([[0,"#fff"],[.45,"#bbb"],[1,"#000"]])),transparent:!0}),Ye=new ke(new Ds(1.8,96),me);Ye.rotation.x=-Math.PI/2,Ye.position.y=-.16,p.add(Ye);let Qe=new ke(new Bt(.42,.42),new Gt({map:se($([[0,"rgba(0,0,0,.75)"],[.45,"rgba(0,0,0,.35)"],[1,"rgba(0,0,0,0)"]])),transparent:!0,depthWrite:!1}));Qe.rotation.x=-Math.PI/2,Qe.position.set(0,-.159,-.04),Qe.scale.set(1,1.25,1),p.add(Qe);let Q={uA:{value:0}},ue=new ke(new ar(4,48,24),new yt({side:ln,depthWrite:!1,uniforms:Q,vertexShader:"varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec3 vD;
      void main() {
        float h = vD.y;
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), (1.0 - smoothstep(-0.05, 0.75, h)) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * (1.0 - smoothstep(0.05, 0.7, h));
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));ue.renderOrder=-1,p.add(ue);let Fe=new Po(16773602,0,4,.55,1,1.4);p.add(Fe,Fe.target),Fe.target.position.set(0,-.02,0);let ye=(Se,_e)=>{let W=new Mi(Se,0);return W.position.copy(_e),W.target.position.set(0,.02,0),p.add(W,W.target),W},He=ye(16777215,rn(.05,.62,.42)),Te=ye(14411519,rn(-.55,.25,-.45)),we=ye(14411519,rn(.55,.25,-.45)),et=new cr(14673648,1446927,0);p.add(et);let ee=s?26e3:46e3,de=new yt({uniforms:{uForm:{value:0},uFade:{value:0},uIn:{value:0},uT:{value:0},uH:{value:500},uRing:{value:1},uYaw:{value:0},uSwF:w.uF,uSwAx:w.uAx,uSwW:w.uW},transparent:!0,depthWrite:!1,blending:vn,vertexShader:`attribute float aD, aR; attribute vec3 aS, aN;
      uniform float uForm, uFade, uIn, uT, uH, uRing, uYaw, uSwF, uSwW; uniform vec3 uSwAx; varying float vA; varying vec3 vC;
      ${yg}
      ${E}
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
        vec3 c = vec3(${D.getCenter(rn(0,0,0)).x.toFixed(4)}, 0.0, ${D.getCenter(rn(0,0,0)).z.toFixed(4)});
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
      ${wg}
      void main() {
        float a = vA * softPointA();
        if (a < 0.002) discard;
        gl_FragColor = vec4(vC * a, 1.0);
      }`}),F=await(async()=>{let Se=new Float32Array(ee*3),_e=new Float32Array(ee*3),W=new Float32Array(ee*3),N=new Float32Array(ee),Y=new Float32Array(ee),ie=S.map(qe=>{let at=new Ka(qe).build(),Be=qe.matrixWorld.getMaxScaleOnAxis();return{m:qe,s:at,nm:new Ut().getNormalMatrix(qe.matrixWorld),area:at.distribution[at.distribution.length-1]*Be*Be}});await t();let fe=ie.reduce((qe,at)=>qe+at.area,0),q=rn(0,0,0),re=rn(0,0,0),Z=rn(0,0,0),ze=D.getCenter(rn(0,0,0)),Ce=0,Ee=performance.now();for(let qe of ie){let at=qe===ie[ie.length-1]?ee-Ce:Math.round(ee*qe.area/fe);for(let Be=0;Be<at&&Ce<ee;Be++,Ce++){for(let H=0;H<8&&(qe.s.sample(q,re),q.applyMatrix4(qe.m.matrixWorld),re.applyMatrix3(qe.nm).normalize(),!(re.dot(Z.subVectors(q,ze))>0));H++);Se.set([q.x,q.y,q.z],Ce*3),W.set([re.x,re.y,re.z],Ce*3);let ot=Ci(Ce);Y[Ce]=ot;let R=.1+.04*Math.sqrt(Ci(Ce+7));_e.set([Ci(Ce+3)*Math.PI*2,R,ze.y-.02+(Ci(Ce+13)-.5)*.02],Ce*3),N[Ce]=Sd(.65*(R-.1)/.04+.35*Ci(Ce+17)),performance.now()-Ee>g&&(await t(),Ee=performance.now())}}let De=new Rt;De.setAttribute("position",new Ft(Se,3)),De.setAttribute("aS",new Ft(_e,3)),De.setAttribute("aN",new Ft(W,3)),De.setAttribute("aD",new Ft(N,1)),De.setAttribute("aR",new Ft(Y,1));let Je=new wi(De,de);return Je.frustumCulled=!1,Je.renderOrder=3,Je})();x.add(F),n("points");let Ne={uA:{value:0}},Me=new ke(new Bt(2,2),new yt({uniforms:Ne,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uA; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uA); }"}));Me.frustumCulled=!1,Me.renderOrder=20,Me.visible=!1,p.add(Me);let Ue=s?1600:2800,Re={uA:{value:0},uRun:{value:0},uT:{value:0},uH:de.uniforms.uH,uAsp:{value:1},uLA:{value:new I(0,0,1)},uLB:{value:new I(0,0,1)},uHalf:{value:new ae(1,1)},uOpen:{value:0},uRush:{value:0}},rt=(()=>{let Se=new Float32Array(Ue*4);for(let N=0;N<Ue;N++)Se.set([Ci(N+101)*Math.PI*2,.18+.82*Math.sqrt(Ci(N+211)),Ci(N+307),Ci(N+409)],N*4);let _e=new Rt;_e.setAttribute("position",new Ft(new Float32Array(Ue*3),3)),_e.setAttribute("aF",new Ft(Se,4));let W=new wi(_e,new yt({uniforms:Re,transparent:!0,depthTest:!1,depthWrite:!1,blending:vn,vertexShader:`attribute vec4 aF; uniform float uA, uRun, uT, uH, uAsp, uOpen, uRush; uniform vec3 uLA, uLB; uniform vec2 uHalf; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        ${yg}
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
        }`,fragmentShader:`varying float vA; varying vec3 vC; ${wg}
        varying float vR, vE;
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return W.frustumCulled=!1,W.renderOrder=21,W.visible=!1,W})();p.add(rt);let Ie=.42,P=0,T=Se=>{let _e=En(Se,P,.38);return qi(-.226,-.095,1-(1-_e)*(1-_e))},K={z:-.1,a:D.max.x,b:-.1-D.min.z,end:1.66},oe=s?5e3:6500,he={uD:{value:0},uT:{value:0},uH:de.uniforms.uH,uA:{value:0}},ce=await(async()=>{let Se=new Float32Array(oe*3),_e=new Float32Array(oe*4),W=new Float32Array(oe*3),N=new Float32Array(oe*2),Y=new Ka(S[0]).build();await t();let ie=rn(0,0,0),fe=Je=>qi(.25,.095,Hn(En(Je,.06,.38))),q=Je=>_g(Ie,Math.PI,Hn(En(Je,0,.36))),re=(Je,qe)=>{for(let at=P+.002;at<=.4;at+=.002){let Be=q(at);if(qe<T(at)||-Math.sin(Be)*Je+Math.cos(Be)*qe>fe(at))return at}return-1},Z=0,ze=0,Ce=performance.now();for(;Z<oe&&ze<oe*40;){ze++,Y.sample(ie),ie.applyMatrix4(S[0].matrixWorld);let Je=ie.x/K.a,qe=(ie.z-K.z)/K.b,at=Math.hypot(Je,qe),Be=at<.86;if(Be&&ie.y<.03||ie.z>-.098)continue;let ot=re(ie.x,ie.z);if(ot<0)continue;let R=Ci(Z+901),H=Ci(Z+977),z=Ci(Z+1031),j=Ci(Z+1103),G=Math.atan2(Je,qe),ve=J[ie.x<0?0:1],le=H*Math.PI*2,Ze=B*.78*Math.sqrt(z),je=Math.max(ot+.13,.47+.16*R);Se.set([ie.x,ie.y,ie.z],Z*3),_e.set([G,at-.06,ot,je],Z*4),W.set([ve.x+Math.cos(le)*Ze,ve.y+Math.sin(le)*Ze,ve.z-.005],Z*3),N.set([j,Be?1:0],Z*2),Z++,performance.now()-Ce>g&&(await t(),Ce=performance.now())}let Ee=new Rt;Ee.setAttribute("position",new Ft(Se.subarray(0,Z*3),3)),Ee.setAttribute("aJ",new Ft(_e.subarray(0,Z*4),4)),Ee.setAttribute("aT",new Ft(W.subarray(0,Z*3),3)),Ee.setAttribute("aK",new Ft(N.subarray(0,Z*2),2));let De=new wi(Ee,new yt({uniforms:he,transparent:!0,depthWrite:!1,blending:vn,vertexShader:`attribute vec4 aJ; attribute vec3 aT; attribute vec2 aK;
        uniform float uD, uT, uH, uA; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        const float ZH = ${K.z.toFixed(4)}, EA = ${K.a.toFixed(4)}, EB = ${K.b.toFixed(4)}, PE = ${K.end.toFixed(3)};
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
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return De.frustumCulled=!1,De.renderOrder=4,De.visible=!1,De})();x.add(ce),n("dust");let Ge=r.post=Dl(o);Ge.setSamples(f?h:u);function Pe(){if(f)return;f=!0,Ge.setSamples(h);let Se=o.getContext(),_e=Se.getExtension("EXT_texture_filter_anisotropic");if(!_e)return;let W=new Set;for(let N of S)for(let Y of["map","normalMap","roughnessMap","aoMap"]){let ie=N.material[Y],fe=ie&&o.properties.get(ie).__webglTexture;!fe||W.has(fe)||(W.add(fe),ie.anisotropy=Math.min(2,v),o.state.bindTexture(Se.TEXTURE_2D,fe),Se.texParameterf(Se.TEXTURE_2D,_e.TEXTURE_MAX_ANISOTROPY_EXT,ie.anisotropy))}}let Ve=1,Le=1,pe=40,xe={p0:rn(0,0,.35),p1:rn(0,0,.1),p1b:rn(0,0,.1),p2:rn(0,0,0),l0:rn(0,0,0),l1:rn(0,0,0),l2:rn(0,0,0)};function dt(){let Se=Ve/Le<1,_e=(J[0].z+J[1].z)/2,W=(D.max.y+D.min.y)/2,N=Se?.16:.115,Y=-_e+.004,ie=-J[1].x;xe.p0.set(0,W+.03,Se?.46:.35),xe.l0.set(0,W-.006,0),xe.p1.set(0,U,Y+N),xe.l1.set(0,U,-.3),xe.p1b.set(0,U,Y+N*.82),xe.p2.set(ie,U,Y+.0015),xe.l2.set(ie,U,-.3)}let ct="";function Xe(Se,_e){Ve=Math.max(1,Se),Le=Math.max(1,_e);let W=`${Ve}x${Le}`;W!==ct&&(ct=W,o.setDrawingBufferSize(Ve,Le,a),Ge.setSize(Ve,Le,a),de.uniforms.uH.value=Le*a*.5,b.aspect=Ve/Le,pe=Ve/Le<1?62:40,Re.uAsp.value=Math.max(1,Ve/Le),de.uniforms.uRing.value=Ve/Le<1?.68:1,dt())}let wt=rn(0,0,0),mt=rn(0,0,0),bt=rn(0,0,0),V=rn(0,0,0),Oe=rn(0,0,0),te=rn(0,0,0),ge=0;function Ke({t:Se=0,intro:_e=1,form:W=1,reveal:N=1,d:Y=0,p:ie=Y,run:fe,w:q=0}={}){ge=Y;let re=Ie-.55*(1-Ed(Sd(W*.6+N*.4)))+.035*Math.sin(Se*.4)*(1-Hn(En(Y,0,.1))),Z=Hn(En(Y,0,.36)),ze=Ed(En(Y,.18,.56)),Ce=Hn(En(Y,.5,.78)),Ee=Hn(En(Y,.74,1)),De=Hn(En(Y,.06,.38));w.uCut.value=De<=0?10:qi(.25,.095,De),w.uCutL.value=Y<=P?-10:T(Y),x.rotation.y=_g(re,Math.PI,Z),x.updateMatrixWorld(!0),w.uHsInv.value.copy(x.matrixWorld).invert();let Je=Hn(En(N,.05,.9)),qe=.17,at=w.uAx.value.dot(D.getCenter(bt));w.uF.value=Je>=1?10:at+qi(-qe-.1,qe+.1,Je),A.visible=Je>0,de.uniforms.uYaw.value=x.rotation.y;let Be=1-Hn(En(N,.8,.95));de.uniforms.uForm.value=W,de.uniforms.uIn.value=_e,de.uniforms.uFade.value=Be,de.uniforms.uT.value=Se,F.visible=Be>.001&&_e>0;let ot=Hn(En(N,0,.2)),R=Hn(En(N,.15,1)),H=1-Hn(En(Y,.74,.86)),z=1-Hn(En(Y,.77,.92)),j=qi(1.35,-.62,Ed(En(N,.05,1)));Fe.position.set(Math.sin(j)*.85,.55,Math.cos(j)*.85);let G=qi(.6,1,z)*(1-Hn(En(Y,.84,.95)));Fe.intensity=1.15*ot*qi(.1,1,H)*z,He.intensity=.09*ot*H*z,Te.intensity=we.intensity=.26*ot*H*z,et.intensity=.04*R*H*z;for(let ve of S)ve.material.envMapIntensity=.12*ot*G;if(X.envMapIntensity=.5*qi(.9,1,z),Ne.uA.value=qi(.6*Hn(En(Y,.76,.94)),1,Hn(En(Y,.86,.95))),Me.visible=Ne.uA.value>0,Re.uA.value=Hn(En(Y,.48,.66)),Re.uOpen.value=Hn(En(Y,.88,.99)),Re.uRun.value=fe??2.6*ie+2.5*ie*ie*ie,Re.uT.value=Se,Re.uRush.value=q,rt.visible=Re.uA.value>0,he.uD.value=Y,he.uT.value=Se,he.uA.value=1,ce.visible=Y>P&&Y<.72,Q.uA.value=.45*R*z,me.opacity=.7*R*z,Qe.material.opacity=ot*z,Ge.setGlow(qi(.34,.3,ot),qi(.3,.15,ot),qi(.9,1,ot)),Ge.uniforms.uVig.value=0,b.position.lerpVectors(xe.p0,xe.p1,ze),mt.lerpVectors(xe.l0,xe.l1,ze),b.position.lerp(xe.p1b,Ce),b.position.lerp(xe.p2,Ee),mt.lerp(xe.l2,Ee),b.up.set(0,1,0),b.lookAt(mt),b.fov=pe,b.updateProjectionMatrix(),b.updateMatrixWorld(),rt.visible){let ve=(le,Ze)=>{V.set(le.x,le.y,le.z-.004).applyMatrix4(x.matrixWorld).project(b),Oe.set(le.x+B,le.y,le.z-.004).applyMatrix4(x.matrixWorld).project(b);let je=V.x*Ve/2,ft=V.y*Le/2;Ze.set(je,ft,Math.hypot(Oe.x*Ve/2-je,Oe.y*Le/2-ft))};ve(J[1],Re.uLA.value),ve(J[0],Re.uLB.value),Re.uHalf.value.set(Ve/2,Le/2)}}function We(Se){Ke(Se),Ge.render(p,b)}We.pose=Ke;function vt(){let Se=J[0],_e=(Z,ze,Ce)=>Z.set(Se.x+ze,Se.y+Ce,Se.z-.0015).applyMatrix4(x.matrixWorld).project(b);_e(V,0,0),_e(Oe,B,0),_e(te,0,B);let W=Z=>[(Z.x*.5+.5)*Ve,(.5-Z.y*.5)*Le],[N,Y]=W(V),[ie,fe]=W(Oe),[q,re]=W(te);return{x:N,y:Y,rx:Math.hypot(ie-N,fe-Y),ry:Math.hypot(q-N,re-Y),d:ge}}Xe(i.clientWidth||innerWidth,i.clientHeight||innerHeight),We.pose({t:0,intro:1,form:.5,reveal:.5,d:0});{let Se=new $t(1,1,{type:Mn}),_e=new Bt(2,2),W=Y=>{let ie=new xt;for(let[fe,q]of Ge.programs())q===Y&&ie.add(new ke(_e,fe));return ie},N=[[p,b,Se],[W(!1),b,Se],[W(!0),b,null]].map(([Y,ie,fe])=>{o.setRenderTarget(fe);try{return o.compileAsync(Y,ie)}finally{o.setRenderTarget(null)}});await Promise.all(N),Se.dispose(),_e.dispose(),await t()}n("compiled");for(let Se of[{form:.5,reveal:.5},{reveal:1,d:.3},{reveal:1,d:.65},{reveal:1,d:.9},{intro:1,form:0,reveal:0}])We(Se),await t();return n("warm"),{render:We,resize:Xe,lens:vt,lighten:Pe,renderer:o,dispose(){p.traverse(Se=>{Se.geometry?.dispose?.();for(let _e of[].concat(Se.material||[])){for(let W of[...Object.values(_e),...Object.values(_e.uniforms||{}).map(N=>N&&N.value)])W&&W.isTexture&&W.dispose();_e.dispose()}}),m.dispose(),Ge.dispose?.(),o.dispose(),o.forceContextLoss()}}}return Lg(hM);})();
