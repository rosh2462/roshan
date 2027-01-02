/*! Lab and portrait — built from js/scene-3d.js; includes Three.js r170 (MIT, Copyright 2010-2024 Three.js authors). Do not edit: rebuild from source. */
var HiWiLabBundle=(()=>{var Cl=Object.defineProperty;var Cg=Object.getOwnPropertyDescriptor;var Pg=Object.getOwnPropertyNames;var Ig=Object.prototype.hasOwnProperty;var Lg=(i,e)=>{for(var t in e)Cl(i,t,{get:e[t],enumerable:!0})},Dg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Pg(e))!Ig.call(i,r)&&r!==t&&Cl(i,r,{get:()=>e[r],enumerable:!(n=Cg(e,r))||n.enumerable});return i};var Fg=i=>Dg(Cl({},"__esModule",{value:!0}),i);var zM={};Lg(zM,{loadPortraitAsset:()=>dm,portraitPresentation:()=>xf,sampleTextTargets:()=>pm,startBMWDrive:()=>Fm,startDegree:()=>jm,startDust:()=>eg,startLab:()=>nm,startNow:()=>wg,startPortrait:()=>sm,startWear:()=>Eg});var Ug=0,gd=1,Ng=2;var Kc=1,Ih=2,ur=3,qn=0,ln=1,Dt=2,Ki=0,no=1,Nn=2,vd=3,xd=4,Vi=5,bs=100,kg=101,Og=102,zg=103,Lh=104,Ps=200,ni=201,Bg=202,Hg=203,fu=204,li=205,Vg=206,Gg=207,Wg=208,qg=209,Xg=210,jg=211,Yg=212,Kg=213,Zg=214,du=0,pu=1,ia=2,ao=3,mu=4,gu=5,vu=6,xu=7,Dh=0,$g=1,Jg=2,yi=0,Fh=1,Uh=2,Nh=3,Gi=4,Qg=5,kh=6,Oh=7,bd="attached",ev="detached",H0=300,co=301,lo=302,bu=303,yu=304,Zc=306,Xn=1e3,ki=1001,_s=1002,Un=1003,zh=1004;var Qs=1005;var vn=1006,Jo=1007;var mn=1008;var dr=1009,V0=1010,G0=1011,ra=1012,Bh=1013,Zi=1014,Oi=1015,xn=1016,Hh=1017,Vh=1018,uo=1020,W0=35902,q0=1021,X0=1022,bi=1023,j0=1024,Y0=1025,io=1026,ho=1027,Gh=1028,Wh=1029,K0=1030,qh=1031;var Xh=1033,vc=33776,xc=33777,bc=33778,yc=33779,_u=35840,wu=35841,Mu=35842,Eu=35843,Su=36196,Tu=37492,Au=37496,Ru=37808,Cu=37809,Pu=37810,Iu=37811,Lu=37812,Du=37813,Fu=37814,Uu=37815,Nu=37816,ku=37817,Ou=37818,zu=37819,Bu=37820,Hu=37821,_c=36492,Vu=36494,Gu=36495,Z0=36283,Wu=36284,qu=36285,Xu=36286;var fo=2300,po=2301,Pl=2302,yd=2400,_d=2401,wd=2402,tv=2500;var $0=0,$c=1,ya=2,nv=3200,jh=3201;var Yh=0,iv=1,kr="",Xt="srgb",On="srgb-linear",Jc="linear",Jt="srgb";var Os=7680;var Md=519,rv=512,sv=513,ov=514,Qc=515,av=516,cv=517,lv=518,uv=519,ju=35044;var Ed="300 es",hr=2e3,wc=2001,Hr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=1234567,ro=Math.PI/180,mo=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function En(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function hv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function fv(i,e,t){return i!==e?(t-i)/(e-i):0}function Qo(i,e,t){return(1-t)*i+t*e}function dv(i,e,t,n){return Qo(i,e,1-Math.exp(-t*n))}function pv(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function mv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xv(i,e){return i+Math.random()*(e-i)}function bv(i){return i*(.5-Math.random())}function yv(i){i!==void 0&&(Sd=i);let e=Sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _v(i){return i*ro}function wv(i){return i*mo}function Mv(i){return(i&i-1)===0&&i!==0}function Ev(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tv(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ti={DEG2RAD:ro,RAD2DEG:mo,generateUUID:_i,clamp:En,euclideanModulo:Kh,mapLinear:hv,inverseLerp:fv,lerp:Qo,damp:dv,pingpong:pv,smoothstep:mv,smootherstep:gv,randInt:vv,randFloat:xv,randFloatSpread:bv,seededRandom:yv,degToRad:_v,radToDeg:wv,isPowerOfTwo:Mv,ceilPowerOfTwo:Ev,floorPowerOfTwo:Sv,setQuaternionFromProperEuler:Tv,normalize:rn,denormalize:Ni},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=r[0],g=r[3],p=r[6],y=r[1],x=r[4],b=r[7],M=r[2],S=r[5],E=r[8];return s[0]=o*v+a*y+c*M,s[3]=o*g+a*x+c*S,s[6]=o*p+a*b+c*E,s[1]=l*v+u*y+h*M,s[4]=l*g+u*x+h*S,s[7]=l*p+u*b+h*E,s[2]=f*v+d*y+m*M,s[5]=f*g+d*x+m*S,s[8]=f*p+d*b+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,m=t*h+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new zt;function J0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Av(){let i=sa("canvas");return i.style.display="block",i}var Td={};function Zo(i){i in Td||(Td[i]=!0,console.warn(i))}function Rv(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Cv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Vt={enabled:!0,workingColorSpace:On,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Jt&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Jt&&(i.r=so(i.r),i.g=so(i.g),i.b=so(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kr?Jc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ad=[.64,.33,.3,.6,.15,.06],Rd=[.2126,.7152,.0722],Cd=[.3127,.329],Pd=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[On]:{primaries:Ad,whitePoint:Cd,transfer:Jc,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:Rd,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:Ad,whitePoint:Cd,transfer:Jt,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:Rd,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}});var zs,Yu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=sa("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fr(t[n]/255)*255):t[n]=fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Iv=0,Mc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ll(r[o].image)):s.push(Ll(r[o]))}else s=Ll(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lv=0,yn=class i extends Hr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,r=ki,s=vn,o=mn,a=bi,c=dr,l=i.DEFAULT_ANISOTROPY,u=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=_i(),this.name="",this.source=new Mc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==H0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=H0;yn.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(d+1)/2,M=(p+1)/2,S=(u+f)/4,E=(h+v)/4,C=(m+g)/4;return x>b&&x>M?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=S/n,s=E/n):b>M?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=S/r,s=C/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=E/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ku=class extends Hr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new yn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Mc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Ku{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ec=class extends yn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zu=class extends yn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let M=Math.sqrt(x),S=Math.atan2(M,p*y);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let b=a*y;if(c=c*g+f*b,l=l*g+d*b,u=u*g+m*b,h=h*g+v*b,g===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new F,Ld=new Qn,_n=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(s,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),za.subVectors(this.max,Vo),Bs.subVectors(e.a,Vo),Hs.subVectors(e.b,Vo),Vs.subVectors(e.c,Vo),Ir.subVectors(Hs,Bs),Lr.subVectors(Vs,Hs),fs.subVectors(Bs,Vs);let t=[0,-Ir.z,Ir.y,0,-Lr.z,Lr.y,0,-fs.z,fs.y,Ir.z,0,-Ir.x,Lr.z,0,-Lr.x,fs.z,0,-fs.x,-Ir.y,Ir.x,0,-Lr.y,Lr.x,0,-fs.y,fs.x,0];return!Fl(t,Bs,Hs,Vs,za)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,Bs,Hs,Vs,za))?!1:(Ba.crossVectors(Ir,Lr),t=[Ba.x,Ba.y,Ba.z],Fl(t,Bs,Hs,Vs,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},rr=[new F,new F,new F,new F,new F,new F,new F,new F],Di=new F,Oa=new _n,Bs=new F,Hs=new F,Vs=new F,Ir=new F,Lr=new F,fs=new F,Vo=new F,za=new F,Ba=new F,ds=new F;function Fl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ds.fromArray(i,s);let a=r.x*Math.abs(ds.x)+r.y*Math.abs(ds.y)+r.z*Math.abs(ds.z),c=e.dot(ds),l=t.dot(ds),u=n.dot(ds);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Dv=new _n,Go=new F,Ul=new F,ui=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Go,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Ul)),this.expandByPoint(Go.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},sr=new F,Nl=new F,Ha=new F,Dr=new F,kl=new F,Va=new F,Ol=new F,ws=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nl.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(Nl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ha),a=Dr.dot(this.direction),c=-Dr.dot(Ha),l=Dr.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=s*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Nl).addScaledVector(Ha,f),d}intersectSphere(e,t){sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),r=sr.dot(sr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,r,s){kl.subVectors(t,e),Va.subVectors(n,e),Ol.crossVectors(kl,Va);let o=this.direction.dot(Ol),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Dr.subVectors(this.origin,e);let c=a*this.direction.dot(Va.crossVectors(Dr,Va));if(c<0)return null;let l=a*this.direction.dot(kl.cross(Dr));if(l<0||c+l>o)return null;let u=-a*Dr.dot(Ol);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Gs.setFromMatrixColumn(e,0).length(),s=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fv,e,Uv)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Fr.crossVectors(n,ai),Fr.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Fr.crossVectors(n,ai)),Fr.normalize(),Ga.crossVectors(ai,Fr),r[0]=Fr.x,r[4]=Ga.x,r[8]=ai.x,r[1]=Fr.y,r[5]=Ga.y,r[9]=ai.y,r[2]=Fr.z,r[6]=Ga.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],b=n[11],M=n[15],S=r[0],E=r[4],C=r[8],w=r[12],_=r[1],A=r[5],D=r[9],L=r[13],N=r[2],I=r[6],k=r[10],te=r[14],B=r[3],se=r[7],Z=r[11],we=r[15];return s[0]=o*S+a*_+c*N+l*B,s[4]=o*E+a*A+c*I+l*se,s[8]=o*C+a*D+c*k+l*Z,s[12]=o*w+a*L+c*te+l*we,s[1]=u*S+h*_+f*N+d*B,s[5]=u*E+h*A+f*I+d*se,s[9]=u*C+h*D+f*k+d*Z,s[13]=u*w+h*L+f*te+d*we,s[2]=m*S+v*_+g*N+p*B,s[6]=m*E+v*A+g*I+p*se,s[10]=m*C+v*D+g*k+p*Z,s[14]=m*w+v*L+g*te+p*we,s[3]=y*S+x*_+b*N+M*B,s[7]=y*E+x*A+b*I+M*se,s[11]=y*C+x*D+b*k+M*Z,s[15]=y*w+x*L+b*te+M*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+g*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,x=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,b=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,M=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,S=t*y+n*x+r*b+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=y*E,e[1]=(v*f*s-h*g*s-v*r*d+n*g*d+h*r*p-n*f*p)*E,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*p+n*c*p)*E,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*E,e[4]=x*E,e[5]=(u*g*s-m*f*s+m*r*d-t*g*d-u*r*p+t*f*p)*E,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*E,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*E,e[8]=b*E,e[9]=(m*h*s-u*v*s-m*n*d+t*v*d+u*n*p-t*h*p)*E,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*p+t*a*p)*E,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=M*E,e[13]=(u*v*r-m*h*r+m*n*f-t*v*f-u*n*g+t*h*g)*E,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*g-t*a*g)*E,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,m=s*h,v=o*u,g=o*h,p=a*h,y=c*l,x=c*u,b=c*h,M=n.x,S=n.y,E=n.z;return r[0]=(1-(v+p))*M,r[1]=(d+b)*M,r[2]=(m-x)*M,r[3]=0,r[4]=(d-b)*S,r[5]=(1-(f+p))*S,r[6]=(g+y)*S,r[7]=0,r[8]=(m+x)*E,r[9]=(g-y)*E,r[10]=(1-(f+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Gs.set(r[0],r[1],r[2]).length(),o=Gs.set(r[4],r[5],r[6]).length(),a=Gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fi.copy(this);let l=1/s,u=1/o,h=1/a;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,t.setFromRotationMatrix(Fi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=hr){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,m;if(a===hr)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===wc)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=hr){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,d=(n+r)*u,m,v;if(a===hr)m=(o+s)*h,v=-2*h;else if(a===wc)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new F,Fi=new pt,Fv=new F(0,0,0),Uv=new F(1,1,1),Fr=new F,Ga=new F,ai=new F,Dd=new pt,Fd=new Qn,zi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(En(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nv=0,Ud=new F,Ws=new Qn,or=new pt,Wa=new F,Wo=new F,kv=new F,Ov=new Qn,Nd=new F(1,0,0),kd=new F(0,1,0),Od=new F(0,0,1),zd={type:"added"},zv={type:"removed"},qs={type:"childadded",child:null},zl={type:"childremoved",child:null},un=class i extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new zi,n=new Qn,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new zt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Od,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Wo,Wa,this.up):or.lookAt(Wa,Wo,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),Ws.setFromRotationMatrix(or),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zv),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,kv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};un.DEFAULT_UP=new F(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new F,ar=new F,Bl=new F,cr=new F,Xs=new F,js=new F,Bd=new F,Hl=new F,Vl=new F,Gl=new F,Wl=new Et,ql=new Et,Xl=new Et,Or=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ui.subVectors(e,t),r.cross(Ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ui.subVectors(r,t),ar.subVectors(n,t),Bl.subVectors(e,t);let o=Ui.dot(Ui),a=Ui.dot(ar),c=Ui.dot(Bl),l=ar.dot(ar),u=ar.dot(Bl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,cr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,cr.x),c.addScaledVector(o,cr.y),c.addScaledVector(a,cr.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Wl.setScalar(0),ql.setScalar(0),Xl.setScalar(0),Wl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wl,s.x),o.addScaledVector(ql,s.y),o.addScaledVector(Xl,s.z),o}static isFrontFacing(e,t,n,r){return Ui.subVectors(n,t),ar.subVectors(e,t),Ui.cross(ar).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ui.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Xs.subVectors(r,n),js.subVectors(s,n),Hl.subVectors(e,n);let c=Xs.dot(Hl),l=js.dot(Hl);if(c<=0&&l<=0)return t.copy(n);Vl.subVectors(e,r);let u=Xs.dot(Vl),h=js.dot(Vl);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Xs,o);Gl.subVectors(e,s);let d=Xs.dot(Gl),m=js.dot(Gl);if(m>=0&&d<=m)return t.copy(s);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(js,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Bd.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(Bd,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Xs,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},qa={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Vt.workingColorSpace){if(e=Kh(e,1),t=En(t,0,1),n=En(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=jl(o,s,e+1/3),this.g=jl(o,s,e),this.b=jl(o,s,e-1/3)}return Vt.toWorkingColorSpace(this,r),this}setStyle(e,t=Xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Vt.fromWorkingColorSpace(Fn.copy(this),e),Math.round(En(Fn.r*255,0,255))*65536+Math.round(En(Fn.g*255,0,255))*256+Math.round(En(Fn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,s=Fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Xt){Vt.fromWorkingColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(qa);let n=Qo(Ur.h,qa.h,t),r=Qo(Ur.s,qa.s,t),s=Qo(Ur.l,qa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new st;st.NAMES=Q0;var Bv=0,ei=class extends Hr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=_i(),this.name="",this.blending=no,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=li,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fu&&(n.blendSrc=this.blendSrc),this.blendDst!==li&&(n.blendDst=this.blendDst),this.blendEquation!==bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Md&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends ei{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bn=new F,Xa=new Ee,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ju&&(e.usage=this.usage),e}};var Sc=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tc=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hv=0,xi=new pt,Yl=new un,Ys=new F,ci=new _n,qo=new _n,Cn=new F,Ft=class i extends Hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J0(e)?Tc:Sc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new zt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(ci.min,qo.min),ci.expandByPoint(Cn),Cn.addVectors(ci.max,qo.max),ci.expandByPoint(Cn)):(ci.expandByPoint(qo.min),ci.expandByPoint(qo.max))}ci.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Cn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Cn.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(e,l),Cn.add(Ys)),r=Math.max(r,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new F,c[C]=new F;let l=new F,u=new F,h=new F,f=new Ee,d=new Ee,m=new Ee,v=new F,g=new F;function p(C,w,_){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,w),m.fromBufferAttribute(s,_),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(A),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(A),a[C].add(v),a[w].add(v),a[_].add(v),c[C].add(g),c[w].add(g),c[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,w=y.length;C<w;++C){let _=y[C],A=_.start,D=_.count;for(let L=A,N=A+D;L<N;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new F,b=new F,M=new F,S=new F;function E(C){M.fromBufferAttribute(r,C),S.copy(M);let w=a[C];x.copy(w),x.sub(M.multiplyScalar(M.dot(w))).normalize(),b.crossVectors(S,w);let A=b.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,A)}for(let C=0,w=y.length;C<w;++C){let _=y[C],A=_.start,D=_.count;for(let L=A,N=A+D;L<N;L+=3)E(e.getX(L+0)),E(e.getX(L+1)),E(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Kt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new pt,ps=new ws,ja=new ui,Vd=new F,Ya=new F,Ka=new F,Za=new F,Kl=new F,$a=new F,Gd=new F,Ja=new F,Ge=class extends un{constructor(e=new Ft,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){$a.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Kl.fromBufferAttribute(h,e),o?$a.addScaledVector(Kl,u):$a.addScaledVector(Kl.sub(t),u))}t.add($a)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ps.copy(e.ray).recast(e.near),!(ja.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ja,Vd)===null||ps.origin.distanceToSquared(Vd)>(e.far-e.near)**2))&&(Hd.copy(s).invert(),ps.copy(e.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,M=x;b<M;b+=3){let S=a.getX(b),E=a.getX(b+1),C=a.getX(b+2);r=Qa(this,p,e,n,l,u,h,S,E,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),x=a.getX(g+1),b=a.getX(g+2);r=Qa(this,o,e,n,l,u,h,y,x,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,M=x;b<M;b+=3){let S=b,E=b+1,C=b+2;r=Qa(this,p,e,n,l,u,h,S,E,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=g,x=g+1,b=g+2;r=Qa(this,o,e,n,l,u,h,y,x,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Vv(i,e,t,n,r,s,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===qn,a),c===null)return null;Ja.copy(a),Ja.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ja);return l<t.near||l>t.far?null:{distance:l,point:Ja.clone(),object:i}}function Qa(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Ya),i.getVertexPosition(c,Ka),i.getVertexPosition(l,Za);let u=Vv(i,e,t,n,Ya,Ka,Za,Gd);if(u){let h=new F;Or.getBarycoord(Gd,Ya,Ka,Za,h),r&&(u.uv=Or.getInterpolatedAttribute(r,a,c,l,h,new Ee)),s&&(u.uv1=Or.getInterpolatedAttribute(s,a,c,l,h,new Ee)),o&&(u.normal=Or.getInterpolatedAttribute(o,a,c,l,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new F,materialIndex:0};Or.getNormal(Ya,Ka,Za,f.normal),u.face=f,u.barycoord=h}return u}var jn=class i extends Ft{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function m(v,g,p,y,x,b,M,S,E,C,w){let _=b/E,A=M/C,D=b/2,L=M/2,N=S/2,I=E+1,k=C+1,te=0,B=0,se=new F;for(let Z=0;Z<k;Z++){let we=Z*A-L;for(let He=0;He<I;He++){let Ye=He*_-D;se[v]=Ye*y,se[g]=we*x,se[p]=N,l.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[p]=S>0?1:-1,u.push(se.x,se.y,se.z),h.push(He/E),h.push(1-Z/C),te+=1}}for(let Z=0;Z<C;Z++)for(let we=0;we<E;we++){let He=f+we+I*Z,Ye=f+we+I*(Z+1),V=f+(we+1)+I*(Z+1),q=f+(we+1)+I*Z;c.push(He,Ye,q),c.push(Ye,V,q),B+=6}a.addGroup(d,B,w),d+=B,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function go(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=go(i[t]);for(let r in n)e[r]=n[r]}return e}function Gv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ep(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var Zh={clone:go,merge:Wn},Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends ei{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=Gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ac=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=hr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nr=new F,Wd=new Ee,qd=new Ee,Zt=class extends Ac{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,qd),t.subVectors(qd,Wd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,Zs=1,$u=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(Ks,Zs,e,t);r.layers=this.layers,this.add(r);let s=new Zt(Ks,Zs,e,t);s.layers=this.layers,this.add(s);let o=new Zt(Ks,Zs,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Ks,Zs,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Ks,Zs,e,t);c.layers=this.layers,this.add(c);let l=new Zt(Ks,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===hr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Rc=class extends yn{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:co,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ju=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jn(5,5,5),s=new Rt({name:"CubemapFromEquirect",uniforms:go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ki});s.uniforms.tEquirect.value=t;let o=new Ge(r,s),a=t.minFilter;return t.minFilter===mn&&(t.minFilter=vn),new $u(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Zl=new F,Xv=new F,jv=new zt,Jn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Zl.subVectors(n,t).cross(Xv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jv.getNormalMatrix(e),r=this.coplanarPoint(Zl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new ui,ec=new F,aa=class{constructor(e=new Jn,t=new Jn,n=new Jn,r=new Jn,s=new Jn,o=new Jn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hr){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],y=r[13],x=r[14],b=r[15];if(n[0].setComponents(c-s,f-l,g-d,b-p).normalize(),n[1].setComponents(c+s,f+l,g+d,b+p).normalize(),n[2].setComponents(c+o,f+u,g+m,b+y).normalize(),n[3].setComponents(c-o,f-u,g-m,b-y).normalize(),n[4].setComponents(c-a,f-h,g-v,b-x).normalize(),t===hr)n[5].setComponents(c+a,f+h,g+v,b+x).normalize();else if(t===wc)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Yv(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Nt=class i extends Ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let y=p*f-o;for(let x=0;x<l;x++){let b=x*h-s;m.push(b,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let x=y+l*p,b=y+l*(p+1),M=y+1+l*(p+1),S=y+1+l*p;d.push(x,b,S),d.push(b,M,S)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Kv=`#ifdef USE_ALPHAHASH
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
#endif`,$v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qv=`#ifdef USE_ALPHATEST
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,Ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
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
#endif`,$x=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGDEPTHBUF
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
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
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
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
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
}`,$1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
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
}`,_b=`#define TOON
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
}`,wb=`uniform float size;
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
}`,It={alphahash_fragment:Kv,alphahash_pars_fragment:Zv,alphamap_fragment:$v,alphamap_pars_fragment:Jv,alphatest_fragment:Qv,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:rx,begin_vertex:sx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:cx,bumpmap_pars_fragment:lx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:fx,clipping_planes_vertex:dx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:vx,common:xx,cube_uv_reflection_fragment:bx,defaultnormal_vertex:yx,displacementmap_pars_vertex:_x,displacementmap_vertex:wx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Ex,colorspace_fragment:Sx,colorspace_pars_fragment:Tx,envmap_fragment:Ax,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Cx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Hx,envmap_vertex:Ix,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Fx,fog_pars_fragment:Ux,gradientmap_pars_fragment:Nx,lightmap_pars_fragment:kx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:zx,lights_pars_begin:Bx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Wx,lights_phong_pars_fragment:qx,lights_physical_fragment:Xx,lights_physical_pars_fragment:jx,lights_fragment_begin:Yx,lights_fragment_maps:Kx,lights_fragment_end:Zx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:r1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:o1,morphinstance_vertex:a1,morphcolor_vertex:c1,morphnormal_vertex:l1,morphtarget_pars_vertex:u1,morphtarget_vertex:h1,normal_fragment_begin:f1,normal_fragment_maps:d1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:_1,opaque_fragment:w1,packing:M1,premultiplied_alpha_fragment:E1,project_vertex:S1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:I1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:F1,skinning_pars_vertex:U1,skinning_vertex:N1,skinnormal_vertex:k1,specularmap_fragment:O1,specularmap_pars_fragment:z1,tonemapping_fragment:B1,tonemapping_pars_fragment:H1,transmission_fragment:V1,transmission_pars_fragment:G1,uv_pars_fragment:W1,uv_pars_vertex:q1,uv_vertex:X1,worldpos_vertex:j1,background_vert:Y1,background_frag:K1,backgroundCube_vert:Z1,backgroundCube_frag:$1,cube_vert:J1,cube_frag:Q1,depth_vert:eb,depth_frag:tb,distanceRGBA_vert:nb,distanceRGBA_frag:ib,equirect_vert:rb,equirect_frag:sb,linedashed_vert:ob,linedashed_frag:ab,meshbasic_vert:cb,meshbasic_frag:lb,meshlambert_vert:ub,meshlambert_frag:hb,meshmatcap_vert:fb,meshmatcap_frag:db,meshnormal_vert:pb,meshnormal_frag:mb,meshphong_vert:gb,meshphong_frag:vb,meshphysical_vert:xb,meshphysical_frag:bb,meshtoon_vert:yb,meshtoon_frag:_b,points_vert:wb,points_frag:Mb,shadow_vert:Eb,shadow_frag:Sb,sprite_vert:Tb,sprite_frag:Ab},ct={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Yi={basic:{uniforms:Wn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Wn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new st(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Wn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Wn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Wn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new st(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Wn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Wn([ct.points,ct.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Wn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Wn([ct.common,ct.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Wn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Wn([ct.sprite,ct.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:Wn([ct.common,ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:Wn([ct.lights,ct.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Yi.physical={uniforms:Wn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var tc={r:0,b:0,g:0},gs=new zi,Rb=new pt;function Cb(i,e,t,n,r,s,o){let a=new st(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,b=m(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){let b=m(x);b&&(b.isCubeTexture||b.mapping===Zc)?(u===void 0&&(u=new Ge(new jn(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:go(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),gs.copy(x.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(gs)),u.material.toneMapped=Vt.getTransfer(b.colorSpace)!==Jt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ge(new Nt(2,2),new Rt({name:"BackgroundMaterial",uniforms:go(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(b.colorSpace)!==Jt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(tc,ep(i)),n.buffers.color.setClear(tc.r,tc.g,tc.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g}}function Pb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,A,D,L,N){let I=!1,k=h(L,D,A);s!==k&&(s=k,l(s.object)),I=d(_,L,D,N),I&&m(_,L,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,b(_,A,D,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,A,D){let L=D.wireframe===!0,N=n[_.id];N===void 0&&(N={},n[_.id]=N);let I=N[A.id];I===void 0&&(I={},N[A.id]=I);let k=I[L];return k===void 0&&(k=f(c()),I[L]=k),k}function f(_){let A=[],D=[],L=[];for(let N=0;N<t;N++)A[N]=0,D[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,A,D,L){let N=s.attributes,I=A.attributes,k=0,te=D.getAttributes();for(let B in te)if(te[B].location>=0){let Z=N[B],we=I[B];if(we===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(we=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(we=_.instanceColor)),Z===void 0||Z.attribute!==we||we&&Z.data!==we.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function m(_,A,D,L){let N={},I=A.attributes,k=0,te=D.getAttributes();for(let B in te)if(te[B].location>=0){let Z=I[B];Z===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));let we={};we.attribute=Z,Z&&Z.data&&(we.data=Z.data),N[B]=we,k++}s.attributes=N,s.attributesNum=k,s.index=L}function v(){let _=s.newAttributes;for(let A=0,D=_.length;A<D;A++)_[A]=0}function g(_){p(_,0)}function p(_,A){let D=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;D[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),N[_]!==A&&(i.vertexAttribDivisor(_,A),N[_]=A)}function y(){let _=s.newAttributes,A=s.enabledAttributes;for(let D=0,L=A.length;D<L;D++)A[D]!==_[D]&&(i.disableVertexAttribArray(D),A[D]=0)}function x(_,A,D,L,N,I,k){k===!0?i.vertexAttribIPointer(_,A,D,N,I):i.vertexAttribPointer(_,A,D,L,N,I)}function b(_,A,D,L){v();let N=L.attributes,I=D.getAttributes(),k=A.defaultAttributeValues;for(let te in I){let B=I[te];if(B.location>=0){let se=N[te];if(se===void 0&&(te==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),te==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){let Z=se.normalized,we=se.itemSize,He=e.get(se);if(He===void 0)continue;let Ye=He.buffer,V=He.type,q=He.bytesPerElement,de=V===i.INT||V===i.UNSIGNED_INT||se.gpuType===Bh;if(se.isInterleavedBufferAttribute){let ne=se.data,me=ne.stride,z=se.offset;if(ne.isInstancedInterleavedBuffer){for(let fe=0;fe<B.locationSize;fe++)p(B.location+fe,ne.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let fe=0;fe<B.locationSize;fe++)g(B.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let fe=0;fe<B.locationSize;fe++)x(B.location+fe,we/B.locationSize,V,Z,me*q,(z+we/B.locationSize*fe)*q,de)}else{if(se.isInstancedBufferAttribute){for(let ne=0;ne<B.locationSize;ne++)p(B.location+ne,se.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ne=0;ne<B.locationSize;ne++)g(B.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let ne=0;ne<B.locationSize;ne++)x(B.location+ne,we/B.locationSize,V,Z,we*q,we/B.locationSize*ne*q,de)}}else if(k!==void 0){let Z=k[te];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(B.location,Z);break;case 3:i.vertexAttrib3fv(B.location,Z);break;case 4:i.vertexAttrib4fv(B.location,Z);break;default:i.vertexAttrib1fv(B.location,Z)}}}}y()}function M(){C();for(let _ in n){let A=n[_];for(let D in A){let L=A[D];for(let N in L)u(L[N].object),delete L[N];delete A[D]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let D in A){let L=A[D];for(let N in L)u(L[N].object),delete L[N];delete A[D]}delete n[_.id]}function E(_){for(let A in n){let D=n[A];if(D[_.id]===void 0)continue;let L=D[_.id];for(let N in L)u(L[N].object),delete L[N];delete D[_.id]}}function C(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Ib(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==bi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==dr&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Oi&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:M,maxSamples:S}}function Db(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Jn,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let y=s?0:n,x=y*4,b=p.clippingState||null;c.value=b,b=u(m,f,x,d);for(let M=0;M!==x;++M)b[M]=t[M];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,b=d;x!==v;++x,b+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Fb(i){let e=new WeakMap;function t(o,a){return a===bu?o.mapping=co:a===yu&&(o.mapping=lo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bu||a===yu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ju(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ti=class extends Ac{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eo=4,Xd=[.125,.215,.35,.446,.526,.582],ys=20,$l=new ti,jd=new st,Jl=null,Ql=0,eu=0,tu=!1,xs=(1+Math.sqrt(5))/2,$s=1/xs,Yd=[new F(-xs,$s,0),new F(xs,$s,0),new F(-$s,0,xs),new F($s,0,xs),new F(0,xs,-$s),new F(0,xs,$s),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jl,Ql,eu),this._renderer.xr.enabled=tu,e.scissorTest=!1,nc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:xn,format:bi,colorSpace:On,depthBuffer:!1},r=Kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ub(s)),this._blurMaterial=Nb(s,e,t)}return r}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,$l)}_sceneToCubeUV(e,t,n,r){let a=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(jd),u.toneMapping=yi,u.autoClear=!1;let d=new Gt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new Ge(new jn,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(jd),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;nc(r,y*x,p>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===co||e.mapping===lo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;nc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,$l)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yd[(r-s-1)%Yd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ge(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ys-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):ys;g>ys&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ys}`);let p=[],y=0;for(let E=0;E<ys;++E){let C=E/v,w=Math.exp(-C*C/2);p.push(w),E===0?y+=w:E<g&&(y+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let b=this._sizeLods[r],M=3*b*(r>x-eo?r-x+eo:0),S=4*(this._cubeSize-b);nc(t,M,S,3*b,2*b),c.setRenderTarget(t),c.render(h,$l)}};function Ub(i){let e=[],t=[],n=[],r=i,s=i-eo+1+Xd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-eo?c=Xd[o-i+eo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),x=new Float32Array(g*m*d),b=new Float32Array(p*m*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,C=S>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(w,v*m*S),x.set(f,g*m*S);let _=[S,S,S,S,S,S];b.set(_,p*m*S)}let M=new Ft;M.setAttribute("position",new Kt(y,v)),M.setAttribute("uv",new Kt(x,g)),M.setAttribute("faceIndex",new Kt(b,p)),e.push(M),r>eo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kd(i,e,t){let n=new Qt(i,e,t);return n.texture.mapping=Zc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Nb(i,e,t){let n=new Float32Array(ys),r=new F(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$h(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Zd(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function $d(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function $h(){return`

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
	`}function kb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===bu||c===yu,u=c===co||c===lo;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Vr(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Vr(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ob(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Zo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function zb(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let x=0,b=y.length;x<b;x+=3){let M=y[x+0],S=y[x+1],E=y[x+2];f.push(M,S,S,E,E,M)}}else if(m!==void 0){let y=m.array;v=m.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let M=x+0,S=x+1,E=x+2;f.push(M,S,S,E,E,M)}}else return;let g=new(J0(f)?Tc:Sc)(f,1);g.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Bb(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Vb(i,e,t){let n=new WeakMap,r=new Et;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let b=a.attributes.position.count*x,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*M*4*h),E=new Ec(S,b,M,h);E.type=Oi,E.needsUpdate=!0;let C=x*4;for(let _=0;_<h;_++){let A=g[_],D=p[_],L=y[_],N=b*M*4*_;for(let I=0;I<A.count;I++){let k=I*C;d===!0&&(r.fromBufferAttribute(A,I),S[N+k+0]=r.x,S[N+k+1]=r.y,S[N+k+2]=r.z,S[N+k+3]=0),m===!0&&(r.fromBufferAttribute(D,I),S[N+k+4]=r.x,S[N+k+5]=r.y,S[N+k+6]=r.z,S[N+k+7]=0),v===!0&&(r.fromBufferAttribute(L,I),S[N+k+8]=r.x,S[N+k+9]=r.y,S[N+k+10]=r.z,S[N+k+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new Ee(b,M)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Gb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Ms=class extends yn{constructor(e,t,n,r,s,o,a,c,l,u=io){if(u!==io&&u!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===io&&(n=Zi),n===void 0&&u===ho&&(n=uo),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Un,this.minFilter=c!==void 0?c:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},np=new yn,Jd=new Ms(1,1),ip=new Ec,rp=new Zu,sp=new Rc,Qd=[],e0=[],t0=new Float32Array(16),n0=new Float32Array(9),i0=new Float32Array(4);function _o(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Qd[r];if(s===void 0&&(s=new Float32Array(r),Qd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=e0[e];t===void 0&&(t=new Int32Array(e),e0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function Xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function Yb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;i0.set(n),i.uniformMatrix2fv(this.addr,!1,i0),Tn(t,n)}}function Kb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;n0.set(n),i.uniformMatrix3fv(this.addr,!1,n0),Tn(t,n)}}function Zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;t0.set(n),i.uniformMatrix4fv(this.addr,!1,t0),Tn(t,n)}}function $b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function sy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Jd.compareFunction=Qc,s=Jd):s=np,t.setTexture2D(e||s,r)}function oy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||rp,r)}function ay(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||sp,r)}function cy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ip,r)}function ly(i){switch(i){case 5126:return Wb;case 35664:return qb;case 35665:return Xb;case 35666:return jb;case 35674:return Yb;case 35675:return Kb;case 35676:return Zb;case 5124:case 35670:return $b;case 35667:case 35671:return Jb;case 35668:case 35672:return Qb;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(i,e){i.uniform1fv(this.addr,e)}function hy(i,e){let t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function fy(i,e){let t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function dy(i,e){let t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function py(i,e){let t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function my(i,e){let t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gy(i,e){let t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vy(i,e){i.uniform1iv(this.addr,e)}function xy(i,e){i.uniform2iv(this.addr,e)}function by(i,e){i.uniform3iv(this.addr,e)}function yy(i,e){i.uniform4iv(this.addr,e)}function _y(i,e){i.uniform1uiv(this.addr,e)}function wy(i,e){i.uniform2uiv(this.addr,e)}function My(i,e){i.uniform3uiv(this.addr,e)}function Ey(i,e){i.uniform4uiv(this.addr,e)}function Sy(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||np,s[o])}function Ty(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rp,s[o])}function Ay(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||sp,s[o])}function Ry(i,e,t){let n=this.cache,r=e.length,s=el(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ip,s[o])}function Cy(i){switch(i){case 5126:return uy;case 35664:return hy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return vy;case 35667:case 35671:return xy;case 35668:case 35672:return by;case 35669:case 35673:return yy;case 5125:return _y;case 36294:return wy;case 36295:return My;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ly(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cy(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function r0(i,e){i.seq.push(e),i.map[e.id]=e}function Py(i,e,t){let n=i.name,r=n.length;for(nu.lastIndex=0;;){let s=nu.exec(n),o=nu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){r0(t,l===void 0?new Qu(a,i,e):new eh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new th(a),r0(t,h)),t=h}}}var oo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Py(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function s0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Iy=37297,Ly=0;function Dy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var o0=new zt;function Fy(i){Vt._getMatrix(o0,Vt.workingColorSpace,i);let e=`mat3( ${o0.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(i)){case Jc:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function a0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Dy(i.getShaderSource(e),o)}else return r}function Uy(i,e){let t=Fy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ny(i,e){let t;switch(e){case Fh:t="Linear";break;case Uh:t="Reinhard";break;case Nh:t="Cineon";break;case Gi:t="ACESFilmic";break;case kh:t="AgX";break;case Oh:t="Neutral";break;case Qg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new F;function ky(){Vt.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function zy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function By(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function c0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function l0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(Hy,Gy)}var Vy=new Map;function Gy(i,e){let t=It[e];if(t===void 0){let n=Vy.get(e);if(n!==void 0)t=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nh(t)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(i){return i.replace(Wy,qy)}function qy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function h0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Xy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ur&&(e="SHADOWMAP_TYPE_VSM"),e}function jy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case co:case lo:e="ENVMAP_TYPE_CUBE";break;case Zc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===lo&&(e="ENVMAP_MODE_REFRACTION"),e}function Ky(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dh:e="ENVMAP_BLENDING_MULTIPLY";break;case $g:e="ENVMAP_BLENDING_MIX";break;case Jg:e="ENVMAP_BLENDING_ADD";break}return e}function Zy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $y(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Xy(t),l=jy(t),u=Yy(t),h=Ky(t),f=Zy(t),d=Oy(t),m=zy(s),v=r.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($o).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($o).join(`
`),p.length>0&&(p+=`
`)):(g=[h0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[h0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?It.tonemapping_pars_fragment:"",t.toneMapping!==yi?Ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Uy("linearToOutputTexel",t.outputColorSpace),ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=nh(o),o=c0(o,t),o=l0(o,t),a=nh(a),a=c0(a,t),a=l0(a,t),o=u0(o),a=u0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+g+o,b=y+p+a,M=s0(r,r.VERTEX_SHADER,x),S=s0(r,r.FRAGMENT_SHADER,b);r.attachShader(v,M),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(A){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(v).trim(),L=r.getShaderInfoLog(M).trim(),N=r.getShaderInfoLog(S).trim(),I=!0,k=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,M,S);else{let te=a0(r,M,"vertex"),B=a0(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+te+`
`+B)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||N==="")&&(k=!1);k&&(A.diagnostics={runnable:I,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:N,prefix:p}})}r.deleteShader(M),r.deleteShader(S),C=new oo(r,v),w=By(r,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Iy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ly++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=S,this}var Jy=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rh(e),t.set(e,n)),n}},rh=class{constructor(e){this.id=Jy++,this.code=e,this.usedTimes=0}};function Qy(i,e,t,n,r,s,o){let a=new oa,c=new ih,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,_,A,D,L){let N=D.fog,I=L.geometry,k=w.isMeshStandardMaterial?D.environment:null,te=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),B=te&&te.mapping===Zc?te.image.height:null,se=m[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,we=Z!==void 0?Z.length:0,He=0;I.morphAttributes.position!==void 0&&(He=1),I.morphAttributes.normal!==void 0&&(He=2),I.morphAttributes.color!==void 0&&(He=3);let Ye,V,q,de;if(se){let _t=Yi[se];Ye=_t.vertexShader,V=_t.fragmentShader}else Ye=w.vertexShader,V=w.fragmentShader,c.update(w),q=c.getVertexShaderID(w),de=c.getFragmentShaderID(w);let ne=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),z=L.isInstancedMesh===!0,fe=L.isBatchedMesh===!0,Ie=!!w.map,$=!!w.matcap,xe=!!te,U=!!w.aoMap,ke=!!w.lightMap,Le=!!w.bumpMap,le=!!w.normalMap,ae=!!w.displacementMap,ye=!!w.emissiveMap,Se=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,ee=w.clearcoat>0,pe=w.dispersion>0,be=w.iridescence>0,ue=w.sheen>0,nt=w.transmission>0,ze=T&&!!w.anisotropyMap,Ve=ee&&!!w.clearcoatMap,J=ee&&!!w.clearcoatNormalMap,W=ee&&!!w.clearcoatRoughnessMap,oe=be&&!!w.iridescenceMap,Oe=be&&!!w.iridescenceThicknessMap,Q=ue&&!!w.sheenColorMap,Ue=ue&&!!w.sheenRoughnessMap,We=!!w.specularMap,Ke=!!w.specularColorMap,De=!!w.specularIntensityMap,O=nt&&!!w.transmissionMap,Me=nt&&!!w.thicknessMap,re=!!w.gradientMap,he=!!w.alphaMap,Fe=w.alphaTest>0,Ne=!!w.alphaHash,qe=!!w.extensions,vt=yi;w.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Tt={shaderID:se,shaderType:w.type,shaderName:w.name,vertexShader:Ye,fragmentShader:V,defines:w.defines,customVertexShaderID:q,customFragmentShaderID:de,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:fe,batchingColor:fe&&L._colorsTexture!==null,instancing:z,instancingColor:z&&L.instanceColor!==null,instancingMorph:z&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:On,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:$,envMap:xe,envMapMode:xe&&te.mapping,envMapCubeUVHeight:B,aoMap:U,lightMap:ke,bumpMap:Le,normalMap:le,displacementMap:f&&ae,emissiveMap:ye,normalMapObjectSpace:le&&w.normalMapType===iv,normalMapTangentSpace:le&&w.normalMapType===Yh,metalnessMap:Se,roughnessMap:P,anisotropy:T,anisotropyMap:ze,clearcoat:ee,clearcoatMap:Ve,clearcoatNormalMap:J,clearcoatRoughnessMap:W,dispersion:pe,iridescence:be,iridescenceMap:oe,iridescenceThicknessMap:Oe,sheen:ue,sheenColorMap:Q,sheenRoughnessMap:Ue,specularMap:We,specularColorMap:Ke,specularIntensityMap:De,transmission:nt,transmissionMap:O,thicknessMap:Me,gradientMap:re,opaque:w.transparent===!1&&w.blending===no&&w.alphaToCoverage===!1,alphaMap:he,alphaTest:Fe,alphaHash:Ne,combine:w.combine,mapUv:Ie&&v(w.map.channel),aoMapUv:U&&v(w.aoMap.channel),lightMapUv:ke&&v(w.lightMap.channel),bumpMapUv:Le&&v(w.bumpMap.channel),normalMapUv:le&&v(w.normalMap.channel),displacementMapUv:ae&&v(w.displacementMap.channel),emissiveMapUv:ye&&v(w.emissiveMap.channel),metalnessMapUv:Se&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:ze&&v(w.anisotropyMap.channel),clearcoatMapUv:Ve&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:J&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(w.sheenRoughnessMap.channel),specularMapUv:We&&v(w.specularMap.channel),specularColorMapUv:Ke&&v(w.specularColorMap.channel),specularIntensityMapUv:De&&v(w.specularIntensityMap.channel),transmissionMapUv:O&&v(w.transmissionMap.channel),thicknessMapUv:Me&&v(w.thicknessMap.channel),alphaMapUv:he&&v(w.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(le||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ie||he),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:me,skinning:L.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:He,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&Vt.getTransfer(w.map.colorSpace)===Jt,decodeVideoTextureEmissive:ye&&w.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(w.emissiveMap.colorSpace)===Jt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Dt,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&w.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function p(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)_.push(A),_.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(y(_,w),x(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function y(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function x(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function b(w){let _=m[w.type],A;if(_){let D=Yi[_];A=Zh.clone(D.uniforms)}else A=w.uniforms;return A}function M(w,_){let A;for(let D=0,L=u.length;D<L;D++){let N=u[D];if(N.cacheKey===_){A=N,++A.usedTimes;break}}return A===void 0&&(A=new $y(i,_,w,s),u.push(A)),A}function S(w){if(--w.usedTimes===0){let _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function E(w){c.remove(w)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:C}}function e_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function t_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function f0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function d0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||t_),n.length>1&&n.sort(f||f0),r.length>1&&r.sort(f||f0)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function n_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new d0,i.set(n,[o])):r>=s.length?(o=new d0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function i_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new st};break;case"SpotLight":t={position:new F,direction:new F,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function r_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var s_=0;function o_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function a_(i){let e=new i_,t=r_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let r=new F,s=new pt,o=new pt;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,x=0,b=0,M=0,S=0,E=0;l.sort(o_);for(let w=0,_=l.length;w<_;w++){let A=l[w],D=A.color,L=A.intensity,N=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=D.r*L,h+=D.g*L,f+=D.b*L;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],L);E++}else if(A.isDirectionalLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let te=A.shadow,B=t.get(A);B.shadowIntensity=te.intensity,B.shadowBias=te.bias,B.shadowNormalBias=te.normalBias,B.shadowRadius=te.radius,B.shadowMapSize=te.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=A.shadow.matrix,y++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(D).multiplyScalar(L),k.distance=N,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[v]=k;let te=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,te.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[v]=te.matrix,A.castShadow){let B=t.get(A);B.shadowIntensity=te.intensity,B.shadowBias=te.bias,B.shadowNormalBias=te.normalBias,B.shadowRadius=te.radius,B.shadowMapSize=te.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=I,b++}v++}else if(A.isRectAreaLight){let k=e.get(A);k.color.copy(D).multiplyScalar(L),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=k,g++}else if(A.isPointLight){let k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let te=A.shadow,B=t.get(A);B.shadowIntensity=te.intensity,B.shadowBias=te.bias,B.shadowNormalBias=te.normalBias,B.shadowRadius=te.radius,B.shadowMapSize=te.mapSize,B.shadowCameraNear=te.camera.near,B.shadowCameraFar=te.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=A.shadow.matrix,x++}n.point[m]=k,m++}else if(A.isHemisphereLight){let k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(L),k.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==b||C.numSpotMaps!==M||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=b,C.numSpotMaps=M,C.numLightProbes=E,n.version=s_++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let x=l[p];if(x.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),h++}else if(x.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function p0(i){let e=new a_(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function c_(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new p0(i),e.set(r,[a])):s>=o.length?(a=new p0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ca=class extends ei{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends ei{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`;function h_(i,e,t){let n=new aa,r=new Ee,s=new Ee,o=new Et,a=new ca({depthPacking:jh}),c=new sh,l={},u=t.maxTextureSize,h={[qn]:ln,[ln]:qn,[Dt]:Dt},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:l_,fragmentShader:u_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ft;m.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let p=this.type;this.render=function(S,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ki),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==ur&&this.type===ur,N=p===ur&&this.type!==ur;for(let I=0,k=S.length;I<k;I++){let te=S[I],B=te.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let se=B.getFrameExtents();if(r.multiply(se),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,B.mapSize.y=s.y)),B.map===null||L===!0||N===!0){let we=this.type!==ur?{minFilter:Un,magFilter:Un}:{};B.map!==null&&B.map.dispose(),B.map=new Qt(r.x,r.y,we),B.map.texture.name=te.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Z=B.getViewportCount();for(let we=0;we<Z;we++){let He=B.getViewport(we);o.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),D.viewport(o),B.updateMatrices(te,we),n=B.getFrustum(),b(E,C,B.camera,te,this.type)}B.isPointLightShadow!==!0&&this.type===ur&&y(B,C),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,_,A)};function y(S,E){let C=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Qt(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,C,d,v,null)}function x(S,E,C,w){let _=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)_=A;else if(_=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=_.uuid,L=E.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let I=N[L];I===void 0&&(I=_.clone(),N[L]=I,E.addEventListener("dispose",M)),_=I}if(_.visible=E.visible,_.wireframe=E.wireframe,w===ur?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:h[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=C}return _}function b(S,E,C,w,_){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===ur)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let L=e.update(S),N=S.material;if(Array.isArray(N)){let I=L.groups;for(let k=0,te=I.length;k<te;k++){let B=I[k],se=N[B.materialIndex];if(se&&se.visible){let Z=x(S,se,w,_);S.onBeforeShadow(i,S,E,C,L,Z,B),i.renderBufferDirect(C,null,L,Z,S,B),S.onAfterShadow(i,S,E,C,L,Z,B)}}}else if(N.visible){let I=x(S,N,w,_);S.onBeforeShadow(i,S,E,C,L,I,null),i.renderBufferDirect(C,null,L,I,S,null),S.onAfterShadow(i,S,E,C,L,I,null)}}let D=S.children;for(let L=0,N=D.length;L<N;L++)b(D[L],E,C,w,_)}function M(S){S.target.removeEventListener("dispose",M);for(let C in l){let w=l[C],_=S.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var f_={[du]:pu,[ia]:vu,[mu]:xu,[ao]:gu,[pu]:du,[vu]:ia,[xu]:mu,[gu]:ao};function d_(i,e){function t(){let O=!1,Me=new Et,re=null,he=new Et(0,0,0,0);return{setMask:function(Fe){re!==Fe&&!O&&(i.colorMask(Fe,Fe,Fe,Fe),re=Fe)},setLocked:function(Fe){O=Fe},setClear:function(Fe,Ne,qe,vt,Tt){Tt===!0&&(Fe*=vt,Ne*=vt,qe*=vt),Me.set(Fe,Ne,qe,vt),he.equals(Me)===!1&&(i.clearColor(Fe,Ne,qe,vt),he.copy(Me))},reset:function(){O=!1,re=null,he.set(-1,0,0,0)}}}function n(){let O=!1,Me=!1,re=null,he=null,Fe=null;return{setReversed:function(Ne){if(Me!==Ne){let qe=e.get("EXT_clip_control");Me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let vt=Fe;Fe=null,this.setClear(vt)}Me=Ne},getReversed:function(){return Me},setTest:function(Ne){Ne?ne(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(Ne){re!==Ne&&!O&&(i.depthMask(Ne),re=Ne)},setFunc:function(Ne){if(Me&&(Ne=f_[Ne]),he!==Ne){switch(Ne){case du:i.depthFunc(i.NEVER);break;case pu:i.depthFunc(i.ALWAYS);break;case ia:i.depthFunc(i.LESS);break;case ao:i.depthFunc(i.LEQUAL);break;case mu:i.depthFunc(i.EQUAL);break;case gu:i.depthFunc(i.GEQUAL);break;case vu:i.depthFunc(i.GREATER);break;case xu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ne}},setLocked:function(Ne){O=Ne},setClear:function(Ne){Fe!==Ne&&(Me&&(Ne=1-Ne),i.clearDepth(Ne),Fe=Ne)},reset:function(){O=!1,re=null,he=null,Fe=null,Me=!1}}}function r(){let O=!1,Me=null,re=null,he=null,Fe=null,Ne=null,qe=null,vt=null,Tt=null;return{setTest:function(_t){O||(_t?ne(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(_t){Me!==_t&&!O&&(i.stencilMask(_t),Me=_t)},setFunc:function(_t,Pe,xt){(re!==_t||he!==Pe||Fe!==xt)&&(i.stencilFunc(_t,Pe,xt),re=_t,he=Pe,Fe=xt)},setOp:function(_t,Pe,xt){(Ne!==_t||qe!==Pe||vt!==xt)&&(i.stencilOp(_t,Pe,xt),Ne=_t,qe=Pe,vt=xt)},setLocked:function(_t){O=_t},setClear:function(_t){Tt!==_t&&(i.clearStencil(_t),Tt=_t)},reset:function(){O=!1,Me=null,re=null,he=null,Fe=null,Ne=null,qe=null,vt=null,Tt=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,x=null,b=null,M=null,S=null,E=new st(0,0,0),C=0,w=!1,_=null,A=null,D=null,L=null,N=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=te>=1):B.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=te>=2);let se=null,Z={},we=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),Ye=new Et().fromArray(we),V=new Et().fromArray(He);function q(O,Me,re,he){let Fe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(O,Ne),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<re;qe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Me+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ne}let de={};de[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(ao),Le(!1),le(gd),ne(i.CULL_FACE),U(Ki);function ne(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function me(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function z(O,Me){return h[O]!==Me?(i.bindFramebuffer(O,Me),h[O]=Me,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Me),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function fe(O,Me){let re=d,he=!1;if(O){re=f.get(Me),re===void 0&&(re=[],f.set(Me,re));let Fe=O.textures;if(re.length!==Fe.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,qe=Fe.length;Ne<qe;Ne++)re[Ne]=i.COLOR_ATTACHMENT0+Ne;re.length=Fe.length,he=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,he=!0);he&&i.drawBuffers(re)}function Ie(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let $={[bs]:i.FUNC_ADD,[kg]:i.FUNC_SUBTRACT,[Og]:i.FUNC_REVERSE_SUBTRACT};$[zg]=i.MIN,$[Lh]=i.MAX;let xe={[Ps]:i.ZERO,[ni]:i.ONE,[Bg]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[Xg]:i.SRC_ALPHA_SATURATE,[Wg]:i.DST_COLOR,[Vg]:i.DST_ALPHA,[Hg]:i.ONE_MINUS_SRC_COLOR,[li]:i.ONE_MINUS_SRC_ALPHA,[qg]:i.ONE_MINUS_DST_COLOR,[Gg]:i.ONE_MINUS_DST_ALPHA,[jg]:i.CONSTANT_COLOR,[Yg]:i.ONE_MINUS_CONSTANT_COLOR,[Kg]:i.CONSTANT_ALPHA,[Zg]:i.ONE_MINUS_CONSTANT_ALPHA};function U(O,Me,re,he,Fe,Ne,qe,vt,Tt,_t){if(O===Ki){v===!0&&(me(i.BLEND),v=!1);return}if(v===!1&&(ne(i.BLEND),v=!0),O!==Vi){if(O!==g||_t!==w){if((p!==bs||b!==bs)&&(i.blendEquation(i.FUNC_ADD),p=bs,b=bs),_t)switch(O){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,x=null,M=null,S=null,E.set(0,0,0),C=0,g=O,w=_t}return}Fe=Fe||Me,Ne=Ne||re,qe=qe||he,(Me!==p||Fe!==b)&&(i.blendEquationSeparate($[Me],$[Fe]),p=Me,b=Fe),(re!==y||he!==x||Ne!==M||qe!==S)&&(i.blendFuncSeparate(xe[re],xe[he],xe[Ne],xe[qe]),y=re,x=he,M=Ne,S=qe),(vt.equals(E)===!1||Tt!==C)&&(i.blendColor(vt.r,vt.g,vt.b,Tt),E.copy(vt),C=Tt),g=O,w=!1}function ke(O,Me){O.side===Dt?me(i.CULL_FACE):ne(i.CULL_FACE);let re=O.side===ln;Me&&(re=!re),Le(re),O.blending===no&&O.transparent===!1?U(Ki):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let he=O.stencilWrite;a.setTest(he),he&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function le(O){O!==Ug?(ne(i.CULL_FACE),O!==A&&(O===gd?i.cullFace(i.BACK):O===Ng?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),A=O}function ae(O){O!==D&&(k&&i.lineWidth(O),D=O)}function ye(O,Me,re){O?(ne(i.POLYGON_OFFSET_FILL),(L!==Me||N!==re)&&(i.polygonOffset(Me,re),L=Me,N=re)):me(i.POLYGON_OFFSET_FILL)}function Se(O){O?ne(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+I-1),se!==O&&(i.activeTexture(O),se=O)}function T(O,Me,re){re===void 0&&(se===null?re=i.TEXTURE0+I-1:re=se);let he=Z[re];he===void 0&&(he={type:void 0,texture:void 0},Z[re]=he),(he.type!==O||he.texture!==Me)&&(se!==re&&(i.activeTexture(re),se=re),i.bindTexture(O,Me||de[O]),he.type=O,he.texture=Me)}function ee(){let O=Z[se];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function pe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ze(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(O){Ye.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ye.copy(O))}function Ue(O){V.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function We(O,Me){let re=l.get(Me);re===void 0&&(re=new WeakMap,l.set(Me,re));let he=re.get(O);he===void 0&&(he=i.getUniformBlockIndex(Me,O.name),re.set(O,he))}function Ke(O,Me){let he=l.get(Me).get(O);c.get(Me)!==he&&(i.uniformBlockBinding(Me,he,O.__bindingPointIndex),c.set(Me,he))}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,Z={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,x=null,b=null,M=null,S=null,E=new st(0,0,0),C=0,w=!1,_=null,A=null,D=null,L=null,N=null,Ye.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:me,bindFramebuffer:z,drawBuffers:fe,useProgram:Ie,setBlending:U,setMaterial:ke,setFlipSided:Le,setCullFace:le,setLineWidth:ae,setPolygonOffset:ye,setScissorTest:Se,activeTexture:P,bindTexture:T,unbindTexture:ee,compressedTexImage2D:pe,compressedTexImage3D:be,texImage2D:oe,texImage3D:Oe,updateUBOMapping:We,uniformBlockBinding:Ke,texStorage2D:J,texStorage3D:W,texSubImage2D:ue,texSubImage3D:nt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ve,scissor:Q,viewport:Ue,reset:De}}function m0(i,e,t,n){let r=p_(n);switch(t){case q0:return i*e;case j0:return i*e;case Y0:return i*e*2;case Gh:return i*e/r.components*r.byteLength;case Wh:return i*e/r.components*r.byteLength;case K0:return i*e*2/r.components*r.byteLength;case qh:return i*e*2/r.components*r.byteLength;case X0:return i*e*3/r.components*r.byteLength;case bi:return i*e*4/r.components*r.byteLength;case Xh:return i*e*4/r.components*r.byteLength;case vc:case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bc:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wu:case Eu:return Math.max(i,16)*Math.max(e,8)/4;case _u:case Mu:return Math.max(i,8)*Math.max(e,8)/2;case Su:case Tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Du:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _c:case Vu:case Gu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Z0:case Wu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qu:case Xu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p_(i){switch(i){case dr:case V0:return{byteLength:1,components:1};case ra:case G0:case xn:return{byteLength:2,components:1};case Hh:case Vh:return{byteLength:2,components:4};case Zi:case Bh:case Oi:return{byteLength:4,components:1};case W0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function m_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):sa("canvas")}function v(P,T,ee){let pe=1,be=Se(P);if((be.width>ee||be.height>ee)&&(pe=ee/Math.max(be.width,be.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ue=Math.floor(pe*be.width),nt=Math.floor(pe*be.height);h===void 0&&(h=m(ue,nt));let ze=T?m(ue,nt):h;return ze.width=ue,ze.height=nt,ze.getContext("2d").drawImage(P,0,0,ue,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ue+"x"+nt+")."),ze}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,ee,pe,be=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ue=T;if(T===i.RED&&(ee===i.FLOAT&&(ue=i.R32F),ee===i.HALF_FLOAT&&(ue=i.R16F),ee===i.UNSIGNED_BYTE&&(ue=i.R8)),T===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.R8UI),ee===i.UNSIGNED_SHORT&&(ue=i.R16UI),ee===i.UNSIGNED_INT&&(ue=i.R32UI),ee===i.BYTE&&(ue=i.R8I),ee===i.SHORT&&(ue=i.R16I),ee===i.INT&&(ue=i.R32I)),T===i.RG&&(ee===i.FLOAT&&(ue=i.RG32F),ee===i.HALF_FLOAT&&(ue=i.RG16F),ee===i.UNSIGNED_BYTE&&(ue=i.RG8)),T===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RG16UI),ee===i.UNSIGNED_INT&&(ue=i.RG32UI),ee===i.BYTE&&(ue=i.RG8I),ee===i.SHORT&&(ue=i.RG16I),ee===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),ee===i.UNSIGNED_INT&&(ue=i.RGB32UI),ee===i.BYTE&&(ue=i.RGB8I),ee===i.SHORT&&(ue=i.RGB16I),ee===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ue=i.RGBA32UI),ee===i.BYTE&&(ue=i.RGBA8I),ee===i.SHORT&&(ue=i.RGBA16I),ee===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),T===i.RGBA){let nt=be?Jc:Vt.getTransfer(pe);ee===i.FLOAT&&(ue=i.RGBA32F),ee===i.HALF_FLOAT&&(ue=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ue=nt===Jt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function b(P,T){let ee;return P?T===null||T===Zi||T===uo?ee=i.DEPTH24_STENCIL8:T===Oi?ee=i.DEPTH32F_STENCIL8:T===ra&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===uo?ee=i.DEPTH_COMPONENT24:T===Oi?ee=i.DEPTH_COMPONENT32F:T===ra&&(ee=i.DEPTH_COMPONENT16),ee}function M(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&u.delete(T)}function E(P){let T=P.target;T.removeEventListener("dispose",E),_(T)}function C(P){let T=n.get(P);if(T.__webglInit===void 0)return;let ee=P.source,pe=f.get(ee);if(pe){let be=pe[T.__cacheKey];be.usedTimes--,be.usedTimes===0&&w(P),Object.keys(pe).length===0&&f.delete(ee)}n.remove(P)}function w(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let ee=P.source,pe=f.get(ee);delete pe[T.__cacheKey],o.memory.textures--}function _(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let be=0;be<T.__webglFramebuffer[pe].length;be++)i.deleteFramebuffer(T.__webglFramebuffer[pe][be]);else i.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[pe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ee=P.textures;for(let pe=0,be=ee.length;pe<be;pe++){let ue=n.get(ee[pe]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(ee[pe])}n.remove(P)}let A=0;function D(){A=0}function L(){let P=A;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),A+=1,P}function N(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function I(P,T){let ee=n.get(P);if(P.isVideoTexture&&ae(P),P.isRenderTargetTexture===!1&&P.version>0&&ee.__version!==P.version){let pe=P.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(ee,P,T);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+T)}function k(P,T){let ee=n.get(P);if(P.version>0&&ee.__version!==P.version){V(ee,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+T)}function te(P,T){let ee=n.get(P);if(P.version>0&&ee.__version!==P.version){V(ee,P,T);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+T)}function B(P,T){let ee=n.get(P);if(P.version>0&&ee.__version!==P.version){q(ee,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+T)}let se={[Xn]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[_s]:i.MIRRORED_REPEAT},Z={[Un]:i.NEAREST,[zh]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},we={[rv]:i.NEVER,[uv]:i.ALWAYS,[sv]:i.LESS,[Qc]:i.LEQUAL,[ov]:i.EQUAL,[lv]:i.GEQUAL,[av]:i.GREATER,[cv]:i.NOTEQUAL};function He(P,T){if(T.type===Oi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===Jo||T.magFilter===Qs||T.magFilter===mn||T.minFilter===vn||T.minFilter===Jo||T.minFilter===Qs||T.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,se[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,se[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,se[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Z[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,we[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Un||T.minFilter!==Qs&&T.minFilter!==mn||T.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ye(P,T){let ee=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let pe=T.source,be=f.get(pe);be===void 0&&(be={},f.set(pe,be));let ue=N(T);if(ue!==P.__cacheKey){be[ue]===void 0&&(be[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),be[ue].usedTimes++;let nt=be[P.__cacheKey];nt!==void 0&&(be[P.__cacheKey].usedTimes--,nt.usedTimes===0&&w(T)),P.__cacheKey=ue,P.__webglTexture=be[ue].texture}return ee}function V(P,T,ee){let pe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=i.TEXTURE_3D);let be=Ye(P,T),ue=T.source;t.bindTexture(pe,P.__webglTexture,i.TEXTURE0+ee);let nt=n.get(ue);if(ue.version!==nt.__version||be===!0){t.activeTexture(i.TEXTURE0+ee);let ze=Vt.getPrimaries(Vt.workingColorSpace),Ve=T.colorSpace===kr?null:Vt.getPrimaries(T.colorSpace),J=T.colorSpace===kr||ze===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let W=v(T.image,!1,r.maxTextureSize);W=ye(T,W);let oe=s.convert(T.format,T.colorSpace),Oe=s.convert(T.type),Q=x(T.internalFormat,oe,Oe,T.colorSpace,T.isVideoTexture);He(pe,T);let Ue,We=T.mipmaps,Ke=T.isVideoTexture!==!0,De=nt.__version===void 0||be===!0,O=ue.dataReady,Me=M(T,W);if(T.isDepthTexture)Q=b(T.format===ho,T.type),De&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,Q,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,Q,W.width,W.height,0,oe,Oe,null));else if(T.isDataTexture)if(We.length>0){Ke&&De&&t.texStorage2D(i.TEXTURE_2D,Me,Q,We[0].width,We[0].height);for(let re=0,he=We.length;re<he;re++)Ue=We[re],Ke?O&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ue.width,Ue.height,oe,Oe,Ue.data):t.texImage2D(i.TEXTURE_2D,re,Q,Ue.width,Ue.height,0,oe,Oe,Ue.data);T.generateMipmaps=!1}else Ke?(De&&t.texStorage2D(i.TEXTURE_2D,Me,Q,W.width,W.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W.width,W.height,oe,Oe,W.data)):t.texImage2D(i.TEXTURE_2D,0,Q,W.width,W.height,0,oe,Oe,W.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ke&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Q,We[0].width,We[0].height,W.depth);for(let re=0,he=We.length;re<he;re++)if(Ue=We[re],T.format!==bi)if(oe!==null)if(Ke){if(O)if(T.layerUpdates.size>0){let Fe=m0(Ue.width,Ue.height,T.format,T.type);for(let Ne of T.layerUpdates){let qe=Ue.data.subarray(Ne*Fe/Ue.data.BYTES_PER_ELEMENT,(Ne+1)*Fe/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ne,Ue.width,Ue.height,1,oe,qe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ue.width,Ue.height,W.depth,oe,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Q,Ue.width,Ue.height,W.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ue.width,Ue.height,W.depth,oe,Oe,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Q,Ue.width,Ue.height,W.depth,0,oe,Oe,Ue.data)}else{Ke&&De&&t.texStorage2D(i.TEXTURE_2D,Me,Q,We[0].width,We[0].height);for(let re=0,he=We.length;re<he;re++)Ue=We[re],T.format!==bi?oe!==null?Ke?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Ue.width,Ue.height,oe,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Q,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?O&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ue.width,Ue.height,oe,Oe,Ue.data):t.texImage2D(i.TEXTURE_2D,re,Q,Ue.width,Ue.height,0,oe,Oe,Ue.data)}else if(T.isDataArrayTexture)if(Ke){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Q,W.width,W.height,W.depth),O)if(T.layerUpdates.size>0){let re=m0(W.width,W.height,T.format,T.type);for(let he of T.layerUpdates){let Fe=W.data.subarray(he*re/W.data.BYTES_PER_ELEMENT,(he+1)*re/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,W.width,W.height,1,oe,Oe,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,oe,Oe,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,W.width,W.height,W.depth,0,oe,Oe,W.data);else if(T.isData3DTexture)Ke?(De&&t.texStorage3D(i.TEXTURE_3D,Me,Q,W.width,W.height,W.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,oe,Oe,W.data)):t.texImage3D(i.TEXTURE_3D,0,Q,W.width,W.height,W.depth,0,oe,Oe,W.data);else if(T.isFramebufferTexture){if(De)if(Ke)t.texStorage2D(i.TEXTURE_2D,Me,Q,W.width,W.height);else{let re=W.width,he=W.height;for(let Fe=0;Fe<Me;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Q,re,he,0,oe,Oe,null),re>>=1,he>>=1}}else if(We.length>0){if(Ke&&De){let re=Se(We[0]);t.texStorage2D(i.TEXTURE_2D,Me,Q,re.width,re.height)}for(let re=0,he=We.length;re<he;re++)Ue=We[re],Ke?O&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,oe,Oe,Ue):t.texImage2D(i.TEXTURE_2D,re,Q,oe,Oe,Ue);T.generateMipmaps=!1}else if(Ke){if(De){let re=Se(W);t.texStorage2D(i.TEXTURE_2D,Me,Q,re.width,re.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Oe,W)}else t.texImage2D(i.TEXTURE_2D,0,Q,oe,Oe,W);g(T)&&p(pe),nt.__version=ue.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function q(P,T,ee){if(T.image.length!==6)return;let pe=Ye(P,T),be=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+ee);let ue=n.get(be);if(be.version!==ue.__version||pe===!0){t.activeTexture(i.TEXTURE0+ee);let nt=Vt.getPrimaries(Vt.workingColorSpace),ze=T.colorSpace===kr?null:Vt.getPrimaries(T.colorSpace),Ve=T.colorSpace===kr||nt===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let J=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let he=0;he<6;he++)!J&&!W?oe[he]=v(T.image[he],!0,r.maxCubemapSize):oe[he]=W?T.image[he].image:T.image[he],oe[he]=ye(T,oe[he]);let Oe=oe[0],Q=s.convert(T.format,T.colorSpace),Ue=s.convert(T.type),We=x(T.internalFormat,Q,Ue,T.colorSpace),Ke=T.isVideoTexture!==!0,De=ue.__version===void 0||pe===!0,O=be.dataReady,Me=M(T,Oe);He(i.TEXTURE_CUBE_MAP,T);let re;if(J){Ke&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,We,Oe.width,Oe.height);for(let he=0;he<6;he++){re=oe[he].mipmaps;for(let Fe=0;Fe<re.length;Fe++){let Ne=re[Fe];T.format!==bi?Q!==null?Ke?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,0,0,Ne.width,Ne.height,Q,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,We,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,0,0,Ne.width,Ne.height,Q,Ue,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,We,Ne.width,Ne.height,0,Q,Ue,Ne.data)}}}else{if(re=T.mipmaps,Ke&&De){re.length>0&&Me++;let he=Se(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,We,he.width,he.height)}for(let he=0;he<6;he++)if(W){Ke?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,oe[he].width,oe[he].height,Q,Ue,oe[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,We,oe[he].width,oe[he].height,0,Q,Ue,oe[he].data);for(let Fe=0;Fe<re.length;Fe++){let qe=re[Fe].image[he].image;Ke?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,0,0,qe.width,qe.height,Q,Ue,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,We,qe.width,qe.height,0,Q,Ue,qe.data)}}else{Ke?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Q,Ue,oe[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,We,Q,Ue,oe[he]);for(let Fe=0;Fe<re.length;Fe++){let Ne=re[Fe];Ke?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,0,0,Q,Ue,Ne.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,We,Q,Ue,Ne.image[he])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),ue.__version=be.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function de(P,T,ee,pe,be,ue){let nt=s.convert(ee.format,ee.colorSpace),ze=s.convert(ee.type),Ve=x(ee.internalFormat,nt,ze,ee.colorSpace),J=n.get(T),W=n.get(ee);if(W.__renderTarget=T,!J.__hasExternalTextures){let oe=Math.max(1,T.width>>ue),Oe=Math.max(1,T.height>>ue);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,ue,Ve,oe,Oe,T.depth,0,nt,ze,null):t.texImage2D(be,ue,Ve,oe,Oe,0,nt,ze,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),le(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,be,W.__webglTexture,0,Le(T)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,be,W.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(P,T,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let pe=T.depthTexture,be=pe&&pe.isDepthTexture?pe.type:null,ue=b(T.stencilBuffer,be),nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=Le(T);le(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,ue,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ue,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ue,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,P)}else{let pe=T.textures;for(let be=0;be<pe.length;be++){let ue=pe[be],nt=s.convert(ue.format,ue.colorSpace),ze=s.convert(ue.type),Ve=x(ue.internalFormat,nt,ze,ue.colorSpace),J=Le(T);ee&&le(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,Ve,T.width,T.height):le(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,Ve,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(T.depthTexture);pe.__renderTarget=T,(!pe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),I(T.depthTexture,0);let be=pe.__webglTexture,ue=Le(T);if(T.depthTexture.format===io)le(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,be,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,be,0);else if(T.depthTexture.format===ho)le(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,be,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,be,0);else throw new Error("Unknown depthTexture format")}function z(P){let T=n.get(P),ee=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let pe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){let be=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",be)};pe.addEventListener("dispose",be),T.__depthDisposeCallback=be}T.__boundDepthTexture=pe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");me(T.__webglFramebuffer,P)}else if(ee){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=i.createRenderbuffer(),ne(T.__webglDepthbuffer[pe],P,!1);else{let be=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ne(T.__webglDepthbuffer,P,!1);else{let pe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,T,ee){let pe=n.get(P);T!==void 0&&de(pe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&z(P)}function Ie(P){let T=P.texture,ee=n.get(P),pe=n.get(T);P.addEventListener("dispose",E);let be=P.textures,ue=P.isWebGLCubeRenderTarget===!0,nt=be.length>1;if(nt||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=T.version,o.memory.textures++),ue){ee.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer[ze]=[];for(let Ve=0;Ve<T.mipmaps.length;Ve++)ee.__webglFramebuffer[ze][Ve]=i.createFramebuffer()}else ee.__webglFramebuffer[ze]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ze=0;ze<T.mipmaps.length;ze++)ee.__webglFramebuffer[ze]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(nt)for(let ze=0,Ve=be.length;ze<Ve;ze++){let J=n.get(be[ze]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&le(P)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ze=0;ze<be.length;ze++){let Ve=be[ze];ee.__webglColorRenderbuffer[ze]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ze]);let J=s.convert(Ve.format,Ve.colorSpace),W=s.convert(Ve.type),oe=x(Ve.internalFormat,J,W,Ve.colorSpace,P.isXRRenderTarget===!0),Oe=Le(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,oe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ze])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(ee.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),He(i.TEXTURE_CUBE_MAP,T);for(let ze=0;ze<6;ze++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ve=0;Ve<T.mipmaps.length;Ve++)de(ee.__webglFramebuffer[ze][Ve],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ve);else de(ee.__webglFramebuffer[ze],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(nt){for(let ze=0,Ve=be.length;ze<Ve;ze++){let J=be[ze],W=n.get(J);t.bindTexture(i.TEXTURE_2D,W.__webglTexture),He(i.TEXTURE_2D,J),de(ee.__webglFramebuffer,P,J,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,0),g(J)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ze=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ze=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ze,pe.__webglTexture),He(ze,T),T.mipmaps&&T.mipmaps.length>0)for(let Ve=0;Ve<T.mipmaps.length;Ve++)de(ee.__webglFramebuffer[Ve],P,T,i.COLOR_ATTACHMENT0,ze,Ve);else de(ee.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ze,0);g(T)&&p(ze),t.unbindTexture()}P.depthBuffer&&z(P)}function $(P){let T=P.textures;for(let ee=0,pe=T.length;ee<pe;ee++){let be=T[ee];if(g(be)){let ue=y(P),nt=n.get(be).__webglTexture;t.bindTexture(ue,nt),p(ue),t.unbindTexture()}}}let xe=[],U=[];function ke(P){if(P.samples>0){if(le(P)===!1){let T=P.textures,ee=P.width,pe=P.height,be=i.COLOR_BUFFER_BIT,ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=n.get(P),ze=T.length>1;if(ze)for(let Ve=0;Ve<T.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let Ve=0;Ve<T.length;Ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),ze){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,nt.__webglColorRenderbuffer[Ve]);let J=n.get(T[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,be,i.NEAREST),c===!0&&(xe.length=0,U.length=0,xe.push(i.COLOR_ATTACHMENT0+Ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(xe.push(ue),U.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ze)for(let Ve=0;Ve<T.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,nt.__webglColorRenderbuffer[Ve]);let J=n.get(T[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,J,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Le(P){return Math.min(r.maxSamples,P.samples)}function le(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ae(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ye(P,T){let ee=P.colorSpace,pe=P.format,be=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ee!==On&&ee!==kr&&(Vt.getTransfer(ee)===Jt?(pe!==bi||be!==dr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),T}function Se(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=I,this.setTexture2DArray=k,this.setTexture3D=te,this.setTextureCube=B,this.rebindTextures=fe,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=de,this.useMultisampledRTT=le}function g_(i,e){function t(n,r=kr){let s,o=Vt.getTransfer(r);if(n===dr)return i.UNSIGNED_BYTE;if(n===Hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===W0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===V0)return i.BYTE;if(n===G0)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===Bh)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Oi)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===q0)return i.ALPHA;if(n===X0)return i.RGB;if(n===bi)return i.RGBA;if(n===j0)return i.LUMINANCE;if(n===Y0)return i.LUMINANCE_ALPHA;if(n===io)return i.DEPTH_COMPONENT;if(n===ho)return i.DEPTH_STENCIL;if(n===Gh)return i.RED;if(n===Wh)return i.RED_INTEGER;if(n===K0)return i.RG;if(n===qh)return i.RG_INTEGER;if(n===Xh)return i.RGBA_INTEGER;if(n===vc||n===xc||n===bc||n===yc)if(o===Jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===vc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===vc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_u||n===wu||n===Mu||n===Eu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_u)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Su||n===Tu||n===Au)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Su||n===Tu)return o===Jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Au)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Fu||n===Uu||n===Nu||n===ku||n===Ou||n===zu||n===Bu||n===Hu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ru)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Iu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Du)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ku)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ou)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hu)return o===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===Vu||n===Gu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_c)return o===Jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Z0||n===Wu||n===qu||n===Xu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Wu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===uo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var oh=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new yn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:x_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Hr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=new ah,g=t.getContextAttributes(),p=null,y=null,x=[],b=[],M=new Ee,S=null,E=new Zt;E.viewport=new Et;let C=new Zt;C.viewport=new Et;let w=[E,C],_=new oh,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=x[V];return q===void 0&&(q=new ea,x[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=x[V];return q===void 0&&(q=new ea,x[V]=q),q.getGripSpace()},this.getHand=function(V){let q=x[V];return q===void 0&&(q=new ea,x[V]=q),q.getHandSpace()};function L(V){let q=b.indexOf(V.inputSource);if(q===-1)return;let de=x[q];de!==void 0&&(de.update(V.inputSource,V.frame,l||o),de.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",I);for(let V=0;V<x.length;V++){let q=b[V];q!==null&&(b[V]=null,x[V].disconnect(q))}A=null,D=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,r=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",N),r.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0){let q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,q),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Qt(d.framebufferWidth,d.framebufferHeight,{format:bi,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let q=null,de=null,ne=null;g.depth&&(ne=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=g.stencil?ho:io,de=g.stencil?uo:Zi);let me={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(me),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Qt(f.textureWidth,f.textureHeight,{format:bi,type:dr,depthTexture:new Ms(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ye.setContext(r),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(V){for(let q=0;q<V.removed.length;q++){let de=V.removed[q],ne=b.indexOf(de);ne>=0&&(b[ne]=null,x[ne].disconnect(de))}for(let q=0;q<V.added.length;q++){let de=V.added[q],ne=b.indexOf(de);if(ne===-1){for(let z=0;z<x.length;z++)if(z>=b.length){b.push(de),ne=z;break}else if(b[z]===null){b[z]=de,ne=z;break}if(ne===-1)break}let me=x[ne];me&&me.connect(de)}}let k=new F,te=new F;function B(V,q,de){k.setFromMatrixPosition(q.matrixWorld),te.setFromMatrixPosition(de.matrixWorld);let ne=k.distanceTo(te),me=q.projectionMatrix.elements,z=de.projectionMatrix.elements,fe=me[14]/(me[10]-1),Ie=me[14]/(me[10]+1),$=(me[9]+1)/me[5],xe=(me[9]-1)/me[5],U=(me[8]-1)/me[0],ke=(z[8]+1)/z[0],Le=fe*U,le=fe*ke,ae=ne/(-U+ke),ye=ae*-U;if(q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ye),V.translateZ(ae),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),me[10]===-1)V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Se=fe+ae,P=Ie+ae,T=Le-ye,ee=le+(ne-ye),pe=$*Ie/P*Se,be=xe*Ie/P*Se;V.projectionMatrix.makePerspective(T,ee,pe,be,Se,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function se(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let q=V.near,de=V.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(de=v.depthFar)),_.near=C.near=E.near=q,_.far=C.far=E.far=de,(A!==_.near||D!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,D=_.far),E.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,_.layers.mask=E.layers.mask|C.layers.mask;let ne=V.parent,me=_.cameras;se(_,ne);for(let z=0;z<me.length;z++)se(me[z],ne);me.length===2?B(_,E,C):_.projectionMatrix.copy(E.projectionMatrix),Z(V,_,ne)};function Z(V,q,de){de===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=mo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let we=null;function He(V,q){if(u=q.getViewerPose(l||o),m=q,u!==null){let de=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ne=!1;de.length!==_.cameras.length&&(_.cameras.length=0,ne=!0);for(let z=0;z<de.length;z++){let fe=de[z],Ie=null;if(d!==null)Ie=d.getViewport(fe);else{let xe=h.getViewSubImage(f,fe);Ie=xe.viewport,z===0&&(e.setRenderTargetTextures(y,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(y))}let $=w[z];$===void 0&&($=new Zt,$.layers.enable(z),$.viewport=new Et,w[z]=$),$.matrix.fromArray(fe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(fe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),z===0&&(_.matrix.copy($.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ne===!0&&_.cameras.push($)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")){let z=h.getDepthInformation(de[0]);z&&z.isValid&&z.texture&&v.init(e,z,r.renderState)}}for(let de=0;de<x.length;de++){let ne=b[de],me=x[de];ne!==null&&me!==void 0&&me.update(ne,q,l||o)}we&&we(V,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let Ye=new tp;Ye.setAnimationLoop(He),this.setAnimationLoop=function(V){we=V},this.dispose=function(){}}},vs=new zi,y_=new pt;function __(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ep(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),x=y.envMap,b=y.envMapRotation;x&&(g.envMap.value=x,vs.copy(b),vs.x*=-1,vs.y*=-1,vs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(vs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function w_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function l(y,x){let b=r[y.id];b===void 0&&(m(y),b=u(y),r[y.id]=b,y.addEventListener("dispose",g));let M=x.program;n.updateUBOMapping(y,M);let S=e.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function u(y){let x=h();y.__bindingPointIndex=x;let b=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=r[y.id],b=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,E=b.length;S<E;S++){let C=Array.isArray(b[S])?b[S]:[b[S]];for(let w=0,_=C.length;w<_;w++){let A=C[w];if(d(A,S,w,M)===!0){let D=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],N=0;for(let I=0;I<L.length;I++){let k=L[I],te=v(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+N,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,N),N+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,b,M){let S=y.value,E=x+"_"+b;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{let C=M[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(y){let x=y.uniforms,b=0,M=16;for(let E=0,C=x.length;E<C;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,A=w.length;_<A;_++){let D=w[_],L=Array.isArray(D.value)?D.value:[D.value];for(let N=0,I=L.length;N<I;N++){let k=L[N],te=v(k),B=b%M,se=B%te.boundary,Z=B+se;b+=se,Z!==0&&M-Z<te.storage&&(b+=M-Z),D.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=te.storage}}}let S=b%M;return S>0&&(b+=M-S),y.__size=b,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var wi=class{constructor(e={}){let{canvas:t=Av(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this.toneMapping=yi,this.toneMappingExposure=1;let b=this,M=!1,S=0,E=0,C=null,w=-1,_=null,A=new Et,D=new Et,L=null,N=new st(0),I=0,k=t.width,te=t.height,B=1,se=null,Z=null,we=new Et(0,0,k,te),He=new Et(0,0,k,te),Ye=!1,V=new aa,q=!1,de=!1,ne=new pt,me=new pt,z=new F,fe=new Et,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function xe(){return C===null?B:1}let U=n;function ke(R,j){return t.getContext(R,j)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),U===null){let j="webgl2";if(U=ke(j,R),U===null)throw ke(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Le,le,ae,ye,Se,P,T,ee,pe,be,ue,nt,ze,Ve,J,W,oe,Oe,Q,Ue,We,Ke,De,O;function Me(){Le=new Ob(U),Le.init(),Ke=new g_(U,Le),le=new Lb(U,Le,e,Ke),ae=new d_(U,Le),le.reverseDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),ye=new Hb(U),Se=new e_,P=new m_(U,Le,ae,Se,le,Ke,ye),T=new Fb(b),ee=new kb(b),pe=new Yv(U),De=new Pb(U,pe),be=new zb(U,pe,ye,De),ue=new Gb(U,be,pe,ye),Q=new Vb(U,le,P),W=new Db(Se),nt=new Qy(b,T,ee,Le,le,De,W),ze=new __(b,Se),Ve=new n_,J=new c_(Le),Oe=new Cb(b,T,ee,ae,ue,d,c),oe=new h_(b,ue,le),O=new w_(U,ye,le,ae),Ue=new Ib(U,Le,ye),We=new Bb(U,Le,ye),ye.programs=nt.programs,b.capabilities=le,b.extensions=Le,b.properties=Se,b.renderLists=Ve,b.shadowMap=oe,b.state=ae,b.info=ye}Me();let re=new ch(b,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=Le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(k,te,!1))},this.getSize=function(R){return R.set(k,te)},this.setSize=function(R,j,X=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,te=j,t.width=Math.floor(R*B),t.height=Math.floor(j*B),X===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(k*B,te*B).floor()},this.setDrawingBufferSize=function(R,j,X){k=R,te=j,B=X,t.width=Math.floor(R*X),t.height=Math.floor(j*X),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(we)},this.setViewport=function(R,j,X,ie){R.isVector4?we.set(R.x,R.y,R.z,R.w):we.set(R,j,X,ie),ae.viewport(A.copy(we).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(He)},this.setScissor=function(R,j,X,ie){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,j,X,ie),ae.scissor(D.copy(He).multiplyScalar(B).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(R){ae.setScissorTest(Ye=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(R=!0,j=!0,X=!0){let ie=0;if(R){let K=!1;if(C!==null){let Re=C.texture.format;K=Re===Xh||Re===qh||Re===Wh}if(K){let Re=C.texture.type,Be=Re===dr||Re===Zi||Re===ra||Re===uo||Re===Hh||Re===Vh,at=Oe.getClearColor(),ot=Oe.getClearAlpha(),ft=at.r,Mt=at.g,Y=at.b;Be?(m[0]=ft,m[1]=Mt,m[2]=Y,m[3]=ot,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=ft,v[1]=Mt,v[2]=Y,v[3]=ot,U.clearBufferiv(U.COLOR,0,v))}else ie|=U.COLOR_BUFFER_BIT}j&&(ie|=U.DEPTH_BUFFER_BIT),X&&(ie|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ve.dispose(),J.dispose(),Se.dispose(),T.dispose(),ee.dispose(),ue.dispose(),De.dispose(),O.dispose(),nt.dispose(),re.dispose(),re.removeEventListener("sessionstart",G),re.removeEventListener("sessionend",ge),H.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=ye.autoReset,j=oe.enabled,X=oe.autoUpdate,ie=oe.needsUpdate,K=oe.type;Me(),ye.autoReset=R,oe.enabled=j,oe.autoUpdate=X,oe.needsUpdate=ie,oe.type=K}function Ne(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function qe(R){let j=R.target;j.removeEventListener("dispose",qe),vt(j)}function vt(R){Tt(R),Se.remove(R)}function Tt(R){let j=Se.get(R).programs;j!==void 0&&(j.forEach(function(X){nt.releaseProgram(X)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,X,ie,K,Re){j===null&&(j=Ie);let Be=K.isMesh&&K.matrixWorld.determinant()<0,at=bt(R,j,X,ie,K);ae.setMaterial(ie,Be);let ot=X.index,ft=1;if(ie.wireframe===!0){if(ot=be.getWireframeAttribute(X),ot===void 0)return;ft=2}let Mt=X.drawRange,Y=X.attributes.position,_e=Mt.start*ft,Ze=(Mt.start+Mt.count)*ft;Re!==null&&(_e=Math.max(_e,Re.start*ft),Ze=Math.min(Ze,(Re.start+Re.count)*ft)),ot!==null?(_e=Math.max(_e,0),Ze=Math.min(Ze,ot.count)):Y!=null&&(_e=Math.max(_e,0),Ze=Math.min(Ze,Y.count));let je=Ze-_e;if(je<0||je===1/0)return;De.setup(K,ie,at,X,ot);let yt,lt=Ue;if(ot!==null&&(yt=pe.get(ot),lt=We,lt.setIndex(yt)),K.isMesh)ie.wireframe===!0?(ae.setLineWidth(ie.wireframeLinewidth*xe()),lt.setMode(U.LINES)):lt.setMode(U.TRIANGLES);else if(K.isLine){let $e=ie.linewidth;$e===void 0&&($e=1),ae.setLineWidth($e*xe()),K.isLineSegments?lt.setMode(U.LINES):K.isLineLoop?lt.setMode(U.LINE_LOOP):lt.setMode(U.LINE_STRIP)}else K.isPoints?lt.setMode(U.POINTS):K.isSprite&&lt.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)lt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))lt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let $e=K._multiDrawStarts,Wt=K._multiDrawCounts,mt=K._multiDrawCount,ut=ot?pe.get(ot).bytesPerElement:1,Yt=Se.get(ie).currentProgram.getUniforms();for(let hn=0;hn<mt;hn++)Yt.setValue(U,"_gl_DrawID",hn),lt.render($e[hn]/ut,Wt[hn])}else if(K.isInstancedMesh)lt.renderInstances(_e,je,K.count);else if(X.isInstancedBufferGeometry){let $e=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Wt=Math.min(X.instanceCount,$e);lt.renderInstances(_e,je,Wt)}else lt.render(_e,je)};function _t(R,j,X){R.transparent===!0&&R.side===Dt&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,et(R,j,X),R.side=qn,R.needsUpdate=!0,et(R,j,X),R.side=Dt):et(R,j,X)}this.compile=function(R,j,X=null){X===null&&(X=R),p=J.get(X),p.init(j),x.push(p),X.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),R!==X&&R.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ie=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Re=K.material;if(Re)if(Array.isArray(Re))for(let Be=0;Be<Re.length;Be++){let at=Re[Be];_t(at,X,K),ie.add(at)}else _t(Re,X,K),ie.add(Re)}),x.pop(),p=null,ie},this.compileAsync=function(R,j,X=null){let ie=this.compile(R,j,X);return new Promise(K=>{function Re(){if(ie.forEach(function(Be){Se.get(Be).currentProgram.isReady()&&ie.delete(Be)}),ie.size===0){K(R);return}setTimeout(Re,10)}Le.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Pe=null;function xt(R){Pe&&Pe(R)}function G(){H.stop()}function ge(){H.start()}let H=new tp;H.setAnimationLoop(xt),typeof self<"u"&&H.setContext(self),this.setAnimationLoop=function(R){Pe=R,re.setAnimationLoop(R),R===null?H.stop():H.start()},re.addEventListener("sessionstart",G),re.addEventListener("sessionend",ge),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(j),j=re.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,j,C),p=J.get(R,x.length),p.init(j),x.push(p),me.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V.setFromProjectionMatrix(me),de=this.localClippingEnabled,q=W.init(this.clippingPlanes,de),g=Ve.get(R,y.length),g.init(),y.push(g),re.enabled===!0&&re.isPresenting===!0){let Re=b.xr.getDepthSensingMesh();Re!==null&&ce(Re,j,-1/0,b.sortObjects)}ce(R,j,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(se,Z),$=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,$&&Oe.addToRenderList(g,R),this.info.render.frame++,q===!0&&W.beginShadows();let X=p.state.shadowsArray;oe.render(X,R,j),q===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=g.opaque,K=g.transmissive;if(p.setupLights(),j.isArrayCamera){let Re=j.cameras;if(K.length>0)for(let Be=0,at=Re.length;Be<at;Be++){let ot=Re[Be];Ce(ie,K,R,ot)}$&&Oe.render(R);for(let Be=0,at=Re.length;Be<at;Be++){let ot=Re[Be];ve(g,R,ot,ot.viewport)}}else K.length>0&&Ce(ie,K,R,j),$&&Oe.render(R),ve(g,R,j);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(b,R,j),De.resetDefaultState(),w=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],q===!0&&W.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ce(R,j,X,ie){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){ie&&fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(me);let Be=ue.update(R),at=R.material;at.visible&&g.push(R,Be,at,X,fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){let Be=ue.update(R),at=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),fe.copy(R.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),fe.copy(Be.boundingSphere.center)),fe.applyMatrix4(R.matrixWorld).applyMatrix4(me)),Array.isArray(at)){let ot=Be.groups;for(let ft=0,Mt=ot.length;ft<Mt;ft++){let Y=ot[ft],_e=at[Y.materialIndex];_e&&_e.visible&&g.push(R,Be,_e,X,fe.z,Y)}}else at.visible&&g.push(R,Be,at,X,fe.z,null)}}let Re=R.children;for(let Be=0,at=Re.length;Be<at;Be++)ce(Re[Be],j,X,ie)}function ve(R,j,X,ie){let K=R.opaque,Re=R.transmissive,Be=R.transparent;p.setupLightsView(X),q===!0&&W.setGlobalState(b.clippingPlanes,X),ie&&ae.viewport(A.copy(ie)),K.length>0&&Te(K,j,X),Re.length>0&&Te(Re,j,X),Be.length>0&&Te(Be,j,X),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Ce(R,j,X,ie){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Qt(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?xn:dr,minFilter:mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let Re=p.state.transmissionRenderTarget[ie.id],Be=ie.viewport||A;Re.setSize(Be.z,Be.w);let at=b.getRenderTarget();b.setRenderTarget(Re),b.getClearColor(N),I=b.getClearAlpha(),I<1&&b.setClearColor(16777215,.5),b.clear(),$&&Oe.render(X);let ot=b.toneMapping;b.toneMapping=yi;let ft=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),q===!0&&W.setGlobalState(b.clippingPlanes,ie),Te(R,X,ie),P.updateMultisampleRenderTarget(Re),P.updateRenderTargetMipmap(Re),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Y=0,_e=j.length;Y<_e;Y++){let Ze=j[Y],je=Ze.object,yt=Ze.geometry,lt=Ze.material,$e=Ze.group;if(lt.side===Dt&&je.layers.test(ie.layers)){let Wt=lt.side;lt.side=ln,lt.needsUpdate=!0,Je(je,X,ie,yt,lt,$e),lt.side=Wt,lt.needsUpdate=!0,Mt=!0}}Mt===!0&&(P.updateMultisampleRenderTarget(Re),P.updateRenderTargetMipmap(Re))}b.setRenderTarget(at),b.setClearColor(N,I),ft!==void 0&&(ie.viewport=ft),b.toneMapping=ot}function Te(R,j,X){let ie=j.isScene===!0?j.overrideMaterial:null;for(let K=0,Re=R.length;K<Re;K++){let Be=R[K],at=Be.object,ot=Be.geometry,ft=ie===null?Be.material:ie,Mt=Be.group;at.layers.test(X.layers)&&Je(at,j,X,ot,ft,Mt)}}function Je(R,j,X,ie,K,Re){R.onBeforeRender(b,j,X,ie,K,Re),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(b,j,X,ie,R,Re),K.transparent===!0&&K.side===Dt&&K.forceSinglePass===!1?(K.side=ln,K.needsUpdate=!0,b.renderBufferDirect(X,j,ie,K,R,Re),K.side=qn,K.needsUpdate=!0,b.renderBufferDirect(X,j,ie,K,R,Re),K.side=Dt):b.renderBufferDirect(X,j,ie,K,R,Re),R.onAfterRender(b,j,X,ie,K,Re)}function et(R,j,X){j.isScene!==!0&&(j=Ie);let ie=Se.get(R),K=p.state.lights,Re=p.state.shadowsArray,Be=K.state.version,at=nt.getParameters(R,K.state,Re,j,X),ot=nt.getProgramCacheKey(at),ft=ie.programs;ie.environment=R.isMeshStandardMaterial?j.environment:null,ie.fog=j.fog,ie.envMap=(R.isMeshStandardMaterial?ee:T).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,ft===void 0&&(R.addEventListener("dispose",qe),ft=new Map,ie.programs=ft);let Mt=ft.get(ot);if(Mt!==void 0){if(ie.currentProgram===Mt&&ie.lightsStateVersion===Be)return Qe(R,at),Mt}else at.uniforms=nt.getUniforms(R),R.onBeforeCompile(at,b),Mt=nt.acquireProgram(at,ot),ft.set(ot,Mt),ie.uniforms=at.uniforms;let Y=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Y.clippingPlanes=W.uniform),Qe(R,at),ie.needsLights=rt(R),ie.lightsStateVersion=Be,ie.needsLights&&(Y.ambientLightColor.value=K.state.ambient,Y.lightProbe.value=K.state.probe,Y.directionalLights.value=K.state.directional,Y.directionalLightShadows.value=K.state.directionalShadow,Y.spotLights.value=K.state.spot,Y.spotLightShadows.value=K.state.spotShadow,Y.rectAreaLights.value=K.state.rectArea,Y.ltc_1.value=K.state.rectAreaLTC1,Y.ltc_2.value=K.state.rectAreaLTC2,Y.pointLights.value=K.state.point,Y.pointLightShadows.value=K.state.pointShadow,Y.hemisphereLights.value=K.state.hemi,Y.directionalShadowMap.value=K.state.directionalShadowMap,Y.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Y.spotShadowMap.value=K.state.spotShadowMap,Y.spotLightMatrix.value=K.state.spotLightMatrix,Y.spotLightMap.value=K.state.spotLightMap,Y.pointShadowMap.value=K.state.pointShadowMap,Y.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.currentProgram=Mt,ie.uniformsList=null,Mt}function Xe(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=oo.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Qe(R,j){let X=Se.get(R);X.outputColorSpace=j.outputColorSpace,X.batching=j.batching,X.batchingColor=j.batchingColor,X.instancing=j.instancing,X.instancingColor=j.instancingColor,X.instancingMorph=j.instancingMorph,X.skinning=j.skinning,X.morphTargets=j.morphTargets,X.morphNormals=j.morphNormals,X.morphColors=j.morphColors,X.morphTargetsCount=j.morphTargetsCount,X.numClippingPlanes=j.numClippingPlanes,X.numIntersection=j.numClipIntersection,X.vertexAlphas=j.vertexAlphas,X.vertexTangents=j.vertexTangents,X.toneMapping=j.toneMapping}function bt(R,j,X,ie,K){j.isScene!==!0&&(j=Ie),P.resetTextureUnits();let Re=j.fog,Be=ie.isMeshStandardMaterial?j.environment:null,at=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:On,ot=(ie.isMeshStandardMaterial?ee:T).get(ie.envMap||Be),ft=ie.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Mt=!!X.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Y=!!X.morphAttributes.position,_e=!!X.morphAttributes.normal,Ze=!!X.morphAttributes.color,je=yi;ie.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(je=b.toneMapping);let yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,lt=yt!==void 0?yt.length:0,$e=Se.get(ie),Wt=p.state.lights;if(q===!0&&(de===!0||R!==_)){let In=R===_&&ie.id===w;W.setState(ie,R,In)}let mt=!1;ie.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Wt.state.version||$e.outputColorSpace!==at||K.isBatchedMesh&&$e.batching===!1||!K.isBatchedMesh&&$e.batching===!0||K.isBatchedMesh&&$e.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&$e.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&$e.instancing===!1||!K.isInstancedMesh&&$e.instancing===!0||K.isSkinnedMesh&&$e.skinning===!1||!K.isSkinnedMesh&&$e.skinning===!0||K.isInstancedMesh&&$e.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$e.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&$e.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&$e.instancingMorph===!1&&K.morphTexture!==null||$e.envMap!==ot||ie.fog===!0&&$e.fog!==Re||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==W.numPlanes||$e.numIntersection!==W.numIntersection)||$e.vertexAlphas!==ft||$e.vertexTangents!==Mt||$e.morphTargets!==Y||$e.morphNormals!==_e||$e.morphColors!==Ze||$e.toneMapping!==je||$e.morphTargetsCount!==lt)&&(mt=!0):(mt=!0,$e.__version=ie.version);let ut=$e.currentProgram;mt===!0&&(ut=et(ie,j,K));let Yt=!1,hn=!1,vi=!1,nn=ut.getUniforms(),$n=$e.uniforms;if(ae.useProgram(ut.program)&&(Yt=!0,hn=!0,vi=!0),ie.id!==w&&(w=ie.id,hn=!0),Yt||_!==R){ae.buffers.depth.getReversed()?(ne.copy(R.projectionMatrix),Cv(ne),Pv(ne),nn.setValue(U,"projectionMatrix",ne)):nn.setValue(U,"projectionMatrix",R.projectionMatrix),nn.setValue(U,"viewMatrix",R.matrixWorldInverse);let Vn=nn.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,z.setFromMatrixPosition(R.matrixWorld)),le.logarithmicDepthBuffer&&nn.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&nn.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,hn=!0,vi=!0)}if(K.isSkinnedMesh){nn.setOptional(U,K,"bindMatrix"),nn.setOptional(U,K,"bindMatrixInverse");let In=K.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),nn.setValue(U,"boneTexture",In.boneTexture,P))}K.isBatchedMesh&&(nn.setOptional(U,K,"batchingTexture"),nn.setValue(U,"batchingTexture",K._matricesTexture,P),nn.setOptional(U,K,"batchingIdTexture"),nn.setValue(U,"batchingIdTexture",K._indirectTexture,P),nn.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&nn.setValue(U,"batchingColorTexture",K._colorsTexture,P));let hs=X.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&Q.update(K,X,ut),(hn||$e.receiveShadow!==K.receiveShadow)&&($e.receiveShadow=K.receiveShadow,nn.setValue(U,"receiveShadow",K.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&($n.envMap.value=ot,$n.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&j.environment!==null&&($n.envMapIntensity.value=j.environmentIntensity),hn&&(nn.setValue(U,"toneMappingExposure",b.toneMappingExposure),$e.needsLights&&it($n,vi),Re&&ie.fog===!0&&ze.refreshFogUniforms($n,Re),ze.refreshMaterialUniforms($n,ie,B,te,p.state.transmissionRenderTarget[R.id]),oo.upload(U,Xe($e),$n,P)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(oo.upload(U,Xe($e),$n,P),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&nn.setValue(U,"center",K.center),nn.setValue(U,"modelViewMatrix",K.modelViewMatrix),nn.setValue(U,"normalMatrix",K.normalMatrix),nn.setValue(U,"modelMatrix",K.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let In=ie.uniformsGroups;for(let Vn=0,ji=In.length;Vn<ji;Vn++){let ks=In[Vn];O.update(ks,ut),O.bind(ks,ut)}}return ut}function it(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function rt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,j,X){Se.get(R.texture).__webglTexture=j,Se.get(R.depthTexture).__webglTexture=X;let ie=Se.get(R);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=X===void 0,ie.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){let X=Se.get(R);X.__webglFramebuffer=j,X.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,X=0){C=R,S=j,E=X;let ie=!0,K=null,Re=!1,Be=!1;if(R){let ot=Se.get(R);if(ot.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(U.FRAMEBUFFER,null),ie=!1;else if(ot.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(ot.__hasExternalTextures)P.rebindTextures(R,Se.get(R.texture).__webglTexture,Se.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Y=R.depthTexture;if(ot.__boundDepthTexture!==Y){if(Y!==null&&Se.has(Y)&&(R.width!==Y.image.width||R.height!==Y.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let ft=R.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Be=!0);let Mt=Se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Mt[j])?K=Mt[j][X]:K=Mt[j],Re=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?K=Se.get(R).__webglMultisampledFramebuffer:Array.isArray(Mt)?K=Mt[X]:K=Mt,A.copy(R.viewport),D.copy(R.scissor),L=R.scissorTest}else A.copy(we).multiplyScalar(B).floor(),D.copy(He).multiplyScalar(B).floor(),L=Ye;if(ae.bindFramebuffer(U.FRAMEBUFFER,K)&&ie&&ae.drawBuffers(R,K),ae.viewport(A),ae.scissor(D),ae.setScissorTest(L),Re){let ot=Se.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,ot.__webglTexture,X)}else if(Be){let ot=Se.get(R.texture),ft=j||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.__webglTexture,X||0,ft)}w=-1},this.readRenderTargetPixels=function(R,j,X,ie,K,Re,Be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(at=at[Be]),at){ae.bindFramebuffer(U.FRAMEBUFFER,at);try{let ot=R.texture,ft=ot.format,Mt=ot.type;if(!le.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-ie&&X>=0&&X<=R.height-K&&U.readPixels(j,X,ie,K,Ke.convert(ft),Ke.convert(Mt),Re)}finally{let ot=C!==null?Se.get(C).__webglFramebuffer:null;ae.bindFramebuffer(U.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(R,j,X,ie,K,Re,Be){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(at=at[Be]),at){let ot=R.texture,ft=ot.format,Mt=ot.type;if(!le.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-ie&&X>=0&&X<=R.height-K){ae.bindFramebuffer(U.FRAMEBUFFER,at);let Y=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Y),U.bufferData(U.PIXEL_PACK_BUFFER,Re.byteLength,U.STREAM_READ),U.readPixels(j,X,ie,K,Ke.convert(ft),Ke.convert(Mt),0);let _e=C!==null?Se.get(C).__webglFramebuffer:null;ae.bindFramebuffer(U.FRAMEBUFFER,_e);let Ze=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rv(U,Ze,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Y),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Re),U.deleteBuffer(Y),U.deleteSync(Ze),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,X=0){R.isTexture!==!0&&(Zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);let ie=Math.pow(2,-X),K=Math.floor(R.image.width*ie),Re=Math.floor(R.image.height*ie),Be=j!==null?j.x:0,at=j!==null?j.y:0;P.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Be,at,K,Re),ae.unbindTexture()},this.copyTextureToTexture=function(R,j,X=null,ie=null,K=0){R.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,R=arguments[1],j=arguments[2],K=arguments[3]||0,X=null);let Re,Be,at,ot,ft,Mt,Y,_e,Ze,je=R.isCompressedTexture?R.mipmaps[K]:R.image;X!==null?(Re=X.max.x-X.min.x,Be=X.max.y-X.min.y,at=X.isBox3?X.max.z-X.min.z:1,ot=X.min.x,ft=X.min.y,Mt=X.isBox3?X.min.z:0):(Re=je.width,Be=je.height,at=je.depth||1,ot=0,ft=0,Mt=0),ie!==null?(Y=ie.x,_e=ie.y,Ze=ie.z):(Y=0,_e=0,Ze=0);let yt=Ke.convert(j.format),lt=Ke.convert(j.type),$e;j.isData3DTexture?(P.setTexture3D(j,0),$e=U.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(P.setTexture2DArray(j,0),$e=U.TEXTURE_2D_ARRAY):(P.setTexture2D(j,0),$e=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);let Wt=U.getParameter(U.UNPACK_ROW_LENGTH),mt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ut=U.getParameter(U.UNPACK_SKIP_PIXELS),Yt=U.getParameter(U.UNPACK_SKIP_ROWS),hn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,je.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,je.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ot),U.pixelStorei(U.UNPACK_SKIP_ROWS,ft),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Mt);let vi=R.isDataArrayTexture||R.isData3DTexture,nn=j.isDataArrayTexture||j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let $n=Se.get(R),hs=Se.get(j),In=Se.get($n.__renderTarget),Vn=Se.get(hs.__renderTarget);ae.bindFramebuffer(U.READ_FRAMEBUFFER,In.__webglFramebuffer),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let ji=0;ji<at;ji++)vi&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.get(R).__webglTexture,K,Mt+ji),R.isDepthTexture?(nn&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.get(j).__webglTexture,K,Ze+ji),U.blitFramebuffer(ot,ft,Re,Be,Y,_e,Re,Be,U.DEPTH_BUFFER_BIT,U.NEAREST)):nn?U.copyTexSubImage3D($e,K,Y,_e,Ze+ji,ot,ft,Re,Be):U.copyTexSubImage2D($e,K,Y,_e,Ze+ji,ot,ft,Re,Be);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else nn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D($e,K,Y,_e,Ze,Re,Be,at,yt,lt,je.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D($e,K,Y,_e,Ze,Re,Be,at,yt,je.data):U.texSubImage3D($e,K,Y,_e,Ze,Re,Be,at,yt,lt,je):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,K,Y,_e,Re,Be,yt,lt,je.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,K,Y,_e,je.width,je.height,yt,je.data):U.texSubImage2D(U.TEXTURE_2D,K,Y,_e,Re,Be,yt,lt,je);U.pixelStorei(U.UNPACK_ROW_LENGTH,Wt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ut),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,hn),K===0&&j.generateMipmaps&&U.generateMipmap($e),ae.unbindTexture()},this.copyTextureToTexture3D=function(R,j,X=null,ie=null,K=0){return R.isTexture!==!0&&(Zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,ie=arguments[1]||null,R=arguments[2],j=arguments[3],K=arguments[4]||0),Zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,X,ie,K)},this.initRenderTarget=function(R){Se.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),ae.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,ae.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var cn=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},la=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ju,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new F,ua=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array),s=rn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var g0=new F,v0=new Et,x0=new Et,M_=new F,b0=new pt,rc=new F,iu=new ui,y0=new pt,ru=new ws,Cc=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bd,this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingBox.expandByPoint(rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingSphere.expandByPoint(rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iu.copy(this.boundingSphere),iu.applyMatrix4(r),e.ray.intersectsSphere(iu)!==!1&&(y0.copy(r).invert(),ru.copy(e.ray).applyMatrix4(y0),!(this.boundingBox!==null&&ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ev?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;v0.fromBufferAttribute(r.attributes.skinIndex,e),x0.fromBufferAttribute(r.attributes.skinWeight,e),g0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=x0.getComponent(s);if(o!==0){let a=v0.getComponent(s);b0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(M_.copy(g0).applyMatrix4(b0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ha=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends yn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Un,u=Un,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_0=new pt,E_=new pt,Pc=class i{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:E_;_0.multiplyMatrices(a,t[s]),_0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $i(t,e,e,bi,Oi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ha),this.bones.push(o),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ji=class extends Kt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new pt,w0=new pt,sc=[],M0=new _n,S_=new pt,Xo=new Ge,jo=new ui,Gr=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,S_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),M0.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(M0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),jo.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Js),w0.multiplyMatrices(n,Js),Xo.matrixWorld=w0,Xo.raycast(e,sc);for(let o=0,a=sc.length;o<a;o++){let c=sc[o];c.instanceId=s,c.object=this,t.push(c)}sc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(r*this.count),r,this.count,Gh,Oi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Es=class extends ei{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ic=new F,Lc=new F,E0=new pt,Yo=new ws,oc=new ui,su=new F,S0=new F,vo=class extends un{constructor(e=new Ft,t=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ic.fromBufferAttribute(t,r-1),Lc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ic.distanceTo(Lc);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),oc.radius+=s,e.ray.intersectsSphere(oc)===!1)return;E0.copy(r).invert(),Yo.copy(e.ray).applyMatrix4(E0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=u.getX(v),y=u.getX(v+1),x=ac(this,e,Yo,c,p,y);x&&t.push(x)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),p=ac(this,e,Yo,c,v,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=ac(this,e,Yo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=ac(this,e,Yo,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ac(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Ic.fromBufferAttribute(o,r),Lc.fromBufferAttribute(o,s),t.distanceSqToSegment(Ic,Lc,su,S0)>n)return;su.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(su);if(!(c<e.near||c>e.far))return{distance:c,point:S0.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var T0=new F,A0=new F,Ss=class extends vo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)T0.fromBufferAttribute(t,r),A0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+T0.distanceTo(A0);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dc=class extends vo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ts=class extends ei{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},R0=new pt,lh=new ws,cc=new ui,lc=new F,Bi=class extends un{constructor(e=new Ft,t=new Ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),cc.radius+=s,e.ray.intersectsSphere(cc)===!1)return;R0.copy(r).invert(),lh.copy(e.ray).applyMatrix4(R0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);lc.fromBufferAttribute(h,g),C0(lc,g,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)lc.fromBufferAttribute(h,m),C0(lc,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function C0(i,e,t,n,r,s,o){let a=lh.distanceSqToPoint(i);if(a<t){let c=new F;lh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hi=class extends yn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ee:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,r=[],s=[],o=[],a=new F,c=new pt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(En(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(En(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fa=class extends Mi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uh=class extends fa{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var uc=new F,ou=new Jh,au=new Jh,cu=new Jh,pr=class extends Mi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(uc.subVectors(r[0],r[1]).add(r[0]),l=uc);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(uc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ou.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),au.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),cu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),au.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),cu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ou.calc(c),au.calc(c),cu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function P0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function T_(i,e){let t=1-i;return t*t*e}function A_(i,e){return 2*(1-i)*i*e}function R_(i,e){return i*i*e}function ta(i,e,t,n){return T_(i,e)+A_(i,t)+R_(i,n)}function C_(i,e){let t=1-i;return t*t*t*e}function P_(i,e){let t=1-i;return 3*t*t*i*e}function I_(i,e){return 3*(1-i)*i*i*e}function L_(i,e){return i*i*i*e}function na(i,e,t,n,r){return C_(i,e)+P_(i,t)+I_(i,n)+L_(i,r)}var Fc=class extends Mi{constructor(e=new Ee,t=new Ee,n=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(na(e,r.x,s.x,o.x,a.x),na(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hh=class extends Mi{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(na(e,r.x,s.x,o.x,a.x),na(e,r.y,s.y,o.y,a.y),na(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends Mi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends Mi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nc=class extends Mi{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ta(e,r.x,s.x,o.x),ta(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends Mi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ta(e,r.x,s.x,o.x),ta(e,r.y,s.y,o.y),ta(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(P0(a,c.x,l.x,u.x,h.x),P0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},ph=Object.freeze({__proto__:null,ArcCurve:uh,CatmullRomCurve3:pr,CubicBezierCurve:Fc,CubicBezierCurve3:hh,EllipseCurve:fa,LineCurve:Uc,LineCurve3:fh,QuadraticBezierCurve:Nc,QuadraticBezierCurve3:dh,SplineCurve:kc}),mh=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ph[r.type]().fromJSON(r))}return this}},As=class extends mh{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uc(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Nc(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Fc(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new kc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new fa(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gh=class i extends Ft{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=En(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new F,f=new Ee,d=new F,m=new F,v=new F,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=t;y++){let x=n+y*u*r,b=Math.sin(x),M=Math.cos(x);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*b,h.y=e[S].y,h.z=e[S].x*M,o.push(h.x,h.y,h.z),f.x=y/t,f.y=S/(e.length-1),a.push(f.x,f.y);let E=c[3*S+0]*b,C=c[3*S+1],w=c[3*S+0]*M;l.push(E,C,w)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,M=b,S=b+e.length,E=b+e.length+1,C=b+1;s.push(M,S,C),s.push(E,C,S)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Oc=class i extends gh{constructor(e=1,t=1,n=4,r=8){let s=new As;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},zc=class i extends Ft{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new F,u=new Ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xo=class i extends Ft{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function y(){let b=new F,M=new F,S=0,E=(t-e)/n;for(let C=0;C<=s;C++){let w=[],_=C/s,A=_*(t-e)+e;for(let D=0;D<=r;D++){let L=D/r,N=L*c+a,I=Math.sin(N),k=Math.cos(N);M.x=A*I,M.y=-_*n+g,M.z=A*k,h.push(M.x,M.y,M.z),b.set(I,E,k).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-_),w.push(m++)}v.push(w)}for(let C=0;C<r;C++)for(let w=0;w<s;w++){let _=v[w][C],A=v[w+1][C],D=v[w+1][C+1],L=v[w][C+1];(e>0||w!==0)&&(u.push(_,A,L),S+=3),(t>0||w!==s-1)&&(u.push(A,D,L),S+=3)}l.addGroup(p,S,0),p+=S}function x(b){let M=m,S=new Ee,E=new F,C=0,w=b===!0?e:t,_=b===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let A=m;for(let D=0;D<=r;D++){let N=D/r*c+a,I=Math.cos(N),k=Math.sin(N);E.x=w*k,E.y=g*_,E.z=w*I,h.push(E.x,E.y,E.z),f.push(0,_,0),S.x=I*.5+.5,S.y=k*.5*_+.5,d.push(S.x,S.y),m++}for(let D=0;D<r;D++){let L=M+D,N=A+D;b===!0?u.push(N,N+1,L):u.push(N+1,N,L),C+=3}l.addGroup(p,C,b===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hc=new F,fc=new F,lu=new F,dc=new Or,da=class extends Ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(ro*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=dc;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),dc.getNormal(lu),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let x=(y+1)%3,b=h[y],M=h[x],S=dc[u[y]],E=dc[u[x]],C=`${b}_${M}`,w=`${M}_${b}`;w in f&&f[w]?(lu.dot(f[w].normal)<=s&&(d.push(S.x,S.y,S.z),d.push(E.x,E.y,E.z)),f[w]=null):C in f||(f[C]={index0:l[y],index1:l[x],normal:lu.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];hc.fromBufferAttribute(a,v),fc.fromBufferAttribute(a,g),d.push(hc.x,hc.y,hc.z),d.push(fc.x,fc.y,fc.z)}this.setAttribute("position",new gt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wr=class extends As{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new As().fromJSON(r))}return this}},D_={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=op(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,d;if(n&&(s=O_(i,e,s,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let m=t;m<r;m+=t)h=i[m],f=i[m+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return pa(s,o,t,a,c,d,0),o}};function op(i,e,t,n,r){let s,o;if(r===K_(i,e,t,n)>0)for(s=e;s<t;s+=n)o=I0(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=I0(s,i[s],i[s+1],o);return o&&tl(o,o.next)&&(ga(o),o=o.next),o}function Rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tl(t,t.next)||pn(t.prev,t,t.next)===0)){if(ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pa(i,e,t,n,r,s,o){if(!i)return;!o&&s&&G_(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?U_(i,n,r,s):F_(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),ga(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=N_(Rs(i),e,t),pa(i,e,t,n,r,s,2)):o===2&&k_(i,e,t,n,r,s):pa(Rs(i),e,t,n,r,s,1);break}}}function F_(i){let e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&to(r,a,s,c,o,l,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function U_(i,e,t,n){let r=i.prev,s=i,o=i.next;if(pn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,g=u>h?u>f?u:f:h>f?h:f,p=vh(d,m,e,t,n),y=vh(v,g,e,t,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=p&&b&&b.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&to(a,u,c,h,l,f,x.x,x.y)&&pn(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&to(a,u,c,h,l,f,b.x,b.y)&&pn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&to(a,u,c,h,l,f,x.x,x.y)&&pn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&to(a,u,c,h,l,f,b.x,b.y)&&pn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function N_(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!tl(r,s)&&ap(r,n,n.next,s)&&ma(r,s)&&ma(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ga(n),ga(n.next),n=i=s),n=n.next}while(n!==i);return Rs(n)}function k_(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&X_(o,a)){let c=cp(o,a);o=Rs(o,o.next),c=Rs(c,c.next),pa(o,e,t,n,r,s,0),pa(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function O_(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=op(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(q_(l));for(r.sort(z_),s=0;s<r.length;s++)t=B_(r[s],t);return t}function z_(i,e){return i.x-e.x}function B_(i,e){let t=H_(i,e);if(!t)return e;let n=cp(t,i);return Rs(n,n.next),Rs(t,t.next)}function H_(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&to(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),ma(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&V_(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function V_(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function G_(i,e,t,n){let r=i;do r.z===0&&(r.z=vh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,W_(r)}function W_(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function vh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function q_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function to(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function X_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!j_(i,e)&&(ma(i,e)&&ma(e,i)&&Y_(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||tl(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tl(i,e){return i.x===e.x&&i.y===e.y}function ap(i,e,t,n){let r=mc(pn(i,e,t)),s=mc(pn(i,e,n)),o=mc(pn(t,n,i)),a=mc(pn(t,n,e));return!!(r!==s&&o!==a||r===0&&pc(i,t,e)||s===0&&pc(i,n,e)||o===0&&pc(t,i,n)||a===0&&pc(t,e,n))}function pc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function mc(i){return i>0?1:i<0?-1:0}function j_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ap(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ma(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function Y_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cp(i,e){let t=new xh(i.i,i.x,i.y),n=new xh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function I0(i,e,t,n){let r=new xh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function K_(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Br=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];L0(e),D0(n,e);let o=e.length;t.forEach(L0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,D0(n,t[c]);let a=D_.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function L0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function D0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bc=class i extends Ft{constructor(e=new Wr([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Z_,x,b=!1,M,S,E,C;p&&(x=p.getSpacedPoints(u),b=!0,f=!1,M=p.computeFrenetFrames(u,!1),S=new F,E=new F,C=new F),f||(g=0,d=0,m=0,v=0);let w=a.extractPoints(l),_=w.shape,A=w.holes;if(!Br.isClockWise(_)){_=_.reverse();for(let $=0,xe=A.length;$<xe;$++){let U=A[$];Br.isClockWise(U)&&(A[$]=U.reverse())}}let L=Br.triangulateShape(_,A),N=_;for(let $=0,xe=A.length;$<xe;$++){let U=A[$];_=_.concat(U)}function I($,xe,U){return xe||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(xe,U)}let k=_.length,te=L.length;function B($,xe,U){let ke,Le,le,ae=$.x-xe.x,ye=$.y-xe.y,Se=U.x-$.x,P=U.y-$.y,T=ae*ae+ye*ye,ee=ae*P-ye*Se;if(Math.abs(ee)>Number.EPSILON){let pe=Math.sqrt(T),be=Math.sqrt(Se*Se+P*P),ue=xe.x-ye/pe,nt=xe.y+ae/pe,ze=U.x-P/be,Ve=U.y+Se/be,J=((ze-ue)*P-(Ve-nt)*Se)/(ae*P-ye*Se);ke=ue+ae*J-$.x,Le=nt+ye*J-$.y;let W=ke*ke+Le*Le;if(W<=2)return new Ee(ke,Le);le=Math.sqrt(W/2)}else{let pe=!1;ae>Number.EPSILON?Se>Number.EPSILON&&(pe=!0):ae<-Number.EPSILON?Se<-Number.EPSILON&&(pe=!0):Math.sign(ye)===Math.sign(P)&&(pe=!0),pe?(ke=-ye,Le=ae,le=Math.sqrt(T)):(ke=ae,Le=ye,le=Math.sqrt(T/2))}return new Ee(ke/le,Le/le)}let se=[];for(let $=0,xe=N.length,U=xe-1,ke=$+1;$<xe;$++,U++,ke++)U===xe&&(U=0),ke===xe&&(ke=0),se[$]=B(N[$],N[U],N[ke]);let Z=[],we,He=se.concat();for(let $=0,xe=A.length;$<xe;$++){let U=A[$];we=[];for(let ke=0,Le=U.length,le=Le-1,ae=ke+1;ke<Le;ke++,le++,ae++)le===Le&&(le=0),ae===Le&&(ae=0),we[ke]=B(U[ke],U[le],U[ae]);Z.push(we),He=He.concat(we)}for(let $=0;$<g;$++){let xe=$/g,U=d*Math.cos(xe*Math.PI/2),ke=m*Math.sin(xe*Math.PI/2)+v;for(let Le=0,le=N.length;Le<le;Le++){let ae=I(N[Le],se[Le],ke);ne(ae.x,ae.y,-U)}for(let Le=0,le=A.length;Le<le;Le++){let ae=A[Le];we=Z[Le];for(let ye=0,Se=ae.length;ye<Se;ye++){let P=I(ae[ye],we[ye],ke);ne(P.x,P.y,-U)}}}let Ye=m+v;for(let $=0;$<k;$++){let xe=f?I(_[$],He[$],Ye):_[$];b?(E.copy(M.normals[0]).multiplyScalar(xe.x),S.copy(M.binormals[0]).multiplyScalar(xe.y),C.copy(x[0]).add(E).add(S),ne(C.x,C.y,C.z)):ne(xe.x,xe.y,0)}for(let $=1;$<=u;$++)for(let xe=0;xe<k;xe++){let U=f?I(_[xe],He[xe],Ye):_[xe];b?(E.copy(M.normals[$]).multiplyScalar(U.x),S.copy(M.binormals[$]).multiplyScalar(U.y),C.copy(x[$]).add(E).add(S),ne(C.x,C.y,C.z)):ne(U.x,U.y,h/u*$)}for(let $=g-1;$>=0;$--){let xe=$/g,U=d*Math.cos(xe*Math.PI/2),ke=m*Math.sin(xe*Math.PI/2)+v;for(let Le=0,le=N.length;Le<le;Le++){let ae=I(N[Le],se[Le],ke);ne(ae.x,ae.y,h+U)}for(let Le=0,le=A.length;Le<le;Le++){let ae=A[Le];we=Z[Le];for(let ye=0,Se=ae.length;ye<Se;ye++){let P=I(ae[ye],we[ye],ke);b?ne(P.x,P.y+x[u-1].y,x[u-1].x+U):ne(P.x,P.y,h+U)}}}V(),q();function V(){let $=r.length/3;if(f){let xe=0,U=k*xe;for(let ke=0;ke<te;ke++){let Le=L[ke];me(Le[2]+U,Le[1]+U,Le[0]+U)}xe=u+g*2,U=k*xe;for(let ke=0;ke<te;ke++){let Le=L[ke];me(Le[0]+U,Le[1]+U,Le[2]+U)}}else{for(let xe=0;xe<te;xe++){let U=L[xe];me(U[2],U[1],U[0])}for(let xe=0;xe<te;xe++){let U=L[xe];me(U[0]+k*u,U[1]+k*u,U[2]+k*u)}}n.addGroup($,r.length/3-$,0)}function q(){let $=r.length/3,xe=0;de(N,xe),xe+=N.length;for(let U=0,ke=A.length;U<ke;U++){let Le=A[U];de(Le,xe),xe+=Le.length}n.addGroup($,r.length/3-$,1)}function de($,xe){let U=$.length;for(;--U>=0;){let ke=U,Le=U-1;Le<0&&(Le=$.length-1);for(let le=0,ae=u+g*2;le<ae;le++){let ye=k*le,Se=k*(le+1),P=xe+ke+ye,T=xe+Le+ye,ee=xe+Le+Se,pe=xe+ke+Se;z(P,T,ee,pe)}}}function ne($,xe,U){c.push($),c.push(xe),c.push(U)}function me($,xe,U){fe($),fe(xe),fe(U);let ke=r.length/3,Le=y.generateTopUV(n,r,ke-3,ke-2,ke-1);Ie(Le[0]),Ie(Le[1]),Ie(Le[2])}function z($,xe,U,ke){fe($),fe(xe),fe(ke),fe(xe),fe(U),fe(ke);let Le=r.length/3,le=y.generateSideWallUV(n,r,Le-6,Le-3,Le-2,Le-1);Ie(le[0]),Ie(le[1]),Ie(le[3]),Ie(le[1]),Ie(le[2]),Ie(le[3])}function fe($){r.push(c[$*3+0]),r.push(c[$*3+1]),r.push(c[$*3+2])}function Ie($){s.push($.x),s.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ph[r.type]().fromJSON(r)),new i(n,e.options)}},Z_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Ee(s,o),new Ee(a,c),new Ee(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-h),new Ee(f,1-m),new Ee(v,1-p)]:[new Ee(a,1-c),new Ee(u,1-h),new Ee(d,1-m),new Ee(g,1-p)]}};function $_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bo=class i extends Ft{constructor(e=new Wr([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(s,3)),this.setAttribute("uv",new gt(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;Br.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Br.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=Br.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){let y=v[g],x=y[0]+h,b=y[1]+h,M=y[2]+h;n.push(x,b,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return J_(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function J_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var qr=class i extends Ft{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new F,f=new F,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],x=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let S=M/t;h.x=-e*Math.cos(r+S*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+S*s)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(S+b,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=u[p][y+1],b=u[p][y],M=u[p+1][y],S=u[p+1][y+1];(p!==0||o>0)&&d.push(x,b,S),(p!==n-1||c<Math.PI)&&d.push(b,M,S)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class i extends Ft{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new F,h=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,y=(r+1)*d+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var kn=class extends ei{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fi=class extends kn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var va=class extends ei{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function gc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Q_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ew(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function F0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function lp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Xr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bh=class extends Xr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yd,endingEnd:yd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case _d:s=e,a=2*t-n;break;case wd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _d:o=e,c=2*n-t;break;case wd:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,b=d*g-d*v;for(let M=0;M!==a;++M)s[M]=p*o[u+M]+y*o[l+M]+x*o[c+M]+b*o[h+M];return s}},yh=class extends Xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},_h=class extends Xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ei=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gc(t,this.TimeBufferType),this.values=gc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gc(e.times,Array),values:gc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Q_(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=po;var jr=class extends Ei{constructor(e,t,n){super(e,t,n)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=fo;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Ei{};Hc.prototype.ValueTypeName="color";var mr=class extends Ei{};mr.prototype.ValueTypeName="number";var wh=class extends Xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Qn.slerpFlat(s,0,o,l-a,o,l,c);return s}},gr=class extends Ei{InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends Ei{constructor(e,t,n){super(e,t,n)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=fo;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Ei{};vr.prototype.ValueTypeName="vector";var Vc=class{constructor(e="",t=-1,n=[],r=tv){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=_i(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(nw(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Ei.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=ew(c);c=F0(c,1,u),l=F0(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new mr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,v){if(d.length!==0){let g=[],p=[];lp(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let x=f[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}r.push(new mr(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(vr,d+".position",f,"pos",r),n(gr,d+".quaternion",f,"rot",r),n(vr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function tw(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mr;case"vector":case"vector2":case"vector3":case"vector4":return vr;case"color":return Hc;case"quaternion":return gr;case"bool":case"boolean":return jr;case"string":return Yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function nw(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tw(i.type);if(i.times===void 0){let t=[],n=[];lp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Mh=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},iw=new Mh,xr=class{constructor(e){this.manager=e!==void 0?e:iw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr={},Eh=class extends Error{constructor(e,t){super(e),this.response=t}},xa=class extends xr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=zr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(lr[e]!==void 0){lr[e].push({onLoad:t,onProgress:n,onError:r});return}lr[e]=[],lr[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=lr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){y();function y(){h.read().then(({done:x,value:b})=>{if(x)p.close();else{v+=b.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let S=0,E=u.length;S<E;S++){let C=u[S];C.onProgress&&C.onProgress(M)}p.enqueue(b),y()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Eh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{zr.add(e,l);let u=lr[e];delete lr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=lr[e];if(u===void 0)throw this.manager.itemError(e),l;delete lr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Sh=class extends xr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=zr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=sa("img");function c(){u(),zr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Gc=class extends xr{constructor(e){super(e)}load(e,t,n,r){let s=new yn,o=new Sh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},yo=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kr=class extends yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uu=new pt,U0=new F,N0=new F,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;U0.setFromMatrixPosition(e.matrixWorld),t.position.copy(U0),N0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(N0),t.updateMatrixWorld(),uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Th=class extends ba{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=mo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Wc=class extends yo{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},k0=new pt,Ko=new F,hu=new F,Ah=class extends ba{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ko.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ko),hu.copy(n.position),hu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hu),n.updateMatrixWorld(),r.makeTranslation(-Ko.x,-Ko.y,-Ko.z),k0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(k0)}},Si=class extends yo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rh=class extends ba{constructor(){super(new ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},qc=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xc=class extends xr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=zr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return zr.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),zr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});zr.add(e,c),s.manager.itemStart(e)}};var jc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=O0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=O0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function O0(){return performance.now()}var Qh="\\[\\]\\.:\\/",rw=new RegExp("["+Qh+"]","g"),ef="[^"+Qh+"]",sw="[^"+Qh.replace("\\.","")+"]",ow=/((?:WC+[\/:])*)/.source.replace("WC",ef),aw=/(WCOD+)?/.source.replace("WCOD",sw),cw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),lw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),uw=new RegExp("^"+ow+aw+cw+lw+"$"),hw=["material","materials","bones","map"],Ch=class{constructor(e,t,n){let r=n||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},an=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rw,"")}static parseTrackName(e){let t=uw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);hw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Ch;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HM=new Float32Array(1);var z0=new pt,Yc=class{constructor(e,t,n=0,r=1/0){this.ray=new ws(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return z0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(z0),this}intersectObject(e,t=!0,n=[]){return Ph(e,this,n,t),n.sort(B0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ph(e[r],this,n,t);return n.sort(B0),n}};function B0(i,e){return i.distance-e.distance}function Ph(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Ph(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ii={bg:526607,amber:15250790,champagne:16043918,ember:13201727,ice:9419007,iceHi:14478335},nl={half:5,wallH:3.4,wallT:.3},wn={workstation:[.9,0,.7],tableTop:.76,monitorRel:[.35,-.38],island:[.9,0,-2.7],deskX:-4.5,deskStations:[-2.7,-.55,1.6]},kt={grid:[0,.1],slab:[.03,.12],trim:[.1,.16],tiles:[.08,.22],rug:[.2,.27],wallA:[.15,.25],wallB:[.19,.29],corner:[.24,.3],glazing:[.27,.34],desks:[.24,.37],storage:[.28,.39],island:[.3,.4],workstation:[.33,.43],props:[.36,.5],unity:[.53,.67],screens:[.57,.63],approach:[.72,.9],hover:[.89,.93],select:[.93,.97],preview:[.935,.975]},br={fov:[[0,22],[.5,22],[.7,22],[.9,40],[1,42]],az:[[0,64],[.22,55],[.5,45],[.7,47],[.82,28],[.9,12],[1,8]],el:[[0,46],[.25,38],[.5,33],[.7,31],[.82,24],[.9,15],[1,13]],dist:[[0,1.22],[.25,1.1],[.5,1],[.7,.97],[.82,.33],[.9,.085],[1,.075]],tx:[[0,0],[.5,0],[.7,0],[.82,.8],[.9,1.15],[1,1.2]],ty:[[0,.4],[.3,1.1],[.5,1.3],[.7,1.3],[.9,1.3],[1,1.3]],tz:[[0,0],[.5,0],[.7,0],[.82,.4],[.9,.35],[1,.35]]},$r={over:.314,label:[0,.35],lamps:[.05,.55],lights:[.25,.95],glow:[.1,.9]};var fw=i=>i<0?0:i>1?1:i,gn=(i,e,t)=>i+(e-i)*t,dt=(i,e,t)=>fw((i-e)/(t-e)),Bt=i=>i*i*(3-2*i),wo=i=>1-(1-i)**3,tf=i=>1-(1-i)**4,il=(i,e=1.5)=>1+(e+1)*(i-1)**3+e*(i-1)**2,Pn=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Qi(i){let e=i.length,t=i.map(o=>o[0]),n=i.map(o=>o[1]),r=[];for(let o=0;o<e-1;o++)r[o]=(n[o+1]-n[o])/(t[o+1]-t[o]);let s=new Array(e);s[0]=r[0],s[e-1]=r[e-2];for(let o=1;o<e-1;o++)s[o]=r[o-1]*r[o]<=0?0:(r[o-1]+r[o])/2;for(let o=0;o<e-1;o++){if(r[o]===0){s[o]=s[o+1]=0;continue}let a=s[o]/r[o],c=s[o+1]/r[o],l=a*a+c*c;if(l>9){let u=3/Math.sqrt(l);s[o]=u*a*r[o],s[o+1]=u*c*r[o]}}return o=>{if(o<=t[0])return n[0];if(o>=t[e-1])return n[e-1];let a=0;for(;o>t[a+1];)a++;let c=t[a+1]-t[a],l=(o-t[a])/c,u=l*l,h=u*l;return(2*h-3*u+1)*n[a]+(h-2*u+l)*c*s[a]+(-2*h+3*u)*n[a+1]+(h-u)*c*s[a+1]}}function yr(...i){let e=new Set,t=n=>{Array.isArray(n)?n.forEach(t):n?.isTexture&&!n.isRenderTargetTexture&&n.mapping!==306&&e.add(n)};for(let n of i)n.traverse(r=>{for(let s of[].concat(r.material||[])){Object.values(s).forEach(t);for(let o of Object.values(s.uniforms||{}))t(o?.value)}});return e}function rl(...i){let e=yr(...i),t=new Set;for(let n of i)n.traverse(r=>{r.geometry&&t.add(r.geometry),r.isInstancedMesh&&r.dispose(),r.isLight&&r.shadow?.map&&(r.shadow.map.dispose(),r.shadow.map=null,r.shadow.needsUpdate=!0)});for(let n of e)n.dispose(),n.userData.wipe?.();for(let n of t)n.dispose();return{pictures:e.size,shapes:t.size}}async function Mo(i,e,t,n=()=>!0){for(let r of e){if(!n())return!1;r.userData.paint?.(),i.initTexture(r),await t()}return n()}function up(i,e){let t=i.properties.get(e),n=i.getContext();!t.__webglDepthbuffer||!t.__webglFramebuffer||Array.isArray(t.__webglFramebuffer)||(i.state.bindFramebuffer(n.FRAMEBUFFER,t.__webglFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,null),n.deleteRenderbuffer(t.__webglDepthbuffer),delete t.__webglDepthbuffer,i.setRenderTarget(null),i.state.bindFramebuffer(n.FRAMEBUFFER,null))}function Eo(i){for(let e of["width","height"]){let t=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,e);Object.defineProperty(i,e,{configurable:!0,get(){return t.get.call(this)},set(n){t.get.call(this)!==n&&t.set.call(this,n)}})}return i}async function sl(i,{objects:e,camera:t,lights:n=null,target:r=null,gap:s}){let o=new Set,a=new Set(i.info.programs),c=[];e.traverse(u=>{if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite)||!u.material)return;let f=[...(Array.isArray(u.material)?u.material:[u.material]).map(d=>d.uuid),!!u.isInstancedMesh,!!u.instanceColor].join();o.has(f)||(o.add(f),c.push(u))});let l=performance.now();for(let u of c){let h=i.getRenderTarget();i.setRenderTarget(r);try{i.compile({traverse:d=>d(u),traverseVisible(){}},t,n||e)}finally{i.setRenderTarget(h)}let f=!1;for(let d of i.info.programs.slice())a.has(d)||(a.add(d),f=!0,d.getUniforms());(f||performance.now()-l>10)&&(await s(),l=performance.now())}}function So(i,e,t){let n=new Vr(i),r=null,s=new Ge(new jn,new Gt({side:ln,depthWrite:!1,depthTest:!1})),o=new Zt(90,1,.1,100),a=new Qt(4,4,{type:xn});function c(u,h){let f=i.getRenderTarget(),d=i.toneMapping;i.toneMapping=yi,i.setRenderTarget(u);try{return h()}finally{i.setRenderTarget(f),i.toneMapping=d}}let l={texture:null,now(){return l.drop(),c(a,()=>i.compile(s,o)),r=n.fromScene(e,t),up(i,r),n._pingPongRenderTarget?.dispose(),l.texture=r.texture},async first(){if(i.extensions.has("KHR_parallel_shader_compile")&&n._allocateTargets&&n._setSize)try{n._setSize(256),n._allocateTargets().dispose();let u=c(a,()=>Promise.all([i.compileAsync(e,o),i.compileAsync(s,o),i.compileAsync(new Ge(n._lodPlanes[0],n._blurMaterial),new ti)]));await Promise.race([u,new Promise(h=>setTimeout(h,1500))]),await _r(i,1500)}catch{}return l.now()},drop(){r?.dispose(),r=l.texture=null},dispose(){l.drop(),n.dispose(),a.dispose(),s.geometry.dispose(),s.material.dispose(),e.traverse(u=>{u.geometry?.dispose(),u.material?.dispose?.()})}};return l}function _r(i,e=2500){let t=i.getContext(),n=t.fenceSync?.(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n)return Promise.resolve();t.flush();let r=performance.now()+e;return new Promise(s=>{let o=()=>{let a=t.isContextLost();if(!a&&performance.now()<r&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(o,12);return}a||t.deleteSync(n),s()};setTimeout(o,12)})}function hp(i=null){let e=(n,r={})=>new va({color:n,...r}),t=(n,r=.6,s=.05,o={})=>new kn({color:n,roughness:r,metalness:s,envMap:i,envMapIntensity:.55,userData:{reflects:!0},...o});return{paint:e(12433582),wainscot:e(6650250),baseboard:e(2829878),slab:e(1052950),tile:e(16777215),brass:t(14263889,.32,.85),rug:e(3422534),wood:e(13082478),woodDark:e(7622970),laminate:e(15131612),steel:t(10134189,.42,.35),steelDark:t(3093308,.5,.4),plastic:t(1184536,.45,.05),plasticWhite:t(14869479,.4),fabric:e(2961986),fabricBlue:e(4022159),paper:e(15789799),cardboard:e(11636322),pot:e(11692619),tape:e(14857535),vertex:e(16777215,{vertexColors:!0}),lampBulb:new kn({color:1709064,emissive:16763274,emissiveIntensity:2.2,roughness:.4}),glass:new kn({color:11126510,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})}}function dw(){let i=new cn;i.add(new Ge(new qr(60,32,16),new Gt({color:460813,side:ln})));let e=(t,n,r,s,o)=>{let a=new Ge(new Nt(t,n),new Gt({color:new st(r).multiplyScalar(s),side:Dt}));a.position.set(...o),a.lookAt(0,0,0),i.add(a)};return e(30,16,ii.champagne,4.5,[-24,26,18]),e(10,26,ii.ice,2.6,[30,10,-14]),e(14,14,16777215,1.8,[0,40,2]),i}var fp=i=>So(i,dw(),.04);function _a(i,e){i.traverse(t=>{let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let r of n)!r.userData.reflects||r.envMap===e||(r.envMap=e,r.needsUpdate=!0)})}var ol=new Set;function Yn(i,e=512,t=512,{anisotropy:n=4,redraw:r=!1}={}){let s=document.createElement("canvas");s.width=e,s.height=t;let o=s.getContext("2d"),a=new hi(s);a.colorSpace=Xt,a.anisotropy=n,a.needsUpdate=!1;let c=!1;return a.userData.wipe=()=>{c&&(c=!1,s.width=s.height=1,ol.add(a))},a.userData.paint=()=>{c||(c=!0,ol.delete(a),s.width!==e&&(s.width=e,s.height=t),i(o,e,t),a.needsUpdate=!0)},ol.add(a),r&&document.fonts&&document.fonts.ready.then(()=>{c&&(o.clearRect(0,0,e,t),i(o,e,t),a.needsUpdate=!0)}),a}var dp=i=>i.userData.paint?.();function pp(){for(let i of[...ol])i.userData.paint()}function wr(i,e=.55,t=.1){return t<.15?new va({map:i}):new kn({map:i,roughness:e,metalness:t})}function di(i,e=1){return new Gt({map:i,color:new st().setScalar(e),userData:{picture:e}})}function mp(i,e){let t=new At,n=new Kr(11123932,3420202,1.5);t.add(n);let r=new Hi(15988479,1.5);r.position.set(-7,15,10),r.castShadow=!0;let s=e.shadowSize;r.shadow.mapSize.set(s,s);let o=r.shadow.camera;o.left=-9,o.right=9,o.top=9,o.bottom=-9,o.near=2,o.far=42,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,t.add(r,r.target);let a=new Hi(9416938,.35);a.position.set(11,7,-5),t.add(a);let c=new Si(16763274,0,4,2),l=new Si(16763274,0,3.5,2);t.add(c,l),i.add(t);let u=new F,h=new F,f=l.color.clone(),d=new st(15988479),m=new st(16765856),v=new st(16723810),g=n.color.clone(),p=n.groundColor.clone(),y=new st(11022396),x=new st(4852756),b="intensity"in r.shadow;return{group:t,setPractical(M,S){u.copy(M),h.copy(S)},update({unity:M=0,out:S=0,lamps:E=0,glow:C=0,glowAt:w=null}={}){n.color.copy(g).lerp(y,C),n.groundColor.copy(p).lerp(x,C),n.intensity=gn(1.5,.62,M)*(1-.35*S)+2.2*E*(1-E)+.95*C,r.color.copy(d).lerp(m,M),r.intensity=gn(2.3,3.4,M)*(1-S),b&&(r.shadow.intensity=gn(.5,1,M)),a.intensity=gn(.35,.7,M)*(1-.3*S);let _=E>.5&&w,A=E*2-1;c.position.copy(_?w[1]:u),c.color.copy(_?v:f),c.distance=_?9:4,c.intensity=_?7.5*A*C:6*M*(1-E*2),l.position.copy(_?w[0]:h),l.color.copy(_?v:f),l.distance=_?6:3.5,l.intensity=_?1.7*A*C:5*M*(1-E*2)}}}var gp=br.fov[0][1],Mr={fov:Qi(br.fov),az:Qi(br.az),el:Qi(br.el),logDist:Qi(br.dist.map(([i,e])=>[i,Math.log(e)])),tx:Qi(br.tx),ty:Qi(br.ty),tz:Qi(br.tz)},nf=Math.PI/180;function vp(i){let e=new Zt(gp,1,.5,160),t=40,n=!1;function r(d,m){let v=d/Math.max(1,m);e.aspect=v,n=v<.9;let g=Math.tan(gp*nf/2),p=n?8.8:9.25,y=n?7.5:9.2;t=Math.max(p/g,y/(g*v)),s.w=d,s.h=m,o=Math.round(m*(n?.01:.075)),c=-1}let s={w:1,h:1},o=0,a=new F,c=-1,l=0,u=-1;function h(d,m=null){let v=m?m.lean:0,g=gn(Mr.az(d),0,v)*nf,p=gn(Mr.el(d),0,v)*nf,y=m?m.z:Math.exp(Mr.logDist(d))*t;a.set(Mr.tx(d),Mr.ty(d),Mr.tz(d)),v&&a.lerp(i,v),e.position.set(a.x+y*Math.cos(p)*Math.sin(g),a.y+y*Math.sin(p),a.z+y*Math.cos(p)*Math.cos(g));let x=Bt(dt(d,...kt.approach))*(1-Bt(dt(d,kt.approach[1]-.03,kt.approach[1]+.02)));e.position.y+=(n?0:.015)*x*Math.sin(d*260),v<1?e.lookAt(a):e.rotation.set(0,0,0);let b=Mr.fov(d)*(n?1+.25*dt(d,...kt.approach):1),M=m?m.near:.5;(Math.abs(b-c)>.01||M!==l||v!==u)&&(c=e.fov=b,l=e.near=M,u=v,e.setViewOffset(s.w,s.h,0,-o*(1-v),s.w,s.h)),e.updateMatrixWorld()}return{camera:e,resize:r,update:h,end:()=>({dist:Math.exp(Mr.logDist(1))*t,fov:Mr.fov(1)*(n?1.25:1)})}}var Jr={w:1,h:.6},sn={z:-1.2,r:.32,back:-1.3},pw=[[[968,180],[1028,168],[1183,268]],[[1218,292],[1271,323],[1311,513]],[[1318,545],[1332,603],[1222,778]],[[1211,795],[1177,849],[968,895]],[[960,898],[893,912],[714,797]],[[703,790],[650,752],[607,556]],[[601,531],[588,473],[692,312]],[[712,278],[747,230],[925,190]]],mw=`
  uniform vec3 uEye;      // the camera, from the glass
  uniform vec4 uPortal;   // the glass: half its width and height, how far it is open, whether it still holds
  uniform sampler2D uRoom;
  void glass(vec3 p) {
    if (uPortal.w < 0.5) return;
    vec2 g = uEye.xy + (p.xy - uEye.xy) * (uEye.z / (uEye.z - p.z));
    if (abs(g.x) > uPortal.x || abs(g.y) > uPortal.y * uPortal.z) discard;
  }
  vec2 roomUv(vec2 p) { return vec2(0.5, 0.5) + p * vec2(${(370/sn.r/1920).toFixed(5)}, ${(370/sn.r/1080).toFixed(5)}); }
  // light as a lens and film would show it: the brightest parts go soft instead of flat
  vec3 film(vec3 c) { c = max(c, 0.0); return c * (1.0 + c * 0.16) / (1.0 + c * 0.86) * 1.02; }
`,wa="#include <colorspace_fragment>",gw={vertex:`
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    uniform float uNight;   // (as the page's own dark, #050507; the deeper in, the blacker)
    uniform float uVeil;
    varying vec3 vP;
    void main() {
      glass(vP);
      vec2 q = uEye.xy + (vP.xy - uEye.xy) * ((uEye.z - ${sn.back.toFixed(2)}) / (uEye.z - vP.z));
      vec3 air = texture2D(uRoom, roomUv(q)).rgb * uVeil * (1.0 - smoothstep(0.9, 1.1, length(q) / ${sn.r.toFixed(2)}));
      gl_FragColor = vec4(film(air) + vec3(0.00152, 0.00152, 0.00212) * uNight, 0.0);
      ${wa}
    }`},vw={vertex:`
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
      ${wa}
    }`},xw={vertex:`
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    uniform sampler2D uNoise;
    varying vec3 vP;
    void main() {
      glass(vP);
      vec2 q = vP.xy / ${sn.r.toFixed(2)};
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
    }`},bw={vertex:`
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
      float deep = clamp((${(sn.z+.062).toFixed(3)} - vP.z) / 0.15, 0.0, 1.0);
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
        vec3 into = refract(view, n, 0.66), q = vP + into * ((${sn.back.toFixed(2)} - vP.z) / min(into.z, -0.12));
        c = texture2D(uRoom, roomUv(q.xy * 0.9), 1.5).rgb * vec3(0.9, 0.35, 0.45) * (0.35 + 0.65 * deep);
        c += vec3(1.0, 0.045, 0.24) * exp(-deep * 5.0) * (0.55 + 0.7 * thread) + vec3(1.0, 0.45, 0.72) * exp(-deep * 26.0);
        c += vec3(0.75, 0.03, 0.18) * smoothstep(0.90, 1.0, deep);   // (and again where it leaves at the back)
      }
      c = mix(c, around(r), min(fresnel * (vFace > 1.5 ? 1.0 : 1.5), 1.0));
      gl_FragColor = vec4(c, 0.0);
      ${wa}
    }`},yw={vertex:`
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
      float near = exp(-(length(vP.xy) - ${sn.r}) * 1.3) * mix(1.1, 0.7, clamp(1.0 + vP.z / 1.2, 0.0, 1.0));
      vec3 c = (vec3(1.0, 0.035, 0.13) * core + vec3(0.7, 0.0, 0.06) * glow) * (1.0 - x) * ends * vSoft * near * (0.45 + 1.3 * vAt.z * vAt.z);
      gl_FragColor = vec4(c, 0.0);
      ${wa}
    }`},Qr=256;function _w(){let i=new Uint8Array(Qr*Qr*4),e=(o,a)=>{let c=(l,u)=>Pn((l%o+o)%o+(u%o+o)%o*57.3+a);return(l,u)=>{let h=l*o/Qr,f=u*o/Qr,d=Math.floor(h),m=Math.floor(f),v=Bt(h-d),g=Bt(f-m);return gn(gn(c(d,m),c(d+1,m),v),gn(c(d,m+1),c(d+1,m+1),v),g)}},t=[e(6,3),e(17,11),e(43,29)],n=[e(19,71),e(47,83)],r=[e(19,97),e(47,113)];for(let o=0,a=0;o<Qr;o++)for(let c=0;c<Qr;c++,a+=4)i[a]=255*(t[0](c,o)*.5+t[1](c,o)*.3+t[2](c,o)*.2),i[a+1]=255*(n[0](c,o)*.6+n[1](c,o)*.4),i[a+2]=255*(r[0](c,o)*.6+r[1](c,o)*.4),i[a+3]=255*Pn(c*1.7+o*311.3);let s=new $i(i,Qr,Qr);return s.wrapS=s.wrapT=Xn,s.minFilter=mn,s.magFilter=vn,s.generateMipmaps=!0,s.needsUpdate=!0,s}var rf=(i,e)=>{let t=new Ft;for(let[n,[r,s]]of Object.entries(i))t.setAttribute(n,new gt(r,s));return e&&t.setIndex(e),t};function ww(){let i=[],e=[],t=[],n=[],r=sn.r/370,s=sn.z+.062,o=sn.z+.05,a=sn.z-.09,c=.005,l=(h,f,d,m)=>{i.push(...h),e.push(...f),t.push(...d),n.push(m)},u=(h,f)=>Math.hypot(f[0]-h[0],f[1]-h[1]);for(let h of pw){let f=h.map(([b,M])=>[(b-960)*r,(540-M)*r]);(f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])<0&&(f=[f[0],f[2],f[1]]);let d=Math.abs((f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])),m=[u(f[1],f[2]),u(f[2],f[0]),u(f[0],f[1])],v=m[0]+m[1]+m[2],g=d/v,p=[0,1].map(b=>(m[0]*f[0][b]+m[1]*f[1][b]+m[2]*f[2][b])/v),y=(b,M)=>[gn(b[0],p[0],M),gn(b[1],p[1],M)],x=c/g;f.forEach((b,M)=>{let S=[0,0,0].map(()=>g*x);S[M]=d/m[M]*(1-x)+g*x,l([...y(b,x),s],[0,0,1],S,2)});for(let b=0;b<3;b++){let M=f[b],S=f[(b+1)%3],E=u(M,S),C=[(S[1]-M[1])/E,-(S[0]-M[0])/E],w=(_,A,D)=>{for(let L of[0,1,2,0,2,3])l(_[L],A,[L%3?0:1,1,1],D)};w([[...y(M,x),s],[...M,o],[...S,o],[...y(S,x),s]],[C[0]*.88,C[1]*.88,.475],1),w([[...M,o],[...y(M,.12),a],[...y(S,.12),a],[...S,o]],[...C,0],0)}}return rf({position:[i,3],normal:[e,3],aEdge:[t,3],aFace:[n,1]})}function Mw(i){let e=[],t=[],n=[],r=[],s=1,o=()=>Pn(s++*1.37);for(let a=0;a<i;a++){let c=o()*Math.PI*2,l=sn.r*(1.12+2.6*o()**1.6),u=gn(-.12,sn.z+.06,o()**.8),h=o(),f=Math.cos(c)*l,d=Math.sin(c)*l,m=u,v=c+Math.PI/2+(o()-.5)*1.4,g=4+Math.floor(o()*6),p=.007+.016*o()**2,y=[];for(let b=0;b<=g;b++)y.push([f,d,m]),v+=(o()-.5)*2.1,f+=Math.cos(v)*p,d+=Math.sin(v)*p,m+=(o()-.5)*p;let x=new pr(y.map(b=>new F(...b))).getPoints(g*3);x.forEach((b,M)=>{let S=M<x.length-1?x[M+1]:b.clone().multiplyScalar(2).sub(x[M-1]);for(let E of[-1,1])e.push(b.x,b.y,b.z),t.push(S.x,S.y,S.z),n.push(E,M/(x.length-1),h);if(M){let E=e.length/3;r.push(E-4,E-3,E-2,E-2,E-3,E-1)}})}return rf({position:[e,3],aNext:[t,3],aAt:[n,3]},r)}function Ew(i){let e=[],t=[];for(let n=0;n<i;n++){let r=-gn(9,19,Pn(n*2.13+5)),s=-r/12;e.push((Pn(n*1.37+9)-.5)*18*s,(Pn(n*3.91+2)-.5)*11*s,r),t.push(Pn(n*5.7+1)**1.6)}return rf({position:[e,3],aBright:[t,1]})}var xp={transparent:!0,depthWrite:!1,blending:Vi,blendSrc:ni,blendDst:li,blendSrcAlpha:Ps,blendDstAlpha:li},Sw={transparent:!0,depthWrite:!1,blending:Vi,blendEquation:Lh,blendSrc:ni,blendDst:ni};function bp({renderer:i,glass:e,coarse:t=!1,picture:n,onPicture:r=()=>{}}){let s=new cn;s.matrixWorldAutoUpdate=!1;let o=new yn;o.colorSpace=Xt,o.anisotropy=8,o.generateMipmaps=!0,o.minFilter=mn,o.wrapS=o.wrapT=_s;let a=A=>new Promise(D=>{let L=new Image;L.decoding="async",L.onload=()=>D(L),L.onerror=()=>D(null),L.src=A}),c=Promise.resolve(n()).then(A=>A&&a(A)).then(A=>{A&&(o.image=A,o.needsUpdate=!0),r()}),l={uEye:{value:new F(0,0,3)},uPortal:{value:new Et(Jr.w/2,Jr.h/2,0,1)},uVeil:{value:1},uNight:{value:1},uStars:{value:1},uDot:{value:1},uRoom:{value:o},uNoise:{value:_w()},uView:{value:new Ee(1,1)}},u=({vertex:A,fragment:D},L={})=>new Rt({uniforms:l,vertexShader:A,fragmentShader:mw+D,toneMapped:!1,...L}),h=(A,D)=>(A.frustumCulled=!1,A.renderOrder=D,s.add(A),A),f=h(new Ge(new Nt(9,8).translate(0,0,sn.back-.4),u(gw,{depthWrite:!1})),1);h(new Bi(Ew(210),u(vw,xp)),2);let d=[h(new Ge(new Nt(4.6,4.2).translate(0,0,sn.back),u(xw,xp)),3),h(new Ge(ww(),u(bw)),4),h(new Ge(Mw(t?380:460),u(yw,{...Sw,side:Dt})),5)],m=new Wr([[-1,-1],[1,-1],[1,1],[-1,1]].map(([A,D])=>new Ee(A*(Jr.w/2+.012),D*(Jr.h/2+.012))));m.holes.push(new As([[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,D])=>new Ee(A*(Jr.w/2-.004),D*(Jr.h/2-.004)))));let v=h(new Ge(new bo(m),new Rt({vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`void main() { gl_FragColor = vec4(0.0012, 0.0012, 0.0016, 0.0);
${wa}
}`,toneMapped:!1})),6);e&&h(e.mesh,7);let g={W:1180,H:770,open:.8},p=()=>1;function y(A,D,L,N){let I=D/2/Math.tan(L*Math.PI/360);Object.assign(g,{W:A,H:D,open:Math.min(Jr.w*I/A,Jr.h*I/D)*.985}),p=Qi([[0,N],[.2857,gn(g.open,N,.72)],[.5714,g.open*.98],[.7571,.02],[.8857,sn.z+.28],[1,sn.z-.35],[1.4286,sn.z-.4]]),l.uView.value.set(A,D)}let x={z:0,lean:0,near:.5};function b({fly:A=0}){return x.z=p(A),x.lean=Bt(dt(A,.029,.3)),x.near=gn(.5,.02,Bt(dt(A,.071,.43))),x}let M=new Zt,S=new pt,E=new F,C={x:0,y:0,r:0};M.matrixAutoUpdate=M.matrixWorldAutoUpdate=!1;function w({fly:A=0},D,L,N){b({fly:A});let I=l,k=x.z>g.open,te=I.uEye.value.setFromMatrixPosition(D.matrixWorld).sub(L);M.matrixWorld.copy(D.matrixWorld).setPosition(te);let B=.92/Math.max(te.z,.5)*(k?1:0);S.set(1,0,te.x*B,0,0,1,te.y*B,0,0,0,1,0,0,0,0,1),M.matrixWorldInverse.copy(M.matrixWorld).invert().multiply(S),M.matrixWorld.copy(M.matrixWorldInverse).invert(),te.setFromMatrixPosition(M.matrixWorld),M.projectionMatrix.copy(D.projectionMatrix),M.projectionMatrixInverse.copy(D.projectionMatrixInverse),I.uPortal.value.z=N,I.uPortal.value.w=k?1:0;for(let se of d)se.visible=x.z>sn.back;return f.visible=x.z>sn.z,v.visible=k&&N>.99,e&&(e.mesh.visible=x.z>.1,e.fade(1-Bt(dt(A,.086,.343)))),I.uVeil.value=Bt(dt(x.z,sn.z+.05,sn.z+1.2))*.6,I.uNight.value=1-Bt(dt(A,.55,.9)),I.uStars.value=1-Bt(dt(A,.84,1)),I.uDot.value=i.getPixelRatio(),s.updateMatrixWorld(),window.DustState&&_(window.DustState),k}function _(A){let{W:D,H:L}=g,N=Math.hypot(D,L);Object.assign(C,{x:D/2,y:L/2,r:N}),x.z>sn.z+.05&&(E.set(0,0,sn.z).project(M),C.x=(.5+E.x/2)*D,C.y=(.5-E.y/2)*L,E.set(sn.r*.9,0,sn.z).project(M),C.r=Math.min(N,(.5+E.x/2)*D-C.x)),A.mouth=C}return{scene:s,camera:M,place:g,ready:c,layout:y,view:b,update:w,get night(){return l.uNight.value},pictures:{room:o,noise:l.uNoise.value,back:sn.back,scale:370/sn.r/1920},textures:()=>[o,l.uNoise.value,...e?e.textures:[]],dispose(){s.traverse(A=>{A.geometry?.dispose(),A.material?.dispose()});for(let A of this.textures())A.dispose()}}}var yp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Tw=new ti(-1,1,1,-1,0,1),sf=class extends Ft{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},Aw=new sf,es=class{constructor(e){this._mesh=new Ge(Aw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Tw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var To=class extends Ai{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zh.clone(e.uniforms),this.material=new Rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new es(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ma=class extends Ai{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},al=class extends Ai{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var cl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new Qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new To(yp),this.copyPass.material.blending=Ki,this.clock=new jc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ma!==void 0&&(o instanceof Ma?n=!0:o instanceof al&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ll=class extends Ai{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new st}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var Rw=`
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
  }`,Cw=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,Pw=`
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
  }`,Iw=`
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
  }`,Lw={uniforms:{tDiffuse:{value:null},resolution:{value:new Ee(1/1024,1/512)}},vertexShader:`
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
    }`},Dw=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ul=(i,e)=>new Rt({vertexShader:Dw,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}),of=class extends Ai{constructor({strength:e=.32,threshold:t=1,knee:n=.5}={}){super();let r=()=>new Qt(4,4,{type:xn,depthBuffer:!1});this.near=[r(),r()],this.far=[r(),r()],this.bright=ul(Rw,{tDiffuse:{value:null},uTexel:{value:new Ee},uThreshold:{value:t},uKnee:{value:n}}),this.down=ul(Cw,{tDiffuse:{value:null},uTexel:{value:new Ee}}),this.blur=ul(Pw,{tDiffuse:{value:null},uDir:{value:new Ee}}),this.composite=ul(Iw,{tDiffuse:{value:null},tNear:{value:null},tFar:{value:null},uStrength:{value:e},uGrade:{value:0}}),this.composite.toneMapped=!1,this.quad=new es(this.bright),this.glowing=!0}setSize(e,t){let n=Math.max(2,Math.round(e/4)),r=Math.max(2,Math.round(t/4)),s=Math.max(2,Math.round(e/16)),o=Math.max(2,Math.round(t/16));this.near.forEach(a=>a.setSize(n,r)),this.far.forEach(a=>a.setSize(s,o)),this.srcSize=[e,t]}_run(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}_blur(e,t,n,r){let[s,o]=t;this.blur.uniforms.uDir.value.set(1/n,0),this.blur.uniforms.tDiffuse.value=s.texture,this._run(e,this.blur,o),this.blur.uniforms.uDir.value.set(0,1/r),this.blur.uniforms.tDiffuse.value=o.texture,this._run(e,this.blur,s)}render(e,t,n){let[r,s]=this.srcSize,[o,a]=[this.near[0].width,this.near[0].height],[c,l]=[this.far[0].width,this.far[0].height];this.glowing&&this._glow(e,n,r,s,o,a,c,l);let u=this.composite.uniforms;u.tDiffuse.value=n.texture,u.tNear.value=this.near[0].texture,u.tFar.value=this.far[0].texture,this._run(e,this.composite,this.renderToScreen?null:t)}_glow(e,t,n,r,s,o,a,c){this.bright.uniforms.tDiffuse.value=t.texture,this.bright.uniforms.uTexel.value.set(1/n,1/r),this._run(e,this.bright,this.near[0]),this._blur(e,this.near,s,o),this.down.uniforms.tDiffuse.value=this.near[0].texture,this.down.uniforms.uTexel.value.set(1/s,1/o),this._run(e,this.down,this.far[0]),this._blur(e,this.far,a,c),this._blur(e,this.far,a,c)}dispose(){[...this.near,...this.far].forEach(e=>e.dispose()),[this.bright,this.down,this.blur,this.composite].forEach(e=>e.dispose()),this.quad.dispose()}},_p={[Fh]:"LINEAR_TONE_MAPPING",[Uh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Gi]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING"};function wp(i,e){let t=`${e.toneMapping}|${e.outputColorSpace}`;i.userData.outputKey!==t&&(i.userData.outputKey=t,i.defines={},Vt.getTransfer(e.outputColorSpace)===Jt&&(i.defines.SRGB_TRANSFER=""),_p[e.toneMapping]&&(i.defines[_p[e.toneMapping]]=""),i.needsUpdate=!0)}var af=class extends Ai{constructor(e){super(),this.needsSwap=!1,this.draw=e}render(e,t,n){e.setRenderTarget(this.renderToScreen?null:n),this.draw()}};function Mp(i,e,t,n){let r=new Qt(4,4,{type:xn,samples:0}),s=new cl(i,r),o=new ll(e,t),a=new af(n);s.addPass(o),s.addPass(a);let c=new of;s.addPass(c),wp(c.composite,i);let l=new To(Lw);return s.addPass(l),{render(u,h){o.enabled=c.glowing=u,a.enabled=h,s.render()},sceneTarget:r,programs(){return wp(c.composite,i),[[c.bright,!1],[c.down,!1],[c.blur,!1],[c.composite,!l.enabled],[l.material,!0]]},setSize(u,h,f){s.setPixelRatio(f),s.setSize(u,h),l.enabled=f<1.75,l.material.uniforms.resolution.value.set(1/(u*f),1/(h*f))},setBloom:u=>c.enabled=u,setGrade:u=>c.composite.uniforms.uGrade.value=u,dispose:()=>s.dispose()}}function Ep(){let i=new Rt({transparent:!0,depthWrite:!1,blending:Nn,uniforms:{uOpacity:{value:0},uReveal:{value:0},uColor:{value:new st(ii.amber)}},vertexShader:`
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
      }`}),e=new Ge(new Nt(140,140),i);return e.rotation.x=-Math.PI/2,e.position.y=-.62,e.renderOrder=-1,e.frustumCulled=!1,{group:e,update(t){i.uniforms.uReveal.value=gn(0,60,Bt(dt(t,...kt.grid)));let n=gn(1,.22,Bt(dt(t,.14,.3)));i.uniforms.uOpacity.value=n*(1-Bt(dt(t,...kt.unity)))}}}var Ea=new F;function Ri(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Ea.copy(e),Ea[n]=0,Ea.normalize();let l=.5*o/(o+a),u=1-Ea.angleTo(i)/c;return Math.sign(Ea[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Ao=class extends jn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new F,c=new F,l=new F(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,m=new F,v=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*s,u[g+1]=l.y*Math.sign(a.y)+c.y*s,u[g+2]=l.z*Math.sign(a.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=Ri(m,c,"z","y",s,n),f[p+1]=1-Ri(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),f[p+0]=1-Ri(m,c,"z","y",s,n),f[p+1]=1-Ri(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),f[p+0]=1-Ri(m,c,"x","z",s,e),f[p+1]=Ri(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Ri(m,c,"x","z",s,e),f[p+1]=1-Ri(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),f[p+0]=1-Ri(m,c,"x","y",s,e),f[p+1]=1-Ri(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),f[p+0]=Ri(m,c,"x","y",s,e),f[p+1]=1-Ri(m,c,"y","x",s,t);break}}};function Tp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Ft,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=Sp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let m=Sp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Sp(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Kt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function cf(i,e){if(e===$0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ya||e===$c){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ya)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var lf=new Map;function uf(i,e,t,n,r){let s=`${i},${e},${t},${n},${r}`,o=lf.get(s);return o||lf.set(s,o=new Ao(i,e,t,n,r)),new Ft().copy(o)}function Rp(){lf.clear()}var Ap=()=>new Es({color:ii.amber,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});function Ht({size:i,at:e=[0,0,0],material:t,radius:n=.04,wire:r=!0,keepWire:s=0,fx:o="drop",drop:a=3,dir:c=new F(0,-3,0),geometry:l=null,shadow:u=!0}){let[h,f,d]=i,m=l;if(!m){let M=Math.max(.004,Math.min(n,Math.min(h,f,d)/2-.002));m=uf(h,f,d,M>.03?3:2,M),m.translate(0,f/2,0)}let v=t.clone();v.alphaHash=!0,v.transparent=!1,v.opacity=0;let g=new Ge(m,v);g.receiveShadow=!0,g.userData.shadowCaster=u;let p=new At;p.add(g),p.position.set(e[0],e[1],e[2]),p.visible=!1;let y=null;if(r==="edges")y=new Ss(new da(m,25),Ap()),p.add(y);else if(r){let M=new jn(h,f,d).translate(0,f/2,0);y=new Ss(new da(M),Ap()),M.dispose(),p.add(y)}let x=p.position.clone();function b(M){let S=M>5e-4;if(p.visible=S,!S)return;let E=dt(M,.06,.8);switch(o){case"drop":{p.position.y=x.y+a*(1-tf(E));let C=Math.sin(Math.PI*dt(M,.62,.9));p.scale.y=1-.035*C;break}case"rise":p.scale.y=Math.max(.001,wo(dt(M,.04,.85)));break;case"slide":p.position.copy(x).addScaledVector(c,1-tf(E));break;case"pop":p.scale.setScalar(Math.max(.001,il(dt(M,.04,.8),1.2)));break}if(v.opacity=Bt(dt(M,.34,.8)),g.castShadow=u&&M>.6,y){let C=Bt(dt(M,.02,.2)),w=Bt(dt(M,.68,1));y.material.opacity=C*(1-(1-s)*w)*.9}}return{root:p,mesh:g,mat:v,set:b,rest:x}}function Ct(i,e,t={}){return Ht({size:[1,1,1],geometry:i,material:e,wire:!1,fx:"drop",drop:2.4,shadow:!1,...t})}function zn(i){let e=Tp(i.map(t=>t.index?t.toNonIndexed():t));return i.forEach(t=>t.dispose()),e}function ri(i,e,t,n=.55){let r=t>1?e/(t-1)*n:0;return dt(i,r,r+1-n)}var Cp={blender:{color:"#E87D0D",path:"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"},unity:{color:"#FFFFFF",path:"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"}};var Fw='"Inter", "Segoe UI", system-ui, sans-serif';function Pp(i,e,t,n,r,s=1){let o=Cp[e];i.save(),i.translate(t,n),i.scale(r/24,r/24),i.globalAlpha=s,i.fillStyle=o.color,i.fill(new Path2D(o.path)),i.restore()}var Ip=(i,e,t,n,r,s)=>{if(i.roundRect){i.roundRect(e,t,n,r,s);return}s=Math.min(s,n/2,r/2),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()},Ut=(i,e,t,n,r,s,o=0)=>{i.fillStyle=s,o?(i.beginPath(),Ip(i,e,t,n,r,o),i.fill()):i.fillRect(e,t,n,r)},Bn=(i,e,t,n,r,s,o=500,a="left")=>{i.font=`${o} ${r}px ${Fw}`,i.fillStyle=s,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)};function Lp(i,e,t,n,{fill:r,line:s,outline:o,lit:a}){let c=(u,h,f)=>[e+(u-f)*n*.866,t+(u+f)*n*.5-h*n],l=(u,h,f,d=1.5)=>{i.beginPath(),u.forEach(([m,v],g)=>g?i.lineTo(m,v):i.moveTo(m,v)),i.closePath(),h&&(i.fillStyle=h,i.fill()),f&&(i.strokeStyle=f,i.lineWidth=d,i.stroke())};l([c(-1,0,-1),c(1,0,-1),c(1,0,1),c(-1,0,1)],r.floor,s),l([c(-1,0,-1),c(1,0,-1),c(1,1,-1),c(-1,1,-1)],r.wallB,s),l([c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1)],r.wallA,s),l([c(-.95,0,-.6),c(-.8,0,-.6),c(-.8,.3,-.6),c(-.95,.3,-.6)],null,null),l([c(-.95,.28,-.6),c(-.8,.28,-.6),c(-.8,.28,.6),c(-.95,.28,.6)],r.desk,s),l([c(-.3,.28,.1),c(.4,.28,.1),c(.4,.28,.6),c(-.3,.28,.6)],r.desk,o||s,o?2.6:1.5),a&&(i.fillStyle=a,i.beginPath(),i.arc(...c(0,.5,.4),n*.05,0,7),i.fill())}function Ro(){return Yn((i,e,t)=>{Ut(i,0,0,e,t,"#232323"),Ut(i,0,0,e,40,"#1d1d1d"),Pp(i,"blender",12,7,26),["File","Edit","Render","Window","Help"].forEach((c,l)=>Bn(i,c,56+l*62,20,15,"#c9c9c9")),["Layout","Modeling","Sculpting","Shading"].forEach((c,l)=>{Ut(i,e-380+l*92,8,84,26,l===1?"#3f3f3f":"#2b2b2b",6),Bn(i,c,e-338+l*92,21,13,l===1?"#f0f0f0":"#a8a8a8",500,"center")});let n=50,r=46,s=e-50-270,o=t-46-90,a=i.createLinearGradient(0,r,0,r+o);a.addColorStop(0,"#404040"),a.addColorStop(1,"#565656"),i.fillStyle=a,i.fillRect(n,r,s,o),i.save(),i.beginPath(),i.rect(n,r,s,o),i.clip(),i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=1;for(let c=-14;c<=14;c++)i.beginPath(),i.moveTo(n+s/2+c*60,r+o*.52),i.lineTo(n+s/2+c*200,r+o),i.stroke();for(let c=0;c<9;c++){let l=r+o*.52+c*c*o*.5/60;i.beginPath(),i.moveTo(n,l),i.lineTo(n+s,l),i.stroke()}i.strokeStyle="rgba(203,68,68,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(n,r+o*.78),i.lineTo(n+s,r+o*.7),i.stroke(),i.strokeStyle="rgba(112,171,58,0.85)",i.beginPath(),i.moveTo(n+s*.52,r+o*.5),i.lineTo(n+s*.62,r+o),i.stroke(),Lp(i,n+s*.5,r+o*.5,150,{fill:{floor:"#6a6a6a",wallA:"#7a7a7a",wallB:"#8b8b8b",desk:"#a0a0a0"},line:"rgba(30,30,30,0.9)",outline:"#f5a623"}),i.restore(),Bn(i,"User Perspective",n+12,r+16,12,"rgba(255,255,255,0.7)"),Bn(i,"(1) Lab",n+12,r+32,11,"rgba(255,255,255,0.5)");for(let c=0;c<9;c++)Ut(i,10,54+c*42,30,30,c===1?"#4772b3":"#333",5);Ut(i,e-264,46,264,210,"#282828"),Bn(i,"Scene Collection",e-250,62,13,"#dcdcdc",600),["Lab","Walls","Desks","Chairs","Workstation","Monitor","Headset"].forEach((c,l)=>{Ut(i,e-250+(l?14:0),82+l*22,6,6,l===5?"#f5a623":"#7a7a7a",3),Bn(i,c,e-236+(l?14:0),86+l*22,12,l===5?"#f5a623":"#bcbcbc")}),Ut(i,e-264,262,264,t-262-90,"#2b2b2b"),["Location","Rotation","Scale"].forEach((c,l)=>{Bn(i,c,e-250,286+l*60,12,"#c4c4c4",600);for(let u=0;u<3;u++)Ut(i,e-250+u*78,298+l*60,72,22,"#3d3d3d",4)}),Ut(i,0,t-84,e,84,"#262626");for(let c=0;c<40;c++)Ut(i,60+c*22,t-60,1,c%5?8:16,"#555");[180,320,470,640].forEach(c=>{i.save(),i.translate(c,t-30),i.rotate(Math.PI/4),Ut(i,-6,-6,12,12,"#f5a623"),i.restore()})},1024,640)}function hl(){return Yn((i,e,t)=>{Ut(i,0,0,e,t,"#383838"),Ut(i,0,0,e,44,"#282828"),Pp(i,"unity",12,8,28),["File","Edit","Assets","GameObject","Window"].forEach((c,l)=>Bn(i,c,56+l*70,22,14,"#cfcfcf")),Ut(i,e/2-70,8,44,28,"#4c8be6",5),i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2-55,15),i.lineTo(e/2-55,29),i.lineTo(e/2-43,22),i.fill(),Ut(i,e/2-20,8,44,28,"#4a4a4a",5),Ut(i,e/2+28,8,44,28,"#4a4a4a",5),Ut(i,0,44,200,t-44-190,"#2f2f2f"),Bn(i,"Hierarchy",12,62,13,"#e0e0e0",600),[["SampleScene",0],["Lab",1],["Walls",2],["Desks",2],["XR Origin",1],["Workstation",1],["Monitor",2],["Headset",2]].forEach(([c,l],u)=>{c==="Monitor"&&Ut(i,0,78+u*24,200,24,"#2c5d87"),Bn(i,c,16+l*16,91+u*24,13,c==="Monitor"?"#ffffff":"#c8c8c8")});let r=204,s=e-204-270,o=t-44-190,a=i.createLinearGradient(0,44,0,44+o);a.addColorStop(0,"#4b6f97"),a.addColorStop(1,"#a9bccd"),i.fillStyle=a,i.fillRect(r,44,s,o),i.save(),i.beginPath(),i.rect(r,44,s,o),i.clip(),Lp(i,r+s*.5,44+o*.55,165,{fill:{floor:"#6f747e",wallA:"#c9c2b6",wallB:"#d6cfc2",desk:"#c79f6e"},line:"rgba(20,24,32,0.55)",outline:"#ff9f1a",lit:"#ffd28a"}),i.restore(),Bn(i,"Scene",r+10,62,13,"#e6e6e6",600),i.strokeStyle="#e04b4b",i.lineWidth=3,i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-30,108),i.stroke(),i.strokeStyle="#7fc043",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-60,62),i.stroke(),i.strokeStyle="#4c8be6",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-88,110),i.stroke(),Ut(i,e-266,44,266,t-44-190,"#2f2f2f"),Bn(i,"Inspector",e-254,62,13,"#e0e0e0",600),Bn(i,"Monitor",e-254,92,15,"#ffffff",600),["Transform","Mesh Renderer","XR Simple Interactable"].forEach((c,l)=>{Ut(i,e-258,112+l*88,250,26,"#3c3c3c",3),Ut(i,e-250,121+l*88,8,8,"#4c8be6",2),Bn(i,c,e-234,126+l*88,12,"#dcdcdc",600);for(let u=0;u<3;u++)Ut(i,e-250,146+l*88+u*18,232-u*40,9,"#454545",2)}),Ut(i,0,t-186,e,186,"#2b2b2b"),Bn(i,"Project",12,t-168,13,"#e0e0e0",600),["Models","Materials","Scenes","Scripts","Prefabs","XR"].forEach((c,l)=>{Ut(i,20+l*130,t-138,100,70,"#3a3a3a",6),Ut(i,20+l*130+28,t-128,44,34,"#7f8a99",4),Bn(i,c,70+l*130,t-50,12,"#cfcfcf",500,"center")})},1024,640)}function Co(i=0){return Yn((e,t,n)=>{Ut(e,0,0,t,n,"#1e1f24"),Ut(e,0,0,t,34,"#2a2b31"),Ut(e,0,34,220,n-34,"#232429");for(let s=0;s<14;s++)Ut(e,18+s%3*14,56+s*24,90+(s*37+i*11)%90,8,s===4?"#5b8fd9":"#4a4d57",3);let r=["#c586c0","#9cdcfe","#dcdcaa","#569cd6","#ce9178","#6a9955"];for(let s=0;s<24;s++){let o=250+(s%4===2?30:0)+(s%7===3?30:0);for(let a=0;a<3+(s+i)%3;a++){let c=40+((s+1)*(a+3)*37+i*17)%120;Ut(e,o,60+s*22,c,9,r[(s+a+i)%r.length],3),o+=c+12}}},1024,640)}function Dp(){return Yn((i,e,t)=>{Ut(i,0,0,e,t,"#f3f3ef");let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(0,0,0,0.05)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.lineCap="round",i.lineJoin="round",[[90,"Blender","#d0701a"],[380,"Unity","#2a2f3a"],[670,"XR","#2c6db4"]].forEach(([s,o,a])=>{i.strokeStyle=a,i.lineWidth=5,i.beginPath(),Ip(i,s,130,220,110,14),i.stroke(),i.font='600 44px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.fillText(o,s+110,188)}),i.strokeStyle="#333",i.lineWidth=5,[[318,372],[608,662]].forEach(([s,o])=>{i.beginPath(),i.moveTo(s,186),i.lineTo(o,186),i.moveTo(o-16,170),i.lineTo(o,186),i.lineTo(o-16,202),i.stroke()}),i.strokeStyle="#3a7a3a",i.lineWidth=4,i.strokeRect(120,300,220,150),i.beginPath(),i.moveTo(120,360),i.lineTo(230,360),i.lineTo(230,450),i.moveTo(230,300),i.lineTo(230,330),i.stroke(),i.strokeStyle="#a33",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(440,330+s*34),i.lineTo(600+s*53%110,330+s*34+(s%2*6-3)),i.stroke();i.fillStyle="#f7e27a",i.fillRect(760,300,130,120),i.strokeStyle="rgba(0,0,0,0.35)",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(776,332+s*20),i.lineTo(870-s%2*28,332+s*20),i.stroke()},1024,460,{redraw:!0})}function Fp(){return Yn((i,e,t)=>{let n=e/2;i.fillStyle="#f4f2ec",i.beginPath(),i.arc(n,n,n,0,7),i.fill(),i.strokeStyle="#2c2f38";for(let r=0;r<12;r++){let s=r/12*Math.PI*2;i.lineWidth=r%3?4:8,i.beginPath(),i.moveTo(n+Math.sin(s)*n*.78,n-Math.cos(s)*n*.78),i.lineTo(n+Math.sin(s)*n*.9,n-Math.cos(s)*n*.9),i.stroke()}i.lineCap="round",i.lineWidth=9,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(-1.05)*n*.5,n-Math.cos(-1.05)*n*.5),i.stroke(),i.lineWidth=6,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(.35)*n*.72,n-Math.cos(.35)*n*.72),i.stroke()},256,256)}function Up(i="#8f9bab"){return Yn((e,t,n)=>{Ut(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=4,e.strokeRect(6,6,t/2-9,n-12),e.strokeRect(t/2+3,6,t/2-9,n-12),e.fillStyle="rgba(0,0,0,0.42)";for(let r=0;r<2;r++)for(let s=0;s<6;s++)Ut(e,24+r*(t/2),34+s*12,t/2-48,5,"rgba(0,0,0,0.42)",2);Ut(e,t/2-22,n*.5,10,70,"#d9dbe0",4),Ut(e,t/2+12,n*.5,10,70,"#d9dbe0",4)},256,640)}function Np(i="#dedbd3"){return Yn((e,t,n)=>{Ut(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=4;for(let r=0;r<3;r++){let s=8+r*(n/3);e.strokeRect(8,s,t-16,n/3-12),Ut(e,t/2-40,s+(n/3-12)/2-4,80,8,"#8a8f99",4)}},256,256)}function kp(){return Yn((i,e,t)=>{for(let n=0;n<9;n++){let r=n/9*t;Ut(i,0,r,e,t/9-8,"#e6e2d8"),Ut(i,0,r+t/9-8,e,8,"rgba(60,55,45,0.55)")}},128,512)}function fl(){return Yn((i,e,t)=>{Ut(i,0,0,e,t,"#1b1c21");for(let n=0;n<5;n++)for(let r=0;r<16;r++)Ut(i,14+r*30,14+n*26,26,22,"#2e3038",4);Ut(i,110,118,260,22,"#2e3038",4)},512,160)}function Op(){return Yn((i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5f86b8"),n.addColorStop(.55,"#a9c1dc"),n.addColorStop(1,"#f0d9b5"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(70,86,100,0.55)";for(let r=0;r<14;r++){let s=40+r*53%60,o=24+r*37%70;i.fillRect(r*(e/14),t-o,s,o)}},1024,256)}function zp(){return Yn((i,e,t)=>{Ut(i,0,0,e,t,"#eef0f2"),i.strokeStyle="#3d6db0",i.lineWidth=2,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t*.45),i.lineTo(e*.55,t*.45),i.lineTo(e*.55,t-30),i.moveTo(e*.55,30),i.lineTo(e*.55,t*.22),i.stroke(),i.strokeStyle="#8fa8c8",i.lineWidth=1;for(let n=1;n<12;n++)i.beginPath(),i.moveTo(30+n*((e-60)/12),30),i.lineTo(30+n*((e-60)/12),t-30),i.stroke();i.fillStyle="#3d6db0",[[70,60],[150,60],[230,60],[e*.7,t*.7]].forEach(([n,r])=>i.fillRect(n,r,34,22))},512,320)}function Bp(){return Yn((i,e,t)=>{i.strokeStyle="rgba(226,181,63,0.95)",i.lineWidth=16,i.lineCap="butt";let n=20,r=130;[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([s,o,a,c])=>{i.beginPath(),i.moveTo(s+a*r,o),i.lineTo(s,o),i.lineTo(s,o+c*r),i.stroke()})},512,512)}function Hp({materials:i}){let e=new At,t=nl.half*2,n=Ht({size:[t+.4,.5,t+.4],at:[0,-.6,0],material:i.slab,radius:.08,fx:"slide",dir:new F(0,-6,0),shadow:!1}),r=Ht({size:[t+.46,.05,t+.46],at:[0,-.42,0],material:i.brass,radius:.012,fx:"slide",dir:new F(0,0,0),wire:!1,shadow:!1});e.add(n.root,r.root);let s=t,o=s*s,a=new jn(.985,.06,.985).translate(0,.03,0),c=new Gr(a,i.tile,o);c.receiveShadow=!0,c.frustumCulled=!1;let l=new Float32Array(o),u=[],h=new st(5659496),f=new st(6580856),d=new st;for(let b=0;b<s;b++)for(let M=0;M<s;M++){let S=b*s+M,E=b-s/2+.5,C=M-s/2+.5;u.push([E,C]),l[S]=Math.hypot(E-wn.workstation[0],C-wn.workstation[2])/9*.6+Pn(S)*.06,d.copy(h).lerp(f,((b+M)%2?.5:.1)+Pn(S+9)*.35),c.setColorAt(S,d)}e.add(c);let m=new un,v=-1;function g(b){if(b!==v){v=b;for(let M=0;M<o;M++){let S=dt(b,l[M],l[M]+.4),[E,C]=u[M],w=S<=0?1e-4:Math.max(1e-4,il(S,1.1));m.position.set(E,-.06-1.3*(1-wo(S)),C),m.scale.set(w,w,w),m.updateMatrix(),c.setMatrixAt(M,m.matrix)}c.instanceMatrix.needsUpdate=!0}}let p=Ht({size:[3.9,.02,3.3],at:[wn.workstation[0],0,wn.workstation[2]+.55],material:i.rug,radius:.008,fx:"drop",drop:2.2,wire:!1,shadow:!1});e.add(p.root);let y=new Gt({map:Bp(),transparent:!0,opacity:0,depthWrite:!1,color:12566463}),x=new Ge(new Nt(2.9,2.9),y);return x.rotation.x=-Math.PI/2,x.position.set(3.4,.004,3),x.renderOrder=1,e.add(x),{group:e,update(b){n.set(dt(b,...kt.slab)),r.set(dt(b,...kt.trim)),g(dt(b,...kt.tiles));let M=dt(b,...kt.rug);p.set(M),y.opacity=Bt(dt(M,.4,1))*.85},glow(b){p.mat.emissive.setRGB(.035,.001,.005).multiplyScalar(b)}}}function Ot(i,e,t,n=[0,0,0],r=.012,s=null){let o=Math.max(.003,Math.min(r,Math.min(i,e,t)/2-.001)),a=uf(i,e,t,o>.03?3:o>.012?2:1,o).translate(0,e/2,0);return s&&(s[0]&&a.rotateX(s[0]),s[1]&&a.rotateY(s[1]),s[2]&&a.rotateZ(s[2])),a.translate(n[0],n[1],n[2])}function Wi(i,e,t,n=[0,0,0],r=20){return new xo(i,e,t,r).translate(0,t/2,0).translate(n[0],n[1],n[2])}function hf(i,e=[0,0,0],t=10){return new qr(i,t,Math.max(6,t-2)).translate(e[0],e[1],e[2])}function dl(i,e){let t=new st(e),n=i.attributes.position.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r.set([t.r,t.g,t.b],s*3);return i.setAttribute("color",new Kt(r,3)),i}function Pt(i,e,t,n,r=0){return r&&i.rotateY(r),i.translate(e,t,n)}function Is(i,e,t,n,r=0){let s=new Nt(i.screen.w,i.screen.h).translate(0,i.screen.y,i.screen.z);return Pt(s,e,t,n,r)}var Sa=null;function Po(){return Sa||(Sa=Uw()),{base:Sa.base.clone(),fabric:Sa.fabric.clone()}}function Vp(){Sa=null}function Uw(){let i=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2,s=Ot(.34,.03,.05,[.17,.07,0],.01);s.rotateY(r),i.push(s);let o=Math.cos(r)*.34,a=-Math.sin(r)*.34;i.push(Wi(.035,.035,.05,[o,0,a],10))}let e=zn([...i,Wi(.032,.032,.34,[0,.08,0],12),Ot(.44,.03,.4,[0,.4,0],.01),Ot(.04,.24,.05,[0,.4,-.26],.01),Ot(.05,.04,.34,[-.29,.62,-.05],.015),Ot(.05,.04,.34,[.29,.62,-.05],.015),Ot(.03,.2,.03,[-.29,.44,-.05],.008),Ot(.03,.2,.03,[.29,.44,-.05],.008)]),t=zn([Ot(.5,.09,.48,[0,.42,.02],.04),Ot(.46,.5,.07,[0,.66,-.27],.04,[-.12,0,0])]);return{base:e,fabric:t}}function Ta(i,e){return{body:zn([Ot(i+.06,e+.06,.045,[0,.15,0],.02),Ot(.09,.16999999999999998,.05,[0,0,-.045],.01),Ot(.34,.02,.22,[0,0,0],.01)]),screen:{w:i,h:e,y:.15+.03+e/2,z:.0235},top:.15+e+.06}}var pl=()=>Ot(.46,.022,.16,[0,0,0],.008),ml=()=>Ot(.06,.028,.1,[0,0,0],.025);function ff(){return{base:Ot(.5,.02,.34,[0,0,0],.01),lid:Ot(.5,.33,.015,[0,.02,-.16],.008,[-.22,0,0])}}var ts=()=>zn([Wi(.045,.04,.1,[0,0,0],14),Ot(.02,.06,.03,[.06,.02,0],.008)]);function gl(){return{body:zn([Wi(.09,.1,.02,[0,0,0],16),Ot(.025,.42,.025,[0,.02,0],.008,[.15,0,0]),Ot(.025,.36,.025,[.04,.4,.06],.008,[-.75,0,0]),Wi(.02,.11,.14,[.04,.6,-.16],16).rotateX(0)]),bulb:hf(.035,[.04,.6,-.14],10)}}function df(i=1){let e=i,t=[],n=[5144395,6066002,4288066,6922330];for(let r=0;r<9;r++){let s=r/9*Math.PI*2+r*.7,o=(.1+r%3*.05)*e,a=hf(.13*e,[Math.cos(s)*o,(.32+r%4*.08)*e,Math.sin(s)*o],8);a.scale(1,1.25,1),t.push(dl(a,n[r%n.length]))}return t.push(dl(hf(.16*e,[0,.5*e,0],8),n[1])),{pot:zn([Wi(.15*e,.11*e,.24*e,[0,0,0],16),Wi(.155*e,.155*e,.03*e,[0,.24*e,0],16)]),leaves:zn(t)}}function Gp(){return{shell:zn([Ot(.4,.22,.26,[0,.02,0],.07),Ot(.46,.05,.04,[0,.13,-.12],.02)]),dark:zn([Ot(.33,.14,.02,[0,.06,.135],.03),Ot(.3,.13,.05,[0,.055,-.15],.04),new Cs(.17,.018,8,24,Math.PI).rotateX(Math.PI/2).translate(0,.14,-.28)])}}var pf=()=>zn([new Cs(.05,.011,8,20).rotateX(-.9).translate(0,.07,.03),new Oc(.022,.09,4,10).rotateX(Math.PI/2-.25).translate(0,.03,-.03)]);function Wp({materials:i}){let e=new At,t=nl.wallH,n=x=>(e.add(x.root),x),r=n(Ht({size:[.3,t,10.3],at:[-5.15,0,-.15],material:i.paint,radius:.02,fx:"rise"})),s=n(Ht({size:[10,t,.3],at:[0,0,-5.15],material:i.paint,radius:.02,fx:"rise"})),o=[],a=(x,b,M)=>{n(x),o.push({p:x,wallKey:b,order:M})},c=new F(.6,0,0),l=new F(0,0,.6);a(Ht({size:[.06,1.05,10],at:[-4.97,0,0],material:i.wainscot,radius:.015,fx:"slide",dir:c,wire:!1}),"wallA",0),a(Ht({size:[9.94,1.05,.06],at:[.03,0,-4.97],material:i.wainscot,radius:.015,fx:"slide",dir:l,wire:!1}),"wallB",0),a(Ht({size:[.09,.03,10],at:[-4.955,1.05,0],material:i.brass,radius:.01,fx:"slide",dir:c,wire:!1,shadow:!1}),"wallA",1),a(Ht({size:[9.94,.03,.09],at:[.03,1.05,-4.955],material:i.brass,radius:.01,fx:"slide",dir:l,wire:!1,shadow:!1}),"wallB",1),a(Ht({size:[.04,.12,10],at:[-4.93,0,0],material:i.baseboard,radius:.01,fx:"slide",dir:c,wire:!1}),"wallA",1),a(Ht({size:[9.94,.12,.04],at:[.03,0,-4.93],material:i.baseboard,radius:.01,fx:"slide",dir:l,wire:!1}),"wallB",1),a(Ht({size:[.36,.05,10.36],at:[-5.15,t,-.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallA",2),a(Ht({size:[10.06,.05,.36],at:[0,t,-5.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallB",2);let u=n(Ht({size:[.4,t+.06,.4],at:[-4.8,0,-4.8],material:i.paint,radius:.03,fx:"rise"})),h=di(Op(),.9),f=[],d=x=>(f.push(n(x)),x),m=d(Ht({size:[.02,1.62,6],at:[-4.985,1.1,-.7],material:h,radius:.004,fx:"slide",dir:new F(.4,0,0),wire:!1,shadow:!1})),v=(x,b,M=i.plasticWhite)=>d(Ht({size:x,at:b,material:M,radius:.01,fx:"drop",drop:1.2,wire:!1}));v([.1,.06,6.2],[-4.95,2.72,-.7]),v([.1,.05,6.2],[-4.95,1.08,-.7]),[-3.7,-1.7,.3,2.3].forEach(x=>v([.1,1.66,.07],[-4.95,1.08,x])),v([.26,.04,6.4],[-4.88,1.04,-.7],i.laminate),d(Ht({size:[.03,.62,6],at:[-4.93,2.1,-.7],material:di(kp(),.95),radius:.004,fx:"drop",drop:1,wire:!1,shadow:!1})),v([.1,.08,6.1],[-4.93,2.72,-.7],i.plasticWhite),d(Ht({size:[3,1.4,.03],at:[1.1,.95,-4.97],material:di(Dp(),1),radius:.008,fx:"slide",dir:new F(0,0,.5),wire:!1,shadow:!1})),v([3.1,1.5,.02],[1.1,.9,-4.99],i.steel),v([3,.04,.09],[1.1,.9,-4.93],i.steel),d(Ht({size:[.6,.6,.01],at:[3.95,2.72,-4.985],geometry:new zc(.3,40),material:di(Fp(),1),fx:"drop",drop:1,wire:!1,shadow:!1})),d(Ht({size:[.66,.66,.05],at:[3.95,2.72,-4.975],geometry:new Cs(.31,.03,8,40),material:i.brass,fx:"drop",drop:1,wire:!1,shadow:!1})),d(Ht({size:[1.3,2.2,.04],at:[3.85,0,-4.98],material:i.slab,radius:.006,fx:"slide",dir:new F(0,0,.5),wire:!1,shadow:!1})),v([.09,2.24,.14],[3.2,0,-4.93],i.woodDark),v([.09,2.24,.14],[4.5,0,-4.93],i.woodDark),v([1.4,.09,.14],[3.85,2.2,-4.93],i.woodDark);let g=d(Ht({size:[1.02,2.1,.05],at:[4.42,0,-4.86],geometry:Ot(1.02,2.1,.05,[-.51,0,0],.012),material:i.wood,radius:.012,fx:"drop",drop:1.4,wire:!1}));g.root.rotation.y=.62;let p=d(Ht({size:[.12,.04,.09],at:[4.42,1,-4.86],geometry:Ot(.12,.04,.09,[-.9,0,0],.01),material:i.brass,radius:.01,fx:"drop",drop:1.4,wire:!1,shadow:!1}));p.root.rotation.y=.62;let y={wallA:kt.wallA,wallB:kt.wallB,corner:kt.corner};return{group:e,update(x){let b=E=>dt(x,...y[E]);r.set(b("wallA")),s.set(b("wallB")),u.set(b("corner"));for(let{p:E,wallKey:C,order:w}of o)E.set(dt(b(C),.35+w*.12,.85+w*.08));let M=dt(x,...kt.glazing);f.forEach((E,C)=>E.set(ri(M,C,f.length,.7)));let S=Bt(dt(x,...kt.unity));m.mat.color.setScalar(m.mat.userData.picture=gn(.8,1.15,S))}}}async function qp({materials:i,rest:e}){let t=new At,n=wn.deskX,r=[],s=[],o=x=>(t.add(x.root),r.push(x),x),a=x=>(t.add(x.root),s.push(x),x),c=x=>o(Ht({size:[.76,.72,.04],at:[n,0,x],material:i.laminate,radius:.008,fx:"drop",drop:3.2})),l=wr(Np(),.6),u=x=>o(Ht({size:[.5,.68,.7],at:[n-.15,0,x],material:l,radius:.012,fx:"drop",drop:3.2}));c(2.67),u(1.9),c(.55),c(-1.65),u(-3.45),c(-3.97),o(Ht({size:[.84,.04,6.7],at:[n,.72,-.65],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1})),await e();let h=[{tex:Ro(),gain:.85},{tex:Co(1),gain:.85},{tex:hl(),gain:.85}],f=[-.12,.28,-.3],d=[-2.3,-.55,.95],m=fl(),v=[],g=[];for(let[x,b]of wn.deskStations.entries()){await e();let M=Ta(.86,.52);a(Ct(Pt(M.body,n-.05,.76,b,Math.PI/2),i.plastic,{shadow:!0})),a(Ct(Is(M,n-.05,.76,b,Math.PI/2),di(h[x].tex,h[x].gain),{shadow:!1})),a(Ct(Pt(pl(),n+.3,.76,b,Math.PI/2),wr(m,.5))),a(Ct(Pt(ml(),n+.3,.76,b+.36),i.plastic)),a(Ct(Pt(Ot(.22,.48,.46,[0,0,0],.02),n-.05,0,d[x],Math.PI/2),i.plastic,{drop:3})),await e();let S=Po();await e();let E=-Math.PI/2+f[x];a(Ct(Pt(S.base,n+1.15,0,b+.1,E),i.steelDark,{drop:3.4,shadow:!0})),a(Ct(Pt(S.fabric,n+1.15,0,b+.1,E),x===1?i.fabricBlue:i.fabric,{drop:3.4,shadow:!0}))}await e();let p=gl();a(Ct(Pt(p.body,n-.22,.76,wn.deskStations[0]-.62,Math.PI/2),i.steelDark));let y=a(Ct(Pt(p.bulb,n-.22,.76,wn.deskStations[0]-.62,Math.PI/2),i.lampBulb.clone(),{shadow:!1}));return v.push(y),g.push(new F(n-.02,1.35,wn.deskStations[0]-.5)),a(Ct(Pt(ts(),n+.28,.76,wn.deskStations[1]-.5),i.plasticWhite)),a(Ct(Pt(Ot(.22,.03,.3,[0,0,0],.004),n+.3,.76,wn.deskStations[1]+.55,.3),i.paper)),a(Ct(Pt(ts(),n+.25,.76,wn.deskStations[2]-.5,1.2),i.pot)),{group:t,lampPositions:g,bulbs:v,update(x){let b=dt(x,...kt.desks);r.forEach((S,E)=>S.set(ri(b,E,r.length,.6)));let M=dt(x,...kt.props);s.forEach((S,E)=>S.set(ri(M,E,s.length,.62)))}}}async function Xp({materials:i,rest:e}){let t=new At,n=[],r=[];[[-4.4,"#8593a6"],[-3.55,"#7c8f9c"]].forEach(([p,y])=>{let x=Ht({size:[.8,2,.55],at:[p,0,-4.68],material:wr(Up(y),.5,.25),radius:.015,fx:"rise"});t.add(x.root),n.push(x)}),await e();let s=-2.05,o=-4.76,a=[.02,.55,1.05,1.55,2.03],c=zn([Ot(.04,2.06,.38,[-.83,0,0],.006),Ot(.04,2.06,.38,[.83,0,0],.006),...a.map(p=>Ot(1.66,.03,.38,[0,p,0],.006))]),l=Ht({size:[1.7,2.06,.38],at:[s,0,o],geometry:c,material:i.steel,fx:"rise"});t.add(l.root),n.push(l),await e();let u=[9187129,3103372,3042127,8092546,13672762,3356223,13222836],h=[11636322,10846810,12294768],f=[5597834,7304320,4942691],d=[],m=0,v=()=>Pn(m++*1.37+3.1);for(let[p,y]of a.slice(0,4).entries()){let x=-.78,b=y+.03;for(;x<.7;){let M,S,E,C;if(p===0?(M=.28+v()*.12,S=.26+v()*.1,E=.3,C=f[Math.floor(v()*f.length)]):p===2&&v()>.4?(M=.28+v()*.14,S=.3+v()*.12,E=.32,C=h[Math.floor(v()*h.length)]):(M=.05+v()*.04,S=.3+v()*.12,E=.27,C=u[Math.floor(v()*u.length)]),x+M>.8)break;d.push(dl(Ot(M,S,E,[x+M/2,b,0],.004),C)),x+=M+(p===0||p===2?.04:.005),p>=1&&v()>.9&&(x+=.16),await e()}}let g=Ht({size:[1.7,1.7,.38],at:[s,0,o],geometry:zn(d),material:i.vertex,radius:.01,fx:"drop",drop:2.6,wire:!1});return t.add(g.root),r.push(g),{group:t,update(p){let y=dt(p,...kt.storage);n.forEach((x,b)=>x.set(ri(y,b,n.length,.5))),r.forEach(x=>x.set(dt(y,.55,1)))}}}async function jp({materials:i,rest:e}){let[t,,n]=wn.island,r=new At,s=[],o=[],a=d=>(r.add(d.root),s.push(d),d),c=d=>(r.add(d.root),o.push(d),d);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([d,m])=>a(Ht({size:[.07,.71,.07],at:[t+d,0,n+m],material:i.steelDark,radius:.012,fx:"drop",drop:3.2,wire:!1}))),a(Ht({size:[3.2,.05,1.1],at:[t,.71,n],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1}));let l=(d,m,v,g)=>{let p=new Nt(.46,.3).translate(0,.165,.009).rotateX(-.22).translate(0,.02,-.16);return Pt(p,d,m,v,g)};await e();let u=.76;c(Ct(Pt(Ot(1.5,.006,.95,[0,0,0],.002),t-.25,u,n,.12),wr(zp(),.9,0)));let h=ff(),f=ff();await e(),c(Ct(Pt(h.base,t-1.1,u,n+.28),i.steel)),c(Ct(Pt(h.lid,t-1.1,u,n+.28),i.steel)),c(Ct(l(t-1.1,u,n+.28,0),di(Co(3),.85),{shadow:!1})),await e(),c(Ct(Pt(f.base,t+1.15,u,n-.22,Math.PI),i.steel)),c(Ct(Pt(f.lid,t+1.15,u,n-.22,Math.PI),i.steel)),c(Ct(l(t+1.15,u,n-.22,Math.PI),di(Ro(),.85),{shadow:!1})),await e(),c(Ct(Pt(ts(),t+.55,u,n+.32,.8),i.plasticWhite)),c(Ct(Pt(ts(),t-.1,u,n-.36,2.1),i.pot));for(let[d,m,v,g]of[[t-.45,n+1.1,Math.PI-.2,i.fabric],[t+.75,n+1,Math.PI+.4,i.fabricBlue],[t+.2,n-1.05,.15,i.fabric]]){await e();let p=Po();await e(),c(Ct(Pt(p.base,d,0,m,v),i.steelDark,{drop:3.4,shadow:!0})),c(Ct(Pt(p.fabric,d,0,m,v),g,{drop:3.4,shadow:!0}))}return{group:r,update(d){let m=dt(d,...kt.island);s.forEach((g,p)=>g.set(ri(m,p,s.length,.5)));let v=dt(d,...kt.props);o.forEach((g,p)=>g.set(ri(v,p,o.length,.62)))}}}var Yp='"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif',Nw=1024,kw=614,mf={x:.895,y:.16,r:.085};function Ow(i,e,t,n,r,s="left"){let o=[...e].map(l=>i.measureText(l).width),a=o.reduce((l,u)=>l+u,0)+r*(e.length-1),c=s==="center"?t-a/2:s==="right"?t-a:t;[...e].forEach((l,u)=>{i.fillText(l,c,n),c+=o[u]+r})}function zw(i,e,t){i.textBaseline="alphabetic",i.fillStyle="#ff3355",i.beginPath(),i.arc(50,56,10,0,Math.PI*2),i.fill(),i.font=`700 28px ${Yp}`,i.fillStyle="rgba(255,240,240,0.92)",Ow(i,"REC",70,66,4),i.save(),i.font=`700 92px ${Yp}`,i.shadowColor="rgba(255,51,85,0.75)",i.shadowBlur=28,i.fillStyle="#fff3f3",i.fillText("NeuroMaze",40,t-48),i.restore()}var Bw=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Hw=`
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
`;function Kp(i,{w:e,h:t}){let n=Yn((h,f,d)=>zw(h,f,d),Nw,kw,{redraw:!0}),r={uChrome:{value:n},uOn:{value:0},uTime:{value:0},uHover:{value:0},uTap:{value:0},uFade:{value:1},uButton:{value:new F(mf.x,mf.y,mf.r)}},s=new Rt({uniforms:r,vertexShader:Bw,fragmentShader:Hw,toneMapped:!1,transparent:!0,depthWrite:!1,blending:Vi,blendSrc:ni,blendDst:li,blendSrcAlpha:Ps,blendDstAlpha:li}),o=new Ge(i);o.visible=!1;let a={mesh:new Ge(new Nt(e,t),s),textures:[n],fade(h){r.uFade.value=h}};a.mesh.frustumCulled=!1;let c=0,l=-1,u=0;return{mesh:o,glass:a,get open(){return r.uOn.value<.001?0:Math.max(Bt(dt(r.uOn.value,.08,.7)),.006)},setOn(h){r.uOn.value=h},setHover(h){c=h?1:0},press(){l=performance.now()},animate(h){let f=Math.min(.05,Math.max(0,h-u));u=h,r.uTime.value=h,r.uHover.value+=(c-r.uHover.value)*(1-Math.exp(-f*10)),r.uTap.value=l<0?0:Math.min(1,(performance.now()-l)/520),r.uTap.value>=1&&(l=-1)}}}async function Zp({materials:i,rest:e}){let[t,,n]=wn.workstation,r=wn.tableTop,s=new At,o=[],a=(w,_=s)=>(_.add(w.root),o.push(w),w),c=[];c.push(a(Ht({size:[2.8,.05,1.3],at:[t,r-.05,n],material:i.wood,radius:.012,fx:"drop",drop:2.6,keepWire:.1}))),[-1.32,1.32].forEach(w=>c.push(a(Ht({size:[.05,r-.05,1.1],at:[t+w,0,n],material:i.laminate,radius:.01,fx:"drop",drop:3.2})))),c.push(a(Ht({size:[2.56,.42,.03],at:[t,.26,n-.5],material:i.laminate,radius:.008,fx:"drop",drop:3.2,wire:!1})));let l=c.map(w=>w.mat.color.clone());await e();let[u,h]=wn.monitorRel,f=t+u,d=n+h,m=Ta(1,.6),v=new At;s.add(v),a(Ct(Pt(m.body,f,r,d),i.plastic,{shadow:!0}),v),a(Ct(Is(m,f,r,d),di(Ro(),.9),{shadow:!1}),v);let g=new Gt({map:hl(),transparent:!0,opacity:0,depthWrite:!1}),p=new Ge(Is(m,f,r,d),g);p.position.z=.0015,p.renderOrder=2,p.visible=!1,v.add(p);let y=Kp(Is(m,f,r,d),m.screen);y.mesh.position.z=.003,v.add(y.mesh),await e();let x=Ta(.86,.52);a(Ct(Pt(x.body,t-.8,r,n-.38,.25),i.plastic,{shadow:!0})),a(Ct(Is(x,t-.8,r,n-.38,.25),di(Co(2),.85),{shadow:!1})),await e(),a(Ct(Pt(pl(),t-.15,r,n+.12),wr(fl(),.5))),a(Ct(Pt(ml(),t+.34,r,n+.14,.1),i.plastic)),await e();let b=Gp();await e(),a(Ct(Pt(b.shell,t+1.02,r,n+.1,-.5),i.plasticWhite)),a(Ct(Pt(b.dark,t+1.02,r,n+.1,-.5),i.plastic)),await e(),a(Ct(Pt(pf(),t+.9,r,n+.47,.6),i.plasticWhite)),a(Ct(Pt(pf(),t+1.1,r,n+.42,1.05),i.plasticWhite)),await e();let M=gl();a(Ct(Pt(M.body,t-1.2,r,n-.42,.5),i.steelDark));let S=a(Ct(Pt(M.bulb,t-1.2,r,n-.42,.5),i.lampBulb.clone(),{shadow:!1}));await e(),a(Ct(Pt(ts(),t-1.02,r,n+.2,.4),i.plasticWhite)),a(Ct(Pt(Ot(.22,.025,.3,[0,0,0],.004),t-.62,r,n+.32,.25),i.paper)),a(Ct(Pt(Ot(.22,.48,.46,[0,0,0],.02),t+1,0,n-.22,-.2),i.plastic,{drop:3}));for(let[w,_,A,D]of[[t+1.35,n+1.3,Math.PI+.75,i.fabric],[t-.85,n+1.7,Math.PI-.55,i.fabricBlue]]){await e();let L=Po();await e(),a(Ct(Pt(L.base,w,0,_,A),i.steelDark,{drop:3.4,shadow:!0})),a(Ct(Pt(L.fabric,w,0,_,A),D,{drop:3.4,shadow:!0}))}let E=m.top-.15,C={group:v,unityMat:g,preview:y,center:new F(f,r+.15+.03+.3,d+.03),bezel:{w:1.06,h:E,d:.045,cy:r+.15+E/2,z:d},x:f};return{group:s,target:C,desk:{top:{x:t,y:r,z:n,w:1.392,d:.642},things:[{x:f,z:d,w:.17,d:.11,h:.02},{x:t-.8,z:n-.38,w:.17,d:.11,h:.02,turn:.25},{x:t-.15,z:n+.12,w:.23,d:.08,h:.022},{x:t+.34,z:n+.14,w:.03,d:.05,h:.028,turn:.1},{x:t+1.02,z:n+.1,w:.18,d:.12,h:.22,turn:-.5},{x:t-.62,z:n+.32,w:.11,d:.15,h:.025,turn:.25},{x:t+.9,z:n+.46,w:.025,d:.07,h:.05,turn:.6},{x:t+1.1,z:n+.41,w:.025,d:.07,h:.05,turn:1.05},{x:t-1.02,z:n+.2,w:.035,d:.035,h:.1}]},lampPosition:new F(t-1.1,r+.75,n-.5),bulb:S,update(w){let _=dt(w,...kt.workstation);o.forEach((D,L)=>D.set(ri(_,L,o.length,.68)));let A=Bt(dt(w,...kt.screens));p.visible=A>.001,g.opacity=A,y.setOn(Bt(dt(w,...kt.preview)))},shade(w){c.forEach((_,A)=>_.mat.color.copy(l[A]).multiplyScalar(1-(A?.92:.7)*w))},animate(w){y.animate(w)}}}async function $p({materials:i,rest:e}){let t=new At,n=[],r=o=>(t.add(o.root),n.push(o),o);for(let[o,a]of[[-2,.7],[.9,.62]]){await e();let c=df(a);r(Ct(Pt(c.pot,-4.85,1.08,o),i.pot)),r(Ct(Pt(c.leaves,-4.85,1.08,o),i.vertex))}await e();let s=df(1.7);return r(Ct(Pt(s.pot,-4.2,0,3.9),i.pot,{drop:3})),r(Ct(Pt(s.leaves,-4.2,0,3.9),i.vertex,{drop:3})),await e(),r(Ct(Wi(.17,.15,.4,[2.75,0,-4.6],18),i.steelDark,{drop:3})),r(Ct(zn([Wi(.075,.075,.42,[3.02,.35,-4.72],14),Wi(.03,.03,.08,[3.02,.77,-4.72],10)]),i.tape,{drop:3})),r(Ct(Pt(Ot(.55,.42,.5,[0,0,0],.01),4.6,0,-4.45,.1),i.cardboard,{drop:3})),r(Ct(Pt(Ot(.42,.3,.4,[0,0,0],.01),4.62,.42,-4.42,-.15),i.cardboard,{drop:3})),{group:t,update(o){let a=dt(o,...kt.props);n.forEach((c,l)=>c.set(ri(a,l,n.length,.62)))}}}var Vw=.02;function Jp({top:i,glass:e,things:t,pictures:n}){let r={uRoom:{value:n.room},uNoise:{value:n.noise},uDark:{value:0},uAmount:{value:0},uGlass:{value:e},uRing:{value:new Ee(n.back,n.scale)},uThing:{value:t.map(a=>new Et(a.x,a.z,a.w,a.d))},uTurn:{value:t.map(a=>new F(Math.cos(a.turn||0),Math.sin(a.turn||0),a.h))}},s=new Rt({uniforms:r,vertexShader:`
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
          light *= 1.0 - 0.72 * (1.0 - smoothstep(-0.25 * high, ${Vw} + high * 0.55, lies)) * (1.0 - 0.75 * far);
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
      }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:Vi,blendSrc:ni,blendDst:li,blendSrcAlpha:Ps,blendDstAlpha:ni}),o=new Ge(new Nt(i.w*2,i.d*2).rotateX(-Math.PI/2),s);return o.position.set(i.x,i.y+6e-4,i.z),o.visible=!1,{group:o,update(a,c){o.visible=c>.001,r.uDark.value=a,r.uAmount.value=c}}}var gf=.045;function Qp({workstation:i,stage:e,onChange:t=()=>{},onOpen:n=()=>{},isAvailable:r=()=>!0}){let s=i.target,o=s.bezel,a=new At,c=new Gt({color:16760938,side:ln,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),l=new Ge(new Ao(o.w,o.h,o.d,2,.02),c);l.position.set(s.x,o.cy,o.z),l.visible=!1,s.group.add(l);let u=new F(0,1,0),h=new Gt({color:16773590,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new Ge(new xo(.006,.006,1,6).translate(0,.5,0),h);f.visible=!1,f.frustumCulled=!1;let d=new Gt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),m=new Ge(new qr(.02,12,12),d);m.visible=!1,a.add(f,m);let v=document.createElement("button");v.className="lab-tag",v.type="button",v.disabled=!0,v.tabIndex=-1,v.setAttribute("aria-label","NeuroMaze: go to chapter 04, Creative works"),v.innerHTML='<span class="lab-tag__box"><i class="lab-tag__dot"></i><span class="lab-tag__name">NeuroMaze</span><span class="lab-tag__state">Up next \u2193</span></span>',e.parentElement.appendChild(v);let g=v.firstElementChild,p=!1,y=g.offsetWidth||190,x=()=>{if(p)return;let J=g.offsetWidth||190;J!==y&&(y=J,t())},b=typeof ResizeObserver<"u"?new ResizeObserver(x):null;b?.observe(g),b||window.addEventListener("resize",x,{passive:!0}),document.fonts?.ready.then(x),document.fonts?.addEventListener("loadingdone",x);let M=new F,S=new F,E=new F,C=new F,w=new F,_=new F,A=-1,D=!1,L=!1,N=NaN,I=0,k=NaN,te=-1,B=-1,se=-1,Z=!1,we=0,He=-1,Ye=null,V=null,q=!1,de=0,ne=null,me=null,z=e.closest?.(".story")||e.parentElement,fe=new Yc,Ie=new Ee,$=()=>!p&&me&&r()&&k>=kt.hover[0],xe=()=>{we++,t()},U=0,ke=()=>{!$()||U||(s.preview.press(),v.classList.add("is-opening"),t(),U=setTimeout(()=>{U=0,v.classList.remove("is-opening"),p||n()},220))},Le=J=>{J!==Ye&&(Ye=J,s.preview.setHover(J===!0),z.style.cursor=J?"pointer":"",xe())};function le(J){if(!$())return!1;let W=e.getBoundingClientRect();return!W.width||!W.height||(Ie.set((J.clientX-W.left)/W.width*2-1,-(J.clientY-W.top)/W.height*2+1),Math.abs(Ie.x)>1||Math.abs(Ie.y)>1)?!1:(fe.setFromCamera(Ie,me),fe.intersectObject(s.group,!0).some(oe=>oe.object.visible&&oe.object!==l))}function ae(J){V&&Math.hypot(J.clientX-V.x,J.clientY-V.y)>8&&(V=null),!(J.pointerType==="touch"||!$())&&(ne={clientX:J.clientX,clientY:J.clientY},!de&&(de=requestAnimationFrame(()=>{de=0,!(!ne||!$())&&Le(le(ne))})))}function ye(){ne=null,Le(null)}function Se(J){q=!1;let W=v.contains(J.target);J.isPrimary===!1||J.pointerType!=="touch"&&J.button!==0||!$()||!W&&!le(J)||(V={id:J.pointerId,x:J.clientX,y:J.clientY,at:performance.now(),progress:k,label:W})}function P(J){let W=V;if(V=null,!(!W||J.pointerId!==W.id||k!==W.progress||performance.now()-W.at>500||Math.hypot(J.clientX-W.x,J.clientY-W.y)>8||!(W.label?v.contains(J.target):le(J)))){if(W.label){q=!0;return}ke()}}let T=()=>{V=null,q=!1},ee=J=>{J.detail>0&&"PointerEvent"in window&&!q||(q=!1,ke())},pe=J=>W=>{v.contains(W.target)||J(W)},be=pe(ae),ue=pe(Se),nt=pe(P),ze=pe(T);v.addEventListener("click",ee),"PointerEvent"in window&&(z.addEventListener("pointermove",be,{passive:!0}),z.addEventListener("pointerleave",ye,{passive:!0}),z.addEventListener("pointerdown",ue,{passive:!0}),z.addEventListener("pointerup",nt,{passive:!0}),z.addEventListener("pointercancel",ze,{passive:!0}),v.addEventListener("pointermove",ae,{passive:!0}),v.addEventListener("pointerdown",Se,{passive:!0}),v.addEventListener("pointerup",P,{passive:!0}),v.addEventListener("pointercancel",T,{passive:!0}));function Ve(J,W,oe,Oe=!1,Q=0){me=W;let Ue=r();if(!Oe&&J!==k&&(k=J,V=null,q=!1,Ye!==null&&(Ye=null,s.preview.setHover(!1),z.style.cursor="",we++)),J===N&&Q===I&&oe.w===te&&oe.h===B&&y===se&&Ue===Z&&we===He)return!1;N=J,I=Q;let We=oe.w!==te;te=oe.w,B=oe.h,se=y,Z=Ue,He=we;let Ke=J>=kt.hover[0],De=Bt(dt(J,...kt.select)),O=Math.max(De,Ke&&Ye!==null?Number(Ye):Bt(dt(J,...kt.hover))),Me=.0035+.0015*De;l.visible=O>.001,l.scale.set(1+2*Me/o.w,1+2*Me/o.h,1+2*Me/o.d);let re=1-Bt(dt(Q,...$r.label));c.opacity=(.55*O-.15*De)*re,s.group.position.y=gf*De,s.unityMat.color.setScalar(1+.16*De),W.matrixWorld.extractBasis(C,w,_),M.copy(W.position).addScaledVector(C,.8).addScaledVector(w,-.55).addScaledVector(_,-.7),E.copy(s.center).setY(s.center.y+s.group.position.y),S.subVectors(E,M);let he=S.length();S.divideScalar(he);let Fe=wo(O);f.visible=O>.001,f.position.copy(M),f.quaternion.setFromUnitVectors(u,S),f.scale.set(1,he*Fe,1),h.opacity=.34*O*(1-De),f.visible=f.visible&&De<.999,m.visible=Fe>.98&&De<.999,m.position.copy(E),d.opacity=.9*O*(1-De),m.scale.setScalar(1-.35*De);let Ne=De*re;v.style.opacity=String(Ne);let qe=Ue&&Ke&&Ne>.001;if(v.disabled=!qe,v.tabIndex=qe?0:-1,v.classList.toggle("is-interactive",qe),Ne>.001){D||x(),E.set(s.x+o.w/2,o.cy+o.h/2+s.group.position.y,o.z).project(W);let Tt=(E.x*.5+.5)*oe.w,_t=(-E.y*.5+.5)*oe.h;(!Q||!D||We)&&(L=oe.w-Tt-30-y-12<0),L?(E.set(s.x,o.cy+o.h/2+s.group.position.y,o.z).project(W),Tt=Math.min(oe.w-y/2-12,Math.max(y/2+12,(E.x*.5+.5)*oe.w)),_t=(-E.y*.5+.5)*oe.h):Tt=Math.min(Tt,oe.w-42-y),_t=Math.max(L?140:96,_t),v.classList.toggle("is-above",L),v.style.transform=`translate(${(Tt+(oe.x||0)).toFixed(1)}px, ${(_t+(oe.y||0)).toFixed(1)}px)`}D=Ne>.001;let vt=Math.round(De*100)/100;return vt!==A&&(A=vt,e.style.setProperty("--lab-focus",String(vt))),!0}return{group:a,update:Ve,stats:()=>({manualHover:Ye}),dispose(){p=!0,clearTimeout(U),z.style.cursor="",b?.disconnect(),window.removeEventListener("resize",x),document.fonts?.removeEventListener("loadingdone",x),cancelAnimationFrame(de),z.removeEventListener("pointermove",be),z.removeEventListener("pointerleave",ye),z.removeEventListener("pointerdown",ue),z.removeEventListener("pointerup",nt),z.removeEventListener("pointercancel",ze),v.removeEventListener("pointermove",ae),v.removeEventListener("pointerdown",Se),v.removeEventListener("pointerup",P),v.removeEventListener("pointercancel",T),v.removeEventListener("click",ee),v.remove(),e.style.removeProperty("--lab-focus")}}}function tm({quality:i}){let e=new At,t=em([[0,"rgba(232,181,102,0.55)"],[.45,"rgba(201,113,63,0.18)"],[1,"rgba(201,113,63,0)"]]),n=new Gt({map:t,transparent:!0,opacity:0,blending:Nn,depthWrite:!1,toneMapped:!1}),r=new Ge(new Nt(30,30).rotateX(-Math.PI/2),n);r.position.y=-.72,r.renderOrder=-2,e.add(r);let s=i.low?110:240,o=new Float32Array(s*3),a=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s*3);for(let d=0;d<s;d++)o[d*3]=(Pn(d*3.1)-.5)*20,o[d*3+1]=-.5,o[d*3+2]=(Pn(d*5.7)-.5)*20,a[d]=Pn(d*7.3),c[d]=.012+Pn(d*11.9)*.02;let u=new Ft;u.setAttribute("position",new Kt(l,3));let h=new Ts({size:.09,map:em([[0,"rgba(255,240,215,1)"],[1,"rgba(255,240,215,0)"]]),color:ii.champagne,transparent:!0,opacity:0,blending:Nn,depthWrite:!1,toneMapped:!1,sizeAttenuation:!0}),f=new Bi(u,h);return f.frustumCulled=!1,e.add(f),{group:e,update(d,m){let v=Bt(dt(d,...kt.slab));n.opacity=v*.12,h.opacity=v*.28;for(let g=0;g<s;g++){let p=(m*c[g]+a[g])%1;l[g*3]=o[g*3]+Math.sin(m*.15+a[g]*6.28)*.5,l[g*3+1]=o[g*3+1]+p*9,l[g*3+2]=o[g*3+2]+Math.cos(m*.12+a[g]*6.28)*.5}u.attributes.position.needsUpdate=!0}}}function em(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);i.forEach(([s,o])=>n.addColorStop(s,o)),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new hi(e);return r.colorSpace=Xt,r}function Gw(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,t=i||e;return{low:t,maxDpr:2,shadowSize:t?1024:2048,bloom:!t}}function Ww(){return It.shadowmap_pars_fragment=It.shadowmap_pars_fragment.replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`),Kc}async function nm({canvas:i,stage:e,state:t,pause:n=null}){performance.mark("hiwi:start");let r=Gw(),s=document.documentElement.classList.contains("has-story"),o=!1,a=!0,c=0,l=new wi({canvas:Eo(i),antialias:!r.bloom,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!s});l.debug.checkShaderErrors=!1,l.outputColorSpace=Xt,l.toneMapping=Gi,l.toneMappingExposure=1,l.shadowMap.enabled=!0;let u=!!window.SceneWeak;l.shadowMap.type=u?Ww():Ih,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.setClearColor(ii.bg,1);let h=new cn;h.background=new st(ii.bg),h.matrixWorldAutoUpdate=!1;let f=window.SceneIdle,d=Ae=>new Promise(tt=>setTimeout(tt,Ae));n||(n=(Ae=200,tt=900)=>f?f.quiet(Ae,tt):d(Ae));let m=t.buildLog=[],v=performance.now(),g=matchMedia("(pointer: coarse)").matches,p=performance.now(),y=async()=>{!g||performance.now()-p<6||t.visible||!f?.nextGap||(await f.nextGap(),p=performance.now())},x=async Ae=>{m.push({step:Ae,ms:Math.round(performance.now()-v)}),await n(),v=p=performance.now()},b=e.closest(".story"),M=s&&!!window.SceneIdle?.changed;M?l.setDrawingBufferSize(Math.max(1,e.clientWidth),1,Math.min(window.devicePixelRatio||1,r.maxDpr)):l.setDrawingBufferSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight),Math.min(window.devicePixelRatio||1,r.maxDpr)),await x("renderer");let S=hp(),E=new F,C=vp(E),{camera:w}=C,_=mp(h,r),A=_.group.children.find(Ae=>Ae.castShadow&&Ae.shadow),D=new Float64Array(48).fill(NaN),L=A?[A.matrixWorld.elements,A.target.matrixWorld.elements,A.shadow.camera.projectionMatrix.elements]:[],N=Ep(),I=Hp({materials:S});await x("grid+floor");let k=Wp({materials:S});await x("walls");let te=await qp({materials:S,rest:y});await x("desks");let B=await Xp({materials:S,rest:y});await x("storage");let se=await jp({materials:S,rest:y});await x("island");let Z=await Zp({materials:S,rest:y});await x("workstation");let we=await $p({materials:S,rest:y});await x("props");let He=tm({quality:r});Rp(),Vp(),await x("atmosphere");let Ye=()=>{},V=Qp({workstation:Z,stage:e,onChange:()=>Ye(),onOpen:()=>{if(window.WorksPlayer?.showGame?.(0))return;if(window.Steps){Steps.go(Steps.chapter("chapter-work").first);return}let Ae=matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("chapter-work")?.scrollIntoView({behavior:Ae?"auto":"smooth",block:"start"})},isAvailable:()=>!o&&a&&!document.hidden&&(!s||Re())});[N,He,I,k,te,B,se,Z,we,V].forEach(Ae=>h.add(Ae.group)),_.setPractical(te.lampPositions[0],Z.lampPosition),E.copy(Z.target.center);let de=[new F(0,.02,.5),new F(.3,.75,-4.1)].map(Ae=>Ae.add(E)),ne=[...te.bulbs,Z.bulb];await x("assemble"),await n(250,800,!0),v=performance.now();let me=fp(l);_a(h,await me.first()),await x("environment");let z=bp({renderer:l,glass:Z.target.preview.glass,coarse:r.low,picture:async()=>location.protocol!=="file:"?"assets/works/neuromaze-room.webp":(await new Promise(Ae=>document.head.appendChild(Object.assign(document.createElement("script"),{src:"assets/works/neuromaze-room.js",onload:Ae,onerror:Ae}))),window.NeuroMazeRoom),onPicture:()=>{Ie=!0}}),fe=Jp({...Z.desk,glass:E,pictures:z.pictures});h.add(fe.group);let Ie=!0,$=!0,xe=!1;await x("ring");function U(){l.autoClear=!1,$?l.clearDepth():(l.state.buffers.color.setClear(...[...ke?[.00152,.00152,.00212]:[5/255,5/255,7/255]].map(tt=>tt*z.night),ke?0:1,!1),l.clear(),l.setClearColor(ii.bg,1));let Ae=l.getContext();ke||Ae.colorMask(!0,!0,!0,!1),l.render(z.scene,z.camera),ke||Ae.colorMask(!0,!0,!0,!0),l.autoClear=!0}let ke=r.bloom?Mp(l,h,w,U):null,Le=!!ke,le=Math.min(window.devicePixelRatio||1,r.maxDpr),ae={w:0,h:0,x:0,y:0},ye=0,Se=new Ee,P=(Ae,tt,wt)=>(l.getDrawingBufferSize(Se),Se.x===Math.floor(Ae*wt)&&Se.y===Math.floor(tt*wt)&&l.getPixelRatio()===wt);function T(){if(o)return;let Ae=Math.max(1,e.clientWidth),tt=Math.max(1,e.clientHeight),wt=M?[Ae,1,le]:[Ae,tt,le],ht=P(...wt),en=Ae===ae.w&&tt===ae.h;if(!(en&&ht))return ae.w=Ae,ae.h=tt,ae.x=e.offsetLeft,ae.y=e.offsetTop,ht||l.setDrawingBufferSize(...wt),ke?.setSize(...wt),en||(C.resize(Ae,tt),ye++),pe(),t.sharp=!1,(!s||Te>0&&et&&!M)&&G(),M&&be&&ee(),!0}function ee(){rl(h,z.scene),me.drop(),l.shadowMap.needsUpdate=!0,Ie=!0}function pe(){let{fov:Ae,dist:tt}=C.end();z.layout(ae.w,ae.h,Ae,tt),Ie=!0}let be=!1,ue=!1;function nt(){!M||o||(M=!1,me.texture||_a(h,me.now()),s&&(Ve=Be()),T())}s&&window.SceneIdle?.holds("lab",{full:()=>!ue&&(!be||!M),any:()=>!M,parts:!0,give(){if(!(ge||o)){if(M){be&&ee();return}M=!0,t.sharp=!1,T()}},async bring(Ae){!be||!M||!a||o||(me.texture||(_a(h,me.now()),await Ae()),!(!await Mo(l,yr(h,z.scene),Ae,()=>M&&a&&!o)||!be)&&(yt(),et=!0,nt(),Te||G(),Qe()))}});let ze=typeof ResizeObserver<"u"?new ResizeObserver(T):null;ze?.observe(e),ze||window.addEventListener("resize",T,{passive:!0});let Ve=0,J=0,W=NaN,oe=-1,Oe=null,Q=-1,Ue=!1,We=!1,Ke=0,De=0,O=[];function Me(){let Ae=0,tt=!1,wt=ht=>{O[Ae]!==ht&&(O[Ae]=ht,tt=!0),Ae++};return h.traverseVisible(ht=>{if(!ht.isMesh||!ht.castShadow)return;wt(ht.id),ht.isInstancedMesh&&wt(ht.instanceMatrix.version);let en=ht.matrixWorld.elements;for(let Lt=0;Lt<15;Lt++)Lt%4!==3&&wt(en[Lt])}),O.length!==Ae&&(O.length=Ae,tt=!0),tt}let re=new st(ke?2360851:1770251),he=null,Fe=0;function Ne(Ae){if(!(Ae===Fe&&!Ae)){if(Fe=Ae,!he){let tt=new Set;h.traverse(wt=>{wt.material&&!Array.isArray(wt.material)&&tt.add(wt.material)}),he=[...tt].filter(wt=>wt.userData.picture||wt.userData.reflects)}for(let tt of he)tt.userData.picture?tt.color.setRGB(1-.86*Ae,1-.975*Ae,1-.965*Ae).multiplyScalar(tt.userData.picture):tt.envMapIntensity=.55*(1-.9*Ae)}}let qe={fly:0};function vt(Ae,tt,wt=!1){let ht=s&&t.walk||qe,en=ht!==Oe||ht.step!==Q,Lt=Ae!==W||oe!==ye||en,dn=Bt(dt(Ae,...kt.unity)),Ln=Math.min(1,ht.fly/$r.over),oi=Z.target.preview;if($=ht.fly===0||z.view(ht).z>z.place.open,Lt&&$){N.update(Ae),I.update(Ae),k.update(Ae,tt),te.update(Ae),B.update(Ae),se.update(Ae),we.update(Ae);let ir=Bt(dt(Ln,...$r.lamps));ne.forEach(Rg=>Rg.mat.emissiveIntensity=(.2+2.4*dn)*(1-ir));let Pr=Bt(dt(Ln,...$r.lights)),Ho=Bt(dt(Ln,...$r.glow));Ne(Pr),h.background.setHex(ii.bg).lerp(re,Ho),I.glow(Ho),fe.update(Pr,Ho),Z.shade(Ho),_.update({unity:dn,out:Pr,lamps:ir,glow:Ho,glowAt:de})}$&&(He.update(Ae,tt),Z.animate(tt)),Lt&&(Z.update(Ae),E.y=Z.target.center.y+gf,C.update(Ae,ht.fly>0?z.view(ht):null));let tn=V.update(Ae,w,ae,wt,Ln);return Lt&&(ke?.setGrade(dn*(1-.4*Bt(dt(Ln,...$r.glow)))),W=Ae,oe=ye,Oe=ht,Q=ht.step),xe=oi.open>0,E.y=Z.target.center.y+Z.target.group.position.y,xe&&(Lt||Ie)&&z.update(ht,w,E,oi.open),$?((Lt||tn)&&(h.updateMatrixWorld(),De++,Me()&&(Ue=!0)),Ue&&(!u||We||!Lt)?(l.shadowMap.needsUpdate=!0,Ue=We=!1):We=Ue,!0):Lt}let Tt=!1;function _t(){if(!A)return;A.updateWorldMatrix(!0,!1),A.target.updateWorldMatrix(!0,!1);let Ae=0;for(let tt of L)for(let wt of tt)wt!==D[Ae]&&(D[Ae]=wt,l.shadowMap.needsUpdate=!0),Ae++;A.shadow.needsUpdate&&(l.shadowMap.needsUpdate=!0)}function Pe(){for(;;)try{pp();return}catch(Ae){console.warn("HiWi lab: a picture could not be drawn \u2014",Ae)}}function xt(Ae=!0){if(o||!a||M)return;Pe(),_t();let tt=l.shadowMap.enabled&&l.shadowMap.needsUpdate;ke?ke.render($,xe):($&&l.render(h,w),xe&&U()),Ie=!1,t.sharp=!0,tt&&Ke++,Ae&&!Tt&&(performance.mark("hiwi:live"),Tt=!0,e.classList.add("is-live"))}function G(Ae=!0){return o||!vt(Ve,J)&&!Ie&&!Ae?!1:(xt(),!0)}let ge=!1,H=0,ce=0,ve=0,Ce=!1,Te=0,Je=l.extensions.has("KHR_parallel_shader_compile"),et=!s,Xe=!1,Qe=()=>{},bt=null,it=0,rt=()=>{},R=0,j=0,X=e.parentElement,ie=()=>getComputedStyle(i).visibility!=="hidden"&&parseFloat(getComputedStyle(X).opacity)>.01,K=()=>typeof t.visible=="boolean"?t.visible:ie(),Re=()=>!o&&a&&Ce&&!document.hidden&&K();function Be(){return typeof t.override=="number"?t.override:t.progress}Ye=()=>{o||!a||!ge&&(!s||Re())&&(Ve=Be(),G())};function at(Ae){if(o||!ge)return;H=requestAnimationFrame(at),t.tick?.(Ae);let tt=Ae-ce,wt=Math.min(.05,tt/1e3||.016);if(ce=Ae,J+=wt,!a||!Ce||document.hidden||(typeof t.visible=="boolean"?!t.visible:ve++%10===0&&!ie())){Wt();return}let ht=Ve;Ve=Be(),(Ve!==ht||t.walk?.step!==ft)&&(Mt=Ae),ft=t.walk?.step,lt(tt),!(u&&Ae-Mt>200&&Ae-Y<27)&&(Y=Ae,G(!t.sharp||!Tt)&&Te++)}let ot=0,ft=0,Mt=0,Y=0,_e=0,Ze=!1,je=[];function yt(){if(Ze)return;Ze=!0;let Ae=[],tt=wt=>requestAnimationFrame(ht=>{wt&&Ae.push(ht-wt),Ae.length<30?tt(ht):_e=Ae.sort((en,Lt)=>en-Lt)[3]});tt(0)}function lt(Ae){if(u||!_e||!(Ae>0)||Ae>250||je.push(Ae)<40)return;let tt=je.sort((ht,en)=>ht-en).slice(0,35);je.length=0,ot=tt.reduce((ht,en)=>ht+en,0)/tt.length>Math.max(21,Math.min(_e,34)*1.28)?ot+1:0,!(ot<2)&&(u=!0,window.SceneWeak=1)}function $e(){if(!(o||!a||ge)){if(!et){if(Xe)return;Xe=!0,nn=!0,$n();let Ae=c;vt(Be(),J),Rl().then(()=>{o||!a||Ae!==c||(performance.mark("hiwi:primed"),et=!0,Xe=!1,Qe())});return}if(M&&window.SceneIdle?.waits?.("lab")){window.SceneIdle.changed();return}nt(),ge=!0,ce=performance.now(),Ve=Be(),H=requestAnimationFrame(at)}}function Wt(){ge=!1,cancelAnimationFrame(H),H=0}if(s){let Ae=Wt;rt=()=>{if(clearTimeout(it),it=0,o||!a||!Ce||document.hidden){Ae();return}Re()?$e():(Ae(),typeof t.visible!="boolean"&&(it=setTimeout(rt,200)))},document.addEventListener("visibilitychange",rt),Qe=rt,Wt=()=>{Ae(),o||rt()},typeof IntersectionObserver<"u"?(bt=new IntersectionObserver(tt=>{o||(Ce=tt[tt.length-1].isIntersecting,Ce?rt():Wt())}),bt.observe(e)):(Ce=!0,rt()),b?.addEventListener("sceneprogress",rt)}else Ve=1,t.progress=1,R=requestAnimationFrame(()=>{R=0,T()}),document.fonts?.ready.then(()=>{o||(j=requestAnimationFrame(()=>{j=0,G()}))});function mt(Ae){o||(Ae.preventDefault(),a=!1,c++,et=!1,Xe=!1,Bo=null,be=!1,ue=!0,hn.length=0,Wt())}function ut(){o||(a=!0,_a(h,me.now()),ye++,l.shadowMap.needsUpdate=!0,s?(Qe(),Rl().then(Ae=>Ae&&md())):G())}i.addEventListener("webglcontextlost",mt),i.addEventListener("webglcontextrestored",ut),T(),m.push({step:"post+size",ms:Math.round(performance.now()-v)});let Yt=new Qt(1,1),hn=[],vi=t.prepareLog=[],nn=!1,$n=()=>{},hs=new Promise(Ae=>{$n=Ae}),In=(Ae,tt=4e3)=>nn?Promise.resolve():Promise.race([hs,n(Ae,tt)]);function Vn(Ae,tt,wt=null){let ht=tt?null:Yt;if(!Je)return sl(l,{objects:Ae,camera:w,lights:wt,target:ht,gap:()=>f?.pauseUntil?f.pauseUntil(()=>nn,80,160):n(0,0)});let en=l.getRenderTarget();l.setRenderTarget(ht);try{return l.compileAsync(Ae,w,wt)}finally{l.setRenderTarget(en)}}function ji(){let Ae={[qn]:ln,[ln]:qn,[Dt]:Dt},tt=new At,wt=new Set;return h.traverse(ht=>{if(!ht.isMesh||!(ht.castShadow||ht.userData.shadowCaster)||!ht.material||Array.isArray(ht.material))return;let en=ht.material,Lt=en.shadowSide??Ae[en.side],dn=[Lt,!!en.map,!!ht.isInstancedMesh,!!ht.instanceColor].join();if(wt.has(dn))return;wt.add(dn);let Ln=new ca({depthPacking:jh,side:Lt,map:en.map||null}),oi=ht.isInstancedMesh?new Gr(ht.geometry,Ln,1):new Ge(ht.geometry,Ln);ht.instanceColor&&(oi.instanceColor=ht.instanceColor),tt.add(oi)}),hn.push(tt),tt}let ks=null;function fd(Ae){let tt=new At;ks||(ks=new Nt(2,2));for(let[wt,ht]of ke.programs())ht===Ae&&tt.add(new Ge(ks,wt));return hn.push(tt),tt}function Sg(Ae){Ae.traverse(tt=>{let wt=tt.material?Array.isArray(tt.material)?tt.material:[tt.material]:[];for(let ht of wt)l.properties.get(ht).currentProgram?.getUniforms()})}function Tg(){let Ae=new Set;return h.traverse(tt=>{let wt=tt.material?Array.isArray(tt.material)?tt.material:[tt.material]:[];for(let ht of wt){let en=[...Object.values(ht),...Object.values(ht.uniforms||{}).map(Lt=>Lt?.value)];for(let Lt of en)Lt?.isTexture&&!Lt.isRenderTargetTexture&&Ae.add(Lt)}}),[...Ae]}async function Ag(Ae){if(Tt||g)return;let tt=new cn,wt=ke?new Qt(8,8,{type:xn}):null;tt.matrixWorldAutoUpdate=!1,tt.fog=h.fog,tt.environment=h.environment;let ht=[],en=[],Lt=[],dn=new Set,Ln={visible:{value:!0},frustumCulled:{value:!1},children:{value:[]},matrixWorldAutoUpdate:{value:!1}};h.updateMatrixWorld(),h.traverse(tn=>{if(tn.isLight)ht.push(Object.create(tn,Ln));else if((tn.isMesh||tn.isPoints||tn.isLine||tn.isSprite)&&tn.material){let ir=Array.isArray(tn.material)?tn.material[0]:tn.material,Pr=[l.properties.get(ir).currentProgram?.id,ir.side,ir.transparent,ir.blending,!!tn.castShadow].join();(dn.has(Pr)?Lt:en).push(Object.create(tn,Ln)),dn.add(Pr)}});let oi=[];for(let tn=0;tn<en.length;tn+=3)oi.push(en.slice(tn,tn+3));for(let tn=0;tn<Lt.length;tn+=40)oi.push(Lt.slice(tn,tn+40));oi.push(null),dd=oi.length;try{for(let tn of oi){if(!Ae())return;let ir=l.getRenderTarget();l.setRenderTarget(wt);try{tn?(tt.children=[...ht,...tn],l.shadowMap.needsUpdate=!0,l.render(tt,w)):(z.update(qe,w,E,1),z.scene.traverse(Pr=>{Pr.visible=!0}),l.render(z.scene,z.camera),Ie=!0)}finally{l.setRenderTarget(ir)}await _r(l,400),f?.nextGap&&await f.nextGap()}Ae()&&!Tt&&(ke?.render(!0,!0),await _r(l,400))}finally{tt.children=[],wt?.dispose(),l.shadowMap.needsUpdate=!0}}let dd=0,Bo=null;function Rl(){if(Bo)return Bo;let Ae=c;return Bo=(async()=>{let tt=[...h.children.filter(Lt=>!Lt.isLight).map((Lt,dn)=>[`room${dn}`,()=>Vn(Lt,!ke,h),!0]),["room",()=>Vn(h,!ke)],["ring",()=>Vn(z.scene,!ke)],["shadows",()=>Vn(ji(),!1,h)],ke&&["post",()=>Vn(fd(!1),!1).then(()=>Vn(fd(!0),!0))]].filter(Boolean),wt=[],ht=performance.now();for(let[Lt,dn,Ln]of tt){if(await In(300),o||Ae!==c)return!1;let oi=performance.now(),tn=dn();if(vi.push({step:Lt,sync:Math.round(performance.now()-oi)}),Ln&&Je){wt.push(tn);continue}await Promise.all(wt.splice(0)),await tn,vi.push({step:Lt,ms:Math.round(performance.now()-ht),programs:l.info.programs?.length})}await Promise.race([z.ready,d(4e3)]);for(let Lt of[h,z.scene,...hn]){if(await In(150,1500),o||Ae!==c)return!1;let dn=performance.now();Sg(Lt),vi.push({step:"firstUse",ms:Math.round(performance.now()-dn)})}for(let Lt of[...Tg(),...z.textures()]){if(await In(150,1500),o||Ae!==c)return!1;let dn=performance.now();try{dp(Lt)}catch(Ln){console.warn("HiWi lab: a picture could not be drawn \u2014",Ln)}l.initTexture(Lt),vi.push({step:"texture",ms:Math.round(performance.now()-dn)})}vi.push({step:"textures",programs:l.info.programs?.length}),await In(150,1500);let en=performance.now();try{await Ag(()=>!o&&a&&Ae===c)}catch(Lt){console.warn("HiWi lab: first drawing skipped \u2014",Lt)}return vi.push({step:"firstDrawing",turns:dd,ms:Math.round(performance.now()-en),programs:l.info.programs?.length}),!0})().catch(tt=>(o||console.warn("HiWi lab: shader preparation skipped \u2014",tt),!1)),Bo}t.ring={layout:()=>{T()||pe()}};let pd=s?Rl():Promise.resolve(!1);s||z.ready.then(()=>G());function md(){be=!0,ue=!1,M&&ee(),window.SceneIdle?.changed?.()}return pd.then(()=>{a&&!o&&md()}),{warm:pd,renderer:l,scene:h,camera:w,quality:r,workstation:Z,screenRect(){let Ae=Z.target.preview.mesh,tt=e.getBoundingClientRect();Ae.geometry.boundingBox||Ae.geometry.computeBoundingBox();let wt=Ae.geometry.boundingBox;Ae.updateWorldMatrix(!0,!1);let ht=[wt.min.x,wt.max.x].flatMap(dn=>[wt.min.y,wt.max.y].map(Ln=>new F(dn,Ln,(wt.min.z+wt.max.z)/2).applyMatrix4(Ae.matrixWorld).project(w))),en=ht.map(dn=>tt.left+(dn.x*.5+.5)*tt.width),Lt=ht.map(dn=>tt.top+(-dn.y*.5+.5)*tt.height);return{x:Math.min(...en),y:Math.min(...Lt),width:Math.max(...en)-Math.min(...en),height:Math.max(...Lt)-Math.min(...Lt)}},stats:()=>({running:ge,inView:Ce,drawn:Te,dpr:le,bloom:Le,L:Ve,shadowUpdates:Ke,matrixUpdates:De,contextAvailable:a,parked:M,light:u,gap:_e,manualInput:V.stats()}),tune:({dpr:Ae,bloom:tt,shadows:wt}={})=>{o||(typeof Ae=="number"&&(le=Ae),typeof tt=="boolean"&&ke&&(Le=tt,ke.setBloom(tt)),typeof wt=="boolean"&&(l.shadowMap.enabled=wt,l.shadowMap.needsUpdate=!0,h.traverse(ht=>ht.material&&(ht.material.needsUpdate=!0))),!T()&&!ge&&(!s||Te>0)&&G())},dispose(){o||(o=!0,Wt(),clearTimeout(it),$n(),Yt.dispose(),cancelAnimationFrame(R),cancelAnimationFrame(j),ze?.disconnect(),window.removeEventListener("resize",T),bt?.disconnect(),b?.removeEventListener("sceneprogress",rt),document.removeEventListener("visibilitychange",rt),i.removeEventListener("webglcontextlost",mt),i.removeEventListener("webglcontextrestored",ut),V.dispose(),t.ring=null,z.dispose(),ke?.dispose(),l.dispose())}}}var pi=Ti.clamp,vf=(i,e,t)=>{let n=pi((t-i)/(e-i),0,1);return n*n*(3-2*n)};function qw(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(window.innerWidth,window.innerHeight)<721,t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||8,r=i||e||t<=4||n<=4;return{low:r,count:t<=2?3500:r?5500:12e3,maxDpr:t<=2?1:r?1.25:1.5,pointSize:r?1.8:1.7}}function rm(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xw(i){let e=i.bounds,n=e?.min?.length===3&&e?.max?.length===3&&e.min.every((o,a)=>Number.isFinite(o)&&Number.isFinite(e.max[a])&&(a===2?e.max[a]>=o:e.max[a]>o))?new _n(new F().fromArray(e.min),new F().fromArray(e.max)):new _n().setFromBufferAttribute(new Kt(i.positions,3)),r=n.getCenter(new F),s=n.getSize(new F);if(n.isEmpty()||!Number.isFinite(s.x+s.y)||s.x<=0||s.y<=0)throw new Error("Portrait geometry has no visible surface");return{center:r,size:s}}function jw(i,e,t){let n=rm(6270189),r=i.positions,s=i.indices,o=Math.floor(s.length/3),a=new Float64Array(o),c=0;for(let v=0;v<o;v++){let g=s[v*3]*3,p=s[v*3+1]*3,y=s[v*3+2]*3,x=((r[g+1]+r[p+1]+r[y+1])/3-e.center.y)/e.size.y+.5,b=1+2.5*vf(.45,.82,x),M=Math.abs((r[p]-r[g])*(r[y+1]-r[g+1])-(r[p+1]-r[g+1])*(r[y]-r[g]));c+=M*b,a[v]=c}if(!Number.isFinite(c)||c<=0)throw new Error("Portrait geometry has no triangles");let l=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t*4),d=new st;for(let v=0;v<t;v++){let g=n()*c,p=0,y=o-1;for(;p<y;){let L=p+y>>>1;a[L]<g?p=L+1:y=L}let x=[s[p*3],s[p*3+1],s[p*3+2]],b=Math.sqrt(n()),M=n(),S=[1-b,b*(1-M),b*M],E=0,C=0,w=0,_=0,A=0;for(let L=0;L<3;L++){let N=x[L]*3,I=S[L];E+=r[N]*I,C+=r[N+1]*I,w+=i.colors[N]*I,_+=i.colors[N+1]*I,A+=i.colors[N+2]*I}l.set([E-e.center.x,C-e.center.y,0],v*3),d.setRGB(w,_,A,Xt),u.set([d.r,d.g,d.b],v*3),h.set([(n()-.5)*1.7,n(),n()-.5],v*3);let D=1-pi((C-e.center.y)/e.size.y+.5,0,1);f.set([n(),.55+Math.pow(n(),5)*1.4,n()<.045?1:0,D],v*4)}let m=new Ft;return m.setAttribute("position",new Kt(l,3)),m.setAttribute("color",new Kt(u,3)),m.setAttribute("aCloud",new Kt(h,3)),m.setAttribute("aSeed",new Kt(f,4)),m.setDrawRange(0,t),m}var Yw=`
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
`,im=`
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
`;function Kw(i){let e=i.groupIds.length,t=new Float32Array(i.colors.length),n=new Float32Array(e*4),r=new st,s=rm(2119680269);for(let a=0;a<e;a++)r.setRGB(i.colors[a*3],i.colors[a*3+1],i.colors[a*3+2],Xt),t.set([r.r,r.g,r.b],a*3),n.set([s(),s(),s(),s()],a*4);let o=new Ft;return o.setAttribute("position",new Kt(i.positions,3)),o.setAttribute("color",new Kt(t,3)),o.setAttribute("aGroup",new Kt(i.groupIds,1)),o.setAttribute("aSeed",new Kt(n,4)),o}var Zw=`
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
`;function sm({canvas:i,container:e=i?.parentElement,state:t,portraitData:n,assetUrl:r,loadPortraitData:s,onError:o,settle:a}){if(!i||!e||!t)throw new Error("Portrait requires canvas, container, and state");let c=qw(),l=new wi({canvas:i,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});l.debug.checkShaderErrors=!1,l.outputColorSpace=Xt,l.toneMapping=yi,l.setClearColor(0,0),l.autoClear=!1,l.debug.onShaderError=(Pe,xt,G,ge)=>{let H=Pe.getProgramInfoLog(xt)||Pe.getShaderInfoLog(G)||Pe.getShaderInfoLog(ge);throw new Error(`Portrait shader compilation failed: ${H||"unknown driver error"}`)};let u=new cn,h=new ti(-1,1,1,-1,.1,2e3);h.position.z=1e3;let f=Pe=>l.extensions.has("KHR_parallel_shader_compile")?l.compileAsync(Pe,h):Promise.resolve(l.compile(Pe,h)),d=Math.min(window.devicePixelRatio||1,c.maxDpr),m=c.count,v,g,p,y,x=64,b=0,M=0,S=0,E=!1,C=!1,w=!1,_=!0,A=0,D=!0,L=!1,N=!1,I=0,k=0,te=0,B=0,se=0,Z=0,we=0,He=0,Ye=[],V=matchMedia("(prefers-reduced-motion: reduce)"),q=!V.matches,de=1e3/(c.low?30:45),ne=0,me=0,z=0,fe=new Ee,Ie=new Ee,$=!1,xe=0,U=!1,ke=0;function Le(){return!C&&!w&&E&&_&&!document.hidden}function le(){return pi(Number(t.exitProgress)||0,0,1)}function ae(){return pi(Number(t.workProgress)||0,0,1)}function ye(Pe){return t.textEnabled!==!1&&y&&(Number(t.textProgress?.[Pe])||0)>0&&(Number(t.textOpacity?.[Pe])||0)<1}function Se(){if(t.workActive)return ae()>0&&ae()<.85;let Pe=le();return Pe>0?Pe<1:(Number(t.progress)||0)>0&&(Number(t.photoOpacity)||0)<1}function P(){if(!p||t.textEnabled===!1)return!1;if(t.workActive)return ae()>0&&(Number(t.workOpacity)||0)<1;let Pe=le();return Pe>0?Pe<1:[0,1,2].some(ye)}function T(){return Le()&&t.visible&&(Se()||P())}function ee(){if(!T()||!q)return!1;let Pe=Number(t.progress)||0;return t.workActive?ae()>0&&ae()<.98:le()>0?le()<.99:Pe>.035&&Pe<.9||[0,1,2].some(xt=>ye(xt)&&(Number(t.textProgress[xt])||0)<.98)}function pe(){!A&&Le()&&(D&&T()||L||ee())&&(A=requestAnimationFrame(J))}function be(Pe=!1){if(C)return;let xt=t.frame,G=t.viewport,ge=t.portal,H=[t.progress,t.visible,t.photoOpacity,t.interactive,xt?.x,xt?.y,xt?.width,xt?.height,G?.width,G?.height,ge?.x,ge?.y,ge?.width,ge?.height,ge?.mix,t.exitProgress,t.exitTarget?.x,t.exitTarget?.y,t.workActive,t.textEnabled,t.workProgress,t.workOpacity,t.workOrigin?.x,t.workOrigin?.y,t.workOrigin?.width,t.workOrigin?.height,t.workOffset?.x,t.workOffset?.y,...[0,1,2].flatMap(ce=>[t.textProgress?.[ce],t.textOpacity?.[ce],t.textOffsets?.[ce]?.x,t.textOffsets?.[ce]?.y])];(Pe||H.some((ce,ve)=>ce!==Ye[ve]))&&(D=!0),Ye=H,T()||(A&&cancelAnimationFrame(A),A=0,te=0,me=0,ne=0,L=N,xe=0,oe()),t.interactive===!1&&oe(),G&&(G.width!==I||G.height!==k||re&&T())&&ue(),pe()}function ue(Pe){if(C)return;let xt=e.getBoundingClientRect(),G=t.viewport,ge=Math.max(1,Math.round(G?.width||xt.width||window.innerWidth)),H=Math.max(1,Math.round(G?.height||xt.height||window.innerHeight));re&&!T()&&Pe!==!0||((re||ge!==I||H!==k||l.getPixelRatio()!==d)&&(re=!1,I=ge,k=H,l.setPixelRatio(d),l.setSize(I,k,!1),h.left=-I/2,h.right=I/2,h.top=k/2,h.bottom=-k/2,h.updateProjectionMatrix(),D=!0),pe())}function nt(){let Pe=t.frame||{x:0,y:0,width:I,height:k},xt=Number.isFinite(Pe.x)?Pe.x:0,G=Number.isFinite(Pe.y)?Pe.y:0,ge=Math.max(1,Number.isFinite(Pe.width)?Pe.width:I),H=Math.max(1,Number.isFinite(Pe.height)?Pe.height:k),ce=Math.max(v.size.y,v.size.x/(ge/H))*.55,ve=g.material.uniforms;ve.uTargetScale.value=H/(2*ce),ve.uTargetCenter.value.set(xt+ge/2-I/2,k/2-G-H/2);let Ce=t.portal,Te=Ce&&[Ce.x,Ce.y,Ce.width,Ce.height].every(Number.isFinite)&&Ce.width>0&&Ce.height>0,Je=Te?pi(Number(Ce.mix)||0,0,1):1,et=Te?Ti.lerp(Ce.width,I,Je):I,Xe=Te?Ti.lerp(Ce.height,k,Je):k,Qe=Te?Ce.x*(1-Je):0,bt=Te?Ce.y*(1-Je):0;ve.uViewport.value.set(et,Xe),ve.uFieldCenter.value.set(Qe+et/2-I/2,k/2-bt-Xe/2);let it=t.exitTarget||{x:I/2,y:k/2};ve.uExitTarget.value.set(it.x-I/2,k/2-it.y);let rt=t.workOrigin||{x:I/2,y:k/2,width:I*.4,height:k*.3};ve.uWorkOrigin.value.set(rt.x+rt.width/2-I/2,k/2-rt.y-rt.height/2,rt.width,rt.height);let R=t.workOffset||{x:I/2,y:k/2},j=y?.groupBounds?.[3]||{width:1,height:1};if(ve.uWorkTarget.value.set(R.x+j.width/2-I/2,k/2-R.y-j.height/2),p){let X=p.material.uniforms;X.uCanvas.value.set(I,k),X.uFieldCenter.value.copy(ve.uFieldCenter.value),X.uFieldSize.value.copy(ve.uViewport.value),X.uExitTarget.value.copy(ve.uExitTarget.value),X.uWorkOrigin.value.copy(ve.uWorkOrigin.value),X.uTextProgress.value.set(...[0,1,2].map(ie=>pi(Number(t.textProgress?.[ie])||0,0,1)),ae()),X.uTextOpacity.value.set(...[0,1,2].map(ie=>pi(Number(t.textOpacity?.[ie])||0,0,1)),pi(Number(t.workOpacity)||0,0,1)),X.uTextOffsets.value.forEach((ie,K)=>{let Re=K===3?R:t.textOffsets?.[K];ie.set(Number(Re?.x)||0,Number(Re?.y)||0)})}}function ze(){l.setViewport(0,0,I,k),l.clear(!0,!1,!1),N=!1,L=!1,we=0}function Ve(){t.noAdapt||Z>=2||(m=Math.max(2400,Math.floor(m*.72)),g.geometry.setDrawRange(0,m),d=Math.max(.8,d-.2),Z++,ue(),B=0)}function J(Pe){if(A=0,!Le()){te=0,me=0,ne=0;return}if(!T()){L&&ze(),D=!1,te=0,me=0,ne=0;return}let xt=ee(),G=D;if(!G&&(!xt||Pe<ne-.5)){xt&&pe();return}let ge=me?Math.min(.06,Math.max(0,(Pe-me)/1e3)):0;me=Pe,xt&&(z+=ge),U&&Pe>=ke&&(U=!1),fe.lerp(Ie,1-Math.exp(-ge*14));let H=U&&xt&&t.interactive!==!1?1:0;xe+=(H-xe)*(1-Math.exp(-ge*(H?14:4.3))),xe<.001&&!H&&(xe=0);let ce=pi(Number(t.progress)||0,0,1),ve=t.workActive||le()>0?1:1-pi(Number(t.photoOpacity)||0,0,1),Ce=g.material.uniforms;if(Ce.uProgress.value=ce,Ce.uPixelRatio.value=d,Ce.uOpacity.value=ve,Ce.uTime.value=z,Ce.uMotionStrength.value=q?t.workActive||le()>0?1:vf(.035,.12,ce)*(1-vf(.74,.9,ce)):0,Ce.uPointer.value.copy(fe),Ce.uPointerStrength.value=xe,Ce.uExitProgress.value=le(),Ce.uWorkProgress.value=ae(),Ce.uWorkMode.value=t.workActive?1:0,g.visible=Se(),g.geometry.setDrawRange(0,t.workActive?Math.min(m,c.low?280:480):m),p){let Qe=p.material.uniforms;Qe.uTime.value=z,Qe.uPixelRatio.value=d,Qe.uMotionStrength.value=q?1:0,Qe.uPointerStrength.value=xe,Qe.uPointer.value.copy(fe),Qe.uExitProgress.value=le(),Qe.uWorkMode.value=t.workActive?1:0,p.visible=P()}nt();let Te=performance.now();ze();try{l.render(u,h)}catch(Qe){Tt(),o?.(Qe);return}we=l.info.render.calls,N=g.visible||!!p?.visible,se++,D=!1;let Je=Pe-te,et=performance.now()-Te,Xe=Math.max(G?1e3/60:de,window.SceneIdle?.pace()||0);te&&Je<150&&(xt||Math.abs(ce-He)>5e-4)&&(B=Je>Xe*1.8||et>20?B+1:Math.max(0,B-2),B>=18&&Ve()),te=Pe,He=ce,ne=G||!ne?Pe+de:Math.max(ne+de,Pe+1),(D||xt)&&pe()}function W(Pe){return!!Pe?.closest?.('nav, .nav-wrap, a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable], [data-no-particles]')}function oe(){U=!1,ke=0}function Oe(Pe,xt,G,ge=!1){if(!ee()||t.interactive===!1||W(Pe.target)){oe();return}Ie.set(xt-I/2,k/2-G),(!$||xe<.001)&&fe.copy(Ie),$=!0,U=!0,ke=ge?1/0:performance.now()+700,D=!0,pe()}function Q(Pe){if(Pe.isPrimary===!1||Pe.pointerType==="mouse"&&Pe.buttons>1){oe();return}Oe(Pe,Pe.clientX,Pe.clientY,Pe.pointerType==="touch")}function Ue(Pe){!Pe.relatedTarget&&Pe.pointerType!=="touch"&&oe()}function We(Pe){if(Pe.touches.length!==1){oe();return}let xt=Pe.touches[0];Oe(Pe,xt.clientX,xt.clientY,!0)}function Ke(){q=!V.matches,oe(),xe=0,me=0,ne=0,be(!0)}function De(){te=0,be(!0)}function O(Pe){Pe.preventDefault(),w=!0,be(),o?.(new Error("Portrait WebGL context was lost"))}function Me(){w=!1,be(!0)}window.addEventListener("pointermove",Q,{passive:!0}),window.addEventListener("pointerdown",Q,{passive:!0}),window.addEventListener("pointerup",oe,{passive:!0}),window.addEventListener("pointercancel",oe,{passive:!0}),window.addEventListener("pointerout",Ue,{passive:!0}),window.addEventListener("touchstart",We,{passive:!0}),window.addEventListener("touchmove",We,{passive:!0}),window.addEventListener("touchend",oe,{passive:!0}),window.addEventListener("touchcancel",oe,{passive:!0}),window.addEventListener("blur",oe),V.addEventListener?V.addEventListener("change",Ke):V.addListener(Ke),document.addEventListener("visibilitychange",De),i.addEventListener("webglcontextlost",O),i.addEventListener("webglcontextrestored",Me);let re=!1;window.SceneIdle?.holds("portrait",{full:()=>!re,give(){C||re||T()||w||(re=!0,A&&cancelAnimationFrame(A),A=0,N=L=!1,l.setSize(I,1,!1))},async bring(){ue(!0)}});let he=typeof ResizeObserver<"u"?new ResizeObserver(ue):null;he?.observe(e),he||window.addEventListener("resize",ue);let Fe=typeof IntersectionObserver<"u"?new IntersectionObserver(Pe=>{_=Pe.some(xt=>xt.isIntersecting),be(!0)}):null;Fe?.observe(i),ue();let Ne=Promise.resolve().then(()=>n??s?.(r)).then(async Pe=>{if(C)throw new Error("Portrait was disposed before loading finished");if(!Pe?.positions?.length||Pe.positions.length%3||!Pe.indices?.length||Pe.indices.length%3||Pe.colors?.length!==Pe.positions.length)throw new Error("Portrait asset must include matching positions/colors and triangle indices");v=Xw(Pe),S=Pe.indices.length/3;let xt=jw(Pe,v,c.count),G=l.getContext();if(x=G.getParameter(G.ALIASED_POINT_SIZE_RANGE)[1],g=new Bi(xt,new Rt({uniforms:{uProgress:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uOpacity:{value:0},uPointSize:{value:c.pointSize},uPixelRatio:{value:d},uPointLimit:{value:x},uTargetScale:{value:1},uBottomY:{value:-v.size.y*.5},uPortraitHeight:{value:v.size.y},uPortraitWidth:{value:v.size.x},uExitProgress:{value:0},uWorkProgress:{value:0},uWorkMode:{value:0},uExitTarget:{value:new Ee},uWorkTarget:{value:new Ee},uWorkOrigin:{value:new Et},uTargetCenter:{value:new Ee},uViewport:{value:new Ee(I,k)},uFieldCenter:{value:new Ee},uPointer:{value:new Ee}},vertexShader:Yw,fragmentShader:im,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),g.frustumCulled=!1,u.add(g),ue(),nt(),await f(u),await a?.(),C)throw new Error("Portrait was disposed before shader preparation finished");return ze(),l.render(u,h),E=!0,be(!0),_t}).catch(Pe=>{throw C||(Tt(),o?.(Pe)),Pe});async function qe(Pe){if(await Ne,C)throw new Error("Portrait has been disposed");if(!Pe?.positions?.length||Pe.positions.length%3||Pe.colors?.length!==Pe.positions.length||Pe.groupIds?.length!==Pe.positions.length/3||Pe.groupBounds?.length!==4)throw new Error("Text targets require matching positions/colors/groups and four group bounds");let xt=++M,G=c.low?1800:4e3;if(Pe.groupIds.length>G)throw new Error(`Text targets exceed the ${G}-point device budget`);let ge=Kw(Pe),H=new Rt({uniforms:{uTextProgress:{value:new Et},uTextOpacity:{value:new Et(1,1,1,1)},uTextOffsets:{value:Array.from({length:4},()=>new Ee)},uTextBounds:{value:Pe.groupBounds.map(Ce=>new Ee(Ce.width,Ce.height))},uCanvas:{value:new Ee(I,k)},uFieldCenter:{value:new Ee},uFieldSize:{value:new Ee(I,k)},uExitTarget:{value:new Ee},uWorkOrigin:{value:new Et},uPointer:{value:new Ee},uExitProgress:{value:0},uWorkMode:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uPointSize:{value:c.low?1.65:1.6},uPixelRatio:{value:d},uPointLimit:{value:x},uOpacity:{value:1}},vertexShader:Zw,fragmentShader:im,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),ce=new Bi(ge,H);ce.frustumCulled=!1,ce.visible=!1;let ve=new cn;ve.add(ce);try{if(ce.visible=!0,await f(ve),ce.visible=!1,await a?.(),C)throw new Error("Portrait disposed while preparing text")}catch(Ce){throw ve.remove(ce),ge.dispose(),H.dispose(),Ce}return ve.remove(ce),xt!==M?(ge.dispose(),H.dispose(),Pe.groupBounds):(u.add(ce),p&&(u.remove(p),p.geometry.dispose(),p.material.dispose()),p=ce,y=Pe,b=Pe.groupIds.length,nt(),be(!0),Pe.groupBounds)}function vt(){let Pe=pi(Number(t.progress)||0,0,1),xt=pi(Number(t.photoOpacity)||0,0,1),G=t.visible?t.workActive?"work-title":le()>0&&le()<1?"intro-disintegration":P()&&xt===1?"text-assembly":xt===1?"photo":Pe<=.005?"waiting":Pe<.58?"rising-stars":Pe<.9?"face-assembly":Pe<.94?"settled-dots":"photo-crossfade":"hidden";return{ready:E,visible:!!t.visible,running:!!A,particles:m,textParticles:b,textBudget:c.low?1800:4e3,textEnabled:t.textEnabled!==!1,textGroups:y?.groupBounds.map(ge=>ge.count)||[],textProgress:[0,1,2].map(ge=>Number(t.textProgress?.[ge])||0),textOpacity:[0,1,2].map(ge=>Number(t.textOpacity?.[ge])||0),exitProgress:le(),workActive:!!t.workActive,workProgress:ae(),workOpacity:pi(Number(t.workOpacity)||0,0,1),dpr:d,drawCalls:we,renderedFrames:se,qualityReductions:Z,sourceTriangles:S,geometries:l.info.memory.geometries,textures:l.info.memory.textures,kind:"photographic-particles",interactive:ee()&&t.interactive!==!1,motionActive:ee(),motionEnabled:q,ambientFps:c.low?30:45,motionTime:z,pointerStrength:xe,pointerActive:U,portalFramed:!!t.portal,progress:Pe,photoOpacity:xt,phase:G}}function Tt(){C||(C=!0,A&&cancelAnimationFrame(A),A=0,he?.disconnect(),Fe?.disconnect(),window.removeEventListener("resize",ue),window.removeEventListener("pointermove",Q),window.removeEventListener("pointerdown",Q),window.removeEventListener("pointerup",oe),window.removeEventListener("pointercancel",oe),window.removeEventListener("pointerout",Ue),window.removeEventListener("touchstart",We),window.removeEventListener("touchmove",We),window.removeEventListener("touchend",oe),window.removeEventListener("touchcancel",oe),window.removeEventListener("blur",oe),V.removeEventListener?V.removeEventListener("change",Ke):V.removeListener(Ke),document.removeEventListener("visibilitychange",De),i.removeEventListener("webglcontextlost",O),i.removeEventListener("webglcontextrestored",Me),g?.geometry.dispose(),g?.material.dispose(),p?.geometry.dispose(),p?.material.dispose(),l.dispose(),l.forceContextLoss())}let _t={ready:Ne,update:be,resize:ue,setTextTargets:qe,stats:vt,dispose:Tt};return _t}var vl=new Map,$w=[[439,49],[446,57],[454,61],[457,65],[464,69],[477,73],[515,77],[527,81],[529,85],[531,89],[534,93],[563,97],[570,101],[573,105],[573,109],[572,113],[570,117],[569,121],[569,125],[569,129],[572,133],[573,137],[571,141],[573,145],[575,149],[576,153],[576,157],[576,161],[576,165],[575,169],[575,173],[575,177],[574,181],[576,185],[574,189],[583,193],[588,197],[588,201],[588,205],[588,209],[587,213],[583,217],[580,221],[578,225],[578,229],[577,233],[574,237],[572,241],[570,245],[567,249],[562,253],[561,257],[566,261],[570,265],[572,269],[572,273],[572,277],[572,281],[570,285],[566,289],[559,293],[559,297],[560,301],[559,305],[551,309],[548,313],[546,317],[543,321],[540,325],[538,329],[533,333],[528,337],[517,341],[517,345],[517,349],[517,353],[518,357],[520,361],[522,365],[527,369],[530,373],[532,377],[535,381],[541,385],[545,389],[550,393],[555,397],[559,401],[565,405],[571,409],[577,413],[584,417],[592,421],[598,425],[605,429],[611,433],[618,437],[624,441],[630,445],[636,449],[642,453],[647,457],[652,461],[658,465],[662,469],[667,473],[673,477],[678,481],[682,485],[686,489],[689,493],[692,497],[694,501],[697,505],[699,509],[701,513],[703,517],[705,521],[707,525],[709,529],[710,533],[710,537],[711,541],[711,545],[711,549],[711,553],[711,557],[711,561],[712,565],[712,569],[712,573],[713,577],[714,581],[714,585],[714,589],[714,593],[715,597],[715,601],[715,605],[714,609],[714,613],[713,617],[712,621],[711,625],[710,629],[709,633],[708,637],[707,641],[707,645],[706,649],[705,653],[704,657],[702,661],[701,665],[699,669],[697,673],[696,677],[694,681],[693,685],[692,689],[691,693],[689,697],[689,700],[150,700],[150,697],[150,693],[150,689],[150,685],[150,681],[150,677],[150,673],[150,669],[150,665],[150,661],[150,657],[150,653],[150,649],[150,645],[150,641],[151,637],[153,633],[156,629],[157,625],[157,621],[158,617],[157,613],[157,609],[157,605],[158,601],[159,597],[161,593],[163,589],[165,585],[167,581],[168,577],[169,573],[171,569],[173,565],[175,561],[176,557],[177,553],[178,549],[181,545],[183,541],[185,537],[188,533],[190,529],[193,525],[196,521],[198,517],[200,513],[204,509],[207,505],[211,501],[215,497],[216,493],[218,489],[220,485],[224,481],[231,477],[243,473],[253,469],[262,465],[271,461],[279,457],[290,453],[298,449],[305,445],[314,441],[321,437],[326,433],[332,429],[340,425],[351,421],[358,417],[363,413],[368,409],[373,405],[376,401],[377,397],[377,393],[377,389],[377,385],[376,381],[376,377],[376,373],[376,369],[375,365],[374,361],[375,357],[373,353],[368,349],[364,345],[361,341],[358,337],[357,333],[354,329],[351,325],[351,321],[349,317],[348,313],[346,309],[345,305],[340,301],[333,297],[339,293],[332,289],[327,285],[321,281],[319,277],[330,273],[327,269],[325,265],[325,261],[323,257],[326,253],[328,249],[327,245],[326,241],[325,237],[323,233],[321,229],[318,225],[314,221],[298,217],[295,213],[295,209],[296,205],[297,201],[301,197],[298,193],[299,189],[300,185],[309,181],[311,177],[318,173],[316,169],[308,165],[308,161],[307,157],[305,153],[302,149],[302,145],[303,141],[305,137],[307,133],[310,129],[312,125],[316,121],[333,117],[335,113],[336,109],[344,105],[350,101],[349,97],[359,93],[361,89],[362,85],[368,81],[377,77],[378,73],[395,69],[405,65],[418,61],[423,57],[430,49]];function Jw(i,e){let t=[];for(let n=0;n<i.length;n++){let r=i[(n+i.length-1)%i.length],s=i[n],o=r[1]<=e,a=s[1]<=e;if(o!==a){let c=(e-r[1])/(s[1]-r[1]);t.push([r[0]+(s[0]-r[0])*c,e])}a&&t.push(s.slice())}return t}function Qw(i,e=1.25){let t=i.map((o,a)=>{let c=i[(a+i.length-1)%i.length],l=i[(a+1)%i.length],u=Math.hypot(o[0]-c[0],o[1]-c[1]),h=Math.hypot(l[0]-o[0],l[1]-o[1]),f=Math.min(e,u*.35,h*.35);return{point:o,enter:o.map((d,m)=>d+(c[m]-d)*f/u),leave:o.map((d,m)=>d+(l[m]-d)*f/h)}}),n=[],r=o=>o.map(a=>Number(a.toFixed(3))).join(","),s=[`M${r(t[0].enter)}`];for(let{point:o,enter:a,leave:c}of t){s.push(`L${r(a)}Q${r(o)} ${r(c)}`),n.push(a);for(let l of[.25,.5,.75,1])n.push(o.map((u,h)=>(1-l)**2*a[h]+2*(1-l)*l*u+l**2*c[h]))}return{samples:n,path:s.join("")+"Z"}}var lm=Qw($w),um=Jw(lm.samples,700),er={left:150,top:37,width:662.9574468085107,height:663},{left:hm,top:fm}=er,om=um.map(([i,e])=>[(i-hm)/er.width,(e-fm)/er.height]),e2=`<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${lm.path}"/></svg>`,t2=`url("data:image/svg+xml,${encodeURIComponent(e2)}")`,xf=Object.freeze({sourceWidth:1672,sourceHeight:941,sourceRect:er,sourceContour:um,normalizedContour:om,maskImage:t2,aspect:er.width/er.height,clipPath:`polygon(${om.map(([i,e])=>`${(i*100).toFixed(6)}% ${(e*100).toFixed(6)}%`).join(",")})`,imageCss:{width:`${(1672/er.width*100).toFixed(6)}%`,height:`${(941/er.height*100).toFixed(6)}%`,left:`${(-hm/er.width*100).toFixed(6)}%`,top:`${(-fm/er.height*100).toFixed(6)}%`}});function Aa(i){return i.reason||new DOMException("Portrait loading was cancelled.","AbortError")}function am(i,e){return e?e.aborted?Promise.reject(Aa(e)):new Promise((t,n)=>{let r=()=>n(Aa(e));e.addEventListener("abort",r,{once:!0}),i.then(t,n).finally(()=>e.removeEventListener("abort",r))}):i}function n2(i){if(vl.has(i.href))return vl.get(i.href);let e=new Promise((t,n)=>{let r=document.createElement("script");r.async=!0,r.src=i.href,r.onload=()=>{r.remove();let s=globalThis.PortraitEmbeddedData;if(s?.version!==7||s.encoding!=="base64"||typeof s.data!="string"){n(new Error("Invalid embedded portrait asset."));return}try{let o=atob(s.data),a=new Uint8Array(o.length);for(let c=0;c<o.length;c++)a[c]=o.charCodeAt(c);globalThis.PortraitEmbeddedData===s&&delete globalThis.PortraitEmbeddedData,t(a.buffer)}catch(o){n(o)}},r.onerror=()=>{r.remove(),n(new Error("Embedded portrait asset unavailable."))},document.head.append(r)});return vl.set(i.href,e),e.catch(()=>vl.delete(i.href)),e}function cm(i,{textureUrl:e=""}={}){let t=new DataView(i);if(i.byteLength<40||t.getUint32(0,!1)!==1380208689)throw new Error("Invalid portrait asset.");let n=t.getUint32(4,!0),r=t.getUint32(8,!0);if(t.getUint32(36,!0)!==1||!n||n>=65536||r%3||i.byteLength!==40+n*13+r*2)throw new Error("Unsupported portrait asset layout.");let o=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),a=[0,1,2].map(d=>t.getFloat32(24+d*4,!0));if(o.some((d,m)=>!Number.isFinite(d)||!Number.isFinite(a[m])||a[m]<=d))throw new Error("Invalid portrait bounds.");let c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),h=new Uint16Array(r),f=40;for(let d=0;d<c.length;d++){let m=d%3;c[d]=o[m]+t.getUint16(f,!0)/65535*(a[m]-o[m]),f+=2}for(let d=0;d<u.length;d++)u[d]=t.getUint16(f,!0)/65535,f+=2;for(let d=0;d<l.length;d++)l[d]=t.getUint8(f++)/255;for(let d=0;d<r;d++)if(h[d]=t.getUint16(f,!0),f+=2,h[d]>=n)throw new Error("Invalid portrait triangle.");return{positions:c,colors:l,uvs:u,indices:h,textureUrl:e,bounds:{min:o,max:a},presentation:xf,kind:"photo-depth-approximation"}}async function dm({signal:i,baseUrl:e}={}){let t=new URL(e||"assets/face/",document.baseURI),n=new URL("portrait-depth.bin.gz?v=7",t),r=new URL("portrait-depth.bin?v=7",t),s=new URL("../roshan-portrait.webp",t).href;if(i?.aborted)throw Aa(i);if(t.protocol==="file:"){let u=new URL("portrait-data.js?v=7",t),h=await am(n2(u),i);if(i?.aborted)throw Aa(i);return cm(h,{textureUrl:s})}let o=typeof DecompressionStream=="function",c=await(await am(window.Line.get((o?n:r).href,{at:3,ahead:.5,size:58e3}),i)).arrayBuffer(),l=new Uint8Array(c,0,Math.min(c.byteLength,2));if(l[0]===31&&l[1]===139&&(c=await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i?.aborted)throw Aa(i);return cm(c,{textureUrl:s})}function i2(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function r2(i){let e=i.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);return e?[Number(e[1])/255,Number(e[2])/255,Number(e[3])/255]:[.9,.91,.94]}function s2(i,e){return e.textTransform==="uppercase"?i.toUpperCase():e.textTransform==="lowercase"?i.toLowerCase():i}function o2(i,e){if(!i)return null;let t=i.getBoundingClientRect(),n=t.width,r=t.height;if(n<=0||r<=0||t.width<=0||t.height<=0)return null;let s=t.width/n,o=t.height/r,a=3,c=Math.min(1,4096/(n+a*2),4096/(r+a*2)),l=document.createElement("canvas");l.width=Math.max(1,Math.ceil((n+a*2)*c)),l.height=Math.max(1,Math.ceil((r+a*2)*c));let u=l.getContext("2d",{willReadFrequently:!0});if(!u)return null;u.scale(c,c),u.textBaseline="alphabetic";let h=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),f=document.createRange(),d;for(;d=h.nextNode();){let p=d.parentElement;if(!p||p.closest('[aria-hidden="true"], [data-particle-decoration], script, style'))continue;let y=getComputedStyle(p);if(y.display==="none")continue;u.font=`${y.fontStyle} ${y.fontWeight} ${y.fontSize} ${y.fontFamily}`,u.fillStyle=y.color;let x=u.measureText("Hg"),b=parseFloat(y.fontSize)||16,M=x.fontBoundingBoxAscent??x.actualBoundingBoxAscent??b*.8,S=x.fontBoundingBoxDescent??x.actualBoundingBoxDescent??b*.2;for(let E=0;E<d.length;){let w=d.textContent.codePointAt(E)>65535?2:1,_=d.textContent.slice(E,E+w);f.setStart(d,E),f.setEnd(d,E+w);let A=f.getBoundingClientRect();if(E+=w,!_.trim()||A.width<=0||A.height<=0)continue;let D=(A.left-t.left)/s,L=(A.top-t.top)/o,N=A.height/o,I=L+(N-M-S)*.5+M;u.fillText(s2(_,y),D+a,I+a)}}f.detach?.();let m=u.getImageData(0,0,l.width,l.height).data,v=[],g=Math.max(1,Math.round(c*1.7));for(let p=0;p<l.height;p+=g)for(let y=0;y<l.width;y+=g){let x=(p*l.width+y)*4;m[x+3]<80||v.push([(y+.5)/c-a,(p+.5)/c-a,m[x]/255,m[x+1]/255,m[x+2]/255])}return{group:e,width:n,height:r,candidates:v,color:r2(getComputedStyle(i).color)}}async function pm(i,{maxPoints:e=4e3}={}){await document.fonts?.ready;let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<721||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,n=Math.max(0,Math.min(t?1800:4e3,Math.floor(e))),r=Array.from({length:4},(v,g)=>o2(i[g],g)),s=r.reduce((v,g)=>v+(g?.candidates.length||0),0),o=r.map(v=>Math.sqrt(v?.candidates.length||0)),a=o.reduce((v,g)=>v+g,0),c=r.map(v=>({width:v?.width||1,height:v?.height||1,count:0})),l=[],u=Math.min(n,s),h=i2(2119695054);r.forEach((v,g)=>{if(!v?.candidates.length||!u)return;let p=o.slice(g).reduce((x,b)=>x+b,0),y=Math.min(v.candidates.length,p>0?Math.max(1,Math.round(u*o[g]/p)):0);for(let x=0;x<y;x++){let b=Math.min(v.candidates.length-1,Math.floor((x+h())*v.candidates.length/y));l.push({group:g,value:v.candidates[b]})}c[g].count=y,u-=y});let f=new Float32Array(l.length*3),d=new Float32Array(l.length*3),m=new Float32Array(l.length);return l.forEach(({group:v,value:g},p)=>{f.set([g[0],g[1],0],p*3),d.set(g.slice(2,5),p*3),m[p]=v}),{positions:f,colors:d,groupIds:m,groupBounds:c,count:l.length,colorSpace:"srgb",totalWeight:a}}var is=class extends xr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new zf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Zr.extractUrlBase(e);o=Zr.resolveURL(l,this.path)}else o=Zr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new xa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bm){try{o[qt.KHR_BINARY_GLTF]=new Bf(e)}catch(h){r&&r(h);return}s=JSON.parse(o[qt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new jf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case qt.KHR_MATERIALS_UNLIT:o[h]=new Mf;break;case qt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Hf(s,this.dracoLoader);break;case qt.KHR_TEXTURE_TRANSFORM:o[h]=new Vf;break;case qt.KHR_MESH_QUANTIZATION:o[h]=new Gf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function a2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wf=class{constructor(e){this.parser=e,this.name=qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new st(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],On);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Hi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Si(u),l.distance=h;break;case"spot":l=new Wc(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Er(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Mf=class{constructor(){this.name=qt.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){let r=[];e.color=new st(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Xt))}return Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],On)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Xt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(a[0],a[1],a[2],On),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Lf=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(a[0],a[1],a[2],On),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Xt)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=qt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=qt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Nf=class{constructor(e){this.parser=e,this.name=qt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kf=class{constructor(e){this.parser=e,this.name=qt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Of=class{constructor(e){this.name=qt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},zf=class{constructor(e){this.name=qt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==Ci.TRIANGLES&&l.mode!==Ci.TRIANGLE_STRIP&&l.mode!==Ci.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let v=new pt,g=new F,p=new Qn,y=new F(1,1,1),x=new Gr(m.geometry,m.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,v.compose(g,p,y));for(let b in c)if(b==="_COLOR_0"){let M=c[b];x.instanceColor=new Ji(M.array,M.itemSize,M.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,c[b]);un.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},bm="glTF",Ra=12,mm={JSON:1313821514,BIN:5130562},Bf=class{constructor(e){this.name=qt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ra,s=new DataView(e,Ra),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===mm.JSON){let l=new Uint8Array(e,Ra+o,a);this.content=n.decode(l)}else if(c===mm.BIN){let l=Ra+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Hf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=qf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=qf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Io[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(d)},a,l,On,f)})})}},Vf=class{constructor(){this.name=qt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Gf=class{constructor(){this.name=qt.KHR_MESH_QUANTIZATION}},xl=class extends Xr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,y=1-g,x=p-f+h;for(let b=0;b!==a;b++){let M=o[v+b+a],S=o[v+b+c]*u,E=o[m+b+a],C=o[m+b]*u;s[b]=y*M+x*S+g*E+p*C}return s}},c2=new Qn,Wf=class extends xl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return c2.fromArray(s).normalize().toArray(s),s}},Ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gm={9728:Un,9729:vn,9984:zh,9985:Jo,9986:Qs,9987:mn},vm={33071:ki,33648:_s,10497:Xn},bf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},l2={CUBICSPLINE:void 0,LINEAR:po,STEP:fo},yf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function u2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function Ls(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Er(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function h2(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function f2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function d2(i){let e,t=i.extensions&&i.extensions[qt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_f(t.attributes):e=i.indices+":"+_f(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+_f(i.targets[n]);return e}function _f(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function p2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var m2=new pt,jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new a2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Gc(this.options.manager):this.textureLoader=new Xc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Ls(s,a,r),Er(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Zr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=bf[r.type],a=Io[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Kt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=bf[r.type],l=Io[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,v,g;if(d&&d!==h){let p=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(y);x||(v=new l(a,p*d,r.count*d/u),x=new la(v,d/u),t.cache.add(y,x)),g=new ua(x,c,f%d/u,m)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),g=new Kt(v,c,m);if(r.sparse!==void 0){let p=bf.SCALAR,y=Io[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,M=new y(o[1],x,r.sparse.count*p),S=new l(o[2],b,r.sparse.count*c);a!==null&&(g=new Kt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,C=M.length;E<C;E++){let w=M[E];if(g.setX(w,S[E*c]),c>=2&&g.setY(w,S[E*c+1]),c>=3&&g.setZ(w,S[E*c+2]),c>=4&&g.setW(w,S[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=gm[f.magFilter]||vn,u.minFilter=gm[f.minFilter]||mn,u.wrapS=vm[f.wrapS]||Xn,u.wrapT=vm[f.wrapT]||Xn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Un&&u.minFilter!==vn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new yn(v);g.needsUpdate=!0,f(g)}),t.load(Zr.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Er(h,o),h.userData.mimeType=o.mimeType||p2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[qt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[qt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ts,ei.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Es,ei.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kn}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[qt.KHR_MATERIALS_UNLIT]){let h=r[qt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new st(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],On),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Xt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Dt);let u=s.alphaMode||yf.OPAQUE;if(u===yf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===yf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Gt&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ee(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Gt&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Gt){let h=s.emissiveFactor;a.emissive=new st().setRGB(h[0],h[1],h[2],On)}return s.emissiveTexture!==void 0&&o!==Gt&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Xt)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Er(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ls(r,h,s),h})}createUniqueName(e){let t=an.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return xm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=d2(l),h=r[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[qt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=xm(new Ft,l,t),r[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?u2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],g=o[d],p,y=l[d];if(g.mode===Ci.TRIANGLES||g.mode===Ci.TRIANGLE_STRIP||g.mode===Ci.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Cc(v,y):new Ge(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Ci.TRIANGLE_STRIP?p.geometry=cf(p.geometry,$c):g.mode===Ci.TRIANGLE_FAN&&(p.geometry=cf(p.geometry,ya));else if(g.mode===Ci.LINES)p=new Ss(v,y);else if(g.mode===Ci.LINE_STRIP)p=new vo(v,y);else if(g.mode===Ci.LINE_LOOP)p=new Dc(v,y);else if(g.mode===Ci.POINTS)p=new Bi(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&f2(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Er(p,s),g.extensions&&Ls(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Ls(r,h[0],s),h[0];let f=new At;s.extensions&&Ls(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(Ti.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ti(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Er(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new pt;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Pc(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],m=r.samplers[d.sampler],v=d.target,g=v.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,y=r.parameters!==void 0?r.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let y=0,x=f.length;y<x;y++){let b=f[y],M=d[y],S=m[y],E=v[y],C=g[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,M,S,E,C);if(w)for(let _=0;_<w.length;_++)p.push(w[_])}return new Vc(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,m2)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new ha:l.length>1?u=new At:l.length===1?u=l[0]:u=new un,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Er(u,s),s.extensions&&Ls(n,u,s),s.matrix!==void 0){let h=new pt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new At;n.name&&(s.name=r.createUniqueName(n.name)),Er(s,n),n.extensions&&Ls(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof ei||f instanceof yn)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];ns[s.path]===ns.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ns[s.path]){case ns.weights:l=mr;break;case ns.rotation:l=gr;break;case ns.position:case ns.scale:l=vr;break;default:n.itemSize===1?l=mr:l=vr;break}let u=r.interpolation!==void 0?l2[r.interpolation]:po,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ns[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xf(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof gr?Wf:xl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function g2(i,e,t){let n=e.attributes,r=new _n;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let u=Xf(Io[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new F,c=new F;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Xf(Io[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new ui;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function xm(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=qf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Vt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Vt.workingColorSpace}" not supported.`),Er(i,e),g2(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?h2(i,e.targets,t):i})}var ym=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?e:i,s,o=WebAssembly.instantiate(a(r),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function a(p){for(var y=new Uint8Array(p.length),x=0;x<p.length;++x){var b=p.charCodeAt(x);y[x]=b>96?b-97:b>64?b-39:b+4}for(var M=0,x=0;x<p.length;++x)y[M++]=y[x]<60?n[y[x]]:(y[x]-60)*64+y[++x];return y.buffer.slice(0,M)}function c(p,y,x,b,M,S){var E=s.exports.sbrk,C=x+3&-4,w=E(C*b),_=E(M.length),A=new Uint8Array(s.exports.memory.buffer);A.set(M,_);var D=p(w,x,b,_,M.length);if(D==0&&S&&S(w,C,b),y.set(A.subarray(w,w+x*b)),E(w-E(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(x){var b=x.data;y.pending-=b.count,y.requests[b.id][b.action](b.value),delete y.requests[b.id]},y}function m(p){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(r))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),x=new Blob([y],{type:"text/javascript"}),b=URL.createObjectURL(x),M=0;M<p;++M)h[M]=d(b);URL.revokeObjectURL(b)}function v(p,y,x,b,M){for(var S=h[0],E=1;E<h.length;++E)h[E].pending<S.pending&&(S=h[E]);return new Promise(function(C,w){var _=new Uint8Array(x),A=f++;S.pending+=p,S.requests[A]={resolve:C,reject:w},S.object.postMessage({id:A,count:p,size:y,source:_,mode:b,filter:M},[_.buffer])})}function g(p){o.then(function(){var y=p.data;try{var x=new Uint8Array(y.count*y.size);c(s.exports[y.mode],x,y.count,y.size,y.source,s.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(b){self.postMessage({id:y.id,count:y.count,action:"reject",value:b})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,x,b,M){c(s.exports.meshopt_decodeVertexBuffer,p,y,x,b,s.exports[l[M]])},decodeIndexBuffer:function(p,y,x,b){c(s.exports.meshopt_decodeIndexBuffer,p,y,x,b)},decodeIndexSequence:function(p,y,x,b){c(s.exports.meshopt_decodeIndexSequence,p,y,x,b)},decodeGltfBuffer:function(p,y,x,b,M,S){c(s.exports[u[M]],p,y,x,b,s.exports[l[S]])},decodeGltfBufferAsync:function(p,y,x,b,M){return h.length>0?v(p,y,x,u[b],l[M]):o.then(function(){var S=new Uint8Array(p*y);return c(s.exports[u[b]],S,p,y,x,s.exports[l[M]]),S})}}})();var Ca=new F(1,0,0),_m=new F(0,1,0),v2=i=>Math.min(1,Math.max(0,i)),x2=i=>{let e=v2(i);return e*e*e*(e*(6*e-15)+10)},rs=(i,e,t)=>[[i,t],[e,[t[0],[-t[1][0],t[1][1],t[1][2]],(t[2]||[]).map(([n,r,s])=>[n,n===Ca?r:-r,[-s[0],s[1],s[2]]])]]],b2=[[1,[[0,.5],[0,.6,.1],[[Ca,-.13,[0,.95,.65]]]]],[5,[[.06,.55],[0,-.03,.62]]],...rs(20,21,[[.16,.62],[.1,.02,.36]]),...rs(12,13,[[.1,.62],[.66,0,.04],[[Ca,.9,[.75,.375,1.3]],[_m,.22,[.75,.375,1.3]]]]),...rs(14,15,[[.2,.72],[.62,0,-.04],[[Ca,.9,[.75,.375,-1.51]]]]),...rs(16,17,[[.2,.7],[.27,0,.02]]),...rs(18,19,[[.28,.78],[.25,0,-.02]]),...rs(10,11,[[.2,.68],[.27,.05,.1]]),...rs(2,3,[[.16,.7],[.5,.02,0],[[_m,-.1,[.8,.7,.66]]]]),[28,[[.36,.95],[0,.3,.02]]],[7,[[.3,.85],[0,.34,-.02]]],[8,[[.24,.76],[0,.26,.14]]],[9,[[.28,.8],[0,.24,-.16]]],[4,[[.2,.7],[0,.3,-.36],[[Ca,.12,[0,1.05,-1.95]]]]],[6,[[.16,.66],[0,-.03,-.5]]],...rs(22,23,[[.26,.72],[.07,.02,-.24]])],y2=new F(0,Math.sin(.275),-Math.cos(.275)),wm=[24,[.419,.961,.423]],_2=i=>-(4.6*Math.min(1,i/6)+.741*i)*Math.PI/180,bl=30,w2=.7;function Mm(){let i=Array.from({length:bl},()=>new Et(0,0,0,1)),e=Array.from({length:bl},()=>new F),t=new Qn,n=new Qn,r=new F,s=new F,o=(c,l,u)=>{n.setFromAxisAngle(c,l),r.set(...u),s.sub(r).applyQuaternion(n).add(r),t.premultiply(n)},a=c=>{i[c].set(t.x,t.y,t.z,t.w),e[c].copy(s)};return{turns:i,moves:e,pose(c,l){for(let[u,[[h,f],d,m=[]]]of b2){let v=c<=0?0:x2((c-h)/(f-h));if(t.identity(),s.set(0,0,0),v){for(let[g,p,y]of m)o(g,p*v,y);s.x+=d[0]*v,s.y+=d[1]*v,s.z+=d[2]*v}a(u)}t.identity(),s.set(0,0,0),l&&o(y2,_2(l),wm[1]),a(wm[0])}}}var Em=`
attribute vec2 _part; uniform vec4 uTurn[${bl}]; uniform vec3 uMove[${bl}];
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * ${w2.toFixed(1)}; return p; }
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
`,Yf=`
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
  } }`;var M2=[[8.6,.7],[6.6,.7],[5.4,.7],[4.2,.7],[3.1,.715],[2.45,.78],[2,.875],[1.6,.975],[1.1,1.05],[.72,1.11],[.42,1.245],[.15,1.385],[-.15,1.455],[-.6,1.475],[-1,1.455],[-1.4,1.385],[-1.8,1.275],[-2.2,1.19],[-2.7,1.13],[-3.4,1.06],[-4.3,.98]],E2=[[8.6,.8,.7],[6.6,.8,.7],[5.4,.8,.7],[4,.8,.71],[2.9,.81,.77],[2.2,.85,.9],[1.5,.93,.99],[.95,.98,1.035],[.45,1.03,1.075],[.1,1,1.085],[-.4,.94,1.08],[-1,.92,1.05],[-1.7,.93,1],[-2.4,.86,.95],[-3.2,.76,.9],[-4.3,.7,.84]];function Pm(i,e){let t=[];for(let u of[-.6,-.3,0,.3,.6])t.push({tear:-2,wide:1,at:M2.map(([h,f])=>{let d=Math.max(0,1-Math.abs(h)/2.6),m=u*u;return new F(u*(.92+.14*d),f-m*(.32*d),h)})});for(let u of[-1,1])t.push({tear:.28,wide:.9,at:E2.map(([h,f,d])=>new F(f*u,d,h))});let n=210,r=[],s=[],o=[],a=[];t.forEach((u,h)=>{let f=new pr(u.at,!1,"centripetal"),d=new F,m=new F,v=r.length/3,g=0,p=new F;for(let y=0;y<=n;y++){f.getPoint(y/n,d),f.getTangent(y/n,m),y&&(g+=d.distanceTo(p)),p.copy(d);for(let x of[-1,1])r.push(d.x,d.y,d.z),s.push(m.x,m.y,m.z,x),o.push(g,h,Math.max(0,u.tear-d.z),u.wide);if(y){let x=v+y*2;a.push(x-2,x-1,x,x-1,x+1,x)}}});let c=new Ft;c.setAttribute("position",new gt(r,3)),c.setAttribute("along",new gt(s,4)),c.setAttribute("shape",new gt(o,4)),c.setIndex(a);let l=new Ge(c,new Rt({uniforms:{uAir:i,uFrom:{value:8.2},uClouds:{value:e}},transparent:!0,depthWrite:!1,blending:Nn,side:Dt,vertexShader:`attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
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
      }`}));return l.frustumCulled=!1,l.renderOrder=4,l}var Ds=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),St=(i,e,t)=>{let n=Ds((t-i)/(e-i));return n*n*(3-2*n)},on=(i,e,t)=>i+(e-i)*t,jt=(i,e,t)=>new F(i,e,t),Lm=(i,e,t,n,r,s)=>({at:jt(i,e,t),to:jt(i+Math.sin(n)*Math.cos(r)*s,e+Math.sin(r)*s,t+Math.cos(n)*Math.cos(r)*s)}),Sr={...Lm(.16483,.72141,5.80415,3.17323,-.03225,4),f:2.08608,cx:.49992,cy:.96024},Fs={...Lm(.06,1.1,-.62,-.06,-.03,1),f:.772,cx:.49636,cy:.94434},Kf=.012,S2=[[.5625,.658,1.872,.0562,.0485,0],[.6925,.679,1.796,.0605,.0523,.123]],yl={at:jt(-.0085,1.084,.437),turn:.1305,lean:.22,w:.292,h:.157},Zf=[[0,Sr.at,Sr.to,[1,0,0],[1,0,0]],[.03,Sr.at,Sr.to,[1,0,0],[1,0,0]],[.12,jt(1,.8,5.75),jt(.05,.62,1.55),[1,.12,.03],[1,0,.02]],[.17,jt(1.75,.92,4.5),jt(.16,.64,1.45),[1.04,.16,.05],[1.2,-.01,.05]],[.245,jt(2.1,1.1,2.95),jt(.55,.7,1.35),[.99,.18,.09],[1.2,-.02,.12]],[.315,jt(2.22,1.13,2.83),jt(.55,.7,1.29),[.99,.18,.09],[1.2,-.02,.12]],[.38,jt(3.7,1.35,3.15),jt(.05,.66,.35),[.95,.16,.05],[1.2,0,.05]],[.45,jt(4.15,1.75,2.75),jt(0,.72,.2),[.86,.16,.04],[1.12,0,.05]],[.56,jt(4.6,1.6,.9),jt(0,.68,0),[.86,.15,.04],[1.04,0,.05]],[.67,jt(3.35,1.35,-4),jt(0,.5,-.85),[1.03,.185,.04],[1.37,0,.1]],[.77,jt(2.2,1.6,-5),jt(0,.42,-1.5),[1.1,.18,.06],[1.56,.03,.135]],[.822,jt(2.7,1.22,-2.5),jt(.1,.95,-.1),[1,0,0],[1,0,0]],[.856,jt(1.02,1.2,-1.28),jt(.18,1.05,.2),[1,0,0],[1.1,0,0]],[.895,jt(.36,1.2,-1.1),jt(.08,1.07,.35),[1,0,0],[1.06,0,0]],[.94,jt(.12,1.15,-.84),jt(.02,1.07,.4),[1,0,0],[1,0,0]],[.984,Fs.at,Fs.to,[1,0,0],[1,0,0]],[1,Fs.at,Fs.to,[1,0,0],[1,0,0]]],T2=[[.185,.365],[.4,.6],[.655,.785]],_l=[.212,.24];function wl(i){let e=Zf.length,t=Zf.map(s=>s[0]),n=Zf.map(s=>Array.isArray(s[i])?jt(...s[i]):s[i]),r=n.map((s,o)=>{if(o<2||o>=e-2)return jt(0,0,0);let a=t[o]-t[o-1],c=t[o+1]-t[o],l=n[o].clone().sub(n[o-1]).divideScalar(a),u=n[o+1].clone().sub(n[o]).divideScalar(c);return l.multiplyScalar(c/(a+c)).add(u.multiplyScalar(a/(a+c)))});return(s,o)=>{let a=0;for(;a<e-2&&s>t[a+1];)a++;let c=t[a+1]-t[a],l=Ds((s-t[a])/c),u=l*l,h=u*l;return o.set(0,0,0).addScaledVector(n[a],2*h-3*u+1).addScaledVector(r[a],(h-2*u+l)*c).addScaledVector(n[a+1],3*u-2*h).addScaledVector(r[a+1],(h-u)*c)}}var A2=wl(1),R2=wl(2),C2=wl(3),P2=wl(4),Dm=`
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
}`,Jf=`
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`,I2=`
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
${Jf}
${Rm}`,L2=`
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
`,D2={body:"gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();",cabin:`gl_FragColor.rgb = cabined(gl_FragColor.rgb);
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
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`},F2=It.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","studio(worldNormal, 1.0)").replace("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","studio(reflectVec, roughness)"),U2=new Set(["body","paint","tail","logo","lamp"]);function $f(i,e,t="body"){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;`+Em).replace("#include <project_vertex>",`vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vHome; varying float vDark, vSeat;`+I2+(t==="paint"?Sm:"")).replace("#include <envmap_physical_pars_fragment>",F2).replace("#include <normal_fragment_maps>",t==="weave"?L2:"#include <normal_fragment_maps>"+(t==="paint"?Yf+Tm:t==="body"&&i.isMeshStandardMaterial?Yf:"")).replace("#include <map_fragment>",t==="light"||t==="screen"?It.map_fragment.replace("vMapUv )","vMapUv, -0.8 )"):t==="sign"?`vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));`:"#include <map_fragment>").replace("#include <opaque_fragment>",(t==="paint"?Am:t==="body"&&i.isMeshStandardMaterial?`{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`:t==="weave"?"outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);":t==="cabin"&&i.isMeshStandardMaterial?"outgoingLight *= mix(1.0, hollow(), 0.3);":"")+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      { ${D2[{paint:"body",weave:"cabin",sign:"cabin"}[t]||t]}
        ${U2.has(t)?Cm(t==="paint"?"coatN":i.isMeshStandardMaterial?"inverseTransformDirection(normal, viewMatrix)":"facet(vSpot)"):""}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`)},i.customProgramCacheKey=()=>`drive-${t}`,i}var N2=[[.7,11,2.6,5,0,9],[.35,9,-3.4,4.6,0,5],[9,.3,7,1.5,0,4.5,13290186],[5,.35,0,2.6,-7,5],[5,12,0,6,1,.5],[7,2.4,0,3.4,8,.32],[2.4,.22,2.2,2.2,7,3,13290186]],k2=[[7,1.1,0,3.4,2.2,3.2],[.35,5,-4.2,2.4,1.5,6],[.35,5,4.2,2.4,1.5,6],[6,5,0,4,-2.5,.8],[8,1.2,0,.7,-5,1]];function Im(i,e,t,n=0){let r=new cn;r.background=new st(n,n,n);for(let[s,o,a,c,l,u,h=15263976]of e){let f=new Ge(new Nt(s,o),new Gt({color:new st(h).multiplyScalar(u),side:Dt}));f.position.set(a,c,l),f.lookAt(0,0,0),r.add(f)}return So(i,r,t)}function Fm({canvas:i,state:e,model:t,display:n,low:r=!1,onFrame:s,onError:o,settle:a=()=>Promise.resolve()}){let c=new wi({canvas:Eo(i),antialias:!0,alpha:!0,powerPreference:"high-performance"});c.debug.checkShaderErrors=!1,c.setClearColor(0,0),c.toneMapping=Gi;let l=new cn,u=new Zt(40,1,.03,30),h=!1,f=!1,d=0,m=e.progress,v=0,g=!1,p=!0,y=1,x=1,b=1,M=0,S=!0,E=(G,ge,H=0,ce={})=>new kn({color:G,roughness:ge,metalness:H,...ce}),C=(G,ge)=>new Gt({color:new st(G).multiplyScalar(ge),toneMapped:!1}),w={uBeam:{value:new Et(3,1,9,1.8)},uFlank:{value:new Ee(7,0)},uFrame:{value:0},uEven:{value:0},uWindow:{value:new Et(0,0,1,1)},uFoot:{value:new Ee(-1e5,1)},uTint:{value:new F(1,1,1)},uFlake:{value:.008},uLayer:{value:new Et(9,9,9,9)},uWet:{value:new F(9,9,0)},uBar:{value:new Ee(0,0)},uOpen:{value:0},uTail:{value:0},uTurn:{value:null},uMove:{value:null},uOn:{value:new Ee(0,0)},uAir:{value:new Et(9,9,0,0)}},_=Mm();_.pose(0,0),w.uTurn.value=_.turns,w.uMove.value=_.moves;let A=[],D=0,L=0,N=0,I=0,k=G=>50+70*St(.698,.742,G),te=G=>(50*St(.665,.698,G)+k(G)-50)*(1-St(.87,.95,G)),B={carbon:E(526344,.28,.3,{side:Dt}),trim:E(460551,.5,.1,{side:Dt}),metal:E(9671571,.26,1,{side:Dt}),rim:E(2302756,.3,.85,{side:Dt}),tyre:E(328965,.85,0,{side:Dt}),caliper:E(7999247,.4,.2),glass:E(460551,.28,.2,{transparent:!0,opacity:.32,depthWrite:!1,side:Dt}),brow:E(723982,.22,.2),lens:E(393730,.12,.1,{transparent:!0,opacity:.42,depthWrite:!1}),plastic:E(855310,.46,.1),alloy:E(7829884,.42,.95),under:E(1118739,.55,.6)},se=(G,ge)=>{for(let H of Object.values(ge))$f(H,w,G),H.side=Dt;return ge};se("body",B),Object.assign(B,se("paint",{paint:E(789516,.2,.55)}),se("tail",{tail:C(16777215,1)})),B.halo=C(15004671,1),se("lamp",{halo:B.halo});let Z=se("cabin",{cabin:E(855309,.6),leather:E(921102,.52),soft:E(657930,.8),gloss:E(657930,.36),steel:E(8158332,.3,1),mirror:E(1052690,.35,.6),stitch:E(8002588,.7,0,{transparent:!0,depthWrite:!1})});Object.assign(Z,se("weave",{weave:E(1184275,.32,.35)}),se("sign",{symbols:new Gt({color:11842740,toneMapped:!1,transparent:!0,depthWrite:!1})})),Object.assign(B,Z,se("light",{needle:C(14689818,1)}),se("strip",{strip:C(16722460,1)}));let we=new Si(15332095,0,3,2);we.position.set(0,.55,2.7);let He=[[16738908,.022,.42,-.012,.99,.2],[13902113,.05,.9,-.05,.5,.1]];for(let G of[-.5,-.28,.42])He.push([14688026,.012,.42,G,.88,.24]);for(let[G,ge,H,ce,ve,Ce]of He){let Te=new Si(G,ge,H,2);Te.position.set(ce,ve,Ce),l.add(Te)}l.add(we);let Ye=jt(0,0,0),V=jt(0,0,0),q=jt(1,0,0);function de(G){let ge=e.source,H=e.target,ce=x>y;A2(G,Ye),R2(G,V);let ve=St(.06,ce?.24:.2,G)*(1-St(.775,.84,G)),Ce=St(.17,.245,G)*(1-St(.315,.4,G)),Te=1+(ce?.42:.12)*ve*(1-Ce);(ce?P2:C2)(G,q),q.z+=y<600&&ce?.11*Ds((2-x/y)/.3,0,1.5):x<500?.07:0;let Je=(ce?y*1.02:Math.min(x*1.3,y*.8))*q.x,et=St(.03,ce?.24:.2,G),Xe=St(.962,.984,G),Qe=(bt,it,rt)=>on(on(bt,it,et),rt,Xe);return[Ye.x*Te,Ye.y*(1+.12*(ce?ve*(1-Ce):0)),Ye.z*Te,V.x,V.y,V.z,Qe(Math.log(Sr.f*ge.width),Math.log(Je),Math.log(Fs.f*H.width)),Qe(ge.x+Sr.cx*ge.width,y*(.5+q.y),H.x+Fs.cx*H.width),Qe(ge.y+Sr.cy*ge.width,x*(.5+q.z),H.y+Fs.cy*H.width)]}let ne=960,me=[],z=null,fe=1;function Ie(){let G=Array.from({length:ne+1},(X,ie)=>de(ie/ne)),ge=(X,ie)=>X.map((K,Re)=>{let Be=Math.min(ie,Re,X.length-1-Re),at=0,ot=new Array(X[0].length).fill(0);for(let ft=-Be;ft<=Be;ft++){let Mt=Math.cos(ft/(Be+1)*Math.PI/2)**2;at+=Mt;let Y=X[Re+ft];for(let _e=0;_e<ot.length;_e++)ot[_e]+=Y[_e]*Mt}return ot.map(ft=>ft/at)}),H=ge(G,26),ce=jt(0,0,0),ve=[0],Ce=null;z={soft:H};for(let X=0;X<=ne;X+=4){xe(X/ne),u.matrixWorldInverse.copy(u.matrixWorld).invert();let ie=me.map(K=>(ce.copy(K).applyMatrix4(u.matrixWorldInverse),ce.z>-.12?null:(ce.applyMatrix4(u.projectionMatrix),Math.abs(ce.x)<1&&Math.abs(ce.y)<1?[ce.x,ce.y*x/y]:null)));if(Ce){let K=ie.map((Re,Be)=>Re&&Ce[Be]?Math.hypot(Re[0]-Ce[Be][0],Re[1]-Ce[Be][1]):-1).filter(Re=>Re>=0).sort((Re,Be)=>Re-Be);ve.push(K.length?K[K.length>>1]:0)}Ce=ie}let Te=ge(ve.map(X=>[X]),5).map(X=>X[0]),Je=Math.max(...Te),et=Te.length-1,Xe=[0],Qe=Te.map(X=>Math.max(X,Je*.004)**.92);for(let X=1;X<=et;X++)Xe.push(Xe[X-1]+Qe[X]);let bt=X=>St(-.02,.08,X)*(1-.6*St(.9,1.03,X)),it=800,rt=[0];for(let X=1;X<=it;X++)rt.push(rt[X-1]+bt((X-.5)/it));let R=[];for(let X=0,ie=0;X<=it;X++){let K=rt[X]/rt[it]*Xe[et];for(;ie<et-1&&Xe[ie+1]<K;)ie++;R.push([(ie+Ds((K-Xe[ie])/(Xe[ie+1]-Xe[ie])))/et])}let j=ge(R,8).map(X=>X[0]);z={soft:H,when:j}}function $(G){let ge=Ds(G)*(z.when.length-1),H=Math.min(z.when.length-2,Math.floor(ge));return on(z.when[H],z.when[H+1],ge-H)}function xe(G){let ge=Ds(G)*ne,H=Math.min(ne-1,Math.floor(ge)),ce=ge-H,ve=z.soft[H],Ce=z.soft[H+1],Te=ve.map((Xe,Qe)=>Xe+(Ce[Qe]-Xe)*ce);u.position.set(Te[0],Te[1],Te[2]),u.lookAt(Te[3],Te[4],Te[5]),u.updateMatrixWorld(!0),fe=Math.exp(Te[6]);let Je=u.near,et=Je/fe;u.projectionMatrix.makePerspective(-Te[7]*et,(y-Te[7])*et,Te[8]*et,-(x-Te[8])*et,Je,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}function U(G){let ge=x>y?1:.6*Ds((1.85-(e.ratio||y/x))/.5),H=[-3.9,on(.52,.35,ge),on(.95,1,ge),on(1.33,1.35,ge),on(1.72,1.75,ge)],ce=Ce=>G<.28?on(3.1,H[Ce],St(_l[0]+.009*Ce,_l[1]+.0085*Ce,G)):on(H[Ce],-3.9,St(.316+.004*Ce,.348+.005*Ce,G));G<.18?w.uLayer.value.set(9,9,9,9):G>.37?w.uLayer.value.set(-9,-9,-9,-9):w.uLayer.value.set(ce(0),ce(1),ce(2),ce(3)),w.uWet.value.set(ce(4),on(3.6,-3.9,St(.358,.392,G)),G>.2&&G<.392?1:0),L=St(.205,.235,G)*(1-St(.33,.365,G));let ve=N%4.6/3.1;w.uBar.value.set(on(3.1,-1.3,ve),ve<1?1.1*L*St(0,.12,ve)*(1-St(.85,1,ve)):0)}function ke(G){let ge=St(.78,.87,G);l.environmentIntensity=on(on(.6,3.6,St(.04,.2,G)),1.1,ge),w.uEven.value=1-St(.06,.2,G),l.environmentRotation.y=B.glass.envMapRotation.y=on(-.5,.45,St(0,.82,G)),B.glass.opacity=on(.34,0,St(.79,.832,G)),B.glass.visible=B.glass.opacity>.01,B.glass.envMapIntensity=.45*l.environmentIntensity,we.intensity=.7*(1-ge);let H=St(.15,.85,G);w.uTint.value.set(on(.95,1,H),1,on(.94,1,H)),w.uBeam.value.set(on(3,-6,St(.02,.21,G)),1-St(.785,.845,G),on(9,-9,St(.045,.27,G)),on(1.75,-3.4,St(.03,.19,G))),w.uFlank.value.set(on(6,-8,St(.13,.36,G)),St(.12,.17,G)*(1-St(.775,.825,G))),U(G);let ce=St(.375,.5,G)*(1-St(.52,.64,G));w.uOpen.value=ce,_.pose(on(0,1,St(.365,.49,G))*(G<.52?1:1-St(.525,.645,G)),te(G)),w.uTail.value=St(.6,.665,G)*(1-St(.785,.83,G)),w.uOn.value.set(St(.89,.965,G),St(.968,.987,G)),D=St(.665,.7,G)*(1-St(.765,.8,G)),w.uAir.value.set(on(8.4,-5,St(.625,.705,G)),on(9.2,-5,St(.755,.81,G)),I,(k(G)-50)/70),ee.material.uniforms.uFrom.value=x>y?8.2:4.4,ee.visible=G>.625&&G<.81,w.uFrame.value=Math.max(1-St(.035,.11,G),St(.955,.98,G));let ve=e.sourceFrame;G>=.5?w.uWindow.value.set(-1e5,-1e5,2e5,2e5):ve&&w.uWindow.value.set(ve.x*b,(x-ve.y-ve.height)*b,ve.width*b,ve.height*b),G<.5?w.uFoot.value.set(-1e5,1):w.uFoot.value.set((x-e.target.y-e.target.height)*b,e.target.height*b);for(let Te of le){let Je=Te.position.distanceTo(u.position),et=(u.position.z-Te.position.z)/Je,Xe=Te.material.uniforms.uGlow;Xe.value=St(Te.position.x*u.position.x<0?.55:.1,.95,et)*(1-St(.02,.3,ce)),Te.visible=Xe.value>.004}for(let Te of ae){let Je=Te.position.distanceTo(u.position),et=(Te.position.z-u.position.z)/Je,Xe=Te.material.uniforms.uGlow;Xe.value=w.uTail.value*St(Te.position.x*u.position.x<0?.6:.15,.95,et),Te.visible=Xe.value>.004}let Ce=T.material.uniforms;Ce.uLight.value=St(.04,.2,G),Ce.uClear.value=1-St(.785,.82,G),Ce.uSound.value=D,Ce.uTime.value=N,Ce.uTail.value=w.uTail.value,T.visible=G<.82,be.material.uniforms.uLight.value=St(.79,.875,G),be.visible=G>.79}let Le=(()=>{let G=[],ge=[],H=[],ce=[],Ce=[[-.0062,.36,.62,1],[-.0034,.82,.94,1],[0,1,1,1],[.0034,.82,.94,1],[.0062,.36,.62,1]];for(let Xe of[-1,1])for(let[Qe,bt,it,rt,R,j]of S2){let X=G.length/3,ie=Math.atan(j);for(let K=0;K<=96;K++){let Re=K/96*Math.PI*2,Be=Math.cos(Re-ie),at=Be>.05?R/Be:9,ot=Math.max(.007-Math.abs(rt-at),0)/.007,ft=Math.min(rt,at)-ot*ot*.007/4;for(let[Mt,...Y]of Ce)G.push(Xe*(Qe+Math.sin(Re)*(ft+Mt)),bt-Math.cos(Re)*(ft+Mt),it+.0016),ge.push(...Y),H.push(Xe>0?20:21,0)}for(let K=0;K<96;K++)for(let Re=0;Re<4;Re++){let Be=X+K*5+Re;G[Be*3+1]<.701+.157*(Math.abs(G[Be*3])-.547)&&ce.push(Be,Be+1,Be+5,Be+1,Be+6,Be+5)}}let Te=new Ft;Te.setAttribute("position",new gt(G,3)),Te.setAttribute("color",new gt(ge,3)),Te.setAttribute("_part",new gt(H,2)),Te.setIndex(ce);let Je=new Gt({vertexColors:!0,toneMapped:!1});se("lamp",{m:Je});let et=new Ge(Te,Je);return l.add(et),et})(),le=[-1,1].map(G=>{let ge=new Ge(new Nt(2.3,1.5),new Rt({uniforms:{...w,uGlow:{value:1},uSide:{value:G}},depthWrite:!1,depthTest:!1,transparent:!0,blending:Nn,side:Dt,vertexShader:"varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${Jf}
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
        }`}));return ge.position.set(G*.63,.67,1.84),ge.renderOrder=3,l.add(ge),ge});{let G=document.createElement("canvas");G.width=1040,G.height=224;let ge=G.getContext("2d");ge.fillStyle="#08090b",ge.fillRect(0,0,1040,224),ge.strokeStyle="#8d9198",ge.lineWidth=6,ge.beginPath(),ge.roundRect(12,12,1016,200,20),ge.stroke(),ge.fillStyle="#e9ebee",ge.font="600 138px 'Space Grotesk', 'Inter', sans-serif",ge.textAlign="center",ge.textBaseline="middle";let H="ROSHAN",ce=22,ve=[...H].map(Xe=>ge.measureText(Xe).width+ce),Ce=520-(ve.reduce((Xe,Qe)=>Xe+Qe)-ce)/2;[...H].forEach((Xe,Qe)=>{ge.fillText(Xe,Ce+(ve[Qe]-ce)/2,120),Ce+=ve[Qe]});let Te=new hi(G);Te.colorSpace=Xt,Te.anisotropy=8;let Je=new Nt(.52,.112).rotateY(Math.PI).rotateX(.27).translate(0,.838,-2.424);Je.setAttribute("_part",new gt(new Array(Je.attributes.position.count).fill(0).flatMap(()=>[4,0]),2));let et=new Ge(Je,$f(E(16777215,.35,0,{map:Te}),w,"body"));l.add(et)}let ae=[-1,1].map(G=>{let ge=new Ge(new Nt(1.7,.9),new Rt({uniforms:{uGlow:{value:0},uSide:{value:G}},depthWrite:!1,depthTest:!1,transparent:!0,blending:Nn,side:Dt,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`}));return ge.position.set(G*.6,.865,-2.36),ge.renderOrder=3,l.add(ge),ge}),ye=new Zt,Se=new Qt(4,4,{generateMipmaps:!0,minFilter:mn,colorSpace:Xt});Se.isXRRenderTarget=!0;let P=(()=>{let ge=new Uint8Array(262144),H=(Je,et)=>{let Xe=(Qe,bt)=>{let it=Math.sin(Qe%Je*127.1+bt%Je*311.7+et)*43758.5453;return it-Math.floor(it)};return(Qe,bt)=>{let it=Qe*Je/256,rt=bt*Je/256,R=Math.floor(it),j=Math.floor(rt),X=St(0,1,it-R),ie=St(0,1,rt-j);return on(on(Xe(R,j),Xe(R+1,j),X),on(Xe(R,j+1),Xe(R+1,j+1),X),ie)}},ce=H(14,1),ve=H(38,2),Ce=H(32,3);for(let Je=0,et=0;Je<256;Je++)for(let Xe=0;Xe<256;Xe++,et+=4)ge[et]=255*St(.22,.72,.65*ce(Xe,Je)+.35*ve(Xe,Je)),ge[et+1]=255*Ce(Xe,Je),ge[et+3]=255;let Te=new $i(ge,256,256);return Te.wrapS=Te.wrapT=Xn,Te.magFilter=vn,Te.minFilter=mn,Te.generateMipmaps=!0,Te.needsUpdate=!0,Te})(),T=(()=>{let G=new Ge(new Nt(40,40),new Rt({uniforms:{...w,uLight:{value:0},uPool:{value:Se.texture},uClouds:{value:P},uSize:{value:new Ee(1,1)},uFocal:{value:1},uClear:{value:1},uSound:{value:0},uTime:{value:0},uTail:{value:0}},depthWrite:!1,transparent:!0,blending:Nn,vertexShader:"varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${Jf}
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
          float near = smoothstep(0.40, 0.24, ${(Sr.at.y-Kf).toFixed(5)} / max(0.1, ${Sr.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`}));return G.rotation.x=-Math.PI/2,G.position.y=Kf,G.renderOrder=-1,l.add(G),G})(),ee=Pm(w.uAir,P);l.add(ee);function pe(G){if(!T.visible)return;let H=u.matrixWorld.elements,ce=ye.matrix.elements;for(let Xe=0;Xe<4;Xe++)for(let Qe=0;Qe<4;Qe++)ce[Xe*4+Qe]=H[Xe*4+Qe]*(Qe===1?-1:1)*(Xe===0?-1:1);ce[13]+=2*Kf,ye.matrixAutoUpdate=!1,ye.matrixWorldNeedsUpdate=!0,ye.near=u.near,ye.far=u.far,ye.projectionMatrix.copy(u.projectionMatrix),ye.projectionMatrix.elements[8]*=-1,ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert();let ve=.5,Ce=Math.max(4,Math.round(y*b*ve)),Te=Math.max(4,Math.round(x*b*ve));(Se.width!==Ce||Se.height!==Te)&&Se.setSize(Ce,Te),T.material.uniforms.uSize.value.set(y*b,x*b),T.material.uniforms.uFocal.value=u.projectionMatrix.elements[0]*y/2*b*ve;let Je=w.uFrame.value,et=[T,be,...A].filter(Xe=>Xe.visible);w.uFrame.value=0;for(let Xe of et)Xe.visible=!1;c.setRenderTarget(Se),c.clear(),c.render(l,ye),c.setRenderTarget(null),w.uFrame.value=Je;for(let Xe of et)Xe.visible=!0}let be=(()=>{let G=new Ge(new Nt(60,14),new Rt({uniforms:{uLight:{value:0}},depthWrite:!1,transparent:!0,blending:Nn,vertexShader:"varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`}));return G.rotation.y=Math.PI,G.position.set(0,6,9),G.renderOrder=-2,l.add(G),G})(),ue=new At;function nt(){let{w:G,h:ge}=yl,H=(Je,et,Xe,Qe)=>{let bt=new Wr,it=Je/2,rt=et/2,R=Xe;return bt.moveTo(-it+R,-rt),bt.lineTo(it-R,-rt),bt.absarc(it-R,-rt+R,R,-Math.PI/2,0),bt.lineTo(it,rt-R),bt.absarc(it-R,rt-R,R,0,Math.PI/2),bt.lineTo(-it+R,rt),bt.absarc(-it+R,rt-R,R,Math.PI/2,Math.PI),bt.lineTo(-it,-rt+R),bt.absarc(-it+R,-rt+R,R,Math.PI,Math.PI*1.5),Qe?new Bc(bt,{depth:Qe,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3,curveSegments:10}):new bo(bt,10)},ce=(Je,et,Xe)=>{let Qe=new Ge(Je,et);return Qe.position.z=Xe,ue.add(Qe),Qe},ve=se("cabin",{rim:E(6184542,.4,1),glass:E(131586,.3)});ce(H(G+.022,ge+.022,.011,.012),ve.rim,-.014),ce(H(G+.018,ge+.018,.0095),ve.glass,4e-4),ce(H(.27,.05,.004,.006),B.gloss,-.02).position.y=-ge/2-.022;let Ce=new hi(n);Ce.colorSpace=Xt,Ce.anisotropy=4;let Te=se("screen",{picture:new Gt({map:Ce,toneMapped:!1})});ce(new Nt(G,ge),Te.picture,.0012).name="picture",ue.position.copy(yl.at),ue.rotation.set(-yl.lean,Math.PI-yl.turn,0,"YXZ"),l.add(ue)}let ze=!1,Ve=()=>Math.min(devicePixelRatio||1,r?S?Math.max(1.75,Math.min(2.25,Math.sqrt(24e5/(y*x)))):1.75:2);function J(){let G=devicePixelRatio||1;return M?Math.min(G,r?1.75:2)*.7:Ve()}function W(){ze=!1;let G=[Math.max(1,e.viewport.width),Math.max(1,e.viewport.height)];(G[0]!==y||G[1]!==x)&&(z=null),[y,x]=G,b=J(),c.setDrawingBufferSize(y,x,b),p=!0,qe()}function oe(G){z||Ie()}function Oe(G){if(!z.rest){let ge=z.soft[ne],H=ne;for(;H>.95*ne&&z.soft[H-1].every((ce,ve)=>Math.abs(ce-ge[ve])<(ve>6?.01:1e-5));)H--;z.rest=Math.max(H/ne,.992)}return $(G)>=z.rest}function Q(G,ge,H){if(!e.source||!e.target)return;z||Ie();let ce=ge??$(G);xe(ce),H?.(u),ke(ce),pe(ce),c.render(l,u);let ve=c.getContext();ve.colorMask(!1,!1,!1,!0),ve.clearColor(0,0,0,0),ve.clear(ve.COLOR_BUFFER_BIT),ve.colorMask(!0,!0,!0,!0),c.state.reset(),c.setClearColor(0,0)}let Ue=0,We=0,Ke=0,De="",O=!1,Me=-1e9,re=0;function he(){if(O)return;O=!0;let G=[],ge=0,H=ce=>{if(d||!f||h){O=!1;return}if(ge&&G.push(ce-ge),ge=ce,G.length<9){requestAnimationFrame(H);return}let ve=De;O=!1,De="",G.sort((Ce,Te)=>Ce-Te)[4]<26?(S=!1,ve!=="close"&&(M=1),W()):Me=ce,Fe()&&qe()};requestAnimationFrame(H)}let Fe=()=>D>.004||L>.004;function Ne(G){if(d=0,!f||!g||h)return;let ge=v,H=ge?G-ge:16,ce=Math.min(64,H||16);v=G,M||(We++,Ke+=H,H>30&&Ue++,Ke>700&&We>5&&(Ue>We/2&&(De||(De=b>Math.min(devicePixelRatio||1,r?1.75:2)+.01?"close":"all")),We=Ue=Ke=0));let ve=e.progress,Ce=ve!==m;m=ve,oe(m);let Te=Fe();Te&&(N+=ce/1e3,I+=ce/1e3*k($(m))/34),(Ce||p||Te)&&((p||Te||!Oe(m)||!Oe(re))&&(p=!1,Q(m),re=m),s?.(m)),m!==e.progress||Fe()&&!(De&&!O&&G-Me>2e4)?d=requestAnimationFrame(Ne):(v=0,We=Ue=Ke=0,De&&he())}function qe(){f&&g&&!d&&!h&&(d=requestAnimationFrame(Ne))}let vt=Im(c,N2,.012),Tt=Im(c,k2,.04,.02),_t=[];function Pe(){if(vt.texture)return;l.environment=B.glass.envMap=vt.now();let G=Tt.now();for(let ge of _t)ge.envMap=G}let xt=(async()=>{Pe(),await a();let G=await new Promise((H,ce)=>new is().setMeshoptDecoder(ym).parse(t,"",H,ce));if(h)return;G.scene.updateMatrixWorld(!0),G.scene.traverse(H=>{if(!H.isMesh)return;let ce=[H.name,H.parent?.name].find(et=>et==="logo"||B[et]),{map:ve,normalMap:Ce}=H.material;if(ce==="logo")H.material=$f(E(16777215,.35,0,{map:ve}),w,"logo");else{H.material=B[ce]||B.trim;for(let et of[ve,Ce])et&&(et.anisotropy=8);ve&&(H.material.map=ve),Ce&&(H.material.normalMap=Ce)}(ce==="symbols"||ce==="stitch")&&(H.renderOrder=1),ce==="glass"&&(H.renderOrder=2);let Te=H.geometry.attributes.position,Je=Math.max(1,Math.floor(Te.count/14));if(Te.count>300)for(let et=0;et<Te.count;et+=Je)me.push(jt(0,0,0).fromBufferAttribute(Te,et).applyMatrix4(H.matrixWorld))}),l.add(G.scene),G.scene.traverse(H=>{H.isMesh&&Object.values(Z).includes(H.material)&&A.push(H)});let ge=new Gt({color:0});for(let[H,ce,ve,Ce,Te]of[[0,.45,1.74,.92,.56],[-.64,.33,1.76,.36,.34],[.64,.33,1.76,.36,.34]]){let Je=new Ge(new Nt(Ce,Te),ge);Je.position.set(H,ce,ve),l.add(Je)}for(let[H,ce]of[[1.3,3.9],[1.5,3.3]]){let ve=new Ge(new Nt(H,ce),ge);ve.rotation.x=Math.PI/2,ve.position.set(0,.2,0),l.add(ve)}A.push(ue),nt(),l.traverse(H=>{let ce=H.material;ce?.isMeshStandardMaterial&&(Object.values(Z).includes(ce)||H.parent===ue)&&(ce.envMapIntensity=1.45,_t.push(ce),ce.envMap=Tt.texture)}),await a(),W(),await c.compileAsync(l,u),!h&&(await a(!0),Q(.5),Q(0),g=!0,qe())})();return xt.catch(G=>{h||o?.(G)}),{ready:xt,resize:W,wake:qe,get shown(){return m},get place(){return z||Ie(),$(m)},when(G){z||Ie();let ge=0,H=1;for(let ce=0;ce<18;ce++){let ve=(ge+H)/2;$(ve)<G?ge=ve:H=ve}return(ge+H)/2},moments:T2,wind:k,get seconds(){return N},set seconds(G){I+=(G-N)*k($(m))/34,N=G,p=!0},laid:G=>[0,1,2,3,4].map(ge=>St(_l[0]+.009*ge+.012,_l[1]+.0085*ge,G)),snap(G){m=G,p=!0,qe()},setActive(G){if(G&&ze&&window.SceneIdle?.waits?.("bmw")){window.SceneIdle.changed();return}if(G===f){G&&qe();return}f=G,G?(ze&&(Pe(),W()),p=!0,v=0,qe()):d&&(cancelAnimationFrame(d),d=0)},get released(){return ze},async warm(G,ge){!ze||f||!g||h||(Pe(),await ge(),await Mo(c,yr(l),ge,()=>ze&&!f&&g&&!h)&&(m=G,W(),oe(m),Q(m),re=m,p=!1))},release(){f||(ze||(ze=!0,c.setDrawingBufferSize(y,1,b)),Se.dispose(),rl(l),vt.drop(),Tt.drop())},draw:Q,stand(G){z||Ie(),xe(G),ke(G)},scene:l,camera:u,screen:ue,indoors:A,uniforms:w,stats:()=>({q:m,dpr:b,slow:M,triangles:c.info.render.triangles,calls:c.info.render.calls}),dispose(){h||(h=!0,d&&cancelAnimationFrame(d),l.traverse(G=>{G.geometry?.dispose();for(let ge of[].concat(G.material||[]))ge.map?.dispose(),ge.dispose()}),Se.dispose(),P.dispose(),vt.dispose(),Tt.dispose(),c.dispose(),c.forceContextLoss())}}}var O2='"Space Grotesk", "Inter", system-ui, sans-serif',z2=[["MSc Computer Science",1],["for Digital Media",1]],B2=[["MSc",1],["Computer",1],["Science",1],["for Digital",1],["Media",1]],Um="Bauhaus-Universit\xE4t Weimar",Nm=document.createElement("canvas").getContext("2d"),zm=(i,e)=>`${i} ${e}px ${O2}`,km=(i,e)=>(Nm.font=zm(e,100),Nm.measureText(i).width/100);function Bm(i,e,t=0){let n=i/e<.9,r=e<560&&!n,s=e-t,o=(n?B2:z2).map(([b])=>({text:b,w:km(b,600)})),a=Math.max(...o.map(b=>b.w)),c=km(Um,500),l=n?.98:1.06,u,h,f;n?(u=Math.min(i*(s<560?.78:.82)/a,s*(e<900?.5:.56)/(l*o.length)),h=(i-u*a)/2,f=Math.max(s<560?48:62,s*(e<900?.118:.15))):(u=Math.min(i*.83/a,r?s*.18:e*.175),h=Math.max(i*.075,(i-u*a)/2-i*.01),f=s*(r?.115:.2));let d=n?Math.min(u*a/c,u*.42):u*(r?.42:.4),m=[],v=.7,g=f+u*v;for(let b of o)m.push({text:b.text,size:u,weight:600,x:h-i/2-u*.035,y:e/2-g}),g+=u*l;g+=-u*l+u*(n?.36:.44)+d*v,m.push({text:Um,size:d,weight:500,x:h-i/2,y:e/2-g});let p=Math.max(u*a,d*c),y={x0:h-i/2,x1:h-i/2+p,y1:e/2-f,y0:e/2-g-d*.24},x=u*.34;return{lines:m,size:u,small:d,tall:n,low:r,box:y,split:e/2-(g-d*v-u*.12),panel:{x:y.x0-3*x,y:y.y0-x,w:(y.x1-y.x0)*1.13+3*x,h:y.y1-y.y0+2*x}}}function Om(i,e,t,n,r,s,o){let a=0;s[0]=0,o[0]=-1e20,o[1]=1e20;for(let c=0;c<n;c++)r[c]=i[e+c*t];for(let c=1;c<n;c++){let l;do{let u=s[a];l=(r[c]-r[u]+c*c-u*u)/(c-u)/2}while(l<=o[a]&&--a>-1);a++,s[a]=c,o[a]=l,o[a+1]=1e20}a=0;for(let c=0;c<n;c++){for(;o[a+1]<c;)a++;let l=s[a];i[e+c*t]=r[l]+(c-l)*(c-l)}}async function Hm(i,e,t){let n=Math.ceil(i.size*.42),{x0:r,x1:s,y0:o,y1:a}=i.box,c=s-r+n*2,l=a-o+n*2,u=Math.min(e,2300/c,Math.sqrt(19e5/(c*l))),h=Math.ceil(c*u),f=Math.ceil(l*u),d=document.createElement("canvas");d.width=h,d.height=f;let m=d.getContext("2d",{willReadFrequently:!0});m.fillStyle="#000",m.fillRect(0,0,h,f),m.fillStyle="#fff",m.textBaseline="alphabetic",m.fontKerning="normal",m.setTransform(u,0,0,u,0,0);for(let w of i.lines)m.font=zm(w.weight,w.size),m.fillText(w.text,w.x-(r-n),a+n-w.y);let v=m.getImageData(0,0,h,f).data;d.width=d.height=1,await t();let g=new Float32Array(h*f),p=new Float32Array(h*f),y=1e9;for(let w=0;w<g.length;w++){let _=v[w*4]/255;if(_<=0)g[w]=y;else if(_<1){let A=Math.max(0,.5-_),D=Math.max(0,_-.5);g[w]=A*A,p[w]=D*D}else p[w]=y}let x=Math.max(h,f),b=new Float64Array(x),M=new Float64Array(x+1),S=new Uint32Array(x),E=performance.now(),C=async()=>{performance.now()-E>7&&(await t(),E=performance.now())};for(let w of[g,p]){for(let _=0;_<h;_++)Om(w,_,h,f,b,S,M),_&31||await C();for(let _=0;_<f;_++)Om(w,_*h,1,h,b,S,M),_&15||await C()}for(let w=0;w<g.length;w++)g[w]=(Math.sqrt(g[w])-Math.sqrt(p[w]))/u;await C();for(let w=0;w<2;w++){for(let _=0;_<f;_++){let A=g[_*h];for(let D=1,L=_*h+1;D<h-1;D++,L++){let N=g[L];g[L]=(A+N*2+g[L+1])/4,A=N}_&63||await C()}for(let _=1;_<f-1;_++)for(let A=0,D=_*h;A<h;A++,D++)p[D]=(g[D-h]+g[D]*2+g[D+h])/4;await C();for(let _=h;_<h*(f-1);_++)g[_]=p[_];await C()}return{data:g,w:h,h:f,x:r-n,y:a+n,W:h/u,H:f/u}}var H2=`
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
  vec4 hash4(vec2 p) { vec4 q = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
  // smooth noise, -1 to 1, repeating every \`r\` cells
  float wave(vec2 p, float r) {
    vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 a = hash2(mod(i, r)) - 0.5, b = hash2(mod(i + vec2(1, 0), r)) - 0.5, c = hash2(mod(i + vec2(0, 1), r)) - 0.5, d = hash2(mod(i + vec2(1, 1), r)) - 0.5;
    return 2.2 * mix(mix(dot(a, f), dot(b, f - vec2(1, 0)), u.x), mix(dot(c, f - vec2(0, 1)), dot(d, f - vec2(1, 1)), u.x), u.y);
  }`,V2=`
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
  }`,G2=`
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
`,W2=(i,e)=>`${Gm}${e}
  uniform vec2 uFrom; uniform float uTexel; ${H2} ${i}
  void main() {
    vec2 r = relief(uFrom + gl_FragCoord.xy * uTexel);
    float h = clamp(r.x / 4.0 + 0.5, 0.0, 0.99998) * 255.0, tone = clamp(r.y * 0.5 + 0.5, 0.0, 1.0);
    o = vec4(floor(h) / 255.0, fract(h), tone, 1.0);
  }`,q2=`${Gm}
  uniform sampler2D uHeight; uniform vec2 uToSun; uniform float uTexel, uReach; uniform bool uRound;
  float h(ivec2 p) { ivec2 s = textureSize(uHeight, 0); p = uRound ? (p + s) % s : clamp(p, ivec2(0), s - 1); vec4 t = texelFetch(uHeight, p, 0); return (t.r * 255.0 + t.g) / 255.0 * 4.0 - 2.0; }
  float at(vec2 p) { vec2 f = fract(p - 0.5); ivec2 i = ivec2(floor(p - 0.5)); return mix(mix(h(i), h(i + ivec2(1, 0)), f.x), mix(h(i + ivec2(0, 1)), h(i + 1), f.x), f.y); }
  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy); float here = h(p);
    vec2 lean = vec2(h(p + ivec2(1, 0)) - h(p - ivec2(1, 0)), h(p + ivec2(0, 1)) - h(p - ivec2(0, 1))) / (2.0 * uTexel);
    float rise = 0.0;
    for (int k = 0; k < 28; k++) { float s = uReach * pow((float(k) + 1.0) / 28.0, 1.7); rise = max(rise, (at(gl_FragCoord.xy + uToSun * s / uTexel) - here) / s); }
    o = vec4(clamp(-lean * 0.5 + 0.5, 0.0, 1.0), clamp(rise * 0.7, 0.0, 1.0), texelFetch(uHeight, p, 0).b);
  }`;async function Wm(i,{build:e,area:t,texel:n,side:r,size:s,toSun:o,gap:a}){let c=(v,g,p,y)=>(i.bindTexture(i.TEXTURE_2D,v),i.texStorage2D(i.TEXTURE_2D,y,i.RGBA8,g,p),v);async function l(v,g,p,y,x,b,M,S){let E=1+Math.floor(Math.log2(Math.max(p,y))),C=c(i.createTexture(),p,y,1);i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST);let w=c(i.createTexture(),p,y,E),_=S?i.REPEAT:i.MIRRORED_REPEAT;i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,_),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,_),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR);let A=i.getExtension("EXT_texture_filter_anisotropic");A&&i.texParameteri(i.TEXTURE_2D,A.TEXTURE_MAX_ANISOTROPY_EXT,8);let D=i.createVertexArray(),L=i.createFramebuffer(),N=await e(Vm,W2(v,g)),I=await e(Vm,q2),k=Math.max(64,Math.ceil(4e5/p));for(let[te,B,se]of[[N,C,()=>{i.uniform2f(N.at("uFrom"),x[0],x[1]),i.uniform1f(N.at("uTexel"),b)}],[I,w,()=>{i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,C),i.uniform1i(I.at("uHeight"),0),i.uniform2f(I.at("uToSun"),o[0],o[1]),i.uniform1f(I.at("uTexel"),b),i.uniform1f(I.at("uReach"),M),i.uniform1i(I.at("uRound"),S?1:0)}]])for(let Z=0;Z<y;Z+=k)i.bindFramebuffer(i.FRAMEBUFFER,L),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0),i.viewport(0,0,p,y),i.enable(i.SCISSOR_TEST),i.scissor(0,Z,p,k),i.useProgram(te.program),se(),i.bindVertexArray(D),i.drawArrays(i.TRIANGLES,0,3),i.disable(i.SCISSOR_TEST),i.bindFramebuffer(i.FRAMEBUFFER,null),i.flush(),await a();return i.bindTexture(i.TEXTURE_2D,w),i.generateMipmap(i.TEXTURE_2D),i.deleteFramebuffer(L),i.deleteTexture(C),i.deleteVertexArray(D),w}let u=v=>Math.max(4,Math.round(r/v)).toFixed(1),h=await l(G2,`const float SIDE = ${r.toFixed(4)}, N0 = ${u(1.7)}, N1 = ${u(5.2)};`,s,s,[0,0],r/s,1.6,!0);await a();let f=Math.round(t.w/n),d=Math.round(t.h/n);return{broad:await l(V2,"",f,d,[t.x,t.y],n,14,!1),fine:h}}var X2=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qf=(i,e,t)=>i+(e-i)*t,Pa=(i,e,t)=>{let n=X2((t-i)/(e-i));return n*n*(3-2*n)},td={height:36*Math.PI/180,turn:17*Math.PI/180},ed=[-Math.cos(td.turn),Math.sin(td.turn)],j2=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }`,Y2=`#version 300 es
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
}`,qm=-.126,Xm=150,K2=54e5;function jm({canvas:i,state:e,pause:t=()=>Promise.resolve(),onLost:n,onFound:r}){let s=i.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!s)throw new Error("WebGL 2 unavailable");let o=s.getExtension("KHR_parallel_shader_compile"),a=s.createVertexArray(),c=new Map;async function l(V,q){let de=s.createProgram();for(let[me,z]of[[s.VERTEX_SHADER,V],[s.FRAGMENT_SHADER,q]]){let fe=s.createShader(me);s.shaderSource(fe,z),s.compileShader(fe),s.attachShader(de,fe),s.deleteShader(fe)}if(s.linkProgram(de),o)for(;!s.getProgramParameter(de,o.COMPLETION_STATUS_KHR)&&!s.isContextLost();)await new Promise(me=>setTimeout(me,12));else await t();if(!s.getProgramParameter(de,s.LINK_STATUS))throw new Error(s.getAttachedShaders(de)?.map(me=>s.getShaderInfoLog(me)).join("")||s.getProgramInfoLog(de)||"program");let ne={};return{program:de,at:me=>ne[me]??(ne[me]=s.getUniformLocation(de,me))}}let u=null,h=null,f=1,d=1,m=null,v=!1,g={eye:[0,0,1],look:[1,0,1,0],gap:[0,0,1,1],pane:[0,0,0,1],bar:[0,1,1,1],focus:[1,0],air:[0,0,1,1],dark:!1},p=(V,q,de,ne,me)=>{V[0]=q,V[1]=de,V.length>2&&(V[2]=ne,V.length>3&&(V[3]=me))},y=.35;function x({come:V=1,close:q=0,rest:de=0}){let{box:ne,size:me,tall:z}=m,fe=1.32*Math.max(f,d*.72),Ie=ne.x1-ne.x0,$=fe*(1+.04*(1-Pa(y,1,V))-.03*Pa(0,1,q)),xe=Math.cos(qm),U=Math.sin(qm);p(g.eye,-U*$,0,xe*$),p(g.look,xe,U,fe,0),p(g.focus,$,5);let ke=m.low?-.05:-.085,Le=ne.x0-Ie*.035-Math.max(1.25,.0016*d),le=ne.y1+me*.6-ke*ne.x1,ae=ne.y0-me*.5-ke*ne.x0;p(g.gap,Le,f*.75,2.8,7),p(g.pane,le,ae,ke,3.6);let ye=Pa(0,1,(V-y)/(1-y)),Se=Pa(0,1,q),{pane:P}=g;P[1]=Qf(le,ae,ye),P[0]=Qf(le,ae,Se);let T=Pa(0,.12*d,P[0]-P[1]),ee=ye*(1-Se);P[3]=Qf(15,3.6,T),g.dark=ee<1e-4,p(g.bar,ne.x1+Ie*(z?.3:.058),me*.085,4,T),p(g.air,.038*ee,V*.05+de*.16+q*.05,ee,.14*(le-ae))}async function b(V,q){let de=Bm(V,q,e.lip||0),ne=de.size*.7/24,me=await Hm(de,Math.min(devicePixelRatio||1,2),t),z=s.createTexture();s.bindTexture(s.TEXTURE_2D,z),s.texStorage2D(s.TEXTURE_2D,1,s.R16F,me.w,me.h),s.texSubImage2D(s.TEXTURE_2D,0,0,0,me.w,me.h,s.RED,s.FLOAT,me.data);for(let[$,xe]of[[s.TEXTURE_MIN_FILTER,s.LINEAR],[s.TEXTURE_MAG_FILTER,s.LINEAR],[s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE],[s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE]])s.texParameteri(s.TEXTURE_2D,$,xe);me.data=null;let fe={x:-.62*V/ne,y:-.6*q/ne,w:1.24*V/ne,h:1.2*q/ne};await t();let Ie={w:V,h:q,k:ne,plan:de,at:me,area:fe,sheet:z,broad:null,fine:null,gone(){[z,this.broad,this.fine].forEach($=>s.deleteTexture($)),this.broad=this.fine=null}};return await M(Ie,t),Ie}async function M(V,q){let de=async(z,fe)=>{let Ie=z+fe;return c.has(Ie)||c.set(Ie,await l(z,fe)),c.get(Ie)},{broad:ne,fine:me}=await Wm(s,{build:de,area:V.area,texel:1/V.k,side:Xm,size:1024,toSun:ed,gap:q});s.isContextLost()||([V.broad,V.fine].forEach(z=>z&&s.deleteTexture(z)),V.broad=ne,V.fine=me)}let S=null,E=()=>h&&h.w===i.clientWidth&&h.h===i.clientHeight;function C(){if(S||v||E()||!i.clientWidth||!i.clientHeight)return S||Promise.resolve();let V=s.isContextLost();return S=(async()=>{let q=await b(i.clientWidth,i.clientHeight);u||(u=await l(j2,Y2)),!(v||V||s.isContextLost())&&(h?.gone(),h=q,{w:f,h:d,plan:m}=q,D||(D=!0,i.width=i.height=1,te({},1/Math.max(f,d)),te({close:1},1)))})().finally(()=>{S=null}),S.then(()=>E()||s.isContextLost()?void 0:C())}let w=0,_=1,A=0,D=!1,L=null;function N(V,q){return L||(L={at:s.createFramebuffer(),to:s.createTexture()},s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,L.to),s.texStorage2D(s.TEXTURE_2D,1,s.RGBA8,V,q),s.bindFramebuffer(s.FRAMEBUFFER,L.at),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L.to,0)),L.at}function I(){L&&(s.deleteFramebuffer(L.at),s.deleteTexture(L.to),L=null)}function k(V,q=!1){if(!h?.broad||!u||s.isContextLost())return!1;let de=performance.now(),ne=de-A;A=de,ne<250&&(w=Math.max(0,w+(ne>Math.max(27,window.SceneIdle.pace()*1.28)?1:-1))),w>12&&_>(ne>40?.75:.9)&&(_-=.15,w=0);let me=se(),z=me*(q?1:_),fe=Math.round(f*z),Ie=Math.round(d*z),$=Math.round(f*me),xe=Math.round(d*me);(i.width!==$||i.height!==xe)&&(I(),i.width=$,i.height=xe);let U=fe<$;return te(V,z,U?N(fe,Ie):null,fe,Ie),U&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.blitFramebuffer(0,0,fe,Ie,0,0,$,xe,s.COLOR_BUFFER_BIT,s.LINEAR)),!0}function te(V,q,de=null,ne=i.width,me=i.height){if(x(V),s.bindFramebuffer(s.FRAMEBUFFER,de),s.viewport(0,0,ne,me),g.dark){s.clearColor(5/255,5/255,7/255,1),s.clear(s.COLOR_BUFFER_BIT);return}let z=u,{k:fe,at:Ie,area:$}=h;s.useProgram(z.program),s.bindVertexArray(a),B(0,h.broad,"uBroad"),B(1,h.fine,"uFine"),B(2,h.sheet,"uLetters"),s.uniform3f(z.at("uStage"),f,d,q),s.uniform3fv(z.at("uEye"),g.eye),s.uniform4fv(z.at("uLook"),g.look),s.uniform1f(z.at("uCm"),fe),s.uniform4f(z.at("uArea"),$.x,$.y,1/$.w,1/$.h),s.uniform1f(z.at("uSide"),Xm),s.uniform4f(z.at("uSheet"),Ie.x,Ie.y,1/Ie.W,1/Ie.H),s.uniform4f(z.at("uDeep"),.8*fe,2.5*fe,m.split,.9*fe),s.uniform4f(z.at("uPanel"),m.panel.x,m.panel.y,m.panel.w,m.panel.h);let xe=td.height;s.uniform4f(z.at("uSun"),ed[0]*Math.cos(xe),ed[1]*Math.cos(xe),Math.sin(xe),Math.tan(xe)),s.uniform4fv(z.at("uGap"),g.gap),s.uniform4fv(z.at("uPane"),g.pane),s.uniform4fv(z.at("uBar"),g.bar),s.uniform4fv(z.at("uAir"),g.air),s.uniform2fv(z.at("uFocus"),g.focus),s.drawArrays(s.TRIANGLES,0,3)}function B(V,q,de){s.activeTexture(s.TEXTURE0+V),s.bindTexture(s.TEXTURE_2D,q),s.uniform1i(u.at(de),V)}let se=()=>Math.min(devicePixelRatio||1,2,Math.sqrt(K2/(f*d)));function Z(){I(),i.width>1&&(i.width=i.height=1),_=1,w=0}function we(){!e.drawing&&h&&u&&i.width<=1&&k({},!0)}let He=()=>!!h?.broad;function Ye(){h?.broad&&(s.deleteTexture(h.broad),s.deleteTexture(h.fine),h.broad=h.fine=null)}return i.addEventListener("webglcontextlost",V=>{V.preventDefault(),u=h=L=null,c=new Map,D=!1,v||n?.()}),i.addEventListener("webglcontextrestored",()=>{v||(a=s.createVertexArray(),C().then(()=>E()&&r?.()))}),{ready:C(),draw:k,fit:C,release:Z,bring:we,get full(){return!h||i.width>1},give:Ye,pour:V=>h&&!h.broad?M(h,V):Promise.resolve(),get whole(){return He()},get place(){if(!m||!h)return null;x({});let{eye:V,look:q,pane:de,gap:ne}=g,{x0:me,x1:z}=m.box,fe=(ye,Se)=>{let P=q[2]/(q[1]*(ye-V[0])+q[0]*V[2]);return[f/2+P*(q[0]*(ye-V[0])-q[1]*V[2]),d/2-P*(Se-V[1])]},Ie=ye=>de[1]+de[2]*ye,$=fe(me,Ie(me)),xe=fe(z,Ie(z)),U=(xe[1]-$[1])/(xe[0]-$[0]),ke=fe(ne[0],0)[0],Le=fe(me,de[0]+de[2]*me),le=Math.max(0,Le[1]+U*((U<0?f:ke)-$[0])),ae=Math.min(d,$[1]+U*((U<0?ke:f)-$[0]));return{left:$[0],low:$[1],slope:U,tall:m.tall,beam:{x:ke,y:le,w:f-ke,h:ae-le,slope:U}}},dispose(){v=!0,Z(),s.getExtension("WEBGL_lose_context")?.loseContext()}}}var nd=`#version 300 es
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
`,Ym=nd+`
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
}`,Zm=nd+`
out vec2 vAt; flat out int vSecond;
void main() {
  int i = gl_VertexID % 6; vSecond = gl_VertexID / 6;
  vec2 c = vec2(i == 1 || i == 2 || i == 4 ? 1.0 : -1.0, i == 2 || i == 4 || i == 5 ? 1.0 : -1.0);
  vec4 b = vSecond > 0 ? uB : uA; bool there = (vSecond > 0 ? uThere.z : uThere.x) > 0.5;
  vAt = c * (1.0 + 1.0 / b.zw);
  gl_Position = there ? vec4((b.xy + vAt * b.zw) / uStage.xy * vec2(2.0, -2.0), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,$m=nd+`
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
}`;var os=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Lo=(i,e,t)=>i+(e-i)*t,ss=(i,e,t)=>{let n=os((t-i)/(e-i));return n*n*(3-2*n)},Z2=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},mi=700,Jm=2e3,$2=54e5,J2=[0,0,24],tr=0,Qm=1,Ia=2,La=3,Q2=[{a:Qm,b:tr,when:[-.1,.26,.7,.988],order:0,ribbon:[.66,-.75,1.75,.6],bend:[.3,.6,2.5,3]},{a:tr,b:tr,when:[.05,.34,.69,.985],order:0,ribbon:[.66,-.75,1.75,.6],bend:[.3,.6,2.5,3]},{a:tr,b:tr,when:[.05,.34,.69,.985],order:1,ribbon:[-.66,-.75,1.75,.6],bend:[-.3,.6,-2.5,-3]},{a:tr,b:Ia,when:[.05,.31,.53,.86],flow:.08,order:0,ribbon:[.66,-.75,1.75,.6],bend:[.3,.6,2.5,3],gold:[0,1]},{a:Ia,b:La,when:[0,.24,.6,.92],flow:.08,order:1,ribbon:[-.3,-.95,1.5,.45],bend:[-.3,.5,-2.3,-2.6],gold:[1,0]},{a:Ia,b:La,when:[0,.24,.6,.92],flow:.08,order:0,ribbon:[.66,-.75,1.6,.5],bend:[.3,.5,2.5,3],gold:[1,0]}];function eg({canvas:i,state:e,pictures:t,pause:n=()=>Promise.resolve(),onLost:r,onFound:s}){let o=i.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!o)throw new Error("WebGL 2 unavailable");let a=o.getExtension("KHR_parallel_shader_compile"),c=Math.max(innerWidth,innerHeight)>900&&Math.min(innerWidth,innerHeight)>500?240:200,l=c*c,u=!1,h=null;async function f(J,W){let oe=o.createProgram();for(let[Q,Ue]of[[o.VERTEX_SHADER,J],[o.FRAGMENT_SHADER,W]]){let We=o.createShader(Q);o.shaderSource(We,Ue),o.compileShader(We),o.attachShader(oe,We),o.deleteShader(We)}if(o.linkProgram(oe),a)for(;!o.getProgramParameter(oe,a.COMPLETION_STATUS_KHR)&&!o.isContextLost();)await new Promise(Q=>setTimeout(Q,12));else await n();if(!o.getProgramParameter(oe,o.LINK_STATUS))throw new Error(o.getAttachedShaders(oe)?.map(Q=>o.getShaderInfoLog(Q)).join("")||o.getProgramInfoLog(oe)||"program");let Oe={};return{program:oe,at:Q=>Oe[Q]??(Oe[Q]=o.getUniformLocation(oe,Q))}}let d=null;async function m(){let J=Z2(41),W=Float32Array.from({length:4096},J),oe=new Uint8Array(l*4),Oe=new Uint32Array(l),Q=(De,O)=>{let Me=Math.floor(De),re=Math.floor(O),he=De-Me,Fe=O-re,Ne=he*he*(3-2*he),qe=Fe*Fe*(3-2*Fe),vt=(Tt,_t)=>W[(_t&63)*64+(Tt&63)];return Lo(Lo(vt(Me,re),vt(Me+1,re),Ne),Lo(vt(Me,re+1),vt(Me+1,re+1),Ne),qe)-.5};for(let De=0,O=0;De<c;De++){for(let Me=0;Me<c;Me++,O++){let re=(Me+.5)/c,he=(De+.5)/c,Fe=(J()+J()-1)*.1,Ne=(qe,vt)=>255*os(Lo(.13,.87,.5-(qe*.6-(he*2-1)*.8)/2.8)+Q(re*3.2+vt,he*3.2+9)*.42+Q(re*9+30,he*9+vt)*.16+Fe);oe[O*4]=Ne(re*2-1,3),oe[O*4+1]=Ne(1-re*2,43),oe[O*4+2]=J()*255,oe[O*4+3]=J()*255,Oe[O]=O}De%64===63&&await n()}for(let De=l-1;De>0;De--){let O=J()*(De+1)|0,Me=Oe[De];Oe[De]=Oe[O],Oe[O]=Me}let Ue=new ArrayBuffer((mi+l)*12),We=new Uint16Array(Ue),Ke=new Uint8Array(Ue);for(let De=0;De<mi+l;De++){let O=De<mi?-1:Oe[De-mi],Me=(re,he)=>(re+.5+(oe[O*4+he]/255-.5)*.9)/c;We[De*6]=(O<0?J():Me(O%c,2))*65535,We[De*6+1]=(O<0?J():Me(O/c|0,3))*65535,We[De*6+2]=J()*65535,We[De*6+3]=J()*65535,O>=0&&(Ke[De*12+8]=oe[O*4],Ke[De*12+9]=oe[O*4+1]),Ke[De*12+10]=J()*255,Ke[De*12+11]=J()*255}return{cells:oe,points:Ue,wide:We,heads:new Float32Array((mi+l)*3)}}let v=t.map(J=>window.Line.picture(J,{at:4,ahead:2.2}));async function g(){d||(d=await m());let J=await Promise.all(v);await n();let W=await f(Ym,Km),oe=await f(Zm,$m);if(u||o.isContextLost())return;let Oe=(De,O,Me)=>{let re=o.createTexture();o.bindTexture(o.TEXTURE_2D,re),o.texStorage2D(o.TEXTURE_2D,De,o.RGBA8,O,Me);for(let he of[o.TEXTURE_WRAP_S,o.TEXTURE_WRAP_T])o.texParameteri(o.TEXTURE_2D,he,o.CLAMP_TO_EDGE);return re};o.activeTexture(o.TEXTURE0);let Q=Oe(1,c,c);o.texSubImage2D(o.TEXTURE_2D,0,0,0,c,c,o.RGBA,o.UNSIGNED_BYTE,d.cells),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST);let Ue=J.map(De=>({image:De,w:De.naturalWidth,h:De.naturalHeight,t:null,up(){this.t||(o.activeTexture(o.TEXTURE0),this.t=Oe(Math.floor(Math.log2(Math.max(this.w,this.h)))+1,this.w,this.h),o.texSubImage2D(o.TEXTURE_2D,0,0,0,o.RGBA,o.UNSIGNED_BYTE,De),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR))},down(){o.deleteTexture(this.t),this.t=null}})),We=o.createVertexArray(),Ke=o.createBuffer();o.bindVertexArray(We),o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,d.points,o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,4,o.UNSIGNED_SHORT,!0,12,0),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.UNSIGNED_BYTE,!0,12,8),o.bindBuffer(o.ARRAY_BUFFER,Ke),o.bufferData(o.ARRAY_BUFFER,d.heads.byteLength,o.DYNAMIC_DRAW),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,3,o.FLOAT,!1,0,0);for(let De of[W,oe])o.useProgram(De.program),o.uniform1i(De.at("uPicA"),0),o.uniform1i(De.at("uPicB"),1),o.uniform1i(De.at("uCells"),2),o.uniform1f(De.at("uSide"),c);h={points:W,quads:oe,both:[oe,W],cells:Q,pics:Ue,vertices:We,heads:Ke,none:o.createVertexArray()},p=null,me.fill(NaN),await n(),de()}let p=null,y=0,x=[0,0,0,0],b=null;function M(J,W,oe){let Oe=oe?{heads:d.heads.slice(),box:x.slice(),t:0}:null;p=J,y=z*1e4+fe;let Q=J.length>>1,Ue=Array.from({length:Q},(he,Fe)=>Fe).sort((he,Fe)=>J[he*2]-J[Fe*2]),We=Math.max(1,Math.round(Math.sqrt(Q*.6))),Ke=Math.ceil(Q/We);for(let he=0;he<Ke;he++)Ue.splice(he*We,We,...Ue.slice(he*We,(he+1)*We).sort((Fe,Ne)=>J[Fe*2+1]-J[Ne*2+1]));let De=Float32Array.from({length:Q-1},(he,Fe)=>Math.hypot(J[Ue[Fe+1]*2]-J[Ue[Fe]*2],J[Ue[Fe+1]*2+1]-J[Ue[Fe]*2+1])).sort()[Q>>1],{wide:O,heads:Me}=d,re=W?.length===Q&&W[Q-1]>W[0];x.fill(0),x[0]=x[1]=1e9;for(let he=0;he<Q;he++){let Fe=J[he*2],Ne=J[he*2+1];Fe<x[0]&&(x[0]=Fe),Ne<x[1]&&(x[1]=Ne),Fe>x[2]&&(x[2]=Fe),Ne>x[3]&&(x[3]=Ne)}for(let he=mi;he<mi+l;he++){let Fe=Math.min(Ke-1,Math.floor(O[he*6]/65536*Ke)),Ne=Math.min(We,Q-Fe*We),qe=O[he*6+1]/65536*Ne,vt=Math.min(Ne-1,Math.floor(qe)),Tt=Ue[Fe*We+vt],_t=Ue[Fe*We+Math.min(Ne-1,vt+1)],Pe=J[Tt*2],xt=J[Tt*2+1],G=J[_t*2]-Pe,ge=J[_t*2+1]-xt,H=Math.hypot(G,ge),ce=H<De*2.2?qe-vt:0,ve=O[he*6+2]/65535*6.2832,Ce=Math.sqrt(O[he*6+3]/65535)*.85*Math.min(H||De,De);Me[he*3]=Pe+G*ce-z/2+Math.cos(ve)*Ce,Me[he*3+1]=xt+ge*ce-fe/2+Math.sin(ve)*Ce,Me[he*3+2]=re?(W[Tt]-W[0])/(W[Q-1]-W[0]):Tt/Q}b=Oe&&{...Oe,heads2:Me.slice(),box2:x.slice()},b||S()}function S(){o.bindBuffer(o.ARRAY_BUFFER,h.heads),o.bufferSubData(o.ARRAY_BUFFER,0,d.heads)}function E(J){let W=b,{heads:oe}=d;W.t=Math.min(1,W.t+J/.9);let Oe=ss(0,1,W.t);for(let Q=mi*3;Q<oe.length;Q++)oe[Q]=W.heads[Q]+(W.heads2[Q]-W.heads[Q])*Oe;for(let Q=0;Q<4;Q++)x[Q]=Lo(W.box[Q],W.box2[Q],Oe);W.t===1&&(b=null),S()}let C=null,w=0;function _(){if(C&&w===z*1e4+fe)return C;let J=600,W=z<fe,oe=z*(W?.47:.685),Oe=fe*(W?.76:.51),Q=W?z*.42:Math.min(z*.2,fe*.34),Ue=Q*(W?.72:.62);w=z*1e4+fe,C=new Float32Array(J*2);for(let We=0;We<J;We++){let Ke=Math.sqrt((We+.5)/J);C[We*2]=oe+Math.cos(We*2.39996)*Ke*Q,C[We*2+1]=Oe+Math.sin(We*2.39996)*Ke*Ue}return C}let A=new Float32Array(4),D=new Float32Array(4),L=new Float32Array(4),N=new Float32Array(4),I=new Float32Array(4),k=new Float32Array(4),te={x:0,y:0,known:!1},B=(J,W,oe,Oe,Q)=>{J[0]=W,J[1]=oe,J[2]=Oe,J[3]=Q},se=e;function Z(J,W,oe,Oe){if(W===tr){let Q=se.boxes[oe];B(J,Q.x+Q.w/2-z/2,Q.y+Q.h/2-fe/2,Q.w/2*Oe,Q.h/2*Oe)}else if(W===Qm)B(J,te.known?te.x-z/2:0,te.known?te.y-fe/2:0,Math.min(z,.66*fe)/2,Math.min(z,.66*fe)/2);else if(W===Ia){let Q=se.beam;Q?B(J,Q.x+Q.w/2-z/2,Q.y+Q.h/2-fe/2,Q.w/2*1.1,Q.h/2*1.1):B(J,0,-.16*fe,z*.5,fe*.34)}else p?B(J,(x[0]+x[2]-z)/2,(x[1]+x[3]-fe)/2,(x[2]-x[0])/2,(x[3]-x[1])/2):B(J,0,.22*fe,z*.4,fe*.2)}function we(J,W,oe){if(W!==tr){B(J,0,0,1,1);return}let Oe=h.pics[oe],Q=se.boxes[oe],Ue=Math.min(1,Q.h/Q.w*Oe.w/Oe.h);B(J,0,Math.min(J2[oe]/1e3,1-Ue),1,Ue)}let He=(J,W)=>Math.max(0,Math.log2(h.pics[J].w/(se.boxes[J].w*W))-.35),Ye=J=>1+.1*(se.hover?.[J]||0),V=(J,W,oe,Oe,Q)=>J.b===La?Math.min(oe*W,.43*fe/Math.abs(Q)):z<fe?Math.min(oe*W,(W+14)/Math.abs(Q)):Math.min(oe*W,.94*W/Math.abs(Oe),.4*fe/Math.abs(Q));function q(J){let W=os(se.at,0,5),oe=Math.min(4,Math.floor(W)),Oe=W-oe,Q=Q2[oe===4&&z<fe?5:oe],{when:Ue}=Q,{both:We,quads:Ke,pics:De}=h,O=Oe===0||W===5;se.mouth&&(te.x=se.mouth.x,te.y=se.mouth.y,te.known=!0);let Me=oe-1,re=oe,he=se.boxes[os(oe===0?0:Me,0,2)].w/2;Z(A,Q.a,Me,1+.02*ss(0,.5,Oe)),Z(D,Q.b,re,Lo(.965,1,ss(.55,1,Oe))),we(L,Q.a,Me),we(N,Q.b,re);let Fe=Q.a===tr&&Oe<Ue[1]&&se.lifted!==Me,Ne=Q.b===tr&&Oe>Ue[2]&&se.lifted!==re;B(I,Fe?1:0,Oe<=Ue[0]?1:0,Ne||Q.b===La?1:0,Oe>=Ue[3]||Q.b===La?1:0),B(k,Fe?He(Me,J):0,Fe?Ye(Me):1,Ne?He(re,J):0,Ne?Ye(re):1),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,i.width,i.height),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,h.cells),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,De[os(re,0,2)].t||h.cells),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,De[os(Me,0,2)].t||h.cells);for(let qe of We){if(qe===Ke&&!Fe&&!Ne)continue;if(o.useProgram(qe.program),o.uniform4f(qe.at("uStage"),z,fe,J,1.15*Math.max(z,fe)),o.uniform4fv(qe.at("uA"),A),o.uniform4fv(qe.at("uB"),D),o.uniform4fv(qe.at("uCropA"),L),o.uniform4fv(qe.at("uCropB"),N),o.uniform4fv(qe.at("uThere"),I),o.uniform4fv(qe.at("uWhen"),Ue),o.uniform3f(qe.at("uTell"),Oe,W*.08+Ie*.0012,Ie),o.uniform2f(qe.at("uOrder"),1-Q.order,Q.order),qe===Ke){o.uniform4fv(qe.at("uLook"),k),o.bindVertexArray(h.none),o.drawArrays(o.TRIANGLES,0,12);continue}let vt=Q.ribbon,Tt=Q.bend,_t=vt[0],Pe=vt[1],xt=vt[3],G=he;o.uniform3f(qe.at("uGrain"),he*2/c,Math.log2(800/c),os((he/165)**.4,.9,1.3)),o.uniform2f(qe.at("uCount"),mi,mi+Jm),o.uniform2f(qe.at("uKind"),Q.a,Q.b),se.mouth&&W<1?o.uniform3f(qe.at("uMouth"),se.mouth.x-z/2,se.mouth.y-fe/2,se.mouth.r):o.uniform3f(qe.at("uMouth"),0,0,0),o.uniform4f(qe.at("uRibbon"),_t,Pe,V(Q,G,vt[2],_t,Pe),xt*G);let ge=Q.b>=Ia?1e5:1;o.uniform3f(qe.at("uRoom"),z<fe?1e5:(G+.045*z)*ge,z<fe?(G+22)*ge:1e5,Q.flow??.36),o.uniform4f(qe.at("uBend"),Tt[0]*G,Tt[1]*G,Tt[2],Tt[3]);let H=se.beam,ce=H?.slope||0;H?o.uniform4f(qe.at("uBeam"),ce,H.y-fe/2-ce*(H.x-z/2),H.y+H.h-fe/2-ce*z/2,H.x-z/2):o.uniform4f(qe.at("uBeam"),0,-1e5,1e5,-1e5),o.uniform3f(qe.at("uSky"),ss(0,.08,W)*(W<4?ss(3.45,3.2,W):ss(4.5,4.65,W)*ss(5,4.85,W)),Q.gold?.[0]||0,Q.gold?.[1]||0),o.bindVertexArray(h.vertices),o.drawArrays(o.POINTS,0,W===5?0:O?oe===4?mi+Jm:mi:mi+l)}}function de(){if(!h||o.isContextLost()||e.shown)return;let J={x:0,y:0,w:10,h:10},W=[z,fe];se={at:1.2,boxes:[J,J,J],lifted:-1},z=fe=10,q(.1),se=e,[z,fe]=W,o.clear(o.COLOR_BUFFER_BIT)}let ne=matchMedia("(prefers-reduced-motion: reduce)"),me=new Float64Array(40),z=0,fe=0,Ie=0,$=0,xe=0,U=!1,ke=!1,Le=null,le=0,ae=!1,ye=J=>{me[le]!==J&&(me[le]=J,ae=!0),le++};function Se(J){le=0,ae=Le!==e.head,Le=e.head,ye(e.at),ye(z),ye(fe),ye(J),ye(e.lifted),ye(e.mouth?1:0),ye(e.beam?1:0);for(let W of e.boxes)ye(W.x),ye(W.y),ye(W.w),ye(W.h);for(let W of e.hover)ye(W);return e.mouth&&(ye(e.mouth.x),ye(e.mouth.y),ye(e.mouth.r)),e.beam&&(ye(e.beam.x),ye(e.beam.y),ye(e.beam.w),ye(e.beam.h)),ae}function P(){z=i.clientWidth,fe=i.clientHeight}let T=()=>Math.min(devicePixelRatio||1,ke?1.5:2,Math.sqrt($2/(z*fe)));function ee(J=performance.now()){if(!h||o.isContextLost())return!1;if(!e.shown)return U&&(U=!1,me.fill(NaN),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT)),!1;if((!z||!fe)&&P(),!z||!fe||e.boxes.length<3)return!1;let W=e.at>=4?[]:[-1,0].map(Ke=>h.pics[os(Math.floor(e.at)+Ke,0,2)]);if(window.Stills?.scene&&W.some(Ke=>!Ke.t))return!1;for(let Ke of W)Ke.up();(!U||Math.round(e.at)===e.at)&&(ke=!!window.SceneWeak);let oe=T(),[Oe,Q]=pe(),Ue=i.width!==Oe||i.height!==Q,We=Math.min(50,Math.max(0,J-$));if(Se(oe)||Ue||!U||b)xe=J;else{let Ke=J-xe,De=e.at===4?14e3:7e3,O=ne.matches?0:1-ss(De,De+7e3,Ke);if(!O||We<30)return!1;Ie+=We/1e3*O}if(xe===J&&!ne.matches&&(Ie+=We/1e3),Ue&&(i.width=Oe,i.height=Q),e.at>=4){let Ke=e.head?.length?e.head:_(),De=y!==z*1e4+fe||e.at===4||!U;(p!==Ke||y!==z*1e4+fe)&&M(Ke,Ke===e.head?e.headWhen:null,!De),b&&E(We/1e3)}return $=J,U=!0,q(oe),!0}let pe=()=>{let J=T();return[Math.round(z*J),Math.round(fe*J)]},be=window.Steps?window.Steps.first("chapter-work")-1:0,ue=(J,W)=>!window.Steps||Math.abs(W+1-(window.Steps.goal-be))<1.01,nt={full:()=>!h||h.pics.every((J,W)=>!!J.t===ue(J,W)),any:()=>!!h?.pics.some(J=>J.t),has:(J,W)=>!h||h.pics.every((oe,Oe)=>oe.t||Oe+1<J-be||Oe+1>W-be),give(){h&&!o.isContextLost()&&h.pics.forEach(J=>J.down())},async bring(J){for(let W of[0,1,2]){let oe=h?.pics[W];if(!(!oe||!!oe.t===ue(oe,W))){if(oe.t){oe.down();continue}if(await oe.image.decode().catch(()=>{}),await J(),!h||o.isContextLost())return;oe.up(),await J()}}e.changed?.()}},ze={full:()=>!h||i.width>1&&(!z||i.width===pe()[0]),any:()=>!!h&&i.width>1,give(){i.width>1&&(i.width=i.height=1,U=!1)},async bring(){P(),!(!h||e.shown||!z||!fe)&&([i.width,i.height]=pe(),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT))}},Ve=new ResizeObserver(()=>{P()});return Ve.observe(i),i.addEventListener("webglcontextlost",J=>{J.preventDefault(),h=null,u||r?.()}),i.addEventListener("webglcontextrestored",()=>{u||g().then(()=>{h&&s?.()},()=>{})}),{ready:g(),draw:ee,resize:P,cards:nt,veil:ze,dispose(){u=!0,h=null,Ve.disconnect(),i.width=i.height=1,o.getExtension("WEBGL_lose_context")?.loseContext()}}}var eM=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,tM=`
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
  }`,nM=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,iM=`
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
  }`,rM=`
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
  }`,sM=`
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
  }`,Do=(i,e)=>new Rt({vertexShader:eM,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function tg(i,{smooth:e=1,fine:t=!1}={}){let n=I=>new Qt(4,4,{type:xn,depthBuffer:I}),r=new Map,s=[4,4],o=[4,4],a=1,c={value:new Ee(1,1)},l={value:new Ee};function u(){o=s.map(I=>Math.max(1,Math.round(I*a))),c.value.set(o[0]/s[0],o[1]/s[1]),l.value.set(1/s[0],1/s[1]);for(let I of[f,g])I.viewport.set(0,0,...o),I.scissor.set(0,0,...o)}let h=I=>{if(!r.has(I)){let k=n(!0);k.samples=I,k.resolveDepthBuffer=!1,k.setSize(s[0],s[1]),r.set(I,k)}return r.get(I)},f=h(0);function d(){if(f.samples){i.initRenderTarget(f);let I=i.getContext(),k=i.properties.get(f);k.__webglMultisampledFramebuffer&&k.__webglDepthbuffer&&(i.state.bindFramebuffer(I.FRAMEBUFFER,k.__webglFramebuffer),I.framebufferRenderbuffer(I.FRAMEBUFFER,I.DEPTH_ATTACHMENT,I.RENDERBUFFER,null),I.deleteRenderbuffer(k.__webglDepthbuffer),delete k.__webglDepthbuffer)}i.setRenderTarget(f)}let m=[n(!1),n(!1)],v=[n(!1),n(!1)],g=new Qt(4,4,{depthBuffer:!1}),p=Do(tM,{tDiffuse:{value:f.texture},uTexel:l,uPart:c,uThreshold:{value:1}}),y=Do(nM,{tDiffuse:{value:null},uTexel:{value:new Ee}}),x=Do(iM,{tDiffuse:{value:null},uDir:{value:new Ee}}),b=Do(rM,{tDiffuse:{value:f.texture},tNear:{value:m[0].texture},tFar:{value:v[0].texture},uNear:{value:0},uFar:{value:0},uVig:{value:0},uGrain:{value:0},uLast:{value:0},uPart:c,uTexel:l,uBlack:{value:new F}});b.defines={ACES_FILMIC_TONE_MAPPING:""},Vt.getTransfer(i.outputColorSpace)===Jt&&(b.defines.SRGB_TRANSFER="");let M=Do("uniform sampler2D tDiffuse; uniform vec2 uPart; varying vec2 vUv; void main() { gl_FragColor = texture2D(tDiffuse, vUv * uPart); }",{tDiffuse:{value:null},uPart:c}),S=Do(sM,{tDiffuse:{value:g.texture},uTexel:l,uPart:c});t&&(b.defines.FINE="",S.defines={FINE:""});let E=new es(p),C=!0,w=!0,_=0,A=()=>{let[I,k]=C?s:[4,4];(g.width!==I||g.height!==k)&&g.setSize(I,k),u()},D=(I,k)=>{E.material=I,i.setRenderTarget(k),E.render(i)},L=([I,k])=>{x.uniforms.uDir.value.set(1/I.width,0),x.uniforms.tDiffuse.value=I.texture,D(x,k),x.uniforms.uDir.value.set(0,1/I.height),x.uniforms.tDiffuse.value=k.texture,D(x,I)},N=b.uniforms;return{uniforms:N,setGlow(I,k,te){p.uniforms.uThreshold.value=te;let B=se=>se+(1.2-2*se)*k;N.uNear.value=I*(B(1)+B(.8)),N.uFar.value=I*(B(.6)+B(.4)+B(.2)),w=I>.001},render(I,k,te=null){if(d(),te){let[B,se]=o,[Z,we,He,Ye]=te.box;i.clear(),i.autoClear=!1,f.scissor.set(Math.floor(Z*B),Math.floor(we*se),Math.ceil(He*B)+1,Math.ceil(Ye*se)+1),f.scissorTest=!0,i.setRenderTarget(f),i.render(I,k),f.scissor.set(0,0,B,se),f.scissorTest=!1,i.setRenderTarget(f),i.clearDepth(),te.first(),i.render(te.scene,te.camera),i.autoClear=!0}else i.render(I,k);w?(D(p,m[0]),L(m),y.uniforms.tDiffuse.value=m[0].texture,y.uniforms.uTexel.value.set(1/m[0].width,1/m[0].height),D(y,v[0]),L(v),L(v)):N.uNear.value=N.uFar.value=0,N.uLast.value=C?0:1,D(b,C?g:null),C&&D(S,null)},keep(I,k,te){d(),i.render(I,k),M.uniforms.tDiffuse.value=f.texture,D(M,te)},setSize(I,k,te){let B=Math.max(1,Math.round(I*te)),se=Math.max(1,Math.round(k*te));s=[B,se],r.forEach(Z=>Z.setSize(B,se)),m.forEach(Z=>Z.setSize(Math.max(2,Math.round(B/4)),Math.max(2,Math.round(se/4)))),v.forEach(Z=>Z.setSize(Math.max(2,Math.round(B/16)),Math.max(2,Math.round(se/16)))),C=_<e,A()},pieces:()=>[()=>{d(),i.setRenderTarget(null)},...[...m,...v,g].map(I=>()=>i.initRenderTarget(I))],setPart(I){return a=I,u(),o},programs:()=>[[p,!1],[y,!1],[x,!1],[M,!1],[b,!1],[b,!0],[S,!0]],setSamples(I){if(I===_)return;let k=_,te=r.get(k);_=I,f=h(I),p.uniforms.tDiffuse.value=b.uniforms.tDiffuse.value=f.texture,C=_<e,A(),te&&(r.delete(k),te.dispose())},dispose(){r.forEach(I=>I.dispose()),r.clear(),[...m,...v,g].forEach(I=>I.dispose()),[p,y,x,M,b,S].forEach(I=>I.dispose()),E.dispose()}}}var Uo=class extends cn{constructor(){super();let e=new jn;e.deleteAttribute("uv");let t=new kn({side:ln}),n=new kn,r=new Si(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ge(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ge(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ge(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Ge(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Ge(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Ge(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Ge(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new Ge(e,Fo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Ge(e,Fo(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new Ge(e,Fo(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new Ge(e,Fo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new Ge(e,Fo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new Ge(e,Fo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fo(i){let e=new Gt;return e.color.setScalar(i),e}var id=new WeakMap;function Ml(i){if(id.has(i))return id.get(i);let e=oM(i);return id.set(i,e),e}function oM(i){let e=new DataView(i),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),r=n.extensions&&n.extensions.RM_packed;if(!r)return i;let s=28+t,o=new Uint8Array(i,s+n.bufferViews[r.view].byteOffset,n.bufferViews[r.view].byteLength),a=r.vertices,c=r.triangles,l=0,u=Z=>{let we=o.subarray(l,l+Z);return l+=Z,we},h=u(c),f=u(r.refs),d=u(r.refs),m=r.widths.map(Z=>Array.from({length:Z},()=>u(a))),v=new Uint16Array(c*3),g=r.widths.map(()=>new Int32Array(a)),p=0,y=0;for(let Z=0;Z<c;Z++){let we=h[Z],He=we!==255,Ye=Z*3,V=-1;if(He){let q=(Z-1-Math.floor(we/3))*3,de=we%3;v[Ye]=v[q+(de+1)%3],v[Ye+1]=v[q+de],V=v[q+(de+2)%3]}for(let q=He?2:0;q<3;q++){let de=f[y]|d[y]<<8;if(y++,de){v[Ye+q]=p-de;continue}let ne=q>=1?v[Ye]:p-1,me=q===2?v[Ye+1]:-1;for(let z=0;z<7;z++){let fe=g[z],Ie=m[z],$=Ie[0][p]|Ie[1][p]<<8;Ie.length>2&&($|=Ie[2][p]<<16);let xe=$&1?-($+1>>1):$>>1,U=ne<0?0:me<0?fe[ne]:He&&z!==3&&z!==4?fe[ne]+fe[me]-fe[V]:fe[ne]+fe[me]>>1;fe[p]=U+xe}v[Ye+q]=p++}}let x=n.images.map(Z=>n.bufferViews[Z.bufferView]),b=Z=>Z+3&-4,M=[a*12,a*12,a*8,c*6,...x.map(Z=>Z.byteLength)],S=0,E=M.map(Z=>{let we={buffer:0,byteOffset:S,byteLength:Z};return S+=b(Z),we}),C={...n,bufferViews:E,buffers:[{byteLength:S}],images:n.images.map((Z,we)=>({...Z,bufferView:4+we})),accessors:[{bufferView:0,componentType:5126,count:a,type:"VEC3",min:r.min,max:r.max},{bufferView:1,componentType:5126,count:a,type:"VEC3"},{bufferView:2,componentType:5126,count:a,type:"VEC2"},{bufferView:3,componentType:5123,count:c*3,type:"SCALAR"}],meshes:[{...n.meshes[0],primitives:[{...n.meshes[0].primitives[0],attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3}]}]};delete C.extensions,delete C.extensionsUsed,delete C.extensionsRequired;let w=new TextEncoder().encode(JSON.stringify(C)),_=b(w.length),A=new ArrayBuffer(28+_+S),D=new DataView(A),L=28+_;new Uint8Array(A,20,_).fill(32),new Uint8Array(A,20).set(w),[1179937895,2,A.byteLength,_,1313821514].forEach((Z,we)=>D.setUint32(we*4,Z,!0)),D.setUint32(20+_,S,!0),D.setUint32(24+_,5130562,!0);let N=new Float32Array(A,L+E[0].byteOffset,a*3),I=new Float32Array(A,L+E[1].byteOffset,a*3),k=new Float32Array(A,L+E[2].byteOffset,a*2),te=r.size/(2**r.bits.p-1),B=2/(2**r.bits.n-1),se=1/(2**r.bits.u-1);for(let Z=0;Z<a;Z++){N[Z*3]=r.lo[0]+g[0][Z]*te,N[Z*3+1]=r.lo[1]+g[1][Z]*te,N[Z*3+2]=r.lo[2]+g[2][Z]*te;let we=g[3][Z]*B-1,He=g[4][Z]*B-1,Ye=1-Math.abs(we)-Math.abs(He);if(Ye<0){let q=(1-Math.abs(He))*(we>=0?1:-1);He=(1-Math.abs(we))*(He>=0?1:-1),we=q}let V=Math.hypot(we,He,Ye)||1;I[Z*3]=we/V,I[Z*3+1]=He/V,I[Z*3+2]=Ye/V,k[Z*2]=g[5][Z]*se,k[Z*2+1]=g[6][Z]*se}return new Uint16Array(A,L+E[3].byteOffset,c*3).set(v),x.forEach((Z,we)=>new Uint8Array(A,L+E[4+we].byteOffset,Z.byteLength).set(new Uint8Array(i,s+Z.byteOffset,Z.byteLength))),A}var Us=(i,e,t)=>new F(i,e,t);function ng(){let i=()=>[Us(0,0,0),Us(0,0,0),Us(0,0,0)],e={lC:{value:i()},lU:{value:i()},lV:{value:i()},lE:{value:i()},uRoom:{value:1},uFade:{value:0}},t={uMid:{value:new Et(0,0,1,1)},uWall:{value:0},uPx:{value:new Ee(1,1)}},n=Us(0,0,0),r=Us(0,0,0),s=Us(0,1,0),o=Us(0,0,1);return{U:e,wall:t,set(a,c,l,u,h,f,d,m){let v=e.lC.value[a].copy(c),g=n.copy(l).sub(v).normalize(),p=r.crossVectors(m||(Math.abs(g.y)>.98?o:s),g).normalize();e.lV.value[a].crossVectors(g,p).multiplyScalar(h/2),e.lU.value[a].copy(p).multiplyScalar(u/2),e.lE.value[a].set(f[0],f[1],f[2]).multiplyScalar(d)}}}var ig=`
uniform vec4 uMid; uniform float uWall; uniform vec2 uPx;
vec3 wall() { vec2 d = (gl_FragCoord.xy / uPx * 2.0 - 1.0 - uMid.xy) * uMid.zw; return vec3(0.0160, 0.0172, 0.0205) * uWall * exp(-dot(d, d)); }
`,Tr=`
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
`;var Pi=Math.PI*2,si=Math.PI/2,Da=(i,e)=>{let t=e[1]-i[1],n=-(e[0]-i[0]),r=Math.hypot(t,n)||1;return[[i[0],i[1],t/r,n/r],[e[0],e[1],t/r,n/r]]},No=(i,e,t,n,r,s=5)=>Array.from({length:s+1},(o,a)=>{let c=n+(r-n)*(a/s);return[i+Math.cos(c)*t,e+Math.sin(c)*t,Math.cos(c),Math.sin(c)]}),qi=(i,e,t=0)=>[[t,i,1,0],[t,e,1,0]],Ar=(i,e)=>[.2,.4,.6,.8,1].map(t=>{let n=t*si;return[i*(1-Math.cos(n)),e-i+i*Math.sin(n),Math.cos(n),Math.sin(n)]});function Fa(){let i=[],e=[],t=[],n=[],r=(h,f,d,m,v,g,p)=>(i.push(h,f,d),e.push(m,v,g),t.push(p),i.length/3-1),s=(h,f,d=0,m=0,v=96)=>{let g=i.length/3;for(let[p,y,x,b]of h)for(let M=0;M<=v;M++){let S=M/v*Pi,E=Math.cos(S),C=Math.sin(S);r(d+E*p,y,m+C*p,E*x,b,C*x,f)}for(let p=0;p<h.length-1;p++)if(!(Math.abs(h[p][0]-h[p+1][0])+Math.abs(h[p][1]-h[p+1][1])<1e-7))for(let y=0;y<v;y++){let x=g+p*(v+1)+y,b=x+v+1;n.push(x,b,x+1,x+1,b,b+1)}},o=(h,f,d)=>{let m=i.length/3,v=h.length;for(let[y,x,b,M]of f)for(let[S,E,C,w]of h)r(S-C*y,x,E-w*y,C*b,M,w*b,d);for(let y=0;y<f.length-1;y++)for(let x=0;x<v;x++){let b=(x+1)%v,M=m+y*v+x,S=m+y*v+b,E=M+v,C=S+v;n.push(M,E,S,S,E,C)}let g=0,p=0;for(let[y,x]of h)g+=y/v,p+=x/v;for(let[y,x,b]of[[m+(f.length-1)*v,f[f.length-1][1],1],[m,f[0][1],-1]]){let M=[];for(let E=0;E<v;E++)M.push(r(i[(y+E)*3],x,i[(y+E)*3+2],0,b,0,d));let S=r(g,x,p,0,b,0,d);for(let E=0;E<v;E++)n.push(S,M[(E+1)%v],M[E])}};return{lathe:s,pull:o,slab:(h,f,d,m,v,g=0,p=0,y=8)=>{let x=[];for(let[b,M,S]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let E=0;E<=y;E++){let C=(S+E/y)*si,w=Math.cos(C),_=Math.sin(C);x.push([g+b*(h/2-d)+w*d,p+M*(f/2-d)+_*d,w,_])}o(x,m,v)},band:(h,f,d,m,v,g)=>{let p=h.length,y=[...qi(d,m-v),...Ar(v,m)].map(([b,M,S,E])=>[h,b,M,S,E]).concat([...qi(d,m-v),...Ar(v,m)].reverse().map(([b,M,S,E])=>[f,-b,M,-S,E])),x=i.length/3;for(let[b,M,S,E,C]of y)for(let[w,_,A,D]of b)r(w-A*M,S,_-D*M,A*E,C,D*E,g);for(let b=0;b<y.length-1;b++)for(let M=0;M<p;M++){let S=(M+1)%p,E=x+b*p+M,C=x+b*p+S,w=E+p,_=C+p;n.push(E,w,C,C,w,_)}},ribbon:(h,f,d,m)=>{let v=i.length/3;h.forEach(([g,p],y)=>{let x=h[Math.max(0,y-1)],b=h[Math.min(h.length-1,y+1)],M=Math.hypot(b[0]-x[0],b[1]-x[1])||1,S=-(b[1]-x[1])/M,E=(b[0]-x[0])/M;r(g,p,f,S,E,0,m),r(g,p,d,S,E,0,m)});for(let g=0;g<h.length-1;g++){let p=v+g*2;n.push(p,p+2,p+1,p+1,p+2,p+3)}},done:()=>{let h=new Ft;return h.setAttribute("position",new gt(i,3)),h.setAttribute("normal",new gt(e,3)),h.setAttribute("aKind",new gt(t,1)),h.setIndex(n),h}}}var Ii=.025,Kn=.0134,as=.001,Ua=.0018,Na=1e-4,aM=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646);async function cM(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d",{alpha:!1}),r=aM(4211),s=(D,L,N)=>{n.fillStyle=`rgb(${D*255|0},${L*255|0},${N*255|0})`},o=(D,L,N,I)=>{let k=Math.round(D*i),te=Math.round(L*i);n.fillRect(k,te,Math.max(1,Math.round((D+N)*i)-k),Math.max(1,Math.round((L+I)*i)-te))};s(.24,.5,0),n.fillRect(0,0,i,i);let a=.011;s(.62,.62,0),o(a,a,1-2*a,1-2*a),s(.2,.45,.35),o(a+.004,a+.004,1-2*a-.008,1-2*a-.008);for(let D=0;D<2;D++)for(let L=0;L<46;L++){let N=.036+(L+.5*D)*.0204,I=.019+D*.016,k=.0112;N>.953||(s(.86+.1*r(),.1,.05),o(N,I,k,k),o(N,1-I-k,k,k),o(I,N,k,k),o(1-I-k,N,k,k))}await e();let c=(D,L,N,I,k,te,B,se,Z=.6)=>{s(.16,B,se*.6),o(D,L,N,I);let we=N/k,He=I/te,Ye=Math.min(we,He)*.07;for(let V=0;V<te;V++)for(let q=0;q<k;q++){let de=Z*(.94+.12*r()),ne=D+q*we+Ye,me=L+V*He+Ye,z=we-2*Ye,fe=He-2*Ye;s(de,B,se),o(ne,me,z,fe),s(de*.55,B+.06,se),z>fe?o(ne+z*.485,me,z*.03,fe):o(ne,me+fe*.485,z,fe*.03),s(de*.8,B,se);for(let Ie=1;Ie<4;Ie++)z>fe?o(ne+z*Ie/4-4e-4,me,8e-4,fe):o(ne,me+fe*Ie/4-4e-4,z,8e-4)}},l=(D,L,N,I,k,te,B=.36)=>{s(B*.8,k,te),o(D,L,N,I);let se=Math.max(4,Math.round(I/.0032)),Z=I/se,we=[r()*9,r()*9,14+r()*16,10+r()*18];for(let He=0;He<se;He++)for(let Ye=D;Ye<D+N-8e-4;){let V=Math.min(D+N-Ye,.0014+r()*r()*.012),q=L+He*Z,de=.5+.5*Math.sin(Ye*we[2]*3+we[0])*Math.sin(q*we[3]*3+we[1]);s(B*(.5+.6*r()+.45*de),k+.12*(de-.5),te*(.7+.3*de)),o(Ye,q,V*.94,Z*.86),Ye+=V}},u=.056,h=.944,f=h-u;s(.13,.5,.3),o(u-.004,u-.004,f+.008,f+.008);for(let D of[u,h-.05])for(let L=0;L<8;L++){let N=u+L*f/8;l(D,N+.002,.03,f/8-.004,.72,.75,.5),c(D+(D<.5?.032:-0),N+.002,.016,f/8-.004,1,6,.3,.9,.7)}await e();let d=u+.058,m=h-.058,v=m-d,g=.232,p=(v-.018)/4;for(let D=0;D<4;D++){let L=d+D*(p+.006),N=u,I=(k,te,B,se,Z,...we)=>k(L+te*p,N+B*g,se*p,Z*g,...we);I(l,0,0,.44,.4,.42,.55,.42),I(l,.46,0,.54,.24,.56,.5,.38),I(c,.46,.26,.26,.3,2,5,.22,.85,.54),I(l,.74,.26,.26,.3,.38,.6,.4),I(c,0,.42,.44,.14,5,1,.26,.8,.52),I(c,0,.58,1,.42,7,5,.12,.95,.6),await e()}let y=u+g+.01,x=.118;c(d,y,v*.485,x,14,5,.05,1,.64),c(d+v*.515,y,v*.485,x,14,5,.05,1,.64),l(d+v*.488,y,v*.024,x,.6,.3,.5),await e();let b=y+x+.01,M=h-b,S=d+v*.56,E=(m-S-.006)/2,C=M/5;for(let D=0;D<5;D++)for(let L=0;L<2;L++){let N=S+L*(E+.006),I=b+D*C;l(N,I,E*.62,C-.005,.86,.4,.42),c(N+E*.64,I,E*.36,C-.005,3,6,.94,.75,.52)}await e();let w=v*.55/7;for(let D=0;D<3;D++)for(let L=0;L<7;L++)c(d+L*w,h-(D+1)*w,w*.95,w*.95,5,5,.17,.65,.53);await e();let _=(D,L,N,I,k)=>{if(!k||Math.max(N,I)<.05){let B=r(),se=.002;if(B<.36)c(D+se,L+se,N-2*se,I-2*se,Math.max(1,Math.round(N/.022)),Math.max(1,Math.round(I/.018)),r(),.6+.4*r(),.44+.16*r());else if(B<.92)l(D+se,L+se,N-2*se,I-2*se,r(),.3+.5*r(),.3+.16*r());else{s(.4,.6,.1),o(D+se,L+se,N-2*se,I-2*se),s(.66,.2,.1);for(let Z=0;Z<6;Z++)o(D+N*(.1+Z*.14),L+I*.15,N*.08,I*.7)}return}let te=.32+.36*r();N>I?(_(D,L,N*te,I,k-1),_(D+N*te,L,N*(1-te),I,k-1)):(_(D,L,N,I*te,k-1),_(D,L+I*te,N,I*(1-te),k-1))};_(d,b,v*.55,M-3*w-.004,5),await e(),n.globalAlpha=.16,s(.75,.25,.4);for(let D=0;D<34;D++)o(u+D*f/34,u,.0011,f);for(let D=0;D<34;D++)o(u,u+D*f/34,f,.0011);n.globalAlpha=1;let A=new hi(t);return A.wrapS=A.wrapT=Xn,A.anisotropy=8,A.generateMipmaps=!0,A.minFilter=mn,A}function lM(){let i=Fa(),{slab:e}=i,t=Ii/2,n=Kn/2;e(Ii,Ii,7e-4,[...qi(0,as-8e-5),...Ar(8e-5,as)],0,0,0,6);let r=.0021,s=as+62e-5,o=(u,h,f=8)=>{let d=[],m=t-u;for(let[v,g,p]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let y=0;y<=f;y++){let x=(p+y/f)*si;d.push([v*(m-h)+Math.cos(x)*h,g*(m-h)+Math.sin(x)*h,Math.cos(x),Math.sin(x)])}return d};i.band(o(22e-5,8e-4),o(r,4e-4),as,s,12e-5,1),e(Kn+.0012,Kn+.0012,7e-4,[0,.2,.4,.6,.8,1].map(u=>[6e-4*u,as+42e-5*u*u,.1+.7*u*u,.99-.38*u*u]),2,0,0,6),e(Kn,Kn,16e-5,[...qi(as,Ua-Na),[0,Ua-Na,.7071,.7071],[Na,Ua,.7071,.7071]],3,0,0,3);let a=(u,h,f,d,m)=>{let v=d*.24,g=d-2*v,p=as+m*.9,y=(x,b,M,S)=>e(f?m:b,f?b:m,5e-5,[...qi(as,S-5e-5),...Ar(5e-5,S)],M,u+(f?0:x),-(h+(f?x:0)),2);y(-(g+v)/2,v,5,p),y((g+v)/2,v,5,p),y(0,g,4,p-m*.05)},c=(n+95e-5+t-r)/2;for(let u of[-1,1])for(let h=0;h<11;h++){let f=(h-5)*.00128,d=h===0||h===5||h===10;Math.abs(h-5)!==3&&(a(u*c,f,!0,d?.00112:92e-5,d?6e-4:48e-5),a(f,u*c,!1,d?.00112:92e-5,d?6e-4:48e-5))}let l=i.done();return l.rotateX(si),l.translate(0,0,-Ua),l}var uM="attribute float aKind; varying vec3 vP, vL; centroid varying vec3 vN; centroid varying float vUp; varying float vKind; void main() { vL = position; vKind = aKind; vUp = normal.z; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",hM=`
${Tr}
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
  vec2 q = vL.xy, a = abs(q), wq = fwidth(q), g = q / ${Kn.toFixed(4)} + 0.5, gx = dFdx(g), gy = dFdy(g); float m = max(a.x, a.y), wm = fwidth(m);
  int kind = int(vKind + 0.5); vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float cosv = max(0.0, dot(n, v)), F = 0.045 + 0.955 * pow(1.0 - cosv, 5.0), up = step(0.7, vUp);
  // (one long soft light goes over all of it, from left to right)
  float band = (dot(q, vec2(0.88, 0.47)) / ${(Ii/2).toFixed(5)} - uSweep) / 0.38, shine = exp(-band * band);
  // the light that prints: a soft window, open for a quarter of the chip's height behind uFront, a little wider than the chip
  float on = max(1.0 - 0.6 * uPack, smoothstep(0.9, 1.0, uFront)), long_ = 0.25 + 0.10 * uFresh, side = 1.0 - smoothstep(0.60, 0.85, abs(g.x - 0.5));
  float aside = g.x - 0.5 - 0.18 * uTouch, by = (g.x - 0.5 - 0.5 * uTouch) / 0.32, ahead = uFront - 0.16 * aside * aside;   // (its middle a little ahead: a pool of light, not a bar)
  on *= side * (1.0 - 0.24 * abs(uTouch) + 0.34 * abs(uTouch) * exp(-by * by));   // (a little stronger where the finger is)
  float pool = smoothstep(-0.065, 0.045, ahead - g.y) * (1.0 - smoothstep(long_ - 0.17, long_ + 0.03, ahead - g.y));
  // frame, board and small parts: how much of their light they have (it comes out of the dark from the chip's upper end on, where
  // the light left it), and a breath of the light that prints on what lies beside the chip
  float pack = 1.0; vec3 beside = vec3(0.0);
  if (kind != 3 && uPack < 1.0) {
    pack = max(max(uPack * uPack, kind == 1 ? 0.012 : kind == 2 ? 0.27 : 0.0), smoothstep(0.0, 1.0, uPack * 2.2 - 1.2 * min(1.0, length(q - vec2(0.0, ${(Kn/2).toFixed(5)})) / ${(Ii*.85).toFixed(5)})));
    float off = m - ${(Kn/2).toFixed(5)};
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
    c *= smoothstep(0.0, max(0.00005, 1.6 * wm), ${(Kn/2-Na).toFixed(5)} - m);   // (its rim, soft: as a hard one it was a row of teeth)
    // its ground edge catches the lamps; under it the sawn side
    if (vUp < 0.95) c = vUp < 0.3 ? matt * vec3(0.012, 0.0125, 0.014)
      : (mirrored(vP, r, vec2(0.22)) * (0.03 + 0.15 * exp(-9.0 * (g.x - 0.60) * (g.x - 0.60))) + matt * 0.055 + on * pool * 0.16) * vec3(0.93, 0.97, 1.04) * mix(0.25, 1.0, smoothstep(0.4, 2.2, ${Na.toFixed(5)} / wm));
  } else if (kind == 0) {
    // dark lacquer; under it the tracks run straight out from the chip on every side
    float along = a.x > a.y ? q.y : q.x, w = (a.x > a.y ? wq.y : wq.x) / 0.00026, line = smoothstep(0.30 + w, 0.30 - w, abs(fract(along / 0.00026) - 0.5)) * (1.0 - smoothstep(0.5, 1.4, w)) * up;
    float close = smoothstep(${(Ii/2-.0021+2e-4).toFixed(5)}, ${(Ii/2-.0021-.0011).toFixed(5)}, m) * mix(0.55, 1.0, smoothstep(${(Kn/2).toFixed(5)}, ${(Kn/2+.0022).toFixed(5)}, m));   // (in the corners between the frame and the chip less light gets there)
    c = matt * mix(vec3(0.010, 0.022, 0.019), vec3(0.030, 0.048, 0.036), line) * mix(0.35, 1.0, close) + mirrored(vP, r, vec2(0.14)) * F * 0.55 * close + shine * up * close * mix(vec3(0.004, 0.0065, 0.0055), vec3(0.012, 0.017, 0.013), line);
    if (up < 0.5) { float s = smoothstep(0.25, 0.4, abs(fract((vL.z + ${Ua.toFixed(5)}) / 0.00025) - 0.5)); c = matt * mix(vec3(0.050, 0.046, 0.030), vec3(0.020, 0.024, 0.018), s) + mirrored(vP, r, vec2(0.3)) * F * 0.4; }
  } else if (kind == 1) {
    // satin nickel, drawn along each bar
    vec2 g = a.x > a.y ? q.yx : q; float w = a.x > a.y ? wq.x : wq.y;
    // (each only as long as it is coarser than a point of the picture)
    float brush = (noise(vec2(g.x * 520.0, g.y * 26000.0)) - 0.5) * smoothstep(1.7, 0.7, w * 26000.0) + 0.6 * (noise(vec2(g.x * 260.0, g.y * 9000.0)) - 0.5) * smoothstep(1.7, 0.7, w * 9000.0) + 0.35 * (noise(vec2(g.x * 160.0, g.y * 3200.0)) - 0.5) * smoothstep(1.7, 0.7, w * 3200.0);
    vec3 k = normalize(n + (a.x > a.y ? vec3(brush, 0.0, 0.0) : vec3(0.0, brush, 0.0)) * 0.07 * up);
    c = (mirrored(vP, reflect(-v, k), vec2(0.30)) * vec3(0.50, 0.488, 0.47) * (0.92 + 0.16 * brush) + matt * vec3(0.052, 0.051, 0.050) * (1.0 + 0.25 * brush)) * 0.50
      + shine * vec3(0.60, 0.585, 0.56) * (0.85 + 0.35 * brush);
    c *= mix(0.10, 1.0, smoothstep(0.6, 0.98, n.z));   // (its bevel is finer than a point of the picture)
  } else if (kind == 2) c = matt * vec3(0.014, 0.0145, 0.016) + mirrored(vP, r, vec2(0.20)) * F * 0.7 * smoothstep(${(Kn/2+2e-4).toFixed(5)}, ${(Kn/2-8e-4).toFixed(5)}, min(a.x, a.y));   // (none in its round corners: there it was a speck)
  else if (kind == 4) c = matt * vec3(0.30, 0.215, 0.145) + mirrored(vP, r, vec2(0.20)) * F * 0.6;
  else c = mirrored(vP, r, vec2(0.22)) * vec3(0.66, 0.66, 0.64) + matt * 0.13;
  c = c * pack + beside;
  if (kind == 1 || kind == 5) c *= uFrame;   // (small, in the headset, its frame would outshine its face)
  c *= uLit; c /= 1.0 + 0.30 * max(c.r, max(c.g, c.b));
  // (alpha 0: a point of the printed face, whose lines are finer than what js/now/post.js can smooth)
  gl_FragColor = vec4(c, kind == 3 && vUp > 0.95 ? smoothstep(${(Kn/2-8e-4).toFixed(5)}, ${(Kn/2-4e-4).toFixed(5)}, m) : 1.0);
}`,rg=[[[-.62,.8,.8],.85,1,3.2],[[.62,-.05,.9],.62,1.3,1.9],[[.15,1.15,.3],1.6,.35,2.2]];async function sg({studio:i,coarse:e,pause:t}){let n=await cM(e?Math.max(screen.width,screen.height)>1e3?1536:1024:2048,t);n.wrapS=n.wrapT=ki;let r={...i.U,tChip:{value:n},uLit:{value:1},uFrame:{value:1},uSweep:{value:-2},uFront:{value:2},uFresh:{value:0},uPack:{value:1},uTouch:{value:0}},s=new Ge(lM(),new Rt({uniforms:r,vertexShader:uM,fragmentShader:hM}));return s.frustumCulled=!1,{mesh:s,U:r,lean:(a,c)=>s.rotation.set(-.03*c,.045*a,0)}}var fM=170;function og({mesh:i,tint:e,camera:t,W:n,H:r,along:s,count:o}){let a=i.geometry,c=a.attributes.position,l=a.attributes.normal,u=a.index.array,h=c.count,f=i.matrixWorld,d=new F,m=new Float32Array(h),v=new Float32Array(h),g=new Float32Array(h),p=new Float32Array(h),y=new Float32Array(h*3),x=1e9,b=-1e9,M=1e9,S=-1e9,E=t.matrixWorldInverse.elements,C=t.projectionMatrix.elements;for(let q=0;q<h;q++){d.fromBufferAttribute(c,q).applyMatrix4(f),p[q]=d.dot(s);let de=-(E[2]*d.x+E[6]*d.y+E[10]*d.z+E[14]),ne=E[0]*d.x+E[4]*d.y+E[8]*d.z+E[12],me=E[1]*d.x+E[5]*d.y+E[9]*d.z+E[13];g[q]=1/de,m[q]=((C[0]*ne-C[8]*de)/de+1)/2*n,v[q]=(1-(C[5]*me-C[9]*de)/de)/2*r,m[q]<x&&(x=m[q]),m[q]>b&&(b=m[q]),v[q]<M&&(M=v[q]),v[q]>S&&(S=v[q]),d.fromBufferAttribute(l,q).transformDirection(f),y[q*3]=d.x,y[q*3+1]=d.y,y[q*3+2]=d.z}let w=Math.max(b-x,S-M)/fM,_=Math.ceil((b-x)/w)+2,A=Math.ceil((S-M)/w)+2,D=new Float32Array(_*A),L=new Float32Array(_*A),N=new Float32Array(_*A),I=new Float32Array(_*A*3),k=q=>(m[q]-x)/w+.5,te=q=>(v[q]-M)/w+.5;for(let q=0;q<u.length;q+=3){let de=u[q],ne=u[q+1],me=u[q+2],z=k(de),fe=te(de),Ie=k(ne)-z,$=te(ne)-fe,xe=k(me)-z,U=te(me)-fe,ke=Ie*U-$*xe;if(ke>=0)continue;let Le=Math.max(0,Math.ceil(z+Math.min(0,Ie,xe)-.5)),le=Math.min(_-1,Math.floor(z+Math.max(0,Ie,xe)-.5)),ae=Math.max(0,Math.ceil(fe+Math.min(0,$,U)-.5)),ye=Math.min(A-1,Math.floor(fe+Math.max(0,$,U)-.5));for(let Se=ae;Se<=ye;Se++)for(let P=Le;P<=le;P++){let T=P+.5-z,ee=Se+.5-fe,pe=(T*U-ee*xe)/ke,be=(Ie*ee-$*T)/ke,ue=1-pe-be;if(pe<0||be<0||ue<0)continue;let nt=ue*g[de]+pe*g[ne]+be*g[me],ze=Se*_+P;if(!(nt<=D[ze])){D[ze]=nt,L[ze]=e?ue*e[de]+pe*e[ne]+be*e[me]:1,N[ze]=ue*p[de]+pe*p[ne]+be*p[me];for(let Ve=0;Ve<3;Ve++)I[ze*3+Ve]=ue*y[de*3+Ve]+pe*y[ne*3+Ve]+be*y[me*3+Ve]}}}let B=new Float32Array(_*A),se=0;for(let q=1;q<A-1;q++)for(let de=1;de<_-1;de++){let ne=q*_+de;if(!D[ne])continue;let me=0;for(let z of[ne-1,ne+1,ne-_,ne+_])D[z]<D[ne]*.965?me=Math.max(me,1):D[z]<D[ne]*1.035&&(me=Math.max(me,.9*Math.min(1,Math.abs(L[ne]-L[z])*2),1-1.15*(I[ne*3]*I[z*3]+I[ne*3+1]*I[z*3+1]+I[ne*3+2]*I[z*3+2])));se+=B[ne]=(.1+.9*L[ne])*(1+5*me)}let Z=[],we=7,He=()=>(we=we*16807%2147483647)/2147483647;for(let q=1;q<A-1;q++)for(let de=1;de<_-1;de++){let ne=q&1?1:-1,me=ne>0?de:_-1-de,z=q*_+me,fe=B[z]*o/se;if(!D[z])continue;let Ie=fe>.5+.35*(He()-.5),$=(fe-(Ie?1:0))*se/o;Ie&&Z.push([x+(me-.5+He())*w,M+(q-.5+He())*w,N[z]]);for(let[xe,U]of[[z+ne,7],[z+_-ne,3],[z+_,5],[z+_+ne,1]])D[xe]&&(B[xe]+=$*U/16)}Z.sort((q,de)=>q[2]-de[2]);let Ye=new Float32Array(Z.length*2),V=new Float32Array(Z.length);return Z.forEach((q,de)=>{Ye[de*2]=q[0],Ye[de*2+1]=q[1],V[de]=q[2]}),{at:Ye,when:V}}var Rr=(i,e,t)=>new F(i,e,t),dM=i=>Math.min(1,Math.max(0,i)),pM=(i,e,t)=>i+(e-i)*t,ag=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646),cg=.075,mM=[[-.0316,.12389,-.036],[1e-4,.12592,0],[.0317,.1239,.036]],gM=-.0229,vM=.31,cs=.069,Ns=.0372,rd=[0,.0085],xM=[[-.0245,.0085],[.0245,.0085]],ko=[[-.047,.007,.0185,.0235],[.047,.007,.0185,.0235]],lg=[-.032,0,.032];async function bM(i,e){let t=Math.round(i*Ns/cs),n=document.createElement("canvas");n.width=i,n.height=t;let r=n.getContext("2d",{alpha:!1}),s=ag(90211),o=i/(2*cs),a=m=>(m+cs)*o,c=m=>(Ns-m)*o,l=(m,v)=>{r.fillStyle=r.strokeStyle=`rgb(${m*255|0},${v*255|0},0)`};l(0,.3),r.fillRect(0,0,i,t);for(let m=0;m<26;m++){l(0,.36+.12*s());let v=.006+s()*.024,g=.004+s()*.014;r.fillRect(a((s()-.5)*2*cs),c((s()-.5)*2*Ns),v*o,g*o)}await e();let u=(m,v,g,p,y,x,b=!1,M=.34)=>{l(M,.62),r.lineWidth=Math.max(1,x*.46*o),r.lineJoin="round";for(let S=0;S<y;S++){let E=(S-(y-1)/2)*x,C=[m,v],w=[g,p];b&&(C=[v,m],w=[p,g]);let _=w[0]-C[0],A=w[1]-C[1],D=Math.abs(A),L=Math.sign(_)||1,N=Math.sign(A)||1,I=(Math.abs(_)-D)/2;if(I<0)continue;let k=-L*N*E*.4142,te=[[C[0],C[1]+E],[C[0]+L*I+k,C[1]+E],[C[0]+L*(I+D)+k,w[1]+E],[w[0],w[1]+E]];r.beginPath(),te.forEach(([B,se],Z)=>{let[we,He]=b?[se,B]:[B,se];Z?r.lineTo(a(we),c(He)):r.moveTo(a(we),c(He))}),r.stroke();for(let[B,se]of[te[0],te[3]]){let[Z,we]=b?[se,B]:[B,se];l(.95,.5),r.beginPath(),r.arc(a(Z),c(we),Math.max(1.2,x*.42*o),0,Pi),r.fill(),l(M,.62)}}},h=Ii/2;for(let m of[-1,1])u(m*(h-.001),.0125,m*.056,.0215,16,36e-5),u(m*(h-.001),.003,m*.06,-.0065,18,36e-5),u(m*(h-.001),.0085,m*.0185,.0085,26,4e-4),u(m*.004,rd[1]-h,m*.029,-.0135,14,36e-5,!1),u(m*.018,.018,m*.033,.0305,12,36e-5),u(-.005,m*.0075,-.013,m*.031,11,36e-5,!0),u(m*.034,-.0225,m*.056,-.0135,10,36e-5),u(m*.009,-.0235,m*.024,-.0225,9,36e-5),u(m*.046,-.006,m*.062,-.002,9,36e-5),await e();u(.0205,.006,.03,0,13,36e-5,!0),u(-.005,.0045,-.017,.001,13,36e-5,!0);for(let m=0;m<i*.42;m++){let v=(s()-.5)*2*cs,g=(s()-.5)*2*Ns,p=1e-4+s()*12e-5;l(.75,.5),r.beginPath(),r.arc(a(v),c(g),Math.max(.9,p*o),0,Pi),r.fill(),l(0,.2),r.beginPath(),r.arc(a(v),c(g),Math.max(.4,p*.45*o),0,Pi),r.fill()}await e();let f=(m,v,g,p,y,x,b=.6)=>{l(1,.5);for(let M=0;M<x;M++)for(let S=0;S<y;S++)r.fillRect(a(m+(S+(1-b)/2)*g/y),c(v-(M+(1-b)/2)*p/x),Math.max(1,g/y*b*o),Math.max(1,p/x*b*o))};for(let m of[-1,1])f(m*.015-.004,.0335,.008,.0016,14,1),f(m*.061-.0012,.001,.0024,.01,1,12),f(m*.047-.0035,-.0115,.007,.003,8,3),f(m*.0165-.003,-.0065,.006,.004,6,4);r.lineWidth=9e-4*o,l(1,.5);for(let[m,v,g,p]of ko)r.strokeRect(a(m-g/2-4e-4),c(v+p/2+4e-4),(g+8e-4)*o,(p+8e-4)*o);for(let m of lg)r.beginPath(),r.arc(a(m),c(-.0168),.0074*o,Math.PI,Pi),r.arc(a(m),c(-.0276),.0074*o,0,Math.PI),r.closePath(),r.stroke();let d=new hi(n);return d.anisotropy=8,d}function yM(){let i=Fa(),{lathe:e,slab:t,pull:n,ribbon:r}=i,s=ag(5113),o=(u,h,f,d,m,v,g=3e-4,p=12e-5,y=3)=>t(f,d,g,[...qi(0,m-p),...Ar(p,m)],v,u,-h,y),a=[];for(let u=0;u<120;u++){let h=u/120*Pi,f=Math.cos(h),d=Math.sin(h),m=2/2.7,v=Math.sign(f)*Math.abs(f)**m*cs,g=Math.sign(d)*Math.abs(d)**m*Ns,p=Math.sign(f)*Math.abs(f)**(2-m)/cs,y=Math.sign(d)*Math.abs(d)**(2-m)/Ns,x=Math.hypot(p,y)||1;a.push([v,g,p/x,y/x])}n(a,[...qi(-.0012,-1e-4),[1e-4,0,.6,.8]],0);for(let[u,h]of xM)o(u,h,.0125,.015,.0011,1,2e-4);for(let[u,h,f,d]of ko)o(u,h,f,d,.0022,2,.0012,5e-4,6);for(let[u,h,f,d]of[[-.033,.0275,.013,.0075],[.033,.0275,.013,.0075],[-.047,-.013,.0095,.007],[.047,-.013,.0095,.007],[0,.03,.01,.0055],[-.016,-.013,.006,.006],[.016,-.013,.006,.006]])o(u,h,f,d,9e-4,1,2e-4);for(let u=0;u<6;u++)o(-.01+u*.004,-.0083,.0031,.0031,.0017,6,5e-4,3e-4);for(let u of[-1,1]){o(u*.015,.0333,.011,.003,.0012,6,4e-4);for(let f=0;f<16;f++)for(let d of[.0327,.0339])o(u*.015-.0046+f*613e-6,d,3e-4,7e-4,.00145,3,5e-5,5e-5,1);o(u*.06,-.004,.0036,.012,.0013,6,4e-4);let h=[];for(let f=0;f<=14;f++){let d=f/14*si*1.15;h.push([u*(.0605+Math.sin(d)*.0085),.002-(1-Math.cos(d))*.0085])}h.push([u*.0705,-.023]),r([[u*.0585,.002],...h],-.001+2e-4,.0088,8)}for(let u of lg){t(.014,.0248,.007,[...qi(0,.0026),...Ar(6e-4,.0032)],6,u,.0222,10);for(let h of[-.0165,-.0279])e([...Da([.0052,.003],[.0052,.006]),...No(.0047,.006,5e-4,0,si,4),...Da([.0047,.0065],[.0036,.0065]),...Da([.0036,.0065],[.0032,.0056])],2,u,-h,40),e(No(0,.0056-.006,.0068,.49*Math.PI,Math.PI/2,1).concat(Da([.0034,.0057],[0,.0062])),5,u,-h,32)}let c=(u,h,f,d=.001,m=55e-5)=>{let v=d*.24,g=d-2*v,p=m*.95,y=(x,b,M,S)=>o(u+(f?0:x),h+(f?x:0),f?m:b,f?b:m,S,M,6e-5,5e-5,1);y(-(g+v)/2,v,7,p),y((g+v)/2,v,7,p),y(0,g,4,p*.94)};for(let[u,h,f,d]of[[-.036,.019,4,2],[.033,.019,4,2],[-.0225,-.005,5,2],[.018,-.005,5,2],[-.0345,.001,2,6],[.033,.001,2,6],[-.057,.0215,3,3],[.054,.0215,3,3],[-.0185,-.0275,3,5],[.014,-.0275,3,5],[-.048,-.023,5,3],[.043,-.023,5,3],[-.0075,.0255,7,1],[-.027,-.011,4,2],[.022,-.011,4,2]])for(let m=0;m<d;m++)for(let v=0;v<f;v++)s()>.14&&c(u+v*.0016,h-m*.0012,s()>.86);let l=i.done();return l.rotateX(si),l}var ug=`
vec3 camera(vec3 p, vec3 v, vec2 q) {
  float d = length(q); vec3 m = normalize(vec3(q * 0.62, 1.0)), k = normalize(vec3(-q * 0.80, 1.0));
  vec3 c = mirrored(p, reflect(-v, m), vec2(0.05)) * vec3(0.17, 0.10, 0.24) + mirrored(p, reflect(-v, k), vec2(0.12)) * vec3(0.030, 0.055, 0.040);
  c *= smoothstep(1.02, 0.90, d); c += vec3(0.010, 0.008, 0.014) * smoothstep(0.35, 0.95, d);
  return c * (1.0 - 0.75 * smoothstep(0.50, 0.46, d) * smoothstep(0.38, 0.42, d));
}`,_M="attribute float aKind; varying vec3 vP, vN, vL; varying float vKind; void main() { vL = position; vKind = aKind; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",wM=`
${Tr}
${ug}
uniform sampler2D tBoard; uniform float uLit; varying vec3 vP, vN, vL; varying float vKind;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 r = reflect(-v, n), c, matt = vec3(0.0); int kind = int(vKind + 0.5);
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i]; matt += room(n) * 2.0;
  float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0), low = smoothstep(0.0, 0.0012, vL.z), up = step(0.7, n.z);
  if (kind == 0) {
    // lacquer over copper; where the lacquer is left out, gold
    vec3 t = texture2D(tBoard, vec2(vL.x / ${(2*cs).toFixed(4)} + 0.5, vL.y / ${(2*Ns).toFixed(4)} + 0.5)).rgb; float bare = smoothstep(0.55, 0.85, t.r) * up;
    c = matt * mix(vec3(0.026, 0.030, 0.033) * (0.3 + 1.6 * t.g), vec3(0.44, 0.25, 0.090), smoothstep(0.1, 0.4, t.r) * 0.62) + mirrored(vP, r, vec2(0.10)) * F * 0.7;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.75 + matt * vec3(0.34, 0.20, 0.07), bare);
  } else if (kind == 1) c = matt * vec3(0.022, 0.0225, 0.024) + mirrored(vP, r, vec2(0.34)) * (F * 0.7 + 0.012);
  else if (kind == 2) {
    // (the shields: drawn from sheet, with a step near the edge and a few rows of holes)
    vec2 q = vec2(abs(vL.x) - ${ko[1][0].toFixed(4)}, vL.y - ${ko[1][1].toFixed(4)}), g = abs(q) - vec2(${(ko[1][2]/2).toFixed(5)}, ${(ko[1][3]/2).toFixed(5)}), h = q / 0.0029; float e = max(g.x, g.y), px = fwidth(e), tin = step(e, 0.0) * step(0.0018, vL.z) * up, hole = 0.0;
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
}`,sd=`float clears(float s) { return smoothstep(0.0, ${cg.toFixed(3)}, s); }`,hg=`
uniform vec4 uFlag; uniform vec3 uAhead; uniform float uEdge;
vec3 comes(vec3 p) { return smoothstep(vec3(-uEdge), vec3(uEdge), uFlag.w + uAhead - dot(p, uFlag.xyz)); }
vec3 shines(vec3 p, vec3 r, vec2 rough, vec3 on) { return lamp(0, p, r, rough) * on.x + lamp(1, p, r, rough) * on.y + lamp(2, p, r, rough) * on.z + room(r) * on.y; }`,MM=`
${Tr}
${ug}
${hg}
uniform float uScan, uBoxes; uniform vec3 uScanAx; varying vec3 vP, vN, vL, vE;
${sd}
void main() {
  float s = dot(vP, uScanAx) - uScan; if (s <= 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), r = reflect(-v, n); float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec2 q = vL.xy - vE.xy / vE.z * 0.0022; q.y = abs(q.y) - 0.0057; q /= 0.0044; float d = length(q);
  vec3 c = vec3(0.0025) + uBoxes * (d < 0.80 ? camera(vP, v, q / 0.80) * 1.3
    : (mirrored(vP, reflect(-v, normalize(vec3(q / d * (d < 0.92 ? -0.5 : 0.45), 1.0))), vec2(0.35)) * 0.045 + 0.004) * smoothstep(1.03, 0.99, d));
  vec3 on = comes(vP); c = c * on.y + shines(vP, r, vec2(0.015 + min(0.6, length(fwidth(n)))), on) * F * 1.4 * uBoxes;
  gl_FragColor = vec4(c, clears(s));
}`,EM=`
${Tr}
uniform float uScan, uClear; uniform vec3 uScanAx; varying vec3 vP, vN;
${sd}
void main() {
  float k = 1.0 - clears(dot(vP, uScanAx) - uScan); if (k <= 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float e = 1.0 - max(0.0, dot(n, v)), F = 0.035 + 0.965 * e * e * e * e * e;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.10)) * F * 0.55 + vec3(0.92, 0.95, 1.0) * 0.085 * e * e * e;
  gl_FragColor = vec4(c * uClear * k, 1.0);
}`;async function fg({quest:i,renderer:e,pause:t,coarse:n,studio:r,chip:s}){let o=new At,a={uFlag:{value:new Et(1,0,0,9)},uAhead:{value:Rr(0,0,0)},uEdge:{value:1},uScan:{value:-1},uScanAx:{value:Rr(1,.16,.06).normalize()},uClear:{value:1},uBoxes:{value:0},uLit:{value:1}},c=Ml(i);await t();let l=await new Promise((le,ae)=>new is().parse(c,"",ye=>le(ye.scene),ae));await t(),l.updateMatrixWorld(!0);let u=[];l.traverse(le=>{le.isMesh&&u.push(le)});let h=new _n().setFromObject(l),f=h.getCenter(Rr(0,0,0)),d=Rr(0,0,0);l.position.sub(f),l.updateMatrixWorld(!0),h.translate(f.clone().negate());let m=h.getSize(Rr(0,0,0)),v=-1e9,g=new _n,p=(le,ae)=>{for(let ye of u){let Se=ye.geometry.attributes.position;for(let P=0;P<Se.count;P+=le)ae(d.fromBufferAttribute(Se,P).applyMatrix4(ye.matrixWorld))}};p(7,le=>{v=Math.max(v,le.z)}),p(3,le=>{le.z>v-.03&&le.y<.012&&Math.abs(le.x)<.0835&&g.expandByPoint(le)});let y=g.getCenter(Rr(0,0,0));await t();let x=new Rt({uniforms:{...r.U,...a},vertexShader:"varying vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:EM,transparent:!0,depthWrite:!1,blending:Nn,side:n?qn:Dt}),b=new At;for(let le of u){let ae=new Ge(le.geometry,x);le.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.renderOrder=5,b.add(ae)}o.add(b),await t(!0);let M=So(e,new Uo,.04),S=await M.first();await t();let E=new Set;for(let le of u){let ae=le.material;E.has(ae)||(E.add(ae),ae.transparent=!0,ae.envMap=S,ae.envMapIntensity=0,ae.roughness!==void 0&&(ae.roughness=Math.max(ae.roughness,.42)),ae.onBeforeCompile=ye=>{Object.assign(ye.uniforms,r.U,a),ye.vertexShader=ye.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),ye.fragmentShader=ye.fragmentShader.replace("void main() {",`${Tr}${hg}
        uniform float uScan, uBoxes; uniform vec3 uScanAx; varying vec3 vScW;
        ${sd}
        void main() {
          float scS = dot(vScW, uScanAx) - uScan; if (scS <= 0.0) discard;`).replace("#include <opaque_fragment>",`vec3 scN = inverseTransformDirection(normal, viewMatrix), scV = normalize(cameraPosition - vScW), scF = material.specularColor + (1.0 - material.specularColor) * pow(1.0 - max(0.0, dot(scN, scV)), 5.0) * 0.6;
          // the studio's three soft boxes, as they fall on it and as it mirrors them
          vec3 scOn = comes(vScW), scL = shines(vScW, reflect(-scV, scN), vec2(material.roughness * material.roughness * 0.9 + 0.04), scOn) * scF;
          for (int i = 0; i < 3; i++) scL += material.diffuseColor * lE[i] * falls(i, vScW, scN) * scOn[i];
          outgoingLight = outgoingLight * scOn.y + scL * uBoxes;
          diffuseColor.a = clears(scS);
          #include <opaque_fragment>`)},ae.customProgramCacheKey=()=>"now-headset")}o.add(l);let C=new Gt({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});C.onBeforeCompile=le=>{Object.assign(le.uniforms,a),le.vertexShader=le.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),le.fragmentShader=le.fragmentShader.replace("void main() {",`uniform float uScan; uniform vec3 uScanAx; varying vec3 vScW;
void main() {
  if (dot(vScW, uScanAx) - uScan <= 0.0) discard;`)};let w=new At;o.add(w);for(let le of u){le.renderOrder=2;let ae=new Ge(le.geometry,C);le.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.renderOrder=1,w.add(ae)}let _=Fa();_.slab(.0139,.0287,.00694,[...qi(-.001,2e-4),...Ar(3e-4,5e-4)],0,0,0,18);let A=_.done();A.rotateX(si);let D=new Rt({uniforms:{...r.U,...a},fragmentShader:MM,transparent:!0,vertexShader:"varying vec3 vP, vN, vL, vE; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; vE = transpose(mat3(modelMatrix)) * (cameraPosition - vP); gl_Position = projectionMatrix * viewMatrix * w; }"}),L=new At;o.add(L);for(let[le,ae,ye]of mM){let Se=new Ge(A,D);Se.position.set(y.x+le,y.y+gM,ae),Se.rotation.set(vM,ye,0,"YXZ"),Se.renderOrder=3,L.add(Se)}let N=new At,I=[];o.add(N),((le,ae)=>{I.push([le,ae]),N.add(le)})(new Kr(15330802,1710099,1),.035);let te=new At;te.position.set(y.x,y.y,v-.0225),o.add(te);let B=await bM(n?2048:3072,t);await t();let se=new Rt({uniforms:{...r.U,tBoard:{value:B},uLit:a.uLit},vertexShader:_M,fragmentShader:wM,side:Dt}),Z=new Ge(yM(),se);Z.frustumCulled=!1,te.add(Z);let we=Rr(y.x+rd[0],y.y+rd[1],te.position.z+.0018);s.mesh.position.copy(we),o.add(s.mesh),await t();let He=Rr(1,0,0),Ye={from:-.11,to:.11},V=[.045,0,.035],q=.026;a.uAhead.value.set(...V),a.uEdge.value=q;let de=()=>Ye.from-V[0]-q,ne=()=>Ye.to+q;function me(le){a.uFlag.value.set(He.x,He.y,He.z,le>=1?9:pM(de(),ne(),le))}let z=null;function fe(){let{geometry:le,material:{map:ae}}=u[0],ye=le.attributes.uv,Se=256,P=document.createElement("canvas");P.width=P.height=Se;let T=P.getContext("2d",{willReadFrequently:!0});T.drawImage(ae.image,0,0,Se,Se);let ee=T.getImageData(0,0,Se,Se).data,pe=ue=>Math.min(Se-1,Math.floor((ue-Math.floor(ue))*Se)),be=new Float32Array(ye.count);for(let ue=0;ue<ye.count;ue++){let nt=(pe(ae.flipY?1-ye.getY(ue):ye.getY(ue))*Se+pe(ye.getX(ue)))*4;be[ue]=Math.min(1,(ee[nt]+ee[nt+1]+ee[nt+2])/690)}return be}function Ie(le,ae,ye){He.setFromMatrixColumn(le.matrixWorld,0).multiplyScalar(ae<ye?.3:1).addScaledVector(Rr(0,-1,0),ae<ye?1:.16).normalize();try{z||(z=fe())}catch{}let{at:Se,when:P}=og({mesh:u[0],tint:z,camera:le,W:ae,H:ye,along:He,count:ae<ye&&ae<600?1400:2e3});if(!P.length)return null;Ye.from=P[0],Ye.to=P[P.length-1];for(let T=0;T<P.length;T++)P[T]=dM((P[T]-de())/(ne()-de()));return{at:Se,when:P}}let $=-m.x*.62-cg,xe=m.x*.62;function U(le,ae,ye,Se,P=1){a.uScan.value=le<=0?-1:$+(xe-$)*le,a.uClear.value=ae,a.uBoxes.value=1,a.uLit.value=ye,s.U.uLit.value=Se,s.U.uFrame.value=P,l.visible=L.visible=le<1,w.visible=le>0&&le<1,b.visible=le>0&&ae>.002,te.visible=le>0&&ye>.002,s.mesh.visible=le>0;for(let[T,ee]of I)T.intensity=ee;for(let T of E)T.envMapIntensity=.12,T.depthWrite=!w.visible}function ke(){l.visible=L.visible=w.visible=b.visible=te.visible=s.mesh.visible=!0}function Le(){let le=M.now();for(let ae of E)ae.envMap=le}return{shine:M,relight:Le,board:B,group:o,update:U,light:me,points:Ie,showAll:ke,U:a,SOCW:we,q3:l,panes:L}}function od(i,e){let t=i.length,n=[],r=[],s=new Array(t).fill(0);for(let o=0;o<t-1;o++)n[o]=i[o+1]-i[o],r[o]=(e[o+1]-e[o])/n[o];for(let o=1;o<t-1;o++)if(r[o-1]*r[o]>0){let a=2*n[o]+n[o-1],c=n[o]+2*n[o-1];s[o]=(a+c)/(a/r[o-1]+c/r[o])}return o=>{if(o<=i[0])return e[0];if(o>=i[t-1])return e[t-1];let a=0;for(;o>i[a+1];)a++;let c=(o-i[a])/n[a],l=c*c,u=l*c;return(2*u-3*l+1)*e[a]+(u-2*l+c)*n[a]*s[a]+(-2*u+3*l)*e[a+1]+(u-l)*n[a]*s[a+1]}}var Zn=(i,e,t)=>new F(i,e,t),ls=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),mg=(i,e,t)=>ls((i-e)/(t-e)),ud=i=>i*i*(3-2*i),Xi=(i,e,t)=>i+(e-i)*t,gi=(i,e,t)=>ud(mg(i,e,t)),fn=[.0366,-.0386],Hn=.0745,ad=.112,us=.075,gg=.04,dg=.01826,Oo=-.125,pg=.35,vg=.62,cd=[25.88,.051,.285,-.733,-.715,.22,.345,-.046,-.491,-.013,.061],ld=.02588,SM=.9,TM=(i,e)=>{let t=e>0?i:Math.PI-i,n=cd[0];for(let r=1;r<6;r++)n+=cd[2*r-1]*Math.cos(r*t)+cd[2*r]*Math.sin(r*t);return n/1e3};function AM(i,e,t){let n=new Map,r=new Uint32Array(i.count),s=[],o=[];for(let c=0;c<i.count;c++){let l=i.getX(c),u=i.getY(c),h=i.getZ(c),f=`${Math.round(l/t)},${Math.round(u/t)},${Math.round(h/t)}`,d=n.get(f);d===void 0&&(d=s.length/3,n.set(f,d),s.push(l,u,h)),r[c]=d}let a=new Set;for(let c=0;c<e.count;c+=3){let l=r[e.getX(c)],u=r[e.getX(c+1)],h=r[e.getX(c+2)];if(l===u||u===h||l===h)continue;let f=[l,u,h].sort((d,m)=>d-m).join();a.has(f)||(a.add(f),o.push(l,u,h))}return[s,o]}var ka=`
${Tr}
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
}`,RM="uniform mat4 uOwn; centroid varying vec3 vP, vN, vL; centroid varying vec2 vUv2; void main() { vUv2 = uv; vL = (uOwn * vec4(position, 1.0)).xyz; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",CM=`
${ka}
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
}`,PM="attribute float aKind; attribute vec2 aOff; varying vec3 vP, vN; varying vec2 vO; varying float vK; void main() { vK = aKind; vO = aOff; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",IM=`
${ka}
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
}`,LM="attribute vec3 aAt; attribute float aSide; varying vec3 vP, vL, vN, vAt; varying float vSide; void main() { vL = position; vAt = aAt; vSide = aSide; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",DM=`
${ka}
uniform sampler2D tPicture; uniform vec3 uCam; uniform vec2 uMid; uniform float uLive, uSoft, uNear, uBend, uRim, uZoom, uOther; varying vec3 vP, vL, vN, vAt; varying float vSide;
void main() {
  vec3 d = normalize(vL - uCam), v = normalize(cameraPosition - vP), n = normalize(vN);
  float rim = 1.0 - smoothstep(1.0 - uSoft, 1.0, vAt.z), aside = smoothstep(0.50, 0.90, d.z);
  vec2 hit = vL.xy + d.xy * (${(Hn+us).toFixed(4)} - vL.z) / max(0.08, d.z) - vec2(vSide * ${fn[0]}, ${fn[1]});
  // (in each lens the picture goes along with whoever looks, so that it always stands whole in its middle; and the lens makes it larger)
  vec3 to = vec3(vSide * ${fn[0]}, ${fn[1]}, ${Hn}) - uCam; hit -= to.xy * ${us.toFixed(4)} / max(0.02, to.z) * (vSide < 0.0 ? uMid.x : uMid.y);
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
}`,FM=`
attribute vec4 aRay; attribute vec3 aAdd; uniform float uTable, uCount; varying vec3 vAdd;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float h = p.y - uTable, w = 1.0; vec2 at = p.xz; vAdd = aAdd; vec4 ray = aRay;
  if (ray.w > 1.5) ray = vec4((modelMatrix * vec4(ray.xyz, 1.0)).xyz, 1.0);
  if (ray.w > 0.5) { float H = ray.y - uTable; w = H - h; at = ray.xz * w + (p.xz - ray.xz) * H; }
  else at -= ray.xz * h / ray.y;
  gl_Position = vec4(at / ${vg.toFixed(3)}, (0.9 - 1.8 * (float(gl_InstanceID) + 0.5) / uCount) * w, w);
}`,UM="varying vec3 vAdd; void main() { gl_FragColor = vec4(vAdd, 1.0); }",NM=`
${ka}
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
}`,kM=`
${ka}
varying vec3 vD; void main() { gl_FragColor = vec4(around(normalize(vD)), 1.0); }`;function OM(i=256){let e=new Uint8Array(i*i*4),t=(a,c)=>{let l=c,u=new Float32Array(a*a);for(let h=0;h<u.length;h++)l=l*16807%2147483647,u[h]=l/2147483647;return u},n=[[4,5],[8,7],[16,11],[32,13],[64,17],[128,19]].map(([a,c])=>[a,t(a,c*7919),t(a,c*104729)]),r=(a,c,l,u)=>{let h=l/i*c,f=u/i*c,d=Math.floor(h),m=Math.floor(f),v=ud(h-d),g=ud(f-m),p=(d+1)%c,y=(m+1)%c;return Xi(Xi(a[m*c+d],a[m*c+p],v),Xi(a[y*c+d],a[y*c+p],v),g)},s=(a,c,l,u)=>{let h=0,f=0;return n.forEach((d,m)=>{l[m]&&(h+=r(d[u],d[0],a,c)*l[m],f+=l[m])}),ls((h/f-.5)*1.7+.5)*255};for(let a=0;a<i;a++)for(let c=0;c<i;c++){let l=(a*i+c)*4;e[l]=s(c,a,[1,.6,.35,.15,0,0],1),e[l+1]=s(c,a,[0,.4,.7,1,.8,.5],1),e[l+2]=s(c,a,[0,0,.3,.6,1,1],2),e[l+3]=s(c,a,[0,0,0,.5,1,.8],1)}let o=new $i(e,i,i);return o.wrapS=o.wrapT=Xn,o.magFilter=vn,o.minFilter=mn,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}async function xg({xr:i,renderer:e,pause:t,coarse:n,studio:r,through:s}){let o=new cn,a=new Zt(34,1,.004,12),c=new At;o.add(c),c.matrixAutoUpdate=!1;let l={...r.U,uEyeA:{value:Zn(0,0,0)},uEyeB:{value:Zn(0,0,0)},uEyeN:{value:Zn(0,0,-1)},uGlow:{value:Zn(0,0,0)},uWarm:{value:Zn(.55,.05,-.83).normalize()},uRoomLit:{value:1},uTable:{value:Oo},uNear:{value:0},uCup:{value:0},uRim:{value:0},uKeyM:{value:new pt},uKeyV:{value:new pt}},u=null;i.q3.traverse(H=>{H.isMesh&&(u=H)});let h=u.material,f=u.geometry,d=new pt().copy(u.matrixWorld),m=(H,ce)=>(H.matrixAutoUpdate=!1,H.matrix.copy(ce),H.frustumCulled=!1,c.add(H),H),v=n?768:1024,g=new Ms(v,v,Zi);g.compareFunction=Qc,g.minFilter=g.magFilter=vn;let p=new Qt(v,v,{depthTexture:g,generateMipmaps:!1}),y=new Rt({uniforms:{...l,tMap:{value:h.map},tOrm:{value:h.roughnessMap},tNor:{value:h.normalMap},uNor:{value:h.normalScale},uOwn:{value:d},uUp:{value:1},uCup:l.uCup,tKey:{value:g}},vertexShader:RM,fragmentShader:CM,side:Dt,defines:{EX:fn[0].toFixed(5),EY:`(${fn[1].toFixed(5)})`,LZ:Hn.toFixed(5)}});m(new Ge(f,y),d);let x=i.panes.children[0].material,b=new Rt({uniforms:{...x.uniforms,uScan:{value:-9},uBoxes:{value:1}},vertexShader:x.vertexShader,fragmentShader:x.fragmentShader,defines:x.defines,side:x.side});for(let H of i.panes.children)H.updateMatrixWorld(!0),m(new Ge(H.geometry,b),H.matrixWorld);await t();let M=96,S=new pt,E=new Ft,C=new Ft;{let H=[[1.125,.0052,-.8,.6],[.985,4e-4,-.8,.6],...No(.95,4e-4,.015,0,si,4).map(([et,Xe,Qe,bt])=>[et,4e-4+(Xe-4e-4)*.05,Qe,bt]),...No(.925,4e-4,.015,si,Math.PI,4).map(([et,Xe,Qe,bt])=>[et,4e-4+(Xe-4e-4)*.05,Qe,bt]),[.91,4e-4,-.55,.83],[.85,-.0018,-.55,.83]],ce=[],ve=[],Ce=[],Te=[],Je=[];for(let et of[-1,1]){let Xe=ce.length/3;H.forEach(([Qe,bt,it,rt],R)=>{for(let j=0;j<=M;j++){let X=j/M*Pi,ie=Xi(TM(X,et),ld,ls((1.125-Qe)/.14))*Qe,K=Math.cos(X)*ie,Re=Math.sin(X)*ie;ce.push(et*fn[0]+K,fn[1]+Re,Hn+4e-4-bt+ad*Re),ve.push(Math.cos(X)*it,Math.sin(X)*it,-rt),Ce.push(R>H.length-2?1:R>H.length-3?.3:0),Te.push(K,Re)}});for(let Qe=0;Qe<H.length-1;Qe++)for(let bt=0;bt<M;bt++){let it=Xe+Qe*(M+1)+bt,rt=it+M+1;Je.push(it,rt,it+1,it+1,rt,rt+1)}}E.setAttribute("position",new gt(ce,3)),E.setAttribute("normal",new gt(ve,3)),E.setAttribute("aKind",new gt(Ce,1)),E.setAttribute("aOff",new gt(Te,2)),E.setIndex(Je)}{let H=[],ce=[],ve=[],Ce=[],Te=[];for(let et of[-1,1]){let Xe=H.length/3;for(let Qe=0;Qe<=10;Qe++)for(let bt=0;bt<=M;bt++){let it=Qe/10,rt=bt/M*Pi,R=ld*SM*it,j=Math.cos(rt)*R,X=Math.sin(rt)*R,ie=Zn(j/.026,X/.026-ad,-1).normalize();H.push(et*fn[0]+j,fn[1]+X,Hn-3e-4+ad*X+.003*it*it),ce.push(ie.x,ie.y,ie.z),ve.push(j,X,it*1.03),Ce.push(et)}for(let Qe=0;Qe<10;Qe++)for(let bt=0;bt<M;bt++){let it=Xe+Qe*(M+1)+bt,rt=it+M+1;Te.push(it,it+1,rt,it+1,rt+1,rt)}}C.setAttribute("position",new gt(H,3)),C.setAttribute("normal",new gt(ce,3)),C.setAttribute("aAt",new gt(ve,3)),C.setAttribute("aSide",new gt(Ce,1)),C.setIndex(Te)}let w=new Qt(n?704:896,n?704:896,{type:xn,depthBuffer:!1,generateMipmaps:!0,minFilter:mn});w.texture.anisotropy=4,m(new Ge(E,new Rt({uniforms:l,defines:{ROUND_:ld.toFixed(5)},vertexShader:PM,fragmentShader:IM,side:Dt})),S);let _={...l,tPicture:{value:w.texture},uCam:{value:Zn(0,0,0)},uLive:{value:0},uSoft:{value:.2},uBend:{value:0},uMid:{value:new Ee(0,.94)},uZoom:{value:1},uOther:{value:1}};m(new Ge(C,new Rt({uniforms:_,vertexShader:LM,fragmentShader:DM,side:Dt,transparent:!0,depthWrite:!1,blending:Vi,blendSrc:ni,blendDst:li})),S);let A=new Ft;A.setAttribute("position",C.attributes.position),A.setIndex([...C.index.array.slice(0,C.index.count/2)]);let D=m(new Ge(A,new Gt({colorWrite:!1,side:Dt})),new pt().makeTranslation(0,0,2e-4));D.renderOrder=-10,await t();let L=f.attributes.position,N=Zn(0,0,0),I=-.3633,k=[];{let H=new Float32Array(L.count),ce=new Float32Array(L.count);for(let ve=0;ve<L.count;ve++)N.fromBufferAttribute(L,ve).applyMatrix4(d),H[ve]=N.y,ce[ve]=N.z;for(let ve=0;ve<=12;ve++){let Ce=I*ve/12,Te=Math.cos(Ce),Je=Math.sin(Ce),et=9;for(let Xe=0;Xe<H.length;Xe++){let Qe=Te*H[Xe]-Je*ce[Xe];Qe<et&&(et=Qe)}k.push(et)}}await t();let te=H=>{let ce=ls(H)*12,ve=Math.min(11,Math.floor(ce));return Xi(k[ve],k[ve+1],ce-ve)},[B,se]=AM(L,f.index,.0042/d.getMaxScaleOnAxis()),Z=new Qt(n?512:768,n?512:768,{type:xn}),we={uTable:l.uTable,uCount:{value:1}},He=new qc;He.setAttribute("position",new gt(B,3)),He.setIndex(se);let Ye=H=>[(.5+H*.7548776662)%1,(.5+H*.569840291)%1],V=n?[24,32,8]:[32,48,16],q=V[0]+V[1]+V[2],de=new Ji(new Float32Array(q*4),4),ne=new Ji(new Float32Array(q*3),3);He.setAttribute("aRay",de),He.setAttribute("aAdd",ne),He.instanceCount=we.uCount.value=q;let me=new pt().copy(d).invert();for(let H=0;H<q;H++){let ce=H<V[0]?0:H<V[0]+V[1]?1:2,[ve,Ce]=Ye(H);if(ce===1){let Te=Math.sqrt(ve)*.985,Je=Ce*Pi;de.setXYZW(H,Math.cos(Je)*Te,Math.sqrt(1-Te*Te),Math.sin(Je)*Te,0)}if(ce===2){let Te=Math.sqrt(ve)*.018,Je=Ce*Pi;N.set((H%2?1:-1)*fn[0]+Math.cos(Je)*Te,fn[1]+Math.sin(Je)*Te,Hn-.004).applyMatrix4(me),de.setXYZW(H,N.x,N.y,N.z,2)}ne.setXYZ(H,ce===0?1/V[0]:0,ce===1?1/V[1]:0,ce===2?1/V[2]:0)}let z=new Ge(He,new Rt({uniforms:we,vertexShader:FM,fragmentShader:UM,side:Dt,blending:Vi,blendSrc:ni,blendDst:ni,depthFunc:ia}));z.frustumCulled=!1,z.matrixAutoUpdate=!1;let fe=new cn;fe.add(z),await t();let Ie=new Qt(512,512,{type:xn,generateMipmaps:!0,minFilter:mn,depthTexture:new Ms(512,512,Zi)}),$=new Zt,xe=new Qt(128,128,{type:xn,depthBuffer:!1,generateMipmaps:!0,minFilter:mn}),U=new pt,ke=new cn,Le=new Ge(new Nt(2,2),new Rt({uniforms:{tFar:{value:Ie.depthTexture},uMirrorI:{value:U},uTable:l.uTable},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform highp sampler2D tFar; uniform mat4 uMirrorI; uniform float uTable; varying vec2 vUv; void main() { vec2 s = vec2(0.0);
      for (int i = 0; i < 16; i++) { vec2 u = vUv + (vec2(i % 4, i / 4) - 1.5) / 512.0; float z = texture2D(tFar, u).r; if (z < 1.0) { vec4 q = uMirrorI * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); s += vec2(max(0.0, q.y / q.w - uTable), 1.0); } }
      gl_FragColor = vec4(s / 16.0, 0.0, 1.0); }`}));Le.frustumCulled=!1,ke.add(Le);let le={...l,tNoise:{value:OM()},tMirror:{value:Ie.texture},tLaid:{value:Z.texture},uMirrorM:{value:new pt},tHigh:{value:xe.texture},uMirrorPx:{value:new Ee(1/512,1/512)},uMirrorS:{value:new Ee(1,1)},uFocus:{value:Zn(1,0,0)},uCoc:{value:5}},ae=new Ge(new Nt(8,8),new Rt({uniforms:le,vertexShader:"varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:NM}));ae.rotation.x=-si,ae.position.y=Oo,ae.renderOrder=4,o.add(ae);let ye=new Ge(new Nt(2,2),new Rt({uniforms:{...l,uInv:{value:new pt}},depthWrite:!1,vertexShader:"uniform mat4 uInv; varying vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vD = a.xyz / a.w - cameraPosition; gl_Position = vec4(position.xy, 0.99999, 1.0); }",fragmentShader:kM}));ye.renderOrder=5,ye.frustumCulled=!1,o.add(ye),await t();let Se=[Zn(.62,.36,-.62),Zn(0,-.05,0)],P=[1,.78,.54],T=new ti(-.19,.19,.19,-.19,.5,1.7);T.position.copy(Se[0]),T.lookAt(Se[1]),T.updateMatrixWorld(),l.uKeyM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(T.projectionMatrix).multiply(T.matrixWorldInverse),l.uKeyV.value.copy(T.matrixWorldInverse);let ee=new cn,pe=new Ge(f,new Gt({colorWrite:!1,side:Dt}));pe.matrixAutoUpdate=!1,pe.frustumCulled=!1,ee.add(pe);function be(H,ce){let ve=mg(H,.304,pg)**2,Ce=Xi(.55,1,gi(H,.12,.55))*ve;y.uniforms.uUp.value=Xi(.16,1,gi(H,.375,.56))*ve,l.uRoomLit.value=ve,l.uCup.value=De.clear*(1-gi(H,.4,.5)),l.uRim.value=De.clear*(1-gi(H,.42,.52)),r.set(0,Se[0],Se[1],.4,.4,P,19*Ce),r.set(1,N.set(-.75,.7,.95),Se[1],.9,.5,[1,.94,.87],4.2*gi(H,.3,.66)),r.set(2,N.set(-.95,.55,-1.55),Se[1],1.7,.42,[1,.8,.62],1.7*Ce),l.uFade.value=0,l.uGlow.value.set(.84,.91,1).multiplyScalar(ce)}r.set(0,Se[0],Se[1],.4,.4,P,1);for(let H=0;H<V[0];H++){let[ce,ve]=Ye(H);N.copy(r.U.lC.value[0]).addScaledVector(r.U.lU.value[0],ce*2-1).addScaledVector(r.U.lV.value[0],ve*2-1),de.setXYZW(H,N.x,N.y,N.z,1)}let ue=[.5,.215,-.058],nt=Zn(0,0,0),ze=new pt,Ve="",J=null,W=.03,oe=.146,Oe=[.5,1,0,1];function Q(H){Oe=H,Ve=""}function Ue(H){oe=H,Ve=""}function We(H,ce){let ve=`${H}|${ce.toFixed(3)}`;if(ve===Ve)return;Ve=ve;let Ce=Math.tan(Ti.degToRad(H)/2),Te=Ce*ce,Je=ce<1,[et,Xe,Qe,bt]=Oe;W=.0166/Math.hypot(Ce,Te),_.uZoom.value=dg/(oe*(W+us));let it=-fn[0],rt=fn[1],[R,j,X]=ue,ie=(Xe-et)*(Je?.96:.74),K=Je?(bt-Qe)*.9:.44,Re=.8,Be=0,at=0;vt(1),re.multiplyMatrices(Me,d);for(let Y=0;Y<4;Y++){let _e=9,Ze=-9,je=9,yt=-9;nt.set(Math.sin(R)*Math.cos(j)*Re,X+Math.sin(j)*Re,Math.cos(R)*Math.cos(j)*Re),ze.lookAt(nt,O.set(0,X,0),a.up).setPosition(nt).invert().multiply(re);for(let lt=0;lt<B.length;lt+=3){N.set(B[lt],B[lt+1],B[lt+2]).applyMatrix4(ze);let $e=-N.x/N.z,Wt=-N.y/N.z;$e<_e&&(_e=$e),$e>Ze&&(Ze=$e),Wt<je&&(je=Wt),Wt>yt&&(yt=Wt)}Re*=Math.max((Ze-_e)/(2*Te*ie),(yt-je)/(2*Ce*K)),Be=(_e+Ze)/2/Te,at=(je+yt)/2/Ce}let ot=Je?Math.max(.39,.107/Te):(ce>1.9?.2:.172)/Ce,ft=[[0,it,rt,Hn,Math.PI,0,W,0],[.05,it,rt,Hn,Math.PI,0,W*1.16,0],[.13,it,rt,Hn,Math.PI,0,Math.max(.066,W*1.9),0],[.2,it*.86,rt,Hn,Math.PI,0,Math.max(.125,W*3),0],[.27,it*.38,Je?-.02:-.024,Hn-.01,Math.PI,-.02,Xi(.115,ot,.5),0],[pg,0,Je?-.012:-.0045,Hn-.04,Math.PI-.02,-.045,ot,0],[.46,.004,-.03,0,Math.PI-.95,.1,Xi(ot,Re,.55),.1],[.58,.004,-.038,0,1.22,.17,Xi(ot,Re,.88),.55],[.72,0,X,0,R,j,Re,1],[1,0,X,0,R,j,Re,1]],Mt=ft.map(Y=>Y[0]);J=[1,2,3,4,5,6,7].map(Y=>s(Mt,ft.map(_e=>Y===6?Math.log(_e[Y]):_e[Y]))),J.put=[et+Xe-1-Be,(Je?1-Qe-bt:-.09)-at]}function Ke(H,ce){We(H,ce);let ve=Math.tan(Ti.degToRad(H)/2)*(W+us)/gg;return[ve*ce,ve]}let De={clear:0,live:!1,k:1,x:0,y:0,u:0},O=Zn(0,0,0),Me=new pt,re=new pt,he=new pt,Fe=new pt,Ne=Zn(0,0,0),qe=!0;function vt(H){let ce=gi(H,.44,.71),ve=Math.pow(ce,1.25),Ce=.0397*(1-gi(H,.4,.645));re.makeRotationX(I*ve),Me.makeTranslation(0,Oo-te(ve)+Ce,0).multiply(re),c.matrix.copy(Me),c.matrixWorldNeedsUpdate=!0}function Tt(H,ce,ve,Ce=1){We(ce,ve),vt(H);let Te=J.map(Mt=>Mt(H)),Je=Math.exp(Te[5]),et=Te[3],Xe=Te[4],Qe=Math.tan(Ti.degToRad(ce)/2);O.set(Te[0],Te[1],Te[2]),a.fov=ce,a.aspect=ve,a.near=Math.min(.02,Je*.2),a.far=9,a.position.set(O.x+Math.sin(et)*Math.cos(Xe)*Je,O.y+Math.sin(Xe)*Je,O.z+Math.cos(et)*Math.cos(Xe)*Je),a.up.set(0,1,0),a.lookAt(O),a.updateProjectionMatrix();let bt=a.projectionMatrix.elements;bt[8]=-J.put[0]*Te[6],bt[9]=-J.put[1]*Te[6],a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld();let it=Hn-a.position.z;De.live=H<.2,De.u=H,De.k=(W+us)/(it+us),De.x=(a.position.x+fn[0])/((it+us)*Qe*ve),De.y=(fn[1]-a.position.y)/((it+us)*Qe);let rt=.0262/(it*Qe*ve),R=.0262/(it*Qe),j=(a.position.x+fn[0])/(it*Qe*ve),X=(fn[1]-a.position.y)/(it*Qe),ie=ls((j-rt+1)/2),K=ls((j+rt+1)/2),Re=ls((X-R+1)/2),Be=ls((X+R+1)/2);De.box=[ie,Re,K-ie,Be-Re];let at=ve<1?.48:ve>1.9?.38:.6;De.clear=1-gi(X+.025/(it*Qe),at,at+(ve<1?.22:.18)),_.uLive.value=De.live?1:0,D.visible=De.live,_.uSoft.value=Xi(.2,.05,gi(it,.05,.22)),l.uNear.value=gi(it,.045,.16),_.uBend.value=gi(H,.2,.33),_.uMid.value.x=.94*gi(H,.2,.25),_.uCam.value.copy(a.position).applyMatrix4(he.copy(Me).invert()),N.set(fn[0],fn[1],Hn).applyMatrix4(Me);let ot=N.distanceTo(a.position),ft=Math.abs(N.project(a).x)+dg*1.12/(ot*Qe*ve);return _.uOther.value=H<.42?(1-gi(ft,.8,.98))*De.clear:1,l.uEyeA.value.set(-fn[0],fn[1],Hn-.002).applyMatrix4(Me),l.uEyeB.value.set(fn[0],fn[1],Hn-.002).applyMatrix4(Me),l.uEyeN.value.set(0,0,-1).transformDirection(Me),be(H,Ce),le.uFocus.value.x=a.position.distanceTo(xt),ye.material.uniforms.uInv.value.copy(a.matrixWorld).multiply(a.projectionMatrixInverse),De}function _t(){let H=9,ce=-9,ve=9,Ce=-9,Te=re.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse).multiply(Me),Je=Pe;for(let rt=0;rt<8;rt++){if(Je.set(rt&1?.1:-.1,rt&2?.088:-.087,rt&4?.13:-.134,1).applyMatrix4(Te),Je.w<.03){H=ve=-1,ce=Ce=1;break}H=Math.min(H,Je.x/Je.w),ce=Math.max(ce,Je.x/Je.w),ve=Math.min(ve,Je.y/Je.w),Ce=Math.max(Ce,Je.y/Je.w)}H=Math.max(-1.3,H-.03),ce=Math.min(1.3,ce+.03),ve=Math.max(-1.3,ve-.03),Ce=Math.min(1.3,Ce+.03);let et=2/Math.max(.1,ce-H),Xe=2/Math.max(.1,Ce-ve),Qe=-(H+ce)/2*et,bt=-(ve+Ce)/2*Xe,it=$.projectionMatrix.elements;le.uMirrorS.value.set(et*it[0]*.5,Xe*it[5]*.5);for(let rt=0;rt<16;rt+=4)it[rt]=it[rt]*et+it[rt+3]*Qe,it[rt+1]=it[rt+1]*Xe+it[rt+3]*bt;$.projectionMatrixInverse.copy($.projectionMatrix).invert()}let Pe=new Et,xt=Zn(0,Oo+.05,0);function G(){if(e.setClearColor(0,0),(qe||!Fe.equals(Me))&&(qe=!1,Fe.copy(Me),z.matrix.multiplyMatrices(Me,d),pe.matrix.copy(z.matrix),e.setRenderTarget(Z),e.render(fe,a),e.setRenderTarget(p),e.render(ee,T)),De.live)return;$.position.set(a.position.x,2*Oo-a.position.y,a.position.z),$.up.set(0,-1,0),$.lookAt(O.x,2*Oo-O.y,O.z),$.near=a.near,$.far=a.far,$.projectionMatrix.copy(a.projectionMatrix),$.projectionMatrix.elements[8]*=-1,$.projectionMatrix.elements[9]*=-1,$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.updateMatrixWorld(),_t(),le.uMirrorM.value.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U.copy(le.uMirrorM.value).invert();let H=D.visible,ce=_.uLive.value;Ne.copy(_.uCam.value),ae.visible=ye.visible=D.visible=!1,_.uLive.value=0,_.uCam.value.copy($.position).applyMatrix4(he),e.setRenderTarget(Ie),e.render(o,$),e.setRenderTarget(xe),e.render(ke,$),ae.visible=ye.visible=!0,D.visible=H,_.uLive.value=ce,_.uCam.value.copy(Ne)}function ge(){qe=!0;for(let H of[w,p,Z,Ie,xe])H.dispose()}return{scene:o,camera:a,share:Ke,place:Q,shows:Ue,letGo:ge,update:Tt,light:be,before:G,picture:w,scenes:[o,fe,ee,ke]}}var Al=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),hd=(i,e,t)=>Al((i-e)/(t-e)),_g=i=>i*i*(3-2*i),An=(i,e,t)=>i+(e-i)*t,Li=(i,e,t)=>_g(hd(i,e,t)),El=(i,e,t)=>new F(i,e,t),bg=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0))),Sl=[.56,.92],yg=[.84,1.1],Rn=[1.36,1.8],nr=[2.205,2.36],Tl=2.48;async function wg({canvas:i,stage:e,state:t,words:n,quest:r,pause:s=bg}){let o=Y=>performance.mark(`now:${Y}`),a=performance.now(),c=()=>window.scheduler?.yield?window.scheduler.yield():new Promise(Y=>setTimeout(Y,0)),l=async()=>{performance.now()-a>8&&(await c(),a=performance.now())},u=new wi({canvas:Eo(i),antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});u.debug.checkShaderErrors=!1;let h=matchMedia("(pointer: coarse)").matches,f=Math.min(devicePixelRatio||1,2,h?Math.max(1.7,Math.sqrt(3e6/(innerWidth*innerHeight))):2);u.setPixelRatio(f),u.toneMapping=Gi,o("renderer"),await s();let d=new cn;d.background=new st(0);let m=new Zt(40,1,.02,60),v=ng(),g=await sg({studio:v,coarse:h,pause:s});o("chip"),await s(!0);let p=null;if(r)try{p=await fg({quest:r,renderer:u,pause:s,coarse:h,studio:v,chip:g}),d.add(p.group)}catch(Y){console.warn("Now chapter: no headset \u2014",Y),p=null}p||d.add(g.mesh),o("xray"),await s(!0);let y=new Ge(new Nt(2,2),new Rt({uniforms:v.wall,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${ig} void main() { gl_FragColor = vec4(wall(), 1.0); }`})),x=new At;x.renderOrder=-10,x.add(y),y.frustumCulled=!1,d.add(x),o("wall"),await s();let b=p?await xg({xr:p,renderer:u,pause:s,coarse:h,studio:v,through:od}):null;o("rest"),await s();let M=p?p.SOCW.clone():El(0,0,0),S={on:!1,x:0,y:0,sx:0,sy:0},E=Y=>{let _e=Y.touches[0];_e&&(S.x=_e.clientX,S.y=_e.clientY),S.on=!!_e};for(let Y of["touchstart","touchmove","touchend","touchcancel"])window.addEventListener(Y,E,{passive:!0});window.addEventListener("pointermove",Y=>{Y.pointerType==="mouse"&&(S.on=!0,S.x=Y.clientX,S.y=Y.clientY)},{passive:!0}),document.documentElement.addEventListener("mouseleave",()=>{S.on=!1});let C=.47,w=[[0,[0,-.004,0],-C,.07,[.112,.092],.1,1,0],[.6,[0,-.004,0],-C+.02,.075,[.111,.091],.1,1,0],[.96,[0,-.01,.02],-.4,.09,[.107,.08],.1,1,0,.8],[Rn[0],[0,-.014,.03],-.34,.1,[.104,.074],.09,1,0,.7],[Rn[1],[M.x,M.y,M.z],-.36,.3,null,[1.32,1.1],0,0,0,.11],[nr[0]-.055,[M.x,M.y,M.z],-.36,.3,null,[1.32,1.1],0,0,0,.11],[nr[1],[M.x,M.y,M.z],-.315,.262,null,[.8,.66,.66],0,0,0,.02],[Tl,[M.x,M.y,M.z],-.3,.25,null,[.73,.61,.6],0,0]];if(!p)for(let Y of w.slice(0,4))Y[1]=[0,0,0],Y[4]=[.03,.03];let _=1,A=1,D=.3,L=.4,N=34,I=null;function k(){let Y=_/A<1;N=Y?50:34,D=Math.tan(Ti.degToRad(N)/2),L=D*_/A;let _e=Y?.96:.6,Ze=Y?Al((1.93-2*(n.low()+(_<600?86:67.5)/A+.042))/2.21,.36,.56):.88,je=_/A>1.9&&A<500,yt=ut=>je&&!ut[4]&&ut[0]<Tl?.2:ut[6],lt=w.map(ut=>[...ut.slice(0,6),Y?ut[8]??ut[6]:yt(ut),ut[7]]),$e=lt.map(([,,,,ut,Yt])=>ut?Math.max(ut[0]/(L*_e),ut[1]/(D*Ze))+Yt:Ii/2/(Y?L*(_>600&&Yt[2]||Yt[0]):D*Yt[1]*(_/A>1.9?.74:.86)));b?.shows(Ii/2/$e[$e.length-1]);let Wt=lt.map(ut=>ut[0]),mt=ut=>od(Wt,lt.map(ut));I={x:mt(ut=>ut[1][0]),y:mt(ut=>ut[1][1]),z:mt(ut=>ut[1][2]),az:mt(ut=>ut[2]),el:mt(ut=>ut[3]),d:mt((ut,Yt)=>Math.log($e[Yt])),putX:mt(ut=>Y?0:.37*ut[6]),putY:mt((ut,Yt)=>(Y?Ze-.96:-.01)*ut[6]-(w[Yt][9]||0)),lean:mt(ut=>ut[7]),far:$e}}let te=El(0,0,0);function B(Y){let _e=Math.exp(I.d(Y)),Ze=I.az(Y),je=I.el(Y);if(te.set(I.x(Y),I.y(Y),I.z(Y)),Y>Rn[0]&&Y<Rn[1]){let Wt=I.far[3],mt=I.far[4],ut=(_e-mt)/(Wt-mt),Yt=w[3][1];te.set(An(M.x,Yt[0],ut),An(M.y,Yt[1],ut),An(M.z,Yt[2],ut))}m.fov=N,m.aspect=_/A,m.near=Math.max(3e-4,_e*.05),m.far=_e*12+3,m.position.set(te.x+Math.sin(Ze)*Math.cos(je)*_e,te.y+Math.sin(je)*_e,te.z+Math.cos(Ze)*Math.cos(je)*_e),m.up.set(0,1,0),m.lookAt(te),m.rotateZ(I.lean(Y));let yt=I.putY(Y),lt=I.putX(Y),$e=Math.min(1,_/A);se(lt,yt),v.wall.uMid.value.set(lt,yt+.12,1.15*Math.max(1,$e),1/Math.max(.62,$e))}function se(Y,_e){m.updateProjectionMatrix(),m.projectionMatrix.elements[8]=-Y,m.projectionMatrix.elements[9]=-_e,m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),m.updateMatrixWorld()}let Z=(Y,_e,Ze,je)=>[Y.x+_e,Y.y+Ze,Y.z+je],we=[M.x,M.y,M.z],He=[[Z(M,-1.05,.4,-.3),we,.45,1.5,5],[Z(M,.9,.45,.8),we,.75,1.5,3.6],[Z(M,0,1,.1),we,1.5,.45,2.8]],Ye=[[Z(M,-.8,.85,.75),we,1,1,4.6],[Z(M,.6,-.1,.9),we,.6,.75,2.2],[Z(M,.15,1.15,.3),we,1.6,.35,3]],V=[He[0],[Z(M,.5,.02,.95),we,.62,.8,1.9],He[2]],q=rg.map(([Y,_e,Ze,je])=>[Z(M,...Y),we,_e,Ze,je]),de=[[.74,He],[1.1,V],[Rn[0],V],[Rn[1]-.06,q],[nr[0],q],[nr[1],Ye],[Tl+1,Ye]],ne=[[1,.95,.88],[1,.97,.93],[.92,.96,1]],me=El(0,0,0),z=El(0,0,0);function fe(Y,_e,Ze){let je=1-Math.exp(-Ze*3.5);S.sx+=((S.on?Al(S.x/_*2-1,-1,1):0)-S.sx)*je,S.sy+=((S.on?Al(1-S.y/A*2,-1,1):0)-S.sy)*je,v.U.uFade.value=0;let yt=0;for(;yt<de.length-2&&Y>de[yt+1][0];)yt++;let lt=de[yt],$e=de[yt+1],Wt=Li(Y,lt[0],$e[0]);for(let mt=0;mt<3;mt++){let ut=lt[1][mt],Yt=$e[1][mt];me.set(An(ut[0][0],Yt[0][0],Wt),An(ut[0][1],Yt[0][1],Wt),An(ut[0][2],Yt[0][2],Wt)),z.set(An(ut[1][0],Yt[1][0],Wt),An(ut[1][1],Yt[1][1],Wt),An(ut[1][2],Yt[1][2],Wt)),me.x+=Math.sin(_e*.31+mt*2.1)*.045+S.sx*.24,me.y+=Math.sin(_e*.23+mt*1.3)*.035+S.sy*.16,v.set(mt,me,z,An(ut[2],Yt[2],Wt),An(ut[3],Yt[3],Wt),ne[mt],An(ut[4],Yt[4],Wt))}}let Ie=tg(u,{smooth:h?4:1,fine:!0}),$=Ie.uniforms;Ie.setGlow(.3,.45,.9),$.uBlack.value.set(5.2/255,5.2/255,7.2/255);let xe=new Et;function U(Y,_e,Ze,je){let yt=m.projectionMatrix.elements;for(let $e=0;$e<16;$e+=4)yt[$e]=yt[$e]*Y+yt[$e+3]*Ze,yt[$e+1]=yt[$e+1]*_e+yt[$e+3]*je;m.projectionMatrixInverse.copy(m.projectionMatrix).invert();let lt=v.wall.uMid.value;xe.copy(lt),lt.set(lt.x*Y+Ze,lt.y*_e+je,lt.z/Y,lt.w/_e)}function ke(){m.projectionMatrix.copy(Le),m.projectionMatrixInverse.copy(Le).invert(),v.wall.uMid.value.copy(xe)}let Le=new pt,le=!1;function ae(Y,_e,Ze=!0){if(Le.copy(m.projectionMatrix),!le&&Y>(Ze?.004:.05)&&Y<.76){le=!0;let[yt,lt]=b.share(N,_/A);U(yt,lt,0,0),Ie.keep(d,m,b.picture),ke()}let je=b.update(Y,N,_/A,ye.now);b.before(),je.live?(_e(),U(je.k,je.k,je.x,je.y),Ie.render(d,m,{scene:b.scene,camera:b.camera,box:je.box,first:()=>b.light(Y,ye.now)}),ke()):Ie.render(b.scene,b.camera)}let ye={now:1},Se={t:0},P="1",T=!1,ee=-1,pe=-1,be=0,ue=-1,nt=1,ze=-1;function Ve(Y=!0){let _e=Se.t,Ze=ee<0?1:Math.max(0,_e-ee);ee=_e;let je=n.clock(Ze),yt=b&&t.exit||0;if(n.draw(je),!b){let hn=(1-.9*Li(t.exit||0,.4,.62)).toFixed(3);hn!==P&&(i.style.opacity=P=hn)}let lt=t.light??1;if(T=lt!==ze,!Y&&!T||vt()||t.unseen&&pe>0&&!T)return;ze=lt,De(Ze);let $e=t.reached?2.4:1;if(ye.now+=($e-ye.now)*(1-Math.exp(-Ze*(t.reached?7:2.2))),Math.abs(ye.now-$e)<.004&&(ye.now=$e),yt>0){if(be+=Ze,yt===ue&&ye.now===nt)return;ue>0||b.place(n.room())}if(ue=yt,nt=ye.now,B(je),fe(je,_e-be,yt>0?0:Ze),p){!p.shine.texture&&je<Sl[1]&&p.relight(),p.light(lt);let hn=Li(je,Rn[0]+.05,Rn[1]-.04);p.update(hd(je,Sl[0],Sl[1]),1-Li(je,Rn[0]+.02,Rn[0]+.26),.028*(1-Li(je,Rn[0]+.08,Rn[1]-.12)),An(An(.12,2.1,Li(je,yg[0],yg[1])),1,hn),An(.45,1,hn))}let Wt=t.front??2,mt=g.U;mt.uFront.value=Wt,mt.uFresh.value=t.fresh||0,mt.uTouch.value=S.sx,mt.uPack.value=An(1-.97*Li(je,Rn[0]+.1,Rn[1]-.06),1,Li(je,nr[0]+.055,nr[1]+.01));let ut=Li(je,Rn[1]-.2,Rn[1])*(1-Li(je,nr[0],nr[1]));g.lean(S.sx*ut,S.sy*ut);let Yt=Li(je,nr[0],nr[1]+.02);mt.uSweep.value=An(An(An(-1.9,-1.2,Li(je,Rn[0],Rn[1])),-.7,hd(Wt,.2,1)),.1,Yt)+.1*Math.sin((_e-be)*.45)*Yt,v.wall.uWall.value=(1-.8*ut)*_g(lt),$.uVig.value=1,$.uGrain.value=1,pe=1,yt>0?ae(yt,()=>fe(je,_e-be,0),je>Tl-.002):(le=!1,Ie.render(d,m)),it=!0}let J=()=>{try{let Y=u.getContext(),_e=Y.getExtension("WEBGL_debug_renderer_info");return String(_e?Y.getParameter(_e.UNMASKED_RENDERER_WEBGL):Y.getParameter(Y.RENDERER))}catch{return""}},W=Math.min(1,1.6/f),oe=h?[{samples:2,part:1},{samples:2,part:W},{samples:2,part:W,half:!0}]:[{samples:4},{samples:2},{samples:0}],Oe=h&&window.SceneWeak?1:0,Q={level:Oe,top:Oe,good:0,slow:0,blocked:new Map,fails:new Map},Ue=()=>oe[Q.level],We=1,Ke=0;function De(Y){Ke=n.still()&&!T?Ke+Y:0;let _e=Ke>.2?1:Ue().part||1;_e!==We&&(We=_e,ue=-1,v.wall.uPx.value.set(...Ie.setPart(We)))}let O="",Me=!0;function re(){_=Math.max(1,e.clientWidth),A=Math.max(1,e.clientHeight),k(),Ie.setSamples(Ue().samples);let[Y,_e,Ze]=Me?[_,1,f]:[_,A,f],je=`${Y}x${_e}@${Ze}`;je!==O&&(O=je,pe=ue=-1,le=!1,u.setDrawingBufferSize(Y,_e,Ze),Ie.setSize(Y,_e,Ze),v.wall.uPx.value.set(...Ie.setPart(We)))}let he=(...Y)=>{let _e=new Set;for(let Ze of Y)Ze.traverse(je=>je.geometry&&_e.add(je.geometry));return _e},Fe=(Y,..._e)=>new Set([...Y].filter(Ze=>!_e.some(je=>je.has(Ze)))),Ne={};function qe(){let Y={pictures:yr(g.mesh),shapes:he(g.mesh)};if(Ne.chip={...Y,seen:()=>(t.exit||0)<.2},!p)return;let _e=new Set([p.board]),Ze={pictures:Fe(yr(d),Y.pictures,_e),shapes:Fe(he(d),Y.shapes)};Ne.board={pictures:_e,shapes:new Set,seen:()=>n.at()<Rn[1]&&!(t.exit>0)},Ne.headset={...Ze,seen:()=>n.at()<Sl[1]||t.exit>0,before:()=>{p.shine.texture||p.relight()},after:()=>p.shine.drop()},Ne.table={pictures:Fe(yr(...b.scenes),Ze.pictures,Y.pictures),shapes:Fe(he(...b.scenes),Ze.shapes,Y.shapes),seen:()=>t.exit>0,ready:()=>{b.update(.3,N,_/A,1),b.before(),u.initRenderTarget(b.picture),u.setRenderTarget(null)},after:()=>{b.letGo(),le=!1}}}let vt=()=>!!(Tt&&window.Stills?.scene)&&(Me&&!window.SceneIdle.justInTime?.("now")||Object.values(Ne).some(Y=>!Y.full&&_t(Y))),Tt=!1,_t=Y=>t.visible&&!t.unseen&&Y.seen();function Pe(Y){Y.full=!1;for(let _e of Y.pictures)_e.dispose();for(let _e of Y.shapes)_e.dispose();Y.after?.()}function xt(){for(let[Y,_e]of Object.entries(Ne))window.SceneIdle?.holds(Y,{full:()=>_e.full,parts:!0,give:()=>{_t(_e)||Pe(_e)},async bring(Ze){_e.before?.(),await Ze(),await Mo(u,_e.pictures,Ze)&&((!_t(_e)||vt())&&_e.ready?.(),_e.full=!0,pe=ue=-1)}});Tt=!!window.SceneIdle,window.SceneIdle?.holds("now",{full:()=>!Me,give(){Me||(Me=!0,re())},async bring(Y){Me=!1,re();for(let _e of Ie.pieces()){if(t.visible&&!window.Stills?.scene||Me)break;_e(),await Y()}!Me&&!t.visible?Ve():pe=ue=-1}})}function G(){t.visible&&Me&&H&&!vt()&&(Me=!1,re())}let ge=0,H=!1,ce=new ResizeObserver(()=>{clearTimeout(ge),ge=setTimeout(()=>{re(),Ce(),H&&!Me&&Ve()},120)}),ve="";function Ce(){if(!p)return;let Y=`${_}x${A} ${I.far[0].toFixed(4)}`;if(Y===ve)return;ve=Y,B(0);let _e=p.points(m,_,A),Ze=window.DustState||{};Ze.head=_e&&_e.at,Ze.headWhen=_e&&_e.when}await _r(u),re();let Te={best:1e3,n:0,buf:new Array(40).fill(0)};function Je(Y,_e){if(!(Y>0)||Y>250||(Te.best=Math.min(Te.best,Math.max(Y,4)),Te.buf[Te.n++]=Y,Te.n<Te.buf.length))return;Te.n=0;let Ze=Te.buf.slice().sort((lt,$e)=>lt-$e).slice(0,-3),je=Math.max(Te.best,16.4),yt=Ze.reduce((lt,$e)=>lt+$e,0)/Ze.length;if(Te.m=yt,h){if(!(yt>Math.max(20,window.SceneIdle.pace()*1.28)&&Q.level<oe.length-1)){Q.slow=0;return}if(++Q.slow<2)return;Q.slow=0,Q.level++,re(),window.SceneWeak=1;return}if(Q.trial){let lt=Q.trial;if(Q.trial=null,yt>lt.m*.85){Q.miss=(Q.miss||0)+1,Q.hold=Q.miss>=3?1/0:_e+6e4*4**(Q.miss-1),Q.level=lt.from,Q.good=0,re();return}}if(yt>20&&Q.level<oe.length-1&&_e>(Q.hold||0)){let lt=(Q.fails.get(Q.level)||0)+1;Q.fails.set(Q.level,lt),Q.blocked.set(Q.level,_e+3e4*2**(lt-1)),Q.trial={from:Q.level,m:yt},Q.level++,Q.good=0,re()}else yt<je*1.05&&Q.level>Q.top?++Q.good>=3&&_e>(Q.blocked.get(Q.level-1)||0)&&(Q.level--,Q.good=0,re()):Q.good=0}let et=0,Xe=0,Qe=0,bt=0,it=!1;function rt(Y){if(et=0,!t.visible)return;et=requestAnimationFrame(rt);let _e=Xe?Y-Xe:0,Ze=Math.min(_e/1e3,Math.max(.05,bt));bt=Math.min(.5,_e/1e3),Xe=Y,Se.t+=Ze,H&&!document.hidden&&(it||!h)&&Je(_e,Y);let je=!(Ue().half||h&&!T&&n.still())||Y-Qe>30;je&&(Qe=Y),it=!1,Ve(je)}function R(){!et&&t.visible&&(Xe=0,et=requestAnimationFrame(rt))}let j=new Qt(1,1),X=!!u.extensions.get("KHR_parallel_shader_compile"),ie=(Y,_e,Ze=!1,je=null)=>{let yt=Ze?null:j;if(!X)return sl(u,{objects:Y,camera:_e,lights:je,target:yt,gap:()=>window.SceneIdle?.pauseUntil?window.SceneIdle.pauseUntil(()=>t.visible,80,160):bg()});u.setRenderTarget(yt);try{return u.compileAsync(Y,_e,je)}finally{u.setRenderTarget(null)}},K=new Nt(2,2),Re=Y=>{let _e=new At;for(let[Ze,je]of Ie.programs())je===Y&&_e.add(new Ge(K,Ze));return _e},Be=()=>{d.traverse(Y=>{Y.visible=!0}),B(1),fe(1,0,1),d.traverse(Y=>{Y.visible=!0})};Be();let at=[...p?[["xray",()=>ie(p.group,m,!1,d)]]:[],...p?[]:[["chip",()=>ie(g.mesh,m,!1,d)]],...b?b.scenes.map(Y=>["rest",()=>ie(Y,b.camera)]):[],["wall",()=>ie(y,m,!1,d)],["post",()=>ie(Re(!1),m).then(()=>ie(Re(!0),m,!0))]],ot=[];for(let[Y,_e]of at){let Ze=_e().then(()=>o(`compiled-${Y}`));t.visible?ot.push(Ze):await Ze,await s()}await Promise.all(ot);for(let Y of u.info.programs.slice())Y.getUniforms(),await l();o("first-use");let ft=new Set;d.traverse(Y=>{for(let _e of Y.material?Array.isArray(Y.material)?Y.material:[Y.material]:[])for(let Ze of[...Object.values(_e),...Object.values(_e.uniforms||{}).map(je=>je&&je.value)])Ze&&Ze.isTexture&&!Ze.isRenderTargetTexture&&ft.add(Ze)});for(let Y of ft)u.initTexture(Y),await l();o("textures"),await s(!0),Ie.setSamples(Ue().samples),Be(),Ie.render(d,m),await _r(u),await s(),b&&(ae(.1,()=>{}),await _r(u),await s(),ae(.6),await _r(u),le=!1,await s()),Ce(),await s(),ce.observe(e),H=!0,pe=-1,qe();for(let Y of Object.values(Ne))_t(Y)?Y.full=!0:Pe(Y);t.visible&&(G(),Ve()),o("ready"),xt();async function Mt(){le=!1,pe=ue=-1,O="";for(let Y of Object.values(Ne))Pe(Y);re(),Me||Ve(),R(),window.SceneIdle?.changed?.()}return{again:Mt,wake:R,fit:G,render:Ve,renderer:u,view:Se,scene:d,camera:m,stats:()=>({frameMs:Te.m,dpr:f*We,level:Q.level,samples:Ue().samples,gpu:J(),programs:u.info.programs.length})}}var Mg=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Mn=(i,e,t)=>new F(i,e,t),zo=Math.PI,Cr=[[0,Mn(.02,-.3,-.36),.35,.5],[.24,Mn(0,-.045,-.29),.18,.32],[.4,Mn(0,-.042,-.28),.14,.18],[.62,Mn(0,-.04,-.25),-.05,zo*.62],[.78,Mn(0,-.02,-.15),-.12,zo],[.95,Mn(0,-.003,-.075),-.02,zo],[1,Mn(0,0,-.068),0,zo]];async function Eg({canvas:i,quest:e,pause:t=()=>Promise.resolve()}){let n=new wi({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.setClearColor(0,0),n.toneMapping=Gi,n.toneMappingExposure=.8,n.outputColorSpace=Xt,n.localClippingEnabled=!0;let r=new cn,s=new Zt(50,16/9,.005,20);{let L=new Vr(n);r.environment=L.fromScene(new Uo,.04).texture,L.dispose()}r.environmentIntensity=.22,await t();let o=new Hi(11128831,2.4);o.position.set(-.5,.5,-1.2);let a=new Hi(11128831,1.5);a.position.set(.6,.6,-1.2);let c=new Hi(14674175,.9);c.position.set(-.4,1,.7);let l=new Kr(10465480,263430,.12);r.add(o,a,c,l);let u=await new Promise((L,N)=>new is().parse(Ml(e),"",L,N));await t();let h=u.scene,f=new _n().setFromObject(h),d=Mn(0,-.03,.075);h.position.sub(f.getCenter(Mn(0,0,0))).sub(d);let m=new At;m.add(h);let v=new At;v.add(m),r.add(v);let g=[new Jn,new Jn,new Jn,new Jn],p=[[Mn(0,0,1),Mn(0,0,-.08)],[Mn(0,-1,0),Mn(0,.05,0)],[Mn(1,0,0),Mn(-.09,0,0)],[Mn(-1,0,0),Mn(.09,0,0)]];h.traverse(L=>{if(L.isMesh)for(let N of[].concat(L.material))N.clippingPlanes=g,N.side=Dt});let y=Mn(0,0,0),x=Mn(0,0,0);function b(){v.updateMatrixWorld(!0),p.forEach(([L,N],I)=>g[I].setFromNormalAndCoplanarPoint(y.copy(L).transformDirection(m.matrixWorld),x.copy(N).applyMatrix4(m.matrixWorld)))}let M=Cr.map(L=>L[0]),S=new pr(Cr.map(L=>L[1]),!1,"centripetal"),E=Cr.length,C=L=>L*L*(3-2*L),w=1;function _(L,N,I){let k=Math.max(1,L),te=Math.max(1,N);n.setPixelRatio(Math.min(I,2)),n.setSize(k,te,!1),s.aspect=k/te;let B=2*Math.atan(Math.tan(50/2*zo/180)*(16/9));s.fov=s.aspect>=16/9?50:Math.min(100,2*Math.atan(Math.tan(B/2)/s.aspect)*180/zo),s.updateProjectionMatrix(),w=s.aspect<1?.7:1}b(),await n.compileAsync(r,s),await t();let A=Mn(0,0,0);function D(L){let N=Mg(L),I=0;for(;I<E-2&&N>M[I+1];)I++;let k=C(Mg((N-M[I])/(M[I+1]-M[I])));S.getPoint((I+k)/(E-1),A),v.position.set(A.x,A.y*(.6+.4*w),A.z*w),v.rotation.set(Cr[I][2]+(Cr[I+1][2]-Cr[I][2])*k,0,.04*(1-N)),m.rotation.y=Cr[I][3]+(Cr[I+1][3]-Cr[I][3])*k,b(),n.render(r,s)}return{render:D,resize:_}}return Fg(zM);})();
