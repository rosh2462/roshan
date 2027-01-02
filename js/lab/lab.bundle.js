/*! Lab and portrait — built from js/scene-3d.js; includes Three.js r170 (MIT, Copyright 2010-2024 Three.js authors). Do not edit: rebuild from source. */
var HiWiLabBundle=(()=>{var Tl=Object.defineProperty;var Ig=Object.getOwnPropertyDescriptor;var Lg=Object.getOwnPropertyNames;var Dg=Object.prototype.hasOwnProperty;var Fg=(i,e)=>{for(var t in e)Tl(i,t,{get:e[t],enumerable:!0})},Ug=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Lg(e))!Dg.call(i,r)&&r!==t&&Tl(i,r,{get:()=>e[r],enumerable:!(n=Ig(e,r))||n.enumerable});return i};var Ng=i=>Ug(Tl({},"__esModule",{value:!0}),i);var HM={};Fg(HM,{loadPortraitAsset:()=>dm,portraitPresentation:()=>vf,sampleTextTargets:()=>pm,startBMWDrive:()=>Fm,startDegree:()=>jm,startDust:()=>eg,startLab:()=>im,startNow:()=>wg,startPortrait:()=>om,startWear:()=>Eg});var kg=0,md=1,Og=2;var Xc=1,Rh=2,ur=3,Gn=0,on=1,Ct=2,Ki=0,no=1,Dn=2,gd=3,vd=4,Gi=5,vs=100,zg=101,Bg=102,Hg=103,Ch=104,Rs=200,Qn=201,Vg=202,Gg=203,lu=204,ci=205,Wg=206,qg=207,Xg=208,jg=209,Yg=210,Kg=211,Zg=212,$g=213,Jg=214,uu=0,hu=1,ea=2,ao=3,fu=4,du=5,pu=6,mu=7,Ph=0,Qg=1,ev=2,yi=0,Ih=1,Lh=2,Dh=3,Wi=4,tv=5,Fh=6,Uh=7,xd="attached",nv="detached",B0=300,co=301,lo=302,gu=303,vu=304,jc=306,Wn=1e3,Oi=1001,bs=1002,Ln=1003,Nh=1004;var Qs=1005;var dn=1006,Ko=1007;var hn=1008;var dr=1009,H0=1010,V0=1011,ta=1012,kh=1013,Zi=1014,zi=1015,wn=1016,Oh=1017,zh=1018,uo=1020,G0=35902,W0=1021,q0=1022,bi=1023,X0=1024,j0=1025,io=1026,ho=1027,Bh=1028,Hh=1029,Y0=1030,Vh=1031;var Gh=1033,pc=33776,mc=33777,gc=33778,vc=33779,xu=35840,bu=35841,yu=35842,_u=35843,wu=36196,Mu=37492,Eu=37496,Su=37808,Tu=37809,Au=37810,Ru=37811,Cu=37812,Pu=37813,Iu=37814,Lu=37815,Du=37816,Fu=37817,Uu=37818,Nu=37819,ku=37820,Ou=37821,xc=36492,zu=36494,Bu=36495,K0=36283,Hu=36284,Vu=36285,Gu=36286;var fo=2300,po=2301,Al=2302,bd=2400,yd=2401,_d=2402,iv=2500;var Z0=0,Yc=1,va=2,rv=3200,Wh=3201;var qh=0,sv=1,Or="",Vt="srgb",Un="srgb-linear",Kc="linear",Yt="srgb";var Os=7680;var wd=519,ov=512,av=513,cv=514,Zc=515,lv=516,uv=517,hv=518,fv=519,Wu=35044;var Md="300 es",hr=2e3,bc=2001,Vr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,ro=Math.PI/180,mo=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function bn(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function dv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function pv(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function mv(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function gv(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function vv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yv(i,e){return i+Math.random()*(e-i)}function _v(i){return i*(.5-Math.random())}function wv(i){i!==void 0&&(Ed=i);let e=Ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mv(i){return i*ro}function Ev(i){return i*mo}function Sv(i){return(i&i-1)===0&&i!==0}function Tv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Av(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rv(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ai={DEG2RAD:ro,RAD2DEG:mo,generateUUID:_i,clamp:bn,euclideanModulo:Xh,mapLinear:dv,inverseLerp:pv,lerp:Zo,damp:mv,pingpong:gv,smoothstep:vv,smootherstep:xv,randInt:bv,randFloat:yv,randFloatSpread:_v,seededRandom:wv,degToRad:Mv,radToDeg:Ev,isPowerOfTwo:Sv,ceilPowerOfTwo:Tv,floorPowerOfTwo:Av,setQuaternionFromProperEuler:Rv,normalize:Jt,denormalize:ki},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=r[0],g=r[3],p=r[6],y=r[1],x=r[4],b=r[7],M=r[2],E=r[5],S=r[8];return s[0]=o*v+a*y+c*M,s[3]=o*g+a*x+c*E,s[6]=o*p+a*b+c*S,s[1]=l*v+u*y+h*M,s[4]=l*g+u*x+h*E,s[7]=l*p+u*b+h*S,s[2]=f*v+d*y+m*M,s[5]=f*g+d*x+m*E,s[8]=f*p+d*b+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,m=t*h+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new Ut;function $0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cv(){let i=na("canvas");return i.style.display="block",i}var Sd={};function jo(i){i in Sd||(Sd[i]=!0,console.warn(i))}function Pv(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Iv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ot={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Yt&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Yt&&(i.r=so(i.r),i.g=so(i.g),i.b=so(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Or?Kc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Td=[.64,.33,.3,.6,.15,.06],Ad=[.2126,.7152,.0722],Rd=[.3127,.329],Cd=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ot.define({[Un]:{primaries:Td,whitePoint:Rd,transfer:Kc,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:Ad,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:Td,whitePoint:Rd,transfer:Yt,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:Ad,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}});var zs,qu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=na("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fr(t[n]/255)*255):t[n]=fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dv=0,yc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Cl(r[o].image)):s.push(Cl(r[o]))}else s=Cl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fv=0,mn=class i extends Vr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,r=Oi,s=dn,o=hn,a=bi,c=dr,l=i.DEFAULT_ANISOTROPY,u=Or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=_i(),this.name="",this.source=new yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==B0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case bs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case bs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=B0;mn.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(d+1)/2,M=(p+1)/2,E=(u+f)/4,S=(h+v)/4,R=(m+g)/4;return x>b&&x>M?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=E/n,s=S/n):b>M?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=E/r,s=R/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=S/s,r=R/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xu=class extends Vr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new mn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new yc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Xu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_c=class extends mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ju=class extends mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let M=Math.sqrt(x),E=Math.atan2(M,p*y);g=Math.sin(g*E)/M,a=Math.sin(a*E)/M}let b=a*y;if(c=c*g+f*b,l=l*g+d*b,u=u*g+m*b,h=h*g+v*b,g===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new N,Id=new Zn,gn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),Na.subVectors(this.max,zo),Bs.subVectors(e.a,zo),Hs.subVectors(e.b,zo),Vs.subVectors(e.c,zo),Lr.subVectors(Hs,Bs),Dr.subVectors(Vs,Hs),us.subVectors(Bs,Vs);let t=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-us.z,us.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,us.z,0,-us.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-us.y,us.x,0];return!Il(t,Bs,Hs,Vs,Na)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Bs,Hs,Vs,Na))?!1:(ka.crossVectors(Lr,Dr),t=[ka.x,ka.y,ka.z],Il(t,Bs,Hs,Vs,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},rr=[new N,new N,new N,new N,new N,new N,new N,new N],Fi=new N,Ua=new gn,Bs=new N,Hs=new N,Vs=new N,Lr=new N,Dr=new N,us=new N,zo=new N,Na=new N,ka=new N,hs=new N;function Il(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){hs.fromArray(i,s);let a=r.x*Math.abs(hs.x)+r.y*Math.abs(hs.y)+r.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Uv=new gn,Bo=new N,Ll=new N,li=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Bo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Ll)),this.expandByPoint(Bo.copy(e.center).sub(Ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},sr=new N,Dl=new N,Oa=new N,Fr=new N,Fl=new N,za=new N,Ul=new N,ys=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Dl.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(Dl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Oa),a=Fr.dot(this.direction),c=-Fr.dot(Oa),l=Fr.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=s*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Dl).addScaledVector(Oa,f),d}intersectSphere(e,t){sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),r=sr.dot(sr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,r,s){Fl.subVectors(t,e),za.subVectors(n,e),Ul.crossVectors(Fl,za);let o=this.direction.dot(Ul),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fr.subVectors(this.origin,e);let c=a*this.direction.dot(za.crossVectors(Fr,za));if(c<0)return null;let l=a*this.direction.dot(Fl.cross(Fr));if(l<0||c+l>o)return null;let u=-a*Fr.dot(Ul);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Gs.setFromMatrixColumn(e,0).length(),s=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nv,e,kv)}lookAt(e,t,n){let r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ur.crossVectors(n,oi),Ur.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ur.crossVectors(n,oi)),Ur.normalize(),Ba.crossVectors(oi,Ur),r[0]=Ur.x,r[4]=Ba.x,r[8]=oi.x,r[1]=Ur.y,r[5]=Ba.y,r[9]=oi.y,r[2]=Ur.z,r[6]=Ba.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],b=n[11],M=n[15],E=r[0],S=r[4],R=r[8],w=r[12],_=r[1],T=r[5],F=r[9],L=r[13],O=r[2],P=r[6],z=r[10],Q=r[14],B=r[3],j=r[7],q=r[11],re=r[15];return s[0]=o*E+a*_+c*O+l*B,s[4]=o*S+a*T+c*P+l*j,s[8]=o*R+a*F+c*z+l*q,s[12]=o*w+a*L+c*Q+l*re,s[1]=u*E+h*_+f*O+d*B,s[5]=u*S+h*T+f*P+d*j,s[9]=u*R+h*F+f*z+d*q,s[13]=u*w+h*L+f*Q+d*re,s[2]=m*E+v*_+g*O+p*B,s[6]=m*S+v*T+g*P+p*j,s[10]=m*R+v*F+g*z+p*q,s[14]=m*w+v*L+g*Q+p*re,s[3]=y*E+x*_+b*O+M*B,s[7]=y*S+x*T+b*P+M*j,s[11]=y*R+x*F+b*z+M*q,s[15]=y*w+x*L+b*Q+M*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+g*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,x=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,b=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,M=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,E=t*y+n*x+r*b+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return e[0]=y*S,e[1]=(v*f*s-h*g*s-v*r*d+n*g*d+h*r*p-n*f*p)*S,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*p+n*c*p)*S,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*S,e[4]=x*S,e[5]=(u*g*s-m*f*s+m*r*d-t*g*d-u*r*p+t*f*p)*S,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*S,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*S,e[8]=b*S,e[9]=(m*h*s-u*v*s-m*n*d+t*v*d+u*n*p-t*h*p)*S,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*p+t*a*p)*S,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*S,e[12]=M*S,e[13]=(u*v*r-m*h*r+m*n*f-t*v*f-u*n*g+t*h*g)*S,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*g-t*a*g)*S,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,m=s*h,v=o*u,g=o*h,p=a*h,y=c*l,x=c*u,b=c*h,M=n.x,E=n.y,S=n.z;return r[0]=(1-(v+p))*M,r[1]=(d+b)*M,r[2]=(m-x)*M,r[3]=0,r[4]=(d-b)*E,r[5]=(1-(f+p))*E,r[6]=(g+y)*E,r[7]=0,r[8]=(m+x)*S,r[9]=(g-y)*S,r[10]=(1-(f+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Gs.set(r[0],r[1],r[2]).length(),o=Gs.set(r[4],r[5],r[6]).length(),a=Gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ui.copy(this);let l=1/s,u=1/o,h=1/a;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=h,Ui.elements[9]*=h,Ui.elements[10]*=h,t.setFromRotationMatrix(Ui),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=hr){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,m;if(a===hr)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===bc)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=hr){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,d=(n+r)*u,m,v;if(a===hr)m=(o+s)*h,v=-2*h;else if(a===bc)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new N,Ui=new pt,Nv=new N(0,0,0),kv=new N(1,1,1),Ur=new N,Ba=new N,oi=new N,Ld=new pt,Dd=new Zn,Bi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(bn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(bn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ov=0,Fd=new N,Ws=new Zn,or=new pt,Ha=new N,Ho=new N,zv=new N,Bv=new Zn,Ud=new N(1,0,0),Nd=new N(0,1,0),kd=new N(0,0,1),Od={type:"added"},Hv={type:"removed"},qs={type:"childadded",child:null},Nl={type:"childremoved",child:null},an=class i extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Bi,n=new Zn,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ut}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Ud,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ud,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ha.copy(e):Ha.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Ho,Ha,this.up):or.lookAt(Ha,Ho,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),Ws.setFromRotationMatrix(or),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hv),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,zv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,Bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};an.DEFAULT_UP=new N(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new N,ar=new N,kl=new N,cr=new N,Xs=new N,js=new N,zd=new N,Ol=new N,zl=new N,Bl=new N,Hl=new yt,Vl=new yt,Gl=new yt,zr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ni.subVectors(e,t),r.cross(Ni);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ni.subVectors(r,t),ar.subVectors(n,t),kl.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(ar),c=Ni.dot(kl),l=ar.dot(ar),u=ar.dot(kl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,cr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,cr.x),c.addScaledVector(o,cr.y),c.addScaledVector(a,cr.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Hl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),Hl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hl,s.x),o.addScaledVector(Vl,s.y),o.addScaledVector(Gl,s.z),o}static isFrontFacing(e,t,n,r){return Ni.subVectors(n,t),ar.subVectors(e,t),Ni.cross(ar).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ni.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Xs.subVectors(r,n),js.subVectors(s,n),Ol.subVectors(e,n);let c=Xs.dot(Ol),l=js.dot(Ol);if(c<=0&&l<=0)return t.copy(n);zl.subVectors(e,r);let u=Xs.dot(zl),h=js.dot(zl);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Xs,o);Bl.subVectors(e,s);let d=Xs.dot(Bl),m=js.dot(Bl);if(m>=0&&d<=m)return t.copy(s);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(js,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return zd.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(zd,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Xs,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=Xh(e,1),t=bn(t,0,1),n=bn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Wl(o,s,e+1/3),this.g=Wl(o,s,e),this.b=Wl(o,s,e-1/3)}return Ot.toWorkingColorSpace(this,r),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=J0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ot.fromWorkingColorSpace(In.copy(this),e),Math.round(bn(In.r*255,0,255))*65536+Math.round(bn(In.g*255,0,255))*256+Math.round(bn(In.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(In.copy(this),t);let n=In.r,r=In.g,s=In.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Vt){Ot.fromWorkingColorSpace(In.copy(this),e);let t=In.r,n=In.g,r=In.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(Va);let n=Zo(Nr.h,Va.h,t),r=Zo(Nr.s,Va.s,t),s=Zo(Nr.l,Va.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new nt;nt.NAMES=J0;var Vv=0,$n=class extends Vr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=_i(),this.name="",this.blending=no,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=ci,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lu&&(n.blendSrc=this.blendSrc),this.blendDst!==ci&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new N,Ga=new Te,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wu&&(e.usage=this.usage),e}};var wc=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mc=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gv=0,xi=new pt,ql=new an,Ys=new N,ai=new gn,Vo=new gn,En=new N,Pt=class i extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($0(e)?Mc:wc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ut().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(ai.min,Vo.min),ai.expandByPoint(En),En.addVectors(ai.max,Vo.max),ai.expandByPoint(En)):(ai.expandByPoint(Vo.min),ai.expandByPoint(Vo.max))}ai.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)En.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(En));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)En.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(e,l),En.add(Ys)),r=Math.max(r,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new N,c[R]=new N;let l=new N,u=new N,h=new N,f=new Te,d=new Te,m=new Te,v=new N,g=new N;function p(R,w,_){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),m.fromBufferAttribute(s,_),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let T=1/(d.x*m.y-m.x*d.y);isFinite(T)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(T),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(T),a[R].add(v),a[w].add(v),a[_].add(v),c[R].add(g),c[w].add(g),c[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,w=y.length;R<w;++R){let _=y[R],T=_.start,F=_.count;for(let L=T,O=T+F;L<O;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new N,b=new N,M=new N,E=new N;function S(R){M.fromBufferAttribute(r,R),E.copy(M);let w=a[R];x.copy(w),x.sub(M.multiplyScalar(M.dot(w))).normalize(),b.crossVectors(E,w);let T=b.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,T)}for(let R=0,w=y.length;R<w;++R){let _=y[R],T=_.start,F=_.count;for(let L=T,O=T+F;L<O;L+=3)S(e.getX(L+0)),S(e.getX(L+1)),S(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new N,s=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new qt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bd=new pt,fs=new ys,Wa=new li,Hd=new N,qa=new N,Xa=new N,ja=new N,Xl=new N,Ya=new N,Vd=new N,Ka=new N,We=class extends an{constructor(e=new Pt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ya.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Xl.fromBufferAttribute(h,e),o?Ya.addScaledVector(Xl,u):Ya.addScaledVector(Xl.sub(t),u))}t.add(Ya)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),fs.copy(e.ray).recast(e.near),!(Wa.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Wa,Hd)===null||fs.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(Bd.copy(s).invert(),fs.copy(e.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,M=x;b<M;b+=3){let E=a.getX(b),S=a.getX(b+1),R=a.getX(b+2);r=Za(this,p,e,n,l,u,h,E,S,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),x=a.getX(g+1),b=a.getX(g+2);r=Za(this,o,e,n,l,u,h,y,x,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,M=x;b<M;b+=3){let E=b,S=b+1,R=b+2;r=Za(this,p,e,n,l,u,h,E,S,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=g,x=g+1,b=g+2;r=Za(this,o,e,n,l,u,h,y,x,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Wv(i,e,t,n,r,s,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Gn,a),c===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ka);return l<t.near||l>t.far?null:{distance:l,point:Ka.clone(),object:i}}function Za(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,qa),i.getVertexPosition(c,Xa),i.getVertexPosition(l,ja);let u=Wv(i,e,t,n,qa,Xa,ja,Vd);if(u){let h=new N;zr.getBarycoord(Vd,qa,Xa,ja,h),r&&(u.uv=zr.getInterpolatedAttribute(r,a,c,l,h,new Te)),s&&(u.uv1=zr.getInterpolatedAttribute(s,a,c,l,h,new Te)),o&&(u.normal=zr.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};zr.getNormal(qa,Xa,ja,f.normal),u.face=f,u.barycoord=h}return u}var qn=class i extends Pt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function m(v,g,p,y,x,b,M,E,S,R,w){let _=b/S,T=M/R,F=b/2,L=M/2,O=E/2,P=S+1,z=R+1,Q=0,B=0,j=new N;for(let q=0;q<z;q++){let re=q*T-L;for(let Se=0;Se<P;Se++){let Ne=Se*_-F;j[v]=Ne*y,j[g]=re*x,j[p]=O,l.push(j.x,j.y,j.z),j[v]=0,j[g]=0,j[p]=E>0?1:-1,u.push(j.x,j.y,j.z),h.push(Se/S),h.push(1-q/R),Q+=1}}for(let q=0;q<R;q++)for(let re=0;re<S;re++){let Se=f+re+P*q,Ne=f+re+P*(q+1),X=f+(re+1)+P*(q+1),Y=f+(re+1)+P*q;c.push(Se,Ne,Y),c.push(Ne,X,Y),B+=6}a.addGroup(d,B,w),d+=B,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function go(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=go(i[t]);for(let r in n)e[r]=n[r]}return e}function qv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Q0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var jh={clone:go,merge:Vn},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends $n{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=jv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=qv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ec=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=hr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kr=new N,Gd=new Te,Wd=new Te,Xt=class extends Ec{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Wd),t.subVectors(Wd,Gd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,Zs=1,Yu=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xt(Ks,Zs,e,t);r.layers=this.layers,this.add(r);let s=new Xt(Ks,Zs,e,t);s.layers=this.layers,this.add(s);let o=new Xt(Ks,Zs,e,t);o.layers=this.layers,this.add(o);let a=new Xt(Ks,Zs,e,t);a.layers=this.layers,this.add(a);let c=new Xt(Ks,Zs,e,t);c.layers=this.layers,this.add(c);let l=new Xt(Ks,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===hr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Sc=class extends mn{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:co,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ku=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qn(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ki});s.uniforms.tEquirect.value=t;let o=new We(r,s),a=t.minFilter;return t.minFilter===hn&&(t.minFilter=dn),new Yu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},jl=new N,Yv=new N,Kv=new Ut,Kn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=jl.subVectors(n,t).cross(Yv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kv.getNormalMatrix(e),r=this.coplanarPoint(jl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new li,$a=new N,ra=class{constructor(e=new Kn,t=new Kn,n=new Kn,r=new Kn,s=new Kn,o=new Kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hr){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],y=r[13],x=r[14],b=r[15];if(n[0].setComponents(c-s,f-l,g-d,b-p).normalize(),n[1].setComponents(c+s,f+l,g+d,b+p).normalize(),n[2].setComponents(c+o,f+u,g+m,b+y).normalize(),n[3].setComponents(c-o,f-u,g-m,b-y).normalize(),n[4].setComponents(c-a,f-h,g-v,b-x).normalize(),t===hr)n[5].setComponents(c+a,f+h,g+v,b+x).normalize();else if(t===bc)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if($a.x=r.normal.x>0?e.max.x:e.min.x,$a.y=r.normal.y>0?e.max.y:e.min.y,$a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ep(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Zv(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Lt=class i extends Pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let y=p*f-o;for(let x=0;x<l;x++){let b=x*h-s;m.push(b,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let x=y+l*p,b=y+l*(p+1),M=y+1+l*(p+1),E=y+1+l*p;d.push(x,b,E),d.push(b,M,E)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jv=`#ifdef USE_ALPHAHASH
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
#endif`,Qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ix=`#ifdef USE_AOMAP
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
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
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
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ux=`#ifdef USE_IRIDESCENCE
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
#endif`,hx=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ox=`#ifdef USE_GRADIENTMAP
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
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,Kx=`struct PhysicalMaterial {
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
}`,Zx=`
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,O1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,B1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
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
}`,ib=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,sb=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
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
}`,lb=`uniform vec3 diffuse;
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
}`,ub=`#include <common>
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
}`,hb=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,db=`#define LAMBERT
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
}`,pb=`#define MATCAP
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
}`,mb=`#define MATCAP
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
}`,gb=`#define NORMAL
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
}`,vb=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,bb=`#define PHONG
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
}`,yb=`#define STANDARD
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
}`,_b=`#define STANDARD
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
}`,wb=`#define TOON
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
}`,Mb=`#define TOON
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
}`,Eb=`uniform float size;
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
}`,Sb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Ab=`uniform vec3 color;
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
}`,Rb=`uniform float rotation;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:$v,alphahash_pars_fragment:Jv,alphamap_fragment:Qv,alphamap_pars_fragment:ex,alphatest_fragment:tx,alphatest_pars_fragment:nx,aomap_fragment:ix,aomap_pars_fragment:rx,batching_pars_vertex:sx,batching_vertex:ox,begin_vertex:ax,beginnormal_vertex:cx,bsdfs:lx,iridescence_fragment:ux,bumpmap_pars_fragment:hx,clipping_planes_fragment:fx,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:px,clipping_planes_vertex:mx,color_fragment:gx,color_pars_fragment:vx,color_pars_vertex:xx,color_vertex:bx,common:yx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:wx,displacementmap_pars_vertex:Mx,displacementmap_vertex:Ex,emissivemap_fragment:Sx,emissivemap_pars_fragment:Tx,colorspace_fragment:Ax,colorspace_pars_fragment:Rx,envmap_fragment:Cx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Ix,envmap_pars_vertex:Lx,envmap_physical_pars_fragment:Gx,envmap_vertex:Dx,fog_vertex:Fx,fog_pars_vertex:Ux,fog_fragment:Nx,fog_pars_fragment:kx,gradientmap_pars_fragment:Ox,lightmap_pars_fragment:zx,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Vx,lights_toon_fragment:Wx,lights_toon_pars_fragment:qx,lights_phong_fragment:Xx,lights_phong_pars_fragment:jx,lights_physical_fragment:Yx,lights_physical_pars_fragment:Kx,lights_fragment_begin:Zx,lights_fragment_maps:$x,lights_fragment_end:Jx,logdepthbuf_fragment:Qx,logdepthbuf_pars_fragment:e1,logdepthbuf_pars_vertex:t1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:r1,map_particle_fragment:s1,map_particle_pars_fragment:o1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:c1,morphinstance_vertex:l1,morphcolor_vertex:u1,morphnormal_vertex:h1,morphtarget_pars_vertex:f1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:v1,normal_vertex:x1,normalmap_pars_fragment:b1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:M1,opaque_fragment:E1,packing:S1,premultiplied_alpha_fragment:T1,project_vertex:A1,dithering_fragment:R1,dithering_pars_fragment:C1,roughnessmap_fragment:P1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:D1,shadowmap_vertex:F1,shadowmask_pars_fragment:U1,skinbase_vertex:N1,skinning_pars_vertex:k1,skinning_vertex:O1,skinnormal_vertex:z1,specularmap_fragment:B1,specularmap_pars_fragment:H1,tonemapping_fragment:V1,tonemapping_pars_fragment:G1,transmission_fragment:W1,transmission_pars_fragment:q1,uv_pars_fragment:X1,uv_pars_vertex:j1,uv_vertex:Y1,worldpos_vertex:K1,background_vert:Z1,background_frag:$1,backgroundCube_vert:J1,backgroundCube_frag:Q1,cube_vert:eb,cube_frag:tb,depth_vert:nb,depth_frag:ib,distanceRGBA_vert:rb,distanceRGBA_frag:sb,equirect_vert:ob,equirect_frag:ab,linedashed_vert:cb,linedashed_frag:lb,meshbasic_vert:ub,meshbasic_frag:hb,meshlambert_vert:fb,meshlambert_frag:db,meshmatcap_vert:pb,meshmatcap_frag:mb,meshnormal_vert:gb,meshnormal_frag:vb,meshphong_vert:xb,meshphong_frag:bb,meshphysical_vert:yb,meshphysical_frag:_b,meshtoon_vert:wb,meshtoon_frag:Mb,points_vert:Eb,points_frag:Sb,shadow_vert:Tb,shadow_frag:Ab,sprite_vert:Rb,sprite_frag:Cb},rt={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Yi={basic:{uniforms:Vn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Vn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new nt(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Vn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Vn([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Vn([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new nt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Vn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Vn([rt.points,rt.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Vn([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Vn([rt.common,rt.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Vn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Vn([rt.sprite,rt.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Vn([rt.common,rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Vn([rt.lights,rt.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Yi.physical={uniforms:Vn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Ja={r:0,b:0,g:0},ps=new Bi,Pb=new pt;function Ib(i,e,t,n,r,s,o){let a=new nt(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,b=m(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){let b=m(x);b&&(b.isCubeTexture||b.mapping===jc)?(u===void 0&&(u=new We(new qn(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:go(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ps.copy(x.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(ps)),u.material.toneMapped=Ot.getTransfer(b.colorSpace)!==Yt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new We(new Lt(2,2),new Mt({name:"BackgroundMaterial",uniforms:go(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(b.colorSpace)!==Yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Ja,Q0(i)),n.buffers.color.setClear(Ja.r,Ja.g,Ja.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g}}function Lb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,T,F,L,O){let P=!1,z=h(L,F,T);s!==z&&(s=z,l(s.object)),P=d(_,L,F,O),P&&m(_,L,F,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,b(_,T,F,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,T,F){let L=F.wireframe===!0,O=n[_.id];O===void 0&&(O={},n[_.id]=O);let P=O[T.id];P===void 0&&(P={},O[T.id]=P);let z=P[L];return z===void 0&&(z=f(c()),P[L]=z),z}function f(_){let T=[],F=[],L=[];for(let O=0;O<t;O++)T[O]=0,F[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:F,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,T,F,L){let O=s.attributes,P=T.attributes,z=0,Q=F.getAttributes();for(let B in Q)if(Q[B].location>=0){let q=O[B],re=P[B];if(re===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;z++}return s.attributesNum!==z||s.index!==L}function m(_,T,F,L){let O={},P=T.attributes,z=0,Q=F.getAttributes();for(let B in Q)if(Q[B].location>=0){let q=P[B];q===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(q=_.instanceColor));let re={};re.attribute=q,q&&q.data&&(re.data=q.data),O[B]=re,z++}s.attributes=O,s.attributesNum=z,s.index=L}function v(){let _=s.newAttributes;for(let T=0,F=_.length;T<F;T++)_[T]=0}function g(_){p(_,0)}function p(_,T){let F=s.newAttributes,L=s.enabledAttributes,O=s.attributeDivisors;F[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),O[_]!==T&&(i.vertexAttribDivisor(_,T),O[_]=T)}function y(){let _=s.newAttributes,T=s.enabledAttributes;for(let F=0,L=T.length;F<L;F++)T[F]!==_[F]&&(i.disableVertexAttribArray(F),T[F]=0)}function x(_,T,F,L,O,P,z){z===!0?i.vertexAttribIPointer(_,T,F,O,P):i.vertexAttribPointer(_,T,F,L,O,P)}function b(_,T,F,L){v();let O=L.attributes,P=F.getAttributes(),z=T.defaultAttributeValues;for(let Q in P){let B=P[Q];if(B.location>=0){let j=O[Q];if(j===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let q=j.normalized,re=j.itemSize,Se=e.get(j);if(Se===void 0)continue;let Ne=Se.buffer,X=Se.type,Y=Se.bytesPerElement,he=X===i.INT||X===i.UNSIGNED_INT||j.gpuType===kh;if(j.isInterleavedBufferAttribute){let se=j.data,Me=se.stride,ce=j.offset;if(se.isInstancedInterleavedBuffer){for(let fe=0;fe<B.locationSize;fe++)p(B.location+fe,se.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let fe=0;fe<B.locationSize;fe++)g(B.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let fe=0;fe<B.locationSize;fe++)x(B.location+fe,re/B.locationSize,X,q,Me*Y,(ce+re/B.locationSize*fe)*Y,he)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<B.locationSize;se++)p(B.location+se,j.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<B.locationSize;se++)g(B.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let se=0;se<B.locationSize;se++)x(B.location+se,re/B.locationSize,X,q,re*Y,re/B.locationSize*se*Y,he)}}else if(z!==void 0){let q=z[Q];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(B.location,q);break;case 3:i.vertexAttrib3fv(B.location,q);break;case 4:i.vertexAttrib4fv(B.location,q);break;default:i.vertexAttrib1fv(B.location,q)}}}}y()}function M(){R();for(let _ in n){let T=n[_];for(let F in T){let L=T[F];for(let O in L)u(L[O].object),delete L[O];delete T[F]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let F in T){let L=T[F];for(let O in L)u(L[O].object),delete L[O];delete T[F]}delete n[_.id]}function S(_){for(let T in n){let F=n[T];if(F[_.id]===void 0)continue;let L=F[_.id];for(let O in L)u(L[O].object),delete L[O];delete F[_.id]}}function R(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Db(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==bi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==dr&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==zi&&!R)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:M,maxSamples:E}}function Ub(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Kn,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let y=s?0:n,x=y*4,b=p.clippingState||null;c.value=b,b=u(m,f,x,d);for(let M=0;M!==x;++M)b[M]=t[M];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,b=d;x!==v;++x,b+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Nb(i){let e=new WeakMap;function t(o,a){return a===gu?o.mapping=co:a===vu&&(o.mapping=lo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gu||a===vu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ku(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Jn=class extends Ec{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eo=4,qd=[.125,.215,.35,.446,.526,.582],xs=20,Yl=new Jn,Xd=new nt,Kl=null,Zl=0,$l=0,Jl=!1,gs=(1+Math.sqrt(5))/2,$s=1/gs,jd=[new N(-gs,$s,0),new N(gs,$s,0),new N(-$s,0,gs),new N($s,0,gs),new N(0,gs,-$s),new N(0,gs,$s),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],wi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Kl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,Zl,$l),this._renderer.xr.enabled=Jl,e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:wn,format:bi,colorSpace:Un,depthBuffer:!1},r=Yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kb(s)),this._blurMaterial=Ob(s,e,t)}return r}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,n,r){let a=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Xd),u.toneMapping=yi,u.autoClear=!1;let d=new zt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new We(new qn,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(Xd),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;Qa(r,y*x,p>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===co||e.mapping===lo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Qa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jd[(r-s-1)%jd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new We(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*xs-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):xs;g>xs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let p=[],y=0;for(let S=0;S<xs;++S){let R=S/v,w=Math.exp(-R*R/2);p.push(w),S===0?y+=w:S<g&&(y+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let b=this._sizeLods[r],M=3*b*(r>x-eo?r-x+eo:0),E=4*(this._cubeSize-b);Qa(t,M,E,3*b,2*b),c.setRenderTarget(t),c.render(h,Yl)}};function kb(i){let e=[],t=[],n=[],r=i,s=i-eo+1+qd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-eo?c=qd[o-i+eo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),x=new Float32Array(g*m*d),b=new Float32Array(p*m*d);for(let E=0;E<d;E++){let S=E%3*2/3-1,R=E>2?0:-1,w=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];y.set(w,v*m*E),x.set(f,g*m*E);let _=[E,E,E,E,E,E];b.set(_,p*m*E)}let M=new Pt;M.setAttribute("position",new qt(y,v)),M.setAttribute("uv",new qt(x,g)),M.setAttribute("faceIndex",new qt(b,p)),e.push(M),r>eo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yd(i,e,t){let n=new $t(i,e,t);return n.texture.mapping=jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ob(i,e,t){let n=new Float32Array(xs),r=new N(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Kd(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Zd(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function zb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===gu||c===vu,u=c===co||c===lo;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new wi(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new wi(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Bb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&jo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Hb(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let x=0,b=y.length;x<b;x+=3){let M=y[x+0],E=y[x+1],S=y[x+2];f.push(M,E,E,S,S,M)}}else if(m!==void 0){let y=m.array;v=m.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let M=x+0,E=x+1,S=x+2;f.push(M,E,E,S,S,M)}}else return;let g=new($0(f)?Mc:wc)(f,1);g.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Vb(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Wb(i,e,t){let n=new WeakMap,r=new yt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let b=a.attributes.position.count*x,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*M*4*h),S=new _c(E,b,M,h);S.type=zi,S.needsUpdate=!0;let R=x*4;for(let _=0;_<h;_++){let T=g[_],F=p[_],L=y[_],O=b*M*4*_;for(let P=0;P<T.count;P++){let z=P*R;d===!0&&(r.fromBufferAttribute(T,P),E[O+z+0]=r.x,E[O+z+1]=r.y,E[O+z+2]=r.z,E[O+z+3]=0),m===!0&&(r.fromBufferAttribute(F,P),E[O+z+4]=r.x,E[O+z+5]=r.y,E[O+z+6]=r.z,E[O+z+7]=0),v===!0&&(r.fromBufferAttribute(L,P),E[O+z+8]=r.x,E[O+z+9]=r.y,E[O+z+10]=r.z,E[O+z+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new Te(b,M)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function qb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var _s=class extends mn{constructor(e,t,n,r,s,o,a,c,l,u=io){if(u!==io&&u!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===io&&(n=Zi),n===void 0&&u===ho&&(n=uo),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ln,this.minFilter=c!==void 0?c:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tp=new mn,$d=new _s(1,1),np=new _c,ip=new ju,rp=new Sc,Jd=[],Qd=[],e0=new Float32Array(16),t0=new Float32Array(9),n0=new Float32Array(4);function _o(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Jd[r];if(s===void 0&&(s=new Float32Array(r),Jd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $c(i,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;n0.set(n),i.uniformMatrix2fv(this.addr,!1,n0),_n(t,n)}}function $b(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;t0.set(n),i.uniformMatrix3fv(this.addr,!1,t0),_n(t,n)}}function Jb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;e0.set(n),i.uniformMatrix4fv(this.addr,!1,e0),_n(t,n)}}function Qb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function ay(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?($d.compareFunction=Zc,s=$d):s=tp,t.setTexture2D(e||s,r)}function cy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ip,r)}function ly(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||rp,r)}function uy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||np,r)}function hy(i){switch(i){case 5126:return Xb;case 35664:return jb;case 35665:return Yb;case 35666:return Kb;case 35674:return Zb;case 35675:return $b;case 35676:return Jb;case 5124:case 35670:return Qb;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return ry;case 36295:return sy;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(i,e){i.uniform1fv(this.addr,e)}function dy(i,e){let t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function py(i,e){let t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function my(i,e){let t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function gy(i,e){let t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vy(i,e){let t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xy(i,e){let t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function by(i,e){i.uniform1iv(this.addr,e)}function yy(i,e){i.uniform2iv(this.addr,e)}function _y(i,e){i.uniform3iv(this.addr,e)}function wy(i,e){i.uniform4iv(this.addr,e)}function My(i,e){i.uniform1uiv(this.addr,e)}function Ey(i,e){i.uniform2uiv(this.addr,e)}function Sy(i,e){i.uniform3uiv(this.addr,e)}function Ty(i,e){i.uniform4uiv(this.addr,e)}function Ay(i,e,t){let n=this.cache,r=e.length,s=$c(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||tp,s[o])}function Ry(i,e,t){let n=this.cache,r=e.length,s=$c(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ip,s[o])}function Cy(i,e,t){let n=this.cache,r=e.length,s=$c(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||rp,s[o])}function Py(i,e,t){let n=this.cache,r=e.length,s=$c(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||np,s[o])}function Iy(i){switch(i){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return vy;case 35676:return xy;case 5124:case 35670:return by;case 35667:case 35671:return yy;case 35668:case 35672:return _y;case 35669:case 35673:return wy;case 5125:return My;case 36294:return Ey;case 36295:return Sy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Py}}var Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hy(t.type)}},$u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iy(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function i0(i,e){i.seq.push(e),i.map[e.id]=e}function Ly(i,e,t){let n=i.name,r=n.length;for(Ql.lastIndex=0;;){let s=Ql.exec(n),o=Ql.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){i0(t,l===void 0?new Zu(a,i,e):new $u(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ju(a),i0(t,h)),t=h}}}var oo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ly(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function r0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dy=37297,Fy=0;function Uy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var s0=new Ut;function Ny(i){Ot._getMatrix(s0,Ot.workingColorSpace,i);let e=`mat3( ${s0.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case Kc:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function o0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Uy(i.getShaderSource(e),o)}else return r}function ky(i,e){let t=Ny(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Oy(i,e){let t;switch(e){case Ih:t="Linear";break;case Lh:t="Reinhard";break;case Dh:t="Cineon";break;case Wi:t="ACESFilmic";break;case Fh:t="AgX";break;case Uh:t="Neutral";break;case tv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new N;function zy(){Ot.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function Hy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yo(i){return i!==""}function a0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function c0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(i){return i.replace(Gy,qy)}var Wy=new Map;function qy(i,e){let t=Tt[e];if(t===void 0){let n=Wy.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qu(t)}var Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(i){return i.replace(Xy,jy)}function jy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function u0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Yy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ur&&(e="SHADOWMAP_TYPE_VSM"),e}function Ky(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case co:case lo:e="ENVMAP_TYPE_CUBE";break;case jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===lo&&(e="ENVMAP_MODE_REFRACTION"),e}function $y(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ph:e="ENVMAP_BLENDING_MULTIPLY";break;case Qg:e="ENVMAP_BLENDING_MIX";break;case ev:e="ENVMAP_BLENDING_ADD";break}return e}function Jy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qy(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Yy(t),l=Ky(t),u=Zy(t),h=$y(t),f=Jy(t),d=By(t),m=Hy(s),v=r.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(g=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==yi?Oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,ky("linearToOutputTexel",t.outputColorSpace),zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Qu(o),o=a0(o,t),o=c0(o,t),a=Qu(a),a=a0(a,t),a=c0(a,t),o=l0(o),a=l0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+g+o,b=y+p+a,M=r0(r,r.VERTEX_SHADER,x),E=r0(r,r.FRAGMENT_SHADER,b);r.attachShader(v,M),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(T){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(v).trim(),L=r.getShaderInfoLog(M).trim(),O=r.getShaderInfoLog(E).trim(),P=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,M,E);else{let Q=o0(r,M,"vertex"),B=o0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+Q+`
`+B)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||O==="")&&(z=!1);z&&(T.diagnostics={runnable:P,programLog:F,vertexShader:{log:L,prefix:g},fragmentShader:{log:O,prefix:p}})}r.deleteShader(M),r.deleteShader(E),R=new oo(r,v),w=Vy(r,v)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Dy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}var e_=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}};function t_(i,e,t,n,r,s,o){let a=new ia,c=new eh,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,_,T,F,L){let O=F.fog,P=L.geometry,z=w.isMeshStandardMaterial?F.environment:null,Q=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),B=Q&&Q.mapping===jc?Q.image.height:null,j=m[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,re=q!==void 0?q.length:0,Se=0;P.morphAttributes.position!==void 0&&(Se=1),P.morphAttributes.normal!==void 0&&(Se=2),P.morphAttributes.color!==void 0&&(Se=3);let Ne,X,Y,he;if(j){let U=Yi[j];Ne=U.vertexShader,X=U.fragmentShader}else Ne=w.vertexShader,X=w.fragmentShader,c.update(w),Y=c.getVertexShaderID(w),he=c.getFragmentShaderID(w);let se=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ce=L.isInstancedMesh===!0,fe=L.isBatchedMesh===!0,Ve=!!w.map,$=!!w.matcap,we=!!Q,k=!!w.aoMap,me=!!w.lightMap,ae=!!w.bumpMap,Re=!!w.normalMap,de=!!w.displacementMap,ke=!!w.emissiveMap,Fe=!!w.metalnessMap,I=!!w.roughnessMap,A=w.anisotropy>0,Z=w.clearcoat>0,le=w.dispersion>0,V=w.iridescence>0,W=w.sheen>0,ge=w.transmission>0,ye=A&&!!w.anisotropyMap,J=Z&&!!w.clearcoatMap,Pe=Z&&!!w.clearcoatNormalMap,ie=Z&&!!w.clearcoatRoughnessMap,Ee=V&&!!w.iridescenceMap,Oe=V&&!!w.iridescenceThicknessMap,xe=W&&!!w.sheenColorMap,Ue=W&&!!w.sheenRoughnessMap,et=!!w.specularMap,He=!!w.specularColorMap,qe=!!w.specularIntensityMap,H=ge&&!!w.transmissionMap,ve=ge&&!!w.thicknessMap,oe=!!w.gradientMap,be=!!w.alphaMap,je=w.alphaTest>0,Xe=!!w.alphaHash,dt=!!w.extensions,bt=yi;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(bt=i.toneMapping);let At={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:Ne,fragmentShader:X,defines:w.defines,customVertexShaderID:Y,customFragmentShaderID:he,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:fe,batchingColor:fe&&L._colorsTexture!==null,instancing:ce,instancingColor:ce&&L.instanceColor!==null,instancingMorph:ce&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Un,alphaToCoverage:!!w.alphaToCoverage,map:Ve,matcap:$,envMap:we,envMapMode:we&&Q.mapping,envMapCubeUVHeight:B,aoMap:k,lightMap:me,bumpMap:ae,normalMap:Re,displacementMap:f&&de,emissiveMap:ke,normalMapObjectSpace:Re&&w.normalMapType===sv,normalMapTangentSpace:Re&&w.normalMapType===qh,metalnessMap:Fe,roughnessMap:I,anisotropy:A,anisotropyMap:ye,clearcoat:Z,clearcoatMap:J,clearcoatNormalMap:Pe,clearcoatRoughnessMap:ie,dispersion:le,iridescence:V,iridescenceMap:Ee,iridescenceThicknessMap:Oe,sheen:W,sheenColorMap:xe,sheenRoughnessMap:Ue,specularMap:et,specularColorMap:He,specularIntensityMap:qe,transmission:ge,transmissionMap:H,thicknessMap:ve,gradientMap:oe,opaque:w.transparent===!1&&w.blending===no&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:je,alphaHash:Xe,combine:w.combine,mapUv:Ve&&v(w.map.channel),aoMapUv:k&&v(w.aoMap.channel),lightMapUv:me&&v(w.lightMap.channel),bumpMapUv:ae&&v(w.bumpMap.channel),normalMapUv:Re&&v(w.normalMap.channel),displacementMapUv:de&&v(w.displacementMap.channel),emissiveMapUv:ke&&v(w.emissiveMap.channel),metalnessMapUv:Fe&&v(w.metalnessMap.channel),roughnessMapUv:I&&v(w.roughnessMap.channel),anisotropyMapUv:ye&&v(w.anisotropyMap.channel),clearcoatMapUv:J&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(w.sheenRoughnessMap.channel),specularMapUv:et&&v(w.specularMap.channel),specularColorMapUv:He&&v(w.specularColorMap.channel),specularIntensityMapUv:qe&&v(w.specularIntensityMap.channel),transmissionMapUv:H&&v(w.transmissionMap.channel),thicknessMapUv:ve&&v(w.thicknessMap.channel),alphaMapUv:be&&v(w.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Re||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ve||be),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Se,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Ve&&w.map.isVideoTexture===!0&&Ot.getTransfer(w.map.colorSpace)===Yt,decodeVideoTextureEmissive:ke&&w.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(w.emissiveMap.colorSpace)===Yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ct,flipSided:w.side===on,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:dt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&w.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function p(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)_.push(T),_.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(y(_,w),x(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function y(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function x(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function b(w){let _=m[w.type],T;if(_){let F=Yi[_];T=jh.clone(F.uniforms)}else T=w.uniforms;return T}function M(w,_){let T;for(let F=0,L=u.length;F<L;F++){let O=u[F];if(O.cacheKey===_){T=O,++T.usedTimes;break}}return T===void 0&&(T=new Qy(i,_,w,s),u.push(T)),T}function E(w){if(--w.usedTimes===0){let _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:E,releaseShaderCache:S,programs:u,dispose:R}}function n_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function i_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function h0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function f0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||i_),n.length>1&&n.sort(f||h0),r.length>1&&r.sort(f||h0)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function r_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new f0,i.set(n,[o])):r>=s.length?(o=new f0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function s_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new nt};break;case"SpotLight":t={position:new N,direction:new N,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a_=0;function c_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function l_(i){let e=new s_,t=o_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let r=new N,s=new pt,o=new pt;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,x=0,b=0,M=0,E=0,S=0;l.sort(c_);for(let w=0,_=l.length;w<_;w++){let T=l[w],F=T.color,L=T.intensity,O=T.distance,P=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=F.r*L,h+=F.g*L,f+=F.b*L;else if(T.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(T.sh.coefficients[z],L);S++}else if(T.isDirectionalLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,B=t.get(T);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=T.shadow.matrix,y++}n.directional[d]=z,d++}else if(T.isSpotLight){let z=e.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(F).multiplyScalar(L),z.distance=O,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,n.spot[v]=z;let Q=T.shadow;if(T.map&&(n.spotLightMap[M]=T.map,M++,Q.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[v]=Q.matrix,T.castShadow){let B=t.get(T);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=P,b++}v++}else if(T.isRectAreaLight){let z=e.get(T);z.color.copy(F).multiplyScalar(L),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=z,g++}else if(T.isPointLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let Q=T.shadow,B=t.get(T);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=T.shadow.matrix,x++}n.point[m]=z,m++}else if(T.isHemisphereLight){let z=e.get(T);z.skyColor.copy(T.color).multiplyScalar(L),z.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==b||R.numSpotMaps!==M||R.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,R.directionalLength=d,R.pointLength=m,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=b,R.numSpotMaps=M,R.numLightProbes=S,n.version=a_++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let x=l[p];if(x.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),h++}else if(x.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function d0(i){let e=new l_(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function u_(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new d0(i),e.set(r,[a])):s>=o.length?(a=new d0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sa=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nh=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`;function d_(i,e,t){let n=new ra,r=new Te,s=new Te,o=new yt,a=new sa({depthPacking:Wh}),c=new nh,l={},u=t.maxTextureSize,h={[Gn]:on,[on]:Gn,[Ct]:Ct},f=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:h_,fragmentShader:f_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Pt;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let p=this.type;this.render=function(E,S,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ki),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=p!==ur&&this.type===ur,O=p===ur&&this.type!==ur;for(let P=0,z=E.length;P<z;P++){let Q=E[P],B=Q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let j=B.getFrameExtents();if(r.multiply(j),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,B.mapSize.y=s.y)),B.map===null||L===!0||O===!0){let re=this.type!==ur?{minFilter:Ln,magFilter:Ln}:{};B.map!==null&&B.map.dispose(),B.map=new $t(r.x,r.y,re),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let q=B.getViewportCount();for(let re=0;re<q;re++){let Se=B.getViewport(re);o.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),F.viewport(o),B.updateMatrices(Q,re),n=B.getFrustum(),b(S,R,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===ur&&y(B,R),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,_,T)};function y(E,S){let R=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new $t(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,R,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,R,d,v,null)}function x(E,S,R,w){let _=null,T=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)_=T;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let F=_.uuid,L=S.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let P=O[L];P===void 0&&(P=_.clone(),O[L]=P,S.addEventListener("dispose",M)),_=P}if(_.visible=S.visible,_.wireframe=S.wireframe,w===ur?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:h[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=i.properties.get(_);F.light=R}return _}function b(E,S,R,w,_){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===ur)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let L=e.update(E),O=E.material;if(Array.isArray(O)){let P=L.groups;for(let z=0,Q=P.length;z<Q;z++){let B=P[z],j=O[B.materialIndex];if(j&&j.visible){let q=x(E,j,w,_);E.onBeforeShadow(i,E,S,R,L,q,B),i.renderBufferDirect(R,null,L,q,E,B),E.onAfterShadow(i,E,S,R,L,q,B)}}}else if(O.visible){let P=x(E,O,w,_);E.onBeforeShadow(i,E,S,R,L,P,null),i.renderBufferDirect(R,null,L,P,E,null),E.onAfterShadow(i,E,S,R,L,P,null)}}let F=E.children;for(let L=0,O=F.length;L<O;L++)b(F[L],S,R,w,_)}function M(E){E.target.removeEventListener("dispose",M);for(let R in l){let w=l[R],_=E.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var p_={[uu]:hu,[ea]:pu,[fu]:mu,[ao]:du,[hu]:uu,[pu]:ea,[mu]:fu,[du]:ao};function m_(i,e){function t(){let H=!1,ve=new yt,oe=null,be=new yt(0,0,0,0);return{setMask:function(je){oe!==je&&!H&&(i.colorMask(je,je,je,je),oe=je)},setLocked:function(je){H=je},setClear:function(je,Xe,dt,bt,At){At===!0&&(je*=bt,Xe*=bt,dt*=bt),ve.set(je,Xe,dt,bt),be.equals(ve)===!1&&(i.clearColor(je,Xe,dt,bt),be.copy(ve))},reset:function(){H=!1,oe=null,be.set(-1,0,0,0)}}}function n(){let H=!1,ve=!1,oe=null,be=null,je=null;return{setReversed:function(Xe){if(ve!==Xe){let dt=e.get("EXT_clip_control");ve?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);let bt=je;je=null,this.setClear(bt)}ve=Xe},getReversed:function(){return ve},setTest:function(Xe){Xe?se(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Xe){oe!==Xe&&!H&&(i.depthMask(Xe),oe=Xe)},setFunc:function(Xe){if(ve&&(Xe=p_[Xe]),be!==Xe){switch(Xe){case uu:i.depthFunc(i.NEVER);break;case hu:i.depthFunc(i.ALWAYS);break;case ea:i.depthFunc(i.LESS);break;case ao:i.depthFunc(i.LEQUAL);break;case fu:i.depthFunc(i.EQUAL);break;case du:i.depthFunc(i.GEQUAL);break;case pu:i.depthFunc(i.GREATER);break;case mu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Xe}},setLocked:function(Xe){H=Xe},setClear:function(Xe){je!==Xe&&(ve&&(Xe=1-Xe),i.clearDepth(Xe),je=Xe)},reset:function(){H=!1,oe=null,be=null,je=null,ve=!1}}}function r(){let H=!1,ve=null,oe=null,be=null,je=null,Xe=null,dt=null,bt=null,At=null;return{setTest:function(U){H||(U?se(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(U){ve!==U&&!H&&(i.stencilMask(U),ve=U)},setFunc:function(U,ue,ze){(oe!==U||be!==ue||je!==ze)&&(i.stencilFunc(U,ue,ze),oe=U,be=ue,je=ze)},setOp:function(U,ue,ze){(Xe!==U||dt!==ue||bt!==ze)&&(i.stencilOp(U,ue,ze),Xe=U,dt=ue,bt=ze)},setLocked:function(U){H=U},setClear:function(U){At!==U&&(i.clearStencil(U),At=U)},reset:function(){H=!1,ve=null,oe=null,be=null,je=null,Xe=null,dt=null,bt=null,At=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,x=null,b=null,M=null,E=null,S=new nt(0,0,0),R=0,w=!1,_=null,T=null,F=null,L=null,O=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=Q>=1):B.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=Q>=2);let j=null,q={},re=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Ne=new yt().fromArray(re),X=new yt().fromArray(Se);function Y(H,ve,oe,be){let je=new Uint8Array(4),Xe=i.createTexture();i.bindTexture(H,Xe),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<oe;dt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,je):i.texImage2D(ve+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,je);return Xe}let he={};he[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(ao),ae(!1),Re(md),se(i.CULL_FACE),k(Ki);function se(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function Me(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ce(H,ve){return h[H]!==ve?(i.bindFramebuffer(H,ve),h[H]=ve,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function fe(H,ve){let oe=d,be=!1;if(H){oe=f.get(ve),oe===void 0&&(oe=[],f.set(ve,oe));let je=H.textures;if(oe.length!==je.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Xe=0,dt=je.length;Xe<dt;Xe++)oe[Xe]=i.COLOR_ATTACHMENT0+Xe;oe.length=je.length,be=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,be=!0);be&&i.drawBuffers(oe)}function Ve(H){return m!==H?(i.useProgram(H),m=H,!0):!1}let $={[vs]:i.FUNC_ADD,[zg]:i.FUNC_SUBTRACT,[Bg]:i.FUNC_REVERSE_SUBTRACT};$[Hg]=i.MIN,$[Ch]=i.MAX;let we={[Rs]:i.ZERO,[Qn]:i.ONE,[Vg]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[Yg]:i.SRC_ALPHA_SATURATE,[Xg]:i.DST_COLOR,[Wg]:i.DST_ALPHA,[Gg]:i.ONE_MINUS_SRC_COLOR,[ci]:i.ONE_MINUS_SRC_ALPHA,[jg]:i.ONE_MINUS_DST_COLOR,[qg]:i.ONE_MINUS_DST_ALPHA,[Kg]:i.CONSTANT_COLOR,[Zg]:i.ONE_MINUS_CONSTANT_COLOR,[$g]:i.CONSTANT_ALPHA,[Jg]:i.ONE_MINUS_CONSTANT_ALPHA};function k(H,ve,oe,be,je,Xe,dt,bt,At,U){if(H===Ki){v===!0&&(Me(i.BLEND),v=!1);return}if(v===!1&&(se(i.BLEND),v=!0),H!==Gi){if(H!==g||U!==w){if((p!==vs||b!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,b=vs),U)switch(H){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,x=null,M=null,E=null,S.set(0,0,0),R=0,g=H,w=U}return}je=je||ve,Xe=Xe||oe,dt=dt||be,(ve!==p||je!==b)&&(i.blendEquationSeparate($[ve],$[je]),p=ve,b=je),(oe!==y||be!==x||Xe!==M||dt!==E)&&(i.blendFuncSeparate(we[oe],we[be],we[Xe],we[dt]),y=oe,x=be,M=Xe,E=dt),(bt.equals(S)===!1||At!==R)&&(i.blendColor(bt.r,bt.g,bt.b,At),S.copy(bt),R=At),g=H,w=!1}function me(H,ve){H.side===Ct?Me(i.CULL_FACE):se(i.CULL_FACE);let oe=H.side===on;ve&&(oe=!oe),ae(oe),H.blending===no&&H.transparent===!1?k(Ki):k(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let be=H.stencilWrite;a.setTest(be),be&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ke(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(H){_!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),_=H)}function Re(H){H!==kg?(se(i.CULL_FACE),H!==T&&(H===md?i.cullFace(i.BACK):H===Og?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),T=H}function de(H){H!==F&&(z&&i.lineWidth(H),F=H)}function ke(H,ve,oe){H?(se(i.POLYGON_OFFSET_FILL),(L!==ve||O!==oe)&&(i.polygonOffset(ve,oe),L=ve,O=oe)):Me(i.POLYGON_OFFSET_FILL)}function Fe(H){H?se(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function I(H){H===void 0&&(H=i.TEXTURE0+P-1),j!==H&&(i.activeTexture(H),j=H)}function A(H,ve,oe){oe===void 0&&(j===null?oe=i.TEXTURE0+P-1:oe=j);let be=q[oe];be===void 0&&(be={type:void 0,texture:void 0},q[oe]=be),(be.type!==H||be.texture!==ve)&&(j!==oe&&(i.activeTexture(oe),j=oe),i.bindTexture(H,ve||he[H]),be.type=H,be.texture=ve)}function Z(){let H=q[j];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(H){Ne.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ne.copy(H))}function Ue(H){X.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),X.copy(H))}function et(H,ve){let oe=l.get(ve);oe===void 0&&(oe=new WeakMap,l.set(ve,oe));let be=oe.get(H);be===void 0&&(be=i.getUniformBlockIndex(ve,H.name),oe.set(H,be))}function He(H,ve){let be=l.get(ve).get(H);c.get(ve)!==be&&(i.uniformBlockBinding(ve,be,H.__bindingPointIndex),c.set(ve,be))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,q={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,x=null,b=null,M=null,E=null,S=new nt(0,0,0),R=0,w=!1,_=null,T=null,F=null,L=null,O=null,Ne.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:Me,bindFramebuffer:ce,drawBuffers:fe,useProgram:Ve,setBlending:k,setMaterial:me,setFlipSided:ae,setCullFace:Re,setLineWidth:de,setPolygonOffset:ke,setScissorTest:Fe,activeTexture:I,bindTexture:A,unbindTexture:Z,compressedTexImage2D:le,compressedTexImage3D:V,texImage2D:Ee,texImage3D:Oe,updateUBOMapping:et,uniformBlockBinding:He,texStorage2D:Pe,texStorage3D:ie,texSubImage2D:W,texSubImage3D:ge,compressedTexSubImage2D:ye,compressedTexSubImage3D:J,scissor:xe,viewport:Ue,reset:qe}}function p0(i,e,t,n){let r=g_(n);switch(t){case W0:return i*e;case X0:return i*e;case j0:return i*e*2;case Bh:return i*e/r.components*r.byteLength;case Hh:return i*e/r.components*r.byteLength;case Y0:return i*e*2/r.components*r.byteLength;case Vh:return i*e*2/r.components*r.byteLength;case q0:return i*e*3/r.components*r.byteLength;case bi:return i*e*4/r.components*r.byteLength;case Gh:return i*e*4/r.components*r.byteLength;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gc:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bu:case _u:return Math.max(i,16)*Math.max(e,8)/4;case xu:case yu:return Math.max(i,8)*Math.max(e,8)/2;case wu:case Mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Au:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Du:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ku:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case zu:case Bu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case K0:case Hu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vu:case Gu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g_(i){switch(i){case dr:case H0:return{byteLength:1,components:1};case ta:case V0:case wn:return{byteLength:2,components:1};case Oh:case zh:return{byteLength:2,components:4};case Zi:case kh:case zi:return{byteLength:4,components:1};case G0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function v_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return d?new OffscreenCanvas(I,A):na("canvas")}function v(I,A,Z){let le=1,V=Fe(I);if((V.width>Z||V.height>Z)&&(le=Z/Math.max(V.width,V.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let W=Math.floor(le*V.width),ge=Math.floor(le*V.height);h===void 0&&(h=m(W,ge));let ye=A?m(W,ge):h;return ye.width=W,ye.height=ge,ye.getContext("2d").drawImage(I,0,0,W,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+W+"x"+ge+")."),ye}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,A,Z,le,V=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let W=A;if(A===i.RED&&(Z===i.FLOAT&&(W=i.R32F),Z===i.HALF_FLOAT&&(W=i.R16F),Z===i.UNSIGNED_BYTE&&(W=i.R8)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(W=i.R8UI),Z===i.UNSIGNED_SHORT&&(W=i.R16UI),Z===i.UNSIGNED_INT&&(W=i.R32UI),Z===i.BYTE&&(W=i.R8I),Z===i.SHORT&&(W=i.R16I),Z===i.INT&&(W=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(W=i.RG32F),Z===i.HALF_FLOAT&&(W=i.RG16F),Z===i.UNSIGNED_BYTE&&(W=i.RG8)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(W=i.RG8UI),Z===i.UNSIGNED_SHORT&&(W=i.RG16UI),Z===i.UNSIGNED_INT&&(W=i.RG32UI),Z===i.BYTE&&(W=i.RG8I),Z===i.SHORT&&(W=i.RG16I),Z===i.INT&&(W=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(W=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(W=i.RGB16UI),Z===i.UNSIGNED_INT&&(W=i.RGB32UI),Z===i.BYTE&&(W=i.RGB8I),Z===i.SHORT&&(W=i.RGB16I),Z===i.INT&&(W=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),Z===i.UNSIGNED_INT&&(W=i.RGBA32UI),Z===i.BYTE&&(W=i.RGBA8I),Z===i.SHORT&&(W=i.RGBA16I),Z===i.INT&&(W=i.RGBA32I)),A===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),A===i.RGBA){let ge=V?Kc:Ot.getTransfer(le);Z===i.FLOAT&&(W=i.RGBA32F),Z===i.HALF_FLOAT&&(W=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(W=ge===Yt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function b(I,A){let Z;return I?A===null||A===Zi||A===uo?Z=i.DEPTH24_STENCIL8:A===zi?Z=i.DEPTH32F_STENCIL8:A===ta&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zi||A===uo?Z=i.DEPTH_COMPONENT24:A===zi?Z=i.DEPTH_COMPONENT32F:A===ta&&(Z=i.DEPTH_COMPONENT16),Z}function M(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ln&&I.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function E(I){let A=I.target;A.removeEventListener("dispose",E),R(A),A.isVideoTexture&&u.delete(A)}function S(I){let A=I.target;A.removeEventListener("dispose",S),_(A)}function R(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Z=I.source,le=f.get(Z);if(le){let V=le[A.__cacheKey];V.usedTimes--,V.usedTimes===0&&w(I),Object.keys(le).length===0&&f.delete(Z)}n.remove(I)}function w(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let Z=I.source,le=f.get(Z);delete le[A.__cacheKey],o.memory.textures--}function _(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let V=0;V<A.__webglFramebuffer[le].length;V++)i.deleteFramebuffer(A.__webglFramebuffer[le][V]);else i.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)i.deleteFramebuffer(A.__webglFramebuffer[le]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=I.textures;for(let le=0,V=Z.length;le<V;le++){let W=n.get(Z[le]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(Z[le])}n.remove(I)}let T=0;function F(){T=0}function L(){let I=T;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),T+=1,I}function O(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function P(I,A){let Z=n.get(I);if(I.isVideoTexture&&de(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){let le=I.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Z,I,A);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function z(I,A){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){X(Z,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function Q(I,A){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){X(Z,I,A);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function B(I,A){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Y(Z,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let j={[Wn]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[bs]:i.MIRRORED_REPEAT},q={[Ln]:i.NEAREST,[Nh]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},re={[ov]:i.NEVER,[fv]:i.ALWAYS,[av]:i.LESS,[Zc]:i.LEQUAL,[cv]:i.EQUAL,[hv]:i.GEQUAL,[lv]:i.GREATER,[uv]:i.NOTEQUAL};function Se(I,A){if(A.type===zi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===Ko||A.magFilter===Qs||A.magFilter===hn||A.minFilter===dn||A.minFilter===Ko||A.minFilter===Qs||A.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,q[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,q[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,re[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ln||A.minFilter!==Qs&&A.minFilter!==hn||A.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ne(I,A){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",E));let le=A.source,V=f.get(le);V===void 0&&(V={},f.set(le,V));let W=O(A);if(W!==I.__cacheKey){V[W]===void 0&&(V[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),V[W].usedTimes++;let ge=V[I.__cacheKey];ge!==void 0&&(V[I.__cacheKey].usedTimes--,ge.usedTimes===0&&w(A)),I.__cacheKey=W,I.__webglTexture=V[W].texture}return Z}function X(I,A,Z){let le=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(le=i.TEXTURE_3D);let V=Ne(I,A),W=A.source;t.bindTexture(le,I.__webglTexture,i.TEXTURE0+Z);let ge=n.get(W);if(W.version!==ge.__version||V===!0){t.activeTexture(i.TEXTURE0+Z);let ye=Ot.getPrimaries(Ot.workingColorSpace),J=A.colorSpace===Or?null:Ot.getPrimaries(A.colorSpace),Pe=A.colorSpace===Or||ye===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ie=v(A.image,!1,r.maxTextureSize);ie=ke(A,ie);let Ee=s.convert(A.format,A.colorSpace),Oe=s.convert(A.type),xe=x(A.internalFormat,Ee,Oe,A.colorSpace,A.isVideoTexture);Se(le,A);let Ue,et=A.mipmaps,He=A.isVideoTexture!==!0,qe=ge.__version===void 0||V===!0,H=W.dataReady,ve=M(A,ie);if(A.isDepthTexture)xe=b(A.format===ho,A.type),qe&&(He?t.texStorage2D(i.TEXTURE_2D,1,xe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,xe,ie.width,ie.height,0,Ee,Oe,null));else if(A.isDataTexture)if(et.length>0){He&&qe&&t.texStorage2D(i.TEXTURE_2D,ve,xe,et[0].width,et[0].height);for(let oe=0,be=et.length;oe<be;oe++)Ue=et[oe],He?H&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ue.width,Ue.height,Ee,Oe,Ue.data):t.texImage2D(i.TEXTURE_2D,oe,xe,Ue.width,Ue.height,0,Ee,Oe,Ue.data);A.generateMipmaps=!1}else He?(qe&&t.texStorage2D(i.TEXTURE_2D,ve,xe,ie.width,ie.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Ee,Oe,ie.data)):t.texImage2D(i.TEXTURE_2D,0,xe,ie.width,ie.height,0,Ee,Oe,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){He&&qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,xe,et[0].width,et[0].height,ie.depth);for(let oe=0,be=et.length;oe<be;oe++)if(Ue=et[oe],A.format!==bi)if(Ee!==null)if(He){if(H)if(A.layerUpdates.size>0){let je=p0(Ue.width,Ue.height,A.format,A.type);for(let Xe of A.layerUpdates){let dt=Ue.data.subarray(Xe*je/Ue.data.BYTES_PER_ELEMENT,(Xe+1)*je/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Xe,Ue.width,Ue.height,1,Ee,dt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ue.width,Ue.height,ie.depth,Ee,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,xe,Ue.width,Ue.height,ie.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ue.width,Ue.height,ie.depth,Ee,Oe,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,xe,Ue.width,Ue.height,ie.depth,0,Ee,Oe,Ue.data)}else{He&&qe&&t.texStorage2D(i.TEXTURE_2D,ve,xe,et[0].width,et[0].height);for(let oe=0,be=et.length;oe<be;oe++)Ue=et[oe],A.format!==bi?Ee!==null?He?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Ue.width,Ue.height,Ee,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,xe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?H&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ue.width,Ue.height,Ee,Oe,Ue.data):t.texImage2D(i.TEXTURE_2D,oe,xe,Ue.width,Ue.height,0,Ee,Oe,Ue.data)}else if(A.isDataArrayTexture)if(He){if(qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,xe,ie.width,ie.height,ie.depth),H)if(A.layerUpdates.size>0){let oe=p0(ie.width,ie.height,A.format,A.type);for(let be of A.layerUpdates){let je=ie.data.subarray(be*oe/ie.data.BYTES_PER_ELEMENT,(be+1)*oe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,ie.width,ie.height,1,Ee,Oe,je)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ee,Oe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ie.width,ie.height,ie.depth,0,Ee,Oe,ie.data);else if(A.isData3DTexture)He?(qe&&t.texStorage3D(i.TEXTURE_3D,ve,xe,ie.width,ie.height,ie.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ee,Oe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ie.width,ie.height,ie.depth,0,Ee,Oe,ie.data);else if(A.isFramebufferTexture){if(qe)if(He)t.texStorage2D(i.TEXTURE_2D,ve,xe,ie.width,ie.height);else{let oe=ie.width,be=ie.height;for(let je=0;je<ve;je++)t.texImage2D(i.TEXTURE_2D,je,xe,oe,be,0,Ee,Oe,null),oe>>=1,be>>=1}}else if(et.length>0){if(He&&qe){let oe=Fe(et[0]);t.texStorage2D(i.TEXTURE_2D,ve,xe,oe.width,oe.height)}for(let oe=0,be=et.length;oe<be;oe++)Ue=et[oe],He?H&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ee,Oe,Ue):t.texImage2D(i.TEXTURE_2D,oe,xe,Ee,Oe,Ue);A.generateMipmaps=!1}else if(He){if(qe){let oe=Fe(ie);t.texStorage2D(i.TEXTURE_2D,ve,xe,oe.width,oe.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Oe,ie)}else t.texImage2D(i.TEXTURE_2D,0,xe,Ee,Oe,ie);g(A)&&p(le),ge.__version=W.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Y(I,A,Z){if(A.image.length!==6)return;let le=Ne(I,A),V=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let W=n.get(V);if(V.version!==W.__version||le===!0){t.activeTexture(i.TEXTURE0+Z);let ge=Ot.getPrimaries(Ot.workingColorSpace),ye=A.colorSpace===Or?null:Ot.getPrimaries(A.colorSpace),J=A.colorSpace===Or||ge===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Pe=A.isCompressedTexture||A.image[0].isCompressedTexture,ie=A.image[0]&&A.image[0].isDataTexture,Ee=[];for(let be=0;be<6;be++)!Pe&&!ie?Ee[be]=v(A.image[be],!0,r.maxCubemapSize):Ee[be]=ie?A.image[be].image:A.image[be],Ee[be]=ke(A,Ee[be]);let Oe=Ee[0],xe=s.convert(A.format,A.colorSpace),Ue=s.convert(A.type),et=x(A.internalFormat,xe,Ue,A.colorSpace),He=A.isVideoTexture!==!0,qe=W.__version===void 0||le===!0,H=V.dataReady,ve=M(A,Oe);Se(i.TEXTURE_CUBE_MAP,A);let oe;if(Pe){He&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,et,Oe.width,Oe.height);for(let be=0;be<6;be++){oe=Ee[be].mipmaps;for(let je=0;je<oe.length;je++){let Xe=oe[je];A.format!==bi?xe!==null?He?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,0,0,Xe.width,Xe.height,xe,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,et,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,0,0,Xe.width,Xe.height,xe,Ue,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,et,Xe.width,Xe.height,0,xe,Ue,Xe.data)}}}else{if(oe=A.mipmaps,He&&qe){oe.length>0&&ve++;let be=Fe(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,et,be.width,be.height)}for(let be=0;be<6;be++)if(ie){He?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ee[be].width,Ee[be].height,xe,Ue,Ee[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,et,Ee[be].width,Ee[be].height,0,xe,Ue,Ee[be].data);for(let je=0;je<oe.length;je++){let dt=oe[je].image[be].image;He?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,0,0,dt.width,dt.height,xe,Ue,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,et,dt.width,dt.height,0,xe,Ue,dt.data)}}else{He?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,xe,Ue,Ee[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,et,xe,Ue,Ee[be]);for(let je=0;je<oe.length;je++){let Xe=oe[je];He?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,0,0,xe,Ue,Xe.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,et,xe,Ue,Xe.image[be])}}}g(A)&&p(i.TEXTURE_CUBE_MAP),W.__version=V.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function he(I,A,Z,le,V,W){let ge=s.convert(Z.format,Z.colorSpace),ye=s.convert(Z.type),J=x(Z.internalFormat,ge,ye,Z.colorSpace),Pe=n.get(A),ie=n.get(Z);if(ie.__renderTarget=A,!Pe.__hasExternalTextures){let Ee=Math.max(1,A.width>>W),Oe=Math.max(1,A.height>>W);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,W,J,Ee,Oe,A.depth,0,ge,ye,null):t.texImage2D(V,W,J,Ee,Oe,0,ge,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,V,ie.__webglTexture,0,ae(A)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,V,ie.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(I,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let le=A.depthTexture,V=le&&le.isDepthTexture?le.type:null,W=b(A.stencilBuffer,V),ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ae(A);Re(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,W,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,W,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,W,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,I)}else{let le=A.textures;for(let V=0;V<le.length;V++){let W=le[V],ge=s.convert(W.format,W.colorSpace),ye=s.convert(W.type),J=x(W.internalFormat,ge,ye,W.colorSpace),Pe=ae(A);Z&&Re(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,J,A.width,A.height):Re(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,J,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,J,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(A.depthTexture);le.__renderTarget=A,(!le.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let V=le.__webglTexture,W=ae(A);if(A.depthTexture.format===io)Re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(A.depthTexture.format===ho)Re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function ce(I){let A=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),le){let V=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,le.removeEventListener("dispose",V)};le.addEventListener("dispose",V),A.__depthDisposeCallback=V}A.__boundDepthTexture=le}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Me(A.__webglFramebuffer,I)}else if(Z){A.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[le]),A.__webglDepthbuffer[le]===void 0)A.__webglDepthbuffer[le]=i.createRenderbuffer(),se(A.__webglDepthbuffer[le],I,!1);else{let V=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=A.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,W)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),se(A.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,V)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,A,Z){let le=n.get(I);A!==void 0&&he(le.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ce(I)}function Ve(I){let A=I.texture,Z=n.get(I),le=n.get(A);I.addEventListener("dispose",S);let V=I.textures,W=I.isWebGLCubeRenderTarget===!0,ge=V.length>1;if(ge||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=A.version,o.memory.textures++),W){Z.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[ye]=[];for(let J=0;J<A.mipmaps.length;J++)Z.__webglFramebuffer[ye][J]=i.createFramebuffer()}else Z.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ye=0;ye<A.mipmaps.length;ye++)Z.__webglFramebuffer[ye]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ye=0,J=V.length;ye<J;ye++){let Pe=n.get(V[ye]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Re(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ye=0;ye<V.length;ye++){let J=V[ye];Z.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ye]);let Pe=s.convert(J.format,J.colorSpace),ie=s.convert(J.type),Ee=x(J.internalFormat,Pe,ie,J.colorSpace,I.isXRRenderTarget===!0),Oe=ae(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ee,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),se(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Se(i.TEXTURE_CUBE_MAP,A);for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)he(Z.__webglFramebuffer[ye][J],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,J);else he(Z.__webglFramebuffer[ye],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let ye=0,J=V.length;ye<J;ye++){let Pe=V[ye],ie=n.get(Pe);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Se(i.TEXTURE_2D,Pe),he(Z.__webglFramebuffer,I,Pe,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),g(Pe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,le.__webglTexture),Se(ye,A),A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)he(Z.__webglFramebuffer[J],I,A,i.COLOR_ATTACHMENT0,ye,J);else he(Z.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ye,0);g(A)&&p(ye),t.unbindTexture()}I.depthBuffer&&ce(I)}function $(I){let A=I.textures;for(let Z=0,le=A.length;Z<le;Z++){let V=A[Z];if(g(V)){let W=y(I),ge=n.get(V).__webglTexture;t.bindTexture(W,ge),p(W),t.unbindTexture()}}}let we=[],k=[];function me(I){if(I.samples>0){if(Re(I)===!1){let A=I.textures,Z=I.width,le=I.height,V=i.COLOR_BUFFER_BIT,W=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(I),ye=A.length>1;if(ye)for(let J=0;J<A.length;J++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let J=0;J<A.length;J++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[J]);let Pe=n.get(A[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,Z,le,0,0,Z,le,V,i.NEAREST),c===!0&&(we.length=0,k.length=0,we.push(i.COLOR_ATTACHMENT0+J),I.depthBuffer&&I.resolveDepthBuffer===!1&&(we.push(W),k.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let J=0;J<A.length;J++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,ge.__webglColorRenderbuffer[J]);let Pe=n.get(A[J]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ae(I){return Math.min(r.maxSamples,I.samples)}function Re(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function de(I){let A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function ke(I,A){let Z=I.colorSpace,le=I.format,V=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Un&&Z!==Or&&(Ot.getTransfer(Z)===Yt?(le!==bi||V!==dr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function Fe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=F,this.setTexture2D=P,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=B,this.rebindTextures=fe,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Re}function x_(i,e){function t(n,r=Or){let s,o=Ot.getTransfer(r);if(n===dr)return i.UNSIGNED_BYTE;if(n===Oh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===G0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===H0)return i.BYTE;if(n===V0)return i.SHORT;if(n===ta)return i.UNSIGNED_SHORT;if(n===kh)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===W0)return i.ALPHA;if(n===q0)return i.RGB;if(n===bi)return i.RGBA;if(n===X0)return i.LUMINANCE;if(n===j0)return i.LUMINANCE_ALPHA;if(n===io)return i.DEPTH_COMPONENT;if(n===ho)return i.DEPTH_STENCIL;if(n===Bh)return i.RED;if(n===Hh)return i.RED_INTEGER;if(n===Y0)return i.RG;if(n===Vh)return i.RG_INTEGER;if(n===Gh)return i.RGBA_INTEGER;if(n===pc||n===mc||n===gc||n===vc)if(o===Yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xu||n===bu||n===yu||n===_u)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_u)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wu||n===Mu||n===Eu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wu||n===Mu)return o===Yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Eu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Su||n===Tu||n===Au||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Fu||n===Uu||n===Nu||n===ku||n===Ou)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Su)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Au)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ru)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Iu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Du)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ku)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ou)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===zu||n===Bu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xc)return o===Yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===K0||n===Hu||n===Vu||n===Gu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===uo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ih=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},b_={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new mn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:y_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends Vr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=new rh,g=t.getContextAttributes(),p=null,y=null,x=[],b=[],M=new Te,E=null,S=new Xt;S.viewport=new yt;let R=new Xt;R.viewport=new yt;let w=[S,R],_=new ih,T=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Y=x[X];return Y===void 0&&(Y=new $o,x[X]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(X){let Y=x[X];return Y===void 0&&(Y=new $o,x[X]=Y),Y.getGripSpace()},this.getHand=function(X){let Y=x[X];return Y===void 0&&(Y=new $o,x[X]=Y),Y.getHandSpace()};function L(X){let Y=b.indexOf(X.inputSource);if(Y===-1)return;let he=x[Y];he!==void 0&&(he.update(X.inputSource,X.frame,l||o),he.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",P);for(let X=0;X<x.length;X++){let Y=b[X];Y!==null&&(b[X]=null,x[X].disconnect(Y))}T=null,F=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,r=null,y=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",O),r.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0){let Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new $t(d.framebufferWidth,d.framebufferHeight,{format:bi,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,he=null,se=null;g.depth&&(se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=g.stencil?ho:io,he=g.stencil?uo:Zi);let Me={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Me),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new $t(f.textureWidth,f.textureHeight,{format:bi,type:dr,depthTexture:new _s(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ne.setContext(r),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(X){for(let Y=0;Y<X.removed.length;Y++){let he=X.removed[Y],se=b.indexOf(he);se>=0&&(b[se]=null,x[se].disconnect(he))}for(let Y=0;Y<X.added.length;Y++){let he=X.added[Y],se=b.indexOf(he);if(se===-1){for(let ce=0;ce<x.length;ce++)if(ce>=b.length){b.push(he),se=ce;break}else if(b[ce]===null){b[ce]=he,se=ce;break}if(se===-1)break}let Me=x[se];Me&&Me.connect(he)}}let z=new N,Q=new N;function B(X,Y,he){z.setFromMatrixPosition(Y.matrixWorld),Q.setFromMatrixPosition(he.matrixWorld);let se=z.distanceTo(Q),Me=Y.projectionMatrix.elements,ce=he.projectionMatrix.elements,fe=Me[14]/(Me[10]-1),Ve=Me[14]/(Me[10]+1),$=(Me[9]+1)/Me[5],we=(Me[9]-1)/Me[5],k=(Me[8]-1)/Me[0],me=(ce[8]+1)/ce[0],ae=fe*k,Re=fe*me,de=se/(-k+me),ke=de*-k;if(Y.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ke),X.translateZ(de),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Me[10]===-1)X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Fe=fe+de,I=Ve+de,A=ae-ke,Z=Re+(se-ke),le=$*Ve/I*Fe,V=we*Ve/I*Fe;X.projectionMatrix.makePerspective(A,Z,le,V,Fe,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,Y){Y===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Y.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let Y=X.near,he=X.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(he=v.depthFar)),_.near=R.near=S.near=Y,_.far=R.far=S.far=he,(T!==_.near||F!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,F=_.far),S.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,_.layers.mask=S.layers.mask|R.layers.mask;let se=X.parent,Me=_.cameras;j(_,se);for(let ce=0;ce<Me.length;ce++)j(Me[ce],se);Me.length===2?B(_,S,R):_.projectionMatrix.copy(S.projectionMatrix),q(X,_,se)};function q(X,Y,he){he===null?X.matrix.copy(Y.matrixWorld):(X.matrix.copy(he.matrixWorld),X.matrix.invert(),X.matrix.multiply(Y.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=mo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let re=null;function Se(X,Y){if(u=Y.getViewerPose(l||o),m=Y,u!==null){let he=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let se=!1;he.length!==_.cameras.length&&(_.cameras.length=0,se=!0);for(let ce=0;ce<he.length;ce++){let fe=he[ce],Ve=null;if(d!==null)Ve=d.getViewport(fe);else{let we=h.getViewSubImage(f,fe);Ve=we.viewport,ce===0&&(e.setRenderTargetTextures(y,we.colorTexture,f.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(y))}let $=w[ce];$===void 0&&($=new Xt,$.layers.enable(ce),$.viewport=new yt,w[ce]=$),$.matrix.fromArray(fe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(fe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ce===0&&(_.matrix.copy($.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),se===!0&&_.cameras.push($)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")){let ce=h.getDepthInformation(he[0]);ce&&ce.isValid&&ce.texture&&v.init(e,ce,r.renderState)}}for(let he=0;he<x.length;he++){let se=b[he],Me=x[he];se!==null&&Me!==void 0&&Me.update(se,Y,l||o)}re&&re(X,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let Ne=new ep;Ne.setAnimationLoop(Se),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}},ms=new Bi,w_=new pt;function M_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Q0(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),x=y.envMap,b=y.envMapRotation;x&&(g.envMap.value=x,ms.copy(b),ms.x*=-1,ms.y*=-1,ms.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(ms)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function E_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function l(y,x){let b=r[y.id];b===void 0&&(m(y),b=u(y),r[y.id]=b,y.addEventListener("dispose",g));let M=x.program;n.updateUBOMapping(y,M);let E=e.render.frame;s[y.id]!==E&&(f(y),s[y.id]=E)}function u(y){let x=h();y.__bindingPointIndex=x;let b=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=r[y.id],b=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,S=b.length;E<S;E++){let R=Array.isArray(b[E])?b[E]:[b[E]];for(let w=0,_=R.length;w<_;w++){let T=R[w];if(d(T,E,w,M)===!0){let F=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],O=0;for(let P=0;P<L.length;P++){let z=L[P],Q=v(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+O,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,O),O+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,b,M){let E=y.value,S=x+"_"+b;if(M[S]===void 0)return typeof E=="number"||typeof E=="boolean"?M[S]=E:M[S]=E.clone(),!0;{let R=M[S];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return M[S]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(y){let x=y.uniforms,b=0,M=16;for(let S=0,R=x.length;S<R;S++){let w=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,T=w.length;_<T;_++){let F=w[_],L=Array.isArray(F.value)?F.value:[F.value];for(let O=0,P=L.length;O<P;O++){let z=L[O],Q=v(z),B=b%M,j=B%Q.boundary,q=B+j;b+=j,q!==0&&M-q<Q.storage&&(b+=M-q),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=Q.storage}}}let E=b%M;return E>0&&(b+=M-E),y.__size=b,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Mi=class{constructor(e={}){let{canvas:t=Cv(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=yi,this.toneMappingExposure=1;let b=this,M=!1,E=0,S=0,R=null,w=-1,_=null,T=new yt,F=new yt,L=null,O=new nt(0),P=0,z=t.width,Q=t.height,B=1,j=null,q=null,re=new yt(0,0,z,Q),Se=new yt(0,0,z,Q),Ne=!1,X=new ra,Y=!1,he=!1,se=new pt,Me=new pt,ce=new N,fe=new yt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function we(){return R===null?B:1}let k=n;function me(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),k===null){let G="webgl2";if(k=me(G,C),k===null)throw me(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ae,Re,de,ke,Fe,I,A,Z,le,V,W,ge,ye,J,Pe,ie,Ee,Oe,xe,Ue,et,He,qe,H;function ve(){ae=new Bb(k),ae.init(),He=new x_(k,ae),Re=new Fb(k,ae,e,He),de=new m_(k,ae),Re.reverseDepthBuffer&&f&&de.buffers.depth.setReversed(!0),ke=new Gb(k),Fe=new n_,I=new v_(k,ae,de,Fe,Re,He,ke),A=new Nb(b),Z=new zb(b),le=new Zv(k),qe=new Lb(k,le),V=new Hb(k,le,ke,qe),W=new qb(k,V,le,ke),xe=new Wb(k,Re,I),ie=new Ub(Fe),ge=new t_(b,A,Z,ae,Re,qe,ie),ye=new M_(b,Fe),J=new r_,Pe=new u_(ae),Oe=new Ib(b,A,Z,de,W,d,c),Ee=new d_(b,W,Re),H=new E_(k,ke,Re,de),Ue=new Db(k,ae,ke),et=new Vb(k,ae,ke),ke.programs=ge.programs,b.capabilities=Re,b.extensions=ae,b.properties=Fe,b.renderLists=J,b.shadowMap=Ee,b.state=de,b.info=ke}ve();let oe=new sh(b,k);this.xr=oe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(z,Q,!1))},this.getSize=function(C){return C.set(z,Q)},this.setSize=function(C,G,K=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,Q=G,t.width=Math.floor(C*B),t.height=Math.floor(G*B),K===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(z*B,Q*B).floor()},this.setDrawingBufferSize=function(C,G,K){z=C,Q=G,B=K,t.width=Math.floor(C*K),t.height=Math.floor(G*K),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,G,K,ee){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,G,K,ee),de.viewport(T.copy(re).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(Se)},this.setScissor=function(C,G,K,ee){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,G,K,ee),de.scissor(F.copy(Se).multiplyScalar(B).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(C){de.setScissorTest(Ne=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){q=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(C=!0,G=!0,K=!0){let ee=0;if(C){let D=!1;if(R!==null){let te=R.texture.format;D=te===Gh||te===Vh||te===Hh}if(D){let te=R.texture.type,Ae=te===dr||te===Zi||te===ta||te===uo||te===Oh||te===zh,Le=Oe.getClearColor(),Be=Oe.getClearAlpha(),Ze=Le.r,it=Le.g,$e=Le.b;Ae?(m[0]=Ze,m[1]=it,m[2]=$e,m[3]=Be,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=Ze,v[1]=it,v[2]=$e,v[3]=Be,k.clearBufferiv(k.COLOR,0,v))}else ee|=k.COLOR_BUFFER_BIT}G&&(ee|=k.DEPTH_BUFFER_BIT),K&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),J.dispose(),Pe.dispose(),Fe.dispose(),A.dispose(),Z.dispose(),W.dispose(),qe.dispose(),H.dispose(),ge.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",_e),oe.removeEventListener("sessionend",Ge),ne.stop()};function be(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=ke.autoReset,G=Ee.enabled,K=Ee.autoUpdate,ee=Ee.needsUpdate,D=Ee.type;ve(),ke.autoReset=C,Ee.enabled=G,Ee.autoUpdate=K,Ee.needsUpdate=ee,Ee.type=D}function Xe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dt(C){let G=C.target;G.removeEventListener("dispose",dt),bt(G)}function bt(C){At(C),Fe.remove(C)}function At(C){let G=Fe.get(C).programs;G!==void 0&&(G.forEach(function(K){ge.releaseProgram(K)}),C.isShaderMaterial&&ge.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,K,ee,D,te){G===null&&(G=Ve);let Ae=D.isMesh&&D.matrixWorld.determinant()<0,Le=ot(C,G,K,ee,D);de.setMaterial(ee,Ae);let Be=K.index,Ze=1;if(ee.wireframe===!0){if(Be=V.getWireframeAttribute(K),Be===void 0)return;Ze=2}let it=K.drawRange,$e=K.attributes.position,at=it.start*Ze,Qe=(it.start+it.count)*Ze;te!==null&&(at=Math.max(at,te.start*Ze),Qe=Math.min(Qe,(te.start+te.count)*Ze)),Be!==null?(at=Math.max(at,0),Qe=Math.min(Qe,Be.count)):$e!=null&&(at=Math.max(at,0),Qe=Math.min(Qe,$e.count));let xt=Qe-at;if(xt<0||xt===1/0)return;qe.setup(D,ee,Le,K,Be);let en,Bt=Ue;if(Be!==null&&(en=le.get(Be),Bt=et,Bt.setIndex(en)),D.isMesh)ee.wireframe===!0?(de.setLineWidth(ee.wireframeLinewidth*we()),Bt.setMode(k.LINES)):Bt.setMode(k.TRIANGLES);else if(D.isLine){let ht=ee.linewidth;ht===void 0&&(ht=1),de.setLineWidth(ht*we()),D.isLineSegments?Bt.setMode(k.LINES):D.isLineLoop?Bt.setMode(k.LINE_LOOP):Bt.setMode(k.LINE_STRIP)}else D.isPoints?Bt.setMode(k.POINTS):D.isSprite&&Bt.setMode(k.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Bt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Bt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let ht=D._multiDrawStarts,An=D._multiDrawCounts,Wt=D._multiDrawCount,ii=Be?le.get(Be).bytesPerElement:1,Cr=Fe.get(ee).currentProgram.getUniforms();for(let zn=0;zn<Wt;zn++)Cr.setValue(k,"_gl_DrawID",zn),Bt.render(ht[zn]/ii,An[zn])}else if(D.isInstancedMesh)Bt.renderInstances(at,xt,D.count);else if(K.isInstancedBufferGeometry){let ht=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,An=Math.min(K.instanceCount,ht);Bt.renderInstances(at,xt,An)}else Bt.render(at,xt)};function U(C,G,K){C.transparent===!0&&C.side===Ct&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,mt(C,G,K),C.side=Gn,C.needsUpdate=!0,mt(C,G,K),C.side=Ct):mt(C,G,K)}this.compile=function(C,G,K=null){K===null&&(K=C),p=Pe.get(K),p.init(G),x.push(p),K.traverseVisible(function(D){D.isLight&&D.layers.test(G.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),C!==K&&C.traverseVisible(function(D){D.isLight&&D.layers.test(G.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();let ee=new Set;return C.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let te=D.material;if(te)if(Array.isArray(te))for(let Ae=0;Ae<te.length;Ae++){let Le=te[Ae];U(Le,K,D),ee.add(Le)}else U(te,K,D),ee.add(te)}),x.pop(),p=null,ee},this.compileAsync=function(C,G,K=null){let ee=this.compile(C,G,K);return new Promise(D=>{function te(){if(ee.forEach(function(Ae){Fe.get(Ae).currentProgram.isReady()&&ee.delete(Ae)}),ee.size===0){D(C);return}setTimeout(te,10)}ae.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ue=null;function ze(C){ue&&ue(C)}function _e(){ne.stop()}function Ge(){ne.start()}let ne=new ep;ne.setAnimationLoop(ze),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(C){ue=C,oe.setAnimationLoop(C),C===null?ne.stop():ne.start()},oe.addEventListener("sessionstart",_e),oe.addEventListener("sessionend",Ge),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(G),G=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,G,R),p=Pe.get(C,x.length),p.init(G),x.push(p),Me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X.setFromProjectionMatrix(Me),he=this.localClippingEnabled,Y=ie.init(this.clippingPlanes,he),g=J.get(C,y.length),g.init(),y.push(g),oe.enabled===!0&&oe.isPresenting===!0){let te=b.xr.getDepthSensingMesh();te!==null&&pe(te,G,-1/0,b.sortObjects)}pe(C,G,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(j,q),$=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,$&&Oe.addToRenderList(g,C),this.info.render.frame++,Y===!0&&ie.beginShadows();let K=p.state.shadowsArray;Ee.render(K,C,G),Y===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=g.opaque,D=g.transmissive;if(p.setupLights(),G.isArrayCamera){let te=G.cameras;if(D.length>0)for(let Ae=0,Le=te.length;Ae<Le;Ae++){let Be=te[Ae];Ye(ee,D,C,Be)}$&&Oe.render(C);for(let Ae=0,Le=te.length;Ae<Le;Ae++){let Be=te[Ae];Ce(g,C,Be,Be.viewport)}}else D.length>0&&Ye(ee,D,C,G),$&&Oe.render(C),Ce(g,C,G);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(b,C,G),qe.resetDefaultState(),w=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],Y===!0&&ie.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function pe(C,G,K,ee){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){ee&&fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Me);let Ae=W.update(C),Le=C.material;Le.visible&&g.push(C,Ae,Le,K,fe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let Ae=W.update(C),Le=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),fe.copy(C.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),fe.copy(Ae.boundingSphere.center)),fe.applyMatrix4(C.matrixWorld).applyMatrix4(Me)),Array.isArray(Le)){let Be=Ae.groups;for(let Ze=0,it=Be.length;Ze<it;Ze++){let $e=Be[Ze],at=Le[$e.materialIndex];at&&at.visible&&g.push(C,Ae,at,K,fe.z,$e)}}else Le.visible&&g.push(C,Ae,Le,K,fe.z,null)}}let te=C.children;for(let Ae=0,Le=te.length;Ae<Le;Ae++)pe(te[Ae],G,K,ee)}function Ce(C,G,K,ee){let D=C.opaque,te=C.transmissive,Ae=C.transparent;p.setupLightsView(K),Y===!0&&ie.setGlobalState(b.clippingPlanes,K),ee&&de.viewport(T.copy(ee)),D.length>0&&De(D,G,K),te.length>0&&De(te,G,K),Ae.length>0&&De(Ae,G,K),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Ye(C,G,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new $t(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?wn:dr,minFilter:hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));let te=p.state.transmissionRenderTarget[ee.id],Ae=ee.viewport||T;te.setSize(Ae.z,Ae.w);let Le=b.getRenderTarget();b.setRenderTarget(te),b.getClearColor(O),P=b.getClearAlpha(),P<1&&b.setClearColor(16777215,.5),b.clear(),$&&Oe.render(K);let Be=b.toneMapping;b.toneMapping=yi;let Ze=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Y===!0&&ie.setGlobalState(b.clippingPlanes,ee),De(C,K,ee),I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te),ae.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let $e=0,at=G.length;$e<at;$e++){let Qe=G[$e],xt=Qe.object,en=Qe.geometry,Bt=Qe.material,ht=Qe.group;if(Bt.side===Ct&&xt.layers.test(ee.layers)){let An=Bt.side;Bt.side=on,Bt.needsUpdate=!0,tt(xt,K,ee,en,Bt,ht),Bt.side=An,Bt.needsUpdate=!0,it=!0}}it===!0&&(I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te))}b.setRenderTarget(Le),b.setClearColor(O,P),Ze!==void 0&&(ee.viewport=Ze),b.toneMapping=Be}function De(C,G,K){let ee=G.isScene===!0?G.overrideMaterial:null;for(let D=0,te=C.length;D<te;D++){let Ae=C[D],Le=Ae.object,Be=Ae.geometry,Ze=ee===null?Ae.material:ee,it=Ae.group;Le.layers.test(K.layers)&&tt(Le,G,K,Be,Ze,it)}}function tt(C,G,K,ee,D,te){C.onBeforeRender(b,G,K,ee,D,te),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),D.onBeforeRender(b,G,K,ee,C,te),D.transparent===!0&&D.side===Ct&&D.forceSinglePass===!1?(D.side=on,D.needsUpdate=!0,b.renderBufferDirect(K,G,ee,D,C,te),D.side=Gn,D.needsUpdate=!0,b.renderBufferDirect(K,G,ee,D,C,te),D.side=Ct):b.renderBufferDirect(K,G,ee,D,C,te),C.onAfterRender(b,G,K,ee,D,te)}function mt(C,G,K){G.isScene!==!0&&(G=Ve);let ee=Fe.get(C),D=p.state.lights,te=p.state.shadowsArray,Ae=D.state.version,Le=ge.getParameters(C,D.state,te,G,K),Be=ge.getProgramCacheKey(Le),Ze=ee.programs;ee.environment=C.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(C.isMeshStandardMaterial?Z:A).get(C.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",dt),Ze=new Map,ee.programs=Ze);let it=Ze.get(Be);if(it!==void 0){if(ee.currentProgram===it&&ee.lightsStateVersion===Ae)return st(C,Le),it}else Le.uniforms=ge.getUniforms(C),C.onBeforeCompile(Le,b),it=ge.acquireProgram(Le,Be),Ze.set(Be,it),ee.uniforms=Le.uniforms;let $e=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($e.clippingPlanes=ie.uniform),st(C,Le),ee.needsLights=Ke(C),ee.lightsStateVersion=Ae,ee.needsLights&&($e.ambientLightColor.value=D.state.ambient,$e.lightProbe.value=D.state.probe,$e.directionalLights.value=D.state.directional,$e.directionalLightShadows.value=D.state.directionalShadow,$e.spotLights.value=D.state.spot,$e.spotLightShadows.value=D.state.spotShadow,$e.rectAreaLights.value=D.state.rectArea,$e.ltc_1.value=D.state.rectAreaLTC1,$e.ltc_2.value=D.state.rectAreaLTC2,$e.pointLights.value=D.state.point,$e.pointLightShadows.value=D.state.pointShadow,$e.hemisphereLights.value=D.state.hemi,$e.directionalShadowMap.value=D.state.directionalShadowMap,$e.directionalShadowMatrix.value=D.state.directionalShadowMatrix,$e.spotShadowMap.value=D.state.spotShadowMap,$e.spotLightMatrix.value=D.state.spotLightMatrix,$e.spotLightMap.value=D.state.spotLightMap,$e.pointShadowMap.value=D.state.pointShadowMap,$e.pointShadowMatrix.value=D.state.pointShadowMatrix),ee.currentProgram=it,ee.uniformsList=null,it}function lt(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=oo.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function st(C,G){let K=Fe.get(C);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function ot(C,G,K,ee,D){G.isScene!==!0&&(G=Ve),I.resetTextureUnits();let te=G.fog,Ae=ee.isMeshStandardMaterial?G.environment:null,Le=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Un,Be=(ee.isMeshStandardMaterial?Z:A).get(ee.envMap||Ae),Ze=ee.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,it=!!K.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),$e=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,Qe=!!K.morphAttributes.color,xt=yi;ee.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(xt=b.toneMapping);let en=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Bt=en!==void 0?en.length:0,ht=Fe.get(ee),An=p.state.lights;if(Y===!0&&(he===!0||C!==_)){let Rn=C===_&&ee.id===w;ie.setState(ee,C,Rn)}let Wt=!1;ee.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==An.state.version||ht.outputColorSpace!==Le||D.isBatchedMesh&&ht.batching===!1||!D.isBatchedMesh&&ht.batching===!0||D.isBatchedMesh&&ht.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&ht.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&ht.instancing===!1||!D.isInstancedMesh&&ht.instancing===!0||D.isSkinnedMesh&&ht.skinning===!1||!D.isSkinnedMesh&&ht.skinning===!0||D.isInstancedMesh&&ht.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&ht.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&ht.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&ht.instancingMorph===!1&&D.morphTexture!==null||ht.envMap!==Be||ee.fog===!0&&ht.fog!==te||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==ie.numPlanes||ht.numIntersection!==ie.numIntersection)||ht.vertexAlphas!==Ze||ht.vertexTangents!==it||ht.morphTargets!==$e||ht.morphNormals!==at||ht.morphColors!==Qe||ht.toneMapping!==xt||ht.morphTargetsCount!==Bt)&&(Wt=!0):(Wt=!0,ht.__version=ee.version);let ii=ht.currentProgram;Wt===!0&&(ii=mt(ee,G,D));let Cr=!1,zn=!1,gi=!1,tn=ii.getUniforms(),ri=ht.uniforms;if(de.useProgram(ii.program)&&(Cr=!0,zn=!0,gi=!0),ee.id!==w&&(w=ee.id,zn=!0),Cr||_!==C){de.buffers.depth.getReversed()?(se.copy(C.projectionMatrix),Iv(se),Lv(se),tn.setValue(k,"projectionMatrix",se)):tn.setValue(k,"projectionMatrix",C.projectionMatrix),tn.setValue(k,"viewMatrix",C.matrixWorldInverse);let Bn=tn.map.cameraPosition;Bn!==void 0&&Bn.setValue(k,ce.setFromMatrixPosition(C.matrixWorld)),Re.logarithmicDepthBuffer&&tn.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&tn.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,zn=!0,gi=!0)}if(D.isSkinnedMesh){tn.setOptional(k,D,"bindMatrix"),tn.setOptional(k,D,"bindMatrixInverse");let Rn=D.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),tn.setValue(k,"boneTexture",Rn.boneTexture,I))}D.isBatchedMesh&&(tn.setOptional(k,D,"batchingTexture"),tn.setValue(k,"batchingTexture",D._matricesTexture,I),tn.setOptional(k,D,"batchingIdTexture"),tn.setValue(k,"batchingIdTexture",D._indirectTexture,I),tn.setOptional(k,D,"batchingColorTexture"),D._colorsTexture!==null&&tn.setValue(k,"batchingColorTexture",D._colorsTexture,I));let Pr=K.morphAttributes;if((Pr.position!==void 0||Pr.normal!==void 0||Pr.color!==void 0)&&xe.update(D,K,ii),(zn||ht.receiveShadow!==D.receiveShadow)&&(ht.receiveShadow=D.receiveShadow,tn.setValue(k,"receiveShadow",D.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(ri.envMap.value=Be,ri.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(ri.envMapIntensity.value=G.environmentIntensity),zn&&(tn.setValue(k,"toneMappingExposure",b.toneMappingExposure),ht.needsLights&&ut(ri,gi),te&&ee.fog===!0&&ye.refreshFogUniforms(ri,te),ye.refreshMaterialUniforms(ri,ee,B,Q,p.state.transmissionRenderTarget[C.id]),oo.upload(k,lt(ht),ri,I)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(oo.upload(k,lt(ht),ri,I),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&tn.setValue(k,"center",D.center),tn.setValue(k,"modelViewMatrix",D.modelViewMatrix),tn.setValue(k,"normalMatrix",D.normalMatrix),tn.setValue(k,"modelMatrix",D.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Rn=ee.uniformsGroups;for(let Bn=0,vi=Rn.length;Bn<vi;Bn++){let Ns=Rn[Bn];H.update(Ns,ii),H.bind(Ns,ii)}}return ii}function ut(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Ke(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,G,K){Fe.get(C.texture).__webglTexture=G,Fe.get(C.depthTexture).__webglTexture=K;let ee=Fe.get(C);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=K===void 0,ee.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){let K=Fe.get(C);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,K=0){R=C,E=G,S=K;let ee=!0,D=null,te=!1,Ae=!1;if(C){let Be=Fe.get(C);if(Be.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1;else if(Be.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Be.__hasExternalTextures)I.rebindTextures(C,Fe.get(C.texture).__webglTexture,Fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $e=C.depthTexture;if(Be.__boundDepthTexture!==$e){if($e!==null&&Fe.has($e)&&(C.width!==$e.image.width||C.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ae=!0);let it=Fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(it[G])?D=it[G][K]:D=it[G],te=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?D=Fe.get(C).__webglMultisampledFramebuffer:Array.isArray(it)?D=it[K]:D=it,T.copy(C.viewport),F.copy(C.scissor),L=C.scissorTest}else T.copy(re).multiplyScalar(B).floor(),F.copy(Se).multiplyScalar(B).floor(),L=Ne;if(de.bindFramebuffer(k.FRAMEBUFFER,D)&&ee&&de.drawBuffers(C,D),de.viewport(T),de.scissor(F),de.setScissorTest(L),te){let Be=Fe.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,Be.__webglTexture,K)}else if(Ae){let Be=Fe.get(C.texture),Ze=G||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.__webglTexture,K||0,Ze)}w=-1},this.readRenderTargetPixels=function(C,G,K,ee,D,te,Ae){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){de.bindFramebuffer(k.FRAMEBUFFER,Le);try{let Be=C.texture,Ze=Be.format,it=Be.type;if(!Re.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-ee&&K>=0&&K<=C.height-D&&k.readPixels(G,K,ee,D,He.convert(Ze),He.convert(it),te)}finally{let Be=R!==null?Fe.get(R).__webglFramebuffer:null;de.bindFramebuffer(k.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,G,K,ee,D,te,Ae){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){let Be=C.texture,Ze=Be.format,it=Be.type;if(!Re.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-ee&&K>=0&&K<=C.height-D){de.bindFramebuffer(k.FRAMEBUFFER,Le);let $e=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,$e),k.bufferData(k.PIXEL_PACK_BUFFER,te.byteLength,k.STREAM_READ),k.readPixels(G,K,ee,D,He.convert(Ze),He.convert(it),0);let at=R!==null?Fe.get(R).__webglFramebuffer:null;de.bindFramebuffer(k.FRAMEBUFFER,at);let Qe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Pv(k,Qe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,$e),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,te),k.deleteBuffer($e),k.deleteSync(Qe),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,K=0){C.isTexture!==!0&&(jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);let ee=Math.pow(2,-K),D=Math.floor(C.image.width*ee),te=Math.floor(C.image.height*ee),Ae=G!==null?G.x:0,Le=G!==null?G.y:0;I.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Ae,Le,D,te),de.unbindTexture()},this.copyTextureToTexture=function(C,G,K=null,ee=null,D=0){C.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,C=arguments[1],G=arguments[2],D=arguments[3]||0,K=null);let te,Ae,Le,Be,Ze,it,$e,at,Qe,xt=C.isCompressedTexture?C.mipmaps[D]:C.image;K!==null?(te=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,Be=K.min.x,Ze=K.min.y,it=K.isBox3?K.min.z:0):(te=xt.width,Ae=xt.height,Le=xt.depth||1,Be=0,Ze=0,it=0),ee!==null?($e=ee.x,at=ee.y,Qe=ee.z):($e=0,at=0,Qe=0);let en=He.convert(G.format),Bt=He.convert(G.type),ht;G.isData3DTexture?(I.setTexture3D(G,0),ht=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),ht=k.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),ht=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let An=k.getParameter(k.UNPACK_ROW_LENGTH),Wt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ii=k.getParameter(k.UNPACK_SKIP_PIXELS),Cr=k.getParameter(k.UNPACK_SKIP_ROWS),zn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,xt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Be),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ze),k.pixelStorei(k.UNPACK_SKIP_IMAGES,it);let gi=C.isDataArrayTexture||C.isData3DTexture,tn=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ri=Fe.get(C),Pr=Fe.get(G),Rn=Fe.get(ri.__renderTarget),Bn=Fe.get(Pr.__renderTarget);de.bindFramebuffer(k.READ_FRAMEBUFFER,Rn.__webglFramebuffer),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let vi=0;vi<Le;vi++)gi&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(C).__webglTexture,D,it+vi),C.isDepthTexture?(tn&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(G).__webglTexture,D,Qe+vi),k.blitFramebuffer(Be,Ze,te,Ae,$e,at,te,Ae,k.DEPTH_BUFFER_BIT,k.NEAREST)):tn?k.copyTexSubImage3D(ht,D,$e,at,Qe+vi,Be,Ze,te,Ae):k.copyTexSubImage2D(ht,D,$e,at,Qe+vi,Be,Ze,te,Ae);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else tn?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(ht,D,$e,at,Qe,te,Ae,Le,en,Bt,xt.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(ht,D,$e,at,Qe,te,Ae,Le,en,xt.data):k.texSubImage3D(ht,D,$e,at,Qe,te,Ae,Le,en,Bt,xt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,D,$e,at,te,Ae,en,Bt,xt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,D,$e,at,xt.width,xt.height,en,xt.data):k.texSubImage2D(k.TEXTURE_2D,D,$e,at,te,Ae,en,Bt,xt);k.pixelStorei(k.UNPACK_ROW_LENGTH,An),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Wt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ii),k.pixelStorei(k.UNPACK_SKIP_ROWS,Cr),k.pixelStorei(k.UNPACK_SKIP_IMAGES,zn),D===0&&G.generateMipmaps&&k.generateMipmap(ht),de.unbindTexture()},this.copyTextureToTexture3D=function(C,G,K=null,ee=null,D=0){return C.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,ee=arguments[1]||null,C=arguments[2],G=arguments[3],D=arguments[4]||0),jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,K,ee,D)},this.initRenderTarget=function(C){Fe.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),de.unbindTexture()},this.resetState=function(){E=0,S=0,R=null,de.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var sn=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wu,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new N,aa=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var m0=new N,g0=new yt,v0=new yt,S_=new N,x0=new pt,tc=new N,eu=new li,b0=new pt,tu=new ys,Tc=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xd,this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tc),this.boundingBox.expandByPoint(tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tc),this.boundingSphere.expandByPoint(tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eu.copy(this.boundingSphere),eu.applyMatrix4(r),e.ray.intersectsSphere(eu)!==!1&&(b0.copy(r).invert(),tu.copy(e.ray).applyMatrix4(b0),!(this.boundingBox!==null&&tu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nv?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;g0.fromBufferAttribute(r.attributes.skinIndex,e),v0.fromBufferAttribute(r.attributes.skinWeight,e),m0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=v0.getComponent(s);if(o!==0){let a=g0.getComponent(s);x0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(S_.copy(m0).applyMatrix4(x0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ca=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends mn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Ln,u=Ln,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},y0=new pt,T_=new pt,Ac=class i{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:T_;y0.multiplyMatrices(a,t[s]),y0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $i(t,e,e,bi,zi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ca),this.bones.push(o),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ji=class extends qt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new pt,_0=new pt,nc=[],w0=new gn,A_=new pt,Go=new We,Wo=new li,Gr=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,A_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),w0.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(w0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Wo.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Js),_0.multiplyMatrices(n,Js),Go.matrixWorld=_0,Go.raycast(e,nc);for(let o=0,a=nc.length;o<a;o++){let c=nc[o];c.instanceId=s,c.object=this,t.push(c)}nc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(r*this.count),r,this.count,Bh,zi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ws=class extends $n{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rc=new N,Cc=new N,M0=new pt,qo=new ys,ic=new li,nu=new N,E0=new N,vo=class extends an{constructor(e=new Pt,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Rc.fromBufferAttribute(t,r-1),Cc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),ic.radius+=s,e.ray.intersectsSphere(ic)===!1)return;M0.copy(r).invert(),qo.copy(e.ray).applyMatrix4(M0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=u.getX(v),y=u.getX(v+1),x=rc(this,e,qo,c,p,y);x&&t.push(x)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),p=rc(this,e,qo,c,v,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=rc(this,e,qo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=rc(this,e,qo,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function rc(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Rc.fromBufferAttribute(o,r),Cc.fromBufferAttribute(o,s),t.distanceSqToSegment(Rc,Cc,nu,E0)>n)return;nu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nu);if(!(c<e.near||c>e.far))return{distance:c,point:E0.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var S0=new N,T0=new N,Ms=class extends vo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)S0.fromBufferAttribute(t,r),T0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+S0.distanceTo(T0);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pc=class extends vo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Es=class extends $n{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},A0=new pt,oh=new ys,sc=new li,oc=new N,Hi=class extends an{constructor(e=new Pt,t=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(r),sc.radius+=s,e.ray.intersectsSphere(sc)===!1)return;A0.copy(r).invert(),oh.copy(e.ray).applyMatrix4(A0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);oc.fromBufferAttribute(h,g),R0(oc,g,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)oc.fromBufferAttribute(h,m),R0(oc,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function R0(i,e,t,n,r,s,o){let a=oh.distanceSqToPoint(i);if(a<t){let c=new N;oh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ui=class extends mn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Te:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,r=[],s=[],o=[],a=new N,c=new pt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new N)}s[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(bn(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(bn(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},la=class extends Ei{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Te){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ah=class extends la{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ac=new N,iu=new Kh,ru=new Kh,su=new Kh,pr=class extends Ei{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new N){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ac.subVectors(r[0],r[1]).add(r[0]),l=ac);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ac.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ac),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),iu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),ru.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),su.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ru.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),su.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(iu.calc(c),ru.calc(c),su.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function C0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function R_(i,e){let t=1-i;return t*t*e}function C_(i,e){return 2*(1-i)*i*e}function P_(i,e){return i*i*e}function Jo(i,e,t,n){return R_(i,e)+C_(i,t)+P_(i,n)}function I_(i,e){let t=1-i;return t*t*t*e}function L_(i,e){let t=1-i;return 3*t*t*i*e}function D_(i,e){return 3*(1-i)*i*i*e}function F_(i,e){return i*i*i*e}function Qo(i,e,t,n,r){return I_(i,e)+L_(i,t)+D_(i,n)+F_(i,r)}var Ic=class extends Ei{constructor(e=new Te,t=new Te,n=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Te){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qo(e,r.x,s.x,o.x,a.x),Qo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ch=class extends Ei{constructor(e=new N,t=new N,n=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new N){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qo(e,r.x,s.x,o.x,a.x),Qo(e,r.y,s.y,o.y,a.y),Qo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends Ei{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lh=class extends Ei{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dc=class extends Ei{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Jo(e,r.x,s.x,o.x),Jo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends Ei{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Jo(e,r.x,s.x,o.x),Jo(e,r.y,s.y,o.y),Jo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(C0(a,c.x,l.x,u.x,h.x),C0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},hh=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:pr,CubicBezierCurve:Ic,CubicBezierCurve3:ch,EllipseCurve:la,LineCurve:Lc,LineCurve3:lh,QuadraticBezierCurve:Dc,QuadraticBezierCurve3:uh,SplineCurve:Fc}),fh=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new hh[r.type]().fromJSON(r))}return this}},Ss=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lc(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Dc(this.currentPoint.clone(),new Te(e,t),new Te(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ic(this.currentPoint.clone(),new Te(e,t),new Te(n,r),new Te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new la(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dh=class i extends Pt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=bn(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new N,f=new Te,d=new N,m=new N,v=new N,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=t;y++){let x=n+y*u*r,b=Math.sin(x),M=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*b,h.y=e[E].y,h.z=e[E].x*M,o.push(h.x,h.y,h.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let S=c[3*E+0]*b,R=c[3*E+1],w=c[3*E+0]*M;l.push(S,R,w)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,M=b,E=b+e.length,S=b+e.length+1,R=b+1;s.push(M,E,R),s.push(S,R,E)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Uc=class i extends dh{constructor(e=1,t=1,n=4,r=8){let s=new Ss;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Nc=class i extends Pt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new N,u=new Te;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xo=class i extends Pt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function y(){let b=new N,M=new N,E=0,S=(t-e)/n;for(let R=0;R<=s;R++){let w=[],_=R/s,T=_*(t-e)+e;for(let F=0;F<=r;F++){let L=F/r,O=L*c+a,P=Math.sin(O),z=Math.cos(O);M.x=T*P,M.y=-_*n+g,M.z=T*z,h.push(M.x,M.y,M.z),b.set(P,S,z).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-_),w.push(m++)}v.push(w)}for(let R=0;R<r;R++)for(let w=0;w<s;w++){let _=v[w][R],T=v[w+1][R],F=v[w+1][R+1],L=v[w][R+1];(e>0||w!==0)&&(u.push(_,T,L),E+=3),(t>0||w!==s-1)&&(u.push(T,F,L),E+=3)}l.addGroup(p,E,0),p+=E}function x(b){let M=m,E=new Te,S=new N,R=0,w=b===!0?e:t,_=b===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let T=m;for(let F=0;F<=r;F++){let O=F/r*c+a,P=Math.cos(O),z=Math.sin(O);S.x=w*z,S.y=g*_,S.z=w*P,h.push(S.x,S.y,S.z),f.push(0,_,0),E.x=P*.5+.5,E.y=z*.5*_+.5,d.push(E.x,E.y),m++}for(let F=0;F<r;F++){let L=M+F,O=T+F;b===!0?u.push(O,O+1,L):u.push(O+1,O,L),R+=3}l.addGroup(p,R,b===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var cc=new N,lc=new N,ou=new N,uc=new zr,ua=class extends Pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(ro*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=uc;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),uc.getNormal(ou),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let x=(y+1)%3,b=h[y],M=h[x],E=uc[u[y]],S=uc[u[x]],R=`${b}_${M}`,w=`${M}_${b}`;w in f&&f[w]?(ou.dot(f[w].normal)<=s&&(d.push(E.x,E.y,E.z),d.push(S.x,S.y,S.z)),f[w]=null):R in f||(f[R]={index0:l[y],index1:l[x],normal:ou.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];cc.fromBufferAttribute(a,v),lc.fromBufferAttribute(a,g),d.push(cc.x,cc.y,cc.z),d.push(lc.x,lc.y,lc.z)}this.setAttribute("position",new gt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wr=class extends Ss{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ss().fromJSON(r))}return this}},U_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=sp(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,d;if(n&&(s=B_(i,e,s,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let m=t;m<r;m+=t)h=i[m],f=i[m+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return ha(s,o,t,a,c,d,0),o}};function sp(i,e,t,n,r){let s,o;if(r===$_(i,e,t,n)>0)for(s=e;s<t;s+=n)o=P0(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=P0(s,i[s],i[s+1],o);return o&&Jc(o,o.next)&&(da(o),o=o.next),o}function Ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jc(t,t.next)||un(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ha(i,e,t,n,r,s,o){if(!i)return;!o&&s&&q_(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?k_(i,n,r,s):N_(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),da(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=O_(Ts(i),e,t),ha(i,e,t,n,r,s,2)):o===2&&z_(i,e,t,n,r,s):ha(Ts(i),e,t,n,r,s,1);break}}}function N_(i){let e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&to(r,a,s,c,o,l,m.x,m.y)&&un(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function k_(i,e,t,n){let r=i.prev,s=i,o=i.next;if(un(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,g=u>h?u>f?u:f:h>f?h:f,p=ph(d,m,e,t,n),y=ph(v,g,e,t,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=p&&b&&b.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&to(a,u,c,h,l,f,x.x,x.y)&&un(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&to(a,u,c,h,l,f,b.x,b.y)&&un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&to(a,u,c,h,l,f,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&to(a,u,c,h,l,f,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function O_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Jc(r,s)&&op(r,n,n.next,s)&&fa(r,s)&&fa(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),da(n),da(n.next),n=i=s),n=n.next}while(n!==i);return Ts(n)}function z_(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y_(o,a)){let c=ap(o,a);o=Ts(o,o.next),c=Ts(c,c.next),ha(o,e,t,n,r,s,0),ha(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function B_(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=sp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(j_(l));for(r.sort(H_),s=0;s<r.length;s++)t=V_(r[s],t);return t}function H_(i,e){return i.x-e.x}function V_(i,e){let t=G_(i,e);if(!t)return e;let n=ap(t,i);return Ts(n,n.next),Ts(t,t.next)}function G_(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&to(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),fa(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&W_(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function W_(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function q_(i,e,t,n){let r=i;do r.z===0&&(r.z=ph(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,X_(r)}function X_(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function ph(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function j_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function to(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Y_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!K_(i,e)&&(fa(i,e)&&fa(e,i)&&Z_(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||Jc(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jc(i,e){return i.x===e.x&&i.y===e.y}function op(i,e,t,n){let r=fc(un(i,e,t)),s=fc(un(i,e,n)),o=fc(un(t,n,i)),a=fc(un(t,n,e));return!!(r!==s&&o!==a||r===0&&hc(i,t,e)||s===0&&hc(i,n,e)||o===0&&hc(t,i,n)||a===0&&hc(t,e,n))}function hc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fc(i){return i>0?1:i<0?-1:0}function K_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&op(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fa(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function Z_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ap(i,e){let t=new mh(i.i,i.x,i.y),n=new mh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function P0(i,e,t,n){let r=new mh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $_(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Hr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];I0(e),L0(n,e);let o=e.length;t.forEach(I0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,L0(n,t[c]);let a=U_.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function I0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function L0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var kc=class i extends Pt{constructor(e=new Wr([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:J_,x,b=!1,M,E,S,R;p&&(x=p.getSpacedPoints(u),b=!0,f=!1,M=p.computeFrenetFrames(u,!1),E=new N,S=new N,R=new N),f||(g=0,d=0,m=0,v=0);let w=a.extractPoints(l),_=w.shape,T=w.holes;if(!Hr.isClockWise(_)){_=_.reverse();for(let $=0,we=T.length;$<we;$++){let k=T[$];Hr.isClockWise(k)&&(T[$]=k.reverse())}}let L=Hr.triangulateShape(_,T),O=_;for(let $=0,we=T.length;$<we;$++){let k=T[$];_=_.concat(k)}function P($,we,k){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(we,k)}let z=_.length,Q=L.length;function B($,we,k){let me,ae,Re,de=$.x-we.x,ke=$.y-we.y,Fe=k.x-$.x,I=k.y-$.y,A=de*de+ke*ke,Z=de*I-ke*Fe;if(Math.abs(Z)>Number.EPSILON){let le=Math.sqrt(A),V=Math.sqrt(Fe*Fe+I*I),W=we.x-ke/le,ge=we.y+de/le,ye=k.x-I/V,J=k.y+Fe/V,Pe=((ye-W)*I-(J-ge)*Fe)/(de*I-ke*Fe);me=W+de*Pe-$.x,ae=ge+ke*Pe-$.y;let ie=me*me+ae*ae;if(ie<=2)return new Te(me,ae);Re=Math.sqrt(ie/2)}else{let le=!1;de>Number.EPSILON?Fe>Number.EPSILON&&(le=!0):de<-Number.EPSILON?Fe<-Number.EPSILON&&(le=!0):Math.sign(ke)===Math.sign(I)&&(le=!0),le?(me=-ke,ae=de,Re=Math.sqrt(A)):(me=de,ae=ke,Re=Math.sqrt(A/2))}return new Te(me/Re,ae/Re)}let j=[];for(let $=0,we=O.length,k=we-1,me=$+1;$<we;$++,k++,me++)k===we&&(k=0),me===we&&(me=0),j[$]=B(O[$],O[k],O[me]);let q=[],re,Se=j.concat();for(let $=0,we=T.length;$<we;$++){let k=T[$];re=[];for(let me=0,ae=k.length,Re=ae-1,de=me+1;me<ae;me++,Re++,de++)Re===ae&&(Re=0),de===ae&&(de=0),re[me]=B(k[me],k[Re],k[de]);q.push(re),Se=Se.concat(re)}for(let $=0;$<g;$++){let we=$/g,k=d*Math.cos(we*Math.PI/2),me=m*Math.sin(we*Math.PI/2)+v;for(let ae=0,Re=O.length;ae<Re;ae++){let de=P(O[ae],j[ae],me);se(de.x,de.y,-k)}for(let ae=0,Re=T.length;ae<Re;ae++){let de=T[ae];re=q[ae];for(let ke=0,Fe=de.length;ke<Fe;ke++){let I=P(de[ke],re[ke],me);se(I.x,I.y,-k)}}}let Ne=m+v;for(let $=0;$<z;$++){let we=f?P(_[$],Se[$],Ne):_[$];b?(S.copy(M.normals[0]).multiplyScalar(we.x),E.copy(M.binormals[0]).multiplyScalar(we.y),R.copy(x[0]).add(S).add(E),se(R.x,R.y,R.z)):se(we.x,we.y,0)}for(let $=1;$<=u;$++)for(let we=0;we<z;we++){let k=f?P(_[we],Se[we],Ne):_[we];b?(S.copy(M.normals[$]).multiplyScalar(k.x),E.copy(M.binormals[$]).multiplyScalar(k.y),R.copy(x[$]).add(S).add(E),se(R.x,R.y,R.z)):se(k.x,k.y,h/u*$)}for(let $=g-1;$>=0;$--){let we=$/g,k=d*Math.cos(we*Math.PI/2),me=m*Math.sin(we*Math.PI/2)+v;for(let ae=0,Re=O.length;ae<Re;ae++){let de=P(O[ae],j[ae],me);se(de.x,de.y,h+k)}for(let ae=0,Re=T.length;ae<Re;ae++){let de=T[ae];re=q[ae];for(let ke=0,Fe=de.length;ke<Fe;ke++){let I=P(de[ke],re[ke],me);b?se(I.x,I.y+x[u-1].y,x[u-1].x+k):se(I.x,I.y,h+k)}}}X(),Y();function X(){let $=r.length/3;if(f){let we=0,k=z*we;for(let me=0;me<Q;me++){let ae=L[me];Me(ae[2]+k,ae[1]+k,ae[0]+k)}we=u+g*2,k=z*we;for(let me=0;me<Q;me++){let ae=L[me];Me(ae[0]+k,ae[1]+k,ae[2]+k)}}else{for(let we=0;we<Q;we++){let k=L[we];Me(k[2],k[1],k[0])}for(let we=0;we<Q;we++){let k=L[we];Me(k[0]+z*u,k[1]+z*u,k[2]+z*u)}}n.addGroup($,r.length/3-$,0)}function Y(){let $=r.length/3,we=0;he(O,we),we+=O.length;for(let k=0,me=T.length;k<me;k++){let ae=T[k];he(ae,we),we+=ae.length}n.addGroup($,r.length/3-$,1)}function he($,we){let k=$.length;for(;--k>=0;){let me=k,ae=k-1;ae<0&&(ae=$.length-1);for(let Re=0,de=u+g*2;Re<de;Re++){let ke=z*Re,Fe=z*(Re+1),I=we+me+ke,A=we+ae+ke,Z=we+ae+Fe,le=we+me+Fe;ce(I,A,Z,le)}}}function se($,we,k){c.push($),c.push(we),c.push(k)}function Me($,we,k){fe($),fe(we),fe(k);let me=r.length/3,ae=y.generateTopUV(n,r,me-3,me-2,me-1);Ve(ae[0]),Ve(ae[1]),Ve(ae[2])}function ce($,we,k,me){fe($),fe(we),fe(me),fe(we),fe(k),fe(me);let ae=r.length/3,Re=y.generateSideWallUV(n,r,ae-6,ae-3,ae-2,ae-1);Ve(Re[0]),Ve(Re[1]),Ve(Re[3]),Ve(Re[1]),Ve(Re[2]),Ve(Re[3])}function fe($){r.push(c[$*3+0]),r.push(c[$*3+1]),r.push(c[$*3+2])}function Ve($){s.push($.x),s.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Q_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new hh[r.type]().fromJSON(r)),new i(n,e.options)}},J_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Te(s,o),new Te(a,c),new Te(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Te(o,1-c),new Te(l,1-h),new Te(f,1-m),new Te(v,1-p)]:[new Te(a,1-c),new Te(u,1-h),new Te(d,1-m),new Te(g,1-p)]}};function Q_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bo=class i extends Pt{constructor(e=new Wr([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(s,3)),this.setAttribute("uv",new gt(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;Hr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Hr.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=Hr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){let y=v[g],x=y[0]+h,b=y[1]+h,M=y[2]+h;n.push(x,b,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ew(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function ew(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var qr=class i extends Pt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],x=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let E=M/t;h.x=-e*Math.cos(r+E*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+E*s)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(E+b,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=u[p][y+1],b=u[p][y],M=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&d.push(x,b,E),(p!==n-1||c<Math.PI)&&d.push(b,M,E)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var As=class i extends Pt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,y=(r+1)*d+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Fn=class extends $n{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hi=class extends Fn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var pa=class extends $n{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function dc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tw(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nw(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function D0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function cp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Xr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gh=class extends Xr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bd,endingEnd:bd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case yd:s=e,a=2*t-n;break;case _d:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yd:o=e,c=2*n-t;break;case _d:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,b=d*g-d*v;for(let M=0;M!==a;++M)s[M]=p*o[u+M]+y*o[l+M]+x*o[c+M]+b*o[h+M];return s}},vh=class extends Xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},xh=class extends Xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dc(t,this.TimeBufferType),this.values=dc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dc(e.times,Array),values:dc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case Al:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return Al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&tw(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Al,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=po;var jr=class extends Si{constructor(e,t,n){super(e,t,n)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=fo;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Si{};Oc.prototype.ValueTypeName="color";var mr=class extends Si{};mr.prototype.ValueTypeName="number";var bh=class extends Xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Zn.slerpFlat(s,0,o,l-a,o,l,c);return s}},gr=class extends Si{InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends Si{constructor(e,t,n){super(e,t,n)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=fo;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Si{};vr.prototype.ValueTypeName="vector";var zc=class{constructor(e="",t=-1,n=[],r=iv){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=_i(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(rw(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Si.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=nw(c);c=D0(c,1,u),l=D0(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new mr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,v){if(d.length!==0){let g=[],p=[];cp(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let x=f[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}r.push(new mr(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(vr,d+".position",f,"pos",r),n(gr,d+".quaternion",f,"rot",r),n(vr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function iw(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mr;case"vector":case"vector2":case"vector3":case"vector4":return vr;case"color":return Oc;case"quaternion":return gr;case"bool":case"boolean":return jr;case"string":return Yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rw(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=iw(i.type);if(i.times===void 0){let t=[],n=[];cp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Br={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yh=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},sw=new yh,xr=class{constructor(e){this.manager=e!==void 0?e:sw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr={},_h=class extends Error{constructor(e,t){super(e),this.response=t}},ma=class extends xr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Br.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(lr[e]!==void 0){lr[e].push({onLoad:t,onProgress:n,onError:r});return}lr[e]=[],lr[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=lr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){y();function y(){h.read().then(({done:x,value:b})=>{if(x)p.close();else{v+=b.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let E=0,S=u.length;E<S;E++){let R=u[E];R.onProgress&&R.onProgress(M)}p.enqueue(b),y()}},x=>{p.error(x)})}}});return new Response(g)}else throw new _h(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Br.add(e,l);let u=lr[e];delete lr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=lr[e];if(u===void 0)throw this.manager.itemError(e),l;delete lr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var wh=class extends xr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Br.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=na("img");function c(){u(),Br.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Bc=class extends xr{constructor(e){super(e)}load(e,t,n,r){let s=new mn,o=new wh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},yo=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kr=class extends yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},au=new pt,F0=new N,U0=new N,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;F0.setFromMatrixPosition(e.matrixWorld),t.position.copy(F0),U0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U0),t.updateMatrixWorld(),au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(au),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mh=class extends ga{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=mo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Hc=class extends yo{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},N0=new pt,Xo=new N,cu=new N,Eh=class extends ga{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xo),cu.copy(n.position),cu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cu),n.updateMatrixWorld(),r.makeTranslation(-Xo.x,-Xo.y,-Xo.z),N0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(N0)}},Ti=class extends yo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Sh=class extends ga{constructor(){super(new Jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Vc=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Gc=class extends xr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Br.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Br.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Br.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Br.add(e,c),s.manager.itemStart(e)}};var Wc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=k0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=k0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function k0(){return performance.now()}var Zh="\\[\\]\\.:\\/",ow=new RegExp("["+Zh+"]","g"),$h="[^"+Zh+"]",aw="[^"+Zh.replace("\\.","")+"]",cw=/((?:WC+[\/:])*)/.source.replace("WC",$h),lw=/(WCOD+)?/.source.replace("WCOD",aw),uw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),hw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),fw=new RegExp("^"+cw+lw+uw+hw+"$"),dw=["material","materials","bones","map"],Th=class{constructor(e,t,n){let r=n||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ow,"")}static parseTrackName(e){let t=fw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);dw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Th;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GM=new Float32Array(1);var O0=new pt,qc=class{constructor(e,t,n=0,r=1/0){this.ray=new ys(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return O0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(O0),this}intersectObject(e,t=!0,n=[]){return Ah(e,this,n,t),n.sort(z0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ah(e[r],this,n,t);return n.sort(z0),n}};function z0(i,e){return i.distance-e.distance}function Ah(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Ah(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ei={bg:526607,amber:15250790,champagne:16043918,ember:13201727,ice:9419007,iceHi:14478335},Qc={half:5,wallH:3.4,wallT:.3},vn={workstation:[.9,0,.7],tableTop:.76,monitorRel:[.35,-.38],island:[.9,0,-2.7],deskX:-4.5,deskStations:[-2.7,-.55,1.6]},Dt={grid:[0,.1],slab:[.03,.12],trim:[.1,.16],tiles:[.08,.22],rug:[.2,.27],wallA:[.15,.25],wallB:[.19,.29],corner:[.24,.3],glazing:[.27,.34],desks:[.24,.37],storage:[.28,.39],island:[.3,.4],workstation:[.33,.43],props:[.36,.5],unity:[.53,.67],screens:[.57,.63],approach:[.72,.9],hover:[.89,.93],select:[.93,.97],preview:[.935,.975]},br={fov:[[0,22],[.5,22],[.7,22],[.9,40],[1,42]],az:[[0,64],[.22,55],[.5,45],[.7,47],[.82,28],[.9,12],[1,8]],el:[[0,46],[.25,38],[.5,33],[.7,31],[.82,24],[.9,15],[1,13]],dist:[[0,1.22],[.25,1.1],[.5,1],[.7,.97],[.82,.33],[.9,.085],[1,.075]],tx:[[0,0],[.5,0],[.7,0],[.82,.8],[.9,1.15],[1,1.2]],ty:[[0,.4],[.3,1.1],[.5,1.3],[.7,1.3],[.9,1.3],[1,1.3]],tz:[[0,0],[.5,0],[.7,0],[.82,.4],[.9,.35],[1,.35]]},$r={over:.314,label:[0,.35],lamps:[.05,.55],lights:[.25,.95],glow:[.1,.9]};var pw=i=>i<0?0:i>1?1:i,fn=(i,e,t)=>i+(e-i)*t,ft=(i,e,t)=>pw((i-e)/(t-e)),Nt=i=>i*i*(3-2*i),wo=i=>1-(1-i)**3,Jh=i=>1-(1-i)**4,el=(i,e=1.5)=>1+(e+1)*(i-1)**3+e*(i-1)**2,Sn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Qi(i){let e=i.length,t=i.map(o=>o[0]),n=i.map(o=>o[1]),r=[];for(let o=0;o<e-1;o++)r[o]=(n[o+1]-n[o])/(t[o+1]-t[o]);let s=new Array(e);s[0]=r[0],s[e-1]=r[e-2];for(let o=1;o<e-1;o++)s[o]=r[o-1]*r[o]<=0?0:(r[o-1]+r[o])/2;for(let o=0;o<e-1;o++){if(r[o]===0){s[o]=s[o+1]=0;continue}let a=s[o]/r[o],c=s[o+1]/r[o],l=a*a+c*c;if(l>9){let u=3/Math.sqrt(l);s[o]=u*a*r[o],s[o+1]=u*c*r[o]}}return o=>{if(o<=t[0])return n[0];if(o>=t[e-1])return n[e-1];let a=0;for(;o>t[a+1];)a++;let c=t[a+1]-t[a],l=(o-t[a])/c,u=l*l,h=u*l;return(2*h-3*u+1)*n[a]+(h-2*u+l)*c*s[a]+(-2*h+3*u)*n[a+1]+(h-u)*c*s[a+1]}}async function tl(i,{objects:e,camera:t,lights:n=null,target:r=null,gap:s}){let o=new Set,a=new Set(i.info.programs),c=[];e.traverse(u=>{if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite)||!u.material)return;let f=[...(Array.isArray(u.material)?u.material:[u.material]).map(d=>d.uuid),!!u.isInstancedMesh,!!u.instanceColor].join();o.has(f)||(o.add(f),c.push(u))});let l=performance.now();for(let u of c){let h=i.getRenderTarget();i.setRenderTarget(r);try{i.compile({traverse:d=>d(u),traverseVisible(){}},t,n||e)}finally{i.setRenderTarget(h)}let f=!1;for(let d of i.info.programs.slice())a.has(d)||(a.add(d),f=!0,d.getUniforms());(f||performance.now()-l>10)&&(await s(),l=performance.now())}}async function nl(i,e,t){let n=new wi(i),r=[];if(i.extensions.has("KHR_parallel_shader_compile")&&n._allocateTargets&&n._setSize)try{n._setSize(256);let o=n._allocateTargets();r.push(o);let a=new Xt(90,1,.1,100),c=new Jn,l=new We(new qn,new zt({side:on,depthWrite:!1,depthTest:!1}));r.push(l.geometry,l.material);let u=i.getRenderTarget(),h=i.toneMapping;i.toneMapping=yi,i.setRenderTarget(o);let f;try{f=Promise.all([i.compileAsync(e,a),i.compileAsync(l,a),i.compileAsync(new We(n._lodPlanes[0],n._blurMaterial),c)])}finally{i.setRenderTarget(u),i.toneMapping=h}await Promise.race([f,new Promise(d=>setTimeout(d,1500))]),await yr(i,1500)}catch{}let{texture:s}=n.fromScene(e,t);n.dispose();for(let o of r)o.dispose();return s}function yr(i,e=2500){let t=i.getContext(),n=t.fenceSync?.(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n)return Promise.resolve();t.flush();let r=performance.now()+e;return new Promise(s=>{let o=()=>{let a=t.isContextLost();if(!a&&performance.now()<r&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(o,12);return}a||t.deleteSync(n),s()};setTimeout(o,12)})}function lp(i=null){let e=(n,r={})=>new pa({color:n,...r}),t=(n,r=.6,s=.05,o={})=>new Fn({color:n,roughness:r,metalness:s,envMap:i,envMapIntensity:.55,userData:{reflects:!0},...o});return{paint:e(12433582),wainscot:e(6650250),baseboard:e(2829878),slab:e(1052950),tile:e(16777215),brass:t(14263889,.32,.85),rug:e(3422534),wood:e(13082478),woodDark:e(7622970),laminate:e(15131612),steel:t(10134189,.42,.35),steelDark:t(3093308,.5,.4),plastic:t(1184536,.45,.05),plasticWhite:t(14869479,.4),fabric:e(2961986),fabricBlue:e(4022159),paper:e(15789799),cardboard:e(11636322),pot:e(11692619),tape:e(14857535),vertex:e(16777215,{vertexColors:!0}),lampBulb:new Fn({color:1709064,emissive:16763274,emissiveIntensity:2.2,roughness:.4}),glass:new Fn({color:11126510,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})}}function up(){let i=new sn;i.add(new We(new qr(60,32,16),new zt({color:460813,side:on})));let e=(t,n,r,s,o)=>{let a=new We(new Lt(t,n),new zt({color:new nt(r).multiplyScalar(s),side:Ct}));a.position.set(...o),a.lookAt(0,0,0),i.add(a)};return e(30,16,ei.champagne,4.5,[-24,26,18]),e(10,26,ei.ice,2.6,[30,10,-14]),e(14,14,16777215,1.8,[0,40,2]),i}function hp(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}async function fp(i){let e=up();try{return await nl(i,e,.04)}finally{hp(e)}}function dp(i){let e=up(),t=new wi(i),{texture:n}=t.fromScene(e,.04);return t.dispose(),hp(e),n}function ef(i,e){i.traverse(t=>{let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let r of n)!r.userData.reflects||r.envMap===e||(r.envMap=e,r.needsUpdate=!0)})}var Qh=new Set;function Xn(i,e=512,t=512,{anisotropy:n=4,redraw:r=!1}={}){let s=document.createElement("canvas");s.width=e,s.height=t;let o=s.getContext("2d"),a=new ui(s);a.colorSpace=Vt,a.anisotropy=n,a.needsUpdate=!1;let c=!1;return a.userData.paint=()=>{c||(c=!0,Qh.delete(a),i(o,e,t),a.needsUpdate=!0)},Qh.add(a),r&&document.fonts&&document.fonts.ready.then(()=>{c&&(o.clearRect(0,0,e,t),i(o,e,t),a.needsUpdate=!0)}),a}var pp=i=>i.userData.paint?.();function mp(){for(let i of[...Qh])i.userData.paint()}function _r(i,e=.55,t=.1){return t<.15?new pa({map:i}):new Fn({map:i,roughness:e,metalness:t})}function fi(i,e=1){return new zt({map:i,color:new nt().setScalar(e),userData:{picture:e}})}function gp(i,e){let t=new wt,n=new Kr(11123932,3420202,1.5);t.add(n);let r=new Vi(15988479,1.5);r.position.set(-7,15,10),r.castShadow=!0;let s=e.shadowSize;r.shadow.mapSize.set(s,s);let o=r.shadow.camera;o.left=-9,o.right=9,o.top=9,o.bottom=-9,o.near=2,o.far=42,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,t.add(r,r.target);let a=new Vi(9416938,.35);a.position.set(11,7,-5),t.add(a);let c=new Ti(16763274,0,4,2),l=new Ti(16763274,0,3.5,2);t.add(c,l),i.add(t);let u=new N,h=new N,f=l.color.clone(),d=new nt(15988479),m=new nt(16765856),v=new nt(16723810),g=n.color.clone(),p=n.groundColor.clone(),y=new nt(11022396),x=new nt(4852756),b="intensity"in r.shadow;return{group:t,setPractical(M,E){u.copy(M),h.copy(E)},update({unity:M=0,out:E=0,lamps:S=0,glow:R=0,glowAt:w=null}={}){n.color.copy(g).lerp(y,R),n.groundColor.copy(p).lerp(x,R),n.intensity=fn(1.5,.62,M)*(1-.35*E)+2.2*S*(1-S)+.95*R,r.color.copy(d).lerp(m,M),r.intensity=fn(2.3,3.4,M)*(1-E),b&&(r.shadow.intensity=fn(.5,1,M)),a.intensity=fn(.35,.7,M)*(1-.3*E);let _=S>.5&&w,T=S*2-1;c.position.copy(_?w[1]:u),c.color.copy(_?v:f),c.distance=_?9:4,c.intensity=_?7.5*T*R:6*M*(1-S*2),l.position.copy(_?w[0]:h),l.color.copy(_?v:f),l.distance=_?6:3.5,l.intensity=_?1.7*T*R:5*M*(1-S*2)}}}var vp=br.fov[0][1],wr={fov:Qi(br.fov),az:Qi(br.az),el:Qi(br.el),logDist:Qi(br.dist.map(([i,e])=>[i,Math.log(e)])),tx:Qi(br.tx),ty:Qi(br.ty),tz:Qi(br.tz)},tf=Math.PI/180;function xp(i){let e=new Xt(vp,1,.5,160),t=40,n=!1;function r(d,m){let v=d/Math.max(1,m);e.aspect=v,n=v<.9;let g=Math.tan(vp*tf/2),p=n?8.8:9.25,y=n?7.5:9.2;t=Math.max(p/g,y/(g*v)),s.w=d,s.h=m,o=Math.round(m*(n?.01:.075)),c=-1}let s={w:1,h:1},o=0,a=new N,c=-1,l=0,u=-1;function h(d,m=null){let v=m?m.lean:0,g=fn(wr.az(d),0,v)*tf,p=fn(wr.el(d),0,v)*tf,y=m?m.z:Math.exp(wr.logDist(d))*t;a.set(wr.tx(d),wr.ty(d),wr.tz(d)),v&&a.lerp(i,v),e.position.set(a.x+y*Math.cos(p)*Math.sin(g),a.y+y*Math.sin(p),a.z+y*Math.cos(p)*Math.cos(g));let x=Nt(ft(d,...Dt.approach))*(1-Nt(ft(d,Dt.approach[1]-.03,Dt.approach[1]+.02)));e.position.y+=(n?0:.015)*x*Math.sin(d*260),v<1?e.lookAt(a):e.rotation.set(0,0,0);let b=wr.fov(d)*(n?1+.25*ft(d,...Dt.approach):1),M=m?m.near:.5;(Math.abs(b-c)>.01||M!==l||v!==u)&&(c=e.fov=b,l=e.near=M,u=v,e.setViewOffset(s.w,s.h,0,-o*(1-v),s.w,s.h)),e.updateMatrixWorld()}return{camera:e,resize:r,update:h,end:()=>({dist:Math.exp(wr.logDist(1))*t,fov:wr.fov(1)*(n?1.25:1)})}}var Jr={w:1,h:.6},Qt={z:-1.2,r:.32,back:-1.3},mw=[[[968,180],[1028,168],[1183,268]],[[1218,292],[1271,323],[1311,513]],[[1318,545],[1332,603],[1222,778]],[[1211,795],[1177,849],[968,895]],[[960,898],[893,912],[714,797]],[[703,790],[650,752],[607,556]],[[601,531],[588,473],[692,312]],[[712,278],[747,230],[925,190]]],gw=`
  uniform vec3 uEye;      // the camera, from the glass
  uniform vec4 uPortal;   // the glass: half its width and height, how far it is open, whether it still holds
  uniform sampler2D uRoom;
  void glass(vec3 p) {
    if (uPortal.w < 0.5) return;
    vec2 g = uEye.xy + (p.xy - uEye.xy) * (uEye.z / (uEye.z - p.z));
    if (abs(g.x) > uPortal.x || abs(g.y) > uPortal.y * uPortal.z) discard;
  }
  vec2 roomUv(vec2 p) { return vec2(0.5, 0.5) + p * vec2(${(370/Qt.r/1920).toFixed(5)}, ${(370/Qt.r/1080).toFixed(5)}); }
  // light as a lens and film would show it: the brightest parts go soft instead of flat
  vec3 film(vec3 c) { c = max(c, 0.0); return c * (1.0 + c * 0.16) / (1.0 + c * 0.86) * 1.02; }
`,xa="#include <colorspace_fragment>",vw={vertex:`
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    uniform float uNight;   // (as the page's own dark, #050507; the deeper in, the blacker)
    uniform float uVeil;
    varying vec3 vP;
    void main() {
      glass(vP);
      vec2 q = uEye.xy + (vP.xy - uEye.xy) * ((uEye.z - ${Qt.back.toFixed(2)}) / (uEye.z - vP.z));
      vec3 air = texture2D(uRoom, roomUv(q)).rgb * uVeil * (1.0 - smoothstep(0.9, 1.1, length(q) / ${Qt.r.toFixed(2)}));
      gl_FragColor = vec4(film(air) + vec3(0.00152, 0.00152, 0.00212) * uNight, 0.0);
      ${xa}
    }`},xw={vertex:`
    attribute float aBright;
    uniform float uDot;
    varying vec3 vP; varying float vBright;
    void main() {
      vP = position; vBright = aBright;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = uDot * (1.2 + 0.8 * aBright);
    }`,fragment:`
    uniform float uStars;
    varying vec3 vP; varying float vBright;
    void main() {
      glass(vP);
      float r = length(gl_PointCoord - 0.5);
      gl_FragColor = vec4(vec3(0.94, 0.95, 1.0) * (1.0 - smoothstep(0.34, 0.5, r)) * (0.10 + 0.62 * vBright * vBright) * uStars, 0.0);
      ${xa}
    }`},bw={vertex:`
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    uniform sampler2D uNoise;
    varying vec3 vP;
    void main() {
      glass(vP);
      vec2 q = vP.xy / ${Qt.r.toFixed(2)};
      float r = length(q);
      float cover = smoothstep(0.90, 1.0, r);
      // (the picture is smaller than the room: past its edges it goes on with other parts of itself)
      vec2 p = vP.xy, a = abs(p), way = sign(p), ragged = (texture2D(uNoise, p * 0.9).gb - 0.5) * 0.24;
      vec3 c = texture2D(uRoom, roomUv(p)).rgb;
      c = mix(c, texture2D(uRoom, roomUv(vec2(0.05 - p.x * 0.93, way.y * (0.20 + abs(mod(a.y * 0.7 - 0.28, 0.48) - 0.24)))), 1.5).rgb * 0.55, smoothstep(0.34, 0.45, a.y + ragged.x * 0.5));
      c = mix(c, texture2D(uRoom, roomUv(vec2(way.x * (a.x * 0.6 - 1.17), 0.03 - p.y * 0.8)), 1.5).rgb * 0.8, smoothstep(0.62, 0.80, a.x + ragged.y * 0.5));
      c *= 0.92 + 0.16 * texture2D(uNoise, vP.xy * 9.0).r;
      c = c * (1.0 - 0.9 * smoothstep(1.5, 4.0, r)) + vec3(0.013, 0.0004, 0.0026) * (0.4 + 1.2 * texture2D(uNoise, p * 1.3).r);
      gl_FragColor = vec4(film(c * 1.35) * cover, cover);
      gl_FragColor = linearToOutputTexel(gl_FragColor);
    }`},yw={vertex:`
    attribute vec3 aEdge; attribute float aFace;   // (aEdge: how far from each of its three edges, or how far up the cut; aFace: 0 side, 1 cut edge, 2 front)
    varying vec3 vP; varying vec3 vN; varying vec3 vEdge; varying float vFace;
    void main() { vP = position; vN = normal; vEdge = aEdge; vFace = aFace; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    uniform sampler2D uNoise;
    varying vec3 vP; varying vec3 vN; varying vec3 vEdge; varying float vFace;
    // what the glass mirrors: the red room, and in it the other shards as bright bars
    vec3 around(vec3 r) {
      float a = atan(r.y, r.x) * ${(8/(2*Math.PI)).toFixed(4)}, bar = abs(fract(a + 0.18) - 0.5);
      float low = smoothstep(0.98, 0.25, abs(r.z));
      return vec3(0.16, 0.002, 0.022) + vec3(1.0, 0.40, 0.66) * smoothstep(0.30, 0.12, bar) * low;
    }
    void main() {
      glass(vP);
      vec3 view = normalize(vP - uEye), n = normalize(vN), r = reflect(view, n);
      float cosine = abs(dot(n, view)), fresnel = 0.05 + 0.95 * pow(1.0 - cosine, 5.0);
      float deep = clamp((${(Qt.z+.062).toFixed(3)} - vP.z) / 0.15, 0.0, 1.0);
      vec2 out2 = normalize(vP.xy), side = vec2(-out2.y, out2.x);
      // fine threads in the glass, along the ring
      float away = length(vP.xy), thread = mix(texture2D(uNoise, vec2(dot(vP.xy, side) * 1.1 + 0.3, away * 23.0)).r, 0.5, smoothstep(0.0006, 0.002, fwidth(away)));
      vec3 c;
      if (vFace > 1.5) {
        // looked into from the front: the light sits in the middle of the slab, behind clear glass,
        // and moves in it as the eye does
        vec3 into = refract(view, n, 0.66);
        vec2 q = vP.xy + into.xy / max(-into.z, 0.3) * 0.05;
        float rim = min(vEdge.x, min(vEdge.y, vEdge.z)) - dot(q - vP.xy, out2) * 0.35;
        float core = smoothstep(-0.002, 0.007, rim), hot = smoothstep(0.003, 0.015, rim);
        c = mix(vec3(0.42, 0.004, 0.09), vec3(1.0, 0.13, 0.44), core) + vec3(0.40, 0.62, 0.55) * hot * (0.35 + 0.95 * thread);
        c *= 0.78 + 0.45 * thread;
      } else if (vFace > 0.5) {
        // the cut round it: a bright edge where it meets the side, and each of them catches something else
        float t = vEdge.x, near = 1.0 - smoothstep(0.1, 0.45, fwidth(t)), toward = max(dot(n.xy, -out2), 0.0);
        c = mix(vec3(0.95, 0.10, 0.36), vec3(0.50, 0.012, 0.12), smoothstep(0.0, 0.8, t)) * (0.7 + 0.6 * thread);
        c += vec3(0.9, 0.42, 0.66) * toward * (0.35 + 0.65 * exp(-t * 5.0)) * (0.35 + 1.1 * thread);
        c = mix(vec3(0.9, 0.14, 0.40), c + vec3(0.6, 0.5, 0.55) * smoothstep(0.82, 1.0, t), near);   // (from afar the cut is too thin for that)
      } else {
        // its sides: deep red, clearer toward the back, with the light from within along the front
        vec3 into = refract(view, n, 0.66), q = vP + into * ((${Qt.back.toFixed(2)} - vP.z) / min(into.z, -0.12));
        c = texture2D(uRoom, roomUv(q.xy * 0.9), 1.5).rgb * vec3(0.9, 0.35, 0.45) * (0.35 + 0.65 * deep);
        c += vec3(1.0, 0.045, 0.24) * exp(-deep * 5.0) * (0.55 + 0.7 * thread) + vec3(1.0, 0.45, 0.72) * exp(-deep * 26.0);
        c += vec3(0.75, 0.03, 0.18) * smoothstep(0.90, 1.0, deep);   // (and again where it leaves at the back)
      }
      c = mix(c, around(r), min(fresnel * (vFace > 1.5 ? 1.0 : 1.5), 1.0));
      gl_FragColor = vec4(c, 0.0);
      ${xa}
    }`},_w={vertex:`
    attribute vec3 aNext; attribute vec3 aAt;   // (aAt: side, how far along, chance)
    uniform vec3 uEye; uniform vec2 uView;
    varying vec3 vP; varying vec3 vAt; varying float vSoft;
    void main() {
      vP = position;
      vec4 a = modelViewMatrix * vec4(position, 1.0), b = modelViewMatrix * vec4(aNext, 1.0);
      vec2 along = normalize(b.xy / max(-b.z, 0.01) - a.xy / max(-a.z, 0.01) + 1e-6);
      float dist = max(-a.z, 0.02);
      float w = 0.0010 + 0.0024 * aAt.z * aAt.z, blur = 0.0090 * max(0.60 - dist, 0.0) + 0.9 * dist / uView.y;
      vSoft = w / (w + blur); vAt = aAt;
      a.xy += vec2(-along.y, along.x) * aAt.x * (w * 2.2 + blur);
      gl_Position = projectionMatrix * a;
    }`,fragment:`
    uniform sampler2D uNoise;
    varying vec3 vP; varying vec3 vAt; varying float vSoft;
    void main() {
      glass(vP);
      float x = abs(vAt.x), ends = smoothstep(0.0, 0.3, vAt.y) * smoothstep(0.0, 0.3, 1.0 - vAt.y);
      ends *= 0.25 + 1.5 * texture2D(uNoise, vP.xy * 2.3).r * texture2D(uNoise, vP.yx * 5.1).r;
      float core = exp(-x * x * mix(3.0, 9.0, vSoft)), glow = exp(-x * 3.2) * 0.35;
      float near = exp(-(length(vP.xy) - ${Qt.r}) * 1.3) * mix(1.1, 0.7, clamp(1.0 + vP.z / 1.2, 0.0, 1.0));
      vec3 c = (vec3(1.0, 0.035, 0.13) * core + vec3(0.7, 0.0, 0.06) * glow) * (1.0 - x) * ends * vSoft * near * (0.45 + 1.3 * vAt.z * vAt.z);
      gl_FragColor = vec4(c, 0.0);
      ${xa}
    }`},Qr=256;function ww(){let i=new Uint8Array(Qr*Qr*4),e=(o,a)=>{let c=(l,u)=>Sn((l%o+o)%o+(u%o+o)%o*57.3+a);return(l,u)=>{let h=l*o/Qr,f=u*o/Qr,d=Math.floor(h),m=Math.floor(f),v=Nt(h-d),g=Nt(f-m);return fn(fn(c(d,m),c(d+1,m),v),fn(c(d,m+1),c(d+1,m+1),v),g)}},t=[e(6,3),e(17,11),e(43,29)],n=[e(19,71),e(47,83)],r=[e(19,97),e(47,113)];for(let o=0,a=0;o<Qr;o++)for(let c=0;c<Qr;c++,a+=4)i[a]=255*(t[0](c,o)*.5+t[1](c,o)*.3+t[2](c,o)*.2),i[a+1]=255*(n[0](c,o)*.6+n[1](c,o)*.4),i[a+2]=255*(r[0](c,o)*.6+r[1](c,o)*.4),i[a+3]=255*Sn(c*1.7+o*311.3);let s=new $i(i,Qr,Qr);return s.wrapS=s.wrapT=Wn,s.minFilter=hn,s.magFilter=dn,s.generateMipmaps=!0,s.needsUpdate=!0,s}var nf=(i,e)=>{let t=new Pt;for(let[n,[r,s]]of Object.entries(i))t.setAttribute(n,new gt(r,s));return e&&t.setIndex(e),t};function Mw(){let i=[],e=[],t=[],n=[],r=Qt.r/370,s=Qt.z+.062,o=Qt.z+.05,a=Qt.z-.09,c=.005,l=(h,f,d,m)=>{i.push(...h),e.push(...f),t.push(...d),n.push(m)},u=(h,f)=>Math.hypot(f[0]-h[0],f[1]-h[1]);for(let h of mw){let f=h.map(([b,M])=>[(b-960)*r,(540-M)*r]);(f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])<0&&(f=[f[0],f[2],f[1]]);let d=Math.abs((f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])),m=[u(f[1],f[2]),u(f[2],f[0]),u(f[0],f[1])],v=m[0]+m[1]+m[2],g=d/v,p=[0,1].map(b=>(m[0]*f[0][b]+m[1]*f[1][b]+m[2]*f[2][b])/v),y=(b,M)=>[fn(b[0],p[0],M),fn(b[1],p[1],M)],x=c/g;f.forEach((b,M)=>{let E=[0,0,0].map(()=>g*x);E[M]=d/m[M]*(1-x)+g*x,l([...y(b,x),s],[0,0,1],E,2)});for(let b=0;b<3;b++){let M=f[b],E=f[(b+1)%3],S=u(M,E),R=[(E[1]-M[1])/S,-(E[0]-M[0])/S],w=(_,T,F)=>{for(let L of[0,1,2,0,2,3])l(_[L],T,[L%3?0:1,1,1],F)};w([[...y(M,x),s],[...M,o],[...E,o],[...y(E,x),s]],[R[0]*.88,R[1]*.88,.475],1),w([[...M,o],[...y(M,.12),a],[...y(E,.12),a],[...E,o]],[...R,0],0)}}return nf({position:[i,3],normal:[e,3],aEdge:[t,3],aFace:[n,1]})}function Ew(i){let e=[],t=[],n=[],r=[],s=1,o=()=>Sn(s++*1.37);for(let a=0;a<i;a++){let c=o()*Math.PI*2,l=Qt.r*(1.12+2.6*o()**1.6),u=fn(-.12,Qt.z+.06,o()**.8),h=o(),f=Math.cos(c)*l,d=Math.sin(c)*l,m=u,v=c+Math.PI/2+(o()-.5)*1.4,g=4+Math.floor(o()*6),p=.007+.016*o()**2,y=[];for(let b=0;b<=g;b++)y.push([f,d,m]),v+=(o()-.5)*2.1,f+=Math.cos(v)*p,d+=Math.sin(v)*p,m+=(o()-.5)*p;let x=new pr(y.map(b=>new N(...b))).getPoints(g*3);x.forEach((b,M)=>{let E=M<x.length-1?x[M+1]:b.clone().multiplyScalar(2).sub(x[M-1]);for(let S of[-1,1])e.push(b.x,b.y,b.z),t.push(E.x,E.y,E.z),n.push(S,M/(x.length-1),h);if(M){let S=e.length/3;r.push(S-4,S-3,S-2,S-2,S-3,S-1)}})}return nf({position:[e,3],aNext:[t,3],aAt:[n,3]},r)}function Sw(i){let e=[],t=[];for(let n=0;n<i;n++){let r=-fn(9,19,Sn(n*2.13+5)),s=-r/12;e.push((Sn(n*1.37+9)-.5)*18*s,(Sn(n*3.91+2)-.5)*11*s,r),t.push(Sn(n*5.7+1)**1.6)}return nf({position:[e,3],aBright:[t,1]})}var bp={transparent:!0,depthWrite:!1,blending:Gi,blendSrc:Qn,blendDst:ci,blendSrcAlpha:Rs,blendDstAlpha:ci},Tw={transparent:!0,depthWrite:!1,blending:Gi,blendEquation:Ch,blendSrc:Qn,blendDst:Qn};function yp({renderer:i,glass:e,coarse:t=!1,picture:n,onPicture:r=()=>{}}){let s=new sn;s.matrixWorldAutoUpdate=!1;let o=new mn;o.colorSpace=Vt,o.anisotropy=8,o.generateMipmaps=!0,o.minFilter=hn,o.wrapS=o.wrapT=bs;let a=T=>new Promise(F=>{let L=new Image;L.decoding="async",L.onload=()=>F(L),L.onerror=()=>F(null),L.src=T}),c=Promise.resolve(n()).then(T=>T&&a(T)).then(T=>{T&&(o.image=T,o.needsUpdate=!0),r()}),l={uEye:{value:new N(0,0,3)},uPortal:{value:new yt(Jr.w/2,Jr.h/2,0,1)},uVeil:{value:1},uNight:{value:1},uStars:{value:1},uDot:{value:1},uRoom:{value:o},uNoise:{value:ww()},uView:{value:new Te(1,1)}},u=({vertex:T,fragment:F},L={})=>new Mt({uniforms:l,vertexShader:T,fragmentShader:gw+F,toneMapped:!1,...L}),h=(T,F)=>(T.frustumCulled=!1,T.renderOrder=F,s.add(T),T),f=h(new We(new Lt(9,8).translate(0,0,Qt.back-.4),u(vw,{depthWrite:!1})),1);h(new Hi(Sw(210),u(xw,bp)),2);let d=[h(new We(new Lt(4.6,4.2).translate(0,0,Qt.back),u(bw,bp)),3),h(new We(Mw(),u(yw)),4),h(new We(Ew(t?380:460),u(_w,{...Tw,side:Ct})),5)],m=new Wr([[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,F])=>new Te(T*(Jr.w/2+.012),F*(Jr.h/2+.012))));m.holes.push(new Ss([[-1,-1],[-1,1],[1,1],[1,-1]].map(([T,F])=>new Te(T*(Jr.w/2-.004),F*(Jr.h/2-.004)))));let v=h(new We(new bo(m),new Mt({vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`void main() { gl_FragColor = vec4(0.0012, 0.0012, 0.0016, 0.0);
${xa}
}`,toneMapped:!1})),6);e&&h(e.mesh,7);let g={W:1180,H:770,open:.8},p=()=>1;function y(T,F,L,O){let P=F/2/Math.tan(L*Math.PI/360);Object.assign(g,{W:T,H:F,open:Math.min(Jr.w*P/T,Jr.h*P/F)*.985}),p=Qi([[0,O],[.2857,fn(g.open,O,.72)],[.5714,g.open*.98],[.7571,.02],[.8857,Qt.z+.28],[1,Qt.z-.35],[1.4286,Qt.z-.4]]),l.uView.value.set(T,F)}let x={z:0,lean:0,near:.5};function b({fly:T=0}){return x.z=p(T),x.lean=Nt(ft(T,.029,.3)),x.near=fn(.5,.02,Nt(ft(T,.071,.43))),x}let M=new Xt,E=new pt,S=new N,R={x:0,y:0,r:0};M.matrixAutoUpdate=M.matrixWorldAutoUpdate=!1;function w({fly:T=0},F,L,O){b({fly:T});let P=l,z=x.z>g.open,Q=P.uEye.value.setFromMatrixPosition(F.matrixWorld).sub(L);M.matrixWorld.copy(F.matrixWorld).setPosition(Q);let B=.92/Math.max(Q.z,.5)*(z?1:0);E.set(1,0,Q.x*B,0,0,1,Q.y*B,0,0,0,1,0,0,0,0,1),M.matrixWorldInverse.copy(M.matrixWorld).invert().multiply(E),M.matrixWorld.copy(M.matrixWorldInverse).invert(),Q.setFromMatrixPosition(M.matrixWorld),M.projectionMatrix.copy(F.projectionMatrix),M.projectionMatrixInverse.copy(F.projectionMatrixInverse),P.uPortal.value.z=O,P.uPortal.value.w=z?1:0;for(let j of d)j.visible=x.z>Qt.back;return f.visible=x.z>Qt.z,v.visible=z&&O>.99,e&&(e.mesh.visible=x.z>.1,e.fade(1-Nt(ft(T,.086,.343)))),P.uVeil.value=Nt(ft(x.z,Qt.z+.05,Qt.z+1.2))*.6,P.uNight.value=1-Nt(ft(T,.55,.9)),P.uStars.value=1-Nt(ft(T,.84,1)),P.uDot.value=i.getPixelRatio(),s.updateMatrixWorld(),window.DustState&&_(window.DustState),z}function _(T){let{W:F,H:L}=g,O=Math.hypot(F,L);Object.assign(R,{x:F/2,y:L/2,r:O}),x.z>Qt.z+.05&&(S.set(0,0,Qt.z).project(M),R.x=(.5+S.x/2)*F,R.y=(.5-S.y/2)*L,S.set(Qt.r*.9,0,Qt.z).project(M),R.r=Math.min(O,(.5+S.x/2)*F-R.x)),T.mouth=R}return{scene:s,camera:M,place:g,ready:c,layout:y,view:b,update:w,get night(){return l.uNight.value},pictures:{room:o,noise:l.uNoise.value,back:Qt.back,scale:370/Qt.r/1920},textures:()=>[o,l.uNoise.value,...e?e.textures:[]],dispose(){s.traverse(T=>{T.geometry?.dispose(),T.material?.dispose()});for(let T of this.textures())T.dispose()}}}var _p={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Aw=new Jn(-1,1,1,-1,0,1),rf=class extends Pt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},Rw=new rf,es=class{constructor(e){this._mesh=new We(Rw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Aw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Mo=class extends Ri{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=jh.clone(e.uniforms),this.material=new Mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new es(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ba=class extends Ri{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},il=class extends Ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Te);this._width=n.width,this._height=n.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mo(_p),this.copyPass.material.blending=Ki,this.clock=new Wc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ba!==void 0&&(o instanceof ba?n=!0:o instanceof il&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sl=class extends Ri{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new nt}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var Cw=`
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
  }`,Pw=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,Iw=`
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
  }`,Lw=`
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
    // (0 in the picture's alpha: the way out of the lab, js/lab/ring.js, whose colours are final)
    #ifdef SRGB_TRANSFER
      vec4 asIs = sRGBTransferOETF(vec4(clamp(base.rgb, 0.0, 1.0), 1.0));
    #else
      vec4 asIs = vec4(base.rgb, 1.0);
    #endif
    if (base.a <= 0.0) { gl_FragColor = asIs; return; }
    vec3 glow = texture2D(tNear, vUv).rgb * 0.75 + texture2D(tFar, vUv).rgb * 1.1;
    vec3 c = base.rgb + glow * uStrength;
    // The grade: a modelling viewport is a little flat and cool (uGrade 0); the
    // lit engine scene is richer and warmer (uGrade 1).
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, mix(0.74, 1.1, uGrade));
    c *= mix(vec3(0.97, 1.0, 1.03), vec3(1.04, 1.0, 0.95), uGrade);
    c = max((c - 0.18) * mix(0.94, 1.05, uGrade) + 0.18, 0.0);
    vec4 graded = vec4(outputToneMap(c), 1.0);
    #ifdef SRGB_TRANSFER
      graded = sRGBTransferOETF(graded);
    #endif
    gl_FragColor = mix(asIs, vec4(graded.rgb, 1.0), min(base.a, 1.0));
  }`,Dw={uniforms:{tDiffuse:{value:null},resolution:{value:new Te(1/1024,1/512)}},vertexShader:`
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
    }`},Fw=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ol=(i,e)=>new Mt({vertexShader:Fw,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}),sf=class extends Ri{constructor({strength:e=.32,threshold:t=1,knee:n=.5}={}){super();let r=()=>new $t(4,4,{type:wn,depthBuffer:!1});this.near=[r(),r()],this.far=[r(),r()],this.bright=ol(Cw,{tDiffuse:{value:null},uTexel:{value:new Te},uThreshold:{value:t},uKnee:{value:n}}),this.down=ol(Pw,{tDiffuse:{value:null},uTexel:{value:new Te}}),this.blur=ol(Iw,{tDiffuse:{value:null},uDir:{value:new Te}}),this.composite=ol(Lw,{tDiffuse:{value:null},tNear:{value:null},tFar:{value:null},uStrength:{value:e},uGrade:{value:0}}),this.composite.toneMapped=!1,this.quad=new es(this.bright),this.glowing=!0}setSize(e,t){let n=Math.max(2,Math.round(e/4)),r=Math.max(2,Math.round(t/4)),s=Math.max(2,Math.round(e/16)),o=Math.max(2,Math.round(t/16));this.near.forEach(a=>a.setSize(n,r)),this.far.forEach(a=>a.setSize(s,o)),this.srcSize=[e,t]}_run(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}_blur(e,t,n,r){let[s,o]=t;this.blur.uniforms.uDir.value.set(1/n,0),this.blur.uniforms.tDiffuse.value=s.texture,this._run(e,this.blur,o),this.blur.uniforms.uDir.value.set(0,1/r),this.blur.uniforms.tDiffuse.value=o.texture,this._run(e,this.blur,s)}render(e,t,n){let[r,s]=this.srcSize,[o,a]=[this.near[0].width,this.near[0].height],[c,l]=[this.far[0].width,this.far[0].height];this.glowing&&this._glow(e,n,r,s,o,a,c,l);let u=this.composite.uniforms;u.tDiffuse.value=n.texture,u.tNear.value=this.near[0].texture,u.tFar.value=this.far[0].texture,this._run(e,this.composite,this.renderToScreen?null:t)}_glow(e,t,n,r,s,o,a,c){this.bright.uniforms.tDiffuse.value=t.texture,this.bright.uniforms.uTexel.value.set(1/n,1/r),this._run(e,this.bright,this.near[0]),this._blur(e,this.near,s,o),this.down.uniforms.tDiffuse.value=this.near[0].texture,this.down.uniforms.uTexel.value.set(1/s,1/o),this._run(e,this.down,this.far[0]),this._blur(e,this.far,a,c),this._blur(e,this.far,a,c)}dispose(){[...this.near,...this.far].forEach(e=>e.dispose()),[this.bright,this.down,this.blur,this.composite].forEach(e=>e.dispose()),this.quad.dispose()}},wp={[Ih]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Wi]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING"};function Mp(i,e){let t=`${e.toneMapping}|${e.outputColorSpace}`;i.userData.outputKey!==t&&(i.userData.outputKey=t,i.defines={},Ot.getTransfer(e.outputColorSpace)===Yt&&(i.defines.SRGB_TRANSFER=""),wp[e.toneMapping]&&(i.defines[wp[e.toneMapping]]=""),i.needsUpdate=!0)}var of=class extends Ri{constructor(e){super(),this.needsSwap=!1,this.draw=e}render(e,t,n){e.setRenderTarget(this.renderToScreen?null:n),this.draw()}};function Ep(i,e,t,n){let r=new $t(4,4,{type:wn,samples:0}),s=new rl(i,r),o=new sl(e,t),a=new of(n);s.addPass(o),s.addPass(a);let c=new sf;s.addPass(c),Mp(c.composite,i);let l=new Mo(Dw);return s.addPass(l),{render(u,h){o.enabled=c.glowing=u,a.enabled=h,s.render()},sceneTarget:r,programs(){return Mp(c.composite,i),[[c.bright,!1],[c.down,!1],[c.blur,!1],[c.composite,!l.enabled],[l.material,!0]]},setSize(u,h,f){s.setPixelRatio(f),s.setSize(u,h),l.enabled=f<1.75,l.material.uniforms.resolution.value.set(1/(u*f),1/(h*f))},setBloom:u=>c.enabled=u,setGrade:u=>c.composite.uniforms.uGrade.value=u,dispose:()=>s.dispose()}}function Sp(){let i=new Mt({transparent:!0,depthWrite:!1,blending:Dn,uniforms:{uOpacity:{value:0},uReveal:{value:0},uColor:{value:new nt(ei.amber)}},vertexShader:`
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
      }`}),e=new We(new Lt(140,140),i);return e.rotation.x=-Math.PI/2,e.position.y=-.62,e.renderOrder=-1,e.frustumCulled=!1,{group:e,update(t){i.uniforms.uReveal.value=fn(0,60,Nt(ft(t,...Dt.grid)));let n=fn(1,.22,Nt(ft(t,.14,.3)));i.uniforms.uOpacity.value=n*(1-Nt(ft(t,...Dt.unity)))}}}var ya=new N;function Ci(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;ya.copy(e),ya[n]=0,ya.normalize();let l=.5*o/(o+a),u=1-ya.angleTo(i)/c;return Math.sign(ya[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Eo=class extends qn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,c=new N,l=new N(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,m=new N,v=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*s,u[g+1]=l.y*Math.sign(a.y)+c.y*s,u[g+2]=l.z*Math.sign(a.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=Ci(m,c,"z","y",s,n),f[p+1]=1-Ci(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),f[p+0]=1-Ci(m,c,"z","y",s,n),f[p+1]=1-Ci(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),f[p+0]=1-Ci(m,c,"x","z",s,e),f[p+1]=Ci(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Ci(m,c,"x","z",s,e),f[p+1]=1-Ci(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),f[p+0]=1-Ci(m,c,"x","y",s,e),f[p+1]=1-Ci(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),f[p+0]=Ci(m,c,"x","y",s,e),f[p+1]=1-Ci(m,c,"y","x",s,t);break}}};function Ap(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Pt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=Tp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let m=Tp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Tp(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new qt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function af(i,e){if(e===Z0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===va||e===Yc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===va)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var cf=new Map;function lf(i,e,t,n,r){let s=`${i},${e},${t},${n},${r}`,o=cf.get(s);return o||cf.set(s,o=new Eo(i,e,t,n,r)),new Pt().copy(o)}function Cp(){cf.clear()}var Rp=()=>new ws({color:ei.amber,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});function kt({size:i,at:e=[0,0,0],material:t,radius:n=.04,wire:r=!0,keepWire:s=0,fx:o="drop",drop:a=3,dir:c=new N(0,-3,0),geometry:l=null,shadow:u=!0}){let[h,f,d]=i,m=l;if(!m){let M=Math.max(.004,Math.min(n,Math.min(h,f,d)/2-.002));m=lf(h,f,d,M>.03?3:2,M),m.translate(0,f/2,0)}let v=t.clone();v.alphaHash=!0,v.transparent=!1,v.opacity=0;let g=new We(m,v);g.receiveShadow=!0,g.userData.shadowCaster=u;let p=new wt;p.add(g),p.position.set(e[0],e[1],e[2]),p.visible=!1;let y=null;if(r==="edges")y=new Ms(new ua(m,25),Rp()),p.add(y);else if(r){let M=new qn(h,f,d).translate(0,f/2,0);y=new Ms(new ua(M),Rp()),M.dispose(),p.add(y)}let x=p.position.clone();function b(M){let E=M>5e-4;if(p.visible=E,!E)return;let S=ft(M,.06,.8);switch(o){case"drop":{p.position.y=x.y+a*(1-Jh(S));let R=Math.sin(Math.PI*ft(M,.62,.9));p.scale.y=1-.035*R;break}case"rise":p.scale.y=Math.max(.001,wo(ft(M,.04,.85)));break;case"slide":p.position.copy(x).addScaledVector(c,1-Jh(S));break;case"pop":p.scale.setScalar(Math.max(.001,el(ft(M,.04,.8),1.2)));break}if(v.opacity=Nt(ft(M,.34,.8)),g.castShadow=u&&M>.6,y){let R=Nt(ft(M,.02,.2)),w=Nt(ft(M,.68,1));y.material.opacity=R*(1-(1-s)*w)*.9}}return{root:p,mesh:g,mat:v,set:b,rest:x}}function Et(i,e,t={}){return kt({size:[1,1,1],geometry:i,material:e,wire:!1,fx:"drop",drop:2.4,shadow:!1,...t})}function Nn(i){let e=Ap(i.map(t=>t.index?t.toNonIndexed():t));return i.forEach(t=>t.dispose()),e}function ti(i,e,t,n=.55){let r=t>1?e/(t-1)*n:0;return ft(i,r,r+1-n)}var Pp={blender:{color:"#E87D0D",path:"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"},unity:{color:"#FFFFFF",path:"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"}};var Uw='"Inter", "Segoe UI", system-ui, sans-serif';function Ip(i,e,t,n,r,s=1){let o=Pp[e];i.save(),i.translate(t,n),i.scale(r/24,r/24),i.globalAlpha=s,i.fillStyle=o.color,i.fill(new Path2D(o.path)),i.restore()}var Lp=(i,e,t,n,r,s)=>{if(i.roundRect){i.roundRect(e,t,n,r,s);return}s=Math.min(s,n/2,r/2),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()},It=(i,e,t,n,r,s,o=0)=>{i.fillStyle=s,o?(i.beginPath(),Lp(i,e,t,n,r,o),i.fill()):i.fillRect(e,t,n,r)},kn=(i,e,t,n,r,s,o=500,a="left")=>{i.font=`${o} ${r}px ${Uw}`,i.fillStyle=s,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)};function Dp(i,e,t,n,{fill:r,line:s,outline:o,lit:a}){let c=(u,h,f)=>[e+(u-f)*n*.866,t+(u+f)*n*.5-h*n],l=(u,h,f,d=1.5)=>{i.beginPath(),u.forEach(([m,v],g)=>g?i.lineTo(m,v):i.moveTo(m,v)),i.closePath(),h&&(i.fillStyle=h,i.fill()),f&&(i.strokeStyle=f,i.lineWidth=d,i.stroke())};l([c(-1,0,-1),c(1,0,-1),c(1,0,1),c(-1,0,1)],r.floor,s),l([c(-1,0,-1),c(1,0,-1),c(1,1,-1),c(-1,1,-1)],r.wallB,s),l([c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1)],r.wallA,s),l([c(-.95,0,-.6),c(-.8,0,-.6),c(-.8,.3,-.6),c(-.95,.3,-.6)],null,null),l([c(-.95,.28,-.6),c(-.8,.28,-.6),c(-.8,.28,.6),c(-.95,.28,.6)],r.desk,s),l([c(-.3,.28,.1),c(.4,.28,.1),c(.4,.28,.6),c(-.3,.28,.6)],r.desk,o||s,o?2.6:1.5),a&&(i.fillStyle=a,i.beginPath(),i.arc(...c(0,.5,.4),n*.05,0,7),i.fill())}function So(){return Xn((i,e,t)=>{It(i,0,0,e,t,"#232323"),It(i,0,0,e,40,"#1d1d1d"),Ip(i,"blender",12,7,26),["File","Edit","Render","Window","Help"].forEach((c,l)=>kn(i,c,56+l*62,20,15,"#c9c9c9")),["Layout","Modeling","Sculpting","Shading"].forEach((c,l)=>{It(i,e-380+l*92,8,84,26,l===1?"#3f3f3f":"#2b2b2b",6),kn(i,c,e-338+l*92,21,13,l===1?"#f0f0f0":"#a8a8a8",500,"center")});let n=50,r=46,s=e-50-270,o=t-46-90,a=i.createLinearGradient(0,r,0,r+o);a.addColorStop(0,"#404040"),a.addColorStop(1,"#565656"),i.fillStyle=a,i.fillRect(n,r,s,o),i.save(),i.beginPath(),i.rect(n,r,s,o),i.clip(),i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=1;for(let c=-14;c<=14;c++)i.beginPath(),i.moveTo(n+s/2+c*60,r+o*.52),i.lineTo(n+s/2+c*200,r+o),i.stroke();for(let c=0;c<9;c++){let l=r+o*.52+c*c*o*.5/60;i.beginPath(),i.moveTo(n,l),i.lineTo(n+s,l),i.stroke()}i.strokeStyle="rgba(203,68,68,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(n,r+o*.78),i.lineTo(n+s,r+o*.7),i.stroke(),i.strokeStyle="rgba(112,171,58,0.85)",i.beginPath(),i.moveTo(n+s*.52,r+o*.5),i.lineTo(n+s*.62,r+o),i.stroke(),Dp(i,n+s*.5,r+o*.5,150,{fill:{floor:"#6a6a6a",wallA:"#7a7a7a",wallB:"#8b8b8b",desk:"#a0a0a0"},line:"rgba(30,30,30,0.9)",outline:"#f5a623"}),i.restore(),kn(i,"User Perspective",n+12,r+16,12,"rgba(255,255,255,0.7)"),kn(i,"(1) Lab",n+12,r+32,11,"rgba(255,255,255,0.5)");for(let c=0;c<9;c++)It(i,10,54+c*42,30,30,c===1?"#4772b3":"#333",5);It(i,e-264,46,264,210,"#282828"),kn(i,"Scene Collection",e-250,62,13,"#dcdcdc",600),["Lab","Walls","Desks","Chairs","Workstation","Monitor","Headset"].forEach((c,l)=>{It(i,e-250+(l?14:0),82+l*22,6,6,l===5?"#f5a623":"#7a7a7a",3),kn(i,c,e-236+(l?14:0),86+l*22,12,l===5?"#f5a623":"#bcbcbc")}),It(i,e-264,262,264,t-262-90,"#2b2b2b"),["Location","Rotation","Scale"].forEach((c,l)=>{kn(i,c,e-250,286+l*60,12,"#c4c4c4",600);for(let u=0;u<3;u++)It(i,e-250+u*78,298+l*60,72,22,"#3d3d3d",4)}),It(i,0,t-84,e,84,"#262626");for(let c=0;c<40;c++)It(i,60+c*22,t-60,1,c%5?8:16,"#555");[180,320,470,640].forEach(c=>{i.save(),i.translate(c,t-30),i.rotate(Math.PI/4),It(i,-6,-6,12,12,"#f5a623"),i.restore()})},1024,640)}function al(){return Xn((i,e,t)=>{It(i,0,0,e,t,"#383838"),It(i,0,0,e,44,"#282828"),Ip(i,"unity",12,8,28),["File","Edit","Assets","GameObject","Window"].forEach((c,l)=>kn(i,c,56+l*70,22,14,"#cfcfcf")),It(i,e/2-70,8,44,28,"#4c8be6",5),i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2-55,15),i.lineTo(e/2-55,29),i.lineTo(e/2-43,22),i.fill(),It(i,e/2-20,8,44,28,"#4a4a4a",5),It(i,e/2+28,8,44,28,"#4a4a4a",5),It(i,0,44,200,t-44-190,"#2f2f2f"),kn(i,"Hierarchy",12,62,13,"#e0e0e0",600),[["SampleScene",0],["Lab",1],["Walls",2],["Desks",2],["XR Origin",1],["Workstation",1],["Monitor",2],["Headset",2]].forEach(([c,l],u)=>{c==="Monitor"&&It(i,0,78+u*24,200,24,"#2c5d87"),kn(i,c,16+l*16,91+u*24,13,c==="Monitor"?"#ffffff":"#c8c8c8")});let r=204,s=e-204-270,o=t-44-190,a=i.createLinearGradient(0,44,0,44+o);a.addColorStop(0,"#4b6f97"),a.addColorStop(1,"#a9bccd"),i.fillStyle=a,i.fillRect(r,44,s,o),i.save(),i.beginPath(),i.rect(r,44,s,o),i.clip(),Dp(i,r+s*.5,44+o*.55,165,{fill:{floor:"#6f747e",wallA:"#c9c2b6",wallB:"#d6cfc2",desk:"#c79f6e"},line:"rgba(20,24,32,0.55)",outline:"#ff9f1a",lit:"#ffd28a"}),i.restore(),kn(i,"Scene",r+10,62,13,"#e6e6e6",600),i.strokeStyle="#e04b4b",i.lineWidth=3,i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-30,108),i.stroke(),i.strokeStyle="#7fc043",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-60,62),i.stroke(),i.strokeStyle="#4c8be6",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-88,110),i.stroke(),It(i,e-266,44,266,t-44-190,"#2f2f2f"),kn(i,"Inspector",e-254,62,13,"#e0e0e0",600),kn(i,"Monitor",e-254,92,15,"#ffffff",600),["Transform","Mesh Renderer","XR Simple Interactable"].forEach((c,l)=>{It(i,e-258,112+l*88,250,26,"#3c3c3c",3),It(i,e-250,121+l*88,8,8,"#4c8be6",2),kn(i,c,e-234,126+l*88,12,"#dcdcdc",600);for(let u=0;u<3;u++)It(i,e-250,146+l*88+u*18,232-u*40,9,"#454545",2)}),It(i,0,t-186,e,186,"#2b2b2b"),kn(i,"Project",12,t-168,13,"#e0e0e0",600),["Models","Materials","Scenes","Scripts","Prefabs","XR"].forEach((c,l)=>{It(i,20+l*130,t-138,100,70,"#3a3a3a",6),It(i,20+l*130+28,t-128,44,34,"#7f8a99",4),kn(i,c,70+l*130,t-50,12,"#cfcfcf",500,"center")})},1024,640)}function To(i=0){return Xn((e,t,n)=>{It(e,0,0,t,n,"#1e1f24"),It(e,0,0,t,34,"#2a2b31"),It(e,0,34,220,n-34,"#232429");for(let s=0;s<14;s++)It(e,18+s%3*14,56+s*24,90+(s*37+i*11)%90,8,s===4?"#5b8fd9":"#4a4d57",3);let r=["#c586c0","#9cdcfe","#dcdcaa","#569cd6","#ce9178","#6a9955"];for(let s=0;s<24;s++){let o=250+(s%4===2?30:0)+(s%7===3?30:0);for(let a=0;a<3+(s+i)%3;a++){let c=40+((s+1)*(a+3)*37+i*17)%120;It(e,o,60+s*22,c,9,r[(s+a+i)%r.length],3),o+=c+12}}},1024,640)}function Fp(){return Xn((i,e,t)=>{It(i,0,0,e,t,"#f3f3ef");let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(0,0,0,0.05)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.lineCap="round",i.lineJoin="round",[[90,"Blender","#d0701a"],[380,"Unity","#2a2f3a"],[670,"XR","#2c6db4"]].forEach(([s,o,a])=>{i.strokeStyle=a,i.lineWidth=5,i.beginPath(),Lp(i,s,130,220,110,14),i.stroke(),i.font='600 44px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.fillText(o,s+110,188)}),i.strokeStyle="#333",i.lineWidth=5,[[318,372],[608,662]].forEach(([s,o])=>{i.beginPath(),i.moveTo(s,186),i.lineTo(o,186),i.moveTo(o-16,170),i.lineTo(o,186),i.lineTo(o-16,202),i.stroke()}),i.strokeStyle="#3a7a3a",i.lineWidth=4,i.strokeRect(120,300,220,150),i.beginPath(),i.moveTo(120,360),i.lineTo(230,360),i.lineTo(230,450),i.moveTo(230,300),i.lineTo(230,330),i.stroke(),i.strokeStyle="#a33",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(440,330+s*34),i.lineTo(600+s*53%110,330+s*34+(s%2*6-3)),i.stroke();i.fillStyle="#f7e27a",i.fillRect(760,300,130,120),i.strokeStyle="rgba(0,0,0,0.35)",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(776,332+s*20),i.lineTo(870-s%2*28,332+s*20),i.stroke()},1024,460,{redraw:!0})}function Up(){return Xn((i,e,t)=>{let n=e/2;i.fillStyle="#f4f2ec",i.beginPath(),i.arc(n,n,n,0,7),i.fill(),i.strokeStyle="#2c2f38";for(let r=0;r<12;r++){let s=r/12*Math.PI*2;i.lineWidth=r%3?4:8,i.beginPath(),i.moveTo(n+Math.sin(s)*n*.78,n-Math.cos(s)*n*.78),i.lineTo(n+Math.sin(s)*n*.9,n-Math.cos(s)*n*.9),i.stroke()}i.lineCap="round",i.lineWidth=9,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(-1.05)*n*.5,n-Math.cos(-1.05)*n*.5),i.stroke(),i.lineWidth=6,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(.35)*n*.72,n-Math.cos(.35)*n*.72),i.stroke()},256,256)}function Np(i="#8f9bab"){return Xn((e,t,n)=>{It(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=4,e.strokeRect(6,6,t/2-9,n-12),e.strokeRect(t/2+3,6,t/2-9,n-12),e.fillStyle="rgba(0,0,0,0.42)";for(let r=0;r<2;r++)for(let s=0;s<6;s++)It(e,24+r*(t/2),34+s*12,t/2-48,5,"rgba(0,0,0,0.42)",2);It(e,t/2-22,n*.5,10,70,"#d9dbe0",4),It(e,t/2+12,n*.5,10,70,"#d9dbe0",4)},256,640)}function kp(i="#dedbd3"){return Xn((e,t,n)=>{It(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=4;for(let r=0;r<3;r++){let s=8+r*(n/3);e.strokeRect(8,s,t-16,n/3-12),It(e,t/2-40,s+(n/3-12)/2-4,80,8,"#8a8f99",4)}},256,256)}function Op(){return Xn((i,e,t)=>{for(let n=0;n<9;n++){let r=n/9*t;It(i,0,r,e,t/9-8,"#e6e2d8"),It(i,0,r+t/9-8,e,8,"rgba(60,55,45,0.55)")}},128,512)}function cl(){return Xn((i,e,t)=>{It(i,0,0,e,t,"#1b1c21");for(let n=0;n<5;n++)for(let r=0;r<16;r++)It(i,14+r*30,14+n*26,26,22,"#2e3038",4);It(i,110,118,260,22,"#2e3038",4)},512,160)}function zp(){return Xn((i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5f86b8"),n.addColorStop(.55,"#a9c1dc"),n.addColorStop(1,"#f0d9b5"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(70,86,100,0.55)";for(let r=0;r<14;r++){let s=40+r*53%60,o=24+r*37%70;i.fillRect(r*(e/14),t-o,s,o)}},1024,256)}function Bp(){return Xn((i,e,t)=>{It(i,0,0,e,t,"#eef0f2"),i.strokeStyle="#3d6db0",i.lineWidth=2,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t*.45),i.lineTo(e*.55,t*.45),i.lineTo(e*.55,t-30),i.moveTo(e*.55,30),i.lineTo(e*.55,t*.22),i.stroke(),i.strokeStyle="#8fa8c8",i.lineWidth=1;for(let n=1;n<12;n++)i.beginPath(),i.moveTo(30+n*((e-60)/12),30),i.lineTo(30+n*((e-60)/12),t-30),i.stroke();i.fillStyle="#3d6db0",[[70,60],[150,60],[230,60],[e*.7,t*.7]].forEach(([n,r])=>i.fillRect(n,r,34,22))},512,320)}function Hp(){return Xn((i,e,t)=>{i.strokeStyle="rgba(226,181,63,0.95)",i.lineWidth=16,i.lineCap="butt";let n=20,r=130;[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([s,o,a,c])=>{i.beginPath(),i.moveTo(s+a*r,o),i.lineTo(s,o),i.lineTo(s,o+c*r),i.stroke()})},512,512)}function Vp({materials:i}){let e=new wt,t=Qc.half*2,n=kt({size:[t+.4,.5,t+.4],at:[0,-.6,0],material:i.slab,radius:.08,fx:"slide",dir:new N(0,-6,0),shadow:!1}),r=kt({size:[t+.46,.05,t+.46],at:[0,-.42,0],material:i.brass,radius:.012,fx:"slide",dir:new N(0,0,0),wire:!1,shadow:!1});e.add(n.root,r.root);let s=t,o=s*s,a=new qn(.985,.06,.985).translate(0,.03,0),c=new Gr(a,i.tile,o);c.receiveShadow=!0,c.frustumCulled=!1;let l=new Float32Array(o),u=[],h=new nt(5659496),f=new nt(6580856),d=new nt;for(let b=0;b<s;b++)for(let M=0;M<s;M++){let E=b*s+M,S=b-s/2+.5,R=M-s/2+.5;u.push([S,R]),l[E]=Math.hypot(S-vn.workstation[0],R-vn.workstation[2])/9*.6+Sn(E)*.06,d.copy(h).lerp(f,((b+M)%2?.5:.1)+Sn(E+9)*.35),c.setColorAt(E,d)}e.add(c);let m=new an,v=-1;function g(b){if(b!==v){v=b;for(let M=0;M<o;M++){let E=ft(b,l[M],l[M]+.4),[S,R]=u[M],w=E<=0?1e-4:Math.max(1e-4,el(E,1.1));m.position.set(S,-.06-1.3*(1-wo(E)),R),m.scale.set(w,w,w),m.updateMatrix(),c.setMatrixAt(M,m.matrix)}c.instanceMatrix.needsUpdate=!0}}let p=kt({size:[3.9,.02,3.3],at:[vn.workstation[0],0,vn.workstation[2]+.55],material:i.rug,radius:.008,fx:"drop",drop:2.2,wire:!1,shadow:!1});e.add(p.root);let y=new zt({map:Hp(),transparent:!0,opacity:0,depthWrite:!1,color:12566463}),x=new We(new Lt(2.9,2.9),y);return x.rotation.x=-Math.PI/2,x.position.set(3.4,.004,3),x.renderOrder=1,e.add(x),{group:e,update(b){n.set(ft(b,...Dt.slab)),r.set(ft(b,...Dt.trim)),g(ft(b,...Dt.tiles));let M=ft(b,...Dt.rug);p.set(M),y.opacity=Nt(ft(M,.4,1))*.85},glow(b){p.mat.emissive.setRGB(.035,.001,.005).multiplyScalar(b)}}}function Ft(i,e,t,n=[0,0,0],r=.012,s=null){let o=Math.max(.003,Math.min(r,Math.min(i,e,t)/2-.001)),a=lf(i,e,t,o>.03?3:o>.012?2:1,o).translate(0,e/2,0);return s&&(s[0]&&a.rotateX(s[0]),s[1]&&a.rotateY(s[1]),s[2]&&a.rotateZ(s[2])),a.translate(n[0],n[1],n[2])}function qi(i,e,t,n=[0,0,0],r=20){return new xo(i,e,t,r).translate(0,t/2,0).translate(n[0],n[1],n[2])}function uf(i,e=[0,0,0],t=10){return new qr(i,t,Math.max(6,t-2)).translate(e[0],e[1],e[2])}function ll(i,e){let t=new nt(e),n=i.attributes.position.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r.set([t.r,t.g,t.b],s*3);return i.setAttribute("color",new qt(r,3)),i}function St(i,e,t,n,r=0){return r&&i.rotateY(r),i.translate(e,t,n)}function Cs(i,e,t,n,r=0){let s=new Lt(i.screen.w,i.screen.h).translate(0,i.screen.y,i.screen.z);return St(s,e,t,n,r)}var _a=null;function Ao(){return _a||(_a=Nw()),{base:_a.base.clone(),fabric:_a.fabric.clone()}}function Gp(){_a=null}function Nw(){let i=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2,s=Ft(.34,.03,.05,[.17,.07,0],.01);s.rotateY(r),i.push(s);let o=Math.cos(r)*.34,a=-Math.sin(r)*.34;i.push(qi(.035,.035,.05,[o,0,a],10))}let e=Nn([...i,qi(.032,.032,.34,[0,.08,0],12),Ft(.44,.03,.4,[0,.4,0],.01),Ft(.04,.24,.05,[0,.4,-.26],.01),Ft(.05,.04,.34,[-.29,.62,-.05],.015),Ft(.05,.04,.34,[.29,.62,-.05],.015),Ft(.03,.2,.03,[-.29,.44,-.05],.008),Ft(.03,.2,.03,[.29,.44,-.05],.008)]),t=Nn([Ft(.5,.09,.48,[0,.42,.02],.04),Ft(.46,.5,.07,[0,.66,-.27],.04,[-.12,0,0])]);return{base:e,fabric:t}}function wa(i,e){return{body:Nn([Ft(i+.06,e+.06,.045,[0,.15,0],.02),Ft(.09,.16999999999999998,.05,[0,0,-.045],.01),Ft(.34,.02,.22,[0,0,0],.01)]),screen:{w:i,h:e,y:.15+.03+e/2,z:.0235},top:.15+e+.06}}var ul=()=>Ft(.46,.022,.16,[0,0,0],.008),hl=()=>Ft(.06,.028,.1,[0,0,0],.025);function hf(){return{base:Ft(.5,.02,.34,[0,0,0],.01),lid:Ft(.5,.33,.015,[0,.02,-.16],.008,[-.22,0,0])}}var ts=()=>Nn([qi(.045,.04,.1,[0,0,0],14),Ft(.02,.06,.03,[.06,.02,0],.008)]);function fl(){return{body:Nn([qi(.09,.1,.02,[0,0,0],16),Ft(.025,.42,.025,[0,.02,0],.008,[.15,0,0]),Ft(.025,.36,.025,[.04,.4,.06],.008,[-.75,0,0]),qi(.02,.11,.14,[.04,.6,-.16],16).rotateX(0)]),bulb:uf(.035,[.04,.6,-.14],10)}}function ff(i=1){let e=i,t=[],n=[5144395,6066002,4288066,6922330];for(let r=0;r<9;r++){let s=r/9*Math.PI*2+r*.7,o=(.1+r%3*.05)*e,a=uf(.13*e,[Math.cos(s)*o,(.32+r%4*.08)*e,Math.sin(s)*o],8);a.scale(1,1.25,1),t.push(ll(a,n[r%n.length]))}return t.push(ll(uf(.16*e,[0,.5*e,0],8),n[1])),{pot:Nn([qi(.15*e,.11*e,.24*e,[0,0,0],16),qi(.155*e,.155*e,.03*e,[0,.24*e,0],16)]),leaves:Nn(t)}}function Wp(){return{shell:Nn([Ft(.4,.22,.26,[0,.02,0],.07),Ft(.46,.05,.04,[0,.13,-.12],.02)]),dark:Nn([Ft(.33,.14,.02,[0,.06,.135],.03),Ft(.3,.13,.05,[0,.055,-.15],.04),new As(.17,.018,8,24,Math.PI).rotateX(Math.PI/2).translate(0,.14,-.28)])}}var df=()=>Nn([new As(.05,.011,8,20).rotateX(-.9).translate(0,.07,.03),new Uc(.022,.09,4,10).rotateX(Math.PI/2-.25).translate(0,.03,-.03)]);function qp({materials:i}){let e=new wt,t=Qc.wallH,n=x=>(e.add(x.root),x),r=n(kt({size:[.3,t,10.3],at:[-5.15,0,-.15],material:i.paint,radius:.02,fx:"rise"})),s=n(kt({size:[10,t,.3],at:[0,0,-5.15],material:i.paint,radius:.02,fx:"rise"})),o=[],a=(x,b,M)=>{n(x),o.push({p:x,wallKey:b,order:M})},c=new N(.6,0,0),l=new N(0,0,.6);a(kt({size:[.06,1.05,10],at:[-4.97,0,0],material:i.wainscot,radius:.015,fx:"slide",dir:c,wire:!1}),"wallA",0),a(kt({size:[9.94,1.05,.06],at:[.03,0,-4.97],material:i.wainscot,radius:.015,fx:"slide",dir:l,wire:!1}),"wallB",0),a(kt({size:[.09,.03,10],at:[-4.955,1.05,0],material:i.brass,radius:.01,fx:"slide",dir:c,wire:!1,shadow:!1}),"wallA",1),a(kt({size:[9.94,.03,.09],at:[.03,1.05,-4.955],material:i.brass,radius:.01,fx:"slide",dir:l,wire:!1,shadow:!1}),"wallB",1),a(kt({size:[.04,.12,10],at:[-4.93,0,0],material:i.baseboard,radius:.01,fx:"slide",dir:c,wire:!1}),"wallA",1),a(kt({size:[9.94,.12,.04],at:[.03,0,-4.93],material:i.baseboard,radius:.01,fx:"slide",dir:l,wire:!1}),"wallB",1),a(kt({size:[.36,.05,10.36],at:[-5.15,t,-.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallA",2),a(kt({size:[10.06,.05,.36],at:[0,t,-5.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallB",2);let u=n(kt({size:[.4,t+.06,.4],at:[-4.8,0,-4.8],material:i.paint,radius:.03,fx:"rise"})),h=fi(zp(),.9),f=[],d=x=>(f.push(n(x)),x),m=d(kt({size:[.02,1.62,6],at:[-4.985,1.1,-.7],material:h,radius:.004,fx:"slide",dir:new N(.4,0,0),wire:!1,shadow:!1})),v=(x,b,M=i.plasticWhite)=>d(kt({size:x,at:b,material:M,radius:.01,fx:"drop",drop:1.2,wire:!1}));v([.1,.06,6.2],[-4.95,2.72,-.7]),v([.1,.05,6.2],[-4.95,1.08,-.7]),[-3.7,-1.7,.3,2.3].forEach(x=>v([.1,1.66,.07],[-4.95,1.08,x])),v([.26,.04,6.4],[-4.88,1.04,-.7],i.laminate),d(kt({size:[.03,.62,6],at:[-4.93,2.1,-.7],material:fi(Op(),.95),radius:.004,fx:"drop",drop:1,wire:!1,shadow:!1})),v([.1,.08,6.1],[-4.93,2.72,-.7],i.plasticWhite),d(kt({size:[3,1.4,.03],at:[1.1,.95,-4.97],material:fi(Fp(),1),radius:.008,fx:"slide",dir:new N(0,0,.5),wire:!1,shadow:!1})),v([3.1,1.5,.02],[1.1,.9,-4.99],i.steel),v([3,.04,.09],[1.1,.9,-4.93],i.steel),d(kt({size:[.6,.6,.01],at:[3.95,2.72,-4.985],geometry:new Nc(.3,40),material:fi(Up(),1),fx:"drop",drop:1,wire:!1,shadow:!1})),d(kt({size:[.66,.66,.05],at:[3.95,2.72,-4.975],geometry:new As(.31,.03,8,40),material:i.brass,fx:"drop",drop:1,wire:!1,shadow:!1})),d(kt({size:[1.3,2.2,.04],at:[3.85,0,-4.98],material:i.slab,radius:.006,fx:"slide",dir:new N(0,0,.5),wire:!1,shadow:!1})),v([.09,2.24,.14],[3.2,0,-4.93],i.woodDark),v([.09,2.24,.14],[4.5,0,-4.93],i.woodDark),v([1.4,.09,.14],[3.85,2.2,-4.93],i.woodDark);let g=d(kt({size:[1.02,2.1,.05],at:[4.42,0,-4.86],geometry:Ft(1.02,2.1,.05,[-.51,0,0],.012),material:i.wood,radius:.012,fx:"drop",drop:1.4,wire:!1}));g.root.rotation.y=.62;let p=d(kt({size:[.12,.04,.09],at:[4.42,1,-4.86],geometry:Ft(.12,.04,.09,[-.9,0,0],.01),material:i.brass,radius:.01,fx:"drop",drop:1.4,wire:!1,shadow:!1}));p.root.rotation.y=.62;let y={wallA:Dt.wallA,wallB:Dt.wallB,corner:Dt.corner};return{group:e,update(x){let b=S=>ft(x,...y[S]);r.set(b("wallA")),s.set(b("wallB")),u.set(b("corner"));for(let{p:S,wallKey:R,order:w}of o)S.set(ft(b(R),.35+w*.12,.85+w*.08));let M=ft(x,...Dt.glazing);f.forEach((S,R)=>S.set(ti(M,R,f.length,.7)));let E=Nt(ft(x,...Dt.unity));m.mat.color.setScalar(m.mat.userData.picture=fn(.8,1.15,E))}}}async function Xp({materials:i,rest:e}){let t=new wt,n=vn.deskX,r=[],s=[],o=x=>(t.add(x.root),r.push(x),x),a=x=>(t.add(x.root),s.push(x),x),c=x=>o(kt({size:[.76,.72,.04],at:[n,0,x],material:i.laminate,radius:.008,fx:"drop",drop:3.2})),l=_r(kp(),.6),u=x=>o(kt({size:[.5,.68,.7],at:[n-.15,0,x],material:l,radius:.012,fx:"drop",drop:3.2}));c(2.67),u(1.9),c(.55),c(-1.65),u(-3.45),c(-3.97),o(kt({size:[.84,.04,6.7],at:[n,.72,-.65],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1})),await e();let h=[{tex:So(),gain:.85},{tex:To(1),gain:.85},{tex:al(),gain:.85}],f=[-.12,.28,-.3],d=[-2.3,-.55,.95],m=cl(),v=[],g=[];for(let[x,b]of vn.deskStations.entries()){await e();let M=wa(.86,.52);a(Et(St(M.body,n-.05,.76,b,Math.PI/2),i.plastic,{shadow:!0})),a(Et(Cs(M,n-.05,.76,b,Math.PI/2),fi(h[x].tex,h[x].gain),{shadow:!1})),a(Et(St(ul(),n+.3,.76,b,Math.PI/2),_r(m,.5))),a(Et(St(hl(),n+.3,.76,b+.36),i.plastic)),a(Et(St(Ft(.22,.48,.46,[0,0,0],.02),n-.05,0,d[x],Math.PI/2),i.plastic,{drop:3})),await e();let E=Ao();await e();let S=-Math.PI/2+f[x];a(Et(St(E.base,n+1.15,0,b+.1,S),i.steelDark,{drop:3.4,shadow:!0})),a(Et(St(E.fabric,n+1.15,0,b+.1,S),x===1?i.fabricBlue:i.fabric,{drop:3.4,shadow:!0}))}await e();let p=fl();a(Et(St(p.body,n-.22,.76,vn.deskStations[0]-.62,Math.PI/2),i.steelDark));let y=a(Et(St(p.bulb,n-.22,.76,vn.deskStations[0]-.62,Math.PI/2),i.lampBulb.clone(),{shadow:!1}));return v.push(y),g.push(new N(n-.02,1.35,vn.deskStations[0]-.5)),a(Et(St(ts(),n+.28,.76,vn.deskStations[1]-.5),i.plasticWhite)),a(Et(St(Ft(.22,.03,.3,[0,0,0],.004),n+.3,.76,vn.deskStations[1]+.55,.3),i.paper)),a(Et(St(ts(),n+.25,.76,vn.deskStations[2]-.5,1.2),i.pot)),{group:t,lampPositions:g,bulbs:v,update(x){let b=ft(x,...Dt.desks);r.forEach((E,S)=>E.set(ti(b,S,r.length,.6)));let M=ft(x,...Dt.props);s.forEach((E,S)=>E.set(ti(M,S,s.length,.62)))}}}async function jp({materials:i,rest:e}){let t=new wt,n=[],r=[];[[-4.4,"#8593a6"],[-3.55,"#7c8f9c"]].forEach(([p,y])=>{let x=kt({size:[.8,2,.55],at:[p,0,-4.68],material:_r(Np(y),.5,.25),radius:.015,fx:"rise"});t.add(x.root),n.push(x)}),await e();let s=-2.05,o=-4.76,a=[.02,.55,1.05,1.55,2.03],c=Nn([Ft(.04,2.06,.38,[-.83,0,0],.006),Ft(.04,2.06,.38,[.83,0,0],.006),...a.map(p=>Ft(1.66,.03,.38,[0,p,0],.006))]),l=kt({size:[1.7,2.06,.38],at:[s,0,o],geometry:c,material:i.steel,fx:"rise"});t.add(l.root),n.push(l),await e();let u=[9187129,3103372,3042127,8092546,13672762,3356223,13222836],h=[11636322,10846810,12294768],f=[5597834,7304320,4942691],d=[],m=0,v=()=>Sn(m++*1.37+3.1);for(let[p,y]of a.slice(0,4).entries()){let x=-.78,b=y+.03;for(;x<.7;){let M,E,S,R;if(p===0?(M=.28+v()*.12,E=.26+v()*.1,S=.3,R=f[Math.floor(v()*f.length)]):p===2&&v()>.4?(M=.28+v()*.14,E=.3+v()*.12,S=.32,R=h[Math.floor(v()*h.length)]):(M=.05+v()*.04,E=.3+v()*.12,S=.27,R=u[Math.floor(v()*u.length)]),x+M>.8)break;d.push(ll(Ft(M,E,S,[x+M/2,b,0],.004),R)),x+=M+(p===0||p===2?.04:.005),p>=1&&v()>.9&&(x+=.16),await e()}}let g=kt({size:[1.7,1.7,.38],at:[s,0,o],geometry:Nn(d),material:i.vertex,radius:.01,fx:"drop",drop:2.6,wire:!1});return t.add(g.root),r.push(g),{group:t,update(p){let y=ft(p,...Dt.storage);n.forEach((x,b)=>x.set(ti(y,b,n.length,.5))),r.forEach(x=>x.set(ft(y,.55,1)))}}}async function Yp({materials:i,rest:e}){let[t,,n]=vn.island,r=new wt,s=[],o=[],a=d=>(r.add(d.root),s.push(d),d),c=d=>(r.add(d.root),o.push(d),d);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([d,m])=>a(kt({size:[.07,.71,.07],at:[t+d,0,n+m],material:i.steelDark,radius:.012,fx:"drop",drop:3.2,wire:!1}))),a(kt({size:[3.2,.05,1.1],at:[t,.71,n],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1}));let l=(d,m,v,g)=>{let p=new Lt(.46,.3).translate(0,.165,.009).rotateX(-.22).translate(0,.02,-.16);return St(p,d,m,v,g)};await e();let u=.76;c(Et(St(Ft(1.5,.006,.95,[0,0,0],.002),t-.25,u,n,.12),_r(Bp(),.9,0)));let h=hf(),f=hf();await e(),c(Et(St(h.base,t-1.1,u,n+.28),i.steel)),c(Et(St(h.lid,t-1.1,u,n+.28),i.steel)),c(Et(l(t-1.1,u,n+.28,0),fi(To(3),.85),{shadow:!1})),await e(),c(Et(St(f.base,t+1.15,u,n-.22,Math.PI),i.steel)),c(Et(St(f.lid,t+1.15,u,n-.22,Math.PI),i.steel)),c(Et(l(t+1.15,u,n-.22,Math.PI),fi(So(),.85),{shadow:!1})),await e(),c(Et(St(ts(),t+.55,u,n+.32,.8),i.plasticWhite)),c(Et(St(ts(),t-.1,u,n-.36,2.1),i.pot));for(let[d,m,v,g]of[[t-.45,n+1.1,Math.PI-.2,i.fabric],[t+.75,n+1,Math.PI+.4,i.fabricBlue],[t+.2,n-1.05,.15,i.fabric]]){await e();let p=Ao();await e(),c(Et(St(p.base,d,0,m,v),i.steelDark,{drop:3.4,shadow:!0})),c(Et(St(p.fabric,d,0,m,v),g,{drop:3.4,shadow:!0}))}return{group:r,update(d){let m=ft(d,...Dt.island);s.forEach((g,p)=>g.set(ti(m,p,s.length,.5)));let v=ft(d,...Dt.props);o.forEach((g,p)=>g.set(ti(v,p,o.length,.62)))}}}var Kp='"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif',kw=1024,Ow=614,pf={x:.895,y:.16,r:.085};function zw(i,e,t,n,r,s="left"){let o=[...e].map(l=>i.measureText(l).width),a=o.reduce((l,u)=>l+u,0)+r*(e.length-1),c=s==="center"?t-a/2:s==="right"?t-a:t;[...e].forEach((l,u)=>{i.fillText(l,c,n),c+=o[u]+r})}function Bw(i,e,t){i.textBaseline="alphabetic",i.fillStyle="#ff3355",i.beginPath(),i.arc(50,56,10,0,Math.PI*2),i.fill(),i.font=`700 28px ${Kp}`,i.fillStyle="rgba(255,240,240,0.92)",zw(i,"REC",70,66,4),i.save(),i.font=`700 92px ${Kp}`,i.shadowColor="rgba(255,51,85,0.75)",i.shadowBlur=28,i.fillStyle="#fff3f3",i.fillText("NeuroMaze",40,t-48),i.restore()}var Hw=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Vw=`
  uniform sampler2D uChrome;
  uniform float uOn;
  uniform float uTime;
  uniform float uHover;
  uniform float uTap;
  uniform float uFade;
  uniform vec3 uButton;
  varying vec2 vUv;
  void main() {
    // Power on like a CRT: a bright line opens into the picture.
    float open = smoothstep(0.08, 0.7, uOn);
    float halfOpen = max(open * 0.5, 0.003);
    if (uOn < 0.001 || abs(vUv.y - 0.5) > halfOpen) discard;
    vec2 uv = vec2(vUv.x, 0.5 + (vUv.y - 0.5) / max(open, 0.006));
    float show = uFade * smoothstep(0.6, 1.0, uOn);

    // The shade under the words, then the words. (vec4: a colour laid over what is there.)
    vec2 q = (vUv - 0.5) * vec2(1.0, 1.12);
    float shade = 0.72 * smoothstep(0.42, 0.0, vUv.y) + 0.30 * smoothstep(0.80, 1.0, vUv.y) + 0.30 * smoothstep(0.35, 0.72, length(q));
    vec4 c = vec4(vec3(0.0), min(shade, 0.85) * show);
    // Faint scanlines that roll slowly.
    c.a += (0.05 + 0.05 * sin(vUv.y * 980.0 - uTime * 4.0)) * uFade;
    vec4 chrome = texture2D(uChrome, uv);
    float ink = chrome.a * show;
    c = vec4(c.rgb * (1.0 - ink) + chrome.rgb * ink, c.a * (1.0 - ink) + ink);

    // The play button: a dark glass disc, a bright rim and a triangle,
    // lifting on hover; a ping leaves it every couple of seconds.
    vec2 p = (vUv - uButton.xy) * vec2(1.6667, 1.0);
    float r = length(p);
    float radius = uButton.z * (1.0 + 0.06 * uHover);
    float disc = 0.62 * (1.0 - smoothstep(radius - 0.004, radius, r)) * show;
    c = vec4(c.rgb * (1.0 - disc) + vec3(0.03, 0.01, 0.015) * disc, c.a * (1.0 - disc) + disc);
    float rim = smoothstep(radius - 0.010, radius - 0.005, r) * (1.0 - smoothstep(radius, radius + 0.004, r));
    vec2 t = p / radius;
    float tri = smoothstep(-0.36, -0.32, t.x) * (1.0 - smoothstep(-0.02, 0.02, abs(t.y) - (0.5 - t.x) * 0.58));
    c.rgb += vec3(1.0, 0.96, 0.94) * min(rim * 0.85 + tri * 0.95, 1.0) * (0.92 + 0.5 * uHover) * show;
    float period = mix(2.2, 1.3, uHover);
    float ping = fract(uTime / period);
    float ring = (1.0 - smoothstep(0.0, 0.006, abs(r - radius - ping * 0.09))) * (1.0 - ping) * (1.0 - ping);
    c.rgb += vec3(1.0, 0.55, 0.6) * ring * 0.9 * show;

    // Pressed: a soft white burst from the button, then the flight begins.
    float burst = 0.85 * (1.0 - smoothstep(uTap * 0.9, uTap * 0.9 + 0.12, r)) * (1.0 - uTap) * step(0.001, uTap) * uFade;
    c = vec4(c.rgb * (1.0 - burst) + vec3(1.0, 0.97, 0.95) * burst, c.a * (1.0 - burst) + burst);

    // The opening line glows as the picture comes up.
    float edge = 1.0 - smoothstep(0.0, 0.02, halfOpen - abs(vUv.y - 0.5));
    c.rgb += vec3(1.0, 0.92, 0.88) * edge * (1.0 - smoothstep(0.75, 1.0, open));
    gl_FragColor = c;
    #include <colorspace_fragment>
  }
`;function Zp(i,{w:e,h:t}){let n=Xn((h,f,d)=>Bw(h,f,d),kw,Ow,{redraw:!0}),r={uChrome:{value:n},uOn:{value:0},uTime:{value:0},uHover:{value:0},uTap:{value:0},uFade:{value:1},uButton:{value:new N(pf.x,pf.y,pf.r)}},s=new Mt({uniforms:r,vertexShader:Hw,fragmentShader:Vw,toneMapped:!1,transparent:!0,depthWrite:!1,blending:Gi,blendSrc:Qn,blendDst:ci,blendSrcAlpha:Rs,blendDstAlpha:ci}),o=new We(i);o.visible=!1;let a={mesh:new We(new Lt(e,t),s),textures:[n],fade(h){r.uFade.value=h}};a.mesh.frustumCulled=!1;let c=0,l=-1,u=0;return{mesh:o,glass:a,get open(){return r.uOn.value<.001?0:Math.max(Nt(ft(r.uOn.value,.08,.7)),.006)},setOn(h){r.uOn.value=h},setHover(h){c=h?1:0},press(){l=performance.now()},animate(h){let f=Math.min(.05,Math.max(0,h-u));u=h,r.uTime.value=h,r.uHover.value+=(c-r.uHover.value)*(1-Math.exp(-f*10)),r.uTap.value=l<0?0:Math.min(1,(performance.now()-l)/520),r.uTap.value>=1&&(l=-1)}}}async function $p({materials:i,rest:e}){let[t,,n]=vn.workstation,r=vn.tableTop,s=new wt,o=[],a=(w,_=s)=>(_.add(w.root),o.push(w),w),c=[];c.push(a(kt({size:[2.8,.05,1.3],at:[t,r-.05,n],material:i.wood,radius:.012,fx:"drop",drop:2.6,keepWire:.1}))),[-1.32,1.32].forEach(w=>c.push(a(kt({size:[.05,r-.05,1.1],at:[t+w,0,n],material:i.laminate,radius:.01,fx:"drop",drop:3.2})))),c.push(a(kt({size:[2.56,.42,.03],at:[t,.26,n-.5],material:i.laminate,radius:.008,fx:"drop",drop:3.2,wire:!1})));let l=c.map(w=>w.mat.color.clone());await e();let[u,h]=vn.monitorRel,f=t+u,d=n+h,m=wa(1,.6),v=new wt;s.add(v),a(Et(St(m.body,f,r,d),i.plastic,{shadow:!0}),v),a(Et(Cs(m,f,r,d),fi(So(),.9),{shadow:!1}),v);let g=new zt({map:al(),transparent:!0,opacity:0,depthWrite:!1}),p=new We(Cs(m,f,r,d),g);p.position.z=.0015,p.renderOrder=2,p.visible=!1,v.add(p);let y=Zp(Cs(m,f,r,d),m.screen);y.mesh.position.z=.003,v.add(y.mesh),await e();let x=wa(.86,.52);a(Et(St(x.body,t-.8,r,n-.38,.25),i.plastic,{shadow:!0})),a(Et(Cs(x,t-.8,r,n-.38,.25),fi(To(2),.85),{shadow:!1})),await e(),a(Et(St(ul(),t-.15,r,n+.12),_r(cl(),.5))),a(Et(St(hl(),t+.34,r,n+.14,.1),i.plastic)),await e();let b=Wp();await e(),a(Et(St(b.shell,t+1.02,r,n+.1,-.5),i.plasticWhite)),a(Et(St(b.dark,t+1.02,r,n+.1,-.5),i.plastic)),await e(),a(Et(St(df(),t+.9,r,n+.47,.6),i.plasticWhite)),a(Et(St(df(),t+1.1,r,n+.42,1.05),i.plasticWhite)),await e();let M=fl();a(Et(St(M.body,t-1.2,r,n-.42,.5),i.steelDark));let E=a(Et(St(M.bulb,t-1.2,r,n-.42,.5),i.lampBulb.clone(),{shadow:!1}));await e(),a(Et(St(ts(),t-1.02,r,n+.2,.4),i.plasticWhite)),a(Et(St(Ft(.22,.025,.3,[0,0,0],.004),t-.62,r,n+.32,.25),i.paper)),a(Et(St(Ft(.22,.48,.46,[0,0,0],.02),t+1,0,n-.22,-.2),i.plastic,{drop:3}));for(let[w,_,T,F]of[[t+1.35,n+1.3,Math.PI+.75,i.fabric],[t-.85,n+1.7,Math.PI-.55,i.fabricBlue]]){await e();let L=Ao();await e(),a(Et(St(L.base,w,0,_,T),i.steelDark,{drop:3.4,shadow:!0})),a(Et(St(L.fabric,w,0,_,T),F,{drop:3.4,shadow:!0}))}let S=m.top-.15,R={group:v,unityMat:g,preview:y,center:new N(f,r+.15+.03+.3,d+.03),bezel:{w:1.06,h:S,d:.045,cy:r+.15+S/2,z:d},x:f};return{group:s,target:R,desk:{top:{x:t,y:r,z:n,w:1.392,d:.642},things:[{x:f,z:d,w:.17,d:.11,h:.02},{x:t-.8,z:n-.38,w:.17,d:.11,h:.02,turn:.25},{x:t-.15,z:n+.12,w:.23,d:.08,h:.022},{x:t+.34,z:n+.14,w:.03,d:.05,h:.028,turn:.1},{x:t+1.02,z:n+.1,w:.18,d:.12,h:.22,turn:-.5},{x:t-.62,z:n+.32,w:.11,d:.15,h:.025,turn:.25},{x:t+.9,z:n+.46,w:.025,d:.07,h:.05,turn:.6},{x:t+1.1,z:n+.41,w:.025,d:.07,h:.05,turn:1.05},{x:t-1.02,z:n+.2,w:.035,d:.035,h:.1}]},lampPosition:new N(t-1.1,r+.75,n-.5),bulb:E,update(w){let _=ft(w,...Dt.workstation);o.forEach((F,L)=>F.set(ti(_,L,o.length,.68)));let T=Nt(ft(w,...Dt.screens));p.visible=T>.001,g.opacity=T,y.setOn(Nt(ft(w,...Dt.preview)))},shade(w){c.forEach((_,T)=>_.mat.color.copy(l[T]).multiplyScalar(1-(T?.92:.7)*w))},animate(w){y.animate(w)}}}async function Jp({materials:i,rest:e}){let t=new wt,n=[],r=o=>(t.add(o.root),n.push(o),o);for(let[o,a]of[[-2,.7],[.9,.62]]){await e();let c=ff(a);r(Et(St(c.pot,-4.85,1.08,o),i.pot)),r(Et(St(c.leaves,-4.85,1.08,o),i.vertex))}await e();let s=ff(1.7);return r(Et(St(s.pot,-4.2,0,3.9),i.pot,{drop:3})),r(Et(St(s.leaves,-4.2,0,3.9),i.vertex,{drop:3})),await e(),r(Et(qi(.17,.15,.4,[2.75,0,-4.6],18),i.steelDark,{drop:3})),r(Et(Nn([qi(.075,.075,.42,[3.02,.35,-4.72],14),qi(.03,.03,.08,[3.02,.77,-4.72],10)]),i.tape,{drop:3})),r(Et(St(Ft(.55,.42,.5,[0,0,0],.01),4.6,0,-4.45,.1),i.cardboard,{drop:3})),r(Et(St(Ft(.42,.3,.4,[0,0,0],.01),4.62,.42,-4.42,-.15),i.cardboard,{drop:3})),{group:t,update(o){let a=ft(o,...Dt.props);n.forEach((c,l)=>c.set(ti(a,l,n.length,.62)))}}}var Gw=.02;function Qp({top:i,glass:e,things:t,pictures:n}){let r={uRoom:{value:n.room},uNoise:{value:n.noise},uDark:{value:0},uAmount:{value:0},uGlass:{value:e},uRing:{value:new Te(n.back,n.scale)},uThing:{value:t.map(a=>new yt(a.x,a.z,a.w,a.d))},uTurn:{value:t.map(a=>new N(Math.cos(a.turn||0),Math.sin(a.turn||0),a.h))}},s=new Mt({uniforms:r,vertexShader:`
      varying vec3 vP;
      void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`
      uniform sampler2D uRoom, uNoise;
      uniform float uDark, uAmount;
      uniform vec3 uGlass;    // the middle of the screen
      uniform vec2 uRing;     // how deep behind it the picture lies, and how large it is
      uniform vec4 uThing[${t.length}];
      uniform vec3 uTurn[${t.length}];
      varying vec3 vP;
      vec3 room(vec2 at, int lod) {   // (soft between the points of a small size of the picture)
        vec2 size = vec2(textureSize(uRoom, lod)), p = at * size - 0.5, f = fract(p);
        vec2 a = f * (f * (3.0 - f) - 3.0) + 1.0, b = f * f * (3.0 * f - 6.0) + 4.0, d = f * f * f, l = a + b, h = 6.0 - l;
        vec2 n = (floor(p) - 0.5 + b / l) / size, m = (floor(p) + 1.5 + d / h) / size;
        return (l.y * (l.x * textureLod(uRoom, n, float(lod)).rgb + h.x * textureLod(uRoom, vec2(m.x, n.y), float(lod)).rgb)
          + h.y * (l.x * textureLod(uRoom, vec2(n.x, m.y), float(lod)).rgb + h.x * textureLod(uRoom, m, float(lod)).rgb)) / 36.0;
      }
      float box(vec2 p, vec2 b) { vec2 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
      void main() {
        // the screen's light: five parts of it, side by side
        float light = 0.0;
        for (int i = 0; i < 5; i++) {
          vec3 v = uGlass + vec3((float(i) - 2.0) * 0.2, 0.0, 0.0) - vP;
          float r2 = dot(v, v);
          light += max(-v.z, 0.0) * v.y / (r2 * r2);
        }
        light = light * 0.2 + 0.07;   // (and the glow of the room, behind the screen too)
        // the shadows of what stands in it
        for (int i = 0; i < ${t.length}; i++) {
          vec2 p = vP.xz - uThing[i].xy;
          float high = uTurn[i].z, reach = uThing[i].z + uThing[i].w + 2.2 * high + 0.03;
          if (dot(p, p) > reach * reach) continue;
          vec2 way = normalize(uThing[i].xy - uGlass.xz + vec2(0.0, 0.25));
          float c = uTurn[i].x, s = uTurn[i].y;
          vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y), w = vec2(c * way.x - s * way.y, s * way.x + c * way.y);
          float far = clamp(dot(p, way) / (high * 2.4 + 0.05), 0.0, 1.0);
          float lies = box(q - w * high * 0.8, uThing[i].zw + abs(w) * high * 0.75);
          light *= 1.0 - 0.72 * (1.0 - smoothstep(-0.25 * high, ${Gw} + high * 0.55, lies)) * (1.0 - 0.75 * far);
          light *= 1.0 - 0.75 * (1.0 - smoothstep(-0.004, 0.028, box(q, uThing[i].zw)));
        }
        // wood, with its grain along the table
        float grain = texture2D(uNoise, vec2(vP.x * 0.35, vP.z * 5.2)).r * 0.65 + texture2D(uNoise, vec2(vP.x * 1.3 + 0.4, vP.z * 21.0)).g * 0.35;
        vec3 c = vec3(0.57, 0.012, 0.040) * light * 0.95 * (0.62 + 0.72 * grain);
        // and in its varnish what is on the screen
        vec3 view = normalize(vP - cameraPosition), r = reflect(view, normalize(vec3((texture2D(uNoise, vP.xz * 0.9).gb - 0.5) * 0.02 + vec2(0.0, (grain - 0.5) * 0.02), 1.0).xzy));
        if (r.z < -0.01) {
          float t = (uGlass.z - vP.z) / r.z, blur = 0.02 + t * 0.10;
          vec2 q = vP.xy + r.xy * t - uGlass.xy;
          vec2 on = 1.0 - smoothstep(vec2(0.5, 0.3) - blur, vec2(0.5, 0.3) + blur, abs(q));
          vec2 deep = vP.xy + r.xy * ((uGlass.z + uRing.x - vP.z) / r.z) - uGlass.xy;
          float lod = clamp(log2(blur * 620.0), 0.0, 7.0), ring = length(deep) / 0.32;
          vec2 at = vec2(0.5) + deep * vec2(uRing.y, uRing.y * ${(1920/1080).toFixed(4)});
          vec3 seen = mix(room(at, int(lod)), room(at, int(lod) + 1), fract(lod));
          seen += vec3(1.0, 0.16, 0.42) * 0.9 * exp(-pow((ring - 1.02) / 0.20, 2.0)) + vec3(0.30, 0.10, 0.13) * (1.0 - smoothstep(0.5, 1.0, ring));
          c += seen * on.x * on.y * (0.05 + 0.95 * pow(1.0 - max(-view.y, 0.0), 5.0)) * (0.75 + 0.5 * grain);
        }
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * uAmount, uDark);
      }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:Gi,blendSrc:Qn,blendDst:ci,blendSrcAlpha:Rs,blendDstAlpha:Qn}),o=new We(new Lt(i.w*2,i.d*2).rotateX(-Math.PI/2),s);return o.position.set(i.x,i.y+6e-4,i.z),o.visible=!1,{group:o,update(a,c){o.visible=c>.001,r.uDark.value=a,r.uAmount.value=c}}}var mf=.045;function em({workstation:i,stage:e,onChange:t=()=>{},onOpen:n=()=>{},isAvailable:r=()=>!0}){let s=i.target,o=s.bezel,a=new wt,c=new zt({color:16760938,side:on,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),l=new We(new Eo(o.w,o.h,o.d,2,.02),c);l.position.set(s.x,o.cy,o.z),l.visible=!1,s.group.add(l);let u=new N(0,1,0),h=new zt({color:16773590,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new We(new xo(.006,.006,1,6).translate(0,.5,0),h);f.visible=!1,f.frustumCulled=!1;let d=new zt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),m=new We(new qr(.02,12,12),d);m.visible=!1,a.add(f,m);let v=document.createElement("button");v.className="lab-tag",v.type="button",v.disabled=!0,v.tabIndex=-1,v.setAttribute("aria-label","NeuroMaze: go to chapter 04, Creative works"),v.innerHTML='<span class="lab-tag__box"><i class="lab-tag__dot"></i><span class="lab-tag__name">NeuroMaze</span><span class="lab-tag__state">Up next \u2193</span></span>',e.parentElement.appendChild(v);let g=v.firstElementChild,p=!1,y=g.offsetWidth||190,x=()=>{if(p)return;let Pe=g.offsetWidth||190;Pe!==y&&(y=Pe,t())},b=typeof ResizeObserver<"u"?new ResizeObserver(x):null;b?.observe(g),b||window.addEventListener("resize",x,{passive:!0}),document.fonts?.ready.then(x),document.fonts?.addEventListener("loadingdone",x);let M=new N,E=new N,S=new N,R=new N,w=new N,_=new N,T=-1,F=!1,L=!1,O=NaN,P=0,z=NaN,Q=-1,B=-1,j=-1,q=!1,re=0,Se=-1,Ne=null,X=null,Y=!1,he=0,se=null,Me=null,ce=e.closest?.(".story")||e.parentElement,fe=new qc,Ve=new Te,$=()=>!p&&Me&&r()&&z>=Dt.hover[0],we=()=>{re++,t()},k=0,me=()=>{!$()||k||(s.preview.press(),v.classList.add("is-opening"),t(),k=setTimeout(()=>{k=0,v.classList.remove("is-opening"),p||n()},220))},ae=Pe=>{Pe!==Ne&&(Ne=Pe,s.preview.setHover(Pe===!0),ce.style.cursor=Pe?"pointer":"",we())};function Re(Pe){if(!$())return!1;let ie=e.getBoundingClientRect();return!ie.width||!ie.height||(Ve.set((Pe.clientX-ie.left)/ie.width*2-1,-(Pe.clientY-ie.top)/ie.height*2+1),Math.abs(Ve.x)>1||Math.abs(Ve.y)>1)?!1:(fe.setFromCamera(Ve,Me),fe.intersectObject(s.group,!0).some(Ee=>Ee.object.visible&&Ee.object!==l))}function de(Pe){X&&Math.hypot(Pe.clientX-X.x,Pe.clientY-X.y)>8&&(X=null),!(Pe.pointerType==="touch"||!$())&&(se={clientX:Pe.clientX,clientY:Pe.clientY},!he&&(he=requestAnimationFrame(()=>{he=0,!(!se||!$())&&ae(Re(se))})))}function ke(){se=null,ae(null)}function Fe(Pe){Y=!1;let ie=v.contains(Pe.target);Pe.isPrimary===!1||Pe.pointerType!=="touch"&&Pe.button!==0||!$()||!ie&&!Re(Pe)||(X={id:Pe.pointerId,x:Pe.clientX,y:Pe.clientY,at:performance.now(),progress:z,label:ie})}function I(Pe){let ie=X;if(X=null,!(!ie||Pe.pointerId!==ie.id||z!==ie.progress||performance.now()-ie.at>500||Math.hypot(Pe.clientX-ie.x,Pe.clientY-ie.y)>8||!(ie.label?v.contains(Pe.target):Re(Pe)))){if(ie.label){Y=!0;return}me()}}let A=()=>{X=null,Y=!1},Z=Pe=>{Pe.detail>0&&"PointerEvent"in window&&!Y||(Y=!1,me())},le=Pe=>ie=>{v.contains(ie.target)||Pe(ie)},V=le(de),W=le(Fe),ge=le(I),ye=le(A);v.addEventListener("click",Z),"PointerEvent"in window&&(ce.addEventListener("pointermove",V,{passive:!0}),ce.addEventListener("pointerleave",ke,{passive:!0}),ce.addEventListener("pointerdown",W,{passive:!0}),ce.addEventListener("pointerup",ge,{passive:!0}),ce.addEventListener("pointercancel",ye,{passive:!0}),v.addEventListener("pointermove",de,{passive:!0}),v.addEventListener("pointerdown",Fe,{passive:!0}),v.addEventListener("pointerup",I,{passive:!0}),v.addEventListener("pointercancel",A,{passive:!0}));function J(Pe,ie,Ee,Oe=!1,xe=0){Me=ie;let Ue=r();if(!Oe&&Pe!==z&&(z=Pe,X=null,Y=!1,Ne!==null&&(Ne=null,s.preview.setHover(!1),ce.style.cursor="",re++)),Pe===O&&xe===P&&Ee.w===Q&&Ee.h===B&&y===j&&Ue===q&&re===Se)return!1;O=Pe,P=xe;let et=Ee.w!==Q;Q=Ee.w,B=Ee.h,j=y,q=Ue,Se=re;let He=Pe>=Dt.hover[0],qe=Nt(ft(Pe,...Dt.select)),H=Math.max(qe,He&&Ne!==null?Number(Ne):Nt(ft(Pe,...Dt.hover))),ve=.0035+.0015*qe;l.visible=H>.001,l.scale.set(1+2*ve/o.w,1+2*ve/o.h,1+2*ve/o.d);let oe=1-Nt(ft(xe,...$r.label));c.opacity=(.55*H-.15*qe)*oe,s.group.position.y=mf*qe,s.unityMat.color.setScalar(1+.16*qe),ie.matrixWorld.extractBasis(R,w,_),M.copy(ie.position).addScaledVector(R,.8).addScaledVector(w,-.55).addScaledVector(_,-.7),S.copy(s.center).setY(s.center.y+s.group.position.y),E.subVectors(S,M);let be=E.length();E.divideScalar(be);let je=wo(H);f.visible=H>.001,f.position.copy(M),f.quaternion.setFromUnitVectors(u,E),f.scale.set(1,be*je,1),h.opacity=.34*H*(1-qe),f.visible=f.visible&&qe<.999,m.visible=je>.98&&qe<.999,m.position.copy(S),d.opacity=.9*H*(1-qe),m.scale.setScalar(1-.35*qe);let Xe=qe*oe;v.style.opacity=String(Xe);let dt=Ue&&He&&Xe>.001;if(v.disabled=!dt,v.tabIndex=dt?0:-1,v.classList.toggle("is-interactive",dt),Xe>.001){F||x(),S.set(s.x+o.w/2,o.cy+o.h/2+s.group.position.y,o.z).project(ie);let At=(S.x*.5+.5)*Ee.w,U=(-S.y*.5+.5)*Ee.h;(!xe||!F||et)&&(L=Ee.w-At-30-y-12<0),L?(S.set(s.x,o.cy+o.h/2+s.group.position.y,o.z).project(ie),At=Math.min(Ee.w-y/2-12,Math.max(y/2+12,(S.x*.5+.5)*Ee.w)),U=(-S.y*.5+.5)*Ee.h):At=Math.min(At,Ee.w-42-y),U=Math.max(L?140:96,U),v.classList.toggle("is-above",L),v.style.transform=`translate(${(At+(Ee.x||0)).toFixed(1)}px, ${(U+(Ee.y||0)).toFixed(1)}px)`}F=Xe>.001;let bt=Math.round(qe*100)/100;return bt!==T&&(T=bt,e.style.setProperty("--lab-focus",String(bt))),!0}return{group:a,update:J,stats:()=>({manualHover:Ne}),dispose(){p=!0,clearTimeout(k),ce.style.cursor="",b?.disconnect(),window.removeEventListener("resize",x),document.fonts?.removeEventListener("loadingdone",x),cancelAnimationFrame(he),ce.removeEventListener("pointermove",V),ce.removeEventListener("pointerleave",ke),ce.removeEventListener("pointerdown",W),ce.removeEventListener("pointerup",ge),ce.removeEventListener("pointercancel",ye),v.removeEventListener("pointermove",de),v.removeEventListener("pointerdown",Fe),v.removeEventListener("pointerup",I),v.removeEventListener("pointercancel",A),v.removeEventListener("click",Z),v.remove(),e.style.removeProperty("--lab-focus")}}}function nm({quality:i}){let e=new wt,t=tm([[0,"rgba(232,181,102,0.55)"],[.45,"rgba(201,113,63,0.18)"],[1,"rgba(201,113,63,0)"]]),n=new zt({map:t,transparent:!0,opacity:0,blending:Dn,depthWrite:!1,toneMapped:!1}),r=new We(new Lt(30,30).rotateX(-Math.PI/2),n);r.position.y=-.72,r.renderOrder=-2,e.add(r);let s=i.low?110:240,o=new Float32Array(s*3),a=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s*3);for(let d=0;d<s;d++)o[d*3]=(Sn(d*3.1)-.5)*20,o[d*3+1]=-.5,o[d*3+2]=(Sn(d*5.7)-.5)*20,a[d]=Sn(d*7.3),c[d]=.012+Sn(d*11.9)*.02;let u=new Pt;u.setAttribute("position",new qt(l,3));let h=new Es({size:.09,map:tm([[0,"rgba(255,240,215,1)"],[1,"rgba(255,240,215,0)"]]),color:ei.champagne,transparent:!0,opacity:0,blending:Dn,depthWrite:!1,toneMapped:!1,sizeAttenuation:!0}),f=new Hi(u,h);return f.frustumCulled=!1,e.add(f),{group:e,update(d,m){let v=Nt(ft(d,...Dt.slab));n.opacity=v*.12,h.opacity=v*.28;for(let g=0;g<s;g++){let p=(m*c[g]+a[g])%1;l[g*3]=o[g*3]+Math.sin(m*.15+a[g]*6.28)*.5,l[g*3+1]=o[g*3+1]+p*9,l[g*3+2]=o[g*3+2]+Math.cos(m*.12+a[g]*6.28)*.5}u.attributes.position.needsUpdate=!0}}}function tm(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);i.forEach(([s,o])=>n.addColorStop(s,o)),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new ui(e);return r.colorSpace=Vt,r}function Ww(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,t=i||e;return{low:t,maxDpr:2,shadowSize:t?1024:2048,bloom:!t}}function qw(){return Tt.shadowmap_pars_fragment=Tt.shadowmap_pars_fragment.replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`),Xc}async function im({canvas:i,stage:e,state:t,pause:n=null}){performance.mark("hiwi:start");let r=Ww(),s=document.documentElement.classList.contains("has-story"),o=!1,a=!0,c=0,l=new Mi({canvas:i,antialias:!r.bloom,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!s});l.debug.checkShaderErrors=!1,l.outputColorSpace=Vt,l.toneMapping=Wi,l.toneMappingExposure=1,l.shadowMap.enabled=!0;let u=!!window.SceneWeak;l.shadowMap.type=u?qw():Rh,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.setClearColor(ei.bg,1);let h=new sn;h.background=new nt(ei.bg),h.matrixWorldAutoUpdate=!1;let f=window.SceneIdle,d=Ie=>new Promise(Je=>setTimeout(Je,Ie));n||(n=(Ie=200,Je=900)=>f?f.quiet(Ie,Je):d(Ie));let m=t.buildLog=[],v=performance.now(),g=matchMedia("(pointer: coarse)").matches,p=performance.now(),y=async()=>{!g||performance.now()-p<6||t.visible||!f?.nextGap||(await f.nextGap(),p=performance.now())},x=async Ie=>{m.push({step:Ie,ms:Math.round(performance.now()-v)}),await n(),v=p=performance.now()},b=2.5,M=1.5,E=e.closest(".story"),S=(Ie=b,Je=M)=>{let vt=(E||e).getBoundingClientRect(),ct=window.innerHeight;return vt.top<ct*(1+Ie)&&vt.bottom>-ct*Je},R=typeof IntersectionObserver>"u"||S(),w=!R;w?l.setDrawingBufferSize(4,4,1):l.setDrawingBufferSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight),Math.min(window.devicePixelRatio||1,r.maxDpr)),await x("renderer");let _=lp(),T=new N,F=xp(T),{camera:L}=F,O=gp(h,r),P=O.group.children.find(Ie=>Ie.castShadow&&Ie.shadow),z=new Float64Array(48).fill(NaN),Q=P?[P.matrixWorld.elements,P.target.matrixWorld.elements,P.shadow.camera.projectionMatrix.elements]:[],B=Sp(),j=Vp({materials:_});await x("grid+floor");let q=qp({materials:_});await x("walls");let re=await Xp({materials:_,rest:y});await x("desks");let Se=await jp({materials:_,rest:y});await x("storage");let Ne=await Yp({materials:_,rest:y});await x("island");let X=await $p({materials:_,rest:y});await x("workstation");let Y=await Jp({materials:_,rest:y});await x("props");let he=nm({quality:r});Cp(),Gp(),await x("atmosphere");let se=()=>{},Me=em({workstation:X,stage:e,onChange:()=>se(),onOpen:()=>{if(window.WorksPlayer?.showGame?.(0))return;if(window.Steps){Steps.go(Steps.chapter("chapter-work").first);return}let Ie=matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("chapter-work")?.scrollIntoView({behavior:Ie?"auto":"smooth",block:"start"})},isAvailable:()=>!o&&a&&!document.hidden&&(!s||it())});[B,he,j,q,re,Se,Ne,X,Y,Me].forEach(Ie=>h.add(Ie.group)),O.setPractical(re.lampPositions[0],X.lampPosition),T.copy(X.target.center);let fe=[new N(0,.02,.5),new N(.3,.75,-4.1)].map(Ie=>Ie.add(T)),Ve=[...re.bulbs,X.bulb];await x("assemble"),await n(250,800,!0),v=performance.now(),ef(h,await fp(l)),await x("environment");let $=yp({renderer:l,glass:X.target.preview.glass,coarse:r.low,picture:async()=>location.protocol!=="file:"?"assets/works/neuromaze-room.webp":(await new Promise(Ie=>document.head.appendChild(Object.assign(document.createElement("script"),{src:"assets/works/neuromaze-room.js",onload:Ie,onerror:Ie}))),window.NeuroMazeRoom),onPicture:()=>{k=!0}}),we=Qp({...X.desk,glass:T,pictures:$.pictures});h.add(we.group);let k=!0,me=!0,ae=!1;await x("ring");function Re(){l.autoClear=!1,me?l.clearDepth():(l.state.buffers.color.setClear(...[...de?[.00152,.00152,.00212]:[5/255,5/255,7/255]].map(Je=>Je*$.night),de?0:1,!1),l.clear(),l.setClearColor(ei.bg,1));let Ie=l.getContext();de||Ie.colorMask(!0,!0,!0,!1),l.render($.scene,$.camera),de||Ie.colorMask(!0,!0,!0,!0),l.autoClear=!0}let de=r.bloom?Ep(l,h,L,Re):null,ke=!!de,Fe=Math.min(window.devicePixelRatio||1,r.maxDpr),I={w:0,h:0,x:0,y:0},A=0,Z=new Te,le=(Ie,Je,vt)=>(l.getDrawingBufferSize(Z),Z.x===Math.floor(Ie*vt)&&Z.y===Math.floor(Je*vt)&&l.getPixelRatio()===vt);function V(){if(o)return;let Ie=Math.max(1,e.clientWidth),Je=Math.max(1,e.clientHeight),vt=w?[4,4,1]:[Ie,Je,Fe],ct=le(...vt),Kt=Ie===I.w&&Je===I.h;if(!(Kt&&ct))return I.w=Ie,I.h=Je,I.x=e.offsetLeft,I.y=e.offsetTop,ct||l.setDrawingBufferSize(...vt),de?.setSize(...vt),Kt||(F.resize(Ie,Je),A++),W(),t.sharp=!1,(!s||ot>0&&Ke)&&Ye(),!0}function W(){let{fov:Ie,dist:Je}=F.end();$.layout(I.w,I.h,Ie,Je),k=!0}let ge=0,ye=!1,J=()=>{o||w||R&&!t.away||De||(clearTimeout(ge),ge=0,w=!0,t.sharp=!1,V())};window.SceneIdle?.holds("lab",J);function Pe(){clearTimeout(ge),ge=0,o||window.SceneIdle?.claim("lab"),!(!w||o)&&(w=!1,s&&(xe=$e()),V(),s&&!Ke&&El())}function ie(){w&&ye&&!t.away&&S(.25,.25)&&(R=!0,Pe())}function Ee(){R?(window.SceneIdle?.claim("lab"),clearTimeout(ge),ge=0,ye&&w&&!t.away&&(f?f.quiet(120,400):Promise.resolve()).then(()=>{R&&!t.away&&Pe()})):!De&&window.SceneIdle?.leaving("lab")?J():!w&&!ge&&(ge=setTimeout(()=>{if(ge=0,!o){if(De){Ee();return}(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{o||w||R||De||(w=!0,t.sharp=!1,V())})}},3e3))}let Oe=typeof ResizeObserver<"u"?new ResizeObserver(V):null;Oe?.observe(e),Oe||window.addEventListener("resize",V,{passive:!0});let xe=0,Ue=0,et=NaN,He=-1,qe=null,H=-1,ve=!1,oe=!1,be=0,je=0,Xe=[];function dt(){let Ie=0,Je=!1,vt=ct=>{Xe[Ie]!==ct&&(Xe[Ie]=ct,Je=!0),Ie++};return h.traverseVisible(ct=>{if(!ct.isMesh||!ct.castShadow)return;vt(ct.id),ct.isInstancedMesh&&vt(ct.instanceMatrix.version);let Kt=ct.matrixWorld.elements;for(let Rt=0;Rt<15;Rt++)Rt%4!==3&&vt(Kt[Rt])}),Xe.length!==Ie&&(Xe.length=Ie,Je=!0),Je}let bt=new nt(de?2360851:1770251),At=null,U=0;function ue(Ie){if(!(Ie===U&&!Ie)){if(U=Ie,!At){let Je=new Set;h.traverse(vt=>{vt.material&&!Array.isArray(vt.material)&&Je.add(vt.material)}),At=[...Je].filter(vt=>vt.userData.picture||vt.userData.reflects)}for(let Je of At)Je.userData.picture?Je.color.setRGB(1-.86*Ie,1-.975*Ie,1-.965*Ie).multiplyScalar(Je.userData.picture):Je.envMapIntensity=.55*(1-.9*Ie)}}let ze={fly:0};function _e(Ie,Je,vt=!1){let ct=s&&t.walk||ze,Kt=ct!==qe||ct.step!==H,Rt=Ie!==et||He!==A||Kt,ln=Nt(ft(Ie,...Dt.unity)),Cn=Math.min(1,ct.fly/$r.over),si=X.target.preview;if(me=ct.fly===0||$.view(ct).z>$.place.open,Rt&&me){B.update(Ie),j.update(Ie),q.update(Ie,Je),re.update(Ie),Se.update(Ie),Ne.update(Ie),Y.update(Ie);let ir=Nt(ft(Cn,...$r.lamps));Ve.forEach(Pg=>Pg.mat.emissiveIntensity=(.2+2.4*ln)*(1-ir));let Ir=Nt(ft(Cn,...$r.lights)),Oo=Nt(ft(Cn,...$r.glow));ue(Ir),h.background.setHex(ei.bg).lerp(bt,Oo),j.glow(Oo),we.update(Ir,Oo),X.shade(Oo),O.update({unity:ln,out:Ir,lamps:ir,glow:Oo,glowAt:fe})}me&&(he.update(Ie,Je),X.animate(Je)),Rt&&(X.update(Ie),T.y=X.target.center.y+mf,F.update(Ie,ct.fly>0?$.view(ct):null));let Zt=Me.update(Ie,L,I,vt,Cn);return Rt&&(de?.setGrade(ln*(1-.4*Nt(ft(Cn,...$r.glow)))),et=Ie,He=A,qe=ct,H=ct.step),ae=si.open>0,T.y=X.target.center.y+X.target.group.position.y,ae&&(Rt||k)&&$.update(ct,L,T,si.open),me?((Rt||Zt)&&(h.updateMatrixWorld(),je++,dt()&&(ve=!0)),ve&&(!u||oe||!Rt)?(l.shadowMap.needsUpdate=!0,ve=oe=!1):oe=ve,!0):Rt}let Ge=!1;function ne(){if(!P)return;P.updateWorldMatrix(!0,!1),P.target.updateWorldMatrix(!0,!1);let Ie=0;for(let Je of Q)for(let vt of Je)vt!==z[Ie]&&(z[Ie]=vt,l.shadowMap.needsUpdate=!0),Ie++;P.shadow.needsUpdate&&(l.shadowMap.needsUpdate=!0)}function pe(){for(;;)try{mp();return}catch(Ie){console.warn("HiWi lab: a picture could not be drawn \u2014",Ie)}}function Ce(Ie=!0){if(o||!a||w)return;pe(),ne();let Je=l.shadowMap.enabled&&l.shadowMap.needsUpdate;de?de.render(me,ae):(me&&l.render(h,L),ae&&Re()),k=!1,t.sharp=!0,Je&&be++,Ie&&!Ge&&(performance.mark("hiwi:live"),Ge=!0,e.classList.add("is-live"))}function Ye(Ie=!0){return o||!_e(xe,Ue)&&!k&&!Ie?!1:(Ce(),!0)}let De=!1,tt=0,mt=0,lt=0,st=!1,ot=0,ut=l.extensions.has("KHR_parallel_shader_compile"),Ke=!s,C=!1,G=()=>{},K=null,ee=0,D=()=>{},te=0,Ae=0,Le=e.parentElement,Be=()=>getComputedStyle(i).visibility!=="hidden"&&parseFloat(getComputedStyle(Le).opacity)>.01,Ze=()=>typeof t.visible=="boolean"?t.visible:Be(),it=()=>!o&&a&&st&&!document.hidden&&Ze();function $e(){return typeof t.override=="number"?t.override:t.progress}se=()=>{o||!a||!De&&(!s||it())&&(xe=$e(),Ye())};function at(Ie){if(o||!De)return;tt=requestAnimationFrame(at),t.tick?.(Ie);let Je=Ie-mt,vt=Math.min(.05,Je/1e3||.016);if(mt=Ie,Ue+=vt,!a||!st||document.hidden||(typeof t.visible=="boolean"?!t.visible:lt++%10===0&&!Be())){gi();return}let ct=xe;xe=$e(),(xe!==ct||t.walk?.step!==xt)&&(en=Ie),xt=t.walk?.step,Cr(Je),!(u&&Ie-en>200&&Ie-Bt<27)&&(Bt=Ie,Ye(!t.sharp||!Ge)&&ot++)}let Qe=0,xt=0,en=0,Bt=0,ht=0,An=!1,Wt=[];function ii(){if(An)return;An=!0;let Ie=[],Je=vt=>requestAnimationFrame(ct=>{vt&&Ie.push(ct-vt),Ie.length<30?Je(ct):ht=Ie.sort((Kt,Rt)=>Kt-Rt)[3]});Je(0)}function Cr(Ie){if(u||!ht||!(Ie>0)||Ie>250||Wt.push(Ie)<40)return;let Je=Wt.sort((ct,Kt)=>ct-Kt).slice(0,35);Wt.length=0,Qe=Je.reduce((ct,Kt)=>ct+Kt,0)/Je.length>Math.max(21,Math.min(ht,34)*1.28)?Qe+1:0,!(Qe<2)&&(u=!0,window.SceneWeak=1)}function zn(){if(!(o||!a||De)){if(!Ke){if(C)return;C=!0,vi=!0,Ns();let Ie=c;_e($e(),Ue),El().then(()=>{o||!a||Ie!==c||(performance.mark("hiwi:primed"),Ke=!0,C=!1,G())});return}Pe(),De=!0,mt=performance.now(),xe=$e(),tt=requestAnimationFrame(at)}}function gi(){De=!1,cancelAnimationFrame(tt),tt=0}if(s){let Ie=gi;D=()=>{if(clearTimeout(ee),ee=0,o||!a||!st||document.hidden){Ie();return}it()?zn():(Ie(),typeof t.visible!="boolean"&&(ee=setTimeout(D,200)))},document.addEventListener("visibilitychange",D),G=D,gi=()=>{Ie(),o||D()},typeof IntersectionObserver<"u"?(K=new IntersectionObserver(Je=>{o||(st=Je[Je.length-1].isIntersecting,st?D():gi())}),K.observe(e)):(st=!0,D()),E?.addEventListener("sceneprogress",D)}else xe=1,t.progress=1,te=requestAnimationFrame(()=>{te=0,V()}),document.fonts?.ready.then(()=>{o||(Ae=requestAnimationFrame(()=>{Ae=0,Ye()}))});function tn(Ie){o||(Ie.preventDefault(),a=!1,c++,Ke=!1,C=!1,ko=null,Rn.length=0,gi())}function ri(){o||(a=!0,ef(h,dp(l)),A++,l.shadowMap.needsUpdate=!0,s?G():Ye())}i.addEventListener("webglcontextlost",tn),i.addEventListener("webglcontextrestored",ri),V(),m.push({step:"post+size",ms:Math.round(performance.now()-v)});let Pr=new $t(1,1),Rn=[],Bn=t.prepareLog=[],vi=!1,Ns=()=>{},Sg=new Promise(Ie=>{Ns=Ie}),Fa=(Ie,Je=4e3)=>vi?Promise.resolve():Promise.race([Sg,n(Ie,Je)]);function ks(Ie,Je,vt=null){let ct=Je?null:Pr;if(!ut)return tl(l,{objects:Ie,camera:L,lights:vt,target:ct,gap:()=>f?.pauseUntil?f.pauseUntil(()=>vi,80,160):n(0,0)});let Kt=l.getRenderTarget();l.setRenderTarget(ct);try{return l.compileAsync(Ie,L,vt)}finally{l.setRenderTarget(Kt)}}function Tg(){let Ie={[Gn]:on,[on]:Gn,[Ct]:Ct},Je=new wt,vt=new Set;return h.traverse(ct=>{if(!ct.isMesh||!(ct.castShadow||ct.userData.shadowCaster)||!ct.material||Array.isArray(ct.material))return;let Kt=ct.material,Rt=Kt.shadowSide??Ie[Kt.side],ln=[Rt,!!Kt.map,!!ct.isInstancedMesh,!!ct.instanceColor].join();if(vt.has(ln))return;vt.add(ln);let Cn=new sa({depthPacking:Wh,side:Rt,map:Kt.map||null}),si=ct.isInstancedMesh?new Gr(ct.geometry,Cn,1):new We(ct.geometry,Cn);ct.instanceColor&&(si.instanceColor=ct.instanceColor),Je.add(si)}),Rn.push(Je),Je}let Ml=null;function fd(Ie){let Je=new wt;Ml||(Ml=new Lt(2,2));for(let[vt,ct]of de.programs())ct===Ie&&Je.add(new We(Ml,vt));return Rn.push(Je),Je}function Ag(Ie){Ie.traverse(Je=>{let vt=Je.material?Array.isArray(Je.material)?Je.material:[Je.material]:[];for(let ct of vt)l.properties.get(ct).currentProgram?.getUniforms()})}function Rg(){let Ie=new Set;return h.traverse(Je=>{let vt=Je.material?Array.isArray(Je.material)?Je.material:[Je.material]:[];for(let ct of vt){let Kt=[...Object.values(ct),...Object.values(ct.uniforms||{}).map(Rt=>Rt?.value)];for(let Rt of Kt)Rt?.isTexture&&!Rt.isRenderTargetTexture&&Ie.add(Rt)}}),[...Ie]}async function Cg(Ie){if(Ge||g)return;let Je=new sn,vt=de?new $t(8,8,{type:wn}):null;Je.matrixWorldAutoUpdate=!1,Je.fog=h.fog,Je.environment=h.environment;let ct=[],Kt=[],Rt=[],ln=new Set,Cn={visible:{value:!0},frustumCulled:{value:!1},children:{value:[]},matrixWorldAutoUpdate:{value:!1}};h.updateMatrixWorld(),h.traverse(Zt=>{if(Zt.isLight)ct.push(Object.create(Zt,Cn));else if((Zt.isMesh||Zt.isPoints||Zt.isLine||Zt.isSprite)&&Zt.material){let ir=Array.isArray(Zt.material)?Zt.material[0]:Zt.material,Ir=[l.properties.get(ir).currentProgram?.id,ir.side,ir.transparent,ir.blending,!!Zt.castShadow].join();(ln.has(Ir)?Rt:Kt).push(Object.create(Zt,Cn)),ln.add(Ir)}});let si=[];for(let Zt=0;Zt<Kt.length;Zt+=3)si.push(Kt.slice(Zt,Zt+3));for(let Zt=0;Zt<Rt.length;Zt+=40)si.push(Rt.slice(Zt,Zt+40));si.push(null),dd=si.length;try{for(let Zt of si){if(!Ie())return;let ir=l.getRenderTarget();l.setRenderTarget(vt);try{Zt?(Je.children=[...ct,...Zt],l.shadowMap.needsUpdate=!0,l.render(Je,L)):($.update(ze,L,T,1),$.scene.traverse(Ir=>{Ir.visible=!0}),l.render($.scene,$.camera),k=!0)}finally{l.setRenderTarget(ir)}await yr(l,400),f?.nextGap&&await f.nextGap()}Ie()&&!Ge&&(de?.render(!0,!0),await yr(l,400))}finally{Je.children=[],vt?.dispose(),l.shadowMap.needsUpdate=!0}}let dd=0,ko=null;function El(){if(ko)return ko;let Ie=c;return ko=(async()=>{let Je=[...h.children.filter(Rt=>!Rt.isLight).map((Rt,ln)=>[`room${ln}`,()=>ks(Rt,!de,h),!0]),["room",()=>ks(h,!de)],["ring",()=>ks($.scene,!de)],["shadows",()=>ks(Tg(),!1,h)],de&&["post",()=>ks(fd(!1),!1).then(()=>ks(fd(!0),!0))]].filter(Boolean),vt=[],ct=performance.now();for(let[Rt,ln,Cn]of Je){if(await Fa(300),o||Ie!==c)return!1;let si=performance.now(),Zt=ln();if(Bn.push({step:Rt,sync:Math.round(performance.now()-si)}),Cn&&ut){vt.push(Zt);continue}await Promise.all(vt.splice(0)),await Zt,Bn.push({step:Rt,ms:Math.round(performance.now()-ct),programs:l.info.programs?.length})}await Promise.race([$.ready,d(4e3)]);for(let Rt of[h,$.scene,...Rn]){if(await Fa(150,1500),o||Ie!==c)return!1;let ln=performance.now();Ag(Rt),Bn.push({step:"firstUse",ms:Math.round(performance.now()-ln)})}for(let Rt of[...Rg(),...$.textures()]){if(await Fa(150,1500),o||Ie!==c)return!1;let ln=performance.now();try{pp(Rt)}catch(Cn){console.warn("HiWi lab: a picture could not be drawn \u2014",Cn)}l.initTexture(Rt),Bn.push({step:"texture",ms:Math.round(performance.now()-ln)})}Bn.push({step:"textures",programs:l.info.programs?.length}),await Fa(150,1500);let Kt=performance.now();try{await Cg(()=>!o&&a&&Ie===c)}catch(Rt){console.warn("HiWi lab: first drawing skipped \u2014",Rt)}return Bn.push({step:"firstDrawing",turns:dd,ms:Math.round(performance.now()-Kt),programs:l.info.programs?.length}),!0})().catch(Je=>(o||console.warn("HiWi lab: shader preparation skipped \u2014",Je),!1)),ko}t.ring={layout:()=>{V()||W()},fit:()=>Ee()};let pd=s?El():Promise.resolve(!1);s||$.ready.then(()=>Ye()),pd.then(()=>{ye=!0,Ee()});let Sl=null;return typeof IntersectionObserver<"u"&&(Sl=new IntersectionObserver(Ie=>{R=Ie[Ie.length-1].isIntersecting,R&&ii(),Ee()},{rootMargin:`${M*100}% 0px ${b*100}% 0px`}),Sl.observe(E||e),window.addEventListener("scroll",ie,{passive:!0})),{warm:pd,renderer:l,scene:h,camera:L,quality:r,workstation:X,screenRect(){let Ie=X.target.preview.mesh,Je=e.getBoundingClientRect();Ie.geometry.boundingBox||Ie.geometry.computeBoundingBox();let vt=Ie.geometry.boundingBox;Ie.updateWorldMatrix(!0,!1);let ct=[vt.min.x,vt.max.x].flatMap(ln=>[vt.min.y,vt.max.y].map(Cn=>new N(ln,Cn,(vt.min.z+vt.max.z)/2).applyMatrix4(Ie.matrixWorld).project(L))),Kt=ct.map(ln=>Je.left+(ln.x*.5+.5)*Je.width),Rt=ct.map(ln=>Je.top+(-ln.y*.5+.5)*Je.height);return{x:Math.min(...Kt),y:Math.min(...Rt),width:Math.max(...Kt)-Math.min(...Kt),height:Math.max(...Rt)-Math.min(...Rt)}},stats:()=>({running:De,inView:st,drawn:ot,dpr:Fe,bloom:ke,L:xe,shadowUpdates:be,matrixUpdates:je,contextAvailable:a,parked:w,light:u,gap:ht,manualInput:Me.stats()}),tune:({dpr:Ie,bloom:Je,shadows:vt}={})=>{o||(typeof Ie=="number"&&(Fe=Ie),typeof Je=="boolean"&&de&&(ke=Je,de.setBloom(Je)),typeof vt=="boolean"&&(l.shadowMap.enabled=vt,l.shadowMap.needsUpdate=!0,h.traverse(ct=>ct.material&&(ct.material.needsUpdate=!0))),!V()&&!De&&(!s||ot>0)&&Ye())},dispose(){o||(o=!0,gi(),clearTimeout(ee),Ns(),Pr.dispose(),cancelAnimationFrame(te),cancelAnimationFrame(Ae),Oe?.disconnect(),window.removeEventListener("resize",V),K?.disconnect(),Sl?.disconnect(),window.removeEventListener("scroll",ie),clearTimeout(ge),E?.removeEventListener("sceneprogress",D),document.removeEventListener("visibilitychange",D),i.removeEventListener("webglcontextlost",tn),i.removeEventListener("webglcontextrestored",ri),Me.dispose(),t.ring=null,$.dispose(),de?.dispose(),l.dispose())}}}var di=Ai.clamp,gf=(i,e,t)=>{let n=di((t-i)/(e-i),0,1);return n*n*(3-2*n)};function Xw(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(window.innerWidth,window.innerHeight)<721,t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||8,r=i||e||t<=4||n<=4;return{low:r,count:t<=2?3500:r?5500:12e3,maxDpr:t<=2?1:r?1.25:1.5,pointSize:r?1.8:1.7}}function sm(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function jw(i){let e=i.bounds,n=e?.min?.length===3&&e?.max?.length===3&&e.min.every((o,a)=>Number.isFinite(o)&&Number.isFinite(e.max[a])&&(a===2?e.max[a]>=o:e.max[a]>o))?new gn(new N().fromArray(e.min),new N().fromArray(e.max)):new gn().setFromBufferAttribute(new qt(i.positions,3)),r=n.getCenter(new N),s=n.getSize(new N);if(n.isEmpty()||!Number.isFinite(s.x+s.y)||s.x<=0||s.y<=0)throw new Error("Portrait geometry has no visible surface");return{center:r,size:s}}function Yw(i,e,t){let n=sm(6270189),r=i.positions,s=i.indices,o=Math.floor(s.length/3),a=new Float64Array(o),c=0;for(let v=0;v<o;v++){let g=s[v*3]*3,p=s[v*3+1]*3,y=s[v*3+2]*3,x=((r[g+1]+r[p+1]+r[y+1])/3-e.center.y)/e.size.y+.5,b=1+2.5*gf(.45,.82,x),M=Math.abs((r[p]-r[g])*(r[y+1]-r[g+1])-(r[p+1]-r[g+1])*(r[y]-r[g]));c+=M*b,a[v]=c}if(!Number.isFinite(c)||c<=0)throw new Error("Portrait geometry has no triangles");let l=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t*4),d=new nt;for(let v=0;v<t;v++){let g=n()*c,p=0,y=o-1;for(;p<y;){let L=p+y>>>1;a[L]<g?p=L+1:y=L}let x=[s[p*3],s[p*3+1],s[p*3+2]],b=Math.sqrt(n()),M=n(),E=[1-b,b*(1-M),b*M],S=0,R=0,w=0,_=0,T=0;for(let L=0;L<3;L++){let O=x[L]*3,P=E[L];S+=r[O]*P,R+=r[O+1]*P,w+=i.colors[O]*P,_+=i.colors[O+1]*P,T+=i.colors[O+2]*P}l.set([S-e.center.x,R-e.center.y,0],v*3),d.setRGB(w,_,T,Vt),u.set([d.r,d.g,d.b],v*3),h.set([(n()-.5)*1.7,n(),n()-.5],v*3);let F=1-di((R-e.center.y)/e.size.y+.5,0,1);f.set([n(),.55+Math.pow(n(),5)*1.4,n()<.045?1:0,F],v*4)}let m=new Pt;return m.setAttribute("position",new qt(l,3)),m.setAttribute("color",new qt(u,3)),m.setAttribute("aCloud",new qt(h,3)),m.setAttribute("aSeed",new qt(f,4)),m.setDrawRange(0,t),m}var Kw=`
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
`,rm=`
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
`;function Zw(i){let e=i.groupIds.length,t=new Float32Array(i.colors.length),n=new Float32Array(e*4),r=new nt,s=sm(2119680269);for(let a=0;a<e;a++)r.setRGB(i.colors[a*3],i.colors[a*3+1],i.colors[a*3+2],Vt),t.set([r.r,r.g,r.b],a*3),n.set([s(),s(),s(),s()],a*4);let o=new Pt;return o.setAttribute("position",new qt(i.positions,3)),o.setAttribute("color",new qt(t,3)),o.setAttribute("aGroup",new qt(i.groupIds,1)),o.setAttribute("aSeed",new qt(n,4)),o}var $w=`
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
`;function om({canvas:i,container:e=i?.parentElement,state:t,portraitData:n,assetUrl:r,loadPortraitData:s,onError:o,settle:a}){if(!i||!e||!t)throw new Error("Portrait requires canvas, container, and state");let c=Xw(),l=new Mi({canvas:i,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});l.debug.checkShaderErrors=!1,l.outputColorSpace=Vt,l.toneMapping=yi,l.setClearColor(0,0),l.autoClear=!1,l.debug.onShaderError=(U,ue,ze,_e)=>{let Ge=U.getProgramInfoLog(ue)||U.getShaderInfoLog(ze)||U.getShaderInfoLog(_e);throw new Error(`Portrait shader compilation failed: ${Ge||"unknown driver error"}`)};let u=new sn,h=new Jn(-1,1,1,-1,.1,2e3);h.position.z=1e3;let f=U=>l.extensions.has("KHR_parallel_shader_compile")?l.compileAsync(U,h):Promise.resolve(l.compile(U,h)),d=Math.min(window.devicePixelRatio||1,c.maxDpr),m=c.count,v,g,p,y,x=64,b=0,M=0,E=0,S=!1,R=!1,w=!1,_=!0,T=0,F=!0,L=!1,O=!1,P=0,z=0,Q=0,B=0,j=0,q=0,re=0,Se=0,Ne=[],X=matchMedia("(prefers-reduced-motion: reduce)"),Y=!X.matches,he=1e3/(c.low?30:45),se=0,Me=0,ce=0,fe=new Te,Ve=new Te,$=!1,we=0,k=!1,me=0;function ae(){return!R&&!w&&S&&_&&!document.hidden}function Re(){return di(Number(t.exitProgress)||0,0,1)}function de(){return di(Number(t.workProgress)||0,0,1)}function ke(U){return t.textEnabled!==!1&&y&&(Number(t.textProgress?.[U])||0)>0&&(Number(t.textOpacity?.[U])||0)<1}function Fe(){if(t.workActive)return de()>0&&de()<.85;let U=Re();return U>0?U<1:(Number(t.progress)||0)>0&&(Number(t.photoOpacity)||0)<1}function I(){if(!p||t.textEnabled===!1)return!1;if(t.workActive)return de()>0&&(Number(t.workOpacity)||0)<1;let U=Re();return U>0?U<1:[0,1,2].some(ke)}function A(){return ae()&&t.visible&&(Fe()||I())}function Z(){if(!A()||!Y)return!1;let U=Number(t.progress)||0;return t.workActive?de()>0&&de()<.98:Re()>0?Re()<.99:U>.035&&U<.9||[0,1,2].some(ue=>ke(ue)&&(Number(t.textProgress[ue])||0)<.98)}function le(){!T&&ae()&&(F&&A()||L||Z())&&(T=requestAnimationFrame(Pe))}function V(U=!1){if(R)return;let ue=t.frame,ze=t.viewport,_e=t.portal,Ge=[t.progress,t.visible,t.photoOpacity,t.interactive,ue?.x,ue?.y,ue?.width,ue?.height,ze?.width,ze?.height,_e?.x,_e?.y,_e?.width,_e?.height,_e?.mix,t.exitProgress,t.exitTarget?.x,t.exitTarget?.y,t.workActive,t.textEnabled,t.workProgress,t.workOpacity,t.workOrigin?.x,t.workOrigin?.y,t.workOrigin?.width,t.workOrigin?.height,t.workOffset?.x,t.workOffset?.y,...[0,1,2].flatMap(ne=>[t.textProgress?.[ne],t.textOpacity?.[ne],t.textOffsets?.[ne]?.x,t.textOffsets?.[ne]?.y])];(U||Ge.some((ne,pe)=>ne!==Ne[pe]))&&(F=!0),Ne=Ge,A()||(T&&cancelAnimationFrame(T),T=0,Q=0,Me=0,se=0,L=O,we=0,Ee()),t.interactive===!1&&Ee(),ze&&(ze.width!==P||ze.height!==z)&&W(),le()}function W(){if(R)return;let U=e.getBoundingClientRect(),ue=t.viewport,ze=Math.max(1,Math.round(ue?.width||U.width||window.innerWidth)),_e=Math.max(1,Math.round(ue?.height||U.height||window.innerHeight));(ze!==P||_e!==z||l.getPixelRatio()!==d)&&(P=ze,z=_e,l.setPixelRatio(d),l.setSize(P,z,!1),h.left=-P/2,h.right=P/2,h.top=z/2,h.bottom=-z/2,h.updateProjectionMatrix(),F=!0),le()}function ge(){let U=t.frame||{x:0,y:0,width:P,height:z},ue=Number.isFinite(U.x)?U.x:0,ze=Number.isFinite(U.y)?U.y:0,_e=Math.max(1,Number.isFinite(U.width)?U.width:P),Ge=Math.max(1,Number.isFinite(U.height)?U.height:z),ne=Math.max(v.size.y,v.size.x/(_e/Ge))*.55,pe=g.material.uniforms;pe.uTargetScale.value=Ge/(2*ne),pe.uTargetCenter.value.set(ue+_e/2-P/2,z/2-ze-Ge/2);let Ce=t.portal,Ye=Ce&&[Ce.x,Ce.y,Ce.width,Ce.height].every(Number.isFinite)&&Ce.width>0&&Ce.height>0,De=Ye?di(Number(Ce.mix)||0,0,1):1,tt=Ye?Ai.lerp(Ce.width,P,De):P,mt=Ye?Ai.lerp(Ce.height,z,De):z,lt=Ye?Ce.x*(1-De):0,st=Ye?Ce.y*(1-De):0;pe.uViewport.value.set(tt,mt),pe.uFieldCenter.value.set(lt+tt/2-P/2,z/2-st-mt/2);let ot=t.exitTarget||{x:P/2,y:z/2};pe.uExitTarget.value.set(ot.x-P/2,z/2-ot.y);let ut=t.workOrigin||{x:P/2,y:z/2,width:P*.4,height:z*.3};pe.uWorkOrigin.value.set(ut.x+ut.width/2-P/2,z/2-ut.y-ut.height/2,ut.width,ut.height);let Ke=t.workOffset||{x:P/2,y:z/2},C=y?.groupBounds?.[3]||{width:1,height:1};if(pe.uWorkTarget.value.set(Ke.x+C.width/2-P/2,z/2-Ke.y-C.height/2),p){let G=p.material.uniforms;G.uCanvas.value.set(P,z),G.uFieldCenter.value.copy(pe.uFieldCenter.value),G.uFieldSize.value.copy(pe.uViewport.value),G.uExitTarget.value.copy(pe.uExitTarget.value),G.uWorkOrigin.value.copy(pe.uWorkOrigin.value),G.uTextProgress.value.set(...[0,1,2].map(K=>di(Number(t.textProgress?.[K])||0,0,1)),de()),G.uTextOpacity.value.set(...[0,1,2].map(K=>di(Number(t.textOpacity?.[K])||0,0,1)),di(Number(t.workOpacity)||0,0,1)),G.uTextOffsets.value.forEach((K,ee)=>{let D=ee===3?Ke:t.textOffsets?.[ee];K.set(Number(D?.x)||0,Number(D?.y)||0)})}}function ye(){l.setViewport(0,0,P,z),l.clear(!0,!1,!1),O=!1,L=!1,re=0}function J(){t.noAdapt||q>=2||(m=Math.max(2400,Math.floor(m*.72)),g.geometry.setDrawRange(0,m),d=Math.max(.8,d-.2),q++,W(),B=0)}function Pe(U){if(T=0,!ae()){Q=0,Me=0,se=0;return}if(!A()){L&&ye(),F=!1,Q=0,Me=0,se=0;return}let ue=Z(),ze=F;if(!ze&&(!ue||U<se-.5)){ue&&le();return}let _e=Me?Math.min(.06,Math.max(0,(U-Me)/1e3)):0;Me=U,ue&&(ce+=_e),k&&U>=me&&(k=!1),fe.lerp(Ve,1-Math.exp(-_e*14));let Ge=k&&ue&&t.interactive!==!1?1:0;we+=(Ge-we)*(1-Math.exp(-_e*(Ge?14:4.3))),we<.001&&!Ge&&(we=0);let ne=di(Number(t.progress)||0,0,1),pe=t.workActive||Re()>0?1:1-di(Number(t.photoOpacity)||0,0,1),Ce=g.material.uniforms;if(Ce.uProgress.value=ne,Ce.uPixelRatio.value=d,Ce.uOpacity.value=pe,Ce.uTime.value=ce,Ce.uMotionStrength.value=Y?t.workActive||Re()>0?1:gf(.035,.12,ne)*(1-gf(.74,.9,ne)):0,Ce.uPointer.value.copy(fe),Ce.uPointerStrength.value=we,Ce.uExitProgress.value=Re(),Ce.uWorkProgress.value=de(),Ce.uWorkMode.value=t.workActive?1:0,g.visible=Fe(),g.geometry.setDrawRange(0,t.workActive?Math.min(m,c.low?280:480):m),p){let lt=p.material.uniforms;lt.uTime.value=ce,lt.uPixelRatio.value=d,lt.uMotionStrength.value=Y?1:0,lt.uPointerStrength.value=we,lt.uPointer.value.copy(fe),lt.uExitProgress.value=Re(),lt.uWorkMode.value=t.workActive?1:0,p.visible=I()}ge();let Ye=performance.now();ye();try{l.render(u,h)}catch(lt){bt(),o?.(lt);return}re=l.info.render.calls,O=g.visible||!!p?.visible,j++,F=!1;let De=U-Q,tt=performance.now()-Ye,mt=Math.max(ze?1e3/60:he,window.SceneIdle?.pace()||0);Q&&De<150&&(ue||Math.abs(ne-Se)>5e-4)&&(B=De>mt*1.8||tt>20?B+1:Math.max(0,B-2),B>=18&&J()),Q=U,Se=ne,se=ze||!se?U+he:Math.max(se+he,U+1),(F||ue)&&le()}function ie(U){return!!U?.closest?.('nav, .nav-wrap, a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable], [data-no-particles]')}function Ee(){k=!1,me=0}function Oe(U,ue,ze,_e=!1){if(!Z()||t.interactive===!1||ie(U.target)){Ee();return}Ve.set(ue-P/2,z/2-ze),(!$||we<.001)&&fe.copy(Ve),$=!0,k=!0,me=_e?1/0:performance.now()+700,F=!0,le()}function xe(U){if(U.isPrimary===!1||U.pointerType==="mouse"&&U.buttons>1){Ee();return}Oe(U,U.clientX,U.clientY,U.pointerType==="touch")}function Ue(U){!U.relatedTarget&&U.pointerType!=="touch"&&Ee()}function et(U){if(U.touches.length!==1){Ee();return}let ue=U.touches[0];Oe(U,ue.clientX,ue.clientY,!0)}function He(){Y=!X.matches,Ee(),we=0,Me=0,se=0,V(!0)}function qe(){Q=0,V(!0)}function H(U){U.preventDefault(),w=!0,V(),o?.(new Error("Portrait WebGL context was lost"))}function ve(){w=!1,V(!0)}window.addEventListener("pointermove",xe,{passive:!0}),window.addEventListener("pointerdown",xe,{passive:!0}),window.addEventListener("pointerup",Ee,{passive:!0}),window.addEventListener("pointercancel",Ee,{passive:!0}),window.addEventListener("pointerout",Ue,{passive:!0}),window.addEventListener("touchstart",et,{passive:!0}),window.addEventListener("touchmove",et,{passive:!0}),window.addEventListener("touchend",Ee,{passive:!0}),window.addEventListener("touchcancel",Ee,{passive:!0}),window.addEventListener("blur",Ee),X.addEventListener?X.addEventListener("change",He):X.addListener(He),document.addEventListener("visibilitychange",qe),i.addEventListener("webglcontextlost",H),i.addEventListener("webglcontextrestored",ve);let oe=typeof ResizeObserver<"u"?new ResizeObserver(W):null;oe?.observe(e),oe||window.addEventListener("resize",W);let be=typeof IntersectionObserver<"u"?new IntersectionObserver(U=>{_=U.some(ue=>ue.isIntersecting),V(!0)}):null;be?.observe(i),W();let je=Promise.resolve().then(()=>n??s?.(r)).then(async U=>{if(R)throw new Error("Portrait was disposed before loading finished");if(!U?.positions?.length||U.positions.length%3||!U.indices?.length||U.indices.length%3||U.colors?.length!==U.positions.length)throw new Error("Portrait asset must include matching positions/colors and triangle indices");v=jw(U),E=U.indices.length/3;let ue=Yw(U,v,c.count),ze=l.getContext();if(x=ze.getParameter(ze.ALIASED_POINT_SIZE_RANGE)[1],g=new Hi(ue,new Mt({uniforms:{uProgress:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uOpacity:{value:0},uPointSize:{value:c.pointSize},uPixelRatio:{value:d},uPointLimit:{value:x},uTargetScale:{value:1},uBottomY:{value:-v.size.y*.5},uPortraitHeight:{value:v.size.y},uPortraitWidth:{value:v.size.x},uExitProgress:{value:0},uWorkProgress:{value:0},uWorkMode:{value:0},uExitTarget:{value:new Te},uWorkTarget:{value:new Te},uWorkOrigin:{value:new yt},uTargetCenter:{value:new Te},uViewport:{value:new Te(P,z)},uFieldCenter:{value:new Te},uPointer:{value:new Te}},vertexShader:Kw,fragmentShader:rm,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),g.frustumCulled=!1,u.add(g),W(),ge(),await f(u),await a?.(),R)throw new Error("Portrait was disposed before shader preparation finished");return ye(),l.render(u,h),S=!0,V(!0),At}).catch(U=>{throw R||(bt(),o?.(U)),U});async function Xe(U){if(await je,R)throw new Error("Portrait has been disposed");if(!U?.positions?.length||U.positions.length%3||U.colors?.length!==U.positions.length||U.groupIds?.length!==U.positions.length/3||U.groupBounds?.length!==4)throw new Error("Text targets require matching positions/colors/groups and four group bounds");let ue=++M,ze=c.low?1800:4e3;if(U.groupIds.length>ze)throw new Error(`Text targets exceed the ${ze}-point device budget`);let _e=Zw(U),Ge=new Mt({uniforms:{uTextProgress:{value:new yt},uTextOpacity:{value:new yt(1,1,1,1)},uTextOffsets:{value:Array.from({length:4},()=>new Te)},uTextBounds:{value:U.groupBounds.map(Ce=>new Te(Ce.width,Ce.height))},uCanvas:{value:new Te(P,z)},uFieldCenter:{value:new Te},uFieldSize:{value:new Te(P,z)},uExitTarget:{value:new Te},uWorkOrigin:{value:new yt},uPointer:{value:new Te},uExitProgress:{value:0},uWorkMode:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uPointSize:{value:c.low?1.65:1.6},uPixelRatio:{value:d},uPointLimit:{value:x},uOpacity:{value:1}},vertexShader:$w,fragmentShader:rm,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),ne=new Hi(_e,Ge);ne.frustumCulled=!1,ne.visible=!1;let pe=new sn;pe.add(ne);try{if(ne.visible=!0,await f(pe),ne.visible=!1,await a?.(),R)throw new Error("Portrait disposed while preparing text")}catch(Ce){throw pe.remove(ne),_e.dispose(),Ge.dispose(),Ce}return pe.remove(ne),ue!==M?(_e.dispose(),Ge.dispose(),U.groupBounds):(u.add(ne),p&&(u.remove(p),p.geometry.dispose(),p.material.dispose()),p=ne,y=U,b=U.groupIds.length,ge(),V(!0),U.groupBounds)}function dt(){let U=di(Number(t.progress)||0,0,1),ue=di(Number(t.photoOpacity)||0,0,1),ze=t.visible?t.workActive?"work-title":Re()>0&&Re()<1?"intro-disintegration":I()&&ue===1?"text-assembly":ue===1?"photo":U<=.005?"waiting":U<.58?"rising-stars":U<.9?"face-assembly":U<.94?"settled-dots":"photo-crossfade":"hidden";return{ready:S,visible:!!t.visible,running:!!T,particles:m,textParticles:b,textBudget:c.low?1800:4e3,textEnabled:t.textEnabled!==!1,textGroups:y?.groupBounds.map(_e=>_e.count)||[],textProgress:[0,1,2].map(_e=>Number(t.textProgress?.[_e])||0),textOpacity:[0,1,2].map(_e=>Number(t.textOpacity?.[_e])||0),exitProgress:Re(),workActive:!!t.workActive,workProgress:de(),workOpacity:di(Number(t.workOpacity)||0,0,1),dpr:d,drawCalls:re,renderedFrames:j,qualityReductions:q,sourceTriangles:E,geometries:l.info.memory.geometries,textures:l.info.memory.textures,kind:"photographic-particles",interactive:Z()&&t.interactive!==!1,motionActive:Z(),motionEnabled:Y,ambientFps:c.low?30:45,motionTime:ce,pointerStrength:we,pointerActive:k,portalFramed:!!t.portal,progress:U,photoOpacity:ue,phase:ze}}function bt(){R||(R=!0,T&&cancelAnimationFrame(T),T=0,oe?.disconnect(),be?.disconnect(),window.removeEventListener("resize",W),window.removeEventListener("pointermove",xe),window.removeEventListener("pointerdown",xe),window.removeEventListener("pointerup",Ee),window.removeEventListener("pointercancel",Ee),window.removeEventListener("pointerout",Ue),window.removeEventListener("touchstart",et),window.removeEventListener("touchmove",et),window.removeEventListener("touchend",Ee),window.removeEventListener("touchcancel",Ee),window.removeEventListener("blur",Ee),X.removeEventListener?X.removeEventListener("change",He):X.removeListener(He),document.removeEventListener("visibilitychange",qe),i.removeEventListener("webglcontextlost",H),i.removeEventListener("webglcontextrestored",ve),g?.geometry.dispose(),g?.material.dispose(),p?.geometry.dispose(),p?.material.dispose(),l.dispose(),l.forceContextLoss())}let At={ready:je,update:V,resize:W,setTextTargets:Xe,stats:dt,dispose:bt};return At}var dl=new Map,Jw=[[439,49],[446,57],[454,61],[457,65],[464,69],[477,73],[515,77],[527,81],[529,85],[531,89],[534,93],[563,97],[570,101],[573,105],[573,109],[572,113],[570,117],[569,121],[569,125],[569,129],[572,133],[573,137],[571,141],[573,145],[575,149],[576,153],[576,157],[576,161],[576,165],[575,169],[575,173],[575,177],[574,181],[576,185],[574,189],[583,193],[588,197],[588,201],[588,205],[588,209],[587,213],[583,217],[580,221],[578,225],[578,229],[577,233],[574,237],[572,241],[570,245],[567,249],[562,253],[561,257],[566,261],[570,265],[572,269],[572,273],[572,277],[572,281],[570,285],[566,289],[559,293],[559,297],[560,301],[559,305],[551,309],[548,313],[546,317],[543,321],[540,325],[538,329],[533,333],[528,337],[517,341],[517,345],[517,349],[517,353],[518,357],[520,361],[522,365],[527,369],[530,373],[532,377],[535,381],[541,385],[545,389],[550,393],[555,397],[559,401],[565,405],[571,409],[577,413],[584,417],[592,421],[598,425],[605,429],[611,433],[618,437],[624,441],[630,445],[636,449],[642,453],[647,457],[652,461],[658,465],[662,469],[667,473],[673,477],[678,481],[682,485],[686,489],[689,493],[692,497],[694,501],[697,505],[699,509],[701,513],[703,517],[705,521],[707,525],[709,529],[710,533],[710,537],[711,541],[711,545],[711,549],[711,553],[711,557],[711,561],[712,565],[712,569],[712,573],[713,577],[714,581],[714,585],[714,589],[714,593],[715,597],[715,601],[715,605],[714,609],[714,613],[713,617],[712,621],[711,625],[710,629],[709,633],[708,637],[707,641],[707,645],[706,649],[705,653],[704,657],[702,661],[701,665],[699,669],[697,673],[696,677],[694,681],[693,685],[692,689],[691,693],[689,697],[689,700],[150,700],[150,697],[150,693],[150,689],[150,685],[150,681],[150,677],[150,673],[150,669],[150,665],[150,661],[150,657],[150,653],[150,649],[150,645],[150,641],[151,637],[153,633],[156,629],[157,625],[157,621],[158,617],[157,613],[157,609],[157,605],[158,601],[159,597],[161,593],[163,589],[165,585],[167,581],[168,577],[169,573],[171,569],[173,565],[175,561],[176,557],[177,553],[178,549],[181,545],[183,541],[185,537],[188,533],[190,529],[193,525],[196,521],[198,517],[200,513],[204,509],[207,505],[211,501],[215,497],[216,493],[218,489],[220,485],[224,481],[231,477],[243,473],[253,469],[262,465],[271,461],[279,457],[290,453],[298,449],[305,445],[314,441],[321,437],[326,433],[332,429],[340,425],[351,421],[358,417],[363,413],[368,409],[373,405],[376,401],[377,397],[377,393],[377,389],[377,385],[376,381],[376,377],[376,373],[376,369],[375,365],[374,361],[375,357],[373,353],[368,349],[364,345],[361,341],[358,337],[357,333],[354,329],[351,325],[351,321],[349,317],[348,313],[346,309],[345,305],[340,301],[333,297],[339,293],[332,289],[327,285],[321,281],[319,277],[330,273],[327,269],[325,265],[325,261],[323,257],[326,253],[328,249],[327,245],[326,241],[325,237],[323,233],[321,229],[318,225],[314,221],[298,217],[295,213],[295,209],[296,205],[297,201],[301,197],[298,193],[299,189],[300,185],[309,181],[311,177],[318,173],[316,169],[308,165],[308,161],[307,157],[305,153],[302,149],[302,145],[303,141],[305,137],[307,133],[310,129],[312,125],[316,121],[333,117],[335,113],[336,109],[344,105],[350,101],[349,97],[359,93],[361,89],[362,85],[368,81],[377,77],[378,73],[395,69],[405,65],[418,61],[423,57],[430,49]];function Qw(i,e){let t=[];for(let n=0;n<i.length;n++){let r=i[(n+i.length-1)%i.length],s=i[n],o=r[1]<=e,a=s[1]<=e;if(o!==a){let c=(e-r[1])/(s[1]-r[1]);t.push([r[0]+(s[0]-r[0])*c,e])}a&&t.push(s.slice())}return t}function e2(i,e=1.25){let t=i.map((o,a)=>{let c=i[(a+i.length-1)%i.length],l=i[(a+1)%i.length],u=Math.hypot(o[0]-c[0],o[1]-c[1]),h=Math.hypot(l[0]-o[0],l[1]-o[1]),f=Math.min(e,u*.35,h*.35);return{point:o,enter:o.map((d,m)=>d+(c[m]-d)*f/u),leave:o.map((d,m)=>d+(l[m]-d)*f/h)}}),n=[],r=o=>o.map(a=>Number(a.toFixed(3))).join(","),s=[`M${r(t[0].enter)}`];for(let{point:o,enter:a,leave:c}of t){s.push(`L${r(a)}Q${r(o)} ${r(c)}`),n.push(a);for(let l of[.25,.5,.75,1])n.push(o.map((u,h)=>(1-l)**2*a[h]+2*(1-l)*l*u+l**2*c[h]))}return{samples:n,path:s.join("")+"Z"}}var lm=e2(Jw),um=Qw(lm.samples,700),er={left:150,top:37,width:662.9574468085107,height:663},{left:hm,top:fm}=er,am=um.map(([i,e])=>[(i-hm)/er.width,(e-fm)/er.height]),t2=`<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${lm.path}"/></svg>`,n2=`url("data:image/svg+xml,${encodeURIComponent(t2)}")`,vf=Object.freeze({sourceWidth:1672,sourceHeight:941,sourceRect:er,sourceContour:um,normalizedContour:am,maskImage:n2,aspect:er.width/er.height,clipPath:`polygon(${am.map(([i,e])=>`${(i*100).toFixed(6)}% ${(e*100).toFixed(6)}%`).join(",")})`,imageCss:{width:`${(1672/er.width*100).toFixed(6)}%`,height:`${(941/er.height*100).toFixed(6)}%`,left:`${(-hm/er.width*100).toFixed(6)}%`,top:`${(-fm/er.height*100).toFixed(6)}%`}});function Ma(i){return i.reason||new DOMException("Portrait loading was cancelled.","AbortError")}function i2(i,e){return e?e.aborted?Promise.reject(Ma(e)):new Promise((t,n)=>{let r=()=>n(Ma(e));e.addEventListener("abort",r,{once:!0}),i.then(t,n).finally(()=>e.removeEventListener("abort",r))}):i}function r2(i){if(dl.has(i.href))return dl.get(i.href);let e=new Promise((t,n)=>{let r=document.createElement("script");r.async=!0,r.src=i.href,r.onload=()=>{r.remove();let s=globalThis.PortraitEmbeddedData;if(s?.version!==7||s.encoding!=="base64"||typeof s.data!="string"){n(new Error("Invalid embedded portrait asset."));return}try{let o=atob(s.data),a=new Uint8Array(o.length);for(let c=0;c<o.length;c++)a[c]=o.charCodeAt(c);globalThis.PortraitEmbeddedData===s&&delete globalThis.PortraitEmbeddedData,t(a.buffer)}catch(o){n(o)}},r.onerror=()=>{r.remove(),n(new Error("Embedded portrait asset unavailable."))},document.head.append(r)});return dl.set(i.href,e),e.catch(()=>dl.delete(i.href)),e}function cm(i,{textureUrl:e=""}={}){let t=new DataView(i);if(i.byteLength<40||t.getUint32(0,!1)!==1380208689)throw new Error("Invalid portrait asset.");let n=t.getUint32(4,!0),r=t.getUint32(8,!0);if(t.getUint32(36,!0)!==1||!n||n>=65536||r%3||i.byteLength!==40+n*13+r*2)throw new Error("Unsupported portrait asset layout.");let o=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),a=[0,1,2].map(d=>t.getFloat32(24+d*4,!0));if(o.some((d,m)=>!Number.isFinite(d)||!Number.isFinite(a[m])||a[m]<=d))throw new Error("Invalid portrait bounds.");let c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),h=new Uint16Array(r),f=40;for(let d=0;d<c.length;d++){let m=d%3;c[d]=o[m]+t.getUint16(f,!0)/65535*(a[m]-o[m]),f+=2}for(let d=0;d<u.length;d++)u[d]=t.getUint16(f,!0)/65535,f+=2;for(let d=0;d<l.length;d++)l[d]=t.getUint8(f++)/255;for(let d=0;d<r;d++)if(h[d]=t.getUint16(f,!0),f+=2,h[d]>=n)throw new Error("Invalid portrait triangle.");return{positions:c,colors:l,uvs:u,indices:h,textureUrl:e,bounds:{min:o,max:a},presentation:vf,kind:"photo-depth-approximation"}}async function dm({signal:i,baseUrl:e}={}){let t=new URL(e||"assets/face/",document.baseURI),n=new URL("portrait-depth.bin.gz?v=7",t),r=new URL("portrait-depth.bin?v=7",t),s=new URL("../roshan-portrait.webp",t).href;if(i?.aborted)throw Ma(i);if(t.protocol==="file:"){let u=new URL("portrait-data.js?v=7",t),h=await i2(r2(u),i);if(i?.aborted)throw Ma(i);return cm(h,{textureUrl:s})}let a=await fetch(typeof DecompressionStream=="function"?n:r,{signal:i,cache:"force-cache"});if(!a.ok)throw new Error(`Portrait asset unavailable (${a.status}).`);let c=await a.arrayBuffer(),l=new Uint8Array(c,0,Math.min(c.byteLength,2));if(l[0]===31&&l[1]===139&&(c=await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i?.aborted)throw Ma(i);return cm(c,{textureUrl:s})}function s2(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function o2(i){let e=i.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);return e?[Number(e[1])/255,Number(e[2])/255,Number(e[3])/255]:[.9,.91,.94]}function a2(i,e){return e.textTransform==="uppercase"?i.toUpperCase():e.textTransform==="lowercase"?i.toLowerCase():i}function c2(i,e){if(!i)return null;let t=i.getBoundingClientRect(),n=t.width,r=t.height;if(n<=0||r<=0||t.width<=0||t.height<=0)return null;let s=t.width/n,o=t.height/r,a=3,c=Math.min(1,4096/(n+a*2),4096/(r+a*2)),l=document.createElement("canvas");l.width=Math.max(1,Math.ceil((n+a*2)*c)),l.height=Math.max(1,Math.ceil((r+a*2)*c));let u=l.getContext("2d",{willReadFrequently:!0});if(!u)return null;u.scale(c,c),u.textBaseline="alphabetic";let h=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),f=document.createRange(),d;for(;d=h.nextNode();){let p=d.parentElement;if(!p||p.closest('[aria-hidden="true"], [data-particle-decoration], script, style'))continue;let y=getComputedStyle(p);if(y.display==="none")continue;u.font=`${y.fontStyle} ${y.fontWeight} ${y.fontSize} ${y.fontFamily}`,u.fillStyle=y.color;let x=u.measureText("Hg"),b=parseFloat(y.fontSize)||16,M=x.fontBoundingBoxAscent??x.actualBoundingBoxAscent??b*.8,E=x.fontBoundingBoxDescent??x.actualBoundingBoxDescent??b*.2;for(let S=0;S<d.length;){let w=d.textContent.codePointAt(S)>65535?2:1,_=d.textContent.slice(S,S+w);f.setStart(d,S),f.setEnd(d,S+w);let T=f.getBoundingClientRect();if(S+=w,!_.trim()||T.width<=0||T.height<=0)continue;let F=(T.left-t.left)/s,L=(T.top-t.top)/o,O=T.height/o,P=L+(O-M-E)*.5+M;u.fillText(a2(_,y),F+a,P+a)}}f.detach?.();let m=u.getImageData(0,0,l.width,l.height).data,v=[],g=Math.max(1,Math.round(c*1.7));for(let p=0;p<l.height;p+=g)for(let y=0;y<l.width;y+=g){let x=(p*l.width+y)*4;m[x+3]<80||v.push([(y+.5)/c-a,(p+.5)/c-a,m[x]/255,m[x+1]/255,m[x+2]/255])}return{group:e,width:n,height:r,candidates:v,color:o2(getComputedStyle(i).color)}}async function pm(i,{maxPoints:e=4e3}={}){await document.fonts?.ready;let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<721||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,n=Math.max(0,Math.min(t?1800:4e3,Math.floor(e))),r=Array.from({length:4},(v,g)=>c2(i[g],g)),s=r.reduce((v,g)=>v+(g?.candidates.length||0),0),o=r.map(v=>Math.sqrt(v?.candidates.length||0)),a=o.reduce((v,g)=>v+g,0),c=r.map(v=>({width:v?.width||1,height:v?.height||1,count:0})),l=[],u=Math.min(n,s),h=s2(2119695054);r.forEach((v,g)=>{if(!v?.candidates.length||!u)return;let p=o.slice(g).reduce((x,b)=>x+b,0),y=Math.min(v.candidates.length,p>0?Math.max(1,Math.round(u*o[g]/p)):0);for(let x=0;x<y;x++){let b=Math.min(v.candidates.length-1,Math.floor((x+h())*v.candidates.length/y));l.push({group:g,value:v.candidates[b]})}c[g].count=y,u-=y});let f=new Float32Array(l.length*3),d=new Float32Array(l.length*3),m=new Float32Array(l.length);return l.forEach(({group:v,value:g},p)=>{f.set([g[0],g[1],0],p*3),d.set(g.slice(2,5),p*3),m[p]=v}),{positions:f,colors:d,groupIds:m,groupBounds:c,count:l.length,colorSpace:"srgb",totalWeight:a}}var is=class extends xr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ef(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Of(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Zr.extractUrlBase(e);o=Zr.resolveURL(l,this.path)}else o=Zr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new ma(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bm){try{o[Ht.KHR_BINARY_GLTF]=new zf(e)}catch(h){r&&r(h);return}s=JSON.parse(o[Ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Xf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Ht.KHR_MATERIALS_UNLIT:o[h]=new wf;break;case Ht.KHR_DRACO_MESH_COMPRESSION:o[h]=new Bf(s,this.dracoLoader);break;case Ht.KHR_TEXTURE_TRANSFORM:o[h]=new Hf;break;case Ht.KHR_MESH_QUANTIZATION:o[h]=new Vf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function l2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_f=class{constructor(e){this.parser=e,this.name=Ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new nt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Un);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ti(u),l.distance=h;break;case"spot":l=new Hc(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Mr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},wf=class{constructor(){this.name=Ht.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let r=[];e.color=new nt(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Un),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Vt))}return Promise.all(r)}},Mf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new nt(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Vt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new nt().setRGB(a[0],a[1],a[2],Un),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new nt().setRGB(a[0],a[1],a[2],Un),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Vt)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=Ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=Ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Uf=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Nf=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kf=class{constructor(e){this.name=Ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Of=class{constructor(e){this.name=Ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==Pi.TRIANGLES&&l.mode!==Pi.TRIANGLE_STRIP&&l.mode!==Pi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let v=new pt,g=new N,p=new Zn,y=new N(1,1,1),x=new Gr(m.geometry,m.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,v.compose(g,p,y));for(let b in c)if(b==="_COLOR_0"){let M=c[b];x.instanceColor=new Ji(M.array,M.itemSize,M.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,c[b]);an.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},bm="glTF",Ea=12,mm={JSON:1313821514,BIN:5130562},zf=class{constructor(e){this.name=Ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ea,s=new DataView(e,Ea),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===mm.JSON){let l=new Uint8Array(e,Ea+o,a);this.content=n.decode(l)}else if(c===mm.BIN){let l=Ea+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Wf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Wf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Ro[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(d)},a,l,Un,f)})})}},Hf=class{constructor(){this.name=Ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vf=class{constructor(){this.name=Ht.KHR_MESH_QUANTIZATION}},pl=class extends Xr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,y=1-g,x=p-f+h;for(let b=0;b!==a;b++){let M=o[v+b+a],E=o[v+b+c]*u,S=o[m+b+a],R=o[m+b]*u;s[b]=y*M+x*E+g*S+p*R}return s}},u2=new Zn,Gf=class extends pl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return u2.fromArray(s).normalize().toArray(s),s}},Pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gm={9728:Ln,9729:dn,9984:Nh,9985:Ko,9986:Qs,9987:hn},vm={33071:Oi,33648:bs,10497:Wn},xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h2={CUBICSPLINE:void 0,LINEAR:po,STEP:fo},bf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function f2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),i.DefaultMaterial}function Ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function d2(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function p2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m2(i){let e,t=i.extensions&&i.extensions[Ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yf(t.attributes):e=i.indices+":"+yf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+yf(i.targets[n]);return e}function yf(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var v2=new pt,Xf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Bc(this.options.manager):this.textureLoader=new Gc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ma(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Ps(s,a,r),Mr(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ht.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Zr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=xf[r.type],a=Ro[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new qt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=xf[r.type],l=Ro[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,v,g;if(d&&d!==h){let p=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(y);x||(v=new l(a,p*d,r.count*d/u),x=new oa(v,d/u),t.cache.add(y,x)),g=new aa(x,c,f%d/u,m)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),g=new qt(v,c,m);if(r.sparse!==void 0){let p=xf.SCALAR,y=Ro[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,M=new y(o[1],x,r.sparse.count*p),E=new l(o[2],b,r.sparse.count*c);a!==null&&(g=new qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,R=M.length;S<R;S++){let w=M[S];if(g.setX(w,E[S*c]),c>=2&&g.setY(w,E[S*c+1]),c>=3&&g.setZ(w,E[S*c+2]),c>=4&&g.setW(w,E[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=gm[f.magFilter]||dn,u.minFilter=gm[f.minFilter]||hn,u.wrapS=vm[f.wrapS]||Wn,u.wrapT=vm[f.wrapT]||Wn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ln&&u.minFilter!==dn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new mn(v);g.needsUpdate=!0,f(g)}),t.load(Zr.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Mr(h,o),h.userData.mimeType=o.mimeType||g2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Es,$n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ws,$n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Fn}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Ht.KHR_MATERIALS_UNLIT]){let h=r[Ht.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new nt(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Un),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Vt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ct);let u=s.alphaMode||bf.OPAQUE;if(u===bf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===bf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Te(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==zt){let h=s.emissiveFactor;a.emissive=new nt().setRGB(h[0],h[1],h[2],Un)}return s.emissiveTexture!==void 0&&o!==zt&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Vt)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Mr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ps(r,h,s),h})}createUniqueName(e){let t=rn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return xm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=m2(l),h=r[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Ht.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=xm(new Pt,l,t),r[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?f2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],g=o[d],p,y=l[d];if(g.mode===Pi.TRIANGLES||g.mode===Pi.TRIANGLE_STRIP||g.mode===Pi.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Tc(v,y):new We(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Pi.TRIANGLE_STRIP?p.geometry=af(p.geometry,Yc):g.mode===Pi.TRIANGLE_FAN&&(p.geometry=af(p.geometry,va));else if(g.mode===Pi.LINES)p=new Ms(v,y);else if(g.mode===Pi.LINE_STRIP)p=new vo(v,y);else if(g.mode===Pi.LINE_LOOP)p=new Pc(v,y);else if(g.mode===Pi.POINTS)p=new Hi(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&p2(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Mr(p,s),g.extensions&&Ps(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Ps(r,h[0],s),h[0];let f=new wt;s.extensions&&Ps(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Ai.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Jn(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new pt;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ac(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],m=r.samplers[d.sampler],v=d.target,g=v.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,y=r.parameters!==void 0?r.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let y=0,x=f.length;y<x;y++){let b=f[y],M=d[y],E=m[y],S=v[y],R=g[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,M,E,S,R);if(w)for(let _=0;_<w.length;_++)p.push(w[_])}return new zc(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,v2)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new ca:l.length>1?u=new wt:l.length===1?u=l[0]:u=new an,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Mr(u,s),s.extensions&&Ps(n,u,s),s.matrix!==void 0){let h=new pt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new wt;n.name&&(s.name=r.createUniqueName(n.name)),Mr(s,n),n.extensions&&Ps(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof $n||f instanceof mn)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];ns[s.path]===ns.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ns[s.path]){case ns.weights:l=mr;break;case ns.rotation:l=gr;break;case ns.position:case ns.scale:l=vr;break;default:n.itemSize===1?l=mr:l=vr;break}let u=r.interpolation!==void 0?h2[r.interpolation]:po,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ns[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qf(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof gr?Gf:pl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function x2(i,e,t){let n=e.attributes,r=new gn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let u=qf(Ro[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new N,c=new N;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=qf(Ro[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new li;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function xm(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Wf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Ot.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ot.workingColorSpace}" not supported.`),Mr(i,e),x2(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?d2(i,e.targets,t):i})}var ym=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?e:i,s,o=WebAssembly.instantiate(a(r),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function a(p){for(var y=new Uint8Array(p.length),x=0;x<p.length;++x){var b=p.charCodeAt(x);y[x]=b>96?b-97:b>64?b-39:b+4}for(var M=0,x=0;x<p.length;++x)y[M++]=y[x]<60?n[y[x]]:(y[x]-60)*64+y[++x];return y.buffer.slice(0,M)}function c(p,y,x,b,M,E){var S=s.exports.sbrk,R=x+3&-4,w=S(R*b),_=S(M.length),T=new Uint8Array(s.exports.memory.buffer);T.set(M,_);var F=p(w,x,b,_,M.length);if(F==0&&E&&E(w,R,b),y.set(T.subarray(w,w+x*b)),S(w-S(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(x){var b=x.data;y.pending-=b.count,y.requests[b.id][b.action](b.value),delete y.requests[b.id]},y}function m(p){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(r))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),x=new Blob([y],{type:"text/javascript"}),b=URL.createObjectURL(x),M=0;M<p;++M)h[M]=d(b);URL.revokeObjectURL(b)}function v(p,y,x,b,M){for(var E=h[0],S=1;S<h.length;++S)h[S].pending<E.pending&&(E=h[S]);return new Promise(function(R,w){var _=new Uint8Array(x),T=f++;E.pending+=p,E.requests[T]={resolve:R,reject:w},E.object.postMessage({id:T,count:p,size:y,source:_,mode:b,filter:M},[_.buffer])})}function g(p){o.then(function(){var y=p.data;try{var x=new Uint8Array(y.count*y.size);c(s.exports[y.mode],x,y.count,y.size,y.source,s.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(b){self.postMessage({id:y.id,count:y.count,action:"reject",value:b})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,x,b,M){c(s.exports.meshopt_decodeVertexBuffer,p,y,x,b,s.exports[l[M]])},decodeIndexBuffer:function(p,y,x,b){c(s.exports.meshopt_decodeIndexBuffer,p,y,x,b)},decodeIndexSequence:function(p,y,x,b){c(s.exports.meshopt_decodeIndexSequence,p,y,x,b)},decodeGltfBuffer:function(p,y,x,b,M,E){c(s.exports[u[M]],p,y,x,b,s.exports[l[E]])},decodeGltfBufferAsync:function(p,y,x,b,M){return h.length>0?v(p,y,x,u[b],l[M]):o.then(function(){var E=new Uint8Array(p*y);return c(s.exports[u[b]],E,p,y,x,s.exports[l[M]]),E})}}})();var Sa=new N(1,0,0),_m=new N(0,1,0),b2=i=>Math.min(1,Math.max(0,i)),y2=i=>{let e=b2(i);return e*e*e*(e*(6*e-15)+10)},rs=(i,e,t)=>[[i,t],[e,[t[0],[-t[1][0],t[1][1],t[1][2]],(t[2]||[]).map(([n,r,s])=>[n,n===Sa?r:-r,[-s[0],s[1],s[2]]])]]],_2=[[1,[[0,.5],[0,.6,.1],[[Sa,-.13,[0,.95,.65]]]]],[5,[[.06,.55],[0,-.03,.62]]],...rs(20,21,[[.16,.62],[.1,.02,.36]]),...rs(12,13,[[.1,.62],[.66,0,.04],[[Sa,.9,[.75,.375,1.3]],[_m,.22,[.75,.375,1.3]]]]),...rs(14,15,[[.2,.72],[.62,0,-.04],[[Sa,.9,[.75,.375,-1.51]]]]),...rs(16,17,[[.2,.7],[.27,0,.02]]),...rs(18,19,[[.28,.78],[.25,0,-.02]]),...rs(10,11,[[.2,.68],[.27,.05,.1]]),...rs(2,3,[[.16,.7],[.5,.02,0],[[_m,-.1,[.8,.7,.66]]]]),[28,[[.36,.95],[0,.3,.02]]],[7,[[.3,.85],[0,.34,-.02]]],[8,[[.24,.76],[0,.26,.14]]],[9,[[.28,.8],[0,.24,-.16]]],[4,[[.2,.7],[0,.3,-.36],[[Sa,.12,[0,1.05,-1.95]]]]],[6,[[.16,.66],[0,-.03,-.5]]],...rs(22,23,[[.26,.72],[.07,.02,-.24]])],w2=new N(0,Math.sin(.275),-Math.cos(.275)),wm=[24,[.419,.961,.423]],M2=i=>-(4.6*Math.min(1,i/6)+.741*i)*Math.PI/180,ml=30,E2=.7;function Mm(){let i=Array.from({length:ml},()=>new yt(0,0,0,1)),e=Array.from({length:ml},()=>new N),t=new Zn,n=new Zn,r=new N,s=new N,o=(c,l,u)=>{n.setFromAxisAngle(c,l),r.set(...u),s.sub(r).applyQuaternion(n).add(r),t.premultiply(n)},a=c=>{i[c].set(t.x,t.y,t.z,t.w),e[c].copy(s)};return{turns:i,moves:e,pose(c,l){for(let[u,[[h,f],d,m=[]]]of _2){let v=c<=0?0:y2((c-h)/(f-h));if(t.identity(),s.set(0,0,0),v){for(let[g,p,y]of m)o(g,p*v,y);s.x+=d[0]*v,s.y+=d[1]*v,s.z+=d[2]*v}a(u)}t.identity(),s.set(0,0,0),l&&o(w2,M2(l),wm[1]),a(wm[0])}}}var Em=`
attribute vec2 _part; uniform vec4 uTurn[${ml}]; uniform vec3 uMove[${ml}];
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * ${E2.toFixed(1)}; return p; }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 moved(vec3 p) { int i = int(_part.x + 0.5); return turned(uTurn[i], p) + uMove[i]; }
`;var Sm=`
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
`,Tm=`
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
`,Am=`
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
`;var Rm=`
uniform vec4 uLayer; uniform vec3 uWet;
flat varying vec3 vCorner;   // (the same for a whole triangle)
float along(vec3 p) { return p.z + 0.32 * (p.y - 0.7) + 0.12 * abs(p.x); }   // (raked as the windscreen is, and swept back a little)
vec4 passed(vec3 p) { float s = along(p), w = 0.7 * fwidth(s) + 0.0004; return smoothstep(-w, w, vec4(s) - uLayer); }
bool layered() { return uLayer.x < 4.0 && uLayer.w > -4.0; }
vec3 facet(vec3 p) { vec3 f = normalize(cross(dFdx(p), dFdy(p))); return dot(f, cameraPosition - p) < 0.0 ? -f : f; }
`,jf=`
  { vec3 f_ = facet(vSpot); if (layered()) {
    vec4 on_ = passed(vHome); float bare = on_.x * (1.0 - on_.z);
    // (each turned by a hair, and its own shade of the metal, so that one tells it from the next)
    vec3 own = fract(sin(vec3(dot(vCorner, vec3(127.1, 311.7, 74.7)), dot(vCorner, vec3(269.5, 183.3, 246.1)), dot(vCorner, vec3(113.5, 271.9, 124.6))) * 7.0 + dot(floor(f_ * 60.0 + 0.5), vec3(0.37, 0.71, 0.13))) * 43758.5453);
    normal = normalize(mix(normal, (viewMatrix * vec4(normalize(f_ + (own - 0.5) * 0.16), 0.0)).xyz, step(0.5, bare)));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.31, 0.33) * (0.55 + 0.9 * own.x), bare); metalnessFactor = mix(metalnessFactor, 0.72, bare); roughnessFactor = mix(roughnessFactor, 0.42, bare);
  } }`,Cm=i=>`
  { vec3 n_ = ${i}; if (layered()) {
    vec4 on_ = passed(vHome); float open_ = pow(max(0.0, 1.0 - vDark), 1.3), s_ = along(vHome);
    vec3 c = (viewMatrix * vec4(n_, 0.0)).xyz * 0.5 + 0.5; c = pow(c, vec3(1.45)); c = mix(vec3(dot(c, vec3(0.33))), c, 0.78) * 0.66 * mix(0.12, 1.0, open_);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, c, on_.y * (1.0 - on_.z) * step(0.9, diffuseColor.a));   // (not on the windows)
    // each coat has a thickness: its edge catches the light, and shades the one below
    float px = fwidth(s_); vec4 d = vec4(s_) - uLayer;
    vec4 lip = smoothstep(vec4(0.006 + px), vec4(0.0), abs(d - 0.004)) * step(-0.5 * px, d), under = exp(-max(-d, vec4(0.0)) / 0.02) * step(d, vec4(0.0));
    gl_FragColor.rgb *= 1.0 - 0.5 * max(max(under.x, under.y), max(under.z, under.w));
    gl_FragColor.rgb += vec3(0.5, 0.53, 0.58) * max(max(lip.x, lip.y), max(lip.z, lip.w)) * 0.34 * open_;
  } }`;var S2=[[8.6,.7],[6.6,.7],[5.4,.7],[4.2,.7],[3.1,.715],[2.45,.78],[2,.875],[1.6,.975],[1.1,1.05],[.72,1.11],[.42,1.245],[.15,1.385],[-.15,1.455],[-.6,1.475],[-1,1.455],[-1.4,1.385],[-1.8,1.275],[-2.2,1.19],[-2.7,1.13],[-3.4,1.06],[-4.3,.98]],T2=[[8.6,.8,.7],[6.6,.8,.7],[5.4,.8,.7],[4,.8,.71],[2.9,.81,.77],[2.2,.85,.9],[1.5,.93,.99],[.95,.98,1.035],[.45,1.03,1.075],[.1,1,1.085],[-.4,.94,1.08],[-1,.92,1.05],[-1.7,.93,1],[-2.4,.86,.95],[-3.2,.76,.9],[-4.3,.7,.84]];function Pm(i,e){let t=[];for(let u of[-.6,-.3,0,.3,.6])t.push({tear:-2,wide:1,at:S2.map(([h,f])=>{let d=Math.max(0,1-Math.abs(h)/2.6),m=u*u;return new N(u*(.92+.14*d),f-m*(.32*d),h)})});for(let u of[-1,1])t.push({tear:.28,wide:.9,at:T2.map(([h,f,d])=>new N(f*u,d,h))});let n=210,r=[],s=[],o=[],a=[];t.forEach((u,h)=>{let f=new pr(u.at,!1,"centripetal"),d=new N,m=new N,v=r.length/3,g=0,p=new N;for(let y=0;y<=n;y++){f.getPoint(y/n,d),f.getTangent(y/n,m),y&&(g+=d.distanceTo(p)),p.copy(d);for(let x of[-1,1])r.push(d.x,d.y,d.z),s.push(m.x,m.y,m.z,x),o.push(g,h,Math.max(0,u.tear-d.z),u.wide);if(y){let x=v+y*2;a.push(x-2,x-1,x,x-1,x+1,x)}}});let c=new Pt;c.setAttribute("position",new gt(r,3)),c.setAttribute("along",new gt(s,4)),c.setAttribute("shape",new gt(o,4)),c.setIndex(a);let l=new We(c,new Mt({uniforms:{uAir:i,uFrom:{value:8.2},uClouds:{value:e}},transparent:!0,depthWrite:!1,blending:Dn,side:Ct,vertexShader:`attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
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
      }`}));return l.frustumCulled=!1,l.renderOrder=4,l}var Is=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),_t=(i,e,t)=>{let n=Is((t-i)/(e-i));return n*n*(3-2*n)},nn=(i,e,t)=>i+(e-i)*t,Gt=(i,e,t)=>new N(i,e,t),Lm=(i,e,t,n,r,s)=>({at:Gt(i,e,t),to:Gt(i+Math.sin(n)*Math.cos(r)*s,e+Math.sin(r)*s,t+Math.cos(n)*Math.cos(r)*s)}),Er={...Lm(.16483,.72141,5.80415,3.17323,-.03225,4),f:2.08608,cx:.49992,cy:.96024},Ls={...Lm(.06,1.1,-.62,-.06,-.03,1),f:.772,cx:.49636,cy:.94434},Yf=.012,A2=[[.5625,.658,1.872,.0562,.0485,0],[.6925,.679,1.796,.0605,.0523,.123]],gl={at:Gt(-.0085,1.084,.437),turn:.1305,lean:.22,w:.292,h:.157},Kf=[[0,Er.at,Er.to,[1,0,0],[1,0,0]],[.03,Er.at,Er.to,[1,0,0],[1,0,0]],[.12,Gt(1,.8,5.75),Gt(.05,.62,1.55),[1,.12,.03],[1,0,.02]],[.17,Gt(1.75,.92,4.5),Gt(.16,.64,1.45),[1.04,.16,.05],[1.2,-.01,.05]],[.245,Gt(2.1,1.1,2.95),Gt(.55,.7,1.35),[.99,.18,.09],[1.2,-.02,.12]],[.315,Gt(2.22,1.13,2.83),Gt(.55,.7,1.29),[.99,.18,.09],[1.2,-.02,.12]],[.38,Gt(3.7,1.35,3.15),Gt(.05,.66,.35),[.95,.16,.05],[1.2,0,.05]],[.45,Gt(4.15,1.75,2.75),Gt(0,.72,.2),[.86,.16,.04],[1.12,0,.05]],[.56,Gt(4.6,1.6,.9),Gt(0,.68,0),[.86,.15,.04],[1.04,0,.05]],[.67,Gt(3.35,1.35,-4),Gt(0,.5,-.85),[1.03,.185,.04],[1.37,0,.1]],[.77,Gt(2.2,1.6,-5),Gt(0,.42,-1.5),[1.1,.18,.06],[1.56,.03,.135]],[.822,Gt(2.7,1.22,-2.5),Gt(.1,.95,-.1),[1,0,0],[1,0,0]],[.856,Gt(1.02,1.2,-1.28),Gt(.18,1.05,.2),[1,0,0],[1.1,0,0]],[.895,Gt(.36,1.2,-1.1),Gt(.08,1.07,.35),[1,0,0],[1.06,0,0]],[.94,Gt(.12,1.15,-.84),Gt(.02,1.07,.4),[1,0,0],[1,0,0]],[.984,Ls.at,Ls.to,[1,0,0],[1,0,0]],[1,Ls.at,Ls.to,[1,0,0],[1,0,0]]],R2=[[.185,.365],[.4,.6],[.655,.785]],vl=[.212,.24];function xl(i){let e=Kf.length,t=Kf.map(s=>s[0]),n=Kf.map(s=>Array.isArray(s[i])?Gt(...s[i]):s[i]),r=n.map((s,o)=>{if(o<2||o>=e-2)return Gt(0,0,0);let a=t[o]-t[o-1],c=t[o+1]-t[o],l=n[o].clone().sub(n[o-1]).divideScalar(a),u=n[o+1].clone().sub(n[o]).divideScalar(c);return l.multiplyScalar(c/(a+c)).add(u.multiplyScalar(a/(a+c)))});return(s,o)=>{let a=0;for(;a<e-2&&s>t[a+1];)a++;let c=t[a+1]-t[a],l=Is((s-t[a])/c),u=l*l,h=u*l;return o.set(0,0,0).addScaledVector(n[a],2*h-3*u+1).addScaledVector(r[a],(h-2*u+l)*c).addScaledVector(n[a+1],3*u-2*h).addScaledVector(r[a+1],(h-u)*c)}}var C2=xl(1),P2=xl(2),I2=xl(3),L2=xl(4),Dm=`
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
}`,$f=`
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`,D2=`
uniform vec4 uBeam; uniform vec2 uFlank; uniform float uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot; uniform float uOpen, uTail; uniform vec2 uOn;
// How far the light has come: from the car's nose, where it waits, to its tail. (uBeam: where the
// bar of light overhead is, its power, how far the long lights behind it are on, and how far back
// the car is out of the dark.)
float arrived() { return smoothstep(uBeam.w - 0.75, uBeam.w + 0.35, vSpot.z); }
${Dm}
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
${$f}
${Rm}`,F2=`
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
`,U2={body:"gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();",cabin:`gl_FragColor.rgb = cabined(gl_FragColor.rgb);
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
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`},N2=Tt.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","studio(worldNormal, 1.0)").replace("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","studio(reflectVec, roughness)"),k2=new Set(["body","paint","tail","logo","lamp"]);function Zf(i,e,t="body"){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;`+Em).replace("#include <project_vertex>",`vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vHome; varying float vDark, vSeat;`+D2+(t==="paint"?Sm:"")).replace("#include <envmap_physical_pars_fragment>",N2).replace("#include <normal_fragment_maps>",t==="weave"?F2:"#include <normal_fragment_maps>"+(t==="paint"?jf+Tm:t==="body"&&i.isMeshStandardMaterial?jf:"")).replace("#include <map_fragment>",t==="light"||t==="screen"?Tt.map_fragment.replace("vMapUv )","vMapUv, -0.8 )"):t==="sign"?`vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));`:"#include <map_fragment>").replace("#include <opaque_fragment>",(t==="paint"?Am:t==="body"&&i.isMeshStandardMaterial?`{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`:t==="weave"?"outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);":t==="cabin"&&i.isMeshStandardMaterial?"outgoingLight *= mix(1.0, hollow(), 0.3);":"")+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      { ${U2[{paint:"body",weave:"cabin",sign:"cabin"}[t]||t]}
        ${k2.has(t)?Cm(t==="paint"?"coatN":i.isMeshStandardMaterial?"inverseTransformDirection(normal, viewMatrix)":"facet(vSpot)"):""}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`)},i.customProgramCacheKey=()=>`drive-${t}`,i}var O2=[[.7,11,2.6,5,0,9],[.35,9,-3.4,4.6,0,5],[9,.3,7,1.5,0,4.5,13290186],[5,.35,0,2.6,-7,5],[5,12,0,6,1,.5],[7,2.4,0,3.4,8,.32],[2.4,.22,2.2,2.2,7,3,13290186]],z2=[[7,1.1,0,3.4,2.2,3.2],[.35,5,-4.2,2.4,1.5,6],[.35,5,4.2,2.4,1.5,6],[6,5,0,4,-2.5,.8],[8,1.2,0,.7,-5,1]];function Im(i,e,t,n=0){let r=new sn;r.background=new nt(n,n,n);for(let[a,c,l,u,h,f,d=15263976]of e){let m=new We(new Lt(a,c),new zt({color:new nt(d).multiplyScalar(f),side:Ct}));m.position.set(l,u,h),m.lookAt(0,0,0),r.add(m)}let s=new wi(i),o=s.fromScene(r,t).texture;return s.dispose(),r.traverse(a=>{a.geometry?.dispose(),a.material?.dispose()}),o}function Fm({canvas:i,state:e,model:t,display:n,low:r=!1,onFrame:s,onError:o,settle:a=()=>Promise.resolve()}){let c=new Mi({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.debug.checkShaderErrors=!1,c.setClearColor(0,0),c.toneMapping=Wi;let l=new sn,u=new Xt(40,1,.03,30),h=!1,f=!1,d=0,m=e.progress,v=0,g=!1,p=!0,y=1,x=1,b=1,M=0,E=!0,S=!0,R=(U,ue,ze=0,_e={})=>new Fn({color:U,roughness:ue,metalness:ze,..._e}),w=(U,ue)=>new zt({color:new nt(U).multiplyScalar(ue),toneMapped:!1}),_={uBeam:{value:new yt(3,1,9,1.8)},uFlank:{value:new Te(7,0)},uFrame:{value:0},uEven:{value:0},uWindow:{value:new yt(0,0,1,1)},uFoot:{value:new Te(-1e5,1)},uTint:{value:new N(1,1,1)},uFlake:{value:.008},uLayer:{value:new yt(9,9,9,9)},uWet:{value:new N(9,9,0)},uBar:{value:new Te(0,0)},uOpen:{value:0},uTail:{value:0},uTurn:{value:null},uMove:{value:null},uOn:{value:new Te(0,0)},uAir:{value:new yt(9,9,0,0)}},T=Mm();T.pose(0,0),_.uTurn.value=T.turns,_.uMove.value=T.moves;let F=[],L=0,O=0,P=0,z=0,Q=U=>50+70*_t(.698,.742,U),B=U=>(50*_t(.665,.698,U)+Q(U)-50)*(1-_t(.87,.95,U)),j={carbon:R(526344,.28,.3,{side:Ct}),trim:R(460551,.5,.1,{side:Ct}),metal:R(9671571,.26,1,{side:Ct}),rim:R(2302756,.3,.85,{side:Ct}),tyre:R(328965,.85,0,{side:Ct}),caliper:R(7999247,.4,.2),glass:R(460551,.28,.2,{transparent:!0,opacity:.32,depthWrite:!1,side:Ct}),brow:R(723982,.22,.2),lens:R(393730,.12,.1,{transparent:!0,opacity:.42,depthWrite:!1}),plastic:R(855310,.46,.1),alloy:R(7829884,.42,.95),under:R(1118739,.55,.6)},q=(U,ue)=>{for(let ze of Object.values(ue))Zf(ze,_,U),ze.side=Ct;return ue};q("body",j),Object.assign(j,q("paint",{paint:R(789516,.2,.55)}),q("tail",{tail:w(16777215,1)})),j.halo=w(15004671,1),q("lamp",{halo:j.halo});let re=q("cabin",{cabin:R(855309,.6),leather:R(921102,.52),soft:R(657930,.8),gloss:R(657930,.36),steel:R(8158332,.3,1),mirror:R(1052690,.35,.6),stitch:R(8002588,.7,0,{transparent:!0,depthWrite:!1})});Object.assign(re,q("weave",{weave:R(1184275,.32,.35)}),q("sign",{symbols:new zt({color:11842740,toneMapped:!1,transparent:!0,depthWrite:!1})})),Object.assign(j,re,q("light",{needle:w(14689818,1)}),q("strip",{strip:w(16722460,1)}));let Se=new Ti(15332095,0,3,2);Se.position.set(0,.55,2.7);let Ne=[[16738908,.022,.42,-.012,.99,.2],[13902113,.05,.9,-.05,.5,.1]];for(let U of[-.5,-.28,.42])Ne.push([14688026,.012,.42,U,.88,.24]);for(let[U,ue,ze,_e,Ge,ne]of Ne){let pe=new Ti(U,ue,ze,2);pe.position.set(_e,Ge,ne),l.add(pe)}l.add(Se);let X=Gt(0,0,0),Y=Gt(0,0,0),he=Gt(1,0,0);function se(U){let ue=e.source,ze=e.target,_e=x>y;C2(U,X),P2(U,Y);let Ge=_t(.06,_e?.24:.2,U)*(1-_t(.775,.84,U)),ne=_t(.17,.245,U)*(1-_t(.315,.4,U)),pe=1+(_e?.42:.12)*Ge*(1-ne);(_e?L2:I2)(U,he),he.z+=y<600&&_e?.11*Is((2-x/y)/.3,0,1.5):x<500?.07:0;let Ce=(_e?y*1.02:Math.min(x*1.3,y*.8))*he.x,Ye=_t(.03,_e?.24:.2,U),De=_t(.962,.984,U),tt=(mt,lt,st)=>nn(nn(mt,lt,Ye),st,De);return[X.x*pe,X.y*(1+.12*(_e?Ge*(1-ne):0)),X.z*pe,Y.x,Y.y,Y.z,tt(Math.log(Er.f*ue.width),Math.log(Ce),Math.log(Ls.f*ze.width)),tt(ue.x+Er.cx*ue.width,y*(.5+he.y),ze.x+Ls.cx*ze.width),tt(ue.y+Er.cy*ue.width,x*(.5+he.z),ze.y+Ls.cy*ze.width)]}let Me=960,ce=[],fe=null,Ve=1;function $(){let U=Array.from({length:Me+1},(Ke,C)=>se(C/Me)),ue=(Ke,C)=>Ke.map((G,K)=>{let ee=Math.min(C,K,Ke.length-1-K),D=0,te=new Array(Ke[0].length).fill(0);for(let Ae=-ee;Ae<=ee;Ae++){let Le=Math.cos(Ae/(ee+1)*Math.PI/2)**2;D+=Le;let Be=Ke[K+Ae];for(let Ze=0;Ze<te.length;Ze++)te[Ze]+=Be[Ze]*Le}return te.map(Ae=>Ae/D)}),ze=ue(U,26),_e=Gt(0,0,0),Ge=[0],ne=null;fe={soft:ze};for(let Ke=0;Ke<=Me;Ke+=4){k(Ke/Me),u.matrixWorldInverse.copy(u.matrixWorld).invert();let C=ce.map(G=>(_e.copy(G).applyMatrix4(u.matrixWorldInverse),_e.z>-.12?null:(_e.applyMatrix4(u.projectionMatrix),Math.abs(_e.x)<1&&Math.abs(_e.y)<1?[_e.x,_e.y*x/y]:null)));if(ne){let G=C.map((K,ee)=>K&&ne[ee]?Math.hypot(K[0]-ne[ee][0],K[1]-ne[ee][1]):-1).filter(K=>K>=0).sort((K,ee)=>K-ee);Ge.push(G.length?G[G.length>>1]:0)}ne=C}let pe=ue(Ge.map(Ke=>[Ke]),5).map(Ke=>Ke[0]),Ce=Math.max(...pe),Ye=pe.length-1,De=[0],tt=pe.map(Ke=>Math.max(Ke,Ce*.004)**.92);for(let Ke=1;Ke<=Ye;Ke++)De.push(De[Ke-1]+tt[Ke]);let mt=Ke=>_t(-.02,.08,Ke)*(1-.6*_t(.9,1.03,Ke)),lt=800,st=[0];for(let Ke=1;Ke<=lt;Ke++)st.push(st[Ke-1]+mt((Ke-.5)/lt));let ot=[];for(let Ke=0,C=0;Ke<=lt;Ke++){let G=st[Ke]/st[lt]*De[Ye];for(;C<Ye-1&&De[C+1]<G;)C++;ot.push([(C+Is((G-De[C])/(De[C+1]-De[C])))/Ye])}let ut=ue(ot,8).map(Ke=>Ke[0]);fe={soft:ze,when:ut}}function we(U){let ue=Is(U)*(fe.when.length-1),ze=Math.min(fe.when.length-2,Math.floor(ue));return nn(fe.when[ze],fe.when[ze+1],ue-ze)}function k(U){let ue=Is(U)*Me,ze=Math.min(Me-1,Math.floor(ue)),_e=ue-ze,Ge=fe.soft[ze],ne=fe.soft[ze+1],pe=Ge.map((De,tt)=>De+(ne[tt]-De)*_e);u.position.set(pe[0],pe[1],pe[2]),u.lookAt(pe[3],pe[4],pe[5]),u.updateMatrixWorld(!0),Ve=Math.exp(pe[6]);let Ce=u.near,Ye=Ce/Ve;u.projectionMatrix.makePerspective(-pe[7]*Ye,(y-pe[7])*Ye,pe[8]*Ye,-(x-pe[8])*Ye,Ce,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}function me(U){let ue=x>y?1:.6*Is((1.85-y/x)/.5),ze=[-3.9,nn(.52,.35,ue),nn(.95,1,ue),nn(1.33,1.35,ue),nn(1.72,1.75,ue)],_e=ne=>U<.28?nn(3.1,ze[ne],_t(vl[0]+.009*ne,vl[1]+.0085*ne,U)):nn(ze[ne],-3.9,_t(.316+.004*ne,.348+.005*ne,U));U<.18?_.uLayer.value.set(9,9,9,9):U>.37?_.uLayer.value.set(-9,-9,-9,-9):_.uLayer.value.set(_e(0),_e(1),_e(2),_e(3)),_.uWet.value.set(_e(4),nn(3.6,-3.9,_t(.358,.392,U)),U>.2&&U<.392?1:0),O=_t(.205,.235,U)*(1-_t(.33,.365,U));let Ge=P%4.6/3.1;_.uBar.value.set(nn(3.1,-1.3,Ge),Ge<1?1.1*O*_t(0,.12,Ge)*(1-_t(.85,1,Ge)):0)}function ae(U){let ue=_t(.78,.87,U);l.environmentIntensity=nn(nn(.6,3.6,_t(.04,.2,U)),1.1,ue),_.uEven.value=1-_t(.06,.2,U),l.environmentRotation.y=j.glass.envMapRotation.y=nn(-.5,.45,_t(0,.82,U)),j.glass.opacity=nn(.34,0,_t(.79,.832,U)),j.glass.visible=j.glass.opacity>.01,j.glass.envMapIntensity=.45*l.environmentIntensity,Se.intensity=.7*(1-ue);let ze=_t(.15,.85,U);_.uTint.value.set(nn(.95,1,ze),1,nn(.94,1,ze)),_.uBeam.value.set(nn(3,-6,_t(.02,.21,U)),1-_t(.785,.845,U),nn(9,-9,_t(.045,.27,U)),nn(1.75,-3.4,_t(.03,.19,U))),_.uFlank.value.set(nn(6,-8,_t(.13,.36,U)),_t(.12,.17,U)*(1-_t(.775,.825,U))),me(U);let _e=_t(.375,.5,U)*(1-_t(.52,.64,U));_.uOpen.value=_e,T.pose(nn(0,1,_t(.365,.49,U))*(U<.52?1:1-_t(.525,.645,U)),B(U)),_.uTail.value=_t(.6,.665,U)*(1-_t(.785,.83,U)),_.uOn.value.set(_t(.89,.965,U),_t(.968,.987,U)),L=_t(.665,.7,U)*(1-_t(.765,.8,U)),_.uAir.value.set(nn(8.4,-5,_t(.625,.705,U)),nn(9.2,-5,_t(.755,.81,U)),z,(Q(U)-50)/70),le.material.uniforms.uFrom.value=x>y?8.2:4.4,le.visible=U>.625&&U<.81,_.uFrame.value=Math.max(1-_t(.035,.11,U),_t(.955,.98,U));let Ge=e.sourceFrame;U>=.5?_.uWindow.value.set(-1e5,-1e5,2e5,2e5):Ge&&_.uWindow.value.set(Ge.x*b,(x-Ge.y-Ge.height)*b,Ge.width*b,Ge.height*b),U<.5?_.uFoot.value.set(-1e5,1):_.uFoot.value.set((x-e.target.y-e.target.height)*b,e.target.height*b);for(let pe of de){let Ce=pe.position.distanceTo(u.position),Ye=(u.position.z-pe.position.z)/Ce,De=pe.material.uniforms.uGlow;De.value=_t(pe.position.x*u.position.x<0?.55:.1,.95,Ye)*(1-_t(.02,.3,_e)),pe.visible=De.value>.004}for(let pe of ke){let Ce=pe.position.distanceTo(u.position),Ye=(pe.position.z-u.position.z)/Ce,De=pe.material.uniforms.uGlow;De.value=_.uTail.value*_t(pe.position.x*u.position.x<0?.6:.15,.95,Ye),pe.visible=De.value>.004}let ne=Z.material.uniforms;ne.uLight.value=_t(.04,.2,U),ne.uClear.value=1-_t(.785,.82,U),ne.uSound.value=L,ne.uTime.value=P,ne.uTail.value=_.uTail.value,Z.visible=U<.82,W.material.uniforms.uLight.value=_t(.79,.875,U),W.visible=U>.79}let Re=(()=>{let U=[],ue=[],ze=[],_e=[],ne=[[-.0062,.36,.62,1],[-.0034,.82,.94,1],[0,1,1,1],[.0034,.82,.94,1],[.0062,.36,.62,1]];for(let De of[-1,1])for(let[tt,mt,lt,st,ot,ut]of A2){let Ke=U.length/3,C=Math.atan(ut);for(let G=0;G<=96;G++){let K=G/96*Math.PI*2,ee=Math.cos(K-C),D=ee>.05?ot/ee:9,te=Math.max(.007-Math.abs(st-D),0)/.007,Ae=Math.min(st,D)-te*te*.007/4;for(let[Le,...Be]of ne)U.push(De*(tt+Math.sin(K)*(Ae+Le)),mt-Math.cos(K)*(Ae+Le),lt+.0016),ue.push(...Be),ze.push(De>0?20:21,0)}for(let G=0;G<96;G++)for(let K=0;K<4;K++){let ee=Ke+G*5+K;U[ee*3+1]<.701+.157*(Math.abs(U[ee*3])-.547)&&_e.push(ee,ee+1,ee+5,ee+1,ee+6,ee+5)}}let pe=new Pt;pe.setAttribute("position",new gt(U,3)),pe.setAttribute("color",new gt(ue,3)),pe.setAttribute("_part",new gt(ze,2)),pe.setIndex(_e);let Ce=new zt({vertexColors:!0,toneMapped:!1});q("lamp",{m:Ce});let Ye=new We(pe,Ce);return l.add(Ye),Ye})(),de=[-1,1].map(U=>{let ue=new We(new Lt(2.3,1.5),new Mt({uniforms:{..._,uGlow:{value:1},uSide:{value:U}},depthWrite:!1,depthTest:!1,transparent:!0,blending:Dn,side:Ct,vertexShader:"varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${$f}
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
        }`}));return ue.position.set(U*.63,.67,1.84),ue.renderOrder=3,l.add(ue),ue});{let U=document.createElement("canvas");U.width=1040,U.height=224;let ue=U.getContext("2d");ue.fillStyle="#08090b",ue.fillRect(0,0,1040,224),ue.strokeStyle="#8d9198",ue.lineWidth=6,ue.beginPath(),ue.roundRect(12,12,1016,200,20),ue.stroke(),ue.fillStyle="#e9ebee",ue.font="600 138px 'Space Grotesk', 'Inter', sans-serif",ue.textAlign="center",ue.textBaseline="middle";let ze="ROSHAN",_e=22,Ge=[...ze].map(De=>ue.measureText(De).width+_e),ne=520-(Ge.reduce((De,tt)=>De+tt)-_e)/2;[...ze].forEach((De,tt)=>{ue.fillText(De,ne+(Ge[tt]-_e)/2,120),ne+=Ge[tt]});let pe=new ui(U);pe.colorSpace=Vt,pe.anisotropy=8;let Ce=new Lt(.52,.112).rotateY(Math.PI).rotateX(.27).translate(0,.838,-2.424);Ce.setAttribute("_part",new gt(new Array(Ce.attributes.position.count).fill(0).flatMap(()=>[4,0]),2));let Ye=new We(Ce,Zf(R(16777215,.35,0,{map:pe}),_,"body"));l.add(Ye)}let ke=[-1,1].map(U=>{let ue=new We(new Lt(1.7,.9),new Mt({uniforms:{uGlow:{value:0},uSide:{value:U}},depthWrite:!1,depthTest:!1,transparent:!0,blending:Dn,side:Ct,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`}));return ue.position.set(U*.6,.865,-2.36),ue.renderOrder=3,l.add(ue),ue}),Fe=new Xt,I=new $t(4,4,{generateMipmaps:!0,minFilter:hn,colorSpace:Vt});I.isXRRenderTarget=!0;let A=(()=>{let ue=new Uint8Array(262144),ze=(Ce,Ye)=>{let De=(tt,mt)=>{let lt=Math.sin(tt%Ce*127.1+mt%Ce*311.7+Ye)*43758.5453;return lt-Math.floor(lt)};return(tt,mt)=>{let lt=tt*Ce/256,st=mt*Ce/256,ot=Math.floor(lt),ut=Math.floor(st),Ke=_t(0,1,lt-ot),C=_t(0,1,st-ut);return nn(nn(De(ot,ut),De(ot+1,ut),Ke),nn(De(ot,ut+1),De(ot+1,ut+1),Ke),C)}},_e=ze(14,1),Ge=ze(38,2),ne=ze(32,3);for(let Ce=0,Ye=0;Ce<256;Ce++)for(let De=0;De<256;De++,Ye+=4)ue[Ye]=255*_t(.22,.72,.65*_e(De,Ce)+.35*Ge(De,Ce)),ue[Ye+1]=255*ne(De,Ce),ue[Ye+3]=255;let pe=new $i(ue,256,256);return pe.wrapS=pe.wrapT=Wn,pe.magFilter=dn,pe.minFilter=hn,pe.generateMipmaps=!0,pe.needsUpdate=!0,pe})(),Z=(()=>{let U=new We(new Lt(40,40),new Mt({uniforms:{..._,uLight:{value:0},uPool:{value:I.texture},uClouds:{value:A},uSize:{value:new Te(1,1)},uFocal:{value:1},uClear:{value:1},uSound:{value:0},uTime:{value:0},uTail:{value:0}},depthWrite:!1,transparent:!0,blending:Dn,vertexShader:"varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${$f}
        ${Dm}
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
          float near = smoothstep(0.40, 0.24, ${(Er.at.y-Yf).toFixed(5)} / max(0.1, ${Er.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`}));return U.rotation.x=-Math.PI/2,U.position.y=Yf,U.renderOrder=-1,l.add(U),U})(),le=Pm(_.uAir,A);l.add(le);function V(U){if(!Z.visible)return;let ze=u.matrixWorld.elements,_e=Fe.matrix.elements;for(let De=0;De<4;De++)for(let tt=0;tt<4;tt++)_e[De*4+tt]=ze[De*4+tt]*(tt===1?-1:1)*(De===0?-1:1);_e[13]+=2*Yf,Fe.matrixAutoUpdate=!1,Fe.matrixWorldNeedsUpdate=!0,Fe.near=u.near,Fe.far=u.far,Fe.projectionMatrix.copy(u.projectionMatrix),Fe.projectionMatrix.elements[8]*=-1,Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert();let Ge=.5,ne=Math.max(4,Math.round(y*b*Ge)),pe=Math.max(4,Math.round(x*b*Ge));(I.width!==ne||I.height!==pe)&&I.setSize(ne,pe),Z.material.uniforms.uSize.value.set(y*b,x*b),Z.material.uniforms.uFocal.value=Ve*b*Ge;let Ce=_.uFrame.value,Ye=[Z,W,...F].filter(De=>De.visible);_.uFrame.value=0;for(let De of Ye)De.visible=!1;c.setRenderTarget(I),c.clear(),c.render(l,Fe),c.setRenderTarget(null),_.uFrame.value=Ce;for(let De of Ye)De.visible=!0}let W=(()=>{let U=new We(new Lt(60,14),new Mt({uniforms:{uLight:{value:0}},depthWrite:!1,transparent:!0,blending:Dn,vertexShader:"varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`}));return U.rotation.y=Math.PI,U.position.set(0,6,9),U.renderOrder=-2,l.add(U),U})(),ge=new wt;function ye(){let{w:U,h:ue}=gl,ze=(Ce,Ye,De,tt)=>{let mt=new Wr,lt=Ce/2,st=Ye/2,ot=De;return mt.moveTo(-lt+ot,-st),mt.lineTo(lt-ot,-st),mt.absarc(lt-ot,-st+ot,ot,-Math.PI/2,0),mt.lineTo(lt,st-ot),mt.absarc(lt-ot,st-ot,ot,0,Math.PI/2),mt.lineTo(-lt+ot,st),mt.absarc(-lt+ot,st-ot,ot,Math.PI/2,Math.PI),mt.lineTo(-lt,-st+ot),mt.absarc(-lt+ot,-st+ot,ot,Math.PI,Math.PI*1.5),tt?new kc(mt,{depth:tt,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3,curveSegments:10}):new bo(mt,10)},_e=(Ce,Ye,De)=>{let tt=new We(Ce,Ye);return tt.position.z=De,ge.add(tt),tt},Ge=q("cabin",{rim:R(6184542,.4,1),glass:R(131586,.3)});_e(ze(U+.022,ue+.022,.011,.012),Ge.rim,-.014),_e(ze(U+.018,ue+.018,.0095),Ge.glass,4e-4),_e(ze(.27,.05,.004,.006),j.gloss,-.02).position.y=-ue/2-.022;let ne=new ui(n);ne.colorSpace=Vt,ne.anisotropy=4;let pe=q("screen",{picture:new zt({map:ne,toneMapped:!1})});_e(new Lt(U,ue),pe.picture,.0012).name="picture",ge.position.copy(gl.at),ge.rotation.set(-gl.lean,Math.PI-gl.turn,0,"YXZ"),l.add(ge)}let J=!1,Pe=()=>Math.min(devicePixelRatio||1,r?E?Math.max(1.75,Math.min(2.25,Math.sqrt(24e5/(y*x)))):1.75:2);function ie(){let U=devicePixelRatio||1;return M?Math.min(U,r?1.75:2)*.7:S&&E?Math.max(Pe(),Math.min(U,3,Math.sqrt(4e6/(y*x)))):Pe()}function Ee(){J=!1,fe=null,y=Math.max(1,e.viewport.width),x=Math.max(1,e.viewport.height),b=ie(),c.setPixelRatio(b),c.setSize(y,x,!1),p=!0,bt()}function Oe(U){fe||$();let ue=we(U);S=ue>(S?.83:.86)||ue<(S?.07:.05),Math.abs(ie()-b)>.01&&(b=ie(),c.setPixelRatio(b),p=!0)}function xe(U){if(!fe.rest){let ue=fe.soft[Me],ze=Me;for(;ze>.95*Me&&fe.soft[ze-1].every((_e,Ge)=>Math.abs(_e-ue[Ge])<(Ge>6?.01:1e-5));)ze--;fe.rest=Math.max(ze/Me,.992)}return we(U)>=fe.rest}function Ue(U,ue,ze){if(!e.source||!e.target)return;fe||$();let _e=ue??we(U);k(_e),ze?.(u),ae(_e),V(_e),c.render(l,u);let Ge=c.getContext();Ge.colorMask(!1,!1,!1,!0),Ge.clearColor(0,0,0,0),Ge.clear(Ge.COLOR_BUFFER_BIT),Ge.colorMask(!0,!0,!0,!0),c.state.reset(),c.setClearColor(0,0)}let et=0,He=0,qe=0,H="",ve=!1,oe=-1e9,be=0;function je(){if(ve)return;ve=!0;let U=[],ue=0,ze=_e=>{if(d||!f||h){ve=!1;return}if(ue&&U.push(_e-ue),ue=_e,U.length<9){requestAnimationFrame(ze);return}let Ge=H;ve=!1,H="",U.sort((ne,pe)=>ne-pe)[4]<26?(E=!1,Ge!=="close"&&(M=1),Ee()):oe=_e,Xe()&&bt()};requestAnimationFrame(ze)}let Xe=()=>L>.004||O>.004;function dt(U){if(d=0,!f||!g||h)return;let ue=v,ze=ue?U-ue:16,_e=Math.min(64,ze||16);v=U,M||(He++,qe+=ze,ze>30&&et++,qe>700&&He>5&&(et>He/2&&(H||(H=b>Math.min(devicePixelRatio||1,r?1.75:2)+.01?"close":"all")),He=et=qe=0));let Ge=e.progress,ne=Ge!==m;m=Ge,Oe(m);let pe=Xe();pe&&(P+=_e/1e3,z+=_e/1e3*Q(we(m))/34),(ne||p||pe)&&((p||pe||!xe(m)||!xe(be))&&(p=!1,Ue(m),be=m),s?.(m)),m!==e.progress||Xe()&&!(H&&!ve&&U-oe>2e4)?d=requestAnimationFrame(dt):(v=0,He=et=qe=0,H&&je())}function bt(){f&&g&&!d&&!h&&(d=requestAnimationFrame(dt))}let At=(async()=>{l.environment=j.glass.envMap=Im(c,O2,.012);let U=Im(c,z2,.04,.02);await a();let ue=await new Promise((_e,Ge)=>new is().setMeshoptDecoder(ym).parse(t,"",_e,Ge));if(h)return;ue.scene.updateMatrixWorld(!0),ue.scene.traverse(_e=>{if(!_e.isMesh)return;let Ge=[_e.name,_e.parent?.name].find(De=>De==="logo"||j[De]),{map:ne,normalMap:pe}=_e.material;if(Ge==="logo")_e.material=Zf(R(16777215,.35,0,{map:ne}),_,"logo");else{_e.material=j[Ge]||j.trim;for(let De of[ne,pe])De&&(De.anisotropy=8);ne&&(_e.material.map=ne),pe&&(_e.material.normalMap=pe)}(Ge==="symbols"||Ge==="stitch")&&(_e.renderOrder=1),Ge==="glass"&&(_e.renderOrder=2);let Ce=_e.geometry.attributes.position,Ye=Math.max(1,Math.floor(Ce.count/14));if(Ce.count>300)for(let De=0;De<Ce.count;De+=Ye)ce.push(Gt(0,0,0).fromBufferAttribute(Ce,De).applyMatrix4(_e.matrixWorld))}),l.add(ue.scene),ue.scene.traverse(_e=>{_e.isMesh&&Object.values(re).includes(_e.material)&&F.push(_e)});let ze=new zt({color:0});for(let[_e,Ge,ne,pe,Ce]of[[0,.45,1.74,.92,.56],[-.64,.33,1.76,.36,.34],[.64,.33,1.76,.36,.34]]){let Ye=new We(new Lt(pe,Ce),ze);Ye.position.set(_e,Ge,ne),l.add(Ye)}for(let[_e,Ge]of[[1.3,3.9],[1.5,3.3]]){let ne=new We(new Lt(_e,Ge),ze);ne.rotation.x=Math.PI/2,ne.position.set(0,.2,0),l.add(ne)}F.push(ge),ye(),l.traverse(_e=>{let Ge=_e.material;Ge?.isMeshStandardMaterial&&(Object.values(re).includes(Ge)||_e.parent===ge)&&(Ge.envMap=U,Ge.envMapIntensity=1.45)}),await a(),Ee(),await c.compileAsync(l,u),!h&&(await a(!0),Ue(.5),Ue(0),g=!0,bt())})();return At.catch(U=>{h||o?.(U)}),{ready:At,resize:Ee,wake:bt,get shown(){return m},get place(){return fe||$(),we(m)},when(U){fe||$();let ue=0,ze=1;for(let _e=0;_e<18;_e++){let Ge=(ue+ze)/2;we(Ge)<U?ue=Ge:ze=Ge}return(ue+ze)/2},moments:R2,wind:Q,laid:U=>[0,1,2,3,4].map(ue=>_t(vl[0]+.009*ue+.012,vl[1]+.0085*ue,U)),snap(U){m=U,p=!0,bt()},setActive(U){if(U===f){U&&bt();return}f=U,U?(J&&Ee(),p=!0,v=0,bt()):d&&(cancelAnimationFrame(d),d=0)},release(){f||J||(J=!0,c.setSize(1,1,!1))},draw:Ue,stand(U){fe||$(),k(U),ae(U)},scene:l,camera:u,screen:ge,indoors:F,uniforms:_,stats:()=>({q:m,dpr:b,slow:M,triangles:c.info.render.triangles,calls:c.info.render.calls}),dispose(){h||(h=!0,d&&cancelAnimationFrame(d),l.traverse(U=>{U.geometry?.dispose();for(let ue of[].concat(U.material||[]))ue.map?.dispose(),ue.dispose()}),I.dispose(),A.dispose(),l.environment?.dispose(),c.dispose(),c.forceContextLoss())}}}var B2='"Space Grotesk", "Inter", system-ui, sans-serif',H2=[["MSc Computer Science",1],["for Digital Media",1]],V2=[["MSc",1],["Computer",1],["Science",1],["for Digital",1],["Media",1]],Um="Bauhaus-Universit\xE4t Weimar",Nm=document.createElement("canvas").getContext("2d"),zm=(i,e)=>`${i} ${e}px ${B2}`,km=(i,e)=>(Nm.font=zm(e,100),Nm.measureText(i).width/100);function Bm(i,e,t=0){let n=i/e<.9,r=e<560&&!n,s=e-t,o=(n?V2:H2).map(([b])=>({text:b,w:km(b,600)})),a=Math.max(...o.map(b=>b.w)),c=km(Um,500),l=n?.98:1.06,u,h,f;n?(u=Math.min(i*(s<560?.78:.82)/a,s*(e<900?.5:.56)/(l*o.length)),h=(i-u*a)/2,f=Math.max(s<560?48:62,s*(e<900?.118:.15))):(u=Math.min(i*.83/a,r?s*.18:e*.175),h=Math.max(i*.075,(i-u*a)/2-i*.01),f=s*(r?.115:.2));let d=n?Math.min(u*a/c,u*.42):u*(r?.42:.4),m=[],v=.7,g=f+u*v;for(let b of o)m.push({text:b.text,size:u,weight:600,x:h-i/2-u*.035,y:e/2-g}),g+=u*l;g+=-u*l+u*(n?.36:.44)+d*v,m.push({text:Um,size:d,weight:500,x:h-i/2,y:e/2-g});let p=Math.max(u*a,d*c),y={x0:h-i/2,x1:h-i/2+p,y1:e/2-f,y0:e/2-g-d*.24},x=u*.34;return{lines:m,size:u,small:d,tall:n,low:r,box:y,split:e/2-(g-d*v-u*.12),panel:{x:y.x0-3*x,y:y.y0-x,w:(y.x1-y.x0)*1.13+3*x,h:y.y1-y.y0+2*x}}}function Om(i,e,t,n,r,s,o){let a=0;s[0]=0,o[0]=-1e20,o[1]=1e20;for(let c=0;c<n;c++)r[c]=i[e+c*t];for(let c=1;c<n;c++){let l;do{let u=s[a];l=(r[c]-r[u]+c*c-u*u)/(c-u)/2}while(l<=o[a]&&--a>-1);a++,s[a]=c,o[a]=l,o[a+1]=1e20}a=0;for(let c=0;c<n;c++){for(;o[a+1]<c;)a++;let l=s[a];i[e+c*t]=r[l]+(c-l)*(c-l)}}async function Hm(i,e,t){let n=Math.ceil(i.size*.42),{x0:r,x1:s,y0:o,y1:a}=i.box,c=s-r+n*2,l=a-o+n*2,u=Math.min(e,2300/c,Math.sqrt(19e5/(c*l))),h=Math.ceil(c*u),f=Math.ceil(l*u),d=document.createElement("canvas");d.width=h,d.height=f;let m=d.getContext("2d",{willReadFrequently:!0});m.fillStyle="#000",m.fillRect(0,0,h,f),m.fillStyle="#fff",m.textBaseline="alphabetic",m.fontKerning="normal",m.setTransform(u,0,0,u,0,0);for(let w of i.lines)m.font=zm(w.weight,w.size),m.fillText(w.text,w.x-(r-n),a+n-w.y);let v=m.getImageData(0,0,h,f).data;d.width=d.height=1,await t();let g=new Float32Array(h*f),p=new Float32Array(h*f),y=1e9;for(let w=0;w<g.length;w++){let _=v[w*4]/255;if(_<=0)g[w]=y;else if(_<1){let T=Math.max(0,.5-_),F=Math.max(0,_-.5);g[w]=T*T,p[w]=F*F}else p[w]=y}let x=Math.max(h,f),b=new Float64Array(x),M=new Float64Array(x+1),E=new Uint32Array(x),S=performance.now(),R=async()=>{performance.now()-S>7&&(await t(),S=performance.now())};for(let w of[g,p]){for(let _=0;_<h;_++)Om(w,_,h,f,b,E,M),_&31||await R();for(let _=0;_<f;_++)Om(w,_*h,1,h,b,E,M),_&15||await R()}for(let w=0;w<g.length;w++)g[w]=(Math.sqrt(g[w])-Math.sqrt(p[w]))/u;await R();for(let w=0;w<2;w++){for(let _=0;_<f;_++){let T=g[_*h];for(let F=1,L=_*h+1;F<h-1;F++,L++){let O=g[L];g[L]=(T+O*2+g[L+1])/4,T=O}_&63||await R()}for(let _=1;_<f-1;_++)for(let T=0,F=_*h;T<h;T++,F++)p[F]=(g[F-h]+g[F]*2+g[F+h])/4;await R();for(let _=h;_<h*(f-1);_++)g[_]=p[_];await R()}return{data:g,w:h,h:f,x:r-n,y:a+n,W:h/u,H:f/u}}var G2=`
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
  vec4 hash4(vec2 p) { vec4 q = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
  // smooth noise, -1 to 1, repeating every \`r\` cells
  float wave(vec2 p, float r) {
    vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 a = hash2(mod(i, r)) - 0.5, b = hash2(mod(i + vec2(1, 0), r)) - 0.5, c = hash2(mod(i + vec2(0, 1), r)) - 0.5, d = hash2(mod(i + vec2(1, 1), r)) - 0.5;
    return 2.2 * mix(mix(dot(a, f), dot(b, f - vec2(1, 0)), u.x), mix(dot(c, f - vec2(0, 1)), dot(d, f - vec2(1, 1)), u.x), u.y);
  }`,W2=`
  float clouds(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int k = 0; k < 5; k++) { v += a * wave(p, 997.0); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 19.7; a *= 0.55; }
    return v;
  }
  vec2 relief(vec2 p) {
    float h = 0.62 * wave(p / 96.0, 997.0) + 0.17 * wave(p / 41.0 + 5.0, 997.0) + 0.030 * wave(p / 15.0, 997.0) + 0.006 * wave(p / 4.6 + 3.0, 997.0);
    // the cement rose here and settled there; water ran down the form
    vec2 bend = vec2(clouds(p / 90.0 + 3.0), clouds(p / 90.0 + 31.0)) * 0.8;
    float soft = clouds(p / 74.0 + bend), flecks = clouds(p / 17.0 + bend + 8.0);
    float ran = clouds(vec2(p.x / 11.0, p.y / 120.0) + bend * 0.25);
    float tone = soft * 0.80 + flecks * 0.26 + ran * 0.30;
    return vec2(h, tone);
  }`,q2=`
  vec2 relief(vec2 p) {   // (repeats every SIDE centimetres)
    float h = 0.016 * wave(p / (SIDE / 90.0), 90.0) + 0.016 * wave(p / (SIDE / 210.0) + 0.5, 210.0) + 0.015 * wave(p / (SIDE / 420.0) + 0.2, 420.0);
    float tone = 0.34 * wave(p / (SIDE / 230.0) + 0.7, 230.0) + 0.60 * wave(p / (SIDE / 460.0) + 0.1, 460.0);
    // pores, where air stood against the form: many like pinpricks, a few larger, gathered here and there
    float airy = smoothstep(-0.25, 0.5, wave(p / (SIDE / 5.0), 5.0) + 0.5 * wave(p / (SIDE / 14.0) + 3.0, 14.0));
    for (int k = 0; k < 2; k++) {
      float n = k == 0 ? N0 : N1, big = SIDE / n;
      vec2 q = p / big, id = floor(q);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 c = id + vec2(x, y); vec4 r = hash4(mod(c, n) + float(k) * 57.0);
        float size = k == 0 ? 0.05 + 0.10 * r.w : 0.035 + 0.075 * r.w * r.w;
        float d = length((q - c - 0.5 - (r.xy - 0.5) * 0.8) * vec2(1.0, 0.75 + 0.5 * fract(r.z * 91.0))) / size;
        float there = step(r.z, k == 0 ? 0.05 + 0.24 * airy : 0.05 + 0.15 * airy);
        h -= there * size * big * 0.85 * smoothstep(1.0, 0.45, d);
        tone -= there * 0.35 * smoothstep(1.0, 0.7, d);
      }
    }
    return vec2(h, tone);
  }`,Vm=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }`,Gm=`#version 300 es
precision highp float; precision highp sampler2D; precision highp int; out vec4 o;
`,X2=(i,e)=>`${Gm}${e}
  uniform vec2 uFrom; uniform float uTexel; ${G2} ${i}
  void main() {
    vec2 r = relief(uFrom + gl_FragCoord.xy * uTexel);
    float h = clamp(r.x / 4.0 + 0.5, 0.0, 0.99998) * 255.0, tone = clamp(r.y * 0.5 + 0.5, 0.0, 1.0);
    o = vec4(floor(h) / 255.0, fract(h), tone, 1.0);
  }`,j2=`${Gm}
  uniform sampler2D uHeight; uniform vec2 uToSun; uniform float uTexel, uReach; uniform bool uRound;
  float h(ivec2 p) { ivec2 s = textureSize(uHeight, 0); p = uRound ? (p + s) % s : clamp(p, ivec2(0), s - 1); vec4 t = texelFetch(uHeight, p, 0); return (t.r * 255.0 + t.g) / 255.0 * 4.0 - 2.0; }
  float at(vec2 p) { vec2 f = fract(p - 0.5); ivec2 i = ivec2(floor(p - 0.5)); return mix(mix(h(i), h(i + ivec2(1, 0)), f.x), mix(h(i + ivec2(0, 1)), h(i + 1), f.x), f.y); }
  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy); float here = h(p);
    vec2 lean = vec2(h(p + ivec2(1, 0)) - h(p - ivec2(1, 0)), h(p + ivec2(0, 1)) - h(p - ivec2(0, 1))) / (2.0 * uTexel);
    float rise = 0.0;
    for (int k = 0; k < 28; k++) { float s = uReach * pow((float(k) + 1.0) / 28.0, 1.7); rise = max(rise, (at(gl_FragCoord.xy + uToSun * s / uTexel) - here) / s); }
    o = vec4(clamp(-lean * 0.5 + 0.5, 0.0, 1.0), clamp(rise * 0.7, 0.0, 1.0), texelFetch(uHeight, p, 0).b);
  }`;async function Wm(i,{build:e,area:t,texel:n,side:r,size:s,toSun:o,gap:a}){let c=i.createVertexArray(),l=(g,p,y,x)=>(i.bindTexture(i.TEXTURE_2D,g),i.texStorage2D(i.TEXTURE_2D,x,i.RGBA8,p,y),g);async function u(g,p,y,x,b,M,E,S){let R=1+Math.floor(Math.log2(Math.max(y,x))),w=l(i.createTexture(),y,x,1);i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST);let _=l(i.createTexture(),y,x,R),T=S?i.REPEAT:i.MIRRORED_REPEAT;i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,T),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,T),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR);let F=i.getExtension("EXT_texture_filter_anisotropic");F&&i.texParameteri(i.TEXTURE_2D,F.TEXTURE_MAX_ANISOTROPY_EXT,8);let L=i.createFramebuffer(),O=await e(Vm,X2(g,p)),P=await e(Vm,j2),z=Math.max(64,Math.ceil(4e5/y));for(let[Q,B,j]of[[O,w,()=>{i.uniform2f(O.at("uFrom"),b[0],b[1]),i.uniform1f(O.at("uTexel"),M)}],[P,_,()=>{i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,w),i.uniform1i(P.at("uHeight"),0),i.uniform2f(P.at("uToSun"),o[0],o[1]),i.uniform1f(P.at("uTexel"),M),i.uniform1f(P.at("uReach"),E),i.uniform1i(P.at("uRound"),S?1:0)}]])for(let q=0;q<x;q+=z)i.bindFramebuffer(i.FRAMEBUFFER,L),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0),i.viewport(0,0,y,x),i.enable(i.SCISSOR_TEST),i.scissor(0,q,y,z),i.useProgram(Q.program),j(),i.bindVertexArray(c),i.drawArrays(i.TRIANGLES,0,3),i.disable(i.SCISSOR_TEST),i.bindFramebuffer(i.FRAMEBUFFER,null),i.flush(),await a();return i.bindTexture(i.TEXTURE_2D,_),i.generateMipmap(i.TEXTURE_2D),i.deleteFramebuffer(L),i.deleteTexture(w),i.deleteProgram(O.program),i.deleteProgram(P.program),_}let h=g=>Math.max(4,Math.round(r/g)).toFixed(1),f=await u(q2,`const float SIDE = ${r.toFixed(4)}, N0 = ${h(1.7)}, N1 = ${h(5.2)};`,s,s,[0,0],r/s,1.6,!0);await a();let d=Math.round(t.w/n),m=Math.round(t.h/n);return{broad:await u(W2,"",d,m,[t.x,t.y],n,14,!1),fine:f}}var Y2=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Jf=(i,e,t)=>i+(e-i)*t,Ta=(i,e,t)=>{let n=Y2((t-i)/(e-i));return n*n*(3-2*n)},ed={height:36*Math.PI/180,turn:17*Math.PI/180},Qf=[-Math.cos(ed.turn),Math.sin(ed.turn)],K2=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }`,Z2=`#version 300 es
precision highp float; precision highp sampler2D;
out vec4 o;
uniform vec3 uStage;      // width, height, pixels to a unit of the page
uniform vec3 uEye;        // the camera, from the middle of the wall
uniform vec4 uLook;       // the way it faces (cosine, sine), its lens, how far its picture is shifted up
uniform float uCm;        // units of the page to a centimetre of the wall
uniform sampler2D uBroad, uFine, uLetters;
uniform vec4 uArea;       // where the broad layer lies, in centimetres: corner, 1 / size
uniform float uSide;
uniform vec4 uSheet;      // where the letters' sheet lies: corner, 1 / size
uniform vec4 uPanel;      // the wall's joints: where one of each kind is, and a panel's size
uniform vec4 uDeep;       // the letters' backs and fronts over the wall; under what height the small ones are; their front
uniform vec4 uSun;        // to the sun
uniform vec4 uGap;        // the light: its left and right edge, and how soft each is
uniform vec4 uPane;       // its upper and lower edge (at x = 0), how they slope, how soft
uniform vec4 uBar;        // the window's upright bar: where, half its width, how soft; and how much light comes through a window that is hardly open
uniform vec2 uFocus;      // how far away it is sharp, and how soft it gets elsewhere
uniform vec4 uAir;        // how much the dust in the air takes from the sun; how far the sun has moved; how bright the room is; how soft the light's edges are in the air

const vec3 SUNLIGHT = vec3(1.42, 1.07, 0.69), NIGHT = vec3(5.0, 5.0, 7.0) / 255.0;
const vec3 BRASS = vec3(1.0, 0.725, 0.375);

float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }

float letters(vec2 p) {
  vec2 uv = (p - uSheet.xy) * uSheet.zw * vec2(1.0, -1.0), in_ = clamp(uv, 0.002, 0.998);
  return textureLod(uLetters, in_, 0.0).r + length((uv - in_) / uSheet.zw);
}
vec2 outward(vec2 p, float e) {
  vec2 g = vec2(letters(p + vec2(e, 0)) - letters(p - vec2(e, 0)), letters(p + vec2(0, e)) - letters(p - vec2(0, e)));
  return g / max(length(g), 1e-4);
}
float pane(vec2 p, float s) { float y = p.y - uPane.z * p.x; return smoothstep(uPane.y - s, uPane.y + s, y) * (1.0 - smoothstep(uPane.x - s, uPane.x + s, y)); }
// how much sun comes through the window to a point of the wall
float window(vec2 p) {
  float x = smoothstep(uGap.x - uGap.z, uGap.x + uGap.z, p.x) * (1.0 - smoothstep(uGap.y - uGap.w, uGap.y + uGap.w, p.x));
  return uBar.w * x * pane(p, uPane.w * (1.0 + 0.0007 * max(0.0, p.x - uGap.x))) * smoothstep(uBar.y - uBar.z, uBar.y + uBar.z, abs(p.x - uBar.x));
}
// what the metal sees of the room: a dark one; low in it the lit floor, the bright window to the left, a doorway
vec3 room(vec3 r) {
  vec3 c = vec3(0.030, 0.032, 0.038) + vec3(0.12, 0.125, 0.14) * smoothstep(0.0, 0.6, r.y);
  c += vec3(0.62, 0.44, 0.26) * exp(-pow((r.y + 0.40) / 0.20, 2.0));
  c += vec3(2.1, 1.70, 1.25) * exp(-pow((r.x + 0.62 + 0.3 * r.y) / 0.20, 2.0)) * smoothstep(-0.75, 0.1, r.y);
  float x = r.x + 0.55 * r.y;
  c += vec3(0.42, 0.36, 0.30) * smoothstep(0.02, 0.10, x) * smoothstep(0.24, 0.15, x);
  return c * uAir.z;
}
float sheen(vec3 n, vec3 h, float a) { float c = max(dot(n, h), 0.0), k = c * c * (a * a - 1.0) + 1.0; return a * a / (k * k); }
vec3 film(vec3 x) { x *= 0.86; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

void main() {
  vec2 s = gl_FragCoord.xy / uStage.z - 0.5 * uStage.xy;
  vec3 dir = vec3(uLook.y * uLook.z + uLook.x * s.x, s.y + uLook.w, -uLook.x * uLook.z + uLook.y * s.x);
  vec2 lean = dir.xy / dir.z;
  vec2 p = uEye.xy - lean * uEye.z;                       // where it meets the wall
  float t = -uEye.z / dir.z;
  float blur = uFocus.y * abs(t * uLook.z - uFocus.x) / (t * uLook.z);   // (in units of the page, on the screen)
  float px = t * (0.5 / uStage.z + blur) * 2.0, aa = px * 0.7;           // a pixel there, or as far as it is spread
  vec2 along = uSun.xy / uSun.z;                          // towards the sun, for each unit off the wall
  vec3 v = -normalize(dir), h = normalize(v + uSun.xyz);

  float base = letters(p);
  bool near = base < uDeep.y * (length(lean) + length(along)) + 26.0;
  bool small = p.y < uDeep.z;
  float back = uDeep.x * (small ? 0.35 : 1.0), front = small ? uDeep.w : uDeep.y;
  vec2 f = p + lean * front;
  float face = near ? letters(f) : 1e3, faced = 1.0 - smoothstep(-aa, aa, face);
  vec2 corner = s / uStage.xy;
  // the light in the room: a little of the sky, and what the lit floor in front of the wall sends back
  vec3 around = vec3(0.104, 0.110, 0.121) * (1.0 - 1.1 * dot(corner, corner));
  vec2 floor_ = (corner - vec2(0.12, -0.70)) * vec2(1.3, 2.2);
  around += vec3(0.160, 0.112, 0.072) * exp(-dot(floor_, floor_) * 1.9);
  around *= 1.0 - 0.26 * smoothstep(uGap.y, uGap.y + 0.55 * uStage.x, p.x);   // (away from the window it gets darker)
  around *= uAir.z;
  vec3 c = vec3(0.0);

  if (faced < 0.999) {
    /* ---- the wall ---- */
    vec2 cm = p / uCm; float soft = log2(1.0 + blur * uStage.z), cmPx = px / uCm;
    vec4 broad = texture(uBroad, (cm - uArea.xy) * uArea.zw, soft), fine = texture(uFine, cm / uSide, soft);
    vec2 tilt = (broad.xy - 0.5) * 2.0 + (fine.xy - 0.5) * 2.0;
    float rise = uSun.w, open = 1.0;                      // (open: how much of the room it sees)
    float ground = smoothstep(rise + 0.16, rise - 0.12, broad.z / 0.7) * smoothstep(rise + 0.35, rise - 0.30, fine.z / 0.7);
    float shade = 1.0, close = 1.0, thrown = 0.0;
    // the panels: each a shade of its own; a joint is a narrow groove, the sun's side of it in shadow
    vec2 to = (p - uPanel.xy) / uPanel.zw, id = floor(to), at = (to - id) * uPanel.zw / uCm, size = uPanel.zw / uCm;
    float tone = (broad.w - 0.5) * 1.9 + (fine.w - 0.5) * 1.3 + (hash(id + 11.3) - 0.5) * 0.20;
    const float WIDE = 0.55, DEEP = 0.75;
    vec2 across = min(at, size - at) - WIDE;
    vec2 out2 = smoothstep(-cmPx, cmPx, across);      // (0 in the groove)
    vec2 u = mix(at + WIDE, at - size + WIDE, step(size * 0.5, at));                      // (0 .. 2 WIDE, from left and from below)
    float in_ = max(1.0 - out2.x, 1.0 - out2.y);
    if (in_ > 0.0) {
      vec2 falls_ = DEEP * abs(uSun.xy / uSun.z);                                                      // (the sun comes from the left and from above)
      float sx = mix(1.0, smoothstep(-cmPx, cmPx, u.x - falls_.x), 1.0 - out2.x), sy = mix(1.0, smoothstep(-cmPx, cmPx, 2.0 * WIDE - u.y - falls_.y), 1.0 - out2.y);
      ground = mix(ground, min(sx, sy) * 0.8, in_); open *= 1.0 - 0.62 * in_;
    }
    tone -= 0.30 * exp(-max(min(across.x, across.y), 0.0) / 1.1) * (1.0 - in_);
    // the holes where the form was tied through the wall: a shallow cone, a plug of mortar at its end
    vec2 many = vec2(max(1.0, floor(size.x / 110.0 + 0.5)), 2.0), cell = size / many;
    vec2 hole = (floor(at / cell) + 0.5) * cell; hole.y = at.y < size.y * 0.5 ? 17.0 : size.y - 17.0;
    vec2 d2 = at - hole; float rad = length(d2);
    if (rad < 3.4 && letters((hole + id * size) * uCm + uPanel.xy) > uDeep.y * 2.0 + 3.0 * uCm) {
      const float R = 1.75, r1 = 1.15, D = 1.25;
      float inside = 1.0 - smoothstep(R - cmPx, R + cmPx, rad), deep = D * clamp((R - rad) / (R - r1), 0.0, 1.0);
      vec2 n2 = d2 / max(rad, 1e-3), sun2 = uSun.xy / uSun.z * deep;                                // (is the way to the sun out of it before it meets the rim?)
      float free = smoothstep(-0.18 - cmPx, 0.18 + cmPx, R - length(d2 + sun2));
      float cone = inside * smoothstep(r1 - cmPx, r1 + cmPx, rad);
      tilt = mix(tilt, -n2 * 1.6, cone); ground = mix(ground, free, inside); open *= 1.0 - inside * (0.42 + 0.2 * deep / D); tone = mix(tone, tone - 0.22, inside * (1.0 - cone));
      tone -= 0.16 * (1.0 - inside) * smoothstep(3.4, R, rad);
    }
    vec3 n = normalize(vec3(tilt, 1.0));
    float beam = window(p);
    if (beam > 0.0) {
      // (old glass is not even: it gathers the light in soft veins, which wander as the sun does)
      vec2 pane = vec2(p.x + 0.55 * p.y, p.y - 0.25 * p.x) / uStage.y * 1.15 + vec2(uAir.y, 0.0);
      vec2 bent = pane + 0.22 * vec2(noise(pane * 2.3 + 5.0), noise(pane * 2.3 + 17.0));
      float vein = 1.0 - abs(noise(bent * vec2(3.4, 6.2)) * 2.0 - 1.0), thread = 1.0 - abs(noise(bent * vec2(7.5, 13.0) + 31.0) * 2.0 - 1.0);
      beam *= 0.80 + 0.30 * vein * vein * vein + 0.20 * thread * thread * thread * vein + 0.16 * noise(pane * vec2(1.4, 2.6) + 3.0);
    }
    if (near) {
      // the letters' shadow: the way to the sun leads through them; the farther off, the softer
      if (beam > 0.0) for (int k = 0; k < 9; k++) {
        float z = mix(back, front, float(k) / 8.0), w = 0.30 + 0.055 * z / uSun.z + px;
        shade = min(shade, smoothstep(-w, w, letters(p + along * z)));
      }
      float d = letters(p + along * back * 0.4), stands = mix(uDeep.y, uDeep.w, smoothstep(uDeep.z + uCm, uDeep.z - uCm, p.y));
      close = mix(1.0, smoothstep(-stands * 0.9, stands * 2.6, d), 0.38);
      // (and what their polished sides throw back on to the wall)
      if (base < front * 1.8) thrown = max(0.0, dot(outward(p, 1.5), uSun.xy) / length(uSun.xy)) * exp(-pow(max(base, 0.0) / (front * 0.7), 2.0)) * smoothstep(-1.0, 2.0, base) * shade;
    }
    vec3 stone = vec3(0.145, 0.149, 0.156) * (1.0 + clamp(tone, -0.8, 0.9) * vec3(0.64));
    float falls = max(0.0, dot(n, uSun.xyz)) / uSun.z;
    c = stone * SUNLIGHT * vec3(1.12, 1.16, 1.25) * beam * ground * (falls * shade + 0.55 * thrown);
    c += stone * SUNLIGHT * 0.060 * beam * (1.0 - 0.55 * shade) * close * open;   // (the bright wall lights its own shadows)
    c += stone * around * 2.4 * (0.72 + 0.28 * n.z + 0.55 * dot(n.xy, vec2(-0.4, 0.5))) * close * open;

    /* ---- the letters' sides: bare metal, turned to the sun or away from it; near the wall they mirror it ---- */
    if (near && base < front * length(lean) + aa + 1.0) {
      float side = 1e3, hit = front, before = 1e3, was = front;
      vec2 q = p;
      int steps = int(clamp((front - back) * length(lean) * uStage.z / t / 1.2, 2.0, 24.0));
      for (int k = 0; k <= steps; k++) {
        float z = mix(front, back, float(k) / float(steps)); vec2 there = p + lean * z; float d = letters(there);
        if (d < 0.0 && side > 0.0) z = mix(was, z, clamp(before / (before - d), 0.0, 1.0));   // (between two steps)
        if (d < side) { if (side > 0.0) { hit = z; q = p + lean * z; } side = d; }
        before = d; was = z;
      }
      if (side < aa) {
        vec2 out_ = outward(q, (small ? 0.9 : uCm * 0.55) + px * 0.5); vec3 m = vec3(out_, 0.0), r = reflect(-v, m);
        float up = mix(0.6, clamp((hit - back) / (front - back), 0.0, 1.0), smoothstep(0.7, 2.5, (front - back) * length(lean) / px));   // (seen edge on, it is one line)
        float glad = max(0.0, dot(m, uSun.xyz)), b = window(q - along * hit);
        vec3 wallward = stone * (SUNLIGHT * window(q + out_ * 14.0) * (0.25 + 0.75 * smoothstep(-0.2, 0.4, dot(out_, uSun.xy))) + around * 2.0);
        vec3 e = BRASS * mix(wallward * (1.0 - 0.7 * up), room(r), 0.30 + 0.45 * up);
        e += BRASS * SUNLIGHT * b * glad * (0.30 + 0.10 * sheen(m, h, 0.5));
        e *= 0.55 + 0.45 * up;
        c = mix(c, e, 1.0 - smoothstep(-aa, aa, side));
      }
    }
  }

  /* ---- their faces: satin, with a fine polished edge ---- */
  if (faced > 0.001) {
    float bevel = small ? 0.75 : clamp(uCm * 0.34, 0.9, 1.7);
    float cut = smoothstep(-bevel - aa, -bevel + aa, face) * min(1.0, 2.2 * bevel / (bevel + aa)) * (small ? 0.55 : 1.0);
    vec2 g = f / uCm, out_ = cut > 0.0 ? outward(f, (small ? 0.8 : uCm * 0.4) + px * 0.5) : vec2(0.0);
    // (brushed upright, which draws the sun out sideways; and no plate is quite flat, so what it mirrors flows from letter to letter)
    float grain = (noise(g * vec2(7.0, 0.16)) + noise(g * vec2(13.0, 0.4) + 9.0) - 1.0) * smoothstep(0.35, 0.10, px / uCm);
    vec2 warp = (vec2(noise(g * 0.052 + 3.7), noise(g * 0.045 + 41.0)) - 0.5) * vec2(0.26, 0.24);
    vec3 m = normalize(vec3(out_ * 0.8 * cut + warp + vec2(grain * 0.055, 0.0), 1.0)), r = reflect(-v, m);
    float b = window(f - along * front), glad = max(0.0, dot(m, uSun.xyz));
    vec3 off_ = vec3(h.xy / h.z - m.xy / m.z, 1.0) / vec3(0.62, 0.115, 1.0); float drawn = 1.0 / (dot(off_, off_) * dot(off_, off_));
    vec3 e = BRASS * room(r) * (1.0 + 0.14 * grain) * (1.0 - 0.45 * cut) + BRASS * around * 0.35 * (1.0 - 0.6 * cut);
    e += BRASS * SUNLIGHT * b * glad * mix((0.30 + 2.3 * drawn) * (1.0 + 0.30 * grain), 0.06 + 1.3 * sheen(m, h, 0.34), cut);
    c = mix(c, e, faced);
  }

  /* ---- the picture ---- */
  // (a little dust in the air shows the sun's way through the room, less towards the camera)
  vec2 goes = lean - along; goes.x = abs(goes.x) < 1e-3 ? 1e-3 : goes.x;
  vec2 enter = (uGap.xy - p.x) / (goes.x * uEye.z), part = clamp(vec2(min(enter.x, enter.y), max(enter.x, enter.y)), 0.0, 1.0);
  float level = p.y - uPane.z * p.x, climbs = (goes.y - uPane.z * goes.x) * uEye.z, mist = uAir.w, through = 0.0;
  if (part.y > part.x) for (int k = 0; k < 6; k++) {
    float z = mix(part.x, part.y, (float(k) + 0.5) / 6.0), y = level + climbs * z;
    through += (1.0 - z) * (1.0 - z) * smoothstep(uPane.y - mist, uPane.y + mist, y) * smoothstep(uPane.x + mist, uPane.x - mist, y);
  }
  c += SUNLIGHT * uAir.x * through * (part.y - part.x) * 0.5;
  // (so much light spreads a little in the lens, over what lies in the dark beside it)
  float beside = max(max(uGap.x - p.x, p.x - uGap.y), 0.0), over = max(max(uPane.y - level, level - uPane.x), 0.0);
  float off = length(vec2(beside, over)) / t;
  c += SUNLIGHT * 0.8 * uAir.z * (0.006 * exp(-off / (0.018 * uStage.y)) + 0.018 * exp(-off / (0.085 * uStage.y)));
  c = film(c);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c = max(c, NIGHT);
  o = vec4(c + (hash(gl_FragCoord.xy) + hash(gl_FragCoord.yx + 7.7) - 1.0) / 255.0, 1.0);
}`,qm=-.126,Xm=150,$2=54e5;function jm({canvas:i,state:e,pause:t=()=>Promise.resolve(),onLost:n,onFound:r}){let s=i.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!s)throw new Error("WebGL 2 unavailable");let o=s.getExtension("KHR_parallel_shader_compile"),a=s.createVertexArray();async function c(B,j){let q=s.createProgram();for(let[Se,Ne]of[[s.VERTEX_SHADER,B],[s.FRAGMENT_SHADER,j]]){let X=s.createShader(Se);s.shaderSource(X,Ne),s.compileShader(X),s.attachShader(q,X),s.deleteShader(X)}if(s.linkProgram(q),o)for(;!s.getProgramParameter(q,o.COMPLETION_STATUS_KHR)&&!s.isContextLost();)await new Promise(Se=>setTimeout(Se,12));else await t();if(!s.getProgramParameter(q,s.LINK_STATUS))throw new Error(s.getAttachedShaders(q)?.map(Se=>s.getShaderInfoLog(Se)).join("")||s.getProgramInfoLog(q)||"program");let re={};return{program:q,at:Se=>re[Se]??(re[Se]=s.getUniformLocation(q,Se))}}let l=null,u=null,h=1,f=1,d=null,m=!1,v={eye:[0,0,1],look:[1,0,1,0],gap:[0,0,1,1],pane:[0,0,0,1],bar:[0,1,1,1],focus:[1,0],air:[0,0,1,1],dark:!1},g=(B,j,q,re,Se)=>{B[0]=j,B[1]=q,B.length>2&&(B[2]=re,B.length>3&&(B[3]=Se))},p=.35;function y({come:B=1,close:j=0,rest:q=0}){let{box:re,size:Se,tall:Ne}=d,X=1.32*Math.max(h,f*.72),Y=re.x1-re.x0,he=X*(1+.04*(1-Ta(p,1,B))-.03*Ta(0,1,j)),se=Math.cos(qm),Me=Math.sin(qm);g(v.eye,-Me*he,0,se*he),g(v.look,se,Me,X,0),g(v.focus,he,5);let ce=d.low?-.05:-.085,fe=re.x0-Y*.035-Math.max(1.25,.0016*f),Ve=re.y1+Se*.6-ce*re.x1,$=re.y0-Se*.5-ce*re.x0;g(v.gap,fe,h*.75,2.8,7),g(v.pane,Ve,$,ce,3.6);let we=Ta(0,1,(B-p)/(1-p)),k=Ta(0,1,j),{pane:me}=v;me[1]=Jf(Ve,$,we),me[0]=Jf(Ve,$,k);let ae=Ta(0,.12*f,me[0]-me[1]),Re=we*(1-k);me[3]=Jf(15,3.6,ae),v.dark=Re<1e-4,g(v.bar,re.x1+Y*(Ne?.3:.058),Se*.085,4,ae),g(v.air,.038*Re,B*.05+q*.16+j*.05,Re,.14*(Ve-$))}async function x(B,j){let q=Bm(B,j,e.lip||0),re=q.size*.7/24,Se=await Hm(q,Math.min(devicePixelRatio||1,2),t),Ne=s.createTexture();s.bindTexture(s.TEXTURE_2D,Ne),s.texStorage2D(s.TEXTURE_2D,1,s.R16F,Se.w,Se.h),s.texSubImage2D(s.TEXTURE_2D,0,0,0,Se.w,Se.h,s.RED,s.FLOAT,Se.data);for(let[se,Me]of[[s.TEXTURE_MIN_FILTER,s.LINEAR],[s.TEXTURE_MAG_FILTER,s.LINEAR],[s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE],[s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE]])s.texParameteri(s.TEXTURE_2D,se,Me);Se.data=null;let X={x:-.62*B/re,y:-.6*j/re,w:1.24*B/re,h:1.2*j/re};await t();let{broad:Y,fine:he}=await Wm(s,{build:c,area:X,texel:1/re,side:Xm,size:1024,toSun:Qf,gap:t});return{w:B,h:j,k:re,plan:q,at:Se,area:X,sheet:Ne,broad:Y,fine:he,gone(){[Ne,Y,he].forEach(se=>s.deleteTexture(se))}}}let b=null,M=()=>u&&u.w===i.clientWidth&&u.h===i.clientHeight;function E(){if(b||m||M()||!i.clientWidth||!i.clientHeight)return b||Promise.resolve();let B=s.isContextLost();return b=(async()=>{let j=await x(i.clientWidth,i.clientHeight);l||(l=await c(K2,Z2)),!(m||B||s.isContextLost())&&(u?.gone(),u=j,{w:h,h:f,plan:d}=j,_||(_=!0,i.width=i.height=1,P({},1/Math.max(h,f)),P({close:1},1)))})().finally(()=>{b=null}),b.then(()=>M()||s.isContextLost()?void 0:E())}let S=0,R=1,w=0,_=!1,T=null;function F(B,j){return T||(T={at:s.createFramebuffer(),to:s.createTexture()},s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,T.to),s.texStorage2D(s.TEXTURE_2D,1,s.RGBA8,B,j),s.bindFramebuffer(s.FRAMEBUFFER,T.at),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,T.to,0)),T.at}function L(){T&&(s.deleteFramebuffer(T.at),s.deleteTexture(T.to),T=null)}function O(B,j=!1){if(!u||!l||s.isContextLost())return!1;let q=performance.now(),re=q-w;w=q,re<250&&(S=Math.max(0,S+(re>Math.max(27,window.SceneIdle.pace()*1.28)?1:-1))),S>12&&R>(re>40?.75:.9)&&(R-=.15,S=0);let Se=Math.min(devicePixelRatio||1,2,Math.sqrt($2/(h*f))),Ne=Se*(j?1:R),X=Math.round(h*Ne),Y=Math.round(f*Ne),he=Math.round(h*Se),se=Math.round(f*Se);(i.width!==he||i.height!==se)&&(L(),i.width=he,i.height=se);let Me=X<he;return P(B,Ne,Me?F(X,Y):null,X,Y),Me&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.blitFramebuffer(0,0,X,Y,0,0,he,se,s.COLOR_BUFFER_BIT,s.LINEAR)),!0}function P(B,j,q=null,re=i.width,Se=i.height){if(y(B),s.bindFramebuffer(s.FRAMEBUFFER,q),s.viewport(0,0,re,Se),v.dark){s.clearColor(5/255,5/255,7/255,1),s.clear(s.COLOR_BUFFER_BIT);return}let Ne=l,{k:X,at:Y,area:he}=u;s.useProgram(Ne.program),s.bindVertexArray(a),z(0,u.broad,"uBroad"),z(1,u.fine,"uFine"),z(2,u.sheet,"uLetters"),s.uniform3f(Ne.at("uStage"),h,f,j),s.uniform3fv(Ne.at("uEye"),v.eye),s.uniform4fv(Ne.at("uLook"),v.look),s.uniform1f(Ne.at("uCm"),X),s.uniform4f(Ne.at("uArea"),he.x,he.y,1/he.w,1/he.h),s.uniform1f(Ne.at("uSide"),Xm),s.uniform4f(Ne.at("uSheet"),Y.x,Y.y,1/Y.W,1/Y.H),s.uniform4f(Ne.at("uDeep"),.8*X,2.5*X,d.split,.9*X),s.uniform4f(Ne.at("uPanel"),d.panel.x,d.panel.y,d.panel.w,d.panel.h);let se=ed.height;s.uniform4f(Ne.at("uSun"),Qf[0]*Math.cos(se),Qf[1]*Math.cos(se),Math.sin(se),Math.tan(se)),s.uniform4fv(Ne.at("uGap"),v.gap),s.uniform4fv(Ne.at("uPane"),v.pane),s.uniform4fv(Ne.at("uBar"),v.bar),s.uniform4fv(Ne.at("uAir"),v.air),s.uniform2fv(Ne.at("uFocus"),v.focus),s.drawArrays(s.TRIANGLES,0,3)}function z(B,j,q){s.activeTexture(s.TEXTURE0+B),s.bindTexture(s.TEXTURE_2D,j),s.uniform1i(l.at(q),B)}function Q(){L(),i.width>1&&(i.width=i.height=1),R=1,S=0}return i.addEventListener("webglcontextlost",B=>{B.preventDefault(),l=u=T=null,_=!1,m||n?.()}),i.addEventListener("webglcontextrestored",()=>{m||(a=s.createVertexArray(),E().then(()=>M()&&r?.()))}),{ready:E(),draw:O,fit:E,release:Q,get place(){if(!d||!u)return null;y({});let{eye:B,look:j,pane:q,gap:re}=v,{x0:Se,x1:Ne}=d.box,X=(we,k)=>{let me=j[2]/(j[1]*(we-B[0])+j[0]*B[2]);return[h/2+me*(j[0]*(we-B[0])-j[1]*B[2]),f/2-me*(k-B[1])]},Y=we=>q[1]+q[2]*we,he=X(Se,Y(Se)),se=X(Ne,Y(Ne)),Me=(se[1]-he[1])/(se[0]-he[0]),ce=X(re[0],0)[0],fe=X(Se,q[0]+q[2]*Se),Ve=Math.max(0,fe[1]+Me*((Me<0?h:ce)-he[0])),$=Math.min(f,he[1]+Me*((Me<0?ce:h)-he[0]));return{left:he[0],low:he[1],slope:Me,tall:d.tall,beam:{x:ce,y:Ve,w:h-ce,h:$-Ve,slope:Me}}},dispose(){m=!0,Q(),s.getExtension("WEBGL_lose_context")?.loseContext()}}}var td=`#version 300 es
precision highp float; precision highp sampler2D;
uniform vec4 uStage;                    // width, height, pixels to a unit, how far away the eye is
uniform vec4 uA, uB;                    // the two places: middle, half size
uniform vec4 uCropA, uCropB;            // what of each picture is shown
uniform vec4 uThere;                    // is a picture at A, and is it whole; the same for B
uniform vec4 uWhen;                     // the first and last grain leave; the first and last arrive
uniform vec3 uTell;                     // how far the passage is, how far the glide, the time
uniform sampler2D uPicA, uPicB, uCells; // (uCells: its place in the two orders, and how its middle is moved)
uniform vec2 uOrder;                    // which of the two orders counts
uniform float uSide;
float turn(vec2 orders) { return dot(orders, uOrder); }
float leaves(float o) { return mix(uWhen.x, uWhen.y, o); }
float lands(float o) { return mix(uWhen.z, uWhen.w, o); }
`,Ym=td+`
layout(location = 0) in vec4 aCell;     // the middle of its cell in the picture, two dice
layout(location = 1) in vec4 aDice;     // its place in the two orders, two dice
layout(location = 2) in vec3 aHead;     // where it lands on the headset, and when the light comes there, 0 to 1
uniform vec3 uGrain;                    // how wide a cell is; which level of a picture has one texel to a cell; how large the stars are
uniform vec2 uCount;                    // how many of the points are loose stars; the number of the last mote
uniform vec3 uRoom;                     // as far as the ribbon may go from its middle: the words stand there; and how far it flows along itself
uniform vec2 uKind;                     // what A and B are: 0 a picture, 1 the ring's mouth, 2 the sunbeam, 3 the headset
uniform vec3 uMouth;                    // the mouth: its middle, and how far from there anything can be seen
uniform vec4 uRibbon;                   // the way it leads, half its length, half its width
uniform vec4 uBend;                     // how far it swings, how far it is deep, how it is twisted, how fast that travels
uniform vec4 uBeam;                     // where the sun falls: how its edges slope, its upper one, its lower one, its left one
uniform vec3 uSky;                      // how bright the loose stars are; the gold of A and of B
out vec4 vColor; out float vWide;
const vec3 GOLD = vec3(1.0, 0.80, 0.50);

float ease(float t) { t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
// the curl of a few slow waves: it stirs the dust and crowds it nowhere
vec2 wander(vec2 p, float t) {
  vec2 v = vec2(0.9, -1.0) * cos(dot(p, vec2(1.0, 0.9)) * 2.1 + t * 0.9 + 1.0);
  v += vec2(-0.7, -1.3) * 0.70 * cos(dot(p, vec2(1.3, -0.7)) * 3.3 - t * 0.7 + 4.0);
  return v + vec2(1.5, 0.4) * 0.45 * cos(dot(p, vec2(-0.4, 1.5)) * 5.1 + t * 1.1 + 2.0);
}
// is a picture standing before this place?
float stands(vec2 at, vec4 b, vec2 there, bool second) {
  vec2 uv = (at - b.xy) / b.zw * 0.5 + 0.5;
  if (there.x < 0.5 || any(lessThan(uv, vec2(0.0))) || any(greaterThanEqual(uv, vec2(1.0)))) return 0.0;
  if (there.y > 0.5) return 1.0;
  float o = turn(texelFetch(uCells, ivec2(uv * uSide), 0).xy);
  return second ? step(lands(o), uTell.x) : step(uTell.x, leaves(o));
}
void nothing() { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; vColor = vec4(0.0); vWide = 0.0; }
void show(vec2 at, float wide, vec4 color) {
  if (uMouth.z > 0.0) color *= 1.0 - smoothstep(uMouth.z * 0.72, uMouth.z, length(at - uMouth.xy));
  vColor = color; vWide = wide * uStage.z; gl_PointSize = vWide + 1.5;
  gl_Position = vec4(at / uStage.xy * vec2(2.0, -2.0), 0.0, 1.0);
}
void main() {
  float t = uTell.x, bright = aDice.z * aDice.z; bright *= bright; float rare = bright * bright;
  vec3 star = mix(vec3(1.0, 0.95, 0.88), vec3(0.86, 0.93, 1.0), aDice.w);

  /* ---- the loose stars: we glide past them, slowly ---- */
  if (gl_VertexID < int(uCount.x)) {
    float z = fract(aCell.z + uTell.y), deep = mix(4.0, 1.0, z);
    vec2 at = (aCell.xy * 2.0 - 1.0) * uStage.xy * 1.15 / deep;
    float light = (0.28 + 0.72 * bright) * smoothstep(0.0, 0.25, z) * smoothstep(1.0, 0.86, z) * mix(0.5, 1.0, z) * uSky.x;
    if (light < 0.01) { nothing(); return; }
    light *= 1.0 - max(stands(at, uA, uThere.xy, false), stands(at, uB, uThere.zw, true));
    show(at, (0.9 + 1.0 * rare) * mix(0.8, 1.15, z) * uGrain.z, vec4(star * light, 0.0));
    return;
  }

  /* ---- a grain: where it is from and where it goes ---- */
  float o = turn(aDice.xy); if (uKind.y > 2.5) o = aHead.z;      // (the first to land there are the first to leave: none has to hurry)
  float from = leaves(uKind.y > 2.5 ? mix(o, aCell.z, 0.25) : uKind.x == 1.0 ? mix(o, aCell.z, 0.75) : o), to = lands(o), s = (t - from) / (to - from);
  bool mote = float(gl_VertexID) < uCount.y;
  if (uKind.x < 1.5 && s <= 0.0 || uKind.y < 0.5 && s >= 1.0) { nothing(); return; }   // (it is a part of the picture)
  s = clamp(s, 0.0, 1.0);
  vec2 q = aCell.xy * 2.0 - 1.0; float far = aCell.w * 2.0 - 1.0, wing = far * (0.3 + 0.7 * far * far); vec3 own[2], home[2]; vec2 lit = vec2(1.0);
  // (most of the dust is not seen where the sun is: it may come out, and go, that much nearer to where it goes to, or is from)
  vec2 mids[2]; mids[0] = uA.xy; mids[1] = uB.xy; if (!mote && uKind.x == 2.0) mids[0] = mix(uA.xy, uB.xy, 0.34); if (!mote && uKind.y == 2.0) mids[1] = mix(uB.xy, uA.xy, vec2(0.34, -0.06));
  for (int i = 0; i < 2; i++) {
    float kind = i == 0 ? uKind.x : uKind.y; vec4 b = i == 0 ? uA : uB;
    home[i] = vec3(b.xy + q * b.zw, 0.0); own[i] = star;
    if (kind < 0.5) own[i] = i == 0 ? textureLod(uPicA, uCropA.xy + aCell.xy * uCropA.zw, uGrain.y).rgb : textureLod(uPicB, uCropB.xy + aCell.xy * uCropB.zw, uGrain.y).rgb;
    else if (kind < 1.5) { home[i] = vec3(b.xy + (q + 0.6 * vec2(wing, aCell.z - 0.5)) * 0.46 * b.zw, -2.2 * uStage.w); lit[i] = 0.0; }
    else if (kind < 2.5) {                                // (in the sunbeam it hangs at all depths; only some of it is seen)
      vec2 w = q + 0.16 * wander(q * 1.3, 0.0) + (aCell.zw - 0.5) * 0.2; float deep = aDice.w * 2.0 - 1.0;
      w += (wander(q * 2.0 + aCell.zw * 5.0, uTell.z * 0.22) * 0.013 + vec2(0.0, 0.010) * sin(uTell.z * 0.17 + aCell.w * 6.3)) * (1.0 + 0.5 * deep);
      vec2 in_ = smoothstep(vec2(1.0), vec2(0.72), abs(w));
      home[i] = vec3(mids[i] + w * b.zw, deep * 0.22 * uStage.w); lit[i] = mote ? in_.x * in_.y * 0.5 : 0.0;
    } else home[i] = vec3(aHead.xy, 0.0);
  }

  /* ---- the ribbon: a long bend in depth, twisted; the twist travels along it, the grains themselves go little ---- */
  float u1 = ease(s / (uKind.x > 0.5 && uKind.x < 1.5 ? 0.46 : 0.56)), u2 = ease((s - 0.44) / 0.56), k = u1 * (1.0 - u2), flow = t - 0.5;
  vec2 n = uRibbon.xy, m = vec2(-n.y, n.x); if (m.x < 0.0) m = -m;
  float g = (aCell.z + aCell.w + aDice.w - 1.5) * 1.15;
  float L = dot(q, n) / 1.25 + flow * uRoom.z + g * 0.07, across = dot(q, m) * 0.55 + wing * 0.42;
  across *= 0.45 + 0.55 * min(abs(across), 1.2);                                 // (a dense middle, airy edges)
  across += 0.030 * sin(across * 34.0 + 2.5 * sin(L * 2.3 + 1.0) + flow * 2.0) + 0.016 * sin(across * 79.0 - 3.0 * sin(L * 3.1)); // (and threads, along the way it goes)
  float twist = 0.9 + uBend.z * L - flow * uBend.w, swing = uBend.x * sin(L * 3.0 - flow * 2.4 + 0.3);
  vec3 ribbon = vec3(n * L * uRibbon.z + m * swing, (-L + 0.35 * sin(L * 2.2 + 1.0)) * uBend.y);
  ribbon += vec3(m * cos(twist), sin(twist)) * across * uRibbon.w * (1.0 - 0.45 * L * L);
  if (uKind.x == 1.0) home[0] = vec3(uA.xy + ribbon.xy * 0.9, -2.2 * uStage.w);   // (in the ring's middle it is the same river, far away: it comes nearer)
  ribbon.xy += mix(mids[0], mids[1], ease(s));
  vec3 p = mix(mix(home[0], ribbon, u1), home[1], u2);
  p.xy += wander(p.xy / uStage.x * 2.0 + aCell.zw * 0.25, t * 2.0 + uTell.z * 0.2) * 0.022 * min(uStage.x, uStage.y) * 4.0 * k * (1.0 - k * 0.75);

  /* ---- in depth, and its light: its own colour near a picture, a star's on the way ---- */
  vec2 mid = mix(mids[0], mids[1], ease(s)); float near = uStage.w / (uStage.w - p.z); p.xy = mid + (p.xy - mid) * near;
  vec2 over = max(abs(p.xy - mid) - uRoom.xy * 0.5, 0.0), soft_ = uRoom.xy * 0.5;
  p.xy -= sign(p.xy - mid) * (over - soft_ * (1.0 - exp(-over / soft_))) * smoothstep(0.0, 0.25, s) * smoothstep(1.0, 0.75, s);
  float loose = smoothstep(0.0, 0.14, s) * smoothstep(1.0, 0.86, s), gone = smoothstep(0.02, 0.34, s), back = smoothstep(0.66, 0.97, s);
  if (uKind.x > 0.5) { gone = 1.0; loose = smoothstep(1.0, 0.86, s); }
  if (uKind.y > 0.5) { back = 0.0; loose = uKind.x > 0.5 ? 1.0 : smoothstep(0.0, 0.14, s); }
  float shine = (1.0 - 0.4 * k * exp(-across * across * 14.0)) * (0.045 + 1.05 * mix(bright, rare, 0.75 * k)) * mix(0.70, 1.30, smoothstep(0.75, 1.25, near)) * mix(1.0, 0.50 + 0.50 * abs(cos(twist)), k);   // (where it is seen from the side it is dense enough)
  float half_ = smoothstep(0.40, 0.60, s), drawn = abs(2.0 * smoothstep(0.1, 0.9, s) - 1.0);
  vec3 tint = mix(own[0] / max(max(own[0].r, own[0].g), max(own[0].b, 0.02)), own[1] / max(max(own[1].r, own[1].g), max(own[1].b, 0.02)), half_);
  vec3 way = mix(mix(star, tint, (0.25 + 0.5 * drawn) * (1.0 - 0.8 * rare)), GOLD * mix(0.9, 1.1, aDice.w), mix(uSky.y, uSky.z, uKind.y == 2.0 ? smoothstep(0.04, 0.42, s) : smoothstep(0.25, 0.75, s))) * shine;
  vec3 color = mix(mix(own[0], way, gone), own[1], back);
  float light = mix(mix(lit.x, 1.0, smoothstep(0.0, uKind.x < 1.5 ? 0.16 : 0.35, s)) * (uKind.x == 1.0 ? mix(0.62, 1.0, smoothstep(0.12, 0.52, s)) : 1.0), lit.y, uKind.y == 2.0 && !mote ? smoothstep(0.42, 0.90, s) : smoothstep(0.55, 1.0, s));
  if (uKind.y == 2.0 && !mote) light *= 1.0 - smoothstep(0.47, 0.67, t);      // (none is left hanging in the shade when the sun is there)
  if (uKind.x == 2.0 && !mote) light *= mix(0.10, 1.0, smoothstep(0.24, 0.43, t));   // (it is seen as the sun goes, not in front of the letters)
  if (uKind.y > 2.5) light *= mix(1.0, 0.62, smoothstep(0.5, 1.0, s)) * (1.0 - smoothstep(0.62 + 0.33 * aHead.z, 0.70 + 0.29 * aHead.z, t));   // (on the headset it goes out as the light comes there)
  if (p.z < -0.12 * uB.z && uKind.y < 2.5) light *= 1.0 - max(stands(p.xy, uA, uThere.xy, false), stands(p.xy, uB, uThere.zw, true));
  if (mote && (uKind.x == 2.0 || uKind.y == 2.0)) {    // (dust is seen where the sun falls: none in the shade, where the words stand)
    float y = p.y - uBeam.x * p.x; light *= mix(smoothstep(uBeam.y, uBeam.y + 22.0, y) * (1.0 - smoothstep(uBeam.z - 26.0, uBeam.z - 6.0, y)) * smoothstep(uBeam.w, uBeam.w + 16.0, p.x), 1.0, k);
  }
  if (light < 0.004) { nothing(); return; }
  show(p.xy, mix(uGrain.x * 1.16, (0.95 + 0.80 * rare) * mix(1.0, 0.84, k) * uGrain.z * mix(1.0, clamp(near, 0.35, 2.2), 0.6) * (uKind.y > 2.5 ? mix(1.0, 0.85, smoothstep(0.5, 1.0, s)) : 1.0), loose), vec4(color * light, 1.0 - loose));
}`,Km=`#version 300 es
precision highp float;
in vec4 vColor; in float vWide; out vec4 o;
void main() {
  o = vColor * clamp(vWide * 0.5 + 0.5 - length(gl_PointCoord - 0.5) * (vWide + 1.5), 0.0, 1.0);
  o.a = max(o.a, 0.04 * max(o.r, max(o.g, o.b)));   // (a breath of cover: a browser that converts colours may drop light which has none at all)
}`,Zm=td+`
out vec2 vAt; flat out int vSecond;
void main() {
  int i = gl_VertexID % 6; vSecond = gl_VertexID / 6;
  vec2 c = vec2(i == 1 || i == 2 || i == 4 ? 1.0 : -1.0, i == 2 || i == 4 || i == 5 ? 1.0 : -1.0);
  vec4 b = vSecond > 0 ? uB : uA; bool there = (vSecond > 0 ? uThere.z : uThere.x) > 0.5;
  vAt = c * (1.0 + 1.0 / b.zw);
  gl_Position = there ? vec4((b.xy + vAt * b.zw) / uStage.xy * vec2(2.0, -2.0), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,$m=td+`
in vec2 vAt; flat in int vSecond; out vec4 o;
uniform vec4 uLook;                     // for each: which level of it, how much brighter
void main() {
  bool second = vSecond > 0; vec4 b = second ? uB : uA, crop = second ? uCropB : uCropA; vec2 look = second ? uLook.zw : uLook.xy;
  vec2 at = vAt * b.zw, uv = clamp(vAt * 0.5 + 0.5, 0.0005, 0.9995);
  float corner = b.z * 0.08; vec2 in_ = abs(at) - b.zw + corner;
  float there = clamp(0.5 - (length(max(in_, 0.0)) + min(max(in_.x, in_.y), 0.0) - corner) * uStage.z, 0.0, 1.0);
  vec3 c = second ? textureLod(uPicB, crop.xy + uv * crop.zw, look.x).rgb : textureLod(uPicA, crop.xy + uv * crop.zw, look.x).rgb;
  if ((second ? uThere.w : uThere.y) < 0.5) {
    // the cells are no squares: each pixel belongs to the nearest of their moved middles, with an edge of about a pixel
    vec2 g = uv * uSide; ivec2 i0 = ivec2(g); float sum = 0.0, has = 0.0, sharp = 3.5 * b.z / uSide * uStage.z;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      ivec2 i = i0 + ivec2(x, y); if (any(lessThan(i, ivec2(0))) || any(greaterThanEqual(i, ivec2(uSide)))) continue;
      vec4 cell = texelFetch(uCells, i, 0); vec2 d = vec2(i) + 0.5 + (cell.zw - 0.5) * 0.9 - g;
      float w = exp(-dot(d, d) * sharp), when = turn(cell.xy); sum += w;
      has += w * (second ? step(lands(when), uTell.x) : step(uTell.x, leaves(when)));
    }
    there *= has / sum;
  }
  o = vec4(c * look.y, 1.0) * there;
}`;var Ds=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Co=(i,e,t)=>i+(e-i)*t,ss=(i,e,t)=>{let n=Ds((t-i)/(e-i));return n*n*(3-2*n)},J2=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},pi=700,Jm=2e3,Q2=54e5,eM=[0,0,24],tr=0,Qm=1,Aa=2,Ra=3,tM=[{a:Qm,b:tr,when:[-.1,.26,.7,.988],order:0,ribbon:[.66,-.75,1.75,.6],bend:[.3,.6,2.5,3]},{a:tr,b:tr,when:[.05,.34,.69,.985],order:0,ribbon:[.66,-.75,1.75,.6],bend:[.3,.6,2.5,3]},{a:tr,b:tr,when:[.05,.34,.69,.985],order:1,ribbon:[-.66,-.75,1.75,.6],bend:[-.3,.6,-2.5,-3]},{a:tr,b:Aa,when:[.05,.31,.53,.86],flow:.08,order:0,ribbon:[.66,-.75,1.75,.6],bend:[.3,.6,2.5,3],gold:[0,1]},{a:Aa,b:Ra,when:[0,.24,.6,.92],flow:.08,order:1,ribbon:[-.3,-.95,1.5,.45],bend:[-.3,.5,-2.3,-2.6],gold:[1,0]},{a:Aa,b:Ra,when:[0,.24,.6,.92],flow:.08,order:0,ribbon:[.66,-.75,1.6,.5],bend:[.3,.5,2.5,3],gold:[1,0]}];function eg({canvas:i,state:e,pictures:t,pause:n=()=>Promise.resolve(),onLost:r,onFound:s}){let o=i.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");let a=o.getExtension("KHR_parallel_shader_compile"),c=Math.max(innerWidth,innerHeight)>900&&Math.min(innerWidth,innerHeight)>500?240:200,l=c*c,u=!1,h=null;async function f(V,W){let ge=o.createProgram();for(let[J,Pe]of[[o.VERTEX_SHADER,V],[o.FRAGMENT_SHADER,W]]){let ie=o.createShader(J);o.shaderSource(ie,Pe),o.compileShader(ie),o.attachShader(ge,ie),o.deleteShader(ie)}if(o.linkProgram(ge),a)for(;!o.getProgramParameter(ge,a.COMPLETION_STATUS_KHR)&&!o.isContextLost();)await new Promise(J=>setTimeout(J,12));else await n();if(!o.getProgramParameter(ge,o.LINK_STATUS))throw new Error(o.getAttachedShaders(ge)?.map(J=>o.getShaderInfoLog(J)).join("")||o.getProgramInfoLog(ge)||"program");let ye={};return{program:ge,at:J=>ye[J]??(ye[J]=o.getUniformLocation(ge,J))}}let d=null;async function m(){let V=J2(41),W=Float32Array.from({length:4096},V),ge=new Uint8Array(l*4),ye=new Uint32Array(l),J=(Oe,xe)=>{let Ue=Math.floor(Oe),et=Math.floor(xe),He=Oe-Ue,qe=xe-et,H=He*He*(3-2*He),ve=qe*qe*(3-2*qe),oe=(be,je)=>W[(je&63)*64+(be&63)];return Co(Co(oe(Ue,et),oe(Ue+1,et),H),Co(oe(Ue,et+1),oe(Ue+1,et+1),H),ve)-.5};for(let Oe=0,xe=0;Oe<c;Oe++){for(let Ue=0;Ue<c;Ue++,xe++){let et=(Ue+.5)/c,He=(Oe+.5)/c,qe=(V()+V()-1)*.1,H=(ve,oe)=>255*Ds(Co(.13,.87,.5-(ve*.6-(He*2-1)*.8)/2.8)+J(et*3.2+oe,He*3.2+9)*.42+J(et*9+30,He*9+oe)*.16+qe);ge[xe*4]=H(et*2-1,3),ge[xe*4+1]=H(1-et*2,43),ge[xe*4+2]=V()*255,ge[xe*4+3]=V()*255,ye[xe]=xe}Oe%64===63&&await n()}for(let Oe=l-1;Oe>0;Oe--){let xe=V()*(Oe+1)|0,Ue=ye[Oe];ye[Oe]=ye[xe],ye[xe]=Ue}let Pe=new ArrayBuffer((pi+l)*12),ie=new Uint16Array(Pe),Ee=new Uint8Array(Pe);for(let Oe=0;Oe<pi+l;Oe++){let xe=Oe<pi?-1:ye[Oe-pi],Ue=(et,He)=>(et+.5+(ge[xe*4+He]/255-.5)*.9)/c;ie[Oe*6]=(xe<0?V():Ue(xe%c,2))*65535,ie[Oe*6+1]=(xe<0?V():Ue(xe/c|0,3))*65535,ie[Oe*6+2]=V()*65535,ie[Oe*6+3]=V()*65535,xe>=0&&(Ee[Oe*12+8]=ge[xe*4],Ee[Oe*12+9]=ge[xe*4+1]),Ee[Oe*12+10]=V()*255,Ee[Oe*12+11]=V()*255}return{cells:ge,points:Pe,wide:ie,heads:new Float32Array((pi+l)*3)}}let v=t.map(async V=>{let W=new Image;return W.src=V,await W.decode(),W});async function g(){d||(d=await m());let V=await Promise.all(v);await n();let W=await f(Ym,Km),ge=await f(Zm,$m);if(u||o.isContextLost())return;let ye=(Oe,xe,Ue)=>{let et=o.createTexture();o.bindTexture(o.TEXTURE_2D,et),o.texStorage2D(o.TEXTURE_2D,Oe,o.RGBA8,xe,Ue);for(let He of[o.TEXTURE_WRAP_S,o.TEXTURE_WRAP_T])o.texParameteri(o.TEXTURE_2D,He,o.CLAMP_TO_EDGE);return et};o.activeTexture(o.TEXTURE0);let J=ye(1,c,c);o.texSubImage2D(o.TEXTURE_2D,0,0,0,c,c,o.RGBA,o.UNSIGNED_BYTE,d.cells),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST);let Pe=[];for(let Oe of V){let xe=Oe.naturalWidth,Ue=Oe.naturalHeight;if(await n(),o.isContextLost())return;Pe.push({w:xe,h:Ue,t:ye(Math.floor(Math.log2(Math.max(xe,Ue)))+1,xe,Ue)}),o.texSubImage2D(o.TEXTURE_2D,0,0,0,o.RGBA,o.UNSIGNED_BYTE,Oe),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR)}let ie=o.createVertexArray(),Ee=o.createBuffer();o.bindVertexArray(ie),o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,d.points,o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,4,o.UNSIGNED_SHORT,!0,12,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.UNSIGNED_BYTE,!0,12,8),o.bindBuffer(o.ARRAY_BUFFER,Ee),o.bufferData(o.ARRAY_BUFFER,d.heads.byteLength,o.DYNAMIC_DRAW),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,3,o.FLOAT,!1,0,0);for(let Oe of[W,ge])o.useProgram(Oe.program),o.uniform1i(Oe.at("uPicA"),0),o.uniform1i(Oe.at("uPicB"),1),o.uniform1i(Oe.at("uCells"),2),o.uniform1f(Oe.at("uSide"),c);h={points:W,quads:ge,both:[ge,W],cells:J,pics:Pe,vertices:ie,heads:Ee,none:o.createVertexArray()},p=null,Me.fill(NaN),await n(),he()}let p=null,y=0,x=[0,0,0,0],b=null;function M(V,W,ge){let ye=ge?{heads:d.heads.slice(),box:x.slice(),t:0}:null;p=V,y=ce*1e4+fe;let J=V.length>>1,Pe=Array.from({length:J},(He,qe)=>qe).sort((He,qe)=>V[He*2]-V[qe*2]),ie=Math.max(1,Math.round(Math.sqrt(J*.6))),Ee=Math.ceil(J/ie);for(let He=0;He<Ee;He++)Pe.splice(He*ie,ie,...Pe.slice(He*ie,(He+1)*ie).sort((qe,H)=>V[qe*2+1]-V[H*2+1]));let Oe=Float32Array.from({length:J-1},(He,qe)=>Math.hypot(V[Pe[qe+1]*2]-V[Pe[qe]*2],V[Pe[qe+1]*2+1]-V[Pe[qe]*2+1])).sort()[J>>1],{wide:xe,heads:Ue}=d,et=W?.length===J&&W[J-1]>W[0];x.fill(0),x[0]=x[1]=1e9;for(let He=0;He<J;He++){let qe=V[He*2],H=V[He*2+1];qe<x[0]&&(x[0]=qe),H<x[1]&&(x[1]=H),qe>x[2]&&(x[2]=qe),H>x[3]&&(x[3]=H)}for(let He=pi;He<pi+l;He++){let qe=Math.min(Ee-1,Math.floor(xe[He*6]/65536*Ee)),H=Math.min(ie,J-qe*ie),ve=xe[He*6+1]/65536*H,oe=Math.min(H-1,Math.floor(ve)),be=Pe[qe*ie+oe],je=Pe[qe*ie+Math.min(H-1,oe+1)],Xe=V[be*2],dt=V[be*2+1],bt=V[je*2]-Xe,At=V[je*2+1]-dt,U=Math.hypot(bt,At),ue=U<Oe*2.2?ve-oe:0,ze=xe[He*6+2]/65535*6.2832,_e=Math.sqrt(xe[He*6+3]/65535)*.85*Math.min(U||Oe,Oe);Ue[He*3]=Xe+bt*ue-ce/2+Math.cos(ze)*_e,Ue[He*3+1]=dt+At*ue-fe/2+Math.sin(ze)*_e,Ue[He*3+2]=et?(W[be]-W[0])/(W[J-1]-W[0]):be/J}b=ye&&{...ye,heads2:Ue.slice(),box2:x.slice()},b||E()}function E(){o.bindBuffer(o.ARRAY_BUFFER,h.heads),o.bufferSubData(o.ARRAY_BUFFER,0,d.heads)}function S(V){let W=b,{heads:ge}=d;W.t=Math.min(1,W.t+V/.9);let ye=ss(0,1,W.t);for(let J=pi*3;J<ge.length;J++)ge[J]=W.heads[J]+(W.heads2[J]-W.heads[J])*ye;for(let J=0;J<4;J++)x[J]=Co(W.box[J],W.box2[J],ye);W.t===1&&(b=null),E()}let R=null,w=0;function _(){if(R&&w===ce*1e4+fe)return R;let V=600,W=ce<fe,ge=ce*(W?.47:.685),ye=fe*(W?.76:.51),J=W?ce*.42:Math.min(ce*.2,fe*.34),Pe=J*(W?.72:.62);w=ce*1e4+fe,R=new Float32Array(V*2);for(let ie=0;ie<V;ie++){let Ee=Math.sqrt((ie+.5)/V);R[ie*2]=ge+Math.cos(ie*2.39996)*Ee*J,R[ie*2+1]=ye+Math.sin(ie*2.39996)*Ee*Pe}return R}let T=new Float32Array(4),F=new Float32Array(4),L=new Float32Array(4),O=new Float32Array(4),P=new Float32Array(4),z=new Float32Array(4),Q={x:0,y:0,known:!1},B=(V,W,ge,ye,J)=>{V[0]=W,V[1]=ge,V[2]=ye,V[3]=J},j=e;function q(V,W,ge,ye){if(W===tr){let J=j.boxes[ge];B(V,J.x+J.w/2-ce/2,J.y+J.h/2-fe/2,J.w/2*ye,J.h/2*ye)}else if(W===Qm)B(V,Q.known?Q.x-ce/2:0,Q.known?Q.y-fe/2:0,Math.min(ce,.66*fe)/2,Math.min(ce,.66*fe)/2);else if(W===Aa){let J=j.beam;J?B(V,J.x+J.w/2-ce/2,J.y+J.h/2-fe/2,J.w/2*1.1,J.h/2*1.1):B(V,0,-.16*fe,ce*.5,fe*.34)}else p?B(V,(x[0]+x[2]-ce)/2,(x[1]+x[3]-fe)/2,(x[2]-x[0])/2,(x[3]-x[1])/2):B(V,0,.22*fe,ce*.4,fe*.2)}function re(V,W,ge){if(W!==tr){B(V,0,0,1,1);return}let ye=h.pics[ge],J=j.boxes[ge],Pe=Math.min(1,J.h/J.w*ye.w/ye.h);B(V,0,Math.min(eM[ge]/1e3,1-Pe),1,Pe)}let Se=(V,W)=>Math.max(0,Math.log2(h.pics[V].w/(j.boxes[V].w*W))-.35),Ne=V=>1+.1*(j.hover?.[V]||0),X=(V,W,ge,ye,J)=>V.b===Ra?Math.min(ge*W,.43*fe/Math.abs(J)):ce<fe?Math.min(ge*W,(W+14)/Math.abs(J)):Math.min(ge*W,.94*W/Math.abs(ye),.4*fe/Math.abs(J));function Y(V){let W=Ds(j.at,0,5),ge=Math.min(4,Math.floor(W)),ye=W-ge,J=tM[ge===4&&ce<fe?5:ge],{when:Pe}=J,{both:ie,quads:Ee,pics:Oe}=h,xe=ye===0||W===5;j.mouth&&(Q.x=j.mouth.x,Q.y=j.mouth.y,Q.known=!0);let Ue=ge-1,et=ge,He=j.boxes[Ds(ge===0?0:Ue,0,2)].w/2;q(T,J.a,Ue,1+.02*ss(0,.5,ye)),q(F,J.b,et,Co(.965,1,ss(.55,1,ye))),re(L,J.a,Ue),re(O,J.b,et);let qe=J.a===tr&&ye<Pe[1]&&j.lifted!==Ue,H=J.b===tr&&ye>Pe[2]&&j.lifted!==et;B(P,qe?1:0,ye<=Pe[0]?1:0,H||J.b===Ra?1:0,ye>=Pe[3]||J.b===Ra?1:0),B(z,qe?Se(Ue,V):0,qe?Ne(Ue):1,H?Se(et,V):0,H?Ne(et):1),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,i.width,i.height),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,h.cells),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,Oe[Ds(et,0,2)].t),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,Oe[Ds(Ue,0,2)].t);for(let ve of ie){if(ve===Ee&&!qe&&!H)continue;if(o.useProgram(ve.program),o.uniform4f(ve.at("uStage"),ce,fe,V,1.15*Math.max(ce,fe)),o.uniform4fv(ve.at("uA"),T),o.uniform4fv(ve.at("uB"),F),o.uniform4fv(ve.at("uCropA"),L),o.uniform4fv(ve.at("uCropB"),O),o.uniform4fv(ve.at("uThere"),P),o.uniform4fv(ve.at("uWhen"),Pe),o.uniform3f(ve.at("uTell"),ye,W*.08+Ve*.0012,Ve),o.uniform2f(ve.at("uOrder"),1-J.order,J.order),ve===Ee){o.uniform4fv(ve.at("uLook"),z),o.bindVertexArray(h.none),o.drawArrays(o.TRIANGLES,0,12);continue}let oe=J.ribbon,be=J.bend,je=oe[0],Xe=oe[1],dt=oe[3],bt=He;o.uniform3f(ve.at("uGrain"),He*2/c,Math.log2(800/c),Ds((He/165)**.4,.9,1.3)),o.uniform2f(ve.at("uCount"),pi,pi+Jm),o.uniform2f(ve.at("uKind"),J.a,J.b),j.mouth&&W<1?o.uniform3f(ve.at("uMouth"),j.mouth.x-ce/2,j.mouth.y-fe/2,j.mouth.r):o.uniform3f(ve.at("uMouth"),0,0,0),o.uniform4f(ve.at("uRibbon"),je,Xe,X(J,bt,oe[2],je,Xe),dt*bt);let At=J.b>=Aa?1e5:1;o.uniform3f(ve.at("uRoom"),ce<fe?1e5:(bt+.045*ce)*At,ce<fe?(bt+22)*At:1e5,J.flow??.36),o.uniform4f(ve.at("uBend"),be[0]*bt,be[1]*bt,be[2],be[3]);let U=j.beam,ue=U?.slope||0;U?o.uniform4f(ve.at("uBeam"),ue,U.y-fe/2-ue*(U.x-ce/2),U.y+U.h-fe/2-ue*ce/2,U.x-ce/2):o.uniform4f(ve.at("uBeam"),0,-1e5,1e5,-1e5),o.uniform3f(ve.at("uSky"),ss(0,.08,W)*(W<4?ss(3.45,3.2,W):ss(4.5,4.65,W)*ss(5,4.85,W)),J.gold?.[0]||0,J.gold?.[1]||0),o.bindVertexArray(h.vertices),o.drawArrays(o.POINTS,0,W===5?0:xe?ge===4?pi+Jm:pi:pi+l)}}function he(){if(!h||o.isContextLost()||e.shown)return;let V={x:0,y:0,w:10,h:10},W=[ce,fe];j={at:1.2,boxes:[V,V,V],lifted:-1},ce=fe=10,Y(.1),j=e,[ce,fe]=W,o.clear(o.COLOR_BUFFER_BIT)}let se=matchMedia("(prefers-reduced-motion: reduce)"),Me=new Float64Array(40),ce=0,fe=0,Ve=0,$=0,we=0,k=!1,me=!1,ae=null,Re=0,de=!1,ke=V=>{Me[Re]!==V&&(Me[Re]=V,de=!0),Re++};function Fe(V){Re=0,de=ae!==e.head,ae=e.head,ke(e.at),ke(ce),ke(fe),ke(V),ke(e.lifted),ke(e.mouth?1:0),ke(e.beam?1:0);for(let W of e.boxes)ke(W.x),ke(W.y),ke(W.w),ke(W.h);for(let W of e.hover)ke(W);return e.mouth&&(ke(e.mouth.x),ke(e.mouth.y),ke(e.mouth.r)),e.beam&&(ke(e.beam.x),ke(e.beam.y),ke(e.beam.w),ke(e.beam.h)),de}function I(){ce=i.clientWidth,fe=i.clientHeight}function A(V=performance.now()){if(!h||o.isContextLost())return!1;if(!e.shown)return k&&(k=!1,Me.fill(NaN),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT)),!1;if((!ce||!fe)&&I(),!ce||!fe||e.boxes.length<3)return!1;(!k||Math.round(e.at)===e.at)&&(me=!!window.SceneWeak);let W=Math.min(devicePixelRatio||1,me?1.5:2,Math.sqrt(Q2/(ce*fe))),ge=Math.round(ce*W),ye=Math.round(fe*W),J=i.width!==ge||i.height!==ye,Pe=Math.min(50,Math.max(0,V-$));if(Fe(W)||J||!k||b)we=V;else{let ie=V-we,Ee=e.at===4?14e3:7e3,Oe=se.matches?0:1-ss(Ee,Ee+7e3,ie);if(!Oe||Pe<30)return!1;Ve+=Pe/1e3*Oe}if(we===V&&!se.matches&&(Ve+=Pe/1e3),J&&(i.width=ge,i.height=ye),e.at>=4){let ie=e.head?.length?e.head:_(),Ee=y!==ce*1e4+fe||e.at===4||!k;(p!==ie||y!==ce*1e4+fe)&&M(ie,ie===e.head?e.headWhen:null,!Ee),b&&S(Pe/1e3)}return $=V,k=!0,Y(W),!0}function Z(){i.width>1&&(i.width=i.height=1)}let le=new ResizeObserver(()=>{I()});return le.observe(i),i.addEventListener("webglcontextlost",V=>{V.preventDefault(),h=null,u||r?.()}),i.addEventListener("webglcontextrestored",()=>{u||g().then(()=>{h&&s?.()},()=>{})}),{ready:g(),draw:A,resize:I,release:Z,dispose(){u=!0,h=null,le.disconnect(),Z(),o.getExtension("WEBGL_lose_context")?.loseContext()}}}var nM=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,iM=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel, uPart;
  uniform float uThreshold;
  varying vec2 vUv;
  // every pixel of the 4x4 block is kept only if it is bright itself, before they are averaged, so a
  // small bright point (a lit window, a speck of light) still glows instead of being averaged away
  void main() {
    vec3 s = vec3(0.0);
    for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
      vec3 c = clamp(texture2D(tDiffuse, min(vUv * uPart + uTexel * vec2(float(i) - 1.5, float(j) - 1.5), uPart - uTexel * 0.5)).rgb, vec3(0.0), vec3(24.0));
      s += c * smoothstep(uThreshold, uThreshold + 0.08, dot(c, vec3(0.299, 0.587, 0.114)));
    }
    gl_FragColor = vec4(s * 0.0625, 1.0);
  }`,rM=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,sM=`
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
  }`,oM=`
  #include <tonemapping_pars_fragment>
  uniform sampler2D tDiffuse, tNear, tFar;
  uniform float uNear, uFar, uVig, uGrain, uLast;
  uniform vec2 uPart, uTexel; uniform vec3 uBlack;
  varying vec2 vUv;
  vec3 at(vec2 uv) { return clamp(texture2D(tDiffuse, min(uv * uPart, uPart - uTexel * 0.5)).rgb, vec3(0.0), vec3(24.0)); }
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
    #ifdef FINE
      o.a = max(uLast, clamp(texture2D(tDiffuse, vUv * uPart).a, 0.0, 1.0));   // (for FXAA to read; on the page's own canvas nothing is clear)
    #endif
    // (never darker than the black of the stage it stands on)
    o.rgb = uBlack + o.rgb * (1.0 - uBlack);
    // (a step's worth of noise, the same one every time: the soft light in the dark has no bands)
    vec3 k = fract(vec3(gl_FragCoord.xyx) * 0.1031); k += dot(k, k.yzx + 33.33); o.rgb += (fract((k.x + k.y) * k.z) - 0.5) * uGrain / 170.0;
    gl_FragColor = o;
  }`,aM=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel, uPart;
  varying vec2 vUv;
  vec3 at(vec2 uv) { return texture2D(tDiffuse, min(uv, uPart - uTexel * 0.5)).rgb; }
  void main() {
    vec2 uv = vUv * uPart;
    vec3 luma = vec3(0.299, 0.587, 0.114);
    vec3 rgbNW = at(uv + vec2(-1.0, -1.0) * uTexel);
    vec3 rgbNE = at(uv + vec2( 1.0, -1.0) * uTexel);
    vec3 rgbSW = at(uv + vec2(-1.0,  1.0) * uTexel);
    vec3 rgbSE = at(uv + vec2( 1.0,  1.0) * uTexel);
    vec3 rgbM = at(uv);
    float lNW = dot(rgbNW, luma), lNE = dot(rgbNE, luma), lSW = dot(rgbSW, luma), lSE = dot(rgbSE, luma), lM = dot(rgbM, luma);
    float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
    float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.25 * (1.0 / 8.0), 1.0 / 128.0);
    float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
    dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * uTexel;
    vec3 a = 0.5 * (at(uv + dir * (1.0 / 3.0 - 0.5)) + at(uv + dir * (2.0 / 3.0 - 0.5)));
    vec3 b = a * 0.5 + 0.25 * (at(uv + dir * -0.5) + at(uv + dir * 0.5));
    float lB = dot(b, luma);
    vec3 c = (lB < lMin || lB > lMax) ? a : b;
    #ifdef FINE
      c = mix(rgbM, c, texture2D(tDiffuse, uv).a);
    #endif
    gl_FragColor = vec4(c, 1.0);
  }`,Po=(i,e)=>new Mt({vertexShader:nM,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function tg(i,{smooth:e=1,fine:t=!1}={}){let n=P=>new $t(4,4,{type:wn,depthBuffer:P}),r=new Map,s=[4,4],o=[4,4],a=1,c={value:new Te(1,1)},l={value:new Te};function u(){o=s.map(P=>Math.max(1,Math.round(P*a))),c.value.set(o[0]/s[0],o[1]/s[1]),l.value.set(1/s[0],1/s[1]);for(let P of[f,g])P.viewport.set(0,0,...o),P.scissor.set(0,0,...o)}let h=P=>{if(!r.has(P)){let z=n(!0);z.samples=P,z.resolveDepthBuffer=!1,z.setSize(s[0],s[1]),r.set(P,z)}return r.get(P)},f=h(0);function d(){if(f.samples){i.initRenderTarget(f);let P=i.getContext(),z=i.properties.get(f);z.__webglMultisampledFramebuffer&&z.__webglDepthbuffer&&(i.state.bindFramebuffer(P.FRAMEBUFFER,z.__webglFramebuffer),P.framebufferRenderbuffer(P.FRAMEBUFFER,P.DEPTH_ATTACHMENT,P.RENDERBUFFER,null),P.deleteRenderbuffer(z.__webglDepthbuffer),delete z.__webglDepthbuffer)}i.setRenderTarget(f)}let m=[n(!1),n(!1)],v=[n(!1),n(!1)],g=new $t(4,4,{depthBuffer:!1}),p=Po(iM,{tDiffuse:{value:f.texture},uTexel:l,uPart:c,uThreshold:{value:1}}),y=Po(rM,{tDiffuse:{value:null},uTexel:{value:new Te}}),x=Po(sM,{tDiffuse:{value:null},uDir:{value:new Te}}),b=Po(oM,{tDiffuse:{value:f.texture},tNear:{value:m[0].texture},tFar:{value:v[0].texture},uNear:{value:0},uFar:{value:0},uVig:{value:0},uGrain:{value:0},uLast:{value:0},uPart:c,uTexel:l,uBlack:{value:new N}});b.defines={ACES_FILMIC_TONE_MAPPING:""},Ot.getTransfer(i.outputColorSpace)===Yt&&(b.defines.SRGB_TRANSFER="");let M=Po("uniform sampler2D tDiffuse; uniform vec2 uPart; varying vec2 vUv; void main() { gl_FragColor = texture2D(tDiffuse, vUv * uPart); }",{tDiffuse:{value:null},uPart:c}),E=Po(aM,{tDiffuse:{value:g.texture},uTexel:l,uPart:c});t&&(b.defines.FINE="",E.defines={FINE:""});let S=new es(p),R=!0,w=!0,_=0,T=()=>{let[P,z]=R?s:[4,4];(g.width!==P||g.height!==z)&&g.setSize(P,z),u()},F=(P,z)=>{S.material=P,i.setRenderTarget(z),S.render(i)},L=([P,z])=>{x.uniforms.uDir.value.set(1/P.width,0),x.uniforms.tDiffuse.value=P.texture,F(x,z),x.uniforms.uDir.value.set(0,1/P.height),x.uniforms.tDiffuse.value=z.texture,F(x,P)},O=b.uniforms;return{uniforms:O,setGlow(P,z,Q){p.uniforms.uThreshold.value=Q;let B=j=>j+(1.2-2*j)*z;O.uNear.value=P*(B(1)+B(.8)),O.uFar.value=P*(B(.6)+B(.4)+B(.2)),w=P>.001},render(P,z,Q=null){if(d(),Q){let[B,j]=o,[q,re,Se,Ne]=Q.box;i.clear(),i.autoClear=!1,f.scissor.set(Math.floor(q*B),Math.floor(re*j),Math.ceil(Se*B)+1,Math.ceil(Ne*j)+1),f.scissorTest=!0,i.setRenderTarget(f),i.render(P,z),f.scissor.set(0,0,B,j),f.scissorTest=!1,i.setRenderTarget(f),i.clearDepth(),Q.first(),i.render(Q.scene,Q.camera),i.autoClear=!0}else i.render(P,z);w?(F(p,m[0]),L(m),y.uniforms.tDiffuse.value=m[0].texture,y.uniforms.uTexel.value.set(1/m[0].width,1/m[0].height),F(y,v[0]),L(v),L(v)):O.uNear.value=O.uFar.value=0,O.uLast.value=R?0:1,F(b,R?g:null),R&&F(E,null)},keep(P,z,Q){d(),i.render(P,z),M.uniforms.tDiffuse.value=f.texture,F(M,Q)},setSize(P,z,Q){let B=Math.max(1,Math.round(P*Q)),j=Math.max(1,Math.round(z*Q));s=[B,j],r.forEach(q=>q.setSize(B,j)),m.forEach(q=>q.setSize(Math.max(2,Math.round(B/4)),Math.max(2,Math.round(j/4)))),v.forEach(q=>q.setSize(Math.max(2,Math.round(B/16)),Math.max(2,Math.round(j/16)))),R=_<e,T()},pieces:()=>[()=>{d(),i.setRenderTarget(null)},...[...m,...v,g].map(P=>()=>i.initRenderTarget(P))],setPart(P){return a=P,u(),o},programs:()=>[[p,!1],[y,!1],[x,!1],[M,!1],[b,!1],[b,!0],[E,!0]],setSamples(P){if(P===_)return;let z=_,Q=r.get(z);_=P,f=h(P),p.uniforms.tDiffuse.value=b.uniforms.tDiffuse.value=f.texture,R=_<e,T(),Q&&(r.delete(z),Q.dispose())},dispose(){r.forEach(P=>P.dispose()),r.clear(),[...m,...v,g].forEach(P=>P.dispose()),[p,y,x,M,b,E].forEach(P=>P.dispose()),S.dispose()}}}var Lo=class extends sn{constructor(){super();let e=new qn;e.deleteAttribute("uv");let t=new Fn({side:on}),n=new Fn,r=new Ti(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new We(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new We(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new We(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new We(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new We(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new We(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new We(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new We(e,Io(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new We(e,Io(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new We(e,Io(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new We(e,Io(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new We(e,Io(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new We(e,Io(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Io(i){let e=new zt;return e.color.setScalar(i),e}var nd=new WeakMap;function bl(i){if(nd.has(i))return nd.get(i);let e=cM(i);return nd.set(i,e),e}function cM(i){let e=new DataView(i),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),r=n.extensions&&n.extensions.RM_packed;if(!r)return i;let s=28+t,o=new Uint8Array(i,s+n.bufferViews[r.view].byteOffset,n.bufferViews[r.view].byteLength),a=r.vertices,c=r.triangles,l=0,u=q=>{let re=o.subarray(l,l+q);return l+=q,re},h=u(c),f=u(r.refs),d=u(r.refs),m=r.widths.map(q=>Array.from({length:q},()=>u(a))),v=new Uint16Array(c*3),g=r.widths.map(()=>new Int32Array(a)),p=0,y=0;for(let q=0;q<c;q++){let re=h[q],Se=re!==255,Ne=q*3,X=-1;if(Se){let Y=(q-1-Math.floor(re/3))*3,he=re%3;v[Ne]=v[Y+(he+1)%3],v[Ne+1]=v[Y+he],X=v[Y+(he+2)%3]}for(let Y=Se?2:0;Y<3;Y++){let he=f[y]|d[y]<<8;if(y++,he){v[Ne+Y]=p-he;continue}let se=Y>=1?v[Ne]:p-1,Me=Y===2?v[Ne+1]:-1;for(let ce=0;ce<7;ce++){let fe=g[ce],Ve=m[ce],$=Ve[0][p]|Ve[1][p]<<8;Ve.length>2&&($|=Ve[2][p]<<16);let we=$&1?-($+1>>1):$>>1,k=se<0?0:Me<0?fe[se]:Se&&ce!==3&&ce!==4?fe[se]+fe[Me]-fe[X]:fe[se]+fe[Me]>>1;fe[p]=k+we}v[Ne+Y]=p++}}let x=n.images.map(q=>n.bufferViews[q.bufferView]),b=q=>q+3&-4,M=[a*12,a*12,a*8,c*6,...x.map(q=>q.byteLength)],E=0,S=M.map(q=>{let re={buffer:0,byteOffset:E,byteLength:q};return E+=b(q),re}),R={...n,bufferViews:S,buffers:[{byteLength:E}],images:n.images.map((q,re)=>({...q,bufferView:4+re})),accessors:[{bufferView:0,componentType:5126,count:a,type:"VEC3",min:r.min,max:r.max},{bufferView:1,componentType:5126,count:a,type:"VEC3"},{bufferView:2,componentType:5126,count:a,type:"VEC2"},{bufferView:3,componentType:5123,count:c*3,type:"SCALAR"}],meshes:[{...n.meshes[0],primitives:[{...n.meshes[0].primitives[0],attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3}]}]};delete R.extensions,delete R.extensionsUsed,delete R.extensionsRequired;let w=new TextEncoder().encode(JSON.stringify(R)),_=b(w.length),T=new ArrayBuffer(28+_+E),F=new DataView(T),L=28+_;new Uint8Array(T,20,_).fill(32),new Uint8Array(T,20).set(w),[1179937895,2,T.byteLength,_,1313821514].forEach((q,re)=>F.setUint32(re*4,q,!0)),F.setUint32(20+_,E,!0),F.setUint32(24+_,5130562,!0);let O=new Float32Array(T,L+S[0].byteOffset,a*3),P=new Float32Array(T,L+S[1].byteOffset,a*3),z=new Float32Array(T,L+S[2].byteOffset,a*2),Q=r.size/(2**r.bits.p-1),B=2/(2**r.bits.n-1),j=1/(2**r.bits.u-1);for(let q=0;q<a;q++){O[q*3]=r.lo[0]+g[0][q]*Q,O[q*3+1]=r.lo[1]+g[1][q]*Q,O[q*3+2]=r.lo[2]+g[2][q]*Q;let re=g[3][q]*B-1,Se=g[4][q]*B-1,Ne=1-Math.abs(re)-Math.abs(Se);if(Ne<0){let Y=(1-Math.abs(Se))*(re>=0?1:-1);Se=(1-Math.abs(re))*(Se>=0?1:-1),re=Y}let X=Math.hypot(re,Se,Ne)||1;P[q*3]=re/X,P[q*3+1]=Se/X,P[q*3+2]=Ne/X,z[q*2]=g[5][q]*j,z[q*2+1]=g[6][q]*j}return new Uint16Array(T,L+S[3].byteOffset,c*3).set(v),x.forEach((q,re)=>new Uint8Array(T,L+S[4+re].byteOffset,q.byteLength).set(new Uint8Array(i,s+q.byteOffset,q.byteLength))),T}var Fs=(i,e,t)=>new N(i,e,t);function ng(){let i=()=>[Fs(0,0,0),Fs(0,0,0),Fs(0,0,0)],e={lC:{value:i()},lU:{value:i()},lV:{value:i()},lE:{value:i()},uRoom:{value:1},uFade:{value:0}},t={uMid:{value:new yt(0,0,1,1)},uWall:{value:0},uPx:{value:new Te(1,1)}},n=Fs(0,0,0),r=Fs(0,0,0),s=Fs(0,1,0),o=Fs(0,0,1);return{U:e,wall:t,set(a,c,l,u,h,f,d,m){let v=e.lC.value[a].copy(c),g=n.copy(l).sub(v).normalize(),p=r.crossVectors(m||(Math.abs(g.y)>.98?o:s),g).normalize();e.lV.value[a].crossVectors(g,p).multiplyScalar(h/2),e.lU.value[a].copy(p).multiplyScalar(u/2),e.lE.value[a].set(f[0],f[1],f[2]).multiplyScalar(d)}}}var ig=`
uniform vec4 uMid; uniform float uWall; uniform vec2 uPx;
vec3 wall() { vec2 d = (gl_FragCoord.xy / uPx * 2.0 - 1.0 - uMid.xy) * uMid.zw; return vec3(0.0160, 0.0172, 0.0205) * uWall * exp(-dot(d, d)); }
`,Sr=`
uniform vec3 lC[3], lU[3], lV[3], lE[3];
uniform float uRoom, uFade;
// how much of a light of half-width 1 is seen by a look that is w wide, x from its middle
float across(float x, float w) { vec2 q = clamp(vec2(1.0 - x, 1.0 + x) * 0.72 / w, -1.0, 1.0); q *= 1.5 - 0.5 * q * q; return 0.5 * (q.x + q.y); }
// what is mirrored of one light, from p along r, on a surface this rough
vec3 lamp(int i, vec3 p, vec3 r, vec2 rough) {
  vec3 n = cross(lU[i], lV[i]); float d = dot(r, n);
  if (d > -1e-9) return vec3(0.0);
  float t = dot(lC[i] - p, n) / d;
  if (t <= 0.0) return vec3(0.0);
  vec3 q = p + r * t - lC[i]; vec2 h = vec2(length(lU[i]), length(lV[i])), at = vec2(dot(q, lU[i]), dot(q, lV[i])) / (h * h);
  vec2 s = (rough * t + 0.006) / h; float d2 = dot(at, at);
  float a = across(at.x, s.x) * across(at.y, s.y) * mix(1.0 - 0.28 * min(1.0, d2 * 0.5), max(0.0, 1.0 - d2) * max(0.0, 1.0 - d2), uFade);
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
float hash1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
`;var Ii=Math.PI*2,ni=Math.PI/2,Ca=(i,e)=>{let t=e[1]-i[1],n=-(e[0]-i[0]),r=Math.hypot(t,n)||1;return[[i[0],i[1],t/r,n/r],[e[0],e[1],t/r,n/r]]},Do=(i,e,t,n,r,s=5)=>Array.from({length:s+1},(o,a)=>{let c=n+(r-n)*(a/s);return[i+Math.cos(c)*t,e+Math.sin(c)*t,Math.cos(c),Math.sin(c)]}),Xi=(i,e,t=0)=>[[t,i,1,0],[t,e,1,0]],Tr=(i,e)=>[.2,.4,.6,.8,1].map(t=>{let n=t*ni;return[i*(1-Math.cos(n)),e-i+i*Math.sin(n),Math.cos(n),Math.sin(n)]});function Pa(){let i=[],e=[],t=[],n=[],r=(h,f,d,m,v,g,p)=>(i.push(h,f,d),e.push(m,v,g),t.push(p),i.length/3-1),s=(h,f,d=0,m=0,v=96)=>{let g=i.length/3;for(let[p,y,x,b]of h)for(let M=0;M<=v;M++){let E=M/v*Ii,S=Math.cos(E),R=Math.sin(E);r(d+S*p,y,m+R*p,S*x,b,R*x,f)}for(let p=0;p<h.length-1;p++)if(!(Math.abs(h[p][0]-h[p+1][0])+Math.abs(h[p][1]-h[p+1][1])<1e-7))for(let y=0;y<v;y++){let x=g+p*(v+1)+y,b=x+v+1;n.push(x,b,x+1,x+1,b,b+1)}},o=(h,f,d)=>{let m=i.length/3,v=h.length;for(let[y,x,b,M]of f)for(let[E,S,R,w]of h)r(E-R*y,x,S-w*y,R*b,M,w*b,d);for(let y=0;y<f.length-1;y++)for(let x=0;x<v;x++){let b=(x+1)%v,M=m+y*v+x,E=m+y*v+b,S=M+v,R=E+v;n.push(M,S,E,E,S,R)}let g=0,p=0;for(let[y,x]of h)g+=y/v,p+=x/v;for(let[y,x,b]of[[m+(f.length-1)*v,f[f.length-1][1],1],[m,f[0][1],-1]]){let M=[];for(let S=0;S<v;S++)M.push(r(i[(y+S)*3],x,i[(y+S)*3+2],0,b,0,d));let E=r(g,x,p,0,b,0,d);for(let S=0;S<v;S++)n.push(E,M[(S+1)%v],M[S])}};return{lathe:s,pull:o,slab:(h,f,d,m,v,g=0,p=0,y=8)=>{let x=[];for(let[b,M,E]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let S=0;S<=y;S++){let R=(E+S/y)*ni,w=Math.cos(R),_=Math.sin(R);x.push([g+b*(h/2-d)+w*d,p+M*(f/2-d)+_*d,w,_])}o(x,m,v)},band:(h,f,d,m,v,g)=>{let p=h.length,y=[...Xi(d,m-v),...Tr(v,m)].map(([b,M,E,S])=>[h,b,M,E,S]).concat([...Xi(d,m-v),...Tr(v,m)].reverse().map(([b,M,E,S])=>[f,-b,M,-E,S])),x=i.length/3;for(let[b,M,E,S,R]of y)for(let[w,_,T,F]of b)r(w-T*M,E,_-F*M,T*S,R,F*S,g);for(let b=0;b<y.length-1;b++)for(let M=0;M<p;M++){let E=(M+1)%p,S=x+b*p+M,R=x+b*p+E,w=S+p,_=R+p;n.push(S,w,R,R,w,_)}},ribbon:(h,f,d,m)=>{let v=i.length/3;h.forEach(([g,p],y)=>{let x=h[Math.max(0,y-1)],b=h[Math.min(h.length-1,y+1)],M=Math.hypot(b[0]-x[0],b[1]-x[1])||1,E=-(b[1]-x[1])/M,S=(b[0]-x[0])/M;r(g,p,f,E,S,0,m),r(g,p,d,E,S,0,m)});for(let g=0;g<h.length-1;g++){let p=v+g*2;n.push(p,p+2,p+1,p+1,p+2,p+3)}},done:()=>{let h=new Pt;return h.setAttribute("position",new gt(i,3)),h.setAttribute("normal",new gt(e,3)),h.setAttribute("aKind",new gt(t,1)),h.setIndex(n),h}}}var Li=.025,jn=.0134,os=.001,Ia=.0018,La=1e-4,lM=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646);async function uM(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d",{alpha:!1}),r=lM(4211),s=(F,L,O)=>{n.fillStyle=`rgb(${F*255|0},${L*255|0},${O*255|0})`},o=(F,L,O,P)=>{let z=Math.round(F*i),Q=Math.round(L*i);n.fillRect(z,Q,Math.max(1,Math.round((F+O)*i)-z),Math.max(1,Math.round((L+P)*i)-Q))};s(.24,.5,0),n.fillRect(0,0,i,i);let a=.011;s(.62,.62,0),o(a,a,1-2*a,1-2*a),s(.2,.45,.35),o(a+.004,a+.004,1-2*a-.008,1-2*a-.008);for(let F=0;F<2;F++)for(let L=0;L<46;L++){let O=.036+(L+.5*F)*.0204,P=.019+F*.016,z=.0112;O>.953||(s(.86+.1*r(),.1,.05),o(O,P,z,z),o(O,1-P-z,z,z),o(P,O,z,z),o(1-P-z,O,z,z))}await e();let c=(F,L,O,P,z,Q,B,j,q=.6)=>{s(.16,B,j*.6),o(F,L,O,P);let re=O/z,Se=P/Q,Ne=Math.min(re,Se)*.07;for(let X=0;X<Q;X++)for(let Y=0;Y<z;Y++){let he=q*(.94+.12*r()),se=F+Y*re+Ne,Me=L+X*Se+Ne,ce=re-2*Ne,fe=Se-2*Ne;s(he,B,j),o(se,Me,ce,fe),s(he*.55,B+.06,j),ce>fe?o(se+ce*.485,Me,ce*.03,fe):o(se,Me+fe*.485,ce,fe*.03),s(he*.8,B,j);for(let Ve=1;Ve<4;Ve++)ce>fe?o(se+ce*Ve/4-4e-4,Me,8e-4,fe):o(se,Me+fe*Ve/4-4e-4,ce,8e-4)}},l=(F,L,O,P,z,Q,B=.36)=>{s(B*.8,z,Q),o(F,L,O,P);let j=Math.max(4,Math.round(P/.0032)),q=P/j,re=[r()*9,r()*9,14+r()*16,10+r()*18];for(let Se=0;Se<j;Se++)for(let Ne=F;Ne<F+O-8e-4;){let X=Math.min(F+O-Ne,.0014+r()*r()*.012),Y=L+Se*q,he=.5+.5*Math.sin(Ne*re[2]*3+re[0])*Math.sin(Y*re[3]*3+re[1]);s(B*(.5+.6*r()+.45*he),z+.12*(he-.5),Q*(.7+.3*he)),o(Ne,Y,X*.94,q*.86),Ne+=X}},u=.056,h=.944,f=h-u;s(.13,.5,.3),o(u-.004,u-.004,f+.008,f+.008);for(let F of[u,h-.05])for(let L=0;L<8;L++){let O=u+L*f/8;l(F,O+.002,.03,f/8-.004,.72,.75,.5),c(F+(F<.5?.032:-0),O+.002,.016,f/8-.004,1,6,.3,.9,.7)}await e();let d=u+.058,m=h-.058,v=m-d,g=.232,p=(v-.018)/4;for(let F=0;F<4;F++){let L=d+F*(p+.006),O=u,P=(z,Q,B,j,q,...re)=>z(L+Q*p,O+B*g,j*p,q*g,...re);P(l,0,0,.44,.4,.42,.55,.42),P(l,.46,0,.54,.24,.56,.5,.38),P(c,.46,.26,.26,.3,2,5,.22,.85,.54),P(l,.74,.26,.26,.3,.38,.6,.4),P(c,0,.42,.44,.14,5,1,.26,.8,.52),P(c,0,.58,1,.42,7,5,.12,.95,.6),await e()}let y=u+g+.01,x=.118;c(d,y,v*.485,x,14,5,.05,1,.64),c(d+v*.515,y,v*.485,x,14,5,.05,1,.64),l(d+v*.488,y,v*.024,x,.6,.3,.5),await e();let b=y+x+.01,M=h-b,E=d+v*.56,S=(m-E-.006)/2,R=M/5;for(let F=0;F<5;F++)for(let L=0;L<2;L++){let O=E+L*(S+.006),P=b+F*R;l(O,P,S*.62,R-.005,.86,.4,.42),c(O+S*.64,P,S*.36,R-.005,3,6,.94,.75,.52)}await e();let w=v*.55/7;for(let F=0;F<3;F++)for(let L=0;L<7;L++)c(d+L*w,h-(F+1)*w,w*.95,w*.95,5,5,.17,.65,.53);await e();let _=(F,L,O,P,z)=>{if(!z||Math.max(O,P)<.05){let B=r(),j=.002;if(B<.36)c(F+j,L+j,O-2*j,P-2*j,Math.max(1,Math.round(O/.022)),Math.max(1,Math.round(P/.018)),r(),.6+.4*r(),.44+.16*r());else if(B<.92)l(F+j,L+j,O-2*j,P-2*j,r(),.3+.5*r(),.3+.16*r());else{s(.4,.6,.1),o(F+j,L+j,O-2*j,P-2*j),s(.66,.2,.1);for(let q=0;q<6;q++)o(F+O*(.1+q*.14),L+P*.15,O*.08,P*.7)}return}let Q=.32+.36*r();O>P?(_(F,L,O*Q,P,z-1),_(F+O*Q,L,O*(1-Q),P,z-1)):(_(F,L,O,P*Q,z-1),_(F,L+P*Q,O,P*(1-Q),z-1))};_(d,b,v*.55,M-3*w-.004,5),await e(),n.globalAlpha=.16,s(.75,.25,.4);for(let F=0;F<34;F++)o(u+F*f/34,u,.0011,f);for(let F=0;F<34;F++)o(u,u+F*f/34,f,.0011);n.globalAlpha=1;let T=new ui(t);return T.wrapS=T.wrapT=Wn,T.anisotropy=8,T.generateMipmaps=!0,T.minFilter=hn,T}function hM(){let i=Pa(),{slab:e}=i,t=Li/2,n=jn/2;e(Li,Li,7e-4,[...Xi(0,os-8e-5),...Tr(8e-5,os)],0,0,0,6);let r=.0021,s=os+62e-5,o=(u,h,f=8)=>{let d=[],m=t-u;for(let[v,g,p]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let y=0;y<=f;y++){let x=(p+y/f)*ni;d.push([v*(m-h)+Math.cos(x)*h,g*(m-h)+Math.sin(x)*h,Math.cos(x),Math.sin(x)])}return d};i.band(o(22e-5,8e-4),o(r,4e-4),os,s,12e-5,1),e(jn+.0012,jn+.0012,7e-4,[0,.2,.4,.6,.8,1].map(u=>[6e-4*u,os+42e-5*u*u,.1+.7*u*u,.99-.38*u*u]),2,0,0,6),e(jn,jn,16e-5,[...Xi(os,Ia-La),[0,Ia-La,.7071,.7071],[La,Ia,.7071,.7071]],3,0,0,3);let a=(u,h,f,d,m)=>{let v=d*.24,g=d-2*v,p=os+m*.9,y=(x,b,M,E)=>e(f?m:b,f?b:m,5e-5,[...Xi(os,E-5e-5),...Tr(5e-5,E)],M,u+(f?0:x),-(h+(f?x:0)),2);y(-(g+v)/2,v,5,p),y((g+v)/2,v,5,p),y(0,g,4,p-m*.05)},c=(n+95e-5+t-r)/2;for(let u of[-1,1])for(let h=0;h<11;h++){let f=(h-5)*.00128,d=h===0||h===5||h===10;Math.abs(h-5)!==3&&(a(u*c,f,!0,d?.00112:92e-5,d?6e-4:48e-5),a(f,u*c,!1,d?.00112:92e-5,d?6e-4:48e-5))}let l=i.done();return l.rotateX(ni),l.translate(0,0,-Ia),l}var fM="attribute float aKind; varying vec3 vP, vL; centroid varying vec3 vN; centroid varying float vUp; varying float vKind; void main() { vL = position; vKind = aKind; vUp = normal.z; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",dM=`
${Sr}
uniform sampler2D tChip; uniform float uLit, uFrame, uSweep, uFront, uFresh, uPack, uTouch; // (centroid: at a rim nothing is worked out for a place beside it; those were sparks)
varying vec3 vP, vL; centroid varying vec3 vN; centroid varying float vUp; varying float vKind;
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash1(i.x + i.y * 57.0), hash1(i.x + 1.0 + i.y * 57.0), f.x), mix(hash1(i.x + i.y * 57.0 + 57.0), hash1(i.x + i.y * 57.0 + 58.0), f.x), f.y); }
// as mirrored() in studio.js, for two roughnesses at once: the metal's and that of the clear coat over it
void coated(vec3 p, vec3 r, float a, float b, out vec3 soft, out vec3 sharp) {
  soft = sharp = room(r);
  for (int i = 0; i < 3; i++) {
    vec3 n = cross(lU[i], lV[i]); float d = dot(r, n), t = d < -1e-9 ? dot(lC[i] - p, n) / d : 0.0;
    if (t > 0.0) {
      vec3 q = p + r * t - lC[i]; vec2 h = vec2(length(lU[i]), length(lV[i])), at = vec2(dot(q, lU[i]), dot(q, lV[i])) / (h * h), s = (a * t + 0.006) / h, c = (b * t + 0.006) / h;
      float d2 = dot(at, at); vec3 e = lE[i] * mix(1.0 - 0.28 * min(1.0, d2 * 0.5), max(0.0, 1.0 - d2) * max(0.0, 1.0 - d2), uFade);
      soft += e * across(at.x, s.x) * across(at.y, s.y); sharp += e * across(at.x, c.x) * across(at.y, c.y);
    }
  }
}
// polished silicon: a dark mirror. Of the second lamp it shows one clear edge, aslant, and behind it the light that fades away
vec3 silicon(vec3 v, vec3 n, vec3 matt, vec2 g) {
  vec3 r = reflect(-v, normalize(n + vec3(g - 0.5, 0.0) * 0.05)), l = cross(lU[1], lV[1]); float d = min(dot(r, l), -1e-9), t = max(0.0, dot(lC[1] - vP, l) / d);
  float x = 1.0 - dot(vP + r * t - lC[1], lU[1]) / dot(lU[1], lU[1]) - 0.75 * (g.y - 0.62) + 0.35 * (g.y - 0.5) * (g.y - 0.5);
  // (small, in the headset, that light has to be told at a glance: brighter, and its edge across the middle)
  x = mix(x, 1.5 * x - 1.02 + 0.55 * (g.x - 0.5), uPack);
  return lE[1] * (smoothstep(-0.09, 0.08, x) * (0.015 + mix(0.075, 0.105, uPack) * exp(-mix(3.0, 1.6, uPack) * max(0.0, x)))) * vec3(0.93, 0.97, 1.05) + mirrored(vP, r, vec2(0.25)) * vec3(0.0085, 0.009, 0.011) * (1.0 + 2.0 * uPack) + matt * vec3(0.008, 0.009, 0.011);
}
void main() {
  // (how fast things change from one point of the picture to the next: asked before the first branch, inside one it is undefined)
  vec2 q = vL.xy, a = abs(q), wq = fwidth(q), g = q / ${jn.toFixed(4)} + 0.5, gx = dFdx(g), gy = dFdy(g); float m = max(a.x, a.y), wm = fwidth(m);
  int kind = int(vKind + 0.5); vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float cosv = max(0.0, dot(n, v)), F = 0.045 + 0.955 * pow(1.0 - cosv, 5.0), up = step(0.7, vUp);
  // (one long soft light goes over all of it, from left to right)
  float band = (dot(q, vec2(0.88, 0.47)) / ${(Li/2).toFixed(5)} - uSweep) / 0.38, shine = exp(-band * band);
  // the light that prints: a soft window, open for a quarter of the chip's height behind uFront, a little wider than the chip
  float on = max(1.0 - 0.6 * uPack, smoothstep(0.9, 1.0, uFront)), long_ = 0.25 + 0.10 * uFresh, side = 1.0 - smoothstep(0.60, 0.85, abs(g.x - 0.5));
  float aside = g.x - 0.5 - 0.18 * uTouch, by = (g.x - 0.5 - 0.5 * uTouch) / 0.32, ahead = uFront - 0.16 * aside * aside;   // (its middle a little ahead: a pool of light, not a bar)
  on *= side * (1.0 - 0.24 * abs(uTouch) + 0.34 * abs(uTouch) * exp(-by * by));   // (a little stronger where the finger is)
  float pool = smoothstep(-0.065, 0.045, ahead - g.y) * (1.0 - smoothstep(long_ - 0.17, long_ + 0.03, ahead - g.y));
  // frame, board and small parts: how much of their light they have (it comes out of the dark from the chip's upper end on, where
  // the light left it), and a breath of the light that prints on what lies beside the chip
  float pack = 1.0; vec3 beside = vec3(0.0);
  if (kind != 3 && uPack < 1.0) {
    pack = max(max(uPack * uPack, kind == 1 ? 0.012 : kind == 2 ? 0.27 : 0.0), smoothstep(0.0, 1.0, uPack * 2.2 - 1.2 * min(1.0, length(q - vec2(0.0, ${(jn/2).toFixed(5)})) / ${(Li*.85).toFixed(5)})));
    float off = m - ${(jn/2).toFixed(5)};
    beside = exp(-off / 0.0012) * on * smoothstep(-0.10, 0.06, ahead - g.y) * (1.0 - smoothstep(long_ - 0.20, long_ + 0.10, ahead - g.y)) * 0.06 * max(0.0, 0.3 + 0.7 * n.z)
      * (kind == 0 ? vec3(0.10, 0.15, 0.13) : kind == 1 || kind == 5 ? vec3(0.6) : kind == 2 ? vec3(0.06) : vec3(0.45, 0.36, 0.27));
    if (pack < 0.003) { gl_FragColor = vec4(beside * uLit, 1.0); return; }   // (in the dark: the lamps needn't be asked)
  }
  vec3 r = reflect(-v, n), c, matt = room(n) * 2.0;
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i];
  if (kind == 3) {
    vec3 t = textureGrad(tChip, g, gx * 0.8, gy * 0.8).rgb; float px = max(length(gx), length(gy));
    float s = ahead - g.y - (t.g - 0.5) * 0.030;   // (how far behind the front: each field a breath earlier or later)
    float lit = smoothstep(-0.065, 0.045, s) * (1.0 - smoothstep(long_ - 0.17, long_ + 0.03, s)) * on, done = smoothstep(0.0, 0.05, s), small = uPack * (1.0 - smoothstep(0.9, 1.0, uFront)), cool = max(smoothstep(0.02, 0.15 + 0.11 * uFresh, s), small);
    float fine = smoothstep(0.0011, 0.0003, px), rows = t.b > 0.5 ? g.y : g.x; t.r *= 1.0 + fine * 0.30 * (smoothstep(0.25, 0.4, abs(fract(rows * 640.0) - 0.5)) - 0.45) * step(0.3, t.b);
    float f = t.g + 1.1 * (dot(r.xy, vec2(0.8, -0.6)) - 0.377);   // (the colours change with where one stands)
    vec3 tint = mix(mix(vec3(1.00, 0.52, 0.17), vec3(0.70, 0.33, 0.33), smoothstep(0.18, 0.40, f)), vec3(0.07, 0.36, 0.80), smoothstep(0.32, 0.60, f)); tint = mix(tint, vec3(0.44, 0.17, 0.74), 0.85 * smoothstep(0.66, 0.92, f)); tint = mix(vec3(0.62), tint, 0.93);
    c = vec3(0.0);
    if (done < 1.0) c += (1.0 - done) * silicon(v, n, matt, g);   // (still bare)
    if (done > 0.0) {
      // its face: metal wires finer than the eye, under clear coats that give each field a colour of its own
      float metal = 0.10 + 0.90 * t.r * t.r * 1.5;
      vec3 soft, sharp; coated(vP, r, 0.10, 0.05, soft, sharp);
      vec3 d = soft * tint * metal * 0.40 + matt * tint * (0.004 + 0.034 * t.r * t.r) + sharp * F * 0.35;
      d += shine * tint * metal * 1.15 + smoothstep(0.95, 0.70, abs(band + 0.15)) * vec3(0.014, 0.015, 0.018);   // (in its metal the light is soft, on the clear coat over it sharper)
      c += done * d;
    }
    // in the light: the pattern itself, nearly white, that cools down to its colours
    c = c * (1.0 - 0.6 * lit * (1.0 - cool)) + lit * (0.03 + 0.97 * smoothstep(0.14, 0.62, t.r)) * mix(vec3(0.95, 0.98, 1.0), tint * 1.5, cool) * mix(1.08, 0.85, cool) * (1.0 - 0.42 * small);   // (small, in the headset, less of it: there the colours have to be told)
    c *= smoothstep(0.0, max(0.00005, 1.6 * wm), ${(jn/2-La).toFixed(5)} - m);   // (its rim, soft: as a hard one it was a row of teeth)
    // its ground edge catches the lamps; under it the sawn side
    if (vUp < 0.95) c = vUp < 0.3 ? matt * vec3(0.012, 0.0125, 0.014)
      : (mirrored(vP, r, vec2(0.22)) * (0.03 + 0.15 * exp(-9.0 * (g.x - 0.60) * (g.x - 0.60))) + matt * 0.055 + on * pool * 0.16) * vec3(0.93, 0.97, 1.04) * mix(0.25, 1.0, smoothstep(0.4, 2.2, ${La.toFixed(5)} / wm));
  } else if (kind == 0) {
    // dark lacquer; under it the tracks run straight out from the chip on every side
    float along = a.x > a.y ? q.y : q.x, w = (a.x > a.y ? wq.y : wq.x) / 0.00026, line = smoothstep(0.30 + w, 0.30 - w, abs(fract(along / 0.00026) - 0.5)) * (1.0 - smoothstep(0.5, 1.4, w)) * up;
    float close = smoothstep(${(Li/2-.0021+2e-4).toFixed(5)}, ${(Li/2-.0021-.0011).toFixed(5)}, m) * mix(0.55, 1.0, smoothstep(${(jn/2).toFixed(5)}, ${(jn/2+.0022).toFixed(5)}, m));   // (in the corners between the frame and the chip less light gets there)
    c = matt * mix(vec3(0.010, 0.022, 0.019), vec3(0.030, 0.048, 0.036), line) * mix(0.35, 1.0, close) + mirrored(vP, r, vec2(0.14)) * F * 0.55 * close + shine * up * close * mix(vec3(0.004, 0.0065, 0.0055), vec3(0.012, 0.017, 0.013), line);
    if (up < 0.5) { float s = smoothstep(0.25, 0.4, abs(fract((vL.z + ${Ia.toFixed(5)}) / 0.00025) - 0.5)); c = matt * mix(vec3(0.050, 0.046, 0.030), vec3(0.020, 0.024, 0.018), s) + mirrored(vP, r, vec2(0.3)) * F * 0.4; }
  } else if (kind == 1) {
    // satin nickel, drawn along each bar
    vec2 g = a.x > a.y ? q.yx : q; float w = a.x > a.y ? wq.x : wq.y;
    // (each only as long as it is coarser than a point of the picture)
    float brush = (noise(vec2(g.x * 520.0, g.y * 26000.0)) - 0.5) * smoothstep(1.7, 0.7, w * 26000.0) + 0.6 * (noise(vec2(g.x * 260.0, g.y * 9000.0)) - 0.5) * smoothstep(1.7, 0.7, w * 9000.0) + 0.35 * (noise(vec2(g.x * 160.0, g.y * 3200.0)) - 0.5) * smoothstep(1.7, 0.7, w * 3200.0);
    vec3 k = normalize(n + (a.x > a.y ? vec3(brush, 0.0, 0.0) : vec3(0.0, brush, 0.0)) * 0.07 * up);
    c = (mirrored(vP, reflect(-v, k), vec2(0.30)) * vec3(0.50, 0.488, 0.47) * (0.92 + 0.16 * brush) + matt * vec3(0.052, 0.051, 0.050) * (1.0 + 0.25 * brush)) * 0.50
      + shine * vec3(0.60, 0.585, 0.56) * (0.85 + 0.35 * brush);
    c *= mix(0.10, 1.0, smoothstep(0.6, 0.98, n.z));   // (its bevel is finer than a point of the picture)
  } else if (kind == 2) c = matt * vec3(0.014, 0.0145, 0.016) + mirrored(vP, r, vec2(0.20)) * F * 0.7 * smoothstep(${(jn/2+2e-4).toFixed(5)}, ${(jn/2-8e-4).toFixed(5)}, min(a.x, a.y));   // (none in its round corners: there it was a speck)
  else if (kind == 4) c = matt * vec3(0.30, 0.215, 0.145) + mirrored(vP, r, vec2(0.20)) * F * 0.6;
  else c = mirrored(vP, r, vec2(0.22)) * vec3(0.66, 0.66, 0.64) + matt * 0.13;
  c = c * pack + beside;
  if (kind == 1 || kind == 5) c *= uFrame;   // (small, in the headset, its frame would outshine its face)
  c *= uLit; c /= 1.0 + 0.30 * max(c.r, max(c.g, c.b));
  // (alpha 0: a point of the printed face, whose lines are finer than what js/now/post.js can smooth)
  gl_FragColor = vec4(c, kind == 3 && vUp > 0.95 ? smoothstep(${(jn/2-8e-4).toFixed(5)}, ${(jn/2-4e-4).toFixed(5)}, m) : 1.0);
}`,rg=[[[-.62,.8,.8],.85,1,3.2],[[.62,-.05,.9],.62,1.3,1.9],[[.15,1.15,.3],1.6,.35,2.2]];async function sg({studio:i,coarse:e,pause:t}){let n=await uM(e?Math.max(screen.width,screen.height)>1e3?1536:1024:2048,t);n.wrapS=n.wrapT=Oi;let r={...i.U,tChip:{value:n},uLit:{value:1},uFrame:{value:1},uSweep:{value:-2},uFront:{value:2},uFresh:{value:0},uPack:{value:1},uTouch:{value:0}},s=new We(hM(),new Mt({uniforms:r,vertexShader:fM,fragmentShader:dM}));return s.frustumCulled=!1,{mesh:s,U:r,lean:(a,c)=>s.rotation.set(-.03*c,.045*a,0)}}var pM=170;function og({mesh:i,tint:e,camera:t,W:n,H:r,along:s,count:o}){let a=i.geometry,c=a.attributes.position,l=a.attributes.normal,u=a.index.array,h=c.count,f=i.matrixWorld,d=new N,m=new Float32Array(h),v=new Float32Array(h),g=new Float32Array(h),p=new Float32Array(h),y=new Float32Array(h*3),x=1e9,b=-1e9,M=1e9,E=-1e9,S=t.matrixWorldInverse.elements,R=t.projectionMatrix.elements;for(let Y=0;Y<h;Y++){d.fromBufferAttribute(c,Y).applyMatrix4(f),p[Y]=d.dot(s);let he=-(S[2]*d.x+S[6]*d.y+S[10]*d.z+S[14]),se=S[0]*d.x+S[4]*d.y+S[8]*d.z+S[12],Me=S[1]*d.x+S[5]*d.y+S[9]*d.z+S[13];g[Y]=1/he,m[Y]=((R[0]*se-R[8]*he)/he+1)/2*n,v[Y]=(1-(R[5]*Me-R[9]*he)/he)/2*r,m[Y]<x&&(x=m[Y]),m[Y]>b&&(b=m[Y]),v[Y]<M&&(M=v[Y]),v[Y]>E&&(E=v[Y]),d.fromBufferAttribute(l,Y).transformDirection(f),y[Y*3]=d.x,y[Y*3+1]=d.y,y[Y*3+2]=d.z}let w=Math.max(b-x,E-M)/pM,_=Math.ceil((b-x)/w)+2,T=Math.ceil((E-M)/w)+2,F=new Float32Array(_*T),L=new Float32Array(_*T),O=new Float32Array(_*T),P=new Float32Array(_*T*3),z=Y=>(m[Y]-x)/w+.5,Q=Y=>(v[Y]-M)/w+.5;for(let Y=0;Y<u.length;Y+=3){let he=u[Y],se=u[Y+1],Me=u[Y+2],ce=z(he),fe=Q(he),Ve=z(se)-ce,$=Q(se)-fe,we=z(Me)-ce,k=Q(Me)-fe,me=Ve*k-$*we;if(me>=0)continue;let ae=Math.max(0,Math.ceil(ce+Math.min(0,Ve,we)-.5)),Re=Math.min(_-1,Math.floor(ce+Math.max(0,Ve,we)-.5)),de=Math.max(0,Math.ceil(fe+Math.min(0,$,k)-.5)),ke=Math.min(T-1,Math.floor(fe+Math.max(0,$,k)-.5));for(let Fe=de;Fe<=ke;Fe++)for(let I=ae;I<=Re;I++){let A=I+.5-ce,Z=Fe+.5-fe,le=(A*k-Z*we)/me,V=(Ve*Z-$*A)/me,W=1-le-V;if(le<0||V<0||W<0)continue;let ge=W*g[he]+le*g[se]+V*g[Me],ye=Fe*_+I;if(!(ge<=F[ye])){F[ye]=ge,L[ye]=e?W*e[he]+le*e[se]+V*e[Me]:1,O[ye]=W*p[he]+le*p[se]+V*p[Me];for(let J=0;J<3;J++)P[ye*3+J]=W*y[he*3+J]+le*y[se*3+J]+V*y[Me*3+J]}}}let B=new Float32Array(_*T),j=0;for(let Y=1;Y<T-1;Y++)for(let he=1;he<_-1;he++){let se=Y*_+he;if(!F[se])continue;let Me=0;for(let ce of[se-1,se+1,se-_,se+_])F[ce]<F[se]*.965?Me=Math.max(Me,1):F[ce]<F[se]*1.035&&(Me=Math.max(Me,.9*Math.min(1,Math.abs(L[se]-L[ce])*2),1-1.15*(P[se*3]*P[ce*3]+P[se*3+1]*P[ce*3+1]+P[se*3+2]*P[ce*3+2])));j+=B[se]=(.1+.9*L[se])*(1+5*Me)}let q=[],re=7,Se=()=>(re=re*16807%2147483647)/2147483647;for(let Y=1;Y<T-1;Y++)for(let he=1;he<_-1;he++){let se=Y&1?1:-1,Me=se>0?he:_-1-he,ce=Y*_+Me,fe=B[ce]*o/j;if(!F[ce])continue;let Ve=fe>.5+.35*(Se()-.5),$=(fe-(Ve?1:0))*j/o;Ve&&q.push([x+(Me-.5+Se())*w,M+(Y-.5+Se())*w,O[ce]]);for(let[we,k]of[[ce+se,7],[ce+_-se,3],[ce+_,5],[ce+_+se,1]])F[we]&&(B[we]+=$*k/16)}q.sort((Y,he)=>Y[2]-he[2]);let Ne=new Float32Array(q.length*2),X=new Float32Array(q.length);return q.forEach((Y,he)=>{Ne[he*2]=Y[0],Ne[he*2+1]=Y[1],X[he]=Y[2]}),{at:Ne,when:X}}var Ar=(i,e,t)=>new N(i,e,t),mM=i=>Math.min(1,Math.max(0,i)),gM=(i,e,t)=>i+(e-i)*t,ag=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646),cg=.075,vM=[[-.0316,.12389,-.036],[1e-4,.12592,0],[.0317,.1239,.036]],xM=-.0229,bM=.31,as=.069,Us=.0372,id=[0,.0085],yM=[[-.0245,.0085],[.0245,.0085]],Fo=[[-.047,.007,.0185,.0235],[.047,.007,.0185,.0235]],lg=[-.032,0,.032];async function _M(i,e){let t=Math.round(i*Us/as),n=document.createElement("canvas");n.width=i,n.height=t;let r=n.getContext("2d",{alpha:!1}),s=ag(90211),o=i/(2*as),a=m=>(m+as)*o,c=m=>(Us-m)*o,l=(m,v)=>{r.fillStyle=r.strokeStyle=`rgb(${m*255|0},${v*255|0},0)`};l(0,.3),r.fillRect(0,0,i,t);for(let m=0;m<26;m++){l(0,.36+.12*s());let v=.006+s()*.024,g=.004+s()*.014;r.fillRect(a((s()-.5)*2*as),c((s()-.5)*2*Us),v*o,g*o)}await e();let u=(m,v,g,p,y,x,b=!1,M=.34)=>{l(M,.62),r.lineWidth=Math.max(1,x*.46*o),r.lineJoin="round";for(let E=0;E<y;E++){let S=(E-(y-1)/2)*x,R=[m,v],w=[g,p];b&&(R=[v,m],w=[p,g]);let _=w[0]-R[0],T=w[1]-R[1],F=Math.abs(T),L=Math.sign(_)||1,O=Math.sign(T)||1,P=(Math.abs(_)-F)/2;if(P<0)continue;let z=-L*O*S*.4142,Q=[[R[0],R[1]+S],[R[0]+L*P+z,R[1]+S],[R[0]+L*(P+F)+z,w[1]+S],[w[0],w[1]+S]];r.beginPath(),Q.forEach(([B,j],q)=>{let[re,Se]=b?[j,B]:[B,j];q?r.lineTo(a(re),c(Se)):r.moveTo(a(re),c(Se))}),r.stroke();for(let[B,j]of[Q[0],Q[3]]){let[q,re]=b?[j,B]:[B,j];l(.95,.5),r.beginPath(),r.arc(a(q),c(re),Math.max(1.2,x*.42*o),0,Ii),r.fill(),l(M,.62)}}},h=Li/2;for(let m of[-1,1])u(m*(h-.001),.0125,m*.056,.0215,16,36e-5),u(m*(h-.001),.003,m*.06,-.0065,18,36e-5),u(m*(h-.001),.0085,m*.0185,.0085,26,4e-4),u(m*.004,id[1]-h,m*.029,-.0135,14,36e-5,!1),u(m*.018,.018,m*.033,.0305,12,36e-5),u(-.005,m*.0075,-.013,m*.031,11,36e-5,!0),u(m*.034,-.0225,m*.056,-.0135,10,36e-5),u(m*.009,-.0235,m*.024,-.0225,9,36e-5),u(m*.046,-.006,m*.062,-.002,9,36e-5),await e();u(.0205,.006,.03,0,13,36e-5,!0),u(-.005,.0045,-.017,.001,13,36e-5,!0);for(let m=0;m<i*.42;m++){let v=(s()-.5)*2*as,g=(s()-.5)*2*Us,p=1e-4+s()*12e-5;l(.75,.5),r.beginPath(),r.arc(a(v),c(g),Math.max(.9,p*o),0,Ii),r.fill(),l(0,.2),r.beginPath(),r.arc(a(v),c(g),Math.max(.4,p*.45*o),0,Ii),r.fill()}await e();let f=(m,v,g,p,y,x,b=.6)=>{l(1,.5);for(let M=0;M<x;M++)for(let E=0;E<y;E++)r.fillRect(a(m+(E+(1-b)/2)*g/y),c(v-(M+(1-b)/2)*p/x),Math.max(1,g/y*b*o),Math.max(1,p/x*b*o))};for(let m of[-1,1])f(m*.015-.004,.0335,.008,.0016,14,1),f(m*.061-.0012,.001,.0024,.01,1,12),f(m*.047-.0035,-.0115,.007,.003,8,3),f(m*.0165-.003,-.0065,.006,.004,6,4);r.lineWidth=9e-4*o,l(1,.5);for(let[m,v,g,p]of Fo)r.strokeRect(a(m-g/2-4e-4),c(v+p/2+4e-4),(g+8e-4)*o,(p+8e-4)*o);for(let m of lg)r.beginPath(),r.arc(a(m),c(-.0168),.0074*o,Math.PI,Ii),r.arc(a(m),c(-.0276),.0074*o,0,Math.PI),r.closePath(),r.stroke();let d=new ui(n);return d.anisotropy=8,d}function wM(){let i=Pa(),{lathe:e,slab:t,pull:n,ribbon:r}=i,s=ag(5113),o=(u,h,f,d,m,v,g=3e-4,p=12e-5,y=3)=>t(f,d,g,[...Xi(0,m-p),...Tr(p,m)],v,u,-h,y),a=[];for(let u=0;u<120;u++){let h=u/120*Ii,f=Math.cos(h),d=Math.sin(h),m=2/2.7,v=Math.sign(f)*Math.abs(f)**m*as,g=Math.sign(d)*Math.abs(d)**m*Us,p=Math.sign(f)*Math.abs(f)**(2-m)/as,y=Math.sign(d)*Math.abs(d)**(2-m)/Us,x=Math.hypot(p,y)||1;a.push([v,g,p/x,y/x])}n(a,[...Xi(-.0012,-1e-4),[1e-4,0,.6,.8]],0);for(let[u,h]of yM)o(u,h,.0125,.015,.0011,1,2e-4);for(let[u,h,f,d]of Fo)o(u,h,f,d,.0022,2,.0012,5e-4,6);for(let[u,h,f,d]of[[-.033,.0275,.013,.0075],[.033,.0275,.013,.0075],[-.047,-.013,.0095,.007],[.047,-.013,.0095,.007],[0,.03,.01,.0055],[-.016,-.013,.006,.006],[.016,-.013,.006,.006]])o(u,h,f,d,9e-4,1,2e-4);for(let u=0;u<6;u++)o(-.01+u*.004,-.0083,.0031,.0031,.0017,6,5e-4,3e-4);for(let u of[-1,1]){o(u*.015,.0333,.011,.003,.0012,6,4e-4);for(let f=0;f<16;f++)for(let d of[.0327,.0339])o(u*.015-.0046+f*613e-6,d,3e-4,7e-4,.00145,3,5e-5,5e-5,1);o(u*.06,-.004,.0036,.012,.0013,6,4e-4);let h=[];for(let f=0;f<=14;f++){let d=f/14*ni*1.15;h.push([u*(.0605+Math.sin(d)*.0085),.002-(1-Math.cos(d))*.0085])}h.push([u*.0705,-.023]),r([[u*.0585,.002],...h],-.001+2e-4,.0088,8)}for(let u of lg){t(.014,.0248,.007,[...Xi(0,.0026),...Tr(6e-4,.0032)],6,u,.0222,10);for(let h of[-.0165,-.0279])e([...Ca([.0052,.003],[.0052,.006]),...Do(.0047,.006,5e-4,0,ni,4),...Ca([.0047,.0065],[.0036,.0065]),...Ca([.0036,.0065],[.0032,.0056])],2,u,-h,40),e(Do(0,.0056-.006,.0068,.49*Math.PI,Math.PI/2,1).concat(Ca([.0034,.0057],[0,.0062])),5,u,-h,32)}let c=(u,h,f,d=.001,m=55e-5)=>{let v=d*.24,g=d-2*v,p=m*.95,y=(x,b,M,E)=>o(u+(f?0:x),h+(f?x:0),f?m:b,f?b:m,E,M,6e-5,5e-5,1);y(-(g+v)/2,v,7,p),y((g+v)/2,v,7,p),y(0,g,4,p*.94)};for(let[u,h,f,d]of[[-.036,.019,4,2],[.033,.019,4,2],[-.0225,-.005,5,2],[.018,-.005,5,2],[-.0345,.001,2,6],[.033,.001,2,6],[-.057,.0215,3,3],[.054,.0215,3,3],[-.0185,-.0275,3,5],[.014,-.0275,3,5],[-.048,-.023,5,3],[.043,-.023,5,3],[-.0075,.0255,7,1],[-.027,-.011,4,2],[.022,-.011,4,2]])for(let m=0;m<d;m++)for(let v=0;v<f;v++)s()>.14&&c(u+v*.0016,h-m*.0012,s()>.86);let l=i.done();return l.rotateX(ni),l}var ug=`
vec3 camera(vec3 p, vec3 v, vec2 q) {
  float d = length(q); vec3 m = normalize(vec3(q * 0.62, 1.0)), k = normalize(vec3(-q * 0.80, 1.0));
  vec3 c = mirrored(p, reflect(-v, m), vec2(0.05)) * vec3(0.17, 0.10, 0.24) + mirrored(p, reflect(-v, k), vec2(0.12)) * vec3(0.030, 0.055, 0.040);
  c *= smoothstep(1.02, 0.90, d); c += vec3(0.010, 0.008, 0.014) * smoothstep(0.35, 0.95, d);
  return c * (1.0 - 0.75 * smoothstep(0.50, 0.46, d) * smoothstep(0.38, 0.42, d));
}`,MM="attribute float aKind; varying vec3 vP, vN, vL; varying float vKind; void main() { vL = position; vKind = aKind; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",EM=`
${Sr}
${ug}
uniform sampler2D tBoard; uniform float uLit; varying vec3 vP, vN, vL; varying float vKind;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 r = reflect(-v, n), c, matt = vec3(0.0); int kind = int(vKind + 0.5);
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i]; matt += room(n) * 2.0;
  float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0), low = smoothstep(0.0, 0.0012, vL.z), up = step(0.7, n.z);
  if (kind == 0) {
    // lacquer over copper; where the lacquer is left out, gold
    vec3 t = texture2D(tBoard, vec2(vL.x / ${(2*as).toFixed(4)} + 0.5, vL.y / ${(2*Us).toFixed(4)} + 0.5)).rgb; float bare = smoothstep(0.55, 0.85, t.r) * up;
    c = matt * mix(vec3(0.026, 0.030, 0.033) * (0.3 + 1.6 * t.g), vec3(0.44, 0.25, 0.090), smoothstep(0.1, 0.4, t.r) * 0.62) + mirrored(vP, r, vec2(0.10)) * F * 0.7;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.75 + matt * vec3(0.34, 0.20, 0.07), bare);
  } else if (kind == 1) c = matt * vec3(0.022, 0.0225, 0.024) + mirrored(vP, r, vec2(0.34)) * (F * 0.7 + 0.012);
  else if (kind == 2) {
    // (the shields: drawn from sheet, with a step near the edge and a few rows of holes)
    vec2 q = vec2(abs(vL.x) - ${Fo[1][0].toFixed(4)}, vL.y - ${Fo[1][1].toFixed(4)}), g = abs(q) - vec2(${(Fo[1][2]/2).toFixed(5)}, ${(Fo[1][3]/2).toFixed(5)}), h = q / 0.0029; float e = max(g.x, g.y), px = fwidth(e), tin = step(e, 0.0) * step(0.0018, vL.z) * up, hole = 0.0;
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
  else { float l = abs(fract(vL.y / 0.00062) - 0.5), w = fwidth(vL.y / 0.00062); c = matt * mix(vec3(0.30, 0.150, 0.030), vec3(0.62, 0.36, 0.11), smoothstep(0.22 + w, 0.22 - w, l) * (1.0 - smoothstep(0.4, 1.2, w))) + mirrored(vP, r, vec2(0.08)) * F * 1.2; }
  c *= mix(0.55, 1.0, max(low, up)) * uLit * 2.6;   // (it is lit from close by, more than what stands in the studio)
  c /= 1.0 + 0.35 * max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c, 1.0);
}`,rd=`float clears(float s) { return smoothstep(0.0, ${cg.toFixed(3)}, s); }`,hg=`
uniform vec4 uFlag; uniform vec3 uAhead; uniform float uEdge;
vec3 comes(vec3 p) { return smoothstep(vec3(-uEdge), vec3(uEdge), uFlag.w + uAhead - dot(p, uFlag.xyz)); }
vec3 shines(vec3 p, vec3 r, vec2 rough, vec3 on) { return lamp(0, p, r, rough) * on.x + lamp(1, p, r, rough) * on.y + lamp(2, p, r, rough) * on.z + room(r) * on.y; }`,SM=`
${Sr}
${ug}
${hg}
uniform float uScan, uBoxes; uniform vec3 uScanAx; varying vec3 vP, vN, vL, vE;
${rd}
void main() {
  float s = dot(vP, uScanAx) - uScan; if (s <= 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), r = reflect(-v, n); float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec2 q = vL.xy - vE.xy / vE.z * 0.0022; q.y = abs(q.y) - 0.0057; q /= 0.0044; float d = length(q);
  vec3 c = vec3(0.0025) + uBoxes * (d < 0.80 ? camera(vP, v, q / 0.80) * 1.3
    : (mirrored(vP, reflect(-v, normalize(vec3(q / d * (d < 0.92 ? -0.5 : 0.45), 1.0))), vec2(0.35)) * 0.045 + 0.004) * smoothstep(1.03, 0.99, d));
  vec3 on = comes(vP); c = c * on.y + shines(vP, r, vec2(0.015 + min(0.6, length(fwidth(n)))), on) * F * 1.4 * uBoxes;
  gl_FragColor = vec4(c, clears(s));
}`,TM=`
${Sr}
uniform float uScan, uClear; uniform vec3 uScanAx; varying vec3 vP, vN;
${rd}
void main() {
  float k = 1.0 - clears(dot(vP, uScanAx) - uScan); if (k <= 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float e = 1.0 - max(0.0, dot(n, v)), F = 0.035 + 0.965 * e * e * e * e * e;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.10)) * F * 0.55 + vec3(0.92, 0.95, 1.0) * 0.085 * e * e * e;
  gl_FragColor = vec4(c * uClear * k, 1.0);
}`;async function fg({quest:i,renderer:e,pause:t,coarse:n,studio:r,chip:s}){let o=new wt,a={uFlag:{value:new yt(1,0,0,9)},uAhead:{value:Ar(0,0,0)},uEdge:{value:1},uScan:{value:-1},uScanAx:{value:Ar(1,.16,.06).normalize()},uClear:{value:1},uBoxes:{value:0},uLit:{value:1}},c=bl(i);await t();let l=await new Promise((me,ae)=>new is().parse(c,"",Re=>me(Re.scene),ae));await t(),l.updateMatrixWorld(!0);let u=[];l.traverse(me=>{me.isMesh&&u.push(me)});let h=new gn().setFromObject(l),f=h.getCenter(Ar(0,0,0)),d=Ar(0,0,0);l.position.sub(f),l.updateMatrixWorld(!0),h.translate(f.clone().negate());let m=h.getSize(Ar(0,0,0)),v=-1e9,g=new gn,p=(me,ae)=>{for(let Re of u){let de=Re.geometry.attributes.position;for(let ke=0;ke<de.count;ke+=me)ae(d.fromBufferAttribute(de,ke).applyMatrix4(Re.matrixWorld))}};p(7,me=>{v=Math.max(v,me.z)}),p(3,me=>{me.z>v-.03&&me.y<.012&&Math.abs(me.x)<.0835&&g.expandByPoint(me)});let y=g.getCenter(Ar(0,0,0));await t();let x=new Mt({uniforms:{...r.U,...a},vertexShader:"varying vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:TM,transparent:!0,depthWrite:!1,blending:Dn,side:n?Gn:Ct}),b=new wt;for(let me of u){let ae=new We(me.geometry,x);me.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.renderOrder=5,b.add(ae)}o.add(b),await t(!0);let M=await nl(e,new Lo,.04);await t();let E=new Set;for(let me of u){let ae=me.material;E.has(ae)||(E.add(ae),ae.transparent=!0,ae.envMap=M,ae.envMapIntensity=0,ae.roughness!==void 0&&(ae.roughness=Math.max(ae.roughness,.42)),ae.onBeforeCompile=Re=>{Object.assign(Re.uniforms,r.U,a),Re.vertexShader=Re.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Re.fragmentShader=Re.fragmentShader.replace("void main() {",`${Sr}${hg}
        uniform float uScan, uBoxes; uniform vec3 uScanAx; varying vec3 vScW;
        ${rd}
        void main() {
          float scS = dot(vScW, uScanAx) - uScan; if (scS <= 0.0) discard;`).replace("#include <opaque_fragment>",`vec3 scN = inverseTransformDirection(normal, viewMatrix), scV = normalize(cameraPosition - vScW), scF = material.specularColor + (1.0 - material.specularColor) * pow(1.0 - max(0.0, dot(scN, scV)), 5.0) * 0.6;
          // the studio's three soft boxes, as they fall on it and as it mirrors them
          vec3 scOn = comes(vScW), scL = shines(vScW, reflect(-scV, scN), vec2(material.roughness * material.roughness * 0.9 + 0.04), scOn) * scF;
          for (int i = 0; i < 3; i++) scL += material.diffuseColor * lE[i] * falls(i, vScW, scN) * scOn[i];
          outgoingLight = outgoingLight * scOn.y + scL * uBoxes;
          diffuseColor.a = clears(scS);
          #include <opaque_fragment>`)},ae.customProgramCacheKey=()=>"now-headset")}o.add(l);let S=new zt({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});S.onBeforeCompile=me=>{Object.assign(me.uniforms,a),me.vertexShader=me.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),me.fragmentShader=me.fragmentShader.replace("void main() {",`uniform float uScan; uniform vec3 uScanAx; varying vec3 vScW;
void main() {
  if (dot(vScW, uScanAx) - uScan <= 0.0) discard;`)};let R=new wt;o.add(R);for(let me of u){me.renderOrder=2;let ae=new We(me.geometry,S);me.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.renderOrder=1,R.add(ae)}let w=Pa();w.slab(.0139,.0287,.00694,[...Xi(-.001,2e-4),...Tr(3e-4,5e-4)],0,0,0,18);let _=w.done();_.rotateX(ni);let T=new Mt({uniforms:{...r.U,...a},fragmentShader:SM,transparent:!0,vertexShader:"varying vec3 vP, vN, vL, vE; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; vE = transpose(mat3(modelMatrix)) * (cameraPosition - vP); gl_Position = projectionMatrix * viewMatrix * w; }"}),F=new wt;o.add(F);for(let[me,ae,Re]of vM){let de=new We(_,T);de.position.set(y.x+me,y.y+xM,ae),de.rotation.set(bM,Re,0,"YXZ"),de.renderOrder=3,F.add(de)}let L=new wt,O=[];o.add(L),((me,ae)=>{O.push([me,ae]),L.add(me)})(new Kr(15330802,1710099,1),.035);let z=new wt;z.position.set(y.x,y.y,v-.0225),o.add(z);let Q=await _M(n?2048:3072,t);await t();let B=new Mt({uniforms:{...r.U,tBoard:{value:Q},uLit:a.uLit},vertexShader:MM,fragmentShader:EM,side:Ct}),j=new We(wM(),B);j.frustumCulled=!1,z.add(j);let q=Ar(y.x+id[0],y.y+id[1],z.position.z+.0018);s.mesh.position.copy(q),o.add(s.mesh),await t();let re=Ar(1,0,0),Se={from:-.11,to:.11},Ne=[.045,0,.035],X=.026;a.uAhead.value.set(...Ne),a.uEdge.value=X;let Y=()=>Se.from-Ne[0]-X,he=()=>Se.to+X;function se(me){a.uFlag.value.set(re.x,re.y,re.z,me>=1?9:gM(Y(),he(),me))}let Me=null;function ce(){let{geometry:me,material:{map:ae}}=u[0],Re=me.attributes.uv,de=256,ke=document.createElement("canvas");ke.width=ke.height=de;let Fe=ke.getContext("2d",{willReadFrequently:!0});Fe.drawImage(ae.image,0,0,de,de);let I=Fe.getImageData(0,0,de,de).data,A=le=>Math.min(de-1,Math.floor((le-Math.floor(le))*de)),Z=new Float32Array(Re.count);for(let le=0;le<Re.count;le++){let V=(A(ae.flipY?1-Re.getY(le):Re.getY(le))*de+A(Re.getX(le)))*4;Z[le]=Math.min(1,(I[V]+I[V+1]+I[V+2])/690)}return Z}function fe(me,ae,Re){re.setFromMatrixColumn(me.matrixWorld,0).multiplyScalar(ae<Re?.3:1).addScaledVector(Ar(0,-1,0),ae<Re?1:.16).normalize();try{Me||(Me=ce())}catch{}let{at:de,when:ke}=og({mesh:u[0],tint:Me,camera:me,W:ae,H:Re,along:re,count:ae<Re&&ae<600?1400:2e3});if(!ke.length)return null;Se.from=ke[0],Se.to=ke[ke.length-1];for(let Fe=0;Fe<ke.length;Fe++)ke[Fe]=mM((ke[Fe]-Y())/(he()-Y()));return{at:de,when:ke}}let Ve=-m.x*.62-cg,$=m.x*.62;function we(me,ae,Re,de,ke=1){a.uScan.value=me<=0?-1:Ve+($-Ve)*me,a.uClear.value=ae,a.uBoxes.value=1,a.uLit.value=Re,s.U.uLit.value=de,s.U.uFrame.value=ke,l.visible=F.visible=me<1,R.visible=me>0&&me<1,b.visible=me>0&&ae>.002,z.visible=me>0&&Re>.002,s.mesh.visible=me>0;for(let[Fe,I]of O)Fe.intensity=I;for(let Fe of E)Fe.envMapIntensity=.12,Fe.depthWrite=!R.visible}function k(){l.visible=F.visible=R.visible=b.visible=z.visible=s.mesh.visible=!0}return{group:o,update:we,light:se,points:fe,showAll:k,U:a,SOCW:q,q3:l,panes:F}}function sd(i,e){let t=i.length,n=[],r=[],s=new Array(t).fill(0);for(let o=0;o<t-1;o++)n[o]=i[o+1]-i[o],r[o]=(e[o+1]-e[o])/n[o];for(let o=1;o<t-1;o++)if(r[o-1]*r[o]>0){let a=2*n[o]+n[o-1],c=n[o]+2*n[o-1];s[o]=(a+c)/(a/r[o-1]+c/r[o])}return o=>{if(o<=i[0])return e[0];if(o>=i[t-1])return e[t-1];let a=0;for(;o>i[a+1];)a++;let c=(o-i[a])/n[a],l=c*c,u=l*c;return(2*u-3*l+1)*e[a]+(u-2*l+c)*n[a]*s[a]+(-2*u+3*l)*e[a+1]+(u-l)*n[a]*s[a+1]}}var Yn=(i,e,t)=>new N(i,e,t),cs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),mg=(i,e,t)=>cs((i-e)/(t-e)),ld=i=>i*i*(3-2*i),ji=(i,e,t)=>i+(e-i)*t,mi=(i,e,t)=>ld(mg(i,e,t)),cn=[.0366,-.0386],On=.0745,od=.112,ls=.075,gg=.04,dg=.01826,Uo=-.125,pg=.35,vg=.62,ad=[25.88,.051,.285,-.733,-.715,.22,.345,-.046,-.491,-.013,.061],cd=.02588,AM=.9,RM=(i,e)=>{let t=e>0?i:Math.PI-i,n=ad[0];for(let r=1;r<6;r++)n+=ad[2*r-1]*Math.cos(r*t)+ad[2*r]*Math.sin(r*t);return n/1e3};function CM(i,e,t){let n=new Map,r=new Uint32Array(i.count),s=[],o=[];for(let c=0;c<i.count;c++){let l=i.getX(c),u=i.getY(c),h=i.getZ(c),f=`${Math.round(l/t)},${Math.round(u/t)},${Math.round(h/t)}`,d=n.get(f);d===void 0&&(d=s.length/3,n.set(f,d),s.push(l,u,h)),r[c]=d}let a=new Set;for(let c=0;c<e.count;c+=3){let l=r[e.getX(c)],u=r[e.getX(c+1)],h=r[e.getX(c+2)];if(l===u||u===h||l===h)continue;let f=[l,u,h].sort((d,m)=>d-m).join();a.has(f)||(a.add(f),o.push(l,u,h))}return[s,o]}var Da=`
${Sr}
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
}`,PM="uniform mat4 uOwn; centroid varying vec3 vP, vN, vL; centroid varying vec2 vUv2; void main() { vUv2 = uv; vL = (uOwn * vec4(position, 1.0)).xyz; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",IM=`
${Da}
uniform sampler2D tMap, tOrm, tNor; uniform vec2 uNor; uniform highp sampler2DShadow tKey; uniform mat4 uKeyM, uKeyV; uniform float uTable, uUp, uCup;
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
  // (where it turns within a point of the picture, a glint would only be a row of white dots)
  vec3 nx = dFdx(n), ny = dFdy(n); rough = min(1.0, sqrt(rough * rough + min(0.6, 1.2 * (dot(nx, nx) + dot(ny, ny)))));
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
  vec3 c = min(vec3(3.0), base * (1.0 - metal) * matt + seen * f);
  c *= uUp * (1.0 - behind * smoothstep(0.0350, 0.0315, length(off)));
  // (what the lenses show lights the soft cushion round them a little)
  c += eyes(vP, normalize(vN) * side) * vec3(0.0105, 0.0105, 0.0110) * behind * uCup;
  gl_FragColor = vec4(c, 1.0);
}`,LM="attribute float aKind; attribute vec2 aOff; varying vec3 vP, vN; varying vec2 vO; varying float vK; void main() { vK = aKind; vO = aOff; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",DM=`
${Da}
uniform float uNear, uRim, uCup; varying vec3 vP, vN; varying vec2 vO; varying float vK;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n; vec3 r = reflect(-v, n);
  float F = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  // (no lamp is mirrored in it: on so fine a rim that was a row of white dots)
  vec3 c = room(r) * 0.4 * (0.04 + 0.5 * F) + (lE[0] * falls(0, vP, n) + lE[1] * falls(1, vP, n)) * 0.0025;
  // (its outermost part lies in the soft stuff round it, and shows through it here and there: as dark as that, or it would glitter)
  float k = length(vO) / ROUND_, lip = smoothstep(0.890, 0.915, k) * smoothstep(0.990, 0.945, k), high = 0.72 + 0.28 * dot(vO / length(vO), vec2(0.6, 0.8));
  c *= uNear * smoothstep(0.985, 0.955, k);
  // one even, closed rim: the light of the picture on its lip, brightest where the glass sits in it
  c += vec3(0.80, 0.88, 1.0) * uRim * (0.034 * lip + 0.060 * exp(-pow((k - 0.914) / 0.012, 2.0))) * high;
  c += eyes(vP, n) * vec3(0.0105, 0.0105, 0.0110) * uCup * smoothstep(0.95, 1.0, k);
  gl_FragColor = vec4(c, 1.0);
}`,FM="attribute vec3 aAt; attribute float aSide; varying vec3 vP, vL, vN, vAt; varying float vSide; void main() { vL = position; vAt = aAt; vSide = aSide; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",UM=`
${Da}
uniform sampler2D tPicture; uniform vec3 uCam; uniform vec2 uMid; uniform float uLive, uSoft, uNear, uBend, uRim, uZoom, uOther; varying vec3 vP, vL, vN, vAt; varying float vSide;
void main() {
  vec3 d = normalize(vL - uCam), v = normalize(cameraPosition - vP), n = normalize(vN);
  float rim = 1.0 - smoothstep(1.0 - uSoft, 1.0, vAt.z), aside = smoothstep(0.50, 0.90, d.z);
  vec2 hit = vL.xy + d.xy * (${(On+ls).toFixed(4)} - vL.z) / max(0.08, d.z) - vec2(vSide * ${cn[0]}, ${cn[1]});
  // (in each lens the picture goes along with whoever looks, so that it always stands whole in its middle; and the lens makes it larger)
  vec3 to = vec3(vSide * ${cn[0]}, ${cn[1]}, ${On}) - uCam; hit -= to.xy * ${ls.toFixed(4)} / max(0.02, to.z) * (vSide < 0.0 ? uMid.x : uMid.y);
  vec2 q = vec2(-hit.x, hit.y) / ${gg.toFixed(4)} / mix(1.0, uZoom, uBend); q *= 1.0 + uBend * 0.05 * dot(q, q);
  vec3 c = vec3(0.0); float a = 1.0;
  if (uLive > 0.5 && vSide < 0.0) a = 1.0 - rim * aside;
  else {
    vec2 out_ = smoothstep(vec2(1.0), vec2(0.90), abs(q)); float k = uBend * 0.010 * dot(q, q);
    c = vec3(texture2D(tPicture, q * (0.5 - k) + 0.5).r, texture2D(tPicture, q * 0.5 + 0.5).g, texture2D(tPicture, q * (0.5 + k) + 0.5).b);
    c *= rim * aside * out_.x * out_.y * (1.0 + 0.30 * uBend) * (vSide < 0.0 ? 1.0 : uOther);
  }
  // the coats on it mirror the lights a little violet; and along its upper edge lies a soft bow of light, as on any curved glass
  float F = 0.03 + 0.97 * pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 r = reflect(-v, n);
  c += (mirrored(vP, r, vec2(0.03)) * vec3(0.92, 0.82, 1.05) * F * 0.05) * uNear;
  float k = vAt.z / 1.03, bow = smoothstep(0.76, 0.90, k) * smoothstep(0.985, 0.94, k) * smoothstep(0.62, 0.98, dot(normalize(vAt.xy + 1e-6), vec2(0.66, 0.75)));
  c += vec3(0.78, 0.88, 1.0) * 0.050 * bow * uRim * aside;
  c += vec3(0.006, 0.0055, 0.008) * uNear * (1.0 - aside);
  gl_FragColor = vec4(c, a);
}`,NM=`
attribute vec4 aRay; attribute vec3 aAdd; uniform float uTable, uCount; varying vec3 vAdd;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float h = p.y - uTable, w = 1.0; vec2 at = p.xz; vAdd = aAdd; vec4 ray = aRay;
  if (ray.w > 1.5) ray = vec4((modelMatrix * vec4(ray.xyz, 1.0)).xyz, 1.0);
  if (ray.w > 0.5) { float H = ray.y - uTable; w = H - h; at = ray.xz * w + (p.xz - ray.xz) * H; }
  else at -= ray.xz * h / ray.y;
  gl_Position = vec4(at / ${vg.toFixed(3)}, (0.9 - 1.8 * (float(gl_InstanceID) + 0.5) / uCount) * w, w);
}`,kM="varying vec3 vAdd; void main() { gl_FragColor = vec4(vAdd, 1.0); }",OM=`
${Da}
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
  vec2 at = vP.xz / ${vg.toFixed(3)} * 0.5 + 0.5; vec3 kept = vec3(0.0);
  vec2 e = abs(at - 0.5); float in_ = smoothstep(0.5, 0.46, max(e.x, e.y));
  for (int i = 0; i < 5; i++) { float a = float(i) * 1.2566 + 0.4; kept += texture2D(tLaid, at + vec2(cos(a), sin(a)) * 0.0020).rgb; } kept *= 0.2 * in_;
  float key = 1.0 - kept.r, sky = 1.0 - kept.g; sky *= sky * 0.35 + 0.65;
  vec3 matt = lE[0] * falls(0, vP, n) * key + (lE[1] * falls(1, vP, n) * 0.28 + lE[2] * falls(2, vP, n)) * sky + vec3(0.016, 0.0125, 0.0105) * uRoomLit * sky + eyes(vP, n) * (1.0 - kept.b);
  // varnish: a soft shine, broken by the grain, in which the headset stands once more
  vec3 m = normalize(vec3((fibre - 0.5) * 0.020 + (late - 0.36) * 0.006, 1.0, (fibre - 0.5) * 0.050)), r = reflect(-v, m); float F = 0.040 + 0.96 * pow(1.0 - max(0.0, dot(m, v)), 5.0);
  // (the light on the headset's face is for the headset: on the wood it would lie like fog)
  vec2 soft = vec2(0.24); vec3 seen = lamp(0, vP, r, soft) + lamp(1, vP, r, soft) * 0.16 + lamp(2, vP, r, soft) + room(r) + around(r);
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
}`,zM=`
${Da}
varying vec3 vD; void main() { gl_FragColor = vec4(around(normalize(vD)), 1.0); }`;function BM(i=256){let e=new Uint8Array(i*i*4),t=(a,c)=>{let l=c,u=new Float32Array(a*a);for(let h=0;h<u.length;h++)l=l*16807%2147483647,u[h]=l/2147483647;return u},n=[[4,5],[8,7],[16,11],[32,13],[64,17],[128,19]].map(([a,c])=>[a,t(a,c*7919),t(a,c*104729)]),r=(a,c,l,u)=>{let h=l/i*c,f=u/i*c,d=Math.floor(h),m=Math.floor(f),v=ld(h-d),g=ld(f-m),p=(d+1)%c,y=(m+1)%c;return ji(ji(a[m*c+d],a[m*c+p],v),ji(a[y*c+d],a[y*c+p],v),g)},s=(a,c,l,u)=>{let h=0,f=0;return n.forEach((d,m)=>{l[m]&&(h+=r(d[u],d[0],a,c)*l[m],f+=l[m])}),cs((h/f-.5)*1.7+.5)*255};for(let a=0;a<i;a++)for(let c=0;c<i;c++){let l=(a*i+c)*4;e[l]=s(c,a,[1,.6,.35,.15,0,0],1),e[l+1]=s(c,a,[0,.4,.7,1,.8,.5],1),e[l+2]=s(c,a,[0,0,.3,.6,1,1],2),e[l+3]=s(c,a,[0,0,0,.5,1,.8],1)}let o=new $i(e,i,i);return o.wrapS=o.wrapT=Wn,o.magFilter=dn,o.minFilter=hn,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}async function xg({xr:i,renderer:e,pause:t,coarse:n,studio:r,through:s}){let o=new sn,a=new Xt(34,1,.004,12),c=new wt;o.add(c),c.matrixAutoUpdate=!1;let l={...r.U,uEyeA:{value:Yn(0,0,0)},uEyeB:{value:Yn(0,0,0)},uEyeN:{value:Yn(0,0,-1)},uGlow:{value:Yn(0,0,0)},uWarm:{value:Yn(.55,.05,-.83).normalize()},uRoomLit:{value:1},uTable:{value:Uo},uNear:{value:0},uCup:{value:0},uRim:{value:0},uKeyM:{value:new pt},uKeyV:{value:new pt}},u=null;i.q3.traverse(ne=>{ne.isMesh&&(u=ne)});let h=u.material,f=u.geometry,d=new pt().copy(u.matrixWorld),m=(ne,pe)=>(ne.matrixAutoUpdate=!1,ne.matrix.copy(pe),ne.frustumCulled=!1,c.add(ne),ne),v=n?768:1024,g=new _s(v,v,Zi);g.compareFunction=Zc,g.minFilter=g.magFilter=dn;let p=new $t(v,v,{depthTexture:g,generateMipmaps:!1}),y=new Mt({uniforms:{...l,tMap:{value:h.map},tOrm:{value:h.roughnessMap},tNor:{value:h.normalMap},uNor:{value:h.normalScale},uOwn:{value:d},uUp:{value:1},uCup:l.uCup,tKey:{value:g}},vertexShader:PM,fragmentShader:IM,side:Ct,defines:{EX:cn[0].toFixed(5),EY:`(${cn[1].toFixed(5)})`,LZ:On.toFixed(5)}});m(new We(f,y),d);let x=i.panes.children[0].material,b=new Mt({uniforms:{...x.uniforms,uScan:{value:-9},uBoxes:{value:1}},vertexShader:x.vertexShader,fragmentShader:x.fragmentShader,defines:x.defines,side:x.side});for(let ne of i.panes.children)ne.updateMatrixWorld(!0),m(new We(ne.geometry,b),ne.matrixWorld);await t();let M=96,E=new pt,S=new Pt,R=new Pt;{let ne=[[1.125,.0052,-.8,.6],[.985,4e-4,-.8,.6],...Do(.95,4e-4,.015,0,ni,4).map(([mt,lt,st,ot])=>[mt,4e-4+(lt-4e-4)*.05,st,ot]),...Do(.925,4e-4,.015,ni,Math.PI,4).map(([mt,lt,st,ot])=>[mt,4e-4+(lt-4e-4)*.05,st,ot]),[.91,4e-4,-.55,.83],[.85,-.0018,-.55,.83]],pe=[],Ce=[],Ye=[],De=[],tt=[];for(let mt of[-1,1]){let lt=pe.length/3;ne.forEach(([st,ot,ut,Ke],C)=>{for(let G=0;G<=M;G++){let K=G/M*Ii,ee=ji(RM(K,mt),cd,cs((1.125-st)/.14))*st,D=Math.cos(K)*ee,te=Math.sin(K)*ee;pe.push(mt*cn[0]+D,cn[1]+te,On+4e-4-ot+od*te),Ce.push(Math.cos(K)*ut,Math.sin(K)*ut,-Ke),Ye.push(C>ne.length-2?1:C>ne.length-3?.3:0),De.push(D,te)}});for(let st=0;st<ne.length-1;st++)for(let ot=0;ot<M;ot++){let ut=lt+st*(M+1)+ot,Ke=ut+M+1;tt.push(ut,Ke,ut+1,ut+1,Ke,Ke+1)}}S.setAttribute("position",new gt(pe,3)),S.setAttribute("normal",new gt(Ce,3)),S.setAttribute("aKind",new gt(Ye,1)),S.setAttribute("aOff",new gt(De,2)),S.setIndex(tt)}{let ne=[],pe=[],Ce=[],Ye=[],De=[];for(let mt of[-1,1]){let lt=ne.length/3;for(let st=0;st<=10;st++)for(let ot=0;ot<=M;ot++){let ut=st/10,Ke=ot/M*Ii,C=cd*AM*ut,G=Math.cos(Ke)*C,K=Math.sin(Ke)*C,ee=Yn(G/.026,K/.026-od,-1).normalize();ne.push(mt*cn[0]+G,cn[1]+K,On-3e-4+od*K+.003*ut*ut),pe.push(ee.x,ee.y,ee.z),Ce.push(G,K,ut*1.03),Ye.push(mt)}for(let st=0;st<10;st++)for(let ot=0;ot<M;ot++){let ut=lt+st*(M+1)+ot,Ke=ut+M+1;De.push(ut,ut+1,Ke,ut+1,Ke+1,Ke)}}R.setAttribute("position",new gt(ne,3)),R.setAttribute("normal",new gt(pe,3)),R.setAttribute("aAt",new gt(Ce,3)),R.setAttribute("aSide",new gt(Ye,1)),R.setIndex(De)}let w=new $t(n?704:896,n?704:896,{type:wn,depthBuffer:!1,generateMipmaps:!0,minFilter:hn});w.texture.anisotropy=4,m(new We(S,new Mt({uniforms:l,defines:{ROUND_:cd.toFixed(5)},vertexShader:LM,fragmentShader:DM,side:Ct})),E);let _={...l,tPicture:{value:w.texture},uCam:{value:Yn(0,0,0)},uLive:{value:0},uSoft:{value:.2},uBend:{value:0},uMid:{value:new Te(0,.94)},uZoom:{value:1},uOther:{value:1}};m(new We(R,new Mt({uniforms:_,vertexShader:FM,fragmentShader:UM,side:Ct,transparent:!0,depthWrite:!1,blending:Gi,blendSrc:Qn,blendDst:ci})),E);let T=new Pt;T.setAttribute("position",R.attributes.position),T.setIndex([...R.index.array.slice(0,R.index.count/2)]);let F=m(new We(T,new zt({colorWrite:!1,side:Ct})),new pt().makeTranslation(0,0,2e-4));F.renderOrder=-10,await t();let L=f.attributes.position,O=Yn(0,0,0),P=-.3633,z=[];{let ne=new Float32Array(L.count),pe=new Float32Array(L.count);for(let Ce=0;Ce<L.count;Ce++)O.fromBufferAttribute(L,Ce).applyMatrix4(d),ne[Ce]=O.y,pe[Ce]=O.z;for(let Ce=0;Ce<=12;Ce++){let Ye=P*Ce/12,De=Math.cos(Ye),tt=Math.sin(Ye),mt=9;for(let lt=0;lt<ne.length;lt++){let st=De*ne[lt]-tt*pe[lt];st<mt&&(mt=st)}z.push(mt)}}await t();let Q=ne=>{let pe=cs(ne)*12,Ce=Math.min(11,Math.floor(pe));return ji(z[Ce],z[Ce+1],pe-Ce)},[B,j]=CM(L,f.index,.0042/d.getMaxScaleOnAxis()),q=new $t(n?512:768,n?512:768,{type:wn}),re={uTable:l.uTable,uCount:{value:1}},Se=new Vc;Se.setAttribute("position",new gt(B,3)),Se.setIndex(j);let Ne=ne=>[(.5+ne*.7548776662)%1,(.5+ne*.569840291)%1],X=n?[24,32,8]:[32,48,16],Y=X[0]+X[1]+X[2],he=new Ji(new Float32Array(Y*4),4),se=new Ji(new Float32Array(Y*3),3);Se.setAttribute("aRay",he),Se.setAttribute("aAdd",se),Se.instanceCount=re.uCount.value=Y;let Me=new pt().copy(d).invert();for(let ne=0;ne<Y;ne++){let pe=ne<X[0]?0:ne<X[0]+X[1]?1:2,[Ce,Ye]=Ne(ne);if(pe===1){let De=Math.sqrt(Ce)*.985,tt=Ye*Ii;he.setXYZW(ne,Math.cos(tt)*De,Math.sqrt(1-De*De),Math.sin(tt)*De,0)}if(pe===2){let De=Math.sqrt(Ce)*.018,tt=Ye*Ii;O.set((ne%2?1:-1)*cn[0]+Math.cos(tt)*De,cn[1]+Math.sin(tt)*De,On-.004).applyMatrix4(Me),he.setXYZW(ne,O.x,O.y,O.z,2)}se.setXYZ(ne,pe===0?1/X[0]:0,pe===1?1/X[1]:0,pe===2?1/X[2]:0)}let ce=new We(Se,new Mt({uniforms:re,vertexShader:NM,fragmentShader:kM,side:Ct,blending:Gi,blendSrc:Qn,blendDst:Qn,depthFunc:ea}));ce.frustumCulled=!1,ce.matrixAutoUpdate=!1;let fe=new sn;fe.add(ce),await t();let Ve=new $t(512,512,{type:wn,generateMipmaps:!0,minFilter:hn,depthTexture:new _s(512,512,Zi)}),$=new Xt,we=new $t(128,128,{type:wn,depthBuffer:!1,generateMipmaps:!0,minFilter:hn}),k=new pt,me=new sn,ae=new We(new Lt(2,2),new Mt({uniforms:{tFar:{value:Ve.depthTexture},uMirrorI:{value:k},uTable:l.uTable},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform highp sampler2D tFar; uniform mat4 uMirrorI; uniform float uTable; varying vec2 vUv; void main() { vec2 s = vec2(0.0);
      for (int i = 0; i < 16; i++) { vec2 u = vUv + (vec2(i % 4, i / 4) - 1.5) / 512.0; float z = texture2D(tFar, u).r; if (z < 1.0) { vec4 q = uMirrorI * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); s += vec2(max(0.0, q.y / q.w - uTable), 1.0); } }
      gl_FragColor = vec4(s / 16.0, 0.0, 1.0); }`}));ae.frustumCulled=!1,me.add(ae);let Re={...l,tNoise:{value:BM()},tMirror:{value:Ve.texture},tLaid:{value:q.texture},uMirrorM:{value:new pt},tHigh:{value:we.texture},uMirrorPx:{value:new Te(1/512,1/512)},uMirrorS:{value:new Te(1,1)},uFocus:{value:Yn(1,0,0)},uCoc:{value:5}},de=new We(new Lt(8,8),new Mt({uniforms:Re,vertexShader:"varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:OM}));de.rotation.x=-ni,de.position.y=Uo,de.renderOrder=4,o.add(de);let ke=new We(new Lt(2,2),new Mt({uniforms:{...l,uInv:{value:new pt}},depthWrite:!1,vertexShader:"uniform mat4 uInv; varying vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vD = a.xyz / a.w - cameraPosition; gl_Position = vec4(position.xy, 0.99999, 1.0); }",fragmentShader:zM}));ke.renderOrder=5,ke.frustumCulled=!1,o.add(ke),await t();let Fe=[Yn(.62,.36,-.62),Yn(0,-.05,0)],I=[1,.78,.54],A=new Jn(-.19,.19,.19,-.19,.5,1.7);A.position.copy(Fe[0]),A.lookAt(Fe[1]),A.updateMatrixWorld(),l.uKeyM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(A.projectionMatrix).multiply(A.matrixWorldInverse),l.uKeyV.value.copy(A.matrixWorldInverse);let Z=new sn,le=new We(f,new zt({colorWrite:!1,side:Ct}));le.matrixAutoUpdate=!1,le.frustumCulled=!1,Z.add(le);function V(ne,pe){let Ce=mg(ne,.304,pg)**2,Ye=ji(.55,1,mi(ne,.12,.55))*Ce;y.uniforms.uUp.value=ji(.16,1,mi(ne,.375,.56))*Ce,l.uRoomLit.value=Ce,l.uCup.value=qe.clear*(1-mi(ne,.4,.5)),l.uRim.value=qe.clear*(1-mi(ne,.42,.52)),r.set(0,Fe[0],Fe[1],.4,.4,I,19*Ye),r.set(1,O.set(-.75,.7,.95),Fe[1],.9,.5,[1,.94,.87],4.2*mi(ne,.3,.66)),r.set(2,O.set(-.95,.55,-1.55),Fe[1],1.7,.42,[1,.8,.62],1.7*Ye),l.uFade.value=0,l.uGlow.value.set(.84,.91,1).multiplyScalar(pe)}r.set(0,Fe[0],Fe[1],.4,.4,I,1);for(let ne=0;ne<X[0];ne++){let[pe,Ce]=Ne(ne);O.copy(r.U.lC.value[0]).addScaledVector(r.U.lU.value[0],pe*2-1).addScaledVector(r.U.lV.value[0],Ce*2-1),he.setXYZW(ne,O.x,O.y,O.z,1)}let W=[.5,.215,-.058],ge=Yn(0,0,0),ye=new pt,J="",Pe=null,ie=.03,Ee=.146,Oe=[.5,1,0,1];function xe(ne){Oe=ne,J=""}function Ue(ne){Ee=ne,J=""}function et(ne,pe){let Ce=`${ne}|${pe.toFixed(3)}`;if(Ce===J)return;J=Ce;let Ye=Math.tan(Ai.degToRad(ne)/2),De=Ye*pe,tt=pe<1,[mt,lt,st,ot]=Oe;ie=.0166/Math.hypot(Ye,De),_.uZoom.value=dg/(Ee*(ie+ls));let ut=-cn[0],Ke=cn[1],[C,G,K]=W,ee=(lt-mt)*(tt?.96:.74),D=tt?(ot-st)*.9:.44,te=.8,Ae=0,Le=0;bt(1),oe.multiplyMatrices(ve,d);for(let $e=0;$e<4;$e++){let at=9,Qe=-9,xt=9,en=-9;ge.set(Math.sin(C)*Math.cos(G)*te,K+Math.sin(G)*te,Math.cos(C)*Math.cos(G)*te),ye.lookAt(ge,H.set(0,K,0),a.up).setPosition(ge).invert().multiply(oe);for(let Bt=0;Bt<B.length;Bt+=3){O.set(B[Bt],B[Bt+1],B[Bt+2]).applyMatrix4(ye);let ht=-O.x/O.z,An=-O.y/O.z;ht<at&&(at=ht),ht>Qe&&(Qe=ht),An<xt&&(xt=An),An>en&&(en=An)}te*=Math.max((Qe-at)/(2*De*ee),(en-xt)/(2*Ye*D)),Ae=(at+Qe)/2/De,Le=(xt+en)/2/Ye}let Be=tt?Math.max(.39,.107/De):(pe>1.9?.2:.172)/Ye,Ze=[[0,ut,Ke,On,Math.PI,0,ie,0],[.05,ut,Ke,On,Math.PI,0,ie*1.16,0],[.13,ut,Ke,On,Math.PI,0,Math.max(.066,ie*1.9),0],[.2,ut*.86,Ke,On,Math.PI,0,Math.max(.125,ie*3),0],[.27,ut*.38,tt?-.02:-.024,On-.01,Math.PI,-.02,ji(.115,Be,.5),0],[pg,0,tt?-.012:-.0045,On-.04,Math.PI-.02,-.045,Be,0],[.46,.004,-.03,0,Math.PI-.95,.1,ji(Be,te,.55),.1],[.58,.004,-.038,0,1.22,.17,ji(Be,te,.88),.55],[.72,0,K,0,C,G,te,1],[1,0,K,0,C,G,te,1]],it=Ze.map($e=>$e[0]);Pe=[1,2,3,4,5,6,7].map($e=>s(it,Ze.map(at=>$e===6?Math.log(at[$e]):at[$e]))),Pe.put=[mt+lt-1-Ae,(tt?1-st-ot:-.09)-Le]}function He(ne,pe){et(ne,pe);let Ce=Math.tan(Ai.degToRad(ne)/2)*(ie+ls)/gg;return[Ce*pe,Ce]}let qe={clear:0,live:!1,k:1,x:0,y:0,u:0},H=Yn(0,0,0),ve=new pt,oe=new pt,be=new pt,je=new pt,Xe=Yn(0,0,0),dt=!0;function bt(ne){let pe=mi(ne,.44,.71),Ce=Math.pow(pe,1.25),Ye=.0397*(1-mi(ne,.4,.645));oe.makeRotationX(P*Ce),ve.makeTranslation(0,Uo-Q(Ce)+Ye,0).multiply(oe),c.matrix.copy(ve),c.matrixWorldNeedsUpdate=!0}function At(ne,pe,Ce,Ye=1){et(pe,Ce),bt(ne);let De=Pe.map(it=>it(ne)),tt=Math.exp(De[5]),mt=De[3],lt=De[4],st=Math.tan(Ai.degToRad(pe)/2);H.set(De[0],De[1],De[2]),a.fov=pe,a.aspect=Ce,a.near=Math.min(.02,tt*.2),a.far=9,a.position.set(H.x+Math.sin(mt)*Math.cos(lt)*tt,H.y+Math.sin(lt)*tt,H.z+Math.cos(mt)*Math.cos(lt)*tt),a.up.set(0,1,0),a.lookAt(H),a.updateProjectionMatrix();let ot=a.projectionMatrix.elements;ot[8]=-Pe.put[0]*De[6],ot[9]=-Pe.put[1]*De[6],a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld();let ut=On-a.position.z;qe.live=ne<.2,qe.u=ne,qe.k=(ie+ls)/(ut+ls),qe.x=(a.position.x+cn[0])/((ut+ls)*st*Ce),qe.y=(cn[1]-a.position.y)/((ut+ls)*st);let Ke=.0262/(ut*st*Ce),C=.0262/(ut*st),G=(a.position.x+cn[0])/(ut*st*Ce),K=(cn[1]-a.position.y)/(ut*st),ee=cs((G-Ke+1)/2),D=cs((G+Ke+1)/2),te=cs((K-C+1)/2),Ae=cs((K+C+1)/2);qe.box=[ee,te,D-ee,Ae-te];let Le=Ce<1?.48:Ce>1.9?.38:.6;qe.clear=1-mi(K+.025/(ut*st),Le,Le+(Ce<1?.22:.18)),_.uLive.value=qe.live?1:0,F.visible=qe.live,_.uSoft.value=ji(.2,.05,mi(ut,.05,.22)),l.uNear.value=mi(ut,.045,.16),_.uBend.value=mi(ne,.2,.33),_.uMid.value.x=.94*mi(ne,.2,.25),_.uCam.value.copy(a.position).applyMatrix4(be.copy(ve).invert()),O.set(cn[0],cn[1],On).applyMatrix4(ve);let Be=O.distanceTo(a.position),Ze=Math.abs(O.project(a).x)+dg*1.12/(Be*st*Ce);return _.uOther.value=ne<.42?(1-mi(Ze,.8,.98))*qe.clear:1,l.uEyeA.value.set(-cn[0],cn[1],On-.002).applyMatrix4(ve),l.uEyeB.value.set(cn[0],cn[1],On-.002).applyMatrix4(ve),l.uEyeN.value.set(0,0,-1).transformDirection(ve),V(ne,Ye),Re.uFocus.value.x=a.position.distanceTo(ze),ke.material.uniforms.uInv.value.copy(a.matrixWorld).multiply(a.projectionMatrixInverse),qe}function U(){let ne=9,pe=-9,Ce=9,Ye=-9,De=oe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse).multiply(ve),tt=ue;for(let Ke=0;Ke<8;Ke++){if(tt.set(Ke&1?.1:-.1,Ke&2?.088:-.087,Ke&4?.13:-.134,1).applyMatrix4(De),tt.w<.03){ne=Ce=-1,pe=Ye=1;break}ne=Math.min(ne,tt.x/tt.w),pe=Math.max(pe,tt.x/tt.w),Ce=Math.min(Ce,tt.y/tt.w),Ye=Math.max(Ye,tt.y/tt.w)}ne=Math.max(-1.3,ne-.03),pe=Math.min(1.3,pe+.03),Ce=Math.max(-1.3,Ce-.03),Ye=Math.min(1.3,Ye+.03);let mt=2/Math.max(.1,pe-ne),lt=2/Math.max(.1,Ye-Ce),st=-(ne+pe)/2*mt,ot=-(Ce+Ye)/2*lt,ut=$.projectionMatrix.elements;Re.uMirrorS.value.set(mt*ut[0]*.5,lt*ut[5]*.5);for(let Ke=0;Ke<16;Ke+=4)ut[Ke]=ut[Ke]*mt+ut[Ke+3]*st,ut[Ke+1]=ut[Ke+1]*lt+ut[Ke+3]*ot;$.projectionMatrixInverse.copy($.projectionMatrix).invert()}let ue=new yt,ze=Yn(0,Uo+.05,0);function _e(){if(e.setClearColor(0,0),(dt||!je.equals(ve))&&(dt=!1,je.copy(ve),ce.matrix.multiplyMatrices(ve,d),le.matrix.copy(ce.matrix),e.setRenderTarget(q),e.render(fe,a),e.setRenderTarget(p),e.render(Z,A)),qe.live)return;$.position.set(a.position.x,2*Uo-a.position.y,a.position.z),$.up.set(0,-1,0),$.lookAt(H.x,2*Uo-H.y,H.z),$.near=a.near,$.far=a.far,$.projectionMatrix.copy(a.projectionMatrix),$.projectionMatrix.elements[8]*=-1,$.projectionMatrix.elements[9]*=-1,$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.updateMatrixWorld(),U(),Re.uMirrorM.value.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k.copy(Re.uMirrorM.value).invert();let ne=F.visible,pe=_.uLive.value;Xe.copy(_.uCam.value),de.visible=ke.visible=F.visible=!1,_.uLive.value=0,_.uCam.value.copy($.position).applyMatrix4(be),e.setRenderTarget(Ve),e.render(o,$),e.setRenderTarget(we),e.render(me,$),de.visible=ke.visible=!0,F.visible=ne,_.uLive.value=pe,_.uCam.value.copy(Xe)}function Ge(){dt=!0;for(let ne of[w,p,q,Ve,we])ne.dispose()}return{scene:o,camera:a,share:He,place:xe,shows:Ue,letGo:Ge,update:At,light:V,before:_e,picture:w,scenes:[o,fe,Z,me]}}var wl=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),hd=(i,e,t)=>wl((i-e)/(t-e)),_g=i=>i*i*(3-2*i),Mn=(i,e,t)=>i+(e-i)*t,Di=(i,e,t)=>_g(hd(i,e,t)),yl=(i,e,t)=>new N(i,e,t),ud=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0))),bg=[.56,.92],yg=[.84,1.1],Tn=[1.36,1.8],nr=[2.205,2.36],_l=2.48;async function wg({canvas:i,stage:e,state:t,words:n,quest:r,pause:s=ud}){let o=D=>performance.mark(`now:${D}`),a=performance.now(),c=()=>window.scheduler?.yield?window.scheduler.yield():new Promise(D=>setTimeout(D,0)),l=async()=>{performance.now()-a>8&&(await c(),a=performance.now())},u=new Mi({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});u.debug.checkShaderErrors=!1;let h=matchMedia("(pointer: coarse)").matches,f=Math.min(devicePixelRatio||1,2);u.setPixelRatio(f),u.toneMapping=Wi,o("renderer"),await s();let d=new sn;d.background=new nt(0);let m=new Xt(40,1,.02,60),v=ng(),g=await sg({studio:v,coarse:h,pause:s});o("chip"),await s(!0);let p=null;if(r)try{p=await fg({quest:r,renderer:u,pause:s,coarse:h,studio:v,chip:g}),d.add(p.group)}catch(D){console.warn("Now chapter: no headset \u2014",D),p=null}p||d.add(g.mesh),o("xray"),await s(!0);let y=new We(new Lt(2,2),new Mt({uniforms:v.wall,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${ig} void main() { gl_FragColor = vec4(wall(), 1.0); }`})),x=new wt;x.renderOrder=-10,x.add(y),y.frustumCulled=!1,d.add(x),o("wall"),await s();let b=p?await xg({xr:p,renderer:u,pause:s,coarse:h,studio:v,through:sd}):null;o("rest"),await s();let M=p?p.SOCW.clone():yl(0,0,0),E={on:!1,x:0,y:0,sx:0,sy:0},S=D=>{let te=D.touches[0];te&&(E.x=te.clientX,E.y=te.clientY),E.on=!!te};for(let D of["touchstart","touchmove","touchend","touchcancel"])window.addEventListener(D,S,{passive:!0});window.addEventListener("pointermove",D=>{D.pointerType==="mouse"&&(E.on=!0,E.x=D.clientX,E.y=D.clientY)},{passive:!0}),document.documentElement.addEventListener("mouseleave",()=>{E.on=!1});let R=.47,w=[[0,[0,-.004,0],-R,.07,[.112,.092],.1,1,0],[.6,[0,-.004,0],-R+.02,.075,[.111,.091],.1,1,0],[.96,[0,-.01,.02],-.4,.09,[.107,.08],.1,1,0,.8],[Tn[0],[0,-.014,.03],-.34,.1,[.104,.074],.09,1,0,.7],[Tn[1],[M.x,M.y,M.z],-.36,.3,null,[1.32,1.1],0,0,0,.11],[nr[0]-.055,[M.x,M.y,M.z],-.36,.3,null,[1.32,1.1],0,0,0,.11],[nr[1],[M.x,M.y,M.z],-.315,.262,null,[.8,.66,.66],0,0,0,.02],[_l,[M.x,M.y,M.z],-.3,.25,null,[.73,.61,.6],0,0]];if(!p)for(let D of w.slice(0,4))D[1]=[0,0,0],D[4]=[.03,.03];let _=1,T=1,F=.3,L=.4,O=34,P=null;function z(){let D=_/T<1;O=D?50:34,F=Math.tan(Ai.degToRad(O)/2),L=F*_/T;let te=D?.96:.6,Ae=D?wl((1.93-2*(n.low()+(_<600?86:67.5)/T+.042))/2.21,.36,.56):.88,Le=_/T>1.9&&T<500,Be=Qe=>Le&&!Qe[4]&&Qe[0]<_l?.2:Qe[6],Ze=w.map(Qe=>[...Qe.slice(0,6),D?Qe[8]??Qe[6]:Be(Qe),Qe[7]]),it=Ze.map(([,,,,Qe,xt])=>Qe?Math.max(Qe[0]/(L*te),Qe[1]/(F*Ae))+xt:Li/2/(D?L*(_>600&&xt[2]||xt[0]):F*xt[1]*(_/T>1.9?.74:.86)));b?.shows(Li/2/it[it.length-1]);let $e=Ze.map(Qe=>Qe[0]),at=Qe=>sd($e,Ze.map(Qe));P={x:at(Qe=>Qe[1][0]),y:at(Qe=>Qe[1][1]),z:at(Qe=>Qe[1][2]),az:at(Qe=>Qe[2]),el:at(Qe=>Qe[3]),d:at((Qe,xt)=>Math.log(it[xt])),putX:at(Qe=>D?0:.37*Qe[6]),putY:at((Qe,xt)=>(D?Ae-.96:-.01)*Qe[6]-(w[xt][9]||0)),lean:at(Qe=>Qe[7]),far:it}}let Q=yl(0,0,0);function B(D){let te=Math.exp(P.d(D)),Ae=P.az(D),Le=P.el(D);if(Q.set(P.x(D),P.y(D),P.z(D)),D>Tn[0]&&D<Tn[1]){let $e=P.far[3],at=P.far[4],Qe=(te-at)/($e-at),xt=w[3][1];Q.set(Mn(M.x,xt[0],Qe),Mn(M.y,xt[1],Qe),Mn(M.z,xt[2],Qe))}m.fov=O,m.aspect=_/T,m.near=Math.max(3e-4,te*.05),m.far=te*12+3,m.position.set(Q.x+Math.sin(Ae)*Math.cos(Le)*te,Q.y+Math.sin(Le)*te,Q.z+Math.cos(Ae)*Math.cos(Le)*te),m.up.set(0,1,0),m.lookAt(Q),m.rotateZ(P.lean(D));let Be=P.putY(D),Ze=P.putX(D),it=Math.min(1,_/T);j(Ze,Be),v.wall.uMid.value.set(Ze,Be+.12,1.15*Math.max(1,it),1/Math.max(.62,it))}function j(D,te){m.updateProjectionMatrix(),m.projectionMatrix.elements[8]=-D,m.projectionMatrix.elements[9]=-te,m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),m.updateMatrixWorld()}let q=(D,te,Ae,Le)=>[D.x+te,D.y+Ae,D.z+Le],re=[M.x,M.y,M.z],Se=[[q(M,-1.05,.4,-.3),re,.45,1.5,5],[q(M,.9,.45,.8),re,.75,1.5,3.6],[q(M,0,1,.1),re,1.5,.45,2.8]],Ne=[[q(M,-.8,.85,.75),re,1,1,4.6],[q(M,.6,-.1,.9),re,.6,.75,2.2],[q(M,.15,1.15,.3),re,1.6,.35,3]],X=[Se[0],[q(M,.5,.02,.95),re,.62,.8,1.9],Se[2]],Y=rg.map(([D,te,Ae,Le])=>[q(M,...D),re,te,Ae,Le]),he=[[.74,Se],[1.1,X],[Tn[0],X],[Tn[1]-.06,Y],[nr[0],Y],[nr[1],Ne],[_l+1,Ne]],se=[[1,.95,.88],[1,.97,.93],[.92,.96,1]],Me=yl(0,0,0),ce=yl(0,0,0);function fe(D,te,Ae){let Le=1-Math.exp(-Ae*3.5);E.sx+=((E.on?wl(E.x/_*2-1,-1,1):0)-E.sx)*Le,E.sy+=((E.on?wl(1-E.y/T*2,-1,1):0)-E.sy)*Le,v.U.uFade.value=0;let Be=0;for(;Be<he.length-2&&D>he[Be+1][0];)Be++;let Ze=he[Be],it=he[Be+1],$e=Di(D,Ze[0],it[0]);for(let at=0;at<3;at++){let Qe=Ze[1][at],xt=it[1][at];Me.set(Mn(Qe[0][0],xt[0][0],$e),Mn(Qe[0][1],xt[0][1],$e),Mn(Qe[0][2],xt[0][2],$e)),ce.set(Mn(Qe[1][0],xt[1][0],$e),Mn(Qe[1][1],xt[1][1],$e),Mn(Qe[1][2],xt[1][2],$e)),Me.x+=Math.sin(te*.31+at*2.1)*.045+E.sx*.24,Me.y+=Math.sin(te*.23+at*1.3)*.035+E.sy*.16,v.set(at,Me,ce,Mn(Qe[2],xt[2],$e),Mn(Qe[3],xt[3],$e),se[at],Mn(Qe[4],xt[4],$e))}}let Ve=tg(u,{smooth:h?4:1,fine:!0}),$=Ve.uniforms;Ve.setGlow(.3,.45,.9),$.uBlack.value.set(5.2/255,5.2/255,7.2/255);let we=new yt;function k(D,te,Ae,Le){let Be=m.projectionMatrix.elements;for(let it=0;it<16;it+=4)Be[it]=Be[it]*D+Be[it+3]*Ae,Be[it+1]=Be[it+1]*te+Be[it+3]*Le;m.projectionMatrixInverse.copy(m.projectionMatrix).invert();let Ze=v.wall.uMid.value;we.copy(Ze),Ze.set(Ze.x*D+Ae,Ze.y*te+Le,Ze.z/D,Ze.w/te)}function me(){m.projectionMatrix.copy(ae),m.projectionMatrixInverse.copy(ae).invert(),v.wall.uMid.value.copy(we)}let ae=new pt,Re=!1;function de(D,te,Ae=!0){if(ae.copy(m.projectionMatrix),!Re&&D>(Ae?.004:.05)&&D<.76){Re=!0;let[Be,Ze]=b.share(O,_/T);k(Be,Ze,0,0),Ve.keep(d,m,b.picture),me()}let Le=b.update(D,O,_/T,ke.now);b.before(),Le.live?(te(),k(Le.k,Le.k,Le.x,Le.y),Ve.render(d,m,{scene:b.scene,camera:b.camera,box:Le.box,first:()=>b.light(D,ke.now)}),me()):Ve.render(b.scene,b.camera)}let ke={now:1},Fe={t:0},I="1",A=!1,Z=-1,le=-1,V=0,W=-1,ge=1,ye=-1;function J(D=!0){let te=Fe.t,Ae=Z<0?1:Math.max(0,te-Z);Z=te;let Le=n.clock(Ae),Be=b&&t.exit||0;if(n.draw(Le),!b){let en=(1-.9*Di(t.exit||0,.4,.62)).toFixed(3);en!==I&&(i.style.opacity=I=en)}let Ze=t.light??1;if(A=Ze!==ye,!D&&!A||t.unseen&&le>0&&!A)return;ye=Ze,qe(Ae);let it=t.reached?2.4:1;if(ke.now+=(it-ke.now)*(1-Math.exp(-Ae*(t.reached?7:2.2))),Math.abs(ke.now-it)<.004&&(ke.now=it),Be>0){if(V+=Ae,Be===W&&ke.now===ge)return;W>0||b.place(n.room())}if(W=Be,ge=ke.now,B(Le),fe(Le,te-V,Be>0?0:Ae),p){p.light(Ze);let en=Di(Le,Tn[0]+.05,Tn[1]-.04);p.update(hd(Le,bg[0],bg[1]),1-Di(Le,Tn[0]+.02,Tn[0]+.26),.028*(1-Di(Le,Tn[0]+.08,Tn[1]-.12)),Mn(Mn(.12,2.1,Di(Le,yg[0],yg[1])),1,en),Mn(.45,1,en))}let $e=t.front??2,at=g.U;at.uFront.value=$e,at.uFresh.value=t.fresh||0,at.uTouch.value=E.sx,at.uPack.value=Mn(1-.97*Di(Le,Tn[0]+.1,Tn[1]-.06),1,Di(Le,nr[0]+.055,nr[1]+.01));let Qe=Di(Le,Tn[1]-.2,Tn[1])*(1-Di(Le,nr[0],nr[1]));g.lean(E.sx*Qe,E.sy*Qe);let xt=Di(Le,nr[0],nr[1]+.02);at.uSweep.value=Mn(Mn(Mn(-1.9,-1.2,Di(Le,Tn[0],Tn[1])),-.7,hd($e,.2,1)),.1,xt)+.1*Math.sin((te-V)*.45)*xt,v.wall.uWall.value=(1-.8*Qe)*_g(Ze),$.uVig.value=1,$.uGrain.value=1,le=1,Be>0?de(Be,()=>fe(Le,te-V,0),Le>_l-.002):(Re=!1,Ve.render(d,m)),De=!0}let Pe=()=>{try{let D=u.getContext(),te=D.getExtension("WEBGL_debug_renderer_info");return String(te?D.getParameter(te.UNMASKED_RENDERER_WEBGL):D.getParameter(D.RENDERER))}catch{return""}},ie=Math.min(1,1.6/f),Ee=h?[{samples:2,part:1},{samples:2,part:ie},{samples:2,part:ie,half:!0}]:[{samples:4},{samples:2},{samples:0}],Oe=h&&window.SceneWeak?1:0,xe={level:Oe,top:Oe,good:0,slow:0,blocked:new Map,fails:new Map},Ue=()=>Ee[xe.level],et=1,He=0;function qe(D){He=n.still()&&!A?He+D:0;let te=He>.2?1:Ue().part||1;te!==et&&(et=te,W=-1,v.wall.uPx.value.set(...Ve.setPart(et)))}let H="",ve=!0,oe=0;function be(){_=Math.max(1,e.clientWidth),T=Math.max(1,e.clientHeight),z(),Ve.setSamples(Ue().samples);let[D,te,Ae]=ve?[4,4,1]:[_,T,f],Le=`${D}x${te}@${Ae}`;Le!==H&&(H=Le,le=W=-1,Re=!1,ve&&b?.letGo(),u.setDrawingBufferSize(D,te,Ae),Ve.setSize(D,te,Ae),v.wall.uPx.value.set(...Ve.setPart(et)))}function je(){t.visible||t.soon||ve||(clearTimeout(oe),ve=!0,be())}function Xe(){if(clearTimeout(oe),t.visible||t.soon){if(window.SceneIdle?.claim("now"),!ve)return;ve=!1,be(),At&&dt()}else window.SceneIdle?.leaving("now")?je():ve||(oe=setTimeout(()=>{(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{t.visible||t.soon||ve||(ve=!0,be())})},3e3))}async function dt(){for(let D of Ve.pieces()){if(t.visible)break;if(D(),await ud(),ve)return}J()}window.SceneIdle?.holds("now",je);let bt=0,At=!1,U=new ResizeObserver(()=>{clearTimeout(bt),bt=setTimeout(()=>{be(),ze(),At&&!ve&&J()},120)}),ue="";function ze(){if(!p)return;let D=`${_}x${T} ${P.far[0].toFixed(4)}`;if(D===ue)return;ue=D,B(0);let te=p.points(m,_,T),Ae=window.DustState||{};Ae.head=te&&te.at,Ae.headWhen=te&&te.when}await yr(u),be();let _e={best:1e3,n:0,buf:new Array(40).fill(0)};function Ge(D,te){if(!(D>0)||D>250||(_e.best=Math.min(_e.best,Math.max(D,4)),_e.buf[_e.n++]=D,_e.n<_e.buf.length))return;_e.n=0;let Ae=_e.buf.slice().sort((Ze,it)=>Ze-it).slice(0,-3),Le=Math.max(_e.best,16.4),Be=Ae.reduce((Ze,it)=>Ze+it,0)/Ae.length;if(_e.m=Be,h){if(!(Be>Math.max(20,window.SceneIdle.pace()*1.28)&&xe.level<Ee.length-1)){xe.slow=0;return}if(++xe.slow<2)return;xe.slow=0,xe.level++,be(),window.SceneWeak=1;return}if(xe.trial){let Ze=xe.trial;if(xe.trial=null,Be>Ze.m*.85){xe.miss=(xe.miss||0)+1,xe.hold=xe.miss>=3?1/0:te+6e4*4**(xe.miss-1),xe.level=Ze.from,xe.good=0,be();return}}if(Be>20&&xe.level<Ee.length-1&&te>(xe.hold||0)){let Ze=(xe.fails.get(xe.level)||0)+1;xe.fails.set(xe.level,Ze),xe.blocked.set(xe.level,te+3e4*2**(Ze-1)),xe.trial={from:xe.level,m:Be},xe.level++,xe.good=0,be()}else Be<Le*1.05&&xe.level>xe.top?++xe.good>=3&&te>(xe.blocked.get(xe.level-1)||0)&&(xe.level--,xe.good=0,be()):xe.good=0}let ne=0,pe=0,Ce=0,Ye=0,De=!1;function tt(D){if(ne=0,!t.visible)return;ne=requestAnimationFrame(tt);let te=pe?D-pe:0,Ae=Math.min(te/1e3,Math.max(.05,Ye));Ye=Math.min(.5,te/1e3),pe=D,Fe.t+=Ae,At&&!document.hidden&&(De||!h)&&Ge(te,D);let Le=!(Ue().half||h&&!A&&n.still())||D-Ce>30;Le&&(Ce=D),De=!1,J(Le)}function mt(){!ne&&t.visible&&(pe=0,ne=requestAnimationFrame(tt))}let lt=new $t(1,1),st=!!u.extensions.get("KHR_parallel_shader_compile"),ot=(D,te,Ae=!1,Le=null)=>{let Be=Ae?null:lt;if(!st)return tl(u,{objects:D,camera:te,lights:Le,target:Be,gap:()=>window.SceneIdle?.pauseUntil?window.SceneIdle.pauseUntil(()=>t.visible,80,160):ud()});u.setRenderTarget(Be);try{return u.compileAsync(D,te,Le)}finally{u.setRenderTarget(null)}},ut=new Lt(2,2),Ke=D=>{let te=new wt;for(let[Ae,Le]of Ve.programs())Le===D&&te.add(new We(ut,Ae));return te},C=()=>{d.traverse(D=>{D.visible=!0}),B(1),fe(1,0,1),d.traverse(D=>{D.visible=!0})};C();let G=[...p?[["xray",()=>ot(p.group,m,!1,d)]]:[],...p?[]:[["chip",()=>ot(g.mesh,m,!1,d)]],...b?b.scenes.map(D=>["rest",()=>ot(D,b.camera)]):[],["wall",()=>ot(y,m,!1,d)],["post",()=>ot(Ke(!1),m).then(()=>ot(Ke(!0),m,!0))]],K=[];for(let[D,te]of G){let Ae=te().then(()=>o(`compiled-${D}`));t.visible?K.push(Ae):await Ae,await s()}await Promise.all(K);for(let D of u.info.programs.slice())D.getUniforms(),await l();o("first-use");let ee=new Set;d.traverse(D=>{for(let te of D.material?Array.isArray(D.material)?D.material:[D.material]:[])for(let Ae of[...Object.values(te),...Object.values(te.uniforms||{}).map(Le=>Le&&Le.value)])Ae&&Ae.isTexture&&!Ae.isRenderTargetTexture&&ee.add(Ae)});for(let D of ee)u.initTexture(D),await l();return o("textures"),await s(!0),Ve.setSamples(Ue().samples),C(),Ve.render(d,m),await yr(u),await s(),b&&(de(.1,()=>{}),await yr(u),await s(),de(.6),await yr(u),Re=!1,await s()),ze(),await s(),Xe(),U.observe(e),At=!0,le=-1,J(),o("ready"),{wake:mt,fit:Xe,render:J,renderer:u,view:Fe,scene:d,camera:m,stats:()=>({frameMs:_e.m,dpr:f*et,level:xe.level,samples:Ue().samples,gpu:Pe(),programs:u.info.programs.length})}}var Mg=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),xn=(i,e,t)=>new N(i,e,t),No=Math.PI,Rr=[[0,xn(.02,-.3,-.36),.35,.5],[.24,xn(0,-.045,-.29),.18,.32],[.4,xn(0,-.042,-.28),.14,.18],[.62,xn(0,-.04,-.25),-.05,No*.62],[.78,xn(0,-.02,-.15),-.12,No],[.95,xn(0,-.003,-.075),-.02,No],[1,xn(0,0,-.068),0,No]];async function Eg({canvas:i,quest:e,pause:t=()=>Promise.resolve()}){let n=new Mi({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.setClearColor(0,0),n.toneMapping=Wi,n.toneMappingExposure=.8,n.outputColorSpace=Vt,n.localClippingEnabled=!0;let r=new sn,s=new Xt(50,16/9,.005,20);{let L=new wi(n);r.environment=L.fromScene(new Lo,.04).texture,L.dispose()}r.environmentIntensity=.22,await t();let o=new Vi(11128831,2.4);o.position.set(-.5,.5,-1.2);let a=new Vi(11128831,1.5);a.position.set(.6,.6,-1.2);let c=new Vi(14674175,.9);c.position.set(-.4,1,.7);let l=new Kr(10465480,263430,.12);r.add(o,a,c,l);let u=await new Promise((L,O)=>new is().parse(bl(e),"",L,O));await t();let h=u.scene,f=new gn().setFromObject(h),d=xn(0,-.03,.075);h.position.sub(f.getCenter(xn(0,0,0))).sub(d);let m=new wt;m.add(h);let v=new wt;v.add(m),r.add(v);let g=[new Kn,new Kn,new Kn,new Kn],p=[[xn(0,0,1),xn(0,0,-.08)],[xn(0,-1,0),xn(0,.05,0)],[xn(1,0,0),xn(-.09,0,0)],[xn(-1,0,0),xn(.09,0,0)]];h.traverse(L=>{if(L.isMesh)for(let O of[].concat(L.material))O.clippingPlanes=g,O.side=Ct});let y=xn(0,0,0),x=xn(0,0,0);function b(){v.updateMatrixWorld(!0),p.forEach(([L,O],P)=>g[P].setFromNormalAndCoplanarPoint(y.copy(L).transformDirection(m.matrixWorld),x.copy(O).applyMatrix4(m.matrixWorld)))}let M=Rr.map(L=>L[0]),E=new pr(Rr.map(L=>L[1]),!1,"centripetal"),S=Rr.length,R=L=>L*L*(3-2*L),w=1;function _(L,O,P){let z=Math.max(1,L),Q=Math.max(1,O);n.setPixelRatio(Math.min(P,2)),n.setSize(z,Q,!1),s.aspect=z/Q;let B=2*Math.atan(Math.tan(50/2*No/180)*(16/9));s.fov=s.aspect>=16/9?50:Math.min(100,2*Math.atan(Math.tan(B/2)/s.aspect)*180/No),s.updateProjectionMatrix(),w=s.aspect<1?.7:1}b(),await n.compileAsync(r,s),await t();let T=xn(0,0,0);function F(L){let O=Mg(L),P=0;for(;P<S-2&&O>M[P+1];)P++;let z=R(Mg((O-M[P])/(M[P+1]-M[P])));E.getPoint((P+z)/(S-1),T),v.position.set(T.x,T.y*(.6+.4*w),T.z*w),v.rotation.set(Rr[P][2]+(Rr[P+1][2]-Rr[P][2])*z,0,.04*(1-O)),m.rotation.y=Rr[P][3]+(Rr[P+1][3]-Rr[P][3])*z,b(),n.render(r,s)}return{render:F,resize:_}}return Ng(HM);})();
