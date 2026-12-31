/*! Lab and portrait — built from js/scene-3d.js; includes Three.js r170 (MIT, Copyright 2010-2024 Three.js authors). Do not edit: rebuild from source. */
var HiWiLabBundle=(()=>{var Il=Object.defineProperty;var kg=Object.getOwnPropertyDescriptor;var Og=Object.getOwnPropertyNames;var Bg=Object.prototype.hasOwnProperty;var Hg=(i,e)=>{for(var t in e)Il(i,t,{get:e[t],enumerable:!0})},Vg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Og(e))!Bg.call(i,r)&&r!==t&&Il(i,r,{get:()=>e[r],enumerable:!(n=kg(e,r))||n.enumerable});return i};var Gg=i=>Vg(Il({},"__esModule",{value:!0}),i);var $E={};Hg($E,{loadPortraitAsset:()=>ym,passage:()=>tg,portraitPresentation:()=>_f,sampleTextTargets:()=>wm,startBMWDrive:()=>Gm,startDegree:()=>sg,startLab:()=>um,startNow:()=>_g,startOpening:()=>Ig,startPortrait:()=>dm,startWear:()=>Mg});var Wg=0,Ed=1,qg=2;var jc=1,Dh=2,vr=3,qn=0,on=1,Lt=2,nr=0,oo=1,yn=2,Md=3,Sd=4,Yi=5,ys=100,Xg=101,jg=102,Yg=103,Fh=104,Ls=200,ii=201,Kg=202,$g=203,pu=204,pi=205,Zg=206,Jg=207,Qg=208,ev=209,tv=210,nv=211,iv=212,rv=213,sv=214,mu=0,gu=1,ca=2,ho=3,vu=4,xu=5,bu=6,yu=7,Nh=0,ov=1,av=2,Ri=0,Uh=1,zh=2,kh=3,yi=4,cv=5,Oh=6,Bh=7,Td="attached",lv="detached",Y0=300,fo=301,po=302,wu=303,_u=304,Yc=306,Xn=1e3,Xi=1001,_s=1002,zn=1003,Hh=1004;var io=1005;var gn=1006,ia=1007;var hn=1008;var yr=1009,K0=1010,$0=1011,la=1012,Vh=1013,ir=1014,ji=1015,vn=1016,Gh=1017,Wh=1018,mo=1020,Z0=35902,J0=1021,Q0=1022,Ai=1023,ep=1024,tp=1025,ao=1026,go=1027,qh=1028,Xh=1029,np=1030,jh=1031;var Yh=1033,xc=33776,bc=33777,yc=33778,wc=33779,Eu=35840,Mu=35841,Su=35842,Tu=35843,Au=36196,Ru=37492,Cu=37496,Pu=37808,Iu=37809,Lu=37810,Du=37811,Fu=37812,Nu=37813,Uu=37814,zu=37815,ku=37816,Ou=37817,Bu=37818,Hu=37819,Vu=37820,Gu=37821,_c=36492,Wu=36494,qu=36495,ip=36283,Xu=36284,ju=36285,Yu=36286;var vo=2300,xo=2301,Ll=2302,Ad=2400,Rd=2401,Cd=2402,uv=2500;var rp=0,Kc=1,Sa=2,hv=3200,Kh=3201;var $h=0,fv=1,Wr="",Bt="srgb",kn="srgb-linear",$c="linear",Yt="srgb";var Vs=7680;var Pd=519,dv=512,pv=513,mv=514,Zc=515,gv=516,vv=517,xv=518,bv=519,Ku=35044;var Id="300 es",xr=2e3,Ec=2001,jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=1234567,co=Math.PI/180,bo=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Mn(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function yv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function wv(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function _v(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function Ev(i,e=1){return e-Math.abs(Zh(i,e*2)-e)}function Mv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Av(i,e){return i+Math.random()*(e-i)}function Rv(i){return i*(.5-Math.random())}function Cv(i){i!==void 0&&(Ld=i);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pv(i){return i*co}function Iv(i){return i*bo}function Lv(i){return(i&i-1)===0&&i!==0}function Dv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nv(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fi={DEG2RAD:co,RAD2DEG:bo,generateUUID:Ci,clamp:Mn,euclideanModulo:Zh,mapLinear:yv,inverseLerp:wv,lerp:ra,damp:_v,pingpong:Ev,smoothstep:Mv,smootherstep:Sv,randInt:Tv,randFloat:Av,randFloatSpread:Rv,seededRandom:Cv,degToRad:Pv,radToDeg:Iv,isPowerOfTwo:Lv,ceilPowerOfTwo:Dv,floorPowerOfTwo:Fv,setQuaternionFromProperEuler:Nv,normalize:Qt,denormalize:qi},xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=r[0],g=r[3],p=r[6],y=r[1],x=r[4],b=r[7],E=r[2],M=r[5],T=r[8];return s[0]=o*v+a*y+c*E,s[3]=o*g+a*x+c*M,s[6]=o*p+a*b+c*T,s[1]=l*v+u*y+h*E,s[4]=l*g+u*x+h*M,s[7]=l*p+u*b+h*T,s[2]=f*v+d*y+m*E,s[5]=f*g+d*x+m*M,s[8]=f*p+d*b+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,m=t*h+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Pt;function sp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uv(){let i=ua("canvas");return i.style.display="block",i}var Dd={};function ta(i){i in Dd||(Dd[i]=!0,console.warn(i))}function zv(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function kv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ov(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var kt={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Yt&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Yt&&(i.r=lo(i.r),i.g=lo(i.g),i.b=lo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wr?$c:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function br(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fd=[.64,.33,.3,.6,.15,.06],Nd=[.2126,.7152,.0722],Ud=[.3127,.329],zd=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);kt.define({[kn]:{primaries:Fd,whitePoint:Ud,transfer:$c,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:Nd,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:Fd,whitePoint:Ud,transfer:Yt,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:Nd,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});var Gs,$u=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=ua("canvas")),Gs.width=e.width,Gs.height=e.height;let n=Gs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=br(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(br(t[n]/255)*255):t[n]=br(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bv=0,Mc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Fl(r[o].image)):s.push(Fl(r[o]))}else s=Fl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$u.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hv=0,wn=class i extends jr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xi,r=Xi,s=gn,o=hn,a=Ai,c=yr,l=i.DEFAULT_ANISOTROPY,u=Wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Ci(),this.name="",this.source=new Mc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Y0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Y0;wn.DEFAULT_ANISOTROPY=1;var yt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(d+1)/2,E=(p+1)/2,M=(u+f)/4,T=(h+v)/4,A=(m+g)/4;return x>b&&x>E?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=M/n,s=T/n):b>E?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=M/r,s=A/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=T/s,r=A/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zu=class extends jr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new wn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Mc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Zu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sc=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ju=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),M=Math.atan2(E,p*y);g=Math.sin(g*M)/E,a=Math.sin(a*M)/E}let b=a*y;if(c=c*g+f*b,l=l*g+d*b,u=u*g+m*b,h=h*g+v*b,g===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new L,Od=new Jn,fn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vi):Vi.fromBufferAttribute(s,o),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),Ba.subVectors(this.max,jo),Ws.subVectors(e.a,jo),qs.subVectors(e.b,jo),Xs.subVectors(e.c,jo),kr.subVectors(qs,Ws),Or.subVectors(Xs,qs),ds.subVectors(Ws,Xs);let t=[0,-kr.z,kr.y,0,-Or.z,Or.y,0,-ds.z,ds.y,kr.z,0,-kr.x,Or.z,0,-Or.x,ds.z,0,-ds.x,-kr.y,kr.x,0,-Or.y,Or.x,0,-ds.y,ds.x,0];return!Ul(t,Ws,qs,Xs,Ba)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,Ws,qs,Xs,Ba))?!1:(Ha.crossVectors(kr,Or),t=[Ha.x,Ha.y,Ha.z],Ul(t,Ws,qs,Xs,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hr=[new L,new L,new L,new L,new L,new L,new L,new L],Vi=new L,Oa=new fn,Ws=new L,qs=new L,Xs=new L,kr=new L,Or=new L,ds=new L,jo=new L,Ba=new L,Ha=new L,ps=new L;function Ul(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ps.fromArray(i,s);let a=r.x*Math.abs(ps.x)+r.y*Math.abs(ps.y)+r.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Vv=new fn,Yo=new L,zl=new L,mi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Yo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(zl)),this.expandByPoint(Yo.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fr=new L,kl=new L,Va=new L,Br=new L,Ol=new L,Ga=new L,Bl=new L,Es=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){kl.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(kl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=Br.dot(this.direction),c=-Br.dot(Va),l=Br.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=s*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(kl).addScaledVector(Va,f),d}intersectSphere(e,t){fr.subVectors(e.center,this.origin);let n=fr.dot(this.direction),r=fr.dot(fr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,n,r,s){Ol.subVectors(t,e),Ga.subVectors(n,e),Bl.crossVectors(Ol,Ga);let o=this.direction.dot(Bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Br.subVectors(this.origin,e);let c=a*this.direction.dot(Ga.crossVectors(Br,Ga));if(c<0)return null;let l=a*this.direction.dot(Ol.cross(Br));if(l<0||c+l>o)return null;let u=-a*Br.dot(Bl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/js.setFromMatrixColumn(e,0).length(),s=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gv,e,Wv)}lookAt(e,t,n){let r=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Hr.crossVectors(n,fi),Hr.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Hr.crossVectors(n,fi)),Hr.normalize(),Wa.crossVectors(fi,Hr),r[0]=Hr.x,r[4]=Wa.x,r[8]=fi.x,r[1]=Hr.y,r[5]=Wa.y,r[9]=fi.y,r[2]=Hr.z,r[6]=Wa.z,r[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],b=n[11],E=n[15],M=r[0],T=r[4],A=r[8],_=r[12],w=r[1],R=r[5],F=r[9],D=r[13],H=r[2],P=r[6],z=r[10],j=r[14],q=r[3],Z=r[7],J=r[11],ce=r[15];return s[0]=o*M+a*w+c*H+l*q,s[4]=o*T+a*R+c*P+l*Z,s[8]=o*A+a*F+c*z+l*J,s[12]=o*_+a*D+c*j+l*ce,s[1]=u*M+h*w+f*H+d*q,s[5]=u*T+h*R+f*P+d*Z,s[9]=u*A+h*F+f*z+d*J,s[13]=u*_+h*D+f*j+d*ce,s[2]=m*M+v*w+g*H+p*q,s[6]=m*T+v*R+g*P+p*Z,s[10]=m*A+v*F+g*z+p*J,s[14]=m*_+v*D+g*j+p*ce,s[3]=y*M+x*w+b*H+E*q,s[7]=y*T+x*R+b*P+E*Z,s[11]=y*A+x*F+b*z+E*J,s[15]=y*_+x*D+b*j+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+g*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],y=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,x=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,b=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,E=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,M=t*y+n*x+r*b+s*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=y*T,e[1]=(v*f*s-h*g*s-v*r*d+n*g*d+h*r*p-n*f*p)*T,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*p+n*c*p)*T,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*T,e[4]=x*T,e[5]=(u*g*s-m*f*s+m*r*d-t*g*d-u*r*p+t*f*p)*T,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*T,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*T,e[8]=b*T,e[9]=(m*h*s-u*v*s-m*n*d+t*v*d+u*n*p-t*h*p)*T,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*p+t*a*p)*T,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=E*T,e[13]=(u*v*r-m*h*r+m*n*f-t*v*f-u*n*g+t*h*g)*T,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*g-t*a*g)*T,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,m=s*h,v=o*u,g=o*h,p=a*h,y=c*l,x=c*u,b=c*h,E=n.x,M=n.y,T=n.z;return r[0]=(1-(v+p))*E,r[1]=(d+b)*E,r[2]=(m-x)*E,r[3]=0,r[4]=(d-b)*M,r[5]=(1-(f+p))*M,r[6]=(g+y)*M,r[7]=0,r[8]=(m+x)*T,r[9]=(g-y)*T,r[10]=(1-(f+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=js.set(r[0],r[1],r[2]).length(),o=js.set(r[4],r[5],r[6]).length(),a=js.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gi.copy(this);let l=1/s,u=1/o,h=1/a;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=u,Gi.elements[5]*=u,Gi.elements[6]*=u,Gi.elements[8]*=h,Gi.elements[9]*=h,Gi.elements[10]*=h,t.setFromRotationMatrix(Gi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=xr){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,m;if(a===xr)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ec)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=xr){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,d=(n+r)*u,m,v;if(a===xr)m=(o+s)*h,v=-2*h;else if(a===Ec)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new L,Gi=new dt,Gv=new L(0,0,0),Wv=new L(1,1,1),Hr=new L,Wa=new L,fi=new L,Bd=new dt,Hd=new Jn,gi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Mn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Mn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qv=0,Vd=new L,Ys=new Jn,dr=new dt,qa=new L,Ko=new L,Xv=new L,jv=new Jn,Gd=new L(1,0,0),Wd=new L(0,1,0),qd=new L(0,0,1),Xd={type:"added"},Yv={type:"removed"},Ks={type:"childadded",child:null},Hl={type:"childremoved",child:null},cn=class i extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new gi,n=new Jn,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Pt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Wd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Wd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(Ko,qa,this.up):dr.lookAt(qa,Ko,this.up),this.quaternion.setFromRotationMatrix(dr),r&&(dr.extractRotation(r.matrixWorld),Ys.setFromRotationMatrix(dr),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yv),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,Xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,jv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};cn.DEFAULT_UP=new L(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=new L,pr=new L,Vl=new L,mr=new L,$s=new L,Zs=new L,jd=new L,Gl=new L,Wl=new L,ql=new L,Xl=new yt,jl=new yt,Yl=new yt,tr=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wi.subVectors(e,t),r.cross(Wi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Wi.subVectors(r,t),pr.subVectors(n,t),Vl.subVectors(e,t);let o=Wi.dot(Wi),a=Wi.dot(pr),c=Wi.dot(Vl),l=pr.dot(pr),u=pr.dot(Vl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,mr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,mr.x),c.addScaledVector(o,mr.y),c.addScaledVector(a,mr.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Xl.setScalar(0),jl.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Xl,s.x),o.addScaledVector(jl,s.y),o.addScaledVector(Yl,s.z),o}static isFrontFacing(e,t,n,r){return Wi.subVectors(n,t),pr.subVectors(e,t),Wi.cross(pr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Wi.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;$s.subVectors(r,n),Zs.subVectors(s,n),Gl.subVectors(e,n);let c=$s.dot(Gl),l=Zs.dot(Gl);if(c<=0&&l<=0)return t.copy(n);Wl.subVectors(e,r);let u=$s.dot(Wl),h=Zs.dot(Wl);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector($s,o);ql.subVectors(e,s);let d=$s.dot(ql),m=Zs.dot(ql);if(m>=0&&d<=m)return t.copy(s);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Zs,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return jd.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(jd,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector($s,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vr={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=kt.workingColorSpace){if(e=Zh(e,1),t=Mn(t,0,1),n=Mn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Kl(o,s,e+1/3),this.g=Kl(o,s,e),this.b=Kl(o,s,e-1/3)}return kt.toWorkingColorSpace(this,r),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=op[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return kt.fromWorkingColorSpace(Un.copy(this),e),Math.round(Mn(Un.r*255,0,255))*65536+Math.round(Mn(Un.g*255,0,255))*256+Math.round(Mn(Un.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(Un.copy(this),t);let n=Un.r,r=Un.g,s=Un.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Bt){kt.fromWorkingColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,r=Un.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vr),this.setHSL(Vr.h+e,Vr.s+t,Vr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vr),e.getHSL(Xa);let n=ra(Vr.h,Xa.h,t),r=ra(Vr.s,Xa.s,t),s=ra(Vr.l,Xa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new et;et.NAMES=op;var Kv=0,Qn=class extends jr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Ci(),this.name="",this.blending=oo,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=pi,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pu&&(n.blendSrc=this.blendSrc),this.blendDst!==pi&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ft=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bn=new L,ja=new xe,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ku&&(e.usage=this.usage),e}};var Tc=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ac=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},$v=0,Ti=new dt,$l=new cn,Js=new L,di=new fn,$o=new fn,Rn=new L,Mt=class i extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sp(e)?Ac:Tc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Pt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];di.setFromBufferAttribute(s),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(di.min,$o.min),di.expandByPoint(Rn),Rn.addVectors(di.max,$o.max),di.expandByPoint(Rn)):(di.expandByPoint($o.min),di.expandByPoint($o.max))}di.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Rn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Rn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Rn.fromBufferAttribute(a,l),c&&(Js.fromBufferAttribute(e,l),Rn.add(Js)),r=Math.max(r,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new L,c[A]=new L;let l=new L,u=new L,h=new L,f=new xe,d=new xe,m=new xe,v=new L,g=new L;function p(A,_,w){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,w),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,_),m.fromBufferAttribute(s,w),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),a[A].add(v),a[_].add(v),a[w].add(v),c[A].add(g),c[_].add(g),c[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,_=y.length;A<_;++A){let w=y[A],R=w.start,F=w.count;for(let D=R,H=R+F;D<H;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new L,b=new L,E=new L,M=new L;function T(A){E.fromBufferAttribute(r,A),M.copy(E);let _=a[A];x.copy(_),x.sub(E.multiplyScalar(E.dot(_))).normalize(),b.crossVectors(M,_);let R=b.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,_=y.length;A<_;++A){let w=y[A],R=w.start,F=w.count;for(let D=R,H=R+F;D<H;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new At(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yd=new dt,ms=new Es,Ya=new mi,Kd=new L,Ka=new L,$a=new L,Za=new L,Zl=new L,Ja=new L,$d=new L,Qa=new L,He=class extends cn{constructor(e=new Mt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ja.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Zl.fromBufferAttribute(h,e),o?Ja.addScaledVector(Zl,u):Ja.addScaledVector(Zl.sub(t),u))}t.add(Ja)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),ms.copy(e.ray).recast(e.near),!(Ya.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ya,Kd)===null||ms.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Yd.copy(s).invert(),ms.copy(e.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,E=x;b<E;b+=3){let M=a.getX(b),T=a.getX(b+1),A=a.getX(b+2);r=ec(this,p,e,n,l,u,h,M,T,A),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),x=a.getX(g+1),b=a.getX(g+2);r=ec(this,o,e,n,l,u,h,y,x,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,E=x;b<E;b+=3){let M=b,T=b+1,A=b+2;r=ec(this,p,e,n,l,u,h,M,T,A),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=g,x=g+1,b=g+2;r=ec(this,o,e,n,l,u,h,y,x,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Zv(i,e,t,n,r,s,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===qn,a),c===null)return null;Qa.copy(a),Qa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qa);return l<t.near||l>t.far?null:{distance:l,point:Qa.clone(),object:i}}function ec(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Ka),i.getVertexPosition(c,$a),i.getVertexPosition(l,Za);let u=Zv(i,e,t,n,Ka,$a,Za,$d);if(u){let h=new L;tr.getBarycoord($d,Ka,$a,Za,h),r&&(u.uv=tr.getInterpolatedAttribute(r,a,c,l,h,new xe)),s&&(u.uv1=tr.getInterpolatedAttribute(s,a,c,l,h,new xe)),o&&(u.normal=tr.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};tr.getNormal(Ka,$a,Za,f.normal),u.face=f,u.barycoord=h}return u}var jn=class i extends Mt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function m(v,g,p,y,x,b,E,M,T,A,_){let w=b/T,R=E/A,F=b/2,D=E/2,H=M/2,P=T+1,z=A+1,j=0,q=0,Z=new L;for(let J=0;J<z;J++){let ce=J*R-D;for(let ae=0;ae<P;ae++){let _e=ae*w-F;Z[v]=_e*y,Z[g]=ce*x,Z[p]=H,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[p]=M>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(ae/T),h.push(1-J/A),j+=1}}for(let J=0;J<A;J++)for(let ce=0;ce<T;ce++){let ae=f+ce+P*J,_e=f+ce+P*(J+1),W=f+(ce+1)+P*(J+1),Y=f+(ce+1)+P*J;c.push(ae,_e,Y),c.push(_e,W,Y),q+=6}a.addGroup(d,q,_),d+=q,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=yo(i[t]);for(let r in n)e[r]=n[r]}return e}function Jv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ap(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var Jh={clone:yo,merge:Wn},Qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Qn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qv,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=Jv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rc=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=xr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gr=new L,Zd=new xe,Jd=new xe,Wt=class extends Rc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,Jd),t.subVectors(Jd,Zd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,eo=1,Qu=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wt(Qs,eo,e,t);r.layers=this.layers,this.add(r);let s=new Wt(Qs,eo,e,t);s.layers=this.layers,this.add(s);let o=new Wt(Qs,eo,e,t);o.layers=this.layers,this.add(o);let a=new Wt(Qs,eo,e,t);a.layers=this.layers,this.add(a);let c=new Wt(Qs,eo,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Qs,eo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===xr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ec)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Cc=class extends wn{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:fo,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eh=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jn(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:nr});s.uniforms.tEquirect.value=t;let o=new He(r,s),a=t.minFilter;return t.minFilter===hn&&(t.minFilter=gn),new Qu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Jl=new L,tx=new L,nx=new Pt,Zn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Jl.subVectors(n,t).cross(tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nx.getNormalMatrix(e),r=this.coplanarPoint(Jl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new mi,tc=new L,fa=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,o=new Zn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xr){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],y=r[13],x=r[14],b=r[15];if(n[0].setComponents(c-s,f-l,g-d,b-p).normalize(),n[1].setComponents(c+s,f+l,g+d,b+p).normalize(),n[2].setComponents(c+o,f+u,g+m,b+y).normalize(),n[3].setComponents(c-o,f-u,g-m,b-y).normalize(),n[4].setComponents(c-a,f-h,g-v,b-x).normalize(),t===xr)n[5].setComponents(c+a,f+h,g+v,b+x).normalize();else if(t===Ec)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ix(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Rt=class i extends Mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let y=p*f-o;for(let x=0;x<l;x++){let b=x*h-s;m.push(b,-y,0),v.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let x=y+l*p,b=y+l*(p+1),E=y+1+l*(p+1),M=y+1+l*p;d.push(x,b,M),d.push(b,E,M)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Rx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cx=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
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
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t1=`PhysicalMaterial material;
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
#endif`,n1=`struct PhysicalMaterial {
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
}`,i1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d1=`#if defined( USE_POINTS_UV )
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
#endif`,p1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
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
#endif`,y1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T1=`#ifdef USE_NORMALMAP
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
#endif`,A1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V1=`float getShadowMask() {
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
}`,G1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,j1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ib=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rb=`uniform sampler2D t2D;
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
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ob=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`#include <common>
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
}`,ub=`#if DEPTH_PACKING == 3200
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
}`,hb=`#define DISTANCE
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
}`,fb=`#define DISTANCE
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`uniform float scale;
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
}`,gb=`uniform vec3 diffuse;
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
}`,vb=`#include <common>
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
}`,xb=`uniform vec3 diffuse;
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
}`,bb=`#define LAMBERT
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
}`,yb=`#define LAMBERT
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
}`,wb=`#define MATCAP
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
}`,_b=`#define MATCAP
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
}`,Eb=`#define NORMAL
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
}`,Mb=`#define NORMAL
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
}`,Sb=`#define PHONG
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
}`,Tb=`#define PHONG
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
}`,Ab=`#define STANDARD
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
}`,Rb=`#define STANDARD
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
}`,Cb=`#define TOON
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
}`,Pb=`#define TOON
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
}`,Ib=`uniform float size;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Db=`#include <common>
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
}`,Fb=`uniform vec3 color;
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
}`,Nb=`uniform float rotation;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:rx,alphahash_pars_fragment:sx,alphamap_fragment:ox,alphamap_pars_fragment:ax,alphatest_fragment:cx,alphatest_pars_fragment:lx,aomap_fragment:ux,aomap_pars_fragment:hx,batching_pars_vertex:fx,batching_vertex:dx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:vx,bumpmap_pars_fragment:xx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:_x,color_fragment:Ex,color_pars_fragment:Mx,color_pars_vertex:Sx,color_vertex:Tx,common:Ax,cube_uv_reflection_fragment:Rx,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Px,displacementmap_vertex:Ix,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Fx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:zx,envmap_pars_fragment:kx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:$x,envmap_vertex:Bx,fog_vertex:Hx,fog_pars_vertex:Vx,fog_fragment:Gx,fog_pars_fragment:Wx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Xx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Kx,lights_toon_fragment:Zx,lights_toon_pars_fragment:Jx,lights_phong_fragment:Qx,lights_phong_pars_fragment:e1,lights_physical_fragment:t1,lights_physical_pars_fragment:n1,lights_fragment_begin:i1,lights_fragment_maps:r1,lights_fragment_end:s1,logdepthbuf_fragment:o1,logdepthbuf_pars_fragment:a1,logdepthbuf_pars_vertex:c1,logdepthbuf_vertex:l1,map_fragment:u1,map_pars_fragment:h1,map_particle_fragment:f1,map_particle_pars_fragment:d1,metalnessmap_fragment:p1,metalnessmap_pars_fragment:m1,morphinstance_vertex:g1,morphcolor_vertex:v1,morphnormal_vertex:x1,morphtarget_pars_vertex:b1,morphtarget_vertex:y1,normal_fragment_begin:w1,normal_fragment_maps:_1,normal_pars_fragment:E1,normal_pars_vertex:M1,normal_vertex:S1,normalmap_pars_fragment:T1,clearcoat_normal_fragment_begin:A1,clearcoat_normal_fragment_maps:R1,clearcoat_pars_fragment:C1,iridescence_pars_fragment:P1,opaque_fragment:I1,packing:L1,premultiplied_alpha_fragment:D1,project_vertex:F1,dithering_fragment:N1,dithering_pars_fragment:U1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:O1,shadowmap_pars_vertex:B1,shadowmap_vertex:H1,shadowmask_pars_fragment:V1,skinbase_vertex:G1,skinning_pars_vertex:W1,skinning_vertex:q1,skinnormal_vertex:X1,specularmap_fragment:j1,specularmap_pars_fragment:Y1,tonemapping_fragment:K1,tonemapping_pars_fragment:$1,transmission_fragment:Z1,transmission_pars_fragment:J1,uv_pars_fragment:Q1,uv_pars_vertex:eb,uv_vertex:tb,worldpos_vertex:nb,background_vert:ib,background_frag:rb,backgroundCube_vert:sb,backgroundCube_frag:ob,cube_vert:ab,cube_frag:cb,depth_vert:lb,depth_frag:ub,distanceRGBA_vert:hb,distanceRGBA_frag:fb,equirect_vert:db,equirect_frag:pb,linedashed_vert:mb,linedashed_frag:gb,meshbasic_vert:vb,meshbasic_frag:xb,meshlambert_vert:bb,meshlambert_frag:yb,meshmatcap_vert:wb,meshmatcap_frag:_b,meshnormal_vert:Eb,meshnormal_frag:Mb,meshphong_vert:Sb,meshphong_frag:Tb,meshphysical_vert:Ab,meshphysical_frag:Rb,meshtoon_vert:Cb,meshtoon_frag:Pb,points_vert:Ib,points_frag:Lb,shadow_vert:Db,shadow_frag:Fb,sprite_vert:Nb,sprite_frag:Ub},ot={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},er={basic:{uniforms:Wn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Wn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new et(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Wn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Wn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Wn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new et(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Wn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Wn([ot.points,ot.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Wn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Wn([ot.common,ot.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Wn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Wn([ot.sprite,ot.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Wn([ot.common,ot.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Wn([ot.lights,ot.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};er.physical={uniforms:Wn([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var nc={r:0,b:0,g:0},vs=new gi,zb=new dt;function kb(i,e,t,n,r,s,o){let a=new et(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,b=m(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){let b=m(x);b&&(b.isCubeTexture||b.mapping===Yc)?(u===void 0&&(u=new He(new jn(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:yo(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),vs.copy(x.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zb.makeRotationFromEuler(vs)),u.material.toneMapped=kt.getTransfer(b.colorSpace)!==Yt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new He(new Rt(2,2),new bt({name:"BackgroundMaterial",uniforms:yo(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=kt.getTransfer(b.colorSpace)!==Yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(nc,ap(i)),n.buffers.color.setClear(nc.r,nc.g,nc.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g}}function Ob(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(w,R,F,D,H){let P=!1,z=h(D,F,R);s!==z&&(s=z,l(s.object)),P=d(w,D,F,H),P&&m(w,D,F,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,b(w,R,F,D),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,R,F){let D=F.wireframe===!0,H=n[w.id];H===void 0&&(H={},n[w.id]=H);let P=H[R.id];P===void 0&&(P={},H[R.id]=P);let z=P[D];return z===void 0&&(z=f(c()),P[D]=z),z}function f(w){let R=[],F=[],D=[];for(let H=0;H<t;H++)R[H]=0,F[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:D,object:w,attributes:{},index:null}}function d(w,R,F,D){let H=s.attributes,P=R.attributes,z=0,j=F.getAttributes();for(let q in j)if(j[q].location>=0){let J=H[q],ce=P[q];if(ce===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor)),J===void 0||J.attribute!==ce||ce&&J.data!==ce.data)return!0;z++}return s.attributesNum!==z||s.index!==D}function m(w,R,F,D){let H={},P=R.attributes,z=0,j=F.getAttributes();for(let q in j)if(j[q].location>=0){let J=P[q];J===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(J=w.instanceColor));let ce={};ce.attribute=J,J&&J.data&&(ce.data=J.data),H[q]=ce,z++}s.attributes=H,s.attributesNum=z,s.index=D}function v(){let w=s.newAttributes;for(let R=0,F=w.length;R<F;R++)w[R]=0}function g(w){p(w,0)}function p(w,R){let F=s.newAttributes,D=s.enabledAttributes,H=s.attributeDivisors;F[w]=1,D[w]===0&&(i.enableVertexAttribArray(w),D[w]=1),H[w]!==R&&(i.vertexAttribDivisor(w,R),H[w]=R)}function y(){let w=s.newAttributes,R=s.enabledAttributes;for(let F=0,D=R.length;F<D;F++)R[F]!==w[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function x(w,R,F,D,H,P,z){z===!0?i.vertexAttribIPointer(w,R,F,H,P):i.vertexAttribPointer(w,R,F,D,H,P)}function b(w,R,F,D){v();let H=D.attributes,P=F.getAttributes(),z=R.defaultAttributeValues;for(let j in P){let q=P[j];if(q.location>=0){let Z=H[j];if(Z===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),Z!==void 0){let J=Z.normalized,ce=Z.itemSize,ae=e.get(Z);if(ae===void 0)continue;let _e=ae.buffer,W=ae.type,Y=ae.bytesPerElement,te=W===i.INT||W===i.UNSIGNED_INT||Z.gpuType===Vh;if(Z.isInterleavedBufferAttribute){let le=Z.data,Ce=le.stride,Ne=Z.offset;if(le.isInstancedInterleavedBuffer){for(let Te=0;Te<q.locationSize;Te++)p(q.location+Te,le.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Te=0;Te<q.locationSize;Te++)g(q.location+Te);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Te=0;Te<q.locationSize;Te++)x(q.location+Te,ce/q.locationSize,W,J,Ce*Y,(Ne+ce/q.locationSize*Te)*Y,te)}else{if(Z.isInstancedBufferAttribute){for(let le=0;le<q.locationSize;le++)p(q.location+le,Z.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let le=0;le<q.locationSize;le++)g(q.location+le);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let le=0;le<q.locationSize;le++)x(q.location+le,ce/q.locationSize,W,J,ce*Y,ce/q.locationSize*le*Y,te)}}else if(z!==void 0){let J=z[j];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(q.location,J);break;case 3:i.vertexAttrib3fv(q.location,J);break;case 4:i.vertexAttrib4fv(q.location,J);break;default:i.vertexAttrib1fv(q.location,J)}}}}y()}function E(){A();for(let w in n){let R=n[w];for(let F in R){let D=R[F];for(let H in D)u(D[H].object),delete D[H];delete R[F]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let F in R){let D=R[F];for(let H in D)u(D[H].object),delete D[H];delete R[F]}delete n[w.id]}function T(w){for(let R in n){let F=n[R];if(F[w.id]===void 0)continue;let D=F[w.id];for(let H in D)u(D[H].object),delete D[H];delete F[w.id]}}function A(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Bb(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Ai&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==yr&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ji&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:E,maxSamples:M}}function Vb(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Zn,a=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let y=s?0:n,x=y*4,b=p.clippingState||null;c.value=b,b=u(m,f,x,d);for(let E=0;E!==x;++E)b[E]=t[E];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,b=d;x!==v;++x,b+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Gb(i){let e=new WeakMap;function t(o,a){return a===wu?o.mapping=fo:a===_u&&(o.mapping=po),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wu||a===_u)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new eh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ei=class extends Rc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ro=4,Qd=[.125,.215,.35,.446,.526,.582],ws=20,Ql=new ei,e0=new et,eu=null,tu=0,nu=0,iu=!1,bs=(1+Math.sqrt(5))/2,to=1/bs,t0=[new L(-bs,to,0),new L(bs,to,0),new L(-to,0,bs),new L(to,0,bs),new L(0,bs,-to),new L(0,bs,to),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ti=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(eu,tu,nu),this._renderer.xr.enabled=iu,e.scissorTest=!1,ic(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fo||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:vn,format:Ai,colorSpace:kn,depthBuffer:!1},r=n0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=n0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wb(s)),this._blurMaterial=qb(s,e,t)}return r}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,Ql)}_sceneToCubeUV(e,t,n,r){let a=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(e0),u.toneMapping=Ri,u.autoClear=!1;let d=new Ft({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new He(new jn,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(e0),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;ic(r,y*x,p>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===fo||e.mapping===po;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=i0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;ic(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ql)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=t0[(r-s-1)%t0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new He(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ws-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):ws;g>ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],y=0;for(let T=0;T<ws;++T){let A=T/v,_=Math.exp(-A*A/2);p.push(_),T===0?y+=_:T<g&&(y+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let b=this._sizeLods[r],E=3*b*(r>x-ro?r-x+ro:0),M=4*(this._cubeSize-b);ic(t,E,M,3*b,2*b),c.setRenderTarget(t),c.render(h,Ql)}};function Wb(i){let e=[],t=[],n=[],r=i,s=i-ro+1+Qd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-ro?c=Qd[o-i+ro-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*d),x=new Float32Array(g*m*d),b=new Float32Array(p*m*d);for(let M=0;M<d;M++){let T=M%3*2/3-1,A=M>2?0:-1,_=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(_,v*m*M),x.set(f,g*m*M);let w=[M,M,M,M,M,M];b.set(w,p*m*M)}let E=new Mt;E.setAttribute("position",new At(y,v)),E.setAttribute("uv",new At(x,g)),E.setAttribute("faceIndex",new At(b,p)),e.push(E),r>ro&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function n0(i,e,t){let n=new Kt(i,e,t);return n.texture.mapping=Yc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ic(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function qb(i,e,t){let n=new Float32Array(ws),r=new L(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function i0(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function r0(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function Xb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===wu||c===_u,u=c===fo||c===po;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ti(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new ti(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ta("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Yb(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let x=0,b=y.length;x<b;x+=3){let E=y[x+0],M=y[x+1],T=y[x+2];f.push(E,M,M,T,T,E)}}else if(m!==void 0){let y=m.array;v=m.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let E=x+0,M=x+1,T=x+2;f.push(E,M,M,T,T,E)}}else return;let g=new(sp(f)?Ac:Tc)(f,1);g.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Kb(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $b(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Zb(i,e,t){let n=new WeakMap,r=new yt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let b=a.attributes.position.count*x,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*E*4*h),T=new Sc(M,b,E,h);T.type=ji,T.needsUpdate=!0;let A=x*4;for(let w=0;w<h;w++){let R=g[w],F=p[w],D=y[w],H=b*E*4*w;for(let P=0;P<R.count;P++){let z=P*A;d===!0&&(r.fromBufferAttribute(R,P),M[H+z+0]=r.x,M[H+z+1]=r.y,M[H+z+2]=r.z,M[H+z+3]=0),m===!0&&(r.fromBufferAttribute(F,P),M[H+z+4]=r.x,M[H+z+5]=r.y,M[H+z+6]=r.z,M[H+z+7]=0),v===!0&&(r.fromBufferAttribute(D,P),M[H+z+8]=r.x,M[H+z+9]=r.y,M[H+z+10]=r.z,M[H+z+11]=D.itemSize===4?r.w:1)}}f={count:h,texture:T,size:new xe(b,E)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Jb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Ms=class extends wn{constructor(e,t,n,r,s,o,a,c,l,u=ao){if(u!==ao&&u!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ao&&(n=ir),n===void 0&&u===go&&(n=mo),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zn,this.minFilter=c!==void 0?c:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lp=new wn,s0=new Ms(1,1),up=new Sc,hp=new Ju,fp=new Cc,o0=[],a0=[],c0=new Float32Array(16),l0=new Float32Array(9),u0=new Float32Array(4);function Ao(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=o0[r];if(s===void 0&&(s=new Float32Array(r),o0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jc(i,e){let t=a0[e];t===void 0&&(t=new Int32Array(e),a0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;u0.set(n),i.uniformMatrix2fv(this.addr,!1,u0),Tn(t,n)}}function ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;l0.set(n),i.uniformMatrix3fv(this.addr,!1,l0),Tn(t,n)}}function sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;c0.set(n),i.uniformMatrix4fv(this.addr,!1,c0),Tn(t,n)}}function oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function py(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(s0.compareFunction=Zc,s=s0):s=lp,t.setTexture2D(e||s,r)}function my(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||hp,r)}function gy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||fp,r)}function vy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||up,r)}function xy(i){switch(i){case 5126:return Qb;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return ry;case 35676:return sy;case 5124:case 35670:return oy;case 35667:case 35671:return ay;case 35668:case 35672:return cy;case 35669:case 35673:return ly;case 5125:return uy;case 36294:return hy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return vy}}function by(i,e){i.uniform1fv(this.addr,e)}function yy(i,e){let t=Ao(e,this.size,2);i.uniform2fv(this.addr,t)}function wy(i,e){let t=Ao(e,this.size,3);i.uniform3fv(this.addr,t)}function _y(i,e){let t=Ao(e,this.size,4);i.uniform4fv(this.addr,t)}function Ey(i,e){let t=Ao(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function My(i,e){let t=Ao(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sy(i,e){let t=Ao(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ty(i,e){i.uniform1iv(this.addr,e)}function Ay(i,e){i.uniform2iv(this.addr,e)}function Ry(i,e){i.uniform3iv(this.addr,e)}function Cy(i,e){i.uniform4iv(this.addr,e)}function Py(i,e){i.uniform1uiv(this.addr,e)}function Iy(i,e){i.uniform2uiv(this.addr,e)}function Ly(i,e){i.uniform3uiv(this.addr,e)}function Dy(i,e){i.uniform4uiv(this.addr,e)}function Fy(i,e,t){let n=this.cache,r=e.length,s=Jc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||lp,s[o])}function Ny(i,e,t){let n=this.cache,r=e.length,s=Jc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hp,s[o])}function Uy(i,e,t){let n=this.cache,r=e.length,s=Jc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||fp,s[o])}function zy(i,e,t){let n=this.cache,r=e.length,s=Jc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||up,s[o])}function ky(i){switch(i){case 5126:return by;case 35664:return yy;case 35665:return wy;case 35666:return _y;case 35674:return Ey;case 35675:return My;case 35676:return Sy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return zy}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xy(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ky(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function h0(i,e){i.seq.push(e),i.map[e.id]=e}function Oy(i,e,t){let n=i.name,r=n.length;for(ru.lastIndex=0;;){let s=ru.exec(n),o=ru.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){h0(t,l===void 0?new th(a,i,e):new nh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ih(a),h0(t,h)),t=h}}}var uo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Oy(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function f0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var By=37297,Hy=0;function Vy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var d0=new Pt;function Gy(i){kt._getMatrix(d0,kt.workingColorSpace,i);let e=`mat3( ${d0.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(i)){case $c:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function p0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Vy(i.getShaderSource(e),o)}else return r}function Wy(i,e){let t=Gy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qy(i,e){let t;switch(e){case Uh:t="Linear";break;case zh:t="Reinhard";break;case kh:t="Cineon";break;case yi:t="ACESFilmic";break;case Oh:t="AgX";break;case Bh:t="Neutral";break;case cv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new L;function Xy(){kt.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Yy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ky(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function na(i){return i!==""}function m0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function g0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace($y,Jy)}var Zy=new Map;function Jy(i,e){let t=Tt[e];if(t===void 0){let n=Zy.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}var Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(i){return i.replace(Qy,ew)}function ew(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function x0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function tw(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vr&&(e="SHADOWMAP_TYPE_VSM"),e}function nw(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fo:case po:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iw(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===po&&(e="ENVMAP_MODE_REFRACTION"),e}function rw(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nh:e="ENVMAP_BLENDING_MULTIPLY";break;case ov:e="ENVMAP_BLENDING_MIX";break;case av:e="ENVMAP_BLENDING_ADD";break}return e}function sw(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ow(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=tw(t),l=nw(t),u=iw(t),h=rw(t),f=sw(t),d=jy(t),m=Yy(s),v=r.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),p.length>0&&(p+=`
`)):(g=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ri?qy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Wy("linearToOutputTexel",t.outputColorSpace),Xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=rh(o),o=m0(o,t),o=g0(o,t),a=rh(a),a=m0(a,t),a=g0(a,t),o=v0(o),a=v0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=y+g+o,b=y+p+a,E=f0(r,r.VERTEX_SHADER,x),M=f0(r,r.FRAGMENT_SHADER,b);r.attachShader(v,E),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(R){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(v).trim(),D=r.getShaderInfoLog(E).trim(),H=r.getShaderInfoLog(M).trim(),P=!0,z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,M);else{let j=p0(r,E,"vertex"),q=p0(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+j+`
`+q)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||H==="")&&(z=!1);z&&(R.diagnostics={runnable:P,programLog:F,vertexShader:{log:D,prefix:g},fragmentShader:{log:H,prefix:p}})}r.deleteShader(E),r.deleteShader(M),A=new uo(r,v),_=Ky(r,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,By)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=M,this}var aw=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=aw++,this.code=e,this.usedTimes=0}};function cw(i,e,t,n,r,s,o){let a=new ha,c=new sh,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,R,F,D){let H=F.fog,P=D.geometry,z=_.isMeshStandardMaterial?F.environment:null,j=(_.isMeshStandardMaterial?t:e).get(_.envMap||z),q=j&&j.mapping===Yc?j.image.height:null,Z=m[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ce=J!==void 0?J.length:0,ae=0;P.morphAttributes.position!==void 0&&(ae=1),P.morphAttributes.normal!==void 0&&(ae=2),P.morphAttributes.color!==void 0&&(ae=3);let _e,W,Y,te;if(Z){let K=er[Z];_e=K.vertexShader,W=K.fragmentShader}else _e=_.vertexShader,W=_.fragmentShader,c.update(_),Y=c.getVertexShaderID(_),te=c.getFragmentShaderID(_);let le=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,Je=!!_.map,Q=!!_.matcap,fe=!!j,N=!!_.aoMap,We=!!_.lightMap,ye=!!_.bumpMap,Ue=!!_.normalMap,he=!!_.displacementMap,tt=!!_.emissiveMap,Le=!!_.metalnessMap,I=!!_.roughnessMap,C=_.anisotropy>0,ee=_.clearcoat>0,re=_.dispersion>0,ge=_.iridescence>0,de=_.sheen>0,ze=_.transmission>0,Ge=C&&!!_.anisotropyMap,ke=ee&&!!_.clearcoatMap,Ie=ee&&!!_.clearcoatNormalMap,ve=ee&&!!_.clearcoatRoughnessMap,we=ge&&!!_.iridescenceMap,ht=ge&&!!_.iridescenceThicknessMap,nt=de&&!!_.sheenColorMap,Ke=de&&!!_.sheenRoughnessMap,Ye=!!_.specularMap,lt=!!_.specularColorMap,ut=!!_.specularIntensityMap,G=ze&&!!_.transmissionMap,De=ze&&!!_.thicknessMap,oe=!!_.gradientMap,Ae=!!_.alphaMap,$e=_.alphaTest>0,je=!!_.alphaHash,pt=!!_.extensions,Pe=Ri;_.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let Re={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:W,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:kn,alphaToCoverage:!!_.alphaToCoverage,map:Je,matcap:Q,envMap:fe,envMapMode:fe&&j.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:We,bumpMap:ye,normalMap:Ue,displacementMap:f&&he,emissiveMap:tt,normalMapObjectSpace:Ue&&_.normalMapType===fv,normalMapTangentSpace:Ue&&_.normalMapType===$h,metalnessMap:Le,roughnessMap:I,anisotropy:C,anisotropyMap:Ge,clearcoat:ee,clearcoatMap:ke,clearcoatNormalMap:Ie,clearcoatRoughnessMap:ve,dispersion:re,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:ht,sheen:de,sheenColorMap:nt,sheenRoughnessMap:Ke,specularMap:Ye,specularColorMap:lt,specularIntensityMap:ut,transmission:ze,transmissionMap:G,thicknessMap:De,gradientMap:oe,opaque:_.transparent===!1&&_.blending===oo&&_.alphaToCoverage===!1,alphaMap:Ae,alphaTest:$e,alphaHash:je,combine:_.combine,mapUv:Je&&v(_.map.channel),aoMapUv:N&&v(_.aoMap.channel),lightMapUv:We&&v(_.lightMap.channel),bumpMapUv:ye&&v(_.bumpMap.channel),normalMapUv:Ue&&v(_.normalMap.channel),displacementMapUv:he&&v(_.displacementMap.channel),emissiveMapUv:tt&&v(_.emissiveMap.channel),metalnessMapUv:Le&&v(_.metalnessMap.channel),roughnessMapUv:I&&v(_.roughnessMap.channel),anisotropyMapUv:Ge&&v(_.anisotropyMap.channel),clearcoatMapUv:ke&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&v(_.sheenRoughnessMap.channel),specularMapUv:Ye&&v(_.specularMap.channel),specularColorMapUv:lt&&v(_.specularColorMap.channel),specularIntensityMapUv:ut&&v(_.specularIntensityMap.channel),transmissionMapUv:G&&v(_.transmissionMap.channel),thicknessMapUv:De&&v(_.thicknessMap.channel),alphaMapUv:Ae&&v(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ue||C),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Je||Ae),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:D.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Je&&_.map.isVideoTexture===!0&&kt.getTransfer(_.map.colorSpace)===Yt,decodeVideoTextureEmissive:tt&&_.emissiveMap.isVideoTexture===!0&&kt.getTransfer(_.emissiveMap.colorSpace)===Yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&_.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function p(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)w.push(R),w.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(w,_),x(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function y(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function x(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),_.push(a.mask)}function b(_){let w=m[_.type],R;if(w){let F=er[w];R=Jh.clone(F.uniforms)}else R=_.uniforms;return R}function E(_,w){let R;for(let F=0,D=u.length;F<D;F++){let H=u[F];if(H.cacheKey===w){R=H,++R.usedTimes;break}}return R===void 0&&(R=new ow(i,w,_,s),u.push(R)),R}function M(_){if(--_.usedTimes===0){let w=u.indexOf(_);u[w]=u[u.length-1],u.pop(),_.destroy()}}function T(_){c.remove(_)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:A}}function lw(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function uw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function b0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function y0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||uw),n.length>1&&n.sort(f||b0),r.length>1&&r.sort(f||b0)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function hw(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new y0,i.set(n,[o])):r>=s.length?(o=new y0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new et};break;case"SpotLight":t={position:new L,direction:new L,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function dw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pw=0;function mw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gw(i){let e=new fw,t=dw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let r=new L,s=new dt,o=new dt;function a(l){let u=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,y=0,x=0,b=0,E=0,M=0,T=0;l.sort(mw);for(let _=0,w=l.length;_<w;_++){let R=l[_],F=R.color,D=R.intensity,H=R.distance,P=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=F.r*D,h+=F.g*D,f+=F.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],D);T++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=z,d++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(F).multiplyScalar(D),z.distance=H,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;let j=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,j.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[v]=j.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=P,b++}v++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(F).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=z,g++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let j=R.shadow,q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=R.shadow.matrix,x++}n.point[m]=z,m++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==x||A.numSpotShadows!==b||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+E-M,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,A.directionalLength=d,A.pointLength=m,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=x,A.numSpotShadows=b,A.numSpotMaps=E,A.numLightProbes=T,n.version=pw++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let x=l[p];if(x.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),h++}else if(x.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function w0(i){let e=new gw(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function vw(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new w0(i),e.set(r,[a])):s>=o.length?(a=new w0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var da=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bw=`uniform sampler2D shadow_pass;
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
}`;function yw(i,e,t){let n=new fa,r=new xe,s=new xe,o=new yt,a=new da({depthPacking:Kh}),c=new ah,l={},u=t.maxTextureSize,h={[qn]:on,[on]:qn,[Lt]:Lt},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:xw,fragmentShader:bw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let p=this.type;this.render=function(M,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let _=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(nr),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==vr&&this.type===vr,H=p===vr&&this.type!==vr;for(let P=0,z=M.length;P<z;P++){let j=M[P],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let Z=q.getFrameExtents();if(r.multiply(Z),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,q.mapSize.y=s.y)),q.map===null||D===!0||H===!0){let ce=this.type!==vr?{minFilter:zn,magFilter:zn}:{};q.map!==null&&q.map.dispose(),q.map=new Kt(r.x,r.y,ce),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let J=q.getViewportCount();for(let ce=0;ce<J;ce++){let ae=q.getViewport(ce);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),F.viewport(o),q.updateMatrices(j,ce),n=q.getFrustum(),b(T,A,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===vr&&y(q,A),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,w,R)};function y(M,T){let A=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Kt(r.x,r.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,A,d,v,null)}function x(M,T,A,_){let w=null,R=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)w=R;else if(w=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=w.uuid,D=T.uuid,H=l[F];H===void 0&&(H={},l[F]=H);let P=H[D];P===void 0&&(P=w.clone(),H[D]=P,T.addEventListener("dispose",E)),w=P}if(w.visible=T.visible,w.wireframe=T.wireframe,_===vr?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:h[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=A}return w}function b(M,T,A,_,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===vr)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let D=e.update(M),H=M.material;if(Array.isArray(H)){let P=D.groups;for(let z=0,j=P.length;z<j;z++){let q=P[z],Z=H[q.materialIndex];if(Z&&Z.visible){let J=x(M,Z,_,w);M.onBeforeShadow(i,M,T,A,D,J,q),i.renderBufferDirect(A,null,D,J,M,q),M.onAfterShadow(i,M,T,A,D,J,q)}}}else if(H.visible){let P=x(M,H,_,w);M.onBeforeShadow(i,M,T,A,D,P,null),i.renderBufferDirect(A,null,D,P,M,null),M.onAfterShadow(i,M,T,A,D,P,null)}}let F=M.children;for(let D=0,H=F.length;D<H;D++)b(F[D],T,A,_,w)}function E(M){M.target.removeEventListener("dispose",E);for(let A in l){let _=l[A],w=M.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}var ww={[mu]:gu,[ca]:bu,[vu]:yu,[ho]:xu,[gu]:mu,[bu]:ca,[yu]:vu,[xu]:ho};function _w(i,e){function t(){let G=!1,De=new yt,oe=null,Ae=new yt(0,0,0,0);return{setMask:function($e){oe!==$e&&!G&&(i.colorMask($e,$e,$e,$e),oe=$e)},setLocked:function($e){G=$e},setClear:function($e,je,pt,Pe,Re){Re===!0&&($e*=Pe,je*=Pe,pt*=Pe),De.set($e,je,pt,Pe),Ae.equals(De)===!1&&(i.clearColor($e,je,pt,Pe),Ae.copy(De))},reset:function(){G=!1,oe=null,Ae.set(-1,0,0,0)}}}function n(){let G=!1,De=!1,oe=null,Ae=null,$e=null;return{setReversed:function(je){if(De!==je){let pt=e.get("EXT_clip_control");De?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT);let Pe=$e;$e=null,this.setClear(Pe)}De=je},getReversed:function(){return De},setTest:function(je){je?le(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(je){oe!==je&&!G&&(i.depthMask(je),oe=je)},setFunc:function(je){if(De&&(je=ww[je]),Ae!==je){switch(je){case mu:i.depthFunc(i.NEVER);break;case gu:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case ho:i.depthFunc(i.LEQUAL);break;case vu:i.depthFunc(i.EQUAL);break;case xu:i.depthFunc(i.GEQUAL);break;case bu:i.depthFunc(i.GREATER);break;case yu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=je}},setLocked:function(je){G=je},setClear:function(je){$e!==je&&(De&&(je=1-je),i.clearDepth(je),$e=je)},reset:function(){G=!1,oe=null,Ae=null,$e=null,De=!1}}}function r(){let G=!1,De=null,oe=null,Ae=null,$e=null,je=null,pt=null,Pe=null,Re=null;return{setTest:function(K){G||(K?le(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(K){De!==K&&!G&&(i.stencilMask(K),De=K)},setFunc:function(K,k,$){(oe!==K||Ae!==k||$e!==$)&&(i.stencilFunc(K,k,$),oe=K,Ae=k,$e=$)},setOp:function(K,k,$){(je!==K||pt!==k||Pe!==$)&&(i.stencilOp(K,k,$),je=K,pt=k,Pe=$)},setLocked:function(K){G=K},setClear:function(K){Re!==K&&(i.clearStencil(K),Re=K)},reset:function(){G=!1,De=null,oe=null,Ae=null,$e=null,je=null,pt=null,Pe=null,Re=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,x=null,b=null,E=null,M=null,T=new et(0,0,0),A=0,_=!1,w=null,R=null,F=null,D=null,H=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=j>=2);let Z=null,J={},ce=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),_e=new yt().fromArray(ce),W=new yt().fromArray(ae);function Y(G,De,oe,Ae){let $e=new Uint8Array(4),je=i.createTexture();i.bindTexture(G,je),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<oe;pt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(De,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,$e):i.texImage2D(De+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$e);return je}let te={};te[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(ho),ye(!1),Ue(Ed),le(i.CULL_FACE),N(nr);function le(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Ce(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Ne(G,De){return h[G]!==De?(i.bindFramebuffer(G,De),h[G]=De,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=De),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=De),!0):!1}function Te(G,De){let oe=d,Ae=!1;if(G){oe=f.get(De),oe===void 0&&(oe=[],f.set(De,oe));let $e=G.textures;if(oe.length!==$e.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let je=0,pt=$e.length;je<pt;je++)oe[je]=i.COLOR_ATTACHMENT0+je;oe.length=$e.length,Ae=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(oe)}function Je(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let Q={[ys]:i.FUNC_ADD,[Xg]:i.FUNC_SUBTRACT,[jg]:i.FUNC_REVERSE_SUBTRACT};Q[Yg]=i.MIN,Q[Fh]=i.MAX;let fe={[Ls]:i.ZERO,[ii]:i.ONE,[Kg]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[tv]:i.SRC_ALPHA_SATURATE,[Qg]:i.DST_COLOR,[Zg]:i.DST_ALPHA,[$g]:i.ONE_MINUS_SRC_COLOR,[pi]:i.ONE_MINUS_SRC_ALPHA,[ev]:i.ONE_MINUS_DST_COLOR,[Jg]:i.ONE_MINUS_DST_ALPHA,[nv]:i.CONSTANT_COLOR,[iv]:i.ONE_MINUS_CONSTANT_COLOR,[rv]:i.CONSTANT_ALPHA,[sv]:i.ONE_MINUS_CONSTANT_ALPHA};function N(G,De,oe,Ae,$e,je,pt,Pe,Re,K){if(G===nr){v===!0&&(Ce(i.BLEND),v=!1);return}if(v===!1&&(le(i.BLEND),v=!0),G!==Yi){if(G!==g||K!==_){if((p!==ys||b!==ys)&&(i.blendEquation(i.FUNC_ADD),p=ys,b=ys),K)switch(G){case oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case Md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,x=null,E=null,M=null,T.set(0,0,0),A=0,g=G,_=K}return}$e=$e||De,je=je||oe,pt=pt||Ae,(De!==p||$e!==b)&&(i.blendEquationSeparate(Q[De],Q[$e]),p=De,b=$e),(oe!==y||Ae!==x||je!==E||pt!==M)&&(i.blendFuncSeparate(fe[oe],fe[Ae],fe[je],fe[pt]),y=oe,x=Ae,E=je,M=pt),(Pe.equals(T)===!1||Re!==A)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Re),T.copy(Pe),A=Re),g=G,_=!1}function We(G,De){G.side===Lt?Ce(i.CULL_FACE):le(i.CULL_FACE);let oe=G.side===on;De&&(oe=!oe),ye(oe),G.blending===oo&&G.transparent===!1?N(nr):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Ae=G.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),tt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(G){w!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),w=G)}function Ue(G){G!==Wg?(le(i.CULL_FACE),G!==R&&(G===Ed?i.cullFace(i.BACK):G===qg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),R=G}function he(G){G!==F&&(z&&i.lineWidth(G),F=G)}function tt(G,De,oe){G?(le(i.POLYGON_OFFSET_FILL),(D!==De||H!==oe)&&(i.polygonOffset(De,oe),D=De,H=oe)):Ce(i.POLYGON_OFFSET_FILL)}function Le(G){G?le(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function I(G){G===void 0&&(G=i.TEXTURE0+P-1),Z!==G&&(i.activeTexture(G),Z=G)}function C(G,De,oe){oe===void 0&&(Z===null?oe=i.TEXTURE0+P-1:oe=Z);let Ae=J[oe];Ae===void 0&&(Ae={type:void 0,texture:void 0},J[oe]=Ae),(Ae.type!==G||Ae.texture!==De)&&(Z!==oe&&(i.activeTexture(oe),Z=oe),i.bindTexture(G,De||te[G]),Ae.type=G,Ae.texture=De)}function ee(){let G=J[Z];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(G){_e.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),_e.copy(G))}function Ke(G){W.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),W.copy(G))}function Ye(G,De){let oe=l.get(De);oe===void 0&&(oe=new WeakMap,l.set(De,oe));let Ae=oe.get(G);Ae===void 0&&(Ae=i.getUniformBlockIndex(De,G.name),oe.set(G,Ae))}function lt(G,De){let Ae=l.get(De).get(G);c.get(De)!==Ae&&(i.uniformBlockBinding(De,Ae,G.__bindingPointIndex),c.set(De,Ae))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,J={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,y=null,x=null,b=null,E=null,M=null,T=new et(0,0,0),A=0,_=!1,w=null,R=null,F=null,D=null,H=null,_e.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:Ce,bindFramebuffer:Ne,drawBuffers:Te,useProgram:Je,setBlending:N,setMaterial:We,setFlipSided:ye,setCullFace:Ue,setLineWidth:he,setPolygonOffset:tt,setScissorTest:Le,activeTexture:I,bindTexture:C,unbindTexture:ee,compressedTexImage2D:re,compressedTexImage3D:ge,texImage2D:we,texImage3D:ht,updateUBOMapping:Ye,uniformBlockBinding:lt,texStorage2D:Ie,texStorage3D:ve,texSubImage2D:de,texSubImage3D:ze,compressedTexSubImage2D:Ge,compressedTexSubImage3D:ke,scissor:nt,viewport:Ke,reset:ut}}function _0(i,e,t,n){let r=Ew(n);switch(t){case J0:return i*e;case ep:return i*e;case tp:return i*e*2;case qh:return i*e/r.components*r.byteLength;case Xh:return i*e/r.components*r.byteLength;case np:return i*e*2/r.components*r.byteLength;case jh:return i*e*2/r.components*r.byteLength;case Q0:return i*e*3/r.components*r.byteLength;case Ai:return i*e*4/r.components*r.byteLength;case Yh:return i*e*4/r.components*r.byteLength;case xc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mu:case Tu:return Math.max(i,16)*Math.max(e,8)/4;case Eu:case Su:return Math.max(i,8)*Math.max(e,8)/2;case Au:case Ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _c:case Wu:case qu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ip:case Xu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ju:case Yu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ew(i){switch(i){case yr:case K0:return{byteLength:1,components:1};case la:case $0:case vn:return{byteLength:2,components:1};case Gh:case Wh:return{byteLength:2,components:4};case ir:case Vh:case ji:return{byteLength:4,components:1};case Z0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mw(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,C){return d?new OffscreenCanvas(I,C):ua("canvas")}function v(I,C,ee){let re=1,ge=Le(I);if((ge.width>ee||ge.height>ee)&&(re=ee/Math.max(ge.width,ge.height)),re<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let de=Math.floor(re*ge.width),ze=Math.floor(re*ge.height);h===void 0&&(h=m(de,ze));let Ge=C?m(de,ze):h;return Ge.width=de,Ge.height=ze,Ge.getContext("2d").drawImage(I,0,0,de,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+de+"x"+ze+")."),Ge}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,C,ee,re,ge=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de=C;if(C===i.RED&&(ee===i.FLOAT&&(de=i.R32F),ee===i.HALF_FLOAT&&(de=i.R16F),ee===i.UNSIGNED_BYTE&&(de=i.R8)),C===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.R8UI),ee===i.UNSIGNED_SHORT&&(de=i.R16UI),ee===i.UNSIGNED_INT&&(de=i.R32UI),ee===i.BYTE&&(de=i.R8I),ee===i.SHORT&&(de=i.R16I),ee===i.INT&&(de=i.R32I)),C===i.RG&&(ee===i.FLOAT&&(de=i.RG32F),ee===i.HALF_FLOAT&&(de=i.RG16F),ee===i.UNSIGNED_BYTE&&(de=i.RG8)),C===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.RG8UI),ee===i.UNSIGNED_SHORT&&(de=i.RG16UI),ee===i.UNSIGNED_INT&&(de=i.RG32UI),ee===i.BYTE&&(de=i.RG8I),ee===i.SHORT&&(de=i.RG16I),ee===i.INT&&(de=i.RG32I)),C===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(de=i.RGB16UI),ee===i.UNSIGNED_INT&&(de=i.RGB32UI),ee===i.BYTE&&(de=i.RGB8I),ee===i.SHORT&&(de=i.RGB16I),ee===i.INT&&(de=i.RGB32I)),C===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),ee===i.UNSIGNED_INT&&(de=i.RGBA32UI),ee===i.BYTE&&(de=i.RGBA8I),ee===i.SHORT&&(de=i.RGBA16I),ee===i.INT&&(de=i.RGBA32I)),C===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),C===i.RGBA){let ze=ge?$c:kt.getTransfer(re);ee===i.FLOAT&&(de=i.RGBA32F),ee===i.HALF_FLOAT&&(de=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(de=ze===Yt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function b(I,C){let ee;return I?C===null||C===ir||C===mo?ee=i.DEPTH24_STENCIL8:C===ji?ee=i.DEPTH32F_STENCIL8:C===la&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ir||C===mo?ee=i.DEPTH_COMPONENT24:C===ji?ee=i.DEPTH_COMPONENT32F:C===la&&(ee=i.DEPTH_COMPONENT16),ee}function E(I,C){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==zn&&I.minFilter!==gn?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function M(I){let C=I.target;C.removeEventListener("dispose",M),A(C),C.isVideoTexture&&u.delete(C)}function T(I){let C=I.target;C.removeEventListener("dispose",T),w(C)}function A(I){let C=n.get(I);if(C.__webglInit===void 0)return;let ee=I.source,re=f.get(ee);if(re){let ge=re[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&_(I),Object.keys(re).length===0&&f.delete(ee)}n.remove(I)}function _(I){let C=n.get(I);i.deleteTexture(C.__webglTexture);let ee=I.source,re=f.get(ee);delete re[C.__cacheKey],o.memory.textures--}function w(I){let C=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(C.__webglFramebuffer[re]))for(let ge=0;ge<C.__webglFramebuffer[re].length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[re][ge]);else i.deleteFramebuffer(C.__webglFramebuffer[re]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[re])}else{if(Array.isArray(C.__webglFramebuffer))for(let re=0;re<C.__webglFramebuffer.length;re++)i.deleteFramebuffer(C.__webglFramebuffer[re]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let re=0;re<C.__webglColorRenderbuffer.length;re++)C.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[re]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ee=I.textures;for(let re=0,ge=ee.length;re<ge;re++){let de=n.get(ee[re]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(ee[re])}n.remove(I)}let R=0;function F(){R=0}function D(){let I=R;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),R+=1,I}function H(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function P(I,C){let ee=n.get(I);if(I.isVideoTexture&&he(I),I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){let re=I.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(ee,I,C);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+C)}function z(I,C){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){W(ee,I,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+C)}function j(I,C){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){W(ee,I,C);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+C)}function q(I,C){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){Y(ee,I,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+C)}let Z={[Xn]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[_s]:i.MIRRORED_REPEAT},J={[zn]:i.NEAREST,[Hh]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},ce={[dv]:i.NEVER,[bv]:i.ALWAYS,[pv]:i.LESS,[Zc]:i.LEQUAL,[mv]:i.EQUAL,[xv]:i.GEQUAL,[gv]:i.GREATER,[vv]:i.NOTEQUAL};function ae(I,C){if(C.type===ji&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===gn||C.magFilter===ia||C.magFilter===io||C.magFilter===hn||C.minFilter===gn||C.minFilter===ia||C.minFilter===io||C.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Z[C.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Z[C.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Z[C.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[C.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[C.minFilter]),C.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ce[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===zn||C.minFilter!==io&&C.minFilter!==hn||C.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function _e(I,C){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",M));let re=C.source,ge=f.get(re);ge===void 0&&(ge={},f.set(re,ge));let de=H(C);if(de!==I.__cacheKey){ge[de]===void 0&&(ge[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ge[de].usedTimes++;let ze=ge[I.__cacheKey];ze!==void 0&&(ge[I.__cacheKey].usedTimes--,ze.usedTimes===0&&_(C)),I.__cacheKey=de,I.__webglTexture=ge[de].texture}return ee}function W(I,C,ee){let re=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=i.TEXTURE_3D);let ge=_e(I,C),de=C.source;t.bindTexture(re,I.__webglTexture,i.TEXTURE0+ee);let ze=n.get(de);if(de.version!==ze.__version||ge===!0){t.activeTexture(i.TEXTURE0+ee);let Ge=kt.getPrimaries(kt.workingColorSpace),ke=C.colorSpace===Wr?null:kt.getPrimaries(C.colorSpace),Ie=C.colorSpace===Wr||Ge===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ve=v(C.image,!1,r.maxTextureSize);ve=tt(C,ve);let we=s.convert(C.format,C.colorSpace),ht=s.convert(C.type),nt=x(C.internalFormat,we,ht,C.colorSpace,C.isVideoTexture);ae(re,C);let Ke,Ye=C.mipmaps,lt=C.isVideoTexture!==!0,ut=ze.__version===void 0||ge===!0,G=de.dataReady,De=E(C,ve);if(C.isDepthTexture)nt=b(C.format===go,C.type),ut&&(lt?t.texStorage2D(i.TEXTURE_2D,1,nt,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,nt,ve.width,ve.height,0,we,ht,null));else if(C.isDataTexture)if(Ye.length>0){lt&&ut&&t.texStorage2D(i.TEXTURE_2D,De,nt,Ye[0].width,Ye[0].height);for(let oe=0,Ae=Ye.length;oe<Ae;oe++)Ke=Ye[oe],lt?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ke.width,Ke.height,we,ht,Ke.data):t.texImage2D(i.TEXTURE_2D,oe,nt,Ke.width,Ke.height,0,we,ht,Ke.data);C.generateMipmaps=!1}else lt?(ut&&t.texStorage2D(i.TEXTURE_2D,De,nt,ve.width,ve.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,we,ht,ve.data)):t.texImage2D(i.TEXTURE_2D,0,nt,ve.width,ve.height,0,we,ht,ve.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){lt&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,nt,Ye[0].width,Ye[0].height,ve.depth);for(let oe=0,Ae=Ye.length;oe<Ae;oe++)if(Ke=Ye[oe],C.format!==Ai)if(we!==null)if(lt){if(G)if(C.layerUpdates.size>0){let $e=_0(Ke.width,Ke.height,C.format,C.type);for(let je of C.layerUpdates){let pt=Ke.data.subarray(je*$e/Ke.data.BYTES_PER_ELEMENT,(je+1)*$e/Ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,je,Ke.width,Ke.height,1,we,pt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ke.width,Ke.height,ve.depth,we,Ke.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,nt,Ke.width,Ke.height,ve.depth,0,Ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ke.width,Ke.height,ve.depth,we,ht,Ke.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,nt,Ke.width,Ke.height,ve.depth,0,we,ht,Ke.data)}else{lt&&ut&&t.texStorage2D(i.TEXTURE_2D,De,nt,Ye[0].width,Ye[0].height);for(let oe=0,Ae=Ye.length;oe<Ae;oe++)Ke=Ye[oe],C.format!==Ai?we!==null?lt?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Ke.width,Ke.height,we,Ke.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,nt,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ke.width,Ke.height,we,ht,Ke.data):t.texImage2D(i.TEXTURE_2D,oe,nt,Ke.width,Ke.height,0,we,ht,Ke.data)}else if(C.isDataArrayTexture)if(lt){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,nt,ve.width,ve.height,ve.depth),G)if(C.layerUpdates.size>0){let oe=_0(ve.width,ve.height,C.format,C.type);for(let Ae of C.layerUpdates){let $e=ve.data.subarray(Ae*oe/ve.data.BYTES_PER_ELEMENT,(Ae+1)*oe/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,ve.width,ve.height,1,we,ht,$e)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,we,ht,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,ve.width,ve.height,ve.depth,0,we,ht,ve.data);else if(C.isData3DTexture)lt?(ut&&t.texStorage3D(i.TEXTURE_3D,De,nt,ve.width,ve.height,ve.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,we,ht,ve.data)):t.texImage3D(i.TEXTURE_3D,0,nt,ve.width,ve.height,ve.depth,0,we,ht,ve.data);else if(C.isFramebufferTexture){if(ut)if(lt)t.texStorage2D(i.TEXTURE_2D,De,nt,ve.width,ve.height);else{let oe=ve.width,Ae=ve.height;for(let $e=0;$e<De;$e++)t.texImage2D(i.TEXTURE_2D,$e,nt,oe,Ae,0,we,ht,null),oe>>=1,Ae>>=1}}else if(Ye.length>0){if(lt&&ut){let oe=Le(Ye[0]);t.texStorage2D(i.TEXTURE_2D,De,nt,oe.width,oe.height)}for(let oe=0,Ae=Ye.length;oe<Ae;oe++)Ke=Ye[oe],lt?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,we,ht,Ke):t.texImage2D(i.TEXTURE_2D,oe,nt,we,ht,Ke);C.generateMipmaps=!1}else if(lt){if(ut){let oe=Le(ve);t.texStorage2D(i.TEXTURE_2D,De,nt,oe.width,oe.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,ht,ve)}else t.texImage2D(i.TEXTURE_2D,0,nt,we,ht,ve);g(C)&&p(re),ze.__version=de.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Y(I,C,ee){if(C.image.length!==6)return;let re=_e(I,C),ge=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+ee);let de=n.get(ge);if(ge.version!==de.__version||re===!0){t.activeTexture(i.TEXTURE0+ee);let ze=kt.getPrimaries(kt.workingColorSpace),Ge=C.colorSpace===Wr?null:kt.getPrimaries(C.colorSpace),ke=C.colorSpace===Wr||ze===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ie=C.isCompressedTexture||C.image[0].isCompressedTexture,ve=C.image[0]&&C.image[0].isDataTexture,we=[];for(let Ae=0;Ae<6;Ae++)!Ie&&!ve?we[Ae]=v(C.image[Ae],!0,r.maxCubemapSize):we[Ae]=ve?C.image[Ae].image:C.image[Ae],we[Ae]=tt(C,we[Ae]);let ht=we[0],nt=s.convert(C.format,C.colorSpace),Ke=s.convert(C.type),Ye=x(C.internalFormat,nt,Ke,C.colorSpace),lt=C.isVideoTexture!==!0,ut=de.__version===void 0||re===!0,G=ge.dataReady,De=E(C,ht);ae(i.TEXTURE_CUBE_MAP,C);let oe;if(Ie){lt&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Ye,ht.width,ht.height);for(let Ae=0;Ae<6;Ae++){oe=we[Ae].mipmaps;for(let $e=0;$e<oe.length;$e++){let je=oe[$e];C.format!==Ai?nt!==null?lt?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,0,0,je.width,je.height,nt,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,Ye,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,0,0,je.width,je.height,nt,Ke,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,Ye,je.width,je.height,0,nt,Ke,je.data)}}}else{if(oe=C.mipmaps,lt&&ut){oe.length>0&&De++;let Ae=Le(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Ye,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(ve){lt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,we[Ae].width,we[Ae].height,nt,Ke,we[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ye,we[Ae].width,we[Ae].height,0,nt,Ke,we[Ae].data);for(let $e=0;$e<oe.length;$e++){let pt=oe[$e].image[Ae].image;lt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,0,0,pt.width,pt.height,nt,Ke,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,Ye,pt.width,pt.height,0,nt,Ke,pt.data)}}else{lt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,nt,Ke,we[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ye,nt,Ke,we[Ae]);for(let $e=0;$e<oe.length;$e++){let je=oe[$e];lt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,0,0,nt,Ke,je.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,Ye,nt,Ke,je.image[Ae])}}}g(C)&&p(i.TEXTURE_CUBE_MAP),de.__version=ge.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function te(I,C,ee,re,ge,de){let ze=s.convert(ee.format,ee.colorSpace),Ge=s.convert(ee.type),ke=x(ee.internalFormat,ze,Ge,ee.colorSpace),Ie=n.get(C),ve=n.get(ee);if(ve.__renderTarget=C,!Ie.__hasExternalTextures){let we=Math.max(1,C.width>>de),ht=Math.max(1,C.height>>de);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,de,ke,we,ht,C.depth,0,ze,Ge,null):t.texImage2D(ge,de,ke,we,ht,0,ze,Ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ue(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ge,ve.__webglTexture,0,ye(C)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ge,ve.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(I,C,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,I),C.depthBuffer){let re=C.depthTexture,ge=re&&re.isDepthTexture?re.type:null,de=b(C.stencilBuffer,ge),ze=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=ye(C);Ue(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,de,C.width,C.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,de,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,de,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,I)}else{let re=C.textures;for(let ge=0;ge<re.length;ge++){let de=re[ge],ze=s.convert(de.format,de.colorSpace),Ge=s.convert(de.type),ke=x(de.internalFormat,ze,Ge,de.colorSpace),Ie=ye(C);ee&&Ue(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,ke,C.width,C.height):Ue(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,ke,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ke,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(C.depthTexture);re.__renderTarget=C,(!re.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),P(C.depthTexture,0);let ge=re.__webglTexture,de=ye(C);if(C.depthTexture.format===ao)Ue(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(C.depthTexture.format===go)Ue(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Ne(I){let C=n.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let re=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),re){let ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,re.removeEventListener("dispose",ge)};re.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=re}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Ce(C.__webglFramebuffer,I)}else if(ee){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]===void 0)C.__webglDepthbuffer[re]=i.createRenderbuffer(),le(C.__webglDepthbuffer[re],I,!1);else{let ge=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=C.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,de)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),le(C.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(I,C,ee){let re=n.get(I);C!==void 0&&te(re.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Ne(I)}function Je(I){let C=I.texture,ee=n.get(I),re=n.get(C);I.addEventListener("dispose",T);let ge=I.textures,de=I.isWebGLCubeRenderTarget===!0,ze=ge.length>1;if(ze||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=C.version,o.memory.textures++),de){ee.__webglFramebuffer=[];for(let Ge=0;Ge<6;Ge++)if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer[Ge]=[];for(let ke=0;ke<C.mipmaps.length;ke++)ee.__webglFramebuffer[Ge][ke]=i.createFramebuffer()}else ee.__webglFramebuffer[Ge]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ge=0;Ge<C.mipmaps.length;Ge++)ee.__webglFramebuffer[Ge]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(ze)for(let Ge=0,ke=ge.length;Ge<ke;Ge++){let Ie=n.get(ge[Ge]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Ue(I)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ge=0;Ge<ge.length;Ge++){let ke=ge[Ge];ee.__webglColorRenderbuffer[Ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[Ge]);let Ie=s.convert(ke.format,ke.colorSpace),ve=s.convert(ke.type),we=x(ke.internalFormat,Ie,ve,ke.colorSpace,I.isXRRenderTarget===!0),ht=ye(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,we,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,ee.__webglColorRenderbuffer[Ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),le(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ae(i.TEXTURE_CUBE_MAP,C);for(let Ge=0;Ge<6;Ge++)if(C.mipmaps&&C.mipmaps.length>0)for(let ke=0;ke<C.mipmaps.length;ke++)te(ee.__webglFramebuffer[Ge][ke],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,ke);else te(ee.__webglFramebuffer[Ge],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0);g(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Ge=0,ke=ge.length;Ge<ke;Ge++){let Ie=ge[Ge],ve=n.get(Ie);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),ae(i.TEXTURE_2D,Ie),te(ee.__webglFramebuffer,I,Ie,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,0),g(Ie)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Ge=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ge=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ge,re.__webglTexture),ae(Ge,C),C.mipmaps&&C.mipmaps.length>0)for(let ke=0;ke<C.mipmaps.length;ke++)te(ee.__webglFramebuffer[ke],I,C,i.COLOR_ATTACHMENT0,Ge,ke);else te(ee.__webglFramebuffer,I,C,i.COLOR_ATTACHMENT0,Ge,0);g(C)&&p(Ge),t.unbindTexture()}I.depthBuffer&&Ne(I)}function Q(I){let C=I.textures;for(let ee=0,re=C.length;ee<re;ee++){let ge=C[ee];if(g(ge)){let de=y(I),ze=n.get(ge).__webglTexture;t.bindTexture(de,ze),p(de),t.unbindTexture()}}}let fe=[],N=[];function We(I){if(I.samples>0){if(Ue(I)===!1){let C=I.textures,ee=I.width,re=I.height,ge=i.COLOR_BUFFER_BIT,de=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(I),Ge=C.length>1;if(Ge)for(let ke=0;ke<C.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ke=0;ke<C.length;ke++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);let Ie=n.get(C[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,ee,re,0,0,ee,re,ge,i.NEAREST),c===!0&&(fe.length=0,N.length=0,fe.push(i.COLOR_ATTACHMENT0+ke),I.depthBuffer&&I.resolveDepthBuffer===!1&&(fe.push(de),N.push(de),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ge)for(let ke=0;ke<C.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);let Ie=n.get(C[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let C=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ye(I){return Math.min(r.maxSamples,I.samples)}function Ue(I){let C=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function he(I){let C=o.render.frame;u.get(I)!==C&&(u.set(I,C),I.update())}function tt(I,C){let ee=I.colorSpace,re=I.format,ge=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==kn&&ee!==Wr&&(kt.getTransfer(ee)===Yt?(re!==Ai||ge!==yr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),C}function Le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=P,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=Te,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ue}function Sw(i,e){function t(n,r=Wr){let s,o=kt.getTransfer(r);if(n===yr)return i.UNSIGNED_BYTE;if(n===Gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Z0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===K0)return i.BYTE;if(n===$0)return i.SHORT;if(n===la)return i.UNSIGNED_SHORT;if(n===Vh)return i.INT;if(n===ir)return i.UNSIGNED_INT;if(n===ji)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===J0)return i.ALPHA;if(n===Q0)return i.RGB;if(n===Ai)return i.RGBA;if(n===ep)return i.LUMINANCE;if(n===tp)return i.LUMINANCE_ALPHA;if(n===ao)return i.DEPTH_COMPONENT;if(n===go)return i.DEPTH_STENCIL;if(n===qh)return i.RED;if(n===Xh)return i.RED_INTEGER;if(n===np)return i.RG;if(n===jh)return i.RG_INTEGER;if(n===Yh)return i.RGBA_INTEGER;if(n===xc||n===bc||n===yc||n===wc)if(o===Yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eu||n===Mu||n===Su||n===Tu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Eu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Su)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Au||n===Ru||n===Cu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Au||n===Ru)return o===Yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Cu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pu||n===Iu||n===Lu||n===Du||n===Fu||n===Nu||n===Uu||n===zu||n===ku||n===Ou||n===Bu||n===Hu||n===Vu||n===Gu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Iu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Du)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ku)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ou)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gu)return o===Yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===Wu||n===qu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_c)return o===Yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ip||n===Xu||n===ju||n===Yu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ch=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tw={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tw)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rw=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new wn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:Aw,fragmentShader:Rw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends jr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=new lh,g=t.getContextAttributes(),p=null,y=null,x=[],b=[],E=new xe,M=null,T=new Wt;T.viewport=new yt;let A=new Wt;A.viewport=new yt;let _=[T,A],w=new ch,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=x[W];return Y===void 0&&(Y=new sa,x[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=x[W];return Y===void 0&&(Y=new sa,x[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=x[W];return Y===void 0&&(Y=new sa,x[W]=Y),Y.getHandSpace()};function D(W){let Y=b.indexOf(W.inputSource);if(Y===-1)return;let te=x[Y];te!==void 0&&(te.update(W.inputSource,W.frame,l||o),te.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",P);for(let W=0;W<x.length;W++){let Y=b[W];Y!==null&&(b[W]=null,x[W].disconnect(Y))}R=null,F=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,r=null,y=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",H),r.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){let Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Kt(d.framebufferWidth,d.framebufferHeight,{format:Ai,type:yr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,te=null,le=null;g.depth&&(le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=g.stencil?go:ao,te=g.stencil?mo:ir);let Ce={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Ce),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Kt(f.textureWidth,f.textureHeight,{format:Ai,type:yr,depthTexture:new Ms(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(W){for(let Y=0;Y<W.removed.length;Y++){let te=W.removed[Y],le=b.indexOf(te);le>=0&&(b[le]=null,x[le].disconnect(te))}for(let Y=0;Y<W.added.length;Y++){let te=W.added[Y],le=b.indexOf(te);if(le===-1){for(let Ne=0;Ne<x.length;Ne++)if(Ne>=b.length){b.push(te),le=Ne;break}else if(b[Ne]===null){b[Ne]=te,le=Ne;break}if(le===-1)break}let Ce=x[le];Ce&&Ce.connect(te)}}let z=new L,j=new L;function q(W,Y,te){z.setFromMatrixPosition(Y.matrixWorld),j.setFromMatrixPosition(te.matrixWorld);let le=z.distanceTo(j),Ce=Y.projectionMatrix.elements,Ne=te.projectionMatrix.elements,Te=Ce[14]/(Ce[10]-1),Je=Ce[14]/(Ce[10]+1),Q=(Ce[9]+1)/Ce[5],fe=(Ce[9]-1)/Ce[5],N=(Ce[8]-1)/Ce[0],We=(Ne[8]+1)/Ne[0],ye=Te*N,Ue=Te*We,he=le/(-N+We),tt=he*-N;if(Y.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(tt),W.translateZ(he),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ce[10]===-1)W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Le=Te+he,I=Je+he,C=ye-tt,ee=Ue+(le-tt),re=Q*Je/I*Le,ge=fe*Je/I*Le;W.projectionMatrix.makePerspective(C,ee,re,ge,Le,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Z(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Y=W.near,te=W.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(te=v.depthFar)),w.near=A.near=T.near=Y,w.far=A.far=T.far=te,(R!==w.near||F!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,F=w.far),T.layers.mask=W.layers.mask|2,A.layers.mask=W.layers.mask|4,w.layers.mask=T.layers.mask|A.layers.mask;let le=W.parent,Ce=w.cameras;Z(w,le);for(let Ne=0;Ne<Ce.length;Ne++)Z(Ce[Ne],le);Ce.length===2?q(w,T,A):w.projectionMatrix.copy(T.projectionMatrix),J(W,w,le)};function J(W,Y,te){te===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(te.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=bo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let ce=null;function ae(W,Y){if(u=Y.getViewerPose(l||o),m=Y,u!==null){let te=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let le=!1;te.length!==w.cameras.length&&(w.cameras.length=0,le=!0);for(let Ne=0;Ne<te.length;Ne++){let Te=te[Ne],Je=null;if(d!==null)Je=d.getViewport(Te);else{let fe=h.getViewSubImage(f,Te);Je=fe.viewport,Ne===0&&(e.setRenderTargetTextures(y,fe.colorTexture,f.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(y))}let Q=_[Ne];Q===void 0&&(Q=new Wt,Q.layers.enable(Ne),Q.viewport=new yt,_[Ne]=Q),Q.matrix.fromArray(Te.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Te.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Je.x,Je.y,Je.width,Je.height),Ne===0&&(w.matrix.copy(Q.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),le===!0&&w.cameras.push(Q)}let Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let Ne=h.getDepthInformation(te[0]);Ne&&Ne.isValid&&Ne.texture&&v.init(e,Ne,r.renderState)}}for(let te=0;te<x.length;te++){let le=b[te],Ce=x[te];le!==null&&Ce!==void 0&&Ce.update(le,Y,l||o)}ce&&ce(W,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let _e=new cp;_e.setAnimationLoop(ae),this.setAnimationLoop=function(W){ce=W},this.dispose=function(){}}},xs=new gi,Cw=new dt;function Pw(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ap(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),x=y.envMap,b=y.envMapRotation;x&&(g.envMap.value=x,xs.copy(b),xs.x*=-1,xs.y*=-1,xs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),g.envMapRotation.value.setFromMatrix4(Cw.makeRotationFromEuler(xs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Iw(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function l(y,x){let b=r[y.id];b===void 0&&(m(y),b=u(y),r[y.id]=b,y.addEventListener("dispose",g));let E=x.program;n.updateUBOMapping(y,E);let M=e.render.frame;s[y.id]!==M&&(f(y),s[y.id]=M)}function u(y){let x=h();y.__bindingPointIndex=x;let b=i.createBuffer(),E=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=r[y.id],b=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,T=b.length;M<T;M++){let A=Array.isArray(b[M])?b[M]:[b[M]];for(let _=0,w=A.length;_<w;_++){let R=A[_];if(d(R,M,_,E)===!0){let F=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],H=0;for(let P=0;P<D.length;P++){let z=D[P],j=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+H,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,b,E){let M=y.value,T=x+"_"+b;if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:E[T]=M.clone(),!0;{let A=E[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[T]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(y){let x=y.uniforms,b=0,E=16;for(let T=0,A=x.length;T<A;T++){let _=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,R=_.length;w<R;w++){let F=_[w],D=Array.isArray(F.value)?F.value:[F.value];for(let H=0,P=D.length;H<P;H++){let z=D[H],j=v(z),q=b%E,Z=q%j.boundary,J=q+Z;b+=Z,J!==0&&E-J<j.storage&&(b+=E-J),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=j.storage}}}let M=b%E;return M>0&&(b+=E-M),y.__size=b,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var ni=class{constructor(e={}){let{canvas:t=Uv(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=Ri,this.toneMappingExposure=1;let b=this,E=!1,M=0,T=0,A=null,_=-1,w=null,R=new yt,F=new yt,D=null,H=new et(0),P=0,z=t.width,j=t.height,q=1,Z=null,J=null,ce=new yt(0,0,z,j),ae=new yt(0,0,z,j),_e=!1,W=new fa,Y=!1,te=!1,le=new dt,Ce=new dt,Ne=new L,Te=new yt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function fe(){return A===null?q:1}let N=n;function We(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",je,!1),N===null){let O="webgl2";if(N=We(O,S),N===null)throw We(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ye,Ue,he,tt,Le,I,C,ee,re,ge,de,ze,Ge,ke,Ie,ve,we,ht,nt,Ke,Ye,lt,ut,G;function De(){ye=new jb(N),ye.init(),lt=new Sw(N,ye),Ue=new Hb(N,ye,e,lt),he=new _w(N,ye),Ue.reverseDepthBuffer&&f&&he.buffers.depth.setReversed(!0),tt=new $b(N),Le=new lw,I=new Mw(N,ye,he,Le,Ue,lt,tt),C=new Gb(b),ee=new Xb(b),re=new ix(N),ut=new Ob(N,re),ge=new Yb(N,re,tt,ut),de=new Jb(N,ge,re,tt),nt=new Zb(N,Ue,I),ve=new Vb(Le),ze=new cw(b,C,ee,ye,Ue,ut,ve),Ge=new Pw(b,Le),ke=new hw,Ie=new vw(ye),ht=new kb(b,C,ee,he,de,d,c),we=new yw(b,de,Ue),G=new Iw(N,tt,Ue,he),Ke=new Bb(N,ye,tt),Ye=new Kb(N,ye,tt),tt.programs=ze.programs,b.capabilities=Ue,b.extensions=ye,b.properties=Le,b.renderLists=ke,b.shadowMap=we,b.state=he,b.info=tt}De();let oe=new uh(b,N);this.xr=oe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=ye.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ye.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(z,j,!1))},this.getSize=function(S){return S.set(z,j)},this.setSize=function(S,O,U=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,j=O,t.width=Math.floor(S*q),t.height=Math.floor(O*q),U===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(z*q,j*q).floor()},this.setDrawingBufferSize=function(S,O,U){z=S,j=O,q=U,t.width=Math.floor(S*U),t.height=Math.floor(O*U),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(ce)},this.setViewport=function(S,O,U,V){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,O,U,V),he.viewport(R.copy(ce).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(ae)},this.setScissor=function(S,O,U,V){S.isVector4?ae.set(S.x,S.y,S.z,S.w):ae.set(S,O,U,V),he.scissor(F.copy(ae).multiplyScalar(q).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){he.setScissorTest(_e=S)},this.setOpaqueSort=function(S){Z=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor.apply(ht,arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha.apply(ht,arguments)},this.clear=function(S=!0,O=!0,U=!0){let V=0;if(S){let B=!1;if(A!==null){let se=A.texture.format;B=se===Yh||se===jh||se===Xh}if(B){let se=A.texture.type,me=se===yr||se===ir||se===la||se===mo||se===Gh||se===Wh,Be=ht.getClearColor(),Ve=ht.getClearAlpha(),st=Be.r,mt=Be.g,rt=Be.b;me?(m[0]=st,m[1]=mt,m[2]=rt,m[3]=Ve,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=st,v[1]=mt,v[2]=rt,v[3]=Ve,N.clearBufferiv(N.COLOR,0,v))}else V|=N.COLOR_BUFFER_BIT}O&&(V|=N.DEPTH_BUFFER_BIT),U&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",je,!1),ke.dispose(),Ie.dispose(),Le.dispose(),C.dispose(),ee.dispose(),de.dispose(),ut.dispose(),G.dispose(),ze.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ue),oe.removeEventListener("sessionend",be),X.stop()};function Ae(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function $e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=tt.autoReset,O=we.enabled,U=we.autoUpdate,V=we.needsUpdate,B=we.type;De(),tt.autoReset=S,we.enabled=O,we.autoUpdate=U,we.needsUpdate=V,we.type=B}function je(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function pt(S){let O=S.target;O.removeEventListener("dispose",pt),Pe(O)}function Pe(S){Re(S),Le.remove(S)}function Re(S){let O=Le.get(S).programs;O!==void 0&&(O.forEach(function(U){ze.releaseProgram(U)}),S.isShaderMaterial&&ze.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,U,V,B,se){O===null&&(O=Je);let me=B.isMesh&&B.matrixWorld.determinant()<0,Be=it(S,O,U,V,B);he.setMaterial(V,me);let Ve=U.index,st=1;if(V.wireframe===!0){if(Ve=ge.getWireframeAttribute(U),Ve===void 0)return;st=2}let mt=U.drawRange,rt=U.attributes.position,Et=mt.start*st,Gt=(mt.start+mt.count)*st;se!==null&&(Et=Math.max(Et,se.start*st),Gt=Math.min(Gt,(se.start+se.count)*st)),Ve!==null?(Et=Math.max(Et,0),Gt=Math.min(Gt,Ve.count)):rt!=null&&(Et=Math.max(Et,0),Gt=Math.min(Gt,rt.count));let jt=Gt-Et;if(jt<0||jt===1/0)return;ut.setup(B,V,Be,U,Ve);let pn,Ot=Ke;if(Ve!==null&&(pn=re.get(Ve),Ot=Ye,Ot.setIndex(pn)),B.isMesh)V.wireframe===!0?(he.setLineWidth(V.wireframeLinewidth*fe()),Ot.setMode(N.LINES)):Ot.setMode(N.TRIANGLES);else if(B.isLine){let ft=V.linewidth;ft===void 0&&(ft=1),he.setLineWidth(ft*fe()),B.isLineSegments?Ot.setMode(N.LINES):B.isLineLoop?Ot.setMode(N.LINE_LOOP):Ot.setMode(N.LINE_STRIP)}else B.isPoints?Ot.setMode(N.POINTS):B.isSprite&&Ot.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ot.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))Ot.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ft=B._multiDrawStarts,Pn=B._multiDrawCounts,qt=B._multiDrawCount,li=Ve?re.get(Ve).bytesPerElement:1,Nr=Le.get(V).currentProgram.getUniforms();for(let Hn=0;Hn<qt;Hn++)Nr.setValue(N,"_gl_DrawID",Hn),Ot.render(ft[Hn]/li,Pn[Hn])}else if(B.isInstancedMesh)Ot.renderInstances(Et,jt,B.count);else if(U.isInstancedBufferGeometry){let ft=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Pn=Math.min(U.instanceCount,ft);Ot.renderInstances(Et,jt,Pn)}else Ot.render(Et,jt)};function K(S,O,U){S.transparent===!0&&S.side===Lt&&S.forceSinglePass===!1?(S.side=on,S.needsUpdate=!0,Xe(S,O,U),S.side=qn,S.needsUpdate=!0,Xe(S,O,U),S.side=Lt):Xe(S,O,U)}this.compile=function(S,O,U=null){U===null&&(U=S),p=Ie.get(U),p.init(O),x.push(p),U.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==U&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let V=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let se=B.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){let Be=se[me];K(Be,U,B),V.add(Be)}else K(se,U,B),V.add(se)}),x.pop(),p=null,V},this.compileAsync=function(S,O,U=null){let V=this.compile(S,O,U);return new Promise(B=>{function se(){if(V.forEach(function(me){Le.get(me).currentProgram.isReady()&&V.delete(me)}),V.size===0){B(S);return}setTimeout(se,10)}ye.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let k=null;function $(S){k&&k(S)}function ue(){X.stop()}function be(){X.start()}let X=new cp;X.setAnimationLoop($),typeof self<"u"&&X.setContext(self),this.setAnimationLoop=function(S){k=S,oe.setAnimationLoop(S),S===null?X.stop():X.start()},oe.addEventListener("sessionstart",ue),oe.addEventListener("sessionend",be),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,O,A),p=Ie.get(S,x.length),p.init(O),x.push(p),Ce.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix(Ce),te=this.localClippingEnabled,Y=ve.init(this.clippingPlanes,te),g=ke.get(S,y.length),g.init(),y.push(g),oe.enabled===!0&&oe.isPresenting===!0){let se=b.xr.getDepthSensingMesh();se!==null&&pe(se,O,-1/0,b.sortObjects)}pe(S,O,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(Z,J),Q=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Q&&ht.addToRenderList(g,S),this.info.render.frame++,Y===!0&&ve.beginShadows();let U=p.state.shadowsArray;we.render(U,S,O),Y===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){let se=O.cameras;if(B.length>0)for(let me=0,Be=se.length;me<Be;me++){let Ve=se[me];Fe(V,B,S,Ve)}Q&&ht.render(S);for(let me=0,Be=se.length;me<Be;me++){let Ve=se[me];ne(g,S,Ve,Ve.viewport)}}else B.length>0&&Fe(V,B,S,O),Q&&ht.render(S),ne(g,S,O);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(b,S,O),ut.resetDefaultState(),_=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],Y===!0&&ve.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function pe(S,O,U,V){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)U=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||W.intersectsSprite(S)){V&&Te.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ce);let me=de.update(S),Be=S.material;Be.visible&&g.push(S,me,Be,U,Te.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||W.intersectsObject(S))){let me=de.update(S),Be=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Te.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Te.copy(me.boundingSphere.center)),Te.applyMatrix4(S.matrixWorld).applyMatrix4(Ce)),Array.isArray(Be)){let Ve=me.groups;for(let st=0,mt=Ve.length;st<mt;st++){let rt=Ve[st],Et=Be[rt.materialIndex];Et&&Et.visible&&g.push(S,me,Et,U,Te.z,rt)}}else Be.visible&&g.push(S,me,Be,U,Te.z,null)}}let se=S.children;for(let me=0,Be=se.length;me<Be;me++)pe(se[me],O,U,V)}function ne(S,O,U,V){let B=S.opaque,se=S.transmissive,me=S.transparent;p.setupLightsView(U),Y===!0&&ve.setGlobalState(b.clippingPlanes,U),V&&he.viewport(R.copy(V)),B.length>0&&Me(B,O,U),se.length>0&&Me(se,O,U),me.length>0&&Me(me,O,U),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Fe(S,O,U,V){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Kt(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?vn:yr,minFilter:hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let se=p.state.transmissionRenderTarget[V.id],me=V.viewport||R;se.setSize(me.z,me.w);let Be=b.getRenderTarget();b.setRenderTarget(se),b.getClearColor(H),P=b.getClearAlpha(),P<1&&b.setClearColor(16777215,.5),b.clear(),Q&&ht.render(U);let Ve=b.toneMapping;b.toneMapping=Ri;let st=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Y===!0&&ve.setGlobalState(b.clippingPlanes,V),Me(S,U,V),I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se),ye.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let rt=0,Et=O.length;rt<Et;rt++){let Gt=O[rt],jt=Gt.object,pn=Gt.geometry,Ot=Gt.material,ft=Gt.group;if(Ot.side===Lt&&jt.layers.test(V.layers)){let Pn=Ot.side;Ot.side=on,Ot.needsUpdate=!0,Se(jt,U,V,pn,Ot,ft),Ot.side=Pn,Ot.needsUpdate=!0,mt=!0}}mt===!0&&(I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se))}b.setRenderTarget(Be),b.setClearColor(H,P),st!==void 0&&(V.viewport=st),b.toneMapping=Ve}function Me(S,O,U){let V=O.isScene===!0?O.overrideMaterial:null;for(let B=0,se=S.length;B<se;B++){let me=S[B],Be=me.object,Ve=me.geometry,st=V===null?me.material:V,mt=me.group;Be.layers.test(U.layers)&&Se(Be,O,U,Ve,st,mt)}}function Se(S,O,U,V,B,se){S.onBeforeRender(b,O,U,V,B,se),S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(b,O,U,V,S,se),B.transparent===!0&&B.side===Lt&&B.forceSinglePass===!1?(B.side=on,B.needsUpdate=!0,b.renderBufferDirect(U,O,V,B,S,se),B.side=qn,B.needsUpdate=!0,b.renderBufferDirect(U,O,V,B,S,se),B.side=Lt):b.renderBufferDirect(U,O,V,B,S,se),S.onAfterRender(b,O,U,V,B,se)}function Xe(S,O,U){O.isScene!==!0&&(O=Je);let V=Le.get(S),B=p.state.lights,se=p.state.shadowsArray,me=B.state.version,Be=ze.getParameters(S,B.state,se,O,U),Ve=ze.getProgramCacheKey(Be),st=V.programs;V.environment=S.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(S.isMeshStandardMaterial?ee:C).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,st===void 0&&(S.addEventListener("dispose",pt),st=new Map,V.programs=st);let mt=st.get(Ve);if(mt!==void 0){if(V.currentProgram===mt&&V.lightsStateVersion===me)return qe(S,Be),mt}else Be.uniforms=ze.getUniforms(S),S.onBeforeCompile(Be,b),mt=ze.acquireProgram(Be,Ve),st.set(Ve,mt),V.uniforms=Be.uniforms;let rt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(rt.clippingPlanes=ve.uniform),qe(S,Be),V.needsLights=ie(S),V.lightsStateVersion=me,V.needsLights&&(rt.ambientLightColor.value=B.state.ambient,rt.lightProbe.value=B.state.probe,rt.directionalLights.value=B.state.directional,rt.directionalLightShadows.value=B.state.directionalShadow,rt.spotLights.value=B.state.spot,rt.spotLightShadows.value=B.state.spotShadow,rt.rectAreaLights.value=B.state.rectArea,rt.ltc_1.value=B.state.rectAreaLTC1,rt.ltc_2.value=B.state.rectAreaLTC2,rt.pointLights.value=B.state.point,rt.pointLightShadows.value=B.state.pointShadow,rt.hemisphereLights.value=B.state.hemi,rt.directionalShadowMap.value=B.state.directionalShadowMap,rt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,rt.spotShadowMap.value=B.state.spotShadowMap,rt.spotLightMatrix.value=B.state.spotLightMatrix,rt.spotLightMap.value=B.state.spotLightMap,rt.pointShadowMap.value=B.state.pointShadowMap,rt.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=mt,V.uniformsList=null,mt}function Qe(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=uo.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function qe(S,O){let U=Le.get(S);U.outputColorSpace=O.outputColorSpace,U.batching=O.batching,U.batchingColor=O.batchingColor,U.instancing=O.instancing,U.instancingColor=O.instancingColor,U.instancingMorph=O.instancingMorph,U.skinning=O.skinning,U.morphTargets=O.morphTargets,U.morphNormals=O.morphNormals,U.morphColors=O.morphColors,U.morphTargetsCount=O.morphTargetsCount,U.numClippingPlanes=O.numClippingPlanes,U.numIntersection=O.numClipIntersection,U.vertexAlphas=O.vertexAlphas,U.vertexTangents=O.vertexTangents,U.toneMapping=O.toneMapping}function it(S,O,U,V,B){O.isScene!==!0&&(O=Je),I.resetTextureUnits();let se=O.fog,me=V.isMeshStandardMaterial?O.environment:null,Be=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:kn,Ve=(V.isMeshStandardMaterial?ee:C).get(V.envMap||me),st=V.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,mt=!!U.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),rt=!!U.morphAttributes.position,Et=!!U.morphAttributes.normal,Gt=!!U.morphAttributes.color,jt=Ri;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(jt=b.toneMapping);let pn=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ot=pn!==void 0?pn.length:0,ft=Le.get(V),Pn=p.state.lights;if(Y===!0&&(te===!0||S!==w)){let In=S===w&&V.id===_;ve.setState(V,S,In)}let qt=!1;V.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Pn.state.version||ft.outputColorSpace!==Be||B.isBatchedMesh&&ft.batching===!1||!B.isBatchedMesh&&ft.batching===!0||B.isBatchedMesh&&ft.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ft.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ft.instancing===!1||!B.isInstancedMesh&&ft.instancing===!0||B.isSkinnedMesh&&ft.skinning===!1||!B.isSkinnedMesh&&ft.skinning===!0||B.isInstancedMesh&&ft.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ft.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ft.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ft.instancingMorph===!1&&B.morphTexture!==null||ft.envMap!==Ve||V.fog===!0&&ft.fog!==se||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==ve.numPlanes||ft.numIntersection!==ve.numIntersection)||ft.vertexAlphas!==st||ft.vertexTangents!==mt||ft.morphTargets!==rt||ft.morphNormals!==Et||ft.morphColors!==Gt||ft.toneMapping!==jt||ft.morphTargetsCount!==Ot)&&(qt=!0):(qt=!0,ft.__version=V.version);let li=ft.currentProgram;qt===!0&&(li=Xe(V,O,B));let Nr=!1,Hn=!1,Mi=!1,nn=li.getUniforms(),ui=ft.uniforms;if(he.useProgram(li.program)&&(Nr=!0,Hn=!0,Mi=!0),V.id!==_&&(_=V.id,Hn=!0),Nr||w!==S){he.buffers.depth.getReversed()?(le.copy(S.projectionMatrix),kv(le),Ov(le),nn.setValue(N,"projectionMatrix",le)):nn.setValue(N,"projectionMatrix",S.projectionMatrix),nn.setValue(N,"viewMatrix",S.matrixWorldInverse);let Vn=nn.map.cameraPosition;Vn!==void 0&&Vn.setValue(N,Ne.setFromMatrixPosition(S.matrixWorld)),Ue.logarithmicDepthBuffer&&nn.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&nn.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,Hn=!0,Mi=!0)}if(B.isSkinnedMesh){nn.setOptional(N,B,"bindMatrix"),nn.setOptional(N,B,"bindMatrixInverse");let In=B.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),nn.setValue(N,"boneTexture",In.boneTexture,I))}B.isBatchedMesh&&(nn.setOptional(N,B,"batchingTexture"),nn.setValue(N,"batchingTexture",B._matricesTexture,I),nn.setOptional(N,B,"batchingIdTexture"),nn.setValue(N,"batchingIdTexture",B._indirectTexture,I),nn.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&nn.setValue(N,"batchingColorTexture",B._colorsTexture,I));let Ur=U.morphAttributes;if((Ur.position!==void 0||Ur.normal!==void 0||Ur.color!==void 0)&&nt.update(B,U,li),(Hn||ft.receiveShadow!==B.receiveShadow)&&(ft.receiveShadow=B.receiveShadow,nn.setValue(N,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ui.envMap.value=Ve,ui.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(ui.envMapIntensity.value=O.environmentIntensity),Hn&&(nn.setValue(N,"toneMappingExposure",b.toneMappingExposure),ft.needsLights&&Oe(ui,Mi),se&&V.fog===!0&&Ge.refreshFogUniforms(ui,se),Ge.refreshMaterialUniforms(ui,V,q,j,p.state.transmissionRenderTarget[S.id]),uo.upload(N,Qe(ft),ui,I)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(uo.upload(N,Qe(ft),ui,I),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&nn.setValue(N,"center",B.center),nn.setValue(N,"modelViewMatrix",B.modelViewMatrix),nn.setValue(N,"normalMatrix",B.normalMatrix),nn.setValue(N,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let In=V.uniformsGroups;for(let Vn=0,Si=In.length;Vn<Si;Vn++){let Bs=In[Vn];G.update(Bs,li),G.bind(Bs,li)}}return li}function Oe(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function ie(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,O,U){Le.get(S.texture).__webglTexture=O,Le.get(S.depthTexture).__webglTexture=U;let V=Le.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=U===void 0,V.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let U=Le.get(S);U.__webglFramebuffer=O,U.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,U=0){A=S,M=O,T=U;let V=!0,B=null,se=!1,me=!1;if(S){let Ve=Le.get(S);if(Ve.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(Ve.__webglFramebuffer===void 0)I.setupRenderTarget(S);else if(Ve.__hasExternalTextures)I.rebindTextures(S,Le.get(S.texture).__webglTexture,Le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let rt=S.depthTexture;if(Ve.__boundDepthTexture!==rt){if(rt!==null&&Le.has(rt)&&(S.width!==rt.image.width||S.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(S)}}let st=S.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(me=!0);let mt=Le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(mt[O])?B=mt[O][U]:B=mt[O],se=!0):S.samples>0&&I.useMultisampledRTT(S)===!1?B=Le.get(S).__webglMultisampledFramebuffer:Array.isArray(mt)?B=mt[U]:B=mt,R.copy(S.viewport),F.copy(S.scissor),D=S.scissorTest}else R.copy(ce).multiplyScalar(q).floor(),F.copy(ae).multiplyScalar(q).floor(),D=_e;if(he.bindFramebuffer(N.FRAMEBUFFER,B)&&V&&he.drawBuffers(S,B),he.viewport(R),he.scissor(F),he.setScissorTest(D),se){let Ve=Le.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ve.__webglTexture,U)}else if(me){let Ve=Le.get(S.texture),st=O||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.__webglTexture,U||0,st)}_=-1},this.readRenderTargetPixels=function(S,O,U,V,B,se,me){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(Be=Be[me]),Be){he.bindFramebuffer(N.FRAMEBUFFER,Be);try{let Ve=S.texture,st=Ve.format,mt=Ve.type;if(!Ue.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-V&&U>=0&&U<=S.height-B&&N.readPixels(O,U,V,B,lt.convert(st),lt.convert(mt),se)}finally{let Ve=A!==null?Le.get(A).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(S,O,U,V,B,se,me){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(Be=Be[me]),Be){let Ve=S.texture,st=Ve.format,mt=Ve.type;if(!Ue.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-V&&U>=0&&U<=S.height-B){he.bindFramebuffer(N.FRAMEBUFFER,Be);let rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.bufferData(N.PIXEL_PACK_BUFFER,se.byteLength,N.STREAM_READ),N.readPixels(O,U,V,B,lt.convert(st),lt.convert(mt),0);let Et=A!==null?Le.get(A).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,Et);let Gt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await zv(N,Gt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,se),N.deleteBuffer(rt),N.deleteSync(Gt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,U=0){S.isTexture!==!0&&(ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let V=Math.pow(2,-U),B=Math.floor(S.image.width*V),se=Math.floor(S.image.height*V),me=O!==null?O.x:0,Be=O!==null?O.y:0;I.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,U,0,0,me,Be,B,se),he.unbindTexture()},this.copyTextureToTexture=function(S,O,U=null,V=null,B=0){S.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],O=arguments[2],B=arguments[3]||0,U=null);let se,me,Be,Ve,st,mt,rt,Et,Gt,jt=S.isCompressedTexture?S.mipmaps[B]:S.image;U!==null?(se=U.max.x-U.min.x,me=U.max.y-U.min.y,Be=U.isBox3?U.max.z-U.min.z:1,Ve=U.min.x,st=U.min.y,mt=U.isBox3?U.min.z:0):(se=jt.width,me=jt.height,Be=jt.depth||1,Ve=0,st=0,mt=0),V!==null?(rt=V.x,Et=V.y,Gt=V.z):(rt=0,Et=0,Gt=0);let pn=lt.convert(O.format),Ot=lt.convert(O.type),ft;O.isData3DTexture?(I.setTexture3D(O,0),ft=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),ft=N.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),ft=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);let Pn=N.getParameter(N.UNPACK_ROW_LENGTH),qt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),li=N.getParameter(N.UNPACK_SKIP_PIXELS),Nr=N.getParameter(N.UNPACK_SKIP_ROWS),Hn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,jt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,st),N.pixelStorei(N.UNPACK_SKIP_IMAGES,mt);let Mi=S.isDataArrayTexture||S.isData3DTexture,nn=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let ui=Le.get(S),Ur=Le.get(O),In=Le.get(ui.__renderTarget),Vn=Le.get(Ur.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,In.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Si=0;Si<Be;Si++)Mi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(S).__webglTexture,B,mt+Si),S.isDepthTexture?(nn&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(O).__webglTexture,B,Gt+Si),N.blitFramebuffer(Ve,st,se,me,rt,Et,se,me,N.DEPTH_BUFFER_BIT,N.NEAREST)):nn?N.copyTexSubImage3D(ft,B,rt,Et,Gt+Si,Ve,st,se,me):N.copyTexSubImage2D(ft,B,rt,Et,Gt+Si,Ve,st,se,me);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else nn?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(ft,B,rt,Et,Gt,se,me,Be,pn,Ot,jt.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(ft,B,rt,Et,Gt,se,me,Be,pn,jt.data):N.texSubImage3D(ft,B,rt,Et,Gt,se,me,Be,pn,Ot,jt):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,rt,Et,se,me,pn,Ot,jt.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,rt,Et,jt.width,jt.height,pn,jt.data):N.texSubImage2D(N.TEXTURE_2D,B,rt,Et,se,me,pn,Ot,jt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,li),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Hn),B===0&&O.generateMipmaps&&N.generateMipmap(ft),he.unbindTexture()},this.copyTextureToTexture3D=function(S,O,U=null,V=null,B=0){return S.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),U=arguments[0]||null,V=arguments[1]||null,S=arguments[2],O=arguments[3],B=arguments[4]||0),ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,U,V,B)},this.initRenderTarget=function(S){Le.get(S).__webglFramebuffer===void 0&&I.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?I.setTextureCube(S,0):S.isData3DTexture?I.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?I.setTexture2DArray(S,0):I.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){M=0,T=0,A=null,he.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};var rn=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new L,ma=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),r=Qt(r,this.array),s=Qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var E0=new L,M0=new yt,S0=new yt,Lw=new L,T0=new dt,sc=new L,su=new mi,A0=new dt,ou=new Es,Pc=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Td,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingSphere.expandByPoint(sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),su.copy(this.boundingSphere),su.applyMatrix4(r),e.ray.intersectsSphere(su)!==!1&&(A0.copy(r).invert(),ou.copy(e.ray).applyMatrix4(A0),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ou)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lv?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;M0.fromBufferAttribute(r.attributes.skinIndex,e),S0.fromBufferAttribute(r.attributes.skinWeight,e),E0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=S0.getComponent(s);if(o!==0){let a=M0.getComponent(s);T0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Lw.copy(E0).applyMatrix4(T0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ga=class extends cn{constructor(){super(),this.isBone=!0,this.type="Bone"}},rr=class extends wn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=zn,u=zn,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},R0=new dt,Dw=new dt,Ic=class i{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Dw;R0.multiplyMatrices(a,t[s]),R0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rr(t,e,e,Ai,ji);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ga),this.bones.push(o),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},sr=class extends At{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new dt,C0=new dt,oc=[],P0=new fn,Fw=new dt,Zo=new He,Jo=new mi,Yr=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),P0.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(P0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,no),Jo.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),e.ray.intersectsSphere(Jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,no),C0.multiplyMatrices(n,no),Zo.matrixWorld=C0,Zo.raycast(e,oc);for(let o=0,a=oc.length;o<a;o++){let c=oc[o];c.instanceId=s,c.object=this,t.push(c)}oc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(r*this.count),r,this.count,qh,ji));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ss=class extends Qn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lc=new L,Dc=new L,I0=new dt,Qo=new Es,ac=new mi,au=new L,L0=new L,wo=class extends cn{constructor(e=new Mt,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Lc.fromBufferAttribute(t,r-1),Dc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Lc.distanceTo(Dc);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),ac.radius+=s,e.ray.intersectsSphere(ac)===!1)return;I0.copy(r).invert(),Qo.copy(e.ray).applyMatrix4(I0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=u.getX(v),y=u.getX(v+1),x=cc(this,e,Qo,c,p,y);x&&t.push(x)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),p=cc(this,e,Qo,c,v,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=cc(this,e,Qo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=cc(this,e,Qo,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function cc(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Lc.fromBufferAttribute(o,r),Dc.fromBufferAttribute(o,s),t.distanceSqToSegment(Lc,Dc,au,L0)>n)return;au.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(au);if(!(c<e.near||c>e.far))return{distance:c,point:L0.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var D0=new L,F0=new L,Ts=class extends wo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)D0.fromBufferAttribute(t,r),F0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+D0.distanceTo(F0);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fc=class extends wo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},As=class extends Qn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},N0=new dt,hh=new Es,lc=new mi,uc=new L,vi=class extends cn{constructor(e=new Mt,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),lc.radius+=s,e.ray.intersectsSphere(lc)===!1)return;N0.copy(r).invert(),hh.copy(e.ray).applyMatrix4(N0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);uc.fromBufferAttribute(h,g),U0(uc,g,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)uc.fromBufferAttribute(h,m),U0(uc,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function U0(i,e,t,n,r,s,o){let a=hh.distanceSqToPoint(i);if(a<t){let c=new L;hh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Dn=class extends wn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new xe:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,r=[],s=[],o=[],a=new L,c=new dt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Mn(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Mn(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},va=class extends Pi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fh=class extends va{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var hc=new L,cu=new ef,lu=new ef,uu=new ef,wr=class extends Pi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(hc.subVectors(r[0],r[1]).add(r[0]),l=hc);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(hc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=hc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),cu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),lu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),uu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),lu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),uu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(cu.calc(c),lu.calc(c),uu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function z0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Nw(i,e){let t=1-i;return t*t*e}function Uw(i,e){return 2*(1-i)*i*e}function zw(i,e){return i*i*e}function oa(i,e,t,n){return Nw(i,e)+Uw(i,t)+zw(i,n)}function kw(i,e){let t=1-i;return t*t*t*e}function Ow(i,e){let t=1-i;return 3*t*t*i*e}function Bw(i,e){return 3*(1-i)*i*i*e}function Hw(i,e){return i*i*i*e}function aa(i,e,t,n,r){return kw(i,e)+Ow(i,t)+Bw(i,n)+Hw(i,r)}var Nc=class extends Pi{constructor(e=new xe,t=new xe,n=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new xe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,r.x,s.x,o.x,a.x),aa(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dh=class extends Pi{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,r.x,s.x,o.x,a.x),aa(e,r.y,s.y,o.y,a.y),aa(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends Pi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ph=class extends Pi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends Pi{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(oa(e,r.x,s.x,o.x),oa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mh=class extends Pi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(oa(e,r.x,s.x,o.x),oa(e,r.y,s.y,o.y),oa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(z0(a,c.x,l.x,u.x,h.x),z0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new xe().fromArray(r))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:fh,CatmullRomCurve3:wr,CubicBezierCurve:Nc,CubicBezierCurve3:dh,EllipseCurve:va,LineCurve:Uc,LineCurve3:ph,QuadraticBezierCurve:zc,QuadraticBezierCurve3:mh,SplineCurve:kc}),vh=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new gh[r.type]().fromJSON(r))}return this}},Rs=class extends vh{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uc(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new zc(this.currentPoint.clone(),new xe(e,t),new xe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Nc(this.currentPoint.clone(),new xe(e,t),new xe(n,r),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new kc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new va(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xh=class i extends Mt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Mn(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,f=new xe,d=new L,m=new L,v=new L,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=t;y++){let x=n+y*u*r,b=Math.sin(x),E=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*b,h.y=e[M].y,h.z=e[M].x*E,o.push(h.x,h.y,h.z),f.x=y/t,f.y=M/(e.length-1),a.push(f.x,f.y);let T=c[3*M+0]*b,A=c[3*M+1],_=c[3*M+0]*E;l.push(T,A,_)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,E=b,M=b+e.length,T=b+e.length+1,A=b+1;s.push(E,M,A),s.push(T,A,M)}this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Oc=class i extends xh{constructor(e=1,t=1,n=4,r=8){let s=new Rs;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Cs=class i extends Mt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new L,u=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_o=class i extends Mt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function y(){let b=new L,E=new L,M=0,T=(t-e)/n;for(let A=0;A<=s;A++){let _=[],w=A/s,R=w*(t-e)+e;for(let F=0;F<=r;F++){let D=F/r,H=D*c+a,P=Math.sin(H),z=Math.cos(H);E.x=R*P,E.y=-w*n+g,E.z=R*z,h.push(E.x,E.y,E.z),b.set(P,T,z).normalize(),f.push(b.x,b.y,b.z),d.push(D,1-w),_.push(m++)}v.push(_)}for(let A=0;A<r;A++)for(let _=0;_<s;_++){let w=v[_][A],R=v[_+1][A],F=v[_+1][A+1],D=v[_][A+1];(e>0||_!==0)&&(u.push(w,R,D),M+=3),(t>0||_!==s-1)&&(u.push(R,F,D),M+=3)}l.addGroup(p,M,0),p+=M}function x(b){let E=m,M=new xe,T=new L,A=0,_=b===!0?e:t,w=b===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let R=m;for(let F=0;F<=r;F++){let H=F/r*c+a,P=Math.cos(H),z=Math.sin(H);T.x=_*z,T.y=g*w,T.z=_*P,h.push(T.x,T.y,T.z),f.push(0,w,0),M.x=P*.5+.5,M.y=z*.5*w+.5,d.push(M.x,M.y),m++}for(let F=0;F<r;F++){let D=E+F,H=R+F;b===!0?u.push(H,H+1,D):u.push(H+1,H,D),A+=3}l.addGroup(p,A,b===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fc=new L,dc=new L,hu=new L,pc=new tr,xa=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(co*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=pc;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),pc.getNormal(hu),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let x=(y+1)%3,b=h[y],E=h[x],M=pc[u[y]],T=pc[u[x]],A=`${b}_${E}`,_=`${E}_${b}`;_ in f&&f[_]?(hu.dot(f[_].normal)<=s&&(d.push(M.x,M.y,M.z),d.push(T.x,T.y,T.z)),f[_]=null):A in f||(f[A]={index0:l[y],index1:l[x],normal:hu.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];fc.fromBufferAttribute(a,v),dc.fromBufferAttribute(a,g),d.push(fc.x,fc.y,fc.z),d.push(dc.x,dc.y,dc.z)}this.setAttribute("position",new gt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Kr=class extends Rs{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Rs().fromJSON(r))}return this}},Vw={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=dp(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,d;if(n&&(s=jw(i,e,s,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let m=t;m<r;m+=t)h=i[m],f=i[m+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return ba(s,o,t,a,c,d,0),o}};function dp(i,e,t,n,r){let s,o;if(r===r_(i,e,t,n)>0)for(s=e;s<t;s+=n)o=k0(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=k0(s,i[s],i[s+1],o);return o&&Qc(o,o.next)&&(wa(o),o=o.next),o}function Ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qc(t,t.next)||un(t.prev,t,t.next)===0)){if(wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Jw(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Ww(i,n,r,s):Gw(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),wa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=qw(Ps(i),e,t),ba(i,e,t,n,r,s,2)):o===2&&Xw(i,e,t,n,r,s):ba(Ps(i),e,t,n,r,s,1);break}}}function Gw(i){let e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&so(r,a,s,c,o,l,m.x,m.y)&&un(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ww(i,e,t,n){let r=i.prev,s=i,o=i.next;if(un(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,g=u>h?u>f?u:f:h>f?h:f,p=bh(d,m,e,t,n),y=bh(v,g,e,t,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=p&&b&&b.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&so(a,u,c,h,l,f,x.x,x.y)&&un(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&so(a,u,c,h,l,f,b.x,b.y)&&un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&so(a,u,c,h,l,f,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&so(a,u,c,h,l,f,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qw(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Qc(r,s)&&pp(r,n,n.next,s)&&ya(r,s)&&ya(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),wa(n),wa(n.next),n=i=s),n=n.next}while(n!==i);return Ps(n)}function Xw(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t_(o,a)){let c=mp(o,a);o=Ps(o,o.next),c=Ps(c,c.next),ba(o,e,t,n,r,s,0),ba(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function jw(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=dp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(e_(l));for(r.sort(Yw),s=0;s<r.length;s++)t=Kw(r[s],t);return t}function Yw(i,e){return i.x-e.x}function Kw(i,e){let t=$w(i,e);if(!t)return e;let n=mp(t,i);return Ps(n,n.next),Ps(t,t.next)}function $w(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&so(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),ya(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&Zw(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function Zw(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function Jw(i,e,t,n){let r=i;do r.z===0&&(r.z=bh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Qw(r)}function Qw(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function bh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function e_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function so(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function t_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!n_(i,e)&&(ya(i,e)&&ya(e,i)&&i_(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||Qc(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qc(i,e){return i.x===e.x&&i.y===e.y}function pp(i,e,t,n){let r=gc(un(i,e,t)),s=gc(un(i,e,n)),o=gc(un(t,n,i)),a=gc(un(t,n,e));return!!(r!==s&&o!==a||r===0&&mc(i,t,e)||s===0&&mc(i,n,e)||o===0&&mc(t,i,n)||a===0&&mc(t,e,n))}function mc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gc(i){return i>0?1:i<0?-1:0}function n_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ya(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function i_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mp(i,e){let t=new yh(i.i,i.x,i.y),n=new yh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function k0(i,e,t,n){let r=new yh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r_(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Xr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];O0(e),B0(n,e);let o=e.length;t.forEach(O0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,B0(n,t[c]);let a=Vw.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function O0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function B0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bc=class i extends Mt{constructor(e=new Kr([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(r,3)),this.setAttribute("uv",new gt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:s_,x,b=!1,E,M,T,A;p&&(x=p.getSpacedPoints(u),b=!0,f=!1,E=p.computeFrenetFrames(u,!1),M=new L,T=new L,A=new L),f||(g=0,d=0,m=0,v=0);let _=a.extractPoints(l),w=_.shape,R=_.holes;if(!Xr.isClockWise(w)){w=w.reverse();for(let Q=0,fe=R.length;Q<fe;Q++){let N=R[Q];Xr.isClockWise(N)&&(R[Q]=N.reverse())}}let D=Xr.triangulateShape(w,R),H=w;for(let Q=0,fe=R.length;Q<fe;Q++){let N=R[Q];w=w.concat(N)}function P(Q,fe,N){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(fe,N)}let z=w.length,j=D.length;function q(Q,fe,N){let We,ye,Ue,he=Q.x-fe.x,tt=Q.y-fe.y,Le=N.x-Q.x,I=N.y-Q.y,C=he*he+tt*tt,ee=he*I-tt*Le;if(Math.abs(ee)>Number.EPSILON){let re=Math.sqrt(C),ge=Math.sqrt(Le*Le+I*I),de=fe.x-tt/re,ze=fe.y+he/re,Ge=N.x-I/ge,ke=N.y+Le/ge,Ie=((Ge-de)*I-(ke-ze)*Le)/(he*I-tt*Le);We=de+he*Ie-Q.x,ye=ze+tt*Ie-Q.y;let ve=We*We+ye*ye;if(ve<=2)return new xe(We,ye);Ue=Math.sqrt(ve/2)}else{let re=!1;he>Number.EPSILON?Le>Number.EPSILON&&(re=!0):he<-Number.EPSILON?Le<-Number.EPSILON&&(re=!0):Math.sign(tt)===Math.sign(I)&&(re=!0),re?(We=-tt,ye=he,Ue=Math.sqrt(C)):(We=he,ye=tt,Ue=Math.sqrt(C/2))}return new xe(We/Ue,ye/Ue)}let Z=[];for(let Q=0,fe=H.length,N=fe-1,We=Q+1;Q<fe;Q++,N++,We++)N===fe&&(N=0),We===fe&&(We=0),Z[Q]=q(H[Q],H[N],H[We]);let J=[],ce,ae=Z.concat();for(let Q=0,fe=R.length;Q<fe;Q++){let N=R[Q];ce=[];for(let We=0,ye=N.length,Ue=ye-1,he=We+1;We<ye;We++,Ue++,he++)Ue===ye&&(Ue=0),he===ye&&(he=0),ce[We]=q(N[We],N[Ue],N[he]);J.push(ce),ae=ae.concat(ce)}for(let Q=0;Q<g;Q++){let fe=Q/g,N=d*Math.cos(fe*Math.PI/2),We=m*Math.sin(fe*Math.PI/2)+v;for(let ye=0,Ue=H.length;ye<Ue;ye++){let he=P(H[ye],Z[ye],We);le(he.x,he.y,-N)}for(let ye=0,Ue=R.length;ye<Ue;ye++){let he=R[ye];ce=J[ye];for(let tt=0,Le=he.length;tt<Le;tt++){let I=P(he[tt],ce[tt],We);le(I.x,I.y,-N)}}}let _e=m+v;for(let Q=0;Q<z;Q++){let fe=f?P(w[Q],ae[Q],_e):w[Q];b?(T.copy(E.normals[0]).multiplyScalar(fe.x),M.copy(E.binormals[0]).multiplyScalar(fe.y),A.copy(x[0]).add(T).add(M),le(A.x,A.y,A.z)):le(fe.x,fe.y,0)}for(let Q=1;Q<=u;Q++)for(let fe=0;fe<z;fe++){let N=f?P(w[fe],ae[fe],_e):w[fe];b?(T.copy(E.normals[Q]).multiplyScalar(N.x),M.copy(E.binormals[Q]).multiplyScalar(N.y),A.copy(x[Q]).add(T).add(M),le(A.x,A.y,A.z)):le(N.x,N.y,h/u*Q)}for(let Q=g-1;Q>=0;Q--){let fe=Q/g,N=d*Math.cos(fe*Math.PI/2),We=m*Math.sin(fe*Math.PI/2)+v;for(let ye=0,Ue=H.length;ye<Ue;ye++){let he=P(H[ye],Z[ye],We);le(he.x,he.y,h+N)}for(let ye=0,Ue=R.length;ye<Ue;ye++){let he=R[ye];ce=J[ye];for(let tt=0,Le=he.length;tt<Le;tt++){let I=P(he[tt],ce[tt],We);b?le(I.x,I.y+x[u-1].y,x[u-1].x+N):le(I.x,I.y,h+N)}}}W(),Y();function W(){let Q=r.length/3;if(f){let fe=0,N=z*fe;for(let We=0;We<j;We++){let ye=D[We];Ce(ye[2]+N,ye[1]+N,ye[0]+N)}fe=u+g*2,N=z*fe;for(let We=0;We<j;We++){let ye=D[We];Ce(ye[0]+N,ye[1]+N,ye[2]+N)}}else{for(let fe=0;fe<j;fe++){let N=D[fe];Ce(N[2],N[1],N[0])}for(let fe=0;fe<j;fe++){let N=D[fe];Ce(N[0]+z*u,N[1]+z*u,N[2]+z*u)}}n.addGroup(Q,r.length/3-Q,0)}function Y(){let Q=r.length/3,fe=0;te(H,fe),fe+=H.length;for(let N=0,We=R.length;N<We;N++){let ye=R[N];te(ye,fe),fe+=ye.length}n.addGroup(Q,r.length/3-Q,1)}function te(Q,fe){let N=Q.length;for(;--N>=0;){let We=N,ye=N-1;ye<0&&(ye=Q.length-1);for(let Ue=0,he=u+g*2;Ue<he;Ue++){let tt=z*Ue,Le=z*(Ue+1),I=fe+We+tt,C=fe+ye+tt,ee=fe+ye+Le,re=fe+We+Le;Ne(I,C,ee,re)}}}function le(Q,fe,N){c.push(Q),c.push(fe),c.push(N)}function Ce(Q,fe,N){Te(Q),Te(fe),Te(N);let We=r.length/3,ye=y.generateTopUV(n,r,We-3,We-2,We-1);Je(ye[0]),Je(ye[1]),Je(ye[2])}function Ne(Q,fe,N,We){Te(Q),Te(fe),Te(We),Te(fe),Te(N),Te(We);let ye=r.length/3,Ue=y.generateSideWallUV(n,r,ye-6,ye-3,ye-2,ye-1);Je(Ue[0]),Je(Ue[1]),Je(Ue[3]),Je(Ue[1]),Je(Ue[2]),Je(Ue[3])}function Te(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function Je(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return o_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new gh[r.type]().fromJSON(r)),new i(n,e.options)}},s_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new xe(s,o),new xe(a,c),new xe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-h),new xe(f,1-m),new xe(v,1-p)]:[new xe(a,1-c),new xe(u,1-h),new xe(d,1-m),new xe(g,1-p)]}};function o_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Eo=class i extends Mt{constructor(e=new Kr([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(s,3)),this.setAttribute("uv",new gt(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;Xr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Xr.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=Xr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){let y=v[g],x=y[0]+h,b=y[1]+h,E=y[2]+h;n.push(x,b,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return a_(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function a_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Ii=class i extends Mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,f=new L,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],x=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let M=E/t;h.x=-e*Math.cos(r+M*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+M*s)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(M+b,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=u[p][y+1],b=u[p][y],E=u[p+1][y],M=u[p+1][y+1];(p!==0||o>0)&&d.push(x,b,M),(p!==n-1||c<Math.PI)&&d.push(b,E,M)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class i extends Mt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,y=(r+1)*d+m;o.push(v,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var An=class extends Qn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends An{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _a=class extends Qn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function vc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function c_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function l_(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function H0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function gp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var $r=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends $r{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rd:s=e,a=2*t-n;break;case Cd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rd:o=e,c=2*n-t;break;case Cd:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,b=d*g-d*v;for(let E=0;E!==a;++E)s[E]=p*o[u+E]+y*o[l+E]+x*o[c+E]+b*o[h+E];return s}},_h=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Eh=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Li=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vo:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&c_(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ll,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=xo;var Zr=class extends Li{constructor(e,t,n){super(e,t,n)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=vo;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Li{};Hc.prototype.ValueTypeName="color";var _r=class extends Li{};_r.prototype.ValueTypeName="number";var Mh=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Jn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Er=class extends Li{InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends Li{constructor(e,t,n){super(e,t,n)}};Jr.prototype.ValueTypeName="string";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=vo;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends Li{};Mr.prototype.ValueTypeName="vector";var Vc=class{constructor(e="",t=-1,n=[],r=uv){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ci(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(h_(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Li.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=l_(c);c=H0(c,1,u),l=H0(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new _r(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,v){if(d.length!==0){let g=[],p=[];gp(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let x=f[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}r.push(new _r(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Mr,d+".position",f,"pos",r),n(Er,d+".quaternion",f,"rot",r),n(Mr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function u_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _r;case"vector":case"vector2":case"vector3":case"vector4":return Mr;case"color":return Hc;case"quaternion":return Er;case"bool":case"boolean":return Zr;case"string":return Jr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function h_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=u_(i.type);if(i.times===void 0){let t=[],n=[];gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var qr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sh=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},f_=new Sh,Sr=class{constructor(e){this.manager=e!==void 0?e:f_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr={},Th=class extends Error{constructor(e,t){super(e),this.response=t}},Ea=class extends Sr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=qr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(gr[e]!==void 0){gr[e].push({onLoad:t,onProgress:n,onError:r});return}gr[e]=[],gr[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=gr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){y();function y(){h.read().then(({done:x,value:b})=>{if(x)p.close();else{v+=b.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let M=0,T=u.length;M<T;M++){let A=u[M];A.onProgress&&A.onProgress(E)}p.enqueue(b),y()}},x=>{p.error(x)})}}});return new Response(g)}else throw new Th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{qr.add(e,l);let u=gr[e];delete gr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=gr[e];if(u===void 0)throw this.manager.itemError(e),l;delete gr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ah=class extends Sr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=qr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ua("img");function c(){u(),qr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Gc=class extends Sr{constructor(e){super(e)}load(e,t,n,r){let s=new wn,o=new Ah(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Mo=class extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},or=class extends Mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fu=new dt,V0=new L,G0=new L,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;V0.setFromMatrixPosition(e.matrixWorld),t.position.copy(V0),G0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(G0),t.updateMatrixWorld(),fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rh=class extends Ma{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=bo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},So=class extends Mo{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},W0=new dt,ea=new L,du=new L,Ch=class extends Ma{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ea.setFromMatrixPosition(e.matrixWorld),n.position.copy(ea),du.copy(n.position),du.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(du),n.updateMatrixWorld(),r.makeTranslation(-ea.x,-ea.y,-ea.z),W0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(W0)}},Di=class extends Mo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ph=class extends Ma{constructor(){super(new ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Wc=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qc=class extends Sr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=qr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return qr.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),qr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});qr.add(e,c),s.manager.itemStart(e)}};var Xc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=q0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=q0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function q0(){return performance.now()}var tf="\\[\\]\\.:\\/",d_=new RegExp("["+tf+"]","g"),nf="[^"+tf+"]",p_="[^"+tf.replace("\\.","")+"]",m_=/((?:WC+[\/:])*)/.source.replace("WC",nf),g_=/(WCOD+)?/.source.replace("WCOD",p_),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),x_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),b_=new RegExp("^"+m_+g_+v_+x_+"$"),y_=["material","materials","bones","map"],Ih=class{constructor(e,t,n){let r=n||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},an=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d_,"")}static parseTrackName(e){let t=b_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);y_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Ih;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JE=new Float32Array(1);var X0=new dt,To=class{constructor(e,t,n=0,r=1/0){this.ray=new Es(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return X0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(X0),this}intersectObject(e,t=!0,n=[]){return Lh(e,this,n,t),n.sort(j0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Lh(e[r],this,n,t);return n.sort(j0),n}};function j0(i,e){return i.distance-e.distance}function Lh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Lh(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ri={bg:526607,amber:15250790,champagne:16043918,ember:13201727,ice:9419007,iceHi:14478335},el={half:5,wallH:3.4,wallT:.3},_n={workstation:[.9,0,.7],tableTop:.76,monitorRel:[.35,-.38],island:[.9,0,-2.7],deskX:-4.5,deskStations:[-2.7,-.55,1.6]},Nt={grid:[0,.1],slab:[.03,.12],trim:[.1,.16],tiles:[.08,.22],rug:[.2,.27],wallA:[.15,.25],wallB:[.19,.29],corner:[.24,.3],glazing:[.27,.34],desks:[.24,.37],storage:[.28,.39],island:[.3,.4],workstation:[.33,.43],props:[.36,.5],unity:[.53,.67],screens:[.57,.63],approach:[.72,.9],hover:[.89,.93],select:[.93,.97],preview:[.935,.975]},Tr={fov:[[0,22],[.5,22],[.7,22],[.9,40],[1,42]],az:[[0,64],[.22,55],[.5,45],[.7,47],[.82,28],[.9,12],[1,8]],el:[[0,46],[.25,38],[.5,33],[.7,31],[.82,24],[.9,15],[1,13]],dist:[[0,1.22],[.25,1.1],[.5,1],[.7,.97],[.82,.33],[.9,.085],[1,.075]],tx:[[0,0],[.5,0],[.7,0],[.82,.8],[.9,1.15],[1,1.2]],ty:[[0,.4],[.3,1.1],[.5,1.3],[.7,1.3],[.9,1.3],[1,1.3]],tz:[[0,0],[.5,0],[.7,0],[.82,.4],[.9,.35],[1,.35]]},es={over:.22,label:[0,.35],lamps:[.05,.55],lights:[.25,.95],glow:[.1,.9]};var w_=i=>i<0?0:i>1?1:i,en=(i,e,t)=>i+(e-i)*t,ct=(i,e,t)=>w_((i-e)/(t-e)),It=i=>i*i*(3-2*i),Ro=i=>1-(1-i)**3,rf=i=>1-(1-i)**4,tl=(i,e=1.5)=>1+(e+1)*(i-1)**3+e*(i-1)**2,si=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Ki(i){let e=i.length,t=i.map(o=>o[0]),n=i.map(o=>o[1]),r=[];for(let o=0;o<e-1;o++)r[o]=(n[o+1]-n[o])/(t[o+1]-t[o]);let s=new Array(e);s[0]=r[0],s[e-1]=r[e-2];for(let o=1;o<e-1;o++)s[o]=r[o-1]*r[o]<=0?0:(r[o-1]+r[o])/2;for(let o=0;o<e-1;o++){if(r[o]===0){s[o]=s[o+1]=0;continue}let a=s[o]/r[o],c=s[o+1]/r[o],l=a*a+c*c;if(l>9){let u=3/Math.sqrt(l);s[o]=u*a*r[o],s[o+1]=u*c*r[o]}}return o=>{if(o<=t[0])return n[0];if(o>=t[e-1])return n[e-1];let a=0;for(;o>t[a+1];)a++;let c=t[a+1]-t[a],l=(o-t[a])/c,u=l*l,h=u*l;return(2*h-3*u+1)*n[a]+(h-2*u+l)*c*s[a]+(-2*h+3*u)*n[a+1]+(h-u)*c*s[a+1]}}async function nl(i,{objects:e,camera:t,lights:n=null,target:r=null,gap:s}){let o=new Set,a=new Set(i.info.programs),c=[];e.traverse(u=>{if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite)||!u.material)return;let f=[...(Array.isArray(u.material)?u.material:[u.material]).map(d=>d.uuid),!!u.isInstancedMesh,!!u.instanceColor].join();o.has(f)||(o.add(f),c.push(u))});let l=performance.now();for(let u of c){let h=i.getRenderTarget();i.setRenderTarget(r);try{i.compile({traverse:d=>d(u),traverseVisible(){}},t,n||e)}finally{i.setRenderTarget(h)}let f=!1;for(let d of i.info.programs.slice())a.has(d)||(a.add(d),f=!0,d.getUniforms());(f||performance.now()-l>10)&&(await s(),l=performance.now())}}async function il(i,e,t){let n=new ti(i),r=[];if(i.extensions.has("KHR_parallel_shader_compile")&&n._allocateTargets&&n._setSize)try{n._setSize(256);let o=n._allocateTargets();r.push(o);let a=new Wt(90,1,.1,100),c=new ei,l=new He(new jn,new Ft({side:on,depthWrite:!1,depthTest:!1}));r.push(l.geometry,l.material);let u=i.getRenderTarget(),h=i.toneMapping;i.toneMapping=Ri,i.setRenderTarget(o);let f;try{f=Promise.all([i.compileAsync(e,a),i.compileAsync(l,a),i.compileAsync(new He(n._lodPlanes[0],n._blurMaterial),c)])}finally{i.setRenderTarget(u),i.toneMapping=h}await Promise.race([f,new Promise(d=>setTimeout(d,1500))]),await Ar(i,1500)}catch{}let{texture:s}=n.fromScene(e,t);n.dispose();for(let o of r)o.dispose();return s}function Ar(i,e=2500){let t=i.getContext(),n=t.fenceSync?.(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n)return Promise.resolve();t.flush();let r=performance.now()+e;return new Promise(s=>{let o=()=>{let a=t.isContextLost();if(!a&&performance.now()<r&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(o,12);return}a||t.deleteSync(n),s()};setTimeout(o,12)})}function vp(i=null){let e=(n,r={})=>new _a({color:n,...r}),t=(n,r=.6,s=.05,o={})=>new An({color:n,roughness:r,metalness:s,envMap:i,envMapIntensity:.55,userData:{reflects:!0},...o});return{paint:e(12433582),wainscot:e(6650250),baseboard:e(2829878),slab:e(1052950),tile:e(16777215),brass:t(14263889,.32,.85),rug:e(3422534),wood:e(13082478),woodDark:e(7622970),laminate:e(15131612),steel:t(10134189,.42,.35),steelDark:t(3093308,.5,.4),plastic:t(1184536,.45,.05),plasticWhite:t(14869479,.4),fabric:e(2961986),fabricBlue:e(4022159),paper:e(15789799),cardboard:e(11636322),pot:e(11692619),tape:e(14857535),vertex:e(16777215,{vertexColors:!0}),lampBulb:new An({color:1709064,emissive:16763274,emissiveIntensity:2.2,roughness:.4}),glass:new An({color:11126510,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})}}function xp(){let i=new rn;i.add(new He(new Ii(60,32,16),new Ft({color:460813,side:on})));let e=(t,n,r,s,o)=>{let a=new He(new Rt(t,n),new Ft({color:new et(r).multiplyScalar(s),side:Lt}));a.position.set(...o),a.lookAt(0,0,0),i.add(a)};return e(30,16,ri.champagne,4.5,[-24,26,18]),e(10,26,ri.ice,2.6,[30,10,-14]),e(14,14,16777215,1.8,[0,40,2]),i}function bp(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}async function yp(i){let e=xp();try{return await il(i,e,.04)}finally{bp(e)}}function wp(i){let e=xp(),t=new ti(i),{texture:n}=t.fromScene(e,.04);return t.dispose(),bp(e),n}function of(i,e){i.traverse(t=>{let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let r of n)!r.userData.reflects||r.envMap===e||(r.envMap=e,r.needsUpdate=!0)})}var sf=new Set;function Yn(i,e=512,t=512,{anisotropy:n=4,redraw:r=!1}={}){let s=document.createElement("canvas");s.width=e,s.height=t;let o=s.getContext("2d"),a=new Dn(s);a.colorSpace=Bt,a.anisotropy=n,a.needsUpdate=!1;let c=!1;return a.userData.paint=()=>{c||(c=!0,sf.delete(a),i(o,e,t),a.needsUpdate=!0)},sf.add(a),r&&document.fonts&&document.fonts.ready.then(()=>{c&&(o.clearRect(0,0,e,t),i(o,e,t),a.needsUpdate=!0)}),a}var _p=i=>i.userData.paint?.();function Ep(){for(let i of[...sf])i.userData.paint()}function Rr(i,e=.55,t=.1){return t<.15?new _a({map:i}):new An({map:i,roughness:e,metalness:t})}function wi(i,e=1){return new Ft({map:i,color:new et().setScalar(e),userData:{picture:e}})}function Mp(i,e){let t=new xt,n=new or(11123932,3420202,1.5);t.add(n);let r=new bi(15988479,1.5);r.position.set(-7,15,10),r.castShadow=!0;let s=e.shadowSize;r.shadow.mapSize.set(s,s);let o=r.shadow.camera;o.left=-9,o.right=9,o.top=9,o.bottom=-9,o.near=2,o.far=42,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,t.add(r,r.target);let a=new bi(9416938,.35);a.position.set(11,7,-5),t.add(a);let c=new Di(16763274,0,4,2),l=new Di(16763274,0,3.5,2);t.add(c,l),i.add(t);let u=new L,h=new L,f=l.color.clone(),d=new et(15988479),m=new et(16765856),v=new et(16723810),g=n.color.clone(),p=n.groundColor.clone(),y=new et(11022396),x=new et(4852756),b="intensity"in r.shadow;return{group:t,setPractical(E,M){u.copy(E),h.copy(M)},update({unity:E=0,out:M=0,lamps:T=0,glow:A=0,glowAt:_=null}={}){n.color.copy(g).lerp(y,A),n.groundColor.copy(p).lerp(x,A),n.intensity=en(1.5,.62,E)*(1-.35*M)+2.2*T*(1-T)+.95*A,r.color.copy(d).lerp(m,E),r.intensity=en(2.3,3.4,E)*(1-M),b&&(r.shadow.intensity=en(.5,1,E)),a.intensity=en(.35,.7,E)*(1-.3*M);let w=T>.5&&_,R=T*2-1;c.position.copy(w?_[1]:u),c.color.copy(w?v:f),c.distance=w?9:4,c.intensity=w?7.5*R*A:6*E*(1-T*2),l.position.copy(w?_[0]:h),l.color.copy(w?v:f),l.distance=w?6:3.5,l.intensity=w?1.7*R*A:5*E*(1-T*2)}}}var Sp=Tr.fov[0][1],Cr={fov:Ki(Tr.fov),az:Ki(Tr.az),el:Ki(Tr.el),logDist:Ki(Tr.dist.map(([i,e])=>[i,Math.log(e)])),tx:Ki(Tr.tx),ty:Ki(Tr.ty),tz:Ki(Tr.tz)},af=Math.PI/180;function Tp(i){let e=new Wt(Sp,1,.5,160),t=40,n=!1;function r(d,m){let v=d/Math.max(1,m);e.aspect=v,n=v<.9;let g=Math.tan(Sp*af/2),p=n?8.8:9.25,y=n?7.5:9.2;t=Math.max(p/g,y/(g*v)),s.w=d,s.h=m,o=Math.round(m*(n?.01:.075)),c=-1}let s={w:1,h:1},o=0,a=new L,c=-1,l=0,u=-1;function h(d,m=null){let v=m?m.lean:0,g=en(Cr.az(d),0,v)*af,p=en(Cr.el(d),0,v)*af,y=m?m.z:Math.exp(Cr.logDist(d))*t;a.set(Cr.tx(d),Cr.ty(d),Cr.tz(d)),v&&a.lerp(i,v),e.position.set(a.x+y*Math.cos(p)*Math.sin(g),a.y+y*Math.sin(p),a.z+y*Math.cos(p)*Math.cos(g));let x=It(ct(d,...Nt.approach))*(1-It(ct(d,Nt.approach[1]-.03,Nt.approach[1]+.02)));e.position.y+=(n?0:.015)*x*Math.sin(d*260),v<1?e.lookAt(a):e.rotation.set(0,m.yaw,0);let b=Cr.fov(d)*(n?1+.25*ct(d,...Nt.approach):1),E=m?m.near:.5;(Math.abs(b-c)>.01||E!==l||v!==u)&&(c=e.fov=b,l=e.near=E,u=v,e.setViewOffset(s.w,s.h,0,-o*(1-v),s.w,s.h)),e.updateMatrixWorld()}return{camera:e,resize:r,update:h,end:()=>({dist:Math.exp(Cr.logDist(1))*t,fov:Cr.fov(1)*(n?1.25:1)})}}var ts={w:1,h:.6},oi={w:.5,h:.625,d:.03},sn={z:-1.2,r:.32,back:-1.3},rl=.006,__=[[[968,180],[1028,168],[1183,268]],[[1218,292],[1271,323],[1311,513]],[[1318,545],[1332,603],[1222,778]],[[1211,795],[1177,849],[968,895]],[[960,898],[893,912],[714,797]],[[703,790],[650,752],[607,556]],[[601,531],[588,473],[692,312]],[[712,278],[747,230],[925,190]]],E_=`
  uniform vec3 uEye;      // the camera, from the glass
  uniform vec4 uPortal;   // the glass: half its width and height, how far it is open, whether it still holds
  uniform vec3 uShift;    // from the hall's measures to the glass's
  uniform sampler2D uRoom;
  uniform float uVeil;
  const vec3 NIGHT = vec3(0.00152, 0.00152, 0.00212);   // #050507
  void glass(vec3 p) {
    if (uPortal.w < 0.5) return;
    vec2 g = uEye.xy + (p.xy - uEye.xy) * (uEye.z / (uEye.z - p.z));
    if (abs(g.x) > uPortal.x || abs(g.y) > uPortal.y * uPortal.z) discard;
  }
  void portal(vec3 p) {
    if (uEye.z > ${sn.back.toFixed(2)} && p.z > ${(sn.back-.01).toFixed(2)}) discard;   // (the hall begins behind the ring)
    glass(p);
  }
  vec2 roomUv(vec2 p) { return vec2(0.5, 0.5) + p * vec2(${(370/sn.r/1920).toFixed(5)}, ${(370/sn.r/1080).toFixed(5)}); }
  // the ring's red light in the air between it and what is seen through it
  vec3 veil(vec3 p) {
    if (uVeil <= 0.001 || p.z > ${sn.back.toFixed(2)}) return vec3(0.0);
    vec2 q = uEye.xy + (p.xy - uEye.xy) * ((uEye.z - ${sn.back.toFixed(2)}) / (uEye.z - p.z));
    return texture2D(uRoom, roomUv(q)).rgb * uVeil * (1.0 - smoothstep(0.9, 1.1, length(q) / ${sn.r.toFixed(2)}));
  }
  // light as a lens and film would show it: the brightest parts go soft instead of flat
  vec3 film(vec3 c) { c = max(c, 0.0); return c * (1.0 + c * 0.16) / (1.0 + c * 0.86) * 1.02; }
  vec4 shown(vec3 c) { return vec4(film(c) + NIGHT, 0.0); }
`,Ds="#include <colorspace_fragment>",M_=`
  uniform vec3 uX;         // the panels' middles
  uniform vec3 uCol[3];    // the light of each: its colour, by how much it is lit
  uniform vec3 uWarm;      // the hall's own lamp
  uniform vec3 uHome;      // the middle of the row, and how narrow it is
  uniform vec3 uRed;       // what is left of the ring's light, behind us
  uniform sampler2D uNoise;
  uniform vec4 uBall;
  uniform mat3 uTurn;
  uniform vec4 uWall;      // the curve the wall stands on: its middle (x, z), half its width, its depth
  uniform vec3 uBend;      // how far along the wall an angle of that curve is
  uniform float uFoot;     // the lamps at its foot: how far out from the middle they are on
  const vec2 HALF = vec2(${oi.w/2}, ${oi.h/2});
  const float MID = ${(rl+oi.h/2).toFixed(4)};
  float outside(vec2 p, float x) { vec2 q = abs(p - vec2(x, MID)) - HALF; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
  // what the back of one of the three gives to a point of the wall: close round it, wider, and up the ribs
  float halo(vec2 p, float x) {
    float d = max(outside(p, x), 0.0), up = max(outside(vec2(p.x, MID + (p.y - MID) * 0.36), x), 0.0);
    return exp(-d * 7.5) * 0.42 + exp(-d * 2.4) * 0.055 + exp(-up * 4.2) * 0.085;
  }
  vec3 halos(vec2 p) { return uCol[0] * halo(p, uX.x) + uCol[1] * halo(p, uX.y) + uCol[2] * halo(p, uX.z); }
  // and to one in front of them, facing n
  vec3 front(vec3 p, vec3 n) {
    vec3 c = vec3(0.0);
    for (int i = 0; i < 3; i++) {
      vec3 v = vec3(uX[i], MID, 0.0) - p;
      float r2 = dot(v, v) + 0.05;
      float r = sqrt(r2);
      c += uCol[i] * max(-v.z / r, 0.0) * max(dot(n, v) / r, 0.0) * 0.1 / r2;
    }
    return c;
  }
  const float RIB = 0.062;
  float along(float a) { float q = a * a; return a * (uBend.x + q * (uBend.y + q * uBend.z)); }
  // one lamp at the foot of every rib, in the colours of the games beside it
  vec3 footlight(float s, float y) {
    s = (floor(s / RIB) + 0.5) * RIB;
    float gone = uFoot - abs(s), on = smoothstep(0.0, 0.55, gone), first = exp(-pow((gone - 0.35) * 3.4, 2.0));
    vec3 tint = mix(mix(vec3(1.0, 0.40, 0.16), vec3(1.0, 0.05, 0.13), smoothstep(-0.05, -1.0, s)), vec3(0.30, 0.17, 1.0), smoothstep(0.05, 1.0, s));
    return tint * (on + 1.2 * first) * (0.24 * exp(-y * 4.2) + 0.07 * exp(-y * 1.15));
  }
  // the ball, lit: the lamp above, the third game beside it, the dark floor below
  vec3 ballLight(vec3 p, vec3 n, vec3 view, float grain, float w) {
    vec3 o = uTurn * n;
    float a = abs(o.x), seam = min(min(a, abs(o.y)), abs(a - (0.42 + 0.62 * o.y * o.y * (1.0 - 0.25 * o.y * o.y))) * 0.8);
    float line = 1.0 - smoothstep(0.026 - w * 0.5, 0.026 + w * 0.5, seam);
    vec3 skin = mix(vec3(0.62, 0.155, 0.030) * grain, vec3(0.012), line), lamp = normalize(vec3(-0.35, 0.8, 0.5));
    vec3 c = skin * (uWarm * (0.10 + 1.5 * pow(max(dot(n, lamp), 0.0), 1.2)) + uCol[2] * (0.75 * max(dot(n, normalize(vec3(uX.z - p.x, 0.15, -p.z))), 0.0) + 0.05));
    c *= 0.30 + 0.70 * smoothstep(-0.9, 0.3, n.y);
    c += uWarm * 0.16 * pow(max(dot(n, normalize(lamp - view)), 0.0), 26.0) * (1.0 - line);
    return c + uCol[2] * 0.22 * pow(1.0 - max(dot(n, -view), 0.0), 3.0) * step(0.0, 0.4 - n.z);
  }
`,S_={vertex:`
    attribute float aAlong;
    varying vec3 vP; varying vec3 vN; varying float vAlong;
    void main() { vP = position; vN = normal; vAlong = aAlong; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    varying vec3 vP; varying vec3 vN; varying float vAlong;
    void main() {
      portal(vP + uShift);
      float u = vAlong / RIB, w = fwidth(u);
      float f = fract(u) * 2.0 - 1.0, clear = 1.0 - smoothstep(0.25, 0.8, w);
      vec3 n = normalize(vN), along = normalize(cross(vec3(0.0, 1.0, 0.0), n));
      float bend = f * 0.93;
      vec3 rib = normalize(n * sqrt(1.0 - bend * bend) + along * bend);
      float groove = mix(0.72, pow(max(1.0 - f * f, 0.0) + w * 0.9, 0.42), clear);
      vec3 nn = normalize(mix(n, rib, clear));
      float grain = texture2D(uNoise, vec2(vAlong * 3.1, vP.y * 0.35)).r;
      // (light from the backs of the panels reaches a rib from the side they are on; and as the ribs
      // are lacquered, each of them mirrors it in one thin upright line, which wanders with the eye)
      vec3 c = vec3(0.0), eye = uEye - uShift - vP;
      vec2 to = normalize(eye.xz);
      float high = mix(0.3, 1.0, exp(-max(vP.y - 0.72, 0.0) * 2.6));   // (calmer above, where the title stands)
      for (int i = 0; i < 3; i++) {
        vec3 v = vec3(uX[i], MID, -0.02) - vP;
        float facing = 0.30 + 0.70 * max(dot(nn, normalize(v)), 0.0);
        float line = pow(max(dot(nn.xz, normalize(normalize(v.xz) + to)), 0.0), 220.0);
        c += uCol[i] * halo(vP.xy, uX[i]) * (facing + 2.6 * high * mix(0.09, line, clear)) * step(vP.z, 0.0);
      }
      c += front(vP, nn) * step(0.0, vP.z) * 2.0;
      vec3 foot = footlight(vAlong, vP.y);
      c += foot * (0.5 + 0.4 * max(dot(nn, n), 0.0) + 1.7 * high * mix(0.09, pow(max(dot(nn.xz, normalize(n.xz + to)), 0.0), 220.0), clear));
      // the lamp above washes down it
      c += uWarm * (0.25 + 0.75 * max(dot(nn, normalize(vec3(0.35, 0.55, 0.75))), 0.0)) * 0.045 * exp(-pow((vP.y - 1.75) * 1.0, 2.0)) * exp(-pow(vP.x - uHome.x, 2.0) * 0.45 * uHome.y);
      c += uRed * (0.25 + 0.75 * max(nn.z, 0.0)) * (0.012 + 0.05 * exp(-pow(vP.x - uHome.x, 2.0) * 0.35 * uHome.y - vP.y * vP.y * 0.5));
      c *= groove * (0.82 + 0.36 * grain);
      // where it meets the floor
      c *= 0.35 + 0.65 * smoothstep(0.0, 0.12, vP.y);
      c *= smoothstep(-0.55, 0.0, n.z);   // (its two ends are in the dark)
      gl_FragColor = shown(c + veil(vP + uShift));
      ${Ds}
    }`},T_={vertex:`
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    uniform sampler2D uGames;
    uniform vec3 uLit;
    varying vec3 vP;
    // the pictures at one of their smaller sizes, without that size's own squares showing (four looks
    // between its points, weighed as a soft curve through them)
    vec3 even(vec2 at, int lod) {
      vec2 size = vec2(textureSize(uGames, lod)), p = at * size - 0.5, f = fract(p);
      vec2 a = f * (f * (3.0 - f) - 3.0) + 1.0, b = f * f * (3.0 * f - 6.0) + 4.0, d = f * f * f, l = a + b, h = 6.0 - l;
      vec2 n = (floor(p) - 0.5 + b / l) / size, m = (floor(p) + 1.5 + d / h) / size;
      return (l.y * (l.x * textureLod(uGames, n, float(lod)).rgb + h.x * textureLod(uGames, vec2(m.x, n.y), float(lod)).rgb)
        + h.y * (l.x * textureLod(uGames, vec2(n.x, m.y), float(lod)).rgb + h.x * textureLod(uGames, m, float(lod)).rgb)) / 36.0;
    }
    vec3 game(vec2 q, float blur) {   // the pictures, mirrored
      for (int i = 0; i < 3; i++) {
        vec2 u = (q - vec2(uX[i], MID)) / (2.0 * HALF) + 0.5;
        if (abs(u.x - 0.5) > 0.56 || abs(u.y - 0.5) > 0.72) continue;   // (none reaches its neighbour's place)
        vec2 at = vec2((float(i) + 0.5 + (u.x - 0.5) * ${(720/896).toFixed(5)}) / 3.0, 0.5 + (u.y - 0.5) * ${(900/1024).toFixed(5)});
        return mix(even(at, int(blur)), even(at, int(blur) + 1), fract(blur)) * uLit[i];
      }
      return vec3(0.0);
    }
    void main() {
      vec3 pf = vP + uShift;
      portal(pf);
      vec3 view = normalize(pf - uEye);
      float far = length(pf - uEye);
      vec4 n1 = texture2D(uNoise, vP.xz * 0.53), n2 = texture2D(uNoise, vP.xz * 2.3 + 0.37);
      vec2 lean = ((n1.gb - 0.5) * 0.010 + (n2.gb - 0.5) * 0.006) / (1.0 + far * 0.45);
      vec3 n = normalize(vec3(lean.x, 1.0, lean.y));
      vec3 r = reflect(view, n);
      r.y = max(r.y, 0.002);
      float facing = max(-view.y, 0.0);
      float mirror = 0.15 + 0.85 * pow(1.0 - facing, 5.0);
      mirror *= 0.86 + 0.28 * n1.r;
      vec3 c = vec3(0.0);
      // the wall in it: its ribs, and the lamps at its foot
      vec2 o = (vP.xz - uWall.xy) / uWall.zw, w = r.xz / uWall.zw;
      float ww = dot(w, w), ow = dot(o, w), tw = (-ow + sqrt(max(ow * ow - ww * (dot(o, o) - 1.0), 0.0))) / ww;
      vec2 hit = o + w * tw;
      vec3 pw = vP + r * tw;
      float s = along(atan(hit.x, -hit.y)), f = fract(s / RIB) * 2.0 - 1.0;
      float fine = fwidth(s) / RIB, clear = (1.0 - smoothstep(0.25, 0.8, fine)) * exp(-tw * 0.35);
      vec3 wall = (pw.z < 0.0 ? halos(pw.xy) * 0.8 : vec3(0.0)) + uWarm * 0.03 * exp(-pow((pw.y - 1.75) * 1.15, 2.0)) * exp(-pow(pw.x - uHome.x, 2.0) * 0.45 * uHome.y);
      wall += footlight(s, pw.y) * 0.85;
      wall *= mix(0.72, pow(max(1.0 - f * f, 0.0) + fine * 0.9, 0.42), clear) * smoothstep(0.55, 0.0, hit.y);
      c += wall * mirror * (0.4 + 0.6 * smoothstep(0.0, 0.1, pw.y));
      if (r.z < -0.02 && vP.z > 0.0) {
        float t = -vP.z / r.z;
        vec3 q = vP + r * t;
        float blur = clamp(log2(1.0 + t * 30.0 * (0.8 + 0.4 * n1.r)), 0.0, 5.0);
        float in3 = 0.0;
        for (int i = 0; i < 3; i++) in3 = max(in3, 1.0 - smoothstep(-0.006, 0.006 + t * 0.03, outside(q.xy, uX[i])));
        c = mix(c, vec3(0.0), in3) + game(q.xy, blur) * mirror * 1.15;
      }
      // the ball in it
      vec3 bc = uBall.xyz - vP;
      float along = dot(bc, r), rad = uBall.w, off = dot(bc, bc) - along * along;
      if (along > 0.0 && off < rad * rad * 1.2) {
        vec3 bp = vP + r * (along - sqrt(max(rad * rad - off, 0.0)));
        c = mix(c, ballLight(bp, normalize(bp - uBall.xyz), r, 1.0, 0.09) * mirror * 1.6, 1.0 - smoothstep(rad * rad * 0.88, rad * rad * 1.12, off));
      }
      float touch = length(vP.xz - uBall.xz) / rad;
      // light that the stone itself takes
      vec3 stone = vec3(0.0085, 0.0080, 0.0085) * (0.7 + 0.6 * n2.r);
      c += stone * (front(vP, vec3(0.0, 1.0, 0.0)) * 9.0 + halos(vec2(vP.x, 0.0)) * exp(-abs(vP.z) * 4.0) * 1.6 + uWarm * 0.35 * exp(-(pow(vP.x - uHome.x, 2.0) * uHome.y + vP.z * vP.z) * 0.25));
      c += uRed * (mirror * 0.05 * exp(-abs(vP.x - uHome.x) * 0.9) + 0.022 * (0.7 + 0.6 * n2.r) * exp(-length((vP - uEye + uShift).xz) * 0.8));
      c *= mix(1.0, smoothstep(0.1, 1.5, touch), step(touch, 1.5) * 0.85);
      c *= exp(-max(far - 3.0, 0.0) * 0.05);
      gl_FragColor = shown(c + veil(pf));
      ${Ds}
    }`},A_={vertex:`
    attribute float aGame; attribute vec3 aAt;   // (aAt: across and up the picture; what it is: 0 picture, 1 metal, 2 side)
    uniform vec3 uX;
    varying vec3 vP; varying vec3 vN; varying vec3 vAt; varying float vGame;
    void main() {
      vP = position + vec3(uX[int(aGame + 0.5)], 0.0, 0.0);
      vN = normal; vAt = aAt; vGame = aGame;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
    }`,fragment:`
    uniform sampler2D uGames;
    uniform vec3 uLit;
    uniform float uWords;
    uniform float uLamp;   // a tall lamp goes along the row before the games: here it is now
    varying vec3 vP; varying vec3 vN; varying vec3 vAt; varying float vGame;
    // how much of it is seen in a mirror at this point
    float lamp(vec3 r) {
      if (r.z < 0.05) return 0.0;
      vec2 q = vP.xy + r.xy * (2.0 / r.z);
      float x = abs(q.x - uLamp - (q.y - MID) * 0.22);
      return (1.0 - smoothstep(0.06, 0.17, x)) + 0.35 * exp(-x * x * 7.0);
    }
    void main() {
      vec3 pf = vP + uShift;
      portal(pf);
      int g = int(vGame + 0.5);
      vec3 view = normalize(pf - uEye), n = normalize(vN), c;
      float lit = uLit[g];
      if (vAt.z < 0.5) {
        vec2 at = vec2((vGame + 0.5 + (vAt.x - 0.5) * ${(720/896).toFixed(5)}) / 3.0, 0.5 + (vAt.y - 0.5) * ${(900/1024).toFixed(5)});
        c = texture2D(uGames, at).rgb;
        // the lower part, darker for the words
        float foot = 1.0 - smoothstep(0.0, 0.6, vAt.y);
        c *= mix(1.0, 0.075, foot * foot * (3.0 - 2.0 * foot) * uWords);
        c *= lit;
        // its glass: a little of the hall in it, more from the side
        vec3 r = reflect(view, n);
        float edge = pow(1.0 - max(dot(n, -view), 0.0), 5.0);
        c += uWarm * (0.012 + 0.5 * edge) * smoothstep(0.35, 0.8, r.y + 0.35 * r.x + 0.25) + vec3(0.9, 0.95, 1.0) * edge * 0.02 + vec3(1.0, 0.88, 0.76) * 0.038 * lamp(r);
        c = c * 1.18;
      } else {
        // dark metal: it shows the wall, the lamp above and its neighbours
        vec3 r = reflect(view, n);
        float edge = 0.30 + 0.70 * pow(1.0 - max(dot(n, -view), 0.0), 5.0);
        c = uWarm * (0.55 * exp(-pow((r.y - 0.55) * 2.6, 2.0)) + 0.030) * edge + uCol[g] * 0.035 * edge + uRed * 0.04 * edge + vec3(1.0, 0.90, 0.80) * 0.30 * lamp(r) + vec3(0.0015);
        if (vAt.z > 1.5) {
          float side = abs(vAt.x - 0.5) * ${oi.d.toFixed(3)}, w = fwidth(side);
          float seam = 1.0 - smoothstep(0.0018 - w * 0.5, 0.0018 + w * 0.5, side);
          float ends = smoothstep(0.0, 0.015, vAt.y) * smoothstep(0.0, 0.015, 1.0 - vAt.y);
          vec3 warm = vec3(1.0, 0.895, 0.716);
          c += 0.5 * (warm * seam * 2.2 * ends + vec3(1.0, 0.70, 0.40) * 0.13 * exp(-side / 0.0032)) * mix(0.55, 1.0, lit);
        }
      }
      gl_FragColor = shown(c + veil(pf));
      ${Ds}
    }`},R_={vertex:`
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
    }`},C_={vertex:`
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
      ${Ds}
    }`},P_={vertex:`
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
      ${Ds}
    }`},I_={vertex:`
    varying vec3 vN;
    void main() { vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    varying vec3 vN;
    float chance(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
    float pebble(vec3 q) {
      vec3 p = q * 26.0, i = floor(p); float b = 9.0;
      for (int k = 0; k < 8; k++) { vec3 o = i + floor(fract(p) - 0.5) + vec3(k & 1, (k >> 1) & 1, (k >> 2) & 1); vec3 c = o + 0.25 + 0.5 * vec3(chance(o), chance(o + 17.0), chance(o + 41.0)); b = min(b, dot(p - c, p - c)); }
      return sqrt(b);
    }
    void main() {
      vec3 n = normalize(vN), p = uBall.xyz + n * uBall.w;
      portal(p + uShift);
      vec3 o = uTurn * n;
      float fine = 1.0 - smoothstep(0.02, 0.07, fwidth(o.x) + fwidth(o.y));
      float dimple = fine > 0.0 ? mix(0.5, 1.0 - pebble(o), fine) : 0.5;
      gl_FragColor = shown(ballLight(p, n, normalize(p + uShift - uEye), 0.86 + 0.28 * dimple, fwidth(o.x) + fwidth(o.y)) + veil(p + uShift));
      ${Ds}
    }`},ns=256;function L_(){let i=new Uint8Array(ns*ns*4),e=(o,a)=>{let c=(l,u)=>si((l%o+o)%o+(u%o+o)%o*57.3+a);return(l,u)=>{let h=l*o/ns,f=u*o/ns,d=Math.floor(h),m=Math.floor(f),v=It(h-d),g=It(f-m);return en(en(c(d,m),c(d+1,m),v),en(c(d,m+1),c(d+1,m+1),v),g)}},t=[e(6,3),e(17,11),e(43,29)],n=[e(19,71),e(47,83)],r=[e(19,97),e(47,113)];for(let o=0,a=0;o<ns;o++)for(let c=0;c<ns;c++,a+=4)i[a]=255*(t[0](c,o)*.5+t[1](c,o)*.3+t[2](c,o)*.2),i[a+1]=255*(n[0](c,o)*.6+n[1](c,o)*.4),i[a+2]=255*(r[0](c,o)*.6+r[1](c,o)*.4),i[a+3]=255*si(c*1.7+o*311.3);let s=new rr(i,ns,ns);return s.wrapS=s.wrapT=Xn,s.minFilter=hn,s.magFilter=gn,s.generateMipmaps=!0,s.needsUpdate=!0,s}var sl=(i,e)=>{let t=new Mt;for(let[n,[r,s]]of Object.entries(i))t.setAttribute(n,new gt(r,s));return e&&t.setIndex(e),t},cf=2.6;function D_(i,e){let t=[],n=[],r=[],s=[],a=cf,c=7,l=[e,(a*a/e-e)/6,0],u=h=>{let f=0;for(let d=0;d<200;d++){let m=h*(d+.5)/200;f+=Math.hypot(e*Math.cos(m),a*Math.sin(m))*h/200}return f};l[2]=(u(1.9)-1.9*(l[0]+l[1]*1.9*1.9))/1.9**5;for(let h=0;h<=72;h++){let f=en(-2,2,h/72),d=f*f,m=f*(l[0]+d*(l[1]+d*l[2])),v=e*Math.sin(f),g=-.95+a*(1-Math.cos(f)),p=new L(-a*Math.sin(f),0,e*Math.cos(f)).normalize();for(let y of[0,c])t.push(i+v,y,g),n.push(p.x,0,p.z),r.push(m);if(h){let y=h*2;s.push(y-2,y,y-1,y-1,y,y+1)}}return Object.assign(sl({position:[t,3],normal:[n,3],aAlong:[r,1]},s),{bend:l})}function F_(){let i=[],e=[],t=[],n=[],r=[],s=oi.w/2,o=rl,a=rl+oi.h,c=oi.d,l=.0075,u=.0025,h=(m,v,g,p,y)=>{let x=i.length/3;v.forEach((b,E)=>{i.push(...b),e.push(...g),t.push(p[E][0],p[E][1],y),n.push(m)}),r.push(x,x+1,x+2,x,x+2,x+3)},f=[[0,0],[1,0],[1,1],[0,1]],d=Math.SQRT1_2;for(let m=0;m<3;m++){let v=l/oi.w,g=l/oi.h;h(m,[[-s+l,o+l,-.002],[s-l,o+l,-.002],[s-l,a-l,-.002],[-s+l,a-l,-.002]],[0,0,1],[[v,g],[1-v,g],[1-v,1-g],[v,1-g]],0);let p=(y,x,b,E,M)=>{let T=[[-s+y,o+y],[s-y,o+y],[s-y,a-y],[-s+y,a-y]],A=[[-s+x,o+x],[s-x,o+x],[s-x,a-x],[-s+x,a-x]],_=[[0,-1],[1,0],[0,1],[-1,0]];for(let w=0;w<4;w++){let R=(w+1)%4,F=[_[w][0]*M[0],_[w][1]*M[0],M[1]];h(m,[[...T[w],b],[...T[R],b],[...A[R],E],[...A[w],E]],F,f,1)}};p(0,u,-u,0,[d,d]),p(u,l-u,0,0,[0,1]),p(l-u,l,0,-.002,[-d,d]),h(m,[[s,o,-u],[s,o,-c],[s,a,-c],[s,a,-u]],[1,0,0],f,2),h(m,[[-s,o,-c],[-s,o,-u],[-s,a,-u],[-s,a,-c]],[-1,0,0],f,2),h(m,[[-s,a,-u],[s,a,-u],[s,a,-c],[-s,a,-c]],[0,1,0],f,1)}return sl({position:[i,3],normal:[e,3],aAt:[t,3],aGame:[n,1]},r)}function N_(){let i=[],e=[],t=[],n=[],r=sn.r/370,s=sn.z+.062,o=sn.z+.05,a=sn.z-.09,c=.005,l=(h,f,d,m)=>{i.push(...h),e.push(...f),t.push(...d),n.push(m)},u=(h,f)=>Math.hypot(f[0]-h[0],f[1]-h[1]);for(let h of __){let f=h.map(([b,E])=>[(b-960)*r,(540-E)*r]);(f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])<0&&(f=[f[0],f[2],f[1]]);let d=Math.abs((f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])),m=[u(f[1],f[2]),u(f[2],f[0]),u(f[0],f[1])],v=m[0]+m[1]+m[2],g=d/v,p=[0,1].map(b=>(m[0]*f[0][b]+m[1]*f[1][b]+m[2]*f[2][b])/v),y=(b,E)=>[en(b[0],p[0],E),en(b[1],p[1],E)],x=c/g;f.forEach((b,E)=>{let M=[0,0,0].map(()=>g*x);M[E]=d/m[E]*(1-x)+g*x,l([...y(b,x),s],[0,0,1],M,2)});for(let b=0;b<3;b++){let E=f[b],M=f[(b+1)%3],T=u(E,M),A=[(M[1]-E[1])/T,-(M[0]-E[0])/T],_=(w,R,F)=>{for(let D of[0,1,2,0,2,3])l(w[D],R,[D%3?0:1,1,1],F)};_([[...y(E,x),s],[...E,o],[...M,o],[...y(M,x),s]],[A[0]*.88,A[1]*.88,.475],1),_([[...E,o],[...y(E,.12),a],[...y(M,.12),a],[...M,o]],[...A,0],0)}}return sl({position:[i,3],normal:[e,3],aEdge:[t,3],aFace:[n,1]})}function U_(i){let e=[],t=[],n=[],r=[],s=1,o=()=>si(s++*1.37);for(let a=0;a<i;a++){let c=o()*Math.PI*2,l=sn.r*(1.12+2.6*o()**1.6),u=en(-.12,sn.z+.06,o()**.8),h=o(),f=Math.cos(c)*l,d=Math.sin(c)*l,m=u,v=c+Math.PI/2+(o()-.5)*1.4,g=4+Math.floor(o()*6),p=.007+.016*o()**2,y=[];for(let b=0;b<=g;b++)y.push([f,d,m]),v+=(o()-.5)*2.1,f+=Math.cos(v)*p,d+=Math.sin(v)*p,m+=(o()-.5)*p;let x=new wr(y.map(b=>new L(...b))).getPoints(g*3);x.forEach((b,E)=>{let M=E<x.length-1?x[E+1]:b.clone().multiplyScalar(2).sub(x[E-1]);for(let T of[-1,1])e.push(b.x,b.y,b.z),t.push(M.x,M.y,M.z),n.push(T,E/(x.length-1),h);if(E){let T=e.length/3;r.push(T-4,T-3,T-2,T-2,T-3,T-1)}})}return sl({position:[e,3],aNext:[t,3],aAt:[n,3]},r)}var z_={transparent:!0,depthWrite:!1,blending:Yi,blendSrc:ii,blendDst:pi,blendSrcAlpha:Ls,blendDstAlpha:pi},k_={transparent:!0,depthWrite:!1,blending:Yi,blendEquation:Fh,blendSrc:ii,blendDst:ii},O_=[[1,.07,.17],[1,.42,.17],[.36,.21,1]];function Ap({renderer:i,glass:e,coarse:t=!1,pictures:n,games:r=()=>null,onPicture:s=()=>{}}){let o=new rn;o.matrixWorldAutoUpdate=!1;let a=new xt,c=new xt;o.add(a,c);let l=document.createElement("canvas");l.width=2688,l.height=1024;let u=l.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,l.width,l.height);let h=new Dn(l),f=new wn;for(let ae of[h,f])ae.colorSpace=Bt,ae.anisotropy=8,ae.generateMipmaps=!0,ae.minFilter=hn;f.wrapS=f.wrapT=_s;let d=ae=>new Promise(_e=>{let W=new Image;W.decoding="async",W.onload=()=>_e(W),W.onerror=()=>_e(null),W.src=ae}),m=Promise.resolve(n()).then(ae=>Promise.all(ae.map(d))).then(([ae,..._e])=>{_e.forEach((W,Y)=>{W&&u.drawImage(W,Y*896+88,62,720,900)}),h.needsUpdate=!0,ae&&(f.image=ae,f.needsUpdate=!0),s()}),v={uEye:{value:new L(0,0,3)},uPortal:{value:new yt(ts.w/2,ts.h/2,0,1)},uShift:{value:new L},uVeil:{value:1},uRoom:{value:f},uGames:{value:h},uNoise:{value:L_()},uX:{value:new L(-.56,0,.56)},uCol:{value:[new L,new L,new L]},uLit:{value:new L(1,1,1)},uWarm:{value:new L},uRed:{value:new L},uWords:{value:1},uBall:{value:new yt(1,.05,.3,.05)},uHome:{value:new L(0,1,0)},uTurn:{value:new Pt},uWall:{value:new yt(0,1.65,3.2,2.6)},uBend:{value:new L(3,0,0)},uFoot:{value:0},uView:{value:new xe(1,1)},uLamp:{value:9}},g=({vertex:ae,fragment:_e},W=!1,Y={})=>new bt({uniforms:v,vertexShader:ae,fragmentShader:E_+(W?M_:"")+_e,toneMapped:!1,...Y}),p=(ae,_e,W,Y)=>{let te=new He(_e,W);return te.frustumCulled=!1,te.renderOrder=Y,ae.add(te),te},y=p(c,new Rt(14,26).rotateX(-Math.PI/2).translate(0,0,11),g(T_,!0),3),x=p(c,new Mt,g(S_,!0,{side:Lt}),4),b=p(c,F_(),g(A_,!0),1),E=p(c,new Ii(1,40,28),g(I_,!0),2),M=p(a,new Rt(4.6,4.2).translate(0,0,sn.back),g(R_,!1,z_),5),T=p(a,N_(),g(C_),6),A=p(a,U_(t?380:460),g(P_,!1,{...k_,side:Lt}),7),_=new Kr([[-1,-1],[1,-1],[1,1],[-1,1]].map(([ae,_e])=>new xe(ae*(ts.w/2+.012),_e*(ts.h/2+.012))));_.holes.push(new Rs([[-1,-1],[-1,1],[1,1],[1,-1]].map(([ae,_e])=>new xe(ae*(ts.w/2-.004),_e*(ts.h/2-.004)))));let w=p(a,new Eo(_),new bt({vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`void main() { gl_FragColor = vec4(0.0012, 0.0012, 0.0016, 0.0);
${Ds}
}`,toneMapped:!1}),8);e&&(e.mesh.renderOrder=9,a.add(e.mesh));{let ae=new dt().makeRotationFromEuler(new gi(-.5,.75,.35));v.uTurn.value.setFromMatrix4(ae)}let R={f:1003,rest:1.7,eye:.42,x:[-.56,0,.56],start:3.6,open:.8,one:!1,W:1180,H:770},F=null,D="";function H(ae,_e,W,Y){let te=r(),le=JSON.stringify([ae,_e,W,Y,te]);if(le===D)return;D=le,Object.assign(R,{W:ae,H:_e,start:Y});let Ce=R.f=_e/2/Math.tan(W*Math.PI/360);if(!te){let re=Math.min(ae*.25,336,(_e-300)*.8);te=[-1,0,1].map(ge=>({x:ae/2+ge*re*1.12-re/2,y:_e*.34,w:re,h:re*1.25}))}let Ne=oi.w/te[0].w;R.rest=Ce*Ne,R.eye=(te[0].y+te[0].h-_e/2)*Ne+rl,R.x=te.map(re=>(re.x+re.w/2-ae/2)*Ne),R.one=te[2].x+te[2].w>ae,R.open=Math.min(ts.w/2*Ce/(ae/2),ts.h/2*Ce/(_e/2))*.985;let[Te,,Je]=R.x,Q=(Te+Je)/2,fe=(Je-Te+oi.w)/2,N=fe/(.66*.29/(Y-sn.z)),We=fe/(.74*.29/(.02-sn.z)),ye=re=>R.rest*Math.min(We/R.rest,2.75)**re;R.middle=Q,F={z:Ki([[0,Y],[.2,en(R.open,Y,.72)],[.4,R.open*.98],[.53,.02],[.62,sn.z+.28],[.7,sn.z-.35],[1,sn.z-.4]]),d:Ki([[0,N],[.2,N*.88],[.4,We*1.42],[.53,We],[.66,ye(.69)],[.78,ye(.37)],[.9,ye(.085)],[.96,ye(.015)],[1,R.rest]].map(([re,ge])=>[re,Math.log(ge)]))},v.uX.value.set(...R.x),x.geometry.dispose();let Ue=Math.max(3.2,fe+1.3+oi.h*Ce/(.56*_e));x.geometry=D_(Q,Ue),v.uBend.value.set(...x.geometry.bend),v.uWall.value.set(Q,cf-.95,Ue,cf),v.uHome.value.set(Q,1/Math.max(1,fe/.8)**2,0);let he=te[2].x+te[2].w,tt=te[2].y+te[2].h-_e/2,Le=.036,I=ae-he>90,C=R.rest-R.eye*Ce/(tt+(R.one?74+2*Le/Ne:I?(_e/2-tt)*.18:(_e<600?8:30)+2*Le/Ne)),ee=R.one?te[2].w*.27:he-ae/2+(I?Math.min((ae-he)*(_e<600?.32:.46),te[2].w*.34):-te[2].w*.18);E.position.set((R.one?R.x[2]:0)+ee*Ne*(R.rest-C)/R.rest,Le,C),E.scale.setScalar(Le),v.uBall.value.set(...E.position,Le),v.uView.value.set(ae,_e)}let P={z:0,lean:0,yaw:0,near:.5,d:1,eye:new L};function z({fly:ae=0,side:_e=0,drift:W=0,pass:Y=null}){let te=Math.exp(F.d(ae))*(1-.025*W),le=en(R.middle,en(R.x[0],R.x[2],_e/2),R.one?It(ct(ae,.62,.98)):0);if(P.z=F.z(ae),P.d=te,P.lean=It(ct(ae,.02,.21)),P.near=en(.5,.02,It(ct(ae,.05,.3))),P.yaw=0,P.eye.set(le,R.eye,te),Y){let Ce=R.rest/R.f;P.yaw=-Y.turn,P.eye.x+=Y.goneX*Ce,P.eye.y+=Y.goneY*Ce,P.eye.z+=Y.goneZ*Ce}return P}let j={k:1,x:0,ball:{x:0,y:0,r:0}};function q(ae){let{d:_e,eye:W}=z(ae),Y=R.rest/R.f,te=v.uBall.value;j.k=R.rest/_e,j.x=-W.x/Y*j.k;let le=R.f/(_e-te.z);return j.ball.x=R.W/2+(te.x-W.x)*le,j.ball.y=R.H/2+(W.y-te.y)*le,j.ball.r=te.w*le,j}let Z=new Wt,J=new dt;Z.matrixAutoUpdate=Z.matrixWorldAutoUpdate=!1;function ce(ae,_e,W,Y){let{fly:te=0,lit:le,words:Ce=1,round:Ne=0}=ae;z(ae);let Te=v,Je=It(ct(te,.45,.8)),Q=P.z>R.open,fe=Te.uEye.value.setFromMatrixPosition(_e.matrixWorld).sub(W);Z.matrixWorld.copy(_e.matrixWorld).setPosition(fe);let N=.92/Math.max(fe.z,.5)*(Q?1:0);J.set(1,0,fe.x*N,0,0,1,fe.y*N,0,0,0,1,0,0,0,0,1),Z.matrixWorldInverse.copy(Z.matrixWorld).invert().multiply(J),Z.matrixWorld.copy(Z.matrixWorldInverse).invert(),fe.setFromMatrixPosition(Z.matrixWorld),Z.projectionMatrix.copy(_e.projectionMatrix),Z.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Te.uShift.value.set(0,0,P.z).sub(P.eye),c.position.copy(Te.uShift.value),Te.uPortal.value.z=Y,Te.uPortal.value.w=Q?1:0,a.visible=P.z>sn.back,w.visible=Q&&Y>.99,e&&(e.mesh.visible=P.z>.1,e.fade(1-It(ct(te,.06,.24)))),Te.uVeil.value=It(ct(P.z,sn.z+.05,sn.z+1.2))*.6;for(let ye=0;ye<3;ye++){let Ue=le[ye]*en(1.7,1,It(ct(te,.4,.85)));Te.uCol.value[ye].set(...O_[ye]).multiplyScalar(Ue),Te.uLit.value.setComponent(ye,Ue)}let We=te<1?en(1.3,-1.3,It(ct(te,.62,.97))):en(-1.3,1.3,Ne);return Te.uLamp.value=P.eye.x+We*(R.one?oi.w*.7:(R.x[2]-R.x[0]+oi.w)/2)*(1+2/P.d),Te.uWarm.value.set(1,.72,.5).multiplyScalar(.4*en(.35,1,Je)),Te.uRed.value.set(1,.03,.1).multiplyScalar((1-It(ct(te,.6,.98)))*1.4),Te.uWords.value=It(ct(te,.72,.95))*Ce,Te.uFoot.value=7*ct(te,.5,.82)**1.25,o.updateMatrixWorld(),Q}return{scene:o,camera:Z,place:R,ready:m,layout:H,view:z,onPage:q,update:ce,pictures:{room:f,noise:v.uNoise.value,back:sn.back,scale:370/sn.r/1920},textures:()=>[h,f,v.uNoise.value,...e?e.textures:[]],dispose(){o.traverse(ae=>{ae.geometry?.dispose(),ae.material?.dispose()});for(let ae of this.textures())ae.dispose()}}}var Rp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},B_=new ei(-1,1,1,-1,0,1),lf=class extends Mt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},H_=new lf,is=class{constructor(e){this._mesh=new He(H_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Co=class extends Ni{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Jh.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new is(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ta=class extends Ni{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},ol=class extends Ni{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var al=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Co(Rp),this.copyPass.material.blending=nr,this.clock=new Xc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ta!==void 0&&(o instanceof Ta?n=!0:o instanceof ol&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cl=class extends Ni{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new et}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var V_=`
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
  }`,G_=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,W_=`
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
  }`,q_=`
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
    // (0 in the picture's alpha: the way out of the lab, js/lab/hall.js, whose colours are final)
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
  }`,X_={uniforms:{tDiffuse:{value:null},resolution:{value:new xe(1/1024,1/512)}},vertexShader:`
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
    }`},j_=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ll=(i,e)=>new bt({vertexShader:j_,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}),uf=class extends Ni{constructor({strength:e=.32,threshold:t=1,knee:n=.5}={}){super();let r=()=>new Kt(4,4,{type:vn,depthBuffer:!1});this.near=[r(),r()],this.far=[r(),r()],this.bright=ll(V_,{tDiffuse:{value:null},uTexel:{value:new xe},uThreshold:{value:t},uKnee:{value:n}}),this.down=ll(G_,{tDiffuse:{value:null},uTexel:{value:new xe}}),this.blur=ll(W_,{tDiffuse:{value:null},uDir:{value:new xe}}),this.composite=ll(q_,{tDiffuse:{value:null},tNear:{value:null},tFar:{value:null},uStrength:{value:e},uGrade:{value:0}}),this.composite.toneMapped=!1,this.quad=new is(this.bright),this.glowing=!0}setSize(e,t){let n=Math.max(2,Math.round(e/4)),r=Math.max(2,Math.round(t/4)),s=Math.max(2,Math.round(e/16)),o=Math.max(2,Math.round(t/16));this.near.forEach(a=>a.setSize(n,r)),this.far.forEach(a=>a.setSize(s,o)),this.srcSize=[e,t]}_run(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}_blur(e,t,n,r){let[s,o]=t;this.blur.uniforms.uDir.value.set(1/n,0),this.blur.uniforms.tDiffuse.value=s.texture,this._run(e,this.blur,o),this.blur.uniforms.uDir.value.set(0,1/r),this.blur.uniforms.tDiffuse.value=o.texture,this._run(e,this.blur,s)}render(e,t,n){let[r,s]=this.srcSize,[o,a]=[this.near[0].width,this.near[0].height],[c,l]=[this.far[0].width,this.far[0].height];this.glowing&&this._glow(e,n,r,s,o,a,c,l);let u=this.composite.uniforms;u.tDiffuse.value=n.texture,u.tNear.value=this.near[0].texture,u.tFar.value=this.far[0].texture,this._run(e,this.composite,this.renderToScreen?null:t)}_glow(e,t,n,r,s,o,a,c){this.bright.uniforms.tDiffuse.value=t.texture,this.bright.uniforms.uTexel.value.set(1/n,1/r),this._run(e,this.bright,this.near[0]),this._blur(e,this.near,s,o),this.down.uniforms.tDiffuse.value=this.near[0].texture,this.down.uniforms.uTexel.value.set(1/s,1/o),this._run(e,this.down,this.far[0]),this._blur(e,this.far,a,c),this._blur(e,this.far,a,c)}dispose(){[...this.near,...this.far].forEach(e=>e.dispose()),[this.bright,this.down,this.blur,this.composite].forEach(e=>e.dispose()),this.quad.dispose()}},Cp={[Uh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[yi]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[Bh]:"NEUTRAL_TONE_MAPPING"};function Pp(i,e){let t=`${e.toneMapping}|${e.outputColorSpace}`;i.userData.outputKey!==t&&(i.userData.outputKey=t,i.defines={},kt.getTransfer(e.outputColorSpace)===Yt&&(i.defines.SRGB_TRANSFER=""),Cp[e.toneMapping]&&(i.defines[Cp[e.toneMapping]]=""),i.needsUpdate=!0)}var hf=class extends Ni{constructor(e){super(),this.needsSwap=!1,this.draw=e}render(e,t,n){e.setRenderTarget(this.renderToScreen?null:n),this.draw()}};function Ip(i,e,t,n){let r=new Kt(4,4,{type:vn,samples:0}),s=new al(i,r),o=new cl(e,t),a=new hf(n);s.addPass(o),s.addPass(a);let c=new uf;s.addPass(c),Pp(c.composite,i);let l=new Co(X_);return s.addPass(l),{render(u,h){o.enabled=c.glowing=u,a.enabled=h,s.render()},sceneTarget:r,programs(){return Pp(c.composite,i),[[c.bright,!1],[c.down,!1],[c.blur,!1],[c.composite,!l.enabled],[l.material,!0]]},setSize(u,h,f){s.setPixelRatio(f),s.setSize(u,h),l.enabled=f<1.75,l.material.uniforms.resolution.value.set(1/(u*f),1/(h*f))},setBloom:u=>c.enabled=u,setGrade:u=>c.composite.uniforms.uGrade.value=u,dispose:()=>s.dispose()}}function Lp(){let i=new bt({transparent:!0,depthWrite:!1,blending:yn,uniforms:{uOpacity:{value:0},uReveal:{value:0},uColor:{value:new et(ri.amber)}},vertexShader:`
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
      }`}),e=new He(new Rt(140,140),i);return e.rotation.x=-Math.PI/2,e.position.y=-.62,e.renderOrder=-1,e.frustumCulled=!1,{group:e,update(t){i.uniforms.uReveal.value=en(0,60,It(ct(t,...Nt.grid)));let n=en(1,.22,It(ct(t,.14,.3)));i.uniforms.uOpacity.value=n*(1-It(ct(t,...Nt.unity)))}}}var Aa=new L;function Ui(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Aa.copy(e),Aa[n]=0,Aa.normalize();let l=.5*o/(o+a),u=1-Aa.angleTo(i)/c;return Math.sign(Aa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Po=class extends jn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,m=new L,v=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*s,u[g+1]=l.y*Math.sign(a.y)+c.y*s,u[g+2]=l.z*Math.sign(a.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=Ui(m,c,"z","y",s,n),f[p+1]=1-Ui(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),f[p+0]=1-Ui(m,c,"z","y",s,n),f[p+1]=1-Ui(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),f[p+0]=1-Ui(m,c,"x","z",s,e),f[p+1]=Ui(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Ui(m,c,"x","z",s,e),f[p+1]=1-Ui(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),f[p+0]=1-Ui(m,c,"x","y",s,e),f[p+1]=1-Ui(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),f[p+0]=Ui(m,c,"x","y",s,e),f[p+1]=1-Ui(m,c,"y","x",s,t);break}}};function Fp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Mt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=Dp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let m=Dp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Dp(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new At(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function ff(i,e){if(e===rp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Sa||e===Kc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Sa)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var df=new Map;function pf(i,e,t,n,r){let s=`${i},${e},${t},${n},${r}`,o=df.get(s);return o||df.set(s,o=new Po(i,e,t,n,r)),new Mt().copy(o)}function Up(){df.clear()}var Np=()=>new Ss({color:ri.amber,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});function zt({size:i,at:e=[0,0,0],material:t,radius:n=.04,wire:r=!0,keepWire:s=0,fx:o="drop",drop:a=3,dir:c=new L(0,-3,0),geometry:l=null,shadow:u=!0}){let[h,f,d]=i,m=l;if(!m){let E=Math.max(.004,Math.min(n,Math.min(h,f,d)/2-.002));m=pf(h,f,d,E>.03?3:2,E),m.translate(0,f/2,0)}let v=t.clone();v.alphaHash=!0,v.transparent=!1,v.opacity=0;let g=new He(m,v);g.receiveShadow=!0,g.userData.shadowCaster=u;let p=new xt;p.add(g),p.position.set(e[0],e[1],e[2]),p.visible=!1;let y=null;if(r==="edges")y=new Ts(new xa(m,25),Np()),p.add(y);else if(r){let E=new jn(h,f,d).translate(0,f/2,0);y=new Ts(new xa(E),Np()),E.dispose(),p.add(y)}let x=p.position.clone();function b(E){let M=E>5e-4;if(p.visible=M,!M)return;let T=ct(E,.06,.8);switch(o){case"drop":{p.position.y=x.y+a*(1-rf(T));let A=Math.sin(Math.PI*ct(E,.62,.9));p.scale.y=1-.035*A;break}case"rise":p.scale.y=Math.max(.001,Ro(ct(E,.04,.85)));break;case"slide":p.position.copy(x).addScaledVector(c,1-rf(T));break;case"pop":p.scale.setScalar(Math.max(.001,tl(ct(E,.04,.8),1.2)));break}if(v.opacity=It(ct(E,.34,.8)),g.castShadow=u&&E>.6,y){let A=It(ct(E,.02,.2)),_=It(ct(E,.68,1));y.material.opacity=A*(1-(1-s)*_)*.9}}return{root:p,mesh:g,mat:v,set:b,rest:x}}function _t(i,e,t={}){return zt({size:[1,1,1],geometry:i,material:e,wire:!1,fx:"drop",drop:2.4,shadow:!1,...t})}function On(i){let e=Fp(i.map(t=>t.index?t.toNonIndexed():t));return i.forEach(t=>t.dispose()),e}function ai(i,e,t,n=.55){let r=t>1?e/(t-1)*n:0;return ct(i,r,r+1-n)}var zp={blender:{color:"#E87D0D",path:"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"},unity:{color:"#FFFFFF",path:"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"}};var Y_='"Inter", "Segoe UI", system-ui, sans-serif';function kp(i,e,t,n,r,s=1){let o=zp[e];i.save(),i.translate(t,n),i.scale(r/24,r/24),i.globalAlpha=s,i.fillStyle=o.color,i.fill(new Path2D(o.path)),i.restore()}var Op=(i,e,t,n,r,s)=>{if(i.roundRect){i.roundRect(e,t,n,r,s);return}s=Math.min(s,n/2,r/2),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()},Dt=(i,e,t,n,r,s,o=0)=>{i.fillStyle=s,o?(i.beginPath(),Op(i,e,t,n,r,o),i.fill()):i.fillRect(e,t,n,r)},Bn=(i,e,t,n,r,s,o=500,a="left")=>{i.font=`${o} ${r}px ${Y_}`,i.fillStyle=s,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)};function Bp(i,e,t,n,{fill:r,line:s,outline:o,lit:a}){let c=(u,h,f)=>[e+(u-f)*n*.866,t+(u+f)*n*.5-h*n],l=(u,h,f,d=1.5)=>{i.beginPath(),u.forEach(([m,v],g)=>g?i.lineTo(m,v):i.moveTo(m,v)),i.closePath(),h&&(i.fillStyle=h,i.fill()),f&&(i.strokeStyle=f,i.lineWidth=d,i.stroke())};l([c(-1,0,-1),c(1,0,-1),c(1,0,1),c(-1,0,1)],r.floor,s),l([c(-1,0,-1),c(1,0,-1),c(1,1,-1),c(-1,1,-1)],r.wallB,s),l([c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1)],r.wallA,s),l([c(-.95,0,-.6),c(-.8,0,-.6),c(-.8,.3,-.6),c(-.95,.3,-.6)],null,null),l([c(-.95,.28,-.6),c(-.8,.28,-.6),c(-.8,.28,.6),c(-.95,.28,.6)],r.desk,s),l([c(-.3,.28,.1),c(.4,.28,.1),c(.4,.28,.6),c(-.3,.28,.6)],r.desk,o||s,o?2.6:1.5),a&&(i.fillStyle=a,i.beginPath(),i.arc(...c(0,.5,.4),n*.05,0,7),i.fill())}function Io(){return Yn((i,e,t)=>{Dt(i,0,0,e,t,"#232323"),Dt(i,0,0,e,40,"#1d1d1d"),kp(i,"blender",12,7,26),["File","Edit","Render","Window","Help"].forEach((c,l)=>Bn(i,c,56+l*62,20,15,"#c9c9c9")),["Layout","Modeling","Sculpting","Shading"].forEach((c,l)=>{Dt(i,e-380+l*92,8,84,26,l===1?"#3f3f3f":"#2b2b2b",6),Bn(i,c,e-338+l*92,21,13,l===1?"#f0f0f0":"#a8a8a8",500,"center")});let n=50,r=46,s=e-50-270,o=t-46-90,a=i.createLinearGradient(0,r,0,r+o);a.addColorStop(0,"#404040"),a.addColorStop(1,"#565656"),i.fillStyle=a,i.fillRect(n,r,s,o),i.save(),i.beginPath(),i.rect(n,r,s,o),i.clip(),i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=1;for(let c=-14;c<=14;c++)i.beginPath(),i.moveTo(n+s/2+c*60,r+o*.52),i.lineTo(n+s/2+c*200,r+o),i.stroke();for(let c=0;c<9;c++){let l=r+o*.52+c*c*o*.5/60;i.beginPath(),i.moveTo(n,l),i.lineTo(n+s,l),i.stroke()}i.strokeStyle="rgba(203,68,68,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(n,r+o*.78),i.lineTo(n+s,r+o*.7),i.stroke(),i.strokeStyle="rgba(112,171,58,0.85)",i.beginPath(),i.moveTo(n+s*.52,r+o*.5),i.lineTo(n+s*.62,r+o),i.stroke(),Bp(i,n+s*.5,r+o*.5,150,{fill:{floor:"#6a6a6a",wallA:"#7a7a7a",wallB:"#8b8b8b",desk:"#a0a0a0"},line:"rgba(30,30,30,0.9)",outline:"#f5a623"}),i.restore(),Bn(i,"User Perspective",n+12,r+16,12,"rgba(255,255,255,0.7)"),Bn(i,"(1) Lab",n+12,r+32,11,"rgba(255,255,255,0.5)");for(let c=0;c<9;c++)Dt(i,10,54+c*42,30,30,c===1?"#4772b3":"#333",5);Dt(i,e-264,46,264,210,"#282828"),Bn(i,"Scene Collection",e-250,62,13,"#dcdcdc",600),["Lab","Walls","Desks","Chairs","Workstation","Monitor","Headset"].forEach((c,l)=>{Dt(i,e-250+(l?14:0),82+l*22,6,6,l===5?"#f5a623":"#7a7a7a",3),Bn(i,c,e-236+(l?14:0),86+l*22,12,l===5?"#f5a623":"#bcbcbc")}),Dt(i,e-264,262,264,t-262-90,"#2b2b2b"),["Location","Rotation","Scale"].forEach((c,l)=>{Bn(i,c,e-250,286+l*60,12,"#c4c4c4",600);for(let u=0;u<3;u++)Dt(i,e-250+u*78,298+l*60,72,22,"#3d3d3d",4)}),Dt(i,0,t-84,e,84,"#262626");for(let c=0;c<40;c++)Dt(i,60+c*22,t-60,1,c%5?8:16,"#555");[180,320,470,640].forEach(c=>{i.save(),i.translate(c,t-30),i.rotate(Math.PI/4),Dt(i,-6,-6,12,12,"#f5a623"),i.restore()})},1024,640)}function ul(){return Yn((i,e,t)=>{Dt(i,0,0,e,t,"#383838"),Dt(i,0,0,e,44,"#282828"),kp(i,"unity",12,8,28),["File","Edit","Assets","GameObject","Window"].forEach((c,l)=>Bn(i,c,56+l*70,22,14,"#cfcfcf")),Dt(i,e/2-70,8,44,28,"#4c8be6",5),i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2-55,15),i.lineTo(e/2-55,29),i.lineTo(e/2-43,22),i.fill(),Dt(i,e/2-20,8,44,28,"#4a4a4a",5),Dt(i,e/2+28,8,44,28,"#4a4a4a",5),Dt(i,0,44,200,t-44-190,"#2f2f2f"),Bn(i,"Hierarchy",12,62,13,"#e0e0e0",600),[["SampleScene",0],["Lab",1],["Walls",2],["Desks",2],["XR Origin",1],["Workstation",1],["Monitor",2],["Headset",2]].forEach(([c,l],u)=>{c==="Monitor"&&Dt(i,0,78+u*24,200,24,"#2c5d87"),Bn(i,c,16+l*16,91+u*24,13,c==="Monitor"?"#ffffff":"#c8c8c8")});let r=204,s=e-204-270,o=t-44-190,a=i.createLinearGradient(0,44,0,44+o);a.addColorStop(0,"#4b6f97"),a.addColorStop(1,"#a9bccd"),i.fillStyle=a,i.fillRect(r,44,s,o),i.save(),i.beginPath(),i.rect(r,44,s,o),i.clip(),Bp(i,r+s*.5,44+o*.55,165,{fill:{floor:"#6f747e",wallA:"#c9c2b6",wallB:"#d6cfc2",desk:"#c79f6e"},line:"rgba(20,24,32,0.55)",outline:"#ff9f1a",lit:"#ffd28a"}),i.restore(),Bn(i,"Scene",r+10,62,13,"#e6e6e6",600),i.strokeStyle="#e04b4b",i.lineWidth=3,i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-30,108),i.stroke(),i.strokeStyle="#7fc043",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-60,62),i.stroke(),i.strokeStyle="#4c8be6",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-88,110),i.stroke(),Dt(i,e-266,44,266,t-44-190,"#2f2f2f"),Bn(i,"Inspector",e-254,62,13,"#e0e0e0",600),Bn(i,"Monitor",e-254,92,15,"#ffffff",600),["Transform","Mesh Renderer","XR Simple Interactable"].forEach((c,l)=>{Dt(i,e-258,112+l*88,250,26,"#3c3c3c",3),Dt(i,e-250,121+l*88,8,8,"#4c8be6",2),Bn(i,c,e-234,126+l*88,12,"#dcdcdc",600);for(let u=0;u<3;u++)Dt(i,e-250,146+l*88+u*18,232-u*40,9,"#454545",2)}),Dt(i,0,t-186,e,186,"#2b2b2b"),Bn(i,"Project",12,t-168,13,"#e0e0e0",600),["Models","Materials","Scenes","Scripts","Prefabs","XR"].forEach((c,l)=>{Dt(i,20+l*130,t-138,100,70,"#3a3a3a",6),Dt(i,20+l*130+28,t-128,44,34,"#7f8a99",4),Bn(i,c,70+l*130,t-50,12,"#cfcfcf",500,"center")})},1024,640)}function Lo(i=0){return Yn((e,t,n)=>{Dt(e,0,0,t,n,"#1e1f24"),Dt(e,0,0,t,34,"#2a2b31"),Dt(e,0,34,220,n-34,"#232429");for(let s=0;s<14;s++)Dt(e,18+s%3*14,56+s*24,90+(s*37+i*11)%90,8,s===4?"#5b8fd9":"#4a4d57",3);let r=["#c586c0","#9cdcfe","#dcdcaa","#569cd6","#ce9178","#6a9955"];for(let s=0;s<24;s++){let o=250+(s%4===2?30:0)+(s%7===3?30:0);for(let a=0;a<3+(s+i)%3;a++){let c=40+((s+1)*(a+3)*37+i*17)%120;Dt(e,o,60+s*22,c,9,r[(s+a+i)%r.length],3),o+=c+12}}},1024,640)}function Hp(){return Yn((i,e,t)=>{Dt(i,0,0,e,t,"#f3f3ef");let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(0,0,0,0.05)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.lineCap="round",i.lineJoin="round",[[90,"Blender","#d0701a"],[380,"Unity","#2a2f3a"],[670,"XR","#2c6db4"]].forEach(([s,o,a])=>{i.strokeStyle=a,i.lineWidth=5,i.beginPath(),Op(i,s,130,220,110,14),i.stroke(),i.font='600 44px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.fillText(o,s+110,188)}),i.strokeStyle="#333",i.lineWidth=5,[[318,372],[608,662]].forEach(([s,o])=>{i.beginPath(),i.moveTo(s,186),i.lineTo(o,186),i.moveTo(o-16,170),i.lineTo(o,186),i.lineTo(o-16,202),i.stroke()}),i.strokeStyle="#3a7a3a",i.lineWidth=4,i.strokeRect(120,300,220,150),i.beginPath(),i.moveTo(120,360),i.lineTo(230,360),i.lineTo(230,450),i.moveTo(230,300),i.lineTo(230,330),i.stroke(),i.strokeStyle="#a33",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(440,330+s*34),i.lineTo(600+s*53%110,330+s*34+(s%2*6-3)),i.stroke();i.fillStyle="#f7e27a",i.fillRect(760,300,130,120),i.strokeStyle="rgba(0,0,0,0.35)",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(776,332+s*20),i.lineTo(870-s%2*28,332+s*20),i.stroke()},1024,460,{redraw:!0})}function Vp(){return Yn((i,e,t)=>{let n=e/2;i.fillStyle="#f4f2ec",i.beginPath(),i.arc(n,n,n,0,7),i.fill(),i.strokeStyle="#2c2f38";for(let r=0;r<12;r++){let s=r/12*Math.PI*2;i.lineWidth=r%3?4:8,i.beginPath(),i.moveTo(n+Math.sin(s)*n*.78,n-Math.cos(s)*n*.78),i.lineTo(n+Math.sin(s)*n*.9,n-Math.cos(s)*n*.9),i.stroke()}i.lineCap="round",i.lineWidth=9,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(-1.05)*n*.5,n-Math.cos(-1.05)*n*.5),i.stroke(),i.lineWidth=6,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(.35)*n*.72,n-Math.cos(.35)*n*.72),i.stroke()},256,256)}function Gp(i="#8f9bab"){return Yn((e,t,n)=>{Dt(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=4,e.strokeRect(6,6,t/2-9,n-12),e.strokeRect(t/2+3,6,t/2-9,n-12),e.fillStyle="rgba(0,0,0,0.42)";for(let r=0;r<2;r++)for(let s=0;s<6;s++)Dt(e,24+r*(t/2),34+s*12,t/2-48,5,"rgba(0,0,0,0.42)",2);Dt(e,t/2-22,n*.5,10,70,"#d9dbe0",4),Dt(e,t/2+12,n*.5,10,70,"#d9dbe0",4)},256,640)}function Wp(i="#dedbd3"){return Yn((e,t,n)=>{Dt(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=4;for(let r=0;r<3;r++){let s=8+r*(n/3);e.strokeRect(8,s,t-16,n/3-12),Dt(e,t/2-40,s+(n/3-12)/2-4,80,8,"#8a8f99",4)}},256,256)}function qp(){return Yn((i,e,t)=>{for(let n=0;n<9;n++){let r=n/9*t;Dt(i,0,r,e,t/9-8,"#e6e2d8"),Dt(i,0,r+t/9-8,e,8,"rgba(60,55,45,0.55)")}},128,512)}function hl(){return Yn((i,e,t)=>{Dt(i,0,0,e,t,"#1b1c21");for(let n=0;n<5;n++)for(let r=0;r<16;r++)Dt(i,14+r*30,14+n*26,26,22,"#2e3038",4);Dt(i,110,118,260,22,"#2e3038",4)},512,160)}function Xp(){return Yn((i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5f86b8"),n.addColorStop(.55,"#a9c1dc"),n.addColorStop(1,"#f0d9b5"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(70,86,100,0.55)";for(let r=0;r<14;r++){let s=40+r*53%60,o=24+r*37%70;i.fillRect(r*(e/14),t-o,s,o)}},1024,256)}function jp(){return Yn((i,e,t)=>{Dt(i,0,0,e,t,"#eef0f2"),i.strokeStyle="#3d6db0",i.lineWidth=2,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t*.45),i.lineTo(e*.55,t*.45),i.lineTo(e*.55,t-30),i.moveTo(e*.55,30),i.lineTo(e*.55,t*.22),i.stroke(),i.strokeStyle="#8fa8c8",i.lineWidth=1;for(let n=1;n<12;n++)i.beginPath(),i.moveTo(30+n*((e-60)/12),30),i.lineTo(30+n*((e-60)/12),t-30),i.stroke();i.fillStyle="#3d6db0",[[70,60],[150,60],[230,60],[e*.7,t*.7]].forEach(([n,r])=>i.fillRect(n,r,34,22))},512,320)}function Yp(){return Yn((i,e,t)=>{i.strokeStyle="rgba(226,181,63,0.95)",i.lineWidth=16,i.lineCap="butt";let n=20,r=130;[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([s,o,a,c])=>{i.beginPath(),i.moveTo(s+a*r,o),i.lineTo(s,o),i.lineTo(s,o+c*r),i.stroke()})},512,512)}function Kp({materials:i}){let e=new xt,t=el.half*2,n=zt({size:[t+.4,.5,t+.4],at:[0,-.6,0],material:i.slab,radius:.08,fx:"slide",dir:new L(0,-6,0),shadow:!1}),r=zt({size:[t+.46,.05,t+.46],at:[0,-.42,0],material:i.brass,radius:.012,fx:"slide",dir:new L(0,0,0),wire:!1,shadow:!1});e.add(n.root,r.root);let s=t,o=s*s,a=new jn(.985,.06,.985).translate(0,.03,0),c=new Yr(a,i.tile,o);c.receiveShadow=!0,c.frustumCulled=!1;let l=new Float32Array(o),u=[],h=new et(5659496),f=new et(6580856),d=new et;for(let b=0;b<s;b++)for(let E=0;E<s;E++){let M=b*s+E,T=b-s/2+.5,A=E-s/2+.5;u.push([T,A]),l[M]=Math.hypot(T-_n.workstation[0],A-_n.workstation[2])/9*.6+si(M)*.06,d.copy(h).lerp(f,((b+E)%2?.5:.1)+si(M+9)*.35),c.setColorAt(M,d)}e.add(c);let m=new cn,v=-1;function g(b){if(b!==v){v=b;for(let E=0;E<o;E++){let M=ct(b,l[E],l[E]+.4),[T,A]=u[E],_=M<=0?1e-4:Math.max(1e-4,tl(M,1.1));m.position.set(T,-.06-1.3*(1-Ro(M)),A),m.scale.set(_,_,_),m.updateMatrix(),c.setMatrixAt(E,m.matrix)}c.instanceMatrix.needsUpdate=!0}}let p=zt({size:[3.9,.02,3.3],at:[_n.workstation[0],0,_n.workstation[2]+.55],material:i.rug,radius:.008,fx:"drop",drop:2.2,wire:!1,shadow:!1});e.add(p.root);let y=new Ft({map:Yp(),transparent:!0,opacity:0,depthWrite:!1,color:12566463}),x=new He(new Rt(2.9,2.9),y);return x.rotation.x=-Math.PI/2,x.position.set(3.4,.004,3),x.renderOrder=1,e.add(x),{group:e,update(b){n.set(ct(b,...Nt.slab)),r.set(ct(b,...Nt.trim)),g(ct(b,...Nt.tiles));let E=ct(b,...Nt.rug);p.set(E),y.opacity=It(ct(E,.4,1))*.85},glow(b){p.mat.emissive.setRGB(.035,.001,.005).multiplyScalar(b)}}}function Ut(i,e,t,n=[0,0,0],r=.012,s=null){let o=Math.max(.003,Math.min(r,Math.min(i,e,t)/2-.001)),a=pf(i,e,t,o>.03?3:o>.012?2:1,o).translate(0,e/2,0);return s&&(s[0]&&a.rotateX(s[0]),s[1]&&a.rotateY(s[1]),s[2]&&a.rotateZ(s[2])),a.translate(n[0],n[1],n[2])}function $i(i,e,t,n=[0,0,0],r=20){return new _o(i,e,t,r).translate(0,t/2,0).translate(n[0],n[1],n[2])}function mf(i,e=[0,0,0],t=10){return new Ii(i,t,Math.max(6,t-2)).translate(e[0],e[1],e[2])}function fl(i,e){let t=new et(e),n=i.attributes.position.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r.set([t.r,t.g,t.b],s*3);return i.setAttribute("color",new At(r,3)),i}function St(i,e,t,n,r=0){return r&&i.rotateY(r),i.translate(e,t,n)}function Fs(i,e,t,n,r=0){let s=new Rt(i.screen.w,i.screen.h).translate(0,i.screen.y,i.screen.z);return St(s,e,t,n,r)}var Ra=null;function Do(){return Ra||(Ra=K_()),{base:Ra.base.clone(),fabric:Ra.fabric.clone()}}function $p(){Ra=null}function K_(){let i=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2,s=Ut(.34,.03,.05,[.17,.07,0],.01);s.rotateY(r),i.push(s);let o=Math.cos(r)*.34,a=-Math.sin(r)*.34;i.push($i(.035,.035,.05,[o,0,a],10))}let e=On([...i,$i(.032,.032,.34,[0,.08,0],12),Ut(.44,.03,.4,[0,.4,0],.01),Ut(.04,.24,.05,[0,.4,-.26],.01),Ut(.05,.04,.34,[-.29,.62,-.05],.015),Ut(.05,.04,.34,[.29,.62,-.05],.015),Ut(.03,.2,.03,[-.29,.44,-.05],.008),Ut(.03,.2,.03,[.29,.44,-.05],.008)]),t=On([Ut(.5,.09,.48,[0,.42,.02],.04),Ut(.46,.5,.07,[0,.66,-.27],.04,[-.12,0,0])]);return{base:e,fabric:t}}function Ca(i,e){return{body:On([Ut(i+.06,e+.06,.045,[0,.15,0],.02),Ut(.09,.16999999999999998,.05,[0,0,-.045],.01),Ut(.34,.02,.22,[0,0,0],.01)]),screen:{w:i,h:e,y:.15+.03+e/2,z:.0235},top:.15+e+.06}}var dl=()=>Ut(.46,.022,.16,[0,0,0],.008),pl=()=>Ut(.06,.028,.1,[0,0,0],.025);function gf(){return{base:Ut(.5,.02,.34,[0,0,0],.01),lid:Ut(.5,.33,.015,[0,.02,-.16],.008,[-.22,0,0])}}var rs=()=>On([$i(.045,.04,.1,[0,0,0],14),Ut(.02,.06,.03,[.06,.02,0],.008)]);function ml(){return{body:On([$i(.09,.1,.02,[0,0,0],16),Ut(.025,.42,.025,[0,.02,0],.008,[.15,0,0]),Ut(.025,.36,.025,[.04,.4,.06],.008,[-.75,0,0]),$i(.02,.11,.14,[.04,.6,-.16],16).rotateX(0)]),bulb:mf(.035,[.04,.6,-.14],10)}}function vf(i=1){let e=i,t=[],n=[5144395,6066002,4288066,6922330];for(let r=0;r<9;r++){let s=r/9*Math.PI*2+r*.7,o=(.1+r%3*.05)*e,a=mf(.13*e,[Math.cos(s)*o,(.32+r%4*.08)*e,Math.sin(s)*o],8);a.scale(1,1.25,1),t.push(fl(a,n[r%n.length]))}return t.push(fl(mf(.16*e,[0,.5*e,0],8),n[1])),{pot:On([$i(.15*e,.11*e,.24*e,[0,0,0],16),$i(.155*e,.155*e,.03*e,[0,.24*e,0],16)]),leaves:On(t)}}function Zp(){return{shell:On([Ut(.4,.22,.26,[0,.02,0],.07),Ut(.46,.05,.04,[0,.13,-.12],.02)]),dark:On([Ut(.33,.14,.02,[0,.06,.135],.03),Ut(.3,.13,.05,[0,.055,-.15],.04),new Is(.17,.018,8,24,Math.PI).rotateX(Math.PI/2).translate(0,.14,-.28)])}}var xf=()=>On([new Is(.05,.011,8,20).rotateX(-.9).translate(0,.07,.03),new Oc(.022,.09,4,10).rotateX(Math.PI/2-.25).translate(0,.03,-.03)]);function Jp({materials:i}){let e=new xt,t=el.wallH,n=x=>(e.add(x.root),x),r=n(zt({size:[.3,t,10.3],at:[-5.15,0,-.15],material:i.paint,radius:.02,fx:"rise"})),s=n(zt({size:[10,t,.3],at:[0,0,-5.15],material:i.paint,radius:.02,fx:"rise"})),o=[],a=(x,b,E)=>{n(x),o.push({p:x,wallKey:b,order:E})},c=new L(.6,0,0),l=new L(0,0,.6);a(zt({size:[.06,1.05,10],at:[-4.97,0,0],material:i.wainscot,radius:.015,fx:"slide",dir:c,wire:!1}),"wallA",0),a(zt({size:[9.94,1.05,.06],at:[.03,0,-4.97],material:i.wainscot,radius:.015,fx:"slide",dir:l,wire:!1}),"wallB",0),a(zt({size:[.09,.03,10],at:[-4.955,1.05,0],material:i.brass,radius:.01,fx:"slide",dir:c,wire:!1,shadow:!1}),"wallA",1),a(zt({size:[9.94,.03,.09],at:[.03,1.05,-4.955],material:i.brass,radius:.01,fx:"slide",dir:l,wire:!1,shadow:!1}),"wallB",1),a(zt({size:[.04,.12,10],at:[-4.93,0,0],material:i.baseboard,radius:.01,fx:"slide",dir:c,wire:!1}),"wallA",1),a(zt({size:[9.94,.12,.04],at:[.03,0,-4.93],material:i.baseboard,radius:.01,fx:"slide",dir:l,wire:!1}),"wallB",1),a(zt({size:[.36,.05,10.36],at:[-5.15,t,-.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallA",2),a(zt({size:[10.06,.05,.36],at:[0,t,-5.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallB",2);let u=n(zt({size:[.4,t+.06,.4],at:[-4.8,0,-4.8],material:i.paint,radius:.03,fx:"rise"})),h=wi(Xp(),.9),f=[],d=x=>(f.push(n(x)),x),m=d(zt({size:[.02,1.62,6],at:[-4.985,1.1,-.7],material:h,radius:.004,fx:"slide",dir:new L(.4,0,0),wire:!1,shadow:!1})),v=(x,b,E=i.plasticWhite)=>d(zt({size:x,at:b,material:E,radius:.01,fx:"drop",drop:1.2,wire:!1}));v([.1,.06,6.2],[-4.95,2.72,-.7]),v([.1,.05,6.2],[-4.95,1.08,-.7]),[-3.7,-1.7,.3,2.3].forEach(x=>v([.1,1.66,.07],[-4.95,1.08,x])),v([.26,.04,6.4],[-4.88,1.04,-.7],i.laminate),d(zt({size:[.03,.62,6],at:[-4.93,2.1,-.7],material:wi(qp(),.95),radius:.004,fx:"drop",drop:1,wire:!1,shadow:!1})),v([.1,.08,6.1],[-4.93,2.72,-.7],i.plasticWhite),d(zt({size:[3,1.4,.03],at:[1.1,.95,-4.97],material:wi(Hp(),1),radius:.008,fx:"slide",dir:new L(0,0,.5),wire:!1,shadow:!1})),v([3.1,1.5,.02],[1.1,.9,-4.99],i.steel),v([3,.04,.09],[1.1,.9,-4.93],i.steel),d(zt({size:[.6,.6,.01],at:[3.95,2.72,-4.985],geometry:new Cs(.3,40),material:wi(Vp(),1),fx:"drop",drop:1,wire:!1,shadow:!1})),d(zt({size:[.66,.66,.05],at:[3.95,2.72,-4.975],geometry:new Is(.31,.03,8,40),material:i.brass,fx:"drop",drop:1,wire:!1,shadow:!1})),d(zt({size:[1.3,2.2,.04],at:[3.85,0,-4.98],material:i.slab,radius:.006,fx:"slide",dir:new L(0,0,.5),wire:!1,shadow:!1})),v([.09,2.24,.14],[3.2,0,-4.93],i.woodDark),v([.09,2.24,.14],[4.5,0,-4.93],i.woodDark),v([1.4,.09,.14],[3.85,2.2,-4.93],i.woodDark);let g=d(zt({size:[1.02,2.1,.05],at:[4.42,0,-4.86],geometry:Ut(1.02,2.1,.05,[-.51,0,0],.012),material:i.wood,radius:.012,fx:"drop",drop:1.4,wire:!1}));g.root.rotation.y=.62;let p=d(zt({size:[.12,.04,.09],at:[4.42,1,-4.86],geometry:Ut(.12,.04,.09,[-.9,0,0],.01),material:i.brass,radius:.01,fx:"drop",drop:1.4,wire:!1,shadow:!1}));p.root.rotation.y=.62;let y={wallA:Nt.wallA,wallB:Nt.wallB,corner:Nt.corner};return{group:e,update(x){let b=T=>ct(x,...y[T]);r.set(b("wallA")),s.set(b("wallB")),u.set(b("corner"));for(let{p:T,wallKey:A,order:_}of o)T.set(ct(b(A),.35+_*.12,.85+_*.08));let E=ct(x,...Nt.glazing);f.forEach((T,A)=>T.set(ai(E,A,f.length,.7)));let M=It(ct(x,...Nt.unity));m.mat.color.setScalar(m.mat.userData.picture=en(.8,1.15,M))}}}async function Qp({materials:i,rest:e}){let t=new xt,n=_n.deskX,r=[],s=[],o=x=>(t.add(x.root),r.push(x),x),a=x=>(t.add(x.root),s.push(x),x),c=x=>o(zt({size:[.76,.72,.04],at:[n,0,x],material:i.laminate,radius:.008,fx:"drop",drop:3.2})),l=Rr(Wp(),.6),u=x=>o(zt({size:[.5,.68,.7],at:[n-.15,0,x],material:l,radius:.012,fx:"drop",drop:3.2}));c(2.67),u(1.9),c(.55),c(-1.65),u(-3.45),c(-3.97),o(zt({size:[.84,.04,6.7],at:[n,.72,-.65],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1})),await e();let h=[{tex:Io(),gain:.85},{tex:Lo(1),gain:.85},{tex:ul(),gain:.85}],f=[-.12,.28,-.3],d=[-2.3,-.55,.95],m=hl(),v=[],g=[];for(let[x,b]of _n.deskStations.entries()){await e();let E=Ca(.86,.52);a(_t(St(E.body,n-.05,.76,b,Math.PI/2),i.plastic,{shadow:!0})),a(_t(Fs(E,n-.05,.76,b,Math.PI/2),wi(h[x].tex,h[x].gain),{shadow:!1})),a(_t(St(dl(),n+.3,.76,b,Math.PI/2),Rr(m,.5))),a(_t(St(pl(),n+.3,.76,b+.36),i.plastic)),a(_t(St(Ut(.22,.48,.46,[0,0,0],.02),n-.05,0,d[x],Math.PI/2),i.plastic,{drop:3})),await e();let M=Do();await e();let T=-Math.PI/2+f[x];a(_t(St(M.base,n+1.15,0,b+.1,T),i.steelDark,{drop:3.4,shadow:!0})),a(_t(St(M.fabric,n+1.15,0,b+.1,T),x===1?i.fabricBlue:i.fabric,{drop:3.4,shadow:!0}))}await e();let p=ml();a(_t(St(p.body,n-.22,.76,_n.deskStations[0]-.62,Math.PI/2),i.steelDark));let y=a(_t(St(p.bulb,n-.22,.76,_n.deskStations[0]-.62,Math.PI/2),i.lampBulb.clone(),{shadow:!1}));return v.push(y),g.push(new L(n-.02,1.35,_n.deskStations[0]-.5)),a(_t(St(rs(),n+.28,.76,_n.deskStations[1]-.5),i.plasticWhite)),a(_t(St(Ut(.22,.03,.3,[0,0,0],.004),n+.3,.76,_n.deskStations[1]+.55,.3),i.paper)),a(_t(St(rs(),n+.25,.76,_n.deskStations[2]-.5,1.2),i.pot)),{group:t,lampPositions:g,bulbs:v,update(x){let b=ct(x,...Nt.desks);r.forEach((M,T)=>M.set(ai(b,T,r.length,.6)));let E=ct(x,...Nt.props);s.forEach((M,T)=>M.set(ai(E,T,s.length,.62)))}}}async function em({materials:i,rest:e}){let t=new xt,n=[],r=[];[[-4.4,"#8593a6"],[-3.55,"#7c8f9c"]].forEach(([p,y])=>{let x=zt({size:[.8,2,.55],at:[p,0,-4.68],material:Rr(Gp(y),.5,.25),radius:.015,fx:"rise"});t.add(x.root),n.push(x)}),await e();let s=-2.05,o=-4.76,a=[.02,.55,1.05,1.55,2.03],c=On([Ut(.04,2.06,.38,[-.83,0,0],.006),Ut(.04,2.06,.38,[.83,0,0],.006),...a.map(p=>Ut(1.66,.03,.38,[0,p,0],.006))]),l=zt({size:[1.7,2.06,.38],at:[s,0,o],geometry:c,material:i.steel,fx:"rise"});t.add(l.root),n.push(l),await e();let u=[9187129,3103372,3042127,8092546,13672762,3356223,13222836],h=[11636322,10846810,12294768],f=[5597834,7304320,4942691],d=[],m=0,v=()=>si(m++*1.37+3.1);for(let[p,y]of a.slice(0,4).entries()){let x=-.78,b=y+.03;for(;x<.7;){let E,M,T,A;if(p===0?(E=.28+v()*.12,M=.26+v()*.1,T=.3,A=f[Math.floor(v()*f.length)]):p===2&&v()>.4?(E=.28+v()*.14,M=.3+v()*.12,T=.32,A=h[Math.floor(v()*h.length)]):(E=.05+v()*.04,M=.3+v()*.12,T=.27,A=u[Math.floor(v()*u.length)]),x+E>.8)break;d.push(fl(Ut(E,M,T,[x+E/2,b,0],.004),A)),x+=E+(p===0||p===2?.04:.005),p>=1&&v()>.9&&(x+=.16),await e()}}let g=zt({size:[1.7,1.7,.38],at:[s,0,o],geometry:On(d),material:i.vertex,radius:.01,fx:"drop",drop:2.6,wire:!1});return t.add(g.root),r.push(g),{group:t,update(p){let y=ct(p,...Nt.storage);n.forEach((x,b)=>x.set(ai(y,b,n.length,.5))),r.forEach(x=>x.set(ct(y,.55,1)))}}}async function tm({materials:i,rest:e}){let[t,,n]=_n.island,r=new xt,s=[],o=[],a=d=>(r.add(d.root),s.push(d),d),c=d=>(r.add(d.root),o.push(d),d);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([d,m])=>a(zt({size:[.07,.71,.07],at:[t+d,0,n+m],material:i.steelDark,radius:.012,fx:"drop",drop:3.2,wire:!1}))),a(zt({size:[3.2,.05,1.1],at:[t,.71,n],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1}));let l=(d,m,v,g)=>{let p=new Rt(.46,.3).translate(0,.165,.009).rotateX(-.22).translate(0,.02,-.16);return St(p,d,m,v,g)};await e();let u=.76;c(_t(St(Ut(1.5,.006,.95,[0,0,0],.002),t-.25,u,n,.12),Rr(jp(),.9,0)));let h=gf(),f=gf();await e(),c(_t(St(h.base,t-1.1,u,n+.28),i.steel)),c(_t(St(h.lid,t-1.1,u,n+.28),i.steel)),c(_t(l(t-1.1,u,n+.28,0),wi(Lo(3),.85),{shadow:!1})),await e(),c(_t(St(f.base,t+1.15,u,n-.22,Math.PI),i.steel)),c(_t(St(f.lid,t+1.15,u,n-.22,Math.PI),i.steel)),c(_t(l(t+1.15,u,n-.22,Math.PI),wi(Io(),.85),{shadow:!1})),await e(),c(_t(St(rs(),t+.55,u,n+.32,.8),i.plasticWhite)),c(_t(St(rs(),t-.1,u,n-.36,2.1),i.pot));for(let[d,m,v,g]of[[t-.45,n+1.1,Math.PI-.2,i.fabric],[t+.75,n+1,Math.PI+.4,i.fabricBlue],[t+.2,n-1.05,.15,i.fabric]]){await e();let p=Do();await e(),c(_t(St(p.base,d,0,m,v),i.steelDark,{drop:3.4,shadow:!0})),c(_t(St(p.fabric,d,0,m,v),g,{drop:3.4,shadow:!0}))}return{group:r,update(d){let m=ct(d,...Nt.island);s.forEach((g,p)=>g.set(ai(m,p,s.length,.5)));let v=ct(d,...Nt.props);o.forEach((g,p)=>g.set(ai(v,p,o.length,.62)))}}}var nm='"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif',$_=1024,Z_=614,bf={x:.895,y:.16,r:.085};function J_(i,e,t,n,r,s="left"){let o=[...e].map(l=>i.measureText(l).width),a=o.reduce((l,u)=>l+u,0)+r*(e.length-1),c=s==="center"?t-a/2:s==="right"?t-a:t;[...e].forEach((l,u)=>{i.fillText(l,c,n),c+=o[u]+r})}function Q_(i,e,t){i.textBaseline="alphabetic",i.fillStyle="#ff3355",i.beginPath(),i.arc(50,56,10,0,Math.PI*2),i.fill(),i.font=`700 28px ${nm}`,i.fillStyle="rgba(255,240,240,0.92)",J_(i,"REC",70,66,4),i.save(),i.font=`700 92px ${nm}`,i.shadowColor="rgba(255,51,85,0.75)",i.shadowBlur=28,i.fillStyle="#fff3f3",i.fillText("NeuroMaze",40,t-48),i.restore()}var e2=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,t2=`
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
`;function im(i,{w:e,h:t}){let n=Yn((h,f,d)=>Q_(h,f,d),$_,Z_,{redraw:!0}),r={uChrome:{value:n},uOn:{value:0},uTime:{value:0},uHover:{value:0},uTap:{value:0},uFade:{value:1},uButton:{value:new L(bf.x,bf.y,bf.r)}},s=new bt({uniforms:r,vertexShader:e2,fragmentShader:t2,toneMapped:!1,transparent:!0,depthWrite:!1,blending:Yi,blendSrc:ii,blendDst:pi,blendSrcAlpha:Ls,blendDstAlpha:pi}),o=new He(i);o.visible=!1;let a={mesh:new He(new Rt(e,t),s),textures:[n],fade(h){r.uFade.value=h}};a.mesh.frustumCulled=!1;let c=0,l=-1,u=0;return{mesh:o,glass:a,get open(){return r.uOn.value<.001?0:Math.max(It(ct(r.uOn.value,.08,.7)),.006)},setOn(h){r.uOn.value=h},setHover(h){c=h?1:0},press(){l=performance.now()},animate(h){let f=Math.min(.05,Math.max(0,h-u));u=h,r.uTime.value=h,r.uHover.value+=(c-r.uHover.value)*(1-Math.exp(-f*10)),r.uTap.value=l<0?0:Math.min(1,(performance.now()-l)/520),r.uTap.value>=1&&(l=-1)}}}async function rm({materials:i,rest:e}){let[t,,n]=_n.workstation,r=_n.tableTop,s=new xt,o=[],a=(_,w=s)=>(w.add(_.root),o.push(_),_),c=[];c.push(a(zt({size:[2.8,.05,1.3],at:[t,r-.05,n],material:i.wood,radius:.012,fx:"drop",drop:2.6,keepWire:.1}))),[-1.32,1.32].forEach(_=>c.push(a(zt({size:[.05,r-.05,1.1],at:[t+_,0,n],material:i.laminate,radius:.01,fx:"drop",drop:3.2})))),c.push(a(zt({size:[2.56,.42,.03],at:[t,.26,n-.5],material:i.laminate,radius:.008,fx:"drop",drop:3.2,wire:!1})));let l=c.map(_=>_.mat.color.clone());await e();let[u,h]=_n.monitorRel,f=t+u,d=n+h,m=Ca(1,.6),v=new xt;s.add(v),a(_t(St(m.body,f,r,d),i.plastic,{shadow:!0}),v),a(_t(Fs(m,f,r,d),wi(Io(),.9),{shadow:!1}),v);let g=new Ft({map:ul(),transparent:!0,opacity:0,depthWrite:!1}),p=new He(Fs(m,f,r,d),g);p.position.z=.0015,p.renderOrder=2,p.visible=!1,v.add(p);let y=im(Fs(m,f,r,d),m.screen);y.mesh.position.z=.003,v.add(y.mesh),await e();let x=Ca(.86,.52);a(_t(St(x.body,t-.8,r,n-.38,.25),i.plastic,{shadow:!0})),a(_t(Fs(x,t-.8,r,n-.38,.25),wi(Lo(2),.85),{shadow:!1})),await e(),a(_t(St(dl(),t-.15,r,n+.12),Rr(hl(),.5))),a(_t(St(pl(),t+.34,r,n+.14,.1),i.plastic)),await e();let b=Zp();await e(),a(_t(St(b.shell,t+1.02,r,n+.1,-.5),i.plasticWhite)),a(_t(St(b.dark,t+1.02,r,n+.1,-.5),i.plastic)),await e(),a(_t(St(xf(),t+.9,r,n+.47,.6),i.plasticWhite)),a(_t(St(xf(),t+1.1,r,n+.42,1.05),i.plasticWhite)),await e();let E=ml();a(_t(St(E.body,t-1.2,r,n-.42,.5),i.steelDark));let M=a(_t(St(E.bulb,t-1.2,r,n-.42,.5),i.lampBulb.clone(),{shadow:!1}));await e(),a(_t(St(rs(),t-1.02,r,n+.2,.4),i.plasticWhite)),a(_t(St(Ut(.22,.025,.3,[0,0,0],.004),t-.62,r,n+.32,.25),i.paper)),a(_t(St(Ut(.22,.48,.46,[0,0,0],.02),t+1,0,n-.22,-.2),i.plastic,{drop:3}));for(let[_,w,R,F]of[[t+1.35,n+1.3,Math.PI+.75,i.fabric],[t-.85,n+1.7,Math.PI-.55,i.fabricBlue]]){await e();let D=Do();await e(),a(_t(St(D.base,_,0,w,R),i.steelDark,{drop:3.4,shadow:!0})),a(_t(St(D.fabric,_,0,w,R),F,{drop:3.4,shadow:!0}))}let T=m.top-.15,A={group:v,unityMat:g,preview:y,center:new L(f,r+.15+.03+.3,d+.03),bezel:{w:1.06,h:T,d:.045,cy:r+.15+T/2,z:d},x:f};return{group:s,target:A,desk:{top:{x:t,y:r,z:n,w:1.392,d:.642},things:[{x:f,z:d,w:.17,d:.11,h:.02},{x:t-.8,z:n-.38,w:.17,d:.11,h:.02,turn:.25},{x:t-.15,z:n+.12,w:.23,d:.08,h:.022},{x:t+.34,z:n+.14,w:.03,d:.05,h:.028,turn:.1},{x:t+1.02,z:n+.1,w:.18,d:.12,h:.22,turn:-.5},{x:t-.62,z:n+.32,w:.11,d:.15,h:.025,turn:.25},{x:t+.9,z:n+.46,w:.025,d:.07,h:.05,turn:.6},{x:t+1.1,z:n+.41,w:.025,d:.07,h:.05,turn:1.05},{x:t-1.02,z:n+.2,w:.035,d:.035,h:.1}]},lampPosition:new L(t-1.1,r+.75,n-.5),bulb:M,update(_){let w=ct(_,...Nt.workstation);o.forEach((F,D)=>F.set(ai(w,D,o.length,.68)));let R=It(ct(_,...Nt.screens));p.visible=R>.001,g.opacity=R,y.setOn(It(ct(_,...Nt.preview)))},shade(_){c.forEach((w,R)=>w.mat.color.copy(l[R]).multiplyScalar(1-(R?.92:.7)*_))},animate(_){y.animate(_)}}}async function sm({materials:i,rest:e}){let t=new xt,n=[],r=o=>(t.add(o.root),n.push(o),o);for(let[o,a]of[[-2,.7],[.9,.62]]){await e();let c=vf(a);r(_t(St(c.pot,-4.85,1.08,o),i.pot)),r(_t(St(c.leaves,-4.85,1.08,o),i.vertex))}await e();let s=vf(1.7);return r(_t(St(s.pot,-4.2,0,3.9),i.pot,{drop:3})),r(_t(St(s.leaves,-4.2,0,3.9),i.vertex,{drop:3})),await e(),r(_t($i(.17,.15,.4,[2.75,0,-4.6],18),i.steelDark,{drop:3})),r(_t(On([$i(.075,.075,.42,[3.02,.35,-4.72],14),$i(.03,.03,.08,[3.02,.77,-4.72],10)]),i.tape,{drop:3})),r(_t(St(Ut(.55,.42,.5,[0,0,0],.01),4.6,0,-4.45,.1),i.cardboard,{drop:3})),r(_t(St(Ut(.42,.3,.4,[0,0,0],.01),4.62,.42,-4.42,-.15),i.cardboard,{drop:3})),{group:t,update(o){let a=ct(o,...Nt.props);n.forEach((c,l)=>c.set(ai(a,l,n.length,.62)))}}}var n2=.02;function om({top:i,glass:e,things:t,pictures:n}){let r={uRoom:{value:n.room},uNoise:{value:n.noise},uDark:{value:0},uAmount:{value:0},uGlass:{value:e},uRing:{value:new xe(n.back,n.scale)},uThing:{value:t.map(a=>new yt(a.x,a.z,a.w,a.d))},uTurn:{value:t.map(a=>new L(Math.cos(a.turn||0),Math.sin(a.turn||0),a.h))}},s=new bt({uniforms:r,vertexShader:`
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
          light *= 1.0 - 0.72 * (1.0 - smoothstep(-0.25 * high, ${n2} + high * 0.55, lies)) * (1.0 - 0.75 * far);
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
      }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:Yi,blendSrc:ii,blendDst:pi,blendSrcAlpha:Ls,blendDstAlpha:ii}),o=new He(new Rt(i.w*2,i.d*2).rotateX(-Math.PI/2),s);return o.position.set(i.x,i.y+6e-4,i.z),o.visible=!1,{group:o,update(a,c){o.visible=c>.001,r.uDark.value=a,r.uAmount.value=c}}}var yf=.045;function am({workstation:i,stage:e,onChange:t=()=>{},onOpen:n=()=>{},isAvailable:r=()=>!0}){let s=i.target,o=s.bezel,a=new xt,c=new Ft({color:16760938,side:on,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),l=new He(new Po(o.w,o.h,o.d,2,.02),c);l.position.set(s.x,o.cy,o.z),l.visible=!1,s.group.add(l);let u=new L(0,1,0),h=new Ft({color:16773590,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new He(new _o(.006,.006,1,6).translate(0,.5,0),h);f.visible=!1,f.frustumCulled=!1;let d=new Ft({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),m=new He(new Ii(.02,12,12),d);m.visible=!1,a.add(f,m);let v=document.createElement("button");v.className="lab-tag",v.type="button",v.disabled=!0,v.tabIndex=-1,v.setAttribute("aria-label","NeuroMaze: go to chapter 04, Creative works"),v.innerHTML='<span class="lab-tag__box"><i class="lab-tag__dot"></i><span class="lab-tag__name">NeuroMaze</span><span class="lab-tag__state">Up next \u2193</span></span>',e.parentElement.appendChild(v);let g=v.firstElementChild,p=!1,y=g.offsetWidth||190,x=()=>{if(p)return;let Ie=g.offsetWidth||190;Ie!==y&&(y=Ie,t())},b=typeof ResizeObserver<"u"?new ResizeObserver(x):null;b?.observe(g),b||window.addEventListener("resize",x,{passive:!0}),document.fonts?.ready.then(x),document.fonts?.addEventListener("loadingdone",x);let E=new L,M=new L,T=new L,A=new L,_=new L,w=new L,R=-1,F=!1,D=!1,H=NaN,P=0,z=NaN,j=-1,q=-1,Z=-1,J=!1,ce=0,ae=-1,_e=null,W=null,Y=!1,te=0,le=null,Ce=null,Ne=e.closest?.(".story")||e.parentElement,Te=new To,Je=new xe,Q=()=>!p&&Ce&&r()&&z>=Nt.hover[0],fe=()=>{ce++,t()},N=0,We=()=>{!Q()||N||(s.preview.press(),v.classList.add("is-opening"),t(),N=setTimeout(()=>{N=0,v.classList.remove("is-opening"),p||n()},220))},ye=Ie=>{Ie!==_e&&(_e=Ie,s.preview.setHover(Ie===!0),Ne.style.cursor=Ie?"pointer":"",fe())};function Ue(Ie){if(!Q())return!1;let ve=e.getBoundingClientRect();return!ve.width||!ve.height||(Je.set((Ie.clientX-ve.left)/ve.width*2-1,-(Ie.clientY-ve.top)/ve.height*2+1),Math.abs(Je.x)>1||Math.abs(Je.y)>1)?!1:(Te.setFromCamera(Je,Ce),Te.intersectObject(s.group,!0).some(we=>we.object.visible&&we.object!==l))}function he(Ie){W&&Math.hypot(Ie.clientX-W.x,Ie.clientY-W.y)>8&&(W=null),!(Ie.pointerType==="touch"||!Q())&&(le={clientX:Ie.clientX,clientY:Ie.clientY},!te&&(te=requestAnimationFrame(()=>{te=0,!(!le||!Q())&&ye(Ue(le))})))}function tt(){le=null,ye(null)}function Le(Ie){Y=!1;let ve=v.contains(Ie.target);Ie.isPrimary===!1||Ie.pointerType!=="touch"&&Ie.button!==0||!Q()||!ve&&!Ue(Ie)||(W={id:Ie.pointerId,x:Ie.clientX,y:Ie.clientY,at:performance.now(),progress:z,label:ve})}function I(Ie){let ve=W;if(W=null,!(!ve||Ie.pointerId!==ve.id||z!==ve.progress||performance.now()-ve.at>500||Math.hypot(Ie.clientX-ve.x,Ie.clientY-ve.y)>8||!(ve.label?v.contains(Ie.target):Ue(Ie)))){if(ve.label){Y=!0;return}We()}}let C=()=>{W=null,Y=!1},ee=Ie=>{Ie.detail>0&&"PointerEvent"in window&&!Y||(Y=!1,We())},re=Ie=>ve=>{v.contains(ve.target)||Ie(ve)},ge=re(he),de=re(Le),ze=re(I),Ge=re(C);v.addEventListener("click",ee),"PointerEvent"in window&&(Ne.addEventListener("pointermove",ge,{passive:!0}),Ne.addEventListener("pointerleave",tt,{passive:!0}),Ne.addEventListener("pointerdown",de,{passive:!0}),Ne.addEventListener("pointerup",ze,{passive:!0}),Ne.addEventListener("pointercancel",Ge,{passive:!0}),v.addEventListener("pointermove",he,{passive:!0}),v.addEventListener("pointerdown",Le,{passive:!0}),v.addEventListener("pointerup",I,{passive:!0}),v.addEventListener("pointercancel",C,{passive:!0}));function ke(Ie,ve,we,ht=!1,nt=0){Ce=ve;let Ke=r();if(!ht&&Ie!==z&&(z=Ie,W=null,Y=!1,_e!==null&&(_e=null,s.preview.setHover(!1),Ne.style.cursor="",ce++)),Ie===H&&nt===P&&we.w===j&&we.h===q&&y===Z&&Ke===J&&ce===ae)return!1;H=Ie,P=nt;let Ye=we.w!==j;j=we.w,q=we.h,Z=y,J=Ke,ae=ce;let lt=Ie>=Nt.hover[0],ut=It(ct(Ie,...Nt.select)),G=Math.max(ut,lt&&_e!==null?Number(_e):It(ct(Ie,...Nt.hover))),De=.0035+.0015*ut;l.visible=G>.001,l.scale.set(1+2*De/o.w,1+2*De/o.h,1+2*De/o.d);let oe=1-It(ct(nt,...es.label));c.opacity=(.55*G-.15*ut)*oe,s.group.position.y=yf*ut,s.unityMat.color.setScalar(1+.16*ut),ve.matrixWorld.extractBasis(A,_,w),E.copy(ve.position).addScaledVector(A,.8).addScaledVector(_,-.55).addScaledVector(w,-.7),T.copy(s.center).setY(s.center.y+s.group.position.y),M.subVectors(T,E);let Ae=M.length();M.divideScalar(Ae);let $e=Ro(G);f.visible=G>.001,f.position.copy(E),f.quaternion.setFromUnitVectors(u,M),f.scale.set(1,Ae*$e,1),h.opacity=.34*G*(1-ut),f.visible=f.visible&&ut<.999,m.visible=$e>.98&&ut<.999,m.position.copy(T),d.opacity=.9*G*(1-ut),m.scale.setScalar(1-.35*ut);let je=ut*oe;v.style.opacity=String(je);let pt=Ke&&lt&&je>.001;if(v.disabled=!pt,v.tabIndex=pt?0:-1,v.classList.toggle("is-interactive",pt),je>.001){F||x(),T.set(s.x+o.w/2,o.cy+o.h/2+s.group.position.y,o.z).project(ve);let Re=(T.x*.5+.5)*we.w,K=(-T.y*.5+.5)*we.h;(!nt||!F||Ye)&&(D=we.w-Re-30-y-12<0),D?(T.set(s.x,o.cy+o.h/2+s.group.position.y,o.z).project(ve),Re=Math.min(we.w-y/2-12,Math.max(y/2+12,(T.x*.5+.5)*we.w)),K=(-T.y*.5+.5)*we.h):Re=Math.min(Re,we.w-42-y),K=Math.max(D?140:96,K),v.classList.toggle("is-above",D),v.style.transform=`translate(${(Re+(we.x||0)).toFixed(1)}px, ${(K+(we.y||0)).toFixed(1)}px)`}F=je>.001;let Pe=Math.round(ut*100)/100;return Pe!==R&&(R=Pe,e.style.setProperty("--lab-focus",String(Pe))),!0}return{group:a,update:ke,stats:()=>({manualHover:_e}),dispose(){p=!0,clearTimeout(N),Ne.style.cursor="",b?.disconnect(),window.removeEventListener("resize",x),document.fonts?.removeEventListener("loadingdone",x),cancelAnimationFrame(te),Ne.removeEventListener("pointermove",ge),Ne.removeEventListener("pointerleave",tt),Ne.removeEventListener("pointerdown",de),Ne.removeEventListener("pointerup",ze),Ne.removeEventListener("pointercancel",Ge),v.removeEventListener("pointermove",he),v.removeEventListener("pointerdown",Le),v.removeEventListener("pointerup",I),v.removeEventListener("pointercancel",C),v.removeEventListener("click",ee),v.remove(),e.style.removeProperty("--lab-focus")}}}function lm({quality:i}){let e=new xt,t=cm([[0,"rgba(232,181,102,0.55)"],[.45,"rgba(201,113,63,0.18)"],[1,"rgba(201,113,63,0)"]]),n=new Ft({map:t,transparent:!0,opacity:0,blending:yn,depthWrite:!1,toneMapped:!1}),r=new He(new Rt(30,30).rotateX(-Math.PI/2),n);r.position.y=-.72,r.renderOrder=-2,e.add(r);let s=i.low?110:240,o=new Float32Array(s*3),a=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s*3);for(let d=0;d<s;d++)o[d*3]=(si(d*3.1)-.5)*20,o[d*3+1]=-.5,o[d*3+2]=(si(d*5.7)-.5)*20,a[d]=si(d*7.3),c[d]=.012+si(d*11.9)*.02;let u=new Mt;u.setAttribute("position",new At(l,3));let h=new As({size:.09,map:cm([[0,"rgba(255,240,215,1)"],[1,"rgba(255,240,215,0)"]]),color:ri.champagne,transparent:!0,opacity:0,blending:yn,depthWrite:!1,toneMapped:!1,sizeAttenuation:!0}),f=new vi(u,h);return f.frustumCulled=!1,e.add(f),{group:e,update(d,m){let v=It(ct(d,...Nt.slab));n.opacity=v*.12,h.opacity=v*.28;for(let g=0;g<s;g++){let p=(m*c[g]+a[g])%1;l[g*3]=o[g*3]+Math.sin(m*.15+a[g]*6.28)*.5,l[g*3+1]=o[g*3+1]+p*9,l[g*3+2]=o[g*3+2]+Math.cos(m*.12+a[g]*6.28)*.5}u.attributes.position.needsUpdate=!0}}}function cm(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);i.forEach(([s,o])=>n.addColorStop(s,o)),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Dn(e);return r.colorSpace=Bt,r}function i2(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,t=i||e;return{low:t,maxDpr:2,shadowSize:t?1024:2048,bloom:!t}}function r2(){return Tt.shadowmap_pars_fragment=Tt.shadowmap_pars_fragment.replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`),jc}async function um({canvas:i,stage:e,state:t,pause:n=null}){performance.mark("hiwi:start");let r=i2(),s=document.documentElement.classList.contains("has-story"),o=!1,a=!0,c=0,l=new ni({canvas:i,antialias:!r.bloom,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!s});l.debug.checkShaderErrors=!1,l.outputColorSpace=Bt,l.toneMapping=yi,l.toneMappingExposure=1,l.shadowMap.enabled=!0;let u=!!window.SceneWeak;l.shadowMap.type=u?r2():Dh,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.setClearColor(ri.bg,1);let h=new rn;h.background=new et(ri.bg),h.matrixWorldAutoUpdate=!1;let f=window.SceneIdle,d=Ee=>new Promise(Ze=>setTimeout(Ze,Ee));n||(n=(Ee=200,Ze=900)=>f?f.quiet(Ee,Ze):d(Ee));let m=t.buildLog=[],v=performance.now(),g=matchMedia("(pointer: coarse)").matches,p=performance.now(),y=async()=>{!g||performance.now()-p<6||t.visible||!f?.nextGap||(await f.nextGap(),p=performance.now())},x=async Ee=>{m.push({step:Ee,ms:Math.round(performance.now()-v)}),await n(),v=p=performance.now()},b=2.5,E=1.5,M=e.closest(".story"),T=(Ee=b,Ze=E)=>{let vt=(M||e).getBoundingClientRect(),at=window.innerHeight;return vt.top<at*(1+Ee)&&vt.bottom>-at*Ze},A=typeof IntersectionObserver>"u"||T(),_=!A;_?l.setDrawingBufferSize(4,4,1):l.setDrawingBufferSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight),Math.min(window.devicePixelRatio||1,r.maxDpr)),await x("renderer");let w=vp(),R=new L,F=Tp(R),{camera:D}=F,H=Mp(h,r),P=H.group.children.find(Ee=>Ee.castShadow&&Ee.shadow),z=new Float64Array(48).fill(NaN),j=P?[P.matrixWorld.elements,P.target.matrixWorld.elements,P.shadow.camera.projectionMatrix.elements]:[],q=Lp(),Z=Kp({materials:w});await x("grid+floor");let J=Jp({materials:w});await x("walls");let ce=await Qp({materials:w,rest:y});await x("desks");let ae=await em({materials:w,rest:y});await x("storage");let _e=await tm({materials:w,rest:y});await x("island");let W=await rm({materials:w,rest:y});await x("workstation");let Y=await sm({materials:w,rest:y});await x("props");let te=lm({quality:r});Up(),$p(),await x("atmosphere");let le=()=>{},Ce=am({workstation:W,stage:e,onChange:()=>le(),onOpen:()=>{if(window.WorksPlayer?.showShelf?.(0))return;let Ee=matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("chapter-work")?.scrollIntoView({behavior:Ee?"auto":"smooth",block:"start"})},isAvailable:()=>!o&&a&&!document.hidden&&(!s||mt())});[q,te,Z,J,ce,ae,_e,W,Y,Ce].forEach(Ee=>h.add(Ee.group)),H.setPractical(ce.lampPositions[0],W.lampPosition),R.copy(W.target.center);let Te=[new L(0,.02,.5),new L(.3,.75,-4.1)].map(Ee=>Ee.add(R)),Je=[...ce.bulbs,W.bulb];await x("assemble"),await n(250,800,!0),v=performance.now(),of(h,await yp(l)),await x("environment");let Q=Ap({renderer:l,glass:W.target.preview.glass,coarse:r.low,games:()=>t.games?.()||null,pictures:async()=>location.protocol!=="file:"?["neuromaze-room.webp","neuromaze-card.webp?v=2","escapequest-card.webp?v=2","loopshoot-card.webp?v=2"].map(Ee=>`assets/works/${Ee}`):(await new Promise(Ee=>document.head.appendChild(Object.assign(document.createElement("script"),{src:"assets/works/hall-pictures.js",onload:Ee,onerror:Ee}))),window.HallPictures||[]),onPicture:()=>{N=!0}}),fe=om({...W.desk,glass:R,pictures:Q.pictures});h.add(fe.group);let N=!0,We=!0,ye=!1;await x("hall");function Ue(){l.autoClear=!1,We?l.clearDepth():(l.state.buffers.color.setClear(...he?[.00152,.00152,.00212,0]:[5/255,5/255,7/255,1],!1),l.clear(),l.setClearColor(ri.bg,1));let Ee=l.getContext();he||Ee.colorMask(!0,!0,!0,!1),l.render(Q.scene,Q.camera),he||Ee.colorMask(!0,!0,!0,!0),l.autoClear=!0}let he=r.bloom?Ip(l,h,D,Ue):null,tt=!!he,Le=Math.min(window.devicePixelRatio||1,r.maxDpr),I={w:0,h:0,x:0,y:0},C=0,ee=new xe,re=(Ee,Ze,vt)=>(l.getDrawingBufferSize(ee),ee.x===Math.floor(Ee*vt)&&ee.y===Math.floor(Ze*vt)&&l.getPixelRatio()===vt);function ge(){if(o)return;let Ee=Math.max(1,e.clientWidth),Ze=Math.max(1,e.clientHeight),vt=_?[4,4,1]:[Ee,Ze,Le],at=re(...vt),$t=Ee===I.w&&Ze===I.h;if(!($t&&at))return I.w=Ee,I.h=Ze,I.x=e.offsetLeft,I.y=e.offsetTop,at||l.setDrawingBufferSize(...vt),he?.setSize(...vt),$t||(F.resize(Ee,Ze),C++),de(),t.sharp=!1,(!s||it>0&&ie)&&Fe(),!0}function de(){let{fov:Ee,dist:Ze}=F.end();Q.layout(I.w,I.h,Ee,Ze),N=!0}let ze=0,Ge=!1,ke=()=>{o||_||A&&!t.over||Me||(clearTimeout(ze),ze=0,_=!0,t.sharp=!1,ge())};window.SceneIdle?.holds("lab",ke);function Ie(){clearTimeout(ze),ze=0,o||window.SceneIdle?.claim("lab"),!(!_||o)&&(_=!1,s&&(nt=rt()),ge(),s&&!ie&&Cl())}function ve(){_&&Ge&&!t.over&&T(.25,.25)&&(A=!0,Ie())}function we(){A?(window.SceneIdle?.claim("lab"),clearTimeout(ze),ze=0,Ge&&_&&!t.over&&(f?f.quiet(120,400):Promise.resolve()).then(()=>{A&&!t.over&&Ie()})):!Me&&window.SceneIdle?.leaving("lab")?ke():!_&&!ze&&(ze=setTimeout(()=>{if(ze=0,!o){if(Me){we();return}(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{o||_||A||Me||(_=!0,t.sharp=!1,ge())})}},3e3))}let ht=typeof ResizeObserver<"u"?new ResizeObserver(ge):null;ht?.observe(e),ht||window.addEventListener("resize",ge,{passive:!0});let nt=0,Ke=0,Ye=NaN,lt=-1,ut=null,G=-1,De=!1,oe=!1,Ae=0,$e=0,je=[];function pt(){let Ee=0,Ze=!1,vt=at=>{je[Ee]!==at&&(je[Ee]=at,Ze=!0),Ee++};return h.traverseVisible(at=>{if(!at.isMesh||!at.castShadow)return;vt(at.id),at.isInstancedMesh&&vt(at.instanceMatrix.version);let $t=at.matrixWorld.elements;for(let Ct=0;Ct<15;Ct++)Ct%4!==3&&vt($t[Ct])}),je.length!==Ee&&(je.length=Ee,Ze=!0),Ze}let Pe=new et(he?2360851:1770251),Re=null,K=0;function k(Ee){if(!(Ee===K&&!Ee)){if(K=Ee,!Re){let Ze=new Set;h.traverse(vt=>{vt.material&&!Array.isArray(vt.material)&&Ze.add(vt.material)}),Re=[...Ze].filter(vt=>vt.userData.picture||vt.userData.reflects)}for(let Ze of Re)Ze.userData.picture?Ze.color.setRGB(1-.86*Ee,1-.975*Ee,1-.965*Ee).multiplyScalar(Ze.userData.picture):Ze.envMapIntensity=.55*(1-.9*Ee)}}let $={fly:0,side:0,drift:0,lit:[.9,.9,.9]};function ue(Ee,Ze,vt=!1){let at=s&&t.walk||$,$t=at!==ut||at.step!==G,Ct=Ee!==Ye||lt!==C||$t,ln=It(ct(Ee,...Nt.unity)),Ln=Math.min(1,at.fly/es.over),hi=W.target.preview;if(We=at.fly===0||Q.view(at).z>Q.place.open,Ct&&We){q.update(Ee),Z.update(Ee),J.update(Ee,Ze),ce.update(Ee),ae.update(Ee),_e.update(Ee),Y.update(Ee);let ur=It(ct(Ln,...es.lamps));Je.forEach(zg=>zg.mat.emissiveIntensity=(.2+2.4*ln)*(1-ur));let zr=It(ct(Ln,...es.lights)),Xo=It(ct(Ln,...es.glow));k(zr),h.background.setHex(ri.bg).lerp(Pe,Xo),Z.glow(Xo),fe.update(zr,Xo),W.shade(Xo),H.update({unity:ln,out:zr,lamps:ur,glow:Xo,glowAt:Te})}We&&(te.update(Ee,Ze),W.animate(Ze)),Ct&&(W.update(Ee),R.y=W.target.center.y+yf,F.update(Ee,at.fly>0?Q.view(at):null));let Zt=Ce.update(Ee,D,I,vt,Ln);return Ct&&(he?.setGrade(ln*(1-.4*It(ct(Ln,...es.glow)))),Ye=Ee,lt=C,ut=at,G=at.step),ye=hi.open>0,R.y=W.target.center.y+W.target.group.position.y,ye&&(Ct||N)&&Q.update(at,D,R,hi.open),We?((Ct||Zt)&&(h.updateMatrixWorld(),$e++,pt()&&(De=!0)),De&&(!u||oe||!Ct)?(l.shadowMap.needsUpdate=!0,De=oe=!1):oe=De,!0):Ct}let be=!1;function X(){if(!P)return;P.updateWorldMatrix(!0,!1),P.target.updateWorldMatrix(!0,!1);let Ee=0;for(let Ze of j)for(let vt of Ze)vt!==z[Ee]&&(z[Ee]=vt,l.shadowMap.needsUpdate=!0),Ee++;P.shadow.needsUpdate&&(l.shadowMap.needsUpdate=!0)}function pe(){for(;;)try{Ep();return}catch(Ee){console.warn("HiWi lab: a picture could not be drawn \u2014",Ee)}}function ne(Ee=!0){if(o||!a||_)return;pe(),X();let Ze=l.shadowMap.enabled&&l.shadowMap.needsUpdate;he?he.render(We,ye):(We&&l.render(h,D),ye&&Ue()),N=!1,t.sharp=!0,Ze&&Ae++,Ee&&!be&&(performance.mark("hiwi:live"),be=!0,e.classList.add("is-live"))}function Fe(Ee=!0){return o||!ue(nt,Ke)&&!N&&!Ee?!1:(ne(),!0)}let Me=!1,Se=0,Xe=0,Qe=0,qe=!1,it=0,Oe=l.extensions.has("KHR_parallel_shader_compile"),ie=!s,S=!1,O=()=>{},U=null,V=0,B=()=>{},se=0,me=0,Be=e.parentElement,Ve=()=>getComputedStyle(i).visibility!=="hidden"&&parseFloat(getComputedStyle(Be).opacity)>.01,st=()=>typeof t.visible=="boolean"?t.visible:Ve(),mt=()=>!o&&a&&qe&&!document.hidden&&st();function rt(){return typeof t.override=="number"?t.override:t.progress}le=()=>{o||!a||!Me&&(!s||mt())&&(nt=rt(),Fe())};function Et(Ee){if(o||!Me)return;Se=requestAnimationFrame(Et),t.tick?.(Ee);let Ze=Ee-Xe,vt=Math.min(.05,Ze/1e3||.016);if(Xe=Ee,Ke+=vt,!a||!qe||document.hidden||(typeof t.visible=="boolean"?!t.visible:Qe++%10===0&&!Ve())){Mi();return}let at=nt;nt=rt(),(nt!==at||t.walk?.step!==jt)&&(pn=Ee),jt=t.walk?.step,Nr(Ze),!(u&&Ee-pn>200&&Ee-Ot<27)&&(Ot=Ee,Fe(!t.sharp||!be)&&it++)}let Gt=0,jt=0,pn=0,Ot=0,ft=0,Pn=!1,qt=[];function li(){if(Pn)return;Pn=!0;let Ee=[],Ze=vt=>requestAnimationFrame(at=>{vt&&Ee.push(at-vt),Ee.length<30?Ze(at):ft=Ee.sort(($t,Ct)=>$t-Ct)[3]});Ze(0)}function Nr(Ee){if(u||!ft||!(Ee>0)||Ee>250||qt.push(Ee)<40)return;let Ze=qt.sort((at,$t)=>at-$t).slice(0,35);qt.length=0,Gt=Ze.reduce((at,$t)=>at+$t,0)/Ze.length>Math.max(21,Math.min(ft,34)*1.28)?Gt+1:0,!(Gt<2)&&(u=!0,window.SceneWeak=1)}function Hn(){if(!(o||!a||Me)){if(!ie){if(S)return;S=!0,Si=!0,Bs();let Ee=c;ue(rt(),Ke),Cl().then(()=>{o||!a||Ee!==c||(performance.mark("hiwi:primed"),ie=!0,S=!1,O())});return}Ie(),Me=!0,Xe=performance.now(),nt=rt(),Se=requestAnimationFrame(Et)}}function Mi(){Me=!1,cancelAnimationFrame(Se),Se=0}if(s){let Ee=Mi;B=()=>{if(clearTimeout(V),V=0,o||!a||!qe||document.hidden){Ee();return}mt()?Hn():(Ee(),typeof t.visible!="boolean"&&(V=setTimeout(B,200)))},document.addEventListener("visibilitychange",B),O=B,Mi=()=>{Ee(),o||B()},typeof IntersectionObserver<"u"?(U=new IntersectionObserver(Ze=>{o||(qe=Ze[Ze.length-1].isIntersecting,qe?B():Mi())}),U.observe(e)):(qe=!0,B()),M?.addEventListener("sceneprogress",B)}else nt=1,t.progress=1,se=requestAnimationFrame(()=>{se=0,ge()}),document.fonts?.ready.then(()=>{o||(me=requestAnimationFrame(()=>{me=0,Fe()}))});function nn(Ee){o||(Ee.preventDefault(),a=!1,c++,ie=!1,S=!1,qo=null,In.length=0,Mi())}function ui(){o||(a=!0,of(h,wp(l)),C++,l.shadowMap.needsUpdate=!0,s?O():Fe())}i.addEventListener("webglcontextlost",nn),i.addEventListener("webglcontextrestored",ui),ge(),m.push({step:"post+size",ms:Math.round(performance.now()-v)});let Ur=new Kt(1,1),In=[],Vn=t.prepareLog=[],Si=!1,Bs=()=>{},Lg=new Promise(Ee=>{Bs=Ee}),ka=(Ee,Ze=4e3)=>Si?Promise.resolve():Promise.race([Lg,n(Ee,Ze)]);function Hs(Ee,Ze,vt=null){let at=Ze?null:Ur;if(!Oe)return nl(l,{objects:Ee,camera:D,lights:vt,target:at,gap:()=>f?.pauseUntil?f.pauseUntil(()=>Si,80,160):n(0,0)});let $t=l.getRenderTarget();l.setRenderTarget(at);try{return l.compileAsync(Ee,D,vt)}finally{l.setRenderTarget($t)}}function Dg(){let Ee={[qn]:on,[on]:qn,[Lt]:Lt},Ze=new xt,vt=new Set;return h.traverse(at=>{if(!at.isMesh||!(at.castShadow||at.userData.shadowCaster)||!at.material||Array.isArray(at.material))return;let $t=at.material,Ct=$t.shadowSide??Ee[$t.side],ln=[Ct,!!$t.map,!!at.isInstancedMesh,!!at.instanceColor].join();if(vt.has(ln))return;vt.add(ln);let Ln=new da({depthPacking:Kh,side:Ct,map:$t.map||null}),hi=at.isInstancedMesh?new Yr(at.geometry,Ln,1):new He(at.geometry,Ln);at.instanceColor&&(hi.instanceColor=at.instanceColor),Ze.add(hi)}),In.push(Ze),Ze}let Rl=null;function yd(Ee){let Ze=new xt;Rl||(Rl=new Rt(2,2));for(let[vt,at]of he.programs())at===Ee&&Ze.add(new He(Rl,vt));return In.push(Ze),Ze}function Fg(Ee){Ee.traverse(Ze=>{let vt=Ze.material?Array.isArray(Ze.material)?Ze.material:[Ze.material]:[];for(let at of vt)l.properties.get(at).currentProgram?.getUniforms()})}function Ng(){let Ee=new Set;return h.traverse(Ze=>{let vt=Ze.material?Array.isArray(Ze.material)?Ze.material:[Ze.material]:[];for(let at of vt){let $t=[...Object.values(at),...Object.values(at.uniforms||{}).map(Ct=>Ct?.value)];for(let Ct of $t)Ct?.isTexture&&!Ct.isRenderTargetTexture&&Ee.add(Ct)}}),[...Ee]}async function Ug(Ee){if(be||g)return;let Ze=new rn,vt=he?new Kt(8,8,{type:vn}):null;Ze.matrixWorldAutoUpdate=!1,Ze.fog=h.fog,Ze.environment=h.environment;let at=[],$t=[],Ct=[],ln=new Set,Ln={visible:{value:!0},frustumCulled:{value:!1},children:{value:[]},matrixWorldAutoUpdate:{value:!1}};h.updateMatrixWorld(),h.traverse(Zt=>{if(Zt.isLight)at.push(Object.create(Zt,Ln));else if((Zt.isMesh||Zt.isPoints||Zt.isLine||Zt.isSprite)&&Zt.material){let ur=Array.isArray(Zt.material)?Zt.material[0]:Zt.material,zr=[l.properties.get(ur).currentProgram?.id,ur.side,ur.transparent,ur.blending,!!Zt.castShadow].join();(ln.has(zr)?Ct:$t).push(Object.create(Zt,Ln)),ln.add(zr)}});let hi=[];for(let Zt=0;Zt<$t.length;Zt+=3)hi.push($t.slice(Zt,Zt+3));for(let Zt=0;Zt<Ct.length;Zt+=40)hi.push(Ct.slice(Zt,Zt+40));hi.push(null),wd=hi.length;try{for(let Zt of hi){if(!Ee())return;let ur=l.getRenderTarget();l.setRenderTarget(vt);try{Zt?(Ze.children=[...at,...Zt],l.shadowMap.needsUpdate=!0,l.render(Ze,D)):(Q.update($,D,R,1),Q.scene.traverse(zr=>{zr.visible=!0}),l.render(Q.scene,Q.camera),N=!0)}finally{l.setRenderTarget(ur)}await Ar(l,400),f?.nextGap&&await f.nextGap()}Ee()&&!be&&(he?.render(!0,!0),await Ar(l,400))}finally{Ze.children=[],vt?.dispose(),l.shadowMap.needsUpdate=!0}}let wd=0,qo=null;function Cl(){if(qo)return qo;let Ee=c;return qo=(async()=>{let Ze=[...h.children.filter(Ct=>!Ct.isLight).map((Ct,ln)=>[`room${ln}`,()=>Hs(Ct,!he,h),!0]),["room",()=>Hs(h,!he)],["hall",()=>Hs(Q.scene,!he)],["shadows",()=>Hs(Dg(),!1,h)],he&&["post",()=>Hs(yd(!1),!1).then(()=>Hs(yd(!0),!0))]].filter(Boolean),vt=[],at=performance.now();for(let[Ct,ln,Ln]of Ze){if(await ka(300),o||Ee!==c)return!1;let hi=performance.now(),Zt=ln();if(Vn.push({step:Ct,sync:Math.round(performance.now()-hi)}),Ln&&Oe){vt.push(Zt);continue}await Promise.all(vt.splice(0)),await Zt,Vn.push({step:Ct,ms:Math.round(performance.now()-at),programs:l.info.programs?.length})}await Promise.race([Q.ready,d(4e3)]);for(let Ct of[h,Q.scene,...In]){if(await ka(150,1500),o||Ee!==c)return!1;let ln=performance.now();Fg(Ct),Vn.push({step:"firstUse",ms:Math.round(performance.now()-ln)})}for(let Ct of[...Ng(),...Q.textures()]){if(await ka(150,1500),o||Ee!==c)return!1;let ln=performance.now();try{_p(Ct)}catch(Ln){console.warn("HiWi lab: a picture could not be drawn \u2014",Ln)}l.initTexture(Ct),Vn.push({step:"texture",ms:Math.round(performance.now()-ln)})}Vn.push({step:"textures",programs:l.info.programs?.length}),await ka(150,1500);let $t=performance.now();try{await Ug(()=>!o&&a&&Ee===c)}catch(Ct){console.warn("HiWi lab: first drawing skipped \u2014",Ct)}return Vn.push({step:"firstDrawing",turns:wd,ms:Math.round(performance.now()-$t),programs:l.info.programs?.length}),!0})().catch(Ze=>(o||console.warn("HiWi lab: shader preparation skipped \u2014",Ze),!1)),qo}t.hall={onPage:Q.onPage,place:Q.place,layout:()=>{ge()||de()}};let _d=s?Cl():Promise.resolve(!1);s||Q.ready.then(()=>Fe()),_d.then(()=>{Ge=!0,we()});let Pl=null;return typeof IntersectionObserver<"u"&&(Pl=new IntersectionObserver(Ee=>{A=Ee[Ee.length-1].isIntersecting,A&&li(),we()},{rootMargin:`${E*100}% 0px ${b*100}% 0px`}),Pl.observe(M||e),window.addEventListener("scroll",ve,{passive:!0})),{warm:_d,renderer:l,scene:h,camera:D,quality:r,workstation:W,screenRect(){let Ee=W.target.preview.mesh,Ze=e.getBoundingClientRect();Ee.geometry.boundingBox||Ee.geometry.computeBoundingBox();let vt=Ee.geometry.boundingBox;Ee.updateWorldMatrix(!0,!1);let at=[vt.min.x,vt.max.x].flatMap(ln=>[vt.min.y,vt.max.y].map(Ln=>new L(ln,Ln,(vt.min.z+vt.max.z)/2).applyMatrix4(Ee.matrixWorld).project(D))),$t=at.map(ln=>Ze.left+(ln.x*.5+.5)*Ze.width),Ct=at.map(ln=>Ze.top+(-ln.y*.5+.5)*Ze.height);return{x:Math.min(...$t),y:Math.min(...Ct),width:Math.max(...$t)-Math.min(...$t),height:Math.max(...Ct)-Math.min(...Ct)}},stats:()=>({running:Me,inView:qe,drawn:it,dpr:Le,bloom:tt,L:nt,shadowUpdates:Ae,matrixUpdates:$e,contextAvailable:a,parked:_,light:u,gap:ft,manualInput:Ce.stats()}),tune:({dpr:Ee,bloom:Ze,shadows:vt}={})=>{o||(typeof Ee=="number"&&(Le=Ee),typeof Ze=="boolean"&&he&&(tt=Ze,he.setBloom(Ze)),typeof vt=="boolean"&&(l.shadowMap.enabled=vt,l.shadowMap.needsUpdate=!0,h.traverse(at=>at.material&&(at.material.needsUpdate=!0))),!ge()&&!Me&&(!s||it>0)&&Fe())},dispose(){o||(o=!0,Mi(),clearTimeout(V),Bs(),Ur.dispose(),cancelAnimationFrame(se),cancelAnimationFrame(me),ht?.disconnect(),window.removeEventListener("resize",ge),U?.disconnect(),Pl?.disconnect(),window.removeEventListener("scroll",ve),clearTimeout(ze),M?.removeEventListener("sceneprogress",B),document.removeEventListener("visibilitychange",B),i.removeEventListener("webglcontextlost",nn),i.removeEventListener("webglcontextrestored",ui),Ce.dispose(),t.hall=null,Q.dispose(),he?.dispose(),l.dispose())}}}var _i=Fi.clamp,wf=(i,e,t)=>{let n=_i((t-i)/(e-i),0,1);return n*n*(3-2*n)};function s2(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(window.innerWidth,window.innerHeight)<721,t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||8,r=i||e||t<=4||n<=4;return{low:r,count:t<=2?3500:r?5500:12e3,maxDpr:t<=2?1:r?1.25:1.5,pointSize:r?1.8:1.7}}function fm(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function o2(i){let e=i.bounds,n=e?.min?.length===3&&e?.max?.length===3&&e.min.every((o,a)=>Number.isFinite(o)&&Number.isFinite(e.max[a])&&(a===2?e.max[a]>=o:e.max[a]>o))?new fn(new L().fromArray(e.min),new L().fromArray(e.max)):new fn().setFromBufferAttribute(new At(i.positions,3)),r=n.getCenter(new L),s=n.getSize(new L);if(n.isEmpty()||!Number.isFinite(s.x+s.y)||s.x<=0||s.y<=0)throw new Error("Portrait geometry has no visible surface");return{center:r,size:s}}function a2(i,e,t){let n=fm(6270189),r=i.positions,s=i.indices,o=Math.floor(s.length/3),a=new Float64Array(o),c=0;for(let v=0;v<o;v++){let g=s[v*3]*3,p=s[v*3+1]*3,y=s[v*3+2]*3,x=((r[g+1]+r[p+1]+r[y+1])/3-e.center.y)/e.size.y+.5,b=1+2.5*wf(.45,.82,x),E=Math.abs((r[p]-r[g])*(r[y+1]-r[g+1])-(r[p+1]-r[g+1])*(r[y]-r[g]));c+=E*b,a[v]=c}if(!Number.isFinite(c)||c<=0)throw new Error("Portrait geometry has no triangles");let l=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t*4),d=new et;for(let v=0;v<t;v++){let g=n()*c,p=0,y=o-1;for(;p<y;){let D=p+y>>>1;a[D]<g?p=D+1:y=D}let x=[s[p*3],s[p*3+1],s[p*3+2]],b=Math.sqrt(n()),E=n(),M=[1-b,b*(1-E),b*E],T=0,A=0,_=0,w=0,R=0;for(let D=0;D<3;D++){let H=x[D]*3,P=M[D];T+=r[H]*P,A+=r[H+1]*P,_+=i.colors[H]*P,w+=i.colors[H+1]*P,R+=i.colors[H+2]*P}l.set([T-e.center.x,A-e.center.y,0],v*3),d.setRGB(_,w,R,Bt),u.set([d.r,d.g,d.b],v*3),h.set([(n()-.5)*1.7,n(),n()-.5],v*3);let F=1-_i((A-e.center.y)/e.size.y+.5,0,1);f.set([n(),.55+Math.pow(n(),5)*1.4,n()<.045?1:0,F],v*4)}let m=new Mt;return m.setAttribute("position",new At(l,3)),m.setAttribute("color",new At(u,3)),m.setAttribute("aCloud",new At(h,3)),m.setAttribute("aSeed",new At(f,4)),m.setDrawRange(0,t),m}var c2=`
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
`,hm=`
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
`;function l2(i){let e=i.groupIds.length,t=new Float32Array(i.colors.length),n=new Float32Array(e*4),r=new et,s=fm(2119680269);for(let a=0;a<e;a++)r.setRGB(i.colors[a*3],i.colors[a*3+1],i.colors[a*3+2],Bt),t.set([r.r,r.g,r.b],a*3),n.set([s(),s(),s(),s()],a*4);let o=new Mt;return o.setAttribute("position",new At(i.positions,3)),o.setAttribute("color",new At(t,3)),o.setAttribute("aGroup",new At(i.groupIds,1)),o.setAttribute("aSeed",new At(n,4)),o}var u2=`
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
`;function dm({canvas:i,container:e=i?.parentElement,state:t,portraitData:n,assetUrl:r,loadPortraitData:s,onError:o,settle:a}){if(!i||!e||!t)throw new Error("Portrait requires canvas, container, and state");let c=s2(),l=new ni({canvas:i,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});l.debug.checkShaderErrors=!1,l.outputColorSpace=Bt,l.toneMapping=Ri,l.setClearColor(0,0),l.autoClear=!1,l.debug.onShaderError=(K,k,$,ue)=>{let be=K.getProgramInfoLog(k)||K.getShaderInfoLog($)||K.getShaderInfoLog(ue);throw new Error(`Portrait shader compilation failed: ${be||"unknown driver error"}`)};let u=new rn,h=new ei(-1,1,1,-1,.1,2e3);h.position.z=1e3;let f=K=>l.extensions.has("KHR_parallel_shader_compile")?l.compileAsync(K,h):Promise.resolve(l.compile(K,h)),d=Math.min(window.devicePixelRatio||1,c.maxDpr),m=c.count,v,g,p,y,x=64,b=0,E=0,M=0,T=!1,A=!1,_=!1,w=!0,R=0,F=!0,D=!1,H=!1,P=0,z=0,j=0,q=0,Z=0,J=0,ce=0,ae=0,_e=[],W=matchMedia("(prefers-reduced-motion: reduce)"),Y=!W.matches,te=1e3/(c.low?30:45),le=0,Ce=0,Ne=0,Te=new xe,Je=new xe,Q=!1,fe=0,N=!1,We=0;function ye(){return!A&&!_&&T&&w&&!document.hidden}function Ue(){return _i(Number(t.exitProgress)||0,0,1)}function he(){return _i(Number(t.workProgress)||0,0,1)}function tt(K){return t.textEnabled!==!1&&y&&(Number(t.textProgress?.[K])||0)>0&&(Number(t.textOpacity?.[K])||0)<1}function Le(){if(t.workActive)return he()>0&&he()<.85;let K=Ue();return K>0?K<1:(Number(t.progress)||0)>0&&(Number(t.photoOpacity)||0)<1}function I(){if(!p||t.textEnabled===!1)return!1;if(t.workActive)return he()>0&&(Number(t.workOpacity)||0)<1;let K=Ue();return K>0?K<1:[0,1,2].some(tt)}function C(){return ye()&&t.visible&&(Le()||I())}function ee(){if(!C()||!Y)return!1;let K=Number(t.progress)||0;return t.workActive?he()>0&&he()<.98:Ue()>0?Ue()<.99:K>.035&&K<.9||[0,1,2].some(k=>tt(k)&&(Number(t.textProgress[k])||0)<.98)}function re(){!R&&ye()&&(F&&C()||D||ee())&&(R=requestAnimationFrame(Ie))}function ge(K=!1){if(A)return;let k=t.frame,$=t.viewport,ue=t.portal,be=[t.progress,t.visible,t.photoOpacity,t.interactive,k?.x,k?.y,k?.width,k?.height,$?.width,$?.height,ue?.x,ue?.y,ue?.width,ue?.height,ue?.mix,t.exitProgress,t.exitTarget?.x,t.exitTarget?.y,t.workActive,t.textEnabled,t.workProgress,t.workOpacity,t.workOrigin?.x,t.workOrigin?.y,t.workOrigin?.width,t.workOrigin?.height,t.workOffset?.x,t.workOffset?.y,...[0,1,2].flatMap(X=>[t.textProgress?.[X],t.textOpacity?.[X],t.textOffsets?.[X]?.x,t.textOffsets?.[X]?.y])];(K||be.some((X,pe)=>X!==_e[pe]))&&(F=!0),_e=be,C()||(R&&cancelAnimationFrame(R),R=0,j=0,Ce=0,le=0,D=H,fe=0,we()),t.interactive===!1&&we(),$&&($.width!==P||$.height!==z)&&de(),re()}function de(){if(A)return;let K=e.getBoundingClientRect(),k=t.viewport,$=Math.max(1,Math.round(k?.width||K.width||window.innerWidth)),ue=Math.max(1,Math.round(k?.height||K.height||window.innerHeight));($!==P||ue!==z||l.getPixelRatio()!==d)&&(P=$,z=ue,l.setPixelRatio(d),l.setSize(P,z,!1),h.left=-P/2,h.right=P/2,h.top=z/2,h.bottom=-z/2,h.updateProjectionMatrix(),F=!0),re()}function ze(){let K=t.frame||{x:0,y:0,width:P,height:z},k=Number.isFinite(K.x)?K.x:0,$=Number.isFinite(K.y)?K.y:0,ue=Math.max(1,Number.isFinite(K.width)?K.width:P),be=Math.max(1,Number.isFinite(K.height)?K.height:z),X=Math.max(v.size.y,v.size.x/(ue/be))*.55,pe=g.material.uniforms;pe.uTargetScale.value=be/(2*X),pe.uTargetCenter.value.set(k+ue/2-P/2,z/2-$-be/2);let ne=t.portal,Fe=ne&&[ne.x,ne.y,ne.width,ne.height].every(Number.isFinite)&&ne.width>0&&ne.height>0,Me=Fe?_i(Number(ne.mix)||0,0,1):1,Se=Fe?Fi.lerp(ne.width,P,Me):P,Xe=Fe?Fi.lerp(ne.height,z,Me):z,Qe=Fe?ne.x*(1-Me):0,qe=Fe?ne.y*(1-Me):0;pe.uViewport.value.set(Se,Xe),pe.uFieldCenter.value.set(Qe+Se/2-P/2,z/2-qe-Xe/2);let it=t.exitTarget||{x:P/2,y:z/2};pe.uExitTarget.value.set(it.x-P/2,z/2-it.y);let Oe=t.workOrigin||{x:P/2,y:z/2,width:P*.4,height:z*.3};pe.uWorkOrigin.value.set(Oe.x+Oe.width/2-P/2,z/2-Oe.y-Oe.height/2,Oe.width,Oe.height);let ie=t.workOffset||{x:P/2,y:z/2},S=y?.groupBounds?.[3]||{width:1,height:1};if(pe.uWorkTarget.value.set(ie.x+S.width/2-P/2,z/2-ie.y-S.height/2),p){let O=p.material.uniforms;O.uCanvas.value.set(P,z),O.uFieldCenter.value.copy(pe.uFieldCenter.value),O.uFieldSize.value.copy(pe.uViewport.value),O.uExitTarget.value.copy(pe.uExitTarget.value),O.uWorkOrigin.value.copy(pe.uWorkOrigin.value),O.uTextProgress.value.set(...[0,1,2].map(U=>_i(Number(t.textProgress?.[U])||0,0,1)),he()),O.uTextOpacity.value.set(...[0,1,2].map(U=>_i(Number(t.textOpacity?.[U])||0,0,1)),_i(Number(t.workOpacity)||0,0,1)),O.uTextOffsets.value.forEach((U,V)=>{let B=V===3?ie:t.textOffsets?.[V];U.set(Number(B?.x)||0,Number(B?.y)||0)})}}function Ge(){l.setViewport(0,0,P,z),l.clear(!0,!1,!1),H=!1,D=!1,ce=0}function ke(){t.noAdapt||J>=2||(m=Math.max(2400,Math.floor(m*.72)),g.geometry.setDrawRange(0,m),d=Math.max(.8,d-.2),J++,de(),q=0)}function Ie(K){if(R=0,!ye()){j=0,Ce=0,le=0;return}if(!C()){D&&Ge(),F=!1,j=0,Ce=0,le=0;return}let k=ee(),$=F;if(!$&&(!k||K<le-.5)){k&&re();return}let ue=Ce?Math.min(.06,Math.max(0,(K-Ce)/1e3)):0;Ce=K,k&&(Ne+=ue),N&&K>=We&&(N=!1),Te.lerp(Je,1-Math.exp(-ue*14));let be=N&&k&&t.interactive!==!1?1:0;fe+=(be-fe)*(1-Math.exp(-ue*(be?14:4.3))),fe<.001&&!be&&(fe=0);let X=_i(Number(t.progress)||0,0,1),pe=t.workActive||Ue()>0?1:1-_i(Number(t.photoOpacity)||0,0,1),ne=g.material.uniforms;if(ne.uProgress.value=X,ne.uPixelRatio.value=d,ne.uOpacity.value=pe,ne.uTime.value=Ne,ne.uMotionStrength.value=Y?t.workActive||Ue()>0?1:wf(.035,.12,X)*(1-wf(.74,.9,X)):0,ne.uPointer.value.copy(Te),ne.uPointerStrength.value=fe,ne.uExitProgress.value=Ue(),ne.uWorkProgress.value=he(),ne.uWorkMode.value=t.workActive?1:0,g.visible=Le(),g.geometry.setDrawRange(0,t.workActive?Math.min(m,c.low?280:480):m),p){let Qe=p.material.uniforms;Qe.uTime.value=Ne,Qe.uPixelRatio.value=d,Qe.uMotionStrength.value=Y?1:0,Qe.uPointerStrength.value=fe,Qe.uPointer.value.copy(Te),Qe.uExitProgress.value=Ue(),Qe.uWorkMode.value=t.workActive?1:0,p.visible=I()}ze();let Fe=performance.now();Ge();try{l.render(u,h)}catch(Qe){Pe(),o?.(Qe);return}ce=l.info.render.calls,H=g.visible||!!p?.visible,Z++,F=!1;let Me=K-j,Se=performance.now()-Fe,Xe=$?1e3/60:te;j&&Me<150&&(k||Math.abs(X-ae)>5e-4)&&(q=Me>Xe*1.8||Se>20?q+1:Math.max(0,q-2),q>=18&&ke()),j=K,ae=X,le=$||!le?K+te:Math.max(le+te,K+1),(F||k)&&re()}function ve(K){return!!K?.closest?.('nav, .nav-wrap, a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable], [data-no-particles]')}function we(){N=!1,We=0}function ht(K,k,$,ue=!1){if(!ee()||t.interactive===!1||ve(K.target)){we();return}Je.set(k-P/2,z/2-$),(!Q||fe<.001)&&Te.copy(Je),Q=!0,N=!0,We=ue?1/0:performance.now()+700,F=!0,re()}function nt(K){if(K.isPrimary===!1||K.pointerType==="mouse"&&K.buttons>1){we();return}ht(K,K.clientX,K.clientY,K.pointerType==="touch")}function Ke(K){!K.relatedTarget&&K.pointerType!=="touch"&&we()}function Ye(K){if(K.touches.length!==1){we();return}let k=K.touches[0];ht(K,k.clientX,k.clientY,!0)}function lt(){Y=!W.matches,we(),fe=0,Ce=0,le=0,ge(!0)}function ut(){j=0,ge(!0)}function G(K){K.preventDefault(),_=!0,ge(),o?.(new Error("Portrait WebGL context was lost"))}function De(){_=!1,ge(!0)}window.addEventListener("pointermove",nt,{passive:!0}),window.addEventListener("pointerdown",nt,{passive:!0}),window.addEventListener("pointerup",we,{passive:!0}),window.addEventListener("pointercancel",we,{passive:!0}),window.addEventListener("pointerout",Ke,{passive:!0}),window.addEventListener("touchstart",Ye,{passive:!0}),window.addEventListener("touchmove",Ye,{passive:!0}),window.addEventListener("touchend",we,{passive:!0}),window.addEventListener("touchcancel",we,{passive:!0}),window.addEventListener("blur",we),W.addEventListener?W.addEventListener("change",lt):W.addListener(lt),document.addEventListener("visibilitychange",ut),i.addEventListener("webglcontextlost",G),i.addEventListener("webglcontextrestored",De);let oe=typeof ResizeObserver<"u"?new ResizeObserver(de):null;oe?.observe(e),oe||window.addEventListener("resize",de);let Ae=typeof IntersectionObserver<"u"?new IntersectionObserver(K=>{w=K.some(k=>k.isIntersecting),ge(!0)}):null;Ae?.observe(i),de();let $e=Promise.resolve().then(()=>n??s?.(r)).then(async K=>{if(A)throw new Error("Portrait was disposed before loading finished");if(!K?.positions?.length||K.positions.length%3||!K.indices?.length||K.indices.length%3||K.colors?.length!==K.positions.length)throw new Error("Portrait asset must include matching positions/colors and triangle indices");v=o2(K),M=K.indices.length/3;let k=a2(K,v,c.count),$=l.getContext();if(x=$.getParameter($.ALIASED_POINT_SIZE_RANGE)[1],g=new vi(k,new bt({uniforms:{uProgress:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uOpacity:{value:0},uPointSize:{value:c.pointSize},uPixelRatio:{value:d},uPointLimit:{value:x},uTargetScale:{value:1},uBottomY:{value:-v.size.y*.5},uPortraitHeight:{value:v.size.y},uPortraitWidth:{value:v.size.x},uExitProgress:{value:0},uWorkProgress:{value:0},uWorkMode:{value:0},uExitTarget:{value:new xe},uWorkTarget:{value:new xe},uWorkOrigin:{value:new yt},uTargetCenter:{value:new xe},uViewport:{value:new xe(P,z)},uFieldCenter:{value:new xe},uPointer:{value:new xe}},vertexShader:c2,fragmentShader:hm,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),g.frustumCulled=!1,u.add(g),de(),ze(),await f(u),await a?.(),A)throw new Error("Portrait was disposed before shader preparation finished");return Ge(),l.render(u,h),T=!0,ge(!0),Re}).catch(K=>{throw A||(Pe(),o?.(K)),K});async function je(K){if(await $e,A)throw new Error("Portrait has been disposed");if(!K?.positions?.length||K.positions.length%3||K.colors?.length!==K.positions.length||K.groupIds?.length!==K.positions.length/3||K.groupBounds?.length!==4)throw new Error("Text targets require matching positions/colors/groups and four group bounds");let k=++E,$=c.low?1800:4e3;if(K.groupIds.length>$)throw new Error(`Text targets exceed the ${$}-point device budget`);let ue=l2(K),be=new bt({uniforms:{uTextProgress:{value:new yt},uTextOpacity:{value:new yt(1,1,1,1)},uTextOffsets:{value:Array.from({length:4},()=>new xe)},uTextBounds:{value:K.groupBounds.map(ne=>new xe(ne.width,ne.height))},uCanvas:{value:new xe(P,z)},uFieldCenter:{value:new xe},uFieldSize:{value:new xe(P,z)},uExitTarget:{value:new xe},uWorkOrigin:{value:new yt},uPointer:{value:new xe},uExitProgress:{value:0},uWorkMode:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uPointSize:{value:c.low?1.65:1.6},uPixelRatio:{value:d},uPointLimit:{value:x},uOpacity:{value:1}},vertexShader:u2,fragmentShader:hm,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),X=new vi(ue,be);X.frustumCulled=!1,X.visible=!1;let pe=new rn;pe.add(X);try{if(X.visible=!0,await f(pe),X.visible=!1,await a?.(),A)throw new Error("Portrait disposed while preparing text")}catch(ne){throw pe.remove(X),ue.dispose(),be.dispose(),ne}return pe.remove(X),k!==E?(ue.dispose(),be.dispose(),K.groupBounds):(u.add(X),p&&(u.remove(p),p.geometry.dispose(),p.material.dispose()),p=X,y=K,b=K.groupIds.length,ze(),ge(!0),K.groupBounds)}function pt(){let K=_i(Number(t.progress)||0,0,1),k=_i(Number(t.photoOpacity)||0,0,1),$=t.visible?t.workActive?"work-title":Ue()>0&&Ue()<1?"intro-disintegration":I()&&k===1?"text-assembly":k===1?"photo":K<=.005?"waiting":K<.58?"rising-stars":K<.9?"face-assembly":K<.94?"settled-dots":"photo-crossfade":"hidden";return{ready:T,visible:!!t.visible,running:!!R,particles:m,textParticles:b,textBudget:c.low?1800:4e3,textEnabled:t.textEnabled!==!1,textGroups:y?.groupBounds.map(ue=>ue.count)||[],textProgress:[0,1,2].map(ue=>Number(t.textProgress?.[ue])||0),textOpacity:[0,1,2].map(ue=>Number(t.textOpacity?.[ue])||0),exitProgress:Ue(),workActive:!!t.workActive,workProgress:he(),workOpacity:_i(Number(t.workOpacity)||0,0,1),dpr:d,drawCalls:ce,renderedFrames:Z,qualityReductions:J,sourceTriangles:M,geometries:l.info.memory.geometries,textures:l.info.memory.textures,kind:"photographic-particles",interactive:ee()&&t.interactive!==!1,motionActive:ee(),motionEnabled:Y,ambientFps:c.low?30:45,motionTime:Ne,pointerStrength:fe,pointerActive:N,portalFramed:!!t.portal,progress:K,photoOpacity:k,phase:$}}function Pe(){A||(A=!0,R&&cancelAnimationFrame(R),R=0,oe?.disconnect(),Ae?.disconnect(),window.removeEventListener("resize",de),window.removeEventListener("pointermove",nt),window.removeEventListener("pointerdown",nt),window.removeEventListener("pointerup",we),window.removeEventListener("pointercancel",we),window.removeEventListener("pointerout",Ke),window.removeEventListener("touchstart",Ye),window.removeEventListener("touchmove",Ye),window.removeEventListener("touchend",we),window.removeEventListener("touchcancel",we),window.removeEventListener("blur",we),W.removeEventListener?W.removeEventListener("change",lt):W.removeListener(lt),document.removeEventListener("visibilitychange",ut),i.removeEventListener("webglcontextlost",G),i.removeEventListener("webglcontextrestored",De),g?.geometry.dispose(),g?.material.dispose(),p?.geometry.dispose(),p?.material.dispose(),l.dispose(),l.forceContextLoss())}let Re={ready:$e,update:ge,resize:de,setTextTargets:je,stats:pt,dispose:Pe};return Re}var gl=new Map,h2=[[439,49],[446,57],[454,61],[457,65],[464,69],[477,73],[515,77],[527,81],[529,85],[531,89],[534,93],[563,97],[570,101],[573,105],[573,109],[572,113],[570,117],[569,121],[569,125],[569,129],[572,133],[573,137],[571,141],[573,145],[575,149],[576,153],[576,157],[576,161],[576,165],[575,169],[575,173],[575,177],[574,181],[576,185],[574,189],[583,193],[588,197],[588,201],[588,205],[588,209],[587,213],[583,217],[580,221],[578,225],[578,229],[577,233],[574,237],[572,241],[570,245],[567,249],[562,253],[561,257],[566,261],[570,265],[572,269],[572,273],[572,277],[572,281],[570,285],[566,289],[559,293],[559,297],[560,301],[559,305],[551,309],[548,313],[546,317],[543,321],[540,325],[538,329],[533,333],[528,337],[517,341],[517,345],[517,349],[517,353],[518,357],[520,361],[522,365],[527,369],[530,373],[532,377],[535,381],[541,385],[545,389],[550,393],[555,397],[559,401],[565,405],[571,409],[577,413],[584,417],[592,421],[598,425],[605,429],[611,433],[618,437],[624,441],[630,445],[636,449],[642,453],[647,457],[652,461],[658,465],[662,469],[667,473],[673,477],[678,481],[682,485],[686,489],[689,493],[692,497],[694,501],[697,505],[699,509],[701,513],[703,517],[705,521],[707,525],[709,529],[710,533],[710,537],[711,541],[711,545],[711,549],[711,553],[711,557],[711,561],[712,565],[712,569],[712,573],[713,577],[714,581],[714,585],[714,589],[714,593],[715,597],[715,601],[715,605],[714,609],[714,613],[713,617],[712,621],[711,625],[710,629],[709,633],[708,637],[707,641],[707,645],[706,649],[705,653],[704,657],[702,661],[701,665],[699,669],[697,673],[696,677],[694,681],[693,685],[692,689],[691,693],[689,697],[689,700],[150,700],[150,697],[150,693],[150,689],[150,685],[150,681],[150,677],[150,673],[150,669],[150,665],[150,661],[150,657],[150,653],[150,649],[150,645],[150,641],[151,637],[153,633],[156,629],[157,625],[157,621],[158,617],[157,613],[157,609],[157,605],[158,601],[159,597],[161,593],[163,589],[165,585],[167,581],[168,577],[169,573],[171,569],[173,565],[175,561],[176,557],[177,553],[178,549],[181,545],[183,541],[185,537],[188,533],[190,529],[193,525],[196,521],[198,517],[200,513],[204,509],[207,505],[211,501],[215,497],[216,493],[218,489],[220,485],[224,481],[231,477],[243,473],[253,469],[262,465],[271,461],[279,457],[290,453],[298,449],[305,445],[314,441],[321,437],[326,433],[332,429],[340,425],[351,421],[358,417],[363,413],[368,409],[373,405],[376,401],[377,397],[377,393],[377,389],[377,385],[376,381],[376,377],[376,373],[376,369],[375,365],[374,361],[375,357],[373,353],[368,349],[364,345],[361,341],[358,337],[357,333],[354,329],[351,325],[351,321],[349,317],[348,313],[346,309],[345,305],[340,301],[333,297],[339,293],[332,289],[327,285],[321,281],[319,277],[330,273],[327,269],[325,265],[325,261],[323,257],[326,253],[328,249],[327,245],[326,241],[325,237],[323,233],[321,229],[318,225],[314,221],[298,217],[295,213],[295,209],[296,205],[297,201],[301,197],[298,193],[299,189],[300,185],[309,181],[311,177],[318,173],[316,169],[308,165],[308,161],[307,157],[305,153],[302,149],[302,145],[303,141],[305,137],[307,133],[310,129],[312,125],[316,121],[333,117],[335,113],[336,109],[344,105],[350,101],[349,97],[359,93],[361,89],[362,85],[368,81],[377,77],[378,73],[395,69],[405,65],[418,61],[423,57],[430,49]];function f2(i,e){let t=[];for(let n=0;n<i.length;n++){let r=i[(n+i.length-1)%i.length],s=i[n],o=r[1]<=e,a=s[1]<=e;if(o!==a){let c=(e-r[1])/(s[1]-r[1]);t.push([r[0]+(s[0]-r[0])*c,e])}a&&t.push(s.slice())}return t}function d2(i,e=1.25){let t=i.map((o,a)=>{let c=i[(a+i.length-1)%i.length],l=i[(a+1)%i.length],u=Math.hypot(o[0]-c[0],o[1]-c[1]),h=Math.hypot(l[0]-o[0],l[1]-o[1]),f=Math.min(e,u*.35,h*.35);return{point:o,enter:o.map((d,m)=>d+(c[m]-d)*f/u),leave:o.map((d,m)=>d+(l[m]-d)*f/h)}}),n=[],r=o=>o.map(a=>Number(a.toFixed(3))).join(","),s=[`M${r(t[0].enter)}`];for(let{point:o,enter:a,leave:c}of t){s.push(`L${r(a)}Q${r(o)} ${r(c)}`),n.push(a);for(let l of[.25,.5,.75,1])n.push(o.map((u,h)=>(1-l)**2*a[h]+2*(1-l)*l*u+l**2*c[h]))}return{samples:n,path:s.join("")+"Z"}}var gm=d2(h2),vm=f2(gm.samples,700),ar={left:150,top:37,width:662.9574468085107,height:663},{left:xm,top:bm}=ar,pm=vm.map(([i,e])=>[(i-xm)/ar.width,(e-bm)/ar.height]),p2=`<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${gm.path}"/></svg>`,m2=`url("data:image/svg+xml,${encodeURIComponent(p2)}")`,_f=Object.freeze({sourceWidth:1672,sourceHeight:941,sourceRect:ar,sourceContour:vm,normalizedContour:pm,maskImage:m2,aspect:ar.width/ar.height,clipPath:`polygon(${pm.map(([i,e])=>`${(i*100).toFixed(6)}% ${(e*100).toFixed(6)}%`).join(",")})`,imageCss:{width:`${(1672/ar.width*100).toFixed(6)}%`,height:`${(941/ar.height*100).toFixed(6)}%`,left:`${(-xm/ar.width*100).toFixed(6)}%`,top:`${(-bm/ar.height*100).toFixed(6)}%`}});function Pa(i){return i.reason||new DOMException("Portrait loading was cancelled.","AbortError")}function g2(i,e){return e?e.aborted?Promise.reject(Pa(e)):new Promise((t,n)=>{let r=()=>n(Pa(e));e.addEventListener("abort",r,{once:!0}),i.then(t,n).finally(()=>e.removeEventListener("abort",r))}):i}function v2(i){if(gl.has(i.href))return gl.get(i.href);let e=new Promise((t,n)=>{let r=document.createElement("script");r.async=!0,r.src=i.href,r.onload=()=>{r.remove();let s=globalThis.PortraitEmbeddedData;if(s?.version!==7||s.encoding!=="base64"||typeof s.data!="string"){n(new Error("Invalid embedded portrait asset."));return}try{let o=atob(s.data),a=new Uint8Array(o.length);for(let c=0;c<o.length;c++)a[c]=o.charCodeAt(c);globalThis.PortraitEmbeddedData===s&&delete globalThis.PortraitEmbeddedData,t(a.buffer)}catch(o){n(o)}},r.onerror=()=>{r.remove(),n(new Error("Embedded portrait asset unavailable."))},document.head.append(r)});return gl.set(i.href,e),e.catch(()=>gl.delete(i.href)),e}function mm(i,{textureUrl:e=""}={}){let t=new DataView(i);if(i.byteLength<40||t.getUint32(0,!1)!==1380208689)throw new Error("Invalid portrait asset.");let n=t.getUint32(4,!0),r=t.getUint32(8,!0);if(t.getUint32(36,!0)!==1||!n||n>=65536||r%3||i.byteLength!==40+n*13+r*2)throw new Error("Unsupported portrait asset layout.");let o=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),a=[0,1,2].map(d=>t.getFloat32(24+d*4,!0));if(o.some((d,m)=>!Number.isFinite(d)||!Number.isFinite(a[m])||a[m]<=d))throw new Error("Invalid portrait bounds.");let c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),h=new Uint16Array(r),f=40;for(let d=0;d<c.length;d++){let m=d%3;c[d]=o[m]+t.getUint16(f,!0)/65535*(a[m]-o[m]),f+=2}for(let d=0;d<u.length;d++)u[d]=t.getUint16(f,!0)/65535,f+=2;for(let d=0;d<l.length;d++)l[d]=t.getUint8(f++)/255;for(let d=0;d<r;d++)if(h[d]=t.getUint16(f,!0),f+=2,h[d]>=n)throw new Error("Invalid portrait triangle.");return{positions:c,colors:l,uvs:u,indices:h,textureUrl:e,bounds:{min:o,max:a},presentation:_f,kind:"photo-depth-approximation"}}async function ym({signal:i,baseUrl:e}={}){let t=new URL(e||"assets/face/",document.baseURI),n=new URL("portrait-depth.bin.gz?v=7",t),r=new URL("portrait-depth.bin?v=7",t),s=new URL("../roshan-portrait.webp",t).href;if(i?.aborted)throw Pa(i);if(t.protocol==="file:"){let u=new URL("portrait-data.js?v=7",t),h=await g2(v2(u),i);if(i?.aborted)throw Pa(i);return mm(h,{textureUrl:s})}let a=await fetch(typeof DecompressionStream=="function"?n:r,{signal:i,cache:"force-cache"});if(!a.ok)throw new Error(`Portrait asset unavailable (${a.status}).`);let c=await a.arrayBuffer(),l=new Uint8Array(c,0,Math.min(c.byteLength,2));if(l[0]===31&&l[1]===139&&(c=await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i?.aborted)throw Pa(i);return mm(c,{textureUrl:s})}function x2(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function b2(i){let e=i.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);return e?[Number(e[1])/255,Number(e[2])/255,Number(e[3])/255]:[.9,.91,.94]}function y2(i,e){return e.textTransform==="uppercase"?i.toUpperCase():e.textTransform==="lowercase"?i.toLowerCase():i}function w2(i,e){if(!i)return null;let t=i.getBoundingClientRect(),n=t.width,r=t.height;if(n<=0||r<=0||t.width<=0||t.height<=0)return null;let s=t.width/n,o=t.height/r,a=3,c=Math.min(1,4096/(n+a*2),4096/(r+a*2)),l=document.createElement("canvas");l.width=Math.max(1,Math.ceil((n+a*2)*c)),l.height=Math.max(1,Math.ceil((r+a*2)*c));let u=l.getContext("2d",{willReadFrequently:!0});if(!u)return null;u.scale(c,c),u.textBaseline="alphabetic";let h=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),f=document.createRange(),d;for(;d=h.nextNode();){let p=d.parentElement;if(!p||p.closest('[aria-hidden="true"], [data-particle-decoration], script, style'))continue;let y=getComputedStyle(p);if(y.display==="none")continue;u.font=`${y.fontStyle} ${y.fontWeight} ${y.fontSize} ${y.fontFamily}`,u.fillStyle=y.color;let x=u.measureText("Hg"),b=parseFloat(y.fontSize)||16,E=x.fontBoundingBoxAscent??x.actualBoundingBoxAscent??b*.8,M=x.fontBoundingBoxDescent??x.actualBoundingBoxDescent??b*.2;for(let T=0;T<d.length;){let _=d.textContent.codePointAt(T)>65535?2:1,w=d.textContent.slice(T,T+_);f.setStart(d,T),f.setEnd(d,T+_);let R=f.getBoundingClientRect();if(T+=_,!w.trim()||R.width<=0||R.height<=0)continue;let F=(R.left-t.left)/s,D=(R.top-t.top)/o,H=R.height/o,P=D+(H-E-M)*.5+E;u.fillText(y2(w,y),F+a,P+a)}}f.detach?.();let m=u.getImageData(0,0,l.width,l.height).data,v=[],g=Math.max(1,Math.round(c*1.7));for(let p=0;p<l.height;p+=g)for(let y=0;y<l.width;y+=g){let x=(p*l.width+y)*4;m[x+3]<80||v.push([(y+.5)/c-a,(p+.5)/c-a,m[x]/255,m[x+1]/255,m[x+2]/255])}return{group:e,width:n,height:r,candidates:v,color:b2(getComputedStyle(i).color)}}async function wm(i,{maxPoints:e=4e3}={}){await document.fonts?.ready;let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<721||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,n=Math.max(0,Math.min(t?1800:4e3,Math.floor(e))),r=Array.from({length:4},(v,g)=>w2(i[g],g)),s=r.reduce((v,g)=>v+(g?.candidates.length||0),0),o=r.map(v=>Math.sqrt(v?.candidates.length||0)),a=o.reduce((v,g)=>v+g,0),c=r.map(v=>({width:v?.width||1,height:v?.height||1,count:0})),l=[],u=Math.min(n,s),h=x2(2119695054);r.forEach((v,g)=>{if(!v?.candidates.length||!u)return;let p=o.slice(g).reduce((x,b)=>x+b,0),y=Math.min(v.candidates.length,p>0?Math.max(1,Math.round(u*o[g]/p)):0);for(let x=0;x<y;x++){let b=Math.min(v.candidates.length-1,Math.floor((x+h())*v.candidates.length/y));l.push({group:g,value:v.candidates[b]})}c[g].count=y,u-=y});let f=new Float32Array(l.length*3),d=new Float32Array(l.length*3),m=new Float32Array(l.length);return l.forEach(({group:v,value:g},p)=>{f.set([g[0],g[1],0],p*3),d.set(g.slice(2,5),p*3),m[p]=v}),{positions:f,colors:d,groupIds:m,groupBounds:c,count:l.length,colorSpace:"srgb",totalWeight:a}}var cr=class extends Sr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Gf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Qr.extractUrlBase(e);o=Qr.resolveURL(l,this.path)}else o=Qr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ea(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Tm){try{o[Ht.KHR_BINARY_GLTF]=new Wf(e)}catch(h){r&&r(h);return}s=JSON.parse(o[Ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Zf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Ht.KHR_MATERIALS_UNLIT:o[h]=new Af;break;case Ht.KHR_DRACO_MESH_COMPRESSION:o[h]=new qf(s,this.dracoLoader);break;case Ht.KHR_TEXTURE_TRANSFORM:o[h]=new Xf;break;case Ht.KHR_MESH_QUANTIZATION:o[h]=new jf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function _2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tf=class{constructor(e){this.parser=e,this.name=Ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new et(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],kn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new bi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Di(u),l.distance=h;break;case"spot":l=new So(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Pr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Af=class{constructor(){this.name=Ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){let r=[];e.color=new et(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],kn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Bt))}return Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(a,a)}return Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new et(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],kn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Bt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new et().setRGB(a[0],a[1],a[2],kn),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Uf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new et().setRGB(a[0],a[1],a[2],kn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Bt)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=Ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=Ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Bf=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hf=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vf=class{constructor(e){this.name=Ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Gf=class{constructor(e){this.name=Ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==zi.TRIANGLES&&l.mode!==zi.TRIANGLE_STRIP&&l.mode!==zi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let v=new dt,g=new L,p=new Jn,y=new L(1,1,1),x=new Yr(m.geometry,m.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,v.compose(g,p,y));for(let b in c)if(b==="_COLOR_0"){let E=c[b];x.instanceColor=new sr(E.array,E.itemSize,E.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,c[b]);cn.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Tm="glTF",Ia=12,_m={JSON:1313821514,BIN:5130562},Wf=class{constructor(e){this.name=Ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ia,s=new DataView(e,Ia),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===_m.JSON){let l=new Uint8Array(e,Ia+o,a);this.content=n.decode(l)}else if(c===_m.BIN){let l=Ia+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Kf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Kf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Fo[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(d)},a,l,kn,f)})})}},Xf=class{constructor(){this.name=Ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jf=class{constructor(){this.name=Ht.KHR_MESH_QUANTIZATION}},vl=class extends $r{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,y=1-g,x=p-f+h;for(let b=0;b!==a;b++){let E=o[v+b+a],M=o[v+b+c]*u,T=o[m+b+a],A=o[m+b]*u;s[b]=y*E+x*M+g*T+p*A}return s}},E2=new Jn,Yf=class extends vl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return E2.fromArray(s).normalize().toArray(s),s}},zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Em={9728:zn,9729:gn,9984:Hh,9985:ia,9986:io,9987:hn},Mm={33071:Xi,33648:_s,10497:Xn},Ef={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},M2={CUBICSPLINE:void 0,LINEAR:xo,STEP:vo},Mf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function S2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new An({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function Ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function T2(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function A2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function R2(i){let e,t=i.extensions&&i.extensions[Ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sf(t.attributes):e=i.indices+":"+Sf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Sf(i.targets[n]);return e}function Sf(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $f(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function C2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var P2=new dt,Zf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Gc(this.options.manager):this.textureLoader=new qc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ea(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Ns(s,a,r),Pr(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ht.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Qr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Ef[r.type],a=Fo[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new At(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Ef[r.type],l=Fo[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,v,g;if(d&&d!==h){let p=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(y);x||(v=new l(a,p*d,r.count*d/u),x=new pa(v,d/u),t.cache.add(y,x)),g=new ma(x,c,f%d/u,m)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),g=new At(v,c,m);if(r.sparse!==void 0){let p=Ef.SCALAR,y=Fo[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,E=new y(o[1],x,r.sparse.count*p),M=new l(o[2],b,r.sparse.count*c);a!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,A=E.length;T<A;T++){let _=E[T];if(g.setX(_,M[T*c]),c>=2&&g.setY(_,M[T*c+1]),c>=3&&g.setZ(_,M[T*c+2]),c>=4&&g.setW(_,M[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=Em[f.magFilter]||gn,u.minFilter=Em[f.minFilter]||hn,u.wrapS=Mm[f.wrapS]||Xn,u.wrapT=Mm[f.wrapT]||Xn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zn&&u.minFilter!==gn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new wn(v);g.needsUpdate=!0,f(g)}),t.load(Qr.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Pr(h,o),h.userData.mimeType=o.mimeType||C2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new As,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ss,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return An}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Ht.KHR_MATERIALS_UNLIT]){let h=r[Ht.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new et(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],kn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Bt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Lt);let u=s.alphaMode||Mf.OPAQUE;if(u===Mf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Mf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new xe(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ft){let h=s.emissiveFactor;a.emissive=new et().setRGB(h[0],h[1],h[2],kn)}return s.emissiveTexture!==void 0&&o!==Ft&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Bt)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Pr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ns(r,h,s),h})}createUniqueName(e){let t=an.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Sm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=R2(l),h=r[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Ht.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=Sm(new Mt,l,t),r[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?S2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],g=o[d],p,y=l[d];if(g.mode===zi.TRIANGLES||g.mode===zi.TRIANGLE_STRIP||g.mode===zi.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Pc(v,y):new He(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===zi.TRIANGLE_STRIP?p.geometry=ff(p.geometry,Kc):g.mode===zi.TRIANGLE_FAN&&(p.geometry=ff(p.geometry,Sa));else if(g.mode===zi.LINES)p=new Ts(v,y);else if(g.mode===zi.LINE_STRIP)p=new wo(v,y);else if(g.mode===zi.LINE_LOOP)p=new Fc(v,y);else if(g.mode===zi.POINTS)p=new vi(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&A2(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Pr(p,s),g.extensions&&Ns(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Ns(r,h[0],s),h[0];let f=new xt;s.extensions&&Ns(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(Fi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ei(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new dt;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ic(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],m=r.samplers[d.sampler],v=d.target,g=v.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,y=r.parameters!==void 0?r.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let y=0,x=f.length;y<x;y++){let b=f[y],E=d[y],M=m[y],T=v[y],A=g[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let _=n._createAnimationTracks(b,E,M,T,A);if(_)for(let w=0;w<_.length;w++)p.push(_[w])}return new Vc(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,P2)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new ga:l.length>1?u=new xt:l.length===1?u=l[0]:u=new cn,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Pr(u,s),s.extensions&&Ns(n,u,s),s.matrix!==void 0){let h=new dt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new xt;n.name&&(s.name=r.createUniqueName(n.name)),Pr(s,n),n.extensions&&Ns(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Qn||f instanceof wn)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];ss[s.path]===ss.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ss[s.path]){case ss.weights:l=_r;break;case ss.rotation:l=Er;break;case ss.position:case ss.scale:l=Mr;break;default:n.itemSize===1?l=_r:l=Mr;break}let u=r.interpolation!==void 0?M2[r.interpolation]:xo,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ss[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$f(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Er?Yf:vl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function I2(i,e,t){let n=e.attributes,r=new fn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let u=$f(Fo[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new L,c=new L;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=$f(Fo[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new mi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Sm(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Kf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return kt.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${kt.workingColorSpace}" not supported.`),Pr(i,e),I2(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?T2(i,e.targets,t):i})}var Am=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?e:i,s,o=WebAssembly.instantiate(a(r),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function a(p){for(var y=new Uint8Array(p.length),x=0;x<p.length;++x){var b=p.charCodeAt(x);y[x]=b>96?b-97:b>64?b-39:b+4}for(var E=0,x=0;x<p.length;++x)y[E++]=y[x]<60?n[y[x]]:(y[x]-60)*64+y[++x];return y.buffer.slice(0,E)}function c(p,y,x,b,E,M){var T=s.exports.sbrk,A=x+3&-4,_=T(A*b),w=T(E.length),R=new Uint8Array(s.exports.memory.buffer);R.set(E,w);var F=p(_,x,b,w,E.length);if(F==0&&M&&M(_,A,b),y.set(R.subarray(_,_+x*b)),T(_-T(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(x){var b=x.data;y.pending-=b.count,y.requests[b.id][b.action](b.value),delete y.requests[b.id]},y}function m(p){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(r))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),x=new Blob([y],{type:"text/javascript"}),b=URL.createObjectURL(x),E=0;E<p;++E)h[E]=d(b);URL.revokeObjectURL(b)}function v(p,y,x,b,E){for(var M=h[0],T=1;T<h.length;++T)h[T].pending<M.pending&&(M=h[T]);return new Promise(function(A,_){var w=new Uint8Array(x),R=f++;M.pending+=p,M.requests[R]={resolve:A,reject:_},M.object.postMessage({id:R,count:p,size:y,source:w,mode:b,filter:E},[w.buffer])})}function g(p){o.then(function(){var y=p.data;try{var x=new Uint8Array(y.count*y.size);c(s.exports[y.mode],x,y.count,y.size,y.source,s.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(b){self.postMessage({id:y.id,count:y.count,action:"reject",value:b})}})}return{ready:o,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,x,b,E){c(s.exports.meshopt_decodeVertexBuffer,p,y,x,b,s.exports[l[E]])},decodeIndexBuffer:function(p,y,x,b){c(s.exports.meshopt_decodeIndexBuffer,p,y,x,b)},decodeIndexSequence:function(p,y,x,b){c(s.exports.meshopt_decodeIndexSequence,p,y,x,b)},decodeGltfBuffer:function(p,y,x,b,E,M){c(s.exports[u[E]],p,y,x,b,s.exports[l[M]])},decodeGltfBufferAsync:function(p,y,x,b,E){return h.length>0?v(p,y,x,u[b],l[E]):o.then(function(){var M=new Uint8Array(p*y);return c(s.exports[u[b]],M,p,y,x,s.exports[l[E]]),M})}}})();var La=new L(1,0,0),Rm=new L(0,1,0),L2=i=>Math.min(1,Math.max(0,i)),D2=i=>{let e=L2(i);return e*e*e*(e*(6*e-15)+10)},os=(i,e,t)=>[[i,t],[e,[t[0],[-t[1][0],t[1][1],t[1][2]],(t[2]||[]).map(([n,r,s])=>[n,n===La?r:-r,[-s[0],s[1],s[2]]])]]],F2=[[1,[[0,.5],[0,.6,.1],[[La,-.13,[0,.95,.65]]]]],[5,[[.06,.55],[0,-.03,.62]]],...os(20,21,[[.16,.62],[.1,.02,.36]]),...os(12,13,[[.1,.62],[.66,0,.04],[[La,.9,[.75,.375,1.3]],[Rm,.22,[.75,.375,1.3]]]]),...os(14,15,[[.2,.72],[.62,0,-.04],[[La,.9,[.75,.375,-1.51]]]]),...os(16,17,[[.2,.7],[.27,0,.02]]),...os(18,19,[[.28,.78],[.25,0,-.02]]),...os(10,11,[[.2,.68],[.27,.05,.1]]),...os(2,3,[[.16,.7],[.5,.02,0],[[Rm,-.1,[.8,.7,.66]]]]),[28,[[.36,.95],[0,.3,.02]]],[7,[[.3,.85],[0,.34,-.02]]],[8,[[.24,.76],[0,.26,.14]]],[9,[[.28,.8],[0,.24,-.16]]],[4,[[.2,.7],[0,.3,-.36],[[La,.12,[0,1.05,-1.95]]]]],[6,[[.16,.66],[0,-.03,-.5]]],...os(22,23,[[.26,.72],[.07,.02,-.24]])],N2=new L(0,Math.sin(.275),-Math.cos(.275)),Cm=[24,[.419,.961,.423]],U2=i=>-(4.6*Math.min(1,i/6)+.741*i)*Math.PI/180,xl=30,z2=.7;function Pm(){let i=Array.from({length:xl},()=>new yt(0,0,0,1)),e=Array.from({length:xl},()=>new L),t=new Jn,n=new Jn,r=new L,s=new L,o=(c,l,u)=>{n.setFromAxisAngle(c,l),r.set(...u),s.sub(r).applyQuaternion(n).add(r),t.premultiply(n)},a=c=>{i[c].set(t.x,t.y,t.z,t.w),e[c].copy(s)};return{turns:i,moves:e,pose(c,l){for(let[u,[[h,f],d,m=[]]]of F2){let v=c<=0?0:D2((c-h)/(f-h));if(t.identity(),s.set(0,0,0),v){for(let[g,p,y]of m)o(g,p*v,y);s.x+=d[0]*v,s.y+=d[1]*v,s.z+=d[2]*v}a(u)}t.identity(),s.set(0,0,0),l&&o(N2,U2(l),Cm[1]),a(Cm[0])}}}var Im=`
attribute vec2 _part; uniform vec4 uTurn[${xl}]; uniform vec3 uMove[${xl}];
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * ${z2.toFixed(1)}; return p; }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 moved(vec3 p) { int i = int(_part.x + 0.5); return turned(uTurn[i], p) + uMove[i]; }
`;var Lm=`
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
`,Dm=`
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
`,Fm=`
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
`;var Nm=`
uniform vec4 uLayer; uniform vec3 uWet;
flat varying vec3 vCorner;   // (the same for a whole triangle)
float along(vec3 p) { return p.z + 0.32 * (p.y - 0.7) + 0.12 * abs(p.x); }   // (raked as the windscreen is, and swept back a little)
vec4 passed(vec3 p) { float s = along(p), w = 0.7 * fwidth(s) + 0.0004; return smoothstep(-w, w, vec4(s) - uLayer); }
bool layered() { return uLayer.x < 4.0 && uLayer.w > -4.0; }
vec3 facet(vec3 p) { vec3 f = normalize(cross(dFdx(p), dFdy(p))); return dot(f, cameraPosition - p) < 0.0 ? -f : f; }
`,Jf=`
  { vec3 f_ = facet(vSpot); if (layered()) {
    vec4 on_ = passed(vHome); float bare = on_.x * (1.0 - on_.z);
    // (each turned by a hair, and its own shade of the metal, so that one tells it from the next)
    vec3 own = fract(sin(vec3(dot(vCorner, vec3(127.1, 311.7, 74.7)), dot(vCorner, vec3(269.5, 183.3, 246.1)), dot(vCorner, vec3(113.5, 271.9, 124.6))) * 7.0 + dot(floor(f_ * 60.0 + 0.5), vec3(0.37, 0.71, 0.13))) * 43758.5453);
    normal = normalize(mix(normal, (viewMatrix * vec4(normalize(f_ + (own - 0.5) * 0.16), 0.0)).xyz, step(0.5, bare)));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.31, 0.33) * (0.55 + 0.9 * own.x), bare); metalnessFactor = mix(metalnessFactor, 0.72, bare); roughnessFactor = mix(roughnessFactor, 0.42, bare);
  } }`,Um=i=>`
  { vec3 n_ = ${i}; if (layered()) {
    vec4 on_ = passed(vHome); float open_ = pow(max(0.0, 1.0 - vDark), 1.3), s_ = along(vHome);
    vec3 c = (viewMatrix * vec4(n_, 0.0)).xyz * 0.5 + 0.5; c = pow(c, vec3(1.45)); c = mix(vec3(dot(c, vec3(0.33))), c, 0.78) * 0.66 * mix(0.12, 1.0, open_);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, c, on_.y * (1.0 - on_.z) * step(0.9, diffuseColor.a));   // (not on the windows)
    // each coat has a thickness: its edge catches the light, and shades the one below
    float px = fwidth(s_); vec4 d = vec4(s_) - uLayer;
    vec4 lip = smoothstep(vec4(0.006 + px), vec4(0.0), abs(d - 0.004)) * step(-0.5 * px, d), under = exp(-max(-d, vec4(0.0)) / 0.02) * step(d, vec4(0.0));
    gl_FragColor.rgb *= 1.0 - 0.5 * max(max(under.x, under.y), max(under.z, under.w));
    gl_FragColor.rgb += vec3(0.5, 0.53, 0.58) * max(max(lip.x, lip.y), max(lip.z, lip.w)) * 0.34 * open_;
  } }`;var k2=[[8.6,.7],[6.6,.7],[5.4,.7],[4.2,.7],[3.1,.715],[2.45,.78],[2,.875],[1.6,.975],[1.1,1.05],[.72,1.11],[.42,1.245],[.15,1.385],[-.15,1.455],[-.6,1.475],[-1,1.455],[-1.4,1.385],[-1.8,1.275],[-2.2,1.19],[-2.7,1.13],[-3.4,1.06],[-4.3,.98]],O2=[[8.6,.8,.7],[6.6,.8,.7],[5.4,.8,.7],[4,.8,.71],[2.9,.81,.77],[2.2,.85,.9],[1.5,.93,.99],[.95,.98,1.035],[.45,1.03,1.075],[.1,1,1.085],[-.4,.94,1.08],[-1,.92,1.05],[-1.7,.93,1],[-2.4,.86,.95],[-3.2,.76,.9],[-4.3,.7,.84]];function zm(i,e){let t=[];for(let u of[-.6,-.3,0,.3,.6])t.push({tear:-2,wide:1,at:k2.map(([h,f])=>{let d=Math.max(0,1-Math.abs(h)/2.6),m=u*u;return new L(u*(.92+.14*d),f-m*(.32*d),h)})});for(let u of[-1,1])t.push({tear:.28,wide:.9,at:O2.map(([h,f,d])=>new L(f*u,d,h))});let n=210,r=[],s=[],o=[],a=[];t.forEach((u,h)=>{let f=new wr(u.at,!1,"centripetal"),d=new L,m=new L,v=r.length/3,g=0,p=new L;for(let y=0;y<=n;y++){f.getPoint(y/n,d),f.getTangent(y/n,m),y&&(g+=d.distanceTo(p)),p.copy(d);for(let x of[-1,1])r.push(d.x,d.y,d.z),s.push(m.x,m.y,m.z,x),o.push(g,h,Math.max(0,u.tear-d.z),u.wide);if(y){let x=v+y*2;a.push(x-2,x-1,x,x-1,x+1,x)}}});let c=new Mt;c.setAttribute("position",new gt(r,3)),c.setAttribute("along",new gt(s,4)),c.setAttribute("shape",new gt(o,4)),c.setIndex(a);let l=new He(c,new bt({uniforms:{uAir:i,uFrom:{value:8.2},uClouds:{value:e}},transparent:!0,depthWrite:!1,blending:yn,side:Lt,vertexShader:`attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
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
      }`}));return l.frustumCulled=!1,l.renderOrder=4,l}var Us=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),wt=(i,e,t)=>{let n=Us((t-i)/(e-i));return n*n*(3-2*n)},tn=(i,e,t)=>i+(e-i)*t,Vt=(i,e,t)=>new L(i,e,t),Bm=(i,e,t,n,r,s)=>({at:Vt(i,e,t),to:Vt(i+Math.sin(n)*Math.cos(r)*s,e+Math.sin(r)*s,t+Math.cos(n)*Math.cos(r)*s)}),Ir={...Bm(.16483,.72141,5.80415,3.17323,-.03225,4),f:2.08608,cx:.49992,cy:.96024},zs={...Bm(.06,1.1,-.62,-.06,-.03,1),f:.772,cx:.49636,cy:.94434},Qf=.012,B2=[[.5625,.658,1.872,.0562,.0485,0],[.6925,.679,1.796,.0605,.0523,.123]],bl={at:Vt(-.0085,1.084,.437),turn:.1305,lean:.22,w:.292,h:.157},ed=[[0,Ir.at,Ir.to,[1,0,0],[1,0,0]],[.03,Ir.at,Ir.to,[1,0,0],[1,0,0]],[.12,Vt(1,.8,5.75),Vt(.05,.62,1.55),[1,.12,.03],[1,0,.02]],[.17,Vt(1.75,.92,4.5),Vt(.16,.64,1.45),[1.04,.16,.05],[1.2,-.01,.05]],[.245,Vt(2.1,1.1,2.95),Vt(.55,.7,1.35),[.99,.18,.09],[1.2,-.02,.12]],[.315,Vt(2.22,1.13,2.83),Vt(.55,.7,1.29),[.99,.18,.09],[1.2,-.02,.12]],[.38,Vt(3.7,1.35,3.15),Vt(.05,.66,.35),[.95,.16,.05],[1.2,0,.05]],[.45,Vt(4.15,1.75,2.75),Vt(0,.72,.2),[.86,.16,.04],[1.12,0,.05]],[.56,Vt(4.6,1.6,.9),Vt(0,.68,0),[.86,.15,.04],[1.04,0,.05]],[.67,Vt(3.35,1.35,-4),Vt(0,.5,-.85),[1.03,.185,.04],[1.37,0,.1]],[.77,Vt(2.2,1.6,-5),Vt(0,.42,-1.5),[1.1,.18,.06],[1.56,.03,.135]],[.822,Vt(2.7,1.22,-2.5),Vt(.1,.95,-.1),[1,0,0],[1,0,0]],[.856,Vt(1.02,1.2,-1.28),Vt(.18,1.05,.2),[1,0,0],[1.1,0,0]],[.895,Vt(.36,1.2,-1.1),Vt(.08,1.07,.35),[1,0,0],[1.06,0,0]],[.94,Vt(.12,1.15,-.84),Vt(.02,1.07,.4),[1,0,0],[1,0,0]],[.984,zs.at,zs.to,[1,0,0],[1,0,0]],[1,zs.at,zs.to,[1,0,0],[1,0,0]]],Hm=[[.185,.365,.209],[.4,.6,.139],[.655,.785,.165,[.738,.755]]],yl=[.212,.24],km=[...Hm,[.976,.9935,.044]];function wl(i){let e=ed.length,t=ed.map(s=>s[0]),n=ed.map(s=>Array.isArray(s[i])?Vt(...s[i]):s[i]),r=n.map((s,o)=>{if(o<2||o>=e-2)return Vt(0,0,0);let a=t[o]-t[o-1],c=t[o+1]-t[o],l=n[o].clone().sub(n[o-1]).divideScalar(a),u=n[o+1].clone().sub(n[o]).divideScalar(c);return l.multiplyScalar(c/(a+c)).add(u.multiplyScalar(a/(a+c)))});return(s,o)=>{let a=0;for(;a<e-2&&s>t[a+1];)a++;let c=t[a+1]-t[a],l=Us((s-t[a])/c),u=l*l,h=u*l;return o.set(0,0,0).addScaledVector(n[a],2*h-3*u+1).addScaledVector(r[a],(h-2*u+l)*c).addScaledVector(n[a+1],3*u-2*h).addScaledVector(r[a+1],(h-u)*c)}}var H2=wl(1),V2=wl(2),G2=wl(3),W2=wl(4),Vm=`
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
}`,nd=`
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`,q2=`
uniform vec4 uBeam; uniform vec2 uFlank; uniform float uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot; uniform float uOpen, uTail; uniform vec2 uOn;
// How far the light has come: from the car's nose, where it waits, to its tail. (uBeam: where the
// bar of light overhead is, its power, how far the long lights behind it are on, and how far back
// the car is out of the dark.)
float arrived() { return smoothstep(uBeam.w - 0.75, uBeam.w + 0.35, vSpot.z); }
${Vm}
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
${nd}
${Nm}`,X2=`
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
`,j2={body:"gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();",cabin:`gl_FragColor.rgb = cabined(gl_FragColor.rgb);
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
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`},Y2=Tt.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","studio(worldNormal, 1.0)").replace("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","studio(reflectVec, roughness)"),K2=new Set(["body","paint","tail","logo","lamp"]);function td(i,e,t="body"){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;`+Im).replace("#include <project_vertex>",`vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vHome; varying float vDark, vSeat;`+q2+(t==="paint"?Lm:"")).replace("#include <envmap_physical_pars_fragment>",Y2).replace("#include <normal_fragment_maps>",t==="weave"?X2:"#include <normal_fragment_maps>"+(t==="paint"?Jf+Dm:t==="body"&&i.isMeshStandardMaterial?Jf:"")).replace("#include <map_fragment>",t==="light"||t==="screen"?Tt.map_fragment.replace("vMapUv )","vMapUv, -0.8 )"):t==="sign"?`vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));`:"#include <map_fragment>").replace("#include <opaque_fragment>",(t==="paint"?Fm:t==="body"&&i.isMeshStandardMaterial?`{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`:t==="weave"?"outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);":t==="cabin"&&i.isMeshStandardMaterial?"outgoingLight *= mix(1.0, hollow(), 0.3);":"")+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      { ${j2[{paint:"body",weave:"cabin",sign:"cabin"}[t]||t]}
        ${K2.has(t)?Um(t==="paint"?"coatN":i.isMeshStandardMaterial?"inverseTransformDirection(normal, viewMatrix)":"facet(vSpot)"):""}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`)},i.customProgramCacheKey=()=>`drive-${t}`,i}var $2=[[.7,11,2.6,5,0,9],[.35,9,-3.4,4.6,0,5],[9,.3,7,1.5,0,4.5,13290186],[5,.35,0,2.6,-7,5],[5,12,0,6,1,.5],[7,2.4,0,3.4,8,.32],[2.4,.22,2.2,2.2,7,3,13290186]],Z2=[[7,1.1,0,3.4,2.2,3.2],[.35,5,-4.2,2.4,1.5,6],[.35,5,4.2,2.4,1.5,6],[6,5,0,4,-2.5,.8],[8,1.2,0,.7,-5,1]];function Om(i,e,t,n=0){let r=new rn;r.background=new et(n,n,n);for(let[a,c,l,u,h,f,d=15263976]of e){let m=new He(new Rt(a,c),new Ft({color:new et(d).multiplyScalar(f),side:Lt}));m.position.set(l,u,h),m.lookAt(0,0,0),r.add(m)}let s=new ti(i),o=s.fromScene(r,t).texture;return s.dispose(),r.traverse(a=>{a.geometry?.dispose(),a.material?.dispose()}),o}function Gm({canvas:i,state:e,model:t,display:n,low:r=!1,onFrame:s,onError:o,settle:a=()=>Promise.resolve()}){let c=new ni({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.debug.checkShaderErrors=!1,c.setClearColor(0,0),c.toneMapping=yi;let l=new rn,u=new Wt(40,1,.03,30),h=!1,f=!1,d=0,m=e.progress,v=0,g=!1,p=!0,y=1,x=1,b=1,E=0,M=!0,T=!0,A=(k,$,ue=0,be={})=>new An({color:k,roughness:$,metalness:ue,...be}),_=(k,$)=>new Ft({color:new et(k).multiplyScalar($),toneMapped:!1}),w={uBeam:{value:new yt(3,1,9,1.8)},uFlank:{value:new xe(7,0)},uFrame:{value:0},uEven:{value:0},uWindow:{value:new yt(0,0,1,1)},uFoot:{value:new xe(-1e5,1)},uTint:{value:new L(1,1,1)},uFlake:{value:.008},uLayer:{value:new yt(9,9,9,9)},uWet:{value:new L(9,9,0)},uBar:{value:new xe(0,0)},uOpen:{value:0},uTail:{value:0},uTurn:{value:null},uMove:{value:null},uOn:{value:new xe(0,0)},uAir:{value:new yt(9,9,0,0)}},R=Pm();R.pose(0,0),w.uTurn.value=R.turns,w.uMove.value=R.moves;let F=[],D=0,H=0,P=0,z=0,j=k=>50+70*wt(.698,.742,k),q=k=>(50*wt(.665,.698,k)+j(k)-50)*(1-wt(.87,.95,k)),Z={carbon:A(526344,.28,.3,{side:Lt}),trim:A(460551,.5,.1,{side:Lt}),metal:A(9671571,.26,1,{side:Lt}),rim:A(2302756,.3,.85,{side:Lt}),tyre:A(328965,.85,0,{side:Lt}),caliper:A(7999247,.4,.2),glass:A(460551,.28,.2,{transparent:!0,opacity:.32,depthWrite:!1,side:Lt}),brow:A(723982,.22,.2),lens:A(393730,.12,.1,{transparent:!0,opacity:.42,depthWrite:!1}),plastic:A(855310,.46,.1),alloy:A(7829884,.42,.95),under:A(1118739,.55,.6)},J=(k,$)=>{for(let ue of Object.values($))td(ue,w,k),ue.side=Lt;return $};J("body",Z),Object.assign(Z,J("paint",{paint:A(789516,.2,.55)}),J("tail",{tail:_(16777215,1)})),Z.halo=_(15004671,1),J("lamp",{halo:Z.halo});let ce=J("cabin",{cabin:A(855309,.6),leather:A(921102,.52),soft:A(657930,.8),gloss:A(657930,.36),steel:A(8158332,.3,1),mirror:A(1052690,.35,.6),stitch:A(8002588,.7,0,{transparent:!0,depthWrite:!1})});Object.assign(ce,J("weave",{weave:A(1184275,.32,.35)}),J("sign",{symbols:new Ft({color:11842740,toneMapped:!1,transparent:!0,depthWrite:!1})})),Object.assign(Z,ce,J("light",{needle:_(14689818,1)}),J("strip",{strip:_(16722460,1)}));let ae=new Di(15332095,0,3,2);ae.position.set(0,.55,2.7);let _e=[[16738908,.022,.42,-.012,.99,.2],[13902113,.05,.9,-.05,.5,.1]];for(let k of[-.5,-.28,.42])_e.push([14688026,.012,.42,k,.88,.24]);for(let[k,$,ue,be,X,pe]of _e){let ne=new Di(k,$,ue,2);ne.position.set(be,X,pe),l.add(ne)}l.add(ae);let W=Vt(0,0,0),Y=Vt(0,0,0),te=Vt(1,0,0);function le(k){let $=e.source,ue=e.target,be=x>y;H2(k,W),V2(k,Y);let X=wt(.06,be?.24:.2,k)*(1-wt(.775,.84,k)),pe=wt(.17,.245,k)*(1-wt(.315,.4,k)),ne=1+(be?.42:.12)*X*(1-pe);(be?W2:G2)(k,te),te.z+=y<600&&be?.11*Us((2-x/y)/.3,0,1.5):x<500?.07:0;let Fe=(be?y*1.02:Math.min(x*1.3,y*.8))*te.x,Me=wt(.03,be?.24:.2,k),Se=wt(.962,.984,k),Xe=(Qe,qe,it)=>tn(tn(Qe,qe,Me),it,Se);return[W.x*ne,W.y*(1+.12*(be?X*(1-pe):0)),W.z*ne,Y.x,Y.y,Y.z,Xe(Math.log(Ir.f*$.width),Math.log(Fe),Math.log(zs.f*ue.width)),Xe($.x+Ir.cx*$.width,y*(.5+te.y),ue.x+zs.cx*ue.width),Xe($.y+Ir.cy*$.width,x*(.5+te.z),ue.y+zs.cy*ue.width)]}let Ce=960,Ne=[],Te=null,Je=1;function Q(){let k=Array.from({length:Ce+1},(U,V)=>le(V/Ce)),$=(U,V)=>U.map((B,se)=>{let me=Math.min(V,se,U.length-1-se),Be=0,Ve=new Array(U[0].length).fill(0);for(let st=-me;st<=me;st++){let mt=Math.cos(st/(me+1)*Math.PI/2)**2;Be+=mt;let rt=U[se+st];for(let Et=0;Et<Ve.length;Et++)Ve[Et]+=rt[Et]*mt}return Ve.map(st=>st/Be)}),ue=$(k,26),be=Vt(0,0,0),X=[0],pe=null;Te={soft:ue};for(let U=0;U<=Ce;U+=4){N(U/Ce),u.matrixWorldInverse.copy(u.matrixWorld).invert();let V=Ne.map(B=>(be.copy(B).applyMatrix4(u.matrixWorldInverse),be.z>-.12?null:(be.applyMatrix4(u.projectionMatrix),Math.abs(be.x)<1&&Math.abs(be.y)<1?[be.x,be.y*x/y]:null)));if(pe){let B=V.map((se,me)=>se&&pe[me]?Math.hypot(se[0]-pe[me][0],se[1]-pe[me][1]):-1).filter(se=>se>=0).sort((se,me)=>se-me);X.push(B.length?B[B.length>>1]:0)}pe=V}let ne=$(X.map(U=>[U]),5).map(U=>U[0]),Fe=Math.max(...ne),Me=ne.length-1,Se=[0],Xe=ne.map(U=>Math.max(U,Fe*.004)**.92),Qe=Xe.reduce((U,V)=>U+V),qe=km.reduce((U,V)=>U+V[2],0);for(let[U,V,B]of km){let se=Xe.map((Be,Ve)=>wt(U,tn(U,V,.35),Ve/Me)*(1-wt(tn(U,V,.65),V,Ve/Me))),me=se.reduce((Be,Ve)=>Be+Ve);se.forEach((Be,Ve)=>{Xe[Ve]+=Be/me*Qe*B/(1-qe)})}for(let U=1;U<=Me;U++)Se.push(Se[U-1]+Xe[U]);let it=U=>wt(-.02,.08,U)*(1-.6*wt(.9,1.03,U)),Oe=800,ie=[0];for(let U=1;U<=Oe;U++)ie.push(ie[U-1]+it((U-.5)/Oe));let S=[];for(let U=0,V=0;U<=Oe;U++){let B=ie[U]/ie[Oe]*Se[Me];for(;V<Me-1&&Se[V+1]<B;)V++;S.push([(V+Us((B-Se[V])/(Se[V+1]-Se[V])))/Me])}let O=$(S,8).map(U=>U[0]);Te={soft:ue,when:O}}function fe(k){let $=Us(k)*(Te.when.length-1),ue=Math.min(Te.when.length-2,Math.floor($));return tn(Te.when[ue],Te.when[ue+1],$-ue)}function N(k){let $=Us(k)*Ce,ue=Math.min(Ce-1,Math.floor($)),be=$-ue,X=Te.soft[ue],pe=Te.soft[ue+1],ne=X.map((Se,Xe)=>Se+(pe[Xe]-Se)*be);u.position.set(ne[0],ne[1],ne[2]),u.lookAt(ne[3],ne[4],ne[5]),u.updateMatrixWorld(!0),Je=Math.exp(ne[6]);let Fe=u.near,Me=Fe/Je;u.projectionMatrix.makePerspective(-ne[7]*Me,(y-ne[7])*Me,ne[8]*Me,-(x-ne[8])*Me,Fe,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}function We(k){let $=x>y?1:.6*Us((1.85-y/x)/.5),ue=[-3.9,tn(.52,.35,$),tn(.95,1,$),tn(1.33,1.35,$),tn(1.72,1.75,$)],be=pe=>k<.28?tn(3.1,ue[pe],wt(yl[0]+.009*pe,yl[1]+.0085*pe,k)):tn(ue[pe],-3.9,wt(.316+.004*pe,.348+.005*pe,k));k<.18?w.uLayer.value.set(9,9,9,9):k>.37?w.uLayer.value.set(-9,-9,-9,-9):w.uLayer.value.set(be(0),be(1),be(2),be(3)),w.uWet.value.set(be(4),tn(3.6,-3.9,wt(.358,.392,k)),k>.2&&k<.392?1:0),H=wt(.205,.235,k)*(1-wt(.33,.365,k));let X=P%4.6/3.1;w.uBar.value.set(tn(3.1,-1.3,X),X<1?1.1*H*wt(0,.12,X)*(1-wt(.85,1,X)):0)}function ye(k){let $=wt(.78,.87,k);l.environmentIntensity=tn(tn(.6,3.6,wt(.04,.2,k)),1.1,$),w.uEven.value=1-wt(.06,.2,k),l.environmentRotation.y=Z.glass.envMapRotation.y=tn(-.5,.45,wt(0,.82,k)),Z.glass.opacity=tn(.34,0,wt(.79,.832,k)),Z.glass.visible=Z.glass.opacity>.01,Z.glass.envMapIntensity=.45*l.environmentIntensity,ae.intensity=.7*(1-$);let ue=wt(.15,.85,k);w.uTint.value.set(tn(.95,1,ue),1,tn(.94,1,ue)),w.uBeam.value.set(tn(3,-6,wt(.02,.21,k)),1-wt(.785,.845,k),tn(9,-9,wt(.045,.27,k)),tn(1.75,-3.4,wt(.03,.19,k))),w.uFlank.value.set(tn(6,-8,wt(.13,.36,k)),wt(.12,.17,k)*(1-wt(.775,.825,k))),We(k);let be=wt(.375,.5,k)*(1-wt(.52,.64,k));w.uOpen.value=be,R.pose(tn(0,1,wt(.365,.49,k))*(k<.52?1:1-wt(.525,.645,k)),q(k)),w.uTail.value=wt(.6,.665,k)*(1-wt(.785,.83,k)),w.uOn.value.set(wt(.89,.965,k),wt(.968,.987,k)),D=wt(.665,.7,k)*(1-wt(.765,.8,k)),w.uAir.value.set(tn(8.4,-5,wt(.625,.705,k)),tn(9.2,-5,wt(.755,.81,k)),z,(j(k)-50)/70),re.material.uniforms.uFrom.value=x>y?8.2:4.4,re.visible=k>.625&&k<.81,w.uFrame.value=Math.max(1-wt(.035,.11,k),wt(.955,.98,k));let X=e.sourceFrame;k>=.5?w.uWindow.value.set(-1e5,-1e5,2e5,2e5):X&&w.uWindow.value.set(X.x*b,(x-X.y-X.height)*b,X.width*b,X.height*b),k<.5?w.uFoot.value.set(-1e5,1):w.uFoot.value.set((x-e.target.y-e.target.height)*b,e.target.height*b);for(let ne of he){let Fe=ne.position.distanceTo(u.position),Me=(u.position.z-ne.position.z)/Fe,Se=ne.material.uniforms.uGlow;Se.value=wt(ne.position.x*u.position.x<0?.55:.1,.95,Me)*(1-wt(.02,.3,be)),ne.visible=Se.value>.004}for(let ne of tt){let Fe=ne.position.distanceTo(u.position),Me=(ne.position.z-u.position.z)/Fe,Se=ne.material.uniforms.uGlow;Se.value=w.uTail.value*wt(ne.position.x*u.position.x<0?.6:.15,.95,Me),ne.visible=Se.value>.004}let pe=ee.material.uniforms;pe.uLight.value=wt(.04,.2,k),pe.uClear.value=1-wt(.785,.82,k),pe.uSound.value=D,pe.uTime.value=P,pe.uTail.value=w.uTail.value,ee.visible=k<.82,de.material.uniforms.uLight.value=wt(.79,.875,k),de.visible=k>.79}let Ue=(()=>{let k=[],$=[],ue=[],be=[],pe=[[-.0062,.36,.62,1],[-.0034,.82,.94,1],[0,1,1,1],[.0034,.82,.94,1],[.0062,.36,.62,1]];for(let Se of[-1,1])for(let[Xe,Qe,qe,it,Oe,ie]of B2){let S=k.length/3,O=Math.atan(ie);for(let U=0;U<=96;U++){let V=U/96*Math.PI*2,B=Math.cos(V-O),se=B>.05?Oe/B:9,me=Math.max(.007-Math.abs(it-se),0)/.007,Be=Math.min(it,se)-me*me*.007/4;for(let[Ve,...st]of pe)k.push(Se*(Xe+Math.sin(V)*(Be+Ve)),Qe-Math.cos(V)*(Be+Ve),qe+.0016),$.push(...st),ue.push(Se>0?20:21,0)}for(let U=0;U<96;U++)for(let V=0;V<4;V++){let B=S+U*5+V;k[B*3+1]<.701+.157*(Math.abs(k[B*3])-.547)&&be.push(B,B+1,B+5,B+1,B+6,B+5)}}let ne=new Mt;ne.setAttribute("position",new gt(k,3)),ne.setAttribute("color",new gt($,3)),ne.setAttribute("_part",new gt(ue,2)),ne.setIndex(be);let Fe=new Ft({vertexColors:!0,toneMapped:!1});J("lamp",{m:Fe});let Me=new He(ne,Fe);return l.add(Me),Me})(),he=[-1,1].map(k=>{let $=new He(new Rt(2.3,1.5),new bt({uniforms:{...w,uGlow:{value:1},uSide:{value:k}},depthWrite:!1,depthTest:!1,transparent:!0,blending:yn,side:Lt,vertexShader:"varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${nd}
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
        }`}));return $.position.set(k*.63,.67,1.84),$.renderOrder=3,l.add($),$});{let k=document.createElement("canvas");k.width=1040,k.height=224;let $=k.getContext("2d");$.fillStyle="#08090b",$.fillRect(0,0,1040,224),$.strokeStyle="#8d9198",$.lineWidth=6,$.beginPath(),$.roundRect(12,12,1016,200,20),$.stroke(),$.fillStyle="#e9ebee",$.font="600 138px 'Space Grotesk', 'Inter', sans-serif",$.textAlign="center",$.textBaseline="middle";let ue="ROSHAN",be=22,X=[...ue].map(Se=>$.measureText(Se).width+be),pe=520-(X.reduce((Se,Xe)=>Se+Xe)-be)/2;[...ue].forEach((Se,Xe)=>{$.fillText(Se,pe+(X[Xe]-be)/2,120),pe+=X[Xe]});let ne=new Dn(k);ne.colorSpace=Bt,ne.anisotropy=8;let Fe=new Rt(.52,.112).rotateY(Math.PI).rotateX(.27).translate(0,.838,-2.424);Fe.setAttribute("_part",new gt(new Array(Fe.attributes.position.count).fill(0).flatMap(()=>[4,0]),2));let Me=new He(Fe,td(A(16777215,.35,0,{map:ne}),w,"body"));l.add(Me)}let tt=[-1,1].map(k=>{let $=new He(new Rt(1.7,.9),new bt({uniforms:{uGlow:{value:0},uSide:{value:k}},depthWrite:!1,depthTest:!1,transparent:!0,blending:yn,side:Lt,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`}));return $.position.set(k*.6,.865,-2.36),$.renderOrder=3,l.add($),$}),Le=new Wt,I=new Kt(4,4,{generateMipmaps:!0,minFilter:hn,colorSpace:Bt});I.isXRRenderTarget=!0;let C=(()=>{let $=new Uint8Array(262144),ue=(Fe,Me)=>{let Se=(Xe,Qe)=>{let qe=Math.sin(Xe%Fe*127.1+Qe%Fe*311.7+Me)*43758.5453;return qe-Math.floor(qe)};return(Xe,Qe)=>{let qe=Xe*Fe/256,it=Qe*Fe/256,Oe=Math.floor(qe),ie=Math.floor(it),S=wt(0,1,qe-Oe),O=wt(0,1,it-ie);return tn(tn(Se(Oe,ie),Se(Oe+1,ie),S),tn(Se(Oe,ie+1),Se(Oe+1,ie+1),S),O)}},be=ue(14,1),X=ue(38,2),pe=ue(32,3);for(let Fe=0,Me=0;Fe<256;Fe++)for(let Se=0;Se<256;Se++,Me+=4)$[Me]=255*wt(.22,.72,.65*be(Se,Fe)+.35*X(Se,Fe)),$[Me+1]=255*pe(Se,Fe),$[Me+3]=255;let ne=new rr($,256,256);return ne.wrapS=ne.wrapT=Xn,ne.magFilter=gn,ne.minFilter=hn,ne.generateMipmaps=!0,ne.needsUpdate=!0,ne})(),ee=(()=>{let k=new He(new Rt(40,40),new bt({uniforms:{...w,uLight:{value:0},uPool:{value:I.texture},uClouds:{value:C},uSize:{value:new xe(1,1)},uFocal:{value:1},uClear:{value:1},uSound:{value:0},uTime:{value:0},uTail:{value:0}},depthWrite:!1,transparent:!0,blending:yn,vertexShader:"varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${nd}
        ${Vm}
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
          float near = smoothstep(0.40, 0.24, ${(Ir.at.y-Qf).toFixed(5)} / max(0.1, ${Ir.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`}));return k.rotation.x=-Math.PI/2,k.position.y=Qf,k.renderOrder=-1,l.add(k),k})(),re=zm(w.uAir,C);l.add(re);function ge(k){if(!ee.visible)return;let ue=u.matrixWorld.elements,be=Le.matrix.elements;for(let Se=0;Se<4;Se++)for(let Xe=0;Xe<4;Xe++)be[Se*4+Xe]=ue[Se*4+Xe]*(Xe===1?-1:1)*(Se===0?-1:1);be[13]+=2*Qf,Le.matrixAutoUpdate=!1,Le.matrixWorldNeedsUpdate=!0,Le.near=u.near,Le.far=u.far,Le.projectionMatrix.copy(u.projectionMatrix),Le.projectionMatrix.elements[8]*=-1,Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert();let X=.5,pe=Math.max(4,Math.round(y*b*X)),ne=Math.max(4,Math.round(x*b*X));(I.width!==pe||I.height!==ne)&&I.setSize(pe,ne),ee.material.uniforms.uSize.value.set(y*b,x*b),ee.material.uniforms.uFocal.value=Je*b*X;let Fe=w.uFrame.value,Me=[ee,de,...F].filter(Se=>Se.visible);w.uFrame.value=0;for(let Se of Me)Se.visible=!1;c.setRenderTarget(I),c.clear(),c.render(l,Le),c.setRenderTarget(null),w.uFrame.value=Fe;for(let Se of Me)Se.visible=!0}let de=(()=>{let k=new He(new Rt(60,14),new bt({uniforms:{uLight:{value:0}},depthWrite:!1,transparent:!0,blending:yn,vertexShader:"varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`}));return k.rotation.y=Math.PI,k.position.set(0,6,9),k.renderOrder=-2,l.add(k),k})(),ze=new xt;function Ge(){let{w:k,h:$}=bl,ue=(Fe,Me,Se,Xe)=>{let Qe=new Kr,qe=Fe/2,it=Me/2,Oe=Se;return Qe.moveTo(-qe+Oe,-it),Qe.lineTo(qe-Oe,-it),Qe.absarc(qe-Oe,-it+Oe,Oe,-Math.PI/2,0),Qe.lineTo(qe,it-Oe),Qe.absarc(qe-Oe,it-Oe,Oe,0,Math.PI/2),Qe.lineTo(-qe+Oe,it),Qe.absarc(-qe+Oe,it-Oe,Oe,Math.PI/2,Math.PI),Qe.lineTo(-qe,-it+Oe),Qe.absarc(-qe+Oe,-it+Oe,Oe,Math.PI,Math.PI*1.5),Xe?new Bc(Qe,{depth:Xe,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3,curveSegments:10}):new Eo(Qe,10)},be=(Fe,Me,Se)=>{let Xe=new He(Fe,Me);return Xe.position.z=Se,ze.add(Xe),Xe},X=J("cabin",{rim:A(6184542,.4,1),glass:A(131586,.3)});be(ue(k+.022,$+.022,.011,.012),X.rim,-.014),be(ue(k+.018,$+.018,.0095),X.glass,4e-4),be(ue(.27,.05,.004,.006),Z.gloss,-.02).position.y=-$/2-.022;let pe=new Dn(n);pe.colorSpace=Bt,pe.anisotropy=4;let ne=J("screen",{picture:new Ft({map:pe,toneMapped:!1})});be(new Rt(k,$),ne.picture,.0012).name="picture",ze.position.copy(bl.at),ze.rotation.set(-bl.lean,Math.PI-bl.turn,0,"YXZ"),l.add(ze)}let ke=!1,Ie=()=>Math.min(devicePixelRatio||1,r?M?Math.max(1.75,Math.min(2.25,Math.sqrt(24e5/(y*x)))):1.75:2);function ve(){let k=devicePixelRatio||1;return E?Math.min(k,r?1.75:2)*.7:T&&M?Math.max(Ie(),Math.min(k,3,Math.sqrt(4e6/(y*x)))):Ie()}function we(){ke=!1,Te=null,y=Math.max(1,e.viewport.width),x=Math.max(1,e.viewport.height),b=ve(),c.setPixelRatio(b),c.setSize(y,x,!1),p=!0,Re()}function ht(k){Te||Q();let $=fe(k);T=$>(T?.83:.86)||$<(T?.07:.05),Math.abs(ve()-b)>.01&&(b=ve(),c.setPixelRatio(b),p=!0)}function nt(k){if(!Te.rest){let $=Te.soft[Ce],ue=Ce;for(;ue>.95*Ce&&Te.soft[ue-1].every((be,X)=>Math.abs(be-$[X])<(X>6?.01:1e-5));)ue--;Te.rest=Math.max(ue/Ce,.992)}return fe(k)>=Te.rest}function Ke(k,$,ue){if(!e.source||!e.target)return;Te||Q();let be=$??fe(k);N(be),ue?.(u),ye(be),ge(be),c.render(l,u);let X=c.getContext();X.colorMask(!1,!1,!1,!0),X.clearColor(0,0,0,0),X.clear(X.COLOR_BUFFER_BIT),X.colorMask(!0,!0,!0,!0),c.state.reset(),c.setClearColor(0,0)}let Ye=0,lt=0,ut=0,G=0,De="",oe=!1,Ae=-1e9,$e=0;function je(){if(oe)return;oe=!0;let k=[],$=0,ue=be=>{if(d||!f||h){oe=!1;return}if($&&k.push(be-$),$=be,k.length<9){requestAnimationFrame(ue);return}let X=De;oe=!1,De="",k.sort((pe,ne)=>pe-ne)[4]<26?(M=!1,X!=="close"&&(E=1),we()):Ae=be,pt()&&Re()};requestAnimationFrame(ue)}let pt=()=>D>.004||H>.004;function Pe(k){if(d=0,!f||!g||h)return;let $=v,ue=$?k-$:16,be=Math.min(64,ue||16);v=k,E||(lt++,ut+=ue,ue>30&&Ye++,ut>700&&lt>5&&(Ye>lt/2&&(De||(De=b>Math.min(devicePixelRatio||1,r?1.75:2)+.01?"close":"all")),lt=Ye=ut=0));let X=e.progress,pe=15,ne=be/1e3,Fe=m-X,Me=Math.exp(-pe*ne),Se=(G+pe*Fe)*ne,Xe=X+(Fe+Se)*Me;G=(G-pe*Se)*Me,(Math.abs(Fe)>.5||(Xe-X)*Fe<=0||Math.abs(Xe-X)<4e-4&&Math.abs(G)<.02)&&(Xe=X,G=0);let Qe=Xe!==m;m=Xe,ht(m);let qe=pt();qe&&(P+=be/1e3,z+=be/1e3*j(fe(m))/34),(Qe||p||qe)&&((p||qe||!nt(m)||!nt($e))&&(p=!1,Ke(m),$e=m),s?.(m)),m!==e.progress||pt()&&!(De&&!oe&&k-Ae>2e4)?d=requestAnimationFrame(Pe):(v=0,lt=Ye=ut=0,De&&je())}function Re(){f&&g&&!d&&!h&&(d=requestAnimationFrame(Pe))}let K=(async()=>{l.environment=Z.glass.envMap=Om(c,$2,.012);let k=Om(c,Z2,.04,.02);await a();let $=await new Promise((be,X)=>new cr().setMeshoptDecoder(Am).parse(t,"",be,X));if(h)return;$.scene.updateMatrixWorld(!0),$.scene.traverse(be=>{if(!be.isMesh)return;let X=[be.name,be.parent?.name].find(Se=>Se==="logo"||Z[Se]),{map:pe,normalMap:ne}=be.material;if(X==="logo")be.material=td(A(16777215,.35,0,{map:pe}),w,"logo");else{be.material=Z[X]||Z.trim;for(let Se of[pe,ne])Se&&(Se.anisotropy=8);pe&&(be.material.map=pe),ne&&(be.material.normalMap=ne)}(X==="symbols"||X==="stitch")&&(be.renderOrder=1),X==="glass"&&(be.renderOrder=2);let Fe=be.geometry.attributes.position,Me=Math.max(1,Math.floor(Fe.count/14));if(Fe.count>300)for(let Se=0;Se<Fe.count;Se+=Me)Ne.push(Vt(0,0,0).fromBufferAttribute(Fe,Se).applyMatrix4(be.matrixWorld))}),l.add($.scene),$.scene.traverse(be=>{be.isMesh&&Object.values(ce).includes(be.material)&&F.push(be)});let ue=new Ft({color:0});for(let[be,X,pe,ne,Fe]of[[0,.45,1.74,.92,.56],[-.64,.33,1.76,.36,.34],[.64,.33,1.76,.36,.34]]){let Me=new He(new Rt(ne,Fe),ue);Me.position.set(be,X,pe),l.add(Me)}for(let[be,X]of[[1.3,3.9],[1.5,3.3]]){let pe=new He(new Rt(be,X),ue);pe.rotation.x=Math.PI/2,pe.position.set(0,.2,0),l.add(pe)}F.push(ze),Ge(),l.traverse(be=>{let X=be.material;X?.isMeshStandardMaterial&&(Object.values(ce).includes(X)||be.parent===ze)&&(X.envMap=k,X.envMapIntensity=1.45)}),await a(),we(),await c.compileAsync(l,u),!h&&(await a(!0),Ke(.5),Ke(0),g=!0,Re())})();return K.catch(k=>{h||o?.(k)}),{ready:K,resize:we,wake:Re,get shown(){return m},get place(){return Te||Q(),fe(m)},when(k){Te||Q();let $=0,ue=1;for(let be=0;be<18;be++){let X=($+ue)/2;fe(X)<k?$=X:ue=X}return($+ue)/2},moments:Hm,wind:j,laid:k=>[0,1,2,3,4].map($=>wt(yl[0]+.009*$+.012,yl[1]+.0085*$,k)),snap(k){m=k,G=0,p=!0,Re()},setActive(k){if(k===f){k&&Re();return}f=k,k?(ke&&we(),p=!0,v=0,Re()):d&&(cancelAnimationFrame(d),d=0)},release(){f||ke||(ke=!0,c.setSize(1,1,!1))},draw:Ke,stand(k){Te||Q(),N(k),ye(k)},scene:l,camera:u,screen:ze,indoors:F,uniforms:w,stats:()=>({q:m,dpr:b,slow:E,triangles:c.info.render.triangles,calls:c.info.render.calls}),dispose(){h||(h=!0,d&&cancelAnimationFrame(d),l.traverse(k=>{k.geometry?.dispose();for(let $ of[].concat(k.material||[]))$.map?.dispose(),$.dispose()}),I.dispose(),C.dispose(),l.environment?.dispose(),c.dispose(),c.forceContextLoss())}}}var J2='"Space Grotesk", "Inter", system-ui, sans-serif',Q2=[["MSc Computer Science",1],["for Digital Media",1]],eE=[["MSc",1],["Computer",1],["Science",1],["for Digital",1],["Media",1]],Wm="Bauhaus-Universit\xE4t Weimar",qm=document.createElement("canvas").getContext("2d"),Ym=(i,e)=>`${i} ${e}px ${J2}`,Xm=(i,e)=>(qm.font=Ym(e,100),qm.measureText(i).width/100);function Km(i,e,t=0){let n=i/e<.9,r=e<560&&!n,s=e-t,o=(n?eE:Q2).map(([b])=>({text:b,w:Xm(b,600)})),a=Math.max(...o.map(b=>b.w)),c=Xm(Wm,500),l=n?.98:1.06,u,h,f;n?(u=Math.min(i*(s<560?.78:.82)/a,s*(e<900?.5:.56)/(l*o.length)),h=(i-u*a)/2,f=Math.max(s<560?48:62,s*(e<900?.118:.15))):(u=Math.min(i*.83/a,r?s*.18:e*.175),h=Math.max(i*.075,(i-u*a)/2-i*.01),f=s*(r?.115:.2));let d=n?Math.min(u*a/c,u*.42):u*(r?.42:.4),m=[],v=.7,g=f+u*v;for(let b of o)m.push({text:b.text,size:u,weight:600,x:h-i/2-u*.035,y:e/2-g}),g+=u*l;g+=-u*l+u*(n?.36:.44)+d*v,m.push({text:Wm,size:d,weight:500,x:h-i/2,y:e/2-g});let p=Math.max(u*a,d*c),y={x0:h-i/2,x1:h-i/2+p,y1:e/2-f,y0:e/2-g-d*.24},x=u*.34;return{lines:m,size:u,small:d,tall:n,low:r,box:y,split:e/2-(g-d*v-u*.12),panel:{x:y.x0-3*x,y:y.y0-x,w:(y.x1-y.x0)*1.13+3*x,h:y.y1-y.y0+2*x}}}function jm(i,e,t,n,r,s,o){let a=0;s[0]=0,o[0]=-1e20,o[1]=1e20;for(let c=0;c<n;c++)r[c]=i[e+c*t];for(let c=1;c<n;c++){let l;do{let u=s[a];l=(r[c]-r[u]+c*c-u*u)/(c-u)/2}while(l<=o[a]&&--a>-1);a++,s[a]=c,o[a]=l,o[a+1]=1e20}a=0;for(let c=0;c<n;c++){for(;o[a+1]<c;)a++;let l=s[a];i[e+c*t]=r[l]+(c-l)*(c-l)}}async function $m(i,e,t){let n=Math.ceil(i.size*.42),{x0:r,x1:s,y0:o,y1:a}=i.box,c=s-r+n*2,l=a-o+n*2,u=Math.min(e,2300/c,Math.sqrt(19e5/(c*l))),h=Math.ceil(c*u),f=Math.ceil(l*u),d=document.createElement("canvas");d.width=h,d.height=f;let m=d.getContext("2d",{willReadFrequently:!0});m.fillStyle="#000",m.fillRect(0,0,h,f),m.fillStyle="#fff",m.textBaseline="alphabetic",m.fontKerning="normal",m.setTransform(u,0,0,u,0,0);for(let _ of i.lines)m.font=Ym(_.weight,_.size),m.fillText(_.text,_.x-(r-n),a+n-_.y);let v=m.getImageData(0,0,h,f).data;d.width=d.height=1,await t();let g=new Float32Array(h*f),p=new Float32Array(h*f),y=1e9;for(let _=0;_<g.length;_++){let w=v[_*4]/255;if(w<=0)g[_]=y;else if(w<1){let R=Math.max(0,.5-w),F=Math.max(0,w-.5);g[_]=R*R,p[_]=F*F}else p[_]=y}let x=Math.max(h,f),b=new Float64Array(x),E=new Float64Array(x+1),M=new Uint32Array(x),T=performance.now(),A=async()=>{performance.now()-T>7&&(await t(),T=performance.now())};for(let _ of[g,p]){for(let w=0;w<h;w++)jm(_,w,h,f,b,M,E),w&31||await A();for(let w=0;w<f;w++)jm(_,w*h,1,h,b,M,E),w&15||await A()}for(let _=0;_<g.length;_++)g[_]=(Math.sqrt(g[_])-Math.sqrt(p[_]))/u;await A();for(let _=0;_<2;_++){for(let w=0;w<f;w++){let R=g[w*h];for(let F=1,D=w*h+1;F<h-1;F++,D++){let H=g[D];g[D]=(R+H*2+g[D+1])/4,R=H}w&63||await A()}for(let w=1;w<f-1;w++)for(let R=0,F=w*h;R<h;R++,F++)p[F]=(g[F-h]+g[F]*2+g[F+h])/4;await A();for(let w=h;w<h*(f-1);w++)g[w]=p[w];await A()}return{data:g,w:h,h:f,x:r-n,y:a+n,W:h/u,H:f/u}}var tE=`
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
  vec4 hash4(vec2 p) { vec4 q = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
  // smooth noise, -1 to 1, repeating every \`r\` cells
  float wave(vec2 p, float r) {
    vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 a = hash2(mod(i, r)) - 0.5, b = hash2(mod(i + vec2(1, 0), r)) - 0.5, c = hash2(mod(i + vec2(0, 1), r)) - 0.5, d = hash2(mod(i + vec2(1, 1), r)) - 0.5;
    return 2.2 * mix(mix(dot(a, f), dot(b, f - vec2(1, 0)), u.x), mix(dot(c, f - vec2(0, 1)), dot(d, f - vec2(1, 1)), u.x), u.y);
  }`,nE=`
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
  }`,iE=`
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
  }`,Zm=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }`,Jm=`#version 300 es
precision highp float; precision highp sampler2D; precision highp int; out vec4 o;
`,rE=(i,e)=>`${Jm}${e}
  uniform vec2 uFrom; uniform float uTexel; ${tE} ${i}
  void main() {
    vec2 r = relief(uFrom + gl_FragCoord.xy * uTexel);
    float h = clamp(r.x / 4.0 + 0.5, 0.0, 0.99998) * 255.0, tone = clamp(r.y * 0.5 + 0.5, 0.0, 1.0);
    o = vec4(floor(h) / 255.0, fract(h), tone, 1.0);
  }`,sE=`${Jm}
  uniform sampler2D uHeight; uniform vec2 uToSun; uniform float uTexel, uReach; uniform bool uRound;
  float h(ivec2 p) { ivec2 s = textureSize(uHeight, 0); p = uRound ? (p + s) % s : clamp(p, ivec2(0), s - 1); vec4 t = texelFetch(uHeight, p, 0); return (t.r * 255.0 + t.g) / 255.0 * 4.0 - 2.0; }
  float at(vec2 p) { vec2 f = fract(p - 0.5); ivec2 i = ivec2(floor(p - 0.5)); return mix(mix(h(i), h(i + ivec2(1, 0)), f.x), mix(h(i + ivec2(0, 1)), h(i + 1), f.x), f.y); }
  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy); float here = h(p);
    vec2 lean = vec2(h(p + ivec2(1, 0)) - h(p - ivec2(1, 0)), h(p + ivec2(0, 1)) - h(p - ivec2(0, 1))) / (2.0 * uTexel);
    float rise = 0.0;
    for (int k = 0; k < 28; k++) { float s = uReach * pow((float(k) + 1.0) / 28.0, 1.7); rise = max(rise, (at(gl_FragCoord.xy + uToSun * s / uTexel) - here) / s); }
    o = vec4(clamp(-lean * 0.5 + 0.5, 0.0, 1.0), clamp(rise * 0.7, 0.0, 1.0), texelFetch(uHeight, p, 0).b);
  }`;async function Qm(i,{build:e,area:t,texel:n,side:r,size:s,toSun:o,gap:a}){let c=i.createVertexArray(),l=(g,p,y,x)=>(i.bindTexture(i.TEXTURE_2D,g),i.texStorage2D(i.TEXTURE_2D,x,i.RGBA8,p,y),g);async function u(g,p,y,x,b,E,M,T){let A=1+Math.floor(Math.log2(Math.max(y,x))),_=l(i.createTexture(),y,x,1);i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST);let w=l(i.createTexture(),y,x,A),R=T?i.REPEAT:i.MIRRORED_REPEAT;i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,R),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,R),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR);let F=i.getExtension("EXT_texture_filter_anisotropic");F&&i.texParameteri(i.TEXTURE_2D,F.TEXTURE_MAX_ANISOTROPY_EXT,8);let D=i.createFramebuffer(),H=await e(Zm,rE(g,p)),P=await e(Zm,sE),z=Math.max(64,Math.ceil(4e5/y));for(let[j,q,Z]of[[H,_,()=>{i.uniform2f(H.at("uFrom"),b[0],b[1]),i.uniform1f(H.at("uTexel"),E)}],[P,w,()=>{i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,_),i.uniform1i(P.at("uHeight"),0),i.uniform2f(P.at("uToSun"),o[0],o[1]),i.uniform1f(P.at("uTexel"),E),i.uniform1f(P.at("uReach"),M),i.uniform1i(P.at("uRound"),T?1:0)}]])for(let J=0;J<x;J+=z)i.bindFramebuffer(i.FRAMEBUFFER,D),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0),i.viewport(0,0,y,x),i.enable(i.SCISSOR_TEST),i.scissor(0,J,y,z),i.useProgram(j.program),Z(),i.bindVertexArray(c),i.drawArrays(i.TRIANGLES,0,3),i.disable(i.SCISSOR_TEST),i.bindFramebuffer(i.FRAMEBUFFER,null),i.flush(),await a();return i.bindTexture(i.TEXTURE_2D,w),i.generateMipmap(i.TEXTURE_2D),i.deleteFramebuffer(D),i.deleteTexture(_),i.deleteProgram(H.program),i.deleteProgram(P.program),w}let h=g=>Math.max(4,Math.round(r/g)).toFixed(1),f=await u(iE,`const float SIDE = ${r.toFixed(4)}, N0 = ${h(1.7)}, N1 = ${h(5.2)};`,s,s,[0,0],r/s,1.6,!0);await a();let d=Math.round(t.w/n),m=Math.round(t.h/n);return{broad:await u(nE,"",d,m,[t.x,t.y],n,14,!1),fine:f}}var eg=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),id=(i,e,t)=>i+(e-i)*t,_l=(i,e,t)=>{let n=eg((t-i)/(e-i));return n*n*(3-2*n)},oE=(i,e,t)=>{let n=eg((t-i)/(e-i));return n*n*n*(n*(n*6-15)+10)},rd=(i,e)=>1.32*Math.max(i,e*.72);function sd(i,e){let t=i<e*.9,n=i*(t?.24:.18),r=.72;return{x:-.585*i,broad:n,turned:r,farX:-.585*i-n*Math.cos(r),farZ:-n*Math.sin(r)}}function tg(i,e,t){let n=i<e*.9,r=rd(i,e),s=sd(i,e),o=i*(n?2.2:1.8),a=t*(n?.5:.53),c=n?.3:.34,l=e*(n?.13:.1),u=e*.11,h=-Math.sin(-.09)*r,f=Math.cos(-.09)*r,d={q:0,x:0,y:0,z:0,turn:0,lens:t,back:0,goneX:0,goneY:0,goneZ:0,edge:9};function m(p){let y=id(p,_l(0,1,p),.85),x=oE(.42,1,p),b=_l(.45,1,p);d.q=p,d.back=x,d.goneX=o*y,d.x=h-o+d.goneX,d.y=u*(1-x),d.goneY=l*_l(0,.4,p)+d.y-u,d.z=id(a,f,x),d.goneZ=d.z-a,d.turn=c*_l(0,.42,p)*(1-b)+-.09*b,d.lens=id(t,r,x);let E=Math.cos(d.turn),M=Math.sin(d.turn),T=(A,_)=>{let w=A-d.x,R=d.z-_,F=M*w+E*R;return F<=1?w<0?-9:9:.5+d.lens*(E*w-M*R)/F/i};return d.edge=Math.min(T(s.x,0),T(s.farX,s.farZ)),d}let v=0,g=1;for(let p=0;p<=1;p+=.004)m(p),d.edge>=1&&(v=p),d.edge>0&&(g=p+.004);return{f:t,at:m,comes:v,covers:g}}var aE=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),No=(i,e,t)=>i+(e-i)*t,ng=(i,e,t)=>{let n=aE((t-i)/(e-i));return n*n*(3-2*n)},cd={height:36*Math.PI/180,turn:17*Math.PI/180},od=[-Math.cos(cd.turn),Math.sin(cd.turn)],cE=`#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }`,lE=`#version 300 es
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
uniform vec3 uBar;        // the window's upright bar: where, half its width, how soft
uniform vec2 uFocus;      // how far away it is sharp, and how soft it gets elsewhere
uniform vec2 uAir;        // how much the dust in the air takes from the sun; how far the sun has moved
uniform vec4 uEnd;        // the wall's end: where its corner is, how broad its end is, and how that is turned away (cosine, sine)
uniform vec4 uStart;      // and the same where it begins

const vec3 SUNLIGHT = vec3(1.42, 1.07, 0.69), NIGHT = vec3(5.0, 5.0, 7.0) / 255.0;
const vec3 BRASS = vec3(1.0, 0.725, 0.375), HALL = vec3(0.098, 0.060, 0.235);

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
// how much sun comes through the window to a point of the wall
float window(vec2 p) {
  float x = smoothstep(uGap.x - uGap.z, uGap.x + uGap.z, p.x) * (1.0 - smoothstep(uGap.y - uGap.w, uGap.y + uGap.w, p.x));
  float y = p.y - uPane.z * p.x, s = uPane.w * (1.0 + 0.0007 * max(0.0, p.x - uGap.x));
  float pane = smoothstep(uPane.y - s, uPane.y + s, y) * (1.0 - smoothstep(uPane.x - s, uPane.x + s, y));
  return x * pane * smoothstep(uBar.y - uBar.z, uBar.y + uBar.z, abs(p.x - uBar.x));
}
// what the metal sees of the room: a dark one; low in it the lit floor, the bright window to the left, a doorway
vec3 room(vec3 r) {
  vec3 c = vec3(0.030, 0.032, 0.038) + vec3(0.12, 0.125, 0.14) * smoothstep(0.0, 0.6, r.y);
  c += vec3(0.62, 0.44, 0.26) * exp(-pow((r.y + 0.40) / 0.20, 2.0));
  c += vec3(2.1, 1.70, 1.25) * exp(-pow((r.x + 0.62 + 0.3 * r.y) / 0.20, 2.0)) * smoothstep(-0.75, 0.1, r.y);
  float x = r.x + 0.55 * r.y;
  c += vec3(0.42, 0.36, 0.30) * smoothstep(0.02, 0.10, x) * smoothstep(0.24, 0.15, x);
  return c;
}
float sheen(vec3 n, vec3 h, float a) { float c = max(dot(n, h), 0.0), k = c * c * (a * a - 1.0) + 1.0; return a * a / (k * k); }
vec3 film(vec3 x) { x *= 0.86; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

void main() {
  vec2 s = gl_FragCoord.xy / uStage.z - 0.5 * uStage.xy;
  vec3 dir = vec3(uLook.y * uLook.z + uLook.x * s.x, s.y + uLook.w, -uLook.x * uLook.z + uLook.y * s.x);
  vec2 lean = dir.xy / dir.z;
  vec2 p = uEye.xy - lean * uEye.z;                       // where it meets the wall
  float t = -uEye.z / dir.z, back_ = -1.0, turned = 0.0;  // (back_: how far round the corner, on the wall's end)
  float hand = p.x > uEnd.x ? 1.0 : p.x < uStart.x ? -1.0 : 0.0; vec4 end = hand < 0.0 ? uStart : uEnd;
  if (hand != 0.0) {
    vec2 out_ = vec2(hand * end.w, end.z);
    float to = dot(dir.xz, out_); t = ((end.x - uEye.x) * out_.x - uEye.z * out_.y) / to;
    vec3 at = uEye + dir * t; back_ = dot(at.xz - vec2(end.x, 0.0), vec2(hand * end.z, -end.w));
    if (to >= 0.0 || back_ > end.y) { o = vec4(NIGHT, 1.0); return; }   // (past it: chapter 06 lies over this, or this over chapter 04)
    turned = smoothstep(0.0, 1.0, back_ * uStage.z / t * 0.35 + 0.1); p = vec2(end.x + hand * back_, at.y);
  }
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
  around *= 1.0 - 0.26 * smoothstep(uGap.y, uGap.y + 0.55 * uStage.x, min(p.x, uEnd.x));   // (away from the window it gets darker)
  // (the wall's end is turned away from the room, and stands in the dark at its back)
  around *= mix(1.0, mix(0.70, 0.22, smoothstep(-0.10, 1.05, back_ / end.y)), turned);
  // (and the one it begins with takes a little of the light of the games' hall, most of it near the floor and at the back)
  if (hand < 0.0) around += HALL * turned * mix(0.35, 1.0, smoothstep(0.0, 1.0, back_ / end.y)) * (0.55 + 0.75 * smoothstep(0.35, -0.55, corner.y));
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
    if (back_ >= 0.0) { at.x = back_ / uCm; size.x = end.y / uCm; }                      // (its end is one panel wide)
    float tone = (broad.w - 0.5) * 1.9 + (fine.w - 0.5) * 1.3 + (hash(id + 11.3) - 0.5) * 0.20;
    const float WIDE = 0.55, DEEP = 0.75;
    vec2 across = min(at, size - at) - WIDE; if (back_ >= 0.0) across.x = 99.0;
    vec2 out2 = smoothstep(-cmPx, cmPx, across);      // (0 in the groove)
    vec2 u = mix(at + WIDE, at - size + WIDE, step(size * 0.5, at));                      // (0 .. 2 WIDE, from left and from below)
    float in_ = max(1.0 - out2.x, 1.0 - out2.y);
    if (in_ > 0.0) {
      vec2 falls_ = DEEP * abs(along);                                                      // (the sun comes from the left and from above)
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
      vec2 n2 = d2 / max(rad, 1e-3), sun2 = along * deep;                                // (is the way to the sun out of it before it meets the rim?)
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
  float level = p.y - uPane.z * p.x, climbs = (goes.y - uPane.z * goes.x) * uEye.z, mist = 0.14 * (uPane.x - uPane.y), through = 0.0;
  if (part.y > part.x) for (int k = 0; k < 6; k++) {
    float z = mix(part.x, part.y, (float(k) + 0.5) / 6.0), y = level + climbs * z;
    through += (1.0 - z) * (1.0 - z) * smoothstep(uPane.y - mist, uPane.y + mist, y) * smoothstep(uPane.x + mist, uPane.x - mist, y);
  }
  c += SUNLIGHT * uAir.x * through * (part.y - part.x) * 0.5;
  // (so much light spreads a little in the lens, over what lies in the dark beside it)
  float beside = max(max(uGap.x - p.x, p.x - uGap.y), 0.0), over = max(max(uPane.y - level, level - uPane.x), 0.0);
  float off = length(vec2(beside, over)) / t;
  c += SUNLIGHT * 0.8 * (0.006 * exp(-off / (0.018 * uStage.y)) + 0.018 * exp(-off / (0.085 * uStage.y)));
  c = film(c);
  c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c = max(c, NIGHT);
  o = vec4(c + (hash(gl_FragCoord.xy) + hash(gl_FragCoord.yx + 7.7) - 1.0) / 255.0, 1.0);
}`,ad=.47,ig=.72,rg=150,uE=54e5;function sg({canvas:i,state:e,pause:t=()=>Promise.resolve(),onLost:n,onFound:r}){let s=i.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!s)throw new Error("WebGL 2 unavailable");let o=s.getExtension("KHR_parallel_shader_compile"),a=s.createVertexArray();async function c(P,z){let j=s.createProgram();for(let[Z,J]of[[s.VERTEX_SHADER,P],[s.FRAGMENT_SHADER,z]]){let ce=s.createShader(Z);s.shaderSource(ce,J),s.compileShader(ce),s.attachShader(j,ce),s.deleteShader(ce)}if(s.linkProgram(j),o)for(;!s.getProgramParameter(j,o.COMPLETION_STATUS_KHR)&&!s.isContextLost();)await new Promise(Z=>setTimeout(Z,12));else await t();if(!s.getProgramParameter(j,s.LINK_STATUS))throw new Error(s.getAttachedShaders(j)?.map(Z=>s.getShaderInfoLog(Z)).join("")||s.getProgramInfoLog(j)||"program");let q={};return{program:j,at:Z=>q[Z]??(q[Z]=s.getUniformLocation(j,Z))}}let l=null,u=null,h=1,f=1,d=null,m=!1,v={eye:[0,0,1],look:[1,0,1,0],gap:[0,0,1,1],pane:[0,0,0,1],bar:[0,1,1],focus:[1,0],end:[1e6,1,1,0],start:[-1e6,1,1,0]},g={x:0,z:0,turn:0,edge:9},p=(P,z,j,q,Z)=>{P[0]=z,P[1]=j,P.length>2&&(P[2]=q,P.length>3&&(P[3]=Z))};function y({pass:P,close:z,rest:j}){let{box:q,size:Z,tall:J}=d,ce=rd(h,f),ae=q.x1-q.x0,_e=P?P.back:1,W=-.09-j*.12*_e,Y=-Math.sin(W)*ce+(P?P.x+Math.sin(-.09)*ce:0),te=P?P.y:0,le=Math.cos(W)*ce+(P?P.z-Math.cos(-.09)*ce:0),Ce=W+(P?P.turn- -.09:0),Ne=P?P.lens:ce,Te=f/2/Math.tan((h<f?25:17)*Math.PI/180),Je=.8*Te,Q=Math.tan(ad-Math.atan(h/2/Te)),fe=h*(J?.31:.23),N=Math.cos(ig),We=Math.sin(ig),{k:ye}=u,Ue=d.panel.w/Math.max(1,Math.floor(d.panel.w/ye/110+.5)),he=h*(J?1.24:1.06)-fe*(N-Q*We),tt=he-d.panel.x-(Math.floor((he-d.panel.x)/Ue)+.5)*Ue;Math.abs(tt)<32*ye&&(he+=(tt<0?-32*ye:32*ye)-tt);let Le=he+fe*(N-Q*We)-Je*Q+h*(J?.1:.08),I=he+fe*N,C=-fe*We;p(v.end,he,fe,N,We);let ee=No(z,ng(0,1,z),.6),re=ng(0,.72,z),ge=No(Ce,ad,re),de=Math.cos(ge),ze=Math.sin(ge),Ge=No(Ne,Te,re);p(v.eye,No(Y,Le,ee),te,No(le,Je,re)),p(v.look,de,ze,Ge,0),g.x=(v.eye[0]-Le)/Je,g.z=v.eye[2]/Je-1,g.turn=ge-ad;let ke=(we,ht)=>{let nt=we-v.eye[0],Ke=v.eye[2]-ht,Ye=ze*nt+de*Ke;return Ye<=0?-1:.5+Ge*(de*nt-ze*Ke)/Ye/h};g.edge=z<=0?9:Math.max(ke(he,0),ke(I,C));let Ie=sd(h,f);p(v.start,Ie.x,Ie.broad,Math.cos(Ie.turned),Math.sin(Ie.turned));let ve=d.low?-.05:-.085;p(v.gap,q.x0-ae*.035-Math.max(1.25,.0016*f),h*.75,2.8,7),p(v.pane,q.y1+Z*.6-ve*q.x1,q.y0-Z*.5-ve*q.x0,ve,3.6),p(v.bar,q.x1+ae*(J?.3:.058),Z*.085,4),p(v.focus,No(le/Math.cos(Ce),Je,re),5)}async function x(P,z){let j=Km(P,z,e.lip||0),q=j.size*.7/24,Z=await $m(j,Math.min(devicePixelRatio||1,2),t),J=s.createTexture();s.bindTexture(s.TEXTURE_2D,J),s.texStorage2D(s.TEXTURE_2D,1,s.R16F,Z.w,Z.h),s.texSubImage2D(s.TEXTURE_2D,0,0,0,Z.w,Z.h,s.RED,s.FLOAT,Z.data);for(let[W,Y]of[[s.TEXTURE_MIN_FILTER,s.LINEAR],[s.TEXTURE_MAG_FILTER,s.LINEAR],[s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE],[s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE]])s.texParameteri(s.TEXTURE_2D,W,Y);Z.data=null;let ce={x:-.62*P/q,y:-.6*z/q,w:1.24*P/q,h:1.2*z/q};await t();let{broad:ae,fine:_e}=await Qm(s,{build:c,area:ce,texel:1/q,side:rg,size:1024,toSun:od,gap:t});return{w:P,h:z,k:q,plan:j,at:Z,area:ce,sheet:J,broad:ae,fine:_e,gone(){[J,ae,_e].forEach(W=>s.deleteTexture(W))}}}let b=null,E=()=>u&&u.w===i.clientWidth&&u.h===i.clientHeight;function M(){if(b||m||E()||!i.clientWidth||!i.clientHeight)return b||Promise.resolve();let P=s.isContextLost();return b=(async()=>{let z=await x(i.clientWidth,i.clientHeight);l||(l=await c(cE,lE)),!(m||P||s.isContextLost())&&(u?.gone(),u=z,{w:h,h:f,plan:d}=z,w||(w=!0,i.width=i.height=1,F({close:0,rest:0},1/Math.max(h,f))))})().finally(()=>{b=null}),b.then(()=>E()||s.isContextLost()?void 0:M())}let T=0,A=1,_=0,w=!1;function R(P,z=!1){if(!u||!l||s.isContextLost())return!1;let j=performance.now(),q=j-_;_=j,q<250&&(T=Math.max(0,T+(q>27?1:-1))),T>12&&A>(q>40?.75:.9)&&(A-=.15,T=0);let Z=Math.min(devicePixelRatio||1,2,Math.sqrt(uE/(h*f)))*(z?1:A),J=Math.round(h*Z),ce=Math.round(f*Z);return(i.width!==J||i.height!==ce)&&(i.width=J,i.height=ce),F(P,Z),!0}function F(P,z){y(P),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,i.width,i.height);let j=l,{k:q,at:Z,area:J}=u;s.useProgram(j.program),s.bindVertexArray(a),D(0,u.broad,"uBroad"),D(1,u.fine,"uFine"),D(2,u.sheet,"uLetters"),s.uniform3f(j.at("uStage"),h,f,z),s.uniform3fv(j.at("uEye"),v.eye),s.uniform4fv(j.at("uLook"),v.look),s.uniform1f(j.at("uCm"),q),s.uniform4f(j.at("uArea"),J.x,J.y,1/J.w,1/J.h),s.uniform1f(j.at("uSide"),rg),s.uniform4f(j.at("uSheet"),Z.x,Z.y,1/Z.W,1/Z.H),s.uniform4f(j.at("uDeep"),.8*q,2.5*q,d.split,.9*q),s.uniform4f(j.at("uPanel"),d.panel.x,d.panel.y,d.panel.w,d.panel.h);let ce=cd.height;s.uniform4f(j.at("uSun"),od[0]*Math.cos(ce),od[1]*Math.cos(ce),Math.sin(ce),Math.tan(ce)),s.uniform4fv(j.at("uEnd"),v.end),s.uniform4fv(j.at("uStart"),v.start),s.uniform4fv(j.at("uGap"),v.gap),s.uniform4fv(j.at("uPane"),v.pane),s.uniform3fv(j.at("uBar"),v.bar),s.uniform2f(j.at("uAir"),.038,(P.pass?P.pass.q:1)*.05+P.rest*.16+P.close*.05),s.uniform2fv(j.at("uFocus"),v.focus),s.drawArrays(s.TRIANGLES,0,3)}function D(P,z,j){s.activeTexture(s.TEXTURE0+P),s.bindTexture(s.TEXTURE_2D,z),s.uniform1i(l.at(j),P)}function H(){i.width>1&&(i.width=i.height=1),A=1,T=0}return i.addEventListener("webglcontextlost",P=>{P.preventDefault(),l=u=null,w=!1,m||n?.()}),i.addEventListener("webglcontextrestored",()=>{m||(a=s.createVertexArray(),M().then(()=>E()&&r?.()))}),{ready:M(),draw:R,fit:M,release:H,way:g,get place(){if(!d)return null;y({close:0,rest:.35});let{eye:P,look:z,pane:j}=v,{x0:q,x1:Z}=d.box,J=(W,Y)=>{let te=z[2]/(z[1]*(W-P[0])+z[0]*P[2]);return[h/2+te*(z[0]*(W-P[0])-z[1]*P[2]),f/2-te*(Y-P[1])]},ce=W=>j[1]+j[2]*W,ae=J(q,ce(q)),_e=J(Z,ce(Z));return{left:ae[0],low:ae[1],slope:(_e[1]-ae[1])/(_e[0]-ae[0]),tall:d.tall}},dispose(){m=!0,H(),s.getExtension("WEBGL_lose_context")?.loseContext()}}}var hE=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fE=`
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
  }`,dE=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,pE=`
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
  }`,mE=`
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
  }`,gE=`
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
  }`,Uo=(i,e)=>new bt({vertexShader:hE,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function Ml(i){let e=A=>new Kt(4,4,{type:vn,depthBuffer:A}),t=new Map,n=[4,4],r=A=>{if(!t.has(A)){let _=e(!0);_.samples=A,_.resolveDepthBuffer=!1,_.setSize(n[0],n[1]),t.set(A,_)}return t.get(A)},s=r(0);function o(){if(s.samples){i.initRenderTarget(s);let A=i.getContext(),_=i.properties.get(s);_.__webglMultisampledFramebuffer&&_.__webglDepthbuffer&&(i.state.bindFramebuffer(A.FRAMEBUFFER,_.__webglFramebuffer),A.framebufferRenderbuffer(A.FRAMEBUFFER,A.DEPTH_ATTACHMENT,A.RENDERBUFFER,null),A.deleteRenderbuffer(_.__webglDepthbuffer),delete _.__webglDepthbuffer)}i.setRenderTarget(s)}let a=[e(!1),e(!1)],c=[e(!1),e(!1)],l=new Kt(4,4,{depthBuffer:!1}),u=Uo(fE,{tDiffuse:{value:s.texture},uTexel:{value:new xe},uThreshold:{value:1}}),h=Uo(dE,{tDiffuse:{value:null},uTexel:{value:new xe}}),f=Uo(pE,{tDiffuse:{value:null},uDir:{value:new xe}}),d=Uo(mE,{tDiffuse:{value:s.texture},tNear:{value:a[0].texture},tFar:{value:c[0].texture},uNear:{value:0},uFar:{value:0},uVig:{value:0},uGrain:{value:0},uLine:{value:new yt},uGlow:{value:new xe(1,0)},uSize:{value:new xe(1,1)},uBlack:{value:new L}});d.defines={ACES_FILMIC_TONE_MAPPING:""},kt.getTransfer(i.outputColorSpace)===Yt&&(d.defines.SRGB_TRANSFER="");let m=Uo("uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = texture2D(tDiffuse, vUv); }",{tDiffuse:{value:null}}),v=Uo(gE,{tDiffuse:{value:l.texture},uTexel:{value:new xe}}),g=new is(u),p=!0,y=!0,x=0,b=()=>{let[A,_]=p?n:[4,4];(l.width!==A||l.height!==_)&&l.setSize(A,_)},E=(A,_)=>{g.material=A,i.setRenderTarget(_),g.render(i)},M=([A,_])=>{f.uniforms.uDir.value.set(1/A.width,0),f.uniforms.tDiffuse.value=A.texture,E(f,_),f.uniforms.uDir.value.set(0,1/A.height),f.uniforms.tDiffuse.value=_.texture,E(f,A)},T=d.uniforms;return{uniforms:T,setGlow(A,_,w){u.uniforms.uThreshold.value=w;let R=F=>F+(1.2-2*F)*_;T.uNear.value=A*(R(1)+R(.8)),T.uFar.value=A*(R(.6)+R(.4)+R(.2)),y=A>.001},render(A,_,w=null){if(o(),w){let[R,F]=n,[D,H,P,z]=w.box;i.clear(),i.autoClear=!1,s.scissor.set(Math.floor(D*R),Math.floor(H*F),Math.ceil(P*R)+1,Math.ceil(z*F)+1),s.scissorTest=!0,i.setRenderTarget(s),i.render(A,_),s.scissor.set(0,0,R,F),s.scissorTest=!1,i.setRenderTarget(s),i.clearDepth(),w.first(),i.render(w.scene,w.camera),i.autoClear=!0}else i.render(A,_);y?(u.uniforms.uTexel.value.set(1/s.width,1/s.height),E(u,a[0]),M(a),h.uniforms.tDiffuse.value=a[0].texture,h.uniforms.uTexel.value.set(1/a[0].width,1/a[0].height),E(h,c[0]),M(c),M(c)):T.uNear.value=T.uFar.value=0,E(d,p?l:null),p&&E(v,null)},keep(A,_,w){o(),i.render(A,_),m.uniforms.tDiffuse.value=s.texture,E(m,w)},setSize(A,_,w){let R=Math.max(1,Math.round(A*w)),F=Math.max(1,Math.round(_*w));n=[R,F],t.forEach(D=>D.setSize(R,F)),a.forEach(D=>D.setSize(Math.max(2,Math.round(R/4)),Math.max(2,Math.round(F/4)))),c.forEach(D=>D.setSize(Math.max(2,Math.round(R/16)),Math.max(2,Math.round(F/16)))),p=x===0,b(),v.uniforms.uTexel.value.set(1/R,1/F)},programs:()=>[[u,!1],[h,!1],[f,!1],[m,!1],[d,!1],[d,!0],[v,!0]],setSamples(A){if(A===x)return;let _=x,w=t.get(_);x=A,s=r(A),u.uniforms.tDiffuse.value=d.uniforms.tDiffuse.value=s.texture,p=x===0,b(),w&&(t.delete(_),w.dispose())},dispose(){t.forEach(A=>A.dispose()),t.clear(),[...a,...c,l].forEach(A=>A.dispose()),[u,h,f,m,d,v].forEach(A=>A.dispose()),g.dispose()}}}var as=class extends rn{constructor(){super();let e=new jn;e.deleteAttribute("uv");let t=new An({side:on}),n=new An,r=new Di(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new He(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new He(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new He(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new He(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new He(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new He(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new He(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new He(e,zo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new He(e,zo(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new He(e,zo(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new He(e,zo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new He(e,zo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new He(e,zo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zo(i){let e=new Ft;return e.color.setScalar(i),e}var ld=new WeakMap;function ko(i){if(ld.has(i))return ld.get(i);let e=vE(i);return ld.set(i,e),e}function vE(i){let e=new DataView(i),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),r=n.extensions&&n.extensions.RM_packed;if(!r)return i;let s=28+t,o=new Uint8Array(i,s+n.bufferViews[r.view].byteOffset,n.bufferViews[r.view].byteLength),a=r.vertices,c=r.triangles,l=0,u=J=>{let ce=o.subarray(l,l+J);return l+=J,ce},h=u(c),f=u(r.refs),d=u(r.refs),m=r.widths.map(J=>Array.from({length:J},()=>u(a))),v=new Uint16Array(c*3),g=r.widths.map(()=>new Int32Array(a)),p=0,y=0;for(let J=0;J<c;J++){let ce=h[J],ae=ce!==255,_e=J*3,W=-1;if(ae){let Y=(J-1-Math.floor(ce/3))*3,te=ce%3;v[_e]=v[Y+(te+1)%3],v[_e+1]=v[Y+te],W=v[Y+(te+2)%3]}for(let Y=ae?2:0;Y<3;Y++){let te=f[y]|d[y]<<8;if(y++,te){v[_e+Y]=p-te;continue}let le=Y>=1?v[_e]:p-1,Ce=Y===2?v[_e+1]:-1;for(let Ne=0;Ne<7;Ne++){let Te=g[Ne],Je=m[Ne],Q=Je[0][p]|Je[1][p]<<8;Je.length>2&&(Q|=Je[2][p]<<16);let fe=Q&1?-(Q+1>>1):Q>>1,N=le<0?0:Ce<0?Te[le]:ae&&Ne!==3&&Ne!==4?Te[le]+Te[Ce]-Te[W]:Te[le]+Te[Ce]>>1;Te[p]=N+fe}v[_e+Y]=p++}}let x=n.images.map(J=>n.bufferViews[J.bufferView]),b=J=>J+3&-4,E=[a*12,a*12,a*8,c*6,...x.map(J=>J.byteLength)],M=0,T=E.map(J=>{let ce={buffer:0,byteOffset:M,byteLength:J};return M+=b(J),ce}),A={...n,bufferViews:T,buffers:[{byteLength:M}],images:n.images.map((J,ce)=>({...J,bufferView:4+ce})),accessors:[{bufferView:0,componentType:5126,count:a,type:"VEC3",min:r.min,max:r.max},{bufferView:1,componentType:5126,count:a,type:"VEC3"},{bufferView:2,componentType:5126,count:a,type:"VEC2"},{bufferView:3,componentType:5123,count:c*3,type:"SCALAR"}],meshes:[{...n.meshes[0],primitives:[{...n.meshes[0].primitives[0],attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3}]}]};delete A.extensions,delete A.extensionsUsed,delete A.extensionsRequired;let _=new TextEncoder().encode(JSON.stringify(A)),w=b(_.length),R=new ArrayBuffer(28+w+M),F=new DataView(R),D=28+w;new Uint8Array(R,20,w).fill(32),new Uint8Array(R,20).set(_),[1179937895,2,R.byteLength,w,1313821514].forEach((J,ce)=>F.setUint32(ce*4,J,!0)),F.setUint32(20+w,M,!0),F.setUint32(24+w,5130562,!0);let H=new Float32Array(R,D+T[0].byteOffset,a*3),P=new Float32Array(R,D+T[1].byteOffset,a*3),z=new Float32Array(R,D+T[2].byteOffset,a*2),j=r.size/(2**r.bits.p-1),q=2/(2**r.bits.n-1),Z=1/(2**r.bits.u-1);for(let J=0;J<a;J++){H[J*3]=r.lo[0]+g[0][J]*j,H[J*3+1]=r.lo[1]+g[1][J]*j,H[J*3+2]=r.lo[2]+g[2][J]*j;let ce=g[3][J]*q-1,ae=g[4][J]*q-1,_e=1-Math.abs(ce)-Math.abs(ae);if(_e<0){let Y=(1-Math.abs(ae))*(ce>=0?1:-1);ae=(1-Math.abs(ce))*(ae>=0?1:-1),ce=Y}let W=Math.hypot(ce,ae,_e)||1;P[J*3]=ce/W,P[J*3+1]=ae/W,P[J*3+2]=_e/W,z[J*2]=g[5][J]*Z,z[J*2+1]=g[6][J]*Z}return new Uint16Array(R,D+T[3].byteOffset,c*3).set(v),x.forEach((J,ce)=>new Uint8Array(R,D+T[4+ce].byteOffset,J.byteLength).set(new Uint8Array(i,s+J.byteOffset,J.byteLength))),R}var ks=(i,e,t)=>new L(i,e,t);function og(){let i=()=>[ks(0,0,0),ks(0,0,0),ks(0,0,0)],e={lC:{value:i()},lU:{value:i()},lV:{value:i()},lE:{value:i()},uRoom:{value:1},uFade:{value:0}},t={uMid:{value:new yt(0,0,1,1)},uWall:{value:0},uPx:{value:new xe(1,1)}},n=ks(0,0,0),r=ks(0,0,0),s=ks(0,1,0),o=ks(0,0,1);return{U:e,wall:t,set(a,c,l,u,h,f,d,m){let v=e.lC.value[a].copy(c),g=n.copy(l).sub(v).normalize(),p=r.crossVectors(m||(Math.abs(g.y)>.98?o:s),g).normalize();e.lV.value[a].crossVectors(g,p).multiplyScalar(h/2),e.lU.value[a].copy(p).multiplyScalar(u/2),e.lE.value[a].set(f[0],f[1],f[2]).multiplyScalar(d)}}}var ag=`
uniform vec4 uMid; uniform float uWall; uniform vec2 uPx;
vec3 wall() { vec2 d = (gl_FragCoord.xy / uPx * 2.0 - 1.0 - uMid.xy) * uMid.zw; return vec3(0.0160, 0.0172, 0.0205) * uWall * exp(-dot(d, d)); }
`,Lr=`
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
`;var ki=Math.PI*2,ci=Math.PI/2,Da=(i,e)=>{let t=e[1]-i[1],n=-(e[0]-i[0]),r=Math.hypot(t,n)||1;return[[i[0],i[1],t/r,n/r],[e[0],e[1],t/r,n/r]]},Oo=(i,e,t,n,r,s=5)=>Array.from({length:s+1},(o,a)=>{let c=n+(r-n)*(a/s);return[i+Math.cos(c)*t,e+Math.sin(c)*t,Math.cos(c),Math.sin(c)]}),Zi=(i,e,t=0)=>[[t,i,1,0],[t,e,1,0]],lr=(i,e)=>[.2,.4,.6,.8,1].map(t=>{let n=t*ci;return[i*(1-Math.cos(n)),e-i+i*Math.sin(n),Math.cos(n),Math.sin(n)]});function Fa(){let i=[],e=[],t=[],n=[],r=(h,f,d,m,v,g,p)=>(i.push(h,f,d),e.push(m,v,g),t.push(p),i.length/3-1),s=(h,f,d=0,m=0,v=96)=>{let g=i.length/3;for(let[p,y,x,b]of h)for(let E=0;E<=v;E++){let M=E/v*ki,T=Math.cos(M),A=Math.sin(M);r(d+T*p,y,m+A*p,T*x,b,A*x,f)}for(let p=0;p<h.length-1;p++)if(!(Math.abs(h[p][0]-h[p+1][0])+Math.abs(h[p][1]-h[p+1][1])<1e-7))for(let y=0;y<v;y++){let x=g+p*(v+1)+y,b=x+v+1;n.push(x,b,x+1,x+1,b,b+1)}},o=(h,f,d)=>{let m=i.length/3,v=h.length;for(let[y,x,b,E]of f)for(let[M,T,A,_]of h)r(M-A*y,x,T-_*y,A*b,E,_*b,d);for(let y=0;y<f.length-1;y++)for(let x=0;x<v;x++){let b=(x+1)%v,E=m+y*v+x,M=m+y*v+b,T=E+v,A=M+v;n.push(E,T,M,M,T,A)}let g=0,p=0;for(let[y,x]of h)g+=y/v,p+=x/v;for(let[y,x,b]of[[m+(f.length-1)*v,f[f.length-1][1],1],[m,f[0][1],-1]]){let E=[];for(let T=0;T<v;T++)E.push(r(i[(y+T)*3],x,i[(y+T)*3+2],0,b,0,d));let M=r(g,x,p,0,b,0,d);for(let T=0;T<v;T++)n.push(M,E[(T+1)%v],E[T])}};return{lathe:s,pull:o,slab:(h,f,d,m,v,g=0,p=0,y=8)=>{let x=[];for(let[b,E,M]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let T=0;T<=y;T++){let A=(M+T/y)*ci,_=Math.cos(A),w=Math.sin(A);x.push([g+b*(h/2-d)+_*d,p+E*(f/2-d)+w*d,_,w])}o(x,m,v)},band:(h,f,d,m,v,g)=>{let p=h.length,y=[...Zi(d,m-v),...lr(v,m)].map(([b,E,M,T])=>[h,b,E,M,T]).concat([...Zi(d,m-v),...lr(v,m)].reverse().map(([b,E,M,T])=>[f,-b,E,-M,T])),x=i.length/3;for(let[b,E,M,T,A]of y)for(let[_,w,R,F]of b)r(_-R*E,M,w-F*E,R*T,A,F*T,g);for(let b=0;b<y.length-1;b++)for(let E=0;E<p;E++){let M=(E+1)%p,T=x+b*p+E,A=x+b*p+M,_=T+p,w=A+p;n.push(T,_,A,A,_,w)}},ribbon:(h,f,d,m)=>{let v=i.length/3;h.forEach(([g,p],y)=>{let x=h[Math.max(0,y-1)],b=h[Math.min(h.length-1,y+1)],E=Math.hypot(b[0]-x[0],b[1]-x[1])||1,M=-(b[1]-x[1])/E,T=(b[0]-x[0])/E;r(g,p,f,M,T,0,m),r(g,p,d,M,T,0,m)});for(let g=0;g<h.length-1;g++){let p=v+g*2;n.push(p,p+2,p+1,p+1,p+2,p+3)}},done:()=>{let h=new Mt;return h.setAttribute("position",new gt(i,3)),h.setAttribute("normal",new gt(e,3)),h.setAttribute("aKind",new gt(t,1)),h.setIndex(n),h}}}var Ji=.025,Dr=.0134,cs=.001,Sl=.0018,xE=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646);async function bE(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d",{alpha:!1}),r=xE(4211),s=(F,D,H)=>{n.fillStyle=`rgb(${F*255|0},${D*255|0},${H*255|0})`},o=(F,D,H,P)=>{let z=Math.round(F*i),j=Math.round(D*i);n.fillRect(z,j,Math.max(1,Math.round((F+H)*i)-z),Math.max(1,Math.round((D+P)*i)-j))};s(.24,.5,0),n.fillRect(0,0,i,i);let a=.011;s(.62,.62,0),o(a,a,1-2*a,1-2*a),s(.2,.45,.35),o(a+.004,a+.004,1-2*a-.008,1-2*a-.008);for(let F=0;F<2;F++)for(let D=0;D<62;D++){let H=.036+(D+.5*F)*.015,P=.0205+F*.0135,z=.0088;H>.955||(s(.86+.1*r(),.1,.05),o(H,P,z,z),o(H,1-P-z,z,z),o(P,H,z,z),o(1-P-z,H,z,z))}await e();let c=(F,D,H,P,z,j,q,Z,J=.6)=>{s(.16,q,Z*.6),o(F,D,H,P);let ce=H/z,ae=P/j,_e=Math.min(ce,ae)*.07;for(let W=0;W<j;W++)for(let Y=0;Y<z;Y++){let te=J*(.94+.12*r()),le=F+Y*ce+_e,Ce=D+W*ae+_e,Ne=ce-2*_e,Te=ae-2*_e;s(te,q,Z),o(le,Ce,Ne,Te),s(te*.55,q+.06,Z),Ne>Te?o(le+Ne*.485,Ce,Ne*.03,Te):o(le,Ce+Te*.485,Ne,Te*.03),s(te*.8,q,Z);for(let Je=1;Je<4;Je++)Ne>Te?o(le+Ne*Je/4-4e-4,Ce,8e-4,Te):o(le,Ce+Te*Je/4-4e-4,Ne,8e-4)}},l=(F,D,H,P,z,j,q=.36)=>{s(q*.8,z,j),o(F,D,H,P);let Z=Math.max(4,Math.round(P/.0032)),J=P/Z,ce=[r()*9,r()*9,14+r()*16,10+r()*18];for(let ae=0;ae<Z;ae++)for(let _e=F;_e<F+H-8e-4;){let W=Math.min(F+H-_e,.0014+r()*r()*.012),Y=D+ae*J,te=.5+.5*Math.sin(_e*ce[2]*3+ce[0])*Math.sin(Y*ce[3]*3+ce[1]);s(q*(.5+.6*r()+.45*te),z+.12*(te-.5),j*(.7+.3*te)),o(_e,Y,W*.94,J*.86),_e+=W}},u=.056,h=.944,f=h-u;s(.13,.5,.3),o(u-.004,u-.004,f+.008,f+.008);for(let F of[u,h-.05])for(let D=0;D<8;D++){let H=u+D*f/8;l(F,H+.002,.03,f/8-.004,.72,.75,.5),c(F+(F<.5?.032:-0),H+.002,.016,f/8-.004,1,6,.3,.9,.7)}await e();let d=u+.058,m=h-.058,v=m-d,g=.232,p=(v-.018)/4;for(let F=0;F<4;F++){let D=d+F*(p+.006),H=u,P=(z,j,q,Z,J,...ce)=>z(D+j*p,H+q*g,Z*p,J*g,...ce);P(l,0,0,.44,.4,.42,.55,.42),P(l,.46,0,.54,.24,.56,.5,.38),P(c,.46,.26,.26,.3,2,5,.22,.85,.54),P(l,.74,.26,.26,.3,.38,.6,.4),P(c,0,.42,.44,.14,5,1,.26,.8,.52),P(c,0,.58,1,.42,7,5,.12,.95,.6),await e()}let y=u+g+.01,x=.118;c(d,y,v*.485,x,14,5,.05,1,.64),c(d+v*.515,y,v*.485,x,14,5,.05,1,.64),l(d+v*.488,y,v*.024,x,.6,.3,.5),await e();let b=y+x+.01,E=h-b,M=d+v*.56,T=(m-M-.006)/2,A=E/5;for(let F=0;F<5;F++)for(let D=0;D<2;D++){let H=M+D*(T+.006),P=b+F*A;l(H,P,T*.62,A-.005,.86,.4,.42),c(H+T*.64,P,T*.36,A-.005,3,6,.94,.75,.52)}await e();let _=v*.55/7;for(let F=0;F<3;F++)for(let D=0;D<7;D++)c(d+D*_,h-(F+1)*_,_*.95,_*.95,5,5,.34,.65,.5);await e();let w=(F,D,H,P,z)=>{if(!z||Math.max(H,P)<.05){let q=r(),Z=.002;if(q<.36)c(F+Z,D+Z,H-2*Z,P-2*Z,Math.max(1,Math.round(H/.022)),Math.max(1,Math.round(P/.018)),r(),.6+.4*r(),.44+.16*r());else if(q<.92)l(F+Z,D+Z,H-2*Z,P-2*Z,r(),.3+.5*r(),.3+.16*r());else{s(.4,.6,.1),o(F+Z,D+Z,H-2*Z,P-2*Z),s(.66,.2,.1);for(let J=0;J<6;J++)o(F+H*(.1+J*.14),D+P*.15,H*.08,P*.7)}return}let j=.32+.36*r();H>P?(w(F,D,H*j,P,z-1),w(F+H*j,D,H*(1-j),P,z-1)):(w(F,D,H,P*j,z-1),w(F,D+P*j,H,P*(1-j),z-1))};w(d,b,v*.55,E-3*_-.004,5),await e(),n.globalAlpha=.16,s(.75,.25,.4);for(let F=0;F<34;F++)o(u+F*f/34,u,.0011,f);for(let F=0;F<34;F++)o(u,u+F*f/34,f,.0011);n.globalAlpha=1;let R=new Dn(t);return R.wrapS=R.wrapT=Xn,R.anisotropy=8,R.generateMipmaps=!0,R.minFilter=hn,R}function yE(){let i=Fa(),{slab:e}=i,t=Ji/2,n=Dr/2;e(Ji,Ji,7e-4,[...Zi(0,cs-8e-5),...lr(8e-5,cs)],0,0,0,6);let r=.0021,s=cs+62e-5,o=(u,h,f=8)=>{let d=[],m=t-u;for(let[v,g,p]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let y=0;y<=f;y++){let x=(p+y/f)*ci;d.push([v*(m-h)+Math.cos(x)*h,g*(m-h)+Math.sin(x)*h,Math.cos(x),Math.sin(x)])}return d};i.band(o(22e-5,8e-4),o(r,4e-4),cs,s,12e-5,1),e(Dr+.0012,Dr+.0012,7e-4,[0,.2,.4,.6,.8,1].map(u=>[6e-4*u,cs+42e-5*u*u,.1+.7*u*u,.99-.38*u*u]),2,0,0,6),e(Dr,Dr,6e-5,[...Zi(cs,Sl-5e-5),...lr(5e-5,Sl)],3,0,0,2);let a=(u,h,f,d,m)=>{let v=d*.24,g=d-2*v,p=cs+m*.9,y=(x,b,E,M)=>e(f?m:b,f?b:m,5e-5,[...Zi(cs,M-5e-5),...lr(5e-5,M)],E,u+(f?0:x),-(h+(f?x:0)),2);y(-(g+v)/2,v,5,p),y((g+v)/2,v,5,p),y(0,g,4,p-m*.05)},c=(n+95e-5+t-r)/2;for(let u of[-1,1])for(let h=0;h<11;h++){let f=(h-5)*.00128,d=h===0||h===5||h===10;Math.abs(h-5)!==3&&(a(u*c,f,!0,d?.00112:92e-5,d?6e-4:48e-5),a(f,u*c,!1,d?.00112:92e-5,d?6e-4:48e-5))}let l=i.done();return l.rotateX(ci),l.translate(0,0,-Sl),l}var wE="attribute float aKind; varying vec3 vP, vN, vL; varying float vKind; void main() { vL = position; vKind = aKind; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",_E=`
${Lr}
uniform sampler2D tChip; uniform float uLit, uFrame, uSweep; varying vec3 vP, vN, vL; varying float vKind;
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash1(i.x + i.y * 57.0), hash1(i.x + 1.0 + i.y * 57.0), f.x), mix(hash1(i.x + i.y * 57.0 + 57.0), hash1(i.x + i.y * 57.0 + 58.0), f.x), f.y); }
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 r = reflect(-v, n), c, matt = room(n) * 2.0; int kind = int(vKind + 0.5);
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i];
  float cosv = max(0.0, dot(n, v)), F = 0.045 + 0.955 * pow(1.0 - cosv, 5.0), up = step(0.7, n.z); vec2 q = vL.xy, a = abs(q); float m = max(a.x, a.y);
  // (one long soft light goes over all of it, from left to right)
  float band = (dot(q, vec2(0.88, 0.47)) / ${(Ji/2).toFixed(5)} - uSweep) / 0.38, shine = exp(-band * band);
  if (kind == 0) {
    // dark lacquer; under it the tracks run straight out from the chip on every side
    float along = a.x > a.y ? q.y : q.x, w = fwidth(along) / 0.00026, line = smoothstep(0.30 + w, 0.30 - w, abs(fract(along / 0.00026) - 0.5)) * (1.0 - smoothstep(0.5, 1.4, w)) * up;
    float close = smoothstep(${(Ji/2-.0021+2e-4).toFixed(5)}, ${(Ji/2-.0021-.0011).toFixed(5)}, m) * mix(0.55, 1.0, smoothstep(${(Dr/2).toFixed(5)}, ${(Dr/2+.0022).toFixed(5)}, m));   // (in the corners between the frame and the chip less light gets there)
    c = matt * mix(vec3(0.010, 0.022, 0.019), vec3(0.030, 0.048, 0.036), line) * mix(0.35, 1.0, close) + mirrored(vP, r, vec2(0.14)) * F * 0.55 * close + shine * up * close * mix(vec3(0.004, 0.0065, 0.0055), vec3(0.012, 0.017, 0.013), line);
    if (up < 0.5) { float s = smoothstep(0.25, 0.4, abs(fract((vL.z + ${Sl.toFixed(5)}) / 0.00025) - 0.5)); c = matt * mix(vec3(0.050, 0.046, 0.030), vec3(0.020, 0.024, 0.018), s) + mirrored(vP, r, vec2(0.3)) * F * 0.4; }
  } else if (kind == 1) {
    // satin nickel, drawn along each bar
    vec2 g = a.x > a.y ? q.yx : q; float w = fwidth(g.y);
    // (each only as long as it is coarser than a point of the picture)
    float brush = (noise(vec2(g.x * 520.0, g.y * 26000.0)) - 0.5) * smoothstep(1.7, 0.7, w * 26000.0) + 0.6 * (noise(vec2(g.x * 260.0, g.y * 9000.0)) - 0.5) * smoothstep(1.7, 0.7, w * 9000.0) + 0.35 * (noise(vec2(g.x * 160.0, g.y * 3200.0)) - 0.5) * smoothstep(1.7, 0.7, w * 3200.0);
    vec3 k = normalize(n + (a.x > a.y ? vec3(brush, 0.0, 0.0) : vec3(0.0, brush, 0.0)) * 0.07 * up);
    c = (mirrored(vP, reflect(-v, k), vec2(0.30)) * vec3(0.50, 0.488, 0.47) * (0.92 + 0.16 * brush) + matt * vec3(0.052, 0.051, 0.050) * (1.0 + 0.25 * brush)) * 0.50
      + shine * vec3(0.60, 0.585, 0.56) * (0.85 + 0.35 * brush);
    c *= mix(0.10, 1.0, smoothstep(0.6, 0.98, n.z));   // (its bevel is finer than a point of the picture)
  } else if (kind == 2) c = matt * vec3(0.014, 0.0145, 0.016) + mirrored(vP, r, vec2(0.20)) * F * 0.7;
  else if (kind == 4) c = matt * vec3(0.30, 0.215, 0.145) + mirrored(vP, r, vec2(0.20)) * F * 0.6;
  else if (kind == 5) c = mirrored(vP, r, vec2(0.22)) * vec3(0.66, 0.66, 0.64) + matt * 0.13;
  else if (up < 0.5) c = matt * vec3(0.012, 0.0125, 0.014);
  else {
    // its face: metal wires finer than the eye, under clear coats that give each field a colour of its own
    vec2 g = q / ${Dr.toFixed(4)} + 0.5; vec3 t = texture2D(tChip, g).rgb; float px = max(length(dFdx(g)), length(dFdy(g)));
    float fine = smoothstep(0.0011, 0.0003, px), rows = t.b > 0.5 ? g.y : g.x; t.r *= 1.0 + fine * 0.30 * (smoothstep(0.25, 0.4, abs(fract(rows * 640.0) - 0.5)) - 0.45) * step(0.3, t.b);
    float f = t.g + 1.1 * (dot(r.xy, vec2(0.8, -0.6)) - 0.377);   // (the colours change with where one stands)
    vec3 tint = mix(vec3(1.00, 0.52, 0.17), vec3(0.07, 0.36, 0.80), smoothstep(0.20, 0.60, f)); tint = mix(tint, vec3(0.44, 0.17, 0.74), 0.85 * smoothstep(0.66, 0.92, f)); tint = mix(vec3(0.62), tint, 0.93);
    float metal = 0.10 + 0.90 * t.r * t.r * 1.5;
    c = mirrored(vP, r, vec2(0.10)) * tint * metal * 0.40 + matt * tint * (0.004 + 0.034 * t.r * t.r) + mirrored(vP, r, vec2(0.05)) * F * 0.35;
    c += shine * tint * metal * 1.35 + smoothstep(0.95, 0.70, abs(band + 0.15)) * vec3(0.030, 0.032, 0.036);   // (in its metal the light is soft, on the clear coat over it sharper)
    c *= smoothstep(0.0, max(0.00005, 1.6 * fwidth(m)), ${(Dr/2-4e-5).toFixed(5)} - m);   // (its rim, soft: as a hard one it was a row of teeth)
  }
  if (kind == 1 || kind == 5) c *= uFrame;   // (small, in the headset, its frame would outshine its face)
  c *= uLit; c /= 1.0 + 0.30 * max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c, 1.0);
}`;async function cg({studio:i,coarse:e,pause:t}){let n=await bE(e?1024:2048,t);n.wrapS=n.wrapT=Xi;let r={...i.U,tChip:{value:n},uLit:{value:1},uFrame:{value:1},uSweep:{value:-2}},s=new He(yE(),new bt({uniforms:r,vertexShader:wE,fragmentShader:_E}));return s.frustumCulled=!1,{mesh:s,U:r}}var Bo=(i,e,t)=>new L(i,e,t),lg=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646),ug=.075,EE=[[-.0316,.12389,-.036],[1e-4,.12592,0],[.0317,.1239,.036]],ME=-.0229,SE=.31,ls=.069,Os=.0372,ud=[0,.0085],TE=[[-.0245,.0085],[.0245,.0085]],Ho=[[-.047,.007,.0185,.0235],[.047,.007,.0185,.0235]],hg=[-.032,0,.032];async function AE(i,e){let t=Math.round(i*Os/ls),n=document.createElement("canvas");n.width=i,n.height=t;let r=n.getContext("2d",{alpha:!1}),s=lg(90211),o=i/(2*ls),a=m=>(m+ls)*o,c=m=>(Os-m)*o,l=(m,v)=>{r.fillStyle=r.strokeStyle=`rgb(${m*255|0},${v*255|0},0)`};l(0,.3),r.fillRect(0,0,i,t);for(let m=0;m<26;m++){l(0,.36+.12*s());let v=.006+s()*.024,g=.004+s()*.014;r.fillRect(a((s()-.5)*2*ls),c((s()-.5)*2*Os),v*o,g*o)}await e();let u=(m,v,g,p,y,x,b=!1,E=.34)=>{l(E,.62),r.lineWidth=Math.max(1,x*.46*o),r.lineJoin="round";for(let M=0;M<y;M++){let T=(M-(y-1)/2)*x,A=[m,v],_=[g,p];b&&(A=[v,m],_=[p,g]);let w=_[0]-A[0],R=_[1]-A[1],F=Math.abs(R),D=Math.sign(w)||1,H=Math.sign(R)||1,P=(Math.abs(w)-F)/2;if(P<0)continue;let z=-D*H*T*.4142,j=[[A[0],A[1]+T],[A[0]+D*P+z,A[1]+T],[A[0]+D*(P+F)+z,_[1]+T],[_[0],_[1]+T]];r.beginPath(),j.forEach(([q,Z],J)=>{let[ce,ae]=b?[Z,q]:[q,Z];J?r.lineTo(a(ce),c(ae)):r.moveTo(a(ce),c(ae))}),r.stroke();for(let[q,Z]of[j[0],j[3]]){let[J,ce]=b?[Z,q]:[q,Z];l(.95,.5),r.beginPath(),r.arc(a(J),c(ce),Math.max(1.2,x*.42*o),0,ki),r.fill(),l(E,.62)}}},h=Ji/2;for(let m of[-1,1])u(m*(h-.001),.0125,m*.056,.0215,16,36e-5),u(m*(h-.001),.003,m*.06,-.0065,18,36e-5),u(m*(h-.001),.0085,m*.0185,.0085,26,4e-4),u(m*.004,ud[1]-h,m*.029,-.0135,14,36e-5,!1),u(m*.018,.018,m*.033,.0305,12,36e-5),u(-.005,m*.0075,-.013,m*.031,11,36e-5,!0),u(m*.034,-.0225,m*.056,-.0135,10,36e-5),u(m*.009,-.0235,m*.024,-.0225,9,36e-5),u(m*.046,-.006,m*.062,-.002,9,36e-5),await e();u(.0205,.006,.03,0,13,36e-5,!0),u(-.005,.0045,-.017,.001,13,36e-5,!0);for(let m=0;m<i*.42;m++){let v=(s()-.5)*2*ls,g=(s()-.5)*2*Os,p=1e-4+s()*12e-5;l(.75,.5),r.beginPath(),r.arc(a(v),c(g),Math.max(.9,p*o),0,ki),r.fill(),l(0,.2),r.beginPath(),r.arc(a(v),c(g),Math.max(.4,p*.45*o),0,ki),r.fill()}await e();let f=(m,v,g,p,y,x,b=.6)=>{l(1,.5);for(let E=0;E<x;E++)for(let M=0;M<y;M++)r.fillRect(a(m+(M+(1-b)/2)*g/y),c(v-(E+(1-b)/2)*p/x),Math.max(1,g/y*b*o),Math.max(1,p/x*b*o))};for(let m of[-1,1])f(m*.015-.004,.0335,.008,.0016,14,1),f(m*.061-.0012,.001,.0024,.01,1,12),f(m*.047-.0035,-.0115,.007,.003,8,3),f(m*.0165-.003,-.0065,.006,.004,6,4);r.lineWidth=9e-4*o,l(1,.5);for(let[m,v,g,p]of Ho)r.strokeRect(a(m-g/2-4e-4),c(v+p/2+4e-4),(g+8e-4)*o,(p+8e-4)*o);for(let m of hg)r.beginPath(),r.arc(a(m),c(-.0168),.0074*o,Math.PI,ki),r.arc(a(m),c(-.0276),.0074*o,0,Math.PI),r.closePath(),r.stroke();let d=new Dn(n);return d.anisotropy=8,d}function RE(){let i=Fa(),{lathe:e,slab:t,pull:n,ribbon:r}=i,s=lg(5113),o=(u,h,f,d,m,v,g=3e-4,p=12e-5,y=3)=>t(f,d,g,[...Zi(0,m-p),...lr(p,m)],v,u,-h,y),a=[];for(let u=0;u<120;u++){let h=u/120*ki,f=Math.cos(h),d=Math.sin(h),m=2/2.7,v=Math.sign(f)*Math.abs(f)**m*ls,g=Math.sign(d)*Math.abs(d)**m*Os,p=Math.sign(f)*Math.abs(f)**(2-m)/ls,y=Math.sign(d)*Math.abs(d)**(2-m)/Os,x=Math.hypot(p,y)||1;a.push([v,g,p/x,y/x])}n(a,[...Zi(-.0012,-1e-4),[1e-4,0,.6,.8]],0);for(let[u,h]of TE)o(u,h,.0125,.015,.0011,1,2e-4);for(let[u,h,f,d]of Ho)o(u,h,f,d,.0022,2,.0012,5e-4,6);for(let[u,h,f,d]of[[-.033,.0275,.013,.0075],[.033,.0275,.013,.0075],[-.047,-.013,.0095,.007],[.047,-.013,.0095,.007],[0,.03,.01,.0055],[-.016,-.013,.006,.006],[.016,-.013,.006,.006]])o(u,h,f,d,9e-4,1,2e-4);for(let u=0;u<6;u++)o(-.01+u*.004,-.0083,.0031,.0031,.0017,6,5e-4,3e-4);for(let u of[-1,1]){o(u*.015,.0333,.011,.003,.0012,6,4e-4);for(let f=0;f<16;f++)for(let d of[.0327,.0339])o(u*.015-.0046+f*613e-6,d,3e-4,7e-4,.00145,3,5e-5,5e-5,1);o(u*.06,-.004,.0036,.012,.0013,6,4e-4);let h=[];for(let f=0;f<=14;f++){let d=f/14*ci*1.15;h.push([u*(.0605+Math.sin(d)*.0085),.002-(1-Math.cos(d))*.0085])}h.push([u*.0705,-.023]),r([[u*.0585,.002],...h],-.001+2e-4,.0088,8)}for(let u of hg){t(.014,.0248,.007,[...Zi(0,.0026),...lr(6e-4,.0032)],6,u,.0222,10);for(let h of[-.0165,-.0279])e([...Da([.0052,.003],[.0052,.006]),...Oo(.0047,.006,5e-4,0,ci,4),...Da([.0047,.0065],[.0036,.0065]),...Da([.0036,.0065],[.0032,.0056])],2,u,-h,40),e(Oo(0,.0056-.006,.0068,.49*Math.PI,Math.PI/2,1).concat(Da([.0034,.0057],[0,.0062])),5,u,-h,32)}let c=(u,h,f,d=.001,m=55e-5)=>{let v=d*.24,g=d-2*v,p=m*.95,y=(x,b,E,M)=>o(u+(f?0:x),h+(f?x:0),f?m:b,f?b:m,M,E,6e-5,5e-5,1);y(-(g+v)/2,v,7,p),y((g+v)/2,v,7,p),y(0,g,4,p*.94)};for(let[u,h,f,d]of[[-.036,.019,4,2],[.033,.019,4,2],[-.0225,-.005,5,2],[.018,-.005,5,2],[-.0345,.001,2,6],[.033,.001,2,6],[-.057,.0215,3,3],[.054,.0215,3,3],[-.0185,-.0275,3,5],[.014,-.0275,3,5],[-.048,-.023,5,3],[.043,-.023,5,3],[-.0075,.0255,7,1],[-.027,-.011,4,2],[.022,-.011,4,2]])for(let m=0;m<d;m++)for(let v=0;v<f;v++)s()>.14&&c(u+v*.0016,h-m*.0012,s()>.86);let l=i.done();return l.rotateX(ci),l}var fg=`
vec3 camera(vec3 p, vec3 v, vec2 q) {
  float d = length(q); vec3 m = normalize(vec3(q * 0.62, 1.0)), k = normalize(vec3(-q * 0.80, 1.0));
  vec3 c = mirrored(p, reflect(-v, m), vec2(0.05)) * vec3(0.17, 0.10, 0.24) + mirrored(p, reflect(-v, k), vec2(0.12)) * vec3(0.030, 0.055, 0.040);
  c *= smoothstep(1.02, 0.90, d); c += vec3(0.010, 0.008, 0.014) * smoothstep(0.35, 0.95, d);
  return c * (1.0 - 0.75 * smoothstep(0.50, 0.46, d) * smoothstep(0.38, 0.42, d));
}`,CE="attribute float aKind; varying vec3 vP, vN, vL; varying float vKind; void main() { vL = position; vKind = aKind; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",PE=`
${Lr}
${fg}
uniform sampler2D tBoard; uniform float uLit; varying vec3 vP, vN, vL; varying float vKind;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 r = reflect(-v, n), c, matt = vec3(0.0); int kind = int(vKind + 0.5);
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i]; matt += room(n) * 2.0;
  float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0), low = smoothstep(0.0, 0.0012, vL.z), up = step(0.7, n.z);
  if (kind == 0) {
    // lacquer over copper; where the lacquer is left out, gold
    vec3 t = texture2D(tBoard, vec2(vL.x / ${(2*ls).toFixed(4)} + 0.5, vL.y / ${(2*Os).toFixed(4)} + 0.5)).rgb; float bare = smoothstep(0.55, 0.85, t.r) * up;
    c = matt * mix(vec3(0.026, 0.030, 0.033) * (0.3 + 1.6 * t.g), vec3(0.44, 0.25, 0.090), smoothstep(0.1, 0.4, t.r) * 0.62) + mirrored(vP, r, vec2(0.10)) * F * 0.7;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.75 + matt * vec3(0.34, 0.20, 0.07), bare);
  } else if (kind == 1) c = matt * vec3(0.022, 0.0225, 0.024) + mirrored(vP, r, vec2(0.34)) * (F * 0.7 + 0.012);
  else if (kind == 2) {
    // (the shields: drawn from sheet, with a step near the edge and a few rows of holes)
    vec2 q = vec2(abs(vL.x) - ${Ho[1][0].toFixed(4)}, vL.y - ${Ho[1][1].toFixed(4)}), g = abs(q) - vec2(${(Ho[1][2]/2).toFixed(5)}, ${(Ho[1][3]/2).toFixed(5)}), h = q / 0.0029; float e = max(g.x, g.y), px = fwidth(e), tin = step(e, 0.0) * step(0.0018, vL.z) * up, hole = 0.0;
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
}`,hd=`float clears(float s) { return smoothstep(0.0, ${ug.toFixed(3)}, s); }`,IE=`
${Lr}
${fg}
uniform float uScan, uBoxes; uniform vec3 uScanAx; varying vec3 vP, vN, vL, vE;
${hd}
void main() {
  float s = dot(vP, uScanAx) - uScan; if (s <= 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN), r = reflect(-v, n); float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec2 q = vL.xy - vE.xy / vE.z * 0.0022; q.y = abs(q.y) - 0.0057; q /= 0.0044; float d = length(q);
  vec3 c = vec3(0.0025) + uBoxes * (d < 0.80 ? camera(vP, v, q / 0.80) * 1.3
    : (mirrored(vP, reflect(-v, normalize(vec3(q / d * (d < 0.92 ? -0.5 : 0.45), 1.0))), vec2(0.35)) * 0.045 + 0.004) * smoothstep(1.03, 0.99, d));
  c += mirrored(vP, r, vec2(0.015 + min(0.6, length(fwidth(n))))) * F * 1.4 * uBoxes;
  gl_FragColor = vec4(c, clears(s));
}`,LE=`
${Lr}
uniform float uScan, uClear; uniform vec3 uScanAx; varying vec3 vP, vN;
${hd}
void main() {
  float k = 1.0 - clears(dot(vP, uScanAx) - uScan); if (k <= 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float e = 1.0 - max(0.0, dot(n, v)), F = 0.035 + 0.965 * e * e * e * e * e;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.10)) * F * 0.55 + vec3(0.92, 0.95, 1.0) * 0.085 * e * e * e;
  gl_FragColor = vec4(c * uClear * k, 1.0);
}`;async function dg({quest:i,renderer:e,pause:t,coarse:n,studio:r,chip:s}){let o=new xt,a={uScan:{value:-1},uScanAx:{value:Bo(1,.16,.06).normalize()},uClear:{value:1},uBoxes:{value:0},uLit:{value:1}},c=ko(i);await t();let l=await new Promise((Y,te)=>new cr().parse(c,"",le=>Y(le.scene),te));await t(),l.updateMatrixWorld(!0);let u=[];l.traverse(Y=>{Y.isMesh&&u.push(Y)});let h=new fn().setFromObject(l),f=h.getCenter(Bo(0,0,0)),d=Bo(0,0,0);l.position.sub(f),l.updateMatrixWorld(!0),h.translate(f.clone().negate());let m=h.getSize(Bo(0,0,0)),v=-1e9,g=new fn,p=(Y,te)=>{for(let le of u){let Ce=le.geometry.attributes.position;for(let Ne=0;Ne<Ce.count;Ne+=Y)te(d.fromBufferAttribute(Ce,Ne).applyMatrix4(le.matrixWorld))}};p(7,Y=>{v=Math.max(v,Y.z)}),p(3,Y=>{Y.z>v-.03&&Y.y<.012&&Math.abs(Y.x)<.0835&&g.expandByPoint(Y)});let y=g.getCenter(Bo(0,0,0));await t();let x=new bt({uniforms:{...r.U,...a},vertexShader:"varying vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:LE,transparent:!0,depthWrite:!1,blending:yn,side:n?qn:Lt}),b=new xt;for(let Y of u){let te=new He(Y.geometry,x);Y.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.renderOrder=5,b.add(te)}o.add(b),await t(!0);let E=await il(e,new as,.04);await t();let M=new Set;for(let Y of u){let te=Y.material;M.has(te)||(M.add(te),te.transparent=!0,te.envMap=E,te.envMapIntensity=0,te.roughness!==void 0&&(te.roughness=Math.max(te.roughness,.42)),te.onBeforeCompile=le=>{Object.assign(le.uniforms,r.U,a),le.vertexShader=le.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),le.fragmentShader=le.fragmentShader.replace("void main() {",`${Lr}
        uniform float uScan, uBoxes; uniform vec3 uScanAx; varying vec3 vScW;
        ${hd}
        void main() {
          float scS = dot(vScW, uScanAx) - uScan; if (scS <= 0.0) discard;`).replace("#include <opaque_fragment>",`vec3 scN = inverseTransformDirection(normal, viewMatrix), scV = normalize(cameraPosition - vScW), scF = material.specularColor + (1.0 - material.specularColor) * pow(1.0 - max(0.0, dot(scN, scV)), 5.0) * 0.6;
          // the studio's three soft boxes, as they fall on it and as it mirrors them
          vec3 scL = mirrored(vScW, reflect(-scV, scN), vec2(material.roughness * material.roughness * 0.9 + 0.04)) * scF;
          for (int i = 0; i < 3; i++) scL += material.diffuseColor * lE[i] * falls(i, vScW, scN);
          outgoingLight += scL * uBoxes;
          diffuseColor.a = clears(scS);
          #include <opaque_fragment>`)},te.customProgramCacheKey=()=>"now-headset")}o.add(l);let T=new Ft({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});T.onBeforeCompile=Y=>{Object.assign(Y.uniforms,a),Y.vertexShader=Y.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Y.fragmentShader=Y.fragmentShader.replace("void main() {",`uniform float uScan; uniform vec3 uScanAx; varying vec3 vScW;
void main() {
  if (dot(vScW, uScanAx) - uScan <= 0.0) discard;`)};let A=new xt;o.add(A);for(let Y of u){Y.renderOrder=2;let te=new He(Y.geometry,T);Y.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.renderOrder=1,A.add(te)}let _=Fa();_.slab(.0139,.0287,.00694,[...Zi(-.001,2e-4),...lr(3e-4,5e-4)],0,0,0,18);let w=_.done();w.rotateX(ci);let R=new bt({uniforms:{...r.U,...a},fragmentShader:IE,transparent:!0,vertexShader:"varying vec3 vP, vN, vL, vE; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; vE = transpose(mat3(modelMatrix)) * (cameraPosition - vP); gl_Position = projectionMatrix * viewMatrix * w; }"}),F=new xt;o.add(F);for(let[Y,te,le]of EE){let Ce=new He(w,R);Ce.position.set(y.x+Y,y.y+ME,te),Ce.rotation.set(SE,le,0,"YXZ"),Ce.renderOrder=3,F.add(Ce)}let D=new xt,H=[];o.add(D),((Y,te)=>{H.push([Y,te]),D.add(Y)})(new or(15330802,1710099,1),.035);let z=new xt;z.position.set(y.x,y.y,v-.0225),o.add(z);let j=await AE(n?2048:3072,t);await t();let q=new bt({uniforms:{...r.U,tBoard:{value:j},uLit:a.uLit},vertexShader:CE,fragmentShader:PE,side:Lt}),Z=new He(RE(),q);Z.frustumCulled=!1,z.add(Z);let J=Bo(y.x+ud[0],y.y+ud[1],z.position.z+.0018);s.mesh.position.copy(J),o.add(s.mesh),await t();let ce=-m.x*.62-ug,ae=m.x*.62;function _e(Y,te,le,Ce,Ne=1){a.uScan.value=Y<=0?-1:ce+(ae-ce)*Y,a.uClear.value=te,a.uBoxes.value=1,a.uLit.value=le,s.U.uLit.value=Ce,s.U.uFrame.value=Ne,l.visible=F.visible=Y<1,A.visible=Y>0&&Y<1,b.visible=Y>0&&te>.002,z.visible=Y>0&&le>.002,s.mesh.visible=Y>0;for(let[Te,Je]of H)Te.intensity=Je;for(let Te of M)Te.envMapIntensity=.12,Te.depthWrite=!A.visible}function W(){l.visible=F.visible=A.visible=b.visible=z.visible=s.mesh.visible=!0}return{group:o,update:_e,showAll:W,U:a,SOCW:J,q3:l,panes:F}}function fd(i,e){let t=i.length,n=[],r=[],s=new Array(t).fill(0);for(let o=0;o<t-1;o++)n[o]=i[o+1]-i[o],r[o]=(e[o+1]-e[o])/n[o];for(let o=1;o<t-1;o++)if(r[o-1]*r[o]>0){let a=2*n[o]+n[o-1],c=n[o]+2*n[o-1];s[o]=(a+c)/(a/r[o-1]+c/r[o])}return o=>{if(o<=i[0])return e[0];if(o>=i[t-1])return e[t-1];let a=0;for(;o>i[a+1];)a++;let c=(o-i[a])/n[a],l=c*c,u=l*c;return(2*u-3*l+1)*e[a]+(u-2*l+c)*n[a]*s[a]+(-2*u+3*l)*e[a+1]+(u-l)*n[a]*s[a+1]}}var Kn=(i,e,t)=>new L(i,e,t),us=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),mg=(i,e,t)=>us((i-e)/(t-e)),gd=i=>i*i*(3-2*i),Qi=(i,e,t)=>i+(e-i)*t,Oi=(i,e,t)=>gd(mg(i,e,t)),mn=[.0366,-.0386],$n=.0745,dd=.112,hs=.075,gg=.034,DE=.01826,Vo=-.125,pg=.35,vg=.62,pd=[25.88,.051,.285,-.733,-.715,.22,.345,-.046,-.491,-.013,.061],md=.02588,FE=.9,NE=(i,e)=>{let t=e>0?i:Math.PI-i,n=pd[0];for(let r=1;r<6;r++)n+=pd[2*r-1]*Math.cos(r*t)+pd[2*r]*Math.sin(r*t);return n/1e3};function UE(i,e,t){let n=new Map,r=new Uint32Array(i.count),s=[],o=[];for(let c=0;c<i.count;c++){let l=i.getX(c),u=i.getY(c),h=i.getZ(c),f=`${Math.round(l/t)},${Math.round(u/t)},${Math.round(h/t)}`,d=n.get(f);d===void 0&&(d=s.length/3,n.set(f,d),s.push(l,u,h)),r[c]=d}let a=new Set;for(let c=0;c<e.count;c+=3){let l=r[e.getX(c)],u=r[e.getX(c+1)],h=r[e.getX(c+2)];if(l===u||u===h||l===h)continue;let f=[l,u,h].sort((d,m)=>d-m).join();a.has(f)||(a.add(f),o.push(l,u,h))}return[s,o]}var Na=`
${Lr}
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
}`,zE="uniform mat4 uOwn; centroid varying vec3 vP, vN, vL; centroid varying vec2 vUv2; void main() { vUv2 = uv; vL = (uOwn * vec4(position, 1.0)).xyz; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",kE=`
${Na}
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
}`,OE="attribute float aKind; attribute vec2 aOff; varying vec3 vP, vN; varying vec2 vO; varying float vK; void main() { vK = aKind; vO = aOff; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",BE=`
${Na}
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
}`,HE="attribute vec3 aAt; attribute float aSide; varying vec3 vP, vL, vN, vAt; varying float vSide; void main() { vL = position; vAt = aAt; vSide = aSide; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",VE=`
${Na}
uniform sampler2D tPicture; uniform vec3 uCam; uniform vec2 uMid; uniform float uLive, uSoft, uNear, uBend, uRim, uZoom; varying vec3 vP, vL, vN, vAt; varying float vSide;
void main() {
  vec3 d = normalize(vL - uCam), v = normalize(cameraPosition - vP), n = normalize(vN);
  float rim = 1.0 - smoothstep(1.0 - uSoft, 1.0, vAt.z), aside = smoothstep(0.50, 0.90, d.z);
  vec2 hit = vL.xy + d.xy * (${($n+hs).toFixed(4)} - vL.z) / max(0.08, d.z) - vec2(vSide * ${mn[0]}, ${mn[1]});
  // (in each lens the picture goes along with whoever looks, so that it always stands whole in its middle; and the lens makes it larger)
  vec3 to = vec3(vSide * ${mn[0]}, ${mn[1]}, ${$n}) - uCam; hit -= to.xy * ${hs.toFixed(4)} / max(0.02, to.z) * (vSide < 0.0 ? uMid.x : uMid.y);
  vec2 q = vec2(-hit.x, hit.y) / ${gg.toFixed(4)} / mix(1.0, uZoom, uBend); q *= 1.0 + uBend * 0.05 * dot(q, q);
  vec3 c = vec3(0.0); float a = 1.0;
  if (uLive > 0.5 && vSide < 0.0) a = 1.0 - rim * aside;
  else {
    vec2 out_ = smoothstep(vec2(1.0), vec2(0.90), abs(q)); float k = uBend * 0.010 * dot(q, q);
    c = vec3(texture2D(tPicture, q * (0.5 - k) + 0.5).r, texture2D(tPicture, q * 0.5 + 0.5).g, texture2D(tPicture, q * (0.5 + k) + 0.5).b);
    c *= rim * aside * out_.x * out_.y * (1.0 + 0.30 * uBend);
  }
  // the coats on it mirror the lights a little violet; and along its upper edge lies a soft bow of light, as on any curved glass
  float F = 0.03 + 0.97 * pow(1.0 - max(0.0, dot(n, v)), 5.0); vec3 r = reflect(-v, n);
  c += (mirrored(vP, r, vec2(0.03)) * vec3(0.92, 0.82, 1.05) * F * 0.05) * uNear;
  float k = vAt.z / 1.03, bow = smoothstep(0.76, 0.90, k) * smoothstep(0.985, 0.94, k) * smoothstep(0.62, 0.98, dot(normalize(vAt.xy + 1e-6), vec2(0.66, 0.75)));
  c += vec3(0.78, 0.88, 1.0) * 0.050 * bow * uRim * aside;
  c += vec3(0.006, 0.0055, 0.008) * uNear * (1.0 - aside);
  gl_FragColor = vec4(c, a);
}`,GE=`
attribute vec4 aRay; attribute vec3 aAdd; uniform float uTable, uCount; varying vec3 vAdd;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float h = p.y - uTable, w = 1.0; vec2 at = p.xz; vAdd = aAdd; vec4 ray = aRay;
  if (ray.w > 1.5) ray = vec4((modelMatrix * vec4(ray.xyz, 1.0)).xyz, 1.0);
  if (ray.w > 0.5) { float H = ray.y - uTable; w = H - h; at = ray.xz * w + (p.xz - ray.xz) * H; }
  else at -= ray.xz * h / ray.y;
  gl_Position = vec4(at / ${vg.toFixed(3)}, (0.9 - 1.8 * (float(gl_InstanceID) + 0.5) / uCount) * w, w);
}`,WE="varying vec3 vAdd; void main() { gl_FragColor = vec4(vAdd, 1.0); }",qE=`
${Na}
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
}`,XE=`
${Na}
varying vec3 vD; void main() { gl_FragColor = vec4(around(normalize(vD)), 1.0); }`;function jE(i=256){let e=new Uint8Array(i*i*4),t=(a,c)=>{let l=c,u=new Float32Array(a*a);for(let h=0;h<u.length;h++)l=l*16807%2147483647,u[h]=l/2147483647;return u},n=[[4,5],[8,7],[16,11],[32,13],[64,17],[128,19]].map(([a,c])=>[a,t(a,c*7919),t(a,c*104729)]),r=(a,c,l,u)=>{let h=l/i*c,f=u/i*c,d=Math.floor(h),m=Math.floor(f),v=gd(h-d),g=gd(f-m),p=(d+1)%c,y=(m+1)%c;return Qi(Qi(a[m*c+d],a[m*c+p],v),Qi(a[y*c+d],a[y*c+p],v),g)},s=(a,c,l,u)=>{let h=0,f=0;return n.forEach((d,m)=>{l[m]&&(h+=r(d[u],d[0],a,c)*l[m],f+=l[m])}),us((h/f-.5)*1.7+.5)*255};for(let a=0;a<i;a++)for(let c=0;c<i;c++){let l=(a*i+c)*4;e[l]=s(c,a,[1,.6,.35,.15,0,0],1),e[l+1]=s(c,a,[0,.4,.7,1,.8,.5],1),e[l+2]=s(c,a,[0,0,.3,.6,1,1],2),e[l+3]=s(c,a,[0,0,0,.5,1,.8],1)}let o=new rr(e,i,i);return o.wrapS=o.wrapT=Xn,o.magFilter=gn,o.minFilter=hn,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}async function xg({xr:i,renderer:e,pause:t,coarse:n,studio:r,through:s}){let o=new rn,a=new Wt(34,1,.004,12),c=new xt;o.add(c),c.matrixAutoUpdate=!1;let l={...r.U,uEyeA:{value:Kn(0,0,0)},uEyeB:{value:Kn(0,0,0)},uEyeN:{value:Kn(0,0,-1)},uGlow:{value:Kn(0,0,0)},uWarm:{value:Kn(.55,.05,-.83).normalize()},uRoomLit:{value:1},uTable:{value:Vo},uNear:{value:0},uCup:{value:0},uRim:{value:0},uKeyM:{value:new dt},uKeyV:{value:new dt}},u=null;i.q3.traverse(X=>{X.isMesh&&(u=X)});let h=u.material,f=u.geometry,d=new dt().copy(u.matrixWorld),m=(X,pe)=>(X.matrixAutoUpdate=!1,X.matrix.copy(pe),X.frustumCulled=!1,c.add(X),X),v=n?768:1024,g=new Ms(v,v,ir);g.compareFunction=Zc,g.minFilter=g.magFilter=gn;let p=new Kt(v,v,{depthTexture:g,generateMipmaps:!1}),y=new bt({uniforms:{...l,tMap:{value:h.map},tOrm:{value:h.roughnessMap},tNor:{value:h.normalMap},uNor:{value:h.normalScale},uOwn:{value:d},uUp:{value:1},uCup:l.uCup,tKey:{value:g}},vertexShader:zE,fragmentShader:kE,side:Lt,defines:{EX:mn[0].toFixed(5),EY:`(${mn[1].toFixed(5)})`,LZ:$n.toFixed(5)}});m(new He(f,y),d);let x=i.panes.children[0].material,b=new bt({uniforms:{...x.uniforms,uScan:{value:-9},uBoxes:{value:1}},vertexShader:x.vertexShader,fragmentShader:x.fragmentShader,defines:x.defines,side:x.side});for(let X of i.panes.children)X.updateMatrixWorld(!0),m(new He(X.geometry,b),X.matrixWorld);await t();let E=96,M=new dt,T=new Mt,A=new Mt;{let X=[[1.125,.0052,-.8,.6],[.985,4e-4,-.8,.6],...Oo(.95,4e-4,.015,0,ci,4).map(([Xe,Qe,qe,it])=>[Xe,4e-4+(Qe-4e-4)*.05,qe,it]),...Oo(.925,4e-4,.015,ci,Math.PI,4).map(([Xe,Qe,qe,it])=>[Xe,4e-4+(Qe-4e-4)*.05,qe,it]),[.91,4e-4,-.55,.83],[.85,-.0018,-.55,.83]],pe=[],ne=[],Fe=[],Me=[],Se=[];for(let Xe of[-1,1]){let Qe=pe.length/3;X.forEach(([qe,it,Oe,ie],S)=>{for(let O=0;O<=E;O++){let U=O/E*ki,V=Qi(NE(U,Xe),md,us((1.125-qe)/.14))*qe,B=Math.cos(U)*V,se=Math.sin(U)*V;pe.push(Xe*mn[0]+B,mn[1]+se,$n+4e-4-it+dd*se),ne.push(Math.cos(U)*Oe,Math.sin(U)*Oe,-ie),Fe.push(S>X.length-2?1:S>X.length-3?.3:0),Me.push(B,se)}});for(let qe=0;qe<X.length-1;qe++)for(let it=0;it<E;it++){let Oe=Qe+qe*(E+1)+it,ie=Oe+E+1;Se.push(Oe,ie,Oe+1,Oe+1,ie,ie+1)}}T.setAttribute("position",new gt(pe,3)),T.setAttribute("normal",new gt(ne,3)),T.setAttribute("aKind",new gt(Fe,1)),T.setAttribute("aOff",new gt(Me,2)),T.setIndex(Se)}{let X=[],pe=[],ne=[],Fe=[],Me=[];for(let Xe of[-1,1]){let Qe=X.length/3;for(let qe=0;qe<=10;qe++)for(let it=0;it<=E;it++){let Oe=qe/10,ie=it/E*ki,S=md*FE*Oe,O=Math.cos(ie)*S,U=Math.sin(ie)*S,V=Kn(O/.026,U/.026-dd,-1).normalize();X.push(Xe*mn[0]+O,mn[1]+U,$n-3e-4+dd*U+.003*Oe*Oe),pe.push(V.x,V.y,V.z),ne.push(O,U,Oe*1.03),Fe.push(Xe)}for(let qe=0;qe<10;qe++)for(let it=0;it<E;it++){let Oe=Qe+qe*(E+1)+it,ie=Oe+E+1;Me.push(Oe,Oe+1,ie,Oe+1,ie+1,ie)}}A.setAttribute("position",new gt(X,3)),A.setAttribute("normal",new gt(pe,3)),A.setAttribute("aAt",new gt(ne,3)),A.setAttribute("aSide",new gt(Fe,1)),A.setIndex(Me)}let _=new Kt(n?704:896,n?704:896,{type:vn,depthBuffer:!1,generateMipmaps:!0,minFilter:hn});_.texture.anisotropy=4,m(new He(T,new bt({uniforms:l,defines:{ROUND_:md.toFixed(5)},vertexShader:OE,fragmentShader:BE,side:Lt})),M);let w={...l,tPicture:{value:_.texture},uCam:{value:Kn(0,0,0)},uLive:{value:0},uSoft:{value:.2},uBend:{value:0},uMid:{value:new xe(0,.94)},uZoom:{value:1}};m(new He(A,new bt({uniforms:w,vertexShader:HE,fragmentShader:VE,side:Lt,transparent:!0,depthWrite:!1,blending:Yi,blendSrc:ii,blendDst:pi})),M);let R=new Mt;R.setAttribute("position",A.attributes.position),R.setIndex([...A.index.array.slice(0,A.index.count/2)]);let F=m(new He(R,new Ft({colorWrite:!1,side:Lt})),new dt().makeTranslation(0,0,2e-4));F.renderOrder=-10,await t();let D=f.attributes.position,H=Kn(0,0,0),P=-.3633,z=[];{let X=new Float32Array(D.count),pe=new Float32Array(D.count);for(let ne=0;ne<D.count;ne++)H.fromBufferAttribute(D,ne).applyMatrix4(d),X[ne]=H.y,pe[ne]=H.z;for(let ne=0;ne<=12;ne++){let Fe=P*ne/12,Me=Math.cos(Fe),Se=Math.sin(Fe),Xe=9;for(let Qe=0;Qe<X.length;Qe++){let qe=Me*X[Qe]-Se*pe[Qe];qe<Xe&&(Xe=qe)}z.push(Xe)}}await t();let j=X=>{let pe=us(X)*12,ne=Math.min(11,Math.floor(pe));return Qi(z[ne],z[ne+1],pe-ne)},[q,Z]=UE(D,f.index,.0042/d.getMaxScaleOnAxis()),J=new Kt(n?512:768,n?512:768,{type:vn}),ce={uTable:l.uTable,uCount:{value:1}},ae=new Wc;ae.setAttribute("position",new gt(q,3)),ae.setIndex(Z);let _e=X=>[(.5+X*.7548776662)%1,(.5+X*.569840291)%1],W=n?[24,32,8]:[32,48,16],Y=W[0]+W[1]+W[2],te=new sr(new Float32Array(Y*4),4),le=new sr(new Float32Array(Y*3),3);ae.setAttribute("aRay",te),ae.setAttribute("aAdd",le),ae.instanceCount=ce.uCount.value=Y;let Ce=new dt().copy(d).invert();for(let X=0;X<Y;X++){let pe=X<W[0]?0:X<W[0]+W[1]?1:2,[ne,Fe]=_e(X);if(pe===1){let Me=Math.sqrt(ne)*.985,Se=Fe*ki;te.setXYZW(X,Math.cos(Se)*Me,Math.sqrt(1-Me*Me),Math.sin(Se)*Me,0)}if(pe===2){let Me=Math.sqrt(ne)*.018,Se=Fe*ki;H.set((X%2?1:-1)*mn[0]+Math.cos(Se)*Me,mn[1]+Math.sin(Se)*Me,$n-.004).applyMatrix4(Ce),te.setXYZW(X,H.x,H.y,H.z,2)}le.setXYZ(X,pe===0?1/W[0]:0,pe===1?1/W[1]:0,pe===2?1/W[2]:0)}let Ne=new He(ae,new bt({uniforms:ce,vertexShader:GE,fragmentShader:WE,side:Lt,blending:Yi,blendSrc:ii,blendDst:ii,depthFunc:ca}));Ne.frustumCulled=!1,Ne.matrixAutoUpdate=!1;let Te=new rn;Te.add(Ne),await t();let Je=new Kt(512,512,{type:vn,generateMipmaps:!0,minFilter:hn,depthTexture:new Ms(512,512,ir)}),Q=new Wt,fe=new Kt(128,128,{type:vn,depthBuffer:!1,generateMipmaps:!0,minFilter:hn}),N=new dt,We=new rn,ye=new He(new Rt(2,2),new bt({uniforms:{tFar:{value:Je.depthTexture},uMirrorI:{value:N},uTable:l.uTable},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform highp sampler2D tFar; uniform mat4 uMirrorI; uniform float uTable; varying vec2 vUv; void main() { vec2 s = vec2(0.0);
      for (int i = 0; i < 16; i++) { vec2 u = vUv + (vec2(i % 4, i / 4) - 1.5) / 512.0; float z = texture2D(tFar, u).r; if (z < 1.0) { vec4 q = uMirrorI * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); s += vec2(max(0.0, q.y / q.w - uTable), 1.0); } }
      gl_FragColor = vec4(s / 16.0, 0.0, 1.0); }`}));ye.frustumCulled=!1,We.add(ye);let Ue={...l,tNoise:{value:jE()},tMirror:{value:Je.texture},tLaid:{value:J.texture},uMirrorM:{value:new dt},tHigh:{value:fe.texture},uMirrorPx:{value:new xe(1/512,1/512)},uMirrorS:{value:new xe(1,1)},uFocus:{value:Kn(1,0,0)},uCoc:{value:5}},he=new He(new Rt(8,8),new bt({uniforms:Ue,vertexShader:"varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:qE}));he.rotation.x=-ci,he.position.y=Vo,he.renderOrder=4,o.add(he);let tt=new He(new Rt(2,2),new bt({uniforms:{...l,uInv:{value:new dt}},depthWrite:!1,vertexShader:"uniform mat4 uInv; varying vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vD = a.xyz / a.w - cameraPosition; gl_Position = vec4(position.xy, 0.99999, 1.0); }",fragmentShader:XE}));tt.renderOrder=5,tt.frustumCulled=!1,o.add(tt),await t();let Le=[Kn(.62,.36,-.62),Kn(0,-.05,0)],I=[1,.78,.54],C=new ei(-.19,.19,.19,-.19,.5,1.7);C.position.copy(Le[0]),C.lookAt(Le[1]),C.updateMatrixWorld(),l.uKeyM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(C.projectionMatrix).multiply(C.matrixWorldInverse),l.uKeyV.value.copy(C.matrixWorldInverse);let ee=new rn,re=new He(f,new Ft({colorWrite:!1,side:Lt}));re.matrixAutoUpdate=!1,re.frustumCulled=!1,ee.add(re);function ge(X,pe){let ne=mg(X,.304,pg)**2,Fe=Qi(.55,1,Oi(X,.12,.55))*ne;y.uniforms.uUp.value=Qi(.16,1,Oi(X,.375,.56))*ne,l.uRoomLit.value=ne,l.uCup.value=ut.clear*(1-Oi(X,.4,.5)),l.uRim.value=ut.clear*(1-Oi(X,.42,.52)),r.set(0,Le[0],Le[1],.4,.4,I,19*Fe),r.set(1,H.set(-.75,.7,.95),Le[1],.9,.5,[1,.94,.87],4.2*Oi(X,.3,.66)),r.set(2,H.set(-.95,.55,-1.55),Le[1],1.7,.42,[1,.8,.62],1.7*Fe),l.uFade.value=0,l.uGlow.value.set(.84,.91,1).multiplyScalar(pe)}r.set(0,Le[0],Le[1],.4,.4,I,1);for(let X=0;X<W[0];X++){let[pe,ne]=_e(X);H.copy(r.U.lC.value[0]).addScaledVector(r.U.lU.value[0],pe*2-1).addScaledVector(r.U.lV.value[0],ne*2-1),te.setXYZW(X,H.x,H.y,H.z,1)}let de=[.5,.215,-.058],ze=Kn(0,0,0),Ge=new dt,ke="",Ie=null,ve=.03,we=.146,ht=[.5,1,0,1];function nt(X){ht=X,ke=""}function Ke(X){we=X,ke=""}function Ye(X,pe){let ne=`${X}|${pe.toFixed(3)}`;if(ne===ke)return;ke=ne;let Fe=Math.tan(Fi.degToRad(X)/2),Me=Fe*pe,Se=pe<1,[Xe,Qe,qe,it]=ht;ve=.0166/Math.hypot(Fe,Me),w.uZoom.value=DE/(we*(ve+hs));let Oe=-mn[0],ie=mn[1],[S,O,U]=de,V=(Qe-Xe)*(Se?.96:.74),B=Se?(it-qe)*.9:.44,se=.8,me=0,Be=0;Pe(1),oe.multiplyMatrices(De,d);for(let rt=0;rt<4;rt++){let Et=9,Gt=-9,jt=9,pn=-9;ze.set(Math.sin(S)*Math.cos(O)*se,U+Math.sin(O)*se,Math.cos(S)*Math.cos(O)*se),Ge.lookAt(ze,G.set(0,U,0),a.up).setPosition(ze).invert().multiply(oe);for(let Ot=0;Ot<q.length;Ot+=3){H.set(q[Ot],q[Ot+1],q[Ot+2]).applyMatrix4(Ge);let ft=-H.x/H.z,Pn=-H.y/H.z;ft<Et&&(Et=ft),ft>Gt&&(Gt=ft),Pn<jt&&(jt=Pn),Pn>pn&&(pn=Pn)}se*=Math.max((Gt-Et)/(2*Me*V),(pn-jt)/(2*Fe*B)),me=(Et+Gt)/2/Me,Be=(jt+pn)/2/Fe}let Ve=Se?Math.max(.39,.107/Me):(pe>1.9?.2:.172)/Fe,st=[[0,Oe,ie,$n,Math.PI,0,ve,0],[.05,Oe,ie,$n,Math.PI,0,ve*1.16,0],[.13,Oe,ie,$n,Math.PI,0,Math.max(.066,ve*1.9),0],[.2,Oe*.86,ie,$n,Math.PI,0,Math.max(.125,ve*3),0],[.27,Oe*.38,Se?-.02:-.024,$n-.01,Math.PI,-.02,Qi(.115,Ve,.5),0],[pg,0,Se?-.012:-.0045,$n-.04,Math.PI-.02,-.045,Ve,0],[.46,.004,-.03,0,Math.PI-.95,.1,Qi(Ve,se,.55),.1],[.58,.004,-.038,0,1.22,.17,Qi(Ve,se,.88),.55],[.72,0,U,0,S,O,se,1],[1,0,U,0,S,O,se,1]],mt=st.map(rt=>rt[0]);Ie=[1,2,3,4,5,6,7].map(rt=>s(mt,st.map(Et=>rt===6?Math.log(Et[rt]):Et[rt]))),Ie.put=[Xe+Qe-1-me,(Se?1-qe-it:-.09)-Be]}function lt(X,pe){Ye(X,pe);let ne=Math.tan(Fi.degToRad(X)/2)*(ve+hs)/gg;return[ne*pe,ne]}let ut={clear:0,live:!1,k:1,x:0,y:0,u:0},G=Kn(0,0,0),De=new dt,oe=new dt,Ae=new dt,$e=new dt,je=Kn(0,0,0),pt=!0;function Pe(X){let pe=Oi(X,.44,.71),ne=Math.pow(pe,1.25),Fe=.0397*(1-Oi(X,.4,.645));oe.makeRotationX(P*ne),De.makeTranslation(0,Vo-j(ne)+Fe,0).multiply(oe),c.matrix.copy(De),c.matrixWorldNeedsUpdate=!0}function Re(X,pe,ne,Fe=1){Ye(pe,ne),Pe(X);let Me=Ie.map(Ve=>Ve(X)),Se=Math.exp(Me[5]),Xe=Me[3],Qe=Me[4],qe=Math.tan(Fi.degToRad(pe)/2);G.set(Me[0],Me[1],Me[2]),a.fov=pe,a.aspect=ne,a.near=Math.min(.02,Se*.2),a.far=9,a.position.set(G.x+Math.sin(Xe)*Math.cos(Qe)*Se,G.y+Math.sin(Qe)*Se,G.z+Math.cos(Xe)*Math.cos(Qe)*Se),a.up.set(0,1,0),a.lookAt(G),a.updateProjectionMatrix();let it=a.projectionMatrix.elements;it[8]=-Ie.put[0]*Me[6],it[9]=-Ie.put[1]*Me[6],a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld();let Oe=$n-a.position.z;ut.live=X<.2,ut.u=X,ut.k=(ve+hs)/(Oe+hs),ut.x=(a.position.x+mn[0])/((Oe+hs)*qe*ne),ut.y=(mn[1]-a.position.y)/((Oe+hs)*qe);let ie=.0236/(Oe*qe*ne),S=.0236/(Oe*qe),O=(a.position.x+mn[0])/(Oe*qe*ne),U=(mn[1]-a.position.y)/(Oe*qe),V=us((O-ie+1)/2),B=us((O+ie+1)/2),se=us((U-S+1)/2),me=us((U+S+1)/2);ut.box=[V,se,B-V,me-se];let Be=ne<1?.48:ne>1.9?.38:.6;return ut.clear=1-Oi(U+.025/(Oe*qe),Be,Be+(ne<1?.22:.18)),w.uLive.value=ut.live?1:0,F.visible=ut.live,w.uSoft.value=Qi(.2,.05,Oi(Oe,.05,.22)),l.uNear.value=Oi(Oe,.045,.16),w.uBend.value=Oi(X,.2,.33),w.uMid.value.x=.94*Oi(X,.2,.25),w.uCam.value.copy(a.position).applyMatrix4(Ae.copy(De).invert()),l.uEyeA.value.set(-mn[0],mn[1],$n-.002).applyMatrix4(De),l.uEyeB.value.set(mn[0],mn[1],$n-.002).applyMatrix4(De),l.uEyeN.value.set(0,0,-1).transformDirection(De),ge(X,Fe),Ue.uFocus.value.x=a.position.distanceTo($),tt.material.uniforms.uInv.value.copy(a.matrixWorld).multiply(a.projectionMatrixInverse),ut}function K(){let X=9,pe=-9,ne=9,Fe=-9,Me=oe.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse).multiply(De),Se=k;for(let ie=0;ie<8;ie++){if(Se.set(ie&1?.1:-.1,ie&2?.088:-.087,ie&4?.13:-.134,1).applyMatrix4(Me),Se.w<.03){X=ne=-1,pe=Fe=1;break}X=Math.min(X,Se.x/Se.w),pe=Math.max(pe,Se.x/Se.w),ne=Math.min(ne,Se.y/Se.w),Fe=Math.max(Fe,Se.y/Se.w)}X=Math.max(-1.3,X-.03),pe=Math.min(1.3,pe+.03),ne=Math.max(-1.3,ne-.03),Fe=Math.min(1.3,Fe+.03);let Xe=2/Math.max(.1,pe-X),Qe=2/Math.max(.1,Fe-ne),qe=-(X+pe)/2*Xe,it=-(ne+Fe)/2*Qe,Oe=Q.projectionMatrix.elements;Ue.uMirrorS.value.set(Xe*Oe[0]*.5,Qe*Oe[5]*.5);for(let ie=0;ie<16;ie+=4)Oe[ie]=Oe[ie]*Xe+Oe[ie+3]*qe,Oe[ie+1]=Oe[ie+1]*Qe+Oe[ie+3]*it;Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}let k=new yt,$=Kn(0,Vo+.05,0);function ue(){if(e.setClearColor(0,0),(pt||!$e.equals(De))&&(pt=!1,$e.copy(De),Ne.matrix.multiplyMatrices(De,d),re.matrix.copy(Ne.matrix),e.setRenderTarget(J),e.render(Te,a),e.setRenderTarget(p),e.render(ee,C)),ut.live)return;Q.position.set(a.position.x,2*Vo-a.position.y,a.position.z),Q.up.set(0,-1,0),Q.lookAt(G.x,2*Vo-G.y,G.z),Q.near=a.near,Q.far=a.far,Q.projectionMatrix.copy(a.projectionMatrix),Q.projectionMatrix.elements[8]*=-1,Q.projectionMatrix.elements[9]*=-1,Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.updateMatrixWorld(),K(),Ue.uMirrorM.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),N.copy(Ue.uMirrorM.value).invert();let X=F.visible,pe=w.uLive.value;je.copy(w.uCam.value),he.visible=tt.visible=F.visible=!1,w.uLive.value=0,w.uCam.value.copy(Q.position).applyMatrix4(Ae),e.setRenderTarget(Je),e.render(o,Q),e.setRenderTarget(fe),e.render(We,Q),he.visible=tt.visible=!0,F.visible=X,w.uLive.value=pe,w.uCam.value.copy(je)}function be(){pt=!0;for(let X of[_,p,J,Je,fe])X.dispose()}return{scene:o,camera:a,share:lt,place:nt,shows:Ke,letGo:be,update:Re,light:ge,before:ue,picture:_,scenes:[o,Te,ee,We]}}var Tl=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vd=(i,e,t)=>Tl((i-e)/(t-e)),YE=i=>i*i*(3-2*i),Fn=(i,e,t)=>i+(e-i)*t,fs=(i,e,t)=>YE(vd(i,e,t)),Go=(i,e,t)=>new L(i,e,t),bg=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0))),yg=[.62,1],wg=[.92,1.2],Bi=[1.46,1.98],Ua=2.06;async function _g({canvas:i,stage:e,state:t,words:n,quest:r,pause:s=bg}){let o=ie=>performance.mark(`now:${ie}`),a=performance.now(),c=()=>window.scheduler?.yield?window.scheduler.yield():new Promise(ie=>setTimeout(ie,0)),l=async()=>{performance.now()-a>8&&(await c(),a=performance.now())},u=new ni({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});u.debug.checkShaderErrors=!1;let h=matchMedia("(pointer: coarse)").matches,f=Math.min(devicePixelRatio||1,2);u.setPixelRatio(f),u.toneMapping=yi,o("renderer"),await s();let d=new rn;d.background=new et(0);let m=new Wt(40,1,.02,60),v=og(),g=await cg({studio:v,coarse:h,pause:s});o("chip"),await s(!0);let p=null;if(r)try{p=await dg({quest:r,renderer:u,pause:s,coarse:h,studio:v,chip:g}),d.add(p.group)}catch(ie){console.warn("Now chapter: no headset \u2014",ie),p=null}p||(n.noHeadset(),d.add(g.mesh)),o("xray"),await s(!0);let y=new He(new Rt(2,2),new bt({uniforms:v.wall,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${ag} void main() { gl_FragColor = vec4(wall(), 1.0); }`})),x=new xt;x.renderOrder=-10,x.add(y),y.frustumCulled=!1,d.add(x),o("wall"),await s();let b=p?await xg({xr:p,renderer:u,pause:s,coarse:h,studio:v,through:fd}):null;o("rest"),await s();let E=p?p.SOCW.clone():Go(0,0,0),M={on:!1,x:0,y:0,sx:0,sy:0},T=ie=>{let S=ie.touches[0];S&&(M.x=S.clientX,M.y=S.clientY),M.on=!!S};for(let ie of["touchstart","touchmove","touchend","touchcancel"])window.addEventListener(ie,T,{passive:!0});window.addEventListener("pointermove",ie=>{ie.pointerType==="mouse"&&(M.on=!0,M.x=ie.clientX,M.y=ie.clientY)},{passive:!0}),document.documentElement.addEventListener("mouseleave",()=>{M.on=!1});let A=.47,_=[[0,[0,-.004,0],-A,.07,[.112,.092],.1,1,0],[.6,[0,-.004,0],-A+.02,.075,[.111,.091],.1,1,0],[1.05,[0,-.01,.02],-.4,.09,[.107,.08],.1,1,0,.8],[Bi[0],[0,-.014,.03],-.34,.1,[.104,.074],.09,1,0,.7],[Bi[1],[E.x,E.y,E.z],-.36,.3,null,.66,0,0],[Ua,[E.x,E.y,E.z],-.3,.25,null,.6,0,0]],w=1,R=1,F=.3,D=.4,H=34,P=null;function z(){let ie=w/R<1;H=ie?50:34,F=Math.tan(Fi.degToRad(H)/2),D=F*w/R;let S=ie?.96:.6,O=ie?Tl((1.93-2*(n.low()+(w<600?52.5:29)/R+.042))/2.21,.36,.56):.88,U=ie?_.map(me=>[...me.slice(0,6),me[8]??me[6],me[7]]):_,V=U.map(([,,,,me,Be])=>me?Math.max(me[0]/(D*S),me[1]/(F*O))+Be:Ji/2/(ie?D*Be:F*Be*(w/R>1.9?.74:.86)));b?.shows(Ji/2/V[V.length-1]);let B=U.map(me=>me[0]),se=me=>fd(B,U.map(me));P={x:se(me=>me[1][0]),y:se(me=>me[1][1]),z:se(me=>me[1][2]),az:se(me=>me[2]),el:se(me=>me[3]),d:se((me,Be)=>Math.log(V[Be])),putX:se(me=>ie?0:.37*me[6]),putY:se(me=>(ie?O-.96:-.01)*me[6]),lean:se(me=>me[7]),far:V}}let j=Go(0,0,0),q=Go(0,0,0),Z=Go(0,1,0);function J(ie){let S=Math.exp(P.d(ie)),O=P.az(ie),U=P.el(ie);if(j.set(P.x(ie),P.y(ie),P.z(ie)),ie>Bi[0]&&ie<Bi[1]){let Be=P.far[3],Ve=P.far[4],st=(S-Ve)/(Be-Ve),mt=_[3][1];j.set(Fn(E.x,mt[0],st),Fn(E.y,mt[1],st),Fn(E.z,mt[2],st))}m.fov=H,m.aspect=w/R,m.near=Math.max(3e-4,S*.05),m.far=S*12+3,m.position.set(j.x+Math.sin(O)*Math.cos(U)*S,j.y+Math.sin(U)*S,j.z+Math.cos(O)*Math.cos(U)*S),m.up.set(0,1,0),m.lookAt(j),m.rotateZ(P.lean(ie));let V=t.pass,B=Math.min(1,w/R);if(V&&ie<.3){let Be=S*Math.cos(O)*(w<R?.58:.42);m.position.x+=V.x*Be,m.position.z+=V.z*Be,m.rotateOnWorldAxis(Z,-V.turn)}let se=P.putY(ie),me=P.putX(ie);ce(me,se),V&&ie<.3&&(me=q.copy(j).project(m).x),v.wall.uMid.value.set(me,se+.12,1.15*Math.max(1,B),1/Math.max(.62,B))}function ce(ie,S){m.updateProjectionMatrix(),m.projectionMatrix.elements[8]=-ie,m.projectionMatrix.elements[9]=-S,m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),m.updateMatrixWorld()}let ae=(ie,S,O,U)=>[ie.x+S,ie.y+O,ie.z+U],_e=[E.x,E.y,E.z],W=[[ae(E,-1.05,.4,-.3),_e,.45,1.5,5],[ae(E,.9,.45,.8),_e,.75,1.5,3.6],[ae(E,0,1,.1),_e,1.5,.45,2.8]],Y=[[ae(E,-.8,.85,.75),_e,1,1,4.6],[ae(E,.6,-.1,.9),_e,.6,.75,2.2],[ae(E,.15,1.15,.3),_e,1.6,.35,3]],te=[W[0],[ae(E,.5,.02,.95),_e,.62,.8,1.9],W[2]],le=[[.8,W],[1.18,te],[Bi[0],te],[1.96,Y],[Ua+1,Y]],Ce=[[1,.95,.88],[1,.97,.93],[.92,.96,1]],Ne=[1.05,.8,.54],Te=[1,1,1],Je=Go(0,0,0),Q=Go(0,0,0);function fe(ie,S,O){let U=1-Math.exp(-O*3.5);M.sx+=((M.on?Tl(M.x/w*2-1,-1,1):0)-M.sx)*U,M.sy+=((M.on?Tl(1-M.y/R*2,-1,1):0)-M.sy)*U,v.U.uFade.value=0;let V=t.pass&&ie<.3?.85*fs(-t.pass.x,0,.16):0,B=0;for(;B<le.length-2&&ie>le[B+1][0];)B++;let se=le[B],me=le[B+1],Be=fs(ie,se[0],me[0]);for(let Ve=0;Ve<3;Ve++){let st=se[1][Ve],mt=me[1][Ve];Je.set(Fn(st[0][0],mt[0][0],Be),Fn(st[0][1],mt[0][1],Be),Fn(st[0][2],mt[0][2],Be)),Q.set(Fn(st[1][0],mt[1][0],Be),Fn(st[1][1],mt[1][1],Be),Fn(st[1][2],mt[1][2],Be)),Je.x+=Math.sin(S*.31+Ve*2.1)*.045+M.sx*.24,Je.y+=Math.sin(S*.23+Ve*1.3)*.035+M.sy*.16,v.set(Ve,Je,Q,Fn(st[2],mt[2],Be),Fn(st[3],mt[3],Be),V?Te.map((rt,Et)=>Fn(Ce[Ve][Et],Ne[Et],V)):Ce[Ve],Fn(st[4],mt[4],Be))}}let N=Ml(u),We=N.uniforms;N.setGlow(.3,.45,.9),We.uBlack.value.set(5.2/255,5.2/255,7.2/255);let ye=new yt;function Ue(ie,S,O,U){let V=m.projectionMatrix.elements;for(let se=0;se<16;se+=4)V[se]=V[se]*ie+V[se+3]*O,V[se+1]=V[se+1]*S+V[se+3]*U;m.projectionMatrixInverse.copy(m.projectionMatrix).invert();let B=v.wall.uMid.value;ye.copy(B),B.set(B.x*ie+O,B.y*S+U,B.z/ie,B.w/S)}function he(){m.projectionMatrix.copy(tt),m.projectionMatrixInverse.copy(tt).invert(),v.wall.uMid.value.copy(ye)}let tt=new dt,Le=!1;function I(ie,S,O=!0){if(tt.copy(m.projectionMatrix),!Le&&ie>(O?.004:.05)&&ie<.76){Le=!0;let[V,B]=b.share(H,w/R);Ue(V,B,0,0),N.keep(d,m,b.picture),he()}let U=b.update(ie,H,w/R,C.now);b.before(),U.live?(S(),Ue(U.k,U.k,U.x,U.y),N.render(d,m,{scene:b.scene,camera:b.camera,box:U.box,first:()=>b.light(ie,C.now)}),he()):N.render(b.scene,b.camera)}let C={now:1},ee={t:0},re="1",ge=!1,de=-1,ze=-1,Ge=0,ke=-1,Ie=1,ve=-1;function we(ie=!0){let S=ee.t,O=de<0?1:Math.max(0,S-de);de=S;let U=n.clock(O),V=b&&t.exit||0;if(n.draw(U),!b){let me=(1-.9*fs(t.exit||0,.2,.6)).toFixed(3);me!==re&&(i.style.opacity=re=me)}let B=t.pass;if(ge=!!B&&B.x!==ve,ve=B?B.x:0,!ie&&!ge||B&&B.edge>=1&&ze>0)return;let se=t.reached?2.4:1;if(C.now+=(se-C.now)*(1-Math.exp(-O*(t.reached?7:2.2))),Math.abs(C.now-se)<.004&&(C.now=se),V>0){if(Ge+=O,V===ke&&C.now===Ie)return;ke>0||b.place(n.room())}if(ke=V,Ie=C.now,J(U),fe(U,S-Ge,V>0?0:O),p){let me=fs(U,Bi[0]+.05,Bi[1]-.05);p.update(vd(U,yg[0],yg[1]),1-fs(U,Bi[0]+.02,Bi[0]+.3),.028*(1-fs(U,Bi[0]+.1,Bi[1]-.14)),Fn(Fn(.12,2.1,fs(U,wg[0],wg[1])),1,me),Fn(.45,1,me))}g.U.uSweep.value=Fn(-1.9,.1,vd(U,Bi[0]+.06,Ua)**.8)+.1*Math.sin((S-Ge)*.45)*fs(U,1.8,Ua),v.wall.uWall.value=1,We.uVig.value=1,We.uGrain.value=1,ze=1,V>0?I(V,()=>fe(U,S-Ge,0),U>Ua-.002):(Le=!1,N.render(d,m))}let ht=()=>{try{let ie=u.getContext(),S=ie.getExtension("WEBGL_debug_renderer_info");return String(S?ie.getParameter(S.UNMASKED_RENDERER_WEBGL):ie.getParameter(ie.RENDERER))}catch{return""}},nt=h?[{samples:2},{samples:2,dpr:1.6},{samples:2,dpr:1.6,half:!0}]:[{samples:4},{samples:2},{samples:0}],Ke=h&&window.SceneWeak?1:0,Ye={level:Ke,top:Ke,good:0,slow:0,blocked:new Map,fails:new Map},lt=()=>nt[Ye.level],ut="",G=!0,De=0;function oe(){w=Math.max(1,e.clientWidth),R=Math.max(1,e.clientHeight),z(),N.setSamples(lt().samples);let[ie,S,O]=G?[4,4,1]:[w,R,Math.min(f,lt().dpr||9)];We.uSize.value.set(w,R);let U=`${ie}x${S}@${O}`;U!==ut&&(ut=U,ze=ke=-1,Le=!1,G&&b?.letGo(),u.setDrawingBufferSize(ie,S,O),N.setSize(ie,S,O),v.wall.uPx.value.set(u.domElement.width,u.domElement.height))}function Ae(){t.visible||t.soon||G||(clearTimeout(De),G=!0,oe())}function $e(){if(clearTimeout(De),t.visible||t.soon){if(window.SceneIdle?.claim("now"),!G)return;G=!1,oe(),pt&&we()}else window.SceneIdle?.leaving("now")?Ae():G||(De=setTimeout(()=>{(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{t.visible||t.soon||G||(G=!0,oe())})},3e3))}window.SceneIdle?.holds("now",Ae);let je=0,pt=!1,Pe=new ResizeObserver(()=>{clearTimeout(je),je=setTimeout(()=>{oe(),pt&&!G&&we()},120)});await Ar(u),oe();let Re={best:1e3,n:0,buf:new Array(40).fill(0)};function K(ie,S){if(!(ie>0)||ie>250||(Re.best=Math.min(Re.best,Math.max(ie,4)),Re.buf[Re.n++]=ie,Re.n<Re.buf.length))return;Re.n=0;let O=Re.buf.slice().sort((B,se)=>B-se).slice(0,-3),U=Math.max(Re.best,16.4),V=O.reduce((B,se)=>B+se,0)/O.length;if(Re.m=V,h){if(!(V>20&&Re.best<28&&Ye.level<nt.length-1)){Ye.slow=0;return}if(++Ye.slow<2)return;Ye.slow=0,Ye.level++,oe(),window.SceneWeak=1;return}if(Ye.trial){let B=Ye.trial;if(Ye.trial=null,V>B.m*.85){Ye.miss=(Ye.miss||0)+1,Ye.hold=Ye.miss>=3?1/0:S+6e4*4**(Ye.miss-1),Ye.level=B.from,Ye.good=0,oe();return}}if(V>20&&Ye.level<nt.length-1&&S>(Ye.hold||0)){let B=(Ye.fails.get(Ye.level)||0)+1;Ye.fails.set(Ye.level,B),Ye.blocked.set(Ye.level,S+3e4*2**(B-1)),Ye.trial={from:Ye.level,m:V},Ye.level++,Ye.good=0,oe()}else V<U*1.05&&Ye.level>Ye.top?++Ye.good>=3&&S>(Ye.blocked.get(Ye.level-1)||0)&&(Ye.level--,Ye.good=0,oe()):Ye.good=0}let k=0,$=0,ue=0,be=0;function X(ie){if(k=0,!t.visible)return;k=requestAnimationFrame(X);let S=$?ie-$:0,O=Math.min(S/1e3,Math.max(.05,be));be=Math.min(.5,S/1e3),$=ie,ee.t+=O,pt&&!document.hidden&&K(S,ie);let U=!(lt().half||h&&!ge&&n.still())||ie-ue>30;U&&(ue=ie),we(U)}function pe(){!k&&t.visible&&($=0,k=requestAnimationFrame(X))}let ne=new Kt(1,1),Fe=!!u.extensions.get("KHR_parallel_shader_compile"),Me=(ie,S,O=!1,U=null)=>{let V=O?null:ne;if(!Fe)return nl(u,{objects:ie,camera:S,lights:U,target:V,gap:()=>window.SceneIdle?.pauseUntil?window.SceneIdle.pauseUntil(()=>t.visible,80,160):bg()});u.setRenderTarget(V);try{return u.compileAsync(ie,S,U)}finally{u.setRenderTarget(null)}},Se=new Rt(2,2),Xe=ie=>{let S=new xt;for(let[O,U]of N.programs())U===ie&&S.add(new He(Se,O));return S},Qe=()=>{d.traverse(ie=>{ie.visible=!0}),J(1),fe(1,0,1),d.traverse(ie=>{ie.visible=!0})};Qe();let qe=[...p?[["xray",()=>Me(p.group,m,!1,d)]]:[],...p?[]:[["chip",()=>Me(g.mesh,m,!1,d)]],...b?b.scenes.map(ie=>["rest",()=>Me(ie,b.camera)]):[],["wall",()=>Me(y,m,!1,d)],["post",()=>Me(Xe(!1),m).then(()=>Me(Xe(!0),m,!0))]],it=[];for(let[ie,S]of qe){let O=S().then(()=>o(`compiled-${ie}`));t.visible?it.push(O):await O,await s()}await Promise.all(it);for(let ie of u.info.programs.slice())ie.getUniforms(),await l();o("first-use");let Oe=new Set;d.traverse(ie=>{for(let S of ie.material?Array.isArray(ie.material)?ie.material:[ie.material]:[])for(let O of[...Object.values(S),...Object.values(S.uniforms||{}).map(U=>U&&U.value)])O&&O.isTexture&&!O.isRenderTargetTexture&&Oe.add(O)});for(let ie of Oe)u.initTexture(ie),await l();return o("textures"),await s(!0),N.setSamples(lt().samples),Qe(),N.render(d,m),await Ar(u),await s(),b&&(I(.1,()=>{}),await Ar(u),await s(),I(.6),await Ar(u),Le=!1,await s()),$e(),Pe.observe(e),pt=!0,ze=-1,we(),o("ready"),{wake:pe,fit:$e,render:we,renderer:u,view:ee,scene:d,camera:m,stats:()=>({frameMs:Re.m,dpr:f,level:Ye.level,samples:lt().samples,gpu:ht(),programs:u.info.programs.length})}}var Eg=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),En=(i,e,t)=>new L(i,e,t),Wo=Math.PI,Fr=[[0,En(.02,-.3,-.36),.35,.5],[.24,En(0,-.045,-.29),.18,.32],[.4,En(0,-.042,-.28),.14,.18],[.62,En(0,-.04,-.25),-.05,Wo*.62],[.78,En(0,-.02,-.15),-.12,Wo],[.95,En(0,-.003,-.075),-.02,Wo],[1,En(0,0,-.068),0,Wo]];async function Mg({canvas:i,quest:e,pause:t=()=>Promise.resolve()}){let n=new ni({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.setClearColor(0,0),n.toneMapping=yi,n.toneMappingExposure=.8,n.outputColorSpace=Bt,n.localClippingEnabled=!0;let r=new rn,s=new Wt(50,16/9,.005,20);{let D=new ti(n);r.environment=D.fromScene(new as,.04).texture,D.dispose()}r.environmentIntensity=.22,await t();let o=new bi(11128831,2.4);o.position.set(-.5,.5,-1.2);let a=new bi(11128831,1.5);a.position.set(.6,.6,-1.2);let c=new bi(14674175,.9);c.position.set(-.4,1,.7);let l=new or(10465480,263430,.12);r.add(o,a,c,l);let u=await new Promise((D,H)=>new cr().parse(ko(e),"",D,H));await t();let h=u.scene,f=new fn().setFromObject(h),d=En(0,-.03,.075);h.position.sub(f.getCenter(En(0,0,0))).sub(d);let m=new xt;m.add(h);let v=new xt;v.add(m),r.add(v);let g=[new Zn,new Zn,new Zn,new Zn],p=[[En(0,0,1),En(0,0,-.08)],[En(0,-1,0),En(0,.05,0)],[En(1,0,0),En(-.09,0,0)],[En(-1,0,0),En(.09,0,0)]];h.traverse(D=>{if(D.isMesh)for(let H of[].concat(D.material))H.clippingPlanes=g,H.side=Lt});let y=En(0,0,0),x=En(0,0,0);function b(){v.updateMatrixWorld(!0),p.forEach(([D,H],P)=>g[P].setFromNormalAndCoplanarPoint(y.copy(D).transformDirection(m.matrixWorld),x.copy(H).applyMatrix4(m.matrixWorld)))}let E=Fr.map(D=>D[0]),M=new wr(Fr.map(D=>D[1]),!1,"centripetal"),T=Fr.length,A=D=>D*D*(3-2*D),_=1;function w(D,H,P){let z=Math.max(1,D),j=Math.max(1,H);n.setPixelRatio(Math.min(P,2)),n.setSize(z,j,!1),s.aspect=z/j;let q=2*Math.atan(Math.tan(50/2*Wo/180)*(16/9));s.fov=s.aspect>=16/9?50:Math.min(100,2*Math.atan(Math.tan(q/2)/s.aspect)*180/Wo),s.updateProjectionMatrix(),_=s.aspect<1?.7:1}b(),await n.compileAsync(r,s),await t();let R=En(0,0,0);function F(D){let H=Eg(D),P=0;for(;P<T-2&&H>E[P+1];)P++;let z=A(Eg((H-E[P])/(E[P+1]-E[P])));M.getPoint((P+z)/(T-1),R),v.position.set(R.x,R.y*(.6+.4*_),R.z*_),v.rotation.set(Fr[P][2]+(Fr[P+1][2]-Fr[P][2])*z,0,.04*(1-H)),m.rotation.y=Fr[P][3]+(Fr[P+1][3]-Fr[P][3])*z,b(),n.render(r,s)}return{render:F,resize:w}}var dn=new tr,Al=new L,Sg=new xe,Tg=new xe,Ag=new xe,za=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,s=new Float32Array(r);for(let c=0;c<r;c++){let l=1,u=3*c,h=3*c+1,f=3*c+2;e&&(u=e.getX(u),h=e.getX(h),f=e.getX(f)),n&&(l=n.getX(u)+n.getX(h)+n.getX(f)),dn.a.fromBufferAttribute(t,u),dn.b.fromBufferAttribute(t,h),dn.c.fromBufferAttribute(t,f),l*=dn.getArea(),s[c]=l}let o=new Float32Array(r),a=0;for(let c=0;c<r;c++)a+=s[c],o[c]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let s=this.sampleFaceIndex();return this.sampleFace(s,e,t,n,r)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,r=t.length-1,s=-1;for(;n<=r;){let o=Math.ceil((n+r)/2);if(o===0||t[o-1]<=e&&t[o]>e){s=o;break}else e<t[o]?r=o-1:n=o+1}return s}sampleFace(e,t,n,r,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let c=this.indexAttribute,l=e*3,u=e*3+1,h=e*3+2;return c&&(l=c.getX(l),u=c.getX(u),h=c.getX(h)),dn.a.fromBufferAttribute(this.positionAttribute,l),dn.b.fromBufferAttribute(this.positionAttribute,u),dn.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(dn.a,o).addScaledVector(dn.b,a).addScaledVector(dn.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(dn.a.fromBufferAttribute(this.normalAttribute,l),dn.b.fromBufferAttribute(this.normalAttribute,u),dn.c.fromBufferAttribute(this.normalAttribute,h),n.set(0,0,0).addScaledVector(dn.a,o).addScaledVector(dn.b,a).addScaledVector(dn.c,1-(o+a)).normalize()):dn.getNormal(n)),r!==void 0&&this.colorAttribute!==void 0&&(dn.a.fromBufferAttribute(this.colorAttribute,l),dn.b.fromBufferAttribute(this.colorAttribute,u),dn.c.fromBufferAttribute(this.colorAttribute,h),Al.set(0,0,0).addScaledVector(dn.a,o).addScaledVector(dn.b,a).addScaledVector(dn.c,1-(o+a)),r.r=Al.x,r.g=Al.y,r.b=Al.z),s!==void 0&&this.uvAttribute!==void 0&&(Sg.fromBufferAttribute(this.uvAttribute,l),Tg.fromBufferAttribute(this.uvAttribute,u),Ag.fromBufferAttribute(this.uvAttribute,h),s.set(0,0).addScaledVector(Sg,o).addScaledVector(Tg,a).addScaledVector(Ag,1-(o+a))),this}};var bd=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),xn=(i,e,t)=>bd((i-e)/(t-e)),Cn=i=>i*i*(3-2*i),xd=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Hi=(i,e,t)=>i+(e-i)*t,Ei=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Jt=(i,e,t)=>new L(i,e,t),Rg=`
  varying float vPx, vS;
  float softPoint(float size, float e) {
    float sig = max(size * 0.19, 0.42);
    e = max(size * 0.19, e);
    vPx = max(size, sig * 5.0); vS = 1.0 / (2.0 * sig * sig);
    gl_PointSize = vPx;
    return (e * e) / (sig * sig);
  }`,Cg=`
  varying float vPx, vS;
  float softPointA() { vec2 d = (gl_PointCoord - 0.5) * vPx; return exp(-dot(d, d) * vS); }`;function Pg(i,e,t){let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t}async function Ig(i){let e={};try{return await KE(i,e)}catch(t){let n=e.renderer;throw n&&(e.post?.dispose?.(),n.dispose(),n.forceContextLoss()),t}}async function KE({canvas:i,quest:e,pause:t=()=>Promise.resolve(),mark:n=()=>{}},r){let s=matchMedia("(pointer: coarse)").matches,o=r.renderer=new ni({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});o.debug.checkShaderErrors=!1;let a=Math.min(devicePixelRatio||1,3);o.toneMapping=yi;let c=(()=>{try{let Pe=o.getContext(),Re=Pe.getExtension("WEBGL_debug_renderer_info");return String(Re?Pe.getParameter(Re.UNMASKED_RENDERER_WEBGL):Pe.getParameter(Pe.RENDERER))}catch{return""}})(),l=/intel|iris|uhd|hd graphics|swiftshader|llvmpipe|basic render/i.test(c)&&!/nvidia|geforce|quadro|radeon (rx|pro)/i.test(c),u=s||l?2:4,h=u>2?2:0,f=!!window.SceneWeak,d=new ti(o),m=d.fromScene(new as,.04).texture;d.dispose();let v=o.capabilities.getMaxAnisotropy();n("env");let g=24,p=new rn;p.background=new et(197380);let y=new Wt(40,1,.005,30),x=new xt;p.add(x);let b=await e;await t();let E=await new Promise((Pe,Re)=>new cr().parse(ko(b),"",K=>Pe(K.scene),Re));n("parsed"),await t(),E.updateMatrixWorld(!0);let M=[],T={uF:{value:10},uAx:{value:Jt(.86,-.36,.36).normalize()},uW:{value:.05},uCut:{value:10},uCutL:{value:-10},uHsInv:{value:new dt}},A=`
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
    }`,_=new Set;E.traverse(Pe=>{if(Pe.isMesh){M.push(Pe),_.has(Pe.material)||(_.add(Pe.material),Pe.material.onBeforeCompile=Re=>{Re.uniforms.uSwF=T.uF,Re.uniforms.uSwAx=T.uAx,Re.uniforms.uSwW=T.uW,Re.uniforms.uCut=T.uCut,Re.uniforms.uCutL=T.uCutL,Re.uniforms.uHsInv=T.uHsInv,Re.vertexShader=Re.vertexShader.replace("void main() {",`varying vec3 vSwW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vSwW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Re.fragmentShader=Re.fragmentShader.replace("void main() {",`uniform float uSwF, uSwW, uCut, uCutL; uniform vec3 uSwAx; uniform mat4 uHsInv; varying vec3 vSwW;
          ${A}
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
            gl_FragColor.rgb += vec3(1.0, 0.8, 0.52) * 0.7 * max(exp(-max(cutW + 1.0, 0.0) * 1.1) * step(-9.0, -uCut), exp(-max(cutL + 1.0, 0.0) * 1.1) * step(-9.0, uCutL));`)},Pe.material.customProgramCacheKey=()=>"opening-sweep"),Pe.material.envMap=m,Pe.material.envMapIntensity=.12,Pe.material.roughness!==void 0&&(Pe.material.roughness=Math.max(Pe.material.roughness,.42));for(let Re of["map","normalMap","roughnessMap","aoMap"])Pe.material[Re]&&(Pe.material[Re].anisotropy=f?Math.min(2,v):v)}});let w=new fn;{let Pe=-1e9,Re=[];for(let K of M){let k=K.geometry.attributes.position;for(let $=0;$<k.count;$++){let ue=Jt(0,0,0).fromBufferAttribute(k,$).applyMatrix4(K.matrixWorld);Re.push(ue),Pe=Math.max(Pe,ue.z)}}for(let K of Re)K.z>Pe-.075&&w.expandByPoint(K)}let R=w.getCenter(Jt(0,0,0));E.position.sub(R),x.add(E),x.updateMatrixWorld(!0),w.translate(R.clone().negate());let F=new fn().setFromObject(E),D=new To;function H(Pe,Re,K){D.set(Jt(Pe,Re,K?1:-1),Jt(0,0,K?-1:1));let k=D.intersectObjects(M,!1).map($=>$.point);return K?k[0]:k.filter($=>$.z>w.min.z-.03)[0]}n("centred");let P=-.022,z=.02,j=[-.032,.032].map(Pe=>H(Pe,P,!1)||Jt(Pe,P,-.01)),q=new An({color:461068,roughness:.1,metalness:0,envMap:m,envMapIntensity:.7});q.onBeforeCompile=M[0].material.onBeforeCompile,q.customProgramCacheKey=()=>"opening-sweep";for(let Pe of j){let Re=new He(new Cs(z,64),q);Re.position.copy(Pe).add(Jt(0,0,-.004)),Re.rotation.y=Math.PI,x.add(Re)}let Z=(Pe,Re=256,K=256)=>{let k=document.createElement("canvas");k.width=Re,k.height=K,Pe(k.getContext("2d"),Re,K);let $=new Dn(k);return $.colorSpace=Bt,$},J=Pe=>(Re,K,k)=>{let $=Re.createRadialGradient(K/2,k/2,0,K/2,k/2,K/2);Pe.forEach(([ue,be])=>$.addColorStop(ue,be)),Re.fillStyle=$,Re.fillRect(0,0,K,k)},ce=new An({color:1776671,roughness:.72,metalness:0,alphaMap:Z(J([[0,"#fff"],[.45,"#bbb"],[1,"#000"]])),transparent:!0}),ae=new He(new Cs(1.8,96),ce);ae.rotation.x=-Math.PI/2,ae.position.y=-.16,p.add(ae);let _e=new He(new Rt(.42,.42),new Ft({map:Z(J([[0,"rgba(0,0,0,.75)"],[.45,"rgba(0,0,0,.35)"],[1,"rgba(0,0,0,0)"]])),transparent:!0,depthWrite:!1}));_e.rotation.x=-Math.PI/2,_e.position.set(0,-.159,-.04),_e.scale.set(1,1.25,1),p.add(_e);let W={uA:{value:0}},Y=new He(new Ii(4,48,24),new bt({side:on,depthWrite:!1,uniforms:W,vertexShader:"varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec3 vD;
      void main() {
        float h = vD.y;
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), (1.0 - smoothstep(-0.05, 0.75, h)) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * (1.0 - smoothstep(0.05, 0.7, h));
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));Y.renderOrder=-1,p.add(Y);let te=new So(16773602,0,4,.55,1,1.4);p.add(te,te.target),te.target.position.set(0,-.02,0);let le=(Pe,Re)=>{let K=new bi(Pe,0);return K.position.copy(Re),K.target.position.set(0,.02,0),p.add(K,K.target),K},Ce=le(16777215,Jt(.05,.62,.42)),Ne=le(14411519,Jt(-.55,.25,-.45)),Te=le(14411519,Jt(.55,.25,-.45)),Je=new or(14673648,1446927,0);p.add(Je);let Q=s?26e3:46e3,fe=new bt({uniforms:{uForm:{value:0},uFade:{value:0},uIn:{value:0},uT:{value:0},uH:{value:500},uRing:{value:1},uYaw:{value:0},uSwF:T.uF,uSwAx:T.uAx,uSwW:T.uW},transparent:!0,depthWrite:!1,blending:yn,vertexShader:`attribute float aD, aR; attribute vec3 aS, aN;
      uniform float uForm, uFade, uIn, uT, uH, uRing, uYaw, uSwF, uSwW; uniform vec3 uSwAx; varying float vA; varying vec3 vC;
      ${Rg}
      ${A}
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
        vec3 c = vec3(${F.getCenter(Jt(0,0,0)).x.toFixed(4)}, 0.0, ${F.getCenter(Jt(0,0,0)).z.toFixed(4)});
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
      ${Cg}
      void main() {
        float a = vA * softPointA();
        if (a < 0.002) discard;
        gl_FragColor = vec4(vC * a, 1.0);
      }`}),N=await(async()=>{let Pe=new Float32Array(Q*3),Re=new Float32Array(Q*3),K=new Float32Array(Q*3),k=new Float32Array(Q),$=new Float32Array(Q),ue=M.map(qe=>{let it=new za(qe).build(),Oe=qe.matrixWorld.getMaxScaleOnAxis();return{m:qe,s:it,nm:new Pt().getNormalMatrix(qe.matrixWorld),area:it.distribution[it.distribution.length-1]*Oe*Oe}});await t();let be=ue.reduce((qe,it)=>qe+it.area,0),X=Jt(0,0,0),pe=Jt(0,0,0),ne=Jt(0,0,0),Fe=F.getCenter(Jt(0,0,0)),Me=0,Se=performance.now();for(let qe of ue){let it=qe===ue[ue.length-1]?Q-Me:Math.round(Q*qe.area/be);for(let Oe=0;Oe<it&&Me<Q;Oe++,Me++){for(let O=0;O<8&&(qe.s.sample(X,pe),X.applyMatrix4(qe.m.matrixWorld),pe.applyMatrix3(qe.nm).normalize(),!(pe.dot(ne.subVectors(X,Fe))>0));O++);Pe.set([X.x,X.y,X.z],Me*3),K.set([pe.x,pe.y,pe.z],Me*3);let ie=Ei(Me);$[Me]=ie;let S=.1+.04*Math.sqrt(Ei(Me+7));Re.set([Ei(Me+3)*Math.PI*2,S,Fe.y-.02+(Ei(Me+13)-.5)*.02],Me*3),k[Me]=bd(.65*(S-.1)/.04+.35*Ei(Me+17)),performance.now()-Se>g&&(await t(),Se=performance.now())}}let Xe=new Mt;Xe.setAttribute("position",new At(Pe,3)),Xe.setAttribute("aS",new At(Re,3)),Xe.setAttribute("aN",new At(K,3)),Xe.setAttribute("aD",new At(k,1)),Xe.setAttribute("aR",new At($,1));let Qe=new vi(Xe,fe);return Qe.frustumCulled=!1,Qe.renderOrder=3,Qe})();x.add(N),n("points");let We={uA:{value:0}},ye=new He(new Rt(2,2),new bt({uniforms:We,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uA; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uA); }"}));ye.frustumCulled=!1,ye.renderOrder=20,ye.visible=!1,p.add(ye);let Ue=s?1600:2800,he={uA:{value:0},uRun:{value:0},uT:{value:0},uH:fe.uniforms.uH,uAsp:{value:1},uLA:{value:new L(0,0,1)},uLB:{value:new L(0,0,1)},uHalf:{value:new xe(1,1)},uOpen:{value:0},uRush:{value:0}},tt=(()=>{let Pe=new Float32Array(Ue*4);for(let k=0;k<Ue;k++)Pe.set([Ei(k+101)*Math.PI*2,.18+.82*Math.sqrt(Ei(k+211)),Ei(k+307),Ei(k+409)],k*4);let Re=new Mt;Re.setAttribute("position",new At(new Float32Array(Ue*3),3)),Re.setAttribute("aF",new At(Pe,4));let K=new vi(Re,new bt({uniforms:he,transparent:!0,depthTest:!1,depthWrite:!1,blending:yn,vertexShader:`attribute vec4 aF; uniform float uA, uRun, uT, uH, uAsp, uOpen, uRush; uniform vec3 uLA, uLB; uniform vec2 uHalf; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        ${Rg}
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
        }`,fragmentShader:`varying float vA; varying vec3 vC; ${Cg}
        varying float vR, vE;
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return K.frustumCulled=!1,K.renderOrder=21,K.visible=!1,K})();p.add(tt);let Le=.42,I=0,C=Pe=>{let Re=xn(Pe,I,.38);return Hi(-.226,-.095,1-(1-Re)*(1-Re))},ee={z:-.1,a:F.max.x,b:-.1-F.min.z,end:1.66},re=s?5e3:6500,ge={uD:{value:0},uT:{value:0},uH:fe.uniforms.uH,uA:{value:0}},de=await(async()=>{let Pe=new Float32Array(re*3),Re=new Float32Array(re*4),K=new Float32Array(re*3),k=new Float32Array(re*2),$=new za(M[0]).build();await t();let ue=Jt(0,0,0),be=Qe=>Hi(.25,.095,Cn(xn(Qe,.06,.38))),X=Qe=>Pg(Le,Math.PI,Cn(xn(Qe,0,.36))),pe=(Qe,qe)=>{for(let it=I+.002;it<=.4;it+=.002){let Oe=X(it);if(qe<C(it)||-Math.sin(Oe)*Qe+Math.cos(Oe)*qe>be(it))return it}return-1},ne=0,Fe=0,Me=performance.now();for(;ne<re&&Fe<re*40;){Fe++,$.sample(ue),ue.applyMatrix4(M[0].matrixWorld);let Qe=ue.x/ee.a,qe=(ue.z-ee.z)/ee.b,it=Math.hypot(Qe,qe),Oe=it<.86;if(Oe&&ue.y<.03||ue.z>-.098)continue;let ie=pe(ue.x,ue.z);if(ie<0)continue;let S=Ei(ne+901),O=Ei(ne+977),U=Ei(ne+1031),V=Ei(ne+1103),B=Math.atan2(Qe,qe),se=j[ue.x<0?0:1],me=O*Math.PI*2,Be=z*.78*Math.sqrt(U),Ve=Math.max(ie+.13,.47+.16*S);Pe.set([ue.x,ue.y,ue.z],ne*3),Re.set([B,it-.06,ie,Ve],ne*4),K.set([se.x+Math.cos(me)*Be,se.y+Math.sin(me)*Be,se.z-.005],ne*3),k.set([V,Oe?1:0],ne*2),ne++,performance.now()-Me>g&&(await t(),Me=performance.now())}let Se=new Mt;Se.setAttribute("position",new At(Pe.subarray(0,ne*3),3)),Se.setAttribute("aJ",new At(Re.subarray(0,ne*4),4)),Se.setAttribute("aT",new At(K.subarray(0,ne*3),3)),Se.setAttribute("aK",new At(k.subarray(0,ne*2),2));let Xe=new vi(Se,new bt({uniforms:ge,transparent:!0,depthWrite:!1,blending:yn,vertexShader:`attribute vec4 aJ; attribute vec3 aT; attribute vec2 aK;
        uniform float uD, uT, uH, uA; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        const float ZH = ${ee.z.toFixed(4)}, EA = ${ee.a.toFixed(4)}, EB = ${ee.b.toFixed(4)}, PE = ${ee.end.toFixed(3)};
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
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return Xe.frustumCulled=!1,Xe.renderOrder=4,Xe.visible=!1,Xe})();x.add(de),n("dust");let ze=r.post=Ml(o);ze.setSamples(f?h:u);function Ge(){if(f)return;f=!0,ze.setSamples(h);let Pe=o.getContext(),Re=Pe.getExtension("EXT_texture_filter_anisotropic");if(!Re)return;let K=new Set;for(let k of M)for(let $ of["map","normalMap","roughnessMap","aoMap"]){let ue=k.material[$],be=ue&&o.properties.get(ue).__webglTexture;!be||K.has(be)||(K.add(be),ue.anisotropy=Math.min(2,v),o.state.bindTexture(Pe.TEXTURE_2D,be),Pe.texParameterf(Pe.TEXTURE_2D,Re.TEXTURE_MAX_ANISOTROPY_EXT,ue.anisotropy))}}let ke=1,Ie=1,ve=40,we={p0:Jt(0,0,.35),p1:Jt(0,0,.1),p1b:Jt(0,0,.1),p2:Jt(0,0,0),l0:Jt(0,0,0),l1:Jt(0,0,0),l2:Jt(0,0,0)};function ht(){let Pe=ke/Ie<1,Re=(j[0].z+j[1].z)/2,K=(F.max.y+F.min.y)/2,k=Pe?.16:.115,$=-Re+.004,ue=-j[1].x;we.p0.set(0,K+.03,Pe?.46:.35),we.l0.set(0,K-.006,0),we.p1.set(0,P,$+k),we.l1.set(0,P,-.3),we.p1b.set(0,P,$+k*.82),we.p2.set(ue,P,$+.0015),we.l2.set(ue,P,-.3)}let nt="";function Ke(Pe,Re){ke=Math.max(1,Pe),Ie=Math.max(1,Re);let K=`${ke}x${Ie}`;K!==nt&&(nt=K,o.setDrawingBufferSize(ke,Ie,a),ze.setSize(ke,Ie,a),fe.uniforms.uH.value=Ie*a*.5,y.aspect=ke/Ie,ve=ke/Ie<1?62:40,he.uAsp.value=Math.max(1,ke/Ie),fe.uniforms.uRing.value=ke/Ie<1?.68:1,ht())}let Ye=Jt(0,0,0),lt=Jt(0,0,0),ut=Jt(0,0,0),G=Jt(0,0,0),De=Jt(0,0,0),oe=Jt(0,0,0),Ae=0;function $e({t:Pe=0,intro:Re=1,form:K=1,reveal:k=1,d:$=0,p:ue=$,run:be,w:X=0}={}){Ae=$;let pe=Le-.55*(1-xd(bd(K*.6+k*.4)))+.035*Math.sin(Pe*.4)*(1-Cn(xn($,0,.1))),ne=Cn(xn($,0,.36)),Fe=xd(xn($,.18,.56)),Me=Cn(xn($,.5,.78)),Se=Cn(xn($,.74,1)),Xe=Cn(xn($,.06,.38));T.uCut.value=Xe<=0?10:Hi(.25,.095,Xe),T.uCutL.value=$<=I?-10:C($),x.rotation.y=Pg(pe,Math.PI,ne),x.updateMatrixWorld(!0),T.uHsInv.value.copy(x.matrixWorld).invert();let Qe=Cn(xn(k,.05,.9)),qe=.17,it=T.uAx.value.dot(F.getCenter(ut));T.uF.value=Qe>=1?10:it+Hi(-qe-.1,qe+.1,Qe),E.visible=Qe>0,fe.uniforms.uYaw.value=x.rotation.y;let Oe=1-Cn(xn(k,.8,.95));fe.uniforms.uForm.value=K,fe.uniforms.uIn.value=Re,fe.uniforms.uFade.value=Oe,fe.uniforms.uT.value=Pe,N.visible=Oe>.001&&Re>0;let ie=Cn(xn(k,0,.2)),S=Cn(xn(k,.15,1)),O=1-Cn(xn($,.74,.86)),U=1-Cn(xn($,.77,.92)),V=Hi(1.35,-.62,xd(xn(k,.05,1)));te.position.set(Math.sin(V)*.85,.55,Math.cos(V)*.85);let B=Hi(.6,1,U)*(1-Cn(xn($,.84,.95)));te.intensity=1.15*ie*Hi(.1,1,O)*U,Ce.intensity=.09*ie*O*U,Ne.intensity=Te.intensity=.26*ie*O*U,Je.intensity=.04*S*O*U;for(let se of M)se.material.envMapIntensity=.12*ie*B;if(q.envMapIntensity=.5*Hi(.9,1,U),We.uA.value=Hi(.6*Cn(xn($,.76,.94)),1,Cn(xn($,.86,.95))),ye.visible=We.uA.value>0,he.uA.value=Cn(xn($,.48,.66)),he.uOpen.value=Cn(xn($,.88,.99)),he.uRun.value=be??2.6*ue+2.5*ue*ue*ue,he.uT.value=Pe,he.uRush.value=X,tt.visible=he.uA.value>0,ge.uD.value=$,ge.uT.value=Pe,ge.uA.value=1,de.visible=$>I&&$<.72,W.uA.value=.45*S*U,ce.opacity=.7*S*U,_e.material.opacity=ie*U,ze.setGlow(Hi(.34,.3,ie),Hi(.3,.15,ie),Hi(.9,1,ie)),ze.uniforms.uVig.value=0,y.position.lerpVectors(we.p0,we.p1,Fe),lt.lerpVectors(we.l0,we.l1,Fe),y.position.lerp(we.p1b,Me),y.position.lerp(we.p2,Se),lt.lerp(we.l2,Se),y.up.set(0,1,0),y.lookAt(lt),y.fov=ve,y.updateProjectionMatrix(),y.updateMatrixWorld(),tt.visible){let se=(me,Be)=>{G.set(me.x,me.y,me.z-.004).applyMatrix4(x.matrixWorld).project(y),De.set(me.x+z,me.y,me.z-.004).applyMatrix4(x.matrixWorld).project(y);let Ve=G.x*ke/2,st=G.y*Ie/2;Be.set(Ve,st,Math.hypot(De.x*ke/2-Ve,De.y*Ie/2-st))};se(j[1],he.uLA.value),se(j[0],he.uLB.value),he.uHalf.value.set(ke/2,Ie/2)}}function je(Pe){$e(Pe),ze.render(p,y)}je.pose=$e;function pt(){let Pe=j[0],Re=(ne,Fe,Me)=>ne.set(Pe.x+Fe,Pe.y+Me,Pe.z-.0015).applyMatrix4(x.matrixWorld).project(y);Re(G,0,0),Re(De,z,0),Re(oe,0,z);let K=ne=>[(ne.x*.5+.5)*ke,(.5-ne.y*.5)*Ie],[k,$]=K(G),[ue,be]=K(De),[X,pe]=K(oe);return{x:k,y:$,rx:Math.hypot(ue-k,be-$),ry:Math.hypot(X-k,pe-$),d:Ae}}Ke(i.clientWidth||innerWidth,i.clientHeight||innerHeight),je.pose({t:0,intro:1,form:.5,reveal:.5,d:0});{let Pe=new Kt(1,1,{type:vn}),Re=new Rt(2,2),K=$=>{let ue=new xt;for(let[be,X]of ze.programs())X===$&&ue.add(new He(Re,be));return ue},k=[[p,y,Pe],[K(!1),y,Pe],[K(!0),y,null]].map(([$,ue,be])=>{o.setRenderTarget(be);try{return o.compileAsync($,ue)}finally{o.setRenderTarget(null)}});await Promise.all(k),Pe.dispose(),Re.dispose(),await t()}n("compiled");for(let Pe of[{form:.5,reveal:.5},{reveal:1,d:.3},{reveal:1,d:.65},{reveal:1,d:.9},{intro:1,form:0,reveal:0}])je(Pe),await t();return n("warm"),{render:je,resize:Ke,lens:pt,lighten:Ge,renderer:o,dispose(){p.traverse(Pe=>{Pe.geometry?.dispose?.();for(let Re of[].concat(Pe.material||[])){for(let K of[...Object.values(Re),...Object.values(Re.uniforms||{}).map(k=>k&&k.value)])K&&K.isTexture&&K.dispose();Re.dispose()}}),m.dispose(),ze.dispose?.(),o.dispose(),o.forceContextLoss()}}}return Gg($E);})();
